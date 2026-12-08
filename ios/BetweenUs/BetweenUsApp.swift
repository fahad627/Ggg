import AVFoundation
import SwiftUI

@main
struct BetweenUsApp: App {
    var body: some Scene {
        WindowGroup {
            GameView()
                .preferredColorScheme(.dark)
        }
    }
}

private enum ColorPalette {
    static let background = Color(red: 0.09, green: 0.055, blue: 0.1)
    static let plum = Color(red: 0.24, green: 0.11, blue: 0.21)
    static let rose = Color(red: 0.35, green: 0.15, blue: 0.23)
    static let paper = Color(red: 1, green: 0.95, blue: 0.91)
    static let gold = Color(red: 0.95, green: 0.79, blue: 0.62)
}

private struct GoldButton: ButtonStyle {
    let filled: Bool
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.headline)
            .frame(maxWidth: .infinity, minHeight: 48)
            .padding(.horizontal, 10)
            .foregroundStyle(filled ? ColorPalette.background : ColorPalette.gold)
            .background(filled ? ColorPalette.gold : Color.white.opacity(0.05), in: RoundedRectangle(cornerRadius: 12))
            .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(ColorPalette.gold.opacity(0.34)))
            .opacity(configuration.isPressed && !reduceMotion ? 0.78 : 1)
    }
}

private final class Chime {
    private var player: AVAudioPlayer?

    func play(finish: Bool = false) {
        guard let url = Bundle.main.url(forResource: finish ? "finish" : "chime", withExtension: "wav") else { return }
        do {
            try AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default, options: [.mixWithOthers])
            player = try AVAudioPlayer(contentsOf: url)
            player?.play()
        } catch {
            player = nil
        }
    }
}

struct GameView: View {
    @AppStorage("baynana-language") private var languageCode = Language.initial.rawValue
    @AppStorage("baynana-sound") private var sound = false
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @AccessibilityFocusState private var cardFocused: Bool
    @State private var deck = Game.deck()
    @State private var history = UserDefaults.standard.stringArray(forKey: Game.historyKey) ?? []
    @State private var chime = Chime()
    @State private var age = 0
    @State private var adult = false
    @State private var turns: [Turn] = []
    @State private var index = 0
    @State private var completed = 0
    @State private var revealed = false
    @State private var deadline: Date?
    @State private var privacy = false
    @State private var exit = false
    @State private var cleared = false

    private var language: Language { Language(rawValue: languageCode) ?? .ar }

    var body: some View {
        ZStack {
            RadialGradient(colors: [ColorPalette.plum, ColorPalette.background], center: .top, startRadius: 5, endRadius: 550)
                .ignoresSafeArea()
            ScrollView {
                VStack(spacing: 20) {
                    toolbar
                    if turns.isEmpty {
                        home
                    } else if index == turns.count {
                        result
                    } else {
                        round(turns[index])
                    }
                    Button(t("الخصوصية", "Privacy")) {
                        cleared = false
                        privacy = true
                    }
                    .tint(ColorPalette.gold)
                    .frame(minHeight: 44)
                }
                .padding(20)
                .frame(maxWidth: 540)
                .frame(maxWidth: .infinity)
            }
        }
        .foregroundStyle(ColorPalette.paper)
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
        .sheet(isPresented: $privacy) {
            privacySheet
                .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
        }
        .confirmationDialog(t("نخلّص اللعب", "End session"), isPresented: $exit, titleVisibility: .visible) {
            Button(t("نخلّص اللعب", "End session"), role: .destructive, action: goHome)
            Button(t("نكمّل اللعب", "Keep playing"), role: .cancel) {}
        } message: {
            Text(t("ودّكم تخلّصون الجلسة؟", "This will end the current session."))
        }
    }

    private var toolbar: some View {
        HStack {
            Label(t("بيننا", "Between Us"), systemImage: "heart")
                .font(.headline)
                .foregroundStyle(ColorPalette.gold)
                .accessibilityAddTraits(.isHeader)
            Spacer()
            Button(t("English", "العربية")) { languageCode = language == .ar ? "en" : "ar" }
                .frame(minHeight: 44)
            Button {
                sound.toggle()
                if sound { chime.play() }
            } label: {
                Image(systemName: sound ? "speaker.wave.2" : "speaker.slash")
                    .frame(minWidth: 44, minHeight: 44)
            }
            .accessibilityLabel(t("الصوت", "Sound"))
            .accessibilityValue(sound ? t("شغّال", "On") : t("صامت", "Muted"))
        }
        .tint(ColorPalette.gold)
    }

