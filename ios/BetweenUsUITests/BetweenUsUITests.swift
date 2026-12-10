import XCTest

final class BetweenUsUITests: XCTestCase {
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
