// VI: Lịch sử hoạt động của người dùng trên các trang chức năng ERP dùng chung (mọi trang trong danh mục
//     FE_FUNCTIONAL_SPEC mục A.3 trừ bốn trang Báo cáo kế toán F-11…F-14) — LỊCH SỬ TÁCH RIÊNG THEO TỪNG TRANG
//     CHỨC NĂNG: mỗi sự kiện gắn khóa trang phát sinh nó (pageKey = "<nhóm>/<slug>" sau tiền tố ngôn ngữ), panel
//     của một trang chỉ đọc/ghi/xóa sự kiện và trạng thái mở/độ rộng của chính trang đó, không bao giờ lẫn lịch
//     sử hay điều khiển của trang khác. Lưu ở sessionStorage (sự kiện) nên xuyên suốt khi qua lại giữa các trang
//     trong cùng một phiên trình duyệt, tự hết khi đóng tab. Riêng trang Sản phẩm giữ lịch sử chi tiết riêng
//     (productHistory.ts) — ở đây chỉ ghi thêm sự kiện mở trang Sản phẩm vào khóa của chính nó.
// EN: The user's activity history on the shared ERP functional pages (every page in FE_FUNCTIONAL_SPEC section
//     A.3 except the four Accounting Report pages F-11…F-14) — HISTORY IS SEPARATED PER FUNCTIONAL PAGE: every
//     event carries the key of the page that produced it (pageKey = "<group>/<slug>" after the locale prefix),
//     and a page's panel only reads/writes/clears its own page's events and open/width state, never another
//     page's history or controls. Events live in sessionStorage so they survive moving between pages within the
//     same browser session and disappear when the tab closes. The Product pages keep their own detailed history
//     (productHistory.ts) — only their page-view events land here, under their own key.

// VI: Danh sách locale của ứng dụng dùng để bóc tiền tố ngôn ngữ khỏi pathname (nguồn duy nhất ở configs/i18n).
// EN: The app locale list used to strip the language prefix from pathnames (single source in configs/i18n).
import { i18n } from '@/configs/i18n'

// VI: Kiểu locale dùng chung (en/vi/fr/ar) cho các bảng nhãn route theo ngôn ngữ bên dưới.
// EN: The shared locale type (en/vi/fr/ar) for the per-locale route-label tables below.
import type { UiLocale } from '@/utils/uiText'

export type UserActivityKind = 'view' | 'search' | 'filter' | 'create' | 'save' | 'archive' | 'tab' | 'error'

export type UserActivityEvent = {
  id: string
  at: number
  kind: UserActivityKind
  title: string
  detail?: string

  // VI: Khóa trang chức năng phát sinh sự kiện ("<nhóm>/<slug>", trang gốc Sổ nhật ký là "accounting") — panel
  //     chỉ hiển thị sự kiện có đúng khóa của trang đang mở.
  // EN: Key of the functional page that produced the event ("<group>/<slug>", the Journals root page is
  //     "accounting") — a panel only shows events carrying its own open page's key.
  pageKey: string
}

export type UserHistoryPanelState = {
  open: boolean
  width: number
}

const EVENTS_STORAGE_KEY = 'txu-user-history-events-v1'
const PANEL_STORAGE_KEY = 'txu-user-history-panel-v1'

// VI: Đã ngừng ghi lịch sử trên mọi trang theo yêu cầu người dùng (2026-12-25) — logUserActivity là no-op
//     khi cờ này tắt; bật lại thành true để ghi tiếp mà không phải sửa các điểm gọi.
// EN: History recording is stopped on every page per user request (2026-12-25) — logUserActivity is a no-op
//     while this flag is off; flip it back to true to resume recording without touching call sites.
const HISTORY_RECORDING_ENABLED = false

export const USER_HISTORY_CHANGED_EVENT = 'txu-user-history-changed'
export const USER_HISTORY_PANEL_CHANGED_EVENT = 'txu-user-history-panel-changed'

const MAX_EVENTS = 100
const DEDUPE_WINDOW_MS = 3000

export const DEFAULT_PANEL_WIDTH = 320
export const MIN_PANEL_WIDTH = 240
export const MAX_PANEL_WIDTH = 640

function loadAllUserActivityEvents(): UserActivityEvent[] {
  try {
    const raw = window.sessionStorage.getItem(EVENTS_STORAGE_KEY)

    if (!raw) return []

    const parsed = JSON.parse(raw) as UserActivityEvent[]

    return Array.isArray(parsed) ? parsed.filter(event => typeof event?.pageKey === 'string') : []
  } catch {
    return []
  }
}

