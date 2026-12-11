# Between Us for iOS

The native app uses SwiftUI and original procedural SceneKit worlds. The bundled `content/library.json` is transformed by `NativeRules` into 1,062 native records, including 54 iOS-specific additions. The four exposed experiences are Our Story (504), On Your Mind (74), Your Moment (74), and After Hours (74): 726 active cards, with a current preview pool of 158 cards across them. The six other mechanics are retained but not exposed in the current discovery flow. Full access to the four active games is a StoreKit 2 non-consumable.

## Build

Open `BetweenUs.xcodeproj` in Xcode 26 or later. The deployment target is iOS 17, iPhone. Configure the signing team and final Bundle ID before creating a distribution archive.

```sh
xcodebuild -project ios/BetweenUs.xcodeproj -scheme BetweenUs \
  -configuration Release -destination 'generic/platform=iOS Simulator' \
  CODE_SIGNING_ALLOWED=NO build
```

The shared scheme includes native unit and UI test targets. Choose an available iPhone simulator to run tests. No native build or test success should be claimed until an actual Xcode run completes.

## In-App Purchase

Create `com.fahad627.betweenus.fullunlock` as a non-consumable in App Store Connect and configure its localized metadata, agreements, taxes, and price. The production UI displays Apple's returned `displayPrice`; it does not assume the proposed price is available. Purchases remain unavailable when Apple returns no configured product.

The unit-test bundle includes the local configuration and initializes Apple `SKTestSession` directly for automated purchase, restore, refund and pending-approval cases. The app and release archive exclude this test configuration. These tests exercise the Xcode test environment; App Store Connect and real Sandbox verification remain separate release requirements. [Apple StoreKit Test](https://developer.apple.com/documentation/storekittest/sktestsession).

For local Xcode StoreKit tests, choose `BetweenUs.storekit` in the Run scheme's StoreKit Configuration. This file is a local test configuration. Keep it disabled for Sandbox and distribution. Test purchase, cancellation, Ask to Buy/pending, verification failure, restore, refund/revocation, and offline behavior using StoreKit Transaction Manager and an actual Sandbox account. The code unlocks only verified current entitlements and observes transaction updates. Local StoreKit simulation does not verify App Store Connect configuration.

## Privacy and storage

Names, preferences, history, custom cards, session progress and saved private writing are encoded in an AES-GCM encrypted Application Support file. Its key uses Keychain accessibility `WhenUnlockedThisDeviceOnly`. The file and directory use complete file protection and are excluded from backup. The session normally discards private answers at the end of each round. The Messages game can explicitly retain opened messages in the local session when the deletion toggle is turned off. Every local archive and its key can be deleted from Settings. This also removes earned local milestones.

The current iOS gameplay has no app-authentication gate (no Face ID or passcode requirement to start). Private screens are covered when the scene is inactive. The app does not schedule private notifications or embed analytics SDKs. Optional local playtest feedback is off by default; if enabled it records game/event metadata and a fun/neutral/negative rating, not answers or names, and can be erased or manually exported.

## Legacy room architecture (not offered in the current four-game discovery flow)

Room play uses the shared HTTPS room API and a private bearer token held in device-only Keychain. An HTTPS server must be provisioned and entered before connection is possible. A separate consent control describes server processing. Only free server-supported games are offered in this native client. Paid remote entitlements require server-side Apple verification before enabling paid rooms. The app does not accept an insecure HTTP base URL, and TLS certificate validation remains enabled.

The native client polls, reconnects with the saved token, resynchronizes after a stale-version response, and supports deleting the room. Room access ends when the server TTL or idle TTL expires. There is no end-to-end encryption claim.

## Exact native content audit

Compile and run the audit with the same `Game.swift` used by the app:

```sh
swiftc -O ios/BetweenUs/Game.swift scripts/native-content-audit/main.swift -o /tmp/betweenus-native-audit
/tmp/betweenus-native-audit content/library.json native-content-report
```

It writes the effective active `native-library.json` for the review studio, a CSV inventory for Excel, and `native-audit.json` with separate exact and lexical comparison candidates. The CI artifact is named `native-content-report`. A similarity candidate is not a confirmed duplicate and no score certifies meaning, dialect, cultural fit, or enjoyment. Editorial decisions must be manually reviewed before merge.

## Release checks still requiring the owner

Run native tests and capture screenshots from the built iPhone app in both languages. Test VoiceOver, Dynamic Type, Reduce Motion, light/dark appearance, app-switcher cover, background/resume behavior, shared-phone privacy and protected-file errors on a real iPhone. Complete Sandbox purchases, signing, TestFlight, App Privacy, content age questionnaire and App Review after the App Store Connect record is configured.

## Unsigned release artifact

After native tests pass, GitHub Actions also archives the Release configuration for `generic/platform=iOS` and uploads `unsigned-ios-release`. This `.xcarchive` is not signed and cannot be installed or submitted as delivered. The publisher must select their Apple Developer team, create a signed archive and export/upload it through Xcode.

Privacy and terms are bundled from `docs/privacy.md` and `docs/terms.md` and open in native, localized sheets without a network connection. The support button opens the repository issue page; do not include private answers or room credentials in public support reports.
