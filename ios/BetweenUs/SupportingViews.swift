import SwiftUI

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
                    Picker(language.text("نوع البطاقة", "Card type"), selection: $game) {
                        Text(language.text("سوالف", "Conversation")).tag(NativeGame.story)
                        Text(language.text("رومانسية", "Romance")).tag(NativeGame.afterhours)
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
