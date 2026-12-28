'use client'

// React Imports
import { useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import Popover from '@mui/material/Popover'
import TableCell from '@mui/material/TableCell'
import type { TableCellProps } from '@mui/material/TableCell'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import type { CSSObject, SxProps, Theme } from '@mui/material/styles'

// Hook Imports
import { useUiText } from '@/hooks/useUiText'

export type ColumnVisibilityOptionType = {

  // VI: Khóa cột dùng khi gọi isColumnVisible/toggleColumnVisible và khi bọc ô của cột trong điều kiện hiển thị.
  // EN: Column key used with isColumnVisible/toggleColumnVisible and to guard the column's cells.
  key: string

  // VI: Nhãn cột hiện trong popover chọn cột (đúng văn bản trên hàng tiêu đề bảng).
  // EN: Column label shown in the picker popover (the exact table header text).
  label: string
}

// VI: Trạng thái ẩn/hiện cột dùng chung cho mọi bảng chức năng: cột bị ẩn chỉ không render ô, dữ liệu của cột
//     đó trong state vẫn nguyên vẹn (không ảnh hưởng lưu/xử lý); lựa chọn chỉ sống trong phiên trang hiện tại,
//     không lưu xuống localStorage. Mọi cột mặc định hiện; cột khóa (vd STT/Tài khoản) không đưa vào options mà
//     đưa vào lockedOptions để chỉ hiện dạng đã tick và không tắt được.
// EN: Shared column show/hide state for every functional table: a hidden column simply does not render its cells —
//     its data in state stays intact (saving/processing unaffected); choices live only for the current page
//     session and are never persisted. All columns show by default; locked columns (e.g. STT/Account) are not
//     passed as options, only as lockedOptions to render ticked and non-toggleable.
export const useColumnVisibility = () => {
  const [hiddenColumnKeys, setHiddenColumnKeys] = useState<Record<string, boolean>>({})

  const isColumnVisible = (key: string) => !hiddenColumnKeys[key]

  const toggleColumnVisible = (key: string, visible: boolean) => {
    setHiddenColumnKeys(prev => ({ ...prev, [key]: !visible }))
  }

  return { isColumnVisible, toggleColumnVisible }
}

// VI: Ô tiêu đề chứa nút "Chọn cột hiển thị" đặt cuối hàng tiêu đề bảng (cùng cách trình bày như tab Hạng mục bút
//     toán trước đây): mở popover checkbox gồm các cột khóa (đã tick, không tắt được) rồi tới các cột bật/tắt được.
//     Popover không có dòng mô tả. Ô bảng ở thân bảng cần thêm một ô trống khớp cột này ở cuối mỗi hàng. Cột này
//     CỐ ĐỊNH 48px ở mọi bảng (nút 32px + đệm trái ô 16px) và không resize được — cột này chỉ để bật/tắt hiển thị
//     cột, thân cột không chứa nội dung/mô tả/icon; ô không có đệm phải (`paddingRight: 0`) nên nút canh phải sát
//     mép phải của bảng — cách lề ngoài đúng bằng các nút ở layout chính của trang (cùng mép phải vùng nội dung Card).
// EN: Header cell holding the "Choose displayed columns" button at the end of the table header row (the same
//     presentation the Journal Items tab had before): it opens a checkbox popover with the locked columns
//     (ticked, non-toggleable) followed by the toggleable ones. The popover has no description line. Body rows
//     need a trailing empty cell matching this column. This column is FIXED at 48px on every table (32px button +
//     16px cell left padding) and never resizes — it exists only to toggle column visibility, its body cells hold
//     no content/description/icons; the cell has no right padding (`paddingRight: 0`), so the button sits flush
//     against the table's right edge — the same distance from the outer edge as the page's main-layout buttons.
type ColumnVisibilityPickerCellProps = {
  options: readonly ColumnVisibilityOptionType[]
  lockedOptions?: readonly ColumnVisibilityOptionType[]
  isColumnVisible: (key: string) => boolean
  onToggleColumnVisible: (key: string, visible: boolean) => void

  // VI: Style chữ thuần (font chữ/cỡ) áp vào Typography + nhãn checkbox trong popover qua selector lồng nhau —
  //     phải là object thường vì selector lồng trong sx không nhận mảng/callback như sx ở gốc.
  // EN: Plain text style (font family/size) applied to the popover's Typography + checkbox labels via a nested
  //     selector — must be a plain object because nested sx selectors do not accept arrays/callbacks like root sx.
  popoverTextSx?: CSSObject
}

export const ColumnVisibilityPickerCell = ({
  options,
  lockedOptions = [],
  isColumnVisible,
  onToggleColumnVisible,
  popoverTextSx
}: ColumnVisibilityPickerCellProps) => {
  const t = useUiText()
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  return (
    <TableCell align='right' sx={{ width: 48, paddingRight: 0 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Tooltip title={t.chooseColumns}>
          <IconButton
            size='small'
            aria-label={t.chooseColumns}
            aria-haspopup='true'
            aria-expanded={anchorEl ? true : undefined}
            onClick={event => setAnchorEl(event.currentTarget)}
            sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
          >
            <i className='tabler-layout-columns' />
          </IconButton>
        </Tooltip>
      </Box>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        transitionDuration={0}
        sx={popoverTextSx ? { '& .MuiTypography-root, & .MuiFormControlLabel-label': popoverTextSx } : undefined}
      >
        <Box sx={{ p: 2, minWidth: 220 }}>
          <Typography variant='subtitle2' sx={{ mb: 1 }}>
            {t.displayedColumns}
          </Typography>
          {lockedOptions.map(option => (
            <Box key={option.key}>
              <FormControlLabel control={<Checkbox checked disabled size='small' />} label={option.label} />
            </Box>
          ))}
          {options.map(option => (
            <Box key={option.key}>
              <FormControlLabel
                control={
                  <Checkbox
                    size='small'
                    checked={isColumnVisible(option.key)}
                    onChange={event => onToggleColumnVisible(option.key, event.target.checked)}
                  />
                }
                label={option.label}
              />
            </Box>
          ))}
        </Box>
      </Popover>
    </TableCell>
  )
}

// VI: Kẹp bề rộng cột khi kéo trong [40, 900]px (đo theo bề rộng thật của ô tiêu đề lúc bắt đầu kéo).
// EN: Clamp column widths while dragging to [40, 900]px (measured from the header cells' real widths at drag start).
const MIN_COLUMN_WIDTH = 40
const MAX_COLUMN_WIDTH = 900

// VI: Độ rộng cột kéo-được dùng chung (đang dùng cho các bảng ở trang Bút toán): kéo mép phải ô tiêu đề để chỉnh
//     độ rộng, tổng bề rộng các cột đang hiện giữ nguyên — cột khác co/giãn tỷ lệ theo phần chênh (như kéo đường
//     phân cách panel lịch sử: phần này rộng thêm thì phần còn lại hẹp lại). Bề rộng lưu theo khóa cột trong
//     localStorage khi thả chuột (như panel lịch sử); cột đang ẩn giữ bề rộng đã lưu, hiện lại thì dùng tiếp.
//     Giá trị lưu chỉ là tỷ trọng: colgroup luôn chia theo tỷ lệ phần trăm của các cột đang render nên bảng luôn
//     vừa khung ở mọi độ rộng cửa sổ. Cột thuộc fixedColumnKeys (vd STT) giữ độ rộng trong defaults: không kéo
//     trực tiếp được, không tham gia phần bù khi kéo cột khác và không đọc giá trị đã lưu trong localStorage
//     (để đổi defaults trong code có hiệu lực ngay) — chỉ được đo bề rộng thật lúc bắt đầu kéo làm mốc để tỷ lệ
//     phần trăm của nó không nhảy.
// EN: Shared resizable column widths (used by the Journal Entry page tables): drag a header cell's right edge to
//     resize it while the visible columns' total width stays constant — the other columns shrink/grow
//     proportionally by the difference (like dragging the history panel divider: one side widens, the rest
//     narrows). Widths persist per column key in localStorage on pointer-up (like the history panel); hidden
//     columns keep their stored width and reuse it when shown again. Stored values are only weights: the
//     colgroup always splits by percentage of the rendered columns, so the table always fits the frame at any
//     window width. Columns in fixedColumnKeys (e.g. STT) keep their width from defaults: they cannot be dragged
//     directly, take no part in the compensation when another column is dragged and ignore any value stored in
//     localStorage (so changing defaults in code takes effect immediately) — they are only measured at drag
//     start as a baseline so their percentage does not jump.
export const useResizableColumnWidths = (
  storageKey: string,
  defaults: Record<string, number>,
  fixedColumnKeys: readonly string[] = []
) => {
  const [widths, setWidths] = useState<Record<string, number>>(() => {
    const merged = { ...defaults }

    try {
      const raw = typeof window === 'undefined' ? null : window.localStorage.getItem(storageKey)

      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>

        Object.keys(defaults).forEach(key => {
          // VI: Cột cố định luôn dùng giá trị trong defaults, bỏ qua giá trị đã lưu từ các lần kéo trước.
          // EN: Fixed columns always use their defaults value, ignoring values stored from earlier drags.
          if (fixedColumnKeys.includes(key)) return

          const value = parsed[key]

          if (typeof value === 'number' && Number.isFinite(value) && value > 0) merged[key] = value
        })
      }
    } catch {
      // VI: Không đọc được bộ nhớ cục bộ (bị chặn/chế độ ẩn danh) thì giữ bề rộng mặc định.
      // EN: Local storage unavailable (blocked/private mode) — keep the default widths.
    }

    return merged
  })

  const getColumnWidth = (key: string) => widths[key] ?? defaults[key] ?? 120

  const getColumnPercent = (key: string, renderedKeys: string[]) => {
    const total = renderedKeys.reduce((sum, k) => sum + (widths[k] ?? defaults[k] ?? 0), 0)

    return total > 0 ? ((widths[key] ?? defaults[key] ?? 120) / total) * 100 : 0
  }

  // VI: colgroup theo tỷ lệ phần trăm cho các cột đang render (gồm cả cột cố định không kéo được như ô nút
  //     chọn cột, truyền khóa của chúng trong renderedKeys với bề rộng mặc định trong defaults).
  // EN: Percentage-based colgroup for the rendered columns (including fixed non-resizable columns such as the
  //     column-picker cell, whose keys go into renderedKeys with their default widths in defaults).
  const colGroup = (renderedKeys: string[]) => (
    <colgroup>
      {renderedKeys.map(key => (
        <col key={key} style={{ width: `${getColumnPercent(key, renderedKeys)}%` }} />
      ))}
    </colgroup>
  )

  // VI: Bắt đầu kéo từ mép phải ô tiêu đề của cột columnKey: đo bề rộng thật của mọi ô tiêu đề đang hiện
  //     (data-txu-col) làm mốc, trong lúc kéo chỉ cập nhật state tại chỗ (con trỏ đi theo chuột, cột đích cộng
  //     phần chênh, các cột còn lại chia phần bù theo tỷ lệ bề rộng hiện tại), thả chuột mới lưu xuống localStorage.
  // EN: Start dragging from columnKey's right header edge: measure the real widths of all visible header cells
  //     (data-txu-col) as the baseline, update local state only while dragging (cursor-tracked, the target column
  //     takes the delta, the others split the compensation proportionally to their current widths), and persist
  //     to localStorage on pointer-up.
  const startColumnResize = (event: ReactPointerEvent, columnKey: string, visibleKeys: string[]) => {
    // VI: Cột cố định (fixedColumnKeys) không kéo độ rộng trực tiếp được.
    // EN: Fixed columns (fixedColumnKeys) cannot be resized by dragging.
    if (fixedColumnKeys.includes(columnKey)) return

    event.preventDefault()
    event.stopPropagation()

    const table = event.currentTarget?.closest('table')

    if (!table) return

    const startX = event.clientX
    const startWidths = { ...widths }

    table.querySelectorAll<HTMLElement>('[data-txu-col]').forEach(cell => {
      const key = cell.dataset.txuCol

      if (key && visibleKeys.includes(key) && cell.offsetWidth > 0) startWidths[key] = cell.offsetWidth
    })

    const draggedStart = startWidths[columnKey] ?? defaults[columnKey] ?? 120

    // VI: Cột cố định chỉ làm mốc (đo ở trên) và giữ bề rộng trong suốt lần kéo; phần bù chỉ chia cho các cột
    //     còn lại không cố định.
    // EN: Fixed columns are only a baseline (measured above) and keep their width throughout the drag; the
    //     compensation is split only among the remaining non-fixed columns.
    const fixedKeys = visibleKeys.filter(key => fixedColumnKeys.includes(key))
    const fixedSum = fixedKeys.reduce((sum, key) => sum + (startWidths[key] ?? defaults[key] ?? 120), 0)
    const otherKeys = visibleKeys.filter(key => key !== columnKey && !fixedColumnKeys.includes(key))
    const othersStartSum = otherKeys.reduce((sum, key) => sum + (startWidths[key] ?? defaults[key] ?? 120), 0)
    const total = draggedStart + othersStartSum + fixedSum

    document.body.style.cursor = 'ew-resize'
    document.body.style.userSelect = 'none'

    let latestWidths = { ...startWidths }

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const maxDragged = Math.max(MIN_COLUMN_WIDTH, total - fixedSum - otherKeys.length * MIN_COLUMN_WIDTH)

      const dragged = Math.min(
        Math.max(draggedStart + (moveEvent.clientX - startX), MIN_COLUMN_WIDTH),
        maxDragged,
        MAX_COLUMN_WIDTH
      )

      const othersSum = Math.max(0, total - dragged - fixedSum)
      const scale = othersStartSum > 0 ? othersSum / othersStartSum : 1

      latestWidths = { ...startWidths, [columnKey]: dragged }
      otherKeys.forEach(key => {
        latestWidths[key] = Math.max(MIN_COLUMN_WIDTH, (startWidths[key] ?? defaults[key] ?? 120) * scale)
      })
      setWidths(latestWidths)
    }

    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(latestWidths))
      } catch {
        // VI: Không lưu được (bị chặn/chế độ ẩn danh) — bề rộng vẫn áp trong phiên trang hiện tại.
        // EN: Persistence unavailable (blocked/private mode) — widths still apply for this page session.
      }
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return { widths, getColumnWidth, getColumnPercent, colGroup, startColumnResize }
}

