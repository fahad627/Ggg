import XCTest

final class BetweenUsUITests: XCTestCase {
    func testLargeTextKeepsPlayButtonBeforeTheScene() {
        for (language, title) in [("ar", "كل البطاقات معكم"), ("en", "All cards included")] {
            let app = XCUIApplication()
            app.launchArguments = ["-AppleLanguages", "(\(language))", "-baynana-language", language,
                                   "-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"]
            app.launch()
            let start = app.buttons["start-native-session"].firstMatch
            XCTAssertTrue(start.waitForExistence(timeout: 15))
            XCTAssertTrue(start.isHittable)
            let sceneLabel = app.staticTexts[title].firstMatch
            XCTAssertTrue(sceneLabel.exists)
            XCTAssertLessThan(start.frame.maxY, sceneLabel.frame.minY)
            app.terminate()
        }
    }

    func testLegacyLightPreferenceDoesNotExposeAppearancePicker() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(ar)", "-baynana-language", "ar", "-baynana-appearance", "2"]
        app.launch()
        XCTAssertTrue(app.buttons["start-native-session"].firstMatch.waitForExistence(timeout: 15))
        let discover = XCTAttachment(screenshot: app.screenshot())
        discover.name = "night-only-legacy-light-discover-ar"
        discover.lifetime = .keepAlways
        add(discover)
        let settings = app.buttons["الإعدادات"].firstMatch
        XCTAssertTrue(settings.waitForExistence(timeout: 5))
        settings.tap()
        XCTAssertTrue(app.switches["المؤثرات الصوتية"].firstMatch.waitForExistence(timeout: 5))
        XCTAssertFalse(app.staticTexts["المظهر"].exists)
        XCTAssertFalse(app.staticTexts["نهاري"].exists)
        XCTAssertFalse(app.staticTexts["حسب الجهاز"].exists)
        let settingsShot = XCTAttachment(screenshot: app.screenshot())
        settingsShot.name = "night-only-legacy-light-settings-ar"
        settingsShot.lifetime = .keepAlways
        add(settingsShot)
    }

    func testPaidAppHasNoPurchaseOrRestoreControls() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-baynana-language", "en"]
        app.launch()
        XCTAssertTrue(app.buttons["start-native-session"].firstMatch.waitForExistence(timeout: 15))
        XCTAssertTrue(app.staticTexts["All cards included"].firstMatch.exists)
        XCTAssertEqual(app.buttons.matching(identifier: "start-native-session").count, 1)
        XCTAssertFalse(app.staticTexts["After Hours"].exists)
        XCTAssertFalse(app.staticTexts["Free to try"].exists)
        let settings = app.buttons["Settings"].firstMatch
        XCTAssertTrue(settings.waitForExistence(timeout: 5))
        settings.tap()
        XCTAssertTrue(app.switches["Sound effects"].firstMatch.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["Restore purchases"].exists)
        XCTAssertFalse(app.buttons["Explore full access"].exists)
        XCTAssertFalse(app.buttons["Full access is unlocked"].exists)
    }

    func testArabicSharedStoryAppearsDirectlyAndAdvances() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(ar)", "-baynana-language", "ar"]
        app.launch()
        let startExperience = app.buttons["start-native-session"].firstMatch
        XCTAssertTrue(startExperience.waitForExistence(timeout: 15))
        startExperience.tap()
        let replace = app.buttons["نبدأ ونستبدل الجلسة السابقة"].firstMatch
        if replace.waitForExistence(timeout: 2) { replace.tap() }
        let prompt = app.staticTexts["native-card-prompt"]
        XCTAssertTrue(prompt.waitForExistence(timeout: 8))
        XCTAssertFalse(app.buttons["native-reveal-card"].exists)
        let first = XCTAttachment(screenshot: app.screenshot())
        first.name = "native-shared-ar"
        first.lifetime = .keepAlways
        add(first)
        let next = app.buttons["native-next-round"]
        for _ in 0..<4 {
            if next.isHittable { break }
            app.swipeUp()
        }
        XCTAssertTrue(next.isHittable)
        next.tap()
        XCTAssertTrue(prompt.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["native-reveal-card"].exists)
    }
}
