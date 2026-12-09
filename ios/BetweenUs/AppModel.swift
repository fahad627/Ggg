import AVFoundation
import Foundation
import SwiftUI
import UIKit

@MainActor
final class AppModel: ObservableObject {
    @Published var archive = UserArchive()
    @Published private(set) var library: [LibraryCard] = []
    @Published var issue: String?
    @Published var showSession = false
    private let store = SecureStore()
    private let persistLocally: Bool
    private var canSave = true
    private var soundPlayer: AVAudioPlayer?
    private var ambiencePlayer: AVAudioPlayer?

    init(persistLocally: Bool = true) {
        self.persistLocally = persistLocally
        do {
            let existed = store.exists
            if persistLocally { archive = try store.read() }
            else { archive = UserArchive() }
            if persistLocally && !existed {
                archive.history = UserDefaults.standard.stringArray(forKey: "baynana.history.v2") ?? []
                archive.settings.sound = UserDefaults.standard.bool(forKey: "baynana-sound")
                try store.write(archive)
                UserDefaults.standard.removeObject(forKey: "baynana.history.v2")
            }
        }
        catch { issue = "storage"; canSave = false }
        do { library = try NativeRules.library() }
        catch { issue = "content" }
    }

    func persist() {
        guard canSave && persistLocally else { return }
        do { try store.write(archive) }
        catch { issue = "save" }
    }

    func updateSettings(_ change: (inout PlayerSettings) -> Void) {
        change(&archive.settings)
        persist()
    }

    func start(_ game: NativeGame, unlocked: Bool) {
        let all = library + archive.customCards
        guard let session = NativeRules.makeSession(game: game, settings: archive.settings,
                                                    library: all, history: archive.history, unlocked: unlocked) else {
            issue = "filtered"
            return
        }
        var prepared = session
        if let role = prepared.card?.role, ["husband", "wife"].contains(role) {
            prepared.actor = role
            prepared.firstRole = role
        }
        archive.session = prepared
        showSession = true
        persist()
        feedback()
    }

    func reveal() {
        guard var session = archive.session, !session.isFinished, session.phase == "hidden" else { return }
        if session.game == .curtain { session.phase = "doors" }
        else if session.game == .mind { session.phase = session.answers.isEmpty ? "answer" : "guess" }
        else if session.game == .sync { session.phase = "answer" }
        else if session.game == .lines || session.game == .messages { session.phase = "write" }
        else if session.game == .moments { session.phase = "memory" }
        else if session.game == .unspoken || session.game == .timed { session.phase = "timerReady" }
        else if session.game == .afterhours && session.card?.kind == "action" { session.phase = "consent" }
        else { session.phase = session.card?.kind == "action" ? "timerReady" : "prompt" }
        if session.phase != "doors" { remember(session.card) }
        session.updatedAt = Date()
        archive.session = session
        persist()
        feedback()
    }

    func door(_ choice: Int) {
        guard var session = archive.session, session.phase == "doors" else { return }
        let target = min(session.index + choice, session.cards.count - 1)
        session.cards.swapAt(session.index, target)
        session.route.append(choice)
        session.phase = session.card?.kind == "action" ? "timerReady" : "prompt"
        remember(session.card)
        archive.session = session
        persist()
        feedback()
    }

    func answer(_ value: String, year: Int? = nil) {
        guard var session = archive.session, !session.isFinished,
              ["answer", "guess", "write", "memory"].contains(session.phase) else { return }
        let trimmed = String(value.trimmingCharacters(in: .whitespacesAndNewlines).prefix(1200))
        guard !trimmed.isEmpty else { return }
        if session.game == .moments {
            guard let year, (1900...(Calendar.current.component(.year, from: Date()) + 1)).contains(year) else { return }
            session.memories.append(.init(title: trimmed, year: year, role: session.actor))
        }
        session.answers[session.actor] = trimmed
        if session.pairReady {
            if session.game == .messages {
                session.revealAt = Date().addingTimeInterval(TimeInterval(session.settings.messageDelaySeconds))
                session.phase = "schedule"
                session.actor = session.firstRole
            } else if session.game == .moments {
                session.timelineOrder = session.memories.map(\.id).shuffled()
                session.timelineChecked = false
                session.phase = "timeline"
            } else {
                if session.game == .mind || session.game == .sync {
                    let matched = session.answers["husband"] == session.answers["wife"]
                    if matched { session.score += 1 }
                    if session.game == .sync, let current = session.card, session.index + 1 < session.cards.count {
                        let tags = Set(current.tags).subtracting(["preferences", "plans"])
                        if let next = session.cards.indices.dropFirst(session.index + 1).first(where: { candidate in
                            let overlaps = !tags.isDisjoint(with: session.cards[candidate].tags)
                            return matched ? overlaps : !overlaps
                        }) {
                            session.cards.swapAt(session.index + 1, next)
                        }
                    }
                }
                session.phase = "result"
            }
        } else {
            session.actor = session.otherRole
            session.phase = "hidden"
        }
        session.updatedAt = Date()
        archive.session = session
        persist()
        feedback()
    }

