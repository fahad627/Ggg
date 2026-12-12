import SwiftUI

struct NativeSessionView: View {
    @ObservedObject var model: AppModel
    @ObservedObject var storefront: Storefront
    let language: Language
    @State private var showPurchase = false
    @State private var replayUnavailable = false
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    @Environment(\.scenePhase) private var scenePhase
    @State private var draft = ""
    @State private var twistVisible = false
    @State private var year = Calendar.current.component(.year, from: Date())
    @State private var endConfirmation = false
    @AccessibilityFocusState private var revealFocused: Bool
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
        ZStack {
            Color.night.ignoresSafeArea()
            if let session = model.archive.session {
                ScrollView {
                    VStack(alignment: .leading, spacing: 12) {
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
                            WorldScene(game: session.game, stage: session.stage, giftChoice: session.game == .timed && session.openedGiftCount != nil && session.phase != "doors" ? session.route.last : nil, giftCount: session.game == .timed ? (session.openedGiftCount ?? max(1, NativeRules.doorCards(session, history: model.archive.history).count)) : 3)
                                .frame(height: session.phase == "doors" ? 125 : 80)
                                .clipShape(RoundedRectangle(cornerRadius: 25))
                            if session.phase == "hidden" { hidden(session) }
                            else if session.phase == "doors" { doors(session) }
                            else { revealed(session) }
                            if session.game != .story {
                                ProgressView(value: session.progress).tint(Color.sunset)
                                    .accessibilityLabel(t("تقدم الجولة", "Round progress"))
                            }
                            if session.game == .mind {
                                HStack {
                                    Text("\(roleName("husband", session: session)): \(language.number(session.guessPoints?["husband"] ?? 0))")
                                    Spacer()
                                    Text("\(roleName("wife", session: session)): \(language.number(session.guessPoints?["wife"] ?? 0))")
                                }.font(.footnote.weight(.medium)).foregroundStyle(.secondary)
                            }
                            if session.phase != "mindBonus" {
                                Button(t("نتجاوز هالدور", "Skip this round")) { model.next(done: false) }
                                    .frame(maxWidth: .infinity, minHeight: 46).foregroundStyle(.secondary)
                            }
                        }
                    }
                    .padding(22)
                    .frame(maxWidth: 580)
                    .frame(maxWidth: .infinity)
                }
                .id(session.id + "-" + String(session.index))
                .accessibilityHidden(scenePhase != .active)
                .allowsHitTesting(scenePhase == .active)
            }
            if scenePhase != .active {
                Color.night.ignoresSafeArea()
                VStack(spacing: 24) {
                    Image(systemName: "circle.grid.cross").font(.largeTitle)
                    Text(t("وقتكم محفوظ", "Your moment is private")).font(.title2.bold())
                }.padding(28).foregroundStyle(Color.cream)
            }
        }
        .foregroundStyle(Color.cream)
        .tint(Color.sky)
        .confirmationDialog(t("نحذف الجلسة وننهيها؟", "Delete and end this session?"), isPresented: $endConfirmation, titleVisibility: .visible) {
            Button(t("نُنهي ونحذف", "End and delete"), role: .destructive) { model.end() }
            Button(t("نكمّل", "Keep playing"), role: .cancel) {}
        }
        .sheet(isPresented: $showPurchase) { PurchaseSheet(storefront: storefront, library: model.library, language: language) }
        .alert(t("ما لقينا بطاقات مناسبة", "No matching cards"), isPresented: $replayUnavailable) { Button(t("تمام", "OK"), role: .cancel) {} }
        .onChange(of: model.archive.session?.id) { _, _ in draft = ""; twistVisible = false; revealFocused = true }
        .onChange(of: model.archive.session?.index) { _, _ in draft = ""; twistVisible = false; revealFocused = true }
        .onChange(of: model.archive.session?.actor) { _, _ in draft = ""; revealFocused = true }
        .onChange(of: model.archive.session?.phase) { _, phase in if phase == "hidden" { draft = ""; revealFocused = true } }
        .onAppear { model.resumeLegacyStoryPath(); revealFocused = true }
        .onChange(of: scenePhase) { _, phase in if phase != .active { draft = "" } }
    }

    private func hidden(_ session: NativeSession) -> some View {
        VStack(spacing: 18) {
            Image(systemName: session.game.symbol).font(.system(size: 44, weight: .ultraLight)).foregroundStyle(Color.sky)
            Text(t("دور \(roleName(session.actor, session: session))", "\(roleName(session.actor, session: session))’s turn")).font(.title2.bold())
            Text(!session.activityConsents.isEmpty ? t("سلّموا الجوال للطرف الثاني. يفتح بطاقته ويختار إذا ودّه يشارك.", "Pass the phone. Your partner opens the card and chooses whether to join.") : session.answers.isEmpty ? t("صاحب الدور يفتح البطاقة ويبدأ بالإجابة أو تنفيذ التحدي. شريكك يسمع، وتقدرون تشاركون بعدها.", "The player whose turn it is opens the card and answers or performs first. Your partner listens and may share afterwards.") : t("سلّموا الجوال للطرف الثاني. جوابه أو تخمينه هو المطلوب الحين، والجواب الأول مخفي.", "Pass the phone. Your partner answers or guesses now, while the first answer stays hidden."))
                .multilineTextAlignment(.center).foregroundStyle(.secondary)
            Button(roleName(session.actor, session: session)) { withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.25)) { model.reveal() } }
                .buttonStyle(WorldButton())
                .accessibilityFocused($revealFocused)
                .accessibilityIdentifier("native-reveal-card")
        }.frame(maxWidth: .infinity).worldPanel()
    }

    private func doors(_ session: NativeSession) -> some View {
        let choices = NativeRules.doorCards(session, history: model.archive.history)
        return VStack(alignment: .leading, spacing: 14) {
            Text(session.game == .timed ? t("اختاروا هديتكم", "Pick your mystery gift") : t("أي باب نفتح؟", "Which door shall we open?")).font(.title2.bold())
            Text(session.game == .timed ? t("اختاروا نوع التحدي، وافتحوا هديتكم. كل تحدي تلعبونه سوا.", "Pick a type of challenge and open your gift. Play each challenge together.") : t("كل اختيار يكشف طريقًا مختلفًا. السؤال ما يظهر إلا بعد الاختيار.", "Each choice opens a different route. The prompt appears after you choose."))
                .foregroundStyle(.secondary)
            let choiceLayout = dynamicTypeSize.isAccessibilitySize ? AnyLayout(VStackLayout(spacing: 10)) : AnyLayout(HStackLayout(spacing: 10))
            choiceLayout {
                ForEach(choices.indices, id: \.self) { choice in
                    Button { withAnimation(reduceMotion ? nil : .spring(response: 0.35, dampingFraction: 0.8)) { model.door(choice) } } label: {
                        VStack(spacing: 14) {
                            Image(systemName: session.game == .timed ? "gift.fill" : "door.left.hand.closed").font(.system(size: 45, weight: .ultraLight))
                            Text(session.game == .timed ? giftLabel(choices[choice]) : [t("نلعب", "Play"), t("نسمع", "Listen"), session.completed >= 2 && session.index % 3 == 2 ? t("ضوء نادر", "Starlight") : t("نكتشف", "Discover")][choice])
                                .font(.subheadline.weight(.semibold)).multilineTextAlignment(.center)
                        }.frame(maxWidth: .infinity, minHeight: 130)
                    }.buttonStyle(WorldButton(filled: false))
                }
            }
            if session.game != .timed && !session.route.isEmpty { Text(t("طريقكم تغيّر \(language.number(session.route.count)) مرة", "Your route has changed \(session.route.count) times")).font(.footnote).foregroundStyle(.secondary) }
        }.worldPanel()
    }

    private func giftLabel(_ card: LibraryCard) -> String {
        switch NativeRules.giftStyle(card) {
        case "acting": return t("تمثيل", "Act it out")
        case "invention": return t("ألعاب كلام", "Word games")
        default: return t("لعب وتفاعل", "Interactive play")
        }
    }

    @ViewBuilder
    private func revealed(_ session: NativeSession) -> some View {
        if let card = session.card {
            VStack(alignment: .leading, spacing: 16) {
                if !["result", "mindBonus", "sealed", "schedule", "timeline"].contains(session.phase) && !(session.game == .unspoken && session.phase == "running") {
                    if session.roundGame == .mind {
                        let owner = ["guess", "mindReveal"].contains(session.phase) ? session.otherRole : session.actor
                        Text(t("اختيار \(roleName(owner, session: session))", "\(roleName(owner, session: session))’s choice"))
                            .font(.subheadline.weight(.semibold)).foregroundStyle(Color.sunset)
                    } else if NativeGame.activeGames.contains(session.game) {
                        Text(card.role == "together" ? t("لكم الاثنين", "For both of you") : card.kind == "question" ? t("السؤال لـ\(roleName(session.actor, session: session))", "Question for \(roleName(session.actor, session: session))") : t("دور \(roleName(session.actor, session: session))", "\(roleName(session.actor, session: session))’s turn"))
                            .font(.subheadline.weight(.semibold)).foregroundStyle(Color.sunset)
                    }
                    if let bridge = session.roundBridge {
                        Text(bridge.text(language)).font(.subheadline).foregroundStyle(.secondary)
                    }
                    Text(card.title.text(language)).font(.title2.bold()).foregroundStyle(Color.sky)
                    if session.roundGame != .mind && card.kind == "question" && card.role == "either" {
                        Text(t("السؤال بصوت \(roleName(session.otherRole, session: session))، والجواب أول من \(roleName(session.actor, session: session)).", "\(roleName(session.otherRole, session: session)) asks; \(roleName(session.actor, session: session)) answers first.")).font(.caption).foregroundStyle(.secondary)
                    }
                    Text(card.text.text(language)).font(.title3).fixedSize(horizontal: false, vertical: true)
                        .accessibilityIdentifier("native-card-prompt")
                }
                switch session.phase {
                case "answer", "guess":
                    if session.roundGame == .mind && session.phase == "guess" {
                        Text(t("\(roleName(session.actor, session: session)) يخمّن بصوت مسموع: وش اختار شريكه؟", "\(roleName(session.actor, session: session)) guesses aloud: what did their partner choose?"))
                            .font(.subheadline).foregroundStyle(.secondary)
                        spokenOptions(card)
                        Button(t("نكشف الاختيار", "Reveal the choice")) { model.revealMindChoice() }
                            .buttonStyle(WorldButton()).accessibilityIdentifier("native-mind-reveal")
                    } else {
                        Text(session.roundGame == .mind ? t("\(roleName(session.actor, session: session)) يقرأ السؤال كأنه عن نفسه ويختار بالسر. الثاني لا يطالع.", "\(roleName(session.actor, session: session)) reads the question as their own and chooses in secret. No peeking!") : t("اختيارك يبقى مخفي لين يجاوب الطرف الثاني.", "Your choice stays hidden until your partner answers."))
                            .font(.subheadline).foregroundStyle(.secondary)
                        ForEach(card.options ?? []) { option in
                            Button(option.label.text(language)) { withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.25)) { model.answer(option.id) } }
                                .buttonStyle(WorldButton(filled: false))
                                .accessibilityIdentifier("native-choice-" + option.id)
                        }
                    }
                case "mindReveal":
                    Text(t("الاختيار كان…", "The choice was…")).font(.subheadline).foregroundStyle(.secondary)
                    Text(answerText(session.answers[session.otherRole] ?? "", card: card)).font(.title2.bold())
                        .padding(12).frame(maxWidth: .infinity, alignment: .leading)
                        .background(Color.sky.opacity(0.15), in: RoundedRectangle(cornerRadius: 14))
                    HStack(spacing: 10) {
                        Button(t("صح!", "Got it!")) { model.judgeMind(correct: true) }.buttonStyle(WorldButton())
                            .accessibilityIdentifier("native-mind-correct")
                        Button(t("مو هو", "Not quite")) { model.judgeMind(correct: false) }.buttonStyle(WorldButton(filled: false))
                            .accessibilityIdentifier("native-mind-incorrect")
                    }
                case "write":
                    TextEditor(text: $draft).frame(minHeight: 100).padding(10)
                        .background(Color.night, in: RoundedRectangle(cornerRadius: 14))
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
                case "mindBonus":
                    Text(t("ودكم نزيدها جولتين؟", "Up for two more rounds?")).font(.title2.bold())
                    Text(t("لكم جولتين إضافيتين، وحدة لكل طرف. إذا اكتفيتوا، شوفوا النتيجة.", "Two bonus guesses, one for each of you. Or see your results now.")).foregroundStyle(.secondary)
                    Button(t("يلا جولتين", "Two more rounds")) { model.bonus() }.buttonStyle(WorldButton())
                    Button(t("نشوف النتيجة", "See our results")) { model.finishMindBonus() }.buttonStyle(WorldButton(filled: false))
                case "result": pairResult(session)
                case "followup":
                    Text(session.followup == "plan" ? t("اختاروا خطوة صغيرة من كلامكم واتفقوا متى تجربونها.", "Choose one small action from your answers and a time to try it.") : session.followup == "play" ? t("حوّلوا جملة من إجاباتكم لمشهد مدته عشرين ثانية. التمثيل اختياري.", "Turn a sentence from your answers into a twenty-second scene. Acting is optional.") : t("كل واحد يعيد بطريقته اللي فهمه من شريكه ويسأله إذا فهمه صح.", "Each reflect back what you heard and ask whether you understood."))
                    Button(t("نكمل", "Continue")) { model.next(done: true) }.buttonStyle(WorldButton())
                case "consent":
                    Text(t("إذا ودكم الاثنين جربوها. وإذا واحد ما وده، عادي تجاوزوها.", "Try it if you both want. If either of you doesn't, just skip it."))
                        .font(.subheadline).foregroundStyle(.secondary)
                    Button(t("كلنا موافقين", "We both agree")) { model.consentToActivity() }
                        .buttonStyle(WorldButton())
                case "timerReady":
                    Text(t("المؤقت يبدأ إذا وافقتوا على التحدي.", "The timer starts when you choose to take the challenge."))
                        .font(.subheadline).foregroundStyle(.secondary)
                    Button(t("موافقين، نبدأ \(language.number(card.duration ?? 30)) ثانية", "We agree — start \(card.duration ?? 30) seconds")) { model.timer() }
                        .buttonStyle(WorldButton())
                case "running": running(session)
                default:
                    if card.kind == "choice" {
                        spokenOptions(card)
                    }
                    if let twist = NativeRules.giftTwist(session) {
                        VStack(alignment: .leading, spacing: 6) {
                            if twistVisible {
                                Label(t("زيادة وناسة · اختياري", "Extra fun · Optional"), systemImage: "sparkles")
                                    .font(.caption.weight(.semibold)).foregroundStyle(Color.sunset)
                                Text(twist.text(language)).font(.subheadline)
                            } else {
                                Button { twistVisible = true } label: {
                                    Label(t("فيه مفاجأة زيادة إذا ودكم", "An optional extra surprise"), systemImage: "sparkles")
                                        .font(.subheadline.weight(.semibold))
                                }.frame(minHeight: 44).accessibilityIdentifier("native-extra-surprise")
                            }
                        }.padding(12).frame(maxWidth: .infinity, alignment: .leading)
                            .background(Color.sky.opacity(0.12), in: RoundedRectangle(cornerRadius: 14))
                    }
                    Button(session.game == .timed ? t("خلصنا التحدي", "Challenge done") : session.game == .afterhours ? t("نكمل لحظتنا", "Continue our moment") : session.game == .story ? t("نكمل حكايتنا", "Continue our story") : card.kind == "action" ? t("خلصنا التحدي", "Challenge done") : t("نكمل", "Continue")) { model.next(done: true) }.buttonStyle(WorldButton())
                        .accessibilityIdentifier("native-next-round")
                }
            }.worldPanel()
        }
    }

    private func spokenOptions(_ card: LibraryCard) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            ForEach(card.options ?? []) { option in
                HStack(alignment: .top, spacing: 8) {
                    Image(systemName: "circle.fill").font(.system(size: 6)).foregroundStyle(Color.sunset).padding(.top, 7)
                    Text(option.label.text(language)).font(.body)
                }.frame(maxWidth: .infinity, alignment: .leading)
            }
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

    private func individualScores(_ session: NativeSession) -> some View {
        HStack(spacing: 12) {
            ForEach(["husband", "wife"], id: \.self) { role in
                VStack(spacing: 4) {
                    Text(roleName(role, session: session)).font(.subheadline.weight(.semibold))
                    Text("\(language.number(session.guessPoints?[role] ?? 0)) / \(language.number(session.guessAttempts?[role] ?? 0))")
                        .font(.title2.bold()).monospacedDigit()
                    Text(t("تخمين صحيح", "Correct guesses")).font(.caption).foregroundStyle(.secondary)
                }.frame(maxWidth: .infinity).padding(10)
                    .background(Color.sky.opacity(0.12), in: RoundedRectangle(cornerRadius: 14))
            }
        }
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
                if session.game == .sync || session.game == .mind {
                    Text(t("هذي نتيجة اختيارات اللعبة، مو تقييم لعلاقتكم.", "This compares game choices. It is not an assessment of your relationship."))
                        .font(.footnote).foregroundStyle(.secondary)
                }
            } else { Text(t("اختياراتكم سوا", "Your choices together")).font(.title2.bold()) }
            if session.card?.kind == "choice", let card = session.card {
                Text(card.text.text(language)).font(.subheadline).foregroundStyle(.secondary)
            }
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
            if session.card?.kind == "choice" {
                Text(t("قولوا لبعض وش خلاكم تختارون هالإجابة.", "Tell each other what made you choose that answer.")).font(.subheadline).foregroundStyle(.secondary)
            }
            if session.game == .mind {
                individualScores(session)
                Text(t("نقاطكم \(language.number(session.points ?? 0)) · متتالية \(language.number(session.streak ?? 0))", "Your points: \(session.points ?? 0) · Streak: \(session.streak ?? 0)")).font(.subheadline).foregroundStyle(Color.sunset)
                if session.dailyKey == nil && (session.bestStreak ?? 0) >= 3 && session.bonusAccepted != true && session.cards.count <= 58 && (session.reserve ?? []).filter({ candidate in !session.cards.contains(where: { $0.id == candidate.id }) }).count >= 2 {
                    Button(t("نضيف جولتين مكافأة؟", "Add two bonus rounds?")) { model.bonus() }.buttonStyle(WorldButton(filled: false))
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
                    Capsule().fill(stage <= session.stage ? Color.sunset : Color.sky.opacity(0.50)).frame(height: 7)
                }
            }
            Text(names[max(0, min(4, session.stage - 1))]).font(.headline).foregroundStyle(Color.sunset)
            if session.index > 0 && session.cards[session.index - 1].stage != session.stage {
                let ar = ["نبدأها بخفة", "نكتشف شي جديد عن بعض", "نسترجع لحظاتنا ونقدّرها", "نخلي الكلام أقرب للقلب", "نختمها بطريقتنا"]
                let en = ["Start light", "Discover something new about each other", "Recall and appreciate your moments", "Bring the conversation closer to your hearts", "Close in your own way"]
                Text(t(ar[session.stage - 1], en[session.stage - 1])).font(.caption).foregroundStyle(.secondary)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(t("الجزيرة \(language.number(session.stage)) من خمس، \(names[session.stage - 1])", "Island \(session.stage) of five, \(names[session.stage - 1])"))
    }

    private func ending(_ session: NativeSession) -> some View {
        VStack(spacing: 20) {
            WorldScene(game: session.game, stage: 5).frame(height: 220).clipShape(RoundedRectangle(cornerRadius: 28))
            Text(session.completed == 0 ? t("نجربها بوقت ثاني؟", "Try again another time?") : experienceEndingTitle(session.game)).font(.largeTitle.bold())
            Text(t("عشتوا \(language.number(session.completed)) لحظة سوا", "You shared \(session.completed) moments"))
            if session.completed > 0 {
                Text(closingLine(session))
                ShareLink(item: "Between Us · A World for Two · \(session.completed) shared moments") { Label(t("تذكار بدون تفاصيل خاصة", "A keepsake without private details"), systemImage: "square.and.arrow.up") }
            }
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
            if session.game == .mind {
                individualScores(session)
                if let attempts = session.guessAttempts, (attempts["husband"] ?? 0) > 0,
                   attempts["husband"] == attempts["wife"] {
                    let husband = session.guessPoints?["husband"] ?? 0
                    let wife = session.guessPoints?["wife"] ?? 0
                    Text(husband == wife ? t("تعادل جميل! فزتوا بالوناسة.", "A lovely tie! Fun wins.") : t("الفائز بالتخمين: \(roleName(husband > wife ? "husband" : "wife", session: session))", "Guessing winner: \(roleName(husband > wife ? "husband" : "wife", session: session))")).font(.headline)
                    Text(t("نتيجة لعب فقط، مو مقياس لعلاقتكم.", "Just a game score, not a measure of your relationship.")).font(.caption).foregroundStyle(.secondary)
                }
            }
            if session.completed > 0 {
                Button(t("جولة ثانية", "Play another round")) {
                    model.start(session.game == .afterhours ? .afterhours : .story, unlocked: storefront.unlocked, presented: true)
                    if model.issue == "filtered" { replayUnavailable = true }
                }.buttonStyle(WorldButton())
                if session.game != .afterhours {
                    let next = NativeGame.presentedGames.filter { $0 != session.game }.filter { game in
                        NativeRules.hasPlayableCards(game: game, settings: model.archive.settings, library: model.library, unlocked: storefront.unlocked)
                    }
                    if !next.isEmpty {
                        let suggested = next[model.archive.completedSessions % next.count]
                        Button(t("نجرب \(suggested.title.ar)؟", "Try \(suggested.title.en)?")) {
                            model.start(suggested, unlocked: storefront.unlocked, presented: true)
                            if model.issue == "filtered" { replayUnavailable = true }
                        }.buttonStyle(WorldButton(filled: false))
                    }
                }
                if !storefront.unlocked && session.weeklyKey == nil && session.dailyKey == nil {
                    Button(t("افتحوا باقي البطاقات · شراء مرة وحدة", "Unlock more cards · One-time purchase")) { model.log("paywall_viewed"); showPurchase = true }
                        .buttonStyle(WorldButton(filled: false))
                }
            }
            if model.archive.settings.analyticsEnabled == true && session.completed > 0 {
                if session.funFeedback == nil {
                    Text(t("استانستوا؟", "Did you have fun?")).font(.subheadline.weight(.semibold))
                    HStack {
                        Button(t("وناسة", "Fun")) { model.rateFun("high") }.buttonStyle(WorldButton(filled: false))
                        Button(t("عادية", "Just okay")) { model.rateFun("neutral") }.buttonStyle(WorldButton(filled: false))
                        Button(t("ما ناسبتنا", "Not for us")) { model.rateFun("low") }.buttonStyle(WorldButton(filled: false))
                    }
                    Text(t("اختياري · محفوظ على جهازكم فقط", "Optional · stays on this device")).font(.caption).foregroundStyle(.secondary)
                } else {
                    Text(t("شكرًا على ملاحظتكم", "Thanks for your feedback")).font(.caption).foregroundStyle(.secondary)
                }
            }
            Button(t("نرجع لعالمنا", "Back to our world")) { model.pause() }.buttonStyle(WorldButton(filled: false))
            Button(t("نحذف تفاصيل الجلسة", "Delete session details")) { model.end() }.buttonStyle(WorldButton(filled: false))
        }.multilineTextAlignment(.center)
    }

    private func experienceEndingTitle(_ game: NativeGame) -> String {
        switch game {
        case .story: return t("حلو وقتكم سوا", "Good times together")
        case .mind: return t("حصيلة التخمين", "Your guessing results")
        case .timed: return t("يا زين الوناسة!", "What a fun time!")
        case .afterhours: return t("اللحظة لكم", "This moment is yours")
        default: return t("حلو وقتكم سوا", "Good times together")
        }
    }

    private func closingLine(_ session: NativeSession) -> String {
        switch session.game {
        case .story:
            if session.completed == session.cards.count && Set(session.cards.map(\.stage)).count == 5 {
                return t("وصلتوا آخر جزيرة. إذا ودكم، كل واحد يقول للثاني: أحلى شي اكتشفته فيك الليلة هو… وبعدها خلّوا الجوال على جنب.", "You made it through all five islands. If you like, each finish this sentence: The loveliest thing I discovered about you tonight was… Then put the phone aside.")
            }
            return t("قبل تقفلون الجوال، إذا ودكم كل واحد يختار لحظة من حكايتكم الليلة ويقول ليه علقت معه.", "Before putting the phone away, each pick a moment from tonight’s story and say why it stayed with you, if you like.")
        case .mind:
            return t("وش اختيار فاجأكم أكثر؟ إذا ودكم سولفوا عنه شوي.", "Which choice surprised you most? Talk about it a little if you like.")
        case .timed:
            return t("وش هدية ضحكتكم أكثر؟ خلوها ذكرى حلوة بينكم.", "Which gift made you laugh the most? Keep it as a fun memory together.")
        case .afterhours:
            return t("ما يحتاج شي ثاني. إذا اكتفيتوا، خلّوا الشاشة ترتاح وكملوا ليلتكم على راحتكم.", "Nothing else is required. If you’re ready, put the screen aside and enjoy the rest of your evening at your own pace.")
        default:
            return t("حلو إنكم خصصتوا وقت لبعض.", "It’s lovely that you made time for each other.")
        }
    }

    private func roleName(_ role: String, session: NativeSession) -> String {
        let name = role == "husband" ? session.settings.husband : session.settings.wife
        if !name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty { return name }
        return role == "husband" ? t("الزوج", "Husband") : t("الزوجة", "Wife")
    }
    private func answerText(_ answer: String, card: LibraryCard?) -> String {
        card?.options?.first(where: { $0.id == answer })?.label.text(language) ?? answer
    }
    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
}
