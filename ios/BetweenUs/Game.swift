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
    static let presentedGames: [NativeGame] = [.story]
    var presentedGame: NativeGame { [.mind, .timed, .afterhours].contains(self) ? .story : self }
    var id: String { rawValue }
    var title: Localized {
        switch self {
        case .story: return .init(ar: "سوا", en: "Together")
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
        case .story: return .init(ar: "سوالف وضحك وتخمين وتحديات، لين توصلون للحظات الغزل والكلام من القلب.", en: "Talk, laugh, guess and play, then share affectionate moments as you grow closer.")
        case .mind: return .init(ar: "كل واحد يختار بالسر، والثاني يخمّن. شوفوا وش تعرفون عن بعض ووش يفاجئكم!", en: "Take turns choosing in secret and guessing each other’s answers. See what surprises you!")
        case .lines: return .init(ar: "نص جملة منك، وحكاية كاملة بينكم.", en: "Finish a thought. Discover the story between your words.")
        case .moments: return .init(ar: "نفس الذكرى، وتفاصيل يشوفها كل واحد بطريقته.", en: "One shared past, remembered in two different ways.")
        case .unspoken: return .init(ar: "مثّلها بدون كلام، وشوف مين يفهم الإشارة.", en: "Act it out. Let a look or a gesture do the talking.")
        case .sync: return .init(ar: "اختيارات سرية تلتقي على موجة وحدة.", en: "Choose in private and see where your answers meet.")
        case .timed: return .init(ar: "افتحوا هدية واكشفوا تحديكم: حركات، ألعاب كلام وارتجال وضحك.", en: "Open a mystery gift for a challenge: movement, word games, improvisation and laughter.")
        case .curtain: return .init(ar: "باب تختاره، وطريق جديد كل مرة.", en: "Choose a door. Discover a different path each time.")
        case .messages: return .init(ar: "كلام لك وحدك، ينفتح بالوقت اللي تتفقون عليه.", en: "Words just for you, opened at a time you both choose.")
        case .afterhours: return .init(ar: "لحظات غزل وحنان تعيشونها الحين، على راحتكم وبدون نقاط أو منافسة.", en: "Share affectionate, romantic moments right now, at your pace, without scores or competition.")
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
        case .timed: return "gift"
        case .curtain: return "door.left.hand.open"
        case .messages: return "capsule.portrait"
        case .afterhours: return "moon.stars"
        }
    }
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
    // Legacy shared-catalog / saved-session field. Never gates iOS access.
    var premium: Bool
    var intro: Bool? = nil
}

struct PlayerSettings: Codable, Equatable {
    var husband = ""
    var wife = ""
    var relationshipAge = 1
    var rounds = 10
    var durationMinutes = 0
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
    var guessPoints: [String: Int]? = nil
    var guessAttempts: [String: Int]? = nil
    var dailyKey: String? = nil
    var openedGiftCount: Int? = nil
    var roundBridge: Localized? = nil
    var weeklyKey: String? = nil
    var funFeedback: String? = nil
    var firstRevealRecorded: Bool? = nil
    var curatedPresentation: Bool? = nil
    var combinedJourney: Bool? = nil
    var roundGame: NativeGame { combinedJourney == true && card?.game == "mind" ? .mind : game }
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
    var version = 3
    var settings = PlayerSettings()
    var session: NativeSession?
    var history: [String] = []
    var achievements: [Achievement] = []
    var customCards: [LibraryCard] = []
    var completedSessions = 0
    var completedMoments = 0
    var playedGames: [String] = []
    var events: [ProductEvent]? = nil
    var completedDailyKey: String? = nil
    var completedWeeklyKey: String? = nil
}

struct ProductEvent: Codable {
    var name: String
    var at: Date
    var game: NativeGame?
    var stage: Int?
    static let names: Set<String> = ["app_opened", "onboarding_started", "onboarding_completed", "game_selected", "session_started", "first_interaction_completed", "first_reveal_completed", "stage_completed", "challenge_completed", "card_skipped", "session_completed", "session_abandoned", "session_resumed", "session_fun_high", "session_fun_neutral", "session_fun_low", "achievement_unlocked"]
}

enum WeeklyInvitation {
    static func index(at date: Date = Date()) -> Int {
        let monday = Date(timeIntervalSince1970: 4 * 86400)
        let week = Int(floor((date.timeIntervalSince(monday) + 3 * 3600) / (7 * 86400)))
        return ((week % 5) + 5) % 5
    }
    static var game: NativeGame { [.timed, .mind, .story, .afterhours, .story][index()] }
    static func key(at date: Date = Date()) -> String {
        let monday = Date(timeIntervalSince1970: 4 * 86400)
        return String(Int(floor((date.timeIntervalSince(monday) + 3 * 3600) / (7 * 86400))))
    }
    static func title(_ language: Language) -> String {
        let ar = ["ليلة الضحك", "تحدي معرفة الشريك", "حكاية من أول وجديد", "ليلة المفاجآت الصغيرة", "خمس لحظات لنا"]
        let en = ["A night for laughter", "How well do you know each other?", "A story worth returning to", "Little surprises tonight", "Five moments for us"]
        return language.text(ar[index()], en[index()])
    }
}

enum DailyInvitation {
    static func day(at date: Date = Date()) -> Int {
        Int(floor((date.timeIntervalSince1970 + 3 * 3600) / 86400))
    }
    static func key(at date: Date = Date()) -> String { String(day(at: date)) }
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
        "timed-055": (.init(ar: "ثلاثة أصوات", en: "Three sounds"), .init(ar: "مثّل قصة قصيرة بثلاثة أصوات بدون كلام، وخل شريكك يفسّرها. بعدين بدّلوا.", en: "Tell a tiny story using three sounds and no words. Let your partner interpret it, then swap.")),
        "timed-007": (.init(ar: "صورة مستحيلة", en: "Impossible photo"), .init(ar: "تخيلوا صورة لكم على غلاف مجلة من المستقبل. كل واحد يختار المكان والوقفة، ومثّلوا الصورة سوا.", en: "Imagine yourselves on a magazine cover from the future. Each choose a location and a pose, then recreate it together.")),
        "timed-008": (.init(ar: "وكالة مواعيد", en: "Date agency"), .init(ar: "كل واحد يسوّق لموعد بسيط يخطط له: وين تروحون وش تسوون؟ الثاني يختار أحلى تفصيل.", en: "Pitch a simple date to your partner: where would you go and what would you do? They pick the best detail.")),
        "timed-010": (.init(ar: "جائزة البطل الخفي", en: "Unsung hero award"), .init(ar: "اشكروا بعض على شغلتين عادة ما ينتبه لها أحد، وقدّموا لكل وحدة اسم جائزة طريف.", en: "Thank each other for two things that often go unnoticed, and invent a funny award for each.")),
        "timed-011": (.init(ar: "ريموت المزاج", en: "Mood remote"), .init(ar: "لو عندكم ريموت يضبط مزاجكم، كل واحد يخترع زرين يريحونه ويشرح وظيفتهم.", en: "Imagine a remote that improves your mood. Each invent two buttons and explain what they do.")),
        "timed-014": (.init(ar: "ناقد الذوق", en: "Taste critic"), .init(ar: "رشح لشريكك أكلة أو كتاب أو أغنية تناسبه، وقدّمها كأنك ناقد مشهور.", en: "Recommend a dish, book or song for your partner and present it like a famous critic.")),
        "timed-015": (.init(ar: "إعلان بكرة", en: "Tomorrow's trailer"), .init(ar: "اتفقوا على شي بسيط تتحمسون له بكرة، وسووا له إعلان فيلم بصوت درامي.", en: "Choose something small to look forward to tomorrow and make a dramatic movie trailer for it.")),
        "timed-016": (.init(ar: "ترقية الجلسة", en: "Upgrade tonight"), .init(ar: "كل واحد يقترح تغيير يخلي جلستكم أروق، كأنكم تصممون جناح فندق لكم.", en: "Each suggest one thing to make tonight more relaxing, as if designing your own hotel suite.")),
        "timed-017": (.init(ar: "غزل بصوت مذيع", en: "Radio romance"), .init(ar: "كل واحد يقول كلمة حلوة للثاني بصوت مذيع إذاعة ليلية، إذا ودكم.", en: "If you like, each say something sweet in the voice of a late-night radio host.")),
        "timed-018": (.init(ar: "إشارة سرية", en: "Secret signal"), .init(ar: "اخترعوا إشارة تعني أبي أقعد جنبك. إذا ودكم الاثنين، جربوها الحين.", en: "Invent a signal that means I want to sit beside you. Try it now if you both want to.")),
        "timed-020": (.init(ar: "طلعة بميزانية صفر", en: "Zero-budget date"), .init(ar: "تحدوا بعض: مين يقترح أمتع طلعة بدون ما يصرف ريال؟ اختاروا الفكرة اللي ودكم تجربونها.", en: "Challenge each other to pitch the most fun outing that costs nothing. Pick one you would like to try.")),
        "timed-022": (.init(ar: "أمنية على الهوا", en: "Wish on air"), .init(ar: "كل واحد يقدم أمنية بسيطة يقدر الثاني يساعده فيها هالأسبوع، كأنه ضيف ببرنامج إذاعي.", en: "Each share a small wish your partner could help with this week, like a guest on a radio show.")),
        "timed-023": (.init(ar: "يوم بكلمتين", en: "Two-word day"), .init(ar: "كل واحد يوصف يومه بكلمتين غريبتين، والثاني يحاول يخمّن قصتهن.", en: "Describe your day in two unusual words and let your partner guess the story behind them.")),
        "timed-024": (.init(ar: "منيو الذكريات", en: "Memory menu"), .init(ar: "اختاروا ثلاث أكلات تذكركم بمواقف سوا، وسموا كل أكلة باسم الموقف.", en: "Choose three foods tied to shared memories and rename each dish after its story.")),
        "timed-025": (.init(ar: "فرقة بيننا", en: "Our band"), .init(ar: "إذا ودكم، كل واحد يدندن لحن يعرفه والثاني يحاول يخمّنه. الغلط جزء من الضحك.", en: "If you like, each hum a familiar tune and let the other guess. Mistakes are part of the fun.")),
        "timed-026": (.init(ar: "مشروعنا الخيالي", en: "Our little project"), .init(ar: "اختاروا فكرة حلوة ودكم تسوونها سوا. كل واحد يخترع لها اسم مشروع ويقترح أول خطوة.", en: "Pick something you would like to do together. Each invent a project name and suggest the first step.")),
        "timed-027": (.init(ar: "كلمة السر", en: "Password"), .init(ar: "اخترعوا كلمة سر طريفة معناها نبي وقت لنا، وجربوا تقولونها بأسلوب جاد.", en: "Invent a funny password that means we need time together, then try saying it with a straight face.")),
        "timed-028": (.init(ar: "ضيف الشرف", en: "Guest of honor"), .init(ar: "كل واحد يصير ضيف ببرنامج حواري ويحكي شي فرحه، والثاني مذيع يسمعه ويسأله عن التفاصيل.", en: "Take turns as a talk-show guest sharing something happy, while the host listens and asks about it.")),
        "timed-029": (.init(ar: "المراسل الفضولي", en: "Curious reporter"), .init(ar: "خل شريكك يحكي سالفة بسيطة، واسأله سؤال متابعة كأنك مراسل يبي يعرف التفاصيل.", en: "Let your partner tell a little story and ask a follow-up like a curious reporter.")),
        "timed-031": (.init(ar: "مرشد سياحي", en: "Tour guide"), .init(ar: "كل واحد يختار تفصيل حلو بالمكان حولكم ويقدمه للثاني كأنه معلم سياحي مشهور.", en: "Each pick a lovely detail around you and present it like a famous tourist attraction.")),
        "timed-032": (.init(ar: "حفلة خاصة", en: "Private party"), .init(ar: "إذا ودكم، اخترعوا حركة رقص بسيطة وسموها باسم من عندكم. تقدرون تكتفون بالتمثيل.", en: "If you both like, invent a simple dance move and name it. You can just mime it instead.")),
        "timed-033": (.init(ar: "عرض الدلال", en: "Affection offer"), .init(ar: "كل واحد يعرض على الثاني حضن أو كلمة حلوة أو جلسة قريبة. خلو الاختيار له بدون ضغط.", en: "Each offer a hug, a sweet word or sitting close. Let your partner freely choose.")),
        "timed-034": (.init(ar: "شاعر الليلة", en: "Tonight's poet"), .init(ar: "كل واحد يخترع جملة غزل من عنده، والثاني يعطيها عنوان قصيدة مبالغ فيه.", en: "Invent a flirtatious line each and let your partner give it an over-the-top poem title.")),
        "timed-035": (.init(ar: "رحلة بثلاث محطات", en: "Three-stop adventure"), .init(ar: "ارسموا مشوار أحلامكم بالكلام: ثلاث محطات، وكل واحد يضيف مفاجأة بالطريق.", en: "Describe your dream outing with three stops, each adding a surprise along the way.")),
        "timed-036": (.init(ar: "فريق الأبطال", en: "Team heroes"), .init(ar: "اذكروا شي تعاونتوا فيه اليوم، واخترعوا لفريقكم اسم أبطال خارقين يناسبه.", en: "Recall something you worked on together today and give your team a fitting superhero name.")),
        "timed-037": (.init(ar: "عدسة الاهتمام", en: "Care detective"), .init(ar: "كل واحد يذكر حركة لطيفة لاحظها من الثاني، كأنه محقق اكتشف دليل اهتمام.", en: "Each recall a thoughtful gesture from your partner, like a detective uncovering evidence of care.")),
        "timed-038": (.init(ar: "هدية من لا شيء", en: "Gift from nothing"), .init(ar: "اخترعوا مفاجأة تفرح الثاني بدون شراء أي شيء، وقدموها كأنها هدية فاخرة.", en: "Invent a surprise that costs nothing and present it like a luxury gift.")),
        "timed-039": (.init(ar: "خدمة خمس نجوم", en: "Five-star service"), .init(ar: "كل واحد يقترح شي يريح الثاني ويقدمه بأسلوب خدمة فندقية. الثاني حر يختار أو يرفض.", en: "Offer something that would help your partner relax, in your best hotel-service voice. They can accept or decline.")),
        "timed-041": (.init(ar: "كافيه المزاج", en: "Mood cafe"), .init(ar: "اخترعوا قائمة مشروبات خيالية بأسماء توصف مزاجكم، وكل واحد يطلب من قائمة الثاني.", en: "Invent an imaginary drinks menu with names describing your moods, then order from each other's menu.")),
        "timed-042": (.init(ar: "وسام اليوم", en: "Today's medal"), .init(ar: "اتفقوا على أحلى شي بينكم اليوم واخترعوا له اسم وسام.", en: "Agree on the best thing between you today and invent a medal name for it.")),
        "timed-043": (.init(ar: "تحية سرية", en: "Secret greeting"), .init(ar: "اخترعوا تحية من حركة وكلمة غريبة، وجربوا تستقبلون بعض فيها.", en: "Invent a greeting with a gesture and an unusual word, then try greeting each other.")),
        "timed-044": (.init(ar: "سؤال بعد العرض", en: "After-show question"), .init(ar: "كل واحد يختار سؤال وده يسأل الثاني بعد اللعبة، ويقدمه بتشويق بدون ما يكشف جوابه.", en: "Each choose a question to ask after the game and tease it without revealing the answer.")),
        "timed-045": (.init(ar: "موعد الجزء الثاني", en: "The sequel"), .init(ar: "لو الليلة فيلم، وش عنوان الجزء الثاني؟ اختاروا وقت مناسب له إذا ودكم.", en: "If tonight were a film, what would its sequel be called? Pick a time for it if you both want to.")),
        "timed-046": (.init(ar: "وصفة الوناسة", en: "Recipe for fun"), .init(ar: "كل واحد يوصف وقتكم الحلو كأنه وصفة طبخ: ثلاث مكونات تخليكم تستانسون.", en: "Describe a good time together as a recipe, with three ingredients that make it fun.")),
        "timed-047": (.init(ar: "أرشيفنا السري", en: "Our secret archive"), .init(ar: "اختاروا ذكريتين وسموهن بأسماء رمزية ما يفهمها إلا أنتم.", en: "Pick two memories and give them code names only you understand.")),
        "timed-048": (.init(ar: "الشيف والمساعد", en: "Chef and sous-chef"), .init(ar: "اختاروا أكلة ودكم تسوونها سوا، وكل واحد يعلن وش دوره في المطبخ بأسلوب طريف.", en: "Choose a meal to cook together and announce your kitchen roles in a playful way.")),
        "timed-050": (.init(ar: "عرض الليلة", en: "Tonight's pitch"), .init(ar: "كل واحد يسوق لنشاط خفيف تقدرون تسوونه الحين، والثاني يختار العرض اللي يعجبه.", en: "Each pitch a fun little activity you can do now and let your partner pick the offer they like.")),
        "timed-051": (.init(ar: "خطاب الشكر", en: "Thank-you speech"), .init(ar: "قولوا لبعض كلمة شكر كأنكم على منصة تستلمون جائزة، بدون تصوير أو تسجيل.", en: "Thank each other as if accepting an award on stage, without filming or recording.")),
        "timed-052": (.init(ar: "قاموس المشاعر", en: "Feelings dictionary"), .init(ar: "كل واحد يخترع كلمة جديدة لشعور حلو يحسه مع الثاني ويشرح معناها.", en: "Invent a new word for a lovely feeling you have with your partner and explain its meaning.")),
        "timed-053": (.init(ar: "عودة الحركة", en: "Bring it back"), .init(ar: "اذكروا حركة لطيفة من بداياتكم، وإذا ودكم مثّلوها أو اتفقوا ترجعونها.", en: "Recall an affectionate gesture from your early days, and recreate or revive it if you both like.")),
        "timed-054": (.init(ar: "بطل بكرة", en: "Tomorrow's hero"), .init(ar: "كل واحد يعرض مساعدة صغيرة تخلي بكرة أخف على الثاني، كأنه بطل جاي ينقذ اليوم.", en: "Each offer a small way to make tomorrow easier for your partner, like a hero saving the day.")),
        "timed-056": (.init(ar: "المشهد الأخير", en: "Final scene"), .init(ar: "كل واحد يقترح ختام للسهرة كأنه مخرج فيلم، واتفقوا على اللي يناسبكم.", en: "Each pitch an ending to tonight like a film director, then choose what suits you both.")),
        "story-r5-t1-v2": (.init(ar: "مذيع الكوميديا", en: "Comedy host"), .init(ar: "كل واحد يقدم الثاني كأنه نجم كوميدي، ويذكر موقف حقيقي يثبت إنه يستاهل اللقب.", en: "Introduce your partner as a comedy star, with a real moment that proves they deserve the title.")),
        "story-r5-t1-v3": (.init(ar: "نكتة لها قصة", en: "A joke with a story"), .init(ar: "كل واحد يبدأ سالفة قديمة ضحكتكم، والثاني يكمل الجزء اللي يتذكره. قارنوا النسختين.", en: "Each start an old funny story and let your partner finish the part they remember. Compare versions.")),
        "story-r5-t4-v1": (.init(ar: "ضيف البرنامج", en: "Talk show guest"), .init(ar: "خل شريكك يسولف عن شي يحبه، وأنت مقدم برنامج متحمس يسأله عن أغرب تفصيل فيه.", en: "Let your partner talk about something they love while you play an enthusiastic host asking about its most unusual detail.")),
        "story-r5-t4-v3": (.init(ar: "نادي المعجبين", en: "Fan club"), .init(ar: "اخترع اسم نادي معجبين لهواية شريكك، وقل له وش يعجبك بحماسه لها.", en: "Invent a fan club name for your partner's hobby and say what you love about their enthusiasm.")),
        "story-r5-t6-v2": (.init(ar: "لقطة عفوية", en: "Unscripted moment"), .init(ar: "مثّلوا لقطة عفوية من موقف حلو بينكم، وبعدين قولوا وش خلاها مميزة.", en: "Recreate an unscripted moment you enjoyed together, then share what made it special.")),
        "story-r5-t7-v3": (.init(ar: "محقق التفاصيل", en: "Detail detective"), .init(ar: "كل واحد يذكر تفصيل صغير عن ذوق الثاني، والثاني يعطيه دليل إذا احتاج يخمّن.", en: "Each name a little detail about your partner's taste. Give each other a clue if needed.")),
        "story-r5-t8-v2": (.init(ar: "مراسل المفاجآت", en: "Surprise reporter"), .init(ar: "واحد يحكي عن مفاجأة حلوة عاشها مع الثاني، والثاني يسأله كأنه مراسل يعرف القصة لأول مرة.", en: "One recalls a lovely surprise from your partner, while the other interviews them like a reporter hearing it for the first time.")),
        "story-r5-t9-v3": (.init(ar: "اختراع بسيط", en: "Everyday invention"), .init(ar: "لو حركة اهتمام صغيرة من الثاني صارت اختراع، وش بتسميه وش وظيفته؟", en: "If a small caring gesture from your partner became an invention, what would you name it and what would it do?")),
        "story-r5-t10-v2": (.init(ar: "إجازة من الروتين", en: "Routine holiday"), .init(ar: "اذكروا مرة طلعتوا فيها من روتينكم، واخترعوا إعلان سياحي يشجعكم تكررون التجربة.", en: "Recall a time you broke your routine and make a travel advert encouraging you to try it again.")),
        "story-r5-t11-v3": (.init(ar: "عنوان الجلسة", en: "A title for two"), .init(ar: "اختاروا جلسة قصيرة كانت تعني لكم كثير، وعطوها عنوان حلقة من مسلسل عن حياتكم.", en: "Choose a short time together that meant a lot and name it like an episode in a series about your lives.")),
        "story-r5-t12-v2": (.init(ar: "شهادة شكر", en: "Certificate of thanks"), .init(ar: "كل واحد يمنح الثاني شهادة شكر خيالية عن شغلة صغيرة يسويها له، ويعلن سبب الجائزة.", en: "Give each other imaginary certificates for small acts of care and announce why each deserves the award.")),
        "story-r5-t13-v2": (.init(ar: "متحفنا", en: "Our museum"), .init(ar: "اختاروا غرض له ذكرى بينكم، وقدموه لبعض كأنه قطعة نادرة في متحفكم الخاص.", en: "Choose an object with a shared memory and present it like a rare piece in your own museum.")),
        "story-r6-t4-v2": (.init(ar: "آخر لقطة", en: "Last scene"), .init(ar: "لو آخر لحظة قبل النوم مشهد من فيلمكم، وش ودك يكون فيه؟", en: "If your last moment before sleep were a scene in your film, what would you like it to include?")),
        "story-r6-t5-v2": (.init(ar: "فريق مبتدئين", en: "Beginner team"), .init(ar: "لو تعلمنا مهارة جديدة سوا وخربطنا بالبداية، وش بيخليك تستانس رغم الغلط؟", en: "If we learned something new together and made a mess at first, what would make it fun for you anyway?")),
        "story-r6-t6-v3": (.init(ar: "لقاء مع المستقبل", en: "Interview with the future"), .init(ar: "لو أنا مذيع أسألك عن حلم حققته بعد خمس سنين، وش تتمنى تقول لي؟", en: "If I interviewed you about a dream you achieved five years from now, what would you hope to tell me?")),
        "story-r6-t9-v3": (.init(ar: "سهرة بلا جدول", en: "No-agenda night"), .init(ar: "لو ممنوع نتكلم عن الأشغال بجلستنا، وش أول سالفة تبي تفتحها؟", en: "If chores and work were off the table tonight, what would you talk about first?")),
        "story-r7-t3-v3": (.init(ar: "مقهى بيننا", en: "Our cafe"), .init(ar: "لو عندنا مقهى باسمنا، وش الشي اللي يخلي جلستنا فيه مختلفة عن كل المقاهي؟", en: "If we had a cafe named after us, what would make our time there unlike any other cafe?")),
        "story-r7-t6-v3": (.init(ar: "بطاقة VIP", en: "VIP invitation"), .init(ar: "لو أرسلت لك دعوة VIP لموعد معنا، وش العبارة اللي تخليك تضحك وتوافق؟", en: "If I sent you a VIP invitation to our date, what line would make you laugh and want to go?")),
        "story-r7-t8-v2": (.init(ar: "دي جي الغزل", en: "Romance DJ"), .init(ar: "لو أنا مذيع أغاني وأنت تختار أغنية أهديها لك، وش تختار وليه؟", en: "If I were a radio DJ and you chose a song for me to dedicate to you, what would it be and why?")),
        "story-r8-t1-v2": (.init(ar: "برنامج السهرة", en: "Tonight's show"), .init(ar: "كل واحد يقترح فقرة مضحكة لسهرة بدون شاشات، وجربوا الفقرة اللي تعجبكم الحين.", en: "Each pitch a funny segment for a screen-free evening and try the one you like now.")),
        "story-r8-t3-v2": (.init(ar: "مطعم الصباح", en: "Breakfast restaurant"), .init(ar: "كل واحد يخترع اسم لمشروب يناسب صباح الثاني، وبعدين اتفقوا على فطور تحبونه.", en: "Invent a drink name that suits your partner's morning, then pick a breakfast you both enjoy.")),
        "story-r8-t5-v2": (.init(ar: "سفرة بالمذاق", en: "Taste adventure"), .init(ar: "كل واحد يمثل إنه شيف من بلد وده يجرب أكله، ويسوق للثاني طبق من مطبخه.", en: "Each pretend to be a chef from a country whose cuisine you want to try and pitch a dish to your partner.")),
        "story-r8-t6-v3": (.init(ar: "مغامرة على كيفكم", en: "Choose your adventure"), .init(ar: "كل واحد يختار عنصر مفاجأة لطلعة خيالية، واجمعوا العنصرين في خطة واحدة.", en: "Each pick a surprise ingredient for an imaginary outing, then combine both into one plan.")),
        "story-r8-t10-v2": (.init(ar: "تحدي التقديم", en: "Plating challenge"), .init(ar: "واحد يختار الطبق والثاني يصف طريقة تقديمه كأنه في مسابقة طبخ عالمية.", en: "One chooses a dish and the other describes its presentation as if competing in a world cooking contest.")),
        "story-r9-t4-v3": (.init(ar: "اكتشاف غير متوقع", en: "Unexpected discovery"), .init(ar: "وش حركة مني بالبداية حسبتها عادية وبعدين اكتشفت إنها تعجبك؟", en: "What gesture of mine seemed ordinary at first, but you later discovered you loved?")),
        "story-r9-t9-v2": (.init(ar: "سر الجاذبية", en: "Secret charm"), .init(ar: "لو عندي قوة خارقة صغيرة تخليك تبتسم، وش بتسميها؟", en: "If I had a little superpower that makes you smile, what would you call it?")),
        "story-r10-t1-v3": (.init(ar: "ترحيب بطريقتكم", en: "Welcome your way"), .init(ar: "كل واحد يختار مكان جلوس يريحه ويخترع تحية استقبال لطيفة للثاني.", en: "Each choose a comfortable place to sit and invent a sweet greeting for your partner.")),
        "story-r10-t6-v2": (.init(ar: "موسيقى المشهد", en: "Scene soundtrack"), .init(ar: "تخيلوا مشهد رومانسي من فيلم عنكم، وكل واحد يختار له أغنية ويشرح اختياره.", en: "Imagine a romantic scene from a film about you, then each pick a soundtrack and explain your choice.")),
        "story-r11-t9-v2": (.init(ar: "عادة بوجه جديد", en: "Old habit, new twist"), .init(ar: "وش عادة حلوة من بداياتكم ودك ترجعونها بطريقة جديدة أو مضحكة؟", en: "What sweet habit from your early days would you revive with a new or funny twist?")),
        "story-r12-t2-v2": (.init(ar: "أغنية الختام", en: "Closing credits"), .init(ar: "لو جلستكم فيلم، كل واحد يختار أغنية الختام ويقول ليه تناسب الليلة.", en: "If tonight were a movie, each choose its closing song and say why it fits.")),
        "story-r12-t5-v2": (.init(ar: "كبسولة الليلة", en: "Tonight's time capsule"), .init(ar: "تخيلوا كبسولة زمن ترجع لكم بعد سنة. كل واحد يختار تفصيل من الليلة يحطه فيها بالكلام.", en: "Imagine a time capsule that returns in a year. Each describe one detail from tonight to put inside."))
    ]

    private static let languageEdits: [String: Localized] = [
        "story-r1-t8-v2": .init(ar: "وش يوم بالأسبوع ودك نخلي فيه عادة حلوة لنا؟", en: "Which day of the week would you like to make special with a little routine of our own?"),
        "story-r1-t14-v1": .init(ar: "وش تجربة جديدة ودك نجربها سوا؟", en: "What new experience would you like us to try together?"),
        "story-r3-t2-v1": .init(ar: "إذا لقينا وقت قصير لنا، وش يخليك تحس إني معك بكل انتباهي؟ اختاروا كل واحد لحاله، وبعد الكشف قولوا السبب.", en: "When we have a little time together, what makes you feel you have my full attention? Choose privately, then share why."),
        "story-r8-t13-v2": .init(ar: "كل واحد يقترح شي جديد يستانس يجربه، واختاروا واحد يناسبكم.", en: "Each suggest something new you would enjoy trying, then pick one that suits you both."),
        "story-r8-t14-v1": .init(ar: "تخيلوا لكم جلسة في مكان تحبونه. كل واحد يضيف تفصيل يخليها أروق، وبعدين اختاروا لها اسم.", en: "Imagine your own cozy spot somewhere you love. Each add a detail that makes it more relaxing, then give it a name."),
        "story-r10-t12-v3": .init(ar: "إذا ودكم، طالعوا بعض واشكروا بعض على شي له قيمة عندكم.", en: "If you both like, look at each other and give thanks for something meaningful."),
        "story-r10-t14-v3": .init(ar: "إذا ودكم الاثنين، تعانقوا وقولوا وش أحلى إحساس مر عليكم الليلة.", en: "If you both want to, share a hug and say what felt best about tonight."),
        "story-r12-t1-v3": .init(ar: "اقعدوا بمكان يريحكم، وكل واحد يقول وش أكثر شي عجبه الليلة.", en: "Sit somewhere comfortable and each say what you enjoyed most tonight."),
        "mind-006": .init(ar: "وش موقف طريف صار لي وودي نرجع نسولف عنه؟", en: "Which funny mishap of mine would I enjoy retelling?"),
        "mind-011": .init(ar: "لو معي ملصق تعليمات طريف، وش العبارة اللي تناسبني؟", en: "If I came with a funny instruction label, which line would suit me?"),
        "mind-028": .init(ar: "وش أكثر شي أتمناه هالأسبوع؟", en: "What am I most hoping for this week?"),
        "mind-030": .init(ar: "لو تلخبط حجز طلعتنا، وش غالبًا بسوي أول شي؟", en: "If our outing reservation gets mixed up, what would I do first?"),
        "mind-041": .init(ar: "أي تجربة أتحمس لها أكثر؟", en: "Which experience would I be most excited about?"),
        "mind-043": .init(ar: "متى أحب تحس فيني وتفهمني بدون شرح طويل؟", en: "When do I most appreciate feeling understood without having to explain much?"),
        "mind-044": .init(ar: "لو جاني خبر حلو يخصني، كيف غالبًا بعلمك؟", en: "If I got good news about myself, how would I most likely tell you?"),
        "mind-045": .init(ar: "وش أكثر شي يخليني أرتاح بالسفر؟", en: "What makes traveling most relaxing for me?"),
        "mind-051": .init(ar: "لو بسافر يومين، وش أكثر شي غالبًا بكثر منه بشنطتي؟", en: "If I were traveling for two days, what would I most likely overpack?"),
        "mind-053": .init(ar: "في ليلة باردة، وش أختار للعشاء؟", en: "On a cold evening, what would I choose for dinner?"),
        "mind-056": .init(ar: "إذا بختار شي يخصني، متى أحب تشاركني برأيك؟", en: "When I choose something personal, when do I prefer you to share your opinion?"),
        "afterhours-005": .init(ar: "كيف تحب أغازلك بطريقة تفرحك وما تحرجك؟", en: "How would you like me to flirt in a way that delights you without embarrassing you?"),
        "afterhours-008": .init(ar: "وش الغزل اللي تحس إنه مخصوص لك أنت؟", en: "What kind of flirting feels like it was meant just for you?"),
        "afterhours-016": .init(ar: "إذا اقترحت عليك حركة رومانسية جديدة، وش يخليك ترتاح لها؟", en: "What helps you feel comfortable when I suggest a new romantic gesture?"),
        "afterhours-017": .init(ar: "وش كلمة أو إشارة بيننا ممكن تعني إننا ودنا بوقت خاص سوا؟", en: "What word or signal could mean we would like some private time together?"),
        "afterhours-020": .init(ar: "تخيلوا هالليلة مكان تحبونه. كل واحد يضيف وصف لشي تشوفونه أو تسمعونه هناك، إذا ودكم.", en: "Imagine tonight as a place you love. If you like, each add something you would see or hear there."),
        "afterhours-025": .init(ar: "كل واحد يقول وش يحب في علاقتكم، والثاني يقول وش فهم من كلامه بطريقته.", en: "Each share something you love about your relationship, then let your partner say what they heard in their own words."),
        "afterhours-029": .init(ar: "وش الحركة اللي أسويها وتحسسك إني أدلعك؟", en: "What do I do that makes you feel especially cherished?"),
        "afterhours-030": .init(ar: "متى تحب أغازلك أكثر خلال اليوم؟", en: "When in your day do you most enjoy my flirting?"),
        "afterhours-031": .init(ar: "وش ودك تحس فيه إذا وصلتك رسالة حب مني؟", en: "How would you like a love note from me to make you feel?"),
        "afterhours-035": .init(ar: "إذا ودكم، طالعوا بعض وقولوا شي محدد تحبونه في الثاني.", en: "If you both like, look at each other and name something specific you love about your partner."),
        "afterhours-036": .init(ar: "لو نصمم مكان لنا من الخيال، وش ثلاث تفاصيل تخليه عالمنا الخاص؟", en: "If we designed an imaginary place just for us, what three details would make it our own little world?"),
        "afterhours-043": .init(ar: "وش طريقة جديدة ودك نجربها عشان ندلع بعض؟", en: "What new way of spoiling each other would you like to try?"),
        "afterhours-046": .init(ar: "وش شي حلو في قربنا من بعض ودك تسمعني أقول إني أقدّره؟", en: "What do you love about our closeness that you would like to hear me appreciate?"),
        "afterhours-049": .init(ar: "وش فكرة رومانسية ودك نرتبها سوا، كل واحد عليه جزء؟", en: "What romantic idea would you like us to plan together, each taking a part?"),
        "afterhours-053": .init(ar: "وش أسهل جملة عليك تقول فيها إنك تبي تقعد معي شوي؟", en: "What's the easiest way for you to say you want a little time with me?"),
        "story-r3-t12-v2": .init(ar: "لو أحد سألك عن حركة عفوية مني ما تنساها، وش القصة اللي بتحكيها؟", en: "If someone asked about a spontaneous gesture of mine you never forgot, what story would you tell?"),
        "story-r5-t12-v3": .init(ar: "كل واحد يذكر جملة من الثاني هدت باله في يوم صعب، أو يقول جملة يتمنى يسمعها إذا احتاجها.", en: "Each recall something your partner said that calmed you on a difficult day, or share a line you would like to hear when you need it."),
        "story-r4-t11-v3": .init(ar: "كل واحد يخمّن وش عادة صغيرة يشتاق لها الثاني إذا انشغلتوا، وبعدين تأكدوا.", en: "Guess a little shared routine your partner misses when life gets busy, then check."),
        "story-r4-t1-v1": .init(ar: "كل واحد يخمّن وش الأكلة اللي يطلبها الثاني إذا ودّه يغيّر مزاجه، وبعدين تأكدوا.", en: "Guess each other's comfort-food order, then check your answers."),
        "story-r4-t11-v1": .init(ar: "كل واحد يخمّن أي وقت باليوم يفضّل الثاني يقضيه معه، وبعدين قارنوا.", en: "Guess each other's favorite time of day to spend together, then compare."),
        "story-r6-t13-v3": .init(ar: "وش أقدر أغيّر في يومي عشان أراعي جدولك وراحتك أكثر؟", en: "What could I change in my day to better accommodate your schedule and need for rest?"),
        "story-r8-t1-v1": .init(ar: "اخترعوا موعدًا بدون جوالات، كل واحد يضيف فكرة ممتعة، واتفقوا متى يناسبكم تجربونه.", en: "Invent a phone-free date, each adding a fun idea, then agree when you might try it."),
        "story-r8-t3-v3": .init(ar: "لو فتحتوا مطعم فطور ليوم واحد، وش ثلاث أكلات تحطونها بالمنيو؟ اختاروا منيو يعجبكم الاثنين.", en: "If you opened a breakfast restaurant for a day, what three dishes would you put on the menu? Choose a menu you both love."),
        "story-r8-t4-v2": .init(ar: "كل واحد يخترع اسم مشروب لجلسة مسائية برا، ويقترح سالفة تناسبه.", en: "Each invent a drink name for an evening outdoors and suggest a conversation to go with it."),
        "story-r8-t7-v3": .init(ar: "تخيلوا أول طلعة لكم لو كانت اليوم وبأقل تكلفة. كل واحد يضيف تفصيل من عنده.", en: "Imagine recreating your first outing today on a tiny budget, each adding a detail."),
        "story-r8-t9-v3": .init(ar: "اختاروا بلد ودكم تزورونه، واخترعوا موعدًا مستوحى من أجوائه في بيتكم.", en: "Pick a country you would love to visit and invent an at-home date inspired by it."),
        "story-r8-t11-v2": .init(ar: "تخيلوا لكم موعد مدته نصف ساعة فقط. وش التفصيل اللي يخليه يستاهل؟ كل واحد يقدم اقتراحه.", en: "Imagine a date lasting only half an hour. What would make it special? Each pitch an idea."),
        "story-r8-t12-v2": .init(ar: "كل واحد يدندن لحن يذكّره بالثاني إذا ودّه، والثاني يخمّن ليه اختاره.", en: "If you like, each hum a tune that reminds you of your partner and let them guess why you chose it."),
        "story-r9-t7-v3": .init(ar: "متى حسّيت من كلامي إني فاهمك فعلًا؟", en: "When did something I said make you feel truly understood?"),
        "story-r10-t9-v2": .init(ar: "كل واحد يسأل الثاني وش لفتة اهتمام تفرحه الليلة، وجربوها إذا ناسبتكم الاثنين.", en: "Ask what thoughtful gesture would make your partner happy tonight, and try it if you both want to."),
        "story-r11-t3-v3": .init(ar: "لو ودك تواسيني بدون كلام، وش الحركة اللي تناسبك؟", en: "If you wanted to comfort me without words, what gesture would feel right to you?"),
        "story-r11-t9-v3": .init(ar: "وش عادة رومانسية جديدة نقدر نخترعها بدل ما نكرر القديم؟", en: "What new romantic ritual could we invent rather than repeating an old one?"),
        "story-r12-t10-v2": .init(ar: "لو باقي الليلة عنوان فصل في رواية عنكم، وش بتسمونه؟", en: "If the rest of tonight were a chapter in a novel about you two, what would you call it?"),
        "story-r12-t11-v1": .init(ar: "اختاروا شي خفيف يريحكم من زحمة اليوم، من غير ما يصير مهمة جديدة عليكم.", en: "Choose something light that helps you unwind without turning it into another task."),
        "story-r12-t12-v2": .init(ar: "كل واحد يقول كلمة شكر ويعرض فكرة حلوة لباقي الليلة، والثاني يختار اللي يناسبه.", en: "Each say thank you and offer a lovely idea for the rest of tonight. Your partner can choose what suits them."),
        "mind-002": .init(ar: "لو عندنا ساعة برا البيت، وين ودي نروح؟", en: "If we had an hour to go out, where would I want to go?"),
        "mind-003": .init(ar: "إذا صحيت بيوم إجازة وما عندي التزامات، وش أول شي بختار؟", en: "If I woke up on a day off with no commitments, what would I choose first?"),
        "mind-004": .init(ar: "وش المفاجأة اللي بتفرحني أكثر اليوم؟", en: "Which little surprise would make me happiest today?"),
        "mind-005": .init(ar: "وش الأجواء اللي أفضلها لجلستنا؟", en: "What atmosphere would I prefer for our time together?"),
        "mind-007": .init(ar: "وش أكثر خطة تفرحني للويكند الجاي؟", en: "Which plan would I enjoy most next weekend?"),
        "mind-008": .init(ar: "وش أحب أسمع وإحنا نرتب البيت سوا؟", en: "What would I enjoy hearing while we tidy up together?"),
        "mind-009": .init(ar: "لو بنسافر عشان نروق، وش الوجهة اللي بختارها؟", en: "If we took a trip to unwind, which destination would I choose?"),
        "mind-010": .init(ar: "كيف أحب تختار هديتي؟", en: "How do I like you to choose my gift?"),
        "mind-014": .init(ar: "وش طريقة الدعوة للموعد اللي بتعجبني أكثر؟", en: "Which way of inviting me on a date would I enjoy most?"),
        "mind-015": .init(ar: "إذا احتجت أروق، وش أفضل أسوي؟", en: "When I need to unwind, what do I prefer to do?"),
        "mind-016": .init(ar: "وش الصورة اللي ودي نحطها خلفية للجوال؟", en: "Which photo would I like us to use as our phone wallpaper?"),
        "mind-019": .init(ar: "وش أكثر شي يشجعني أجرب هواية جديدة معك؟", en: "What would most encourage me to try a new hobby with you?"),
        "mind-020": .init(ar: "وش الرسالة اللي بتفرحني لو وصلتني منك بنص اليوم؟", en: "Which message from you would brighten my day?"),
        "mind-021": .init(ar: "إذا لعبنا لعبة جديدة، وش أسلوبي غالبًا؟", en: "How do I usually approach a new game?"),
        "mind-023": .init(ar: "لو زاد يومي ساعة، وش بسوي فيها؟", en: "If my day had an extra hour, how would I spend it?"),
        "mind-024": .init(ar: "إذا رجعت البيت، وش الاستقبال اللي يفرحني أكثر؟", en: "When I get home, what kind of welcome makes me happiest?"),
        "mind-026": .init(ar: "إذا احتجنا نشتري شي للبيت، وش أول خطوة أفضلها؟", en: "If we need to buy something for our home, which first step do I prefer?"),
        "mind-027": .init(ar: "وش العادة اللي أحب نضيفها لصباحنا؟", en: "Which habit would I like us to add to our mornings?"),
        "mind-029": .init(ar: "كيف أحب تذكرني بموعد مهم؟", en: "How do I like you to remind me about an important appointment?"),
        "mind-031": .init(ar: "وش أكثر شي يخليني أستانس بمشوار سفر بالسيارة؟", en: "What makes a road trip most enjoyable for me?"),
        "mind-033": .init(ar: "وش أسلوبي المفضل بتخطيط الطلعات؟", en: "What's my preferred way of planning outings?"),
        "mind-034": .init(ar: "إذا تعبت على شغلة، وش أكثر رد منك يفرحني؟", en: "When I've worked hard on something, which response from you makes me happiest?"),
        "mind-035": .init(ar: "وش ودي أضيف لركن جلستنا؟", en: "What would I add to our favorite spot at home?"),
        "mind-036": .init(ar: "لو جتنا زيارة على غير موعد، وش أول شي يهمني؟", en: "If an unplanned visit comes up, what matters most to me?"),
        "mind-037": .init(ar: "كيف أحب نحتفظ بذكرى طلعة حلوة؟", en: "How do I like us to preserve a memory of a fun outing?"),
        "mind-038": .init(ar: "لو فاجأتني بشي حلو، وش غالبًا أول ردة فعل مني؟", en: "If you surprised me with something lovely, what would my first reaction be?"),
        "mind-039": .init(ar: "إذا حققت إنجاز، كيف أحب نحتفل فيه؟", en: "When I achieve something, how do I like to celebrate?"),
        "mind-042": .init(ar: "إذا سولفت لك عن يومي، وش أحتاج منك أول؟", en: "When I tell you about my day, what do I need from you first?"),
        "mind-046": .init(ar: "إذا قلت لي نطلع الحين، وش أول سؤال بسألك؟", en: "If you suggest going out right now, what would I ask first?"),
        "mind-047": .init(ar: "وش نوع الألعاب اللي أستانس ألعبها معك أكثر؟", en: "Which kind of game do I enjoy most with you?"),
        "mind-048": .init(ar: "لو عندنا استراحة عشرين دقيقة، وش بختار نسوي؟", en: "If we had a twenty-minute break, what would I choose to do?"),
        "mind-049": .init(ar: "وش أكثر طريقة تخليني أحس إن شكرك من القلب؟", en: "Which way of saying thank you feels most heartfelt to me?"),
        "mind-050": .init(ar: "إذا سولفنا عن يومنا، وش أكثر شي أحب نتكلم عنه؟", en: "When we talk about our day, what do I most like to discuss?"),
        "mind-054": .init(ar: "لو قدامنا أكثر من طريق، وش الطريق اللي بختاره؟", en: "If we had several routes to choose from, which would I pick?"),
        "mind-055": .init(ar: "كيف أحب نبدأ يوم السفر؟", en: "How do I like to start a travel day?"),
        "afterhours-002": .init(ar: "لو هالليلة آخر مشهد في فيلم عنكم، وش الجملة اللي ودك تختمه فيها؟", en: "If tonight were the final scene in a film about you two, what line would you want to end it with?"),
        "afterhours-004": .init(ar: "لو لي حق أعطيك وسام عن صفة حلوة فيك، وش الصفة اللي تبي أختارها؟", en: "If I could give you a medal for one of your best qualities, which quality would you want me to choose?"),
        "afterhours-006": .init(ar: "لو باقي سهرتنا فصل واحد، وش عنوانه اللي بتختاره: سوالف، ضحك، أو هدوء؟ قول لي ليه.", en: "If tonight had one chapter left, what would you call it: conversation, laughter or quiet? Tell me why."),
        "afterhours-007": .init(ar: "لو معك قسيمة لمبادرة رومانسية بسيطة مني، وش بتطلب؟", en: "If you had a voucher for a little romantic gesture from me, what would you ask for?"),
        "afterhours-010": .init(ar: "لو رجعت لك بعد غيبة، وش التفصيل اللي تتمنى يصير بأول لحظة نتقابل فيها؟", en: "After some time apart, what would you love to happen in the first moment we see each other?"),
        "afterhours-014": .init(ar: "لو ترسم هاللحظة في بالك، وش أول تفصيل فيني بتحطه في الصورة؟", en: "If you pictured this moment in your mind, what detail about me would you put in the picture first?"),
        "afterhours-015": .init(ar: "لو بيدك تكتب لي بطاقة دعوة لموعد رومانسي، وش بتخليني أرتب لك؟", en: "If you could write me instructions for a romantic date, what would you have me plan for you?"),
        "afterhours-018": .init(ar: "وش جملة غزل أقولها بطريقتي وتخليك تبتسم كل مرة؟", en: "What flirty line in my own style makes you smile every time?"),
        "afterhours-019": .init(ar: "لو سهرتنا الجاية تبدأ بمفاجأة صغيرة، وش ودك تكون؟", en: "If our next evening began with a small surprise, what would you want it to be?"),
        "afterhours-023": .init(ar: "وش كلمة من بداياتنا لو قلتها لك الحين بترجع لك ذكرى حلوة؟", en: "Which word from our early days would bring back a lovely memory if I said it now?"),
        "afterhours-027": .init(ar: "متى آخر مرة غازلتك وحاولت تخبي ابتسامتك؟ وش قلت لك وقتها؟", en: "When did I last flirt with you and make you hide a smile? What did I say?"),
        "afterhours-028": .init(ar: "لو عندك أمنية رومانسية صغيرة لهالأسبوع، وش هي وكيف تتخيلها؟", en: "If you had one small romantic wish for this week, what would it be and how do you imagine it?"),
        "afterhours-038": .init(ar: "اخترعوا اسم لنجمة خيالية تذكركم بهالليلة، وكل واحد يقول وش خلاه يختار الاسم.", en: "Invent a name for an imaginary star that reminds you of tonight, and each explain your choice."),
        "afterhours-042": .init(ar: "وش لقب دلع يضحكك ويعجبك بنفس الوقت، وتحب أناديك فيه إذا كنا لحالنا؟", en: "What affectionate nickname makes you laugh and smile, and would you like me to use when it's just us?"),
        "afterhours-048": .init(ar: "لو ما قدرت أقول أحبك بالكلام، وش الحركة اللي بتفهم منها نفس المعنى؟", en: "If I couldn't say I love you in words, what gesture would communicate the same feeling to you?"),
        "afterhours-050": .init(ar: "كل واحد يقترح نهاية لسهرتكم كأنه مخرج فيلم. اختاروا النهاية اللي تروق لكم الاثنين.", en: "Each pitch an ending to tonight as if directing a film. Choose one you both enjoy."),
        "afterhours-052": .init(ar: "وش لقطة من الليلة تستاهل نسميها ذكرى ونرجع لها بموعد ثاني؟", en: "Which moment tonight deserves a name of its own and a repeat on another date?")
    ]

    // Only age-neutral prompts were promoted; long-marriage memories stay age-specific.
    private static let universalStoryIDs: Set<String> = [
        "story-r1-t7-v3",
        "story-r1-t8-v2",
        "story-r1-t8-v3",
        "story-r1-t9-v1",
        "story-r1-t9-v3",
        "story-r1-t10-v1",
        "story-r1-t10-v3",
        "story-r1-t11-v1",
        "story-r1-t11-v2",
        "story-r1-t11-v3",
        "story-r1-t12-v1",
        "story-r1-t12-v2",
        "story-r1-t14-v1",
        "story-r1-t14-v2",
        "story-r1-t14-v3",
        "story-r2-t7-v1",
        "story-r2-t7-v2",
        "story-r2-t7-v3",
        "story-r2-t8-v1",
        "story-r2-t8-v2",
        "story-r2-t8-v3",
        "story-r2-t9-v1",
        "story-r2-t9-v2",
        "story-r2-t9-v3",
        "story-r2-t10-v1",
        "story-r2-t10-v2",
        "story-r2-t10-v3",
        "story-r2-t11-v1",
        "story-r2-t11-v2",
        "story-r2-t11-v3",
        "story-r2-t12-v1",
        "story-r2-t12-v2",
        "story-r2-t12-v3",
        "story-r2-t14-v3",
        "story-r3-t10-v1",
        "story-r3-t10-v2",
        "story-r3-t10-v3",
        "story-r3-t11-v1",
        "story-r3-t11-v3",
        "story-r3-t12-v1",
        "story-r3-t12-v2",
        "story-r4-t7-v1",
        "story-r4-t7-v2",
        "story-r4-t7-v3",
        "story-r4-t10-v1",
        "story-r4-t10-v2",
        "story-r4-t10-v3",
        "story-r4-t11-v1",
        "story-r4-t11-v2",
        "story-r4-t12-v1",
        "story-r4-t12-v2",
        "story-r4-t12-v3",
        "story-r4-t14-v3",
        "story-r5-t7-v1",
        "story-r5-t7-v2",
        "story-r5-t7-v3",
        "story-r5-t8-v3",
        "story-r5-t9-v1",
        "story-r5-t9-v2",
        "story-r5-t10-v1",
        "story-r5-t10-v2",
        "story-r5-t10-v3",
        "story-r5-t11-v1",
        "story-r5-t11-v3",
        "story-r5-t12-v1",
        "story-r5-t12-v2",
        "story-r5-t12-v3",
        "story-r5-t14-v2",
        "story-r5-t14-v3",
        "story-r6-t7-v1",
        "story-r6-t7-v2",
        "story-r6-t7-v3",
        "story-r6-t8-v1",
        "story-r6-t8-v2",
        "story-r6-t8-v3",
        "story-r6-t9-v2",
        "story-r6-t9-v3",
        "story-r6-t10-v1",
        "story-r6-t10-v2",
        "story-r6-t10-v3",
        "story-r6-t11-v1",
        "story-r6-t11-v2",
        "story-r6-t11-v3",
        "story-r6-t12-v1",
        "story-r6-t12-v2",
        "story-r6-t12-v3",
        "story-r7-t9-v1",
        "story-r7-t9-v3",
        "story-r7-t10-v1",
        "story-r7-t10-v2",
        "story-r7-t10-v3",
        "story-r7-t11-v1",
        "story-r7-t11-v2",
        "story-r7-t11-v3",
        "story-r7-t12-v1",
        "story-r7-t12-v2",
        "story-r7-t12-v3",
        "story-r8-t8-v1",
        "story-r8-t8-v2",
        "story-r8-t8-v3",
        "story-r8-t10-v1",
        "story-r8-t10-v2",
        "story-r8-t10-v3",
        "story-r8-t11-v1",
        "story-r8-t11-v2",
        "story-r8-t11-v3",
        "story-r9-t9-v1",
        "story-r9-t9-v2",
        "story-r9-t9-v3",
        "story-r9-t11-v1",
        "story-r9-t11-v2",
        "story-r9-t11-v3",
        "story-r9-t12-v1",
        "story-r9-t12-v2",
        "story-r9-t12-v3",
        "story-r10-t9-v1",
        "story-r10-t9-v2",
        "story-r10-t9-v3",
        "story-r10-t10-v2",
        "story-r10-t10-v3",
        "story-r10-t11-v2",
        "story-r10-t11-v3",
        "story-r10-t12-v1",
        "story-r10-t12-v2",
        "story-r10-t12-v3",
        "story-r11-t10-v1",
        "story-r11-t10-v2",
        "story-r11-t10-v3",
        "story-r11-t11-v1",
        "story-r11-t11-v2",
        "story-r11-t11-v3",
        "story-r11-t12-v1",
        "story-r11-t12-v2",
        "story-r11-t12-v3",
        "story-r12-t10-v1",
        "story-r12-t10-v2",
        "story-r12-t10-v3",
        "story-r12-t11-v1",
        "story-r12-t11-v2",
        "story-r12-t11-v3",
        "story-r12-t12-v1",
        "story-r12-t12-v2",
        "story-r12-t12-v3"
    ]

    private static let playfulMind: [String: (Localized, Localized, [Localized])] = [
        "mind-005": (.init(ar: "جو السهرة", en: "Tonight’s vibe"), .init(ar: "لو بيدي أختار أجواء جلستنا الليلة، وش أختار؟", en: "If I could set the mood for tonight, what would I pick?"), [.init(ar: "جلسة كأنها مقهى", en: "A café vibe"), .init(ar: "سينما بالبيت", en: "A home cinema"), .init(ar: "جلسة تحت النجوم", en: "A night under the stars")]),
        "mind-007": (.init(ar: "إجازة مفاجئة", en: "Surprise day off"), .init(ar: "لو صحيت بكرة ولقيت اليوم كله فاضي، وش أول شي غالبًا بسوي؟", en: "If I woke up tomorrow with the whole day free, what would I do first?"), [.init(ar: "أرجع أنام", en: "Go back to sleep"), .init(ar: "أقول لك يلا نطلع", en: "Suggest an outing"), .init(ar: "أرتب لنا فطور", en: "Plan breakfast for us")]),
        "mind-016": (.init(ar: "صورة مضحكة", en: "Funny wallpaper"), .init(ar: "لو جوالي ما يقبل إلا صورة مضحكة لنا، وش بختار؟", en: "If my phone could only use a funny picture of us, which would I choose?"), [.init(ar: "وجه متفاجئ", en: "A surprised face"), .init(ar: "وقفة رسمية بزيادة", en: "An overly formal pose"), .init(ar: "صورة عفوية من طلعة", en: "A candid photo from an outing")]),
        "mind-026": (.init(ar: "اختراع للبيت", en: "Home invention"), .init(ar: "لو أقدر أخترع جهاز واحد للبيت، وش غالبًا بخليه يسوي؟", en: "If I could invent one gadget for our home, what would it do?"), [.init(ar: "يلقى أغراضي الضايعة", en: "Find my lost things"), .init(ar: "يجهز مشروبي المفضل", en: "Make my favorite drink"), .init(ar: "يذكرني باللي نسيته", en: "Remind me what I forgot")]),
        "mind-029": (.init(ar: "منبه بطريقتي", en: "My alarm"), .init(ar: "لو أنت تسجل لي منبه الصباح بصوتك، وش الأسلوب اللي بختاره؟", en: "If you recorded my morning alarm, which style would I choose?"), [.init(ar: "صوت حنون", en: "A gentle voice"), .init(ar: "إعلان أخبار عاجلة", en: "A breaking-news voice"), .init(ar: "نداء باسم دلع", en: "An affectionate nickname")]),
        "mind-035": (.init(ar: "ركن خيالي", en: "Dream corner"), .init(ar: "لو فيه ركن بالبيت على مزاجي تمامًا، وش أول شي بحط فيه؟", en: "If I had a corner at home entirely to my taste, what would I put in it first?"), [.init(ar: "كرسي ما أبي أقوم منه", en: "An impossibly comfy chair"), .init(ar: "ركن سناكات", en: "A snack station"), .init(ar: "إضاءة ومكان أروق فيه", en: "Lighting and a place to unwind")]),
        "mind-036": (.init(ar: "زيارة مفاجئة", en: "Unexpected guest"), .init(ar: "إذا جتنا زيارة فجأة، وش غالبًا أول شي بسويه؟", en: "If a guest arrived unexpectedly, what would I do first?"), [.init(ar: "أرتب بسرعة", en: "Tidy up quickly"), .init(ar: "أجهز القهوة", en: "Make coffee"), .init(ar: "أسألك كم عندنا وقت", en: "Ask how much time we have")]),
        "mind-041": (.init(ar: "موهبة سرية", en: "Secret talent"), .init(ar: "لو بكرة أصير محترف بشي بدون ما أتعلم، وش غالبًا بختار؟", en: "If I woke up tomorrow with an instant talent, which would I choose?"), [.init(ar: "أطبخ أي أكلة", en: "Cook anything"), .init(ar: "أصور مثل المحترفين", en: "Take amazing photos"), .init(ar: "أصلح أي شي بالبيت", en: "Fix anything at home")]),
        "mind-046": (.init(ar: "يلا نطلع", en: "Let’s go"), .init(ar: "إذا قلت لي نطلع الحين بدون ما تحدد وين، وش أول شي بسألك؟", en: "If you said we were going out right now without telling me where, what would I ask first?"), [.init(ar: "وين؟", en: "Where?"), .init(ar: "كم بنطول؟", en: "How long?"), .init(ar: "وش ألبس؟", en: "What should I wear?")]),
        "mind-047": (.init(ar: "تحدي على مزاجي", en: "My kind of challenge"), .init(ar: "لو عندي اختيار تحدي واحد لك، وش غالبًا بختار؟", en: "If I could pick one challenge for you, what would I choose?"), [.init(ar: "لا تضحك", en: "Don't laugh"), .init(ar: "خمن وش أفكر فيه", en: "Guess what I'm thinking"), .init(ar: "مثّل شخصية خيالية", en: "Act out a fictional character")]),
        "mind-050": (.init(ar: "جائزة اليوم", en: "Award of the day"), .init(ar: "لو فيه حفل جوائز عن يومي، وش الجائزة اللي غالبًا بستلمها؟", en: "If there were an awards ceremony for my day, which prize would I probably get?"), [.init(ar: "أسرع حل لمشكلة", en: "Quickest problem solver"), .init(ar: "أطول سالفة", en: "Longest story"), .init(ar: "أكثر شخص يستاهل راحة", en: "Most deserving of a break")]),
        "mind-055": (.init(ar: "بداية المغامرة", en: "Adventure begins"), .init(ar: "لو بنسافر بكرة، وش غالبًا أول شي أفكر فيه؟", en: "If we were traveling tomorrow, what would I think about first?"), [.init(ar: "الفطور قبل الطريق", en: "Breakfast before leaving"), .init(ar: "أتأكد ما نسيت شي", en: "Making sure I forgot nothing"), .init(ar: "وش بنسوي إذا وصلنا", en: "What we'll do when we arrive")])
    ]

    private static let sharedStoryChoices: [String: Localized] = [
        "story-r1-t1-v1": .init(ar: "سهرتنا صارت اجتماع رسمي بالغلط! اختاروا كيف تنقذونها وجرّبوا الفكرة اللي تضحككم أكثر.", en: "Our evening has accidentally turned into a formal meeting! Pick a way to rescue it and try the idea that makes you laugh most."),
        "story-r1-t1-v2": .init(ar: "لو انضم روبوت لبيتنا يوم واحد، وش المهمة اللي بتعطونه؟ كل واحد يقول اختياره وليه.", en: "If a robot joined your household for one day, what job would you give it? Each say your choice and why."),
        "story-r1-t1-v3": .init(ar: "دخلتوا مسابقة بدون تحضير. اختاروا اسم فريقكم، وقولوه بصوت مذيع يعلن عن المتأهلين.", en: "You enter a contest without preparing. Pick a team name and announce it like a host introducing the finalists."),
        "story-r1-t2-v1": .init(ar: "وش الرسالة اللي تقولها عيونكم لبعض في زيارة طويلة؟ كل واحد يختار ويمثّل النظرة.", en: "What message do your eyes send each other during a long visit? Each choose one and act out the look."),
        "story-r1-t2-v2": .init(ar: "لو عندكم قوة خارقة تحل مشكلة يومية بسيطة، وش يختار كل واحد؟ قولوا السبب.", en: "If you could have a superpower for one tiny everyday problem, which would each of you pick? Say why."),
        "story-r1-t2-v3": .init(ar: "لو نسختكم بعد عشرين سنة زارتكم، وش أول سؤال بتسألونها؟ كل واحد يقول اختياره.", en: "If your future selves visited you twenty years from now, what would you ask them first? Each share your choice."),
        "story-r1-t3-v1": .init(ar: "وش الجائزة الطريفة اللي تستحقها في بيتكم؟ اختر، وخل شريكك يصفق لك كأنك في حفل جوائز.", en: "Which funny household award do you deserve? Pick one and let your partner applaud as if you were at an awards show."),
        "story-r1-t3-v2": .init(ar: "اخترعوا قانون لطيف لجلستكم من الخيارات، وجرّبوه شوي إذا ناسبكم الاثنين.", en: "Choose a silly little rule for your time together, and try it briefly if you both want to."),
        "story-r1-t3-v3": .init(ar: "تخيلوا إنكم شخصيتين بمغامرة. كل واحد يختار دوره ويقول كيف بيساعد الثاني.", en: "Imagine you're two characters on an adventure. Each pick a role and say how you'd help the other."),
        "story-r1-t4-v1": .init(ar: "كيف تقول لشريكك «أنا مستانس معك» بدون كلام؟ اختاروا طريقة وجرّبوها.", en: "How would you tell your partner you're enjoying their company without words? Pick a way and try it."),
        "story-r1-t4-v2": .init(ar: "لو لكم فقرة في برنامج مباشر، وش بتقدمون؟ اختاروا الفقرة واخترعوا لها اسم.", en: "If you hosted a segment on a live show, what would you do? Pick a segment and give it a name."),
        "story-r1-t4-v3": .init(ar: "لو يومكم فيلم كوميدي، أي لقطة تستاهل تدخل فيه؟ اختاروا واحكوا المشهد بطريقتكم.", en: "If your day were a comedy, which scene would deserve a place in it? Pick one and describe it your way."),
        "story-r3-t1-v1": .init(ar: "لو بتخلون مشوار الحي مغامرة، وش الشرط المرح اللي بتضيفونه؟ اختاروا فكرة تناسبكم.", en: "If you turned a walk around the neighborhood into an adventure, what playful rule would you add? Pick one you both enjoy."),
        "story-r3-t1-v2": .init(ar: "اختاروا أسلوب إعلان عن غرض عادي قدامكم، ومثّلوا الإعلان بطريقتكم إذا ودكم.", en: "Choose a style for an advert about an ordinary object nearby and act it out your way if you like."),
        "story-r3-t2-v1": .init(ar: "وش أكثر شي يخليك تحس إني حاضر معك فعلًا؟ اختاروا وقولوا لبعض ليه.", en: "What makes you feel I'm really present with you? Each pick an answer and explain why."),
        "story-r3-t2-v2": .init(ar: "لو نحتفظ بإحساس واحد من أيامنا العادية داخل ظرف، وش يختار كل واحد؟", en: "If we could keep one feeling from an ordinary day in an envelope, what would each of us choose?"),
        "story-r3-t3-v1": .init(ar: "وش تجربة جديدة ودكم تكون أول علامة في خريطة مغامراتكم؟ اختاروا فكرة وخلوها خطوة بسيطة ممكنة.", en: "What new experience would you put first on your adventure map? Pick one idea and make it a small, doable step."),
        "story-r3-t3-v2": .init(ar: "لقيتوا غرض من مغامرة لكم ما صارت للحين. اختاروا الغرض واخترعوا له حكاية قصيرة.", en: "You find an object from an adventure you haven't had yet. Pick one and invent a short story about it.")
    ]

    // Shared-phone wording takes precedence over older editorial text.
    private static let sharedPlayText: [String: Localized] = [
        "mind-001": .init(ar: "لو طلبوا مني أقدم فقرة فجأة، وش غالبًا بسوي؟", en: "If I were suddenly asked to entertain an audience, what would I probably do?"),
        "mind-007": .init(ar: "لو عندنا طلعة مفاجئة وأنا باختار أول محطة، وين بودّينا؟", en: "If we went on a spontaneous outing and I picked the first stop, where would we go?"),
        "mind-018": .init(ar: "وش الطريقة اللي تناسبني أكثر إذا بتعلّمني مهارة جديدة؟", en: "What works best for me when you teach me a new skill?"),
        "mind-029": .init(ar: "لو سجلت لي منبه الصباح بصوتك، وش الأسلوب اللي بختاره؟", en: "If you recorded my morning alarm, what style would I choose?"),
        "mind-042": .init(ar: "إذا سولفت لك عن يومي، وش أكثر شي أبيه منك بالبداية؟", en: "When I tell you about my day, what do I want from you first?"),
        "story-r3-t3-v3": .init(ar: "وش إنجاز بسيط احتفلنا فيه سوا وخلى يومنا أحلى؟", en: "What small achievement did we celebrate together that made our day sweeter?"),
        "story-r6-t3-v2": .init(ar: "يا زوجة، احكي لزوجك عن اهتمام لك ودك يعرف عنه أكثر. وش أكثر شي تحبينه فيه؟", en: "Tell your husband about an interest you would love to share. What do you enjoy most about it?"),
        "story-r10-t9-v1": .init(ar: "خلّوا الجوال على جنب شوي، وكل واحد يقول للثاني وش أكثر شي يريّحه في قربه.", en: "Put the phone aside for a moment. Each tell your partner what feels most comforting about being close."),
        "story-r12-t1-v2": .init(ar: "خلّوا الجوال على جنب على قد ما ودكم، وافتحوا سالفة حلوة تختارونها سوا.", en: "Set the phone aside for as long as you like and start a conversation you both enjoy."),
        "afterhours-003": .init(ar: "إذا ودكم، خذوا لحظة هدوء. بعدها كل واحد يقول وش ودّه في باقي الليلة: ضحك، سوالف أو هدوء.", en: "If you like, share a quiet moment. Then each say what you would enjoy next: laughter, conversation or quiet company."),
        "afterhours-013": .init(ar: "كل واحد يقترح تغيير بسيط في أجواء الليلة يخليه يروق أكثر، واتفقوا على اللي يناسبكم.", en: "Each suggest one little change that would make tonight more comfortable. Choose what suits you both."),
        "afterhours-022": .init(ar: "متى تحس إنك على طبيعتك معي تمامًا؟", en: "When do you feel most yourself with me?"),
        "afterhours-051": .init(ar: "لو لقينا خمس دقايق لنا قبل ننشغل، وش ودك نسوي فيها؟", en: "If we found five minutes before life got busy, how would you like to spend them?"),
        "afterhours-056": .init(ar: "قولوا لبعض وش الأمنية الرومانسية الصغيرة اللي ودكم تحققونها سوا، واتفقوا على اللي يناسبكم.", en: "Tell each other a little romantic wish you would love to share, and agree on what feels right for both of you.")
    ]

    private static let sharedPlayOptions: [String: [Localized]] = [
        "mind-007": [.init(ar: "مكان فيه فطور حلو", en: "Somewhere with a great breakfast"), .init(ar: "مكان جديد ما زرناه", en: "Somewhere we have never visited"), .init(ar: "مكان فيه منظر يروّق", en: "Somewhere with a relaxing view")],
        "mind-033": [.init(ar: "أخطط لكل شي من بدري", en: "Plan everything ahead"), .init(ar: "أطلع على البركة", en: "Head out spontaneously"), .init(ar: "أحط خطة بسيطة ونرتجل الباقي", en: "Make a loose plan and improvise")],
        "mind-042": [.init(ar: "تسمعني لين أخلص", en: "Listen until I finish"), .init(ar: "تعطيني رأيك", en: "Share your advice"), .init(ar: "تسألني عن التفاصيل", en: "Ask me about the details")]
    ]

    private static let eveningActivities: [String: (Localized, Localized)] = [
        "afterhours-002": (.init(ar: "عنوان الليلة", en: "Tonight's headline"), .init(ar: "كل واحد يكمل جملة «لو الليلة خبر حلو، بيكون عنوانه…». بعدين اختاروا عنوانكم سوا.", en: "Each finish: 'If tonight were good news, the headline would be…' Then choose your shared headline.")),
        "afterhours-004": (.init(ar: "وسام من القلب", en: "A heartfelt medal"), .init(ar: "قدّموا لبعض وسامًا خياليًا عن صفة تحبونها في الثاني، وقولوا موقفًا صغيرًا يوضحها.", en: "Give each other an imaginary medal for a quality you love, and name a small moment that shows it.")),
        "afterhours-005": (.init(ar: "غزل على طريقتكم", en: "Flirt your way"), .init(ar: "كل واحد يغازل الثاني بجملة من كلامه المعتاد، ويخلي شريكه يختار إذا يرد بكلمة أو ابتسامة.", en: "Each flirt with one line in your own voice. Your partner can reply with a word or a smile.")),
        "afterhours-006": (.init(ar: "مقدمة السهرة", en: "Opening credits"), .init(ar: "اخترعوا مقدمة قصيرة لسهرتكم: واحد يقول «أهلًا بكم في ليلة…»، والثاني يكملها بطريقته.", en: "Invent an opening line for tonight: one says 'Welcome to a night of…' and the other finishes it.")),
        "afterhours-008": (.init(ar: "مجاملة ما تتكرر", en: "One-of-a-kind compliment"), .init(ar: "كل واحد يقول للثاني مجاملة عن تفصيل خاص فيه، مو كلمة عامة. خلّوها طبيعية وعلى قد ما ودكم.", en: "Each compliment a detail unique to your partner, rather than a generic phrase. Keep it natural and comfortable.")),
        "afterhours-010": (.init(ar: "لقاء من جديد", en: "Meeting again"), .init(ar: "تخيلوا إنكم تقابلتوا بعد غيبة طويلة. كل واحد يقول أول جملة ودّه يسمعها من الثاني، ثم قولوا الجملتين لبعض.", en: "Imagine meeting again after time apart. Each name the first line you would love to hear, then say those lines to each other.")),
        "afterhours-014": (.init(ar: "صورة بالكلمات", en: "A portrait in words"), .init(ar: "كل واحد يصف شريكه بثلاث كلمات حلوة كأنه يرسم صورته بالكلام، والثاني يختار الكلمة الأقرب له.", en: "Describe each other in three affectionate words as if painting a portrait. Each choose the word that feels closest.")),
        "afterhours-015": (.init(ar: "دعوة الليلة", en: "Tonight's invitation"), .init(ar: "كل واحد يقدّم للثاني دعوة خيالية لموعد بسيط، مع تفصيل واحد يخص ذوقه. ما يحتاج تحجزون أو تخططون الآن.", en: "Each offer an imaginary invitation to a simple date, with one detail suited to your partner. No planning or booking needed.")),
        "afterhours-018": (.init(ar: "غزل من حرف", en: "Flirt with a letter"), .init(ar: "اختاروا حرفًا من اسم الثاني، وكل واحد يبدأ فيه جملة غزل قصيرة. إذا علقتوا خلّوها نكتة.", en: "Choose a letter from your partner's name and start a short romantic line with it. If you get stuck, make it a joke.")),
        "afterhours-019": (.init(ar: "مفاجأة بالكلام", en: "Spoken surprise"), .init(ar: "كل واحد يختار مفاجأة ما تحتاج شراء: كلمة حلوة أو سالفة قديمة أو فكرة موعد. قدموها للثاني الحين.", en: "Each pick a surprise that costs nothing: a sweet word, an old story or a date idea. Offer it to your partner now.")),
        "afterhours-023": (.init(ar: "جملة من البدايات", en: "A line from the beginning"), .init(ar: "كل واحد يقول جملة يتذكرها من أيام البدايات، أو يخترع جملة كان ودّه يقولها وقتها. اسمعوا قصة كل جملة.", en: "Each say a line you remember from your early days, or one you wish you had said then. Hear the story behind each line.")),
        "afterhours-026": (.init(ar: "موعد الإعجاب", en: "A moment of admiration"), .init(ar: "قولوا لبعض «أعجبني فيك اليوم…»، وكل واحد يكمل الجملة بشي لاحظه فعلًا.", en: "Say 'Something I admired about you today was…' and finish with something you genuinely noticed.")),
        "afterhours-027": (.init(ar: "ضحكة الغزل", en: "Flirty laugh"), .init(ar: "كل واحد يجرب جملة غزل خفيفة فيها مبالغة مضحكة، والثاني يرد بطريقته. لا تقارنون ولا تقيمون أحد.", en: "Each try a lighthearted, exaggerated flirtatious line. Respond in your own way, without comparing or rating one another.")),
        "afterhours-031": (.init(ar: "رسالة بلا كتابة", en: "A message without typing"), .init(ar: "قولوا لبعض رسالة حب من جملة واحدة، كأنها وصلت فجأة في نص يوم عادي. ما يحتاج كتابة أو تسجيل.", en: "Say a one-sentence love message to each other as if it arrived unexpectedly in an ordinary day. No writing or recording.")),
        "afterhours-037": (.init(ar: "طقس صغير", en: "A tiny ritual"), .init(ar: "اخترعوا تحية ليلية من كلمة واحدة تخصكم، وجربوا تقولونها لبعض إذا عجبتكم.", en: "Invent a one-word evening greeting just for you two, and try saying it if you like it.")),
        "afterhours-042": (.init(ar: "اسم الدلع", en: "Pet name"), .init(ar: "كل واحد يقترح اسم دلع جديد للثاني، وخلو صاحب الاسم يختار إذا يحب يسمعه مرة ثانية.", en: "Each suggest a new affectionate nickname. Let the person receiving it decide whether they'd like to hear it again.")),
        "afterhours-046": (.init(ar: "شي يستاهل الشكر", en: "Something worth thanking"), .init(ar: "قولوا لبعض «أقدّر فينا إننا…»، وكل واحد يكمل الجملة بتفصيل صادق، بدون ما يحولها إلى نصيحة.", en: "Tell each other 'One thing I appreciate about us is…' and finish with a sincere detail, without turning it into advice.")),
        "afterhours-052": (.init(ar: "تذكرة ذكرى", en: "Memory ticket"), .init(ar: "تخيلوا تذكرة لذكرى حلوة من هالليلة. كل واحد يقول وش مكتوب عليها، ووين ودّه ترجعكم مرة ثانية.", en: "Imagine a ticket to a sweet memory from tonight. Each say what it reads and where you would love it to take you again."))
    ]

    private static let everydayChallenges: [String: (Localized, Localized, String)] = [
        "timed-003": (.init(ar: "آخر طلب", en: "The final order"), .init(ar: "مثّلوا موقف طلب الأكل: واحد يقول «أي شي»، والثاني يقترح ثلاث أكلات. الأول يرفضها بأسباب مضحكة من عنده، وبعدين بدّلوا.", en: "Act out ordering food: one says 'Anything,' and the other suggests three meals. Turn each down for an invented funny reason, then switch."), "acting"),
        "timed-007": (.init(ar: "صورة قبل الطلعة", en: "Before the outing"), .init(ar: "سوّوا وقفة صورة كأنكم مستعجلين على طلعة، وبعدها وقفة كأنكم اكتشفتوا إن الموعد تأجّل. شوفوا مين يغير تعبيره أسرع.", en: "Pose as if you're rushing out, then as if you've just found out the appointment is postponed. See who changes expression fastest."), "acting"),
        "timed-015": (.init(ar: "المشوار البسيط", en: "Just a quick errand"), .init(ar: "واحد يقول «بنمر مكان واحد بس»، والثاني يضيف محطة جديدة في كل جملة. كملوا ثلاث محطات وبعدين بدّلوا.", en: "One says 'Just one quick stop.' The other adds a stop in each line. Build three stops, then switch."), "invention"),
        "timed-022": (.init(ar: "طلبية البيت", en: "Household order"), .init(ar: "واحد يطلب خدمة بسيطة بالبيت كأنه يتصل بخدمة العملاء، والثاني يرد بأكثر رد رسمي يقدر عليه. بدّلوا الأدوار.", en: "One requests a simple household favor like calling customer service. The other replies as formally as possible. Switch roles."), "acting"),
        "timed-031": (.init(ar: "مين ناسي؟", en: "Who forgot?"), .init(ar: "كل واحد يمثل موقف اكتشاف إنه نسي غرضًا وهو عند الباب، بدون ما يقول اسم الغرض. الثاني يخمّن وش نسي.", en: "Each act out realizing you've forgotten something at the door without naming it. Your partner guesses what it was."), "acting"),
        "timed-036": (.init(ar: "فريق الفزعة", en: "The rescue team"), .init(ar: "اذكروا موقفًا بسيطًا تعاونتوا فيه، وكل واحد يضيف تعليقًا طريفًا عن دوره كأنه يحكي بطولة عظيمة.", en: "Recall a small moment you worked together, then each add a playful comment about your own role as if recounting a great heroic feat."), "conversation"),
        "timed-039": (.init(ar: "منيو الراحة", en: "The comfort menu"), .init(ar: "كل واحد يعرض ثلاث خدمات لطيفة ممكن يسويها للثاني اليوم، ويعطيها أسماء منيو مضحكة. الاختيار اختياري.", en: "Each offer three little things you could do for your partner today, with funny menu names. Choosing one is optional."), "invention"),
        "timed-042": (.init(ar: "سالفة انقلبت", en: "The unexpected twist"), .init(ar: "كل واحد يحكي بداية موقف طريف صار معه فعلًا، ويوقف قبل النهاية. الثاني يتوقع وش صار، وبعدها اسمعوا النهاية الحقيقية.", en: "Each tell the start of a real funny incident and stop before the ending. Your partner predicts what happened, then hear the real ending."), "conversation"),
        "timed-048": (.init(ar: "مطبخنا اليوم", en: "Our kitchen today"), .init(ar: "واحد يمثل إنه يشرح وصفة يعرفها بدون ما يسمي الأكلة، والثاني يخمّنها. خلو الوصف على قد ما تقدرون مضحك، وبدّلوا.", en: "One explains a familiar recipe without naming the dish; the other guesses it. Make the explanation playful and switch roles."), "acting"),
        "timed-050": (.init(ar: "عشر ريال", en: "Ten riyals"), .init(ar: "تحدّوا بعض: وش أمتع فكرة لطلعة قريبة بميزانية خيالية عشرة ريال؟ كل واحد يدافع عن فكرته بجملة، واختاروا الأمتع.", en: "Challenge each other to invent the most fun nearby outing with an imaginary ten-riyal budget. Pitch each idea in one line and pick the most fun."), "invention"),
        "timed-051": (.init(ar: "شكراً على هذي", en: "Thanks for that"), .init(ar: "كل واحد يذكر تصرفًا صغيرًا سواه الثاني وخفف عنه اليوم، ويعطيه رد شكر بطريقته، بدون خطاب رسمي.", en: "Each name a small thing your partner did that made today easier and thank them in your own words, without a formal speech."), "conversation"),
        "timed-056": (.init(ar: "آخر لقطة", en: "Last little scene"), .init(ar: "كل واحد يختار أكثر لحظة ضحكته في الجلسة ويعيد منها حركة أو جملة. إذا ما فيه لحظة، اخترعوا لقطة ختام بسيطة.", en: "Each pick the moment that made you laugh most in this session and replay a gesture or line. If none comes to mind, invent a simple closing scene."), "conversation")
    ]

    private static let naturalPlayEdits: [String: (Localized, Localized)] = [
        "story-r6-t4-v2": (.init(ar: "قبل النوم", en: "Before bed"), .init(ar: "إذا كنا بنسولف شوي قبل النوم، وش سالفة تروق لك وتخليك تنسى زحمة اليوم؟", en: "If we had a little time to talk before bed, what would help you unwind after a busy day?")),
        "story-r6-t9-v3": (.init(ar: "سوالفنا", en: "Our conversations"), .init(ar: "إذا انشغلنا وما لحقنا نسولف، وش أول سالفة تحب ترجع لها معي؟", en: "When we've been too busy to talk, what conversation would you like us to pick up again?")),
        "story-r7-t3-v1": (.init(ar: "أول موعد", en: "First date"), .init(ar: "لو أنا قدامك اليوم كأننا بأول موعد، وش أول شي بتقوله لي؟", en: "If we were sitting together as if it were our first date, what would you say to me first?")),
        "story-r8-t3-v3": (.init(ar: "فطور على كيفنا", en: "Breakfast our way"), .init(ar: "لو بكرة بنفطر سوا على راحتنا، كل واحد يختار أكلة يحبها الثاني ويشوف إذا اختياره صح.", en: "Imagine a leisurely breakfast together tomorrow. Each pick a dish your partner likes and see whether you got it right.")),
        "story-r8-t4-v2": (.init(ar: "جلسة برا", en: "An evening outdoors"), .init(ar: "لو الجو حلو وطلعنا نقعد برا، كل واحد يختار مكان وسالفة ودّه يفتحها مع الثاني.", en: "If the weather is nice and we sit outside, each choose a spot and something you'd like to talk about.")),
        "story-r8-t10-v2": (.init(ar: "طلبك المعروف", en: "Your usual order"), .init(ar: "كل واحد يتوقع طلب الثاني من مطعم تحبونه، حتى الإضافات. بعدين شوفوا مين عرف الطلب كامل.", en: "Each guess your partner's order at a restaurant you like, including the extras. See who got the whole order right.")),
        "story-r9-t12-v1": (.init(ar: "كلمة بوقتها", en: "The right words"), .init(ar: "وش مجاملة مني لو سمعتها وأنت مشغول بنص يومك بتخليك تبتسم؟", en: "What compliment from me would make you smile in the middle of a busy day?")),
        "story-r11-t13-v1": (.init(ar: "كلمة تكملها", en: "Finish the thought"), .init(ar: "ابدأ جملة حلوة عنكم بكلمتين، وخل شريكك يكملها إذا ودّه.", en: "Start a sweet thought about the two of you with a couple of words, and let your partner finish it if they like.")),
        "story-r12-t5-v2": (.init(ar: "شي ما ننساه", en: "Something to remember"), .init(ar: "كل واحد يقول تفصيلًا من هالجلسة ودّه يتذكره بعد فترة. لو ما جاء ببالكم شي، قولوا وش ودكم تجربون المرة الجاية.", en: "Each share one detail from this session you'd like to remember. If nothing comes to mind, say what you'd like to try next time.")),
        "timed-001": (.init(ar: "إعلان الطلعة", en: "Outing advert"), .init(ar: "سوّ إعلان لطلعة بسيطة مع شريكك كأنها فرصة ما تتفوّت، وخله يضيف شرطًا طريفًا للعرض.", en: "Pitch a simple outing with your partner as an unmissable offer and let them add a funny condition.")),
        "timed-010": (.init(ar: "مين لاحظ؟", en: "Who noticed?"), .init(ar: "كل واحد يقول شي صغير لاحظه في الثاني اليوم، والثاني يخمّن متى انتبه له. إذا غلط قولوا السالفة.", en: "Each name something small you noticed about your partner today. Let them guess when you noticed it, then tell the story.")),
        "timed-034": (.init(ar: "رد غير متوقع", en: "Unexpected reply"), .init(ar: "واحد يقول عبارة عادية عن يومه، والثاني يرد كأنه فهمها بطريقة ثانية ومضحكة. بدّلوا.", en: "One says an everyday sentence; the other replies with a funny, completely different interpretation. Switch roles.")),
        "afterhours-004": (.init(ar: "صفة أحبها", en: "A quality I love"), .init(ar: "كل واحد يقول للثاني صفة فيه تعجبه، ويذكر موقفًا صغيرًا خلاه ينتبه لها.", en: "Each tell your partner one quality you love and a small moment that made you notice it.")),
        "afterhours-018": (.init(ar: "غزل على السريع", en: "A little flirt"), .init(ar: "قولوا لبعض جملة غزل عفوية كأنكم تودّعون بعض قبل الدوام. خلّوها من كلامكم المعتاد.", en: "Give each other a spontaneous flirty line as if saying goodbye before work. Use your everyday words.")),
        "afterhours-027": (.init(ar: "ابتسامة", en: "That smile"), .init(ar: "كل واحد يذكر كلمة أو حركة بسيطة من الثاني خلته يبتسم مؤخرًا. إذا ما تذكر، يقول له كلمة حلوة الحين.", en: "Each recall a small word or gesture from your partner that made you smile recently. If nothing comes to mind, say something sweet now.")),
        "afterhours-052": (.init(ar: "من الليلة", en: "From tonight"), .init(ar: "كل واحد يقول للثاني وش تفصيل حلو في جلستهم الليلة وده يتكرر. مو لازم يكون شي كبير.", en: "Each tell your partner one lovely little detail from tonight you'd like to repeat. It doesn't have to be anything big."))
    ]

    private static let naturalV2: [String: (Localized, Localized, String)] = [
        "timed-005": (.init(ar: "مين قالها؟", en: "Who said that?"), .init(ar: "كل واحد يقول عبارة يستخدمها الثاني كثير. خمنوا متى غالبًا يقولها واحكوا الموقف.", en: "Each quote a phrase your partner often uses. Guess when they usually say it and tell the story."), "conversation"),
        "timed-012": (.init(ar: "وش بالشنطة؟", en: "What's in the bag?"), .init(ar: "كل واحد يخمّن غرضًا غير متوقع ممكن يلقاه بشنطة الثاني ويقول ليه توقعه. بعدين تأكدوا.", en: "Each guess an unexpected item you might find in your partner's bag and explain why. Then check."), "conversation"),
        "timed-013": (.init(ar: "مكالمة مستعجلة", en: "A quick call"), .init(ar: "مثّلوا مكالمة واحد مستعجل يطلب من الثاني يجيب غرضًا من البيت لكنه ناسي اسمه. خمنوا الغرض من الوصف وبدّلوا.", en: "Act out a hurried call asking your partner to bring something from home when you've forgotten its name. Guess the object, then switch."), "acting"),
        "timed-017": (.init(ar: "تحدي الأسلوب", en: "Say it differently"), .init(ar: "كل واحد يقول جملة يومية مثل «وين المفاتيح؟» بأسلوب رسمي جدًا، وبعدها بطريقة طفل متحمس. بدّلوا الجمل.", en: "Each say an everyday line such as 'Where are the keys?' in a very formal voice, then like an excited child. Swap lines."), "acting"),
        "timed-020": (.init(ar: "إجازة غريبة", en: "An odd holiday"), .init(ar: "واحد يسمي مكانًا قريبًا، والثاني يحاول يقنعه إنه أفضل مكان لإجازة كاملة. بدّلوا واخترعوا سببًا طريفًا.", en: "One names a nearby place; the other tries to sell it as the best place for an entire holiday. Swap and invent a funny reason."), "invention"),
        "timed-038": (.init(ar: "لغز البيت", en: "Household riddle"), .init(ar: "كل واحد يختار غرضًا حولكم ويوصفه بثلاث تلميحات من دون ما يسميه أو يشير له. الثاني يخمّن.", en: "Each choose an object nearby and describe it with three clues without naming or pointing at it. Your partner guesses."), "acting"),
        "timed-043": (.init(ar: "بدّلوا الجملة", en: "Switch the line"), .init(ar: "واحد يبدأ جملة يتوقع يسمعها من الثاني عند الخروج، والثاني يكملها بنهاية ما كانت على البال. بدّلوا.", en: "One starts a line you expect to hear from your partner when leaving home. The other finishes it unexpectedly. Switch."), "invention"),
        "timed-051": (.init(ar: "حركة الإنقاذ", en: "Save the day"), .init(ar: "كل واحد يحكي موقفًا بسيطًا ساعده فيه الثاني، ويخليه يكمل تفصيلًا نسيه. إذا ما تذكروا، خذوا موقفًا من اليوم.", en: "Each recall a little time your partner helped you and let them fill in a missing detail. If nothing comes to mind, use a moment from today."), "conversation"),
        "afterhours-014": (.init(ar: "يومنا العادي", en: "An ordinary day"), .init(ar: "تذكروا لحظة عادية اليوم كنتوا مرتاحين فيها سوا. كل واحد يكمل تفصيلًا يتذكره الثاني بطريقته.", en: "Recall an ordinary moment today when you felt at ease together. Each add a detail the other remembers in their own way."), ""),
        "afterhours-019": (.init(ar: "شي ودي أسويه", en: "Something I'd love to do"), .init(ar: "كل واحد يعرض لفتة صغيرة يقدر يقدمها لشريكه بكرة، ويسأله إذا تناسبه. عادي تقولون مو الحين.", en: "Each offer a small gesture you could do for your partner tomorrow and ask if it would suit them. Not now is fine."), ""),
        "afterhours-026": (.init(ar: "أحلى خبر", en: "Good news"), .init(ar: "كل واحد يشارك خبرًا صغيرًا فرحه مؤخرًا، والثاني يسأله وش أكثر شي فرحه فيه. احتفلوا بكلمة من القلب.", en: "Each share a little piece of recent good news. Your partner asks what made it special. Celebrate with a warm word."), ""),
        "afterhours-031": (.init(ar: "رسالة بسيطة", en: "A simple message"), .init(ar: "قولوا لبعض وش الجملة اللي تفرحكم لو وصلت وسط يوم طويل. كل واحد يقولها للثاني الحين إذا ودّه.", en: "Tell each other what line you'd love to hear during a long day. Say it to your partner now if you like."), ""),
        "afterhours-035": (.init(ar: "لحظة هدوء", en: "A quiet moment"), .init(ar: "إذا ودكم الاثنين، اجلسوا بهدوء لحظة. بعدها كل واحد يقول وش حسّن مزاجه في هالجلسة، بدون ما يحتاج يشرح أكثر.", en: "If you both like, sit quietly for a moment. Then each say what lifted your mood tonight, without needing to explain further."), ""),
        "afterhours-037": (.init(ar: "موعد صغير", en: "A little ritual"), .init(ar: "اختاروا وقتًا عاديًا في أسبوعكم ممكن يكون لكم فيه عادة حلوة، مثل قهوة سوا. مو لازم تتفقون على تنفيذها الآن.", en: "Choose an ordinary time in your week for a possible shared ritual, such as coffee together. No commitment is needed now."), ""),
        "afterhours-046": (.init(ar: "كلمة وصلت", en: "I heard you"), .init(ar: "كل واحد يكمل «الشي اللي أبيك تعرفه عني الليلة هو…». الثاني يسمع ويقول وش فهم من الكلام، إذا ودكم.", en: "Each finish 'One thing I want you to know about me tonight is…'. Your partner listens and reflects what they heard, if you like."), ""),
        "story-r6-t6-v3": (.init(ar: "خطوة على راحتك", en: "At your pace"), .init(ar: "وش شي متحمس له هالفترة؟ قل لي وش أكثر شي يشجعك إني أسويه معك، أو إذا تفضل تسويه لحالك.", en: "What are you excited about lately? Tell me what support from me would encourage you, or whether you'd rather do it yourself."), ""),
        "story-r8-t5-v2": (.init(ar: "أكلة من ذاكرتنا", en: "A meal we remember"), .init(ar: "تذكروا أكلة أكلتوها سوا بمناسبة أو طلعة. كل واحد يقول وش الشي اللي يتذكره غير طعم الأكل.", en: "Recall a meal you shared on an occasion or outing. Each name something you remember besides the taste."), ""),
        "story-r8-t10-v2": (.init(ar: "الطلب اللي ما ننساه", en: "An unforgettable order"), .init(ar: "تذكروا طلبًا من مطعم فاجأكم مرة، حلو أو مضحك. كل واحد يقول وش توقعه قبل ما يوصله.", en: "Remember a restaurant order that surprised you once, in a good or funny way. Each say what you expected before it arrived."), ""),
        "story-r12-t2-v2": (.init(ar: "مزاجنا الحين", en: "How we feel now"), .init(ar: "اختاروا كلمة واحدة توصف مزاجكم الحين، وكل واحد يقول للثاني ليه اختارها. بعدها خذوا راحتكم.", en: "Choose one word describing how you feel right now and tell your partner why. Then enjoy your own time."), "")
    ]

    // Saudi conversational copy; preserves the original level and consent metadata.
    private static let saudiDialogue: [String: (Localized, Localized)] = [
        "story-r1-t1-v3": (.init(ar: "اسم الفريق", en: "Team name"), .init(ar: "لو دخلتوا مسابقة فجأة، وش تسمّون فريقكم؟ اختاروا اسم وقولوه كأن المذيع يناديكم على المسرح.", en: "If you entered a contest out of the blue, what would you name your team? Pick a name and announce it like a host calling you onstage.")),
        "story-r1-t4-v1": (.init(ar: "بدون كلام", en: "Without words"), .init(ar: "كيف تقولون لبعض «أنا مستانس معك» من غير كلام؟ اختاروا حركة وجربوها سوا.", en: "How would you tell each other you're having a great time without words? Pick a gesture and try it together.")),
        "story-r1-t5-v3": (.init(ar: "اسألني", en: "Ask me"), .init(ar: "وش سؤال ودك أسألك إياه دايم، بس ما يجي على بالي؟", en: "What do you wish I'd ask you more often but never think to?")),
        "story-r1-t11-v3": (.init(ar: "ننسى الزحمة", en: "Forget the rush"), .init(ar: "وش شي بسيط نسويه سوا ويخلّيك تنسى زحمة الأسبوع؟", en: "What little thing could we do together that helps you forget the busy week?")),
        "story-r1-t12-v1": (.init(ar: "ساعتين لنا", en: "Two hours for us"), .init(ar: "لو صار عندنا ساعتين فاضية من غير أي مشاغل، وين توديني؟", en: "If we suddenly had two hours with nothing to do, where would you take me?")),
        "story-r2-t1-v1": (.init(ar: "لقطة تضحك", en: "A funny snapshot"), .init(ar: "سوّوا كأنكم بتتصورون. كل واحد يغيّر ملامحه ويحاول يضحك الثاني، من غير ما يتكلم.", en: "Pretend you're posing for a photo. Each make a face to get the other laughing without saying a word.")),
        "story-r2-t3-v1": (.init(ar: "طلب قهوة", en: "Coffee order"), .init(ar: "واحد يطلب قهوته بالإشارة والثاني يخمّن الطلب كامل. بعدين بدّلوا.", en: "One orders coffee using gestures while the other guesses the whole order. Then switch.")),
        "story-r2-t5-v3": (.init(ar: "أول استحيا", en: "Early shyness"), .init(ar: "إذا ودكم، مثّلوا موقف استحيتوا فيه من بعض بالبداية. خلوها خفيفة، ولا تجيبون شي يحرجكم.", en: "If you like, act out an early moment when you felt shy around each other. Keep it light and avoid anything embarrassing.")),
        "story-r2-t11-v1": (.init(ar: "تجهيز الطلعة", en: "Getting out the door"), .init(ar: "مثّلوا كيف تجهزون لطلعة وإنتوا مستعجلين. كل واحد يبالغ بحركته هو، مو بحركة الثاني.", en: "Act out getting ready for an outing in a hurry. Exaggerate your own habits, not your partner's.")),
        "story-r2-t13-v2": (.init(ar: "كلمة لها سالفة", en: "A phrase with a story"), .init(ar: "قولوا كلمة ما يفهم سالفتها إلا أنتم، والثاني يكمل كيف بدأت.", en: "Say a phrase only the two of you understand and let your partner finish the story of how it started.")),
        "story-r3-t13-v3": (.init(ar: "صورة ناقصة", en: "The missing photo"), .init(ar: "وش لحظة من أول سنيننا ودك لو عندنا صورة لها؟", en: "What moment from our early years do you wish we had a photo of?")),
        "story-r4-t4-v2": (.init(ar: "وش يضحكك؟", en: "What makes you laugh?"), .init(ar: "كل واحد يقول شي يتوقع إنه يضحّك الثاني. خلّوها مزحة حلوة ما تضايق أحد.", en: "Each say something you think will make your partner laugh. Keep the joke kind.")),
        "story-r4-t9-v3": (.init(ar: "أحلى سفرة", en: "Best travel memory"), .init(ar: "كل واحد يخمّن وش أكثر شي استانس فيه الثاني بسفرة سابقة. بعدين اسمعوا الجواب.", en: "Each guess what your partner enjoyed most on a past trip. Then hear the answer.")),
        "story-r4-t10-v3": (.init(ar: "مفاجأة ولا اختيار؟", en: "Surprise or choice?"), .init(ar: "خمّنوا: الثاني يستانس بالهدية المفاجئة أو يحب يختار هديته بنفسه؟ قولوا ليه.", en: "Guess whether your partner likes surprise gifts or prefers choosing their own. Say why.")),
        "story-r4-t11-v2": (.init(ar: "ساعة على كيفنا", en: "An hour to ourselves"), .init(ar: "خمّنوا وش ود الثاني نسوي لو فضينا ساعة بنص يوم زحمة، وبعدين تأكدوا.", en: "Guess what your partner would like to do if you had a free hour in a busy day, then check.")),
        "story-r5-t12-v2": (.init(ar: "شكراً على هذي", en: "Thanks for that"), .init(ar: "كل واحد يشكر الثاني على شغلة صغيرة يسويها له وما قد قال له إنها تفرق معه.", en: "Each thank your partner for a little thing they do that you haven't told them makes a difference.")),
        "story-r6-t1-v1": (.init(ar: "شي اكتشفته", en: "Something I learned"), .init(ar: "قل لزوجتك شي جديد اكتشفته عن نفسك هالفترة. خليها تسمعك وتسألك إذا ودك تكمل السالفة.", en: "Tell your wife something new you've learned about yourself lately. Let her listen and ask about it if you'd like to keep talking.")),
        "story-r6-t1-v2": (.init(ar: "فخورة بنفسي", en: "Proud of myself"), .init(ar: "قولي لزوجك عن قرار أخذتيه وحسيتي إنك فخورة بنفسك. خليه يسمع السالفة ويقول لك وش عجبه فيها.", en: "Tell your husband about a decision you made that you felt proud of. Let him hear the story and say what stood out to him.")),
        "story-r6-t2-v1": (.init(ar: "على طبيعتي معك", en: "Myself with you"), .init(ar: "قل لزوجتك وش شي فيها يخليك تاخذ راحتك وتكون على طبيعتك، واذكر موقف خلاك تحس بهالشي.", en: "Tell your wife what about her helps you feel comfortable being yourself, and name a moment when you felt it.")),
        "story-r6-t2-v2": (.init(ar: "أسمعك", en: "I hear you"), .init(ar: "قولي لزوجك عن مرة سولفتي معه وحسيتي إنه يسمعك من جد. وش اللي سواه وعجبك؟", en: "Tell your husband about a time you talked and felt he was really listening. What did he do that you appreciated?")),
        "story-r6-t3-v1": (.init(ar: "أول ما انتبهت", en: "When I noticed"), .init(ar: "قل لزوجتك عن شي تحبه وما كنت تعرف إنها تحبه بالبداية. كيف عرفت؟ خلها تكمل السالفة.", en: "Tell your wife about something she loves that you didn't know about early on. How did you find out? Let her finish the story.")),
        "story-r6-t3-v2": (.init(ar: "سالفتي المفضلة", en: "Something I love"), .init(ar: "سولفي لزوجك عن شي تحبينه وودك يعرف عنه أكثر. وش اللي خلاك تحبينه؟", en: "Tell your husband about something you love and wish he knew more about. What drew you to it?")),
        "story-r6-t5-v1": (.init(ar: "أشجعك كيف؟", en: "How can I cheer you on?"), .init(ar: "إذا بتجرب شي جديد، ودك أحمسك بالكلام أو أجربه معك؟", en: "When you're trying something new, would you rather I cheer you on or try it with you?")),
        "story-r6-t11-v1": (.init(ar: "وقت لنا", en: "Time for us"), .init(ar: "وش شغلة لو ساعدتك فيها بنفضى لبعض أكثر؟", en: "What could I help you with so we'd have more time together?")),
        "story-r6-t13-v1": (.init(ar: "وش يناسبك الحين؟", en: "What works now?"), .init(ar: "وش شي كنت أسويه يساعدك زمان، والحين ودك أساعدك بطريقة ثانية؟", en: "What used to help you before, but you'd prefer me to do differently now?")),
        "story-r6-t13-v2": (.init(ar: "أعرفك أكثر", en: "Know you better"), .init(ar: "وش شي ودك أفهمه عنك هالفترة عشان ترتاح معي أكثر؟", en: "What do you wish I understood about you right now so you'd feel more at ease with me?")),
        "story-r6-t14-v3": (.init(ar: "شي ما أعرفه", en: "Something I don't know"), .init(ar: "وش شي عنك للحين ما أعرفه وودك تسولف لي عنه؟", en: "What's something about you I still don't know and you'd like to tell me?")),
        "story-r7-t2-v3": (.init(ar: "منتبه لك", en: "Noticing you"), .init(ar: "وش حركة مني تخليك تحس إني منتبه لك من جد وإنت قدامي؟", en: "What do I do that makes you feel I'm really paying attention when you're with me?")),
        "story-r7-t6-v2": (.init(ar: "خلنا نطلع", en: "Let's go out"), .init(ar: "كيف ودك أعزمك على طلعة لنا لحالنا؟", en: "How would you like me to invite you on a date just for us?")),
        "story-r7-t6-v3": (.init(ar: "ثلاث تلميحات", en: "Three clues"), .init(ar: "لو عندك فكرة لطلعة مفاجأة لنا، عطيني ثلاث تلميحات عن المكان، وخلني أخمّن.", en: "Imagine planning a surprise outing for us. Give me three clues about the place and let me guess.")),
        "story-r7-t11-v2": (.init(ar: "أول خمس دقايق", en: "The first five minutes"), .init(ar: "إذا رجعنا البيت وكل واحد فينا مشغول بيومه، وش ودك تكون أول خمس دقايق لنا سوا؟", en: "When we get home with our minds still on the day, how would you like us to spend our first five minutes together?")),
        "story-r7-t12-v1": (.init(ar: "مدح من القلب", en: "A heartfelt compliment"), .init(ar: "وش صفة فيك تحب أمدحك عليها أكثر؟", en: "What quality of yours would you love me to compliment more often?")),
        "story-r8-t1-v1": (.init(ar: "ساعة بدون جوال", en: "An hour without phones"), .init(ar: "كل واحد يقترح شي حلو نسويه ساعة من غير جوالات. اختاروا فكرة تعجبكم الاثنين، وإذا ودكم اتفقوا على وقتها.", en: "Each suggest something fun to do for an hour without phones. Pick an idea you both like, and agree on a time if you want.")),
        "story-r8-t1-v2": (.init(ar: "نلعب سوا", en: "Play together"), .init(ar: "كل واحد يقترح لعبة بسيطة ما تحتاج جوال، وجربوا اللي تعجبكم الحين إذا ودكم.", en: "Each suggest a simple game that doesn't need a phone. Try the one you both like if you feel like it.")),
        "story-r8-t6-v2": (.init(ar: "حي جديد", en: "A new neighborhood"), .init(ar: "اختاروا حي ودكم تتمشون فيه، وكل واحد يقترح مكان توقفون فيه للقهوة.", en: "Pick a neighborhood you'd like to explore, and each suggest a coffee stop.")),
        "story-r8-t8-v3": (.init(ar: "قهوة لنا", en: "Coffee for us"), .init(ar: "لو عندكم وقت فاضي بالبيت، وش أحلى طريقة تسوون فيها جلسة قهوة لكم الاثنين؟ اختاروا سوا.", en: "If you had some free time at home, what would make a lovely coffee break for the two of you? Decide together.")),
        "story-r8-t13-v1": (.init(ar: "أول مرة نجربها", en: "First time together"), .init(ar: "اختاروا شي بسيط للحين ما جربتوه سوا، وإذا ودكم قولوا متى يناسبكم تجربونه.", en: "Choose something simple you've never tried together, and if you like, talk about when it would suit you.")),
        "story-r9-t1-v1": (.init(ar: "عزيمة لها", en: "An invitation for her"), .init(ar: "اعزم زوجتك على وقت حلو لكم لحالكم. اقترح وقتين، وخليها تختار أو تقترح وقت ثاني أو تأجل.", en: "Invite your wife to some lovely time just for the two of you. Suggest two times, and let her choose, suggest another or postpone.")),
        "story-r9-t1-v2": (.init(ar: "صوتك يفرق", en: "Your voice matters"), .init(ar: "لو بترسلين لزوجك رسالة صوتية تخليه يبتسم بنص يومه، وش بتقولين؟ قوليها له الحين إذا ودك.", en: "If you sent your husband a voice message to make him smile in the middle of his day, what would you say? Say it to him now if you like.")),
        "story-r9-t2-v1": (.init(ar: "وجودك", en: "Your presence"), .init(ar: "قل لزوجتك وش تفصيل صغير فيها يخلي المكان أحلى إذا كانت معك. خل كلامك عنها هي، من غير مقارنة.", en: "Tell your wife one little thing about her that makes a place feel nicer when she's with you. Make it about her, without comparisons.")),
        "story-r9-t2-v2": (.init(ar: "إشارتنا", en: "Our signal"), .init(ar: "اقترحي لزوجك إشارة حلوة يفهم منها إنك ودك تجلسين معه. اسمعي فكرته، واختاروا شي يعجبكم الاثنين.", en: "Suggest a sweet signal your husband would understand as wanting time together. Hear his idea and pick something you both like.")),
        "story-r9-t3-v1": (.init(ar: "طلعة على كيفنا", en: "A date our way"), .init(ar: "قل لزوجتك وين ودك تروحون بطلعة لكم لحالكم. خلها تضيف شي يخلي الطلعة على كيفها بعد، من غير ما تلزمون نفسكم بموعد.", en: "Tell your wife where you'd love to go on a date for just the two of you. Let her add something that would make it her kind of outing too, with no commitment to a date.")),
        "story-r9-t3-v2": (.init(ar: "حركة ما أنساها", en: "A gesture I remember"), .init(ar: "قولي لزوجك عن حركة يسويها وصرتي تحبينها أكثر مع الوقت. وش معناها لك الحين؟", en: "Tell your husband about something he does that you've grown to love over time. What does it mean to you now?")),
        "story-r10-t7-v1": (.init(ar: "هاللحظة", en: "Right now"), .init(ar: "كل واحد يقول شي يحبه بهاللحظة وشي وده يترك التفكير فيه لبكرة. اسمعوا بعض بس، ما يحتاج تصلحون شي.", en: "Each name one thing you like about this moment and one thing you'd rather leave until tomorrow. Just listen to each other; no need to fix anything.")),
        "story-r10-t7-v3": (.init(ar: "حركة أحبها", en: "A gesture I love"), .init(ar: "كل واحد يقول للثاني وش حركة حنان يحبها منه. اسمعوا بعض، مو لازم تسوونها الحين.", en: "Each tell your partner a caring gesture you love from them. Listen; you don't need to do it now.")),
        "story-r10-t9-v2": (.init(ar: "وش يفرحك؟", en: "What makes you happy?"), .init(ar: "اسألوا بعض: وش حركة بسيطة مني بتفرحك الليلة؟ وإذا عجبتكم الفكرة الاثنين جربوها.", en: "Ask each other: what little thing could I do to make you happy tonight? Try it if you both like the idea.")),
        "story-r11-t2-v2": (.init(ar: "اشتقت لك", en: "I missed you"), .init(ar: "وش حركة بسيطة مني تحسّسك إني مشتاق لك؟", en: "What little thing I do makes you feel I've missed you?")),
        "story-r11-t5-v1": (.init(ar: "غزل بطريقتنا", en: "Our kind of affection"), .init(ar: "وش كلمة حب ودك نجرب نقولها لبعض على راحتنا؟", en: "What affectionate line would you enjoy trying out together, at your own pace?")),
        "story-r11-t6-v2": (.init(ar: "على راحتنا", en: "At our own pace"), .init(ar: "وش حركة رومانسية تحب أسألك عنها قبل أسويها؟", en: "What romantic gesture would you like me to ask about before doing it?")),
        "story-r11-t6-v3": (.init(ar: "نغيّر جو", en: "Change things up"), .init(ar: "إذا واحد مننا ما ارتاح لفكرة، كيف ودك نغيّرها ونكمل على راحتنا؟", en: "If one of us isn't comfortable with an idea, how would you like us to change it and keep going comfortably?")),
        "story-r12-t4-v2": (.init(ar: "وش يناسبك؟", en: "What feels right?"), .init(ar: "كل واحد يقول وش حركة حنان تناسبه الحين، وإذا ودكم الاثنين جربوها. عادي تكتفون بالكلام.", en: "Each say what kind of affection feels right now, and try it if you both want. Talking is fine too.")),
        "story-r12-t9-v2": (.init(ar: "خاتمة على كيفكم", en: "Close your way"), .init(ar: "كل واحد يقول وش وده يسوي بعد اللعب: يروق، يسولف أو ياخذ وقت لحاله. احترموا اختيار بعض.", en: "Each say what you'd like after the game: relax, talk, or take some time alone. Respect each other's choice.")),
        "story-r12-t11-v3": (.init(ar: "عنوان ليلتنا", en: "A title for tonight"), .init(ar: "لو الليلة فصل من كتاب حكايتكم، وش بتسمّونه؟ كل واحد يقترح عنوان، واختاروا اللي يمثّل ليلتكم.", en: "If tonight were a chapter in your story, what would you call it? Each suggest a title and pick the one that feels like tonight.")),
        "story-r12-t13-v2": (.init(ar: "وعد بسيط", en: "A little promise"), .init(ar: "كل واحد يقترح شي بسيط يقدر يسويه للثاني هالأسبوع، وإذا ناسبكم خلّوه وعد بينكم.", en: "Each suggest one little thing you could do for your partner this week, and make it a promise if you both want to.")),
        "timed-005": (.init(ar: "مين قالها؟", en: "Who said that?"), .init(ar: "كل واحد يقول جملة دايم يسمعها من الثاني. خلوا الثاني يحزر بأي موقف يقولها، وبعدها سولفوا عن الموقف.", en: "Each quote something you often hear from your partner. Let them guess when they say it, then tell the story.")),
        "timed-007": (.init(ar: "قبل الطلعة", en: "Before heading out"), .init(ar: "سووا وقفة صورة وإنتوا مستعجلين على طلعة، وبعدين نفس الصورة بعد ما عرفتوا إن الموعد تأجل. مين يتغير وجهه أسرع؟", en: "Pose like you're rushing out, then pose again as if you've learned the appointment was postponed. Who changes expression faster?")),
        "timed-009": (.init(ar: "ممنوع إيه ولا لا", en: "No yes or no"), .init(ar: "واحد يسأل الثاني ثلاث أسئلة سريعة عن يومه، والثاني يجاوب من غير ما يقول إيه أو لا. بعدها بدّلوا وشوفوا مين قدر يكمل.", en: "Ask your partner three quick questions about their day. They must answer without saying yes or no. Switch roles and see who makes it through.")),
        "timed-031": (.init(ar: "وش نسيت؟", en: "What did you forget?"), .init(ar: "كل واحد يمثل إنه وصل الباب وتذكر إنه ناسي شي، من غير ما يسميه. الثاني يخمّن وش نسي.", en: "Each act out getting to the door and realizing you forgot something, without naming it. Your partner guesses what it was.")),
        "timed-034": (.init(ar: "فهمت غلط", en: "Wrong end of the stick"), .init(ar: "واحد يقول جملة عادية عن يومه، والثاني يرد كأنه فهمها فهم ثاني يضحك. بعدين بدّلوا.", en: "One says an everyday line about their day; the other responds with a funny misunderstanding. Then switch.")),
        "timed-038": (.init(ar: "خمن الغرض", en: "Guess the object"), .init(ar: "كل واحد يختار شي قدامكم ويعطي الثاني ثلاث تلميحات من غير ما يسميه أو يأشر عليه. الثاني يخمّن.", en: "Each choose something nearby and give three clues without naming or pointing at it. Your partner guesses.")),
        "timed-048": (.init(ar: "وش الطبخة؟", en: "Guess the dish"), .init(ar: "واحد يشرح طريقة طبخة يعرفها من غير ما يقول اسمها، والثاني يحزر وش هي. بدّلوا بعد التخمين.", en: "One explains how to make a familiar dish without naming it, while the other guesses. Swap after the guess.")),
        "afterhours-001": (.init(ar: "وقتنا لنا", en: "Time for us"), .init(ar: "اختاروا شي واحد تخلونه على جنب الليلة عشان تروقون مع بعض. وابدؤوا بكلمة حلوة.", en: "Choose one thing to put aside tonight so you can enjoy your time together. Start with a sweet word.")),
        "afterhours-007": (.init(ar: "أعرف من عيونك", en: "I can tell"), .init(ar: "وش اللي يبيّن لك إن وجودك مفرّحني، حتى لو ما قلت لك شي؟", en: "What tells you I'm happy you're here, even when I don't say a word?")),
        "afterhours-009": (.init(ar: "بصوت واطي", en: "A quiet word"), .init(ar: "إذا ودكم، كل واحد يقول كلمة حب للثاني بصوت واطي. خلوها من كلامكم الطبيعي.", en: "If you both feel like it, say an affectionate line to each other softly. Use your own words.")),
        "afterhours-010": (.init(ar: "بعد الغيبة", en: "After time apart"), .init(ar: "إذا رجعت لك بعد غيبة، وش أول شي ودك يصير بيننا؟", en: "When I come back after time apart, what's the first thing you'd love to happen between us?")),
        "afterhours-011": (.init(ar: "صوت من ذاكرتنا", en: "A sound we remember"), .init(ar: "كل واحد يتذكر صوت من لحظة حلوة جمعتكم، مثل ضحكة أو صوت المطر. وصفه للثاني وخله يخمّن الموقف.", en: "Each recall a sound from a lovely moment together, like a laugh or rain. Describe it and let your partner guess the memory.")),
        "afterhours-012": (.init(ar: "قرب على راحتنا", en: "Close at our pace"), .init(ar: "اسألوا بعض إذا ودكم بحضن أو جلسة قريبة، أو تكتفون بالسوالف. خلو الخيار على راحتكم الاثنين.", en: "Ask whether you'd like a hug, to sit close, or just talk. Let both of you choose what feels comfortable.")),
        "afterhours-014": (.init(ar: "يومنا العادي", en: "An ordinary day"), .init(ar: "تذكروا لحظة بسيطة اليوم كنتوا مرتاحين فيها سوا. كل واحد يضيف شي يتذكره عن هاللحظة.", en: "Recall a little moment today when you felt at ease together. Each add something you remember about it.")),
        "afterhours-019": (.init(ar: "بكرة أفكر فيك", en: "Thinking of you tomorrow"), .init(ar: "كل واحد يقترح شي صغير يقدر يسويه للثاني بكرة، ويسأله إذا يناسبه. عادي لو يقول مو الحين.", en: "Each offer something little you could do for your partner tomorrow and ask if it would suit them. Not now is fine.")),
        "afterhours-033": (.init(ar: "صوتك له معنى", en: "Your voice"), .init(ar: "وش تفصيل في صوتي يخليك تبتسم حتى وإحنا بعيد عن بعض؟", en: "What is it about my voice that makes you smile even when we're apart?")),
        "afterhours-040": (.init(ar: "عادي نغيّر رأينا", en: "It's okay to change our minds"), .init(ar: "إذا غيرت رأيك بفكرة رومانسية، كيف ودك أرد عليك عشان تظل مرتاح معي؟", en: "If you change your mind about a romantic idea, how would you like me to respond so you still feel comfortable with me?")),
        "afterhours-044": (.init(ar: "تفصيل منّك", en: "A little detail"), .init(ar: "كل واحد يقول للثاني تفصيل صغير لاحظه فيه الليلة وعجبه، ويقول ليه. خلوها ملاحظة صادقة تخصه هو.", en: "Each tell your partner one small detail you noticed and liked about them tonight, and why. Make it something sincere and personal.")),
        "afterhours-045": (.init(ar: "أقول لك على راحتي", en: "Speaking freely"), .init(ar: "وش يخلّيك ترتاح وتقول لي وش ودك فيه، من غير ما تشيل هم ردة فعلي؟", en: "What helps you feel comfortable telling me what you want without worrying about my reaction?")),
        "afterhours-054": (.init(ar: "لو الليلة تطول", en: "If tonight could last"), .init(ar: "لو عندنا ربع ساعة زيادة الليلة، وش شي بسيط ودك نسويه سوا؟ عادي إذا ودك تكتفي بجلستنا.", en: "If we had fifteen extra minutes tonight, what little thing would you like us to do together? Just enjoying our time as it is is fine too.")),
        "afterhours-055": (.init(ar: "شي يذكّرك فيني", en: "A little reminder of me"), .init(ar: "وش غرض من أغراض البيت يذكّرك فيني حتى وإحنا بعيد عن بعض؟ وش سالفته؟", en: "What ordinary thing at home reminds you of me when we’re apart? What’s the story behind it?"))
    ]

    private static let saudiChoices: [String: (Localized, Localized, [Localized])] = [
        "mind-003": (.init(ar: "إجازة", en: "A day off"), .init(ar: "لو صحيت بيوم إجازة وما وراي شي، وش أول شي بسويه؟", en: "If I woke up on a day off with nothing to do, what would I do first?"), [.init(ar: "أفطر على راحتي", en: "Have a leisurely breakfast"), .init(ar: "أرجع أنام", en: "Go back to sleep"), .init(ar: "أطلع من بدري", en: "Head out early")]),
        "mind-006": (.init(ar: "موقف ما أنساه", en: "A funny memory"), .init(ar: "أي نوع من مواقفي المضحكة أحب أرجع أسولف عنه؟", en: "Which kind of funny incident do I love retelling?"), [.init(ar: "كلمة قلتها غلط", en: "A word I said wrong"), .init(ar: "خطة ما ضبطت", en: "A plan that went wrong"), .init(ar: "توقع قلته بثقة وطلع غلط", en: "A confident prediction that was wrong")]),
        "mind-010": (.init(ar: "هديتي", en: "My gift"), .init(ar: "إذا بتجيب لي هدية، كيف أحب تختارها؟", en: "If you're getting me a gift, how do I like you to choose it?"), [.init(ar: "تفاجئني بشي على ذوقك", en: "Surprise me with your own choice"), .init(ar: "تختار من أشياء قلت لك أحبها", en: "Pick from things I've said I like"), .init(ar: "نختارها سوا", en: "Choose it together")]),
        "mind-011": (.init(ar: "تعليمات الاستخدام", en: "My instruction label"), .init(ar: "لو على جبيني ورقة فيها تعليمات عني، وش أكثر جملة تناسبني؟", en: "If I had an instruction label on my forehead, which line would fit me best?"), [.init(ar: "لا تسولف معي قبل القهوة", en: "No talking before coffee"), .init(ar: "ممكن أغيّر السالفة فجأة", en: "May change the subject suddenly"), .init(ar: "أضحك على النكتة بعد شوي", en: "May get the joke a bit late")]),
        "mind-012": (.init(ar: "أول شي ألاحظه", en: "First thing I notice"), .init(ar: "إذا دخلنا مكان أول مرة، وش غالبًا أول شي أنتبه له؟", en: "When we go somewhere for the first time, what do I usually notice first?"), [.init(ar: "ترتيب المكان", en: "How the place is arranged"), .init(ar: "جو الناس", en: "The people and their vibe"), .init(ar: "تفصيل صغير غريب", en: "An unusual little detail")]),
        "mind-014": (.init(ar: "عزيمة", en: "An invitation"), .init(ar: "إذا بتعزمني على طلعة، وش الطريقة اللي بتفرحني أكثر؟", en: "If you're inviting me on a date, which way would make me happiest?"), [.init(ar: "تفاجئني برسالة", en: "Surprise me with a message"), .init(ar: "تقولها لي وإحنا سوا", en: "Ask me in person"), .init(ar: "نتفق من بدري", en: "Plan it ahead together")]),
        "mind-017": (.init(ar: "إنجاز بسيط", en: "A little win"), .init(ar: "وش شي بسيط لو ضبط معي أحب أحتفل فيه؟", en: "What little win would I love to celebrate?"), [.init(ar: "أخلص شي مأجله", en: "Finish something I've put off"), .init(ar: "أتعلم حركة جديدة", en: "Learn a new skill"), .init(ar: "أقول رأيي من غير تردد", en: "Speak my mind confidently")]),
        "mind-018": (.init(ar: "علمني", en: "Teach me"), .init(ar: "إذا بتعلمني شي جديد، وش الطريقة اللي تضبط معي؟", en: "If you're teaching me something new, what works best for me?"), [.init(ar: "توريني مرة وأنا أجرب", en: "Show me once, then let me try"), .init(ar: "نجربها خطوة خطوة سوا", en: "Try it together step by step"), .init(ar: "تخليني أجرب وأسألك إذا احتجت", en: "Let me try and ask when I need help")]),
        "mind-022": (.init(ar: "رسالة من زمان", en: "A message from the past"), .init(ar: "لو وصلتني رسالة من نفسي قبل خمس سنين، وش ودي يكون مكتوب فيها؟", en: "If I got a message from myself five years ago, what would I hope it said?"), [.init(ar: "لا تنسى شي كنت تحبه", en: "Don't forget something you used to love"), .init(ar: "نكتة قديمة نسيتها", en: "An old joke I forgot"), .init(ar: "كلام يشجعني أجرب شي جديد", en: "Encouragement to try something new")]),
        "mind-025": (.init(ar: "وقت فاضي", en: "A spare moment"), .init(ar: "لو فضينا شوي فجأة، وش غالبًا بقترح نسوي؟", en: "If we suddenly had a little free time, what would I probably suggest?"), [.init(ar: "نلعب لعبة بالكلام", en: "Play a spoken game"), .init(ar: "أوريك شي لفت انتباهي", en: "Show you something I noticed"), .init(ar: "أسوي حركة تضحكك", en: "Do something that makes you laugh")]),
        "mind-029": (.init(ar: "منبهي", en: "My alarm"), .init(ar: "لو سجلت لي منبه بصوتك، وش أبي أسمع إذا صحيت؟", en: "If you recorded my alarm, what would I want to hear when I wake up?"), [.init(ar: "صوت هادي وكلمة حلوة", en: "A gentle voice and a sweet word"), .init(ar: "صوت مذيع يقول خبر عاجل", en: "A breaking-news announcer"), .init(ar: "تناديني باسم دلع", en: "My affectionate nickname")]),
        "mind-032": (.init(ar: "السالفة الضاحكة", en: "A funny story"), .init(ar: "إذا صار لنا موقف يضحك، وش غالبًا أسوي إذا بسولف عنه لأحد؟", en: "When something funny happens to us, how do I usually retell it?"), [.init(ar: "أبدأ السالفة من بعيد", en: "Start the story way back"), .init(ar: "أقول الزبدة على طول", en: "Get straight to the punchline"), .init(ar: "أخليك تكمل معي", en: "Let you finish it with me")]),
        "mind-033": (.init(ar: "خطة الطلعة", en: "Outing plan"), .init(ar: "وش طريقتي إذا بنرتب طلعة؟", en: "What's my style when we plan an outing?"), [.init(ar: "أرتب كل شي من بدري", en: "Plan everything ahead"), .init(ar: "نطلع على البركة", en: "Go with the flow"), .init(ar: "خطة بسيطة والباقي على حسب الجو", en: "Make a loose plan and improvise")]),
        "mind-034": (.init(ar: "بعد التعب", en: "After all that effort"), .init(ar: "إذا تعبت على شغلة وخلصتها، وش أكثر رد منك يفرحني؟", en: "When I've worked hard to finish something, what response from you makes me happiest?"), [.init(ar: "تقول إنك لاحظت تعبي", en: "Tell me you noticed my effort"), .init(ar: "تعرض تساعدني بالباقي", en: "Offer to help with what's left"), .init(ar: "تقول يلا نحتفل", en: "Suggest we celebrate")]),
        "mind-042": (.init(ar: "إذا سولفت لك", en: "When I tell you about my day"), .init(ar: "إذا جيت أسولف لك عن يومي، وش أبيك تسوي أول شي؟", en: "When I come to tell you about my day, what do I want you to do first?"), [.init(ar: "تسمعني لين أخلص", en: "Listen until I finish"), .init(ar: "تعطيني رأيك", en: "Tell me what you think"), .init(ar: "تسألني عن التفاصيل", en: "Ask me about the details")]),
        "mind-044": (.init(ar: "خبر حلو", en: "Good news"), .init(ar: "لو جاني خبر حلو، كيف غالبًا بعلمك فيه؟", en: "If I got good news, how would I usually tell you?"), [.init(ar: "أتصل عليك على طول", en: "Call you straight away"), .init(ar: "أنتظر لين أشوفك", en: "Wait until I see you"), .init(ar: "أرسل تلميح وأخليك تخمّن", en: "Send a clue and let you guess")]),
        "mind-045": (.init(ar: "سفرة تروق لي", en: "Travel my way"), .init(ar: "وش أكثر شي يخليني أروق بالسفر؟", en: "What helps me relax the most when we travel?"), [.init(ar: "جدول خفيف", en: "A loose itinerary"), .init(ar: "كل شي مرتب ومحجوز", en: "Everything organized and booked"), .init(ar: "وقت أروق فيه على راحتي", en: "Some time to unwind at my own pace")]),
        "mind-049": (.init(ar: "شكرك يفرق", en: "Your thanks matter"), .init(ar: "إذا بتشكرني، وش أكثر شي يخليني أحس إن شكرك من قلب؟", en: "When you thank me, what makes it feel most heartfelt?"), [.init(ar: "تقول بالضبط وش عجبك", en: "Say exactly what you appreciated"), .init(ar: "تساعدني بشي بالمقابل", en: "Help me with something in return"), .init(ar: "نقضي وقت حلو سوا", en: "Spend some lovely time together")]),
        "mind-052": (.init(ar: "صوت يذكرني", en: "A sound that takes me back"), .init(ar: "وش صوت عادي ممكن يرجع لي ذكرى حلوة بسرعة؟", en: "What ordinary sound can quickly bring back a lovely memory for me?"), [.init(ar: "ضحكة أعرفها", en: "A familiar laugh"), .init(ar: "صوت من مكان رحنا له", en: "A sound from somewhere we visited"), .init(ar: "بداية تسجيل قديم", en: "The start of an old recording")]),
        "mind-054": (.init(ar: "أي طريق؟", en: "Which route?"), .init(ar: "إذا قدامنا ثلاث طرق لنفس المكان، وش غالبًا بختار؟", en: "If we had three routes to the same place, which one would I usually choose?"), [.init(ar: "أسرع طريق", en: "The quickest route"), .init(ar: "الطريق اللي منظره أحلى", en: "The most scenic route"), .init(ar: "الطريق اللي زحمته أقل", en: "The least congested route")])
    ]

    // Reviewed cross-game overlap replacements. Preserve existing metadata and access.
    private static let distinctExperienceEdits: [String: (Localized, Localized)] = [
        "story-r10-t1-v1": (.init(ar: "مساحة لنا", en: "Make room for us"), .init(ar: "إذا ودكم، اختاروا شي من المكان حولكم يغير جو الجلسة، مثل الإضاءة أو مكان القعدة. كل واحد يقترح شي، وجربوا اللي يناسبكم.", en: "If you both feel like it, each suggest one change to your surroundings, such as the lighting or where you sit. Try what suits you both.")),
        "story-r8-t2-v3": (.init(ar: "مشوار بلا خريطة", en: "A walk without a map"), .init(ar: "تخيلوا إنكم تتمشون بحي جديد. كل واحد يخترع محطة غريبة ودّه توقفون عندها، وارسموا بالكلام مشواركم من البداية للنهاية.", en: "Imagine walking through a new neighborhood. Each invent an unusual stop, then describe your route together from start to finish.")),
        "story-r9-t6-v2": (.init(ar: "وجهة نظر ثانية", en: "Seeing us differently"), .init(ar: "لو أحد شافنا نتقابل بعد يوم طويل، وش تفصيل صغير ممكن يلاحظ إنه يخصنا إحنا الاثنين؟", en: "If someone saw us meeting after a long day, what little detail might they notice is uniquely ours?")),
        "story-r6-t9-v2": (.init(ar: "معك من بعيد", en: "With you from afar"), .init(ar: "إذا عندك يوم مهم وما أقدر أكون معك، وش شي أقدر أسويه من بعيد يخفف عليك؟", en: "If you have an important day and I can’t be there, what could I do from afar to make it a little easier?")),
        "story-r3-t7-v2": (.init(ar: "تفصيل ضاع مني", en: "A detail I missed"), .init(ar: "وش شي اكتشفته عني بأحد مشاويرنا وما توقعت إنك بتعرفه بهالطريقة؟", en: "What did you discover about me on one of our outings that you didn’t expect to learn that way?")),
        "story-r12-t5-v2": (.init(ar: "كلمة لبكرة", en: "A word for tomorrow"), .init(ar: "كل واحد يختار كلمة يتمنى الثاني يتذكرها بكرة إذا كان يومه زحمة. قولوا الكلمة وليه اخترتوها، بدون أي وعد أو التزام.", en: "Each choose a word you hope your partner remembers tomorrow if their day gets busy. Say the word and why you picked it, without making any promises.")),
        "story-r7-t13-v3": (.init(ar: "بين السطور", en: "Between the words"), .init(ar: "إذا قلت لك أحبك بنص يوم عادي، وش تفصيل في الموقف يخلي الكلمة توصل لك بشكل مختلف؟", en: "When I say I love you in the middle of an ordinary day, what about the moment makes those words land differently?")),
        "story-r4-t14-v1": (.init(ar: "توقع ما ضبط", en: "A prediction gone wrong"), .init(ar: "كل واحد يخمّن وش توقع قديم كان عند الثاني عن حياتكم سوا وطلع مختلف. بعدين قولوا وش صار فعليًا، وخلوها على الأشياء الخفيفة.", en: "Each guess an old expectation your partner had about your life together that turned out differently. Then share what actually happened, keeping it light.")),
        "story-r4-t11-v2": (.init(ar: "مشوار الدقيقة", en: "One-minute outing"), .init(ar: "كل واحد يخمّن وش أول محطة يختارها الثاني لو طلعنا مشوار عفوي بدون تخطيط، وبعدها تأكدوا من بعض.", en: "Each guess the first stop your partner would choose on a spontaneous outing, then check with each other.")),
        "story-r9-t5-v2": (.init(ar: "أول لحظة طمأنينة", en: "The first moment of ease"), .init(ar: "متى أول مرة حسّيت إنك تقدر تسكت معي بدون ما يكون السكوت محرج؟", en: "When did you first feel you could sit quietly with me without the silence being awkward?")),
        "story-r11-t11-v1": (.init(ar: "موعدنا بعدين", en: "A date to look forward to"), .init(ar: "لو بتختار تفصيل صغير يكون ثابت في موعدنا الجاي، مثل أغنية أو مكان أو أكلة، وش بتختار وليه؟", en: "If you could choose one little detail to keep for our next date, such as a song, place or food, what would it be and why?")),
        "timed-025": (.init(ar: "مذيع الجو", en: "Weather reporter"), .init(ar: "كل واحد يقدّم نشرة جوية عن مزاجه اليوم، كأنه مذيع: وش السحب اللي راحت وش الشي اللي خلّى يومه يصفى؟ خلّوها خفيفة.", en: "Each give a weather report for your mood today, like a presenter: what clouds have passed and what brightened your day? Keep it light.")),
        "afterhours-027": (.init(ar: "كلمة لها سالفة", en: "A word with a story"), .init(ar: "كل واحد يقول كلمة أو عبارة عادية ما لها معنى خاص إلا بينكم، والثاني يقول وش السالفة اللي يربطها فيها. إذا ما عندكم، اخترعوا وحدة.", en: "Each say an ordinary word or phrase that means something special only to you two. Let your partner tell the story behind it. If you don’t have one, make one up.")),
        "afterhours-052": (.init(ar: "لو الليلة لها لون", en: "If tonight had a color"), .init(ar: "كل واحد يختار لون يشبه جو الليلة ويقول للثاني ليه اختاره. إذا اختلفتوا، تخيلوا كيف بيطلع اللونين سوا.", en: "Each choose a color that captures tonight and tell your partner why. If you choose differently, imagine how the two colors would look together.")),
        "afterhours-008": (.init(ar: "مدح من موقف", en: "A compliment with a story"), .init(ar: "تذكر موقف صغير شفت فيه زوجك أو زوجتك يتصرف بطريقة خلتك تفتخر فيه. قل وش صار ووش أعجبك فيه، وبعدها بدّلوا.", en: "Recall a small moment when something your partner did made you proud. Say what happened and what you admired, then switch.")),
        "afterhours-022": (.init(ar: "تفاصيل ما تنقال", en: "The little things"), .init(ar: "وش تفصيل في يومي تحب تسمع عنه حتى لو أشوفه شي عادي؟", en: "What detail of my day do you enjoy hearing about, even when I think it’s nothing special?")),
        "story-r11-t2-v1": (.init(ar: "غزل بلا مناسبة", en: "Just because"), .init(ar: "وش كلمة أو اسم دلع تحب تسمعه مني فجأة من غير مناسبة؟ وش يخليه مميز عندك؟", en: "What affectionate word or nickname would you love to hear from me unexpectedly, for no particular reason? What makes it special to you?")),
        "story-r10-t12-v1": (.init(ar: "شي نخليه لنا", en: "Something just for us"), .init(ar: "إذا ودكم، اختاروا ذكرى رومانسية تخصكم ما تحتاجون تحكون تفاصيلها لأحد. كل واحد يقول للثاني وش يحب في هالذكرى.", en: "If you both like, choose a romantic memory that belongs just to you. Each say what you love about it, without sharing any details you prefer to keep private.")),
        "story-r12-t8-v3": (.init(ar: "رسالة للمرة الجاية", en: "For next time"), .init(ar: "كل واحد يقترح سؤال ما انسأل الليلة ووده يسمع جوابه بالمرة الجاية. قولوا السؤال بس، وخلو الجواب لوقته.", en: "Each suggest a question you wish had come up tonight. Say only the question, and save the answer for another time.")),
        "story-r12-t12-v1": (.init(ar: "خاتمة بنظرة", en: "One last look"), .init(ar: "إذا يناسبكم الاثنين، طالعوا بعض شوي وقولوا كلمة توصف اللي ودكم يبقى من هاللحظة. عادي تكتفون بالكلام.", en: "If you both feel comfortable, share a look and say one word for what you hope stays with you from this moment. Words alone are fine.")),
        "story-r2-t3-v3": (.init(ar: "العدّ المقلوب", en: "Counting with a twist"), .init(ar: "عدّوا من واحد لعشرة بالتناوب. بدل كل رقم زوجي قولوا كلمة اتفقتوا عليها. إذا لخبطتوا، جربوا من جديد مرة وحدة.", en: "Take turns counting from one to ten. Replace every even number with a word you agree on. If you mix it up, give it one more try.")),
        "afterhours-044": (.init(ar: "آخر قطعة حلى", en: "The last dessert"), .init(ar: "تخيلوا قدامكم آخر قطعة من حلى تحبونه. كل واحد يحاول يقنع الثاني ياخذها بجملة غزل من عنده، وشوفوا مين يقنع الثاني.", en: "Imagine there’s one piece of a dessert you both love left. Each try to persuade your partner to take it with a playful romantic line.")),
        "story-r11-t12-v1": (.init(ar: "وقت ما ننساه", en: "A moment worth keeping"), .init(ar: "وش موقف بسيط بيننا تحب نحتفظ بذكراه حتى لو ما عندنا صورة له؟", en: "What little moment between us would you love to remember, even without a photo of it?")),
        "story-r7-t12-v1": (.init(ar: "كلمة قديمة", en: "A compliment I remember"), .init(ar: "وش مدحة قلتها لك من زمان وللحين تذكرها؟ وش خلاها تعلق ببالك؟", en: "What compliment from me do you still remember after all this time? What made it stick with you?")),
        "story-r9-t4-v2": (.init(ar: "أول ما أشوفك", en: "When I see you"), .init(ar: "وش أول تفصيل تلاحظه فيني إذا تقابلنا بعد يوم طويل؟", en: "What’s the first little thing you notice about me when we see each other after a long day?")),
        "afterhours-029": (.init(ar: "صورة من بعيد", en: "A picture from afar"), .init(ar: "لو بترسل لي صورة من غير ما تكون صورتك ولا صورتنا، وش بتصور عشان أفهم إنك تفكر فيني؟", en: "If you sent me a photo that wasn’t of either of us, what would you photograph to let me know you were thinking of me?"))
    ]

    // Narrow, meaning-preserving wording substitutions throughout the native catalog.
    private static func conversationalArabic(_ text: String) -> String {
        let changes: [(String, String)] = [
            ("في هذه اللحظة", "الحين"),
            ("في هذه الليلة", "الليلة"),
            ("في هاللحظة", "الحين"),
            ("من دون ما", "من غير ما"),
            ("إذا كان هذا مريحًا لكم", "إذا يناسبكم الاثنين"),
            ("في الوقت الحالي", "الحين"),
            ("في نهاية اليوم", "آخر اليوم"),
            ("مؤخرًا", "هالفترة"),
            ("تخيلوا معًا", "تخيلوا سوا"),
            ("تخيّلوا معًا", "تخيلوا سوا"),
            ("فورًا", "على طول")
        ]
        return changes.reduce(text) { $0.replacingOccurrences(of: $1.0, with: $1.1) }
    }

    private static func polishArabic(_ original: LibraryCard) -> LibraryCard {
        guard NativeGame.activeGames.contains(where: { $0.rawValue == original.game }) else { return original }
        var card = original
        card.title.ar = conversationalArabic(card.title.ar)
        card.text.ar = conversationalArabic(card.text.ar)
        if var options = card.options {
            for index in options.indices { options[index].label.ar = conversationalArabic(options[index].label.ar) }
            card.options = options
        }
        return card
    }

    static func editedCard(_ original: LibraryCard) -> LibraryCard {
        var card = original
        if let edit = playfulEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
        }
        if let edit = languageEdits[card.id] { card.text = edit }
        if card.game == "mind", var options = card.options {
            for index in options.indices {
                let ar = options[index].label.ar
                switch (card.id, ar) {
                case ("mind-011", "تعمل النكتة بعد ثانيتين"):
                    options[index].label = .init(ar: "يستوعب النكتة بعد ثانيتين", en: "May take two seconds to get the joke")
                case ("mind-006", "توقع واثق وطلع غلط"):
                    options[index].label = .init(ar: "توقع قلته بثقة وطلع غلط", en: "A confidently wrong prediction")
                case ("mind-001", "أحكي موقف صار لي"):
                    options[index].label = .init(ar: "أحكي موقف صار لي", en: "Tell a story from my life")
                case ("mind-032", "كل واحد يكمله"):
                    options[index].label = .init(ar: "نحكيه سوا", en: "We tell it together")
                case ("mind-054", "الأهدى زحمة"):
                    options[index].label = .init(ar: "الأقل زحمة", en: "The least congested")
                default: break
                }
            }
            card.options = options
        }
        if let shared = sharedStoryChoices[card.id] { card.text = shared }
        if universalStoryIDs.contains(card.id) { card.age = 0 }
        if let edit = playfulMind[card.id], var options = card.options, options.count == edit.2.count {
            card.title = edit.0
            card.text = edit.1
            for index in options.indices { options[index].label = edit.2[index] }
            card.options = options
            if !card.tags.contains("play") { card.tags.append("play") }
        }
        if NativeGame.activeGames.contains(where: { $0.rawValue == card.game }) { card.duration = nil }
        if card.game == "timed" {
            let number = Int(card.id.suffix(3)) ?? 0
            let acting = [1, 2, 3, 5, 7, 14, 15, 17, 22, 28, 29, 30, 31, 32, 39, 40, 43, 48, 50, 51, 55, 56]
            let inventing = [4, 8, 11, 13, 16, 18, 20, 26, 27, 34, 35, 38, 41, 45, 46, 49, 52]
            let tag = acting.contains(number) ? "acting" : inventing.contains(number) ? "invention" : "conversation"
            if !card.tags.contains(tag) { card.tags.append(tag) }
        }
        if card.id == "story-r3-t12-v1" {
            card.text = .init(ar: "متى حسّيت إني فهمت وش تحتاج قبل ما تقوله؟", en: "When did you feel I understood what you needed before you asked?")
        }
        if let text = sharedPlayText[card.id] { card.text = text }
        if let labels = sharedPlayOptions[card.id], var options = card.options, labels.count == options.count {
            for index in options.indices { options[index].label = labels[index] }
            card.options = options
        }
        // Label shared challenges by their actual interaction, not by the old phone handoff.
        if card.game == "timed" && !["timed-001", "timed-005", "timed-014", "timed-029"].contains(card.id) {
            card.role = "together"
        }
        if card.game == "story" && card.kind == "choice" && card.id != "story-r1-t3-v1" {
            card.role = "together"
        }
        if card.id == "afterhours-013" { card.role = "together" }
        if let activity = eveningActivities[card.id] {
            card.title = activity.0
            card.text = activity.1
            card.kind = "action"
            card.role = "together"
            if !card.tags.contains("spoken") { card.tags.append("spoken") }
        }
        if card.id == "afterhours-050" {
            card.title = .init(ar: "كلمة أخيرة", en: "One last word")
            card.text = .init(ar: "كل واحد يقول للثاني كلمة واحدة يتمنى تظل معه بعد اللعبة. إذا ودكم، خلوها بداية سوالفكم بدون الجوال.", en: "Each give your partner one word you hope they carry away from the game. If you like, let it start your conversation without the phone.")
            if !card.tags.contains("spoken") { card.tags.append("spoken") }
        }
        if let edit = everydayChallenges[card.id] {
            card.title = edit.0
            card.text = edit.1
            card.role = "together"
            card.tags.removeAll { ["acting", "invention", "conversation"].contains($0) }
            card.tags.append(edit.2)
        }
        if let edit = naturalPlayEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
        }
        if let edit = naturalV2[card.id] {
            card.title = edit.0
            card.text = edit.1
            if card.game == "timed" {
                card.role = "together"
                card.tags.removeAll { ["acting", "invention", "conversation"].contains($0) }
                card.tags.append(edit.2)
            }
            if card.game == "afterhours" {
                card.kind = "action"
                card.role = "together"
                if !card.tags.contains("spoken") { card.tags.append("spoken") }
            }
        }
        if let edit = saudiDialogue[card.id] {
            card.title = edit.0
            card.text = edit.1
        }
        if let edit = saudiChoices[card.id], var options = card.options, options.count == edit.2.count {
            card.title = edit.0
            card.text = edit.1
            for index in options.indices { options[index].label = edit.2[index] }
            card.options = options
        }
        if let edit = distinctExperienceEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
        }
        if card.id == "story-r1-t3-v1" { card.role = "either" }
        // The guessing prompts are light preferences, not escalation levels.
        if card.game == "mind" { card.stage = 1 }
        return polishArabic(card)
    }

    // Native-only expansion; the shared web catalog stays unchanged.
    private static let additionalCards: [LibraryCard] = [
        .init(id: "mind-extra-001", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "متحفنا", en: "Our museum"), text: .init(ar: "لو سوينا متحف عن حياتنا، وش أول قطعة بحطها فيه؟", en: "If we made a museum about our life, what would I put on display first?"), options: [.init(id: "a", label: .init(ar: "شي من أول هدية", en: "Something from our first gift")), .init(id: "b", label: .init(ar: "غرض له سالفة تضحك", en: "An object with a funny story")), .init(id: "c", label: .init(ar: "تذكار من طلعة", en: "A keepsake from an outing"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: false),
        .init(id: "mind-extra-002", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "برنامج الطبخ", en: "Cooking show"), text: .init(ar: "لو دخلت برنامج طبخ معك، وش غالبًا يكون دوري؟", en: "If we entered a cooking show together, what would my role be?"), options: [.init(id: "a", label: .init(ar: "أطبخ وأرتجل", en: "Cook and improvise")), .init(id: "b", label: .init(ar: "أتذوق وأعلّق", en: "Taste and comment")), .init(id: "c", label: .init(ar: "أرتب التقديم", en: "Make the presentation look great"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: false),
        .init(id: "mind-extra-003", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "مخرج الإعلان", en: "Ad director"), text: .init(ar: "لو بسوي إعلان عن حياتنا، وش نوع الإعلان اللي بختاره؟", en: "If I made a commercial about our life, what style would I choose?"), options: [.init(id: "a", label: .init(ar: "كوميدي", en: "Comedy")), .init(id: "b", label: .init(ar: "مغامرة", en: "Adventure")), .init(id: "c", label: .init(ar: "رومانسي", en: "Romantic"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: false),
        .init(id: "mind-extra-004", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "طلب غريب", en: "Odd request"), text: .init(ar: "لو المطعم عطاني فرصة أخترع طبق باسمي، وش بختار؟", en: "If a restaurant let me invent a dish named after me, what would I choose?"), options: [.init(id: "a", label: .init(ar: "حلى مبالغ فيه", en: "An extravagant dessert")), .init(id: "b", label: .init(ar: "سندويتش غريب", en: "An unusual sandwich")), .init(id: "c", label: .init(ar: "طبق يجمع أكلاتي المفضلة", en: "A dish combining my favorites"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: false),
        .init(id: "mind-extra-005", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "جملة الهروب", en: "Exit line"), text: .init(ar: "لو كنا بمناسبة طويلة وودّي نمشي، وش الإشارة اللي غالبًا بعطيك؟", en: "If we were at a long gathering and I wanted to leave, how would I signal you?"), options: [.init(id: "a", label: .init(ar: "نظرة تعرفها", en: "A familiar look")), .init(id: "b", label: .init(ar: "أسأل عن الوقت", en: "Ask the time")), .init(id: "c", label: .init(ar: "أقول خلنا نتمشى شوي", en: "Suggest stepping outside"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: false),
        .init(id: "mind-extra-006", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "حقيبة طوارئ", en: "Emergency bag"), text: .init(ar: "لو عندي شنطة صغيرة للوناسة بالمشاوير، وش أهم شي بحط فيها؟", en: "If I had a tiny bag for making outings fun, what would I put in first?"), options: [.init(id: "a", label: .init(ar: "سناكات", en: "Snacks")), .init(id: "b", label: .init(ar: "سماعة", en: "Headphones")), .init(id: "c", label: .init(ar: "لعبة خفيفة", en: "A little game"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: false),
        .init(id: "mind-extra-007", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "صوت المذيع", en: "Announcer voice"), text: .init(ar: "لو صرت مذيع أخبار ليوم واحد، وش الخبر اللي ببالغ في وصفه؟", en: "If I were a news presenter for one day, what would I report dramatically?"), options: [.init(id: "a", label: .init(ar: "اختفاء الشاحن", en: "A missing charger")), .init(id: "b", label: .init(ar: "وصول العشاء", en: "Dinner arriving")), .init(id: "c", label: .init(ar: "إجازة مفاجئة", en: "A surprise day off"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-008", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "أول محل", en: "First shop"), text: .init(ar: "لو دخلنا سوق غريب بدون خطة، وين غالبًا بسحبك أول؟", en: "If we entered an unfamiliar market with no plan, where would I take you first?"), options: [.init(id: "a", label: .init(ar: "محل أكل", en: "A food stall")), .init(id: "b", label: .init(ar: "محل أشياء قديمة", en: "A vintage shop")), .init(id: "c", label: .init(ar: "محل هدايا", en: "A gift shop"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-009", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "ضيف مشهور", en: "Famous guest"), text: .init(ar: "لو أقدر أدعو شخصية خيالية لعشانا، وش نوعها اللي بختاره؟", en: "If I could invite a fictional character to dinner, what kind would I pick?"), options: [.init(id: "a", label: .init(ar: "شخصية كوميدية", en: "A comic character")), .init(id: "b", label: .init(ar: "مغامر", en: "An adventurer")), .init(id: "c", label: .init(ar: "شخصية تعرف كل شي", en: "A know-it-all"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-010", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "مغامرة المطر", en: "Rainy day"), text: .init(ar: "لو نزل مطر فجأة وإحنا طالعين، وش غالبًا بسوي؟", en: "If it suddenly rained while we were out, what would I probably do?"), options: [.init(id: "a", label: .init(ar: "أكمل المشوار", en: "Keep going")), .init(id: "b", label: .init(ar: "أدور مكان دافي", en: "Find somewhere warm")), .init(id: "c", label: .init(ar: "أقترح نتمشى بالمطر", en: "Suggest a walk in the rain"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-011", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "لقطة النهاية", en: "Final scene"), text: .init(ar: "لو صورنا فيلم قصير عن يومنا، وش نوع النهاية اللي بختارها؟", en: "If we made a short film about our day, what ending would I choose?"), options: [.init(id: "a", label: .init(ar: "ضحكة مفاجئة", en: "A surprise laugh")), .init(id: "b", label: .init(ar: "لقطة هادية", en: "A quiet scene")), .init(id: "c", label: .init(ar: "مغامرة جديدة", en: "A new adventure"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-012", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "خطة بدون فلوس", en: "No-spend plan"), text: .init(ar: "لو معانا يوم كامل بدون ميزانية، وش ودي أسوي؟", en: "If we had a whole day with no budget, what would I want to do?"), options: [.init(id: "a", label: .init(ar: "نكتشف مكان قريب", en: "Explore somewhere nearby")), .init(id: "b", label: .init(ar: "نسوي تحديات بالبيت", en: "Play challenges at home")), .init(id: "c", label: .init(ar: "نرتب جلسة قهوة", en: "Set up a coffee break"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-013", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "خريطة الكنز", en: "Treasure map"), text: .init(ar: "لو خبّيت لك هدية بالبيت، وش نوع التلميح اللي غالبًا بعطيك؟", en: "If I hid a gift at home, what kind of clue would I probably give you?"), options: [.init(id: "a", label: .init(ar: "لغز مضحك", en: "A funny riddle")), .init(id: "b", label: .init(ar: "تلميح عن ذكرى", en: "A clue from a memory")), .init(id: "c", label: .init(ar: "إشارة لمكان", en: "A location hint"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-014", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "رسايل المستقبل", en: "Future messages"), text: .init(ar: "لو تركت لنا رسالة نفتحها بعد سنة، وش أكثر شي بكتب عنه؟", en: "If I left us a message to open in a year, what would I write about?"), options: [.init(id: "a", label: .init(ar: "شي أتمنى نجربه", en: "Something I hope we try")), .init(id: "b", label: .init(ar: "شي أقدّره فينا", en: "Something I appreciate about us")), .init(id: "c", label: .init(ar: "موقف ما أبي ننساه", en: "A moment I don't want us to forget"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-015", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "تحدي التقليد", en: "Impressions"), text: .init(ar: "لو مسموح لي أقلّد شي واحد بالسهرة، وش أختار؟", en: "If I could do one impression tonight, what would I choose?"), options: [.init(id: "a", label: .init(ar: "مذيع جاد", en: "A serious announcer")), .init(id: "b", label: .init(ar: "شخصية كرتونية", en: "A cartoon character")), .init(id: "c", label: .init(ar: "صوت غريب", en: "A strange sound"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-016", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "مزاج القهوة", en: "Coffee mood"), text: .init(ar: "لو سمّيت مشروب على مزاجي اليوم، وش اسمه؟", en: "If I named a drink after today's mood, what would it be?"), options: [.init(id: "a", label: .init(ar: "خلوني أروق", en: "Let me unwind")), .init(id: "b", label: .init(ar: "مستعد للمغامرة", en: "Ready for adventure")), .init(id: "c", label: .init(ar: "أبي سوالف", en: "Let's talk"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-017", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "تذكار خيالي", en: "Imaginary souvenir"), text: .init(ar: "لو رجعنا من سفر خيالي، وش التذكار اللي غالبًا بختاره؟", en: "If we returned from an imaginary trip, what souvenir would I choose?"), options: [.init(id: "a", label: .init(ar: "مغناطيس طريف", en: "A funny magnet")), .init(id: "b", label: .init(ar: "صورة لنا", en: "A picture of us")), .init(id: "c", label: .init(ar: "شي غريب محد يعرفه", en: "Something wonderfully obscure"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "mind-extra-018", game: "mind", stage: 1, age: 0, kind: "choice", title: .init(ar: "حفلنا الخاص", en: "Our own party"), text: .init(ar: "لو سوينا احتفال عفوي لنا الليلة، وش أول شي ببادر فيه؟", en: "If we threw ourselves a spontaneous celebration tonight, what would I do first?"), options: [.init(id: "a", label: .init(ar: "أختار أغنية", en: "Pick a song")), .init(id: "b", label: .init(ar: "أجهز شي ناكله", en: "Prepare something to eat")), .init(id: "c", label: .init(ar: "أقول كلمة حلوة", en: "Say something sweet"))], duration: nil, tags: ["preferences", "play"], role: "either", premium: true),
        .init(id: "timed-extra-001", game: "timed", stage: 1, age: 0, kind: "action", title: .init(ar: "محكمة السناكات", en: "Snack court"), text: .init(ar: "اختاروا سناك خيالي متهم إنه يختفي بسرعة. واحد محامي والثاني قاضي، وبعد المرافعة بدّلوا.", en: "Put an imaginary snack on trial for disappearing too quickly. One is the lawyer, the other the judge. Then switch."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: false),
        .init(id: "timed-extra-002", game: "timed", stage: 1, age: 0, kind: "action", title: .init(ar: "مترجم فضائي", en: "Alien translator"), text: .init(ar: "واحد يقول جملة بلغة فضائية من اختراعه، والثاني يترجمها وكأنه فاهمها تمامًا. بدّلوا.", en: "One invents a sentence in an alien language. The other translates it with complete confidence. Switch roles."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: false),
        .init(id: "timed-extra-003", game: "timed", stage: 1, age: 0, kind: "action", title: .init(ar: "تحدي الوجه الجاد", en: "Straight face"), text: .init(ar: "واحد يمدح كوبًا عاديًا كأنه اكتشاف تاريخي، والثاني يحاول يحافظ على وجه جاد. بدّلوا.", en: "One praises an ordinary cup like a historic discovery while the other keeps a straight face. Switch."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: false),
        .init(id: "timed-extra-004", game: "timed", stage: 1, age: 0, kind: "action", title: .init(ar: "مذيع المباريات", en: "Sports commentary"), text: .init(ar: "علّقوا بصوت مذيع رياضي على حركة يومية خيالية، مثل واحد يدور ريموت. كل واحد يكمّل تعليق الثاني.", en: "Commentate on an imaginary everyday action, like looking for a remote, as sports announcers. Build on each other's lines."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: false),
        .init(id: "timed-extra-005", game: "timed", stage: 1, age: 0, kind: "action", title: .init(ar: "تخمين الرسم", en: "Air doodles"), text: .init(ar: "ارسموا بالتناوب حيوانًا خياليًا في الهواء، وخلو الثاني يخترع اسمه وصفته قبل ما تشرحونه.", en: "Take turns drawing an imaginary animal in the air. Your partner invents its name and trait before you explain."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: false),
        .init(id: "timed-extra-006", game: "timed", stage: 1, age: 0, kind: "action", title: .init(ar: "قصة العكس", en: "Opposite story"), text: .init(ar: "واحد يبدأ قصة عادية، والثاني يكملها بشي يناقض المتوقع بطريقة مضحكة. كملوا لين تضحكون.", en: "One begins an ordinary story; the other adds a funny twist that contradicts expectations. Keep going until you laugh."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: false),
        .init(id: "timed-extra-007", game: "timed", stage: 3, age: 0, kind: "action", title: .init(ar: "حفل افتتاح", en: "Grand opening"), text: .init(ar: "اختاروا غرضًا عاديًا كأنه مشروع ضخم، واحد يقص شريط افتتاح خيالي والثاني يلقي كلمة المناسبة.", en: "Choose an ordinary object as a grand project. One cuts an imaginary ribbon; the other gives the opening speech."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: true),
        .init(id: "timed-extra-008", game: "timed", stage: 3, age: 0, kind: "action", title: .init(ar: "رسالة روبوت", en: "Robot message"), text: .init(ar: "قولوا لبعض مجاملة بأسلوب روبوت يتعلم المشاعر لأول مرة. كل واحد يخترع رد الروبوت الثاني.", en: "Give each other a compliment like robots discovering feelings for the first time. Invent each other's robot reply."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: true),
        .init(id: "timed-extra-009", game: "timed", stage: 3, age: 0, kind: "action", title: .init(ar: "خمن المهنة", en: "Guess the job"), text: .init(ar: "كل واحد يمثل مهنة خيالية اخترعها، والثاني يخمّن وش وظيفتها. بعدها اخترعوا راتبها بالكلمات مو بالأرقام.", en: "Act out an invented profession and let your partner guess its job. Then invent its salary in words, not numbers."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: true),
        .init(id: "timed-extra-010", game: "timed", stage: 3, age: 0, kind: "action", title: .init(ar: "مزاد الضحك", en: "Laugh auction"), text: .init(ar: "سووا مزادًا خياليًا على ضحكة حلوة من ذكرياتكم. كل واحد يزايد بوعد لطيف أو فكرة طلعة.", en: "Hold an imaginary auction for a favorite shared laugh. Bid with a sweet promise or outing idea."), options: nil, duration: nil, tags: ["play", "expression", "conversation"], role: "together", premium: true),
        .init(id: "timed-extra-011", game: "timed", stage: 3, age: 0, kind: "action", title: .init(ar: "فطور في الفضاء", en: "Breakfast in space"), text: .init(ar: "صمموا قائمة فطور لمقهى في الفضاء. واحد يخترع طبق والثاني يشرح كيف ناكله بدون جاذبية.", en: "Design a breakfast menu for a space café. One invents a dish; the other explains how to eat it without gravity."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: true),
        .init(id: "timed-extra-012", game: "timed", stage: 3, age: 0, kind: "action", title: .init(ar: "الكلمة الممنوعة", en: "Forbidden word"), text: .init(ar: "اختاروا كلمة يومية مألوفة، وكل واحد يوصفها بدون ما يقولها. الثاني يخمّن وبعدين بدّلوا.", en: "Choose an everyday word. Take turns describing it without saying it while the other guesses."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: true),
        .init(id: "timed-extra-013", game: "timed", stage: 4, age: 0, kind: "action", title: .init(ar: "متحف الأشياء الضايعة", en: "Museum of lost things"), text: .init(ar: "اختاروا غرضًا كثير يضيع عندكم وقدموه كقطعة أثرية. كل واحد يخترع قصة مختلفة عن اختفائه.", en: "Present a frequently misplaced object as a museum artifact. Each invent a different story of its disappearance."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: true),
        .init(id: "timed-extra-014", game: "timed", stage: 4, age: 0, kind: "action", title: .init(ar: "كواليس الفيلم", en: "Behind the scenes"), text: .init(ar: "واحد يمثل مشهد دخول بطل لفيلم، والثاني يسوي المؤثرات الصوتية بفمه. بدّلوا الأدوار.", en: "One acts out a hero's entrance while the other makes sound effects. Switch roles."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: true),
        .init(id: "timed-extra-015", game: "timed", stage: 4, age: 0, kind: "action", title: .init(ar: "تحدي الأمثال", en: "Made-up sayings"), text: .init(ar: "اخترعوا مثلًا شعبيًا جديدًا عن يومكم، والثاني يعطيه تفسير جاد كأنه مثل قديم.", en: "Invent a folk saying about your day; your partner explains it seriously as if it were ancient."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: true),
        .init(id: "timed-extra-016", game: "timed", stage: 4, age: 0, kind: "action", title: .init(ar: "جائزة اللطف", en: "Kindness award"), text: .init(ar: "كل واحد يعطي الثاني جائزة عن تصرف لطيف صار مؤخرًا، ويقدمها بكلمة قصيرة كأنه في حفل.", en: "Each give your partner an award for a recent kind act, with a short award-show speech."), options: nil, duration: nil, tags: ["play", "appreciation", "conversation"], role: "together", premium: true),
        .init(id: "timed-extra-017", game: "timed", stage: 4, age: 0, kind: "action", title: .init(ar: "ملعب الخيال", en: "Imaginary stadium"), text: .init(ar: "اخترعوا رياضة غريبة تنفع بالخيال فقط. واحد يشرح القوانين والثاني يعلن اسم الفريق الفائز.", en: "Invent a sport that only works in imagination. One explains the rules; the other announces the winning team's name."), options: nil, duration: nil, tags: ["play", "expression", "invention"], role: "together", premium: true),
        .init(id: "timed-extra-018", game: "timed", stage: 4, age: 0, kind: "action", title: .init(ar: "مشهد صامت", en: "Silent scene"), text: .init(ar: "مثّلوا بالتناوب موقفًا يوميًا من غير كلام، والثاني يخمّن وش الموقف. اختاروا مواقف خفيفة ما تحرج أحد.", en: "Take turns silently acting out everyday situations while the other guesses. Keep the scenes kind and light."), options: nil, duration: nil, tags: ["play", "expression", "acting"], role: "together", premium: true),
        .init(id: "afterhours-extra-001", game: "afterhours", stage: 1, age: 0, kind: "action", title: .init(ar: "لقب اليوم", en: "Today's nickname"), text: .init(ar: "اختاروا لبعض لقبًا لطيفًا ومضحكًا يناسب مزاج الليلة، وخلو كل واحد يختار إذا يعجبه.", en: "Give each other a sweet, funny nickname for tonight. Each can decide whether they like it."), options: nil, duration: nil, tags: ["play", "appreciation", "spoken"], role: "together", premium: false),
        .init(id: "afterhours-extra-002", game: "afterhours", stage: 1, age: 0, kind: "action", title: .init(ar: "مجاملة مفاجئة", en: "Surprise compliment"), text: .init(ar: "كل واحد يقول للثاني شي صغير لاحظه فيه اليوم وعجبه، حتى لو ما قاله وقتها.", en: "Each tell the other one little thing you noticed and liked about them today, even if you didn't say so then."), options: nil, duration: nil, tags: ["appreciation", "spoken"], role: "together", premium: false),
        .init(id: "afterhours-extra-003", game: "afterhours", stage: 1, age: 0, kind: "action", title: .init(ar: "ضيف الليلة", en: "Tonight's guest"), text: .init(ar: "قدموا بعض كأنكم ضيوف في برنامج هادي، وكل واحد يذكر صفة حلوة في الثاني تخليه ضيف مميز.", en: "Introduce each other as guests on a cozy show, each naming a quality that makes the other special."), options: nil, duration: nil, tags: ["play", "appreciation", "spoken"], role: "together", premium: false),
        .init(id: "afterhours-extra-004", game: "afterhours", stage: 1, age: 0, kind: "action", title: .init(ar: "أغنية لنا", en: "Our song"), text: .init(ar: "كل واحد يقترح اسم أغنية من خياله يناسب جلستكم، ويقول للثاني ليه اختاره.", en: "Each invent a song title for your time together and tell your partner why you picked it."), options: nil, duration: nil, tags: ["play", "expression", "spoken"], role: "together", premium: false),
        .init(id: "afterhours-extra-005", game: "afterhours", stage: 1, age: 0, kind: "action", title: .init(ar: "نهاية اليوم", en: "End of day"), text: .init(ar: "قولوا لبعض أجمل تفصيل صغير من اليوم، وإذا ما فيه شي جاهز قولوا وش تتمنون يصير بكرة.", en: "Share one small lovely detail from today. If nothing comes to mind, share what you hope happens tomorrow."), options: nil, duration: nil, tags: ["appreciation", "plans", "spoken"], role: "together", premium: false),
        .init(id: "afterhours-extra-006", game: "afterhours", stage: 1, age: 0, kind: "action", title: .init(ar: "رسمة بالكلام", en: "A picture in words"), text: .init(ar: "صفوا جلسة أحلامكم بكلمتين من كل واحد، واجمعوا الكلمات في وصف واحد يخصكم.", en: "Describe your ideal evening in two words each, then combine them into one description of your own."), options: nil, duration: nil, tags: ["expression", "plans", "spoken"], role: "together", premium: false),
        .init(id: "afterhours-extra-007", game: "afterhours", stage: 2, age: 0, kind: "action", title: .init(ar: "كلمة في ظرف", en: "Words in an envelope"), text: .init(ar: "تخيلوا ظرفًا صغيرًا على طاولة الثاني. كل واحد يقول جملة تقدير ودّه يلقى شريكه داخل الظرف.", en: "Imagine a little envelope on your partner's table. Each say a line of appreciation you'd want them to find inside."), options: nil, duration: nil, tags: ["appreciation", "expression", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-008", game: "afterhours", stage: 2, age: 0, kind: "action", title: .init(ar: "المشهد الأول", en: "First scene"), text: .init(ar: "مثّلوا لقاءً خياليًا لطيفًا كأنكم تتعارفون لأول مرة، واسألوا بعض سؤالًا مرحًا.", en: "Act out a sweet imaginary first meeting and ask each other a playful question."), options: nil, duration: nil, tags: ["play", "expression", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-009", game: "afterhours", stage: 2, age: 0, kind: "action", title: .init(ar: "شي ما ينشرى", en: "Priceless gift"), text: .init(ar: "كل واحد يهدي الثاني شي ما ينشرى: كلمة أو وقت أو اهتمام. قولوا الهدية بصوتكم إذا ودكم.", en: "Each offer something money can't buy: a kind word, time or attention. Say your gift aloud if you like."), options: nil, duration: nil, tags: ["appreciation", "expression", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-010", game: "afterhours", stage: 2, age: 0, kind: "action", title: .init(ar: "مكاننا الخيالي", en: "Imaginary hideaway"), text: .init(ar: "اخترعوا اسم مكان هادي لكم، وكل واحد يضيف تفصيلًا يخليه مريحًا.", en: "Invent a name for a quiet hideaway for two and each add a detail that would make it comfortable."), options: nil, duration: nil, tags: ["plans", "expression", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-011", game: "afterhours", stage: 3, age: 0, kind: "action", title: .init(ar: "مذيع الحب", en: "Love radio"), text: .init(ar: "سووا فقرة إذاعية قصيرة: كل واحد يهدي الثاني كلمة غزل على الهواء الخيالي، بطريقته.", en: "Host a tiny imaginary radio segment. Each dedicate a flirty line to your partner in your own style."), options: nil, duration: nil, tags: ["romance", "play", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-012", game: "afterhours", stage: 3, age: 0, kind: "action", title: .init(ar: "رسالة من بكرة", en: "A message from tomorrow"), text: .init(ar: "كل واحد يقول للثاني كلمة حلوة كأنها رسالة من بكرة تشكره على الليلة.", en: "Each say something sweet as if it were a message from tomorrow thanking your partner for tonight."), options: nil, duration: nil, tags: ["romance", "appreciation", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-013", game: "afterhours", stage: 3, age: 0, kind: "action", title: .init(ar: "دعوة باسمكم", en: "Your invitation"), text: .init(ar: "اخترعوا اسمًا لموعد خيالي بينكم، وكل واحد يقدم دعوته للثاني بطريقته.", en: "Invent a name for an imaginary date and each invite the other in your own style."), options: nil, duration: nil, tags: ["romance", "plans", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-014", game: "afterhours", stage: 4, age: 0, kind: "action", title: .init(ar: "بيت شعر جديد", en: "Your own verse"), text: .init(ar: "كل واحد يؤلف جملة غزل من عنده تبدأ بـ«لو كان…»، وخلوها خفيفة ومضحكة أو حنونة على كيفكم.", en: "Each invent a romantic line beginning with 'If love were…'. Make it funny or tender as you prefer."), options: nil, duration: nil, tags: ["romance", "expression", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-015", game: "afterhours", stage: 4, age: 0, kind: "action", title: .init(ar: "مشهد من زمان", en: "A scene from the past"), text: .init(ar: "إذا ودكم، أعيدوا بالكلام مشهدًا حلوًا من بداياتكم، وكل واحد يضيف تفصيلًا يتذكره.", en: "If you like, recreate a sweet early memory in words, with each adding a detail they remember."), options: nil, duration: nil, tags: ["romance", "memories", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-016", game: "afterhours", stage: 4, age: 0, kind: "action", title: .init(ar: "عرض نجمة", en: "A star for you"), text: .init(ar: "كل واحد يهدي الثاني نجمة خيالية ويسميها باسم صفة يحبها فيه. قولوا قصة الاسم.", en: "Each gift an imaginary star named after a quality you love in your partner. Tell the story behind its name."), options: nil, duration: nil, tags: ["romance", "appreciation", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-017", game: "afterhours", stage: 5, age: 0, kind: "action", title: .init(ar: "وعد صغير", en: "A small promise"), text: .init(ar: "كل واحد يعرض لفتة حلوة بسيطة يقدر يسويها بكرة، والثاني يختار إذا تناسبه أو يقترح شي ثاني.", en: "Each offer a small sweet gesture you could do tomorrow. Your partner can accept or suggest something else."), options: nil, duration: nil, tags: ["romance", "support", "spoken"], role: "together", premium: true),
        .init(id: "afterhours-extra-018", game: "afterhours", stage: 5, age: 0, kind: "action", title: .init(ar: "خاتمة خاصة", en: "Private closing"), text: .init(ar: "اختاروا كلمة حلوة تكون ختام اللعب وبداية وقتكم سوا. قولوا لبعض وش تتمنون من باقي الليلة، بدون التزام.", en: "Choose a sweet word to close the game and begin your time together. Share what you'd enjoy next, with no obligation."), options: nil, duration: nil, tags: ["romance", "expression", "spoken"], role: "together", premium: true)
    ]

    // Editorial review of the rendered native catalog. Keep identity, stages, access and consent tags.
    private static let reviewedPrompts: [String: (Localized, Localized)] = [
        "afterhours-010": (.init(ar: "اشتقت لك", en: "What I miss"), .init(ar: "كل واحد يكمل للثاني: «إذا غبت عني، أول شي أشتاق له فيك هو…».", en: "Take turns finishing this sentence for each other: “When we're apart, the first thing I miss about you is…”.")),
        "afterhours-019": (.init(ar: "خفّة يومك", en: "A lighter day"), .init(ar: "كل واحد يسأل الثاني: وش شي بسيط يخفف عليك هاللحظة؟ إذا ناسبكم، سوّوه الحين، ولو بكلمة حلوة.", en: "Ask each other what would make this moment a little easier. If you both like the idea, do it now, even if it's just a kind word.")),
        "afterhours-052": (.init(ar: "لوننا الليلة", en: "Our color tonight"), .init(ar: "كل واحد يختار لون يشبه مزاجه الحين. تخيلوا لون جديد يجمع مزاجكم وسمّوه سوا.", en: "Each pick a color that matches your mood. Imagine a new color that blends the two moods and name it together.")),
        "afterhours-008": (.init(ar: "فخورين ببعض", en: "Proud of each other"), .init(ar: "كل واحد يذكر موقف أعجبه فيه تصرّف الثاني، ويقول له وش اللي خلّاه يفتخر فيه.", en: "Take turns recalling something your partner did that made you proud. Tell them what stood out.")),
        "afterhours-extra-017": (.init(ar: "كلمة لبكرة", en: "A word for tomorrow"), .init(ar: "كل واحد يقول للثاني كلمة تشجعه لبكرة، شي يخصه ويعرف إنه يحتاج يسمعه.", en: "Give your partner a personal word of encouragement for tomorrow, something you know they'd appreciate hearing.")),
        "story-r7-t13-v1": (.init(ar: "مدح على طبيعتي", en: "More freely now"), .init(ar: "وش شي فيني صرت تمدحني عليه بكل عفوية مع الوقت؟", en: "What's something about me you've grown more comfortable complimenting over time?")),
        "story-r12-t11-v3": (.init(ar: "كلام علق ببالنا", en: "Words that stayed"), .init(ar: "كل واحد يختار جملة قالها الثاني الليلة وعلقت في باله. قولوا وش خلاها مميزة.", en: "Each pick something your partner said tonight that stayed with you. Tell them what made it special.")),
        "story-r6-t3-v1": (.init(ar: "أول ما انتبهت", en: "When I noticed"), .init(ar: "قل لزوجتك عن شي اكتشفت إنها تحبه وفاجأك. خلّها تسولف لك كيف بدأ اهتمامها فيه.", en: "Tell your wife about something you discovered she loves that surprised you. Let her tell you how she got interested in it.")),
        "story-r6-t14-v1": (.init(ar: "كيف أطمن عليك؟", en: "How should I check in?"), .init(ar: "إذا لاحظت إنك مو على طبيعتك، وش أحلى طريقة أسألك فيها عن حالك؟", en: "If I notice you're not quite yourself, what's the best way for me to check in with you?")),
        "story-r12-t7-v2": (.init(ar: "فرحة الشوفة", en: "Happy to see you"), .init(ar: "كل واحد يقول للثاني وش شي فيه يخليه يفرح بشوفته.", en: "Tell each other one thing about your partner that makes you happy to see them.")),
        "story-r9-t7-v2": (.init(ar: "تفصيل ما انتبهت له", en: "A detail I missed"), .init(ar: "إذا قد رتبت لي مفاجأة أو سويت لي شي حلو وما انتبهت لتفاصيله، سولف لي عنه.", en: "If you've ever planned a surprise or done something sweet for me and I missed the details, tell me about it.")),
        "story-r8-t11-v3": (.init(ar: "موعد بعشر ثواني", en: "Ten-second date"), .init(ar: "كل واحد عنده عشر ثواني يقترح فيها موعد بسيط. اجمعوا أحلى شي من الفكرتين.", en: "Each has ten seconds to suggest a simple date. Combine your favorite parts of both ideas.")),
        "story-r11-t14-v1": (.init(ar: "وقتنا الخاص", en: "Our private moment"), .init(ar: "وش تفصيل صغير إذا صار بيننا تعرف إن هالوقت لنا؟", en: "What little detail makes you feel that this time is just ours?")),
        "story-r11-t13-v1": (.init(ar: "كلام من القلب", en: "From the heart"), .init(ar: "وش جملة حلوة ودك تسمعها مني الليلة، بطريقتنا حنا؟", en: "What sweet line would you love to hear from me tonight, in our own words?")),
        "story-r12-t10-v2": (.init(ar: "عنوان الحكاية", en: "Our story's title"), .init(ar: "كل واحد يقترح عنوان لليلتكم كأنه اسم فيلم. اختاروا العنوان اللي يشبهكم أكثر.", en: "Each suggest a movie title for tonight. Choose the one that feels most like you.")),
        "story-r7-t12-v1": (.init(ar: "مدحة لها أثر", en: "A compliment that stayed"), .init(ar: "وش مدحة قلتها لك من زمان وللحين تذكرها؟ وإذا ما جا ببالك شي، وش مدحة تحب تسمعها مني؟", en: "What compliment from me do you still remember? If nothing comes to mind, what would you love to hear me say?")),
        "story-r1-t5-v3": (.init(ar: "سالفة جديدة", en: "Something to talk about"), .init(ar: "وش سالفة تحب تفتحها معي بس ما لقينا لها وقت؟", en: "What's something you'd like to talk about together that we haven't made time for?")),
        "story-r1-t10-v2": (.init(ar: "مكان على مزاجنا", en: "A place for us"), .init(ar: "لو بنغيّر جو اليوم، وش نوع المكان اللي ودك نروحه سوا؟", en: "If we wanted a change of scenery today, what kind of place would you like us to visit?")),
        "story-r1-t13-v1": (.init(ar: "نكتشف مكان", en: "Somewhere to explore"), .init(ar: "وش مكان قريب ودك نكتشفه سوا أو نرجع له إذا قد رحناه؟", en: "What nearby place would you like us to discover or revisit together?")),
        "story-r1-t13-v2": (.init(ar: "طلب على كيفك", en: "Your favorite order"), .init(ar: "لو أطلب لك شي على ذوقك اليوم، وش تتمنى أختار؟", en: "If I ordered you something today, what would you hope I'd pick?")),
        "story-r1-t13-v3": (.init(ar: "عادة تضحكنا", en: "A funny little habit"), .init(ar: "وش حركة عفوية تصير بيننا وتضحكك؟", en: "What's a spontaneous little thing we do together that makes you laugh?")),
        "story-r1-t9-v2": (.init(ar: "شي نتعلمه سوا", en: "Something to learn together"), .init(ar: "وش هواية ودك نجربها سوا، حتى لو ما سبق جربناها؟", en: "What hobby would you like us to try together, even if it's new to both of us?")),
        "story-r3-t8-v1": (.init(ar: "فرحة صغيرة", en: "A little celebration"), .init(ar: "وش لحظة فرح بسيطة بيننا حبيتها، حتى لو ما كانت مناسبة كبيرة؟", en: "What's a little joyful moment we shared that you loved, even if it wasn't a special occasion?")),
        "story-r3-t8-v2": (.init(ar: "مفاجأة تناسبك", en: "Your kind of surprise"), .init(ar: "لو بفاجئك اليوم بشي بسيط، وش تفصيل يخلي المفاجأة على ذوقك؟", en: "If I surprised you with something small today, what detail would make it feel just right for you?")),
        "story-r3-t8-v3": (.init(ar: "عرفت ذوقك", en: "Knowing your taste"), .init(ar: "متى حسّيت إني عرفت ذوقك من اختيار بسيط سويته لك؟ وإذا ما جا ببالك موقف، عطيني مثال يناسبك.", en: "When did a small choice I made for you show I knew your taste? If you can't think of a moment, give me an example of what would suit you.")),
        "story-r3-t9-v1": (.init(ar: "مشوار حلو", en: "A favorite outing"), .init(ar: "وش مشوار أو طلعة لنا ودك نعيش جوّها مرة ثانية؟ وإذا ما قد طلعنا كثير، وش طلعة تتخيلها؟", en: "What outing of ours would you love to relive? If we haven't been out much, what outing do you imagine?")),
        "story-r3-t9-v2": (.init(ar: "نكهة لها ذكرى", en: "A taste with a memory"), .init(ar: "وش أكلة أو مشروب يذكّرك بلحظة حلوة بيننا، بالبيت أو برا؟", en: "What food or drink reminds you of a lovely moment together, at home or out?")),
        "story-r3-t9-v3": (.init(ar: "شي فاجأني فيك", en: "Something that surprised me"), .init(ar: "وش شي اكتشفته فيني وإحنا نسوي شي جديد سوا؟ وإذا ما تذكر موقف، وش تتوقع يفاجئك؟", en: "What did you learn about me while trying something new together? If you can't recall a moment, what might surprise you?")),
        "story-r3-t12-v1": (.init(ar: "طريقة السؤال", en: "Checking in"), .init(ar: "متى سألتك عن حالك بطريقة خلتك ترتاح وتتكلم معي؟ وإذا ما تذكر موقف، وش الطريقة اللي تريحك؟", en: "When did the way I checked in help you feel comfortable talking? If you can't recall a moment, what approach would you prefer?")),
        "story-r8-t1-v1": (.init(ar: "دقيقة لنا", en: "A minute for us"), .init(ar: "كل واحد يختار سالفة يحب يسمعها من الثاني. خذوا دقيقة سولفوا فيها بدون ما تقاطعون بعض.", en: "Each choose something you'd love to hear about from your partner. Take a minute to talk without interrupting each other.")),
        "story-r8-t1-v3": (.init(ar: "ركننا الخاص", en: "Our own corner"), .init(ar: "اختاروا مكان بالبيت تتخيلونه ركن خاص لكم. كل واحد يوصف تفصيل واحد يخليه مريح.", en: "Imagine a little corner at home just for you. Each describe one detail that would make it cozy.")),
        "story-r8-t2-v1": (.init(ar: "مشوار من خيالنا", en: "An imaginary outing"), .init(ar: "واحد يختار وجهة لمشوار خيالي والثاني يوصف أحلى وقفة بالطريق. بدّلوا إذا ودكم.", en: "One picks a destination for an imaginary outing; the other describes the best stop along the way. Swap if you like.")),
        "story-r8-t2-v2": (.init(ar: "وجهة عشوائية", en: "A random destination"), .init(ar: "كل واحد يقول اسم مكان، والثاني يتخيل شي حلو تسوونه فيه. اختاروا الفكرة اللي حمستكم أكثر.", en: "Each name a place and let your partner imagine something fun to do there. Pick the idea that excites you both most.")),
        "story-r8-t3-v1": (.init(ar: "فطور الأحلام", en: "Dream breakfast"), .init(ar: "كل واحد يختار شي يحبه الثاني على الفطور. قولوا اختياراتكم بنفس الوقت وشوفوا إذا ضبطت.", en: "Each pick something your partner loves for breakfast. Say your choices at the same time and see if you got it right.")),
        "story-r8-t4-v1": (.init(ar: "جو على كيفنا", en: "Our perfect atmosphere"), .init(ar: "واحد يوصف جو جلسة حلوة برا، والثاني يضيف صوت أو ريحة تكملها. تخيلوها سوا.", en: "One describes a lovely outdoor setting; the other adds a sound or scent to complete it. Imagine it together.")),
        "story-r8-t4-v3": (.init(ar: "تمشية وسالفة", en: "A walk and a story"), .init(ar: "تخيلوا إنكم تتمشون الحين. كل واحد يفتح سالفة خفيفة يحب يكملها مع الثاني، واختاروا وحدة تسولفون فيها.", en: "Imagine you're out walking right now. Each suggest a light topic, then pick one to talk about together.")),
        "story-r8-t5-v1": (.init(ar: "نكهة جديدة", en: "A new flavor"), .init(ar: "كل واحد يخترع اسم أكلة على ذوق الثاني، ويقول وش مكوناتها. اختاروا الاسم الألذ أو الأضحك.", en: "Invent a dish named for your partner's tastes and describe its ingredients. Pick the tastiest or funniest idea.")),
        "story-r8-t5-v3": (.init(ar: "تذوق بالخيال", en: "Imaginary tasting"), .init(ar: "كل واحد يوصف نكهة يحبها بثلاث كلمات بدون ما يسميها. الثاني يخمّن، وبعدها بدّلوا.", en: "Describe a flavor you love in three words without naming it. Let your partner guess, then switch.")),
        "story-r8-t6-v1": (.init(ar: "دليلنا السياحي", en: "Our local guide"), .init(ar: "كل واحد عنده عشر ثواني يحمّس الثاني لمكان قريب يختاره. بعدها قولوا وش الفكرة اللي عجبتكم.", en: "Each has ten seconds to get the other excited about a nearby place. Then share which idea you liked.")),
        "story-r8-t6-v2": (.init(ar: "أحلى تفصيل", en: "The best little detail"), .init(ar: "تخيلوا طلعة جديدة، وكل واحد يضيف تفصيل مختلف يخليها أحلى للثاني. ما يحتاج تحجزون أو تحددون وقت.", en: "Imagine a new outing. Each add a different detail that would make it nicer for your partner. No bookings or scheduling needed.")),
        "story-r8-t8-v2": (.init(ar: "ضيف القهوة", en: "Coffee conversation"), .init(ar: "تخيلوا إنكم بجلسة قهوة. كل واحد يبدأ بجملة «تدري وش تذكرت؟» ويكمل بسالفة خفيفة.", en: "Imagine you're having coffee together. Each start with “You know what I just remembered?” and share a light story.")),
        "story-r8-t9-v1": (.init(ar: "سفرة من مكاننا", en: "Travel from here"), .init(ar: "كل واحد يوصف مكان يتمنى يزوره مع الثاني بثلاث تفاصيل: منظر وصوت ونكهة. تخيلوا المكانين سوا.", en: "Each describe somewhere you'd love to visit together using three details: a sight, a sound and a flavor. Imagine both places together.")),
        "story-r8-t10-v1": (.init(ar: "طبق باسمنا", en: "Our signature dish"), .init(ar: "اخترعوا اسم طبق يجمع ذوقكم الاثنين. كل واحد يضيف مكون، واختاروا وش تسميته النهائية.", en: "Invent a dish that combines both your tastes. Each add an ingredient, then settle on its name.")),
        "story-r8-t10-v3": (.init(ar: "عشاء من خمس كلمات", en: "Dinner in five words"), .init(ar: "كل واحد يوصف عشاءه المثالي مع الثاني بخمس كلمات فقط، وبعدين قارنوا وش تشابه بينكم.", en: "Describe your ideal dinner together in just five words, then see what your ideas have in common.")),
        "story-r8-t11-v1": (.init(ar: "نص دقيقة للضحك", en: "Thirty seconds of laughter"), .init(ar: "كل واحد يحكي موقف خفيف صار له مؤخرًا، في نص دقيقة. خلوها سالفة تضحككم أو تفرحكم.", en: "Each has thirty seconds to tell a recent lighthearted story. Pick something that makes you laugh or smile.")),
        "story-r8-t12-v3": (.init(ar: "صورة بالكلام", en: "A picture in words"), .init(ar: "كل واحد يوصف ذكرى حلوة كأنها صورة: مين كان فيها ووش كان واضح فيها؟ اسمعوا تفاصيل بعض.", en: "Describe a lovely memory as if it were a photo: who was there and what stood out? Listen to each other's details.")),
        "story-r8-t13-v1": (.init(ar: "نجرب شي جديد", en: "Try something new"), .init(ar: "كل واحد يقترح شي بسيط جديد تقدرون تسوونه الحين بدون تجهيز. جربوا فكرة إذا عجبتكم الاثنين.", en: "Each suggest something new and simple you can try right now without preparation. Try one idea if you both want to.")),
        "story-r8-t13-v2": (.init(ar: "تحدي جديد", en: "A new challenge"), .init(ar: "كل واحد يخترع تحدي خفيف من خطوة وحدة للثاني. اختاروا تحدي يعجبكم الاثنين وجربوه إذا ودكم.", en: "Each invent a light one-step challenge for your partner. Pick one you both like and try it if you want.")),
        "story-r8-t13-v3": (.init(ar: "بدون الأماكن المعتادة", en: "Somewhere different"), .init(ar: "تخيلوا إنكم بتطلعون لمكان جديد. واحد يوصف نوع المكان والثاني يضيف نشاط ما جربتوه سوا.", en: "Imagine going somewhere new. One describes the type of place, the other adds an activity you've never tried together.")),
        "story-r8-t14-v2": (.init(ar: "غرض له سالفة", en: "An object with a story"), .init(ar: "كل واحد يذكر غرض عادي يذكّره بلحظة حلوة بينكم ويحكي سالفته. ما يحتاج تجيبونه.", en: "Each name an ordinary object that reminds you of a lovely moment together and tell its story. No need to fetch it.")),
        "story-r8-t14-v3": (.init(ar: "احتفال صغير", en: "A little celebration"), .init(ar: "كل واحد يختار لحظة حلوة من علاقتكم تستاهل احتفال، ويقول للثاني كلمة حلوة عنها الحين.", en: "Each pick a lovely moment in your relationship worth celebrating and say something sweet about it right now.")),
        "timed-055": (.init(ar: "ثلاثة أصوات", en: "Three sounds"), .init(ar: "واحد يحكي موقف بثلاث أصوات فقط، مثل جرس وضحكة وتصفيق. الثاني يخمّن وش صار. بدّلوا.", en: "One tells a story using only three sounds, such as a bell, a laugh and a clap. The other guesses what happened. Swap roles.")),
        "timed-extra-017": (.init(ar: "رياضة من خيالنا", en: "An imaginary sport"), .init(ar: "اخترعوا رياضة خيالية لها حركة واحدة. كل واحد يمثل الحركة بطريقته، واختاروا الحركة الأضحك.", en: "Invent an imaginary sport with one move. Each act it out your own way and pick the funniest version.")),
        "timed-012": (.init(ar: "وش ممكن بشنطتك؟", en: "What's in your bag?"), .init(ar: "كل واحد يخمّن غرض غير متوقع ممكن يكون مع الثاني ويقول ليه. الثاني يؤكد بالكلام، ما يحتاج تفتشون أغراض بعض.", en: "Each guess an unexpected item your partner might have with them and say why. Confirm verbally; no need to look through anyone's belongings.")),
        "timed-030": (.init(ar: "رسم بالهواء", en: "Drawing in the air"), .init(ar: "واحد يرسم شكل بإصبعه بالهواء، والثاني يخمّن وش هو. بعدين بدّلوا.", en: "One draws a shape in the air with a finger while the other guesses. Then swap.")),
        "timed-extra-005": (.init(ar: "حيوان من خيالنا", en: "Imaginary animal"), .init(ar: "واحد يرسم حيوان خيالي بالهواء، والثاني يخترع له اسم وصفة. بعدين بدّلوا.", en: "One draws an imaginary animal in the air, and the other invents a name and a trait for it. Then switch.")),
        "timed-extra-006": (.init(ar: "قصة ملخبطة", en: "A story with a twist"), .init(ar: "واحد يبدأ قصة بجملة عادية، والثاني يكملها بجملة غير متوقعة. كملوا أربع جمل بالتناوب وشوفوا وين تروح القصة.", en: "One starts a story with an ordinary sentence, the other adds an unexpected twist. Take turns for four more sentences and see where it goes.")),
        "mind-045": (.init(ar: "سفرة تروق لي", en: "Travel my way"), .init(ar: "لو بنسافر ثلاث أيام، وش نوع الجدول اللي يروّقني؟", en: "If we went away for three days, what kind of schedule would I enjoy?")),
        "mind-extra-012": (.init(ar: "يوم بدون مصاريف", en: "A no-spend day"), .init(ar: "لو عندنا يوم فاضي وما بنصرف ولا ريال، وش ودي نسوي؟", en: "If we had a day off without spending any money, what would I want to do?")),
        "mind-026": (.init(ar: "اختراعي للبيت", en: "My home invention"), .init(ar: "لو أقدر أخترع جهاز واحد للبيت، وش غالبًا بخليه يسوي؟", en: "If I could invent one device for our home, what would it do?")),
        "mind-035": (.init(ar: "ركني المفضل", en: "My favorite corner"), .init(ar: "لو فيه ركن بالبيت على مزاجي، وش أول شي بحط فيه؟", en: "If I had a corner at home just my way, what would I put there first?")),
        "mind-054": (.init(ar: "الطريق على ذوقي", en: "My kind of route"), .init(ar: "إذا قدامنا ثلاث طرق لنفس المكان، وش غالبًا بختار؟", en: "If we had three routes to the same place, which would I choose?")),
        "mind-extra-010": (.init(ar: "مطر فجأة", en: "Sudden rain"), .init(ar: "لو نزل مطر فجأة وإحنا طالعين، وش غالبًا بسوي؟", en: "If it suddenly rained while we were out, what would I probably do?")),
        "mind-extra-016": (.init(ar: "مشروب مزاجي", en: "My mood as a drink"), .init(ar: "لو سمّيت مشروب على مزاجي اليوم، وش اسمه؟", en: "If I named a drink after my mood today, what would it be called?")),
        "story-r1-t2-v2": (.init(ar: "قوة خارقة", en: "A superpower"), .init(ar: "لو عندكم قوة خارقة تحل مشكلة يومية بسيطة، وش يختار كل واحد؟ قولوا السبب.", en: "If you each had a superpower to solve an everyday problem, what would you pick? Say why."))
    ]

    private static let reviewedOptions: [String: [Localized]] = [
        "mind-045": [.init(ar: "جدول مرتب من الصبح لليل", en: "A full planned itinerary"), .init(ar: "طلعة وحدة باليوم", en: "One outing each day"), .init(ar: "بدون مواعيد", en: "No fixed plans")],
        "mind-extra-012": [.init(ar: "نكتشف مكان قريب مشي", en: "Explore somewhere nearby on foot"), .init(ar: "نسوي تحديات بالبيت", en: "Play challenges at home"), .init(ar: "نسولف ونشرب شي من اللي عندنا", en: "Chat over a drink we already have")],
        "mind-026": [.init(ar: "يلقى أغراضي الضايعة", en: "Find my lost things"), .init(ar: "يجهز مشروبي المفضل", en: "Make my favorite drink"), .init(ar: "يرتب الملابس", en: "Put the clothes away")],
        "mind-035": [.init(ar: "كرسي مريح", en: "A comfortable chair"), .init(ar: "طاولة للسناكات", en: "A snack table"), .init(ar: "لمبة بإضاءة هادية", en: "A lamp with soft lighting")],
        "mind-054": [.init(ar: "أسرع طريق حتى لو زحمة", en: "The fastest route even in traffic"), .init(ar: "طريق منظره حلو ولو أطول", en: "A scenic route even if longer"), .init(ar: "طريق هادي ولو يتأخر شوي", en: "A quiet route even if slower")],
        "mind-extra-010": [.init(ar: "أكمل المشوار بالسيارة", en: "Keep driving to our destination"), .init(ar: "أدور مكان نتدفى فيه", en: "Find somewhere warm"), .init(ar: "أقترح نتمشى تحت المطر إذا الجو آمن", en: "Suggest walking in the rain if it's safe")],
        "mind-extra-016": [.init(ar: "خلوني أروق", en: "Let me unwind"), .init(ar: "يلا نجرب شي جديد", en: "Let's try something new"), .init(ar: "أبي سوالف", en: "I'm in the mood to chat")],
        "story-r1-t2-v2": [.init(ar: "ألقى المفاتيح على طول", en: "Find my keys instantly"), .init(ar: "أتذكر ليه دخلت الغرفة", en: "Remember why I entered a room"), .init(ar: "أطوي الغسيل بغمضة عين", en: "Fold laundry in the blink of an eye")]
    ]

    private static func applyCardReview(_ original: LibraryCard) -> LibraryCard {
        guard let edit = reviewedPrompts[original.id] else { return original }
        var card = original
        card.title = edit.0
        card.text = edit.1
        if let labels = reviewedOptions[card.id], var options = card.options, options.count == labels.count {
            for index in options.indices { options[index].label = labels[index] }
            card.options = options
        }
        return card
    }

    // Distinct interaction contracts. Keep age, stage, access, IDs and existing consent requirements.
    private static let challengeIdentityEdits: [String: (Localized, Localized, String)] = [
        "timed-001": (.init(ar: "الكلمة الممنوعة", en: "Forbidden word"), .init(ar: "اختاروا كلمة مثل «طيب». سولفوا عن الأكل أربع جمل لكل واحد بدون ما يقولها. اللي يقولها يعيد جملته بطريقة مضحكة.", en: "Pick a word like 'okay'. Talk about food for four lines each without saying it. If you slip, repeat your line in a funny voice."), "invention"),
        "timed-002": (.init(ar: "حركة معكوسة", en: "Mirror moves"), .init(ar: "واحد يسوي ثلاث حركات بسيطة بيده والثاني يقلدها بالعكس. بدّلوا وشوفوا مين يلخبط أول.", en: "One makes three simple hand moves; the other mirrors them in reverse order. Swap and see who slips first."), "acting"),
        "timed-004": (.init(ar: "قصة بثلاث كلمات", en: "Three-word story"), .init(ar: "واحد يبدأ بثلاث كلمات والثاني يكمل بثلاث. كملوا ست جولات بدون ما تعيدون كلمة من الجملة اللي قبل.", en: "Start with three words, then take turns adding three more. Play six turns without repeating a word from the previous line."), "invention"),
        "timed-005": (.init(ar: "صوت بلا معنى", en: "Nonsense sounds"), .init(ar: "واحد يسوي صوتين من اختراعه، والثاني يرد بنفس الصوتين بترتيب معكوس. زيدوا صوت كل مرة.", en: "One makes two invented sounds; the other repeats them in reverse order. Add a sound each turn."), "acting"),
        "timed-006": (.init(ar: "تحدي الوجه الجاد", en: "Straight face"), .init(ar: "واجهوا بعض. كل واحد يقول اسم أكلة بطريقة جادة جدًا ثلاث مرات؛ حاولوا ما تضحكون.", en: "Face each other. Each say a food name in a very serious voice three times; try not to laugh."), "acting"),
        "timed-008": (.init(ar: "ثلاثة بدون تكرار", en: "Three without repeats"), .init(ar: "اختاروا فئة مثل فواكه. كل واحد يقول اسم بسرعة بالتناوب. بعد ست كلمات غيّروا الفئة بدون إعادة كلمة.", en: "Choose a category such as fruit. Alternate naming items. After six words, change categories without repeats."), "invention"),
        "timed-010": (.init(ar: "إيقاعنا", en: "Our rhythm"), .init(ar: "واحد يصفق إيقاع قصير والثاني يكرره ويضيف تصفيقة. كملوا لين تلخبطون، أو أربع جولات.", en: "One claps a short rhythm; the other copies it and adds a clap. Continue until a slip or four turns."), "acting"),
        "timed-012": (.init(ar: "الشي العجيب", en: "Odd object"), .init(ar: "واحد يسمي غرض عادي والثاني يعطيه استخدام غريب يصلح بالخيال. بدّلوا ثلاث مرات بدون تكرار الغرض.", en: "One names an everyday object; the other invents an absurd use for it. Swap three times without repeating objects."), "invention"),
        "timed-016": (.init(ar: "سلسلة الحروف", en: "Letter chain"), .init(ar: "قولوا أسماء أكلات بالتناوب، كل اسم يبدأ بآخر حرف من اللي قبله. جربوا خمس كلمات.", en: "Alternate food names, each starting with the last letter of the previous one. Try five words."), "invention"),
        "timed-018": (.init(ar: "حركة السر", en: "Secret move"), .init(ar: "اختاروا ثلاث حركات يد بسيطة بدون لمس. واحد يسويها بترتيب والثاني يعيدها. بدّلوا إذا ودكم.", en: "Choose three simple no-contact hand moves. One performs them in sequence, the other repeats. Swap if you like."), "acting"),
        "timed-019": (.init(ar: "كلمة من كلمتين", en: "Word mashup"), .init(ar: "كل واحد يقول اسم غرض. ادمجوا الاسمين واخترعوا له وظيفة مضحكة، ثم بدّلوا.", en: "Each name an object. Combine the names and invent a funny function for it, then swap."), "invention"),
        "timed-023": (.init(ar: "بدون حرف الميم", en: "Without M"), .init(ar: "سولفوا عن الفطور بجملتين لكل واحد بدون حرف الميم. إذا انلخبطتوا اختاروا حرف أسهل.", en: "Talk about breakfast for two lines each without using the letter M. If it is too tricky, pick an easier letter."), "invention"),
        "timed-024": (.init(ar: "العد الغريب", en: "Odd counting"), .init(ar: "عدوا من واحد لعشرة بالتناوب، وبدل كل رقم زوجي قولوا «بطاطس». عيدوا بسرعة شوي.", en: "Count from one to ten together, alternating turns and saying 'potato' instead of every even number. Repeat a little faster."), "invention"),
        "timed-025": (.init(ar: "تعابير متعاكسة", en: "Opposite expressions"), .init(ar: "واحد يقول كلمة «مفاجأة» وهو مبتسم والثاني يقولها بوجه جاد. بدّلوا وجربوا ثلاث تعابير.", en: "One says 'surprise' with a smile, the other with a straight face. Swap and try three expressions."), "acting"),
        "timed-026": (.init(ar: "جمل بسؤال", en: "Questions only"), .init(ar: "ابدؤوا حوار خيالي في محل، وكل رد لازم يكون سؤال. سووا ست ردود بدون إجابة عادية.", en: "Start an imaginary conversation in a shop. Every reply must be a question. Try six replies without a statement."), "invention"),
        "timed-028": (.init(ar: "صوت وحركة", en: "Sound and motion"), .init(ar: "واحد يسوي حركة بسيطة والثاني يخترع لها مؤثر صوتي. كرروها ثلاث مرات بحركات مختلفة.", en: "One makes a simple movement; the other adds a sound effect. Repeat three times with different moves."), "acting"),
        "timed-029": (.init(ar: "قافية سريعة", en: "Quick rhyme"), .init(ar: "اختاروا كلمة سهلة مثل «باب». قولوا كلمات على نفس القافية بالتناوب لين توصلون خمس كلمات.", en: "Pick a simple word such as 'cat'. Take turns saying rhyming words until you reach five."), "invention"),
        "timed-033": (.init(ar: "تزامن", en: "In sync"), .init(ar: "إذا ودكم، اختاروا من ثلاث حركات يد بسيطة وسوّوها بنفس الوقت بدون اتفاق على الترتيب. جربوا ثلاث مرات.", en: "If you both want, pick from three simple hand moves and perform one simultaneously without agreeing which. Try three times."), "acting"),
        "timed-036": (.init(ar: "سلسلة الأصوات", en: "Sound chain"), .init(ar: "واحد يقلد صوت غرض في البيت والثاني يضيف صوت غرض ثاني. أعيدوا السلسلة لين تصير أربعة أصوات.", en: "One imitates a household sound, the other adds another. Repeat the sequence until it has four sounds."), "acting"),
        "timed-037": (.init(ar: "الكلام البطيء", en: "Slow motion words"), .init(ar: "كل واحد يقول جملة عادية وكأنها بالحركة البطيئة. الثاني يرد بنفس السرعة، ثم بدّلوا فجأة للكلام العادي.", en: "Each says an ordinary sentence in slow motion. Your partner replies at the same speed, then switch suddenly to normal speech."), "acting"),
        "timed-039": (.init(ar: "منيو مستحيل", en: "Impossible menu"), .init(ar: "واحد يطلب أكلة مستحيلة مثل شوربة من غيوم، والثاني يخترع طريقة تحضيرها بجملة. بدّلوا ثلاث مرات.", en: "One orders an impossible dish such as cloud soup; the other invents how to cook it in one line. Swap three times."), "invention"),
        "timed-044": (.init(ar: "آخر كلمة", en: "Last word"), .init(ar: "واحد يقول جملة قصيرة. الثاني يبدأ جملته بآخر كلمة منها. كملوا ست جمل بدون توقف طويل.", en: "One says a short sentence. The other begins their sentence with its last word. Continue for six lines without long pauses."), "invention"),
        "timed-045": (.init(ar: "لقطة بدون صوت", en: "Silent clip"), .init(ar: "واحد يمثل مشهد فتح علبة فيها مفاجأة، والثاني يمثل ردة الفعل بدون صوت. بدّلوا الأدوار.", en: "One acts out opening a surprise box, the other silently acts out a reaction. Swap roles."), "acting"),
        "timed-047": (.init(ar: "الأشياء الثلاثة", en: "Three objects"), .init(ar: "واحد يسمي ثلاث أغراض والثاني يعيدها بالعكس ويضيف غرض. بدّلوا لين تصير ستة أغراض.", en: "One names three objects; the other repeats them backward and adds one. Swap until there are six."), "invention"),
        "timed-050": (.init(ar: "تحدي الوصف", en: "Description challenge"), .init(ar: "كل واحد يوصف غرض عادي بدون ذكر لونه أو اسمه أو استخدامه. الثاني يحاول يعرفه. بدّلوا.", en: "Describe an everyday object without its name, color or use. Your partner tries to identify it. Swap."), "invention"),
        "timed-051": (.init(ar: "يمين يسار", en: "Left and right"), .init(ar: "قولوا يمين ويسار بالتناوب وأشروا بالاتجاه المعاكس. جربوا ثمان مرات وأعيدوها إذا تلخبطتوا.", en: "Alternate saying left and right while pointing the opposite way. Try eight times and repeat if you slip."), "acting"),
        "timed-053": (.init(ar: "تمثال متحرك", en: "Moving statue"), .init(ar: "إذا ودكم، واحد يسوي وضعية بسيطة وهو جالس والثاني يقلدها ويغيّر تفصيل. بدّلوا ثلاث مرات.", en: "If you both want, one strikes a simple seated pose; the other copies it and changes a detail. Swap three times."), "acting"),
        "timed-054": (.init(ar: "جملة بلا حركة", en: "Still face"), .init(ar: "واحد يقول جملة مضحكة بدون ما يحرك حواجبه، والثاني يحاول يقلده. بدّلوا.", en: "One says a funny line without moving their eyebrows; the other tries to copy it. Swap."), "acting"),
        "timed-extra-010": (.init(ar: "مزاد كلمات", en: "Word auction"), .init(ar: "اختاروا لون. كل واحد يزيد كلمة تصف شي من هاللون، لين توصلون ست كلمات مختلفة.", en: "Pick a color. Take turns adding a word for something that color until you have six different words."), "invention"),
        "timed-extra-016": (.init(ar: "تحدي التصفيق", en: "Clap challenge"), .init(ar: "صفقوا بالتناوب: واحد، اثنين، ثلاثة، وبعدها ارجعوا بالعكس. جربوا من غير كلام.", en: "Take turns clapping once, twice, three times, then go backward. Try without speaking."), "acting")
    ]
    private static let eveningIdentityEdits: [String: (Localized, Localized)] = [
        "afterhours-007": (.init(ar: "فرحتي فيك", en: "Happy with you"), .init(ar: "قولوا لبعض جملة تبدأ بـ«أستانس بوجودك لأن…». خلوها عن شي تحبونه في الثاني.", en: "Tell each other something that makes you happy to have your partner around.")),
        "afterhours-013": (.init(ar: "جو يروق لنا", en: "Our kind of evening"), .init(ar: "اختاروا سوا كلمة توصف الجو اللي تبونه الحين: هدوء أو دفء أو سوالف. خذوا لحظة على هالجو.", en: "Choose a word for the mood you want now: quiet, warmth or conversation. Enjoy a moment in that mood.")),
        "afterhours-016": (.init(ar: "على راحتك", en: "At your pace"), .init(ar: "كل واحد يكمل للثاني: «أحب قربنا لما أكون مرتاح وأحس إن لي خيار». اسمعوا بعض بدون طلب أي شي.", en: "Each finish in your own words: 'I love our closeness when I feel comfortable and free to choose.' Listen without asking for anything.")),
        "afterhours-017": (.init(ar: "كلمة لنا", en: "Our little phrase"), .init(ar: "اتفقوا على عبارة حلوة تعني «ودي بوقت معك». قولوا العبارة لبعض الحين.", en: "Agree on a sweet phrase meaning 'I'd like time with you.' Say it to each other now.")),
        "afterhours-021": (.init(ar: "جلسة حلوة", en: "A lovely moment"), .init(ar: "إذا ودكم، اختاروا طريقة جلوس مريحة لكم، وخذوا لحظة بدون جوال. عادي تكتفون بالكلام.", en: "If you both want, sit comfortably and enjoy a moment away from the phone. Talking is fine too.")),
        "afterhours-022": (.init(ar: "من يومي لك", en: "From my day to you"), .init(ar: "كل واحد يقول للثاني تفصيل صغير من يومه كان وده يشاركه معه، وبعدها كلمة حلوة له.", en: "Share a small detail from your day you wanted your partner to hear, then offer a kind word.")),
        "afterhours-024": (.init(ar: "أبي أريحك", en: "Let me comfort you"), .init(ar: "كل واحد يقول للثاني: «الليلة أبيك تكون على راحتك». إذا ودكم، أضيفوا كلمة شخصية.", en: "Tell each other: 'I want you to feel at ease tonight.' Add something personal if you like.")),
        "afterhours-028": (.init(ar: "أمنية حلوة", en: "A sweet wish"), .init(ar: "كل واحد يتمنى للثاني شي حلو من قلبه، ويقوله بصوت مسموع. مو لازم تكون خطة.", en: "Each express a heartfelt wish for your partner. It doesn't need to be a plan.")),
        "afterhours-029": (.init(ar: "صورة بالكلام", en: "A picture in words"), .init(ar: "كل واحد يوصف للثاني منظر حلو يذكّره فيه، كأنه يرسل له صورة بالكلام.", en: "Describe a lovely sight that reminds you of your partner, like sending a picture in words.")),
        "afterhours-030": (.init(ar: "غزل الحين", en: "Flirt right now"), .init(ar: "اختاروا وقت الغزل المناسب لكم الحين، وإذا ودكم كل واحد يقول جملة غزل عفوية للثاني.", en: "Choose whether now feels right for flirting. If you both want, say a spontaneous flirty line.")),
        "afterhours-032": (.init(ar: "شوق بكلمة", en: "Missing you in a word"), .init(ar: "كل واحد يختار كلمة قصيرة يوصل فيها الشوق للثاني، ويقولها له بطريقته.", en: "Each choose a short word that conveys how much you miss your partner and say it your way.")),
        "afterhours-033": (.init(ar: "نبرة حلوة", en: "A tender voice"), .init(ar: "إذا ودكم، كل واحد ينادي الثاني باسمه بنبرة حلوة، ويقول له كلمة من قلبه.", en: "If you both want, say your partner's name tenderly and offer a heartfelt word.")),
        "afterhours-034": (.init(ar: "أمانك يهمني", en: "Your comfort matters"), .init(ar: "قولوا لبعض: «إذا ما ناسبك شي، قول لي براحتك». خلوها كلمة تطمين مو اختبار.", en: "Tell each other: 'If something doesn't suit you, you can tell me.' Make it reassurance, not a test.")),
        "afterhours-036": (.init(ar: "مكاننا الهادي", en: "Our quiet place"), .init(ar: "تخيلوا مكان هادي لكم. كل واحد يضيف تفصيل واحد يخليه دافي، واختموا بكلمة لبعض.", en: "Imagine a peaceful place for two. Each add a cozy detail, then end with a kind word.")),
        "afterhours-039": (.init(ar: "لحظة بدون استعجال", en: "An unhurried moment"), .init(ar: "إذا ودكم، وقفوا اللعب لحظة وخذوا راحتكم. كل واحد يقول للثاني شي يحب يستمتع فيه معه بدون استعجال.", en: "If you both want, pause for a moment. Each share something you enjoy doing together without rushing.")),
        "afterhours-040": (.init(ar: "عادي نغيّر رأينا", en: "Changing our minds is okay"), .init(ar: "قولوا لبعض بطريقتكم: «عادي تغيّر رأيك بأي وقت». ما يحتاج تتفقون على أي نشاط.", en: "Tell each other in your own words: 'It's okay to change your mind anytime.' No need to agree to any activity.")),
        "afterhours-041": (.init(ar: "قرب من القلب", en: "Close at heart"), .init(ar: "كل واحد يقول للثاني: «أحس إني قريب منك لما…». خلوها جملة عن شي يريحكم.", en: "Each finish: 'I feel close to you when…' Choose something comforting.")),
        "afterhours-043": (.init(ar: "دلع بسيط", en: "A little affection"), .init(ar: "إذا ودكم، كل واحد يختار كلمة دلع أو مدحة يعرف إنها تعجب الثاني ويقولها له الحين.", en: "If you both want, offer a nickname or compliment you know your partner likes.")),
        "afterhours-045": (.init(ar: "كلام بأمان", en: "Safe to speak"), .init(ar: "كل واحد يقول للثاني جملة تطمنه إنه يقدر يقول وش يبي أو يرفض بدون زعل. اسمعوا بعض.", en: "Each reassure your partner that they can express what they want or decline without pressure. Listen.")),
        "afterhours-047": (.init(ar: "على كيفنا الليلة", en: "Tonight our way"), .init(ar: "قولوا لبعض إذا ودكم بكلمة غزل أو بصحبة هادية. خذوا الخيار اللي يريحكم الاثنين.", en: "Share whether you'd enjoy a flirty word or quiet company. Pick what suits both of you.")),
        "afterhours-048": (.init(ar: "حب بطريقتنا", en: "Love our way"), .init(ar: "إذا ودكم الاثنين، اختاروا ابتسامة أو كلمة أو إشارة بسيطة توصل الحب. عادي تكتفون بالكلام.", en: "If you both want, choose a smile, a word or a simple gesture to express love. Talking is fine too.")),
        "afterhours-049": (.init(ar: "هدية من الكلام", en: "A gift of words"), .init(ar: "كل واحد يهدي الثاني جملة رومانسية تخصه هو، من غير وعد أو طلب.", en: "Each offer a personal romantic line, without a promise or request.")),
        "afterhours-051": (.init(ar: "دقيقة لنا", en: "A minute for us"), .init(ar: "إذا ودكم، خذوا لحظة قصيرة بدون جوال. كل واحد يقول للثاني وش يقدّر في وجوده.", en: "If you both want, spend a brief moment away from the phone. Share something you appreciate about being together.")),
        "afterhours-053": (.init(ar: "ودي بقربك", en: "I love your company"), .init(ar: "كل واحد يقول للثاني بطريقته: «ودي أقضي وقت معك». خلو الرد على راحتكم.", en: "Tell your partner in your own way: 'I'd love to spend time with you.' Let them respond freely.")),
        "afterhours-054": (.init(ar: "نكمل براحتنا", en: "Stay at our pace"), .init(ar: "قولوا لبعض شي حلو عن هاللحظة. بعدها اختاروا إذا ودكم تكملون أو تكتفون بالليلة.", en: "Share something sweet about this moment. Then choose whether to continue or call it a night.")),
        "afterhours-055": (.init(ar: "شي يذكّرني فيك", en: "A reminder of you"), .init(ar: "كل واحد يسمي شي عادي يذكّره بالثاني ويهديه جملة حب مرتبطة فيه.", en: "Each name an ordinary thing that reminds you of your partner and dedicate a loving line to them.")),
        "afterhours-002": (.init(ar: "عنوان من القلب", en: "A line from the heart"), .init(ar: "كل واحد يكمل: «اللي يعجبني في وقتي معك…». قولوا الجملة للثاني بدون ما تختارون فائز.", en: "Each finish: 'What I love about our time together is…' Say it to your partner without picking a winner.")),
        "afterhours-006": (.init(ar: "أهلاً بك", en: "Welcome, love"), .init(ar: "استقبلوا بعض بكلمة حلوة كأنكم توكم تقابلتوا. اختاروا الكلام اللي يشبهكم.", en: "Welcome each other with a sweet line as though you'd just met again. Use your own words.")),
        "afterhours-011": (.init(ar: "صوت أحبه", en: "A sound I love"), .init(ar: "كل واحد يوصف صوت أو ضحكة يحبها من الثاني، ويقول له ليه تفرحه.", en: "Describe a sound or laugh you love about your partner and tell them why it makes you happy.")),
        "afterhours-015": (.init(ar: "دعوة للحين", en: "An invitation for now"), .init(ar: "إذا ودكم، كل واحد يعزم الثاني على لحظة حلوة الحين: سوالف أو هدوء أو كلمة غزل. اختاروا اللي يناسبكم.", en: "If you both want, invite each other to a lovely moment now: conversation, quiet or flirting. Choose what suits you.")),
        "afterhours-extra-003": (.init(ar: "مكانك عندي", en: "Your place in my life"), .init(ar: "كل واحد يقول للثاني وش يميزه في حياته، بدون مقارنات مع أحد.", en: "Tell your partner what makes them special in your life, without comparing them to anyone.")),
        "afterhours-extra-008": (.init(ar: "أول كلمة", en: "First words"), .init(ar: "قولوا لبعض جملة حلوة كان ودكم تقولونها يوم تعرفتوا. وإذا ما تذكرون، قولوا شي يناسبكم الحين.", en: "Say something sweet you wish you'd said when you first met. If nothing comes to mind, say what feels right now.")),
        "afterhours-extra-011": (.init(ar: "إهداء لك", en: "Dedicated to you"), .init(ar: "كل واحد يهدي الثاني جملة غزل من كلامه الطبيعي، بدون تمثيل أو أداء.", en: "Each dedicate a flirty line in your natural voice, without acting or performing.")),
        "afterhours-extra-013": (.init(ar: "لحظة لنا", en: "A moment for us"), .init(ar: "إذا ودكم، كل واحد يقول للثاني جملة يعزمه فيها على وقت هادي الحين. اختاروا سوا.", en: "If you both want, invite each other to a quiet moment now. Choose together."))
    ]
    private static let storyConversationEdits: [String: (Localized, Localized)] = [
        "story-r4-t1-v1": (.init(ar: "طعم يذكّرنا", en: "A taste we remember"), .init(ar: "كل واحد يحكي عن أكلة تربطها سالفة حلوة بينكم، ولو كانت أكلة بالبيت.", en: "Each share a food connected to a lovely story together, even a meal at home.")),
        "story-r4-t1-v2": (.init(ar: "أكلة تعلمناها", en: "Something we learned to cook"), .init(ar: "سولفوا عن أكلة جربتوها أو تعلمتوها مع بعض. وش كان أصعب أو أظرف تفصيل؟", en: "Talk about a dish you tried or learned together. What was the trickiest or funniest detail?")),
        "story-r4-t1-v3": (.init(ar: "حلا له سالفة", en: "A sweet story"), .init(ar: "كل واحد يذكر حلا أو سناك يربطه بوقت حلو من حياته، ويحكي للثاني سالفته.", en: "Each share a dessert or snack linked to a happy time in your life and tell its story.")),
        "story-r4-t2-v1": (.init(ar: "صوت من زمان", en: "A sound from the past"), .init(ar: "كل واحد يختار أغنية أو صوت يذكّره بفترة من حياته، ويحكي وش كان يصير وقتها.", en: "Each choose a song or sound that reminds you of a time in your life and tell its story.")),
        "story-r4-t2-v2": (.init(ar: "صوت بيتنا", en: "The sounds of home"), .init(ar: "وش صوت عادي في بيتكم أو يومكم يخليكم تحسون إنكم بمكانكم؟ سولفوا عنه.", en: "What ordinary sound at home or in your day makes you feel at home? Talk about it.")),
        "story-r4-t2-v3": (.init(ar: "مرحلة نتذكرها", en: "A chapter we remember"), .init(ar: "كل واحد يذكر صوت أو لحن ارتبط عنده بمرحلة من حكايتكم، أو يصف جو هالمرحلة.", en: "Each recall a sound or tune linked to a chapter of your story, or describe how that chapter felt.")),
        "story-r4-t3-v1": (.init(ar: "مكان أروق فيه", en: "Where I unwind"), .init(ar: "كل واحد يوصف مكان يروق فيه، ويحكي للثاني وش يحبه فيه بدون ما يحتاج يقترح طلعة.", en: "Describe a place where you unwind and tell your partner what you like about it, without needing to plan an outing.")),
        "story-r4-t3-v2": (.init(ar: "زاوية البيت", en: "A corner at home"), .init(ar: "كل واحد يقول وش زاوية يحبها بالبيت ووش الذكريات اللي صارت فيها، لو فيه.", en: "Each share a favorite corner at home and any memories you associate with it.")),
        "story-r4-t3-v3": (.init(ar: "مكان من طفولتي", en: "A place from childhood"), .init(ar: "كل واحد يوصف مكان كان يحبه وهو صغير، ويحكي للثاني وش كان يسوي فيه.", en: "Describe a place you loved as a child and tell your partner what you used to do there.")),
        "story-r4-t4-v1": (.init(ar: "ضحكة من القلب", en: "A hearty laugh"), .init(ar: "كل واحد يحكي عن نوع السوالف اللي تضحكه، ويذكر مثال من حياته إذا جا بباله.", en: "Each share the kind of stories that make you laugh, with an example if one comes to mind.")),
        "story-r4-t4-v2": (.init(ar: "موقف خفيف", en: "A lighthearted moment"), .init(ar: "تذكروا موقف بسيط ضحكتوا فيه سوا، وكل واحد يحكي الجزء اللي يتذكره.", en: "Recall a little moment you laughed together and each tell the part you remember.")),
        "story-r4-t4-v3": (.init(ar: "شي كنت أضحك عليه", en: "What used to make me laugh"), .init(ar: "كل واحد يحكي عن شي كان يضحكه وهو صغير، وش تغيّر في ذوقه مع الوقت؟", en: "Tell each other what made you laugh as a child and how your sense of humor has changed.")),
        "story-r4-t5-v1": (.init(ar: "أول انطباع", en: "First impression"), .init(ar: "كل واحد يذكر تفصيل من بداية تعارفكم لفت نظره. اسمعوا الروايتين بدون ما تصححونها.", en: "Each share one detail that stood out when you first met. Listen to both versions without correcting them.")),
        "story-r4-t5-v2": (.init(ar: "كلمة من البدايات", en: "Words from the beginning"), .init(ar: "كل واحد يذكر جملة أو سالفة من بداية تعارفكم، أو يوصف إحساسه بهالفترة.", en: "Each recall a line or conversation from when you first met, or describe how that time felt.")),
        "story-r4-t5-v3": (.init(ar: "أول تواصل", en: "Getting to know you"), .init(ar: "سولفوا عن أول مرة حسيتوا إن الكلام بينكم صار أسهل. وإذا ما تذكرون، وش تحبون في سوالفكم الحين؟", en: "Talk about when conversation first felt easier between you. If you can't recall, share what you enjoy about talking now.")),
        "story-r4-t6-v1": (.init(ar: "ودي أعرفك", en: "Getting to know you better"), .init(ar: "كل واحد يحكي عن شي كان يحب يعرفه عن الثاني بالبداية وصار يعرفه مع الوقت.", en: "Share something you wanted to learn about your partner early on and came to know over time.")),
        "story-r4-t6-v2": (.init(ar: "اهتمام قديم", en: "An old interest"), .init(ar: "كل واحد يحكي عن اهتمام كان له قبل الزواج، وكيف صار جزء من حياته الحين أو تغيّر.", en: "Share an interest you had before marriage and how it has changed or become part of your life now.")),
        "story-r4-t6-v3": (.init(ar: "شي ما كنت أقوله", en: "Something I rarely shared"), .init(ar: "إذا ودكم، كل واحد يحكي عن جانب خفيف من شخصيته ما كان يبينه كثير بالبدايات.", en: "If you like, share a lighthearted side of yourself you didn't show much early on.")),
        "story-r4-t7-v1": (.init(ar: "قهوة وذكرى", en: "Coffee and a memory"), .init(ar: "كل واحد يوصف جلسة قهوة أو شاهي عالقة بباله، مع بعض أو قبل ما تتعرفون.", en: "Describe a memorable coffee or tea break, together or from before you met.")),
        "story-r4-t7-v2": (.init(ar: "أول طبخة", en: "An early meal"), .init(ar: "سولفوا عن أول أكلة تتذكرون أكلتوها سوا، أو وجبة عادية لها مكان بذاكرتكم.", en: "Talk about an early meal you remember sharing, or an ordinary meal that stayed with you.")),
        "story-r4-t7-v3": (.init(ar: "ذوق تغيّر", en: "Changing tastes"), .init(ar: "كل واحد يحكي عن أكلة أو مشروب تغير ذوقه فيه مع السنين، وش السبب؟", en: "Each share a food or drink your taste for has changed over time, and why.")),
        "story-r4-t8-v1": (.init(ar: "أيامنا الأولى", en: "Our early days"), .init(ar: "كل واحد يحكي عن تفصيل من أول أيام زواجكم يبتسم إذا تذكره.", en: "Each share a detail from your early married days that makes you smile when you remember it.")),
        "story-r4-t8-v2": (.init(ar: "صورة في بالي", en: "A picture in my mind"), .init(ar: "كل واحد يوصف لحظة من حكايتكم كأنها صورة، حتى لو ما صورتوها وقتها.", en: "Describe a moment in your story as if it were a photo, even if you never took one.")),
        "story-r4-t8-v3": (.init(ar: "فرحة بسيطة", en: "A simple joy"), .init(ar: "كل واحد يذكر لحظة فرح عادية عشتوها سوا، ويحكي وش خلاها تفرق معه.", en: "Each recall an ordinary happy moment you shared and tell your partner why it mattered.")),
        "story-r4-t9-v1": (.init(ar: "مشوار نتذكره", en: "A memorable outing"), .init(ar: "سولفوا عن مشوار بسيط تتذكرونه سوا. وإذا ما قد كثرت طلعاتكم، احكوا عن وقت حلو بالبيت.", en: "Talk about a simple outing you remember. If you haven't been out much, share a lovely time at home.")),
        "story-r4-t9-v2": (.init(ar: "مكان في البال", en: "A place in mind"), .init(ar: "كل واحد يوصف مكان له معنى بحياته، ويحكي للثاني ليه صار مميز عنده.", en: "Describe a place that means something to you and tell your partner why it's special.")),
        "story-r4-t9-v3": (.init(ar: "أجمل تفصيل", en: "The best little detail"), .init(ar: "كل واحد يحكي عن تفصيل صغير استانس فيه في وقت قضيتوه سوا، بالبيت أو برا.", en: "Each share a small detail you enjoyed during time together, at home or out.")),
        "story-r4-t10-v1": (.init(ar: "هدية نتذكرها", en: "A memorable gift"), .init(ar: "كل واحد يتذكر هدية أو كلمة حلوة أخذها من الثاني، ويحكي وش معناها له.", en: "Recall a gift or kind word from your partner and share what it meant.")),
        "story-r4-t10-v2": (.init(ar: "مفاجأة حلوة", en: "A lovely surprise"), .init(ar: "سولفوا عن مرة صار فيها شي حلو بدون ترتيب. وإذا ما جا ببالكم موقف، احكوا عن شي بسيط يفاجئكم ويسعدكم.", en: "Talk about something nice that happened unexpectedly. If nothing comes to mind, share a small surprise that would make you happy.")),
        "story-r4-t10-v3": (.init(ar: "اللي يفرحني", en: "What brings me joy"), .init(ar: "كل واحد يحكي وش يخلي الهدية مميزة عنده، سواء كانت شي بسيط أو اهتمام.", en: "Each explain what makes a gift meaningful to you, whether it's something small or a thoughtful gesture.")),
        "story-r4-t11-v1": (.init(ar: "وقت لنا", en: "Time for us"), .init(ar: "كل واحد يقول وش وقت باليوم يحبه مع الثاني، ويحكي ليه هالوقت يفرق معه.", en: "Share a time of day you enjoy with your partner and why it matters.")),
        "story-r4-t11-v2": (.init(ar: "وقت بدون ترتيب", en: "Unplanned time"), .init(ar: "تذكروا وقت فضيتوا فيه لبعض بدون ترتيب. وش اللي خلاه حلو؟ وإذا ما تذكرون، سولفوا عن وقت تحبونه سوا.", en: "Recall some unplanned time together. What made it nice? If you can't remember, talk about time you enjoy together.")),
        "story-r4-t11-v3": (.init(ar: "عادة نحبها", en: "A habit we love"), .init(ar: "كل واحد يحكي عن عادة بسيطة بينكم يحب وجودها في يومه، وش معناها له؟", en: "Share a little habit you love having together and what it means to you.")),
        "story-r4-t12-v1": (.init(ar: "بعد يوم طويل", en: "After a long day"), .init(ar: "كل واحد يقول وش يساعده يروق بعد يوم طويل، ويحكي كيف يحب يشارك الثاني هالوقت.", en: "Each share what helps you unwind after a long day and how you like to share that time.")),
        "story-r4-t12-v2": (.init(ar: "هدوء أو سوالف", en: "Quiet or conversation"), .init(ar: "سولفوا عن الفرق بين وقت تحبون فيه الهدوء ووقت تحبون فيه السوالف، وكيف تعرفون اللي يناسبكم.", en: "Talk about when you enjoy quiet and when you enjoy conversation, and how you know what suits you.")),
        "story-r4-t12-v3": (.init(ar: "مساندة بسيطة", en: "A little support"), .init(ar: "كل واحد يذكر شغلة صغيرة ساعده فيها الثاني، أو نوع مساعدة يقدّره في يومه.", en: "Each share a small way your partner has helped you, or a kind of everyday support you appreciate.")),
        "story-r4-t13-v1": (.init(ar: "مزحة لها تاريخ", en: "An inside joke"), .init(ar: "إذا عندكم مزحة قديمة، سولفوا كيف بدأت. وإذا ما عندكم، كل واحد يحكي موقف خفيف من أيامكم.", en: "If you share an old joke, tell how it started. Otherwise, each recall a lighthearted moment together.")),
        "story-r4-t13-v2": (.init(ar: "ضحكة ما ننسى", en: "An unforgettable laugh"), .init(ar: "كل واحد يحكي موقف من حكايتكم للحين يضحك إذا تذكره. اسمعوا التفاصيل اللي تختلف بينكم.", en: "Each share a moment from your story that still makes you laugh. Enjoy the different details you remember.")),
        "story-r4-t13-v3": (.init(ar: "اسم له معنى", en: "A meaningful name"), .init(ar: "سولفوا عن اسم دلع أو كلمة خاصة بينكم، وإذا ما عندكم قولوا وش نوع الكلام اللي تحبونه من بعض.", en: "Talk about a nickname or phrase that's special to you. If you don't have one, share the kind of words you enjoy hearing.")),
        "story-r4-t14-v1": (.init(ar: "توقع تغيّر", en: "An expectation that changed"), .init(ar: "كل واحد يحكي عن توقع خفيف كان عنده عن الزواج وتغيّر مع الوقت، بدون لوم أو مقارنة.", en: "Share a light expectation you had about marriage that changed over time, without blame or comparisons.")),
        "story-r4-t14-v2": (.init(ar: "حلم كبر معنا", en: "A dream that grew"), .init(ar: "كل واحد يحكي عن حلم أو اهتمام تغير مع مراحل حياته، وش اللي صار يعنيه له الحين؟", en: "Each share a dream or interest that changed through life and what it means now.")),
        "story-r4-t14-v3": (.init(ar: "شي جديد فيني", en: "Something new about me"), .init(ar: "كل واحد يسولف عن شي جديد صار يعجبه مؤخرًا، ويحكي للثاني كيف اكتشفه.", en: "Each tell your partner about something new you've come to enjoy lately and how you discovered it."))
    ]

    private static let finalEditorialPrompts: [String: (Localized, Localized)] = [
        "afterhours-005": (.init(ar: "ضحكتك", en: "Your laugh"), .init(ar: "كل واحد يذكر للثاني شي في ضحكته يحبه، ويقول له متى يفرح بسماعها.", en: "Tell each other what you love about your partner's laugh and when you enjoy hearing it.")),
        "afterhours-009": (.init(ar: "بصوتك الطبيعي", en: "In your own voice"), .init(ar: "إذا ودكم، نادوا بعض باسمكم المحبب وخلّوا بعدها لحظة هدوء، بدون حاجة للرد.", en: "If you both like, use each other's favorite name and enjoy a quiet moment, with no need to reply.")),
        "afterhours-extra-010": (.init(ar: "ركن دافي", en: "A cozy corner"), .init(ar: "كل واحد يصف تفصيل يخلي جلستكم الحين أريح، واختاروا شي تقدرون تسوونه بدون تجهيز.", en: "Each describe a detail that would make your time together cozier and choose something you can do without preparation.")),
        "afterhours-012": (.init(ar: "قرب يناسبنا", en: "Closeness that suits us"), .init(ar: "إذا ودكم الاثنين، اختاروا حضن أو جلسة قريبة أو كلمة حلوة. عادي تغيّرون رأيكم بأي لحظة.", en: "If you both want, choose a hug, sitting close or a kind word. Either of you can change your mind anytime.")),
        "afterhours-extra-014": (.init(ar: "تفصيل جميل", en: "A beautiful detail"), .init(ar: "كل واحد يلاحظ تفصيل في الثاني يعجبه الحين، ويقوله له بكلام بسيط من عنده.", en: "Notice something you like about your partner right now and tell them in your own words.")),
        "afterhours-extra-016": (.init(ar: "أحب حضورك", en: "I love your presence"), .init(ar: "كل واحد يقول للثاني وش يضيف حضوره لهاللحظة، بدون تشبيهات أو مقارنات.", en: "Tell each other what your partner's presence brings to this moment, without comparisons.")),
        "afterhours-018": (.init(ar: "قبل ما تروح", en: "Before you go"), .init(ar: "تخيلوا إن واحد منكم بيطلع من البيت. قولوا لبعض كلمة وداع حلوة بطريقتكم، إذا ودكم.", en: "Imagine one of you is heading out. If you like, share a sweet goodbye in your own way.")),
        "afterhours-026": (.init(ar: "أفرح لك", en: "Happy for you"), .init(ar: "كل واحد يشارك شي فرحه مؤخرًا، والثاني يحتفل معه بكلمة يحب يسمعها، بدون نصائح.", en: "Share something that made you happy recently. Your partner celebrates with a kind word, without advice.")),
        "afterhours-031": (.init(ar: "رسالة بصوتي", en: "A message in my voice"), .init(ar: "كل واحد يقول للثاني رسالة قصيرة كأنها توصله بنص يوم زحمة: كلمة تخليه يبتسم.", en: "Each say a short message as if your partner heard it in the middle of a busy day: something that makes them smile.")),
        "afterhours-035": (.init(ar: "سكينة", en: "Quiet together"), .init(ar: "إذا ودكم، خذوا لحظة هادية بدون كلام. ما يلزم تفسرون شعوركم بعدها.", en: "If you both like, share a quiet moment without talking. No need to explain how you felt afterward.")),
        "afterhours-038": (.init(ar: "ذكرى هاللحظة", en: "Remember this moment"), .init(ar: "كل واحد يختار تفصيل حلو من جلستكم الحين ويقول للثاني: ودي أتذكر هالشي.", en: "Each pick a lovely detail from your time together now and tell your partner you'd like to remember it.")),
        "afterhours-056": (.init(ar: "آخر كلمة", en: "One final thought"), .init(ar: "كل واحد يتمنى للثاني شي حلو لباقي ليلته ويقوله له. بعدها خذوا راحتكم بدون أي التزام.", en: "Offer your partner a kind wish for the rest of their evening. Then enjoy your own time without obligations.")),
        "timed-extra-004": (.init(ar: "أوامر معكوسة", en: "Reverse commands"), .init(ar: "واحد يقول ثلاث أوامر بسيطة لليد مثل فوق وتحت. الثاني يسوي العكس. بدّلوا بعد ثلاث محاولات.", en: "One gives three simple hand directions such as up or down; the other does the opposite. Swap after three tries.")),
        "timed-extra-012": (.init(ar: "جملة ناقصة", en: "Missing word"), .init(ar: "واحد يبدأ جملة مضحكة ويوقف قبل آخر كلمة. الثاني يكملها بكلمة غير متوقعة. بدّلوا أربع مرات.", en: "Start a funny sentence and stop before the last word. Your partner supplies an unexpected word. Swap four times.")),
        "timed-extra-018": (.init(ar: "لقطة مجمدة", en: "Freeze frame"), .init(ar: "واحد يمثل مشهد بسيط ويثبت فجأة. الثاني يكمل المشهد بحركة من عنده. بدّلوا ثلاث مرات.", en: "One acts out a simple scene and freezes. The other continues it with a movement of their own. Swap three times.")),
        "timed-020": (.init(ar: "الحروف الثلاثة", en: "Three letters"), .init(ar: "اختاروا حرف. كل واحد يقول ثلاث كلمات تبدأ فيه، بدون تكرار كلمات الثاني. جربوا حرف ثاني.", en: "Pick a letter. Each say three words beginning with it, without repeating the other's words. Try another letter.")),
        "timed-022": (.init(ar: "كلام روبوت", en: "Robot talk"), .init(ar: "واحد يقول جملة عادية بصوت روبوت والثاني يرد بكلمتين بس. بدّلوا ثلاث مرات.", en: "One says an ordinary line in a robot voice, the other replies using just two words. Swap three times.")),
        "timed-031": (.init(ar: "حركة وتوقف", en: "Move and freeze"), .init(ar: "واحد يسوي حركة يد بسيطة ويقول «وقف» فجأة. الثاني يقلده ويتوقف بنفس اللحظة. بدّلوا ثلاث مرات.", en: "One makes a simple hand movement and suddenly says 'stop'. The other copies it and freezes at the same time. Swap three times.")),
        "timed-035": (.init(ar: "ترتيب الكلمات", en: "Word order"), .init(ar: "واحد يقول ثلاث كلمات مالها علاقة ببعض. الثاني يرتبها في جملة مفهومة ومضحكة. بدّلوا.", en: "One says three unrelated words. The other fits them into a coherent, funny sentence. Swap.")),
        "timed-038": (.init(ar: "ألوان بسرعة", en: "Quick colors"), .init(ar: "اختاروا لون. قولوا بالتناوب شي من هاللون ما قاله الثاني. سووا ست جولات بدون تكرار.", en: "Pick a color. Alternate naming something of that color that hasn't been said. Play six turns without repeats.")),
        "timed-046": (.init(ar: "تعليق من كلمة", en: "One-word commentary"), .init(ar: "واحد يوصف مشهد خيالي بكلمة والثاني يضيف كلمة، لين تكونون جملة كاملة وغريبة.", en: "One describes an imaginary scene with one word, then the other adds one. Build a complete, unusual sentence together.")),
        "mind-001": (.init(ar: "سالفة بيننا", en: "A story between us"), .init(ar: "إذا جلسنا نسولف بعد يوم طويل، وش غالبًا أبدأ فيه؟", en: "When we talk after a long day, what do I usually bring up first?")),
        "mind-extra-006": (.init(ar: "جلسة بيت", en: "A night in"), .init(ar: "لو بنقضي ساعة بالبيت سوا، وش غالبًا بجهز قبلها؟", en: "If we're spending an hour together at home, what am I most likely to get ready first?")),
        "mind-007": (.init(ar: "أول شي بالويكند", en: "Weekend first"), .init(ar: "لو صحينا يوم إجازة سوا، وش غالبًا أقترح أول شي؟", en: "When we wake up on a day off together, what do I tend to suggest first?")),
        "mind-extra-007": (.init(ar: "موقف يومي", en: "An everyday moment"), .init(ar: "لو تعطّل شي بالبيت فجأة، وش غالبًا ردة فعلي؟", en: "If something at home suddenly breaks, how do I usually react?")),
        "mind-extra-008": (.init(ar: "ترتيب المكان", en: "Setting up our space"), .init(ar: "لو بنغير شكل جلستنا، وش أول شي يلفت انتباهي؟", en: "If we change our seating area, what catches my attention first?")),
        "mind-009": (.init(ar: "وقت هادي", en: "Quiet time"), .init(ar: "إذا احتجت أروق شوي، وش غالبًا أختار؟", en: "When I need to unwind, what do I usually choose?")),
        "mind-extra-015": (.init(ar: "مزاجي إذا فرحت", en: "When I'm happy"), .init(ar: "إذا جاني خبر حلو وأنا معك، وش غالبًا أسوي؟", en: "If I get good news while I'm with you, what do I usually do?")),
        "mind-extra-017": (.init(ar: "شي أحتفظ فيه", en: "Something I'd keep"), .init(ar: "لو بنحتفظ بتذكار من يوم حلو سوا، وش غالبًا بختار؟", en: "If we keep a memento from a lovely day together, what would I pick?")),
        "mind-018": (.init(ar: "علمني", en: "Teach me"), .init(ar: "إذا بتعلمني شي جديد، وش الطريقة اللي تضبط معي أكثر؟", en: "If you're teaching me something new, which approach works best for me?")),
        "mind-019": (.init(ar: "فرحة إنجاز", en: "Celebrating a win"), .init(ar: "إذا خلصت شي كان شاغل بالي، وش ودي تسوي؟", en: "When I finish something that's been on my mind, what would I love you to do?")),
        "mind-031": (.init(ar: "سوالف السيارة", en: "Car conversations"), .init(ar: "إذا ركبنا السيارة سوا، وش أستمتع فيه أكثر؟", en: "When we're in the car together, what do I enjoy most?")),
        "mind-033": (.init(ar: "خطة اليوم", en: "Our day's plan"), .init(ar: "إذا فضينا فجأة بعد موعد تأجل، وش غالبًا بسوي؟", en: "If we suddenly have free time because an appointment was postponed, what would I do?")),
        "mind-043": (.init(ar: "إذا احتجت دعم", en: "When I need support"), .init(ar: "إذا قلت لك إني متضايق، وش الطريقة اللي غالبًا تريحني؟", en: "If I tell you I'm upset, what kind of support usually helps me?")),
        "mind-051": (.init(ar: "شي يضيع مني", en: "Things I misplace"), .init(ar: "إذا كنت أجهز للخروج، وش الغرض اللي غالبًا أشيك عليه مرتين؟", en: "When getting ready to leave, what am I most likely to double-check?")),
        "mind-053": (.init(ar: "اختيار العشاء", en: "Choosing dinner"), .init(ar: "إذا قلنا نطلب عشاء وإحنا محتارين، وش غالبًا أسوي؟", en: "When we can't decide what to order for dinner, what do I usually do?")),
        "mind-055": (.init(ar: "بداية يومي", en: "Starting my day"), .init(ar: "إذا عندي يوم مهم بكرة، وش غالبًا أسوي الليلة؟", en: "If I have an important day tomorrow, what am I likely to do tonight?"))
    ]
    private static let finalEditorialOptions: [String: [Localized]] = [
        "mind-001": [.init(ar: "موقف ضحكني", en: "Something that made me laugh"), .init(ar: "شي شغل بالي", en: "Something on my mind"), .init(ar: "شي ودي نسويه سوا", en: "Something I'd like us to do")],
        "mind-extra-006": [.init(ar: "سناك", en: "Snacks"), .init(ar: "إضاءة هادية", en: "Soft lighting"), .init(ar: "لعبة", en: "A game")],
        "mind-007": [.init(ar: "نفطر بالبيت", en: "Breakfast at home"), .init(ar: "نتمشى شوي", en: "Go for a little walk"), .init(ar: "نكمل نوم", en: "Sleep a little longer")],
        "mind-extra-007": [.init(ar: "أجرب أصلحه", en: "Try to fix it"), .init(ar: "أدور حل من أحد", en: "Look for someone's help"), .init(ar: "أضحك على التوقيت", en: "Laugh at the timing")],
        "mind-extra-008": [.init(ar: "ترتيب الأثاث", en: "Furniture arrangement"), .init(ar: "الإضاءة", en: "Lighting"), .init(ar: "الألوان", en: "Colors")],
        "mind-009": [.init(ar: "أجلس بمكاني بهدوء", en: "Sit quietly"), .init(ar: "أتمشى شوي", en: "Go for a walk"), .init(ar: "أشغل شي أسمعه", en: "Listen to something")],
        "mind-extra-015": [.init(ar: "أقول لك التفاصيل كلها", en: "Tell you all the details"), .init(ar: "أضحك من الفرحة", en: "Laugh with joy"), .init(ar: "أقترح نحتفل بشي بسيط", en: "Suggest a little celebration")],
        "mind-extra-017": [.init(ar: "صورة", en: "A photo"), .init(ar: "ورقة أو تذكرة", en: "A note or ticket"), .init(ar: "غرض صغير له سالفة", en: "A little object with a story")],
        "mind-018": [.init(ar: "توريني مرة وأنا أجرب", en: "Show me once, then let me try"), .init(ar: "نجرب خطوة خطوة", en: "Try it together step by step"), .init(ar: "أجرب لحالي وأسألك إذا احتجت", en: "Let me try alone and ask if needed")],
        "mind-019": [.init(ar: "تمدح جهدي", en: "Praise my effort"), .init(ar: "نحتفل بسناك", en: "Celebrate with a snack"), .init(ar: "تعطيني وقت أروق", en: "Give me time to unwind")],
        "mind-031": [.init(ar: "نسولف", en: "Talking"), .init(ar: "نسمع شي يعجبنا", en: "Listening to something we like"), .init(ar: "هدوء ونطالع الطريق", en: "Quietly watching the road")],
        "mind-033": [.init(ar: "أرتب شي بداله", en: "Arrange something else"), .init(ar: "أستغل الوقت بالراحة", en: "Use the time to rest"), .init(ar: "أقترح شي عفوي سوا", en: "Suggest something spontaneous together")],
        "mind-043": [.init(ar: "تسمعني بدون حلول", en: "Listen without offering solutions"), .init(ar: "نسولف عن حل سوا", en: "Talk through a solution together"), .init(ar: "تعطيني شوي مساحة", en: "Give me some space")],
        "mind-051": [.init(ar: "المفاتيح", en: "Keys"), .init(ar: "الجوال", en: "Phone"), .init(ar: "المحفظة", en: "Wallet")],
        "mind-053": [.init(ar: "أختار شي مجرب", en: "Pick something familiar"), .init(ar: "أدور مطعم جديد", en: "Look for a new restaurant"), .init(ar: "أخليك تختار", en: "Let you choose")],
        "mind-055": [.init(ar: "أجهز أغراضي", en: "Get my things ready"), .init(ar: "أنام بدري", en: "Go to bed early"), .init(ar: "أراجع خطتي", en: "Review my plan")]
    ]
    // Individually rewritten remaining flagged Story cards; preserve stage, access and role.
    private static let storyFinalEditorial: [String: (Localized, Localized)] = [
        "story-r1-t11-v2": (.init(ar: "وقتنا المفضل", en: "Our favorite time"), .init(ar: "وش وقت من يومنا تحب نقضيه سوا، حتى لو كان قصير؟ وش اللي يميّزه عندك؟", en: "What part of our day do you enjoy sharing, even if it's brief? What makes it special?")),
        "story-r1-t12-v1": (.init(ar: "يوم بدون استعجال", en: "An unhurried day"), .init(ar: "وش شي تحب تسويه على مهلك معي إذا ما ورانا شي؟", en: "What do you enjoy doing with me when neither of us is in a hurry?")),
        "story-r1-t14-v1": (.init(ar: "شي من أيامك", en: "Something from your past"), .init(ar: "وش نشاط كنت تحبه قبل ما نتعرف وودك تسولف لي عنه؟", en: "What activity did you enjoy before we met that you'd like to tell me about?")),
        "story-r1-t6-v1": (.init(ar: "مهارة تعجبني", en: "A skill I admire"), .init(ar: "وش مهارة عندي تعجبك، ولو كانت شغلة بسيطة بالبيت؟", en: "What skill of mine do you admire, even if it's an everyday thing at home?")),
        "story-r1-t6-v3": (.init(ar: "لحظة حماس", en: "A moment of excitement"), .init(ar: "وش آخر شي تحمست له وكنت ودك أشاركك فرحته؟", en: "What was the last thing you got excited about and wanted to share with me?")),
        "story-r2-t1-v2": (.init(ar: "أول صورة", en: "Our first picture"), .init(ar: "كل واحد يوصف لقطة يتذكرها من أول لقاء لكم. اسمعوا كيف كل واحد شافها بطريقته.", en: "Each describe a moment you remember from when you first met. Enjoy hearing how each of you saw it.")),
        "story-r2-t1-v3": (.init(ar: "صورة بدون كاميرا", en: "A picture without a camera"), .init(ar: "كل واحد يختار مشهد بسيط من يومكم العادي يستاهل صورة، ويقول ليه اختاره.", en: "Each choose an ordinary moment from your day that deserves a photo and say why.")),
        "story-r2-t10-v1": (.init(ar: "أغرب مشوار", en: "An unusual outing"), .init(ar: "كل واحد يحكي عن مشوار طلع غير اللي كان متوقعه. خلوها سالفة خفيفة من أيامكم.", en: "Each share a time an outing turned out differently from what you expected. Keep it light.")),
        "story-r2-t10-v2": (.init(ar: "مكان من طفولتنا", en: "A childhood place"), .init(ar: "كل واحد يوصف مكان كان يروح له وهو صغير، ويقول للثاني وش كان يحب يسوي هناك.", en: "Each describe a place you visited as a child and tell your partner what you loved doing there.")),
        "story-r2-t10-v3": (.init(ar: "شي ما أستغني عنه", en: "Something I always take"), .init(ar: "كل واحد يذكر غرض بسيط دايم ياخذه معه إذا طلع، ويقول وش سالفته.", en: "Each name a little thing you always take when going out and explain why.")),
        "story-r2-t11-v3": (.init(ar: "لون يومنا", en: "The color of our day"), .init(ar: "كل واحد يختار لون يشبه يومه اليوم، ويحكي موقف واحد خلاه يختار هاللون.", en: "Each pick a color that matches your day and share one moment behind your choice.")),
        "story-r2-t14-v2": (.init(ar: "تفاصيل الصورة", en: "Details of a picture"), .init(ar: "إذا تذكرون صورة قديمة لكم، كل واحد يحكي عن تفصيل ما يبان فيها. وإذا ما تذكرون، اختاروا ذكرى عادية.", en: "If you recall an old photo together, share a detail it doesn't show. Otherwise, pick an ordinary memory.")),
        "story-r2-t2-v1": (.init(ar: "شي أعرفه عنك", en: "Something I know about you"), .init(ar: "كل واحد يذكر شي يحبه الثاني وصار يعرفه مع الوقت، ويخليه يكمل السالفة.", en: "Each share something you've learned your partner loves, then let them finish the story.")),
        "story-r2-t2-v2": (.init(ar: "خبر حلو", en: "A little good news"), .init(ar: "كل واحد يشارك الثاني أحلى خبر بسيط صار معه مؤخرًا، حتى لو كان شي يومي.", en: "Each share a small piece of good news from recently, even if it's an everyday thing.")),
        "story-r2-t2-v3": (.init(ar: "سالفتي اليوم", en: "Today's story"), .init(ar: "كل واحد يختار تفصيل من يومه كان وده يحكيه للثاني، ويحكيه بطريقته.", en: "Each share a detail from your day that you wanted to tell your partner about.")),
        "story-r2-t6-v2": (.init(ar: "مذاق من زمان", en: "A taste from long ago"), .init(ar: "كل واحد يحكي عن أكلة كان يحبها وهو صغير، ووش يذكره فيها.", en: "Each tell your partner about a food you loved as a child and what it reminds you of.")),
        "story-r2-t7-v2": (.init(ar: "مكان أرتاح فيه", en: "A place to relax"), .init(ar: "كل واحد يوصف مكان يروق فيه، ويذكر تفصيل صغير يخليه يحبه.", en: "Describe a place where you feel at ease and one detail you love about it.")),
        "story-r2-t7-v3": (.init(ar: "غرض عزيز", en: "A cherished object"), .init(ar: "كل واحد يذكر غرض عادي صار له قيمة عنده، ويحكي للثاني ليه.", en: "Each name an ordinary object that became meaningful to you and explain why.")),
        "story-r2-t8-v2": (.init(ar: "أول قهوة", en: "Our early coffee"), .init(ar: "كل واحد يتذكر جلسة قهوة أو شاهي حلوة، سواء مع الثاني أو قبل ما يتعرفون.", en: "Recall a lovely coffee or tea break, together or before you met.")),
        "story-r3-t3-v1": (.init(ar: "تجربة تجمعنا", en: "An experience for two"), .init(ar: "من هالخيارات، وش أكثر تجربة تثير فضولكم؟ كل واحد يختار ويقول وش اللي جذبه فيها.", en: "Which of these experiences makes you most curious? Each choose one and share what draws you to it.")),
        "story-r3-t3-v2": (.init(ar: "تذكار من خيالنا", en: "An imagined keepsake"), .init(ar: "كل واحد يختار غرض من الخيارات، ويحكي وش ذكرى حلوة يتمنى يصير لها تذكار مثله.", en: "Each choose an object from the options and tell your partner about a lovely memory you'd like to make around it.")),
        "story-r3-t4-v1": (.init(ar: "هدية لها سالفة", en: "A gift with a story"), .init(ar: "وش هدية أو غرض بسيط يذكّرك بفترة حلوة بحياتك، حتى لو كان من قبل ما نتعرف؟", en: "What gift or little object reminds you of a happy time in your life, even before we met?")),
        "story-r3-t4-v2": (.init(ar: "اهتمام ما أنساه", en: "Thoughtfulness I remember"), .init(ar: "متى حسّيت إن أحد انتبه لشي تحبه وفاجأك فيه؟ وش خلا هالموقف يفرق معك؟", en: "When did someone notice something you love and surprise you with it? What made it meaningful?")),
        "story-r3-t4-v3": (.init(ar: "قيمة ما تنشرى", en: "Priceless meaning"), .init(ar: "وش لفتة بسيطة بيننا تعني لك أكثر من أي هدية غالية؟", en: "What little gesture between us means more to you than an expensive gift?")),
        "story-r5-t10-v2": (.init(ar: "كسرنا الروتين", en: "Breaking our routine"), .init(ar: "تذكروا مرة جربتوا شي غير معتاد سوا. كل واحد يحكي وش اكتشف عن نفسه في هالتجربة.", en: "Recall trying something different together. Each share what you learned about yourself through it.")),
        "story-r5-t13-v1": (.init(ar: "تفصيل ما نسيته", en: "A detail I remember"), .init(ar: "كل واحد يذكر تفصيل صغير من ذكرى مشتركة، ويترك للثاني مساحة يضيف اللي يتذكره.", en: "Each share one small detail from a shared memory and invite your partner to add what they remember.")),
        "story-r5-t14-v1": (.init(ar: "صفة تكبر بعيني", en: "Something I value more"), .init(ar: "كل واحد يذكر موقف خلاه يقدّر صفة في الثاني أكثر من قبل.", en: "Each describe a moment that made you appreciate a quality in your partner more than before.")),
        "story-r5-t14-v2": (.init(ar: "أتعلم منك", en: "Learning from you"), .init(ar: "كل واحد يقول للثاني شغلة تعلّمها منه، حتى لو كانت عادة يومية بسيطة.", en: "Tell each other something you've learned from your partner, even a small everyday habit.")),
        "story-r5-t14-v3": (.init(ar: "أثر موقف", en: "What stayed with me"), .init(ar: "كل واحد يحكي عن موقف حديث خلّاه ينتبه لقيمة وجود الثاني في حياته.", en: "Each share a recent moment that reminded you what your partner's presence means to you.")),
        "story-r5-t2-v1": (.init(ar: "مساندة ما نسيتها", en: "Support I remember"), .init(ar: "كل واحد يذكر مرة حس فيها إن الثاني وقف معه، ويقول له وش فرّق معه وقتها.", en: "Each recall a time you felt supported by your partner and explain what made a difference.")),
        "story-r5-t2-v2": (.init(ar: "اهتمام بدون كلام", en: "Care without words"), .init(ar: "كل واحد يذكر حركة بسيطة من الثاني حس فيها بالاهتمام، ويحكي وش معناها له.", en: "Each recall a little action that made you feel cared for and share what it meant.")),
        "story-r5-t2-v3": (.init(ar: "شي يخفف يومي", en: "Something that eases my day"), .init(ar: "كل واحد يشكر الثاني على شغلة يومية يقدّرها، حتى لو ما قد انتبه إنها تفرق معه.", en: "Thank your partner for an everyday thing you appreciate, even if they haven't realized it matters.")),
        "story-r5-t4-v1": (.init(ar: "سالفتي المفضلة", en: "A story I enjoy"), .init(ar: "كل واحد يسولف عن اهتمام يحبه. الثاني يسمع ويسأله سؤال من فضوله الحقيقي، بدون مقاطعة.", en: "Each talk about something you're interested in. Your partner listens and asks a genuine question without interrupting.")),
        "story-r5-t4-v3": (.init(ar: "حماسك يعجبني", en: "I love your enthusiasm"), .init(ar: "كل واحد يقول للثاني وش يعجبه في حماسه لشي يحبه، ويذكر مثال إذا جا بباله.", en: "Tell each other what you like about your partner's enthusiasm for something, with an example if one comes to mind.")),
        "story-r5-t6-v1": (.init(ar: "صفة ما تنشاف دايم", en: "An overlooked quality"), .init(ar: "كل واحد يذكر صفة حلوة يلاحظها في الثاني ويمكن الناس ما ينتبهون لها كثير.", en: "Each share a lovely quality you notice in your partner that others may overlook.")),
        "story-r5-t8-v2": (.init(ar: "سالفتنا من جهتين", en: "Our story from both sides"), .init(ar: "اختاروا ذكرى حلوة. كل واحد يحكي كيف عاشها من وجهة نظره، بدون ما تصححون تفاصيل بعض.", en: "Choose a happy memory. Each tell it from your own perspective, without correcting each other's details.")),
        "story-r6-t4-v1": (.init(ar: "شي يشغل بالي", en: "Something on my mind"), .init(ar: "وش نوع السوالف اللي تحب أسمعك فيها للنهاية بدون ما أستعجل بالحل؟", en: "What kind of thing do you like me to hear you out on without rushing to solve it?")),
        "story-r6-t4-v2": (.init(ar: "لحظة راحة", en: "A moment of relief"), .init(ar: "إذا كان يومك متعب، وش يساعدك تحس بالراحة من وجودي معك؟", en: "After a tiring day, what about my company helps you feel at ease?")),
        "story-r6-t4-v3": (.init(ar: "أحلى تفصيل بيومك", en: "The best detail of your day"), .init(ar: "وش شي صغير من يومك تحب تشاركني فيه حتى لو ما كان مهم عند أحد غيرنا؟", en: "What little detail from your day do you like sharing with me, even if nobody else would find it important?")),
        "story-r6-t5-v1": (.init(ar: "أشجعك بطريقتك", en: "Encouraging you your way"), .init(ar: "إذا بدأ عندك اهتمام جديد، وش نوع التشجيع اللي يساعدك تستمر فيه؟", en: "When you discover a new interest, what kind of encouragement helps you stick with it?")),
        "story-r6-t5-v2": (.init(ar: "نجرب بدون ضغط", en: "Trying without pressure"), .init(ar: "إذا جربنا شي جديد وما ضبط معنا، وش يخليك تضحك على التجربة وتكمل براحتك؟", en: "If something new doesn't go well, what helps you laugh it off and keep trying at your own pace?")),
        "story-r6-t6-v1": (.init(ar: "خطوة تهمك", en: "A step that matters"), .init(ar: "وش هدف صغير يشغلك هالفترة، وكيف تحب أسمع عنه بدون ما أضغط عليك؟", en: "What small goal is on your mind right now, and how would you like me to hear about it without adding pressure?")),
        "story-r6-t6-v2": (.init(ar: "فرحتك فرحتي", en: "Your joy is mine"), .init(ar: "إذا حققت شي مهم بالنسبة لك، وش طريقة الاحتفال اللي تحبها منّي؟", en: "When you achieve something meaningful, how would you like me to celebrate with you?")),
        "story-r6-t6-v3": (.init(ar: "مساحة للتجربة", en: "Room to explore"), .init(ar: "وش شي ودك تجرب تسويه بطريقتك، وتحب مني أعطيك فيه مساحة أو دعم إذا احتجته؟", en: "What would you like to try in your own way, with space or support from me if you need it?")),
        "story-r6-t7-v1": (.init(ar: "مساعدة على قدها", en: "The right amount of help"), .init(ar: "إذا تعلّمت شي جديد، وش العلامة اللي تقول لي إنك ودك أساعدك بدل ما أستعجل عليك؟", en: "When you're learning something, how can I tell you'd like help rather than rushing in?")),
        "story-r6-t9-v1": (.init(ar: "نرجع لبعض", en: "Finding our rhythm again"), .init(ar: "إذا صار كل واحد مشغول فترة، وش عادة صغيرة تحب ترجع بيننا أول ما نفضى؟", en: "After we've both been busy, what little habit would you love us to return to first?")),
        "story-r6-t9-v3": (.init(ar: "أبي أسمعك", en: "I'd like to hear you"), .init(ar: "وش موضوع تحب تعطيني فرصة أفهمه عنك أكثر هالفترة؟", en: "What would you love to give me a chance to understand better about you right now?")),
        "story-r7-t1-v1": (.init(ar: "أحلى رجعة", en: "A lovely return"), .init(ar: "وش اللي يخليك تحس إن البيت صار أريح لما نجتمع بعد يوم طويل؟", en: "What makes home feel more comfortable when we come together after a long day?")),
        "story-r7-t1-v2": (.init(ar: "أنتبه لحضورك", en: "Noticing your presence"), .init(ar: "متى تلاحظ إني مبسوط بوجودك حتى لو ما قلت لك شي؟", en: "When do you notice that I'm happy you're here even if I haven't said anything?")),
        "story-r7-t1-v3": (.init(ar: "بداية وقتنا", en: "The start of our time"), .init(ar: "وش عادة صغيرة بيننا تحبها لأنها تخلينا نحس إن هذا وقتنا إحنا؟", en: "What little habit helps you feel that this is time just for us?")),
        "story-r7-t12-v3": (.init(ar: "شي يخليني أبتسم", en: "Something that makes me smile"), .init(ar: "وش شي لاحظته فيّ مؤخرًا وحبيت تقوله لي بس ما لقيت فرصة؟", en: "What have you noticed about me recently that you liked but haven't had a chance to tell me?")),
        "story-r7-t2-v1": (.init(ar: "تقدير من غير مناسبة", en: "Appreciation for no occasion"), .init(ar: "وش شي في اهتمامي بنفسي أو بأسلوبي يعجبك حتى في أيامنا العادية؟", en: "What do you like about how I look after myself or carry myself, even on ordinary days?")),
        "story-r7-t2-v3": (.init(ar: "اهتمام واضح", en: "Feeling noticed"), .init(ar: "وش موقف بيننا حسّيت فيه إني حاضر معك فعلًا، ووش اللي خلاه مختلف؟", en: "When have you felt I was really present with you, and what made that moment different?")),
        "story-r7-t3-v3": (.init(ar: "جلسة تشبهنا", en: "A moment that feels like us"), .init(ar: "وش تفصيل في جلساتنا سوا يخليها مختلفة عن أي جلسة ثانية بالنسبة لك؟", en: "What detail makes spending time together feel different from any other time for you?")),
        "story-r7-t4-v1": (.init(ar: "شي آخذه معي", en: "Something I carry with me"), .init(ar: "وش من تفاصيل وقتنا سوا تظل ببالك حتى وإحنا مشغولين بعيد عن بعض؟", en: "What detail of our time together stays with you even when we're apart and busy?")),
        "story-r7-t4-v3": (.init(ar: "وقت كان حلو", en: "Time worth keeping"), .init(ar: "تذكر وقت كنت ودك يطول معنا. وش خلاه حلو بالنسبة لك؟", en: "Recall a time together you wished would last longer. What made it special?")),
        "story-r7-t5-v2": (.init(ar: "على طبيعتي معك", en: "Being myself with you"), .init(ar: "متى حسّيت إنك تقدر تتكلم معي بعفوية ومن غير ما تحسب كل كلمة؟", en: "When have you felt you could speak naturally with me without weighing every word?")),
        "story-r7-t7-v3": (.init(ar: "كلام من زمان", en: "Words from long ago"), .init(ar: "وش عبارة أو سالفة من بداياتنا للحين تبتسم إذا تذكرتها؟", en: "What phrase or story from our early days still makes you smile when you remember it?")),
        "story-r7-t8-v2": (.init(ar: "رائحة وذكرى", en: "A scent and a memory"), .init(ar: "وش ريحة أو طعم يذكّرك بوقت حلو من حكايتنا؟ سولف لي عنه.", en: "What scent or taste reminds you of a lovely time in our story? Tell me about it.")),
        "story-r7-t8-v3": (.init(ar: "صوت له معنى", en: "A meaningful sound"), .init(ar: "وش صوت من مكان أو موقف يذكّرك بمرحلة حلوة من حياتنا، حتى لو كان صوت المطر؟", en: "What sound from a place or moment reminds you of a happy chapter in our life, even the sound of rain?")),
        "story-r8-t12-v1": (.init(ar: "فصل من أيامنا", en: "A chapter of our days"), .init(ar: "كل واحد يذكر عادة أو تفصيل من بداياتكم ما عاد يصير كثير، ويحكي وش كان يحبه فيه.", en: "Each recall a habit or detail from your early days that happens less now and share what you loved about it.")),
        "story-r8-t12-v2": (.init(ar: "حكاية من زمان", en: "An old story"), .init(ar: "كل واحد يختار ذكرى ويحكي للثاني بداية الموقف، وبعدها يتركه يضيف اللي يتذكره.", en: "Each pick a memory, start telling it, then let your partner add what they remember.")),
        "story-r8-t7-v2": (.init(ar: "طعم البيت", en: "The taste of home"), .init(ar: "كل واحد يحكي عن طعم يحسسه بالبيت والراحة، ويقول كيف صار له هالمعنى.", en: "Share a taste that reminds you of home and comfort, and how it came to mean that to you.")),
        "story-r9-t1-v1": (.init(ar: "وقت أحبّه معك", en: "Time I love with you"), .init(ar: "قل لزوجتك عن وقت قضيته معها وحسّيت إنه كان مميز لك، وخلها تحكي كيف عاشته هي.", en: "Tell your wife about time together that felt special to you, then let her share how she experienced it.")),
        "story-r9-t10-v1": (.init(ar: "أثر وجودك", en: "The trace of your presence"), .init(ar: "وش تفصيل من حياتنا اليومية تلاحظ غيابه إذا ما كنا سوا؟", en: "What detail of our everyday life do you notice is missing when we're apart?")),
        "story-r9-t10-v2": (.init(ar: "رجعنا لبعض", en: "Together again"), .init(ar: "وش موقف بعد فترة انشغال حسّيت فيه إننا رجعنا قريبين من بعض؟", en: "After a busy stretch, what moment made you feel we were close again?")),
        "story-r9-t10-v3": (.init(ar: "شي ودّي أقوله", en: "Something I've wanted to say"), .init(ar: "وش شعور حلو تجاهنا ودك توصفه لي، حتى لو ما لقيت له الكلمات قبل؟", en: "What warm feeling about us would you like to describe to me, even if you haven't found the words before?")),
        "story-r9-t13-v1": (.init(ar: "اهتمام له أثر", en: "Care that stayed with me"), .init(ar: "وش اهتمام بسيط مني صار له معنى أكبر عندك مع الوقت؟", en: "What little way I care for you has come to mean more over time?")),
        "story-r9-t13-v3": (.init(ar: "شي يطمنّي", en: "Something reassuring"), .init(ar: "وش شي في علاقتنا تحب تتأكد إنه باقي معنا مع تغيّر الأيام؟", en: "What's something about our relationship you'd love us to keep as life changes?")),
        "story-r9-t14-v1": (.init(ar: "شي ما كنت منتبه له", en: "Something I missed before"), .init(ar: "وش جانب في شخصيتي صرت تعرفه وتقدّره أكثر مع الوقت؟", en: "What side of my personality have you come to understand and appreciate more over time?")),
        "story-r9-t14-v3": (.init(ar: "تفصيل تغيّر", en: "A detail that changed"), .init(ar: "وش شي فينا تغيّر للأحسن من يوم تعرفنا، ووش أثره عليك؟", en: "What has changed for the better between us since we met, and how has it affected you?")),
        "story-r9-t3-v1": (.init(ar: "مكان له قيمة", en: "A place with meaning"), .init(ar: "قل لزوجتك عن مكان تتمنى ترجعون له لأنه يذكّرك فيها، أو مكان ودك يصير له ذكرى بينكم.", en: "Tell your wife about a place you want to revisit because it reminds you of her, or somewhere you'd love to make a shared memory.")),
        "story-r9-t8-v1": (.init(ar: "فهمت ذوقك", en: "Knowing your taste"), .init(ar: "وش موقف بسيط حسّيت فيه إني انتبهت لذوقك من غير ما نحتاج نسولف عنه كثير؟", en: "When did a small moment show that I knew your taste without us needing to talk about it much?")),
        "story-r9-t8-v2": (.init(ar: "فرحة على ذوقك", en: "Joy in your own way"), .init(ar: "وش تفصيل بسيط يخلي الهدية أو المبادرة تحس إنها لك أنت بالذات؟", en: "What little detail makes a gift or gesture feel like it was meant especially for you?")),
        "story-r9-t8-v3": (.init(ar: "ودي أشاركك", en: "I want to share this"), .init(ar: "وش شي حلو في حياتك ودك أكون حاضر معك فيه أكثر، إذا ناسبك؟", en: "What's something lovely in your life you'd like me to be more present for, if that suits you?")),
        "story-r10-t1-v2": (.init(ar: "لحظة تعني لنا", en: "A meaningful moment"), .init(ar: "كل واحد يختار من الليلة موقف حس فيه إنه قريب من الثاني ويحكي وش خلاه كذا.", en: "Each recall a moment tonight when you felt close to your partner and explain what made it feel that way.")),
        "story-r10-t10-v2": (.init(ar: "بعد الزحمة", en: "After the rush"), .init(ar: "كل واحد يحكي عن يوم كان فيه مشغول لكن لقى وقت بسيط للثاني. وش أثر هالوقت عليه؟", en: "Recall a busy day when you still found a little time for your partner. What did it mean to you?")),
        "story-r10-t11-v2": (.init(ar: "هدوء نتذكره", en: "Quiet we remember"), .init(ar: "كل واحد يذكر لحظة هدوء عاشها مع الثاني وكانت مريحة، حتى لو ما صار فيها كلام كثير.", en: "Each recall a comfortable quiet moment with your partner, even if little was said.")),
        "story-r10-t12-v3": (.init(ar: "موقف غيّر نظرتي", en: "A moment that changed my view"), .init(ar: "كل واحد يذكر موقف خلّاه يفهم الثاني بطريقة جديدة، ويقول وش تغيّر عنده بعدها.", en: "Each recall a moment that helped you understand your partner differently and what changed afterward.")),
        "story-r10-t13-v1": (.init(ar: "من البدايات للحين", en: "From then to now"), .init(ar: "كل واحد يذكر شي حلو كان موجود بينكم من البداية وللحين تحبون وجوده.", en: "Each recall something lovely that has been part of your relationship from the start and still matters today.")),
        "story-r10-t13-v3": (.init(ar: "جوّ أيامنا", en: "The mood of our days"), .init(ar: "كل واحد يوصف جو مرحلة من حكايتكم بكلمتين، وبعدها يحكي موقف يوضح هالكلمتين.", en: "Describe the mood of a chapter in your story in two words, then share a memory that illustrates them.")),
        "story-r10-t14-v3": (.init(ar: "أثر الليلة", en: "What tonight means"), .init(ar: "كل واحد يذكر شي اكتشفه أو فهمه عن الثاني الليلة، ويقوله له بكلام بسيط.", en: "Each share something you've learned or understood about your partner tonight.")),
        "story-r10-t3-v3": (.init(ar: "رجعة لها معنى", en: "A meaningful return"), .init(ar: "تذكروا وقت رجعتوا فيه لبعض بعد انشغال. كل واحد يضيف تفصيل يحب يتذكره من هاللحظة.", en: "Recall a time you reunited after being busy. Each share one detail you'd love to remember.")),
        "story-r10-t4-v1": (.init(ar: "صوت من أيامنا", en: "A sound from our days"), .init(ar: "كل واحد يوصف صوت يذكّره بمرحلة من علاقتكم، ويحكي وش كانت هالمرحلة تعني له.", en: "Each describe a sound that reminds you of a chapter in your relationship and what that chapter meant.")),
        "story-r10-t4-v2": (.init(ar: "شي كان يجمعنا", en: "Something that brought us together"), .init(ar: "كل واحد يذكر نشاط بسيط كان يجمعكم، ويحكي وش اللي كان يعجبه فيه.", en: "Each recall a little activity that brought you together and share what you liked about it.")),
        "story-r10-t4-v3": (.init(ar: "عنوان لفترة", en: "A chapter title"), .init(ar: "كل واحد يختار عنوان لفترة حلوة من حياتكم، ويحكي للثاني ليه اختاره.", en: "Each choose a title for a happy chapter in your life and explain why.")),
        "story-r10-t6-v1": (.init(ar: "يوم نتذكره", en: "A day to remember"), .init(ar: "كل واحد يختار يوم من حكايتكم يتمنى لو يعيشه مرة ثانية، ويصف لحظة وحدة منه.", en: "Each pick a day in your story you'd love to relive and describe one moment from it.")),
        "story-r10-t6-v2": (.init(ar: "مكان في ذاكرتنا", en: "A place in our memory"), .init(ar: "كل واحد يوصف مكان له معنى في حكايتكم، ويترك للثاني يكمل تفصيل من ذاكرته.", en: "Each describe a place that means something in your story and let your partner add a detail from their memory.")),
        "story-r10-t6-v3": (.init(ar: "لحظة ما توقعناها", en: "An unexpected moment"), .init(ar: "كل واحد يحكي عن موقف حلو ما كان متوقع يصير بينكم، ولو كان شي بسيط جدًا.", en: "Each recall a lovely unexpected moment between you, even a very small one.")),
        "story-r10-t7-v2": (.init(ar: "راحة وأمان", en: "Comfort and safety"), .init(ar: "كل واحد يحكي عن مرة حس فيها بالراحة وهو يتكلم مع الثاني، ويقول وش ساعده.", en: "Each recall a time you felt comfortable talking to your partner and explain what helped.")),
        "story-r10-t8-v1": (.init(ar: "كلام ترك أثر", en: "Words that left a mark"), .init(ar: "كل واحد يذكر موقف قال فيه الثاني شي ظل عالق بباله، ويحكي أثره عليه.", en: "Each recall something your partner said that stayed with you and share its impact.")),
        "story-r10-t8-v2": (.init(ar: "وش تغيّر فينا", en: "How we've changed"), .init(ar: "كل واحد يحكي كيف تغيّرت طريقة كلامه مع الثاني من البدايات للحين.", en: "Each describe how the way you talk to each other has changed since your early days.")),
        "story-r10-t8-v3": (.init(ar: "شي فهمته مع الوقت", en: "Something I've learned over time"), .init(ar: "كل واحد يختار شي كان يفهمه عن الثاني بطريقة، وصار يفهمه أحسن مع السنين.", en: "Each share something about your partner you've come to understand better over time.")),
        "story-r11-t1-v1": (.init(ar: "حب له معنى", en: "Love that means something"), .init(ar: "وش معنى الحب عندك اليوم، وكيف اختلف عن اللي كنت تتخيله بالبداية؟", en: "What does love mean to you today, and how has it changed from what you imagined at first?")),
        "story-r11-t1-v2": (.init(ar: "اللي يقرّبنا", en: "What brings us closer"), .init(ar: "وش شي بيننا تحس إنه قرّبنا لبعض مع الوقت أكثر من غيره؟", en: "What's something that you feel has brought us closer over time more than anything else?")),
        "story-r11-t1-v3": (.init(ar: "كلام يخصنا", en: "Words that belong to us"), .init(ar: "وش سالفة أو عبارة خاصة بيننا تحس إنها تختصر جزء من حكايتنا؟", en: "What story or phrase of ours captures a little piece of our journey?")),
        "story-r11-t11-v2": (.init(ar: "أثر طيب", en: "A lasting kindness"), .init(ar: "وش شي سويته لك في وقت كنت مشغول فيه وحسّيت إن أثره استمر معك؟", en: "What did I do for you during a busy time that stayed with you afterward?")),
        "story-r11-t2-v1": (.init(ar: "ذكرى تبتسم لها", en: "A memory that makes you smile"), .init(ar: "وش تفصيل من أيامنا الأولى للحين يغيّر مزاجك للأحسن إذا تذكرته؟", en: "What detail from our early days still lifts your mood when you remember it?")),
        "story-r11-t3-v1": (.init(ar: "وقت احتجتني", en: "When you needed me"), .init(ar: "وش موقف حسّيت فيه إن وجودي جنبك كان مهم حتى لو ما احتجنا نسوي شي؟", en: "When did simply having me beside you matter, even if we didn't need to do anything?")),
        "story-r11-t3-v2": (.init(ar: "أفهم راحتك", en: "Understanding your comfort"), .init(ar: "وش شي تعلّمناه عن راحة بعض مع الوقت، وحاب يظل بيننا؟", en: "What have we learned about each other's comfort over time that you'd like us to keep?")),
        "story-r11-t4-v3": (.init(ar: "شي يفرّحني فيك", en: "Something I love about you"), .init(ar: "وش تصرف بسيط مني اليوم يذكّرك بشي حلو حبيته فيني من زمان؟", en: "What little thing I do today reminds you of something you loved about me early on?")),
        "story-r11-t5-v1": (.init(ar: "بيننا مع السنين", en: "Us over the years"), .init(ar: "وش صفة في علاقتنا تتمنى تظل واضحة حتى مع زحمة السنين؟", en: "What quality in our relationship do you hope remains clear even as the years get busy?")),
        "story-r11-t6-v1": (.init(ar: "نفهم بعض", en: "Understanding each other"), .init(ar: "وش شي تعلمناه عن طريقة أخذ كل واحد منا مساحته بدون ما نفقد قربنا؟", en: "What have we learned about giving each other space without losing our closeness?")),
        "story-r11-t6-v2": (.init(ar: "على راحتنا دايم", en: "Always at our pace"), .init(ar: "وش طريقة بيننا تحبها لأنها تخلي كل واحد يقدر يقول اللي يناسبه بكل راحة؟", en: "What way of relating helps both of us say what suits us comfortably?")),
        "story-r11-t6-v3": (.init(ar: "نغيّر بطريقتنا", en: "Adapting together"), .init(ar: "وش موقف عدّلنا فيه فكرة سوا عشان تناسبنا الاثنين، ووش تعلمت منه؟", en: "When have we adapted an idea so it worked for both of us, and what did you learn?")),
        "story-r11-t7-v1": (.init(ar: "شي نتطلع له", en: "Something to look forward to"), .init(ar: "وش شي بسيط تتمنى يزيد في حكايتنا الجاية، بدون ما يحتاج يكون خطة؟", en: "What little thing do you hope to see more of in our next chapter, without needing to make a plan?")),
        "story-r11-t7-v2": (.init(ar: "تفصيل يخصك", en: "A detail that feels like you"), .init(ar: "وش شي في شخصيتك تحس إني صرت أفهم أهميته لك أكثر مع الوقت؟", en: "What part of your personality do you feel I've come to understand better over time?")),
        "story-r11-t7-v3": (.init(ar: "حلمنا الجاي", en: "Our next dream"), .init(ar: "وش نوع الذكريات اللي ودك نصنع منها أكثر في السنين الجاية؟", en: "What kind of memories would you love us to make more of in the coming years?")),
        "story-r11-t8-v1": (.init(ar: "وجودنا بعد غيبة", en: "Being together after time apart"), .init(ar: "وش أكثر شي تحس بقيمته في حياتنا لما نكون مشغولين عن بعض فترة؟", en: "What do you value most in our life when we've been busy apart for a while?")),
        "story-r11-t8-v2": (.init(ar: "بيت له معنى", en: "A home with meaning"), .init(ar: "وش شي يخليك تحس إن لنا مكان نرتاح فيه سوا، مهما كان شكل المكان؟", en: "What makes you feel we have a place to be at ease together, whatever that place looks like?")),
        "story-r11-t8-v3": (.init(ar: "أثر الوقت", en: "What time has taught us"), .init(ar: "وش شي تعلمته عن علاقتنا من مرور الوقت وما كنت تتوقعه؟", en: "What has time taught you about our relationship that you didn't expect?")),
        "story-r12-t1-v1": (.init(ar: "أحلى اكتشاف", en: "Our favorite discovery"), .init(ar: "كل واحد يختار شي جديد عرفه عن الثاني الليلة ويقوله له بجملة وحدة.", en: "Each pick one new thing you learned about your partner tonight and share it in a single sentence.")),
        "story-r12-t1-v2": (.init(ar: "سالفة تستاهل", en: "A story worth keeping"), .init(ar: "كل واحد يختار سالفة من الليلة استانس وهو يسمعها، ويقول ليه علقت بباله.", en: "Each pick a story you enjoyed hearing tonight and say why it stayed with you.")),
        "story-r12-t1-v3": (.init(ar: "أحلى لحظة", en: "Our favorite moment"), .init(ar: "كل واحد يذكر لحظة مختلفة من اللعب الليلة ويقول وش اللي حلاها عنده.", en: "Each recall a different moment from tonight's game and what made it special.")),
        "story-r12-t10-v1": (.init(ar: "فصل جديد", en: "A new chapter"), .init(ar: "كل واحد يكمل جملة: «في حكايتنا الجاية أتمنى…» بدون وعود أو اتفاقات.", en: "Each finish: 'In our next chapter, I hope…' No promises or commitments needed.")),
        "story-r12-t10-v3": (.init(ar: "لو أوصفنا", en: "If I described us"), .init(ar: "كل واحد يختار ثلاث كلمات تصف حكايتكم لحد اليوم، ويقول وش أقرب كلمة لقلبه.", en: "Each choose three words describing your story so far and share which is closest to your heart.")),
        "story-r12-t11-v1": (.init(ar: "من الليلة لنا", en: "Something from tonight"), .init(ar: "كل واحد يقول شي واحد تعلمه عن نفسه من سوالفكم الليلة.", en: "Each share one thing you learned about yourself from tonight's conversations.")),
        "story-r12-t12-v2": (.init(ar: "شي ما أنساه", en: "Something I won't forget"), .init(ar: "كل واحد يقول للثاني وش تفصيل من حكايتكم اليوم يستاهل يبقى في الذاكرة.", en: "Tell each other which detail from your story today is worth remembering.")),
        "story-r12-t13-v2": (.init(ar: "أمنية بدون وعد", en: "A wish without a promise"), .init(ar: "كل واحد يشارك أمنية بسيطة لحكايتكم الجاية. اسمعوا بعض من غير ما يلزمكم تحققونها.", en: "Each share a little wish for your next chapter. Listen without committing to make it happen.")),
        "story-r12-t14-v2": (.init(ar: "كلمة تلخصنا", en: "A word that sums us up"), .init(ar: "كل واحد يختار كلمة توصف إحساسه تجاه حكايتكم الحين، ويقول للثاني ليه اختارها.", en: "Each choose a word describing how you feel about your story now and explain why.")),
        "story-r12-t2-v1": (.init(ar: "شي أعتز فيه", en: "Something I'm proud of"), .init(ar: "كل واحد يذكر شي مرّيتوا فيه سوا ويعتز إنكم عشتوه بطريقتكم.", en: "Each recall something you've been through together and feel proud to have experienced in your own way.")),
        "story-r12-t2-v3": (.init(ar: "صفحة ما نطويها", en: "A page worth keeping"), .init(ar: "كل واحد يذكر مرحلة من حياتكم ودّه يحتفظ بأحلى تفاصيلها، ويحكي واحد منها.", en: "Each name a chapter of your life whose best details you'd love to keep, and share one.")),
        "story-r12-t4-v1": (.init(ar: "وش بقي معي", en: "What stayed with me"), .init(ar: "كل واحد يقول للثاني شي من كلامه الليلة خلّاه يفهمه أكثر.", en: "Tell each other something you heard tonight that helped you understand your partner better.")),
        "story-r12-t4-v2": (.init(ar: "حكاية من جهتين", en: "Two sides of our story"), .init(ar: "اختاروا ذكرى تكلمتوا عنها الليلة، وكل واحد يضيف تفصيل مختلف ما قاله بالبداية.", en: "Pick a memory you discussed tonight and each add a different detail you hadn't mentioned before.")),
        "story-r12-t4-v3": (.init(ar: "شي يخلينا إحنا", en: "What makes us us"), .init(ar: "كل واحد يذكر عادة أو تفصيل صغير يميز حكايتكم عن أي حكاية ثانية بالنسبة له.", en: "Each share a small habit or detail that makes your story unique to you.")),
        "story-r12-t5-v3": (.init(ar: "سالفة نحتفظ فيها", en: "A story to keep"), .init(ar: "كل واحد يختار موضوع من الليلة ودّه يظل قريب منه، بدون تحديد موعد أو التزام.", en: "Each choose a topic from tonight you'd love to hold on to, without scheduling or committing to anything.")),
        "story-r12-t7-v3": (.init(ar: "نختمها بكلمة", en: "Closing with a word"), .init(ar: "كل واحد يختار كلمة يشوف إنها تناسب نهاية هالفصل من حكايتكم ويقولها للثاني.", en: "Each pick a word that feels right for the end of this chapter in your story and say it to your partner.")),
        "story-r12-t8-v2": (.init(ar: "شي نبي يبقى", en: "Something we'd love to keep"), .init(ar: "كل واحد يذكر شي موجود في علاقتكم الحين ويتمنى يظل معكم، بدون تحويله لوعد.", en: "Each name something in your relationship now that you'd love to keep, without turning it into a promise."))
    ]

    private static let storyIdentityPolish: [String: (Localized, Localized)] = [
        "story-r2-t1-v1": (.init(ar: "وجهة نظر", en: "Two perspectives"), .init(ar: "كل واحد يحكي تفصيل من بداية تعارفكم خلى الثاني يلفت نظره. استانسوا باختلاف التفاصيل.", en: "Each share a detail that drew your attention to your partner when you first met. Enjoy the different perspectives.")),
        "story-r2-t3-v1": (.init(ar: "طلب من زمان", en: "An order from long ago"), .init(ar: "كل واحد يتذكر طلب قهوة أو مشروب كان يحبه زمان، ويقول وش تغيّر بذوقه من وقتها.", en: "Recall a coffee or drink order you used to love and tell your partner how your taste has changed.")),
        "story-r2-t3-v2": (.init(ar: "أيام الإجازة", en: "Days off"), .init(ar: "كل واحد يحكي عن أجمل شي كان يسويه في الإجازة وهو صغير.", en: "Tell your partner what you loved doing on days off as a child.")),
        "story-r2-t3-v3": (.init(ar: "ثلاث تفاصيل", en: "Three details"), .init(ar: "كل واحد يذكر ثلاث تفاصيل يحبها من يومكم العادي مع بعض، ويختار وحدة يحكي سالفتها.", en: "Each name three details you enjoy in your everyday life together and tell the story of one.")),
        "story-r2-t4-v1": (.init(ar: "طلعة عفوية", en: "A spontaneous outing"), .init(ar: "كل واحد يحكي عن مشوار ما كان مخطط له وطلع حلو، أو وقت عفوي بالبيت.", en: "Each share an unplanned outing that turned out lovely, or a spontaneous moment at home.")),
        "story-r2-t4-v2": (.init(ar: "طبخة لها سالفة", en: "A dish with a story"), .init(ar: "كل واحد يحكي عن تجربة طبخ طريفة صارت له، حتى لو قبل الزواج.", en: "Share a funny cooking experience, even one from before you married.")),
        "story-r2-t4-v3": (.init(ar: "يوم تغيّرت خطته", en: "When plans changed"), .init(ar: "كل واحد يتذكر يوم تغيّرت خطته فجأة، ويحكي عن الشي الحلو اللي صار بسببه.", en: "Recall a day when plans changed unexpectedly and share something good that came of it.")),
        "story-r2-t5-v1": (.init(ar: "أول سلام", en: "Our first hello"), .init(ar: "كل واحد يحكي عن أول انطباع يتذكره من لقائكم الأول، على كيفه وبدون تصحيح من الثاني.", en: "Each share a first impression you remember from when you met, without correcting each other's memory.")),
        "story-r2-t5-v2": (.init(ar: "أول اتصال", en: "Our first call"), .init(ar: "إذا تذكرون أول مكالمة بينكم، احكوا عن تفصيل منها. وإذا لا، قولوا وش تحبون في سوالفكم اليوم.", en: "If you recall your first phone call, share a detail. Otherwise, talk about what you enjoy about your conversations now.")),
        "story-r2-t5-v3": (.init(ar: "ضحكة من البدايات", en: "A laugh from our early days"), .init(ar: "إذا ودكم، سولفوا عن موقف خفيف من البدايات كنتوا تضحكون عليه، بدون إحراج أحد.", en: "If you like, share a lighthearted moment from your early days without embarrassing either person.")),
        "story-r2-t9-v1": (.init(ar: "شي حمسني", en: "Something that excited me"), .init(ar: "كل واحد يحكي عن مكان أو نشاط تحمس له أول مرة، ويقول ليه كان مميز.", en: "Share a place or activity you were excited about the first time and why it felt special.")),
        "story-r2-t9-v2": (.init(ar: "طلعة على ذوقنا", en: "An outing our way"), .init(ar: "كل واحد يوصف نوع المشوار اللي يستانس فيه ويذكر شي يخليه أحلى مع الثاني.", en: "Describe the kind of outing you enjoy and one detail that makes it better with your partner.")),
        "story-r2-t9-v3": (.init(ar: "عبارة تذكّرنا", en: "A phrase that reminds us"), .init(ar: "كل واحد يذكر عبارة عادية يسمعها من الثاني ويحبها، ويحكي وش معناها له.", en: "Recall an ordinary phrase you love hearing from your partner and what it means to you.")),
        "story-r2-t12-v1": (.init(ar: "صوت من الطفولة", en: "A childhood sound"), .init(ar: "كل واحد يذكر صوت كان يسمعه كثير وهو صغير، ويحكي للثاني وش يذكّره فيه.", en: "Each recall a sound you often heard as a child and tell your partner what it reminds you of.")),
        "story-r2-t12-v2": (.init(ar: "أول فرحة", en: "An early joy"), .init(ar: "كل واحد يحكي عن خبر حلو وصله زمان وكيف كانت ردة فعله وقتها.", en: "Each share a piece of happy news from the past and how you reacted to it.")),
        "story-r2-t12-v3": (.init(ar: "إنجاز صغير", en: "A small achievement"), .init(ar: "كل واحد يذكر شي بسيط أنجزه هالأسبوع ويحب الثاني يعرف عنه.", en: "Each share a small thing you accomplished this week that you'd like your partner to know about.")),
        "story-r2-t13-v1": (.init(ar: "من أول طلعاتنا", en: "Our early outings"), .init(ar: "كل واحد يذكر تفصيل من تجهيزكم لطلعة بالبدايات، أو من مشوار عادي تحبونه الحين.", en: "Share a detail from getting ready for an early outing, or from an ordinary trip you enjoy now.")),
        "story-r2-t13-v3": (.init(ar: "وش كنت أتمنى أعرف", en: "What I wondered about"), .init(ar: "كل واحد يحكي عن شي كان عنده فضول يعرفه عن الثاني بالبداية، ويقول وش اكتشف مع الوقت.", en: "Share something you were curious about when you first met and what you learned over time.")),
        "story-r8-t3-v1": (.init(ar: "فطور يجمعنا", en: "Breakfast together"), .init(ar: "كل واحد يحكي عن فطور يذكره بوقت حلو من حياته، ويختار تفصيل يحب يشاركه مع الثاني.", en: "Each describe a breakfast that reminds you of a happy time and one detail you'd love to share.")),
        "story-r8-t5-v3": (.init(ar: "طعم يحبه القلب", en: "A taste I love"), .init(ar: "كل واحد يوصف طعم يحبه ويقول متى صار له هالطعم معنى خاص.", en: "Describe a flavor you love and when it became especially meaningful to you.")),
        "story-r8-t13-v2": (.init(ar: "شي تعلمناه", en: "Something we learned"), .init(ar: "كل واحد يحكي عن شي تعلمه من تجربة جديدة سوا، وإذا ما فيه موقف، قولوا شي ودكم تعرفون عنه أكثر.", en: "Share something you learned from trying something together; if nothing comes to mind, share something you're curious to learn.")),
        "story-r8-t11-v3": (.init(ar: "موعد له ذكرى", en: "A date to remember"), .init(ar: "كل واحد يوصف وقت حلو قضيتموه سوا حتى لو بالبيت، ويقول وش خلاه مميز عنده.", en: "Describe a lovely time you shared, even at home, and what made it special."))
    ]

    private static func applyFinalEditorial(_ original: LibraryCard) -> LibraryCard {
        guard let edit = storyIdentityPolish[original.id] ?? storyFinalEditorial[original.id] ?? finalEditorialPrompts[original.id] else { return original }
        var card = original
        card.title = edit.0
        card.text = edit.1
        if let labels = finalEditorialOptions[card.id], var options = card.options, options.count == labels.count {
            for index in options.indices { options[index].label = labels[index] }
            card.options = options
        }
        if card.game == "timed" {
            card.tags.removeAll { ["acting", "invention", "conversation"].contains($0) }
            card.tags.append(["timed-extra-004", "timed-extra-018", "timed-022", "timed-031"].contains(card.id) ? "acting" : "invention")
        }
        return card
    }

    private static func applyExperienceIdentity(_ original: LibraryCard) -> LibraryCard {
        var card = original
        if let edit = storyConversationEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
        }
        if let edit = challengeIdentityEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
            card.tags.removeAll { ["acting", "invention", "conversation"].contains($0) }
            card.tags.append(edit.2)
        }
        if let edit = eveningIdentityEdits[card.id] {
            card.title = edit.0
            card.text = edit.1
            // Spoken activities do not add a physical-consent gate. Preserve any existing gate.
            let alreadyRequiresConsent = requiresConsent(card)
            card.kind = "action"
            card.role = "together"
            if !alreadyRequiresConsent && !card.tags.contains("spoken") { card.tags.append("spoken") }
        }
        return card
    }

    static func library(bundle: Bundle = .main) throws -> [LibraryCard] {
        guard let url = bundle.url(forResource: "library", withExtension: "json") else {
            throw CocoaError(.fileNoSuchFile)
        }
        return try library(data: Data(contentsOf: url))
    }

    // Shared decoding path lets an offline editorial audit inspect the exact native library.
    static func library(data: Data) throws -> [LibraryCard] {
        let cards = try JSONDecoder().decode([LibraryCard].self, from: data)
        guard cards.count >= 1_000, Set(cards.map(\.id)).count == cards.count else {
            throw CocoaError(.fileReadCorruptFile)
        }
        let expanded = (cards.map(editedCard) + additionalCards.map(polishArabic)).map(applyCardReview).map(applyExperienceIdentity).map(applyFinalEditorial)
        guard Set(expanded.map(\.id)).count == expanded.count else { throw CocoaError(.fileReadCorruptFile) }
        return expanded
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

    // Historical web-catalog parity only; not an iOS entitlement.
    static func legacyWebPreviewCard(_ card: LibraryCard) -> Bool {
        switch card.game {
        case "story": return !card.premium && card.stage == 1
        case "mind", "timed", "afterhours": return previewIDs.contains(card.id) || additionalCards.contains { $0.id == card.id && !$0.premium }
        default: return !card.premium && card.game == "unspoken"
        }
    }

    static func requiresConsent(_ card: LibraryCard?) -> Bool {
        guard let card, card.kind == "action" else { return false }
        if card.game == "afterhours" && card.tags.contains("spoken") { return false }
        return card.game == "afterhours" || (card.game == "story" && card.stage >= 4) ||
            (card.game == "timed" && ["timed-018", "timed-032", "timed-033", "timed-053"].contains(card.id))
    }

    static func canResume(_ session: NativeSession) -> Bool {
        NativeGame.activeGames.contains(session.game)
    }

    static func dailySession(settings: PlayerSettings, library: [LibraryCard], date: Date = Date()) -> NativeSession? {
        let day = DailyInvitation.day(at: date)
        let rotation: [NativeGame] = [.timed, .mind, .story, .afterhours]
        for offset in 0..<rotation.count {
            let game = rotation[((day % rotation.count + rotation.count) % rotation.count + offset) % rotation.count]
            var eligible = library.filter {
                $0.game == game.rawValue &&
                ($0.age == 0 || $0.age == settings.relationshipAge) &&
                $0.stage <= settings.effectiveLevel && !$0.tags.contains(where: settings.excludedTags.contains)
            }.sorted { $0.id < $1.id }
            if game == .timed {
                let playful = eligible.filter { $0.stage == 1 }
                if !playful.isEmpty { eligible = playful }
            }
            guard !eligible.isEmpty else { continue }
            // Advance one position per four-day rotation, rather than stepping by four.
            let cycle = Int(floor(Double(day) / Double(rotation.count)))
            let pick = ((cycle % eligible.count) + eligible.count) % eligible.count
            var session = NativeSession(game: game, settings: settings, cards: [eligible[pick]])
            // Daily challenge is one fixed prompt.
            session.reserve = [eligible[pick]]
            session.dailyKey = DailyInvitation.key(at: date)
            return session
        }
        return nil
    }

    // Story variants belong to the same editorial idea, even when their words differ.
    // These pairs are editorially authored, not generated from the couple's answers.
    private static let storyLinks: [String: (String, Localized)] = [
        "story-r1-t1-v1": ("story-r2-t2-v3", .init(ar: "من المزح إلى سوالف يومكم، خلّوا كل واحد يحكي شي من عنده.", en: "From a playful start to your day: share something of your own.")),
        "story-r1-t2-v1": ("story-r2-t1-v1", .init(ar: "من النظرة إلى أول انطباع، تذكروا البدايات.", en: "From a look to a first impression: remember the beginning.")),
        "story-r1-t3-v1": ("story-r2-t2-v1", .init(ar: "من الجائزة إلى التفاصيل اللي تعرفونها عن بعض.", en: "From the award to things you have learned about each other.")),
        "story-r1-t1-v3": ("story-r2-t2-v1", .init(ar: "بعد اسم فريقكم، سولفوا عن شي يجمعكم أو تعرفونه عن بعض.", en: "After naming your team, share something you know about each other.")),
        "story-r1-t4-v1": ("story-r2-t3-v1", .init(ar: "من الإشارات إلى تفاصيل ذوقكم اللي تغيّرت مع الوقت.", en: "From gestures to the little tastes that have changed over time.")),
        "story-r1-t4-v2": ("story-r2-t2-v2", .init(ar: "ومن فكرة البرنامج، خلوا كل واحد يحكي خبر حلو من يومه.", en: "From a show idea to a little piece of good news.")),
        "story-r3-t2-v1": ("story-r4-t11-v1", .init(ar: "عرفتوا وش يخلي الوقت لكم؛ الحين سولفوا عن الوقت اللي تحبونه سوا.", en: "You explored what makes time feel shared; now talk about the time you enjoy together.")),
        "story-r3-t1-v1": ("story-r4-t3-v1", .init(ar: "من المشاوير إلى الأماكن اللي تروقون فيها.", en: "From outings to the places where you unwind.")),
        "story-r6-t2-v1": ("story-r5-t2-v1", .init(ar: "الحين خلوا التقدير يصير موقفًا حقيقيًا تتذكرونه.", en: "Now bring that appreciation to life with a real memory.")),
        "story-r9-t4-v1": ("story-r10-t3-v1", .init(ar: "حوّلوا الكلام إلى طريقة استقبال تعجبكم الاثنين.", en: "Turn those words into a welcome you both enjoy.")),
        "story-r11-t1-v1": ("story-r12-t3-v1", .init(ar: "من معنى الحب عندكم إلى الكلام اللي تحبونه من بعض.", en: "From what love means to the words you like to hear from each other.")),
        "story-r6-t5-v1": ("story-r5-t10-v1", .init(ar: "من التشجيع إلى ذكرى تجربة جديدة عشتوها.", en: "From encouragement to a memory of trying something new.")),
        "story-r6-t2-v2": ("story-r5-t5-v3", .init(ar: "من موقف حسّيتوا فيه إنكم مسموعين، خلّونا ننتبه لطريقة سماع بعض.", en: "From a moment of feeling heard, notice how you each listen.")),
        "story-r9-t2-v2": ("story-r10-t7-v3", .init(ar: "بعد فكرة الإشارة، قولوا لبعض وش لفتة حنان تحبونها.", en: "After talking about a signal for time together, share a caring gesture you each enjoy.")),
        "story-r11-t6-v3": ("story-r12-t9-v2", .init(ar: "خلّوا راحتكم واختياركم يمتد حتى بعد اللعبة.", en: "Keep that same freedom of choice after the game ends.")),
        "story-r11-t2-v2": ("story-r12-t4-v2", .init(ar: "عرفتوا وش يوصل الشوق؛ الحين اسألوا بعض وش يناسب هاللحظة.", en: "You’ve talked about what makes you feel missed; now ask what feels right in this moment."))
    ]

    static func linkNextRound(_ session: inout NativeSession, previous: LibraryCard, history: [String]) {
        guard session.game == .story, session.dailyKey == nil, session.weeklyKey == nil,
              let current = session.card, current.game == "story", previous.game == "story", let link = storyLinks[previous.id],
              let linked = session.reserve?.first(where: { $0.id == link.0 }),
              linked.stage == current.stage, linked.kind == current.kind,
              ["together", "either"].contains(linked.role),
              !history.suffix(20).contains(linked.id),
              !session.cards.enumerated().contains(where: { $0.offset != session.index && ideaFamily($0.element) == ideaFamily(linked) }) else { return }
        session.cards[session.index] = linked
        session.roundBridge = link.1
    }

    static func weeklySession(settings: PlayerSettings, library: [LibraryCard], history: [String], date: Date = Date()) -> NativeSession? {
        var short = settings
        short.rounds = 3
        let rotation: [NativeGame] = [.timed, .mind, .story, .afterhours, .story]
        let index = WeeklyInvitation.index(at: date)
        for offset in 0..<rotation.count {
            let game = rotation[(index + offset) % rotation.count]
            // A short session within the user's chosen ceiling.
            if var session = makeSession(game: game, settings: short, library: library, history: history) {
                session.weeklyKey = WeeklyInvitation.key(at: date)
                return session
            }
        }
        return nil
    }

    // Curated concept groups across the four games; not a claim of complete semantic coverage.
    private static let reviewedConcepts: [String: String] = {
        let groups: [(String, [String])] = [
            ("funny-faces", ["story-r2-t1-v1", "story-r2-t1-v2", "story-r2-t1-v3", "timed-007"]),
            ("partner-food", ["story-r4-t1-v1", "story-r8-t3-v3", "story-r2-t8-v1", "mind-053"]),
            ("quiet-ritual", ["story-r1-t8-v2", "story-r8-t1-v1", "afterhours-037", "mind-027"]),
            ("comfort-place", ["story-r4-t3-v1", "mind-002", "mind-009"]),
            ("love-line", ["story-r12-t3-v1", "afterhours-005", "afterhours-018", "afterhours-031"]),
            ("little-thanks", ["story-r5-t2-v1", "afterhours-004", "afterhours-extra-002", "timed-010"]),
            ("daily-mood", ["mind-extra-016", "timed-011", "timed-041"]),
            ("remembered-outing", ["story-r3-t7-v1", "story-r3-t9-v1", "mind-037", "mind-extra-017"]),
            ("funny-story", ["timed-004", "timed-042", "mind-006"]),
            ("fictional-outing", ["timed-001", "timed-008", "timed-002", "timed-026"]),
            ("shared-greeting", ["story-r2-t6-v1", "story-r10-t3-v1", "mind-024"]),
            ("nicknames", ["story-r2-t6-v3", "afterhours-extra-001", "afterhours-042"]),
            ("word-guessing", ["timed-extra-012", "timed-038", "timed-013"]),
            ("performance-award", ["story-r1-t3-v1", "timed-extra-016", "mind-050"])
        ]
        var result: [String: String] = [:]
        for (concept, ids) in groups { for id in ids { result[id] = concept } }
        return result
    }()

    static func conceptID(_ id: String) -> String {
        if let concept = reviewedConcepts[id] { return concept }
        if id.hasPrefix("story-r") { return id.split(separator: "-").dropLast().joined(separator: "-") }
        return id
    }

    static func ideaFamily(_ card: LibraryCard) -> String {
        if card.game == "story" && card.id.hasPrefix("story-r") {
            return card.id.split(separator: "-").dropLast().joined(separator: "-")
        }
        return card.id
    }

    // Optional twists add a second beat to selected everyday challenges, without another screen.
    static func giftTwist(_ session: NativeSession) -> Localized? {
        guard session.game == .timed, session.phase == "prompt", session.dailyKey == nil,
              session.weeklyKey == nil, session.index % 3 == 2, session.completed >= 1,
              let card = session.card else { return nil }
        switch card.id {
        case "timed-003": return .init(ar: "لفة مفاجئة: آخر اقتراح يكون أكلة من اختراعكم.", en: "Plot twist: make the last suggestion a dish you invent.")
        case "timed-015": return .init(ar: "لفة مفاجئة: آخر محطة لازم تكون بالبيت.", en: "Plot twist: the final stop has to be at home.")
        case "timed-022": return .init(ar: "لفة مفاجئة: آخر رد يكون بصوت روبوت نعسان.", en: "Plot twist: make the last reply sound like a sleepy robot.")
        case "timed-031": return .init(ar: "لفة مفاجئة: بدّلوا سرعة الحركة في الجولة الأخيرة.", en: "Plot twist: change the speed in the final round.")
        case "timed-039": return .init(ar: "لفة مفاجئة: اخترعوا حلى من كوكب ثاني.", en: "Plot twist: invent a dessert from another planet.")
        case "timed-042": return .init(ar: "لفة مفاجئة: قولوا وش كان أغرب توقع قبل النهاية.", en: "Plot twist: share the strangest ending you imagined.")
        case "timed-extra-002": return .init(ar: "لفة مفاجئة: الترجمة تكون عن طلب قهوة.", en: "Plot twist: the translation is about ordering coffee.")
        case "timed-extra-004": return .init(ar: "لفة مفاجئة: استخدموا إشارة بدون كلام بدل آخر أمر.", en: "Plot twist: use a silent gesture instead of the final command.")
        case "timed-005": return .init(ar: "لفة مفاجئة: سووا الصوت الأخير كأنه من كوكب ثاني.", en: "Plot twist: make the final sound as if it came from another planet.")
        case "timed-012": return .init(ar: "الجولة الأخيرة: اخترعوا استخدام لغرضين مع بعض.", en: "Final turn: invent a use for two objects together.")
        case "timed-013": return .init(ar: "آخر تلميح يكون كلمة وحدة.", en: "Make the final clue just one word.")
        case "timed-038": return .init(ar: "لفة مفاجئة: غيّروا اللون بعد ثلاث كلمات.", en: "Plot twist: change the color after three words.")
        case "timed-043": return .init(ar: "جرّبوا النهاية وكأنكم بالمطار.", en: "Try the ending as if you were at an airport.")
        default: return nil
        }
    }

    static func giftStyle(_ card: LibraryCard) -> String {
        if card.tags.contains("acting") { return "acting" }
        if card.tags.contains("invention") { return "invention" }
        return "conversation"
    }

    private static func variedIdeas(_ candidates: [LibraryCard], after chosen: [LibraryCard], recent: Set<String>) -> [LibraryCard] {
        let used = Set(chosen.map(ideaFamily))
        let concepts = Set(chosen.map { conceptID($0.id) })
        let distinct = candidates.filter { !used.contains(ideaFamily($0)) }
        let familyPool = distinct.isEmpty ? candidates : distinct
        let newConcepts = familyPool.filter { !concepts.contains(conceptID($0.id)) }
        let pool = newConcepts.isEmpty ? familyPool : newConcepts
        let freshIdeas = pool.filter { !recent.contains(conceptID($0.id)) }
        return freshIdeas.isEmpty ? pool : freshIdeas
    }

    // Rotate older eligible cards once the unseen pool is exhausted.
    private static func replayPool(_ candidates: [LibraryCard], seen: [String: Int]) -> [LibraryCard] {
        let unseen = candidates.filter { seen[$0.id] == nil }
        if !unseen.isEmpty { return unseen }
        guard let oldest = candidates.compactMap({ seen[$0.id] }).min() else { return candidates }
        return candidates.filter { seen[$0.id] == oldest }
    }

    static func stageBridge(from previous: Int, to next: Int) -> Localized? {
        guard next > previous else { return nil }
        switch next {
        case 2: return .init(ar: "الحين خلّونا نكتشف تفاصيل يمكن ما ننتبه لها كل يوم.", en: "Now let’s discover a few things we might miss in everyday life.")
        case 3: return .init(ar: "خذوا راحتكم بالسوالف، واسمعوا بعض من القلب.", en: "Take your time now, and really listen to each other.")
        case 4: return .init(ar: "الحين وقتكم أنتم؛ خلّوا الكلام واللحظات على كيفكم.", en: "This next part is just for you. Make the moments your own.")
        case 5: return .init(ar: "باقي آخر جزيرة. خلوها لحظة تستاهل تتذكرونها.", en: "One last island. Make it a moment worth remembering.")
        default: return nil
        }
    }

    static func includesTopics(of card: LibraryCard, settings: PlayerSettings) -> Bool {
        // Custom romance cards from older versions only carry the custom tag.
        !(card.game == "afterhours" && settings.excludedTags.contains("romance")) &&
        !card.tags.contains(where: settings.excludedTags.contains)
    }

    private static func playableCards(game: NativeGame, settings: PlayerSettings, library: [LibraryCard]) -> [LibraryCard] {
        return library.filter {
            $0.game == game.rawValue && ($0.age == 0 || $0.age == settings.relationshipAge) &&
            includesTopics(of: $0, settings: settings) &&
            $0.stage <= settings.effectiveLevel
        }
    }

    // BEGIN GENERATED PRESENTATION REVIEW
    private static let retiredEditorialIDs: Set<String> = [
        "afterhours-001",
        "afterhours-002",
        "afterhours-003",
        "afterhours-004",
        "afterhours-007",
        "afterhours-008",
        "afterhours-011",
        "afterhours-013",
        "afterhours-014",
        "afterhours-016",
        "afterhours-017",
        "afterhours-018",
        "afterhours-019",
        "afterhours-020",
        "afterhours-021",
        "afterhours-022",
        "afterhours-024",
        "afterhours-025",
        "afterhours-026",
        "afterhours-027",
        "afterhours-028",
        "afterhours-029",
        "afterhours-031",
        "afterhours-032",
        "afterhours-033",
        "afterhours-034",
        "afterhours-036",
        "afterhours-038",
        "afterhours-039",
        "afterhours-040",
        "afterhours-042",
        "afterhours-043",
        "afterhours-045",
        "afterhours-047",
        "afterhours-049",
        "afterhours-051",
        "afterhours-052",
        "afterhours-053",
        "afterhours-054",
        "afterhours-056",
        "afterhours-extra-002",
        "afterhours-extra-004",
        "afterhours-extra-005",
        "afterhours-extra-006",
        "afterhours-extra-008",
        "afterhours-extra-009",
        "afterhours-extra-010",
        "afterhours-extra-011",
        "afterhours-extra-012",
        "afterhours-extra-013",
        "afterhours-extra-014",
        "afterhours-extra-015",
        "afterhours-extra-016",
        "afterhours-extra-017",
        "afterhours-extra-018",
        "mind-007",
        "mind-013",
        "mind-015",
        "mind-017",
        "mind-022",
        "mind-023",
        "mind-025",
        "mind-028",
        "mind-033",
        "mind-034",
        "mind-035",
        "mind-040",
        "mind-041",
        "mind-042",
        "mind-047",
        "mind-051",
        "mind-052",
        "mind-extra-004",
        "mind-extra-006",
        "mind-extra-007",
        "mind-extra-008",
        "mind-extra-009",
        "mind-extra-011",
        "mind-extra-012",
        "mind-extra-015",
        "mind-extra-016",
        "mind-extra-017",
        "mind-extra-018",
        "story-r1-t1-v2",
        "story-r1-t10-v1",
        "story-r1-t10-v2",
        "story-r1-t10-v3",
        "story-r1-t11-v3",
        "story-r1-t12-v1",
        "story-r1-t12-v2",
        "story-r1-t14-v2",
        "story-r1-t2-v2",
        "story-r1-t2-v3",
        "story-r1-t3-v2",
        "story-r1-t5-v1",
        "story-r1-t6-v1",
        "story-r1-t6-v2",
        "story-r1-t6-v3",
        "story-r1-t8-v1",
        "story-r1-t8-v2",
        "story-r1-t9-v1",
        "story-r1-t9-v2",
        "story-r1-t9-v3",
        "story-r10-t1-v1",
        "story-r10-t1-v2",
        "story-r10-t1-v3",
        "story-r10-t10-v1",
        "story-r10-t10-v2",
        "story-r10-t10-v3",
        "story-r10-t11-v1",
        "story-r10-t11-v2",
        "story-r10-t11-v3",
        "story-r10-t12-v1",
        "story-r10-t12-v2",
        "story-r10-t12-v3",
        "story-r10-t13-v1",
        "story-r10-t13-v2",
        "story-r10-t13-v3",
        "story-r10-t14-v1",
        "story-r10-t14-v2",
        "story-r10-t2-v1",
        "story-r10-t2-v2",
        "story-r10-t2-v3",
        "story-r10-t3-v1",
        "story-r10-t3-v2",
        "story-r10-t3-v3",
        "story-r10-t4-v1",
        "story-r10-t4-v2",
        "story-r10-t4-v3",
        "story-r10-t5-v1",
        "story-r10-t5-v2",
        "story-r10-t5-v3",
        "story-r10-t6-v1",
        "story-r10-t6-v2",
        "story-r10-t6-v3",
        "story-r10-t7-v1",
        "story-r10-t7-v2",
        "story-r10-t7-v3",
        "story-r10-t8-v1",
        "story-r10-t8-v2",
        "story-r10-t8-v3",
        "story-r10-t9-v1",
        "story-r10-t9-v2",
        "story-r10-t9-v3",
        "story-r11-t1-v3",
        "story-r11-t10-v1",
        "story-r11-t10-v2",
        "story-r11-t10-v3",
        "story-r11-t11-v2",
        "story-r11-t11-v3",
        "story-r11-t12-v1",
        "story-r11-t12-v2",
        "story-r11-t12-v3",
        "story-r11-t13-v1",
        "story-r11-t13-v2",
        "story-r11-t13-v3",
        "story-r11-t14-v1",
        "story-r11-t14-v3",
        "story-r11-t2-v1",
        "story-r11-t2-v2",
        "story-r11-t2-v3",
        "story-r11-t3-v1",
        "story-r11-t3-v2",
        "story-r11-t3-v3",
        "story-r11-t4-v1",
        "story-r11-t4-v2",
        "story-r11-t4-v3",
        "story-r11-t5-v3",
        "story-r11-t6-v1",
        "story-r11-t6-v2",
        "story-r11-t6-v3",
        "story-r11-t7-v1",
        "story-r11-t7-v2",
        "story-r11-t7-v3",
        "story-r11-t8-v1",
        "story-r11-t8-v2",
        "story-r11-t8-v3",
        "story-r11-t9-v2",
        "story-r11-t9-v3",
        "story-r12-t1-v1",
        "story-r12-t1-v2",
        "story-r12-t10-v2",
        "story-r12-t10-v3",
        "story-r12-t11-v1",
        "story-r12-t11-v2",
        "story-r12-t12-v1",
        "story-r12-t12-v2",
        "story-r12-t12-v3",
        "story-r12-t13-v2",
        "story-r12-t14-v1",
        "story-r12-t14-v2",
        "story-r12-t14-v3",
        "story-r12-t2-v1",
        "story-r12-t2-v2",
        "story-r12-t2-v3",
        "story-r12-t3-v1",
        "story-r12-t3-v2",
        "story-r12-t3-v3",
        "story-r12-t4-v1",
        "story-r12-t4-v2",
        "story-r12-t4-v3",
        "story-r12-t5-v2",
        "story-r12-t5-v3",
        "story-r12-t6-v1",
        "story-r12-t6-v2",
        "story-r12-t6-v3",
        "story-r12-t7-v1",
        "story-r12-t7-v2",
        "story-r12-t7-v3",
        "story-r12-t8-v1",
        "story-r12-t8-v2",
        "story-r12-t8-v3",
        "story-r12-t9-v1",
        "story-r12-t9-v2",
        "story-r12-t9-v3",
        "story-r2-t1-v2",
        "story-r2-t1-v3",
        "story-r2-t10-v1",
        "story-r2-t10-v3",
        "story-r2-t11-v1",
        "story-r2-t11-v2",
        "story-r2-t11-v3",
        "story-r2-t12-v2",
        "story-r2-t12-v3",
        "story-r2-t13-v1",
        "story-r2-t14-v1",
        "story-r2-t14-v3",
        "story-r2-t2-v3",
        "story-r2-t3-v1",
        "story-r2-t3-v3",
        "story-r2-t4-v3",
        "story-r2-t5-v1",
        "story-r2-t6-v1",
        "story-r2-t6-v3",
        "story-r2-t7-v1",
        "story-r2-t8-v2",
        "story-r2-t8-v3",
        "story-r2-t9-v1",
        "story-r2-t9-v2",
        "story-r2-t9-v3",
        "story-r3-t1-v1",
        "story-r3-t1-v3",
        "story-r3-t10-v2",
        "story-r3-t11-v1",
        "story-r3-t11-v3",
        "story-r3-t12-v3",
        "story-r3-t13-v1",
        "story-r3-t13-v2",
        "story-r3-t14-v2",
        "story-r3-t2-v2",
        "story-r3-t4-v1",
        "story-r3-t4-v2",
        "story-r3-t5-v1",
        "story-r3-t5-v3",
        "story-r3-t6-v2",
        "story-r3-t6-v3",
        "story-r3-t7-v2",
        "story-r3-t7-v3",
        "story-r3-t8-v1",
        "story-r3-t8-v2",
        "story-r4-t1-v1",
        "story-r4-t1-v2",
        "story-r4-t1-v3",
        "story-r4-t10-v1",
        "story-r4-t10-v2",
        "story-r4-t10-v3",
        "story-r4-t11-v1",
        "story-r4-t11-v2",
        "story-r4-t11-v3",
        "story-r4-t12-v1",
        "story-r4-t12-v2",
        "story-r4-t12-v3",
        "story-r4-t13-v1",
        "story-r4-t13-v2",
        "story-r4-t13-v3",
        "story-r4-t14-v2",
        "story-r4-t14-v3",
        "story-r4-t2-v1",
        "story-r4-t2-v2",
        "story-r4-t2-v3",
        "story-r4-t3-v1",
        "story-r4-t3-v2",
        "story-r4-t3-v3",
        "story-r4-t4-v1",
        "story-r4-t4-v2",
        "story-r4-t5-v1",
        "story-r4-t5-v2",
        "story-r4-t5-v3",
        "story-r4-t6-v1",
        "story-r4-t6-v2",
        "story-r4-t7-v1",
        "story-r4-t7-v3",
        "story-r4-t8-v1",
        "story-r4-t8-v2",
        "story-r4-t8-v3",
        "story-r4-t9-v1",
        "story-r4-t9-v2",
        "story-r4-t9-v3",
        "story-r5-t1-v1",
        "story-r5-t1-v2",
        "story-r5-t1-v3",
        "story-r5-t10-v1",
        "story-r5-t10-v3",
        "story-r5-t11-v1",
        "story-r5-t11-v2",
        "story-r5-t11-v3",
        "story-r5-t12-v1",
        "story-r5-t12-v2",
        "story-r5-t13-v1",
        "story-r5-t13-v2",
        "story-r5-t13-v3",
        "story-r5-t2-v2",
        "story-r5-t3-v1",
        "story-r5-t3-v3",
        "story-r5-t4-v3",
        "story-r5-t5-v1",
        "story-r5-t5-v2",
        "story-r5-t5-v3",
        "story-r5-t6-v1",
        "story-r5-t6-v2",
        "story-r5-t6-v3",
        "story-r5-t7-v1",
        "story-r5-t7-v2",
        "story-r5-t9-v1",
        "story-r5-t9-v3",
        "story-r6-t1-v3",
        "story-r6-t10-v1",
        "story-r6-t10-v2",
        "story-r6-t10-v3",
        "story-r6-t11-v1",
        "story-r6-t11-v2",
        "story-r6-t11-v3",
        "story-r6-t12-v1",
        "story-r6-t12-v2",
        "story-r6-t12-v3",
        "story-r6-t13-v1",
        "story-r6-t13-v2",
        "story-r6-t13-v3",
        "story-r6-t14-v1",
        "story-r6-t14-v2",
        "story-r6-t2-v1",
        "story-r6-t2-v2",
        "story-r6-t2-v3",
        "story-r6-t3-v1",
        "story-r6-t3-v2",
        "story-r6-t3-v3",
        "story-r6-t4-v1",
        "story-r6-t4-v2",
        "story-r6-t4-v3",
        "story-r6-t5-v1",
        "story-r6-t5-v2",
        "story-r6-t5-v3",
        "story-r6-t6-v2",
        "story-r6-t6-v3",
        "story-r6-t7-v1",
        "story-r6-t7-v2",
        "story-r6-t7-v3",
        "story-r6-t8-v1",
        "story-r6-t8-v2",
        "story-r6-t8-v3",
        "story-r6-t9-v1",
        "story-r6-t9-v3",
        "story-r7-t1-v1",
        "story-r7-t1-v2",
        "story-r7-t1-v3",
        "story-r7-t10-v1",
        "story-r7-t10-v3",
        "story-r7-t11-v1",
        "story-r7-t11-v2",
        "story-r7-t11-v3",
        "story-r7-t12-v2",
        "story-r7-t12-v3",
        "story-r7-t13-v1",
        "story-r7-t14-v1",
        "story-r7-t14-v3",
        "story-r7-t2-v1",
        "story-r7-t3-v2",
        "story-r7-t3-v3",
        "story-r7-t4-v1",
        "story-r7-t4-v2",
        "story-r7-t4-v3",
        "story-r7-t5-v1",
        "story-r7-t5-v2",
        "story-r7-t5-v3",
        "story-r7-t6-v1",
        "story-r7-t6-v2",
        "story-r7-t7-v1",
        "story-r7-t7-v2",
        "story-r7-t7-v3",
        "story-r7-t8-v2",
        "story-r7-t9-v1",
        "story-r7-t9-v2",
        "story-r7-t9-v3",
        "story-r8-t1-v1",
        "story-r8-t1-v2",
        "story-r8-t1-v3",
        "story-r8-t10-v1",
        "story-r8-t10-v3",
        "story-r8-t11-v1",
        "story-r8-t11-v2",
        "story-r8-t11-v3",
        "story-r8-t12-v1",
        "story-r8-t12-v2",
        "story-r8-t12-v3",
        "story-r8-t13-v1",
        "story-r8-t13-v2",
        "story-r8-t13-v3",
        "story-r8-t14-v1",
        "story-r8-t14-v2",
        "story-r8-t14-v3",
        "story-r8-t2-v1",
        "story-r8-t2-v2",
        "story-r8-t2-v3",
        "story-r8-t3-v1",
        "story-r8-t3-v2",
        "story-r8-t4-v1",
        "story-r8-t4-v2",
        "story-r8-t4-v3",
        "story-r8-t5-v1",
        "story-r8-t5-v2",
        "story-r8-t5-v3",
        "story-r8-t6-v2",
        "story-r8-t6-v3",
        "story-r8-t7-v2",
        "story-r8-t7-v3",
        "story-r8-t8-v2",
        "story-r8-t8-v3",
        "story-r8-t9-v2",
        "story-r8-t9-v3",
        "story-r9-t1-v1",
        "story-r9-t1-v3",
        "story-r9-t10-v1",
        "story-r9-t10-v3",
        "story-r9-t11-v1",
        "story-r9-t11-v2",
        "story-r9-t11-v3",
        "story-r9-t12-v1",
        "story-r9-t12-v2",
        "story-r9-t12-v3",
        "story-r9-t13-v1",
        "story-r9-t13-v2",
        "story-r9-t13-v3",
        "story-r9-t14-v1",
        "story-r9-t14-v2",
        "story-r9-t14-v3",
        "story-r9-t2-v1",
        "story-r9-t2-v3",
        "story-r9-t3-v1",
        "story-r9-t3-v3",
        "story-r9-t4-v1",
        "story-r9-t4-v2",
        "story-r9-t4-v3",
        "story-r9-t5-v1",
        "story-r9-t6-v1",
        "story-r9-t6-v2",
        "story-r9-t7-v1",
        "story-r9-t7-v3",
        "story-r9-t8-v1",
        "story-r9-t8-v2",
        "story-r9-t8-v3",
        "story-r9-t9-v2",
        "story-r9-t9-v3",
        "timed-001",
        "timed-002",
        "timed-004",
        "timed-005",
        "timed-007",
        "timed-008",
        "timed-010",
        "timed-011",
        "timed-012",
        "timed-016",
        "timed-017",
        "timed-018",
        "timed-019",
        "timed-020",
        "timed-022",
        "timed-024",
        "timed-026",
        "timed-027",
        "timed-028",
        "timed-029",
        "timed-030",
        "timed-031",
        "timed-033",
        "timed-034",
        "timed-035",
        "timed-036",
        "timed-037",
        "timed-038",
        "timed-039",
        "timed-040",
        "timed-044",
        "timed-046",
        "timed-047",
        "timed-049",
        "timed-050",
        "timed-051",
        "timed-052",
        "timed-053",
        "timed-054",
        "timed-055",
        "timed-extra-002",
        "timed-extra-003",
        "timed-extra-004",
        "timed-extra-005",
        "timed-extra-006",
        "timed-extra-007",
        "timed-extra-008",
        "timed-extra-009",
        "timed-extra-010",
        "timed-extra-011",
        "timed-extra-012",
        "timed-extra-013",
        "timed-extra-015",
        "timed-extra-016",
        "timed-extra-017",
    ]
    private struct PresentationEdit {
        var title: Localized? = nil
        var text: Localized
        var role: String? = nil
        var stage: Int? = nil
        var age: Int? = nil
        var tags: [String]? = nil
        var options: [LibraryOption]? = nil
    }
    private static let presentationEdits: [String: PresentationEdit] = [
        "afterhours-003": .init(text: .init(ar: "خلّوا الجوال على جنب لحظة. بعدها كل واحد يقول للثاني وش ودّه في باقي الليلة.", en: "Set the phone aside for a moment. Then tell each other what you would enjoy for the rest of tonight.")),
        "afterhours-006": .init(title: .init(ar: "مدحة بغيابي", en: "When I’m not there"), text: .init(ar: "وش مدحة ممكن تقولها عني بغيابي؟ قولوا لبعض الحين.", en: "What compliment might you give me when I’m not around? Tell each other now.")),
        "afterhours-009": .init(title: .init(ar: "اسمي بصوتك", en: "My name in your voice"), text: .init(ar: "كل واحد ينادي الثاني باسم الدلع اللي يحب يسمعه منه عادة، وبطريقته المفضلة.", en: "Each use the familiar pet name your partner loves hearing from you, in the tone they like best.")),
        "afterhours-012": .init(text: .init(ar: "وش لفتة حنان ودك فيها مني الحين؟ جربوها إذا ودكم الاثنين.", en: "What affectionate gesture would you love from me right now? Try it if you both want to.")),
        "afterhours-013": .init(text: .init(ar: "اختاروا سوا كلمة توصف الجو اللي تبونه الحين. كل واحد يقول وش خلاه يختارها.", en: "Choose a word together for the mood you would enjoy now. Each share why you chose it.")),
        "afterhours-015": .init(title: .init(ar: "دعوة بغزل", en: "A flirty invitation"), text: .init(ar: "واحد يعزم الثاني على موعد بجملة غزل، والثاني يرد. بعدها بدّلوا.", en: "One of you invites the other on a date with a flirty line, and the other replies. Then switch.")),
        "afterhours-020": .init(title: .init(ar: "كأننا هناك", en: "As if we were there"), text: .init(ar: "تخيلوا إن سهرتكم في مكان تحبونه. كل واحد يوصف تفصيل يحسّس الثاني إنه هناك.", en: "Imagine spending tonight somewhere you love. Each describe a detail that makes your partner feel they are there.")),
        "afterhours-023": .init(text: .init(ar: "تذكروا جملة غزل من أول أيام تعارفكم. اللي قالها يعيدها، والثاني يرد كأنه يسمعها لأول مرة.", en: "Remember a flirty line from your early days together. The person who said it repeats it, and their partner answers as if hearing it for the first time.")),
        "afterhours-025": .init(text: .init(ar: "كل واحد يكمل: «أحب اللي بيننا لأنه…». اسمعوا جواب بعض على راحتكم.", en: "Each finish: “I love what we share because…” Take your time listening to each other.")),
        "afterhours-029": .init(text: .init(ar: "لو بتهدي شريكك منظر حلو، وش بتختار له؟ اوصفه بالكلام وقول ليه اخترته له.", en: "If you could give your partner a beautiful view, what would it be? Describe it and explain why you chose it for them.")),
        "afterhours-030": .init(text: .init(ar: "كل واحد يقول للثاني جملة غزل عفوية كان ودّه يسمعها منه الليلة.", en: "Tell your partner the flirty line you would love to hear from them tonight.")),
        "afterhours-035": .init(title: .init(ar: "على كفك", en: "In the palm of your hand"), text: .init(ar: "إذا ودكم الاثنين، واحد يكتب كلمة حب بإصبعه على كف الثاني، والثاني يخمّنها. بعدها بدّلوا.", en: "If you both want to, trace a loving word on your partner’s palm with a fingertip and let them guess it. Then switch."), tags: ["romance", "closeness"]),
        "afterhours-041": .init(title: .init(ar: "ليتها تطول", en: "Wish it had lasted"), text: .init(ar: "وش لحظة رومانسية بيننا تمنيت إنها تطول؟ سولف لي عنها.", en: "Which romantic moment between us did you wish would last longer? Take me back to it.")),
        "afterhours-044": .init(text: .init(ar: "تخيلوا باقي آخر قطعة من حلى تحبونه. كل واحد يحاول يقنع الثاني ياخذها بجملة غزل من عنده.", en: "Imagine there is one piece of your favorite dessert left. Each try to persuade the other to take it with a flirty line."), stage: 2, tags: ["romance", "play", "spoken"]),
        "afterhours-046": .init(title: .init(ar: "بخاطري لك", en: "Something I’ve wanted to say"), text: .init(ar: "فيه كلام حب بخاطرك من زمان وما قلته لي؟ هذي فرصتك تقوله.", en: "Is there something loving you have wanted to tell me for a while? This is your moment.")),
        "afterhours-048": .init(title: .init(ar: "بوسة وكلمة", en: "A kiss and a loving word"), text: .init(ar: "إذا ودكم الاثنين، كل واحد يبوس جبين الثاني ويقول له كلمة حب على باله.", en: "If you both want to, kiss each other on the forehead and share a loving thought."), tags: ["romance", "closeness"]),
        "afterhours-050": .init(title: .init(ar: "تبقى معي", en: "Words to take with me"), text: .init(ar: "ودّعوا هالليلة بجملة حب فيها تفصيل حلو صار بينكم اليوم.", en: "Say goodnight with a loving line that includes a sweet detail from your day together.")),
        "afterhours-055": .init(text: .init(ar: "وش شي عادي يذكّرك فيني؟ قل لي جملة حب تدخل فيها هالشي.", en: "What ordinary thing reminds you of me? Work it into a loving line for me.")),
        "afterhours-extra-001": .init(text: .init(ar: "إذا ودكم، اخترعوا لبعض اسم دلع جديد يناسب جوّكم الليلة، وكل واحد يقول إذا عجبه اسمه.", en: "If you feel like it, make up a new pet name for each other to suit tonight’s mood, and say whether you like yours."), tags: ["play", "appreciation", "spoken", "romance"]),
        "afterhours-extra-003": .init(title: .init(ar: "تحلى معك", en: "Better with you"), text: .init(ar: "وش اللي يحلّي سهرتك إذا كنت أنا معك؟", en: "What makes an evening sweeter when I’m there with you?"), tags: ["play", "appreciation", "spoken", "romance"]),
        "afterhours-extra-007": .init(title: .init(ar: "ورقة لبكرة", en: "A note for tomorrow"), text: .init(ar: "لو بتخبي لي ورقة حب ألقاها بكرة، وش بتكتب فيها؟ قلها لي الحين.", en: "If you hid a love note for me to find tomorrow, what would it say? Let me hear it tonight."), tags: ["appreciation", "expression", "spoken", "romance"]),
        "afterhours-extra-009": .init(text: .init(ar: "كل واحد يهدي الثاني شي ما ينشرى، ويوصف هديته بكلام من عنده.", en: "Give your partner something money cannot buy and describe your gift in your own words.")),
        "mind-002": .init(text: .init(ar: "لو عندنا ساعة برا البيت، وش أكثر شي ودي نسويه؟", en: "If we had an hour out of the house, what would I most like us to do?")),
        "mind-011": .init(text: .init(ar: "لو عليّ ملصق تعليمات، وش الجملة اللي تناسبني أكثر؟", en: "If I came with an instruction label, which line would fit me best?")),
        "mind-016": .init(title: .init(ar: "صورتنا المضحكة", en: "Our funny photo"), text: .init(ar: "لو بختار صورة مضحكة لنا، وش غالبًا بختار؟", en: "Which kind of funny photo of us would I pick?")),
        "mind-019": .init(text: .init(ar: "إذا خلصت شي كان شاغل بالي، وش أكثر شي ودي تسويه؟", en: "When I finish something that’s been on my mind, what would I most love you to do?"), options: [.init(id: "a", label: .init(ar: "تمدح جهدي", en: "Praise my effort")), .init(id: "b", label: .init(ar: "نحتفل بشي خفيف ناكله", en: "Celebrate with a snack")), .init(id: "c", label: .init(ar: "تعطيني وقت أروق", en: "Give me time to unwind"))]),
        "mind-020": .init(title: .init(ar: "الرسالة اللي أنتظرها", en: "The message I’d love"), text: .init(ar: "وش الرسالة اللي بتفرحني لو وصلتني منك بنص اليوم؟", en: "Which message from you would brighten my day?")),
        "mind-026": .init(title: .init(ar: "يا ليتها تختفي", en: "One less chore"), text: .init(ar: "وش شغلة بالبيت ودّك تخلص من نفسها؟", en: "What’s one thing you do around the house that you wish would take care of itself?"), options: [.init(id: "a", label: .init(ar: "أدور أغراضي الضايعة", en: "Looking for my lost things")), .init(id: "b", label: .init(ar: "أجهز مشروبي المفضل", en: "Making my favorite drink")), .init(id: "c", label: .init(ar: "أرتب الملابس", en: "Putting the clothes away"))]),
        "mind-038": .init(text: .init(ar: "لو فاجأتني بشي حلو، وش أقرب ردة فعل لي في أول لحظة؟", en: "If you surprised me with something lovely, which first reaction sounds most like me?"), options: [.init(id: "a", label: .init(ar: "أضحك على طول", en: "Laugh right away")), .init(id: "b", label: .init(ar: "أسكت لحظة من المفاجأة", en: "Go quiet for a moment in surprise")), .init(id: "c", label: .init(ar: "أسألك على طول كيف دبّرتها", en: "Immediately ask how you pulled it off"))]),
        "mind-043": .init(text: .init(ar: "إذا قلت لك إن فيه شي مضايقني، وش الطريقة اللي غالبًا تريحني؟", en: "If I tell you something is bothering me, what kind of support usually helps me?")),
        "mind-045": .init(text: .init(ar: "لو بنسافر ثلاثة أيام، وش نوع الجدول اللي يروّقني؟", en: "On a three-day trip together, what kind of schedule would I enjoy?")),
        "mind-054": .init(text: .init(ar: "إذا قدامنا ثلاث طرق لنفس المكان، وش أهم شي عندي وأنا أختار الطريق؟", en: "If we had three routes to the same place, what would matter most when I chose the route?"), options: [.init(id: "a", label: .init(ar: "أوصل أسرع حتى لو فيه زحمة", en: "Get there fastest, even with traffic")), .init(id: "b", label: .init(ar: "أستمتع بالمنظر حتى لو الطريق أطول", en: "Enjoy the scenery, even on a longer route")), .init(id: "c", label: .init(ar: "أرتاح من الزحمة حتى لو أتأخر شوي", en: "Avoid traffic, even if I arrive a little later"))]),
        "mind-055": .init(title: .init(ar: "قبل اليوم المهم", en: "The night before"), text: .init(ar: "إذا عندي يوم مهم بكرة، وش أول شي غالبًا أسويه الليلة؟", en: "If I have an important day tomorrow, what would I usually do first tonight?")),
        "mind-056": .init(title: .init(ar: "متى أبي رأيك؟", en: "When would I want your opinion?"), text: .init(ar: "إذا بختار شي يخصني، متى أحب تشاركني برأيك؟", en: "When I choose something personal, when do I prefer you to share your opinion?")),
        "mind-extra-001": .init(title: .init(ar: "تذكار يشبهنا", en: "A keepsake of us"), text: .init(ar: "وش تذكار من حياتنا أحسه يمثلنا أكثر؟", en: "Which keepsake from our life together would feel most like us?"), options: [.init(id: "a", label: .init(ar: "أول هدية بيننا أو شي منها", en: "Our first gift or something from it")), .init(id: "b", label: .init(ar: "غرض له سالفة تضحك", en: "An object with a funny story")), .init(id: "c", label: .init(ar: "تذكار من طلعة", en: "A keepsake from an outing"))]),
        "story-r1-t1-v2": .init(title: .init(ar: "روبوت البيت", en: "Our home robot"), text: .init(ar: "لو عندكم روبوت بالبيت، وش أول شغلة بتخلونه يسويها عنكم؟ وليه؟", en: "If you had a robot at home, what job would you give it first, and why?")),
        "story-r1-t12-v3": .init(text: .init(ar: "وش تفصيل ودك نحافظ عليه في جلساتنا سوا؟", en: "What little detail would you like us to keep whenever we spend time together?")),
        "story-r1-t13-v1": .init(text: .init(ar: "وش مكان قريب ما قد رحناه وودك نكتشفه سوا؟", en: "What nearby place have we never been to that you would love us to discover together?"), age: 0),
        "story-r1-t13-v2": .init(text: .init(ar: "لو بطلب لك عشا اليوم على ذوقك، وش تتمنى أطلب؟", en: "If I ordered dinner for you tonight, what would you hope I chose?")),
        "story-r1-t13-v3": .init(text: .init(ar: "وش حركة عفوية تصير بيننا وتضحكك؟", en: "What's a spontaneous little thing we do together that makes you laugh?"), age: 0),
        "story-r1-t14-v1": .init(text: .init(ar: "وش نشاط كان على ذوقك قبل ما نتعرف، وودك أسمع سالفتك معه؟", en: "What activity did you enjoy before we met that you’d like to tell me about?")),
        "story-r1-t14-v3": .init(text: .init(ar: "وش شي كان يعجبك زمان وتغيّر ذوقك فيه، وأنا يمكن ما دريت؟", en: "What did you use to like but no longer enjoy, that I might not know about?")),
        "story-r1-t2-v3": .init(text: .init(ar: "تخيلوا إنكم قابلتوا نفسكم بعد عشرين سنة. وش أول سؤال بتسألونه؟", en: "Imagine meeting your future selves twenty years from now. What would you ask first?")),
        "story-r1-t3-v2": .init(title: .init(ar: "كلمة من عندنا", en: "Our made-up word"), text: .init(ar: "اخترعوا كلمة مالها معنى، وحاولوا تستخدمونها في سالفة عادية بدون ما تضحكون.", en: "Invent a nonsense word and try using it in an ordinary conversation without laughing.")),
        "story-r1-t4-v1": .init(text: .init(ar: "عبّروا لبعض عن فرحتكم بالجلسة بحركة أو نظرة، بدون ولا كلمة.", en: "Show each other you’re happy to be together with a gesture or a look, without saying a word.")),
        "story-r1-t4-v3": .init(title: .init(ar: "سالفة تضحك", en: "A funny little story"), text: .init(ar: "وش موقف خفيف صار لأحد فيكم مؤخرًا ويستاهل تسولفون عنه؟", en: "What funny little thing happened to either of you recently that is worth telling?")),
        "story-r1-t7-v1": .init(text: .init(ar: "وش أكلة ما كنت تحبها وصرت تطلبها بسببي؟", en: "What dish did you start ordering after I got you to try it?")),
        "story-r1-t7-v2": .init(title: .init(ar: "مكاننا المعتاد", en: "Our usual spot"), text: .init(ar: "وش مكان صرنا نختاره إذا احتَرنا وين نروح؟", en: "Where do we always end up when we cannot decide where to go?")),
        "story-r1-t7-v3": .init(title: .init(ar: "أعجبنا أكثر مما توقعنا", en: "An unexpected favorite"), text: .init(ar: "وش شي جربناه سوا وما توقعنا بيعجبنا لهالدرجة؟", en: "What did we try together that we enjoyed much more than we expected?")),
        "story-r10-t14-v3": .init(text: .init(ar: "وش شي جديد عرفته عني من لعبنا الليلة؟ قولوا لبعض.", en: "What is something new you learned about me from playing tonight? Tell each other."), age: 0),
        "story-r10-t2-v1": .init(text: .init(ar: "كل واحد يوصف لشريكه لحظة حلوة يتمنى يهديها له، كأنه يعيشها الحين.", en: "Describe a lovely moment you would give your partner, as though they were living it right now.")),
        "story-r10-t5-v3": .init(text: .init(ar: "اسألوا بعض وش أسلوب الغزل اللي تحبونه، وجربوه الحين بكلام من عندكم.", en: "Ask each other what kind of flirting you enjoy, then try it in your own words.")),
        "story-r11-t1-v1": .init(text: .init(ar: "وش صار يعني لك الحب بعد ما عشنا هالأيام سوا؟", en: "What has love come to mean to you through our life together?")),
        "story-r11-t1-v2": .init(text: .init(ar: "وش أكثر شي بيننا تحس إنه قرّبنا لبعض مع الوقت؟", en: "What has brought us closer over time more than anything else?")),
        "story-r11-t11-v1": .init(text: .init(ar: "مهما كانت خطة موعدنا الجاي، وش تفصيل ودك ما يفوتنا؟ وليه يهمك؟", en: "Whatever we plan for our next date, what’s one little detail you wouldn’t want us to miss, and why?")),
        "story-r11-t14-v2": .init(title: .init(ar: "موعد ما خطر ببالنا", en: "A new date idea"), text: .init(ar: "وش فكرة لموعد ما قلتها لي من قبل؟", en: "What date idea have you never shared with me?")),
        "story-r11-t4-v1": .init(text: .init(ar: "وش اختيار سويته اليوم ودك أمدحه فيك؟", en: "Which choice you made today would you like me to appreciate?")),
        "story-r11-t5-v1": .init(text: .init(ar: "وش صفة حلوة في علاقتنا ودك تظل بيننا مهما انشغلنا مع السنين؟", en: "What quality in our relationship would you love us to keep, no matter how busy life gets over the years?")),
        "story-r11-t5-v2": .init(text: .init(ar: "لو قلت لك جملة غزل وارتبكت، وش بيكون ردك؟ خلني أسمع ردك الحين.", en: "If I tried to flirt with you and got a little shy, what would you say back? Let me hear it now.")),
        "story-r11-t9-v1": .init(text: .init(ar: "وش حركة حب ودك ترجع لنا إذا خفّت مع الانشغال؟", en: "If a little gesture of affection has faded as life got busy, which one would you like to bring back?")),
        "story-r12-t1-v3": .init(text: .init(ar: "كل واحد يذكر لحظة حلوة عاشها في لعبنا الليلة ويقول وش خلاها مميزة له. حاولوا تختارون لحظتين مختلفتين.", en: "Each recall a lovely moment you experienced while playing tonight and explain what made it special. Try to choose two different moments.")),
        "story-r12-t10-v1": .init(text: .init(ar: "كمّلوا لبعض: «أكثر شي أتمناه لنا في السنين الجاية هو…».", en: "Take turns finishing: “One thing I really hope for us in the years ahead is…”")),
        "story-r12-t13-v1": .init(text: .init(ar: "كل واحد يقول للثاني وش يخليه يختاره من جديد اليوم.", en: "Tell each other what makes you choose your partner all over again today."), age: 0),
        "story-r12-t13-v3": .init(title: .init(ar: "أول مسكة يد", en: "The first time we held hands"), text: .init(ar: "إذا ودكم الاثنين، امسكوا يدين بعض وسولفوا عن أول مرة مسكتوها. وش تتذكرون منها؟", en: "If you both want to, hold hands and recall the first time you did. What do you remember?")),
        "story-r12-t5-v1": .init(title: .init(ar: "تذكار الليلة", en: "A keepsake of tonight"), text: .init(ar: "اختاروا شي من اللي حولكم يصير تذكار لهالليلة، وقولوا ليش اخترتوه.", en: "Choose something around you as a little keepsake of tonight and tell each other why you chose it.")),
        "story-r12-t9-v2": .init(text: .init(ar: "كل واحد يقول وش وده يسوي بعد اللعب. شوفوا كيف تراعون رغباتكم الاثنين.", en: "Each share what you would like to do after playing and how you can make room for both wishes.")),
        "story-r2-t1-v1": .init(text: .init(ar: "كل واحد يحكي وش أول تفصيل لفت نظره في الثاني يوم تعارفوا.", en: "Take turns sharing the first little thing you noticed about each other when you met.")),
        "story-r2-t10-v2": .init(text: .init(ar: "كل واحد يوصف للثاني مكان من طفولته: كيف كان شكله ووش كان يحب يسوي هناك؟", en: "Each describe a place from your childhood: what was it like, and what did you love doing there?")),
        "story-r2-t13-v2": .init(text: .init(ar: "واحد يقول كلمة ما يفهم سالفتها إلا أنتم، والثاني يكمل كيف بدأت السالفة. بعدها بدّلوا.", en: "One of you says a word only the two of you understand; your partner tells how the story started. Then switch."), age: 0, tags: ["play", "memories"]),
        "story-r2-t14-v2": .init(text: .init(ar: "تذكروا صورة قديمة لكم. كل واحد يحكي عن تفصيل من هاليوم ما يبان بالصورة.", en: "Think of an old photo of you together. Each share a detail from that day that the picture does not show.")),
        "story-r2-t3-v2": .init(title: .init(ar: "إجازات الطفولة", en: "Childhood holidays"), text: .init(ar: "كل واحد يحكي عن أجمل شي كان يسويه في الإجازة وهو صغير.", en: "Tell your partner what you loved doing on days off as a child.")),
        "story-r2-t5-v2": .init(text: .init(ar: "وش تفصيل تتذكرونه من أول مكالمة بينكم؟ سولفوا عنه.", en: "What detail do you remember from your first phone call? Tell each other about it.")),
        "story-r2-t5-v3": .init(text: .init(ar: "سولفوا عن موقف من بداياتكم للحين تضحكون إذا تذكرتوه.", en: "Tell the story of an early moment together that still makes you laugh.")),
        "story-r2-t8-v1": .init(text: .init(ar: "واحد يمثّل طلب الثاني المعتاد من المطعم بدون ما يقول اسم الأكلة، والثاني يخمّنها. بعدها بدّلوا.", en: "Act out your partner’s usual restaurant order without naming the dish and let them guess it. Then switch.")),
        "story-r3-t10-v1": .init(text: .init(ar: "وش موقف تعاونّا فيه وكان إنجاز نفتخر فيه؟", en: "What did we handle together that made you proud of us?")),
        "story-r3-t10-v3": .init(title: .init(ar: "قرار جمعنا", en: "A choice we made together"), text: .init(ar: "وش قرار أخذناه سوا وتشوفه من أجمل قراراتنا؟", en: "Which shared decision are you especially happy we made?")),
        "story-r3-t12-v1": .init(text: .init(ar: "متى سألتك عن حالك بطريقة خلتك ترتاح وتسولف معي؟", en: "When did the way I checked in with you make it easy to open up?")),
        "story-r3-t12-v2": .init(text: .init(ar: "وش حركة عفوية مني للحين ما نسيتها؟ سولف لي عن يومها.", en: "What spontaneous gesture of mine have you never forgotten? Tell me about that day.")),
        "story-r3-t13-v3": .init(text: .init(ar: "وش لحظة من بداياتنا ودك لو عندنا صورة لها؟", en: "Which moment from our early days do you wish we had a photo of?"), age: 0),
        "story-r3-t14-v1": .init(title: .init(ar: "عادة ما تغيّرت", en: "A habit that stayed"), text: .init(ar: "وش عادة حلوة بيننا صمدت رغم تغيّر حياتنا؟", en: "Which lovely habit has stayed with us as life changed?")),
        "story-r3-t14-v3": .init(title: .init(ar: "ذكرى كبر معناها", en: "A memory that means more now"), text: .init(ar: "وش ذكرى قديمة صار معناها أكبر مع الوقت؟", en: "Which old memory has become more meaningful with time?")),
        "story-r3-t2-v1": .init(title: .init(ar: "اهتمام يوصلك", en: "Care you can feel"), text: .init(ar: "كل واحد يقول للثاني وش أكثر شي يسويه ويخلّيه يحس باهتمامه.", en: "Tell each other what your partner does that makes you feel most cared for.")),
        "story-r3-t2-v2": .init(title: .init(ar: "إحساس ودك يزيد", en: "More of this feeling"), text: .init(ar: "وش إحساس تحب تعيشه معي أكثر في أيامنا العادية؟", en: "What feeling would you love to share more often in our everyday life?")),
        "story-r3-t2-v3": .init(title: .init(ar: "تفصيل من مشوارنا", en: "A little detail from our outing"), text: .init(ar: "تذكر مشوار قصير طلعناه سوا. وش تفصيل صغير انتبهت له ويمكن أنا ما لاحظته؟", en: "Think of a short outing we took together. What little detail did you notice that I might have missed?")),
        "story-r3-t3-v1": .init(text: .init(ar: "وش شي جديد ودكم تجربونه سوا؟", en: "What is something new you would enjoy trying together?")),
        "story-r3-t5-v2": .init(text: .init(ar: "وش شي عنك فرّحك يوم دريت إني للحين أذكره من أول تعارفنا؟", en: "What did you share with me when we first met that made you happy when you realized I still remembered it?")),
        "story-r3-t8-v3": .init(text: .init(ar: "متى حسّيت إني عرفت ذوقك من اختيار بسيط سويته لك؟", en: "When did a small choice I made for you show that I knew your taste?")),
        "story-r3-t9-v1": .init(text: .init(ar: "لو بنعيد طلعة حلوة من طلعاتنا، وين نروح وش أول شي نسويه؟", en: "If we could repeat a favorite outing of ours, where would we go and what would we do first?")),
        "story-r3-t9-v3": .init(text: .init(ar: "وش شي اكتشفته فيني وإحنا نجرب شي جديد سوا؟", en: "What did you discover about me when we tried something new together?")),
        "story-r4-t14-v1": .init(text: .init(ar: "كل واحد يقول وش كان عنده من فكرة غلط عن الزواج وصار يضحك عليها الحين.", en: "Each share something you got wrong about married life that you can laugh about now.")),
        "story-r4-t4-v3": .init(text: .init(ar: "سولفوا عن شي كان يضحككم بطفولتكم. وش تغيّر في الأشياء اللي تضحككم الحين؟", en: "Tell each other what made you laugh as a child. What's changed about the things that make you laugh now?")),
        "story-r4-t6-v3": .init(text: .init(ar: "كل واحد يحكي عن شي طريف في شخصيته ما كان يبينه للثاني بالبداية.", en: "Each share a funny side of yourself your partner did not see at first.")),
        "story-r4-t7-v2": .init(title: .init(ar: "أول وجبة", en: "Our first meal"), text: .init(ar: "وش أول وجبة تتذكرون أكلتوها سوا؟ سولفوا عن يومها.", en: "What is the first meal you remember sharing? Tell each other about that day.")),
        "story-r5-t12-v3": .init(text: .init(ar: "وش جملة قلتها لك في يوم صعب وهدّت بالك؟ قلها لي مثل ما تتذكرها.", en: "What did I say on a difficult day that put you at ease? Tell me the words as you remember them.")),
        "story-r5-t14-v1": .init(text: .init(ar: "كل واحد يذكر موقف خلاه يقدّر صفة في الثاني أكثر من قبل.", en: "Each describe a moment that made you appreciate a quality in your partner more than before."), age: 0),
        "story-r5-t14-v3": .init(text: .init(ar: "سولفوا عن موقف قريب خلاكم تقولون في نفسكم عن الثاني: «يا زين إنك معي».", en: "Share a recent moment when you thought about your partner, “I’m so glad you’re here with me.”")),
        "story-r5-t3-v2": .init(text: .init(ar: "كل واحد يحكي عن حركة من الثاني ما فهم معناها الحلو إلا بعد فترة. وش اللي خلاه يفهمها؟", en: "Each recall a gesture whose loving intention you only understood later. What made it click?")),
        "story-r5-t4-v1": .init(title: .init(ar: "وش شاغل بالنا", en: "What we're into lately"), text: .init(ar: "سولفوا بالدور عن شي مهتمين فيه هالفترة. اللي يسمع يسأل سؤال وده يعرف جوابه.", en: "Take turns talking about something you are into lately. The listener asks something they are curious to know.")),
        "story-r5-t4-v2": .init(text: .init(ar: "وش شي جربته فعلًا لأن حماسي له شجّعك؟ كل واحد يقول للثاني كيف طلعت التجربة معه.", en: "What did you actually try because you saw how excited I was about it? Take turns telling each other how it went.")),
        "story-r5-t7-v3": .init(text: .init(ar: "واحد يعطي تلميحات لشي يحبه الثاني، والثاني يخمّن وش هو. بعدها بدّلوا.", en: "Give clues about something your partner loves and let them guess what you have in mind. Then switch.")),
        "story-r5-t8-v3": .init(title: .init(ar: "فكرتك عجبتني", en: "I loved your idea"), text: .init(ar: "وش فكرة اقترحتها عليك وعجبتك، وللحين ما جرّبناها؟ وش اللي شدّك فيها؟", en: "What idea did I suggest that you liked and we still haven’t tried? What appealed to you about it?")),
        "story-r5-t9-v2": .init(text: .init(ar: "وش موعد مهم لك فرحت يوم دريت إني ما نسيته؟ سولف لي عن يومها.", en: "Which important date of yours were you happy I remembered? Tell me about that day.")),
        "story-r6-t1-v1": .init(text: .init(ar: "قل لزوجتك شي جديد اكتشفته عن نفسك هالفترة.", en: "Tell your wife something new you have learned about yourself lately.")),
        "story-r6-t1-v2": .init(text: .init(ar: "قولي لزوجك عن قرار أخذتيه وحسيتي إنك فخورة بنفسك.", en: "Tell your husband about a decision you made that left you proud of yourself.")),
        "story-r6-t11-v2": .init(text: .init(ar: "كيف تحب تقول لي إنك تحتاج وقت لحالك، وأنت مرتاح إني فاهمك؟", en: "How would you like to tell me you need some time to yourself, knowing I understand?")),
        "story-r6-t6-v1": .init(text: .init(ar: "وش هدف صغير هالفترة يحمّسك، وودك تسولف لي عنه؟", en: "What small goal are you excited about lately that you’d like to tell me about?")),
        "story-r6-t7-v3": .init(text: .init(ar: "كيف تحب أمدح إنجازك؟ وش يخلي المدح يوصل لك؟", en: "How do you like me to recognize your achievements? What makes that praise meaningful?")),
        "story-r7-t10-v2": .init(text: .init(ar: "وش تفصيل يحوّل تمشيتنا العادية لموعد رومانسي؟", en: "What little detail would turn our usual walk into a romantic date?"), stage: 4),
        "story-r7-t12-v1": .init(text: .init(ar: "وش مدحة قلتها لك من زمان وللحين تذكرها؟", en: "What compliment from me do you still remember after all this time?")),
        "story-r7-t13-v2": .init(text: .init(ar: "وش تغيّر في الغزل اللي يعجبك مع السنين؟", en: "How has the kind of flirting you enjoy changed over the years?"), stage: 4),
        "story-r7-t13-v3": .init(title: .init(ar: "وقتها أحلى", en: "The perfect moment"), text: .init(ar: "وش أحلى وقت تحب تسمع فيه كلمة «أحبك» مني؟", en: "When do you most love hearing me say “I love you”?")),
        "story-r7-t14-v2": .init(text: .init(ar: "متى هالفترة حسّيت إنك للحين تنجذب لي؟", en: "When recently did you feel that spark of attraction to me?"), stage: 4),
        "story-r7-t2-v1": .init(text: .init(ar: "وش شي في اهتمامي بنفسي يعجبك ويمكن ما انتبهت له أنا؟", en: "What do you like about how I care for myself that I might not have noticed?")),
        "story-r7-t2-v3": .init(text: .init(ar: "وش موقف حسّيت فيه إن كل انتباهي كان لك؟ ووش اللي خلاه مختلف؟", en: "When did you feel you had my full attention, and what made that moment different?")),
        "story-r7-t5-v1": .init(text: .init(ar: "وش تحس لما تلتقي عيوننا ونبتسم لبعض؟", en: "How do you feel when our eyes meet and we smile at each other?")),
        "story-r7-t8-v3": .init(text: .init(ar: "وش صوت يذكّرك بمرحلة حلوة من حياتنا؟ سولف لي عنه.", en: "What sound brings back a lovely chapter of our life? Tell me about it.")),
        "story-r8-t10-v2": .init(text: .init(ar: "تذكروا مرة طلبتوا من مطعم وجاكم شي غير اللي توقعتوه. كل واحد يقول وش كان متوقع يوصله.", en: "Remember a time you ordered from a restaurant and got something different from what you expected. Each say what you thought would arrive.")),
        "story-r8-t3-v3": .init(text: .init(ar: "تخيلوا بكرة بتفطرون سوا على راحتكم. كل واحد يخمّن وش بيطلب الثاني، والثاني يقول له إذا عرف ذوقه.", en: "Imagine a leisurely breakfast together tomorrow. Each guess what your partner would order and let them tell you whether you got it right."), stage: 2),
        "story-r8-t6-v1": .init(text: .init(ar: "كل واحد يحمّس الثاني لمكان قريب على ذوقه، كأنه يسوي له إعلان.", en: "Each pitch a nearby place your partner would love, as though you were making an ad for it."), stage: 2),
        "story-r8-t8-v1": .init(text: .init(ar: "إذا ودكم، سوّوا كشتة صغيرة في ركن بالبيت باستخدام الأشياء اللي عندكم.", en: "If you both feel like it, turn a corner at home into a little picnic spot using what you already have.")),
        "story-r8-t9-v2": .init(title: .init(ar: "خارج الصورة", en: "Outside the frame"), text: .init(ar: "تذكروا سفرة أو طلعة لكم. كل واحد يحكي عن شي صار فيها وما انصور.", en: "Think of a trip or outing together. Each tell a story from it that never made it into a photo.")),
        "story-r9-t2-v2": .init(text: .init(ar: "وش إشارة حلوة ودك زوجك يفهم منها إنك تبين وقت معه؟ قولي له، واختاروا إشارتكم سوا.", en: "What sweet signal would you like to use to tell your husband you want time with him? Tell him and choose your signal together.")),
        "story-r9-t2-v3": .init(title: .init(ar: "نظرة تسمعك", en: "A listening look"), text: .init(ar: "وش في طريقة نظراتي لك يخليك تحس إني أسمعك؟", en: "What about the way I look at you helps you feel heard?")),
        "story-r9-t3-v2": .init(title: .init(ar: "كلمتك أحبها", en: "That phrase of yours"), text: .init(ar: "وش كلمة معتاد زوجك يقولها وصرتي تحبين تسمعينها أكثر مع الوقت؟ قولي له ليش.", en: "What familiar phrase from your husband have you grown to love hearing? Tell him why.")),
        "story-r9-t5-v2": .init(text: .init(ar: "متى كانت أول مرة صار فيها السكوت بيننا مريح وما فيه إحراج؟", en: "When was the first time silence between us felt comfortable instead of awkward?")),
        "story-r9-t6-v3": .init(title: .init(ar: "أنتظر رسالتك", en: "Looking forward to your messages"), text: .init(ar: "متى اكتشفت إنك صرت تنتظر رسالتي؟", en: "When did you realize you were starting to look forward to my messages?")),
        "story-r9-t7-v2": .init(text: .init(ar: "وش مفاجأة سويتها لي وفيها تفصيل حلو للحين ما أدري عنه؟ وش كواليسها؟", en: "Which surprise did you plan for me that has a lovely detail I still don't know? Tell me what went on behind the scenes.")),
        "story-r9-t9-v2": .init(title: .init(ar: "ما تمسك الضحكة", en: "You cannot help laughing"), text: .init(ar: "وش حركة بسيطة مني تضحكك حتى لو حاولت تمسك ضحكتك؟", en: "What little thing I do makes you laugh even when you try not to?")),
        "timed-001": .init(text: .init(ar: "اختاروا كلمة تمنعونها في السالفة. كل واحد يقول أربع جمل عن الأكل بدون ما يستخدمها. اللي يغلط يعيد جملته بطريقة تضحك.", en: "Choose a word to ban from the conversation. Each say four sentences about food without using it. If you slip, repeat your sentence in a funny way."), role: "together"),
        "timed-002": .init(text: .init(ar: "واحد يحرك يده فوق أو تحت أو يمين أو يسار، والثاني يسوي العكس. بعد أربع حركات بدّلوا.", en: "One moves a hand up, down, left or right while the other moves in the opposite direction. Swap after four moves.")),
        "timed-003": .init(text: .init(ar: "مثّلوا إنكم بتطلبون عشا: واحد يقول «أي شي»، والثاني يقترح ثلاث أكلات. اللي قال «أي شي» يرفض كل اقتراح بعذر مضحك من عنده. بعدها بدّلوا.", en: "Act out ordering dinner: one of you says “Anything,” and the other suggests three dishes. The person who said “Anything” invents a funny excuse to reject each one. Then switch.")),
        "timed-006": .init(text: .init(ar: "طالعوا بعض بجدية. كل واحد يقلّد بلطف طريقة الثاني وهو يقول جملة دايم يسمعها منه. مين يضحك أول؟", en: "Look at each other with a straight face. Take turns gently mimicking how your partner says a familiar line. Who laughs first?")),
        "timed-013": .init(text: .init(ar: "مثّلوا مكالمة: واحد يبي غرض من البيت بس ناسي اسمه، ويوصفه للثاني عشان يخمّنه. بعدها بدّلوا.", en: "Act out a phone call: one of you needs something from home but cannot remember its name. Describe it for your partner to guess, then switch.")),
        "timed-014": .init(text: .init(ar: "اللي عليه الدور يختار أكلة أو كتاب أو أغنية على ذوق الطرف الثاني، ويمدح اختياره كأنه ناقد مشهور.", en: "Whoever has the turn picks a dish, book or song their partner would enjoy and praises the choice like a famous critic.")),
        "timed-015": .init(text: .init(ar: "واحد يقول «بنمر مكان واحد بس»، والثاني يخترع ثلاث محطات زيادة، وحدة بعد وحدة. بعدها بدّلوا.", en: "One says, “Just one quick stop.” Their partner invents three more stops, one at a time. Then switch.")),
        "timed-016": .init(text: .init(ar: "قولوا أسماء أكلات بالتناوب، كل اسم يبدأ بآخر حرف مسموع من اللي قبله. جربوا خمس كلمات.", en: "Take turns naming foods. Each name starts with the last sound of the previous one. Try five words.")),
        "timed-021": .init(text: .init(ar: "واحد يقلّد بلطف طريقة حماس الثاني لشي يحبه، والثاني يخمّن وش الشي. بعدها بدّلوا.", en: "Take turns gently mimicking your partner’s excitement about something they love. Your partner guesses what it is.")),
        "timed-023": .init(title: .init(ar: "غزل بكلام جديد", en: "Fresh words for flirting"), text: .init(ar: "تغزّلوا ببعض بدون كلمات «أحبك» و«حلو» و«جميل» أو صيغة منها. كل واحد يطلع بجملة من عنده.", en: "Flirt with each other without saying “I love you,” “cute” or “beautiful,” or a variation of those. Each come up with your own line."), tags: ["expression", "appreciation", "invention", "romance"]),
        "timed-025": .init(title: .init(ar: "والله إني خلصت", en: "Done, honestly"), text: .init(ar: "واحد يمثل إنه توّه يبدأ يتجهز للطلعة ويقول «والله إني خلصت!»، والثاني يرد عليه بنظرة بس. بعدها بدّلوا.", en: "One of you acts as though you have only just started getting ready and says, “I’m done, honestly!” Your partner answers with just a look. Then switch.")),
        "timed-029": .init(text: .init(ar: "اختاروا كلمة، وكل واحد يقول كلمة على نفس قافيتها. حاولوا توصلون خمس كلمات مختلفة.", en: "Choose a word and take turns finding rhyming words. Try to reach five different words."), role: "together"),
        "timed-032": .init(title: .init(ar: "حركتنا", en: "Our little move"), text: .init(ar: "اخترعوا حركة خفيفة تسوونها سوا إذا اشتغلت أغنية تحبونها. جربوها الحين إذا ودكم الاثنين.", en: "Make up a little move you could do together when a song you love comes on. Try it now if you both want to.")),
        "timed-033": .init(text: .init(ar: "اتفقوا على ثلاث حركات يد بسيطة. كل واحد يختار حركة في باله، وسوّوها بنفس اللحظة. جربوا ثلاث مرات وشوفوا متى تتطابقون.", en: "Agree on three simple hand moves. Privately pick one each and perform them at the same moment. Try three times and see when you match.")),
        "timed-042": .init(text: .init(ar: "واحد يحكي بداية موقف طريف صار له فعلًا ويوقف قبل النهاية. الثاني يتوقع وش صار، وبعدها صاحب السالفة يقول النهاية الحقيقية. بدّلوا.", en: "One of you tells the start of a funny thing that really happened to them and stops before the ending. Their partner predicts what happened, then the storyteller reveals the real ending. Switch.")),
        "timed-043": .init(text: .init(ar: "واحد يبدأ جملة دايم يسمعها من الثاني ويوقف قبل يكملها. الثاني يخترع لها نهاية جديدة تضحك. بعدها بدّلوا.", en: "One of you starts a line they often hear from their partner and stops before finishing. Their partner invents a funny new ending. Then switch.")),
        "timed-045": .init(text: .init(ar: "واحد يمثل إنه يورّي الثاني هدية اختارها له، كأنه يفك تغليفها قدامه. والثاني يمثل ردة فعله. كل هذا بدون كلام، وبعدها بدّلوا.", en: "One of you mimes showing your partner a gift you picked for them, as if unwrapping it in front of them. Their partner acts out their reaction. No talking, then switch.")),
        "timed-048": .init(text: .init(ar: "واحد يشرح طريقة طبخة يعرفها الثاني بدون ما يقول اسمها، والثاني يخمّن وش هي. بعدها بدّلوا.", en: "Describe how to make a dish your partner knows without naming it. They guess the dish, then you switch."), stage: 2),
        "timed-056": .init(text: .init(ar: "وش أكثر لقطة ضحكتكم في هالجلسة؟ اختاروا وحدة وعيشوها مرة ثانية بنفس الحركة أو الجملة.", en: "Which moment made you laugh most in this session? Pick one and replay the gesture or line.")),
        "timed-extra-001": .init(title: .init(ar: "قضية آخر قطعة", en: "The missing dessert case"), text: .init(ar: "تخيلوا إن آخر قطعة حلى اختفت. واحد محامي يدافع عن اللي أكلها بعذر مضحك، والثاني قاضي يرد عليه. بعدها بدّلوا.", en: "Imagine the last piece of dessert has vanished. One of you plays a lawyer with a funny defense for whoever ate it; the other plays the judge and replies. Then switch.")),
        "timed-extra-009": .init(text: .init(ar: "اخترعوا مهنة غريبة. واحد يمثل شغلها بدون كلام، والثاني يخمّن وش يسوي. بعدها بدّلوا.", en: "Invent an unusual job. One acts out the work without speaking while the other guesses what they do. Then swap.")),
        "timed-extra-014": .init(title: .init(ar: "وصل الطلب", en: "Dinner has arrived"), text: .init(ar: "واحد يمثل كيف يدخل البيت وقت وصول طلب الأكل، والثاني يسوي المؤثرات الصوتية للمشهد. بعدها بدّلوا.", en: "One of you acts out walking into the house as the food delivery arrives, while the other creates the sound effects for the scene. Then switch.")),
        "timed-extra-018": .init(text: .init(ar: "واحد يبدأ يمثل موقف يتكرر عندكم بالبيت ويوقف بنصه، والثاني يكمل المشهد من عنده. بعدها بدّلوا.", en: "Start acting out a familiar scene from home and freeze halfway through. Your partner takes over and finishes it. Then switch.")),
    ]
    // END GENERATED PRESENTATION REVIEW

    // Retain legacy card identities for saved sessions, but exclude these from new experiences.
    static let retiredPresentationIDs: Set<String> = retiredEditorialIDs.union(["story-r1-t1-v1", "story-r1-t1-v3", "story-r1-t3-v1", "story-r1-t4-v2", "story-r3-t1-v2", "story-r3-t3-v2", "story-r1-t3-v3", "mind-extra-003", "mind-050", "timed-041", "afterhours-037"])
    private static let openStoryPrompts: [String: Localized] = [
        "story-r1-t1-v2": .init(ar: "لو عندنا روبوت بالبيت، وش أول شغلة بتخلونه يسويها عنكم؟ سولفوا ليه.", en: "If you had a robot at home, what job would you give it first, and why?"),
        "story-r1-t2-v1": .init(ar: "ورّوا بعض النظرة اللي تقول «يلا نمشي» من غير ما تتكلمون.", en: "Show each other the look that says 'Let's go' without a word."),
        "story-r1-t2-v2": .init(ar: "لو تقدرون تلغون شغلة وحدة مزعجة من يومكم، وش بتكون؟", en: "If you could make one annoying daily chore disappear, what would it be?"),
        "story-r1-t2-v3": .init(ar: "لو شفتوا نفسكم بعد عشرين سنة، وش أول سؤال ودكم تسألونهم؟", en: "If you met your future selves twenty years from now, what would you ask first?"),
        "story-r1-t3-v2": .init(ar: "اخترعوا كلمة إذا قالها واحد فيكم يضحك الثاني. جربوها الحين.", en: "Invent a silly word that could make your partner laugh. Try it now."),
        "story-r1-t4-v1": .init(ar: "قولوا لبعض «أنا مستانس معك» بدون ولا كلمة.", en: "Tell each other 'I'm happy to be with you' without saying a word."),
        "story-r1-t4-v3": .init(ar: "وش موقف صار لكم اليوم لو أحد شافه بيضحك؟ سولفوا عنه.", en: "What happened today that would make someone laugh if they saw it? Tell each other about it."),
        "story-r3-t2-v1": .init(ar: "وش أكثر شي أسويه يخليك تحس إني مهتم فيك؟ قولوا لبعض.", en: "What do I do that makes you feel cared for? Tell each other."),
        "story-r3-t2-v2": .init(ar: "وش إحساس تحب تعيشه معي أكثر في أيامنا العادية؟", en: "What feeling would you love to share more often in our everyday life?"),
        "story-r3-t3-v1": .init(ar: "وش شي جديد ودكم تجربونه سوا؟ سولفوا عنه بدون ما ترتبون له الحين.", en: "What new thing would you enjoy trying together? Talk about it without making plans now."),
        "story-r3-t1-v1": .init(ar: "وش مشوار بسيط يغيّر جوكم إذا مليتوا من الروتين؟", en: "What simple outing helps you shake off the routine?")
    ]

    static func presentationCard(_ original: LibraryCard) -> LibraryCard? {
        guard NativeGame.activeGames.contains(where: { $0.rawValue == original.game }),
              !retiredPresentationIDs.contains(original.id) else { return nil }
        var card = original
        if card.game == "story" && card.kind == "choice" {
            guard let prompt = openStoryPrompts[card.id] else { return nil }
            card.text = prompt
            card.kind = ["story-r1-t2-v1", "story-r1-t3-v2", "story-r1-t4-v1"].contains(card.id) ? "action" : "question"
            card.role = "together"
        }
        if let edit = presentationEdits[card.id] {
            if let title = edit.title { card.title = title }
            card.text = edit.text
            if let role = edit.role { card.role = role }
            if let stage = edit.stage { card.stage = stage }
            if let age = edit.age { card.age = age }
            if let tags = edit.tags { card.tags = tags }
            if let options = edit.options { card.options = options }
        }
        if card.game != "mind" { card.options = nil }
        return card
    }

    static func presentationLibrary(_ library: [LibraryCard]) -> [LibraryCard] {
        library.compactMap(presentationCard)
    }

    static func makeCombinedSession(settings: PlayerSettings, library: [LibraryCard], history: [String], shuffle: ([LibraryCard]) -> [LibraryCard] = { $0.shuffled() }) -> NativeSession? {
        // Keep card source IDs for consent, compatibility and catalog parity.
        // Only the public experience and session planner are unified.
        let pool = presentationLibrary(library)
        let eligible = NativeGame.activeGames.flatMap {
            playableCards(game: $0, settings: settings, library: pool)
        }
        let stages = Set(eligible.map(\.stage)).sorted()
        guard !stages.isEmpty else { return nil }
        let seen = history.enumerated().reduce(into: [String: Int]()) { $0[$1.element] = $1.offset }
        let preferred = Set(settings.preferredTags)
        let recent = Set(history.suffix(30).map(conceptID))
        let ordered = shuffle(eligible)
        let target = min(eligible.count, max(settings.rounds, stages.count))
        let paceGuesses = target >= 4 && target < eligible.count
        let capacities = stages.map { stage in eligible.filter { $0.stage == stage }.count }
        var quotas = stages.map { _ in 0 }
        var remaining = target
        while remaining > 0 {
            for index in stages.indices where quotas[index] < capacities[index] && remaining > 0 {
                quotas[index] += 1
                remaining -= 1
            }
        }
        // Make a romantic closing when permitted without increasing the comfort ceiling.
        let finaleStage = stages.last
        var selected: [LibraryCard] = []
        var sourceCounts: [String: Int] = [:]
        for index in stages.indices {
            var available = ordered.filter { $0.stage == stages[index] }
            for slot in 0..<quotas[index] {
                var candidates = available
                let isOpening = selected.isEmpty
                let isFinale = stages[index] == finaleStage && slot == quotas[index] - 1
                // Keep the first guess early. In a mixed session borrow a second eligible
                // guess for the second half without changing its catalog stage or the finale.
                let guesses = sourceCounts["mind", default: 0]
                let laterGuesses = paceGuesses && guesses == 1 && selected.count >= max(2, target / 2) && !isFinale
                    ? ordered.filter { card in
                        card.game == "mind" && card.stage <= stages[index] && !selected.contains { $0.id == card.id }
                    }
                    : []
                let needsChallenge = sourceCounts["timed", default: 0] == 0 && available.contains { $0.game == "timed" }
                let useLaterGuess = !laterGuesses.isEmpty && !needsChallenge
                if useLaterGuess {
                    candidates = laterGuesses
                } else if paceGuesses && guesses > 0 && available.contains(where: { $0.game != "mind" }) {
                    candidates = available.filter { $0.game != "mind" }
                }
                if isOpening {
                    let story = candidates.filter { $0.game == "story" }
                    let introductions = story.filter { $0.intro == true }
                    if !introductions.isEmpty { candidates = introductions }
                    else if !story.isEmpty { candidates = story }
                } else if isFinale {
                    let romance = candidates.filter { $0.game == "afterhours" }
                    if !romance.isEmpty { candidates = romance }
                } else if !useLaterGuess {
                    // Let the stage's lighter, non-romantic mechanics lead where available.
                    let nonRomantic = candidates.filter { $0.game != "afterhours" }
                    if stages[index] < 3 && !nonRomantic.isEmpty { candidates = nonRomantic }
                    // Guessing cards are concentrated in stage 1; challenges span later stages.
                    // Reserve the scarce early slot for guessing, then introduce challenges.
                    let unseenTypes = ["mind", "timed"].filter { sourceCounts[$0, default: 0] == 0 }
                    if let source = unseenTypes.first(where: { type in candidates.contains { $0.game == type } }) {
                        candidates = candidates.filter { $0.game == source }
                    } else if let previous = selected.last {
                        let different = candidates.filter { $0.game != previous.game }
                        if !different.isEmpty { candidates = different }
                    }
                }
                candidates = replayPool(variedIdeas(candidates, after: selected, recent: recent), seen: seen)
                var next = candidates.max { lhs, rhs in
                    func score(_ card: LibraryCard) -> Int {
                        rhythmScore(card, after: selected.last, game: .story)
                        + (preferred.isDisjoint(with: card.tags) ? 0 : 2)
                        - sourceCounts[card.game, default: 0]
                    }
                    return score(lhs) < score(rhs)
                } ?? available[0]
                if useLaterGuess { next.stage = stages[index] }
                selected.append(next)
                sourceCounts[next.game, default: 0] += 1
                available.removeAll { $0.id == next.id }
            }
        }
        var session = NativeSession(game: .story, settings: settings, cards: selected)
        session.reserve = ordered
        session.combinedJourney = true
        session.curatedPresentation = true
        return session
    }

    static func hasPlayableCards(game: NativeGame, settings: PlayerSettings, library: [LibraryCard]) -> Bool {
        !playableCards(game: game, settings: settings, library: library).isEmpty
    }

    static func makeSession(game: NativeGame, settings: PlayerSettings, library: [LibraryCard], history: [String], shuffle: ([LibraryCard]) -> [LibraryCard] = { $0.shuffled() }) -> NativeSession? {
        let age = settings.relationshipAge
        let cards = playableCards(game: game, settings: settings, library: library)
        let seen = history.enumerated().reduce(into: [String: Int]()) { $0[$1.element] = $1.offset }
        let preferred = Set(settings.preferredTags)
        let recentIdeas = Set(history.suffix(30).map(conceptID))
        // Injection is used only for deterministic test ordering; production retains shuffled().
        let ordered = shuffle(cards).sorted { left, right in
            if (seen[left.id] == nil) != (seen[right.id] == nil) { return seen[left.id] == nil }
            if game == .story && (left.intro == true) != (right.intro == true) { return left.intro == true }
            let leftPreference = !preferred.isDisjoint(with: left.tags)
            let rightPreference = !preferred.isDisjoint(with: right.tags)
            if leftPreference != rightPreference { return leftPreference }
            if left.age != right.age { return left.age == age }
            return (seen[left.id] ?? -1) < (seen[right.id] ?? -1)
        }
        let selected: [LibraryCard]
        if game == .story || game == .afterhours || game == .timed {
            let stages = Set(ordered.map(\.stage)).sorted()
            guard !stages.isEmpty else { return nil }
            let target = min(ordered.count, max(settings.rounds, stages.count))
            var quotas = stages.map { _ in 0 }
            let capacities = stages.map { stage in ordered.filter { $0.stage == stage }.count }
            var remaining = target
            while remaining > 0 {
                for index in stages.indices where quotas[index] < capacities[index] && remaining > 0 {
                    quotas[index] += 1
                    remaining -= 1
                }
            }
            var chosen: [LibraryCard] = []
            for index in stages.indices {
                var available = ordered.filter { $0.stage == stages[index] }
                for _ in 0..<quotas[index] {
                    let previous = chosen.last
                    let fresh = available.filter { seen[$0.id] == nil }
                    var candidates = fresh.isEmpty ? available : fresh
                    // Each new story opens with a playful shared choice when possible.
                    if game == .story {
                        if chosen.isEmpty {
                            let introductions = candidates.filter { $0.intro == true }
                            if !introductions.isEmpty { candidates = introductions }
                        } else {
                            // Give the session at least one real activity and one conversation
                            // whenever the current stage and eligible content permit.
                            for kind in ["action", "question"] where !chosen.contains(where: { $0.kind == kind }) {
                                let missing = candidates.filter { $0.kind == kind }
                                if !missing.isEmpty {
                                    candidates = missing
                                    break
                                }
                            }
                        }
                    }
                    candidates = variedIdeas(candidates, after: chosen, recent: recentIdeas)
                    if game == .story, let previous, let link = storyLinks[previous.id],
                       let linked = candidates.first(where: { $0.id == link.0 }) {
                        candidates = [linked]
                    }
                    candidates = replayPool(candidates, seen: seen)
                    // Prefer a change of interaction and emotional theme, without crossing stages.
                    let next = candidates.max { left, right in
                        rhythmScore(left, after: previous, game: game) + (preferred.isDisjoint(with: left.tags) ? 0 : 2) <
                        rhythmScore(right, after: previous, game: game) + (preferred.isDisjoint(with: right.tags) ? 0 : 2)
                    } ?? available[0]
                    chosen.append(next)
                    available.removeAll { $0.id == next.id }
                }
            }
            selected = chosen
        } else if game == .mind {
            var remaining = ordered
            var picks: [LibraryCard] = []
            while !remaining.isEmpty && picks.count < max(1, settings.rounds) {
                let fresh = remaining.filter { seen[$0.id] == nil }
                let candidates = replayPool(variedIdeas(fresh.isEmpty ? remaining : fresh, after: picks, recent: recentIdeas), seen: seen)
                let next = candidates.max { rhythmScore($0, after: picks.last, game: game) < rhythmScore($1, after: picks.last, game: game) } ?? remaining[0]
                picks.append(next)
                remaining.removeAll { $0.id == next.id }
            }
            selected = picks
        } else {
            selected = Array(ordered.prefix(max(1, settings.rounds)))
        }
        guard !selected.isEmpty else { return nil }
        var session = NativeSession(game: game, settings: settings, cards: selected)
        session.reserve = ordered
        return session
    }

    private static func rhythmScore(_ card: LibraryCard, after previous: LibraryCard?, game: NativeGame) -> Int {
        guard let previous else {
            return game == .story && card.intro == true ? 8 : (card.kind == "question" ? 2 : 0)
        }
        let shared = Set(card.tags).intersection(previous.tags)
        var score = card.kind == previous.kind ? 0 : 4
        if shared.isEmpty { score += 3 }
        // Romance and appreciation stay warm, but avoid a run of identical prompts.
        if card.tags.contains("play") && !previous.tags.contains("play") { score += 2 }
        if card.tags.contains("appreciation") && !previous.tags.contains("appreciation") { score += 2 }
        if card.tags.contains("romance") && !previous.tags.contains("romance") && card.stage >= 3 { score += 1 }
        return score
    }

    static func prioritize(_ session: inout NativeSession, history: [String] = []) {
        guard session.dailyKey == nil, let current = session.card, !(session.index == 0 && current.intro == true) else { return }
        let pathTags = session.journeyPath == "play" ? ["play", "adventure"] : session.journeyPath == "heart" ? ["memories", "appreciation", "support"] : session.journeyPath == "wonder" ? ["plans", "expression", "dreams"] : []
        let used = Set(session.cards.map(\.id))
        let role = session.firstRole == "husband" ? "wife" : "husband"
        let previous = session.index > 0 ? session.cards[session.index - 1] : nil
        let seen = history.enumerated().reduce(into: [String: Int]()) { $0[$1.element] = $1.offset }
        let preferred = Set(session.settings.preferredTags)
        func score(_ card: LibraryCard) -> Int {
            let avoided = card.tags.reduce(0) { $0 + (session.skippedTags?[$1] ?? 0) }
            let rhythm = [.story, .afterhours].contains(session.game) ? rhythmScore(card, after: previous, game: session.game) : 0
            let freshness = seen[card.id].map { min(6, max(0, (history.count - 1 - $0) / 5)) } ?? 12
            let preference = preferred.isDisjoint(with: card.tags) ? 0 : 2
            return freshness + rhythm + preference + (Set(card.tags).isDisjoint(with: pathTags) ? 0 : 2) - avoided * 3
        }
        let playedFamilies = Set(session.cards.prefix(session.index).map(ideaFamily))
        let playedConcepts = Set(session.cards.prefix(session.index).map { conceptID($0.id) })
        let recentConcepts = Set(history.suffix(30).map(conceptID))
        func diversity(_ card: LibraryCard) -> Int {
            guard NativeGame.activeGames.contains(session.game) else { return 0 }
            return (playedFamilies.contains(ideaFamily(card)) ? -30 : 0) +
                (playedConcepts.contains(conceptID(card.id)) ? -18 : 0) +
                (recentConcepts.contains(conceptID(card.id)) ? -8 : 0)
        }
        var best = current
        for card in session.reserve ?? [] where !used.contains(card.id) && card.stage == current.stage && ["either", "together", role].contains(card.role) && (session.game != .story || card.kind == current.kind) && (session.combinedJourney != true || card.game == current.game) {
            if score(card) + diversity(card) > score(best) + diversity(best) { best = card }
        }
        session.cards[session.index] = best
    }

    static func doorCards(_ session: NativeSession, history: [String] = []) -> [LibraryCard] {
        let used = Set(session.cards.prefix(session.index).map(\.id))
        var available = (session.reserve ?? Array(session.cards.dropFirst(session.index))).filter {
            !used.contains($0.id) && ["either", "together", session.actor].contains($0.role) &&
            (session.game != .timed || $0.stage == session.stage)
        }
        if session.game == .timed {
            let seen = history.enumerated().reduce(into: [String: Int]()) { $0[$1.element] = $1.offset }
            var result: [LibraryCard] = []
            // Prefer three distinct activities, not just the first three reserve entries.
            while !available.isEmpty && result.count < 3 {
                let styles = Set(result.map(giftStyle))
                let fresh = available.filter { seen[$0.id] == nil }
                let pool = fresh.isEmpty ? available : fresh
                let different = pool.filter { !styles.contains(giftStyle($0)) }
                let diverse = different.isEmpty ? pool : different
                let candidates = replayPool(variedIdeas(diverse, after: Array(session.cards.prefix(session.index)) + result, recent: Set(history.suffix(30).map(conceptID))), seen: seen)
                let candidate = candidates.max { lhs, rhs in
                    rhythmScore(lhs, after: result.last, game: .timed) < rhythmScore(rhs, after: result.last, game: .timed)
                } ?? available[0]
                result.append(candidate)
                available.removeAll { $0.id == candidate.id }
            }
            return result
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
        session.cards.allSatisfy { ($0.game == session.game.rawValue || (session.combinedJourney == true && session.game == .story && ["mind", "timed", "afterhours"].contains($0.game))) && (1...5).contains($0.stage) }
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
        let body = source[start..<end].trimmingCharacters(in: .whitespacesAndNewlines)
        guard self == .privacy else { return body }
        // Keep shared web documentation unchanged; iOS no longer offers an app lock.
        return body
            .replacingOccurrences(of: " قفل التطبيق يستخدم تحقق الجهاز، وقد يعرض Face ID أو رمز الجهاز بحسب المتاح. التطبيق ما يستلم صورة وجهك أو بياناته الحيوية.", with: " لا يطلب تطبيق iOS بصمة الوجه أو رمز الجهاز لبدء اللعب.")
            .replacingOccurrences(of: " The optional app lock uses device authentication, which may offer Face ID or the device passcode. The app does not receive facial images or biometric templates.", with: " The iOS app does not require biometric or passcode authentication to play.")
    }
}