// VI: Đọc sự kiện của đúng một trang (lọc theo pageKey); không truyền pageKey thì đọc toàn bộ (chỉ dùng nội bộ).
// EN: Read one page's events (filtered by pageKey); without a pageKey, read everything (internal use only).
export function loadUserActivityEvents(pageKey?: string): UserActivityEvent[] {
  const events = loadAllUserActivityEvents()

  return pageKey ? events.filter(event => event.pageKey === pageKey) : events
}

function saveUserActivityEvents(events: UserActivityEvent[]) {
  try {
    window.sessionStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events))
  } catch {
    // VI: sessionStorage không dùng được (chế độ riêng tư/quota) — lịch sử chỉ tồn tại trong bộ nhớ của phiên này.
    // EN: sessionStorage unavailable (private mode/quota) — history then lives only in this session's memory.
  }

  window.dispatchEvent(new Event(USER_HISTORY_CHANGED_EVENT))
}

// VI: Ghi một hoạt động mới lên đầu danh sách dưới khóa trang phát sinh; bỏ qua sự kiện trùng ngay trước đó
//     trong cùng trang (chống double-mount của StrictMode và các lần log lặp lại trong vài giây). Giới hạn 100
//     sự kiện áp cho toàn bộ kho (mọi trang cộng lại). Ghi bị tắt toàn cục bởi HISTORY_RECORDING_ENABLED
//     (ngừng ghi lịch sử ở tất cả các trang) — hàm vẫn giữ nguyên chữ ký để các điểm gọi không phải thay đổi.
// EN: Prepend a new activity under the producing page's key; skip an identical event repeated right before it
//     within the same page (guards StrictMode double-mounts and repeated logs within a few seconds). The
//     100-event cap applies to the whole store (all pages combined). Recording is globally disabled by
//     HISTORY_RECORDING_ENABLED (history recording stopped on every page) — the signature stays unchanged
//     so call sites need no changes.
export function logUserActivity(kind: UserActivityKind, title: string, detail: string | undefined, pageKey: string) {
  if (!HISTORY_RECORDING_ENABLED) return

  const events = loadAllUserActivityEvents()
  const now = Date.now()
  const lastOfPage = events.find(event => event.pageKey === pageKey)

  if (
    lastOfPage &&
    lastOfPage.kind === kind &&
    lastOfPage.title === title &&
    lastOfPage.detail === detail &&
    now - lastOfPage.at < DEDUPE_WINDOW_MS
  ) {
    return
  }

  const event: UserActivityEvent = {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    at: now,
    kind,
    title,
    detail,
    pageKey
  }

  saveUserActivityEvents([event, ...events].slice(0, MAX_EVENTS))
}

// VI: Xóa lịch sử của đúng một trang (nút thùng rác trong panel chỉ xóa lịch sử của trang đang mở).
// EN: Clear one page's history only (the trash button in a panel clears just the open page's history).
export function clearUserActivity(pageKey: string) {
  saveUserActivityEvents(loadAllUserActivityEvents().filter(event => event.pageKey !== pageKey))
}

