import Foundation

struct Localized: Codable, Equatable {
    var ar: String
    var en: String

    func text(_ language: Language) -> String { language == .ar ? ar : en }
}

enum Language: String, Codable {
    case ar, en
    static var initial: Self { Locale.preferredLanguages.first?.hasPrefix("ar") == true ? .ar : .en }
    func text(_ ar: String, _ en: String) -> String { self == .ar ? ar : en }
    func number(_ value: Int) -> String {
        value.formatted(.number.locale(Locale(identifier: self == .ar ? "ar_SA@numbers=arab" : "en")))
    }
}

enum NativeGame: String, CaseIterable, Codable, Identifiable {
    case story, mind, lines, moments, unspoken, sync, timed, curtain, messages, afterhours
    static let activeGames: [NativeGame] = [.story, .mind, .timed, .afterhours]
    var id: String { rawValue }
    var title: Localized {
        switch self {
        case .story: return .init(ar: "حكايتنا", en: "Our Story")
        case .mind: return .init(ar: "على بالك", en: "On Your Mind")
        case .lines: return .init(ar: "بين السطور", en: "Between the Lines")
        case .moments: return .init(ar: "أول مرة", en: "First Moments")
        case .unspoken: return .init(ar: "نظرة تكفي", en: "Unspoken")
        case .sync: return .init(ar: "نفس الموجة", en: "In Sync")
        case .timed: return .init(ar: "لحظة لك", en: "Your Moment")
        case .curtain: return .init(ar: "خلف الستار", en: "Behind the Curtain")
        case .messages: return .init(ar: "لك وحدك", en: "Just for You")
        case .afterhours: return .init(ar: "آخر السهرة", en: "After Hours")
        }
    }
    var summary: Localized {
        switch self {
        case .story: return .init(ar: "خمس جزر. نبدأ بضحكة ونوصل للحظتنا.", en: "Five islands. Start with a laugh and find your moment.")
        case .mind: return .init(ar: "اختر بسرّك، وخل شريكك يتوقع وش على بالك.", en: "Make a secret choice. See whether your partner can guess it.")
        case .lines: return .init(ar: "نص جملة منك، وحكاية كاملة بينكم.", en: "Finish a thought. Discover the story between your words.")
        case .moments: return .init(ar: "نفس الذكرى، وتفاصيل يشوفها كل واحد بطريقته.", en: "One shared past, remembered in two different ways.")
        case .unspoken: return .init(ar: "مثّلها بدون كلام، وشوف مين يفهم الإشارة.", en: "Act it out. Let a look or a gesture do the talking.")
        case .sync: return .init(ar: "اختيارات سرية تلتقي على موجة وحدة.", en: "Choose in private and see where your answers meet.")
        case .timed: return .init(ar: "تحدٍّ مخفي، ولحظة تختارون تعيشونها.", en: "A hidden challenge. A moment you choose to share.")
        case .curtain: return .init(ar: "باب تختاره، وطريق جديد كل مرة.", en: "Choose a door. Discover a different path each time.")
        case .messages: return .init(ar: "كلام لك وحدك، ينفتح بالوقت اللي تتفقون عليه.", en: "Words just for you, opened at a time you both choose.")
        case .afterhours: return .init(ar: "نهدّي العالم، ونخلي باقي الليلة لنا.", en: "Let the world grow quiet. The rest of tonight is yours.")
        }
    }
    var symbol: String {
        switch self {
        case .story: return "water.waves"
        case .mind: return "circle.lefthalf.filled"
        case .lines: return "text.cursor"
        case .moments: return "clock.arrow.circlepath"
        case .unspoken: return "theatermasks"
        case .sync: return "waveform.path"
        case .timed: return "hourglass"
        case .curtain: return "door.left.hand.open"
        case .messages: return "capsule.portrait"
        case .afterhours: return "moon.stars"
        }
    }
    var isFree: Bool { self == .mind || self == .unspoken }
    var collectsPair: Bool { [.mind, .sync, .lines, .moments, .messages].contains(self) }
}

