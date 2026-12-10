import SwiftUI

struct PurchaseSheet: View {
    @ObservedObject var storefront: Storefront
    let library: [LibraryCard]
    let language: Language
    private var activeLibrary: [LibraryCard] { library.filter { card in NativeGame.activeGames.contains { $0.rawValue == card.game } } }
    private var count: Int { activeLibrary.count }
    private var freeCount: Int { activeLibrary.filter(NativeRules.isPreviewCard).count }
    @Environment(\.dismiss) private var dismiss
    @State private var legalDocument: NativeLegalDocument?

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    WorldScene(game: .story, stage: 5).frame(height: 230).clipShape(RoundedRectangle(cornerRadius: 28))
                    Text(t("ضحك أكثر، لحظات أكثر", "More laughs, more moments")).font(.largeTitle.bold())
                    Text(t("الألعاب الأربع متاحة للتجربة مجانًا. النسخة الكاملة تضيف أسئلة وتحديات وذكريات جديدة، وتفتح الجزر الخمس. دفعة واحدة، بدون اشتراك.", "Try all four games for free. Full access adds more questions, challenges and shared memories, and opens all five islands. One payment, no subscription."))
                        .foregroundStyle(.secondary)
                    VStack(alignment: .leading, spacing: 14) {
                        if count > 0 {
                            Label(t("\(language.number(freeCount)) بطاقة مجانية من أصل \(language.number(count))", "\(freeCount) free cards out of \(count)"), systemImage: "gift")
                            Label(t("\(language.number(count - freeCount)) بطاقة إضافية مع النسخة الكاملة", "\(count - freeCount) additional cards with full access"), systemImage: "text.book.closed")
                            Text(t("هذه أعداد المكتبة كاملة. البطاقات اللي تظهر لكم تعتمد على اللعبة والمرحلة ومدة الزواج وتفضيلات المحتوى.", "These totals describe the entire library. Available cards depend on the game, stage, years married and content preferences.")).font(.footnote).foregroundStyle(.secondary)
                        }
                        Label(t("العبوا من جديد بتجارب متنوعة", "Play again with varied experiences"), systemImage: "infinity")
                        Label(t("تنويع الأسئلة والتحديات حسب تفضيلاتكم", "Varied prompts and challenges based on your preferences"), systemImage: "slider.horizontal.3")
                        Label(t("خصوصية محلية، بدون إعلانات أو اشتراك إجباري", "Local privacy, no ads or required subscription"), systemImage: "lock.shield")
                    }.worldPanel()
                    ForEach(NativeGame.activeGames) { game in
                        HStack {
                            Image(systemName: game.symbol).frame(width: 30).foregroundStyle(Color.sunset)
                            Text(game.title.text(language))
                            Spacer()
                            let cards = activeLibrary.filter { $0.game == game.rawValue }
                            let free = cards.filter(NativeRules.isPreviewCard).count
                            if !cards.isEmpty {
                                Text(t("\(language.number(free)) مجاني / \(language.number(cards.count)) كامل", "\(free) free / \(cards.count) total")).font(.caption).foregroundStyle(.secondary)
                            }
                        }
                    }
                    if storefront.unlocked {
                        Label(t("النسخة الكاملة مفتوحة لكم", "Full access is yours"), systemImage: "checkmark.seal.fill")
                            .font(.headline).foregroundStyle(Color.mint)
                    } else if let product = storefront.fullProduct {
                        Text(product.displayPrice).font(.system(.largeTitle, design: .rounded, weight: .semibold))
                        Text(t("دفعة واحدة. تفتح المحتوى المضمّن وقت الشراء. أي باقات إضافية مستقبلية لها عرض منفصل وواضح.", "One payment for the included content. Any future optional packs will have their own clearly described offer."))
                            .font(.footnote).foregroundStyle(.secondary)
                        Button(t("افتحوا عالمنا كامل", "Unlock our whole world")) { Task { await storefront.purchase() } }
                            .buttonStyle(WorldButton()).disabled(storefront.busy)
                    }
                    if !storefront.loaded || storefront.busy { ProgressView().frame(maxWidth: .infinity) }
                    if let message = storefront.message(language) { Text(message).font(.subheadline).foregroundStyle(.secondary) }
                    if storefront.fullProduct == nil && !storefront.busy {
                        Button(t("إعادة تحميل السعر", "Reload the price")) { Task { await storefront.load() } }.buttonStyle(WorldButton(filled: false))
                    }
                    Button(t("استعادة المشتريات", "Restore purchases")) { Task { await storefront.restore() } }
                        .frame(maxWidth: .infinity, minHeight: 46).disabled(storefront.busy)
                    HStack {
                        Button(t("الخصوصية", "Privacy")) { legalDocument = .privacy }
                        Spacer()
                        Button(t("شروط الشراء", "Purchase terms")) { legalDocument = .terms }
                    }.font(.footnote)
                }.padding(24)
            }
            .navigationTitle(t("النسخة الكاملة", "Full access"))
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button(t("سكّر", "Close")) { dismiss() } } }
        }
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
        .sheet(item: $legalDocument) { LegalDocumentSheet(document: $0, language: language) }
    }
    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
}

