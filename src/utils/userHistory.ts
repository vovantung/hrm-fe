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
//     sự kiện áp cho toàn bộ kho (mọi trang cộng lại).
// EN: Prepend a new activity under the producing page's key; skip an identical event repeated right before it
//     within the same page (guards StrictMode double-mounts and repeated logs within a few seconds). The
//     100-event cap applies to the whole store (all pages combined).
export function logUserActivity(kind: UserActivityKind, title: string, detail: string | undefined, pageKey: string) {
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

// VI: Trạng thái mở/độ rộng panel của đúng một trang (mặc định: mở, rộng 320px).
// EN: One page's own panel open/width state (default: open, 320px wide).
export function loadUserHistoryPanelState(pageKey: string): UserHistoryPanelState {
  try {
    const stored = loadAllPanelStates()[pageKey]

    return {
      open: stored?.open ?? true,
      width: Math.min(MAX_PANEL_WIDTH, Math.max(MIN_PANEL_WIDTH, stored?.width ?? DEFAULT_PANEL_WIDTH))
    }
  } catch {
    return { open: true, width: DEFAULT_PANEL_WIDTH }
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

  // VI: Khóa trang chức năng ("<nhóm>/<slug>"; riêng Sổ nhật ký là "accounting") — dùng để tách lịch sử và
  //     trạng thái panel theo từng trang.
  // EN: Functional page key ("<group>/<slug>"; Journals alone is "accounting") — separates history and panel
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

// VI: Nhãn tiếng Việt của từng trang chức năng theo khóa "<nhóm>/<slug>" sau tiền tố ngôn ngữ — khớp danh mục
//     F-01…F-36 trong FE_FUNCTIONAL_SPEC mục A.3 (bốn trang báo cáo F-11…F-14 cố ý không có trong bảng này).
// EN: Vietnamese labels per functional page keyed by "<group>/<slug>" after the locale prefix — matching the
//     F-01…F-36 catalog in FE_FUNCTIONAL_SPEC section A.3 (the four report pages F-11…F-14 are deliberately absent).
const ROUTE_LABELS: Record<string, string> = {
  'accounting/entries': 'Bút toán',
  'accounting/customer-payments': 'Chứng từ thanh toán',
  'accounting/reconcile': 'Đối soát',
  'accounting/customer-invoices': 'Hoá đơn bán hàng',
  'accounting/vendor-bills': 'Hoá đơn mua hàng',
  'accounting/taikhoan': 'Hệ thống tài khoản',
  'accounting/tiente': 'Hệ thống tiền tệ',
  'accounting/thue': 'Hệ thống thuế',
  'hr/employees': 'Nhân viên',
  'hr/chamcong': 'Chấm công',
  'hr/leaves': 'Ngày nghỉ',
  'hr/time-off': 'Tổng quan ngày nghỉ',
  'hr/leave-allocations': 'Phân bổ ngày nghỉ',
  'hr/time-types': 'Loại thời gian',
  'hr/working-schedules': 'Lịch làm việc',
  'hr/payroll-structures': 'Cấu trúc lương',
  'hr/salary-rules': 'Quy tắc lương',
  'hr/salary-rule-categories': 'Nhóm quy tắc lương',
  'hr/employee-types': 'Loại nhân viên',
  'hr/job-positions': 'Vị trí công việc',
  'hr/departments': 'Phòng ban',
  'hr/payslips': 'Phiếu lương',
  'demo/danhmuc': 'Danh mục',
  'demo/sanpham': 'Sản phẩm',
  'demo/receipts': 'Phiếu nhập kho',
  'demo/deliveries': 'Giao hàng',
  'demo/yeucaubaogia': 'Yêu cầu báo giá',
  'demo/baogia': 'Báo giá',
  'demo/chaykiemthu': 'Chạy kiểm thử'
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

  if (segments.length > 0 && ['en', 'fr', 'ar'].includes(segments[0])) {
    segments.shift()
  }

  if (segments.length === 0) return null

  // VI: Sổ nhật ký nằm thẳng ở gốc /accounting (danh sách) và /accounting/[id] (chi tiết bút toán).
  // EN: Journals lives right at the /accounting root (list) and /accounting/[id] (entry detail).
  if (segments[0] === 'accounting' && segments.length === 1) {
    return { key: 'accounting', label: 'Sổ nhật ký', showPanel: true }
  }

  if (segments[0] === 'accounting' && segments.length === 2 && !ROUTE_LABELS[`accounting/${segments[1]}`]) {
    return {
      key: 'accounting',
      label: 'Sổ nhật ký',
      detail: segments[1] === 'create' ? 'Trang tạo mới' : `Chi tiết #${segments[1]}`,
      showPanel: true
    }
  }

  const key = `${segments[0]}/${segments[1] ?? ''}`
  const label = ROUTE_LABELS[key]

  if (!label) return null

  const rest = segments.slice(2)

  const detail =
    rest.length === 0 ? undefined : rest.join('/') === 'create' ? 'Trang tạo mới' : `Chi tiết #${rest.join('/')}`

  return { key, label, detail, showPanel: key !== 'demo/sanpham' }
}

// VI: Nhãn của bốn trang Báo cáo kế toán (F-11…F-14) và trang Tài liệu hướng dẫn sử dụng — chỉ dùng cho tiêu
//     đề tab trình duyệt, KHÔNG dùng cho panel lịch sử (các trang này không có panel nên
//     getUserHistoryRouteInfo vẫn trả null với chúng).
// EN: Labels of the four Accounting Report pages (F-11…F-14) and the User Guide documentation page — for the
//     browser-tab title only, NOT for the history panel (these pages have no panel, so
//     getUserHistoryRouteInfo still returns null for them).
const REPORT_ROUTE_LABELS: Record<string, string> = {
  'demo/baocaocandoi': 'Bảng cân đối kế toán',
  'demo/bangcandoithu': 'Bảng cân đối thử',
  'demo/socai': 'Sổ cái chung',
  'demo/ketquakinhdoanh': 'Kết quả kinh doanh',
  'demo/tailieu': 'Hướng dẫn sử dụng'
}

// VI: Tên trang chức năng hiện tại để dựng tiêu đề tab trình duyệt ("Txuq - <tên trang>"): mọi trang trong danh
//     mục F-01…F-36 gồm cả bốn trang báo cáo và Sản phẩm; các trang con (chi tiết/tạo mới) vẫn lấy tên trang gốc.
//     Trả null cho trang ngoài danh mục (template demo, trang chủ…) để giữ nguyên tiêu đề mặc định của layout.
// EN: Current functional page name for building the browser-tab title ("Txuq - <page name>"): every page in the
//     F-01…F-36 catalog including the four report pages and Product; sub-pages (detail/create) still take the
//     base page name. Returns null outside the catalog (template demos, home…) so the layout's default title stays.
export function getDocumentTitleLabel(pathname: string | null): string | null {
  if (!pathname) return null

  const segments = pathname.split('/').filter(Boolean)

  if (segments.length > 0 && ['en', 'fr', 'ar'].includes(segments[0])) {
    segments.shift()
  }

  if (segments.length === 0) return null

  // VI: Sổ nhật ký ở gốc /accounting và chi tiết /accounting/[id] dùng chung tên trang.
  // EN: Journals at the /accounting root and its /accounting/[id] detail share the page name.
  if (segments[0] === 'accounting' && segments.length === 1) return 'Sổ nhật ký'

  const key = `${segments[0]}/${segments[1] ?? ''}`

  if (segments[0] === 'accounting' && segments.length === 2 && !ROUTE_LABELS[key] && !REPORT_ROUTE_LABELS[key]) {
    return 'Sổ nhật ký'
  }

  return REPORT_ROUTE_LABELS[key] ?? ROUTE_LABELS[key] ?? null
}
