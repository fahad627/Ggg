import XCTest
import AVFoundation
@testable import BetweenUs

final class BetweenUsTests: XCTestCase {
    func testBothPartnerLimitsConstrainAllStoryIslands() throws {
        var settings = PlayerSettings()
        settings.level = 5
        settings.partnerLevel = 2
        let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: settings, library: NativeRules.library(), history: []))
        XCTAssertTrue(session.cards.allSatisfy { $0.stage <= 2 })
        XCTAssertEqual(session.cards.first?.kind, "choice")
    }

    @MainActor
    func testStoryChoiceIsSharedAndAdvancesWithoutHandoff() throws {
        let model = AppModel(persistLocally: false)
        model.start(.story)
        XCTAssertEqual(model.archive.session?.phase, "prompt")
        XCTAssertEqual(model.archive.session?.card?.kind, "choice")
        model.answer("a")
        XCTAssertTrue(model.archive.session?.answers.isEmpty == true)
        model.next(done: true)
        XCTAssertEqual(model.archive.session?.phase, "prompt")
        XCTAssertEqual(model.archive.session?.index, 1)
        XCTAssertNil(model.archive.session?.journeyPath)
    }

    @MainActor
    func testLegacyStoryPathResumesWithoutSelectionOrSkipping() throws {
        let model = AppModel(persistLocally: false)
        model.start(.story)
        model.archive.session?.phase = "path"
        let id = model.archive.session?.card?.id
        let index = model.archive.session?.index
        model.resumeLegacyStoryPath()
        XCTAssertEqual(model.archive.session?.phase, "prompt")
        XCTAssertEqual(model.archive.session?.card?.id, id)
        XCTAssertEqual(model.archive.session?.index, index)
    }

    @MainActor
    func testPresentedJourneyUsesOneExperienceAndOpenConversation() throws {
        XCTAssertEqual(NativeGame.presentedGames, [.story])
        let library = try NativeRules.library()
        let curated = NativeRules.presentationLibrary(library)
        XCTAssertTrue(curated.allSatisfy { $0.game == "mind" || ($0.options == nil && $0.kind != "choice") })
        XCTAssertTrue(curated.allSatisfy { !NativeRules.retiredPresentationIDs.contains($0.id) })
        let session = try XCTUnwrap(NativeRules.makeCombinedSession(settings: PlayerSettings(), library: library, history: []))
        XCTAssertTrue(NativeRules.valid(session))
        XCTAssertEqual(session.cards.first?.game, "story")
        XCTAssertTrue(session.cards.contains { $0.game == "mind" })
        XCTAssertTrue(session.cards.contains { $0.game == "timed" })
        XCTAssertTrue(session.cards.contains { $0.game == "afterhours" })
        XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
        let model = AppModel(persistLocally: false)
        model.start(.story, presented: true)
        XCTAssertEqual(model.archive.session?.combinedJourney, true)
        var guessers: [String] = []
        for _ in 0..<100 {
            guard let round = model.archive.session, !round.isFinished else { break }
            XCTAssertTrue(NativeRules.valid(round))
            let encoded = try JSONEncoder().encode(round)
            model.archive.session = try JSONDecoder().decode(NativeSession.self, from: encoded)
            if round.roundGame == .mind {
                XCTAssertEqual(round.phase, "answer")
                let choice = try XCTUnwrap(round.card?.options?.first?.id)
                model.answer(choice)
                XCTAssertEqual(model.archive.session?.phase, "guess")
                let guessingRound = try XCTUnwrap(model.archive.session)
                guessers.append(guessingRound.actor)
                if guessers.count == 2 {
                    model.pause()
                    XCTAssertTrue(model.resume())
                    XCTAssertEqual(model.archive.session?.stage, guessingRound.stage)
                    XCTAssertEqual(model.archive.session?.phase, "guess")
                    XCTAssertEqual(model.archive.session?.answers, guessingRound.answers)
                }
                model.revealMindChoice()
                XCTAssertEqual(model.archive.session?.phase, "mindReveal")
                model.judgeMind(correct: true)
                XCTAssertEqual(model.archive.session?.index, round.index + 1)
            } else {
                if round.phase == "consent" { model.consentToActivity() }
                model.next(done: true)
                XCTAssertEqual(model.archive.session?.index, round.index + 1)
            }
        }
        XCTAssertEqual(guessers.count, 2)
        XCTAssertEqual(Set(guessers), ["husband", "wife"])
        XCTAssertTrue(model.archive.session?.isFinished == true)
        XCTAssertEqual(model.archive.session?.completed, model.archive.session?.cards.count)
    }

    func testDefaultUnifiedJourneyIncludesGuessingBeforeLeavingStageOne() throws {
        let library = try NativeRules.library()
        for age in 1...5 {
            var settings = PlayerSettings()
            settings.relationshipAge = age
            settings.level = 5
            settings.partnerLevel = 5
            settings.rounds = 10
            for reverse in [false, true] {
                let shuffle: ([LibraryCard]) -> [LibraryCard] = { cards in
                    reverse ? Array(cards.reversed()) : cards
                }
                let session = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: library, history: [], shuffle: shuffle))
                XCTAssertEqual(session.cards.count, 10)
                XCTAssertEqual(session.cards.first?.game, "story")
                let guesses = session.cards.enumerated().filter { $0.element.game == "mind" }
                XCTAssertEqual(guesses.count, 2)
                XCTAssertEqual(guesses.first?.element.stage, 1)
                XCTAssertTrue(guesses.last.map { $0.offset >= 5 && $0.element.stage > 1 } == true)
                XCTAssertTrue(session.cards.contains { $0.game == "timed" })
                XCTAssertEqual(session.cards.last?.game, "afterhours")
                XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
                XCTAssertTrue(NativeRules.valid(session))
            }
        }
    }

    @MainActor
    func testExcludingRomanceFiltersBundledAndLegacyCustomCards() throws {
        let model = AppModel(persistLocally: false)
        model.addCustom(title: "لنا", englishTitle: "For us", text: "كلام حب", english: "Words of love", game: .afterhours)
        let custom = try XCTUnwrap(model.archive.customCards.first)
        let catalog = NativeRules.presentationLibrary(model.library + [custom])
        let flirt = try XCTUnwrap(catalog.first { $0.id == "timed-023" })
        let conversation = try XCTUnwrap(catalog.first { $0.id == "story-r1-t4-v3" })
        var settings = PlayerSettings()
        settings.excludedTags = ["romance"]
        settings.rounds = 500
        let plan = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: model.library + [custom], history: []))
        XCTAssertFalse(plan.cards.contains { $0.game == "afterhours" || $0.tags.contains("romance") })
        XCTAssertEqual(Set(plan.cards.map(\.id)), Set(plan.reserve?.map(\.id) ?? []))
        var saved = NativeSession(game: .story, settings: settings, cards: [flirt, custom, conversation])
        saved.combinedJourney = true
        saved.reserve = saved.cards
        model.archive.session = saved
        XCTAssertTrue(model.resume())
        XCTAssertEqual(model.archive.session?.cards.map(\.id), [conversation.id])
        XCTAssertEqual(model.archive.session?.reserve?.map(\.id), [conversation.id])
    }

    func testUnifiedJourneyCanExhaustEligiblePoolAndClosesWithRomance() throws {
        let library = try NativeRules.library()
        let curated = NativeRules.presentationLibrary(library)
        for age in 1...5 {
            for level in 1...5 {
                var settings = PlayerSettings()
                settings.relationshipAge = age
                settings.partnerLevel = level
                settings.rounds = 500
                let expected = curated.filter { ($0.age == 0 || $0.age == age) && $0.stage <= level }
                let session = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: library, history: []))
                XCTAssertTrue(NativeRules.valid(session))
                XCTAssertEqual(Set(session.cards.map(\.id)), Set(expected.map(\.id)))
                XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
                settings.rounds = 10
                let short = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: library, history: []))
                if level >= 3 && expected.contains(where: { $0.game == "afterhours" && $0.stage == short.cards.last?.stage }) {
                    XCTAssertTrue(short.cards.contains { $0.game == "afterhours" })
                }
            }
        }
    }

    @MainActor
    func testRomanticCardInUnifiedJourneyPreservesConsentAndLegacyResume() throws {
        let model = AppModel(persistLocally: false)
        let cards = NativeRules.presentationLibrary(model.library)
        let romantic = try XCTUnwrap(cards.first { $0.game == "afterhours" && NativeRules.requiresConsent($0) })
        var settings = PlayerSettings()
        settings.relationshipAge = romantic.age == 0 ? 1 : romantic.age
        let session = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: [romantic], history: []))
        model.archive.session = session
        model.reveal()
        XCTAssertEqual(model.archive.session?.phase, "consent")
        model.next(done: true)
        XCTAssertEqual(model.archive.session?.index, 0)
        model.consentToActivity()
        model.next(done: true)
        XCTAssertTrue(model.archive.session?.isFinished == true)
        model.archive.session = NativeSession(game: .afterhours, settings: settings, cards: [romantic])
        XCTAssertTrue(model.resume())
        XCTAssertEqual(model.archive.session?.card?.id, romantic.id)
        XCTAssertEqual(model.archive.session?.game.presentedGame, .story)
    }

    func testCuratedSessionsRespectBothLimits() throws {
        let library = try NativeRules.library()
        let curated = Dictionary(uniqueKeysWithValues: NativeRules.presentationLibrary(library).map { ($0.id, $0) })
        for age in 1...5 {
            for level in 1...5 {
                var settings = PlayerSettings()
                settings.relationshipAge = age
                settings.partnerLevel = level
                let session = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: library, history: []))
                XCTAssertTrue(NativeRules.valid(session))
                XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
                XCTAssertTrue(session.cards.allSatisfy { $0.stage <= level && ($0.age == 0 || $0.age == age) })
                for card in session.cards {
                    let original = try XCTUnwrap(curated[card.id])
                    var expected = original
                    if original.game == "mind" {
                        // Only the planned position of a guess may advance beyond its catalog stage.
                        XCTAssertGreaterThanOrEqual(card.stage, original.stage)
                        expected.stage = card.stage
                    }
                    XCTAssertEqual(card, expected)
                }
                XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())

            }
        }
    }

    @MainActor
    func testCuratedResumeDropsRetiredPromptAndItsSecretAnswer() throws {
        let model = AppModel(persistLocally: false)
        let retired = try XCTUnwrap(model.library.first { $0.id == "mind-007" })
        let retained = try XCTUnwrap(model.library.first { $0.id == "mind-003" })
        var saved = NativeSession(game: .story, settings: PlayerSettings(), cards: [retired, retained])
        saved.curatedPresentation = true
        saved.combinedJourney = true
        saved.reserve = [retired, retained]
        saved.phase = "guess"
        saved.answers = ["husband": "a"]
        model.archive.session = saved
        XCTAssertTrue(model.resume())
        let restored = try XCTUnwrap(model.archive.session)
        XCTAssertEqual(restored.card?.id, retained.id)
        XCTAssertTrue(restored.answers.isEmpty)
        XCTAssertEqual(restored.phase, "answer")
        XCTAssertFalse(restored.reserve?.contains { $0.id == retired.id } == true)
    }

    @MainActor
    func testPresentedInvitationsNeverUseRetiredOrClosedConversationCards() throws {
        let model = AppModel(persistLocally: false)
        let curatedIDs = Set(NativeRules.presentationLibrary(model.library).map(\.id))
        for day in 0..<28 {
            let date = Date(timeIntervalSince1970: Double(day * 86400))
            model.startDaily(date: date, presented: true)
            let daily = try XCTUnwrap(model.archive.session)
            XCTAssertTrue(NativeGame.presentedGames.contains(daily.game))
            XCTAssertTrue(daily.cards.allSatisfy { curatedIDs.contains($0.id) })
            model.startWeekly(date: date, presented: true)
            let weekly = try XCTUnwrap(model.archive.session)
            XCTAssertTrue(NativeGame.presentedGames.contains(weekly.game))
            XCTAssertTrue(weekly.cards.allSatisfy { curatedIDs.contains($0.id) })
        }
    }

    func testActiveCatalogMatchesFourExperiences() {
        XCTAssertEqual(NativeGame.activeGames, [.story, .mind, .timed, .afterhours])
        XCTAssertTrue(NativeGame.activeGames.contains(WeeklyInvitation.game))
    }

    func testBundledLibraryIsCompleteAndBilingual() throws {
        let cards = try NativeRules.library()
        XCTAssertGreaterThanOrEqual(cards.count, 1000)
        XCTAssertEqual(Set(cards.map(\.id)).count, cards.count)
        XCTAssertTrue(cards.allSatisfy { !$0.text.ar.isEmpty && !$0.text.en.isEmpty })
        for game in NativeGame.allCases {
            XCTAssertTrue(cards.contains { $0.game == game.rawValue })
        }
    }

    func testNativeActiveLibraryEditorialIntegrity() throws {
        let cards = try NativeRules.library().filter { card in
            NativeGame.activeGames.contains { $0.rawValue == card.game }
        }
        XCTAssertEqual(cards.count, 726)
        XCTAssertEqual(Set(cards.map(\.id)).count, cards.count)
        XCTAssertEqual(cards.filter(NativeRules.legacyWebPreviewCard).count, 158)
        for card in cards {
            XCTAssertFalse(card.title.ar.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty, card.id)
            XCTAssertFalse(card.title.en.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty, card.id)
            XCTAssertFalse(card.text.ar.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty, card.id)
            XCTAssertFalse(card.text.en.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty, card.id)
            if card.kind == "choice" {
                let options = try XCTUnwrap(card.options, card.id)
                XCTAssertEqual(options.count, 3, card.id)
                XCTAssertEqual(Set(options.map(\.id)).count, options.count, card.id)
                XCTAssertTrue(options.allSatisfy { !$0.label.ar.isEmpty && !$0.label.en.isEmpty }, card.id)
            }
            if card.game == "timed" {
                XCTAssertNil(card.duration, card.id)
                XCTAssertFalse(card.text.ar.contains("المؤقت"), card.id)
                XCTAssertFalse(card.text.en.lowercased().contains("timer"), card.id)
            }
            if card.text.ar.hasPrefix("يا زوج،") { XCTAssertEqual(card.role, "husband", card.id) }
            if card.text.ar.hasPrefix("يا زوجة،") { XCTAssertEqual(card.role, "wife", card.id) }
        }
    }

    func testReviewedCardsReachFinalNativeCatalogIncludingExtras() throws {
        let library = try NativeRules.library()
        let cards = Dictionary(uniqueKeysWithValues: library.map { ($0.id, $0) })
        let shared = try XCTUnwrap(cards["afterhours-010"])
        XCTAssertEqual(shared.role, "together")
        XCTAssertTrue(shared.text.ar.contains("كل واحد يكمل للثاني"))
        let husband = try XCTUnwrap(cards["story-r6-t3-v1"])
        XCTAssertEqual(husband.role, "husband")
        XCTAssertEqual(husband.stage, 3)
        XCTAssertTrue(husband.text.ar.contains("إنها تحبه"))
        let bonus = try XCTUnwrap(cards["mind-extra-012"])
        XCTAssertEqual(bonus.options?.map(\.id), ["a", "b", "c"])
        XCTAssertTrue(bonus.text.ar.contains("ولا ريال"))
        XCTAssertTrue(bonus.text.en.contains("without spending"))
        let schedule = try XCTUnwrap(cards["mind-045"])
        XCTAssertEqual(schedule.options?.last?.label.ar, "بدون مواعيد")
        let challenge = try XCTUnwrap(cards["timed-extra-017"])
        XCTAssertEqual(challenge.role, "together")
        XCTAssertTrue(challenge.text.ar.contains("حركة واحدة"))
        XCTAssertNil(challenge.duration)
    }

    func testFourExperiencesHaveDistinctInteractionContracts() throws {
        let library = try NativeRules.library()
        let story = library.filter { $0.game == "story" }
        let mind = library.filter { $0.game == "mind" }
        let challenges = library.filter { $0.game == "timed" }
        let evening = library.filter { $0.game == "afterhours" }
        XCTAssertEqual(story.count, 504)
        XCTAssertEqual(mind.count, 74)
        XCTAssertEqual(challenges.count, 74)
        XCTAssertEqual(evening.count, 74)
        XCTAssertTrue(mind.allSatisfy { $0.kind == "choice" && $0.options?.count == 3 })
        XCTAssertTrue(challenges.allSatisfy { $0.kind == "action" && $0.duration == nil })
        XCTAssertTrue(evening.allSatisfy { $0.kind == "action" })
        XCTAssertTrue(story.filter { $0.id.hasPrefix("story-r4-") }.allSatisfy {
            !$0.text.ar.contains("خمّن") && !$0.text.ar.contains("تخمين")
        })
        XCTAssertTrue(NativeRules.requiresConsent(evening.first { $0.id == "afterhours-012" }))
        for card in mind {
            let options = try XCTUnwrap(card.options)
            XCTAssertEqual(Set(options.map { $0.label.ar }).count, 3, card.id)
            XCTAssertEqual(Set(options.map { $0.label.en }).count, 3, card.id)
        }
    }

    func testLightLevelSupportsAllFourGamesWithoutRaisingCeiling() throws {
        let library = try NativeRules.library()
        var settings = PlayerSettings()
        settings.level = 1
        settings.partnerLevel = 1
        for game in NativeGame.activeGames {
            let session = try XCTUnwrap(NativeRules.makeSession(game: game, settings: settings, library: library, history: []))
            XCTAssertTrue(session.cards.allSatisfy { $0.stage == 1 })

        }
    }

    func testDailyRotationVisitsEachMindCardBeforeRepeating() throws {
        let library = try NativeRules.library()
        let start = Date(timeIntervalSince1970: 1_800_000_000)
        let settings = PlayerSettings()
        let count = library.filter { $0.game == "mind" }.count
        let results = try (0..<(count * 4)).compactMap { offset -> String? in
            let day = start.addingTimeInterval(Double(offset) * 86400)
            let session = try XCTUnwrap(NativeRules.dailySession(settings: settings, library: library, date: day))
            return session.game == .mind ? session.card?.id : nil
        }
        XCTAssertEqual(results.count, count)
        XCTAssertEqual(Set(results).count, count)
    }

    @MainActor
    func testEntirelySkippedSessionIsNotCountedAsCompletion() throws {
        let model = AppModel(persistLocally: false)
        model.start(.story)
        let total = try XCTUnwrap(model.archive.session?.cards.count)
        for _ in 0..<total { model.next(done: false) }
        XCTAssertTrue(model.archive.session?.isFinished == true)
        XCTAssertEqual(model.archive.completedSessions, 0)
        XCTAssertEqual(model.archive.completedMoments, 0)
    }

    @MainActor
    func testRefreshSavedCardUsesLatestTextWithoutReusingChoice() throws {
        let model = AppModel(persistLocally: false)
        // Use a deterministic active fixture; legacy random pools also include retired cards.
        let expected = try XCTUnwrap(NativeRules.presentationLibrary(model.library).first { $0.id == "mind-026" })
        var saved = NativeSession(game: .mind, settings: PlayerSettings(), cards: [expected])
        saved.reserve = [expected]
        saved.phase = "answer"
        saved.cards[0].text = .init(ar: "صياغة قديمة", en: "Old wording")
        saved.cards[0].options?[0].label = .init(ar: "خيار قديم", en: "Old choice")
        model.archive.session = saved
        let answer = try XCTUnwrap(expected.options?.first?.id)
        model.answer(answer)
        XCTAssertEqual(model.archive.session?.answers, ["husband": answer])
        model.refreshSavedContent()
        XCTAssertEqual(model.archive.session?.card, expected)
        XCTAssertEqual(model.archive.session?.phase, "answer")
        XCTAssertTrue(model.archive.session?.answers.isEmpty == true)
        // An unchanged prompt must preserve its secret choice on the next refresh.
        model.answer(answer)
        let privateAnswers = model.archive.session?.answers
        model.refreshSavedContent()
        XCTAssertEqual(model.archive.session?.phase, "guess")
        XCTAssertEqual(model.archive.session?.answers, privateAnswers)
    }

    @MainActor
    func testBonusOffersTwoAdditionalTurnsOnlyOnce() throws {
        let model = AppModel(persistLocally: false)
        model.archive.settings.rounds = 4
        model.start(.mind)
        for _ in 0..<4 {
            let option = try XCTUnwrap(model.archive.session?.card?.options?.first?.id)
            model.answer(option)
            model.revealMindChoice()
            model.judgeMind(correct: true)
        }
        XCTAssertEqual(model.archive.session?.phase, "mindBonus")
        XCTAssertEqual(model.archive.completedSessions, 0)
        model.bonus()
        XCTAssertEqual(model.archive.session?.cards.count, 6)
        XCTAssertEqual(model.archive.session?.phase, "answer")
        for _ in 0..<2 {
            let option = try XCTUnwrap(model.archive.session?.card?.options?.first?.id)
            model.answer(option)
            model.revealMindChoice()
            model.judgeMind(correct: true)
        }
        XCTAssertTrue(model.archive.session?.isFinished == true)
        XCTAssertEqual(model.archive.completedSessions, 1)
        XCTAssertEqual(model.archive.session?.guessAttempts?["husband"], 3)
        XCTAssertEqual(model.archive.session?.guessAttempts?["wife"], 3)
    }

    func testReplayRotatesOldestEligibleMindCardAfterExhaustion() throws {
        let library = try NativeRules.library()
        let source = try XCTUnwrap(library.first { $0.game == "mind" && $0.age == 0 })
        var oldest = source
        oldest.id = "rotation-oldest"
        var middle = source
        middle.id = "rotation-middle"
        var newest = source
        newest.id = "rotation-newest"
        var settings = PlayerSettings()
        settings.rounds = 1
        let pool = [oldest, middle, newest]
        let history = [oldest.id, middle.id, newest.id]
        for _ in 0..<10 {
            let session = try XCTUnwrap(NativeRules.makeSession(game: .mind, settings: settings, library: pool, history: history))
            XCTAssertEqual(session.cards.first?.id, oldest.id)
        }
        let fresh = try XCTUnwrap(NativeRules.makeSession(game: .mind, settings: settings, library: pool, history: [oldest.id, middle.id]))
        XCTAssertEqual(fresh.cards.first?.id, newest.id)
    }

    func testStoryStageBridgesOnlyMoveForward() {
        for stage in 2...5 {
            let bridge = NativeRules.stageBridge(from: stage - 1, to: stage)
            XCTAssertFalse(bridge?.ar.isEmpty ?? true)
            XCTAssertFalse(bridge?.en.isEmpty ?? true)
        }
        XCTAssertNil(NativeRules.stageBridge(from: 3, to: 3))
        XCTAssertNil(NativeRules.stageBridge(from: 4, to: 2))
    }

    func testStoryRhythmMixesInteractionsWithoutBreakingProgression() throws {
        let library = try NativeRules.library()
        var settings = PlayerSettings()
        settings.rounds = 10
        for _ in 0..<20 {
            let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: settings, library: library, history: []))
            XCTAssertEqual(session.cards.count, 10)
            XCTAssertEqual(session.cards.first?.intro, true)
            XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
            XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
            XCTAssertTrue(session.cards.contains { $0.kind == "action" })
            XCTAssertTrue(session.cards.contains { $0.kind == "question" })

        }
    }

    func testStoryAvoidsSiblingVariantsWhenEnoughIdeasAreAvailable() throws {
        let library = try NativeRules.library()
        for _ in 0..<20 {
            let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: PlayerSettings(), library: library, history: []))
            XCTAssertEqual(Set(session.cards.map(NativeRules.ideaFamily)).count, session.cards.count)
        }
    }

    func testGiftChoicesOfferDistinctRealStylesWhenAvailable() throws {
        let library = try NativeRules.library()
        let session = try XCTUnwrap(NativeRules.makeSession(game: .timed, settings: PlayerSettings(), library: library, history: []))
        let choices = NativeRules.doorCards(session)
        XCTAssertEqual(choices.count, 3)
        XCTAssertEqual(Set(choices.map(NativeRules.giftStyle)).count, 3)
        XCTAssertTrue(choices.allSatisfy { $0.stage == session.stage })

    }

    @MainActor
    func testOpenedGiftCountAndStyleRemainStableUntilNextRound() throws {
        let model = AppModel(persistLocally: false)
        model.archive.settings.haptics = false
        model.start(.timed)
        let before = try XCTUnwrap(model.archive.session)
        let offered = NativeRules.doorCards(before, history: model.archive.history)
        let index = try XCTUnwrap(offered.indices.last)
        model.door(index)
        XCTAssertEqual(model.archive.session?.card?.id, offered[index].id)
        XCTAssertEqual(model.archive.session?.openedGiftCount, offered.count)
        XCTAssertEqual(model.archive.session?.route.last, index)
        model.next(done: false)
        XCTAssertNil(model.archive.session?.openedGiftCount)
    }

    func testRecommendationEligibilityRespectsExplicitExclusions() throws {
        let library = try NativeRules.library()
        var settings = PlayerSettings()
        settings.level = 1
        XCTAssertTrue(NativeRules.hasPlayableCards(game: .mind, settings: settings, library: library))
        settings.excludedTags = Array(Set(library.filter { $0.game == "mind" }.flatMap(\.tags)))
        XCTAssertFalse(NativeRules.hasPlayableCards(game: .mind, settings: settings, library: library))
    }

    func testLinkedStoryRoundRespectsStageAndHistory() throws {
        let library = try NativeRules.library()
        let previous = try XCTUnwrap(library.first { $0.id == "story-r1-t1-v1" })
        let current = try XCTUnwrap(library.first { $0.id == "story-r2-t1-v1" })
        let linked = try XCTUnwrap(library.first { $0.id == "story-r2-t2-v3" })
        var session = NativeSession(game: .story, settings: PlayerSettings(), cards: [previous, current])
        session.index = 1
        session.reserve = [previous, current, linked]
        NativeRules.linkNextRound(&session, previous: previous, history: [])
        XCTAssertEqual(session.card?.id, linked.id)
        XCTAssertNotNil(session.roundBridge)
        XCTAssertTrue(NativeRules.canResume(session))
        session.cards[1] = current
        session.roundBridge = nil
        NativeRules.linkNextRound(&session, previous: previous, history: [linked.id])
        XCTAssertEqual(session.card?.id, current.id)
        XCTAssertNil(session.roundBridge)
        session.reserve = [previous, current]
        NativeRules.linkNextRound(&session, previous: previous, history: [])
        XCTAssertEqual(session.card?.id, current.id)
    }

    func testWeeklySessionIsShortAndHonorsContentCeiling() throws {
        let library = try NativeRules.library()
        var settings = PlayerSettings()
        settings.level = 1
        settings.rounds = 10
        let date = Date(timeIntervalSince1970: 1_800_000_000)
        for offset in 0..<5 {
            let week = date.addingTimeInterval(Double(offset) * 7 * 86400)
            let session = try XCTUnwrap(NativeRules.weeklySession(settings: settings, library: library, history: [], date: week))
            XCTAssertEqual(session.cards.count, 3)
            XCTAssertEqual(session.weeklyKey, WeeklyInvitation.key(at: week))

            XCTAssertTrue(session.cards.allSatisfy { $0.stage <= 1 })
        }
        XCTAssertEqual(settings.rounds, 10)
    }

    func testGiftTwistIsOptionalAndDoesNotAffectDailyOrConsentRounds() throws {
        let library = try NativeRules.library()
        let card = try XCTUnwrap(library.first { $0.id == "timed-003" })
        var session = NativeSession(game: .timed, settings: PlayerSettings(), cards: [card, card, card])
        session.index = 2
        session.completed = 2
        session.phase = "prompt"
        XCTAssertNotNil(NativeRules.giftTwist(session))
        session.phase = "consent"
        XCTAssertNil(NativeRules.giftTwist(session))
        session.phase = "prompt"
        session.weeklyKey = "1"
        XCTAssertNil(NativeRules.giftTwist(session))
        session.weeklyKey = nil
        session.dailyKey = "1"
        XCTAssertNil(NativeRules.giftTwist(session))
    }

    func testSaudiDialoguePreservesRolesAndGuessMeaning() throws {
        let library = try NativeRules.library()
        let cards = Dictionary(uniqueKeysWithValues: library.map { ($0.id, $0) })
        let husband = try XCTUnwrap(cards["story-r6-t1-v1"])
        let wife = try XCTUnwrap(cards["story-r6-t1-v2"])
        XCTAssertEqual(husband.role, "husband")
        XCTAssertEqual(wife.role, "wife")
        XCTAssertTrue(husband.text.ar.hasPrefix("قل لزوجتك"))
        XCTAssertTrue(wife.text.ar.hasPrefix("قولي لزوجك"))
        let guess = try XCTUnwrap(cards["mind-042"])
        XCTAssertEqual(guess.options?.map { $0.label.ar }, ["تسمعني لين أخلص", "تعطيني رأيك", "تسألني عن التفاصيل"])
        XCTAssertEqual(guess.options?.count, 3)
        for card in library where NativeGame.activeGames.contains(where: { $0.rawValue == card.game }) {
            XCTAssertFalse(card.text.ar.contains("يا زوج،"), card.id)
            XCTAssertFalse(card.text.ar.contains("يا زوجة،"), card.id)
        }
        XCTAssertTrue(NativeRules.requiresConsent(cards["afterhours-012"]))
    }

    func testNativeQualityReplacementsAndStoryLink() throws {
        let library = try NativeRules.library()
        let cards = Dictionary(uniqueKeysWithValues: library.map { ($0.id, $0) })
        XCTAssertTrue(cards["story-r2-t3-v3"]?.text.ar.contains("ثلاث تفاصيل") == true)
        XCTAssertEqual(cards["story-r11-t2-v1"]?.stage, 5)
        XCTAssertTrue(NativeRules.requiresConsent(cards["story-r10-t12-v1"]))
        XCTAssertTrue(NativeRules.requiresConsent(cards["afterhours-012"]))
        let previous = try XCTUnwrap(cards["story-r11-t6-v3"])
        let current = try XCTUnwrap(cards["story-r12-t3-v1"])
        let linked = try XCTUnwrap(cards["story-r12-t9-v2"])
        var session = NativeSession(game: .story, settings: PlayerSettings(), cards: [previous, current])
        session.index = 1
        session.reserve = [previous, current, linked]
        NativeRules.linkNextRound(&session, previous: previous, history: [])
        XCTAssertEqual(session.card?.id, linked.id)
        XCTAssertNotNil(session.roundBridge)
        XCTAssertTrue(NativeRules.requiresConsent(session.card))
    }

    func testCrossGameConceptGroupsUseExistingCards() throws {
        let library = try NativeRules.library()
        let ids = Set(library.map(\.id))
        let pairs = [("story-r2-t1-v1", "timed-007"), ("afterhours-005", "story-r12-t3-v1"), ("mind-006", "timed-042")]
        for (first, second) in pairs {
            XCTAssertTrue(ids.contains(first) && ids.contains(second))
            XCTAssertEqual(NativeRules.conceptID(first), NativeRules.conceptID(second))
        }
        XCTAssertNotEqual(NativeRules.conceptID("timed-009"), NativeRules.conceptID("timed-042"))
        XCTAssertNotEqual(NativeRules.conceptID("timed-009"), NativeRules.conceptID("story-r2-t1-v1"))
    }

    @MainActor
    func testFirstVisibleCardEventForDirectAndMysteryPlay() throws {
        let model = AppModel(persistLocally: false)
        model.analyticsConsent(true)
        model.start(.story)
        XCTAssertEqual(model.archive.events?.filter { $0.name == "first_reveal_completed" }.count, 1)
        model.next(done: true)
        XCTAssertEqual(model.archive.events?.filter { $0.name == "first_reveal_completed" }.count, 1)
        model.start(.timed)
        XCTAssertEqual(model.archive.session?.phase, "doors")
        XCTAssertEqual(model.archive.events?.filter { $0.name == "first_reveal_completed" }.count, 1)
        model.door(0)
        XCTAssertEqual(model.archive.events?.filter { $0.name == "first_reveal_completed" }.count, 2)
        model.door(0)
        XCTAssertEqual(model.archive.events?.filter { $0.name == "first_reveal_completed" }.count, 2)
        model.analyticsConsent(false)
        model.start(.mind)
        XCTAssertTrue(model.archive.events?.isEmpty == true)
    }

    func testRefinedNativePromptsPreserveMetadataAndDifferentiateActivities() throws {
        let cards = Dictionary(uniqueKeysWithValues: try NativeRules.library().map { ($0.id, $0) })
        let gift = try XCTUnwrap(cards["timed-009"])
        XCTAssertEqual(gift.stage, 1)
        XCTAssertEqual(gift.kind, "action")
        XCTAssertEqual(gift.role, "together")
        XCTAssertEqual(NativeRules.giftStyle(gift), "conversation")
        XCTAssertTrue(gift.text.ar.contains("إيه أو لا"))
        XCTAssertEqual(cards["afterhours-033"]?.stage, 4)
        XCTAssertEqual(cards["afterhours-044"]?.role, "together")
        XCTAssertTrue(NativeRules.requiresConsent(cards["afterhours-012"]))
    }

    @MainActor
    func testFunFeedbackIsOptInAndRecordedOnlyOnce() throws {
        let model = AppModel(persistLocally: false)
        model.archive.settings.rounds = 1
        model.start(.mind)
        let option = try XCTUnwrap(model.archive.session?.card?.options?.first?.id)
        model.answer(option)
        model.revealMindChoice()
        model.judgeMind(correct: true)
        XCTAssertTrue(model.archive.session?.isFinished == true)
        model.rateFun(true)
        XCTAssertNil(model.archive.session?.funFeedback)
        model.analyticsConsent(true)
        model.rateFun(true)
        model.rateFun(false)
        XCTAssertEqual(model.archive.session?.funFeedback, "high")
        XCTAssertEqual(model.archive.events?.filter { $0.name.hasPrefix("session_fun_") }.count, 1)
        model.analyticsConsent(false)
        XCTAssertNil(model.archive.session?.funFeedback)
        XCTAssertTrue(model.archive.events?.isEmpty == true)
    }

    @MainActor
    func testNeutralFeedbackDoesNotCountAsNegative() throws {
        let model = AppModel(persistLocally: false)
        model.analyticsConsent(true)
        model.archive.settings.rounds = 1
        model.start(.mind)
        let option = try XCTUnwrap(model.archive.session?.card?.options?.first?.id)
        model.answer(option)
        model.revealMindChoice()
        model.judgeMind(correct: true)
        model.rateFun("invalid")
        XCTAssertNil(model.archive.session?.funFeedback)
        model.rateFun("neutral")
        model.rateFun("low")
        XCTAssertEqual(model.archive.session?.funFeedback, "neutral")
        XCTAssertEqual(model.archive.events?.filter { $0.name == "session_fun_neutral" }.count, 1)
        XCTAssertEqual(model.archive.events?.filter { $0.name == "session_fun_low" }.count, 0)
    }

    func testMysteryBoxesStayWithinCurrentStage() throws {
        let library = try NativeRules.library()
        var session = try XCTUnwrap(NativeRules.makeSession(game: .timed, settings: PlayerSettings(), library: library, history: []))
        while !session.isFinished {
            let choices = NativeRules.doorCards(session)
            XCTAssertFalse(choices.isEmpty)
            XCTAssertTrue(choices.allSatisfy { $0.stage == session.stage })

            session.index += 1
        }
    }

    func testAllMarriageAgeGroupsCanPlayEveryActiveGame() throws {
        let library = try NativeRules.library()
        for age in 1...5 {
            var settings = PlayerSettings()
            settings.relationshipAge = age
            for game in NativeGame.activeGames {
                let session = try XCTUnwrap(NativeRules.makeSession(game: game, settings: settings, library: library, history: []))
                XCTAssertFalse(session.cards.isEmpty)
                XCTAssertTrue(session.cards.allSatisfy { $0.age == 0 || $0.age == age })

                if game == .story {
                    XCTAssertEqual(Set(session.cards.map(\.stage)), Set(1...5))
                }
            }
        }
    }

    func testAutomaticAdaptationPrefersAnUnseenEquivalentCard() throws {
        let library = try NativeRules.library()
        let source = try XCTUnwrap(library.first { $0.game == "story" && $0.stage == 1 && $0.kind == "action" && $0.role == "together" })
        var previous = source
        previous.id = "previous-test"
        var repeated = source
        repeated.id = "seen-test"
        var fresh = source
        fresh.id = "fresh-test"
        var session = NativeSession(game: .story, settings: PlayerSettings(), cards: [previous, repeated])
        session.index = 1
        session.reserve = [previous, repeated, fresh]
        NativeRules.prioritize(&session, history: [previous.id, repeated.id])
        XCTAssertEqual(session.card?.id, fresh.id)
        XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
        XCTAssertEqual(session.card?.stage, repeated.stage)
    }

    func testDailyChallengeIsStableAndOneCard() throws {
        let library = try NativeRules.library()
        let date = Date(timeIntervalSince1970: 1_800_000_000)
        let first = try XCTUnwrap(NativeRules.dailySession(settings: PlayerSettings(), library: library, date: date))
        let second = try XCTUnwrap(NativeRules.dailySession(settings: PlayerSettings(), library: library, date: date))
        XCTAssertEqual(first.cards.count, 1)
        XCTAssertEqual(first.cards.first?.id, second.cards.first?.id)
        XCTAssertEqual(first.dailyKey, second.dailyKey)

        XCTAssertTrue(NativeRules.canResume(first))
        XCTAssertNotEqual(DailyInvitation.key(at: date), DailyInvitation.key(at: date.addingTimeInterval(86400)))
    }

    @MainActor
    func testIndividualGuessPointsAndAttemptsFollowGuessingPlayer() throws {
        let model = AppModel(persistLocally: false)
        model.archive.settings.haptics = false
        model.start(.mind)
        XCTAssertEqual(model.archive.session?.firstRole, "husband")
        XCTAssertEqual(model.archive.session?.phase, "answer")
        let first = try XCTUnwrap(model.archive.session?.card?.options?.first?.id)
        model.answer(first)
        XCTAssertEqual(model.archive.session?.phase, "guess")
        XCTAssertEqual(model.archive.session?.actor, "wife")
        model.judgeMind(correct: true)
        XCTAssertEqual(model.archive.session?.index, 0)
        model.revealMindChoice()
        XCTAssertEqual(model.archive.session?.phase, "mindReveal")
        model.judgeMind(correct: true)
        XCTAssertEqual(model.archive.session?.guessPoints?["wife"], 1)
        XCTAssertEqual(model.archive.session?.guessAttempts?["wife"], 1)
        XCTAssertNil(model.archive.session?.guessPoints?["husband"])
        XCTAssertEqual(model.archive.session?.index, 1)
        XCTAssertEqual(model.archive.session?.phase, "answer")
        model.judgeMind(correct: true)
        XCTAssertEqual(model.archive.session?.index, 1)
        let options = try XCTUnwrap(model.archive.session?.card?.options)
        model.answer(options[0].id)
        model.revealMindChoice()
        model.judgeMind(correct: false)
        XCTAssertEqual(model.archive.session?.guessAttempts?["husband"], 1)
        XCTAssertEqual(model.archive.session?.guessPoints?["husband"] ?? 0, 0)
        XCTAssertEqual(model.archive.session?.guessPoints?["wife"], 1)
    }

    @MainActor
    func testPreviouslyRestrictedSavedSessionResumesWithoutPurchase() throws {
        let model = AppModel(persistLocally: false)
        let card = try XCTUnwrap(NativeRules.presentationLibrary(model.library).first { $0.premium && $0.game == "mind" })
        var prior = NativeSession(game: .story, settings: PlayerSettings(), cards: [card])
        prior.combinedJourney = true
        prior.curatedPresentation = true
        prior.reserve = [card]
        prior.phase = "guess"
        prior.answers = ["husband": "a"]
        model.archive.session = try JSONDecoder().decode(NativeSession.self, from: JSONEncoder().encode(prior))
        XCTAssertTrue(model.resume())
        XCTAssertEqual(model.archive.session?.card?.id, card.id)
        XCTAssertEqual(model.archive.session?.answers["husband"], "a")
        XCTAssertEqual(model.archive.session?.id, prior.id)
    }

    @MainActor
    func testActiveStoryActionsAdvanceWithoutTimer() throws {
        let model = AppModel(persistLocally: false)
        let action = try XCTUnwrap(model.library.first { $0.game == "story" && $0.stage == 1 && $0.kind == "action" })
        model.archive.session = NativeSession(game: .story, settings: PlayerSettings(), cards: [action])
        model.reveal()
        XCTAssertEqual(model.archive.session?.phase, "prompt")
        model.next(done: true)
        XCTAssertTrue(model.archive.session?.isFinished == true)
    }

    @MainActor
    func testLegacyTimerMigratesWithoutLosingCard() throws {
        let model = AppModel(persistLocally: false)
        let action = try XCTUnwrap(model.library.first { $0.game == "story" && $0.stage == 1 && $0.kind == "action" })
        model.archive.session = NativeSession(game: .story, settings: PlayerSettings(), cards: [action])
        model.archive.session?.phase = "running"
        model.archive.session?.deadline = Date().addingTimeInterval(30)
        model.resumeLegacyStoryPath()
        XCTAssertEqual(model.archive.session?.phase, "prompt")
        XCTAssertEqual(model.archive.session?.card?.id, action.id)
        XCTAssertNil(model.archive.session?.deadline)
    }

    func testEveryGameStartsHiddenWithoutRepeats() throws {
        let cards = try NativeRules.library()
        for game in NativeGame.allCases {
            let session = try XCTUnwrap(NativeRules.makeSession(game: game, settings: PlayerSettings(), library: cards, history: []))
            XCTAssertEqual(session.phase, "hidden")
            XCTAssertTrue(session.answers.isEmpty)
            XCTAssertTrue(NativeRules.valid(session))
            XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
            XCTAssertTrue(session.cards.allSatisfy { $0.game == game.rawValue })
        }
    }

    func testAll198PresentedCardsAreEligibleWithoutPurchase() throws {
        let all = try NativeRules.library()
        let curated = NativeRules.presentationLibrary(all)
        XCTAssertEqual(curated.count, 198)
        var covered = Set<String>()
        for age in 1...5 {
            var settings = PlayerSettings()
            settings.relationshipAge = age
            settings.level = 5
            settings.partnerLevel = 5
            let together = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: all, history: []))
            for session in [together] {
                XCTAssertTrue(NativeRules.canResume(session))
                let pool = (session.reserve ?? []) + session.cards
                XCTAssertTrue(pool.allSatisfy { $0.age == 0 || $0.age == age })
                covered.formUnion(pool.map(\.id))
            }
        }
        XCTAssertEqual(covered, Set(curated.map(\.id)))
        for card in curated {
            var settings = PlayerSettings()
            settings.relationshipAge = card.age == 0 ? 1 : card.age
            settings.level = 5
            settings.partnerLevel = 5
            let session = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: [card], history: []))
            XCTAssertEqual(session.card?.id, card.id)
        }
    }

    func testStoryMovesThroughAllFiveIslands() throws {
        let cards = try NativeRules.library()
        let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: PlayerSettings(), library: cards, history: []))
        XCTAssertEqual(Set(session.cards.map(\.stage)), Set(1...5))
        XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
    }

    func testExcludedTopicsNeverEnterSession() throws {
        let cards = try NativeRules.library()
        var settings = PlayerSettings()
        settings.excludedTags = ["romance", "closeness"]
        let session = try XCTUnwrap(NativeRules.makeSession(game: .story, settings: settings, library: cards, history: []))
        XCTAssertTrue(session.cards.allSatisfy { Set($0.tags).isDisjoint(with: settings.excludedTags) })
    }

    func testSessionRoundTripRetainsPrivateHandoffState() throws {
        let cards = try NativeRules.library()
        var session = try XCTUnwrap(NativeRules.makeSession(game: .mind, settings: PlayerSettings(), library: cards, history: []))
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
    func testAfterHoursActivityRequiresOneSharedConsentWithoutHandoff() throws {
        let library = try NativeRules.library()
        let action = try XCTUnwrap(library.first { $0.game == "afterhours" && $0.kind == "action" })
        let model = AppModel(persistLocally: false)
        model.archive.settings.haptics = false
        model.archive.session = NativeSession(game: .afterhours, settings: model.archive.settings, cards: [action])
        model.reveal()
        XCTAssertEqual(model.archive.session?.phase, "consent")
        model.next(done: true)
        XCTAssertEqual(model.archive.session?.index, 0)
        model.consentToActivity()
        XCTAssertEqual(model.archive.session?.phase, "prompt")
        XCTAssertEqual(model.archive.session?.activityConsents.count, 2)
        model.timer()
        XCTAssertNil(model.archive.session?.deadline)
        model.next(done: true)
        XCTAssertTrue(model.archive.session?.isFinished == true)
    }

    @MainActor
    func testActiveGamesStartWithoutPhoneHandoff() throws {
        for game in NativeGame.activeGames {
            let model = AppModel(persistLocally: false)
            model.start(game)
            let session = try XCTUnwrap(model.archive.session)
            XCTAssertNotEqual(session.phase, "hidden", game.rawValue)
            XCTAssertTrue(["prompt", "consent", "answer", "doors"].contains(session.phase))
        }
    }

    func testCustomAfterHoursCardNeedsNoPurchaseAndRespectsComfort() throws {
        let library = try NativeRules.library()
        var custom = try XCTUnwrap(library.first { $0.game == "afterhours" })
        custom.id = "custom-paid-app-test"
        custom.stage = 3
        custom.age = 0
        var settings = PlayerSettings()
        settings.level = 5
        XCTAssertEqual(NativeRules.makeSession(game: .afterhours, settings: settings, library: [custom], history: [])?.card?.id, custom.id)
        settings.level = 1
        XCTAssertNil(NativeRules.makeSession(game: .afterhours, settings: settings, library: [custom], history: []))
    }

    func testProgressiveGamesHonorRequestedRoundCount() throws {
        let cards = try NativeRules.library()
        for game in [NativeGame.story, .afterhours] {
            for count in [5, 10, 15, 20] {
                var settings = PlayerSettings()
                settings.rounds = count
                let session = try XCTUnwrap(NativeRules.makeSession(game: game, settings: settings, library: cards, history: []))
                XCTAssertEqual(session.cards.count, count, "\(game): \(count) rounds")
                XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
            }
        }
    }

    @MainActor
    func testAllTenNativeMechanicsCompleteRealRounds() throws {
        for game in NativeGame.allCases {
            let model = AppModel(persistLocally: false)
            model.archive.settings.rounds = 5
            model.archive.settings.durationMinutes = 0
            model.archive.settings.sound = false
            model.archive.settings.haptics = false
            model.start(game)
            let count = try XCTUnwrap(model.archive.session).cards.count
            var steps = 0
            while let session = model.archive.session, !session.isFinished, steps < 150 {
                steps += 1
                switch session.phase {
                case "hidden": model.reveal()
                case "doors": model.door(0)
                case "path": XCTFail("New sessions should not enter route selection"); model.resumeLegacyStoryPath()
                case "answer":
                    model.answer(try XCTUnwrap(session.card?.options?.first?.id))
                case "guess":
                    if game == .mind { model.revealMindChoice() }
                    else { model.answer(try XCTUnwrap(session.card?.options?.first?.id)) }
                case "mindReveal": model.judgeMind(correct: true)
                case "mindBonus": model.finishMindBonus()
                case "write": model.answer("A private thought from \(session.actor)")
                case "memory": model.answer("Our memory \(session.index)", year: session.actor == "husband" ? 2020 : 2021)
                case "timeline":
                    let sorted = session.memories.sorted { $0.year < $1.year }.map(\.id)
                    for (target, id) in sorted.enumerated() {
                        for _ in 0..<sorted.count {
                            guard let index = model.archive.session?.timelineOrder.firstIndex(of: id), index > target else { break }
                            model.moveMemory(id, offset: -1)
                        }
                    }
                    XCTAssertEqual(model.archive.session?.timelineOrder, sorted)
                    model.checkTimeline()
                    model.next(done: true)
                case "consent": model.consentToActivity()
                case "timerReady":
                    model.timer()
                    if game != .unspoken {
                        model.next(done: true)
                        XCTAssertEqual(model.archive.session?.index, session.index, "A timed challenge cannot finish early")
                    }
                    model.archive.session?.deadline = Date().addingTimeInterval(-1)
                case "running", "prompt", "result": model.next(done: true)
                case "schedule": model.agreeToRevealTime()
                case "sealed":
                    model.revealMessages()
                    XCTAssertEqual(model.archive.session?.phase, "sealed")
                    model.archive.session?.revealAt = Date().addingTimeInterval(-1)
                    model.revealMessages()
                default: XCTFail("Unhandled \(game) phase: \(session.phase)"); return
                }
            }
            let finished = try XCTUnwrap(model.archive.session)
            XCTAssertTrue(finished.isFinished, "\(game) did not finish")
            XCTAssertEqual(finished.completed, count)
            XCTAssertEqual(model.archive.completedSessions, 1)
            XCTAssertTrue(finished.answers.isEmpty)
        }
    }

    @MainActor
    func testAnalyticsOptInExportAndErasure() {
        let model = AppModel(persistLocally: false)
        model.log("app_opened")
        XCTAssertTrue(model.archive.events?.isEmpty ?? true)
        model.analyticsConsent(true)
        model.archive.settings.husband = "PRIVATE NAME"
        model.log("session_started", game: .mind, stage: 2)
        model.log("PRIVATE TEXT")
        XCTAssertEqual(model.archive.events?.count, 1)
        XCTAssertFalse(model.analyticsExport.contains("PRIVATE"))
        model.analyticsConsent(false)
        XCTAssertTrue(model.archive.events?.isEmpty == true)
        XCTAssertFalse(model.analyticsExport.contains("session_started"))
    }

    func testBundledLegalDocumentsOpenOfflineInBothLanguages() throws {
        for document in NativeLegalDocument.allCases {
            let arabic = try document.text(.ar)
            let english = try document.text(.en)
            XCTAssertFalse(arabic.isEmpty)
            XCTAssertFalse(english.isEmpty)
            XCTAssertTrue(arabic.contains("وايفي"))
            XCTAssertTrue(english.contains("WIFEE"))
            XCTAssertFalse(arabic.contains("WIFEE is"))
            XCTAssertFalse(english.contains("مراجعة اعتماد الناشر"))
            XCTAssertFalse(english.contains("مراجع إجراءات الشراء"))
        }
    }

    func testOptionalMusicDefaultsOffAndItsOriginalTrackIsBundled() throws {
        XCTAssertFalse(PlayerSettings().music == true)
        let url = try XCTUnwrap(Bundle.main.url(forResource: "a-world-for-two", withExtension: "mp3"))
        let player = try AVAudioPlayer(contentsOf: url)
        XCTAssertEqual(player.duration, 48, accuracy: 1)
        let encoded = try JSONEncoder().encode(PlayerSettings())
        var old = try XCTUnwrap(JSONSerialization.jsonObject(with: encoded) as? [String: Any])
        old.removeValue(forKey: "music")
        let restored = try JSONDecoder().decode(PlayerSettings.self, from: JSONSerialization.data(withJSONObject: old))
        XCTAssertNil(restored.music)
    }

    func testCompleteCatalogCoverageAndConsent() throws {
        let all = try NativeRules.library()
        let cards = NativeRules.presentationLibrary(all)
        XCTAssertEqual(cards.count, 198)
        XCTAssertEqual(cards.filter(NativeRules.legacyWebPreviewCard).count, 70)
        XCTAssertEqual(cards.filter { $0.game == "afterhours" }.count, 18)
        XCTAssertEqual(cards.filter { $0.game == "mind" }.count, 44)
        XCTAssertEqual(cards.filter { $0.game == "timed" }.count, 18)
        for age in 1...5 {
            for level in 1...5 {
                var settings = PlayerSettings()
                settings.relationshipAge = age
                settings.level = level
                settings.partnerLevel = level
                let together = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: all, history: []))
                let evening = try XCTUnwrap(NativeRules.makeSession(game: .afterhours, settings: settings, library: cards, history: []))
                for session in [together, evening] {
                    XCTAssertTrue(NativeRules.valid(session))
                    XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
                    XCTAssertTrue(session.cards.allSatisfy { $0.stage <= level && ($0.age == 0 || $0.age == age) })

                }
            }
            for game in ["story", "afterhours"] {
                for stage in 1...5 {
                    XCTAssertGreaterThanOrEqual(cards.filter { $0.game == game && $0.stage == stage && ($0.age == 0 || $0.age == age) }.count, 2)
                }
            }
        }
        for id in ["afterhours-035", "afterhours-048"] {
            let card = try XCTUnwrap(cards.first { $0.id == id })
            XCTAssertFalse(card.tags.contains("spoken"))
        }
        let choice = try XCTUnwrap(cards.first { $0.id == "mind-026" })
        XCTAssertEqual(choice.options?.map(\.id), ["a", "b", "c"])
        XCTAssertEqual(choice.options?.first?.label.ar, "أدور أغراضي الضايعة")
    }

    @MainActor
    func testPremiumDecisionsAlsoMigrateLegacySavesAndExhaustedDecks() throws {
        for curated in [false, true] {
            let model = AppModel(persistLocally: false)
            let retired = try XCTUnwrap(model.library.first { $0.id == "mind-013" })
            let original = try XCTUnwrap(model.library.first { $0.id == "mind-026" })
            var saved = NativeSession(game: .story, settings: PlayerSettings(), cards: [retired, original])
            saved.curatedPresentation = curated
            saved.reserve = [retired, original]
            saved.phase = "guess"
            saved.answers = ["husband": "a"]
            model.archive.session = saved
            model.refreshSavedContent()
            let migrated = try XCTUnwrap(model.archive.session)
            XCTAssertEqual(migrated.card?.id, original.id)
            XCTAssertEqual(migrated.card?.options?.first?.label.ar, "أدور أغراضي الضايعة")
            XCTAssertTrue(migrated.answers.isEmpty)
            XCTAssertFalse(migrated.reserve?.contains { $0.id == retired.id } == true)
            saved.cards = [retired]
            saved.reserve = [retired]
            model.archive.session = saved
            model.refreshSavedContent()
            XCTAssertTrue(model.archive.session?.isFinished == true)
            XCTAssertNil(model.archive.session?.card)
            XCTAssertTrue(model.archive.session?.answers.isEmpty == true)
        }
    }

    @MainActor
    func testPremiumMigrationsKeepCompletedHistoryAndRespectChangedStages() throws {
        let model = AppModel(persistLocally: false)
        var settings = PlayerSettings()
        settings.level = 3
        settings.partnerLevel = 3
        let completed = try XCTUnwrap(model.library.first { $0.id == "mind-013" })
        let moved = try XCTUnwrap(model.library.first { $0.id == "story-r7-t10-v2" })
        let remaining = try XCTUnwrap(model.library.first { $0.id == "mind-003" })
        var saved = NativeSession(game: .story, settings: settings, cards: [completed, moved, remaining, remaining])
        saved.index = 1
        saved.completed = 1
        saved.reserve = [moved, remaining]
        model.archive.session = saved
        model.refreshSavedContent()
        let migrated = try XCTUnwrap(model.archive.session)
        XCTAssertEqual(migrated.cards.map(\.id), [completed.id, remaining.id])
        XCTAssertEqual(migrated.index, 1)
        XCTAssertEqual(migrated.completed, 1)
        XCTAssertFalse(migrated.reserve?.contains { $0.id == moved.id } == true)
    }

    func testFinalExcellenceSeededPresentedMatrix() throws {
        struct RNG: RandomNumberGenerator {
            var state: UInt64
            mutating func next() -> UInt64 {
                state = state &* 6364136223846793005 &+ 1442695040888963407
                return state
            }
        }
        let all = try NativeRules.library()
        let cards = NativeRules.presentationLibrary(all)
        for age in 1...5 { for level in 1...5 { for seed in [UInt64(11), UInt64(29), UInt64(73)] {
            var settings = PlayerSettings()
            settings.relationshipAge = age
            settings.level = level
            settings.partnerLevel = level
            let shuffle: ([LibraryCard]) -> [LibraryCard] = { items in
                var rng = RNG(state: seed)
                return items.shuffled(using: &rng)
            }
            let together = try XCTUnwrap(NativeRules.makeCombinedSession(settings: settings, library: all, history: [], shuffle: shuffle))
            let evening = try XCTUnwrap(NativeRules.makeSession(game: .afterhours, settings: settings, library: cards, history: [], shuffle: shuffle))
            for session in [together, evening] {
                XCTAssertTrue(NativeRules.valid(session))
                XCTAssertEqual(Set(session.cards.map(\.id)).count, session.cards.count)
                XCTAssertEqual(session.cards.map(\.stage), session.cards.map(\.stage).sorted())
                XCTAssertTrue(session.cards.allSatisfy { $0.stage <= level && ($0.age == 0 || $0.age == age) })

                let decoded = try JSONDecoder().decode(NativeSession.self, from: JSONEncoder().encode(session))
                XCTAssertEqual(decoded.cards, session.cards)
                let repeatSession = session.game == .story
                    ? NativeRules.makeCombinedSession(settings: settings, library: all, history: session.cards.map(\.id), shuffle: shuffle)
                    : NativeRules.makeSession(game: .afterhours, settings: settings, library: cards, history: session.cards.map(\.id), shuffle: shuffle)
                let repeated = try XCTUnwrap(repeatSession)
                XCTAssertTrue(NativeRules.valid(repeated))
                XCTAssertEqual(Set(repeated.cards.map(\.id)).count, repeated.cards.count)
                XCTAssertTrue(repeated.cards.allSatisfy { $0.stage <= level && ($0.age == 0 || $0.age == age) })

            }
        } } }
    }

    @MainActor
    func testFinalExcellenceRefreshesCurrentGuessAndKeepsCompletedHistory() throws {
        let model = AppModel(persistLocally: false)
        let live = NativeRules.presentationLibrary(model.library)
        let final = try XCTUnwrap(live.first { $0.id == "mind-055" })
        var old = final
        old.text = Localized(ar: "إذا عندي يوم مهم بكرة، وش غالبًا أسوي الليلة؟", en: "If I have an important day tomorrow, what am I likely to do tonight?")
        let completed = try XCTUnwrap(live.first { $0.id == "mind-003" })
        var saved = NativeSession(game: .story, settings: PlayerSettings(), cards: [completed, old])
        saved.index = 1; saved.completed = 1
        saved.curatedPresentation = true; saved.combinedJourney = true
        saved.reserve = [old]; saved.phase = "guess"; saved.answers = ["wife": "a"]
        model.archive.session = saved
        model.refreshSavedContent()
        let migrated = try XCTUnwrap(model.archive.session)
        XCTAssertEqual(migrated.cards.first, completed)
        XCTAssertEqual(migrated.card, final)
        XCTAssertEqual(migrated.completed, 1)
        XCTAssertTrue(migrated.answers.isEmpty)
        XCTAssertEqual(migrated.reserve, [final])
    }

}