    private var home: some View {
        VStack(spacing: 17) {
            Image(systemName: "heart")
                .font(.system(size: 52, weight: .ultraLight))
                .frame(width: 100, height: 100)
                .background(ColorPalette.rose, in: Circle())
                .overlay(Circle().strokeBorder(ColorPalette.gold.opacity(0.55)))
                .foregroundStyle(ColorPalette.gold)
                .accessibilityHidden(true)
            Text(t("لعبة للزوجين", "A game for couples"))
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(ColorPalette.gold)
            Text(t("بيننا", "Between Us"))
                .font(.system(.largeTitle, design: .serif, weight: .semibold))
                .accessibilityAddTraits(.isHeader)
            Text(t("خلّوا الدنيا شوي. الليلة لكم.", "Let the world wait. Tonight is yours."))
            Text(t("١٢ جولة · ٥٠٤ بطاقات", "12 rounds · 504 cards"))
                .font(.subheadline)
                .foregroundStyle(ColorPalette.gold)
            VStack(alignment: .leading, spacing: 14) {
                Text(t("من متى وإنتوا مع بعض؟", "How long have you been together?"))
                    .font(.headline)
                Picker(t("مدة العلاقة", "Relationship length"), selection: $age) {
                    Text(t("اختاروا المدة", "Choose a length")).tag(0)
                    Text(t("أقل من سنة", "Under 1 year")).tag(1)
                    Text(t("من سنة إلى ٣ سنوات", "1 to 3 years")).tag(2)
                    Text(t("من ٤ إلى ٧ سنوات", "4 to 7 years")).tag(3)
                    Text(t("من ٨ إلى ١٥ سنة", "8 to 15 years")).tag(4)
                    Text(t("أكثر من ١٥ سنة", "Over 15 years")).tag(5)
                }
                .tint(ColorPalette.gold)
                Toggle(t("كلنا بالغين، وكل بطاقة على راحتنا.", "We are both adults. Every card is optional."), isOn: $adult)
                    .tint(ColorPalette.rose)
                Button(t("يلا نبدأ", "Start playing"), action: start)
                    .buttonStyle(GoldButton(filled: true))
                    .disabled(age == 0 || !adult || deck.isEmpty)
                    .opacity(age == 0 || !adult || deck.isEmpty ? 0.55 : 1)
                if deck.isEmpty {
                    Text(t("ما قدرنا نفتح البطاقات.", "The cards could not be opened."))
                }
            }
            .padding(18)
            .background(ColorPalette.plum.opacity(0.75), in: RoundedRectangle(cornerRadius: 20))
        }
        .multilineTextAlignment(.center)
    }

