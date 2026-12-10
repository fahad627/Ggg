import SwiftUI

@main
struct BetweenUsApp: App {
    var body: some Scene {
        WindowGroup { BetweenUsRoot() }
    }
}

struct WorldButton: ButtonStyle {
    var filled = true
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.headline)
            .frame(maxWidth: .infinity, minHeight: 50)
            .padding(.horizontal, 14)
            .foregroundStyle(filled ? Color.night : Color.primary)
            .background(filled ? AnyShapeStyle(Color.sunset) : AnyShapeStyle(.thinMaterial), in: RoundedRectangle(cornerRadius: 18))
            .overlay(RoundedRectangle(cornerRadius: 18).strokeBorder(Color.sky.opacity(filled ? 0 : 0.35)))
            .opacity(configuration.isPressed ? 0.78 : 1)
    }
}

struct BetweenUsRoot: View {
    @StateObject private var model = AppModel()
    @StateObject private var storefront = Storefront()
    @StateObject private var gate = AppGate()
    @AppStorage("baynana-language") private var languageCode = Language.initial.rawValue
    @AppStorage("baynana-appearance") private var appearance = 0
    @AppStorage("baynana-lock") private var appLock = false
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.colorScheme) private var colorScheme
    @State private var tab = 0
    @State private var selected: NativeGame = .story
    @State private var pendingGame: NativeGame?
    @State private var paywall = false
    @State private var custom = false
    @State private var legalDocument: NativeLegalDocument?
    @State private var eraseConfirmation = false
    private var language: Language { Language(rawValue: languageCode) ?? .ar }
    private var tint: Color { colorScheme == .dark ? .sky : .night }

    var body: some View {
        ZStack {
            (colorScheme == .dark ? Color.night : Color.cream).ignoresSafeArea()
            VStack(spacing: 0) {
                if model.archive.settings.starlight == true && model.archive.achievements.contains(where: { $0.id == "different-night" }) {
                    HStack { Image(systemName: "sparkle"); Spacer(); Image(systemName: "sparkles"); Spacer(); Image(systemName: "sparkle") }.foregroundStyle(Color.sky).padding(.horizontal, 30).accessibilityHidden(true)
                }
                header
                Group {
                    switch tab {
                    case 0: discover
                    case 1: experiences
                    case 2: achievements
                    default: NavigationStack { settings }
                    }
                }
                bottomBar
            }
            if scenePhase != .active {
                Color.night.ignoresSafeArea()
                Image(systemName: "circle.grid.cross").font(.system(size: 50)).foregroundStyle(Color.sky)
            }
            if appLock && !gate.unlocked && scenePhase == .active { locked }
        }
        .foregroundStyle(colorScheme == .dark ? Color.cream : Color.night)
        .tint(tint)
        .preferredColorScheme(appearance == 1 ? .dark : appearance == 2 ? .light : nil)
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
        .confirmationDialog(t("نبدأ جلسة جديدة؟", "Start a new session?"), isPresented: Binding(get: { pendingGame != nil }, set: { if !$0 { pendingGame = nil } }), titleVisibility: .visible) {
            Button(t("ابدأ اللعب", "Start playing"), role: .destructive) {
                if let game = pendingGame { model.start(game, unlocked: storefront.unlocked) }
                pendingGame = nil
            }
            Button(t("إلغاء", "Cancel"), role: .cancel) { pendingGame = nil }
        } message: {
            Text(t("بتستبدلون الجلسة المحفوظة.", "This replaces your saved session."))
        }
        .sheet(isPresented: $paywall) { PurchaseSheet(storefront: storefront, count: model.library.count, language: language).onAppear { model.log("paywall_viewed") } }
        .sheet(isPresented: $custom) { CustomCardSheet(model: model, language: language) }
        .sheet(item: $legalDocument) { LegalDocumentSheet(document: $0, language: language) }
        .fullScreenCover(isPresented: $model.showSession) {
            ZStack {
                NativeSessionView(model: model, language: language)
                    .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
                if appLock && !gate.unlocked { locked }
            }
        }
        .alert(t("حذف بيانات الجهاز؟", "Delete local data?"), isPresented: $eraseConfirmation) {
            Button(t("احذف البيانات", "Delete data"), role: .destructive) { model.eraseAll() }
            Button(t("خلّها", "Keep it"), role: .cancel) {}
        } message: { Text(t("تنحذف الجلسة والرسائل والأسماء والبطاقات الخاصة والإنجازات من الجهاز.", "This deletes the session, messages, names, custom cards, and achievements from this device.")) }
        .task {
            storefront.recordEvent = { name in model.log(name) }
            model.log("app_opened")
            if appLock { await gate.unlock(language: language) }
            syncAmbience()
        }
        .onChange(of: model.archive.settings.music) { _, _ in syncAmbience() }
        .onChange(of: gate.unlocked) { _, _ in syncAmbience() }
        .onChange(of: scenePhase) { _, phase in
            if phase != .active { gate.unlocked = false; model.persist() }
            if phase == .active && appLock { Task { await gate.unlock(language: language) } }
            syncAmbience()
        }
    }

    private func syncAmbience() {
        model.setAmbience(active: scenePhase == .active && (!appLock || gate.unlocked))
    }

    private var header: some View {
        HStack {
            HStack(spacing: 8) {
                Image(systemName: "circle.grid.cross")
                    .font(.title2.weight(.ultraLight))
                    .foregroundStyle(tint)
                Text(t("بيننا", "Between Us")).font(.title3.weight(.semibold))
            }
            .accessibilityElement(children: .combine)
            Spacer()
            Button(language == .ar ? "English" : "العربية") { languageCode = language == .ar ? "en" : "ar" }
                .font(.subheadline.weight(.semibold))
                .frame(minHeight: 44)
        }
        .padding(.horizontal, 22)
        .padding(.top, 8)
    }

    private var discover: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(t("كل ليلة لها حكاية.", "Every night, a new story."))
                .font(.subheadline).foregroundStyle(.secondary).padding(.horizontal, 24)
            TabView(selection: $selected) {
                ForEach(NativeGame.playable) { game in
                    VStack(alignment: .leading, spacing: 14) {
                        WorldScene(game: game)
                            .frame(maxHeight: .infinity)
                            .frame(minHeight: 180)
                            .clipShape(RoundedRectangle(cornerRadius: 34))
                            .overlay(alignment: .bottomLeading) {
                                Text(model.library.contains(where: { $0.game == game.rawValue && !$0.premium }) ? t("تجربة مجانية", "Free preview") : t("ضمن النسخة الكاملة", "Included with full access"))
                                    .font(.subheadline.weight(.medium))
                                    .foregroundStyle(Color.cream)
                                    .padding(14)
                            }
                        Text(game.title.text(language)).font(.system(.largeTitle, design: .rounded, weight: .semibold))
                        Text(game.summary.text(language)).font(.body).fixedSize(horizontal: false, vertical: true).foregroundStyle(.secondary)
                        HStack {
                            Label(t("على وقتكم", "At your pace"), systemImage: "clock")
                            Spacer()
                            Text(t("جهاز واحد", "One phone"))
                        }.font(.caption).foregroundStyle(.secondary)
                        Button(t("ابدأ اللعب", "Start playing")) { open(game) }.buttonStyle(WorldButton())
                    }
                    .padding(.horizontal, 22)
                    .padding(.top, 18)
                    .padding(.bottom, 34)
                    .tag(game)
                }
            }
            .tabViewStyle(.page(indexDisplayMode: .always))
            .indexViewStyle(.page(backgroundDisplayMode: .always))
            if let saved = model.archive.session, !saved.isFinished {
                Button(t("نكمّل جلستنا المحفوظة", "Continue our saved session")) { model.log("session_resumed", game: saved.game); model.showSession = true }.padding(.horizontal, 22).frame(minHeight: 44)
            }
            Button(WeeklyInvitation.title(language)) {
                open(WeeklyInvitation.game)
            }.font(.subheadline).padding(.horizontal, 22).frame(minHeight: 44)
        }
    }

    private var experiences: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                Text(t("تجاربنا", "Our experiences")).font(.largeTitle.bold())
                if let session = model.archive.session {
                    VStack(alignment: .leading, spacing: 12) {
                        Text(session.game.title.text(language)).font(.title2.bold())
                        Text(t("وصلتوا للدور \(language.number(min(session.index + 1, session.cards.count))) من \(language.number(session.cards.count))", "Round \(min(session.index + 1, session.cards.count)) of \(session.cards.count)"))
                        Button(t(session.isFinished ? "شوفوا ختام الجلسة" : "نكمّل من مكاننا", session.isFinished ? "View the ending" : "Continue where we left off")) { model.showSession = true }
                            .buttonStyle(WorldButton())
                    }.worldPanel()
                } else {
                    Text(t("أول تجربة تنتظركم. اختاروا عالمكم من اكتشف.", "Your first experience is waiting. Choose a world in Discover."))
                        .foregroundStyle(.secondary)
                }
                Button { custom = true } label: { Label(t("نكتب بطاقة لنا", "Create a card for us"), systemImage: "square.and.pencil") }
                    .buttonStyle(WorldButton(filled: false))
                if !model.archive.customCards.isEmpty {
                    Text(t("بطاقاتنا الخاصة", "Our custom cards")).font(.title2.bold())
                    ForEach(model.archive.customCards) { card in
                        HStack {
                            VStack(alignment: .leading, spacing: 6) {
                                Text(card.title.text(language)).font(.headline)
                                Text(card.text.text(language)).font(.subheadline).lineLimit(2)
                            }
                            Spacer()
                            Button(role: .destructive) {
                                model.archive.customCards.removeAll { $0.id == card.id }; model.persist()
                            } label: { Image(systemName: "trash").frame(width: 44, height: 44) }
                            .accessibilityLabel(t("حذف البطاقة", "Delete card"))
                        }.worldPanel()
                    }
                }
                if !model.archive.playedGames.isEmpty {
                    Text(t("عوالم زرناها", "Worlds we have visited")).font(.title2.bold())
                    ForEach(model.archive.playedGames, id: \.self) { raw in
                        if let game = NativeGame(rawValue: raw) {
                            Label(game.title.text(language), systemImage: game.symbol).font(.headline)
                        }
                    }
                }
            }.padding(22)
        }
    }

    private var achievements: some View {
        let items: [(String, String, String, String)] = [
            ("first-story", "أول حكاية", "Our first story", "sparkle"),
            ("same-wave", "على نفس الموجة", "On the same wave", "waveform.path"),
            ("different-night", "ليلة مختلفة", "A different night", "moon.stars"),
            ("ten-moments", "عشر لحظات", "Ten moments", "circle.grid.2x2"),
            ("know-you", "اكتشفنا بعض", "Getting to know us", "binoculars"),
            ("new-story", "حكاية جديدة", "A new story", "book.closed")]
        return ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text(t("إنجازاتنا", "Our milestones")).font(.largeTitle.bold())
                Text(t("لحظاتكم سوا هي المكسب.", "Time together is the reward.")).foregroundStyle(.secondary)
                if model.archive.achievements.contains(where: { $0.id == "different-night" }) {
                    Toggle(t("إضاءة النجوم — مكافأتكم", "Starlight — your reward"), isOn: Binding(get: { model.archive.settings.starlight == true }, set: { value in model.updateSettings { $0.starlight = value } }))
                }
                ForEach(items, id: \.0) { item in
                    let earned = model.archive.achievements.contains { $0.id == item.0 }
                    HStack(spacing: 18) {
                        Image(systemName: item.3).font(.title).foregroundStyle(earned ? Color.sunset : .secondary).frame(width: 50)
                        Text(t(item.1, item.2)).font(.headline)
                        Spacer()
                        Image(systemName: earned ? "checkmark.seal.fill" : "lock").foregroundStyle(.secondary)
                    }.worldPanel().accessibilityElement(children: .combine)
                }
            }.padding(22)
        }
    }

    private var settings: some View {
        Form {
            Section(t("على راحتكم", "Make it yours")) {
                TextField(t("اسم الزوج (اختياري)", "Husband’s name (optional)"), text: setting(\.husband))
                    .textContentType(.nickname).autocorrectionDisabled()
                TextField(t("اسم الزوجة (اختياري)", "Wife’s name (optional)"), text: setting(\.wife))
                    .textContentType(.nickname).autocorrectionDisabled()
                Toggle(t("المؤثرات الصوتية", "Sound effects"), isOn: setting(\.sound))
                Toggle(t("موسيقى هادية", "Ambient music"), isOn: Binding(get: { model.archive.settings.music == true }, set: { value in model.updateSettings { $0.music = value } }))
                Toggle(t("المؤثرات اللمسية", "Haptics"), isOn: setting(\.haptics))
                Picker(t("المظهر", "Appearance"), selection: $appearance) {
                    Text(t("حسب الجهاز", "System")).tag(0)
                    Text(t("ليلي", "Dark")).tag(1)
                    Text(t("نهاري", "Light")).tag(2)
                }
            }
            Section(t("المحتوى", "Content")) {
                NavigationLink(t("المواضيع اللي نفضّل نتجاوزها", "Topics we prefer to skip")) {
                    TopicSettings(model: model, language: language)
                }
            }
            Section(t("خصوصيتكم", "Your privacy")) {
                Toggle(t("قفل الجهاز / Face ID", "Device lock / Face ID"), isOn: Binding(get: { appLock }, set: { enabled in
                    guard !enabled || gate.available else { model.issue = "lockUnavailable"; return }
                    appLock = enabled
                    gate.unlocked = !enabled
                    if enabled { Task { await gate.unlock(language: language) } }
                }))
                Button(t("مسح سجل البطاقات", "Clear card history")) { model.archive.history = []; model.persist() }
                Button(t("حذف كل بيانات الجهاز", "Delete all local data"), role: .destructive) { eraseConfirmation = true }
                Text(t("الجلسة محفوظة محليًا بملف مشفّر، ومفتاحه في Keychain.", "Your session is stored locally in an encrypted file with a Keychain key."))
                    .font(.footnote).foregroundStyle(.secondary)
            }
            Section(t("سجل تجربة اختياري", "Optional experience log")) {
                Toggle(t("نحفظ أحداث اللعب على الجهاز", "Keep gameplay events on this device"), isOn: Binding(get: { model.archive.settings.analyticsEnabled == true }, set: model.analyticsConsent))
                Text(t("بدون أسماء أو إجابات. ما ينرسل أي شي. أوقفوا الخيار لحذف السجل.", "No names or answers. Nothing is sent. Turn this off to erase the log.")).font(.footnote).foregroundStyle(.secondary)
                if model.archive.settings.analyticsEnabled == true {
                    ShareLink(item: model.analyticsExport) { Label(t("تصدير السجل باختياركم", "Export only if you choose"), systemImage: "square.and.arrow.up") }
                }
            }
            Section(t("النسخة الكاملة", "Full access")) {
                Button(storefront.unlocked ? t("النسخة الكاملة مفتوحة", "Full access is unlocked") : t("اكتشفوا النسخة الكاملة", "Explore full access")) { paywall = true }
                Button(t("استعادة المشتريات", "Restore purchases")) { Task { await storefront.restore() } }.disabled(storefront.busy)
                if let message = storefront.message(language) { Text(message).font(.footnote) }
            }
            Section(t("نساعدكم", "Here to help")) {
                Button(t("سياسة الخصوصية", "Privacy policy")) { legalDocument = .privacy }
                Button(t("الشروط", "Terms")) { legalDocument = .terms }
                Link(t("الدعم", "Support"), destination: URL(string: "https://github.com/fahad627/Ggg/issues")!)
                Text("Between Us 3.0 · " + (Bundle.main.infoDictionary?["CFBundleVersion"] as? String ?? "3")).font(.footnote).foregroundStyle(.secondary)
            }
            if let issue = model.issue {
                Section {
                    Text(issueText(issue)).foregroundStyle(Color.sunset)
                }
            }
        }
        .scrollContentBackground(.hidden)
    }

    private var bottomBar: some View {
        HStack(spacing: 0) {
            tabButton(0, ar: "اكتشف", en: "Discover", icon: "safari")
            tabButton(1, ar: "تجاربنا", en: "Our experiences", icon: "square.stack.3d.up")
            tabButton(2, ar: "إنجازاتنا", en: "Milestones", icon: "sparkles")
            tabButton(3, ar: "الإعدادات", en: "Settings", icon: "slider.horizontal.3")
        }
        .padding(.top, 8)
        .background(.ultraThinMaterial)
    }

    private var locked: some View {
        ZStack {
            Color.night.ignoresSafeArea()
            VStack(spacing: 22) {
                Image(systemName: "faceid").font(.system(size: 58, weight: .ultraLight)).foregroundStyle(Color.sky)
                Text(t("عالمكم الخاص", "Your private world")).font(.title.bold()).foregroundStyle(Color.cream)
                Button(t("افتح القفل", "Unlock")) { Task { await gate.unlock(language: language) } }
                    .buttonStyle(WorldButton()).disabled(gate.checking)
                if let message = gate.message { Text(message).foregroundStyle(Color.cream).font(.subheadline) }
            }.padding(30).frame(maxWidth: 420)
        }
    }

    private func tabButton(_ value: Int, ar: String, en: String, icon: String) -> some View {
        Button { tab = value } label: {
            VStack(spacing: 5) {
                Image(systemName: icon).font(.title3)
                Text(t(ar, en)).font(.caption2.weight(tab == value ? .bold : .regular))
            }.frame(maxWidth: .infinity, minHeight: 48)
                .foregroundStyle(tab == value ? tint : Color.secondary)
        }
        .accessibilityAddTraits(tab == value ? .isSelected : [])
    }

    private func open(_ game: NativeGame) {
        guard NativeGame.playable.contains(game) else { return }
        if !storefront.unlocked && !model.library.contains(where: { $0.game == game.rawValue && !$0.premium }) {
            paywall = true
        } else if let saved = model.archive.session, !saved.isFinished {
            pendingGame = game
        } else {
            model.start(game, unlocked: storefront.unlocked)
        }
    }
    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
    private func setting<Value>(_ keyPath: WritableKeyPath<PlayerSettings, Value>) -> Binding<Value> {
        Binding(get: { model.archive.settings[keyPath: keyPath] }, set: { value in model.updateSettings { $0[keyPath: keyPath] = value } })
    }
    private func issueText(_ issue: String) -> String {
        switch issue {
        case "music": return t("ما قدرنا نشغّل الموسيقى. جرّبوا مرة ثانية.", "The music could not play. Please try again.")
        case "content": return t("تعذّر فتح مكتبة المحتوى. تواصلوا مع الدعم.", "The content library could not be opened. Please contact support.")
        case "filtered": return t("اختياراتكم ما فيها بطاقات كافية. جرّبوا مستوى آخر أو خففوا استبعاد المواضيع.", "No cards match these settings. Try another level or fewer excluded topics.")
        case "lockUnavailable": return t("فعّلوا رمز قفل للجهاز أولًا عشان تستخدمون قفل التطبيق.", "Set a device passcode first to use app locking.")
        default: return t("تعذّر فتح أو حفظ بياناتكم بأمان. تأكدوا إن الجهاز مفتوح، وأعيدوا فتح التطبيق. بياناتكم الحالية محفوظة.", "Your data could not be opened or saved securely. Unlock the device and reopen the app. Your existing archive is retained.")
        }
    }
}

extension View {
    func worldPanel() -> some View {
        padding(18).frame(maxWidth: .infinity, alignment: .leading)
            .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 22))
            .overlay(RoundedRectangle(cornerRadius: 22).strokeBorder(Color.sky.opacity(0.2)))
    }
}