struct TopicSettings: View {
    @ObservedObject var model: AppModel
    let language: Language
    private let tags = ["preferences", "play", "memories", "appreciation", "support", "romance", "closeness", "plans", "expression"]

    var body: some View {
        Form {
            Section(language.text("اختياري، لضبط المحتوى فقط", "Optional content preferences")) {
                Picker(language.text("مدة الزواج", "Years married"), selection: Binding(get: { model.archive.settings.relationshipAge }, set: { value in model.updateSettings { $0.relationshipAge = value } })) {
                    Text(language.text("أقل من سنة", "Under 1 year")).tag(1)
                    Text(language.text("١–٣ سنوات", "1–3 years")).tag(2)
                    Text(language.text("٤–٧ سنوات", "4–7 years")).tag(3)
                    Text(language.text("٨–١٥ سنة", "8–15 years")).tag(4)
                    Text(language.text("أكثر من ١٥ سنة", "Over 15 years")).tag(5)
                }
                Picker(language.text("أعلى مستوى يناسبكم", "Highest level you both prefer"), selection: Binding(get: { model.archive.settings.effectiveLevel }, set: { value in model.updateSettings { $0.level = value; $0.partnerLevel = value } })) {
                    Text(language.text("خفيف", "Light")).tag(1)
                    Text(language.text("تعارف", "Discovery")).tag(2)
                    Text(language.text("من القلب", "From the heart")).tag(3)
                    Text(language.text("رومانسي", "Romantic")).tag(4)
                    Text(language.text("لحظتنا", "Our moment")).tag(5)
                }
            }
            Section(language.text("نتجاوز", "Skip these topics")) {
                ForEach(tags, id: \.self) { tag in
                    Toggle(label(tag), isOn: Binding(get: { model.archive.settings.excludedTags.contains(tag) }, set: { value in
                        model.updateSettings {
                            $0.excludedTags.removeAll { $0 == tag }
                            if value { $0.excludedTags.append(tag) }
                        }
                    }))
                }
            }
            Section(language.text("نفضّل", "Favor these topics")) {
                ForEach(tags, id: \.self) { tag in
                    Toggle(label(tag), isOn: Binding(get: { model.archive.settings.preferredTags.contains(tag) }, set: { value in
                        model.updateSettings {
                            $0.preferredTags.removeAll { $0 == tag }
                            if value { $0.preferredTags.append(tag) }
                        }
                    }))
                    .disabled(model.archive.settings.excludedTags.contains(tag))
                }
            }
        }
        .navigationTitle(language.text("اختيارات المحتوى", "Content preferences"))
    }

