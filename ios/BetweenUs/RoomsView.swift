import Foundation
import Security
import SwiftUI

@MainActor
final class NativeRoomClient: ObservableObject {
    @Published var snapshot: [String: Any]?
    @Published var busy = false
    @Published var issue: String?
    @Published var endpoint = ""
    private var token = ""
    private var credentialEndpoint = ""
    private var polling: Task<Void, Never>?
    private let keychainService = "com.fahad627.betweenus.room"

    init() {
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword,
                                   kSecAttrService as String: keychainService,
                                   kSecReturnData as String: true, kSecMatchLimit as String: kSecMatchLimitOne]
        var result: CFTypeRef?
        if SecItemCopyMatching(query as CFDictionary, &result) == errSecSuccess,
           let data = result as? Data, let value = try? JSONDecoder().decode([String: String].self, from: data) {
            endpoint = value["endpoint"] ?? ""
            token = value["token"] ?? ""
            credentialEndpoint = endpoint
        }
    }

    deinit { polling?.cancel() }
    var canResume: Bool { !token.isEmpty && !endpoint.isEmpty && credentialEndpoint == endpoint }
    var state: [String: Any] { snapshot?["state"] as? [String: Any] ?? [:] }
    var room: [String: Any] { snapshot?["room"] as? [String: Any] ?? [:] }
    var actions: [String] { state["availableActions"] as? [String] ?? [] }

    func connect(game: NativeGame, role: String, name: String, settings: PlayerSettings, code: String?) async {
        guard !busy else { return }
        busy = true
        defer { busy = false }
        let values: [String: Any] = ["players": ["husband": settings.husband.isEmpty ? "الزوج" : settings.husband,
                                                               "wife": settings.wife.isEmpty ? "الزوجة" : settings.wife],
                                      "relationshipAge": settings.relationshipAge, "rounds": settings.rounds,
                                      "durationMinutes": settings.durationMinutes, "level": settings.level,
                                      "excludedTags": settings.excludedTags, "preferredTags": settings.preferredTags,
                                      "sound": settings.sound, "haptics": settings.haptics]
        var body: [String: Any] = ["role": role, "name": String(name.prefix(40)), "privateAnswersConsent": true]
        let path: String
        if let code {
            path = "/v1/rooms/join"
            body["code"] = code.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()
        } else {
            path = "/v1/rooms"
            body["gameId"] = game.rawValue
            body["settings"] = values
        }
        do {
            let response = try await request(path: path, method: "POST", body: body, authenticated: false)
            guard let credential = response["token"] as? String, !credential.isEmpty else { throw RoomFailure.invalid }
            token = credential
            credentialEndpoint = endpoint
            snapshot = response
            try saveCredential()
            issue = nil
            beginPolling()
        } catch { issue = errorCode(error) }
    }

    func refresh() async {
        guard canResume else { return }
        do { snapshot = try await request(path: "/v1/rooms/state"); issue = nil }
        catch { issue = errorCode(error) }
    }

    func resume() async { await refresh(); if snapshot != nil { beginPolling() } }
    func suspend() { polling?.cancel(); polling = nil }

    func send(_ event: [String: Any]) async {
        guard !busy, let version = room["version"] as? Int else { return }
        busy = true
        defer { busy = false }
        do {
            snapshot = try await request(path: "/v1/rooms/events", method: "POST",
                                         body: ["expectedVersion": version, "event": event])
            issue = nil
        } catch RoomFailure.http(409, _) {
            await refresh()
            issue = "stale"
        } catch { issue = errorCode(error) }
    }

    func leave() async {
        guard !busy else { return }
        busy = true
        defer { busy = false }
        do {
            _ = try await request(path: "/v1/rooms", method: "DELETE")
            forget()
        } catch RoomFailure.http(401, _) { forget() }
        catch RoomFailure.http(404, _) { forget() }
        catch { issue = errorCode(error) }
    }

    private func beginPolling() {
        suspend()
        polling = Task { [weak self] in
            while !Task.isCancelled {
                try? await Task.sleep(for: .seconds(1.5))
                guard !Task.isCancelled, let self else { return }
                if !self.busy { await self.refresh() }
            }
        }
    }

    private func request(path: String, method: String = "GET", body: [String: Any]? = nil, authenticated: Bool = true) async throws -> [String: Any] {
        guard var components = URLComponents(string: endpoint.trimmingCharacters(in: .whitespacesAndNewlines)),
              components.scheme == "https", components.host != nil, components.user == nil, components.password == nil,
              components.query == nil, components.fragment == nil else { throw RoomFailure.endpoint }
        components.path = components.path.trimmingCharacters(in: CharacterSet(charactersIn: "/")) + path
        if !components.path.hasPrefix("/") { components.path = "/" + components.path }
        guard let url = components.url else { throw RoomFailure.endpoint }
        var request = URLRequest(url: url)
        request.httpMethod = method
        request.timeoutInterval = 15
        request.cachePolicy = .reloadIgnoringLocalCacheData
        if authenticated { request.setValue("Bearer " + token, forHTTPHeaderField: "Authorization") }
        if let body {
            request.httpBody = try JSONSerialization.data(withJSONObject: body)
            request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        }
        let (data, response) = try await URLSession.shared.data(for: request)
        guard let http = response as? HTTPURLResponse else { throw RoomFailure.invalid }
        let decoded = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] ?? [:]
        guard (200..<300).contains(http.statusCode) else {
            let error = decoded["error"] as? [String: Any]
            throw RoomFailure.http(http.statusCode, error?["code"] as? String ?? "server")
        }
        return decoded
    }

    private func saveCredential() throws {
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: keychainService]
        let data = try JSONEncoder().encode(["endpoint": endpoint, "token": token])
        let status = SecItemUpdate(query as CFDictionary, [kSecValueData as String: data] as CFDictionary)
        if status == errSecItemNotFound {
            var insertion = query
            insertion[kSecValueData as String] = data
            insertion[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
            let insertionStatus = SecItemAdd(insertion as CFDictionary, nil)
            guard insertionStatus == errSecSuccess else { throw RoomFailure.invalid }
        } else if status != errSecSuccess { throw RoomFailure.invalid }
    }
    private func forget() {
        suspend()
        snapshot = nil
        token = ""
        SecItemDelete([kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: keychainService] as CFDictionary)
        issue = nil
    }
    private func errorCode(_ error: Error) -> String {
        switch error {
        case RoomFailure.endpoint: return "endpoint"
        case RoomFailure.http(401, _), RoomFailure.http(404, _), RoomFailure.http(410, _): return "expired"
        case RoomFailure.http(403, _): return "access"
        case RoomFailure.http(429, _): return "rate"
        case RoomFailure.http(_, let code): return code
        default: return "network"
        }
    }
    private enum RoomFailure: Error { case endpoint, invalid, http(Int, String) }
}

