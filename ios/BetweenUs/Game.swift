import Foundation

struct Localized: Decodable {
    let ar: String
    let en: String

    func text(_ language: Language) -> String {
        language == .ar ? ar : en
    }
}

enum Language: String {
    case ar, en

    static var initial: Self {
        Locale.preferredLanguages.first?.hasPrefix("ar") == true ? .ar : .en
    }

    func text(_ arabic: String, _ english: String) -> String {
        self == .ar ? arabic : english
    }

    func number(_ number: Int) -> String {
        number.formatted(.number.locale(Locale(identifier: self == .ar ? "ar_SA@numbers=arab" : "en")))
    }
}

struct Card: Decodable, Identifiable {
    let id: String
    let age: Int
    let topicId: String
    let topic: Localized
    let instruction: Localized
}

struct Round: Decodable {
    enum Kind: String, Decodable {
        case question, action, surprise
    }

    let phase: Int
    let kind: Kind
    let title: Localized
    let cards: [Card]
}

struct Turn {
    let round: Round
    let card: Card
}

enum Game {
    static let historyKey = "baynana.history.v2"

    static func deck(from bundle: Bundle = .main) -> [Round] {
        guard let url = bundle.url(forResource: "cards", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let deck = try? JSONDecoder().decode([Round].self, from: data),
              deck.count == 12 else { return [] }
        return deck
    }

    static func session(deck: [Round], age: Int, history: [String]) -> [Turn] {
        let ordering = history.enumerated().reduce(into: [String: Int]()) { order, entry in
            order[entry.element] = entry.offset
        }

        return deck.compactMap { round in
            let eligible = round.cards.filter { $0.age == 0 || $0.age == age }
            let unseen = eligible.filter { ordering[$0.id] == nil }
            let tailored = unseen.filter { $0.age == age }
            let options = tailored.isEmpty ? unseen : tailored
            if options.isEmpty {
                return eligible.min { (ordering[$0.id] ?? -1) < (ordering[$1.id] ?? -1) }
                    .map { Turn(round: round, card: $0) }
            }

            let recentByTopic = eligible.reduce(into: [String: Int]()) { recent, card in
                recent[card.topicId] = max(recent[card.topicId] ?? -1, ordering[card.id] ?? -1)
            }
            let oldestTopic = options.map { recentByTopic[$0.topicId] ?? -1 }.min()
            return options.filter { recentByTopic[$0.topicId] == oldestTopic }
                .randomElement()
                .map { Turn(round: round, card: $0) }
        }
    }

    static func remembering(_ card: Card, in history: [String]) -> [String] {
        Array((history.filter { $0 != card.id } + [card.id]).suffix(504))
    }
}
