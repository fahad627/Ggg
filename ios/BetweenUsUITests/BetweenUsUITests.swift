import XCTest

final class BetweenUsUITests: XCTestCase {
    func testArabicCardStaysHiddenUntilPlayerOpensIt() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(ar)", "-baynana-language", "ar", "-baynana-lock", "NO"]
        app.launch()
        let startExperience = app.buttons["نبدأ التجربة"].firstMatch
        XCTAssertTrue(startExperience.waitForExistence(timeout: 15))
        startExperience.tap()
        let adult = app.switches["native-adult-confirmation"]
        // Form rows are created lazily; reach the consent before querying it.
        for _ in 0..<6 {
            if adult.exists && adult.isHittable { break }
            app.swipeUp()
        }
        guard adult.waitForExistence(timeout: 5), adult.isHittable else {
            XCTFail("Adult confirmation was not reachable in the session form")
            return
        }
        adult.tap()
        app.buttons["start-native-session"].tap()
        let reveal = app.buttons["native-reveal-card"]
        XCTAssertTrue(reveal.waitForExistence(timeout: 8))
        XCTAssertFalse(app.staticTexts["native-card-prompt"].exists)
        reveal.tap()
        XCTAssertTrue(app.staticTexts["native-card-prompt"].waitForExistence(timeout: 5))
    }
}
