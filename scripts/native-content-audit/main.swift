import Foundation

// Compiled with the same Game.swift used in the iPhone app.
// No player data is read: only the bundled editorial catalog.
struct SimilarPair: Codable {
    let firstID: String
    let secondID: String
    let language: String
    let score: Double
    let firstText: String
    let secondText: String
    let crossGame: Bool
}
struct AuditReport: Codable {
    let fullCount: Int
    let activeCount: Int
    let freeCount: Int
    let byGame: [String: Int]
    let byStage: [String: Int]
    let byRole: [String: Int]
    let errors: [String]
    let exactCandidates: [SimilarPair]
    let lexicalCandidates: [SimilarPair]
    let limitation: String
}
func normalized(_ text: String) -> String {
    let folded = text.folding(options: [.caseInsensitive, .diacriticInsensitive], locale: Locale(identifier: "ar"))
        .replacingOccurrences(of: "[أإآ]", with: "ا", options: .regularExpression)
        .replacingOccurrences(of: "ى", with: "ي")
        .replacingOccurrences(of: "ـ", with: "")
        .replacingOccurrences(of: "[^\\p{L}\\p{N}]+", with: " ", options: .regularExpression)
    return folded.trimmingCharacters(in: .whitespacesAndNewlines)
}
let stopWords = Set("وش لو كل واحد الثاني كيف شي شيء مع بعض سوا ودك ودكم لكم من في على اللي إذا اذا الحين كان هالليلة ليلة الليلة قولوا يكون لما طرف انا انت the a an to of if you your each one and or it is i me my we our for would what how could do that this in on with when then just like partner together both let take say tell".split(separator: " ").map { normalized(String($0)) })
func tokens(_ text: String) -> Set<String> {
    Set(normalized(text).split(separator: " ").map(String.init).filter { $0.count > 2 && !stopWords.contains($0) })
}
func cosine(_ a: Set<String>, _ b: Set<String>) -> Double {
    let common = a.intersection(b).count
    guard common >= 2 else { return 0 }
    return Double(common) / sqrt(Double(a.count * b.count))
}
func csv(_ value: String) -> String {
    // Neutralize leading spreadsheet formula characters; quote commas/newlines.
    let first = value.trimmingCharacters(in: .whitespacesAndNewlines).first
    let safe = first.map { "=+-@".contains($0) } == true ? "'" + value : value
    return "\"" + safe.replacingOccurrences(of: "\"", with: "\"\"") + "\""
}
// Editorial routing only: a topic tag suggests a reference for human review.
// This is not evidence that a specific card was derived from or validated by a book.
func referenceThemes(_ card: LibraryCard) -> [String] {
    let tags = Set(card.tags)
    var themes: [String] = []
    if card.game == "mind" || !tags.isDisjoint(with: ["preferences", "memories", "dreams"]) { themes.append("Gottman: love maps") }
    if tags.contains("appreciation") { themes.append("Gottman: fondness; Algoe: gratitude") }
    if !tags.isDisjoint(with: ["support", "care", "conversation", "expression"]) { themes.append("Gottman: turning toward; Johnson: emotional responsiveness") }
    if !tags.isDisjoint(with: ["plans", "dreams", "time-together", "home"]) { themes.append("Gottman: shared meaning; Eight Dates") }
    if !tags.isDisjoint(with: ["play", "adventure", "acting", "invention", "travel"]) { themes.append("Eight Dates: fun/adventure; Aron: shared novelty") }
    if !tags.isDisjoint(with: ["romance", "closeness"]) { themes.append("Eight Dates: intimacy; Johnson: safe connection") }
    return themes.isEmpty ? ["manual topic classification required"] : themes
}

