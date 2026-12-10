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
    @AppStorage("baynana-lock") private var appLock = false
    @AppStorage("baynana-language") private var languageCode = Language.initial.rawValue
    @AppStorage("baynana-appearance") private var appearance = 0
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.colorScheme) private var colorScheme
    @State private var tab = 0
    @State private var selected: NativeGame = .story
    @State private var pendingGame: NativeGame?
    @State private var pendingDaily = false
    @State private var replaceSession = false
    @State private var eraseConfirmation = false
    @State private var historyConfirmation = false
    @State private var resumeMessage = false
    @State private var starting = false
    @State private var paywall = false
    @State private var custom = false
    @State private var about = false
    @State private var legalDocument: NativeLegalDocument?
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
                    default: NavigationStack { settings }
                    }
                }
                bottomBar
            }.accessibilityHidden(appLock && !gate.unlocked).allowsHitTesting(!appLock || gate.unlocked)
            if appLock && !gate.unlocked && scenePhase == .active { lockScreen }
            if scenePhase != .active {
                Color.night.ignoresSafeArea()
                Image(systemName: "circle.grid.cross").font(.system(size: 50)).foregroundStyle(Color.sky)
            }
        }
        .foregroundStyle(colorScheme == .dark ? Color.cream : Color.night)
        .tint(tint)
        .preferredColorScheme(appearance == 1 ? .dark : appearance == 2 ? .light : nil)
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
        .confirmationDialog(t("نبدأ جلسة جديدة؟", "Start a new session?"), isPresented: $replaceSession, titleVisibility: .visible) {
            Button(t("نبدأ ونستبدل الجلسة السابقة", "Start and replace the previous session"), role: .destructive) { startPending() }
            Button(t("نكمل السابقة", "Continue saved session")) { resumeSaved() }
            Button(t("إلغاء", "Cancel"), role: .cancel) {}
        }
        .alert(t("ما قدرنا نفتح الجلسة", "Could not open the session"), isPresented: $resumeMessage) {
            Button(t("تمام", "OK"), role: .cancel) {}
        } message: {
            Text(t("تأكدوا من تفضيلات المحتوى أو من استحقاق النسخة الكاملة. الجلسة المحفوظة ما انحذفت.", "Check your content preferences or full-access entitlement. Your saved session has not been deleted."))
        }
        .confirmationDialog(t("حذف بيانات اللعب من هذا الجهاز؟", "Delete all play data on this device?"), isPresented: $eraseConfirmation, titleVisibility: .visible) {
            Button(t("حذف جميع بيانات اللعب", "Delete all play data"), role: .destructive) { model.eraseAll() }
            Button(t("إلغاء", "Cancel"), role: .cancel) {}
        } message: {
            Text(t("تنحذف الجلسة والأسماء والبطاقات الخاصة والسجل. مشتريات Apple تبقى قابلة للاستعادة.", "This deletes the session, names, custom cards and history. Apple purchases remain restorable."))
        }
        .confirmationDialog(t("مسح سجل البطاقات؟", "Clear card history?"), isPresented: $historyConfirmation) {
            Button(t("مسح السجل", "Clear history"), role: .destructive) { model.clearHistory() }
            Button(t("إلغاء", "Cancel"), role: .cancel) {}
        }
        .sheet(isPresented: $paywall) { PurchaseSheet(storefront: storefront, library: model.library, language: language).onAppear { model.log("paywall_viewed") } }
        .sheet(isPresented: $about) { AboutBetweenUs(language: language) }
        .sheet(isPresented: $custom) { CustomCardSheet(model: model, language: language) }
        .sheet(item: $legalDocument) { LegalDocumentSheet(document: $0, language: language) }
        .fullScreenCover(isPresented: $model.showSession) {
            ZStack {
                NativeSessionView(model: model, storefront: storefront, language: language)
                    .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
            }
        }
        .task {
            storefront.recordEvent = { name in model.log(name) }
            model.log("app_opened")
            syncAmbience()
        }
        .onChange(of: model.archive.settings.music) { _, _ in syncAmbience() }
        .onChange(of: gate.unlocked) { _, _ in syncAmbience() }
        .onChange(of: scenePhase) { _, phase in
            if phase != .active { model.persist() }
            if phase == .background && appLock {
                model.pause()
                paywall = false; about = false; custom = false; legalDocument = nil
                gate.unlocked = false
            }
            syncAmbience()
        }
        .onChange(of: storefront.unlocked) { _, unlocked in
            if storefront.entitlementsReady && model.showSession, let session = model.archive.session,
               !NativeRules.canResume(session, unlocked: unlocked) { model.pause() }
        }
    }

    private var lockScreen: some View {
        ZStack {
            Color.night.ignoresSafeArea()
            VStack(spacing: 20) {
                Image(systemName: "lock.shield").font(.system(size: 48)).foregroundStyle(Color.sky)
                Text(t("عالمكم الخاص", "Your private world")).font(.largeTitle.bold())
                Button(t("افتحوا بيننا", "Unlock Between Us")) { Task { await gate.unlock(language: language) } }
                    .buttonStyle(WorldButton()).disabled(gate.checking)
                if let message = gate.message { Text(message).font(.footnote) }
            }.padding(24).foregroundStyle(Color.cream)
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
            VStack(alignment: .leading, spacing: 5) {
                Text(t("لعبة للزوجين: تضحكون أكثر وتعرفون بعض أكثر.", "A game for couples: laugh more and discover more about each other.")).font(.subheadline.weight(.semibold))
                Button { about = true } label: {
                    Label(t("مستوحاة من كتب العلاقات · اعرفوا أكثر", "Inspired by relationship books · Learn more"), systemImage: "book.closed").font(.caption)
                }.frame(minHeight: 44)
            }.padding(.horizontal, 24)
            TabView(selection: $selected) {
                ForEach(NativeGame.activeGames) { game in
                    VStack(alignment: .leading, spacing: 14) {
                        WorldScene(game: game)
                            .frame(maxHeight: .infinity)
                            .frame(minHeight: 180)
                            .clipShape(RoundedRectangle(cornerRadius: 34))
                            .overlay(alignment: .bottomLeading) {
                                Text(storefront.unlocked ? t("مفتوحة بالكامل", "Full access") : t("تجربة مجانية", "Free to try"))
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
                        Button(starting ? t("لحظة...", "One moment…") : t("يلا نلعب", "Let’s play")) { open(game) }.buttonStyle(WorldButton()).disabled(starting).accessibilityIdentifier("start-native-session")
                    }
                    .padding(.horizontal, 22)
                    .padding(.top, 18)
                    .padding(.bottom, 34)
                    .tag(game)
                }
            }
            .tabViewStyle(.page(indexDisplayMode: .always))
            .indexViewStyle(.page(backgroundDisplayMode: .always))
            if let saved = model.archive.session, NativeGame.activeGames.contains(saved.game), !saved.isFinished {
                Button(t("نكمّل جلستنا المحفوظة", "Continue our saved session")) { resumeSaved() }.padding(.horizontal, 22).frame(minHeight: 44)
            }
            Button {
                pendingDaily = true; pendingGame = nil
                requestStart()
            } label: {
                Label(model.archive.completedDailyKey == DailyInvitation.key() ? t("تحدي اليوم · تم", "Today’s challenge · Done") : t("مفاجأة اليوم · مجانية", "Today’s surprise · Free"), systemImage: "gift")
            }.font(.subheadline.weight(.semibold)).padding(.horizontal, 22).frame(minHeight: 44)
        }
    }

    private var experiences: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                Text(t("تجاربنا", "Our experiences")).font(.largeTitle.bold())
                if let session = model.archive.session, NativeGame.activeGames.contains(session.game) {
                    VStack(alignment: .leading, spacing: 12) {
                        Text(session.game.title.text(language)).font(.title2.bold())
                        Text(t("وصلتوا للدور \(language.number(min(session.index + 1, session.cards.count))) من \(language.number(session.cards.count))", "Round \(min(session.index + 1, session.cards.count)) of \(session.cards.count)"))
                        Button(t(session.isFinished ? "شوفوا ختام الجلسة" : "نكمّل من مكاننا", session.isFinished ? "View the ending" : "Continue where we left off")) { resumeSaved() }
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
                        if let game = NativeGame(rawValue: raw), NativeGame.activeGames.contains(game) {
                            Label(game.title.text(language), systemImage: game.symbol).font(.headline)
                        }
                    }
                }
            }.padding(22)
        }
    }

    private var settings: some View {
        Form {
            Section(t("على راحتكم", "Make it yours")) {
                TextField(t("اسم الزوج", "Husband’s name"), text: setting(\.husband))
                    .textContentType(.nickname).autocorrectionDisabled()
                TextField(t("اسم الزوجة", "Wife’s name"), text: setting(\.wife))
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
                NavigationLink(t("تفضيلات المحتوى", "Content preferences")) {
                    TopicSettings(model: model, language: language)
                }
            }
            Section(t("النسخة الكاملة", "Full access")) {
                Button(storefront.unlocked ? t("النسخة الكاملة مفتوحة", "Full access is unlocked") : t("اكتشفوا النسخة الكاملة", "Explore full access")) { paywall = true }
                Button(t("استعادة المشتريات", "Restore purchases")) { Task { await storefront.restore() } }.disabled(storefront.busy)
                if let message = storefront.message(language) { Text(message).font(.footnote) }
            }
            Section(t("الخصوصية", "Privacy")) {
                Toggle(t("قفل التطبيق بتحقق الجهاز", "Lock app with device authentication"), isOn: Binding(get: { appLock }, set: { enabled in
                    if enabled && gate.available {
                        gate.unlocked = false
                        Task {
                            await gate.unlock(language: language)
                            if gate.unlocked { appLock = true }
                        }
                    } else if !enabled { appLock = false; gate.unlocked = false }
                })).disabled(!gate.available)
                Button(t("مسح سجل البطاقات", "Clear card history")) { historyConfirmation = true }
                Button(t("حذف جميع بيانات اللعب", "Delete all play data"), role: .destructive) { eraseConfirmation = true }
                Text(t("البيانات محفوظة على جهازكم. لا ترسلون تفاصيل خاصة في بلاغات الدعم العامة.", "Play data stays on your device. Do not include private details in public support reports.")).font(.footnote).foregroundStyle(.secondary)
            }
            Section(t("عن بيننا", "About Between Us")) {
                Button(t("فكرة اللعبة ومصادرها", "Our approach and references")) { about = true }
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
            tabButton(2, ar: "الإعدادات", en: "Settings", icon: "slider.horizontal.3")
        }
        .padding(.top, 8)
        .background(.ultraThinMaterial)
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
        guard NativeGame.activeGames.contains(game) else { return }
        pendingGame = game
        pendingDaily = false
        requestStart()
    }

    private func requestStart() {
        guard !starting else { return }
        if let session = model.archive.session, !session.isFinished { replaceSession = true }
        else { startPending() }
    }

    private func startPending() {
        guard !starting else { return }
        let daily = pendingDaily
        let game = pendingGame
        pendingDaily = false
        pendingGame = nil
        if daily {
            model.startDaily()
            if !model.showSession { resumeMessage = true }
        } else if let game {
            starting = true
            Task {
                if !storefront.entitlementsReady { await storefront.refreshEntitlements() }
                defer { starting = false }
                guard scenePhase == .active, !appLock || gate.unlocked else { return }
                model.start(game, unlocked: storefront.unlocked)
                if !model.showSession { resumeMessage = true }
            }
        }
    }

    private func resumeSaved() {
        guard !starting, let session = model.archive.session else { return }
        if model.resume(unlocked: storefront.unlocked) { return }
        guard NativeGame.activeGames.contains(session.game) else { resumeMessage = true; return }
        starting = true
        Task {
            await storefront.refreshEntitlements()
            defer { starting = false }
            guard scenePhase == .active, !appLock || gate.unlocked else { return }
            if !model.resume(unlocked: storefront.unlocked) { paywall = true }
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


struct AboutBetweenUs: View {
    let language: Language
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    Image(systemName: "circle.grid.cross").font(.system(size: 42, weight: .ultraLight)).foregroundStyle(Color.sunset)
                    Text(t("تضحكون أكثر، وتعرفون بعض أكثر", "Laugh more. Discover more about each other.")).font(.largeTitle.bold())
                    Text(t("بيننا لعبة للزوجين تجمع الضحك والتخمين والمفاجآت والرومانسية. فكرتها إنكم تستمتعون بوقتكم سوا، وتكتشفون تفاصيل جديدة عن بعض من خلال اللعب، مو المحاضرات.", "Between Us is a game for couples built around laughter, guessing, surprises and romance. Enjoy time together and discover something new about each other through play, not lectures."))
                    VStack(alignment: .leading, spacing: 14) {
                        idea("water.waves", "حكايتنا", "Our Story", "رحلة بين خمس جزر، من المرح ومعرفة التفضيلات إلى التقدير والقرب.", "A five-island journey from playful discovery to appreciation and closeness.")
                        idea("circle.lefthalf.filled", "على بالك", "On Your Mind", "اختيارات سرية وتخمينات تكشف تفاصيل ذوقكم وتفضيلاتكم.", "Secret choices and guesses reveal each other's preferences.")
                        idea("gift", "لحظة لك", "Your Moment", "مفاجآت وتحديات مشتركة تكسر الروتين وتخلق لحظات جديدة.", "Surprises and shared challenges break routine and create new moments.")
                        idea("moon.stars", "آخر السهرة", "After Hours", "غزل وكلام من القلب، بالأسلوب والحدود اللي تناسبكم.", "Affection and heartfelt conversation, on your own terms.")
                    }.worldPanel()
                    Text(t("وش وراء الفكرة؟", "The ideas behind the game")).font(.title2.bold())
                    Text(t("الأسئلة والتحديات من صياغة بيننا. استلهمنا من كتب ومصادر عن العلاقات أفكار معرفة الشريك والتقدير والاستماع والمرح المشترك، وحوّلناها إلى لعب بطابع سعودي.", "Our prompts and challenges are written for Between Us. Ideas from relationship books and resources—knowing your partner, appreciation, listening and shared fun—inspire an original game with a Saudi touch."))
                    reference("John Gottman — The Seven Principles for Making Marriage Work", "معرفة عالم الشريك والتقدير.", "Knowing your partner and expressing appreciation.", "https://www.gottman.com/blog/the-sound-relationship-house-build-love-maps/")
                    reference("Eight Dates", "تنويع الحوار والمرح والوقت المشترك.", "Varied conversation, fun and shared time.", "https://www.gottman.com/blog/the-eight-conversations-that-matter-most-in-relationships/")
                    reference("Sue Johnson — Hold Me Tight", "الاستماع وفهم الاحتياجات العاطفية.", "Listening and understanding emotional needs.", "https://drsuejohnson.com/books/")
                    reference("Gary Chapman — The Five Love Languages", "أفكار متنوعة للتعبير عن المودة، وليست تصنيفًا علميًا للشخصيات.", "Ideas for expressing affection, not a scientific personality classification.", "https://5lovelanguages.com/learn")
                    reference("Greater Good in Action — UC Berkeley", "الحوار المتدرج والمتبادل براحة الطرفين.", "Gradual, reciprocal conversation at a comfortable pace.", "https://ggia.berkeley.edu/practice/36_questions_for_increasing_closeness/")
                    Text(t("أنتم أدرى بعلاقتكم", "You know your relationship best")).font(.title2.bold())
                    Text(t("اللعبة للترفيه وليست علاجًا أو اختبارًا للتوافق. النقاط تعني نتيجة التخمين داخل اللعبة فقط. تقدرون تتجاوزون أي بطاقة، وتوقفون متى ما ودكم. بيننا تطبيق مستقل، ولا يدّعي اعتماد المؤلفين أو المعاهد المذكورة.", "This is entertainment, not therapy or a compatibility test. Scores reflect in-game guesses only. Skip any card or stop whenever you wish. Between Us is independent and does not claim endorsement by the authors or organizations mentioned."))
                    Text(t("جربوا قبل ما تشترون", "Try before you buy")).font(.title2.bold())
                    Text(t("الألعاب الأربع فيها محتوى مجاني. الشراء مرة واحدة يفتح كامل المكتبة المتاحة للألعاب الأربع والجزر الخمس، بدون اشتراك إجباري.", "All four games include free content. A one-time purchase unlocks the full available four-game library and all five islands, with no required subscription."))
                    Button(t("يلا نلعب", "Let’s play")) { dismiss() }.buttonStyle(WorldButton())
                }.padding(24)
            }
            .navigationTitle(t("عن بيننا", "About Between Us"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button(t("إغلاق", "Close")) { dismiss() } } }
        }.environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
    }

    private func idea(_ symbol: String, _ ar: String, _ en: String, _ detailAR: String, _ detailEN: String) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: symbol).foregroundStyle(Color.sunset).frame(width: 30)
            VStack(alignment: .leading, spacing: 4) {
                Text(t(ar, en)).font(.headline)
                Text(t(detailAR, detailEN)).font(.subheadline).foregroundStyle(.secondary)
            }
        }
    }

    private func reference(_ name: String, _ ar: String, _ en: String, _ url: String) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(name).font(.headline)
            Text(t(ar, en)).font(.subheadline).foregroundStyle(.secondary)
            if let address = URL(string: url) {
                Link(t("اقرأ عن المصدر", "Read about the source"), destination: address).font(.caption)
            }
        }.worldPanel()
    }

    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
}