    private func round(_ turn: Turn) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            let phases = [t("البدايات", "The beginning"), t("نقرّب أكثر", "Getting closer"), t("وقت خاص", "Just us")]
            Text(phases[turn.round.phase - 1])
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(ColorPalette.gold)
            HStack(alignment: .lastTextBaseline) {
                Text(turn.round.title.text(language))
                    .font(.system(.title, design: .serif, weight: .semibold))
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityFocused($cardFocused)
                Spacer()
                Text("\(language.number(index + 1)) / \(language.number(turns.count))")
                    .monospacedDigit()
            }
            ProgressView(value: Double(index + 1), total: Double(turns.count))
                .tint(ColorPalette.gold)
                .accessibilityLabel(t("تقدّم الجلسة", "Session progress"))
            VStack(alignment: .leading, spacing: 16) {
                HStack(alignment: .firstTextBaseline) {
                    Text(kind(turn.round.kind))
                    Spacer()
                    Text(player(turn.round.kind))
                }
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(ColorPalette.gold)
                if revealed {
                    Text(turn.card.topic.text(language))
                        .font(.title3.bold())
                        .foregroundStyle(ColorPalette.gold)
                    Text(turn.card.instruction.text(language))
                        .font(.body)
                        .fixedSize(horizontal: false, vertical: true)
                    if turn.round.kind != .question { timer }
                } else {
                    Image(systemName: "sparkle")
                        .font(.largeTitle)
                        .frame(maxWidth: .infinity)
                        .foregroundStyle(ColorPalette.gold)
                        .accessibilityHidden(true)
                    Text(t("مفاجأة داخل الظرف تنتظركم.", "A sealed surprise for both of you."))
                    Button(t("افتحوا الظرف", "Open the envelope")) {
                        animate { revealed = true }
                        recordCard()
                        playChime()
                    }
                    .buttonStyle(GoldButton(filled: true))
                }
            }
            .padding(21)
            .frame(maxWidth: .infinity, minHeight: 220, alignment: .topLeading)
            .background(
                LinearGradient(colors: [turn.round.phase == 3 ? ColorPalette.rose : ColorPalette.plum, ColorPalette.background],
                               startPoint: .topLeading, endPoint: .bottomTrailing),
                in: RoundedRectangle(cornerRadius: 23)
            )
            .overlay(RoundedRectangle(cornerRadius: 23).strokeBorder(ColorPalette.gold.opacity(0.24)))
            HStack {
                Button(t("نتخطّاها", "Skip")) { advance(done: false) }
                    .buttonStyle(GoldButton(filled: false))
                Button(t("خلصنا", "Card complete")) { advance(done: true) }
                    .buttonStyle(GoldButton(filled: true))
                    .disabled(!revealed)
                    .opacity(revealed ? 1 : 0.5)
            }
            Button(t("نخلّص اللعب", "End session")) { exit = true }
                .frame(maxWidth: .infinity, minHeight: 44)
                .tint(ColorPalette.gold)
        }
    }

    private var timer: some View {
        TimelineView(.periodic(from: .now, by: 0.25)) { timeline in
            let seconds = max(0, Int(ceil(deadline?.timeIntervalSince(timeline.date) ?? 0)))
            if seconds > 0 {
                Text(language.number(seconds))
                    .monospacedDigit()
                    .accessibilityLabel(t("الثواني المتبقية", "Seconds remaining"))
            } else {
                Button(deadline == nil ? t("مؤقت ٣٠ ثانية", "30-second timer") : t("شغّلوا المؤقت مرة ثانية", "Restart timer")) {
                    deadline = Date().addingTimeInterval(30)
                }
                .buttonStyle(GoldButton(filled: false))
            }
        }
    }

    private var result: some View {
        VStack(spacing: 16) {
            Image(systemName: "heart.fill")
                .font(.largeTitle)
                .foregroundStyle(ColorPalette.gold)
                .accessibilityHidden(true)
            Text(t("ليلة تبقى بينكم", "A night between us"))
                .font(.system(.largeTitle, design: .serif))
                .accessibilityAddTraits(.isHeader)
            Text(t("خلّصتوا \(language.number(completed)) من ١٢ بطاقة · تخطّيتوا \(language.number(12 - completed))",
                   "\(completed) of 12 cards completed · \(12 - completed) skipped"))
            Button(t("نلعب مرة ثانية", "Play again"), action: start)
                .buttonStyle(GoldButton(filled: true))
            Button(t("نرجع للبداية", "Back to start"), action: goHome)
                .buttonStyle(GoldButton(filled: false))
        }
        .multilineTextAlignment(.center)
    }

    private var privacySheet: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text(t("الخصوصية", "Privacy")).font(.title.bold()).accessibilityAddTraits(.isHeader)
                Text(t("اللعبة تشتغل على جهازكم. إعدادات اللغة والصوت وسجل البطاقات تبقى بهالجهاز. ما تحتاجون حساب، وما نسجّل إجاباتكم أو نجمع بيانات استخدام، وما فيها إعلانات.",
                       "The game runs locally. Language, sound preferences, and card IDs stay on this device. The game has no accounts and does not record answers, collect usage data, or show ads."))
                Text(t("يمكنكما امسحوا سجل البطاقات هنا أو حذف التطبيق لإزالة بياناته المحلية. تعالج Apple عمليات الشراء وفق سياساتها.",
                       "Clear card history here or delete the app to remove its local data. Apple processes purchases under its own policies."))
                Button(t("امسحوا سجل البطاقات", "Clear card history")) {
                    history = []
                    UserDefaults.standard.removeObject(forKey: Game.historyKey)
                    cleared = true
                }
                .buttonStyle(GoldButton(filled: false))
                if cleared {
                    Text(t("انمسح سجل البطاقات.", "Card history cleared."))
                        .foregroundStyle(ColorPalette.gold)
                }
                if let support = URL(string: "https://fahad627.github.io/Ggg/support.html") {
                    Link(t("دعم اللعبة", "Game support"), destination: support)
                        .tint(ColorPalette.gold)
                        .frame(minHeight: 44)
                }
                Button(t("سكّر", "Close")) { privacy = false }
                    .buttonStyle(GoldButton(filled: true))
            }
            .padding(24)
        }
        .background(ColorPalette.background)
    }

    private func t(_ ar: String, _ en: String) -> String {
        language.text(ar, en)
    }

    private func kind(_ kind: Round.Kind) -> String {
        switch kind {
        case .question: return t("سؤال", "Question")
        case .action: return t("تحدّي", "Challenge")
        case .surprise: return t("مفاجأة", "Surprise")
        }
    }

    private func player(_ kind: Round.Kind) -> String {
        guard kind == .question else { return t("دوركم سوا", "Together") }
        let questions = turns.prefix(index).filter { $0.round.kind == .question }.count
        return questions.isMultiple(of: 2) ? t("دور الطرف الأول", "Player one") : t("دور الطرف الثاني", "Player two")
    }

    private func animate(_ action: () -> Void) {
        withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.27), action)
    }

    private func playChime(finish: Bool = false) {
        if sound { chime.play(finish: finish) }
    }

    private func start() {
        guard age > 0 && adult else { return }
        let session = Game.session(deck: deck, age: age, history: history)
        guard session.count == 12 else { return }
        animate {
            turns = session
            index = 0
            completed = 0
            loadCard()
        }
        playChime()
    }

    private func loadCard() {
        deadline = nil
        revealed = turns[index].round.kind != .surprise
        if revealed { recordCard() }
        cardFocused = true
    }

    private func recordCard() {
        history = Game.remembering(turns[index].card, in: history)
        UserDefaults.standard.set(history, forKey: Game.historyKey)
    }

    private func advance(done: Bool) {
        guard index < turns.count && (!done || revealed) else { return }
        animate {
            if done { completed += 1 }
            index += 1
            if index < turns.count {
                loadCard()
            } else {
                deadline = nil
            }
        }
        if done || index == turns.count { playChime(finish: index == turns.count) }
    }

    private func goHome() {
        animate {
            turns = []
            index = 0
            deadline = nil
        }
    }
}
