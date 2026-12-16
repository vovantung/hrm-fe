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
}

type DragState = {
  pointerId: number
  offsetX: number
  offsetY: number
}

// VI: Cửa sổ nổi (dialog) kéo-thả được dùng chung toàn dự án ERP:
//     - kéo bằng thanh tiêu đề (giữ chuột/ngón tay trên tiêu đề rồi di chuyển);
//     - luôn bị giới hạn trong khung nhìn trình duyệt, không cho kéo ra ngoài màn hình;
//     - thanh tiêu đề CHỈ MỘT DÒNG, thấp gọn; nội dung mô tả (ngày, tổng giờ…) do cửa sổ tự bố trí trong phần nội dung;
//     - có nút đóng (X) ở góc phải thanh tiêu đề, bấm nền tối/Esc vẫn đóng như dialog MUI thường;
//     - mỗi lần mở lại cửa sổ tự về vị trí giữa màn hình (không nhớ vị trí cũ giữa các lần mở).
//     Cửa sổ dùng Paper cố định (position: fixed) sau lần kéo đầu tiên, nên toạ độ left/top tính theo viewport.
// EN: Shared draggable floating window (dialog) for the whole ERP project:
//     - drag by the title bar (hold the mouse/finger on the title and move);
//     - always clamped inside the browser viewport, never dragged off-screen;
//     - the title bar is SINGLE-LINE and compact; descriptive content (date, totals…) is laid out by each window itself;
//     - has a close (X) button at the right end of the title bar; backdrop/Esc still close like a normal MUI dialog;
//     - re-centred every time it opens (no position memory between openings).
//     The paper switches to position: fixed after the first drag, so left/top are viewport coordinates.
const DraggableDialog = ({ open, onClose, title, children, footer, width = 620, height }: DraggableDialogProps) => {
  const paperRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)

  // VI: Mỗi lần mở lại cửa sổ, bỏ vị trí kéo cũ để nó hiện giữa màn hình như dialog mặc định.
  // EN: On every re-open, drop the old dragged position so the window appears centred like a default dialog.
  useEffect(() => {
    if (open) {
      setPosition(null)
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
          width: { xs: `calc(100vw - 32px)`, sm: Math.min(width, 720) },
          maxWidth: 'calc(100vw - 32px)',

          // VI: height được truyền thì khóa cứng chiều cao (không vượt khung nhìn) để chuyển tab/nội dung không làm
          //     cửa sổ co giãn; không truyền thì chỉ giới hạn chiều cao tối đa và để cửa sổ cao theo nội dung.
          // EN: When height is provided it is locked (never taller than the viewport) so switching tabs/content does
          //     not resize the window; otherwise only the maximum height is capped and the window sizes to content.
          ...(height
            ? { height: `min(${height}px, calc(100vh - 32px))` }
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
          <IconButton size='small' aria-label='Đóng cửa sổ' onClick={onClose} sx={{ p: 0.5 }}>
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
    </Dialog>
  )
}

export default DraggableDialog
