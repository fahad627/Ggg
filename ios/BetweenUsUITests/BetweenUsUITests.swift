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
        XCTAssertTrue(adult.waitForExistence(timeout: 5))
        adult.tap()
        app.buttons["start-native-session"].tap()
        let reveal = app.buttons["native-reveal-card"]
        XCTAssertTrue(reveal.waitForExistence(timeout: 8))
        XCTAssertFalse(app.staticTexts["native-card-prompt"].exists)
        reveal.tap()
        XCTAssertTrue(app.staticTexts["native-card-prompt"].waitForExistence(timeout: 5))
    }
}
