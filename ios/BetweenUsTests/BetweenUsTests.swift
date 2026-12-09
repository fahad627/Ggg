import XCTest
@testable import BetweenUs

final class BetweenUsTests: XCTestCase {
    func testBundledLibraryIsCompleteAndBilingual() throws {
        let cards = try NativeRules.library()
        XCTAssertGreaterThanOrEqual(cards.count, 1000)
        XCTAssertEqual(Set(cards.map(\.id)).count, cards.count)
        XCTAssertTrue(cards.allSatisfy { !$0.text.ar.isEmpty && !$0.text.en.isEmpty })
        for game in NativeGame.allCases {
            XCTAssertTrue(cards.contains { $0.game == game.rawValue })
        }
    }

    func testEveryGameStartsHiddenWithoutRepeats() throws {
        let cards = try NativeRules.library()
        for game in NativeGame.allCases {
            let session = try XCTUnwrap(NativeRules.makeSession(game: game, settings: PlayerSettings(), library: cards, history: [], unlocked: true))
            XCTAssertEqual(session.phase, "hidden")
            XCTAssertTrue(session.answers.isEmpty)
            XCTAssertTrue(NativeRules.valid(session))
            XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
            XCTAssertTrue(session.cards.allSatisfy { $0.game == game.rawValue })
        }
    }

    func testFreeStoryCannotLoadPaidIslands() throws {
        let cards = try NativeRules.library()
        let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: PlayerSettings(), library: cards, history: [], unlocked: false))
        XCTAssertTrue(session.cards.allSatisfy { !$0.premium && $0.stage == 1 })
        XCTAssertNil(NativeRules.makeSession(game: .afterhours, settings: PlayerSettings(), library: cards, history: [], unlocked: false))
    }

    func testStoryMovesThroughAllFiveIslands() throws {
        let cards = try NativeRules.library()
        let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: PlayerSettings(), library: cards, history: [], unlocked: true))
        XCTAssertEqual(Set(session.cards.map(\.stage)), Set(1...5))
        XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
    }

    func testExcludedTopicsNeverEnterSession() throws {
        let cards = try NativeRules.library()
        var settings = PlayerSettings()
        settings.excludedTags = ["romance", "closeness"]
        let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: settings, library: cards, history: [], unlocked: true))
        XCTAssertTrue(session.cards.allSatisfy { Set($0.tags).isDisjoint(with: settings.excludedTags) })
    }

    func testSessionRoundTripRetainsPrivateHandoffState() throws {
        let cards = try NativeRules.library()
        var session = try XCTUnwrap(NativeRules.makeSession(game: .mind, settings: PlayerSettings(), library: cards, history: [], unlocked: true))
        session.answers["husband"] = "a"
        session.actor = "wife"
        let encoded = try JSONEncoder().encode(session)
        let restored = try JSONDecoder().decode(NativeSession.self, from: encoded)
        XCTAssertEqual(restored.actor, "wife")
        XCTAssertEqual(restored.phase, "hidden")
        XCTAssertEqual(restored.answers["husband"], "a")
        XCTAssertTrue(NativeRules.valid(restored))
    }
    @MainActor
    func testAfterHoursActivityRequiresTwoSeparateRevealsAndConsents() throws {
        let library = try NativeRules.library()
        let action = try XCTUnwrap(library.first { $0.game == "afterhours" && $0.kind == "action" })
        let model = AppModel(persistLocally: false)
        model.archive.settings.sound = false
        model.archive.settings.haptics = false
        model.archive.session = NativeSession(game: .afterhours, settings: model.archive.settings, cards: [action])
        model.timer()
        XCTAssertEqual(model.archive.session?.phase, "hidden")
        model.reveal()
        XCTAssertEqual(model.archive.session?.phase, "consent")
        model.consentToActivity()
        XCTAssertEqual(model.archive.session?.phase, "hidden")
        XCTAssertEqual(model.archive.session?.actor, "wife")
        model.consentToActivity()
        XCTAssertEqual(model.archive.session?.activityConsents.count, 1)
        model.timer()
        XCTAssertNil(model.archive.session?.deadline)
        model.reveal()
        XCTAssertEqual(model.archive.session?.phase, "consent")
        model.consentToActivity()
        XCTAssertEqual(model.archive.session?.phase, "timerReady")
        XCTAssertEqual(model.archive.session?.activityConsents.count, 2)
        model.timer()
        XCTAssertEqual(model.archive.session?.phase, "running")
        XCTAssertNotNil(model.archive.session?.deadline)
    }

    func testCustomCardCannotBypassPaidGameAccess() throws {
        let library = try NativeRules.library()
        var custom = try XCTUnwrap(library.first { $0.game == "afterhours" })
        custom.id = "custom-unpaid-test"
        custom.premium = false
        XCTAssertNil(NativeRules.makeSession(game: .afterhours, settings: PlayerSettings(), library: [custom], history: [], unlocked: false))
    }

}
