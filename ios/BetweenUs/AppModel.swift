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
            if archive.version < 3 {
                if archive.settings.rounds == 5 { archive.settings.rounds = 10 }
                archive.settings.durationMinutes = 0
                archive.version = 3
                if persistLocally { try store.write(archive) }
            }
            if persistLocally && !existed {
                archive.history = UserDefaults.standard.stringArray(forKey: "baynana.history.v2") ?? []
                archive.settings.sound = UserDefaults.standard.bool(forKey: "baynana-sound")
                try store.write(archive)
                UserDefaults.standard.removeObject(forKey: "baynana.history.v2")
            }
        }
        catch { issue = "storage"; canSave = false }
        do {
            library = try NativeRules.library()
            refreshSavedContent()
        } catch { issue = "content" }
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

    func log(_ name: String, game: NativeGame? = nil, stage: Int? = nil) {
        guard archive.settings.analyticsEnabled == true, ProductEvent.names.contains(name) else { return }
        archive.events = Array(((archive.events ?? []) + [ProductEvent(name: name, at: Date(), game: game, stage: stage)]).suffix(1000))
        persist()
    }

    func rateFun(_ enjoyable: Bool) { rateFun(enjoyable ? "high" : "low") }

    func rateFun(_ rating: String) {
        guard ["high", "neutral", "low"].contains(rating),
              archive.settings.analyticsEnabled == true, var session = archive.session,
              session.isFinished, session.completed > 0, session.funFeedback == nil else { return }
        session.funFeedback = rating
        archive.session = session
        log("session_fun_" + rating, game: session.game)
        persist()
    }

    func analyticsConsent(_ enabled: Bool) {
        archive.settings.analyticsEnabled = enabled
        if !enabled { archive.events = []; archive.session?.funFeedback = nil }
        persist()
    }

    var analyticsExport: String {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        guard let encoded = try? encoder.encode(archive.events ?? []) else { return "[]" }
        return String(decoding: encoded, as: UTF8.self)
    }

    func start(_ game: NativeGame, unlocked: Bool, presented: Bool = false) {
        let all = library + archive.customCards
        let pool = presented ? NativeRules.presentationLibrary(all) : all
        let candidate = presented && game == .story
            ? NativeRules.makeCombinedSession(settings: archive.settings, library: all, history: archive.history, unlocked: unlocked)
            : NativeRules.makeSession(game: game, settings: archive.settings, library: pool, history: archive.history, unlocked: unlocked)
        guard var session = candidate else {
            issue = "filtered"
            return
        }
        if presented { session.curatedPresentation = true }
        prepare(session)
    }

    func startWeekly(date: Date = Date(), presented: Bool = false) {
        if presented {
            var settings = archive.settings
            settings.rounds = 3
            let pool = NativeRules.presentationLibrary(library)
            let journey = NativeRules.makeCombinedSession(settings: settings, library: library, history: archive.history, unlocked: false)
            let evening = NativeRules.makeSession(game: .afterhours, settings: settings, library: pool, history: archive.history, unlocked: false)
            let candidate = WeeklyInvitation.game == .afterhours ? (evening ?? journey) : (journey ?? evening)
            guard var session = candidate else { issue = "filtered"; return }
            session.weeklyKey = WeeklyInvitation.key(at: date)
            session.curatedPresentation = true
            prepare(session)
            return
        }
        guard let session = NativeRules.weeklySession(settings: archive.settings, library: library, history: archive.history, date: date) else {
            issue = "filtered"
            return
        }
        prepare(session)
    }

    func startDaily(date: Date = Date(), presented: Bool = false) {
        let pool = presented ? NativeRules.presentationLibrary(library) : library
        guard var session = NativeRules.dailySession(settings: archive.settings, library: pool, date: date) else {
            issue = "filtered"
            return
        }
        if presented {
            if session.game == .mind || session.game == .timed {
                session.game = .story
                session.combinedJourney = true
            }
            session.curatedPresentation = true
        }
        prepare(session)
    }

    func refreshSavedContent() {
        guard var session = archive.session, !session.isFinished,
              NativeGame.activeGames.contains(session.game), !library.isEmpty else { return }
        let current = session.card
        // Apply current editorial decisions to legacy saves as well as presented sessions.
        let refreshedLibrary = NativeRules.presentationLibrary(library)
        let latest = Dictionary(uniqueKeysWithValues: refreshedLibrary.map { ($0.id, $0) })
        let bundledIDs = Set(library.map(\.id))
        let prefix = Array(session.cards.prefix(session.index))
        let floor = prefix.map(\.stage).max() ?? 1
        func refresh(_ original: LibraryCard) -> LibraryCard? {
            let card: LibraryCard
            if bundledIDs.contains(original.id) {
                guard let replacement = latest[original.id] else { return nil }
                card = replacement
            } else { card = original }
            guard card.stage >= floor, card.stage <= session.settings.effectiveLevel,
                  card.age == 0 || card.age == session.settings.relationshipAge,
                  !card.tags.contains(where: session.settings.excludedTags.contains) else { return nil }
            return card
        }
        var seen = Set(prefix.map(\.id))
        let remaining = session.cards.dropFirst(session.index).compactMap(refresh).filter { seen.insert($0.id).inserted }
            .enumerated().sorted { $0.element.stage == $1.element.stage ? $0.offset < $1.offset : $0.element.stage < $1.element.stage }.map(\.element)
        let cards = prefix + remaining
        var changed = cards != session.cards
        session.cards = cards
        if let reserve = session.reserve {
            var reserved = Set<String>()
            let refreshed = reserve.compactMap(refresh).filter { reserved.insert($0.id).inserted }
            if refreshed != reserve {
                session.reserve = refreshed
                changed = true
            }
        }
        guard changed else { return }
        if current != session.card {
            // A changed question must not reuse a secret choice or consent from older wording.
            session.answers = [:]
            session.activityConsents = []
            session.roundBridge = nil
            session.deadline = nil
            session.actor = session.firstRole
            session.phase = "hidden"
            openActiveRound(&session)
        }
        archive.session = session
        persist()
    }

    func resume(unlocked: Bool) -> Bool {
        refreshSavedContent()
        guard let session = archive.session, NativeRules.canResume(session, unlocked: unlocked) else { return false }
        showSession = true
        log("session_resumed", game: session.game)
        return true
    }

    private func prepare(_ session: NativeSession) {
        var prepared = session
        let starter = archive.completedSessions.isMultiple(of: 2) ? "husband" : "wife"
        prepared.actor = starter
        prepared.firstRole = starter
        if let role = prepared.card?.role, ["husband", "wife"].contains(role) {
            prepared.actor = role
            prepared.firstRole = role
        }
        prepared.firstRevealRecorded = false
        openActiveRound(&prepared)
        let firstVisible = recordFirstVisibleCard(&prepared)
        archive.session = prepared
        if issue == "filtered" { issue = nil }
        log("game_selected", game: prepared.game)
        log("session_started", game: prepared.game)
        if firstVisible { log("first_reveal_completed", game: prepared.game, stage: prepared.stage) }
        showSession = true
        persist()
        feedback()
    }

    // Only new sessions opt into the marker; legacy archives are not backfilled.
    private func recordFirstVisibleCard(_ session: inout NativeSession) -> Bool {
        guard !session.isFinished, session.firstRevealRecorded == false,
              !["hidden", "doors", "path"].contains(session.phase) else { return false }
        session.firstRevealRecorded = true
        return true
    }

    // On a shared phone, only the secret choice or mystery gift is concealed.
    private func openActiveRound(_ session: inout NativeSession) {
        guard !session.isFinished, NativeGame.activeGames.contains(session.game) else { return }
        if session.roundGame != .mind {
            session.actor = session.firstRole
            if let role = session.card?.role, ["husband", "wife"].contains(role) { session.actor = role }
        }
        switch session.roundGame {
        case .mind:
            if session.combinedJourney == true && session.answers.isEmpty {
                let attempts = session.guessAttempts ?? [:]
                let husband = attempts["husband", default: 0]
                let wife = attempts["wife", default: 0]
                session.actor = husband == wife ? session.firstRole : (husband < wife ? "wife" : "husband")
            }
            session.phase = session.answers.isEmpty ? "answer" : "guess"
        case .timed:
            if session.dailyKey != nil || NativeRules.doorCards(session, history: archive.history).isEmpty {
                session.phase = NativeRules.requiresConsent(session.card) ? "consent" : "prompt"
            } else {
                session.phase = "doors"
            }
        default:
            session.phase = NativeRules.requiresConsent(session.card) && session.activityConsents.count != 2 ? "consent" : "prompt"
        }
        if session.phase != "doors" { remember(session.card) }
    }

    func reveal() {
        guard var session = archive.session, !session.isFinished, session.phase == "hidden" else { return }
        if NativeGame.activeGames.contains(session.game) {
            openActiveRound(&session)
            let firstVisible = recordFirstVisibleCard(&session)
            archive.session = session
            if firstVisible { log("first_reveal_completed", game: session.game, stage: session.stage) }
            persist()
            feedback()
            return
        }
        if session.index == 0 && session.answers.isEmpty && session.activityConsents.isEmpty { log("first_reveal_completed", game: session.game, stage: session.stage) }
        if NativeRules.requiresConsent(session.card) && !session.activityConsents.isEmpty { session.phase = "consent" }
        else if session.game == .timed && session.dailyKey != nil { session.phase = NativeRules.requiresConsent(session.card) ? "consent" : "prompt" }
        else if session.game == .curtain || session.game == .timed {
            session.phase = NativeRules.doorCards(session, history: archive.history).isEmpty ? (NativeRules.requiresConsent(session.card) ? "consent" : "prompt") : "doors"
        }
        else if session.game == .mind { session.phase = session.answers.isEmpty ? "answer" : "guess" }
        else if session.game == .sync || session.card?.kind == "choice" { session.phase = "answer" }
        else if session.game == .lines || session.game == .messages { session.phase = "write" }
        else if session.game == .moments { session.phase = "memory" }
        else if session.game == .unspoken { session.phase = "timerReady" }
        else if NativeRules.requiresConsent(session.card) { session.phase = "consent" }
        else if NativeGame.activeGames.contains(session.game) { session.phase = "prompt" }
        else { session.phase = session.card?.kind == "action" ? "timerReady" : "prompt" }
        if session.phase != "doors" { remember(session.card) }
        session.updatedAt = Date()
        archive.session = session
        persist()
        feedback()
    }

    func door(_ choice: Int) {
        guard var session = archive.session, session.phase == "doors" else { return }
        let choices = NativeRules.doorCards(session, history: archive.history)
        guard choices.indices.contains(choice) else { return }
        let chosen = choices[choice]
        if let target = session.cards.indices.dropFirst(session.index).first(where: { session.cards[$0].id == chosen.id }) {
            session.cards.swapAt(session.index, target)
        } else { session.cards[session.index] = chosen }
        session.route.append(choice)
        session.openedGiftCount = choices.count
        if session.game == .timed {
            switch NativeRules.giftStyle(chosen) {
            case "acting": session.journeyPath = "play"
            case "invention": session.journeyPath = "wonder"
            default: session.journeyPath = "heart"
            }
        } else {
            session.journeyPath = ["play", "heart", "wonder"][choice]
        }
        session.phase = session.game == .timed ? (NativeRules.requiresConsent(chosen) ? "consent" : "prompt") : (session.card?.kind == "action" ? "timerReady" : "prompt")
        remember(session.card)
        let firstVisible = recordFirstVisibleCard(&session)
        archive.session = session
        if firstVisible { log("first_reveal_completed", game: session.game, stage: session.stage) }
        persist()
        feedback()
    }

    func answer(_ value: String, year: Int? = nil) {
        guard var session = archive.session, !session.isFinished,
              ["answer", "guess", "write", "memory"].contains(session.phase) else { return }
        if session.roundGame == .mind && session.phase != "answer" { return }
        let trimmed = String(value.trimmingCharacters(in: .whitespacesAndNewlines).prefix(1200))
        guard !trimmed.isEmpty else { return }
        if session.card?.kind == "choice", session.card?.options?.contains(where: { $0.id == trimmed }) != true { return }
        if session.game == .moments {
            guard let year, (1900...(Calendar.current.component(.year, from: Date()) + 1)).contains(year) else { return }
            session.memories.append(.init(title: trimmed, year: year, role: session.actor))
        }
        session.answers[session.actor] = trimmed
        if session.roundGame == .mind {
            session.actor = session.otherRole
            session.phase = "guess"
            session.updatedAt = Date()
            archive.session = session
            persist()
            feedback()
            return
        }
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
                if session.game == .mind || session.game == .sync || session.card?.kind == "choice" {
                    let matched = session.answers["husband"] == session.answers["wife"]
                    if matched { session.score += 1 }
                    if session.game == .mind {
                        var attempts = session.guessAttempts ?? [:]
                        var correct = session.guessPoints ?? [:]
                        attempts[session.actor, default: 0] += 1
                        if matched { correct[session.actor, default: 0] += 1 }
                        session.guessAttempts = attempts
                        session.guessPoints = correct
                    }
                    session.streak = matched ? (session.streak ?? 0) + 1 : 0
                    session.bestStreak = max(session.bestStreak ?? 0, session.streak ?? 0)
                    session.points = (session.points ?? 0) + (matched ? 10 + min((session.streak ?? 1) - 1, 3) * 5 : 0)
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

    func revealMindChoice() {
        guard var session = archive.session, session.roundGame == .mind, session.phase == "guess",
              session.answers[session.otherRole] != nil else { return }
        session.phase = "mindReveal"
        archive.session = session
        persist()
        feedback()
    }

    // Both players hear the spoken guess; self-report the outcome once, then advance.
    func judgeMind(correct matched: Bool) {
        guard var session = archive.session, session.roundGame == .mind, session.phase == "mindReveal",
              session.answers[session.otherRole] != nil else { return }
        var attempts = session.guessAttempts ?? [:]
        var correct = session.guessPoints ?? [:]
        attempts[session.actor, default: 0] += 1
        if matched {
            correct[session.actor, default: 0] += 1
            session.score += 1
        }
        session.guessAttempts = attempts
        session.guessPoints = correct
        session.streak = matched ? (session.streak ?? 0) + 1 : 0
        session.bestStreak = max(session.bestStreak ?? 0, session.streak ?? 0)
        session.points = (session.points ?? 0) + (matched ? 10 + min((session.streak ?? 1) - 1, 3) * 5 : 0)
        session.phase = "result"
        if session.index == session.cards.count - 1 && canOfferBonus(session) {
            session.phase = "mindBonus"
            archive.session = session
            persist()
            feedback()
        } else {
            archive.session = session
            next(done: true)
        }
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

    // One shared confirmation, after both have agreed aloud.
    func consentToActivity() {
        guard var session = archive.session, NativeRules.requiresConsent(session.card),
              session.phase == "consent" else { return }
        session.activityConsents = ["husband", "wife"]
        session.actor = session.firstRole
        if let role = session.card?.role, ["husband", "wife"].contains(role) { session.actor = role }
        session.phase = "prompt"
        archive.session = session
        persist()
        feedback()
    }

    func timer() {
        guard var session = archive.session, session.phase == "timerReady", !NativeGame.activeGames.contains(session.game) else { return }
        if (session.game == .afterhours || session.game == .story && session.stage >= 4) && session.card?.kind == "action" && session.activityConsents.count != 2 { return }
        session.deadline = Date().addingTimeInterval(TimeInterval(session.card?.duration ?? 30))
        session.phase = "running"
        archive.session = session
        persist()
        feedback()
    }

    func next(done: Bool) {
        guard var session = archive.session, !session.isFinished else { return }
        if done {
            guard ["prompt", "result", "running", "timeline", "followup", "mindBonus"].contains(session.phase) else { return }
            if NativeRules.requiresConsent(session.card) && session.activityConsents.count != 2 { return }
            if session.phase == "timeline" && !session.timelineChecked { return }
            if session.phase == "running" && session.game != .unspoken {
                guard let deadline = session.deadline, deadline <= Date() else { return }
            }
            session.completed += 1
            if session.game == .unspoken { session.score += 1 }
            archive.completedMoments += 1
        }
        let previousStage = session.stage
        let previousCard = session.card
        if done {
            if session.completed == 1 { log("first_interaction_completed", game: session.game, stage: session.stage) }
            if session.card?.kind == "action" { log("challenge_completed", game: session.game, stage: session.stage) }
        } else { log("card_skipped", game: session.game, stage: session.stage) }
        if !done, let card = session.card {
            var skipped = session.skippedTags ?? [:]
            for tag in card.tags { skipped[tag] = min(3, (skipped[tag] ?? 0) + 1) }
            session.skippedTags = skipped
        }
        // Time is an invitation, not a reason to cut a private conversation short.
        session.durationExpired = session.settings.durationMinutes > 0 && Date().timeIntervalSince(session.startedAt) >= Double(session.settings.durationMinutes * 60)
        session.index += 1
        session.openedGiftCount = nil
        session.roundBridge = nil
        if session.settings.journeyEnabled == true {
            NativeRules.prioritize(&session, history: archive.history)
            if done, let previousCard {
                NativeRules.linkNextRound(&session, previous: previousCard, history: archive.history)
            }
        }
        if session.game == .story, !session.isFinished, session.dailyKey == nil, session.weeklyKey == nil, session.roundBridge == nil {
            session.roundBridge = NativeRules.stageBridge(from: previousStage, to: session.stage)
        }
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
        session.memories = []
        session.timelineOrder = []
        session.timelineChecked = false
        session.followup = nil
        openActiveRound(&session)
        session.updatedAt = Date()
        if session.isFinished {
            if let dailyKey = session.dailyKey, session.completed > 0 { archive.completedDailyKey = dailyKey }
            if let weeklyKey = session.weeklyKey, session.completed > 0 { archive.completedWeeklyKey = weeklyKey }
            if session.settings.deleteMessagesAfterSession { session.memories = []; session.savedLetters = [] }
            if session.completed > 0 {
                archive.completedSessions += 1
                if !archive.playedGames.contains(session.game.rawValue) { archive.playedGames.append(session.game.rawValue) }
                grantAchievements(session)
                log("session_completed", game: session.game)
            } else {
                log("session_abandoned", game: session.game)
            }
        }
        if done && (session.isFinished || session.stage != previousStage) { log("stage_completed", game: session.game, stage: previousStage) }
        let firstVisible = recordFirstVisibleCard(&session)
        archive.session = session
        if firstVisible { log("first_reveal_completed", game: session.game, stage: session.stage) }
        persist()
        feedback(finish: session.isFinished)
    }

    // Upgrade sessions saved by older handoff and timer-based versions.
    func resumeLegacyStoryPath() {
        guard var session = archive.session, !session.isFinished, NativeGame.activeGames.contains(session.game) else { return }
        if session.roundGame == .mind {
            if ["hidden", "path"].contains(session.phase) {
                openActiveRound(&session)
            } else { return }
        } else if session.game == .timed {
            guard ["hidden", "path", "timerReady", "running"].contains(session.phase) else { return }
            session.deadline = nil
            if !session.activityConsents.isEmpty {
                session.phase = session.activityConsents.count == 2 ? "prompt" : "consent"
            } else if ["timerReady", "running"].contains(session.phase) {
                session.phase = NativeRules.requiresConsent(session.card) ? "consent" : "prompt"
            } else { openActiveRound(&session) }
        } else {
            guard ["hidden", "path", "answer", "guess", "result", "timerReady", "running"].contains(session.phase) else { return }
            session.answers = [:]
            session.deadline = nil
            session.actor = session.firstRole
            if let role = session.card?.role, ["husband", "wife"].contains(role) { session.actor = role }
            openActiveRound(&session)
        }
        archive.session = session
        persist()
    }

    func chooseFollowup(_ path: String) {
        guard var session = archive.session, session.game == .lines, session.phase == "result", ["listen", "plan", "play"].contains(path) else { return }
        session.followup = path; session.phase = "followup"; session.answers = [:]
        archive.session = session; persist()
    }

    private func bonusChoices(_ session: NativeSession) -> [LibraryCard] {
        let used = Set(session.cards.map(\.id))
        let candidates = (session.reserve ?? []).filter { !used.contains($0.id) }
        let fresh = candidates.filter { !archive.history.contains($0.id) }
        return Array((fresh + candidates.filter { archive.history.contains($0.id) }).prefix(2))
    }

    private func canOfferBonus(_ session: NativeSession) -> Bool {
        session.game == .mind && session.dailyKey == nil && session.weeklyKey == nil && (session.bestStreak ?? 0) >= 3 &&
        session.bonusAccepted != true && bonusChoices(session).count == 2
    }

    func bonus() {
        guard var session = archive.session, ["mindBonus", "result"].contains(session.phase),
              canOfferBonus(session) else { return }
        let final = session.phase == "mindBonus"
        session.cards.append(contentsOf: bonusChoices(session))
        session.bonusAccepted = true
        archive.session = session
        if final { next(done: true) }
        else { persist() }
    }

    func finishMindBonus() {
        guard archive.session?.phase == "mindBonus" else { return }
        next(done: true)
    }

    func erasePrivateAnswers() {
        guard var session = archive.session else { return }
        session.answers = [:]
        session.savedLetters = []
        session.memories = []
        session.timelineOrder = []
        session.revealAt = nil
        if !session.isFinished {
            session.phase = "hidden"
            session.actor = session.firstRole
            openActiveRound(&session)
        }
        archive.session = session
        persist()
    }

    func end() {
        if let session = archive.session, !session.isFinished { log("session_abandoned", game: session.game) }
        archive.session = nil
        showSession = false
        persist()
    }

    func pause() {
        showSession = false
        persist()
    }

    func clearHistory() {
        archive.history = []
        persist()
    }

    func eraseAll() {
        do {
            if persistLocally { try store.erase() }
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
        guard session.completed > 0 else { return }
        var candidates = ["different-night"]
        if session.game == .story { candidates.append("first-story") }
        if [.sync, .mind].contains(session.game) && session.score >= 3 { candidates.append("same-wave") }
        if archive.playedGames.count >= 3 { candidates.append("different-night") }
        if archive.completedMoments >= 10 { candidates.append("ten-moments") }
        if session.game == .mind && session.score >= 3 { candidates.append("know-you") }
        if archive.completedSessions >= 5 { candidates.append("new-story") }
        for id in candidates where !archive.achievements.contains(where: { $0.id == id }) {
            archive.achievements.append(.init(id: id))
            log("achievement_unlocked", game: session.game)
        }
    }
}