    func moveMemory(_ id: String, offset: Int) {
        guard var session = archive.session, session.phase == "timeline", !session.timelineChecked,
              let index = session.timelineOrder.firstIndex(of: id) else { return }
        let destination = index + offset
        guard session.timelineOrder.indices.contains(destination) else { return }
        session.timelineOrder.swapAt(index, destination)
        archive.session = session
        persist()
    }

    func checkTimeline() {
        guard var session = archive.session, session.phase == "timeline", !session.timelineChecked else { return }
        let years = session.timelineOrder.compactMap { id in session.memories.first { $0.id == id }?.year }
        if years == years.sorted() { session.score += 1 }
        session.timelineChecked = true
        archive.session = session
        persist()
        feedback()
    }

    func agreeToRevealTime() {
        guard var session = archive.session, session.phase == "schedule" else { return }
        if !session.revealConsents.contains(session.actor) { session.revealConsents.append(session.actor) }
        if session.revealConsents.count == 2 { session.phase = "sealed" }
        else { session.actor = session.otherRole }
        archive.session = session
        persist()
    }

    func revealMessages() {
        guard var session = archive.session, session.phase == "sealed",
              let date = session.revealAt, date <= Date() else { return }
        session.phase = "result"
        archive.session = session
        persist()
        feedback()
    }

    func consentToActivity() {
        guard var session = archive.session, session.game == .afterhours,
              session.phase == "consent", !session.activityConsents.contains(session.actor) else { return }
        session.activityConsents.append(session.actor)
        if session.activityConsents.count == 2 {
            session.actor = session.firstRole
            session.phase = "timerReady"
        } else {
            session.actor = session.otherRole
            session.phase = "hidden"
        }
        archive.session = session
        persist()
    }

    func timer() {
        guard var session = archive.session, session.phase == "timerReady" else { return }
        if session.game == .afterhours && session.card?.kind == "action" && session.activityConsents.count != 2 { return }
        session.deadline = Date().addingTimeInterval(TimeInterval(session.card?.duration ?? 30))
        session.phase = "running"
        archive.session = session
        persist()
        feedback()
    }

    func next(done: Bool) {
        guard var session = archive.session, !session.isFinished else { return }
        if done {
            guard ["prompt", "result", "running", "timeline"].contains(session.phase) else { return }
            if session.phase == "timeline" && !session.timelineChecked { return }
            if session.phase == "running" && session.game != .unspoken {
                guard let deadline = session.deadline, deadline <= Date() else { return }
            }
            session.completed += 1
            if session.game == .unspoken { session.score += 1 }
            archive.completedMoments += 1
        }
        let duration = session.settings.durationMinutes
        let expired = duration > 0 && Date().timeIntervalSince(session.startedAt) >= Double(duration * 60)
        session.index = expired ? session.cards.count : session.index + 1
        session.durationExpired = expired
        session.firstRole = session.firstRole == "husband" ? "wife" : "husband"
        session.actor = session.firstRole
        if let role = session.card?.role, ["husband", "wife"].contains(role) { session.actor = role }
        session.phase = "hidden"
        if done && session.game == .messages && !session.settings.deleteMessagesAfterSession,
           let husband = session.answers["husband"], let wife = session.answers["wife"] {
            session.savedLetters.append(.init(husband: husband, wife: wife))
        }
        session.answers = [:]
        session.deadline = nil
        session.revealAt = nil
        session.revealConsents = []
        session.activityConsents = []
        session.updatedAt = Date()
        if session.isFinished {
            archive.completedSessions += 1
            if !archive.playedGames.contains(session.game.rawValue) { archive.playedGames.append(session.game.rawValue) }
            if session.settings.deleteMessagesAfterSession { session.memories = []; session.savedLetters = [] }
            grantAchievements(session)
        }
        archive.session = session
        persist()
        feedback(finish: session.isFinished)
    }

