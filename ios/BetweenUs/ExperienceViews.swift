import SwiftUI

struct SetupSheet: View {
    let game: NativeGame
    @ObservedObject var model: AppModel
    let language: Language
    let unlocked: Bool
    let dismiss: () -> Void
    @State private var replacing = false

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    WorldScene(game: game).frame(height: 150).listRowInsets(EdgeInsets())
                    Text(game.summary.text(language))
                }
                Section(t("جلستكم", "Your session")) {
                    TextField(t("اسم الزوج", "Husband’s name"), text: binding(\.husband)).textContentType(.nickname)
                    TextField(t("اسم الزوجة", "Wife’s name"), text: binding(\.wife)).textContentType(.nickname)
                    DisclosureGroup(t("نضبط الجلسة على راحتنا", "Make this session our own")) {
                    Picker(t("مدة العلاقة", "Relationship length"), selection: binding(\.relationshipAge)) {
                        Text(t("أقل من سنة", "Under 1 year")).tag(1)
                        Text(t("١–٣ سنوات", "1–3 years")).tag(2)
                        Text(t("٤–٧ سنوات", "4–7 years")).tag(3)
                        Text(t("٨–١٥ سنة", "8–15 years")).tag(4)
                        Text(t("أكثر من ١٥ سنة", "Over 15 years")).tag(5)
                    }
                    Picker(t("الوقت", "Time"), selection: binding(\.durationMinutes)) {
                        ForEach([5, 15, 30, 60], id: \.self) { value in Text(t("\(language.number(value)) دقيقة", "\(value) minutes")).tag(value) }
                        Text(t("على راحتنا", "Open-ended")).tag(0)
                    }
                    Picker(t("عدد الأدوار", "Rounds"), selection: binding(\.rounds)) {
                        ForEach([5, 10, 15, 20], id: \.self) { value in Text(language.number(value)).tag(value) }
                    }
                    Picker(t("أعلى مستوى", "Highest level"), selection: binding(\.level)) {
                        Text(t("خفيف", "Light")).tag(1)
                        Text(t("تعارف", "Discovery")).tag(2)
                        Text(t("من القلب", "From the heart")).tag(3)
                        Text(t("رومانسي", "Romantic")).tag(4)
                        Text(t("لحظتنا", "Our moment")).tag(5)
                    }
                    Picker(t("أعلى مستوى يناسب الطرف الثاني", "Your partner’s comfort ceiling"), selection: Binding(get: { model.archive.settings.partnerLevel ?? model.archive.settings.level }, set: { value in model.updateSettings { $0.partnerLevel = value } })) {
                        ForEach(1...5, id: \.self) { value in Text(language.number(value)).tag(value) }
                    }
                    Text(t("نمشي على المستوى الأقل بينكم. الوقت إرشادي، والتخطي متاح بدون خصم.", "We follow your lower comfort limit. Time is a guide; every interaction can be skipped."))
                        .font(.footnote).foregroundStyle(.secondary)
                    }
                }
                if game == .messages {
                    Section(t("وقت كشف الرسائل", "When to open messages")) {
                        Picker(t("نفتح بعد", "Open after"), selection: binding(\.messageDelaySeconds)) {
                            Text(t("٣٠ ثانية", "30 seconds")).tag(30)
                            Text(t("دقيقة", "1 minute")).tag(60)
                            Text(t("٥ دقايق", "5 minutes")).tag(300)
                        }
                        Toggle(t("حذف الرسائل بنهاية الجلسة", "Delete messages at the end"), isOn: binding(\.deleteMessagesAfterSession))
                    }
                }
                Section {
                    if !unlocked {
                        Text(game == .story ? t("تجربون الجزيرة الأولى مجانًا. باقي الجزر ضمن النسخة الكاملة.", "The first island is free. The remaining islands are included with full access.") : t("جربوا مجموعة مختارة من البطاقات مجانًا. النسخة الكاملة تفتح كل البطاقات.", "Enjoy a curated selection for free. Full access unlocks every card."))
                            .font(.footnote).foregroundStyle(.secondary)
                    }
                    if model.library.isEmpty {
                        Text(t("المحتوى ما انفتح. تواصلوا مع الدعم قبل البدء.", "The content could not be loaded. Contact support before starting."))
                            .foregroundStyle(.red)
                    }
                    Button(t("يلا نبدأ", "Let’s begin")) {
                        if let current = model.archive.session, !current.isFinished { replacing = true }
                        else { begin() }
                    }
                    .buttonStyle(WorldButton())
                    .disabled(model.library.isEmpty)
                    .accessibilityIdentifier("start-native-session")
                    if model.issue == "filtered" {
                        Text(t("ما لقينا بطاقات تناسب هالمستوى. اختاروا مستوى أعلى أو غيّروا المواضيع المستبعدة.", "No cards match this level. Choose a higher level or change your excluded topics."))
                            .font(.footnote).foregroundStyle(.red)
                    }
                }
            }
            .navigationTitle(game.title.text(language))
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button(t("سكّر", "Close"), action: dismiss) } }
            .confirmationDialog(t("نبدأ جلسة جديدة؟", "Start a new session?"), isPresented: $replacing, titleVisibility: .visible) {
                Button(t("ابدأوا واحذفوا السابقة", "Start and delete the previous session"), role: .destructive, action: begin)
                Button(t("نرجع", "Go back"), role: .cancel) {}
            } message: {
                Text(t("بداية جلسة جديدة تستبدل الجلسة المحفوظة ورسائلها.", "Starting a new session replaces the saved session and its messages."))
            }
        }
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
        .onAppear { model.log("onboarding_started", game: game) }
    }

    private func begin() {
        model.log("onboarding_completed", game: game)
        model.start(game, unlocked: unlocked)
        if model.showSession {
            model.showSession = false
            dismiss()
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { model.showSession = true }
        }
    }
    private func binding<Value>(_ path: WritableKeyPath<PlayerSettings, Value>) -> Binding<Value> {
        Binding(get: { model.archive.settings[keyPath: path] }, set: { value in model.updateSettings { $0[keyPath: path] = value } })
    }
    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
}