struct LibraryOption: Codable, Identifiable, Equatable {
    var id: String
    var label: Localized
}

struct LibraryCard: Codable, Identifiable, Equatable {
    var id: String
    var game: String
    var stage: Int
    var age: Int
    var kind: String
    var title: Localized
    var text: Localized
    var options: [LibraryOption]?
    var duration: Int?
    var tags: [String]
    var role: String
    var premium: Bool
    var intro: Bool? = nil
}

struct PlayerSettings: Codable, Equatable {
    var husband = ""
    var wife = ""
    var relationshipAge = 1
    var rounds = 5
    var durationMinutes = 5
    var level = 5
    var partnerLevel: Int? = nil
    var journeyEnabled: Bool? = true
    var analyticsEnabled: Bool? = false
    var starlight: Bool? = false
    var effectiveLevel: Int { min(level, partnerLevel ?? level) }
    var excludedTags: [String] = []
    var preferredTags: [String] = []
    var sound = false
    var music: Bool? = nil
    var haptics = true
    var messageDelaySeconds = 30
    var deleteMessagesAfterSession = true
}

struct MemoryEntry: Codable, Identifiable, Equatable {
    var id = UUID().uuidString
    var title: String
    var year: Int
    var role: String
}

struct SavedLetters: Codable, Identifiable {
    var id = UUID().uuidString
    var husband: String
    var wife: String
}

struct NativeSession: Codable, Identifiable {
    var id = UUID().uuidString
    var game: NativeGame
    var settings: PlayerSettings
    var cards: [LibraryCard]
    var index = 0
    var firstRole = "husband"
    var actor = "husband"
    var phase = "hidden"
    var completed = 0
    var score = 0
    var answers: [String: String] = [:]
    var savedLetters: [SavedLetters] = []
    var memories: [MemoryEntry] = []
    var timelineOrder: [String] = []
    var timelineChecked = false
    var deadline: Date?
    var revealAt: Date?
    var revealConsents: [String] = []
    var activityConsents: [String] = []
    var route: [Int] = []
    var startedAt = Date()
    var updatedAt = Date()
    var durationExpired = false
    var journeyPath: String? = nil
    var skippedTags: [String: Int]? = nil
    var streak: Int? = nil
    var bestStreak: Int? = nil
    var points: Int? = nil
    var followup: String? = nil
    var reserve: [LibraryCard]? = nil
    var bonusAccepted: Bool? = nil
    var isFinished: Bool { index >= cards.count }
    var card: LibraryCard? { isFinished ? nil : cards[index] }
    var stage: Int { card?.stage ?? 5 }
    var otherRole: String { actor == "husband" ? "wife" : "husband" }
    var progress: Double { Double(index) / Double(max(cards.count, 1)) }
    var pairReady: Bool { answers["husband"] != nil && answers["wife"] != nil }
}

struct Achievement: Codable, Identifiable {
    var id: String
    var unlockedAt = Date()
}

struct UserArchive: Codable {
    var version = 2
    var settings = PlayerSettings()
    var session: NativeSession?
    var history: [String] = []
    var achievements: [Achievement] = []
    var customCards: [LibraryCard] = []
    var completedSessions = 0
    var completedMoments = 0
    var playedGames: [String] = []
    var events: [ProductEvent]? = nil
}

struct ProductEvent: Codable {
    var name: String
    var at: Date
    var game: NativeGame?
    var stage: Int?
    static let names: Set<String> = ["app_opened", "onboarding_started", "onboarding_completed", "game_selected", "session_started", "first_interaction_completed", "first_reveal_completed", "stage_completed", "challenge_completed", "card_skipped", "session_completed", "session_abandoned", "session_resumed", "achievement_unlocked", "paywall_viewed", "purchase_started", "purchase_completed", "purchase_cancelled", "purchase_restored"]
}

