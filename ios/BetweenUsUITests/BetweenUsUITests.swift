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
        if (adult.value as? String) != "1" {
            adult.coordinate(withNormalizedOffset: CGVector(dx: 0.1, dy: 0.5)).tap()
        }
        XCTAssertEqual(adult.value as? String, "1", "The consent switch must actually be on")
        let begin = app.buttons["start-native-session"]
        let enabled = NSPredicate(format: "enabled == true")
        expectation(for: enabled, evaluatedWith: begin)
        waitForExpectations(timeout: 5)
        guard begin.isEnabled else {
            XCTFail(app.debugDescription)
            return
        }
        begin.tap()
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
