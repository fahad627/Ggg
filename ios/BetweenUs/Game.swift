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
    // Native-only editorial overrides; preserve card identity and entitlement.
    private static let playfulEdits: [String: (Localized, Localized)] = [
        "timed-001": (.init(ar: "إعلان فاخر", en: "Premium advert"), .init(ar: "سوّ إعلان لشريكك كأنه منتج فاخر. اذكر ثلاث صفات حلوة فيه وخله يختار أحلى عبارة.", en: "Make a luxury advert for your partner. Name three qualities you love and let them pick the best line.")),
        "timed-002": (.init(ar: "موعد مستحيل", en: "Impossible date"), .init(ar: "كل واحد يخترع دعوة لموعد بأغرب مكان خيالي، والثاني يرد كأنه عميل VIP.", en: "Invent a date invitation for the strangest imaginary location. Your partner replies like a VIP guest.")),
        "timed-003": (.init(ar: "نشرة الأخبار", en: "Breaking news"), .init(ar: "قدموا نشرة أخبار عن ثلاث شغلات حلوة صارت اليوم، بأسلوب مذيعين جادين جدًا.", en: "Report three good things from today as extremely serious news anchors.")),
        "timed-004": (.init(ar: "ستاند أب", en: "Stand-up"), .init(ar: "كل واحد يحكي أطرف موقف صار له هالأسبوع، كأنه على مسرح كوميدي.", en: "Each retell your funniest moment this week like a stand-up comedian.")),
        "timed-005": (.init(ar: "جائزة السنة", en: "Award of the year"), .init(ar: "اخترع جائزة لشريكك عن صفة تحبها فيه، وقدّمها بخطاب رسمي مبالغ فيه.", en: "Invent an award for a quality you love in your partner and present it with an exaggerated formal speech.")),
        "timed-006": (.init(ar: "رسالة من المستقبل", en: "Message from the future"), .init(ar: "تخيلوا إنكم بعد خمسين سنة. كل واحد يقول للثاني جملة حب من ذاك الزمن.", en: "Imagine yourselves fifty years from now. Each say a loving line from that future.")),
        "timed-009": (.init(ar: "ممنوع الضحك", en: "Try not to laugh"), .init(ar: "طالعوا بعض، وكل واحد يسوي أغرب تعبير وجه يقدر عليه. أول واحد يضحك يخترع لقبًا مضحكًا لنفسه.", en: "Look at each other and make your funniest faces. The first to laugh invents a silly nickname for themselves.")),
        "timed-012": (.init(ar: "عنوان الفيلم", en: "Movie title"), .init(ar: "لو جلستكم الليلة فيلم كوميدي، كل واحد يقترح عنوان والثاني يسوي صوت الإعلان.", en: "If tonight were a comedy film, each pitch a title and let the other voice its trailer.")),
        "timed-013": (.init(ar: "حروف الغزل", en: "Alphabet affection"), .init(ar: "اختاروا حرفًا من اسم كل واحد، واخترعوا مجاملة طريفة تبدأ فيه.", en: "Pick a letter from each of your names and invent a playful compliment beginning with it.")),
        "timed-019": (.init(ar: "نداء المطار", en: "Airport announcement"), .init(ar: "واحد يصير مذيع مطار يعلن رحلة خيالية، والثاني يعطي تعليمات ركاب غريبة. بدّلوا الأدوار.", en: "One makes an imaginary flight announcement; the other gives absurd passenger instructions. Swap roles.")),
        "timed-021": (.init(ar: "تقليد الحماس", en: "Excitement impression"), .init(ar: "قلّدوا حماس بعض لشي تحبونه، بلطف ومن غير تجريح. خمنوا وش الشي.", en: "Kindly imitate each other's excitement about something you love. Guess what it is.")),
        "timed-030": (.init(ar: "رسمة بالهواء", en: "Air drawing"), .init(ar: "ارسم بإصبعك شكلًا بالهواء، وخل شريكك يخمّن. بدّلوا الأدوار.", en: "Draw a shape in the air and let your partner guess. Swap roles.")),
        "timed-040": (.init(ar: "حكاية بالمقلوب", en: "Backward story"), .init(ar: "ابدؤوا بنهاية رحلة خيالية، وكل واحد يضيف جملة ترجعكم خطوة للوراء لين توصلون للبداية.", en: "Start at the end of an imaginary trip and take turns adding sentences backward until you reach the beginning.")),
        "timed-049": (.init(ar: "كلمتين وبس", en: "Two words only"), .init(ar: "ألفوا قصة سوا، كل واحد يضيف كلمتين فقط في دوره. شوفوا وين توديكم السالفة.", en: "Build a story together, adding only two words per turn. See where it takes you.")),
        "timed-055": (.init(ar: "ثلاثة أصوات", en: "Three sounds"), .init(ar: "مثّل قصة قصيرة بثلاثة أصوات بدون كلام، وخل شريكك يفسّرها. بعدين بدّلوا.", en: "Tell a tiny story using three sounds and no words. Let your partner interpret it, then swap."))
    ]

    static func editedCard(_ original: LibraryCard) -> LibraryCard {
        var card = original
        if let edit = playfulEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
        }
        if card.id == "story-r3-t12-v1" {
            card.text = .init(ar: "متى حسّيت إني فهمت وش تحتاج قبل ما تقوله؟", en: "When did you feel I understood what you needed before you asked?")
        }
        return card
    }

    static func library(bundle: Bundle = .main) throws -> [LibraryCard] {
        guard let url = bundle.url(forResource: "library", withExtension: "json") else {
            throw CocoaError(.fileNoSuchFile)
        }
        let cards = try JSONDecoder().decode([LibraryCard].self, from: Data(contentsOf: url))
        guard cards.count >= 1_000, Set(cards.map(\.id)).count == cards.count else {
            throw CocoaError(.fileReadCorruptFile)
        }
        return cards.map(editedCard)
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