enum WeeklyInvitation {
    static func index(at date: Date = Date()) -> Int {
        let monday = Date(timeIntervalSince1970: 4 * 86400)
        let week = Int(floor((date.timeIntervalSince(monday) + 3 * 3600) / (7 * 86400)))
        return ((week % 5) + 5) % 5
    }
    static var game: NativeGame { [.timed, .mind, .story, .afterhours, .story][index()] }
    static func title(_ language: Language) -> String {
        let ar = ["ليلة الضحك", "تحدي معرفة الشريك", "حكاية من أول وجديد", "ليلة المفاجآت الصغيرة", "خمس لحظات لنا"]
        let en = ["A night for laughter", "How well do you know each other?", "A story worth returning to", "Little surprises tonight", "Five moments for us"]
        return language.text(ar[index()], en[index()])
    }
}

enum NativeRules {
    static func library(bundle: Bundle = .main) throws -> [LibraryCard] {
        guard let url = bundle.url(forResource: "library", withExtension: "json") else {
            throw CocoaError(.fileNoSuchFile)
        }
        let cards = try JSONDecoder().decode([LibraryCard].self, from: Data(contentsOf: url))
        guard cards.count >= 1_000, Set(cards.map(\.id)).count == cards.count else {
            throw CocoaError(.fileReadCorruptFile)
        }
        return cards
    }

    private static let previewIDs: Set<String> = [
        "mind-001", "mind-002", "mind-003", "mind-004", "mind-006", "mind-007",
        "mind-009", "mind-010", "mind-011", "mind-012", "mind-013", "mind-014",
        "mind-015", "mind-016", "mind-017", "mind-019", "mind-020", "mind-021",
        "mind-022", "mind-024", "mind-026", "mind-028", "mind-030", "mind-032",
        "timed-001", "timed-002", "timed-003", "timed-004", "timed-005", "timed-006",
        "timed-008", "timed-009", "timed-010", "timed-012", "timed-013", "timed-014",
        "timed-019", "timed-020", "timed-021", "timed-022", "afterhours-001", "afterhours-002",
        "afterhours-003", "afterhours-004", "afterhours-005", "afterhours-006", "afterhours-007", "afterhours-008",
        "afterhours-009", "afterhours-010", "afterhours-011", "afterhours-012", "afterhours-014", "afterhours-015",
        "afterhours-018", "afterhours-019"
    ]

    static func isPreviewCard(_ card: LibraryCard) -> Bool {
        switch card.game {
        case "story": return !card.premium && card.stage == 1
        case "mind", "timed", "afterhours": return previewIDs.contains(card.id)
        default: return !card.premium && card.game == "unspoken"
        }
    }

    static func makeSession(game: NativeGame, settings: PlayerSettings, library: [LibraryCard], history: [String], unlocked: Bool) -> NativeSession? {
        guard unlocked || NativeGame.activeGames.contains(game) || game.isFree else { return nil }
        let age = settings.relationshipAge
        let cards = library.filter {
            $0.game == game.rawValue && ($0.age == 0 || $0.age == age) &&
            !$0.tags.contains(where: settings.excludedTags.contains) &&
            (unlocked || isPreviewCard($0)) && $0.stage <= settings.effectiveLevel
        }
        let seen = history.enumerated().reduce(into: [String: Int]()) { $0[$1.element] = $1.offset }
        let preferred = Set(settings.preferredTags)
        let ordered = cards.shuffled().sorted { left, right in
            if (seen[left.id] == nil) != (seen[right.id] == nil) { return seen[left.id] == nil }
            if game == .story && (left.intro == true) != (right.intro == true) { return left.intro == true }
            let leftPreference = !preferred.isDisjoint(with: left.tags)
            let rightPreference = !preferred.isDisjoint(with: right.tags)
            if leftPreference != rightPreference { return leftPreference }
            if left.age != right.age { return left.age == age }
            return (seen[left.id] ?? -1) < (seen[right.id] ?? -1)
        }
        let selected: [LibraryCard]
        if game == .story || game == .afterhours {
            let stages = Set(ordered.map(\.stage)).sorted()
            guard !stages.isEmpty else { return nil }
            let target = min(ordered.count, max(settings.rounds, stages.count))
            var buckets = stages.map { stage in ordered.filter { $0.stage == stage } }
            var chosen: [LibraryCard] = []
            while chosen.count < target {
                for index in buckets.indices where !buckets[index].isEmpty && chosen.count < target {
                    chosen.append(buckets[index].removeFirst())
                }
            }
            selected = chosen.sorted { $0.stage < $1.stage }
        } else {
            selected = Array(ordered.prefix(max(1, settings.rounds)))
        }
        guard !selected.isEmpty else { return nil }
        var session = NativeSession(game: game, settings: settings, cards: selected)
        session.reserve = ordered
        return session
    }

