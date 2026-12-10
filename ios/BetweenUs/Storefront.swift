import Combine
import Foundation
import StoreKit

@MainActor
final class Storefront: ObservableObject {
    static let fullProductID = "com.fahad627.betweenus.fullunlock"
    @Published private(set) var fullProduct: Product?
    @Published private(set) var unlocked = false
    @Published private(set) var busy = false
    @Published private(set) var loaded = false
    @Published private(set) var entitlementsReady = false
    @Published var status: String?
    private var observer: Task<Void, Never>?
    var recordEvent: ((String) -> Void)?

    init() {
        observer = Task { [weak self] in
            for await result in Transaction.updates {
                guard let self else { return }
                if case .verified(let transaction) = result {
                    await self.refreshEntitlements()
                    await transaction.finish()
                }
            }
        }
        Task { await load() }
    }

    deinit { observer?.cancel() }

    func load() async {
        await refreshEntitlements()
        do {
            fullProduct = try await Product.products(for: [Self.fullProductID]).first
            status = fullProduct == nil ? "unavailable" : nil
        } catch {
            status = "network"
        }
        await refreshEntitlements()
        loaded = true
    }

    func refreshEntitlements() async {
        var entitlement = false
        for await verification in Transaction.currentEntitlements {
            if case .verified(let transaction) = verification,
               transaction.productID == Self.fullProductID,
               transaction.revocationDate == nil {
                entitlement = true
            }
        }
        unlocked = entitlement
        entitlementsReady = true
        if entitlement && status == "pending" { status = nil }
    }

    func purchase() async {
        guard !busy, let fullProduct else { return }
        busy = true
        recordEvent?("purchase_started")
        defer { busy = false }
        do {
            switch try await fullProduct.purchase() {
            case .success(let verification):
                guard case .verified(let transaction) = verification else {
                    status = "verification"
                    return
                }
                await refreshEntitlements()
                await transaction.finish()
                status = nil
                recordEvent?("purchase_completed")
            case .pending: status = "pending"
            case .userCancelled: status = "cancelled"; recordEvent?("purchase_cancelled")
            @unknown default: status = "unavailable"
            }
        } catch StoreKitError.userCancelled {
            status = "cancelled"
            recordEvent?("purchase_cancelled")
        } catch {
            status = "network"
        }
    }

    func restore() async {
        guard !busy else { return }
        busy = true
        defer { busy = false }
        do {
            try await AppStore.sync()
            await refreshEntitlements()
            status = unlocked ? "restored" : "noPurchase"
            if unlocked { recordEvent?("purchase_restored") }
        } catch {
            status = "network"
        }
    }

    func message(_ language: Language) -> String? {
        switch status {
        case "unavailable": return language.text("الشراء غير متاح الآن. جرّبوا الألعاب المجانية أو أعيدوا تحميل السعر.", "Purchases are unavailable right now. Try the free games or reload the price.")
        case "network": return language.text("تعذّر الاتصال بالمتجر. جرّبوا مرة ثانية.", "We could not reach the App Store. Please try again.")
        case "verification": return language.text("تعذّر التحقق من الشراء. استعيدوا المشتريات أو تواصلوا مع الدعم.", "The purchase could not be verified. Restore purchases or contact support.")
        case "pending": return language.text("الشراء بانتظار الموافقة. يفتح المحتوى بعد تأكيد Apple.", "Your purchase is pending approval. Access opens after Apple confirms it.")
        case "cancelled": return language.text("انلغت عملية الشراء.", "The purchase was cancelled.")
        case "restored": return language.text("رجعت مشترياتكم بنجاح.", "Your purchases have been restored.")
        case "noPurchase": return language.text("ما لقينا شراءً سابقًا على حساب Apple الحالي.", "No previous purchase was found for the current Apple Account.")
        default: return nil
        }
    }
}