func run() throws {
    guard CommandLine.arguments.count == 3 else {
        throw NSError(domain: "NativeAudit", code: 1, userInfo: [NSLocalizedDescriptionKey: "Usage: audit <library.json> <output-directory>"])
    }
    let file = URL(fileURLWithPath: CommandLine.arguments[1])
    let output = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
    try FileManager.default.createDirectory(at: output, withIntermediateDirectories: true)
    let all = try NativeRules.library(data: Data(contentsOf: file))
    let games = Set(NativeGame.activeGames.map(\.rawValue))
    let active = all.filter { games.contains($0.game) }.sorted { $0.id < $1.id }
    var errors: [String] = []
    if all.count != 1062 { errors.append("Expected current baseline of 1062 cards; got \(all.count)") }
    if active.count != 726 { errors.append("Expected current baseline of 726 active cards; got \(active.count)") }
    for card in active {
        if [card.title.ar, card.title.en, card.text.ar, card.text.en].contains(where: { normalized($0).isEmpty }) { errors.append("\(card.id): missing bilingual text") }
        if !(1...5).contains(card.stage) || !["husband", "wife", "either", "together"].contains(card.role) { errors.append("\(card.id): invalid stage/role") }
        if card.kind == "choice" && (card.options?.count != 3 || Set(card.options?.map(\.id) ?? []).count != 3 || card.options?.contains(where: { normalized($0.label.ar).isEmpty || normalized($0.label.en).isEmpty }) == true) { errors.append("\(card.id): invalid choice options") }
    }
    for card in active where card.kind == "choice" {
        if let options = card.options {
            let arLabels = Set(options.map { normalized($0.label.ar) })
            let enLabels = Set(options.map { normalized($0.label.en) })
            if arLabels.count != options.count || enLabels.count != options.count { errors.append("\(card.id): repeated choice labels") }
        }
    }
    let ar = active.map { tokens($0.text.ar) }, en = active.map { tokens($0.text.en) }
    let nar = active.map { normalized($0.text.ar) }, nen = active.map { normalized($0.text.en) }
    var exact: [SimilarPair] = [], lexical: [SimilarPair] = []
    for i in active.indices {
        for j in active.indices where j > i {
            for (language, n, token) in [("ar", nar, ar), ("en", nen, en)] {
                let a = active[i], b = active[j]
                let same = !n[i].isEmpty && n[i] == n[j]
                let score = same ? 1.0 : cosine(token[i], token[j])
                guard same || score >= 0.50 else { continue }
                let pair = SimilarPair(firstID: a.id, secondID: b.id, language: language, score: score, firstText: language == "ar" ? a.text.ar : a.text.en, secondText: language == "ar" ? b.text.ar : b.text.en, crossGame: a.game != b.game)
                if same { exact.append(pair) } else { lexical.append(pair) }
            }
        }
    }
    lexical.sort { $0.score > $1.score }
    func counts(_ values: [String]) -> [String: Int] { values.reduce(into: [:]) { $0[$1, default: 0] += 1 } }
    let encoder = JSONEncoder()
    encoder.outputFormatting = [.prettyPrinted, .sortedKeys, .withoutEscapingSlashes]
    try encoder.encode(active).write(to: output.appendingPathComponent("native-library.json"))
    var rows = ["id,game,stage,age,kind,role,preview,title_ar,text_ar,title_en,text_en,options_ar,options_en,reference_themes_suggested,reference_status,review_status"]
    for card in active {
        let optionsAR = card.options?.map { $0.label.ar }.joined(separator: " | ") ?? ""
        let optionsEN = card.options?.map { $0.label.en }.joined(separator: " | ") ?? ""
        let themes = referenceThemes(card).joined(separator: " | ")
        let fields: [String] = [
            card.id, card.game, String(card.stage), String(card.age),
            card.kind, card.role, String(NativeRules.legacyWebPreviewCard(card)),
            card.title.ar, card.text.ar, card.title.en, card.text.en,
            optionsAR, optionsEN, themes, "suggested_not_verified", "needs_human_review"
        ]
        rows.append(fields.map(csv).joined(separator: ","))
    }
    try ("\u{FEFF}" + rows.joined(separator: "\n") + "\n").write(to: output.appendingPathComponent("native-inventory.csv"), atomically: true, encoding: .utf8)
    let curated = NativeRules.presentationLibrary(all).map { original in
        var card = original
        card.premium = !NativeRules.legacyWebPreviewCard(card)
        return card
    }.sorted { $0.id < $1.id }
    try encoder.encode(curated).write(to: output.appendingPathComponent("native-presentation-library.json"))
    let checkedIn = try JSONDecoder().decode([LibraryCard].self, from: Data(contentsOf: file.deletingLastPathComponent().appendingPathComponent("presentation-library.json")))
    if curated != checkedIn.sorted(by: { $0.id < $1.id }) { errors.append("Rendered native catalog differs from content/presentation-library.json; regenerate and review before release") }
    for card in curated where card.game != "mind" && (card.options != nil || card.kind == "choice") { errors.append("\(card.id): closed prompt in new presentation") }
    for language in [Language.ar, .en] {
        var seen: [String: String] = [:]
        for card in curated {
            let text = normalized(card.text.text(language))
            if let other = seen[text] { errors.append("\(card.id): presentation duplicate of \(other) in \(language)") }
            seen[text] = card.id
        }
    }
    // Verify the real iOS planner has no purchase gate for any presented card.
    let nativePresented = NativeRules.presentationLibrary(all)
    var eligibleIDs = Set<String>()
    for age in 1...5 {
        var settings = PlayerSettings()
        settings.relationshipAge = age
        settings.level = 5
        settings.partnerLevel = 5
        let sessions = [
            NativeRules.makeCombinedSession(settings: settings, library: all, history: []),
            NativeRules.makeSession(game: .afterhours, settings: settings, library: nativePresented, history: [])
        ]
        for session in sessions {
            guard let session = session, NativeRules.canResume(session) else {
                errors.append("Paid-app planner could not start or resume a supported experience")
                continue
            }
            eligibleIDs.formUnion(((session.reserve ?? []) + session.cards).map(\.id))
        }
    }
    if eligibleIDs != Set(nativePresented.map(\.id)) {
        errors.append("Paid-app eligible pool does not cover the complete presented library")
    }
    for card in nativePresented {
        var settings = PlayerSettings()
        settings.relationshipAge = card.age == 0 ? 1 : card.age
        settings.level = 5
        settings.partnerLevel = 5
        guard let game = NativeGame(rawValue: card.game),
              let session = NativeRules.makeSession(game: game, settings: settings, library: [card], history: []),
              session.card?.id == card.id else {
            errors.append("Paid-app individual card not selectable: \(card.id)")
            continue
        }
    }
    try encoder.encode(eligibleIDs.sorted()).write(to: output.appendingPathComponent("ios-paid-app-eligible-ids.json"))
    print("Paid-app eligible catalog: \(eligibleIDs.count)/\(nativePresented.count)")
    let report = AuditReport(fullCount: all.count, activeCount: active.count, freeCount: active.filter(NativeRules.legacyWebPreviewCard).count, byGame: counts(active.map(\.game)), byStage: counts(active.map { "\($0.game):\($0.stage)" }), byRole: counts(active.map(\.role)), errors: errors, exactCandidates: exact, lexicalCandidates: lexical, limitation: "Lexical candidates are not confirmed semantic duplicates. Native source is evaluated, but human review of meaning, dialect, choice quality and emotional pacing remains required.")
    try encoder.encode(report).write(to: output.appendingPathComponent("native-audit.json"))
    print("Native cards: \(active.count)/\(all.count); curated presentation: \(curated.count); exact candidates: \(exact.count); lexical candidates: \(lexical.count); structural errors: \(errors.count)")
    if !errors.isEmpty { throw NSError(domain: "NativeAudit", code: 2, userInfo: [NSLocalizedDescriptionKey: errors.joined(separator: "\n")]) }
}
try run()