    private func label(_ tag: String) -> String {
        let labels = ["preferences": ("التفضيلات", "Preferences"), "play": ("اللعب والضحك", "Play and laughter"),
                      "memories": ("الذكريات", "Memories"), "appreciation": ("التقدير", "Appreciation"),
                      "support": ("الدعم", "Support"), "romance": ("الرومانسية", "Romance"),
                      "closeness": ("القرب", "Closeness"), "plans": ("الخطط", "Plans"), "expression": ("التعبير", "Expression")]
        guard let value = labels[tag] else { return tag }
        return language.text(value.0, value.1)
    }
}

struct CustomCardSheet: View {
    @ObservedObject var model: AppModel
    let language: Language
    @Environment(\.dismiss) private var dismiss
    @State private var title = ""
    @State private var englishTitle = ""
    @State private var arabic = ""
    @State private var english = ""
    @State private var game = NativeGame.story

    var body: some View {
        NavigationStack {
            Form {
                Section(language.text("بطاقة منكم لكم", "A card from you, for you")) {
                    TextField(language.text("عنوان البطاقة", "Card title"), text: $title)
                    TextField(language.text("عنوان البطاقة بالإنجليزي", "Card title in English"), text: $englishTitle)
                    Picker(language.text("اللعبة", "Game"), selection: $game) {
                        Text(NativeGame.story.title.text(language)).tag(NativeGame.story)
                        Text(NativeGame.afterhours.title.text(language)).tag(NativeGame.afterhours)
                    }
                    TextField(language.text("سؤالكم بالعربي", "Your question in Arabic"), text: $arabic, axis: .vertical)
                        .lineLimit(3...6)
                    TextField(language.text("نفس المعنى بالإنجليزي", "The same idea in English"), text: $english, axis: .vertical)
                        .lineLimit(3...6)
                    Text(language.text("تبقى بطاقتكم على هالجهاز، وتظهر ضمن الجلسات المناسبة. تقدرون تحذفونها من تجاربنا.", "Your card stays on this device and appears in suitable local sessions. Delete it from Our experiences whenever you like."))
                        .font(.footnote).foregroundStyle(.secondary)
                    Button(language.text("احفظوا بطاقتنا", "Save our card")) {
                        model.addCustom(title: title, englishTitle: englishTitle, text: arabic, english: english, game: game)
                        dismiss()
                    }.buttonStyle(WorldButton())
                        .disabled(arabic.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || english.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || arabic.count > 600 || english.count > 600 || title.count > 80 || englishTitle.count > 80)
                }
            }
            .navigationTitle(language.text("بطاقتكم الخاصة", "Your custom card"))
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button(language.text("سكّر", "Close")) { dismiss() } } }
        }
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
    }
}

struct LegalDocumentSheet: View {
    let document: NativeLegalDocument
    let language: Language
    @Environment(\.dismiss) private var dismiss
    private var content: String? { try? document.text(language) }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    if let content {
                        let paragraphs = content.components(separatedBy: "\n\n")
                        ForEach(paragraphs.indices, id: \.self) { index in
                            let paragraph = paragraphs[index]
                            if paragraph.hasPrefix("#") {
                                Text(paragraph.trimmingCharacters(in: CharacterSet(charactersIn: "# ")))
                                    .font(.title3.bold()).padding(.top, 8)
                            } else {
                                Text((try? AttributedString(markdown: paragraph)) ?? AttributedString(paragraph))
                                    .font(.body).lineSpacing(5)
                            }
                        }
                    } else {
                        Text(language.text("ما قدرنا نفتح الوثيقة. تواصلوا مع الدعم.", "This document could not be opened. Please contact support."))
                    }
                    Link(language.text("صفحة الدعم", "Support page"), destination: URL(string: "https://github.com/fahad627/Ggg/issues")!)
                        .frame(minHeight: 44)
                }.frame(maxWidth: .infinity, alignment: .leading).padding(22).textSelection(.enabled)
            }
            .navigationTitle(document.title(language))
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button(language.text("سكّر", "Close")) { dismiss() } } }
        }
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
    }
}