type ResizableTableCellProps = TableCellProps & {
  columnKey: string
  onResizePointerDown?: (event: ReactPointerEvent<HTMLDivElement>, columnKey: string) => void
  resizeAriaLabel?: string

  // VI: Ẩn đường kéo độ rộng ở mép phải ô này (vd cột đứng ngay trước cột chọn-cột cuối bảng) — cột vẫn tham gia
  //     colgroup và compensation khi kéo các cột khác, chỉ không tự kéo trực tiếp được.
  // EN: Hide the resize divider on this cell's right edge (e.g. the column right before the trailing
  //     column-picker column) — the column still takes part in the colgroup and compensation when other
  //     columns are dragged, it just cannot be dragged directly.
  hideResizeHandle?: boolean
}

// VI: Ô tiêu đề kéo-độ-rộng được: dải kéo 10px chồng lên mép phải ô (đường nét đứt dọc đúng mép cột, con trỏ
//     ew-resize khi rê vào — cùng cách trình bày đường phân cách của panel lịch sử dùng chung). Ô mang thuộc
//     tính data-txu-col=columnKey để hook đo bề rộng thật của các cột ở lần kéo đầu tiên.
// EN: Resizable header cell: a 10px drag strip overlays the cell's right edge (a dashed vertical line exactly on
//     the column border, ew-resize cursor on hover — the same presentation as the shared history panel's
//     divider). The cell carries data-txu-col=columnKey so the hook can measure the columns' real widths.
export const ResizableTableCell = ({
  columnKey,
  onResizePointerDown,
  resizeAriaLabel,
  hideResizeHandle,
  children,
  sx,
  ...rest
}: ResizableTableCellProps) => {
  const t = useUiText()

  return (
    <TableCell data-txu-col={columnKey} sx={[{ position: 'relative' }, sx] as SxProps<Theme>} {...rest}>
      {children}
      {onResizePointerDown && !hideResizeHandle && (
        <Box
          onPointerDown={event => onResizePointerDown(event, columnKey)}
          role='separator'
          aria-orientation='vertical'
          aria-label={resizeAriaLabel ?? t.resizeColumnWidth}
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: 10,
            zIndex: 2,
            cursor: 'ew-resize',
            touchAction: 'none',
            userSelect: 'none',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              bottom: 0,
              right: 0,
              borderRight: '1px dashed',
              borderColor: 'divider'
            },
            '&:hover': { bgcolor: 'action.hover' }
          }}
        />
      )}
    </TableCell>
  )
}
