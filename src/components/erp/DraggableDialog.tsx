'use client'

// React Imports
import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// Hook Imports
import { useUiText } from '@/hooks/useUiText'

type DraggableDialogProps = {
  open: boolean
  onClose: () => void
  title: ReactNode
  children: ReactNode

  // VI: Vùng chân cửa sổ (nút Đóng, Lưu…) — không bắt buộc, luôn nằm dưới phần nội dung cuộn.
  // EN: Optional footer area (Close/Save buttons…) pinned below the scrollable content.
  footer?: ReactNode

  // VI: Bề rộng tối đa của cửa sổ (px) — mặc định 620px như một cửa sổ form nhỏ.
  // EN: Maximum window width in px — 620px by default, like a small form window.
  width?: number

  // VI: Chiều cao cố định (px). Không truyền thì cửa sổ cao theo nội dung (tối đa bằng khung nhìn); truyền vào thì
  //     cửa sổ giữ nguyên chiều cao khi nội dung đổi (vd chuyển tab) — phần thừa cuộn bên trong.
  // EN: Fixed height in px. Omit to let the window size to its content (capped to the viewport); provide it to keep
  //     the window at a constant height as content changes (e.g. switching tabs) — overflow scrolls inside.
  height?: number

  // VI: Bật kéo giãn cửa sổ bằng các cạnh/góc (8 núm vô hình ở viền). Mặc định tắt để các cửa sổ cũ giữ nguyên hành vi;
  //     khi bật, bề rộng khởi đầu là `width` không bị kẹp 720px và kích thước tự đặt bị kẹp trong khung nhìn
  //     (tối thiểu 320×240) — mỗi lần mở lại kích thước tự đặt bị bỏ để về mặc định như vị trí kéo.
  // EN: Enable resizing by the edges/corners (8 invisible handles). Off by default so existing windows keep their
  //     behaviour; when on, the initial width is `width` without the 720px cap and user sizes are clamped to the
  //     viewport (minimum 320×240) — reopening resets size to the defaults, like the dragged position.
  resizable?: boolean
}

type DragState = {
  pointerId: number
  offsetX: number
  offsetY: number
}

// VI: Hướng kéo giãn của một núm viền/góc cửa sổ.
// EN: Resize direction of one edge/corner handle.
type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

type ResizeState = {
  pointerId: number
  direction: ResizeDirection
  startX: number
  startY: number
  startWidth: number
  startHeight: number
  startLeft: number
  startTop: number
}

// VI: Kích thước tối thiểu khi kéo giãn cửa sổ (px) để cửa sổ không bị thu đến mức không dùng được.
// EN: Minimum window size while resizing (px) so the window cannot shrink to an unusable size.
const MIN_RESIZE_WIDTH = 320
const MIN_RESIZE_HEIGHT = 240

