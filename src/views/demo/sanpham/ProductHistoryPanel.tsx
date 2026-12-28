'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Util Imports (local)
import {
  DEFAULT_PANEL_WIDTH,
  MAX_PANEL_WIDTH,
  MIN_PANEL_WIDTH,
  PRODUCT_HISTORY_CHANGED_EVENT,
  PRODUCT_HISTORY_PANEL_CHANGED_EVENT,
  clearProductActivity,
  loadProductActivityEvents,
  loadProductHistoryPanelState,
  saveProductHistoryPanelState
} from './productHistory'
import type { ProductActivityEvent, ProductActivityKind, ProductHistoryPanelState } from './productHistory'

// Hook Imports
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// VI: Icon theo loại hoạt động để panel lịch sử dễ đọc lướt (màu lỗi dùng error, còn lại kế thừa màu chữ phụ).
// EN: Per-kind icons so the history panel scans quickly (errors use the error color, the rest inherit secondary).
const KIND_ICONS: Record<ProductActivityKind, string> = {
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

// VI: Right panel lịch sử người dùng trên các trang Sản phẩm: hiện các hoạt động gần nhất ở sessionStorage
//     (xem productHistory.ts), thu hẹp/mở rộng bằng cách kéo đường viền dọc bên trái panel, đóng hẳn bằng nút X
//     trên header panel (mở lại bằng ProductHistoryToggleButton trên thanh công cụ/header của trang).
// EN: Right-side user-history panel for the Product pages: shows the latest activities from sessionStorage (see
//     productHistory.ts), resizable by dragging its left vertical border, fully closable via the X button in the
//     panel header (reopen with ProductHistoryToggleButton on the page toolbar/header).
export const ProductHistoryPanel = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const [events, setEvents] = useState<ProductActivityEvent[]>([])
  const [panelState, setPanelState] = useState<ProductHistoryPanelState>({ open: false, width: DEFAULT_PANEL_WIDTH })
  const panelRef = useRef<HTMLDivElement | null>(null)
  const dragWidthRef = useRef<number>(DEFAULT_PANEL_WIDTH)

  useEffect(() => {
    const reloadEvents = () => setEvents(loadProductActivityEvents())
    const reloadPanelState = () => setPanelState(loadProductHistoryPanelState())

    reloadEvents()
    reloadPanelState()
    window.addEventListener(PRODUCT_HISTORY_CHANGED_EVENT, reloadEvents)
    window.addEventListener(PRODUCT_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)

    return () => {
      window.removeEventListener(PRODUCT_HISTORY_CHANGED_EVENT, reloadEvents)
      window.removeEventListener(PRODUCT_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)
    }
  }, [])

  const updatePanelState = (next: ProductHistoryPanelState) => {
    setPanelState(next)
    saveProductHistoryPanelState(next)
  }

  // VI: Kéo đường viền dọc bên trái panel để chỉnh độ rộng (kẹp trong [MIN, MAX]): độ rộng luôn bằng khoảng
  //     cách từ con trỏ tới mép phải của panel (getBoundingClientRect) nên kéo sang trái luôn rộng thêm, kéo
  //     sang phải hẹp lại, theo đúng vị trí con trỏ; trong lúc kéo chỉ cập nhật state tại chỗ, lưu khi thả chuột.
  // EN: Drag the panel's left vertical border to resize it (clamped to [MIN, MAX]): the width always equals the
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
      saveProductHistoryPanelState({ open: true, width: dragWidthRef.current })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  if (!panelState.open) return null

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
            <IconButton size='small' onClick={clearProductActivity} aria-label={t.clearHistory} sx={{ width: 28, height: 28 }}>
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
            {t.noHistoryOnPage(t.productsPage)}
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

// VI: Nút bật/tắt panel lịch sử đặt trên layout hiện tại của trang (thanh công cụ danh sách / header chi tiết) để
//     mở lại panel sau khi đã đóng hẳn bằng nút X trong panel.
// EN: Toggle button for the history panel placed on the page's current layout (list toolbar / detail header) so
//     the panel can be reopened after being fully closed via its X button.
export const ProductHistoryToggleButton = () => {
  const t = useUiText()
  const [panelState, setPanelState] = useState<ProductHistoryPanelState>({ open: false, width: DEFAULT_PANEL_WIDTH })

  useEffect(() => {
    const reloadPanelState = () => setPanelState(loadProductHistoryPanelState())

    reloadPanelState()
    window.addEventListener(PRODUCT_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)

    return () => {
      window.removeEventListener(PRODUCT_HISTORY_PANEL_CHANGED_EVENT, reloadPanelState)
    }
  }, [])

  const label = panelState.open ? t.closeHistoryPanel : t.openHistoryPanel

  return (
    <Tooltip title={label}>
      <IconButton
        size='small'
        onClick={() => saveProductHistoryPanelState({ open: !panelState.open, width: panelState.width })}
        aria-label={label}
        sx={{
          border: 1,
          borderColor: 'divider',
          width: 32,
          height: 32,
          color: panelState.open ? 'primary.main' : undefined
        }}
      >
        <i className='tabler-layout-sidebar-right' />
      </IconButton>
    </Tooltip>
  )
}
