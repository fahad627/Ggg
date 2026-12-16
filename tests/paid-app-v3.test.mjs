import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = path => fs.readFileSync(new URL('../'+path, import.meta.url),'utf8');

test('iOS purchase surfaces and StoreKit project references are removed; web catalog flags retained', () => {
  for (const path of ['ios/BetweenUs/BetweenUsApp.swift','ios/BetweenUs/ExperienceViews.swift','ios/BetweenUs/SupportingViews.swift','ios/BetweenUs/AppModel.swift']) {
    assert.doesNotMatch(read(path), /\bStorefront\b|\bPurchaseSheet\b|\bpaywall\b|\bunlocked\s*:|refreshEntitlements|\.purchase\(\)|\.restore\(\)/, path);
  }
  assert.doesNotMatch(read('ios/BetweenUs.xcodeproj/project.pbxproj'),/Storefront\.swift|\.storekit/);
  assert.doesNotMatch(read('.github/workflows/verify-ios.yml'), /-scheme BetweenUs-StoreKit/);
  assert.match(read('ios/BetweenUs.xcconfig'), /PRODUCT_BUNDLE_IDENTIFIER = com\.fahad627\.betweenus/);
  const cards=JSON.parse(read('content/presentation-library.json'));
  assert.equal(cards.length,198);
  assert.equal(cards.filter(c=>!c.premium).length,70);
  assert.equal(cards.filter(c=>c.premium).length,128);
});

test('iOS planner and resume do not consult historical purchase flags', () => {
  const src=read('ios/BetweenUs/Game.swift');
  const slice=(start,end)=>src.slice(src.indexOf(start),src.indexOf(end,src.indexOf(start)+1));
  const scopes=[
    slice('static func canResume','static func dailySession'),
    slice('static func dailySession','static func linkNextRound'),
    slice('static func weeklySession','private static let reviewedConcepts'),
    slice('private static func playableCards','// BEGIN GENERATED PRESENTATION REVIEW'),
    slice('static func makeCombinedSession','private static func rhythmScore')
  ];
  for (const scope of scopes) {
    assert.ok(scope.length>0);
    assert.doesNotMatch(scope,/legacyWebPreviewCard|\.premium\b|\bunlocked\b|\bisFree\b/);
  }
  const rules=read('scripts/native-content-audit/main.swift');
  assert.match(rules,/eligibleIDs != Set\(nativePresented\.map/);
  assert.match(read('ios/BetweenUsTests/BetweenUsTests.swift'),/testAll198PresentedCardsAreEligibleWithoutPurchase/);
});