// VI: Cửa sổ nổi (dialog) kéo-thả được dùng chung toàn dự án ERP:
//     - kéo bằng thanh tiêu đề (giữ chuột/ngón tay trên tiêu đề rồi di chuyển);
//     - luôn bị giới hạn trong khung nhìn trình duyệt, không cho kéo ra ngoài màn hình;
//     - thanh tiêu đề CHỈ MỘT DÒNG, thấp gọn; nội dung mô tả (ngày, tổng giờ…) do cửa sổ tự bố trí trong phần nội dung;
//     - có nút đóng (X) ở góc phải thanh tiêu đề, bấm nền tối/Esc vẫn đóng như dialog MUI thường;
//     - mỗi lần mở lại cửa sổ tự về vị trí giữa màn hình (không nhớ vị trí cũ giữa các lần mở);
//     - khi bật `resizable`: kéo các cạnh/góc để đổi kích thước (kích thước tự đặt cũng bị kẹp trong khung nhìn).
//     Cửa sổ dùng Paper cố định (position: fixed) sau lần kéo đầu tiên, nên toạ độ left/top tính theo viewport.
// EN: Shared draggable floating window (dialog) for the whole ERP project:
//     - drag by the title bar (hold the mouse/finger on the title and move);
//     - always clamped inside the browser viewport, never dragged off-screen;
//     - the title bar is SINGLE-LINE and compact; descriptive content (date, totals…) is laid out by each window itself;
//     - has a close (X) button at the right end of the title bar; backdrop/Esc still close like a normal MUI dialog;
//     - re-centred every time it opens (no position memory between openings);
//     - when `resizable` is on: drag the edges/corners to resize (user sizes are clamped to the viewport too).
//     The paper switches to position: fixed after the first drag, so left/top are viewport coordinates.
const DraggableDialog = ({
  open,
  onClose,
  title,
  children,
  footer,
  width = 620,
  height,
  resizable = false
}: DraggableDialogProps) => {
  const t = useUiText()
  const paperRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const resizeRef = useRef<ResizeState | null>(null)
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)

  // VI: Mỗi lần mở lại cửa sổ, bỏ vị trí/kích thước kéo cũ để nó hiện giữa màn hình như dialog mặc định.
  // EN: On every re-open, drop the old dragged position/size so the window appears centred like a default dialog.
  useEffect(() => {
    if (open) {
      setPosition(null)
      setSize(null)
    }
  }, [open])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // VI: Bấm vào nút trên thanh tiêu đề (nút đóng…) thì không bắt đầu kéo.
    // EN: Clicking a button on the title bar (close button…) must not start a drag.
    if ((event.target as HTMLElement).closest('button')) return

    const paper = paperRef.current

    if (!paper) return

    const rect = paper.getBoundingClientRect()

    setPosition({ left: rect.left, top: rect.top })
    dragRef.current = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    event.preventDefault()
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const paper = paperRef.current

    if (!drag || drag.pointerId !== event.pointerId || !paper) return

    const rect = paper.getBoundingClientRect()
    const maxLeft = Math.max(window.innerWidth - rect.width, 0)
    const maxTop = Math.max(window.innerHeight - rect.height, 0)
    const left = Math.min(Math.max(event.clientX - drag.offsetX, 0), maxLeft)
    const top = Math.min(Math.max(event.clientY - drag.offsetY, 0), maxTop)

    setPosition({ left, top })
  }

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return

    dragRef.current = null

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  // VI: Bắt đầu kéo giãn từ một cạnh/góc: chốt vị trí hiện tại của cửa sổ thành position: fixed (để các hướng
  //     tây/bắc dịch chuyển được left/top) và ghi lại kích thước xuất phát.
  // EN: Start an edge/corner resize: pin the window's current rect as position: fixed (so west/north resize can
  //     move left/top) and record the starting size.
  const startResize = (event: React.PointerEvent<HTMLDivElement>, direction: ResizeDirection) => {
    const paper = paperRef.current

    if (!paper) return

    const rect = paper.getBoundingClientRect()

    setPosition({ left: rect.left, top: rect.top })
    setSize({ width: rect.width, height: rect.height })
    resizeRef.current = {
      pointerId: event.pointerId,
      direction,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: rect.width,
      startHeight: rect.height,
      startLeft: rect.left,
      startTop: rect.top
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    event.preventDefault()
    event.stopPropagation()
  }

  const moveResize = (event: React.PointerEvent<HTMLDivElement>) => {
    const resize = resizeRef.current

    if (!resize || resize.pointerId !== event.pointerId) return

    const margin = 8
    const dx = event.clientX - resize.startX
    const dy = event.clientY - resize.startY
    const { direction, startWidth, startHeight, startLeft, startTop } = resize

    let nextWidth = startWidth
    let nextHeight = startHeight
    let nextLeft = startLeft
    let nextTop = startTop

    // VI: Kẹp kích thước trong khung nhìn (chừa lề 8px): kéo từ đông thì tối đa tới mép phải khung nhìn,
    //     kéo từ tây thì cạnh phải giữ nguyên và left dịch theo phần thu/phóng.
    // EN: Clamp the size to the viewport (8px margin): eastward resize caps at the right viewport edge;
    //     westward resize keeps the right edge fixed and shifts left by the shrink/growth amount.
    if (direction.includes('e')) {
      nextWidth = Math.min(Math.max(startWidth + dx, MIN_RESIZE_WIDTH), Math.max(window.innerWidth - startLeft - margin, MIN_RESIZE_WIDTH))
    }

    if (direction.includes('w')) {
      nextWidth = Math.min(Math.max(startWidth - dx, MIN_RESIZE_WIDTH), Math.max(startLeft + startWidth - margin, MIN_RESIZE_WIDTH))
      nextLeft = startLeft + startWidth - nextWidth
    }

    if (direction.includes('s')) {
      nextHeight = Math.min(Math.max(startHeight + dy, MIN_RESIZE_HEIGHT), Math.max(window.innerHeight - startTop - margin, MIN_RESIZE_HEIGHT))
    }

    if (direction.includes('n')) {
      nextHeight = Math.min(Math.max(startHeight - dy, MIN_RESIZE_HEIGHT), Math.max(startTop + startHeight - margin, MIN_RESIZE_HEIGHT))
      nextTop = startTop + startHeight - nextHeight
    }

    setSize({ width: nextWidth, height: nextHeight })
    setPosition({ left: nextLeft, top: nextTop })
  }

  const endResize = (event: React.PointerEvent<HTMLDivElement>) => {
    if (resizeRef.current?.pointerId !== event.pointerId) return

    resizeRef.current = null

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  // VI: Tám núm kéo giãn vô hình phủ sát các cạnh/góc của cửa sổ (góc 16px, cạnh dày 8px) với con trỏ theo hướng.
  // EN: Eight invisible resize handles hugging the window edges/corners (16px corners, 8px edges) with directional cursors.
  const resizeHandles: { direction: ResizeDirection; sx: Record<string, unknown> }[] = [
    { direction: 'nw', sx: { top: 0, left: 0, width: 16, height: 16, cursor: 'nwse-resize' } },
    { direction: 'ne', sx: { top: 0, right: 0, width: 16, height: 16, cursor: 'nesw-resize' } },
    { direction: 'sw', sx: { bottom: 0, left: 0, width: 16, height: 16, cursor: 'nesw-resize' } },
    { direction: 'se', sx: { bottom: 0, right: 0, width: 16, height: 16, cursor: 'nwse-resize' } },
    { direction: 'n', sx: { top: 0, left: 16, right: 16, height: 8, cursor: 'ns-resize' } },
    { direction: 's', sx: { bottom: 0, left: 16, right: 16, height: 8, cursor: 'ns-resize' } },
    { direction: 'w', sx: { left: 0, top: 16, bottom: 16, width: 8, cursor: 'ew-resize' } },
    { direction: 'e', sx: { right: 0, top: 16, bottom: 16, width: 8, cursor: 'ew-resize' } }
  ]

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      PaperProps={{
        ref: paperRef,
        sx: {
          // VI: width cố định theo tham số nhưng không bao giờ vượt khung nhìn; khi đã kéo thì chuyển sang
          //     position: fixed + left/top theo toạ độ viewport (margin 0 để không bị flex của Dialog căn lại).
          // EN: fixed width from the prop but never wider than the viewport; once dragged it switches to
          //     position: fixed + viewport left/top (margin 0 so the Dialog flex container cannot re-centre it).
          // VI: Bề rộng mặc định theo tham số (cửa sổ cũ kẹp 720px ở sm trở lên; cửa sổ resizable không kẹp để
          //     mở rộng được tới khung nhìn). Khi người dùng đã kéo giãn thì dùng kích thước tự đặt tuyệt đối
          //     (đã kẹp trong khung nhìn lúc kéo nên không cần maxWidth nữa).
          // EN: Default width from the prop (legacy windows capped at 720px from sm up; resizable windows uncapped so
          //     they can grow to the viewport). Once the user resizes, the absolute user size wins (already clamped
          //     to the viewport while dragging, so maxWidth is no longer needed).
          width: size ? size.width : { xs: `calc(100vw - 32px)`, sm: resizable ? width : Math.min(width, 720) },
          maxWidth: size ? 'none' : 'calc(100vw - 32px)',

          // VI: height được truyền thì khóa cứng chiều cao (không vượt khung nhìn) để chuyển tab/nội dung không làm
          //     cửa sổ co giãn; không truyền thì chỉ giới hạn chiều cao tối đa và để cửa sổ cao theo nội dung.
          //     Kích thước tự đặt khi kéo giãn luôn thắng hai trường hợp trên.
          // EN: When height is provided it is locked (never taller than the viewport) so switching tabs/content does
          //     not resize the window; otherwise only the maximum height is capped and the window sizes to content.
          //     A user-resized size always wins over both.
          ...(size
            ? { height: size.height, maxHeight: 'none' }
            : height
              ? { height: `min(${height}px, calc(100vh - 32px))`, maxHeight: 'none' }
              : { maxHeight: 'calc(100vh - 32px)' }),

          // VI: Bỏ margin 32px mặc định của Dialog paper để bề rộng/cao tính theo viewport không cộng thêm lề và
          //     tràn khung; khoảng 16px mỗi bên do Dialog căn giữa tạo ra. Khi kéo, cửa sổ đã position: fixed nên
          //     margin 0 cũng bắt buộc.
          // EN: Drop the Dialog paper's default 32px margin so the viewport-based width/height leaves no extra gap
          //     and never overflows; centering keeps ~16px per side. When dragged the paper is position: fixed, so
          //     zero margin is required anyway.
          m: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',

          // VI: Làm mốc neo cho các núm kéo giãn phủ cạnh khi cửa sổ chưa bị kéo thành position: fixed.
          // EN: Anchor for the edge resize handles while the window is not yet fixed-positioned by a drag.
          position: 'relative',
          ...(position
            ? {
                position: 'fixed',
                left: `${position.left}px`,
                top: `${position.top}px`
              }
            : {})
        }
      }}
    >
      <DialogTitle
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,

          // VI: Thanh tiêu đề thấp, chỉ đủ một dòng như thanh cửa sổ của hệ thống hiện đại; nội dung mô tả
          //     (ngày, tổng giờ…) nằm trong phần nội dung để thanh tiêu đề không bị cao hai dòng.
          // EN: Compact single-line title bar like a modern system window; descriptive content (date, totals…)
          //     lives in the body so the title bar never grows to two lines.
          py: 0.5,
          pl: 2,
          pr: 1,
          minHeight: 40,

          // VI: Thanh tiêu đề là tay nắm kéo: con trỏ grab/grabbing, không chọn chữ khi kéo, chặn cuộn cảm ứng.
          // EN: The title bar is the drag handle: grab/grabbing cursor, no text selection while dragging, touch scrolling blocked.
          cursor: 'grab',
          userSelect: 'none',
          touchAction: 'none'
        }}
      >
        <Typography
          component='div'
          variant='subtitle1'
          sx={{
            flex: 1,
            minWidth: 0,
            fontWeight: 600,
            fontSize: '0.85rem',
            lineHeight: 1.4,

            // VI: Tên dài bị cắt bằng dấu … trên đúng một dòng, không xuống dòng làm thanh tiêu đề cao lên.
            // EN: Long titles truncate with an ellipsis on exactly one line instead of wrapping and growing the bar.
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {title}
        </Typography>
        {/* VI: Nút đóng cửa sổ (không còn icon gợi ý kéo-thả trên thanh tiêu đề).
            EN: Window close button (the drag-hint icon is no longer shown on the title bar). */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25, flexShrink: 0 }}>
          <IconButton size='small' aria-label={t.closeWindow} onClick={onClose} sx={{ p: 0.5 }}>
            <i className='tabler-x' style={{ fontSize: '1.1rem' }} />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent dividers sx={{ overflowY: 'auto', flex: 1, minHeight: 0, minWidth: 0 }}>
        {children}
      </DialogContent>
      {footer && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 2,
            px: 3,
            py: 2,
            borderTop: 1,
            borderColor: 'divider'
          }}
        >
          {footer}
        </Box>
      )}

      {/* VI: Các núm kéo giãn vô hình ở cạnh/góc cửa sổ — chỉ hiện khi bật resizable, không nhận click vào nội dung bên dưới. */}
      {/* EN: Invisible edge/corner resize handles — only when resizable is on; they never forward clicks to content below. */}
      {resizable &&
        resizeHandles.map(handle => (
          <Box
            key={handle.direction}
            onPointerDown={event => startResize(event, handle.direction)}
            onPointerMove={moveResize}
            onPointerUp={endResize}
            onPointerCancel={endResize}
            sx={{ position: 'absolute', zIndex: 5, touchAction: 'none', ...handle.sx }}
          />
        ))}
    </Dialog>
  )
}

export default DraggableDialog