function loadAllPanelStates(): Record<string, UserHistoryPanelState> {
  try {
    const raw = window.localStorage.getItem(PANEL_STORAGE_KEY)

    if (!raw) return {}

    const parsed = JSON.parse(raw) as Record<string, UserHistoryPanelState>

    // VI: Định dạng cũ (một trạng thái chung {open,width} thời panel còn dùng chung toàn cục) bị bỏ qua — mỗi
    //     trang bắt đầu lại từ mặc định để không trang nào kế thừa điều khiển của trang khác.
    // EN: The legacy single shared state ({open,width} from when the panel was global) is ignored — every page
    //     restarts from defaults so no page inherits another page's control state.
    if (typeof parsed?.open === 'boolean') return {}

    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

// VI: Trạng thái mở/độ rộng panel của đúng một trang (mặc định: đóng, rộng 320px — theo yêu cầu người dùng
//     2026-12-25 panel mặc định đóng ở tất cả các trang; trạng thái mở/tắt do người dùng tự bấm sau đó vẫn
//     được lưu riêng theo từng trang như trước).
// EN: One page's own panel open/width state (default: closed, 320px wide — per the 2026-12-25 user request
//     the panel defaults to closed on every page; open/close choices the user toggles afterwards are still
//     stored per page as before).
export function loadUserHistoryPanelState(pageKey: string): UserHistoryPanelState {
  try {
    const stored = loadAllPanelStates()[pageKey]

    return {
      open: stored?.open ?? false,
      width: Math.min(MAX_PANEL_WIDTH, Math.max(MIN_PANEL_WIDTH, stored?.width ?? DEFAULT_PANEL_WIDTH))
    }
  } catch {
    return { open: false, width: DEFAULT_PANEL_WIDTH }
  }
}

// VI: Lưu trạng thái panel của đúng một trang; các trang khác giữ nguyên trạng thái của chúng.
// EN: Save one page's panel state only; every other page keeps its own state untouched.
export function saveUserHistoryPanelState(pageKey: string, state: UserHistoryPanelState) {
  try {
    window.localStorage.setItem(PANEL_STORAGE_KEY, JSON.stringify({ ...loadAllPanelStates(), [pageKey]: state }))
  } catch {
    // VI: Bỏ qua lỗi lưu trữ — panel vẫn hoạt động trong phiên hiện tại.
    // EN: Ignore storage errors — the panel keeps working for this session.
  }

  window.dispatchEvent(new Event(USER_HISTORY_PANEL_CHANGED_EVENT))
}

export type UserHistoryRouteInfo = {

  // VI: Khóa trang chức năng (path gốc của trang sau tiền tố ngôn ngữ) — dùng để tách lịch sử và trạng thái
  //     panel theo từng trang.
  // EN: Functional page key (the page's root path after the locale prefix) — separates history and panel
  //     state per page.
  key: string
  label: string
  detail?: string

  // VI: true khi route dùng panel lịch sử dùng chung (các trang chức năng trừ Báo cáo kế toán và Sản phẩm —
  //     Sản phẩm đã có panel riêng trong view).
  // EN: true when the route uses the shared history panel (functional pages except Accounting Reports and
  //     Product — Product already has its own in-view panel).
  showPanel: boolean
}

// VI: Locale từ đoạn đầu pathname (tiền tố [lang]); thiếu/không hợp lệ rơi về en (mặc định của ứng dụng).
// EN: The locale from the first pathname segment (the [lang] prefix); missing/invalid falls back to en (app default).
function localeFromSegments(segments: string[]): UiLocale {
  const first = segments[0]

  return first && (i18n.locales as readonly string[]).includes(first) ? (first as UiLocale) : 'en'
}

// VI: Nhãn của từng trang chức năng theo khóa "<nhóm>/<slug>" sau tiền tố ngôn ngữ, theo bốn ngôn ngữ — khớp
//     danh mục F-01…F-36 trong FE_FUNCTIONAL_SPEC mục A.3 (bốn trang báo cáo F-11…F-14 cố ý không có trong bảng
//     này); bản en/fr/ar bám nhãn menu txu* tương ứng trong các dictionary navigation.
// EN: Per-locale labels of each functional page keyed by "<group>/<slug>" after the locale prefix — matching the
//     F-01…F-36 catalog in FE_FUNCTIONAL_SPEC section A.3 (the four report pages F-11…F-14 are deliberately absent);
//     the en/fr/ar entries follow the corresponding txu* menu labels in the navigation dictionaries.
const ROUTE_LABELS_BY_LOCALE: Record<UiLocale, Record<string, string>> = {
  vi: {
    'accounting/entries': 'Bút toán',
    'accounting/customer-payments': 'Chứng từ thanh toán',
    'accounting/reconcile': 'Đối soát',
    'accounting/customer-invoices': 'Hoá đơn bán hàng',
    'accounting/vendor-bills': 'Hoá đơn mua hàng',
    'accounting/configuration/journals': 'Sổ nhật ký',
    'accounting/configuration/chart-of-accounts': 'Hệ thống tài khoản',
    'accounting/configuration/currencies': 'Hệ thống tiền tệ',
    'accounting/configuration/taxes': 'Hệ thống thuế',
    'hr/employees': 'Nhân viên',
    'payroll/attendance': 'Chấm công',
    'payroll/leaves': 'Ngày nghỉ',
    'payroll/time-off': 'Tổng quan ngày nghỉ',
    'payroll/leave-allocations': 'Phân bổ ngày nghỉ',
    'payroll/configuration/time-types': 'Loại thời gian',
    'payroll/configuration/working-schedules': 'Lịch làm việc',
    'payroll/configuration/payroll-structures': 'Cấu trúc lương',
    'payroll/configuration/salary-rules': 'Quy tắc lương',
    'payroll/configuration/salary-rule-categories': 'Nhóm quy tắc lương',
    'hr/employee-types': 'Loại nhân viên',
    'hr/job-positions': 'Vị trí công việc',
    'hr/departments': 'Phòng ban',
    'payroll/payslips': 'Phiếu lương',
    'warehouse/product-categories': 'Danh mục',
    'warehouse/products': 'Sản phẩm',
    'warehouse/receipts': 'Phiếu nhập kho',
    'warehouse/deliveries': 'Giao hàng',
    'warehouse/internal-transfers': 'Chuyển kho nội bộ',
    'purchases/requests-for-quotation': 'Yêu cầu báo giá',
    'sales/quotations': 'Báo giá',
    'demo/chaykiemthu': 'Chạy kiểm thử'
  },
  en: {
    'accounting/entries': 'Journal Entries',
    'accounting/customer-payments': 'Payments',
    'accounting/reconcile': 'Reconciliation',
    'accounting/customer-invoices': 'Customer Invoices',
    'accounting/vendor-bills': 'Vendor Bills',
    'accounting/configuration/journals': 'Journals',
    'accounting/configuration/chart-of-accounts': 'Chart of Accounts',
    'accounting/configuration/currencies': 'Currencies',
    'accounting/configuration/taxes': 'Taxes',
    'hr/employees': 'Employees',
    'payroll/attendance': 'Attendance',
    'payroll/leaves': 'Time Off',
    'payroll/time-off': 'Time Off Overview',
    'payroll/leave-allocations': 'Time Off Allocations',
    'payroll/configuration/time-types': 'Time Types',
    'payroll/configuration/working-schedules': 'Working Schedules',
    'payroll/configuration/payroll-structures': 'Payroll Structures',
    'payroll/configuration/salary-rules': 'Salary Rules',
    'payroll/configuration/salary-rule-categories': 'Salary Rule Categories',
    'hr/employee-types': 'Employee Types',
    'hr/job-positions': 'Job Positions',
    'hr/departments': 'Departments',
    'payroll/payslips': 'Payslips',
    'warehouse/product-categories': 'Categories',
    'warehouse/products': 'Products',
    'warehouse/receipts': 'Receipts',
    'warehouse/deliveries': 'Deliveries',
    'warehouse/internal-transfers': 'Internal Transfers',
    'purchases/requests-for-quotation': 'Requests for Quotation',
    'sales/quotations': 'Quotations',
    'demo/chaykiemthu': 'Test Runs'
  },
  fr: {
    'accounting/entries': 'Écritures comptables',
    'accounting/customer-payments': 'Paiements',
    'accounting/reconcile': 'Rapprochement',
    'accounting/customer-invoices': 'Factures clients',
    'accounting/vendor-bills': 'Factures fournisseurs',
    'accounting/configuration/journals': 'Journaux',
    'accounting/configuration/chart-of-accounts': 'Plan comptable',
    'accounting/configuration/currencies': 'Devises',
    'accounting/configuration/taxes': 'Taxes',
    'hr/employees': 'Employés',
    'payroll/attendance': 'Pointage',
    'payroll/leaves': 'Congés',
    'payroll/time-off': 'Aperçu des congés',
    'payroll/leave-allocations': 'Allocations de congés',
    'payroll/configuration/time-types': 'Types de temps',
    'payroll/configuration/working-schedules': 'Horaires de travail',
    'payroll/configuration/payroll-structures': 'Structures de paie',
    'payroll/configuration/salary-rules': 'Règles salariales',
    'payroll/configuration/salary-rule-categories': 'Catégories de règles salariales',
    'hr/employee-types': "Types d'employés",
    'hr/job-positions': 'Postes',
    'hr/departments': 'Départements',
    'payroll/payslips': 'Fiches de paie',
    'warehouse/product-categories': 'Catégories',
    'warehouse/products': 'Produits',
    'warehouse/receipts': 'Réceptions',
    'warehouse/deliveries': 'Livraisons',
    'warehouse/internal-transfers': 'Transferts internes',
    'purchases/requests-for-quotation': 'Demandes de prix',
    'sales/quotations': 'Devis',
    'demo/chaykiemthu': 'Exécution des tests'
  },
  ar: {
    'accounting/entries': 'القيود المحاسبية',
    'accounting/customer-payments': 'المدفوعات',
    'accounting/reconcile': 'التسوية',
    'accounting/customer-invoices': 'فواتير العملاء',
    'accounting/vendor-bills': 'فواتير الموردين',
    'accounting/configuration/journals': 'اليوميات',
    'accounting/configuration/chart-of-accounts': 'دليل الحسابات',
    'accounting/configuration/currencies': 'العملات',
    'accounting/configuration/taxes': 'الضرائب',
    'hr/employees': 'الموظفون',
    'payroll/attendance': 'الحضور والانصراف',
    'payroll/leaves': 'الإجازات',
    'payroll/time-off': 'نظرة عامة على الإجازات',
    'payroll/leave-allocations': 'مخصصات الإجازات',
    'payroll/configuration/time-types': 'أنواع الوقت',
    'payroll/configuration/working-schedules': 'جداول العمل',
    'payroll/configuration/payroll-structures': 'هياكل الرواتب',
    'payroll/configuration/salary-rules': 'قواعد الرواتب',
    'payroll/configuration/salary-rule-categories': 'فئات قواعد الرواتب',
    'hr/employee-types': 'أنواع الموظفين',
    'hr/job-positions': 'الوظائف',
    'hr/departments': 'الأقسام',
    'payroll/payslips': 'كشوف الرواتب',
    'warehouse/product-categories': 'الفئات',
    'warehouse/products': 'المنتجات',
    'warehouse/receipts': 'الإيصالات',
    'warehouse/deliveries': 'التسليمات',
    'warehouse/internal-transfers': 'التحويلات الداخلية',
    'purchases/requests-for-quotation': 'طلبات عروض الأسعار',
    'sales/quotations': 'عروض الأسعار',
    'demo/chaykiemthu': 'تشغيل الاختبارات'
  }
}

const CREATE_PAGE_LABEL_BY_LOCALE: Record<UiLocale, string> = {
  vi: 'Trang tạo mới',
  en: 'New page',
  fr: 'Nouvelle page',
  ar: 'صفحة جديدة'
}

const DETAIL_PAGE_LABEL_BY_LOCALE: Record<UiLocale, (id: string) => string> = {
  vi: id => `Chi tiết #${id}`,
  en: id => `Detail #${id}`,
  fr: id => `Détail #${id}`,
  ar: id => `التفاصيل #${id}`
}

// VI: Nhận diện một pathname có thuộc các trang chức năng dùng panel lịch sử dùng chung hay không; trả null cho
//     bốn trang Báo cáo kế toán và mọi trang ngoài danh mục (template demo, Admin/User cũ…) — các trang đó giữ
//     nguyên trình bày cũ, không bọc khung chung và không ghi lịch sử dùng chung.
// EN: Recognize whether a pathname belongs to the functional pages using the shared history panel; returns null
//     for the four Accounting Report pages and everything outside the catalog (template demos, legacy
//     Admin/User…) — those pages keep their previous presentation, with no shared frame and no shared history.
export function getUserHistoryRouteInfo(pathname: string | null): UserHistoryRouteInfo | null {
  if (!pathname) return null

  const segments = pathname.split('/').filter(Boolean)
  const locale = localeFromSegments(segments)
  const routeLabels = ROUTE_LABELS_BY_LOCALE[locale]

  if (segments.length > 0 && (i18n.locales as readonly string[]).includes(segments[0])) {
    segments.shift()
  }

  if (segments.length === 0) return null

  // VI: Khóa trang là tiền tố dài nhất (3 đoạn cho trang lồng như accounting/configuration/journals và
  //     payroll/configuration/time-types, 2 đoạn cho trang thường, 1 đoạn cho trang tài liệu ở root) có trong
  //     bảng nhãn; phần còn lại (create/[id]) là chi tiết của trang gốc đó.
  // EN: The page key is the longest prefix (3 segments for nested pages like
  //     accounting/configuration/journals and payroll/configuration/time-types, 2 for regular pages, 1 for
  //     root documentation pages) present in the label table; the remainder (create/[id]) details that page.
  let key: string | null = null
  let label: string | undefined

  for (const take of [3, 2, 1]) {
    if (segments.length < take) continue

    const candidate = segments.slice(0, take).join('/')

    if (routeLabels[candidate]) {
      key = candidate
      label = routeLabels[candidate]
      break
    }
  }

  if (!key || !label) return null

  const rest = segments.slice(key.split('/').length)

  const detail =
    rest.length === 0
      ? undefined
      : rest.join('/') === 'create'
        ? CREATE_PAGE_LABEL_BY_LOCALE[locale]
        : DETAIL_PAGE_LABEL_BY_LOCALE[locale](rest.join('/'))

  return { key, label, detail, showPanel: key !== 'warehouse/products' }
}

// VI: Nhãn của bốn trang Báo cáo kế toán (F-11…F-14) và các trang Tài liệu người dùng / Tài liệu kỹ thuật /
//     Tài liệu kiến trúc — chỉ dùng cho tiêu đề tab trình duyệt, KHÔNG dùng cho panel lịch sử (các trang này
//     không có panel nên getUserHistoryRouteInfo vẫn trả null với chúng).
// EN: Labels of the four Accounting Report pages (F-11…F-14) and the User / Technical / Architecture documentation pages — for the
//     browser-tab title only, NOT for the history panel (these pages have no panel, so
//     getUserHistoryRouteInfo still returns null for them).
const REPORT_ROUTE_LABELS_BY_LOCALE: Record<UiLocale, Record<string, string>> = {
  vi: {
    'accounting/reports/balance-sheet': 'Bảng cân đối kế toán',
    'accounting/reports/trial-balance': 'Bảng cân đối thử',
    'accounting/reports/general-ledger': 'Sổ cái chung',
    'accounting/reports/income-statement': 'Kết quả kinh doanh',
    'user-documentation': 'Tài liệu người dùng',
    'technical-documentation': 'Tài liệu kỹ thuật',
    'architecture-documentation': 'Tài liệu kiến trúc'
  },
  en: {
    'accounting/reports/balance-sheet': 'Balance Sheet',
    'accounting/reports/trial-balance': 'Trial Balance',
    'accounting/reports/general-ledger': 'General Ledger',
    'accounting/reports/income-statement': 'Income Statement',
    'user-documentation': 'User Documentation',
    'technical-documentation': 'Technical Documentation',
    'architecture-documentation': 'Architecture Documentation'
  },
  fr: {
    'accounting/reports/balance-sheet': 'Bilan comptable',
    'accounting/reports/trial-balance': 'Balance de vérification',
    'accounting/reports/general-ledger': 'Grand livre',
    'accounting/reports/income-statement': "Résultat d'exploitation",
    'user-documentation': 'Documentation utilisateur',
    'technical-documentation': 'Documentation technique',
    'architecture-documentation': 'Documentation d’architecture'
  },
  ar: {
    'accounting/reports/balance-sheet': 'الميزانية العمومية',
    'accounting/reports/trial-balance': 'ميزان المراجعة',
    'accounting/reports/general-ledger': 'دفتر الأستاذ العام',
    'accounting/reports/income-statement': 'قائمة الدخل',
    'user-documentation': 'وثائق المستخدم',
    'technical-documentation': 'الوثائق التقنية',
    'architecture-documentation': 'وثائق المعمارية'
  }
}

// VI: Tên trang chức năng hiện tại để dựng tiêu đề tab trình duyệt ("Txuyen - <tên trang>"): mọi trang trong danh
//     mục F-01…F-36 gồm cả bốn trang báo cáo và Sản phẩm; các trang con (chi tiết/tạo mới) vẫn lấy tên trang gốc.
//     Trả null cho trang ngoài danh mục (template demo, trang chủ…) để giữ nguyên tiêu đề mặc định của layout.
// EN: Current functional page name for building the browser-tab title ("Txuyen - <page name>"): every page in the
//     F-01…F-36 catalog including the four report pages and Product; sub-pages (detail/create) still take the
//     base page name. Returns null outside the catalog (template demos, home…) so the layout's default title stays.
export function getDocumentTitleLabel(pathname: string | null): string | null {
  if (!pathname) return null

  const segments = pathname.split('/').filter(Boolean)
  const locale = localeFromSegments(segments)
  const routeLabels = ROUTE_LABELS_BY_LOCALE[locale]
  const reportLabels = REPORT_ROUTE_LABELS_BY_LOCALE[locale]

  if (segments.length > 0 && (i18n.locales as readonly string[]).includes(segments[0])) {
    segments.shift()
  }

  if (segments.length === 0) return null

  // VI: Thử tiền tố dài nhất trước (3 đoạn cho trang lồng như accounting/reports/balance-sheet,
  //     2 đoạn cho trang thường, 1 đoạn cho trang tài liệu ở root) trong cả hai bảng nhãn.
  // EN: Try the longest prefix first (3 segments for nested pages like accounting/reports/balance-sheet,
  //     2 for regular pages, 1 for root documentation pages) in both label tables.
  for (const take of [3, 2, 1]) {
    if (segments.length < take) continue

    const candidate = segments.slice(0, take).join('/')

    const label = reportLabels[candidate] ?? routeLabels[candidate]

    if (label) return label
  }

  return null
}