    static func prioritize(_ session: inout NativeSession) {
        guard let current = session.card, !(session.index == 0 && current.intro == true) else { return }
        let pathTags = session.journeyPath == "play" ? ["play", "adventure"] : session.journeyPath == "heart" ? ["memories", "appreciation", "support"] : session.journeyPath == "wonder" ? ["plans", "expression", "dreams"] : []
        let used = Set(session.cards.map(\.id))
        let role = session.index % 2 == 0 ? "husband" : "wife"
        func score(_ card: LibraryCard) -> Int {
            let avoided = card.tags.reduce(0) { $0 + (session.skippedTags?[$1] ?? 0) }
            return (Set(card.tags).isDisjoint(with: pathTags) ? 0 : 4) - avoided * 2
        }
        var best = current
        for card in session.reserve ?? [] where !used.contains(card.id) && card.stage == current.stage && ["either", "together", role].contains(card.role) {
            if score(card) > score(best) { best = card }
        }
        session.cards[session.index] = best
    }

    static func doorCards(_ session: NativeSession) -> [LibraryCard] {
        let used = Set(session.cards.prefix(session.index).map(\.id))
        var available = (session.reserve ?? Array(session.cards.dropFirst(session.index))).filter {
            !used.contains($0.id) && ["either", "together", session.actor].contains($0.role)
        }
        var result: [LibraryCard] = []
        for kind in ["action", "question", "question"] {
            guard let card = available.first(where: { $0.kind == kind }) ?? available.first else { break }
            result.append(card); available.removeAll { $0.id == card.id }
        }
        return result
    }

    static func valid(_ session: NativeSession) -> Bool {
        !session.cards.isEmpty && session.index >= 0 && session.index <= session.cards.count &&
        Set(session.cards.map(\.id)).count == session.cards.count &&
        ["husband", "wife"].contains(session.actor) &&
        ["husband", "wife"].contains(session.firstRole) &&
        session.cards.allSatisfy { $0.game == session.game.rawValue && (1...5).contains($0.stage) }
    }
}

enum NativeLegalDocument: String, Identifiable, CaseIterable {
    case privacy, terms
    var id: String { rawValue }
    func title(_ language: Language) -> String {
        self == .privacy ? language.text("سياسة الخصوصية", "Privacy policy") : language.text("شروط الاستخدام", "Terms of use")
    }
    func text(_ language: Language, bundle: Bundle = .main) throws -> String {
        guard let url = bundle.url(forResource: rawValue, withExtension: "md") else { throw CocoaError(.fileNoSuchFile) }
        let source = try String(contentsOf: url, encoding: .utf8)
        let marker = language == .ar ? "## العربية" : "## English"
        guard let start = source.range(of: marker)?.upperBound else { throw CocoaError(.fileReadCorruptFile) }
        let remainder = source[start...]
        let end = remainder.range(of: "\n## ")?.lowerBound ?? source.endIndex
        return source[start..<end].trimmingCharacters(in: .whitespacesAndNewlines)
    }
}