    func erasePrivateAnswers() {
        guard var session = archive.session else { return }
        session.answers = [:]
        session.savedLetters = []
        session.memories = []
        session.timelineOrder = []
        session.revealAt = nil
        if !session.isFinished { session.phase = "hidden" }
        archive.session = session
        persist()
    }

    func end() {
        archive.session = nil
        showSession = false
        persist()
    }

    func pause() {
        showSession = false
        persist()
    }

    func eraseAll() {
        do {
            try store.erase()
            archive = UserArchive()
            canSave = true
            showSession = false
            issue = nil
        } catch { issue = "save" }
    }

    func addCustom(title: String, englishTitle: String, text: String, english: String, game: NativeGame) {
        guard [.story, .afterhours].contains(game) else { return }
        let clean = text.trimmingCharacters(in: .whitespacesAndNewlines)
        let translated = english.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !clean.isEmpty, clean.count <= 600, !translated.isEmpty, translated.count <= 600 else { return }
        let name = title.trimmingCharacters(in: .whitespacesAndNewlines)
        let translatedTitle = englishTitle.trimmingCharacters(in: .whitespacesAndNewlines)
        guard name.count <= 80, translatedTitle.count <= 80 else { return }
        archive.customCards.append(.init(id: "custom-" + UUID().uuidString, game: game.rawValue,
            stage: game == .afterhours ? 3 : 1, age: 0, kind: "question",
            title: .init(ar: name.isEmpty ? "بطاقتكم" : name, en: translatedTitle.isEmpty ? "Your card" : translatedTitle),
            text: .init(ar: clean, en: translated), tags: ["custom"],
            role: "either", premium: false))
        persist()
    }

    func setAmbience(active: Bool) {
        guard active, archive.settings.music == true else { ambiencePlayer?.pause(); return }
        do {
            try AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default, options: [.mixWithOthers])
            if ambiencePlayer == nil {
                guard let url = Bundle.main.url(forResource: "a-world-for-two", withExtension: "mp3") else { throw CocoaError(.fileNoSuchFile) }
                let player = try AVAudioPlayer(contentsOf: url)
                player.numberOfLoops = -1
                player.volume = 0.28
                player.prepareToPlay()
                ambiencePlayer = player
            }
            if let player = ambiencePlayer, !player.isPlaying, !player.play() { throw CocoaError(.fileReadCorruptFile) }
        } catch {
            archive.settings.music = false
            ambiencePlayer = nil
            issue = "music"
            persist()
        }
    }

    func feedback(finish: Bool = false) {
        let settings = archive.session?.settings ?? archive.settings
        if settings.haptics { UIImpactFeedbackGenerator(style: finish ? .medium : .soft).impactOccurred() }
        guard settings.sound, let url = Bundle.main.url(forResource: finish ? "finish" : "chime", withExtension: "wav") else { return }
        do {
            try AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default, options: [.mixWithOthers])
            soundPlayer = try AVAudioPlayer(contentsOf: url)
            soundPlayer?.play()
        } catch { soundPlayer = nil }
    }

    private func remember(_ card: LibraryCard?) {
        guard let card else { return }
        archive.history = Array((archive.history.filter { $0 != card.id } + [card.id]).suffix(3000))
    }

    private func grantAchievements(_ session: NativeSession) {
        var candidates = ["first-story"]
        if session.game == .sync && session.score > 0 { candidates.append("same-wave") }
        if archive.playedGames.count >= 3 { candidates.append("different-night") }
        if archive.completedMoments >= 10 { candidates.append("ten-moments") }
        if session.game == .mind && session.score >= 3 { candidates.append("know-you") }
        if archive.completedSessions >= 5 { candidates.append("new-story") }
        for id in candidates where !archive.achievements.contains(where: { $0.id == id }) {
            archive.achievements.append(.init(id: id))
        }
    }
}