struct NativeSessionView: View {
    @ObservedObject var model: AppModel
    let language: Language
    @Environment(\.colorScheme) private var colorScheme
    @Environment(\.scenePhase) private var scenePhase
    @State private var draft = ""
    @State private var year = Calendar.current.component(.year, from: Date())
    @State private var endConfirmation = false
    @State private var privacyPaused = false
    @AccessibilityFocusState private var revealFocused: Bool
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        ZStack {
            (colorScheme == .dark ? Color.night : Color.cream).ignoresSafeArea()
            if let session = model.archive.session {
                ScrollView {
                    VStack(alignment: .leading, spacing: 18) {
                        HStack {
                            Button { model.pause() } label: { Label(t("نحفظ ونرجع", "Save and leave"), systemImage: "xmark") }
                            Spacer()
                            Button(t("نُنهي", "End"), role: .destructive) { endConfirmation = true }
                        }.font(.subheadline).frame(minHeight: 44)
                        if session.isFinished { ending(session) }
                        else {
                            HStack {
                                Text(session.game.title.text(language)).font(.title2.bold())
                                Spacer()
                                Text("\(language.number(session.index + 1)) / \(language.number(session.cards.count))").monospacedDigit().foregroundStyle(.secondary)
                            }
                            if session.game == .story { islandMap(session) }
                            WorldScene(game: session.game, stage: session.stage)
                                .frame(height: session.game == .story ? 125 : 165)
                                .clipShape(RoundedRectangle(cornerRadius: 25))
                            if session.phase == "hidden" { hidden(session) }
                            else if session.phase == "doors" { doors(session) }
                            else if session.phase == "path" { pathChoice(session) }
                            else { revealed(session) }
                            ProgressView(value: session.progress).tint(Color.sunset)
                                .accessibilityLabel(t("تقدم الجولة", "Round progress"))
                            HStack {
                                Text(t("مكتملة \(language.number(session.completed))", "\(session.completed) completed"))
                                Spacer()
                                if [.mind, .sync, .moments, .unspoken].contains(session.game) {
                                    Text(t("نقاطكم \(language.number(session.score))", "Your points: \(session.score)"))
                                }
                            }.font(.footnote).foregroundStyle(.secondary)
                            Button(t("نتجاوز هالدور", "Skip this round")) { model.next(done: false) }
                                .frame(maxWidth: .infinity, minHeight: 46).foregroundStyle(.secondary)
                        }
                    }
                    .padding(22)
                    .frame(maxWidth: 580)
                    .frame(maxWidth: .infinity)
                }
                .accessibilityHidden(scenePhase != .active || privacyPaused)
                .allowsHitTesting(scenePhase == .active && !privacyPaused)
            }
            if scenePhase != .active || privacyPaused {
                Color.night.ignoresSafeArea()
                VStack(spacing: 24) {
                    Image(systemName: "circle.grid.cross").font(.largeTitle)
                    Text(t("وقتكم محفوظ", "Your moment is private")).font(.title2.bold())
                    if scenePhase == .active { Button(t("الجوال معي، نكمل", "I have the phone — continue")) { privacyPaused = false }.buttonStyle(WorldButton()) }
                }.padding(28).foregroundStyle(Color.cream)
            }
        }
        .foregroundStyle(colorScheme == .dark ? Color.cream : Color.night)
        .tint(colorScheme == .dark ? .sky : .night)
        .confirmationDialog(t("نحذف الجلسة وننهيها؟", "Delete and end this session?"), isPresented: $endConfirmation, titleVisibility: .visible) {
            Button(t("نُنهي ونحذف", "End and delete"), role: .destructive) { model.end() }
            Button(t("نكمّل", "Keep playing"), role: .cancel) {}
        }
        .onChange(of: model.archive.session?.index) { _, _ in draft = ""; revealFocused = true }
        .onChange(of: model.archive.session?.actor) { _, _ in draft = ""; revealFocused = true }
        .onChange(of: model.archive.session?.phase) { _, phase in if phase == "hidden" { draft = ""; revealFocused = true } }
        .onAppear { revealFocused = true; if let session = model.archive.session, !["hidden", "path", "doors"].contains(session.phase) { privacyPaused = true } }
        .onChange(of: scenePhase) { _, phase in if phase != .active { privacyPaused = true; draft = "" } }
    }

    private func hidden(_ session: NativeSession) -> some View {
        VStack(spacing: 18) {
            Image(systemName: session.game.symbol).font(.system(size: 44, weight: .ultraLight)).foregroundStyle(Color.sky)
            Text(roleName(session.actor, session: session)).font(.title2.bold())
            Text(session.game == .afterhours && !session.activityConsents.isEmpty ? t("سلّموا الجوال للطرف الثاني. يفتح بطاقته ويختار إذا ودّه يشارك.", "Pass the phone. Your partner opens the card and chooses whether to join.") : session.answers.isEmpty ? t("صاحب الدور يفتح البطاقة ويبدأ بالإجابة أو تنفيذ التحدي. شريكك يسمع، وتقدرون تشاركون بعدها.", "The player whose turn it is opens the card and answers or performs first. Your partner listens and may share afterwards.") : t("سلّموا الجوال للطرف الثاني. جوابه أو تخمينه هو المطلوب الحين، والجواب الأول مخفي.", "Pass the phone. Your partner answers or guesses now, while the first answer stays hidden."))
                .multilineTextAlignment(.center).foregroundStyle(.secondary)
            Button(roleName(session.actor, session: session)) { model.reveal() }
                .buttonStyle(WorldButton())
                .accessibilityFocused($revealFocused)
                .accessibilityIdentifier("native-reveal-card")
        }.frame(maxWidth: .infinity).worldPanel()
    }

    private func pathChoice(_ session: NativeSession) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            Text(t("كيف نكمل حكايتنا؟", "Where shall our story go?")).font(.title2.bold())
            Button(t("نضحك ونجرب", "Laugh and try")) { model.choosePath("play") }.buttonStyle(WorldButton())
            Button(t("نسمع بعض", "Make room to listen")) { model.choosePath("heart") }.buttonStyle(WorldButton(filled: false))
            Button(t("خلّها مفاجأة", "Keep the surprise")) { model.choosePath("wonder") }.buttonStyle(WorldButton(filled: false))
            Text(t("اختياركم يغيّر التفاعل الجاي، داخل حدود راحتكم.", "Your choice shapes the next interaction within your comfort limits.")).font(.footnote).foregroundStyle(.secondary)
        }.worldPanel()
    }

    private func doors(_ session: NativeSession) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(session.game == .timed ? t("اختاروا هديتكم", "Pick your mystery gift") : t("أي باب نفتح؟", "Which door shall we open?")).font(.title2.bold())
            Text(session.game == .timed ? t("كل صندوق يخفي تحديًا مختلفًا. اختاروا واحد وخلّوا الباقي مفاجأة.", "Each box hides a different challenge. Pick one and leave the rest a mystery.") : t("كل اختيار يكشف طريقًا مختلفًا. السؤال ما يظهر إلا بعد الاختيار.", "Each choice opens a different route. The prompt appears after you choose."))
                .foregroundStyle(.secondary)
            HStack {
                ForEach(0..<NativeRules.doorCards(session).count, id: \.self) { choice in
                    Button { withAnimation(reduceMotion ? nil : .spring(response: 0.35, dampingFraction: 0.8)) { model.door(choice) } } label: {
                        VStack(spacing: 14) {
                            Image(systemName: session.game == .timed ? "gift.fill" : "door.left.hand.closed").font(.system(size: 45, weight: .ultraLight))
                            Text(session.game == .timed ? language.number(choice + 1) : [t("نلعب", "Play"), t("نسمع", "Listen"), session.completed >= 2 && session.index % 3 == 2 ? t("ضوء نادر", "Starlight") : t("نكتشف", "Discover")][choice])
                        }.frame(maxWidth: .infinity, minHeight: 130)
                    }.buttonStyle(WorldButton(filled: false))
                }
            }
            if !session.route.isEmpty { Text(t("طريقكم تغيّر \(language.number(session.route.count)) مرة", "Your route has changed \(session.route.count) times")).font(.footnote).foregroundStyle(.secondary) }
        }.worldPanel()
    }

    @ViewBuilder
    private func revealed(_ session: NativeSession) -> some View {
        if let card = session.card {
            VStack(alignment: .leading, spacing: 16) {
                if !["result", "sealed", "schedule", "timeline"].contains(session.phase) && !(session.game == .unspoken && session.phase == "running") {
                    if session.game == .mind && session.phase == "guess" {
                        let owner = session.otherRole
                        let name = owner == "husband" ? session.settings.husband : session.settings.wife
                        let display = name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? (owner == "husband" ? t("الزوج", "the husband") : t("الزوجة", "the wife")) : name
                        Text(t("اقرأ السؤال بلسان \(display)، وخمّن اختياره.", "Read this question from \(display)’s point of view, then guess their answer."))
                            .font(.subheadline.weight(.semibold)).foregroundStyle(.secondary)
                    }
                    Text(card.title.text(language)).font(.title2.bold()).foregroundStyle(colorScheme == .dark ? Color.sky : Color.night)
                    Text(card.text.text(language)).font(.title3).fixedSize(horizontal: false, vertical: true)
                        .accessibilityIdentifier("native-card-prompt")
                }
                switch session.phase {
                case "answer", "guess":
                    Text(session.phase == "guess" ? t("وش تتوقع اختار شريكك؟", "What do you think your partner chose?") : t("اختيارك يبقى مخفي لين يجاوب الطرف الثاني.", "Your choice stays hidden until your partner answers."))
                        .font(.subheadline).foregroundStyle(.secondary)
                    ForEach(card.options ?? []) { option in
                        Button(option.label.text(language)) { withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.3)) { model.answer(option.id) } }.buttonStyle(WorldButton(filled: false))
                    }
                case "write":
                    TextEditor(text: $draft).frame(minHeight: 100).padding(10)
                        .background(.thinMaterial, in: RoundedRectangle(cornerRadius: 14))
                        .accessibilityLabel(t("إجابتك الخاصة", "Your private answer"))
                    Text(t("\(language.number(draft.count)) / ١٢٠٠", "\(draft.count) / 1200")).font(.caption).foregroundStyle(.secondary)
                    Button(t("نحفظها مخفية", "Seal my words")) { model.answer(draft) }
                        .buttonStyle(WorldButton()).disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || draft.count > 1200)
                case "memory":
                    TextField(t("اسم الذكرى أو تفصيل تتذكره", "A memory title or detail you remember"), text: $draft, axis: .vertical).textFieldStyle(.roundedBorder)
                    Stepper(t("السنة التقريبية \(language.number(year))", "Approximate year: \(year)"), value: $year, in: 1900...(Calendar.current.component(.year, from: Date()) + 1))
                    Button(t("نحفظ ذكراي مخفية", "Save my memory privately")) { model.answer(draft, year: year) }
                        .buttonStyle(WorldButton()).disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                case "timeline": timeline(session)
                case "schedule":
                    Text(t("نتفق على وقت الفتح", "Agree on the opening time")).font(.title2.bold())
                    Text(t("نفتح الرسالتين بعد \(language.number(session.settings.messageDelaySeconds)) ثانية من اكتمال الكتابة. كل واحد يوافق بنفسه قبل الكشف.", "Open both messages \(session.settings.messageDelaySeconds) seconds after writing is complete. Each partner agrees before anything is revealed."))
                    Button(t("\(roleName(session.actor, session: session)) · موافق على الوقت", "\(roleName(session.actor, session: session)) · I agree to this time")) { model.agreeToRevealTime() }
                        .buttonStyle(WorldButton())
                case "sealed": sealed(session)
                case "result": pairResult(session)
                case "followup":
                    Text(session.followup == "plan" ? t("اختاروا خطوة صغيرة من كلامكم واتفقوا متى تجربونها.", "Choose one small action from your answers and a time to try it.") : session.followup == "play" ? t("حوّلوا جملة من إجاباتكم لمشهد مدته عشرين ثانية. التمثيل اختياري.", "Turn a sentence from your answers into a twenty-second scene. Acting is optional.") : t("كل واحد يعيد بطريقته اللي فهمه من شريكه ويسأله إذا فهمه صح.", "Each reflect back what you heard and ask whether you understood."))
                    Button(t("نكمل", "Continue")) { model.next(done: true) }.buttonStyle(WorldButton())
                case "consent":
                    Text(t("هاللحظة تحتاج موافقتكم الاثنين. كل واحد يفتح البطاقة ويختار بنفسه، وتقدرون تتجاوزونها بدون خصم.", "This moment needs both of you to agree. Each opens the card and chooses individually. You can skip without losing points."))
                        .font(.subheadline).foregroundStyle(.secondary)
                    Button(t("\(roleName(session.actor, session: session)) · موافق", "\(roleName(session.actor, session: session)) · I agree")) { model.consentToActivity() }
                        .buttonStyle(WorldButton())
                case "timerReady":
                    Text(t("المؤقت يبدأ إذا وافقتوا على التحدي.", "The timer starts when you choose to take the challenge."))
                        .font(.subheadline).foregroundStyle(.secondary)
                    Button(t("موافقين، نبدأ \(language.number(card.duration ?? 30)) ثانية", "We agree — start \(card.duration ?? 30) seconds")) { model.timer() }
                        .buttonStyle(WorldButton())
                case "running": running(session)
                default:
                    Button(t("خلصنا هاللحظة", "We shared this moment")) { model.next(done: true) }.buttonStyle(WorldButton())
                }
            }.worldPanel()
        }
    }

    private func running(_ session: NativeSession) -> some View {
        TimelineView(.periodic(from: .now, by: 0.25)) { timeline in
            let remaining = max(0, Int(ceil(session.deadline?.timeIntervalSince(timeline.date) ?? 0)))
            VStack(spacing: 16) {
                Text(remaining == 0 ? t("انتهى الوقت", "Time is up") : language.number(remaining))
                    .font(.system(.largeTitle, design: .rounded, weight: .medium)).monospacedDigit()
                    .foregroundStyle(Color.sunset)
                if session.game == .unspoken {
                    Text(t("الطرف الثاني يخمّن بصوت عالٍ. أكّدوا إذا عرف التمثيل.", "Your partner guesses aloud. Confirm whether they got it."))
                        .font(.subheadline).foregroundStyle(.secondary)
                    Button(t("عرفناها", "We guessed it")) { model.next(done: true) }.buttonStyle(WorldButton())
                } else {
                    Button(t("تم التحدي", "Challenge complete")) { model.next(done: true) }
                        .buttonStyle(WorldButton()).disabled(remaining > 0)
                }
            }.frame(maxWidth: .infinity)
        }
    }

    private func sealed(_ session: NativeSession) -> some View {
        VStack(spacing: 16) {
            Image(systemName: "capsule.portrait").font(.system(size: 48, weight: .ultraLight)).foregroundStyle(Color.sky)
            Text(t("رسالتين لكم وحدكم", "Two messages, just for you")).font(.title2.bold())
            TimelineView(.periodic(from: .now, by: 1)) { timeline in
                let seconds = max(0, Int(ceil(session.revealAt?.timeIntervalSince(timeline.date) ?? 0)))
                Text(seconds > 0 ? t("تفتح بعد \(language.number(seconds)) ثانية", "Opens in \(seconds) seconds") : t("جاهزين نفتح؟", "Ready to open?"))
                Button(t("نفتح الرسائل سوا", "Open our messages together")) { model.revealMessages() }
                    .buttonStyle(WorldButton()).disabled(seconds > 0)
            }
            Text(t("وقت الكشف هو اللي اخترتوه قبل الجلسة. تقدرون تتجاوزون وتحذفون هالرسالتين.", "The opening time follows the delay you chose before starting. You can skip to delete these two messages."))
                .font(.footnote).foregroundStyle(.secondary)
        }.frame(maxWidth: .infinity)
    }

    private func pairResult(_ session: NativeSession) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            if session.game == .mind || session.game == .sync {
                let match = session.answers["husband"] == session.answers["wife"]
                HStack(spacing: 12) {
                    Image(systemName: match ? "sparkles" : "lightbulb").font(.system(size: 34)).foregroundStyle(Color.sunset)
                    VStack(alignment: .leading, spacing: 4) {
                        Text(match ? t("عرفتها!", "You guessed it!") : t("طلعت مفاجأة!", "What a surprise!")).font(.title2.bold())
                        Text(match ? t("تخمين صحيح", "Correct guess") : t("فرصة تعرفون بعض أكثر", "A chance to discover more")).font(.caption).foregroundStyle(.secondary)
                    }
                }
                if session.game == .sync {
                    Text(t("هذي نتيجة اختيارات اللعبة، مو تقييم لعلاقتكم.", "This compares game choices. It is not an assessment of your relationship."))
                        .font(.footnote).foregroundStyle(.secondary)
                }
            } else { Text(t("كلامكم سوا", "Your words together")).font(.title2.bold()) }
            ForEach(["husband", "wife"], id: \.self) { role in
                VStack(alignment: .leading, spacing: 6) {
                    Text(roleName(role, session: session)).font(.headline)
                    if session.game == .mind {
                        Text(role == session.actor ? t("التخمين", "Guess") : t("الاختيار الأصلي", "Original choice")).font(.caption).foregroundStyle(.secondary)
                    }
                    Text(answerText(session.answers[role] ?? "", card: session.card)).fixedSize(horizontal: false, vertical: true)
                }.frame(maxWidth: .infinity, alignment: .leading)
                    .padding(12)
                    .background(Color.sky.opacity(0.12), in: RoundedRectangle(cornerRadius: 14))
            }
            if session.game == .mind {
                Text(t("نقاطكم \(language.number(session.points ?? 0)) · متتالية \(language.number(session.streak ?? 0))", "Your points: \(session.points ?? 0) · Streak: \(session.streak ?? 0)")).font(.subheadline).foregroundStyle(Color.sunset)
                if (session.bestStreak ?? 0) >= 3 && session.bonusAccepted != true && session.cards.count < (session.reserve?.count ?? 0) {
                    Button(t("نضيف جولة مكافأة؟", "Add a bonus round?")) { model.bonus() }.buttonStyle(WorldButton(filled: false))
                }
            }
            if session.game == .lines {
                HStack {
                    Button(t("نسمع أكثر", "Listen")) { model.chooseFollowup("listen") }
                    Button(t("خطوة صغيرة", "Plan")) { model.chooseFollowup("plan") }
                    Button(t("نعطيها مشهد", "Act it out")) { model.chooseFollowup("play") }
                }.buttonStyle(WorldButton(filled: false))
            }
            if session.game == .messages {
                Button(session.settings.deleteMessagesAfterSession ? t("احذفوا الرسائل وكمّلوا", "Delete messages and continue") : t("احفظوا الرسائل بالجهاز وكمّلوا", "Keep messages on this device and continue")) { model.next(done: true) }.buttonStyle(WorldButton())
            } else {
                Button(t("الدور اللي بعده", "Next round")) { model.next(done: true) }.buttonStyle(WorldButton())
            }
        }
    }

    private func timeline(_ session: NativeSession) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            Text(t("رتّبوا ذكرياتكم من الأقدم للأحدث", "Put your memories in chronological order")).font(.headline)
            Text(t("ممكن تختلف تفاصيلكم، وهذا جزء من الحكاية. السنوات تقريبية من اختياركم.", "Remembering things differently is part of your story. The years are your own estimates."))
                .font(.footnote).foregroundStyle(.secondary)
            ForEach(session.timelineOrder, id: \.self) { id in
                if let memory = session.memories.first(where: { $0.id == id }) {
                    HStack(spacing: 12) {
                        Circle().fill(Color.sunset).frame(width: 8, height: 8)
                        VStack(alignment: .leading, spacing: 4) {
                            Text(memory.title)
                            Text(roleName(memory.role, session: session)).font(.caption).foregroundStyle(.secondary)
                            if session.timelineChecked { Text(language.number(memory.year)).font(.caption.bold()) }
                        }
                        Spacer()
                        if !session.timelineChecked {
                            VStack(spacing: 0) {
                                Button { model.moveMemory(id, offset: -1) } label: { Image(systemName: "chevron.up").frame(width: 44, height: 36) }.accessibilityLabel(t("أقدم", "Earlier"))
                                Button { model.moveMemory(id, offset: 1) } label: { Image(systemName: "chevron.down").frame(width: 44, height: 36) }.accessibilityLabel(t("أحدث", "Later"))
                            }
                        }
                    }
                }
            }
            Button(session.timelineChecked ? t("نكمل الحكاية", "Continue the story") : t("نكشف الترتيب", "Reveal the order")) {
                if session.timelineChecked { model.next(done: true) }
                else { model.checkTimeline() }
            }.buttonStyle(WorldButton())
        }
    }

    private func islandMap(_ session: NativeSession) -> some View {
        let names = [t("بداية الحكاية", "The beginning"), t("أقرب لك", "Closer to you"), t("من القلب", "From the heart"), t("أنا وأنت", "You and me"), t("لحظتنا", "Our moment")]
        return VStack(alignment: .leading, spacing: 9) {
            HStack(spacing: 7) {
                ForEach(1...5, id: \.self) { stage in
                    Capsule().fill(stage <= session.stage ? Color.sunset : Color.sky.opacity(0.18)).frame(height: 7)
                }
            }
            Text(names[max(0, min(4, session.stage - 1))]).font(.headline).foregroundStyle(Color.sunset)
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(t("الجزيرة \(language.number(session.stage)) من خمس، \(names[session.stage - 1])", "Island \(session.stage) of five, \(names[session.stage - 1])"))
    }

    private func ending(_ session: NativeSession) -> some View {
        VStack(spacing: 20) {
            WorldScene(game: session.game, stage: 5).frame(height: 220).clipShape(RoundedRectangle(cornerRadius: 28))
            Text(t("هالحكاية صارت بينكم", "This story belongs to you")).font(.largeTitle.bold())
            Text(t("عشتوا \(language.number(session.completed)) لحظة سوا", "You shared \(session.completed) moments"))
            if session.completed > 0 {
                Text(session.journeyPath == "play" ? t("حكايتكم فيها مساحة للضحك. اختاروا اسمًا طريفًا لها وقولوه سوا.", "You made room for laughter. Give tonight a playful name and say it together.") : session.journeyPath == "heart" ? t("عطيتوا بعض وقتًا يسمع فيه كل واحد الثاني. اختموا بكلمة تقدير إذا ودكم.", "You gave each other time to be heard. Close with a word of appreciation if you like.") : t("اتركوا لليلة الجاية مساحة لمفاجأة صغيرة، وخلو الشاشة ترتاح.", "Leave room for a little surprise next time, and let the screen rest."))
                ShareLink(item: "Between Us · A World for Two · \(session.completed) shared moments") { Label(t("تذكار بدون تفاصيل خاصة", "A keepsake without private details"), systemImage: "square.and.arrow.up") }
            }
            if session.durationExpired { Text(t("خلص الوقت اللي اخترتوه.", "Your chosen session time is complete.")).foregroundStyle(.secondary) }
            if !session.savedLetters.isEmpty {
                ForEach(session.savedLetters) { pair in
                    VStack(alignment: .leading, spacing: 10) {
                        Text(roleName("husband", session: session)).font(.headline)
                        Text(pair.husband)
                        Text(roleName("wife", session: session)).font(.headline)
                        Text(pair.wife)
                    }.worldPanel()
                }
                Button(t("امسحوا الرسائل المحفوظة", "Delete saved messages")) { model.erasePrivateAnswers() }
                    .buttonStyle(WorldButton(filled: false))
            }
            Button(t("نرجع لعالمنا", "Back to our world")) { model.pause() }.buttonStyle(WorldButton())
            Button(t("نحذف تفاصيل الجلسة", "Delete session details")) { model.end() }.buttonStyle(WorldButton(filled: false))
        }.multilineTextAlignment(.center)
    }

    private func roleName(_ role: String, session: NativeSession) -> String {
        let name = role == "husband" ? session.settings.husband : session.settings.wife
        if !name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { return t("دور \(name)", "\(name)’s turn") }
        return role == "husband" ? t("دور الزوج", "Husband’s turn") : t("دور الزوجة", "Wife’s turn")
    }
    private func answerText(_ answer: String, card: LibraryCard?) -> String {
        card?.options?.first(where: { $0.id == answer })?.label.text(language) ?? answer
    }
    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
}
