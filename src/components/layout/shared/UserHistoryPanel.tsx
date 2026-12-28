'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// Next Imports
import { usePathname } from 'next/navigation'

// MUI Imports
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Util Imports
import {
  DEFAULT_PANEL_WIDTH,
  MAX_PANEL_WIDTH,
  MIN_PANEL_WIDTH,
  USER_HISTORY_CHANGED_EVENT,
  USER_HISTORY_PANEL_CHANGED_EVENT,
  clearUserActivity,
  getUserHistoryRouteInfo,
  loadUserActivityEvents,
  loadUserHistoryPanelState,
  saveUserHistoryPanelState
} from '@/utils/userHistory'
import type { UserActivityEvent, UserActivityKind, UserHistoryPanelState } from '@/utils/userHistory'

// VI: Store của panel lịch sử riêng trang Sản phẩm — nút trên navbar khi đang ở trang Sản phẩm sẽ bật/tắt
//     panel Sản phẩm thay vì panel dùng chung.
// EN: The Product pages' own history-panel store — on Product pages the navbar button toggles the Product
//     panel instead of the shared one.
import {
  PRODUCT_HISTORY_PANEL_CHANGED_EVENT,
  loadProductHistoryPanelState,
  saveProductHistoryPanelState
} from '@/views/demo/sanpham/productHistory'

// Hook Imports
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// VI: Icon theo loại hoạt động để panel lịch sử dễ đọc lướt (màu lỗi dùng error, còn lại kế thừa màu chữ phụ) —
//     cùng bảng icon với panel lịch sử trang Sản phẩm.
// EN: Per-kind icons so the history panel scans quickly (errors use the error color, the rest inherit secondary) —
//     the same icon set as the Product history panel.
const KIND_ICONS: Record<UserActivityKind, string> = {
  view: 'tabler-eye',
  search: 'tabler-search',
  filter: 'tabler-filter',
  create: 'tabler-circle-plus',
  save: 'tabler-device-floppy',
  archive: 'tabler-archive',
  tab: 'tabler-layout-list',
  error: 'tabler-alert-triangle'
}

function formatActivityTime(at: number, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(at))
}

