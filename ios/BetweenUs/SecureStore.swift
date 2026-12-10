import Combine
import CryptoKit
import Foundation
import LocalAuthentication
import Security

final class SecureStore {
    private let service = "com.fahad627.betweenus.local-vault"
    private let account = "archive-key-v2"
    private let manager = FileManager.default
    private var directory: URL {
        manager.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("BetweenUs", isDirectory: true)
    }
    private var location: URL { directory.appendingPathComponent("couple.vault") }
    var exists: Bool { manager.fileExists(atPath: location.path) }

    private func key(create: Bool) throws -> SymmetricKey {
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword,
                                    kSecAttrService as String: service,
                                    kSecAttrAccount as String: account,
                                    kSecReturnData as String: true,
                                    kSecMatchLimit as String: kSecMatchLimitOne]
        var result: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &result)
        if status == errSecSuccess, let data = result as? Data { return SymmetricKey(data: data) }
        guard status == errSecItemNotFound && create else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(status))
        }
        var bytes = Data(count: 32)
        let randomStatus = bytes.withUnsafeMutableBytes { buffer in
            SecRandomCopyBytes(kSecRandomDefault, 32, buffer.baseAddress!)
        }
        guard randomStatus == errSecSuccess else { throw CocoaError(.fileWriteUnknown) }
        let insertion: [String: Any] = [kSecClass as String: kSecClassGenericPassword,
                                        kSecAttrService as String: service,
                                        kSecAttrAccount as String: account,
                                        kSecValueData as String: bytes,
                                        kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly]
        let insertionStatus = SecItemAdd(insertion as CFDictionary, nil)
        guard insertionStatus == errSecSuccess else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(insertionStatus))
        }
        return SymmetricKey(data: bytes)
    }

    func read() throws -> UserArchive {
        guard exists else { return UserArchive() }
        let data = try Data(contentsOf: location)
        let clear = try AES.GCM.open(AES.GCM.SealedBox(combined: data), using: key(create: false))
        let value = try JSONDecoder().decode(UserArchive.self, from: clear)
        if let session = value.session, !NativeRules.valid(session) { throw CocoaError(.fileReadCorruptFile) }
        return value
    }

    func write(_ archive: UserArchive) throws {
        try manager.createDirectory(at: directory, withIntermediateDirectories: true,
                                    attributes: [.protectionKey: FileProtectionType.complete])
        var resource = URLResourceValues()
        resource.isExcludedFromBackup = true
        var folder = directory
        try folder.setResourceValues(resource)
        let clear = try JSONEncoder().encode(archive)
        guard let cipher = try AES.GCM.seal(clear, using: key(create: true)).combined else {
            throw CocoaError(.fileWriteUnknown)
        }
        try cipher.write(to: location, options: [.atomic, .completeFileProtection])
    }

    func erase() throws {
        if exists { try manager.removeItem(at: location) }
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword,
                                    kSecAttrService as String: service,
                                    kSecAttrAccount as String: account]
        let status = SecItemDelete(query as CFDictionary)
        guard status == errSecSuccess || status == errSecItemNotFound else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(status))
        }
    }
}

@MainActor
final class AppGate: ObservableObject {
    @Published var unlocked = false
    @Published var message: String?
    @Published var checking = false
    var available: Bool {
        let context = LAContext()
        return context.canEvaluatePolicy(.deviceOwnerAuthentication, error: nil)
    }

    func unlock(language: Language) async {
        guard !checking else { return }
        checking = true
        defer { checking = false }
        let context = LAContext()
        guard context.canEvaluatePolicy(.deviceOwnerAuthentication, error: nil) else {
            message = language.text("فعّل رمز قفل الجهاز من إعدادات الآيفون ثم جرّب مرة ثانية.", "Set up a device passcode in iPhone Settings, then try again.")
            return
        }
        do {
            unlocked = try await context.evaluatePolicy(.deviceOwnerAuthentication,
                localizedReason: language.text("افتح عالمكم الخاص بأمان", "Unlock your private world"))
            message = nil
        } catch {
            message = language.text("ما انفتح القفل. تقدر تعيد المحاولة.", "The app stayed locked. You can try again.")
        }
    }
}