struct RoomsView: View {
    let language: Language
    let settings: PlayerSettings
    @StateObject private var client = NativeRoomClient()
    @Environment(\.dismiss) private var dismiss
    @State private var role = "husband"
    @State private var game = NativeGame.mind
    @State private var code = ""
    @State private var consent = false
    @State private var draft = ""
    @State private var deleting = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    if client.snapshot == nil { connection }
                    else { roomContent }
                    if client.busy { ProgressView().frame(maxWidth: .infinity) }
                    if let issue = client.issue { Text(message(issue)).foregroundStyle(Color.sunset).font(.subheadline) }
                }.padding(22)
            }
            .navigationTitle(t("غرفتكم الخاصة", "Your private room"))
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button(t("سكّر", "Close")) { client.suspend(); dismiss() } } }
            .confirmationDialog(t("ننهي الغرفة ونحذف بياناتها؟", "End the room and delete its data?"), isPresented: $deleting, titleVisibility: .visible) {
                Button(t("ننهي الغرفة", "End room"), role: .destructive) { Task { await client.leave() } }
                Button(t("نرجع", "Go back"), role: .cancel) {}
            }
            .onDisappear { client.suspend() }
        }
        .environment(\.layoutDirection, language == .ar ? .rightToLeft : .leftToRight)
    }

    private var connection: some View {
        VStack(alignment: .leading, spacing: 15) {
            WorldScene(game: .mind).frame(height: 170).clipShape(RoundedRectangle(cornerRadius: 24))
            Text(t("اللعب على جهازين يحتاج رابط خادم HTTPS مُشغّل. تقدرون تلعبون محليًا بجهاز واحد بدون خادم.", "Two-phone play needs a running HTTPS room server. One-phone play works locally without a server."))
                .foregroundStyle(.secondary)
            TextField(t("رابط خادم الغرف", "Room server URL"), text: $client.endpoint)
                .textInputAutocapitalization(.never).autocorrectionDisabled().keyboardType(.URL).textFieldStyle(.roundedBorder)
            Picker(t("دورك", "Your role"), selection: $role) {
                Text(t("الزوج", "Husband")).tag("husband")
                Text(t("الزوجة", "Wife")).tag("wife")
            }.pickerStyle(.segmented)
            Picker(t("التجربة", "Experience"), selection: $game) {
                ForEach([NativeGame.mind, .unspoken, .story]) { item in Text(item.title.text(language)).tag(item) }
            }
            Toggle(t("موافق إن الخادم يعالج بيانات الغرفة وإجاباتها للعب المشترك، ويحذفها عند انتهاء الغرفة.", "I agree to the server processing room data and answers for shared play, then deleting them when the room expires."), isOn: $consent)
            Button(t("أنشئوا غرفة", "Create a room")) {
                Task { await client.connect(game: game, role: role, name: name, settings: settings, code: nil) }
            }.buttonStyle(WorldButton()).disabled(!consent || client.endpoint.isEmpty || client.busy)
            TextField(t("كود الغرفة", "Room code"), text: $code).textInputAutocapitalization(.characters).autocorrectionDisabled().textFieldStyle(.roundedBorder)
            Button(t("انضموا للغرفة", "Join the room")) {
                Task { await client.connect(game: game, role: role, name: name, settings: settings, code: code) }
            }.buttonStyle(WorldButton(filled: false)).disabled(!consent || code.trimmingCharacters(in: .whitespaces).isEmpty || client.endpoint.isEmpty || client.busy)
            if client.canResume {
                Button(t("استرجعوا اتصال الغرفة", "Reconnect to your room")) { Task { await client.resume() } }
                    .buttonStyle(WorldButton(filled: false)).disabled(!consent || client.busy)
            }
        }
    }

    private var roomContent: some View {
        VStack(alignment: .leading, spacing: 16) {
            HStack {
                Text(client.room["code"] as? String ?? "").font(.title.monospaced()).textSelection(.enabled)
                Spacer()
                Text(t("كود الغرفة", "Room code")).foregroundStyle(.secondary)
            }
            if client.room["joined"] as? Bool != true {
                Text(t("بانتظار الطرف الثاني. شاركوا الكود بينكم.", "Waiting for your partner. Share the code privately."))
            }
            let state = client.state
            let own = client.room["role"] as? String ?? role
            let active = state["activeRole"] as? String ?? "husband"
            Text(active == own ? t("دورك", "Your turn") : t("دور شريكك", "Your partner’s turn")).font(.headline)
            if let current = state["current"] as? [String: Any] {
                Text(localized(current["title"])).font(.title2.bold())
                Text(localized(current["text"])).font(.title3)
                if let options = current["options"] as? [[String: Any]], !options.isEmpty,
                   client.actions.contains("answer") || client.actions.contains("guess") {
                    ForEach(Array(options.enumerated()), id: \.offset) { _, option in
                        Button(localized(option["label"])) {
                            send(["type": client.actions.contains("guess") ? "guess" : "answer", "value": option["id"] as? String ?? ""])
                        }.buttonStyle(WorldButton(filled: false)).disabled(client.busy)
                    }
                }
            }
            if client.actions.contains("reveal") {
                Text(t("بطاقتكم مخفية لين تضغطون.", "Your card stays hidden until you tap."))
                Button(own == "husband" ? t("دور الزوج", "Husband’s turn") : t("دور الزوجة", "Wife’s turn")) {
                    send(["type": "reveal"])
                }.buttonStyle(WorldButton()).disabled(client.busy)
            }
            if client.actions.contains("guess"), (state["current"] as? [String: Any]) == nil {
                TextField(t("وش تتوقع التمثيل؟", "What is your guess?"), text: $draft).textFieldStyle(.roundedBorder)
                Button(t("أرسلوا التخمين", "Send the guess")) { send(["type": "guess", "value": draft]); draft = "" }
                    .buttonStyle(WorldButton()).disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || client.busy)
            }
            if let timer = state["timer"] as? [String: Any], let deadline = timer["deadline"] as? Double {
                TimelineView(.periodic(from: .now, by: 0.5)) { timeline in
                    let remaining = max(0, Int(ceil(deadline / 1000 - timeline.date.timeIntervalSince1970)))
                    Text(t("متبقي \(language.number(remaining)) ثانية", "\(remaining) seconds left")).monospacedDigit()
                    if remaining == 0 && client.actions.contains("timer-expired") {
                        Button(t("خلص الوقت", "Time is up")) { send(["type": "timer-expired"]) }.buttonStyle(WorldButton(filled: false))
                    }
                }
            }
            if state["phase"] as? String == "result", let answers = state["answers"] as? [String: Any] {
                ForEach(["husband", "wife"], id: \.self) { key in
                    if let answer = answers[key] {
                        Text(t(key == "husband" ? "الزوج" : "الزوجة", key == "husband" ? "Husband" : "Wife") + " · " + answerLabel(answer, state: state))
                    }
                }
            }
            if client.actions.contains("consent") {
                Button(t("موافق على التحدي", "I agree to this challenge")) { send(["type": "consent", "accepted": true]) }.buttonStyle(WorldButton())
            }
            if client.actions.contains("start-timer") {
                Button(t("موافقين، ابدأ المؤقت", "We agree — start the timer")) { send(["type": "start-timer"]) }.buttonStyle(WorldButton())
            }
            if client.actions.contains("judge") {
                Button(t("عرفها شريكي", "My partner guessed it")) { send(["type": "judge", "success": true]) }.buttonStyle(WorldButton())
                Button(t("ما عرفها هالمرة", "Not this time")) { send(["type": "judge", "success": false]) }.buttonStyle(WorldButton(filled: false))
            }
            if client.actions.contains("done") {
                Button(t("خلصنا الدور", "Round complete")) { send(["type": "done"]) }.buttonStyle(WorldButton())
            }
            if client.actions.contains("next") {
                Button(t("الدور الجاي", "Next round")) { send(["type": "next"]) }.buttonStyle(WorldButton())
            }
            if client.actions.contains("skip") {
                Button(t("نتجاوز هالدور", "Skip this round")) { send(["type": "skip"]) }.frame(minHeight: 44)
            }
            if let score = state["score"] as? [String: Any], let points = score["matches"] as? Int {
                Text(t("نقاطكم \(language.number(points))", "Your points: \(points)")).foregroundStyle(.secondary)
            }
            if state["status"] as? String != "active" { Text(t("انتهت الجلسة", "The session has ended")).font(.title2.bold()) }
            Button(t("إعادة الاتصال", "Reconnect")) { Task { await client.refresh() } }.disabled(client.busy)
            Button(t("إنهاء وحذف الغرفة", "End and delete room"), role: .destructive) { deleting = true }.frame(minHeight: 44)
        }
    }

    private var name: String {
        let value = role == "husband" ? settings.husband : settings.wife
        return value.isEmpty ? t(role == "husband" ? "الزوج" : "الزوجة", role == "husband" ? "Husband" : "Wife") : value
    }
    private func localized(_ value: Any?) -> String { (value as? [String: String])?[language.rawValue] ?? "" }
    private func send(_ event: [String: Any]) { Task { await client.send(event) } }
    private func answerLabel(_ value: Any, state: [String: Any]) -> String {
        guard let answer = value as? String else { return (value as? [String: Any])?["label"] as? String ?? "" }
        let options = (state["current"] as? [String: Any])?["options"] as? [[String: Any]] ?? []
        return options.first(where: { $0["id"] as? String == answer }).map { localized($0["label"]) } ?? answer
    }
    private func message(_ code: String) -> String {
        switch code {
        case "endpoint": return t("أدخلوا رابط خادم HTTPS صالح من المضيف.", "Enter a valid HTTPS room-server URL from your host.")
        case "expired": return t("انتهت الغرفة أو رمز الاتصال. أنشئوا غرفة جديدة.", "The room or connection token has expired. Create a new room.")
        case "access": return t("هالتجربة ما هي متاحة عبر هالخادم حاليًا.", "This experience is not currently available through this server.")
        case "stale": return t("وصل تحديث من شريكك. راجعوا الشاشة واضغطوا اختياركم من جديد.", "Your partner made an update. Review the screen before choosing again.")
        case "rate": return t("طلبات كثيرة بسرعة. انتظروا شوي وجربوا.", "Too many requests at once. Wait a moment and try again.")
        default: return t("تعذّر الاتصال أو تنفيذ الخطوة. تحققوا من الشبكة وإعدادات المضيف، ثم أعيدوا الاتصال.", "The connection or action could not be completed. Check your network and host settings, then reconnect.")
        }
    }
    private func t(_ ar: String, _ en: String) -> String { language.text(ar, en) }
}