// VI: Right panel lịch sử người dùng dùng chung cho các trang chức năng (trừ Báo cáo kế toán và Sản phẩm) —
//     panel THUỘC trang chức năng đang mở: chỉ hiện sự kiện của chính trang đó (lọc theo khóa trang trong
//     userHistory.ts) và mọi điều khiển của panel (kéo độ rộng, X đóng, thùng rác xóa lịch sử) chỉ tác động
//     trạng thái của trang này. Ghi lịch sử đã tắt toàn cục từ 2026-12-25 (logUserActivity là no-op trong
//     userHistory.ts) và panel mặc định đóng ở tất cả các trang; thu hẹp/mở rộng bằng cách kéo
//     đường phân cách nét đứt dọc bên trái panel, đóng hẳn bằng nút X trên header panel (mở lại bằng
//     UserHistoryToggleButton ở góc phải hàng tiêu đề của trang — nút đó cũng chỉ điều khiển panel của trang đang mở).
// EN: Shared right-side user-history panel for the functional pages (except Accounting Reports and Product) —
//     the panel BELONGS to the currently open functional page: it only shows that page's own events (filtered by
//     page key in userHistory.ts) and every panel control (drag width, X close, trash clear) touches only this
//     page's state. History recording is globally off since 2026-12-25 (logUserActivity is a no-op in
//     userHistory.ts) and the panel defaults to closed on every page; resizable by dragging the
//     dashed vertical divider on its left, fully closable via the X button in the panel header (reopen with
//     UserHistoryToggleButton at the top-right of the page title row — that button likewise drives only the
//     open page's panel).
export const UserHistoryPanel = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const pathname = usePathname()
  const routeInfo = getUserHistoryRouteInfo(pathname)
  const pageKey = routeInfo?.key ?? ''
  const [events, setEvents] = useState<UserActivityEvent[]>([])
  const [panelState, setPanelState] = useState<UserHistoryPanelState>({ open: false, width: DEFAULT_PANEL_WIDTH })
  const panelRef = useRef<HTMLDivElement | null>(null)
  const dragWidthRef = useRef<number>(DEFAULT_PANEL_WIDTH)

  // VI: Nạp lại theo khóa trang đang mở mỗi khi chuyển trang (effect chạy lại theo pageKey) — panel không bao
  //     giờ hiển thị sự kiện/trạng thái của trang trước đó.
  // EN: Reload for the open page's key whenever the page changes (the effect re-runs per pageKey) — the panel
  //     never shows the previous page's events or state.
  useEffect(() => {
    if (!pageKey) return

    const reloadEvents = () => setEvents(loadUserActivityEvents(pageKey))
    const reloadPanelState = () => setPanelState(loadUserHistoryPanelState(pageKey))

    reloadEvents()
    reloadPanelState()
    window.addEventListener(USER_HISTORY_CHANGED_EVENT, reloadEvents)
    window.addEventListener(USER_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)

    return () => {
      window.removeEventListener(USER_HISTORY_CHANGED_EVENT, reloadEvents)
      window.removeEventListener(USER_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)
    }
  }, [pageKey])

  const updatePanelState = (next: UserHistoryPanelState) => {
    setPanelState(next)
    saveUserHistoryPanelState(pageKey, next)
  }

  // VI: Kéo đường phân cách nét đứt bên trái panel để chỉnh độ rộng (kẹp trong [MIN, MAX]): độ rộng luôn bằng
  //     khoảng cách từ con trỏ tới mép phải của panel (getBoundingClientRect) nên kéo sang trái luôn rộng thêm,
  //     kéo sang phải hẹp lại, theo đúng vị trí con trỏ; trong lúc kéo chỉ cập nhật state tại chỗ, lưu khi thả chuột.
  // EN: Drag the panel's dashed left divider to resize it (clamped to [MIN, MAX]): the width always equals the
  //     distance from the cursor to the panel's right edge (getBoundingClientRect), so dragging left always
  //     widens and dragging right narrows, tracking the cursor exactly; local state updates while dragging,
  //     persisting to localStorage on pointer-up.
  const handleDragStart = (event: React.PointerEvent) => {
    event.preventDefault()

    const panel = panelRef.current

    if (!panel) return

    const rightEdge = panel.getBoundingClientRect().right

    dragWidthRef.current = panelState.width
    document.body.style.cursor = 'ew-resize'
    document.body.style.userSelect = 'none'

    const onMove = (moveEvent: PointerEvent) => {
      const nextWidth = Math.min(MAX_PANEL_WIDTH, Math.max(MIN_PANEL_WIDTH, rightEdge - moveEvent.clientX))

      dragWidthRef.current = nextWidth
      setPanelState(current => ({ ...current, width: nextWidth }))
    }

    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      saveUserHistoryPanelState(pageKey, { open: true, width: dragWidthRef.current })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  // VI: Panel chỉ render trên trang sở hữu nó; trang khác (kể cả trong lúc chuyển trang) không bao giờ thấy panel này.
  // EN: The panel only renders on its owning page; any other page (including mid-navigation) never sees it.
  if (!routeInfo?.showPanel || !panelState.open) return null

  return (
    <Box
      ref={panelRef}
      sx={{
        position: 'relative',
        width: panelState.width,
        height: '100%',
        minHeight: 0,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper'
      }}
    >
      {/* VI: Đường phân cách duy nhất giữa nội dung chính và panel là nét đứt dọc này — vùng kéo nằm chồng lên
          đường phân cách, con trỏ hiện dạng kéo ngang (ew-resize) khi rê vào. */}
      {/* EN: The only divider between the main content and the panel is this dashed vertical line — the drag
          strip overlays it and the cursor becomes a horizontal-resize (ew-resize) over it. */}
      <Box
        onPointerDown={handleDragStart}
        role='separator'
        aria-orientation='vertical'
        aria-label={t.resizeHistoryPanel}
        sx={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: -5,
          width: 10,
          zIndex: 2,
          cursor: 'ew-resize',
          touchAction: 'none',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            borderLeft: '1px dashed',
            borderColor: 'divider'
          },
          '&:hover': { bgcolor: 'action.hover' }
        }}
      />
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          py: 1.5,
          borderBottom: 1,
          borderColor: 'divider'
        }}
      >
        <i className='tabler-history' />
        <Typography sx={{ flexGrow: 1, fontSize: '0.85rem', fontWeight: 600 }}>{t.historyTitle}</Typography>
        {events.length > 0 && (
          <Tooltip title={t.clearHistory}>
            <IconButton
              size='small'
              onClick={() => clearUserActivity(pageKey)}
              aria-label={t.clearHistory}
              sx={{ width: 28, height: 28 }}
            >
              <i className='tabler-trash' />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip title={t.closeHistoryPanel}>
          <IconButton
            size='small'
            onClick={() => updatePanelState({ open: false, width: panelState.width })}
            aria-label={t.closeHistoryPanel}
            sx={{ width: 28, height: 28 }}
          >
            <i className='tabler-x' />
          </IconButton>
        </Tooltip>
      </Box>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: 2, py: 1 }}>
        {events.length === 0 ? (
          <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', py: 2 }}>
            {t.noHistoryOnPage(routeInfo?.label ?? t.thisPage)}
          </Typography>
        ) : (
          events.map(event => (
            <Box
              key={event.id}
              sx={{ display: 'flex', gap: 1.5, py: 1.25, borderBottom: 1, borderColor: 'divider', alignItems: 'flex-start' }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 28,
                  height: 28,
                  flexShrink: 0,
                  borderRadius: '2px',
                  border: 1,
                  borderColor: 'divider',
                  color: event.kind === 'error' ? 'error.main' : 'text.secondary',
                  fontSize: '0.95rem'
                }}
              >
                <i className={KIND_ICONS[event.kind]} />
              </Box>
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: 500, lineHeight: 1.35 }}>{event.title}</Typography>
                {event.detail && (
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', lineHeight: 1.35 }}>{event.detail}</Typography>
                )}
              </Box>
              <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', whiteSpace: 'nowrap', pt: 0.25 }}>
                {formatActivityTime(event.at, locale)}
              </Typography>
            </Box>
          ))
        )}
      </Box>
    </Box>
  )
}

