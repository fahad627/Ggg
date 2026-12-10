import XCTest

final class BetweenUsUITests: XCTestCase {
    func testArabicCardStaysHiddenUntilPlayerOpensIt() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(ar)", "-baynana-language", "ar", "-baynana-lock", "NO"]
        app.launch()
        let startExperience = app.buttons["start-native-session"].firstMatch
        XCTAssertTrue(startExperience.waitForExistence(timeout: 15))
        startExperience.tap()
        let replace = app.buttons["نبدأ ونستبدل الجلسة السابقة"].firstMatch
        if replace.waitForExistence(timeout: 2) { replace.tap() }
        let reveal = app.buttons["native-reveal-card"]
        guard reveal.waitForExistence(timeout: 8) else {
            XCTFail(app.debugDescription)
            return
        }
        XCTAssertFalse(app.staticTexts["native-card-prompt"].exists)
        let hidden = XCTAttachment(screenshot: app.screenshot())
        hidden.name = "native-hidden-ar"
        hidden.lifetime = .keepAlways
        add(hidden)
        reveal.tap()
        XCTAssertTrue(app.staticTexts["native-card-prompt"].waitForExistence(timeout: 5))
        let opened = XCTAttachment(screenshot: app.screenshot())
        opened.name = "native-opened-ar"
        opened.lifetime = .keepAlways
        add(opened)
    }
}
