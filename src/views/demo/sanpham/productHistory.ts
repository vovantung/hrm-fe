// VI: Lịch sử hoạt động của người dùng trên các trang Sản phẩm (danh sách/chi tiết/tạo mới), lưu ở sessionStorage
//     nên xuyên suốt khi qua lại giữa các trang Sản phẩm trong cùng một phiên trình duyệt, tự hết khi đóng tab.
//     Panel và nút toggle đồng bộ qua window event nội bộ; trạng thái mở/độ rộng panel lưu ở localStorage.
// EN: The user's activity history on the Product pages (list/detail/create), kept in sessionStorage so it survives
//     moving between Product pages within the same browser session and disappears when the tab closes. The panel
//     and its toggle button stay in sync through internal window events; open/width persist in localStorage.

export type ProductActivityKind = 'view' | 'search' | 'filter' | 'create' | 'save' | 'archive' | 'tab' | 'error'

export type ProductActivityEvent = {
  id: string
  at: number
  kind: ProductActivityKind
  title: string
  detail?: string
}

export type ProductHistoryPanelState = {
  open: boolean
  width: number
}

const EVENTS_STORAGE_KEY = 'txu-product-history-events-v1'
const PANEL_STORAGE_KEY = 'txu-product-history-panel-v1'

// VI: Đã ngừng ghi lịch sử trên mọi trang theo yêu cầu người dùng (2026-12-25) — logProductActivity là no-op
//     khi cờ này tắt; bật lại thành true để ghi tiếp mà không phải sửa các điểm gọi.
// EN: History recording is stopped on every page per user request (2026-12-25) — logProductActivity is a no-op
//     while this flag is off; flip it back to true to resume recording without touching call sites.
const HISTORY_RECORDING_ENABLED = false

export const PRODUCT_HISTORY_CHANGED_EVENT = 'txu-product-history-changed'
export const PRODUCT_HISTORY_PANEL_CHANGED_EVENT = 'txu-product-history-panel-changed'

const MAX_EVENTS = 100
const DEDUPE_WINDOW_MS = 3000

export const DEFAULT_PANEL_WIDTH = 320
export const MIN_PANEL_WIDTH = 240
export const MAX_PANEL_WIDTH = 640

export function loadProductActivityEvents(): ProductActivityEvent[] {
  try {
    const raw = window.sessionStorage.getItem(EVENTS_STORAGE_KEY)

    if (!raw) return []

    const parsed = JSON.parse(raw) as ProductActivityEvent[]

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveProductActivityEvents(events: ProductActivityEvent[]) {
  try {
    window.sessionStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events))
  } catch {
    // VI: sessionStorage không dùng được (chế độ riêng tư/quota) — lịch sử chỉ tồn tại trong bộ nhớ của phiên này.
    // EN: sessionStorage unavailable (private mode/quota) — history then lives only in this session's memory.
  }

  window.dispatchEvent(new Event(PRODUCT_HISTORY_CHANGED_EVENT))
}

// VI: Ghi một hoạt động mới lên đầu danh sách; bỏ qua sự kiện trùng ngay trước đó (chống double-mount của
//     StrictMode và các lần log lặp lại trong vài giây). Ghi bị tắt toàn cục bởi HISTORY_RECORDING_ENABLED
//     (ngừng ghi lịch sử ở tất cả các trang, gồm cả Sản phẩm) — hàm vẫn giữ nguyên chữ ký để các điểm gọi
//     không phải thay đổi.
// EN: Prepend a new activity; skip an identical event repeated right before it (guards StrictMode double-mounts
//     and repeated logs within a few seconds). Recording is globally disabled by HISTORY_RECORDING_ENABLED
//     (history recording stopped on every page, Product included) — the signature stays unchanged so call
//     sites need no changes.
export function logProductActivity(kind: ProductActivityKind, title: string, detail?: string) {
  if (!HISTORY_RECORDING_ENABLED) return

  const events = loadProductActivityEvents()
  const now = Date.now()
  const last = events[0]

  if (last && last.kind === kind && last.title === title && last.detail === detail && now - last.at < DEDUPE_WINDOW_MS) {
    return
  }

  const event: ProductActivityEvent = {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    at: now,
    kind,
    title,
    detail
  }

  saveProductActivityEvents([event, ...events].slice(0, MAX_EVENTS))
}

export function clearProductActivity() {
  try {
    window.sessionStorage.removeItem(EVENTS_STORAGE_KEY)
  } catch {
    // VI: Bỏ qua lỗi lưu trữ — vẫn phát sự kiện để panel xóa khỏi giao diện.
    // EN: Ignore storage errors — still dispatch so the panel clears from the UI.
  }

  window.dispatchEvent(new Event(PRODUCT_HISTORY_CHANGED_EVENT))
}

// VI: Mặc định đóng (theo yêu cầu người dùng 2026-12-25 panel mặc định đóng ở tất cả các trang); trạng thái
//     mở/tắt do người dùng tự bấm sau đó vẫn lưu ở localStorage như trước.
// EN: Closed by default (per the 2026-12-25 user request the panel defaults to closed on every page); open/
//     close choices the user toggles afterwards still persist in localStorage as before.
export function loadProductHistoryPanelState(): ProductHistoryPanelState {
  try {
    const raw = window.localStorage.getItem(PANEL_STORAGE_KEY)

    if (!raw) return { open: false, width: DEFAULT_PANEL_WIDTH }

    const parsed = JSON.parse(raw) as Partial<ProductHistoryPanelState>

    return {
      open: parsed.open ?? false,
      width: Math.min(MAX_PANEL_WIDTH, Math.max(MIN_PANEL_WIDTH, parsed.width ?? DEFAULT_PANEL_WIDTH))
    }
  } catch {
    return { open: false, width: DEFAULT_PANEL_WIDTH }
  }
}

export function saveProductHistoryPanelState(state: ProductHistoryPanelState) {
  try {
    window.localStorage.setItem(PANEL_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // VI: Bỏ qua lỗi lưu trữ — panel vẫn hoạt động trong phiên hiện tại.
    // EN: Ignore storage errors — the panel keeps working for this session.
  }

  window.dispatchEvent(new Event(PRODUCT_HISTORY_PANEL_CHANGED_EVENT))
}