// VI: Nút bật/tắt panel lịch sử đặt trong từng trang ở góc phải trên cùng hàng tiêu đề (cuối hàng tiêu đề ở danh
//     sách; cụm nút header ở chi tiết) để mở lại panel sau khi đã đóng hẳn bằng nút X trong panel — chỉ ĐIỀU
//     KHIỂN PANEL CỦA TRANG ĐANG MỞ: ở trang Sản phẩm điều khiển panel Sản phẩm (đồng bộ với nút riêng trong
//     trang qua cùng store), ở trang chức năng khác điều khiển panel dùng chung của chính trang đó (trạng thái
//     mở/độ rộng lưu riêng theo từng trang). Các trang đặt nút này đều là trang có panel; nhánh disabled chỉ là
//     lớp chắn an toàn nếu nút bị đặt nhầm lên trang không có panel.
// EN: History-panel toggle placed inside each page at the top-right of its title row (end of the title row on
//     lists; the header button cluster on details) so the panel can be reopened after being fully closed via
//     its X button — it only ever DRIVES THE CURRENTLY OPEN PAGE'S panel: on Product pages it drives the
//     Product panel (kept in sync with the page's own button through the same store); on other functional
//     pages it drives that page's own shared panel (open/width stored per page). Every page placing this button
//     owns a panel; the disabled branch is only a safety net if it is ever mounted on a panel-less page.
// VI: Nút luôn ghim ở góc phải trên cùng của hàng tiêu đề (hàng dùng alignItems 'flex-start'; trang chi tiết có
//     wordmark đặt nút ở cuối hàng wordmark như trang Bút toán) nên đứng đúng một vị trí ở danh sách lẫn chi
//     tiết/tạo mới — không xê dịch khi chuyển qua lại giữa các trang cha/con.
// EN: The button is always pinned to the top-right corner of the title row (rows use alignItems 'flex-start';
//     wordmark details place it at the end of the wordmark row like the journal page), so it sits in exactly the
//     same spot on list and detail/create pages — no shifting when moving between parent and child pages.
export const UserHistoryToggleButton = () => {
  const t = useUiText()
  const pathname = usePathname()
  const routeInfo = getUserHistoryRouteInfo(pathname)

  // VI: Route có info nhưng showPanel=false chỉ có trang Sản phẩm — khi đó nút điều khiển panel Sản phẩm; route
  //     không có info (báo cáo/trang ngoài danh mục) không có panel nào để điều khiển.
  // EN: The only route with info but showPanel=false is Product — there the button drives the Product panel; a
  //     route without info (reports/pages outside the catalog) owns no panel to drive.
  const isProductPage = !!routeInfo && !routeInfo.showPanel
  const pageKey = routeInfo?.showPanel ? routeInfo.key : ''
  const hasOwnPanel = isProductPage || !!pageKey

  const [panelState, setPanelState] = useState<UserHistoryPanelState>({ open: false, width: DEFAULT_PANEL_WIDTH })

  const [productPanelState, setProductPanelState] = useState<UserHistoryPanelState>({
    open: false,
    width: DEFAULT_PANEL_WIDTH
  })

  // VI: Nạp lại trạng thái theo đúng trang đang mở mỗi khi chuyển trang (effect chạy lại theo pageKey).
  // EN: Reload the state of the currently open page whenever it changes (the effect re-runs per pageKey).
  useEffect(() => {
    const reloadPanelState = () => {
      if (pageKey) setPanelState(loadUserHistoryPanelState(pageKey))
    }

    const reloadProductPanelState = () => setProductPanelState(loadProductHistoryPanelState())

    reloadPanelState()
    reloadProductPanelState()
    window.addEventListener(USER_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)
    window.addEventListener(PRODUCT_HISTORY_PANEL_CHANGED_EVENT, reloadProductPanelState)

    return () => {
      window.removeEventListener(USER_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)
      window.removeEventListener(PRODUCT_HISTORY_PANEL_CHANGED_EVENT, reloadProductPanelState)
    }
  }, [pageKey])

  const activePanelState = isProductPage ? productPanelState : panelState

  const label = !hasOwnPanel ? t.historyUnavailable : activePanelState.open ? t.closeHistoryPanel : t.openHistoryPanel

  return (
    <Tooltip title={label}>
      <span>
        <IconButton
          size='small'
          disabled={!hasOwnPanel}
          onClick={() =>
            isProductPage
              ? saveProductHistoryPanelState({ open: !productPanelState.open, width: productPanelState.width })
              : pageKey && saveUserHistoryPanelState(pageKey, { open: !panelState.open, width: panelState.width })
          }
          aria-label={label}
          sx={{
            border: 1,
            borderColor: 'divider',
            width: 32,
            height: 32,
            color: activePanelState.open ? 'primary.main' : undefined
          }}
        >
          <i className='tabler-layout-sidebar-right' />
        </IconButton>
      </span>
    </Tooltip>
  )
}
