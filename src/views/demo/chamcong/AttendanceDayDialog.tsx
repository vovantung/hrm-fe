'use client'

// React Imports
import { useCallback, useEffect, useMemo, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Component Imports
import { alpha, useTheme } from '@mui/material/styles'

import DraggableDialog from '@/components/erp/DraggableDialog'

// Util Imports
import {
  formatDurationHours,
  formatTime,
  formatWeekdayVi,
  toVnDateKey,
  vnShiftToUtcNaive,
  workedHoursFromTimes,
  type AttendanceRecordType
} from './attendanceUtils'

type EmployeeInfoType = {
  id: number
  name?: string | null
}

type AttendanceDayDialogProps = {
  open: boolean
  onClose: () => void
  erpUrl: string
  employee: EmployeeInfoType | null
  date: string
  records: AttendanceRecordType[]

  // VI: Gọi sau khi lưu/xóa thành công để lưới tháng tải lại số liệu mới (giờ công/tăng ca của ô ngày).
  // EN: Called after a successful save/delete so the month grid reloads fresh figures for the day cell.
  onChanged: () => void
}

// VI: Ngày công của một loại công chỉ có HAI trạng thái trên wordmark: Nháp → Đã xác nhận. Không có trạng thái
//     "Từ chối": "Từ chối" là nút bấm khi đang Đã xác nhận để đưa trạng thái quay về Nháp (xem nút ở hàng trạng
//     thái), đang Nháp thì chỉ có nút "Xác nhận". `state` null/khác lạ coi như nháp.
// EN: A work-type day has only TWO wordmark states: Draft → Validated. There is no "Refused" state: "Từ chối"
//     is the button shown while Validated that sends the state back to Draft (see the status-row buttons);
//     while Draft only the "Xác nhận" button shows. Null/unknown `state` counts as draft.
const ATTENDANCE_STATE_STEPS = [
  { key: 'draft', label: 'Nháp' },
  { key: 'validated', label: 'Đã xác nhận' }
] as const

// VI: Chuẩn hoá `state` thô từ API về hai trạng thái của wordmark: chỉ `validated` mới là Đã xác nhận; NULL,
//     `draft`, `refused` cũ hay giá trị lạ đều coi như Nháp (bản ghi cũ của BE có thể để NULL/lệch hoa-thường).
// EN: Normalize the raw API `state` to the wordmark's two states: only `validated` is Validated; NULL, `draft`,
//     legacy `refused` or anything unknown counts as Draft (legacy BE rows may hold NULL or differ in casing).
function normalizeAttendanceState(state?: string | null): string {
  const normalized = typeof state === 'string' ? state.trim().toLowerCase() : ''

  return normalized === 'validated' ? 'validated' : 'draft'
}

function attendanceStateStepIndex(state?: string | null): number {
  return normalizeAttendanceState(state) === 'validated' ? 1 : 0
}

// VI: Trạng thái của MỘT NHÓM loại công (một tab — Work, Tăng ca…) suy từ các ca trong đúng nhóm đó (không trộn
//     hai loại công): mọi ca đã xác nhận thì nhóm Đã xác nhận; còn lại (chưa có ca nào/không phải mọi ca đã xác
//     nhận) thì Nháp. Wordmark và nút Xác nhận/Từ chối luôn theo tab đang chọn nên hàm này chỉ được gọi với
//     `activeGroup.records`.
// EN: The state of ONE work-type GROUP (one tab — Work, Overtime…) derived from that group's shifts only (the two
//     work types are never mixed): every shift validated means the group is Validated; anything else (no shifts /
//     not all validated) is Draft. The wordmark and Confirm/Refuse buttons always follow the selected tab, so this
//     is only called with `activeGroup.records`.
function aggregateGroupState(records: AttendanceRecordType[]): string {
  if (records.length > 0 && records.every(record => normalizeAttendanceState(record.state) === 'validated'))
    return 'validated'

  return 'draft'
}

const AttendanceStateWordmark = ({ state }: { state?: string | null }) => {
  const theme = useTheme()
  const isLight = theme.palette.mode === 'light'
  const activeIndex = attendanceStateStepIndex(state)

  // VI: Góc ngoài cắt 2px trong polygon để tạo cảm giác bo tròn 2px (clip-path ghi đè border-radius thông thường).
  // EN: Outer corners are cut by 2px in the polygons to mimic a 2px radius (clip-path overrides border-radius).
  // VI: Hai đoạn: đoạn đầu bo góc trái + mũi tên phải, đoạn cuối hõm trái + bo góc phải.
  // EN: Two segments: the first rounds its left corners and points right, the last notches in on the left and
  //     rounds its right corners.
  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box
      sx={{ display: 'flex', userSelect: 'none', flexShrink: 0 }}
      role='status'
      aria-label='Trạng thái loại công đang chọn'
    >
      {ATTENDANCE_STATE_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = index < activeIndex

        return (
          <Box
            key={step.key}
            aria-current={isActive ? 'true' : undefined}
            sx={{
              // VI: Khoảng trống nhìn thấy giữa hai đoạn = độ sâu hõm mũi tên (8px) + độ chồng lấn (-6px) = 2px.
              // EN: Visible gap between segments = arrow notch depth (8px) + overlap (-6px) = 2px.
              ml: index === 0 ? 0 : '-6px',
              minWidth: { xs: 96, sm: 104 },

              // VI: Cao 30px — giảm 4px so với đoạn wordmark phiếu lương (34px) theo yêu cầu; hàng trạng thái
              //     trong hộp thoại cũng hạ xuống 30px để chứa trọn đoạn (nút icon Xác nhận/Từ chối thu xuống
              //     28px theo định dạng nút Quay lại cho cân với đoạn, chip 30px, canh giữa trong hàng).
              // EN: 30px tall — 4px shorter than the payslip wordmark segment (34px) as requested; the dialog's
              //     status row drops to 30px to fit it whole (Confirm/Refuse icon buttons shrunk to 28px in the
              //     Back-button format to balance the segment, chip 30px, centered in the row).
              height: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
              px: 2,
              pl: index === 0 ? 2 : 3.5,
              clipPath: clipPaths[index],
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
              fontSize: '0.85rem',
              fontWeight: isActive ? 600 : 500,

              // VI: Màu theo wordmark phiếu lương: đoạn HIỆN TẠI nền primary pha loãng đậm nhất (0.16/0.28) với
              //     chữ primary đậm 600; đoạn đã qua nhạt hơn (0.08/0.14), đoạn sắp tới mờ nhất.
              // EN: Colors follow the payslip wordmark: the CURRENT segment gets the strongest primary tint
              //     (0.16/0.28) with semibold primary text; completed segments are paler (0.08/0.14), upcoming
              //     ones the most muted.
              color: isActive
                ? isLight
                  ? theme.palette.primary.main
                  : theme.palette.primary.light
                : isPast
                  ? 'text.primary'
                  : 'text.secondary',
              backgroundColor: isActive
                ? alpha(theme.palette.primary.main, isLight ? 0.16 : 0.28)
                : isPast
                  ? alpha(theme.palette.primary.main, isLight ? 0.08 : 0.14)
                  : isLight
                    ? 'action.hover'
                    : 'transparent'
            }}
          >
            {step.label}
          </Box>
        )
      })}
    </Box>
  )
}

type ShiftGroupType = {
  key: string
  label: string
  records: AttendanceRecordType[]
}

// VI: Thẻ số liệu nhỏ ở đầu nội dung (giờ thường / tăng ca) — kiểu thẻ KPI gọn của dashboard hiện đại.
// EN: Small figure card at the top of the content (normal / overtime hours) — a compact modern-dashboard KPI tile.
const SummaryStat = ({ label, value, warning }: { label: string; value: string; warning?: boolean }) => (
  <Box
    sx={{
      minWidth: 84,

      // VI: Padding chuẩn theo thang spacing 4px của theme (px: 2 = 8px, py: 1 = 4px), không dùng số lẻ 1.5/0.75.
      // EN: Standard padding on this theme's 4px spacing scale (px: 2 = 8px, py: 1 = 4px), no fractional 1.5/0.75.
      px: 2,
      py: 1,

      // VI: Bo góc 3px bằng chuỗi '3px' (số 1.5 trước đây bị nhân với shape.borderRadius thành 6px).
      // EN: 3px corner radius as the string '3px' (the numeric 1.5 before was multiplied by
      //     shape.borderRadius into 6px).
      borderRadius: '3px',
      border: 1,
      borderColor: 'divider',
      bgcolor: 'action.hover'
    }}
  >
    <Typography sx={{ fontSize: '0.7rem', color: 'text.secondary', lineHeight: 1.3 }}>{label}</Typography>
    <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3, color: warning ? 'warning.main' : 'text.primary' }}>
      {value}
    </Typography>
  </Box>
)

// VI: Một ca trong ngày: hiển thị giờ vào/ra và cho phép sửa rồi Lưu hoặc Xóa.
//     Giờ hiển thị theo giờ Việt Nam (UTC+7); khi gửi BE đổi ngược về chuỗi UTC naive mà ERP lưu.
//     Nghỉ giữa ca và tăng ca đã duyệt không sửa ở đây nhưng vẫn được gửi lại nguyên giá trị hiện có.
// EN: One shift of the day: shows check-in/out and allows editing then Save or Delete.
//     Times display in Vietnam time (UTC+7); on submit they are converted back to the naive-UTC string the ERP stores.
//     Break duration and validated overtime are not edited here but are still echoed unchanged on save.
const AttendanceShiftEditor = ({
  record,
  date,
  erpUrl,
  showDivider,
  onSaved,
  onDeleted,
  onLiveHoursChange
}: {
  record: AttendanceRecordType
  date: string
  erpUrl: string
  showDivider?: boolean
  onSaved: (updated: AttendanceRecordType) => void
  onDeleted: (id: number) => void
  onLiveHoursChange: (id: number, hours: number | null) => void
}) => {
  const [checkInTime, setCheckInTime] = useState<string>(record.checkIn ? formatTime(record.checkIn) : '')
  const [checkOutTime, setCheckOutTime] = useState<string>(record.checkOut ? formatTime(record.checkOut) : '')

  const [saving, setSaving] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)
  const [confirmDelete, setConfirmDelete] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const busy = saving || deleting

  // VI: Báo giờ làm tạm tính lên cửa sổ mỗi khi hai ô giờ đổi, để thẻ "Giờ thường/Tăng ca" ở đầu cập nhật ngay
  //     (chưa cần bấm Lưu). Khi hai ô vẫn đúng bằng giờ đã lưu (hoặc không tính được) thì trả null để cửa sổ dùng
  //     nguyên số liệu BE đã lưu — tránh lệch với lưới do tăng ca có thể được BE làm tròn.
  // EN: Report the provisional worked hours up whenever either time changes, so the header "normal/overtime" cards
  //     update immediately (before Save). While the two fields still match the stored times (or cannot be computed),
  //     send null so the window keeps the BE's stored figures — avoiding a mismatch with the grid caused by the BE
  //     rounding overtime.
  useEffect(() => {
    if (record.id == null) return

    const storedIn = record.checkIn ? formatTime(record.checkIn) : ''
    const storedOut = record.checkOut ? formatTime(record.checkOut) : ''
    const unchanged = checkInTime === storedIn && checkOutTime === storedOut

    onLiveHoursChange(
      record.id,
      unchanged ? null : workedHoursFromTimes(checkInTime, checkOutTime, record.breakDuration)
    )
  }, [
    checkInTime,
    checkOutTime,
    record.id,
    record.checkIn,
    record.checkOut,
    record.breakDuration,
    onLiveHoursChange
  ])

  const handleSave = async () => {
    setError('')
    setSuccess('')

    const { checkIn, checkOut } = vnShiftToUtcNaive(date, checkInTime, checkOutTime)

    // VI: Hai trường nghỉ giữa ca và tăng ca đã duyệt không còn hiện trên cửa sổ sửa nhanh, nhưng vẫn phải gửi lại
    //     giá trị hiện có — gửi null/thiếu thì BE tính lại và có thể làm mất tăng ca đã duyệt.
    // EN: The break and validated-overtime fields are no longer shown in the quick editor, but their current values
    //     must still be echoed — null/omitted makes the BE recompute and can drop the approved overtime.
    if (!checkIn) {
      setError('Giờ vào không hợp lệ. Nhập theo dạng HH:mm.')

      return
    }

    setSaving(true)

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/attendances/${record.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: record.employeeId,
          checkIn,
          checkOut,
          breakDuration: record.breakDuration ?? 0,
          validatedOvertimeHours: record.validatedOvertimeHours ?? 0,
          workEntryTypeId: record.workEntryTypeId ?? null,

          // VI: Gửi kèm trạng thái đã chuẩn hoá (NULL cũ của BE thành `draft` tường minh) để wordmark đọc lại
          //     đúng sau khi lưu giờ, thay vì giữ NULL và lại rơi về nháp ngầm.
          // EN: Send the normalized state (legacy BE NULL becomes an explicit `draft`) so the wordmark reads it
          //     back correctly after a time save instead of falling back to implicit draft.
          state: normalizeAttendanceState(record.state)
        })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const updated = (json?.data && !json?.workedHours ? json.data : json) as AttendanceRecordType

      onSaved(updated)
      setSuccess('Đã lưu thay đổi.')
    } catch (exception) {
      setError(exception instanceof Error ? exception.message : 'Không lưu được chấm công')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setError('')
    setSuccess('')
    setDeleting(true)

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/attendances/${record.id}`, { method: 'DELETE' })
      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      onDeleted(Number(record.id))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message : 'Không xóa được chấm công')
      setDeleting(false)
    }
  }

  return (
    <Box
      sx={{
        p: 0,

        // VI: Không margin dưới thẻ ca: khoảng cách từ cụm nút xuống mép dưới cửa sổ chỉ còn padding chuẩn
        //     của DialogContent (24px), không cộng thêm mb thừa. Các ca tách nhau bằng pb: 2 ở rule dưới.
        // EN: No bottom margin on the shift card: the gap from the buttons down to the window's bottom edge
        //     is just the standard DialogContent padding (24px), with no extra margin added. Shifts are
        //     separated by the pb: 2 on the bottom rule below.
        mb: 0,

        // VI: Không vẽ đường bao quanh nội dung ca; chỉ dùng đường kẻ dưới để tách các ca cùng một tab.
        //     Ca cuối (hoặc tab chỉ có một ca) không có đường kẻ.
        // EN: No outline around the shift content; only a bottom rule separates multiple shifts inside one tab.
        //     The last shift (or a single-shift tab) gets no rule.
        ...(showDivider ? { borderBottom: 1, borderColor: 'divider', pb: 4 } : {})
      }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2 }}>
        <TextField
          size='small'
          type='time'
          label='Giờ vào'
          value={checkInTime}
          onChange={event => setCheckInTime(event.target.value)}
          InputLabelProps={{ shrink: true }}
          disabled={busy}
        />
        <TextField
          size='small'
          type='time'
          label='Giờ ra'
          value={checkOutTime}
          onChange={event => setCheckOutTime(event.target.value)}
          InputLabelProps={{ shrink: true }}
          disabled={busy}
        />
      </Box>

      {error && (
        <Alert severity='error' sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity='success' sx={{ mt: 2 }}>
          {success}
        </Alert>
      )}

      {/* VI: Dấu ngắt tách hai ô giờ ở trên khỏi cụm nút Lưu/Xóa ở dưới; my: 6 (24px mỗi phía theo spacing
          4px/đơn vị của theme) cho khoảng thở cân nhau trên/dưới: từ ô giờ xuống dấu ngắt và từ dấu ngắt
          xuống cụm nút đều xa, không dính nhau — cân với khoảng thở phía trên ô giờ trong tab. mx: -6
          (-24px) triệt tiêu đúng padding ngang spacing(6) của DialogContent để đường kẻ chạy suốt bề
          ngang hộp thoại, chạm hai mép cửa sổ thay vì dừng ở vùng nội dung.
          EN: Divider between the time fields above and the Save/Delete buttons below; my: 6 (24px on each
          side at this theme's 4px spacing unit) gives equal breathing room top and bottom: a clear gap from
          the time fields down to the divider and from the divider down to the buttons, matching the gap
          above the time fields inside the tab. mx: -6 (-24px) exactly cancels DialogContent's horizontal
          spacing(6) padding so the rule runs the full width of the dialog, edge to edge, instead of
          stopping at the content area. */}
      <Divider sx={{ my: 6, mx: -6 }} />

      {confirmDelete ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Typography sx={{ fontSize: '0.85rem', color: 'error.main', fontWeight: 600 }}>
            Xóa ca này?
          </Typography>
          <Button
            size='small'
            color='error'
            variant='contained'
            onClick={handleDelete}
            disabled={busy}
            sx={{ height: 32 }}
          >
            {deleting ? 'Đang xóa…' : 'Xác nhận xóa'}
          </Button>
          <Button
            size='small'
            variant='outlined'
            onClick={() => setConfirmDelete(false)}
            disabled={busy}
            sx={{ height: 32 }}
          >
            Hủy
          </Button>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {/* VI: Nút Lưu/Xóa chốt cao 32px như chuẩn nút hành động trong thẻ ca (nút icon Xác nhận/Từ chối ở hàng
              trạng thái thu xuống 28px cho cân với wordmark — hai hàng khác nhau nên không cần cùng chiều cao);
              chuyển đổi cụm nút (Lưu/Xóa ↔ Xác nhận xóa/Hủy) không xê dịch hàng. Khoảng cách giữa hai nút là
              gap: 2 (8px) mức chuẩn của cụm nút, không dính sát nhau.
              EN: Save/Delete buttons pinned to 32px tall as the in-card action standard (the status row's
              Confirm/Refuse icon buttons are shrunk to 28px to balance the wordmark — different rows, so no shared
              height needed); swapping button clusters (Save/Delete ↔ Confirm-delete/Cancel) never shifts the row.
              The gap between the buttons is the standard gap: 2 (8px) button-group spacing, not crowded together. */}
          <Button
            size='small'
            variant='contained'
            startIcon={saving ? <CircularProgress size={14} color='inherit' /> : <i className='tabler-device-floppy' />}
            onClick={handleSave}
            disabled={busy}
            sx={{ height: 32 }}
          >
            Lưu
          </Button>
          <Button
            size='small'
            color='error'
            variant='outlined'
            startIcon={<i className='tabler-trash' />}
            onClick={() => setConfirmDelete(true)}
            disabled={busy}
            sx={{ height: 32 }}
          >
            Xóa
          </Button>
        </Box>
      )}
    </Box>
  )
}

// VI: Cửa sổ chi tiết một ô ngày của lưới chấm công: mở khi bấm vào ô, hiện mọi ca trong ngày của nhân viên đó
//     (một ngày có thể có ca thường + ca tăng ca riêng), cho sửa giờ vào/ra và xóa từng ca.
//     Cửa sổ nhỏ, kéo-thả được bằng thanh tiêu đề, có nút đóng; dữ liệu gửi/nhận qua API chấm công của BE.
// EN: Day-cell detail window for the attendance grid: opens on cell click and lists every shift of that employee's
//     day (a day can hold a regular shift plus a separate overtime shift), allowing check-in/out edits and
//     per-shift deletion. The small window is draggable by its title bar, has a close button,
//     and talks to the BE attendance API.
const AttendanceDayDialog = ({
  open,
  onClose,
  erpUrl,
  employee,
  date,
  records,
  onChanged
}: AttendanceDayDialogProps) => {
  const [items, setItems] = useState<AttendanceRecordType[]>([])
  const [activeTab, setActiveTab] = useState<string>('')

  // VI: Giờ làm tạm tính theo hai ô Giờ vào/Giờ ra đang sửa, chưa lưu — để thẻ số liệu ở đầu cửa sổ cập nhật ngay.
  //     Khoá theo id bản ghi; không có mục nào thì dùng số giờ đã lưu của bản ghi.
  // EN: Provisional worked hours from the check-in/out fields being edited, before saving, so the header figure
  //     cards update live. Keyed by record id; a missing entry falls back to the record's stored hours.
  const [liveWorked, setLiveWorked] = useState<Record<number, number | null>>({})

  // VI: Cờ đang gửi thao tác Xác nhận/Từ chối của TAB đang chọn + thông báo lỗi riêng (xoá khi đổi tab).
  //     Không có thông báo thành công dạng Alert: wordmark và nút đổi ngay tại chỗ là phản hồi thành công,
  //     chèn thêm Alert vào luồng sẽ đẩy các thẻ ca bên dưới xê dịch mỗi lần thao tác xong.
  // EN: Busy flag for the selected tab's confirm/refuse action plus its error feedback (cleared on tab switch).
  //     No success Alert: the wordmark and button swap in place is the success feedback, and inserting an Alert
  //     into the flow would shove the shift cards below on every successful action.
  const [stateBusy, setStateBusy] = useState<boolean>(false)
  const [stateError, setStateError] = useState<string>('')

  // VI: Chỉ nạp lại danh sách ca khi cửa sổ mở cho một nhân viên/ngày mới; không đồng bộ lại theo prop `records`
  //     trong lúc đang mở để tránh đè lên nội dung người dùng đang sửa khi lưới tải lại ngầm.
  // EN: (Re)load the shift list only when the window opens for a new employee/day; deliberately do NOT resync from
  //     the `records` prop while open, so a background grid reload cannot overwrite what the user is editing.
  useEffect(() => {
    if (open) {
      setItems(records)
      setActiveTab('')
      setLiveWorked({})
      setStateBusy(false)
      setStateError('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, employee?.id, date])

  const handleLiveHours = useCallback((id: number, hours: number | null) => {
    setLiveWorked(prev => (id in prev && prev[id] === hours ? prev : { ...prev, [id]: hours }))
  }, [])

  // VI: Tổng ngày = giờ thường + tăng ca. Khi người dùng đang sửa giờ, tách lại theo giờ chuẩn của ca giống BE:
  //     tăng ca = phần vượt giờ chuẩn (ca loại tăng ca có giờ chuẩn 0 nên toàn bộ là tăng ca), còn lại là giờ thường.
  //     Không tính được giờ tạm tính thì dùng nguyên số đã lưu của bản ghi.
  // EN: Day totals = normal + overtime. While the user is editing times, split them like the BE does: overtime is
  //     the part beyond the shift's expected hours (an overtime-type row has expected 0, so all of it is overtime),
  //     the rest is normal. When no provisional hours can be computed, keep the record's stored figures.
  const { totalNormal, totalOvertime } = useMemo(() => {
    let normal = 0
    let overtime = 0

    for (const record of items) {
      const liveHours = record.id != null ? liveWorked[record.id] : undefined

      if (liveHours != null) {
        const expected = Math.max(Number(record.expectedHours) || 0, 0)
        const liveOvertime = Math.max(liveHours - expected, 0)

        overtime += liveOvertime
        normal += liveHours - liveOvertime
      } else {
        const storedWorked = Number(record.workedHours) || 0
        const storedOvertime = Number(record.overtimeHours) || 0

        overtime += storedOvertime
        normal += Math.max(storedWorked - storedOvertime, 0)
      }
    }

    return { totalNormal: normal, totalOvertime: overtime }
  }, [items, liveWorked])

  // VI: Gom các ca theo kiểu công (work entry type). Mỗi kiểu công thành một tab, để một ngày có ca thường
  //     lẫn ca tăng ca riêng không bị trộn lẫn trong cùng một danh sách dài.
  // EN: Group shifts by work entry type. Each type becomes one tab so a day mixing a regular shift with a separate
  //     overtime shift is not flattened into one long list.
  const groups = useMemo<ShiftGroupType[]>(() => {
    const map = new Map<string, ShiftGroupType>()

    for (const record of items) {
      const key = String(record.workEntryTypeId ?? record.workEntryTypeCode ?? record.workEntryTypeName ?? 'other')
      const existing = map.get(key)

      if (existing) {
        existing.records.push(record)
      } else {
        map.set(key, {
          key,
          label: record.workEntryTypeName || record.workEntryTypeCode || 'Chưa phân loại',
          records: [record]
        })
      }
    }

    return Array.from(map.values())
  }, [items])

  // VI: Tab đang chọn suy ra từ danh sách nhóm, nên sau khi xóa hết ca của một kiểu công, giao diện tự rơi về
  //     nhóm còn lại thay vì trỏ tới một tab không còn tồn tại.
  // EN: The active tab is derived from the groups, so deleting every shift of a type falls back to the remaining
  //     group instead of pointing at a tab that no longer exists.
  const activeGroup = groups.find(group => group.key === activeTab) ?? groups[0]

  // VI: Trạng thái hiển thị trên wordmark là của TAB ĐANG CHỌN (Work hay Tăng ca), suy từ đúng các ca của tab đó;
  //     đổi tab thì wordmark + nút Xác nhận/Từ chối tự chuyển theo loại công tương ứng. Cờ ca đang mở cũng chỉ xét
  //     trong tab đang chọn.
  // EN: The wordmark state belongs to the SELECTED TAB (Work or Overtime), derived from that tab's shifts only;
  //     switching tabs moves the wordmark + Confirm/Refuse button to the matching work type. The open-shift flag
  //     likewise only considers the selected tab.
  const groupState = useMemo(() => aggregateGroupState(activeGroup?.records ?? []), [activeGroup])
  const hasOpenShiftInGroup = (activeGroup?.records ?? []).some(record => record.open)

  const handleSaved = (updated: AttendanceRecordType) => {
    setItems(prev => prev.map(record => (record.id === updated.id ? { ...record, ...updated } : record)))

    // VI: Bỏ giờ tạm tính của ca vừa lưu để thẻ số liệu quay về đúng số BE vừa tính (có thể làm tròn tăng ca).
    // EN: Drop the saved shift's provisional hours so the figure cards show exactly what the BE just computed
    //     (overtime may be rounded).
    setLiveWorked(prev => {
      if (updated.id == null || !(updated.id in prev)) return prev

      const next = { ...prev }

      delete next[updated.id]

      return next
    })

    onChanged()
  }

  const handleDeleted = (id: number) => {
    setItems(prev => prev.filter(record => record.id !== id))
    setLiveWorked(prev => {
      if (!(id in prev)) return prev

      const next = { ...prev }

      delete next[id]

      return next
    })
    onChanged()
  }

  // VI: Xác nhận/Từ chối theo TAB ĐANG CHỌN: chỉ gửi lại các ca thuộc đúng loại công của tab đó (Work riêng,
  //     Tăng ca riêng — không bao giờ đụng tới ca của loại công còn lại) với `state` mới, giữ nguyên giờ vào/ra,
  //     nghỉ giữa ca, tăng ca đã duyệt và loại công hiện có để PUT không làm mất dữ liệu. Ca đã đúng trạng thái
  //     đích thì bỏ qua. Nút "Từ chối" (chỉ hiện khi Đã xác nhận) gửi `draft` để đưa trạng thái về Nháp — không
  //     có trạng thái "bị từ chối" trên wordmark. Nhãn nhóm được giữ lại từ lúc bấm để thông báo đúng loại vừa làm.
  // EN: Confirm/Refuse for the SELECTED TAB: resend only the shifts of that tab's work type (Work and Overtime
  //     stay separate — the other type's shifts are never touched) with the new `state`, echoing times, break,
  //     validated overtime and work type so the PUT cannot drop any data. Shifts already in the target state are
  //     skipped. The "Từ chối" button (shown only while Validated) sends `draft` back to Draft — there is no
  //     "refused" state on the wordmark. The group label is captured at click time for accurate feedback.
  const handleGroupStateChange = async (nextState: 'validated' | 'draft') => {
    setStateError('')

    const groupLabel = activeGroup?.label ?? ''

    const targets = (activeGroup?.records ?? []).filter(
      record => record.id != null && normalizeAttendanceState(record.state) !== nextState
    )

    if (targets.length === 0) return

    // VI: PUT bắt buộc có giờ vào; thiếu thì dừng trước khi gửi để tránh cập nhật dở dang.
    // EN: PUT requires a check-in; abort before sending when one is missing so no half-done update happens.
    if (targets.some(record => !record.checkIn)) {
      setStateError(`Có ca thiếu giờ vào nên không đổi được trạng thái ca ${groupLabel}.`)

      return
    }

    setStateBusy(true)

    const updatedRows: AttendanceRecordType[] = []

    try {
      for (const record of targets) {
        const res = await fetch(`${erpUrl}/hrm/hr/attendances/${record.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            employeeId: record.employeeId,
            checkIn: record.checkIn,
            checkOut: record.checkOut,
            breakDuration: record.breakDuration ?? 0,
            validatedOvertimeHours: record.validatedOvertimeHours ?? 0,
            workEntryTypeId: record.workEntryTypeId ?? null,
            state: nextState
          })
        })

        const json = await res.json().catch(() => null)

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
        }

        updatedRows.push((json?.data && !json?.workedHours ? json.data : json) as AttendanceRecordType)
      }

      // VI: Không Alert thành công: các ca vừa PUT xong được áp vào `items` ở finally bên dưới nên wordmark và
      //     nút đổi ngay tại chỗ — đó là phản hồi; chèn Alert sẽ đẩy các thẻ ca xê dịch đúng lúc vừa thao tác.
      // EN: No success Alert: the just-saved shifts are applied to `items` in the finally below, so the wordmark
      //     and button swap in place — that is the feedback; an inserted Alert would shove the cards at that moment.
    } catch (exception) {
      setStateError(exception instanceof Error ? exception.message : `Không đổi được trạng thái ca ${groupLabel}`)
    } finally {
      // VI: Áp cả các ca đã đổi thành công trước khi lỗi (nếu có) để wordmark phản ánh đúng trạng thái hiện tại,
      //     rồi tải lại lưới tháng một lần.
      // EN: Apply the shifts that changed successfully before an error (if any) so the wordmark reflects the
      //     current state, then reload the month grid once.
      if (updatedRows.length > 0) {
        const updatedById = new Map(
          updatedRows.filter(row => row.id != null).map(row => [row.id as number, row] as const)
        )

        setItems(prev =>
          prev.map(record => {
            const updated = record.id != null ? updatedById.get(record.id) : undefined

            return updated ? { ...record, ...updated } : record
          })
        )
      }

      onChanged()
      setStateBusy(false)
    }
  }

  return (
    <DraggableDialog
      open={open}
      onClose={onClose}

      // VI: Thanh tiêu đề gồm tên nhân viên + ngày đầy đủ trên cùng một dòng (dòng ngày chuyển từ trong nội dung
      //     lên thanh cửa sổ theo yêu cầu; thanh tiêu đề tự cắt … khi tên dài).
      // EN: Title bar carries the employee name + full date on one line (the date line moved up from the body to
      //     the window bar as requested; the bar ellipsizes long names itself).
      title={`Chấm công — ${employee?.name ?? `Nhân viên #${employee?.id ?? ''}`} · ${formatWeekdayVi(date)}`}

      // VI: Cao 364px (giảm 14px từ 378px): thanh tiêu đề 41 + padding DialogContent 48 + hàng tổng giờ
      //     (−8 margin trên + ~44 + mb 6) + Tabs 38+6 (cao 38px như các trang chi tiết) + khoảng thở trên
      //     trong tab 16 + hàng trạng thái trong tab 30+16 + một thẻ ca ~121 ≈ 358px, chừa ~6px thở. Ngày nằm
      //     trên thanh tiêu đề, dòng mô tả "n ca · Giờ Việt Nam" đã bỏ; nhiều ca/alert thì phần thừa tự cuộn
      //     bên trong như trước.
      // EN: 364px tall (14px down from 378px): 41 title bar + 48 DialogContent padding + totals row
      //     (−8 top margin + ~44 + mb 6) + 38+6 Tabs (38px tall like the detail pages) + 16 in-tab top gap +
      //     30+16 in-tab status row + ~121 for one shift card ≈ 358px, leaving ~6px breathing room. The date
      //     now sits on the title bar and the "n shifts · Vietnam time" line is gone; extra shifts/alerts still
      //     scroll inside as before.
      height={364}
    >
      {items.length > 0 ? (
        <>
          {/* VI: Đầu nội dung chỉ còn hai thẻ số liệu giờ thường/tăng ca của cả ngày (canh phải như trước);
              dòng ngày đã chuyển lên thanh tiêu đề cửa sổ, dòng "n ca · Giờ Việt Nam (UTC+7)" đã bỏ theo yêu cầu.
              EN: Content header now holds only the day's normal/overtime figure cards (right-aligned as before);
              the date line moved to the window title bar and the "n shifts · Vietnam time (UTC+7)" line is gone
              as requested. */}
          {/* VI: Khoảng cách quanh hàng tổng giờ thu hẹp cả hai phía: mt: -2 kéo lên sát padding trên của
              DialogContent (24px → ~16px), mb: 1.5 (6px) thay vì 3 (12px) ở các đợt trước để gần đường kẻ chân tab.
              EN: Gaps around the totals row shrink on both sides: mt: -2 pulls it toward DialogContent's top
              padding (24px → ~16px), mb: 1.5 (6px) instead of the previous mb: 3 (12px) toward the tab rule. */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap', mt: -2, mb: 1.5 }}>
            <SummaryStat label='Giờ thường' value={formatDurationHours(totalNormal)} />
            <SummaryStat label='Tăng ca' value={formatDurationHours(totalOvertime)} warning={totalOvertime > 0} />
          </Box>

          {groups.length > 0 && (
            <Tabs
              value={activeGroup?.key ?? ''}
              onChange={(_event, value: string) => {
                setActiveTab(value)

                // VI: Xoá thông báo lỗi trạng thái của loại công trước khi chuyển tab để không lẫn sang tab mới.
                // EN: Clear the previous work type's status error when switching tabs.
                setStateError('')
              }}
              variant='scrollable'
              scrollButtons='auto'
              sx={theme => {
                const isLight = theme.palette.mode === 'light'
                const selectedColor = isLight ? theme.palette.primary.main : theme.palette.primary.light

                // VI: Thang nền tab theo đúng định dạng các trang chi tiết (strongTabColors của OdooTabs): cùng
                //     một sắc primary tăng dần — thường nhạt thấy màu, hover đậm vừa nhưng nhạt hơn active,
                //     active đậm nhất, hover trên active đậm nữa.
                // EN: Tab background ladder matching the detail pages' formatting (OdooTabs strongTabColors):
                //     one primary hue rising in alpha — pale-but-visible inactive, mid hover still lighter than
                //     active, darkest active, darker still on active hover.
                const tabBackgroundColor = alpha(theme.palette.primary.main, isLight ? 0.12 : 0.2)
                const tabHoverBackgroundColor = alpha(theme.palette.primary.main, isLight ? 0.22 : 0.3)
                const selectedBackgroundColor = alpha(theme.palette.primary.main, isLight ? 0.38 : 0.45)
                const selectedHoverBackgroundColor = alpha(theme.palette.primary.main, isLight ? 0.46 : 0.52)

                return {
                  borderBottom: 1,
                  borderColor: 'divider',
                  minHeight: 38,
                  mb: 1.5,
                  '& .MuiTabs-flexContainer': { gap: '2px' },
                  '& .MuiTab-root': {
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '0.85rem',
                    minHeight: 38,
                    px: 2,
                    color: 'text.secondary',
                    backgroundColor: tabBackgroundColor,

                    // VI: Mọi góc của tab đều vuông 0px, trừ góc trên-trái của nút đầu và góc trên-phải
                    //     của nút cuối bo 2px (hai rule :first-of-type/:last-of-type ngay dưới) — đúng
                    //     chuẩn bo góc 2px của dự án, ghi chuỗi '2px' vì số bị nhân với borderRadius theme.
                    // EN: Every tab corner is square 0px except the first tab's top-left and the last tab's
                    //     top-right at 2px (the :first-of-type/:last-of-type rules below) — the project's
                    //     2px radius as a string, since numbers get multiplied by the theme borderRadius.
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                    '&:hover': {
                      backgroundColor: tabHoverBackgroundColor,
                      color: 'text.primary'
                    }
                  },

                  // VI: Chỉ nút đầu bo góc trên-trái 2px; chỉ nút cuối bo góc trên-phải 2px (một tab duy
                  //     nhất là cả đầu lẫn cuối nên được bo cả hai góc trên) — chọn bằng cả :first-of-type/
                  //     :last-of-type lẫn vị trí con trực tiếp đầu/cuối trong flexContainer như OdooTabs.
                  // EN: Only the first tab rounds its top-left corner to 2px; only the last rounds its
                  //     top-right (a single tab is both first and last, so it rounds both top corners) —
                  //     matched by :first-of-type/:last-of-type and by direct-child position in the
                  //     flexContainer, like OdooTabs.
                  '& .MuiTab-root:first-of-type, & .MuiTabs-flexContainer > .MuiTab-root:first-child': {
                    borderTopLeftRadius: '2px'
                  },
                  '& .MuiTab-root:last-of-type, & .MuiTabs-flexContainer > .MuiTab-root:last-child': {
                    borderTopRightRadius: '2px'
                  },
                  '& .MuiTab-root.Mui-selected': {
                    color: selectedColor,
                    fontWeight: 600,

                    // VI: Tab đang chọn có nền primary đậm nhất trong thang (0.38 light / 0.45 dark) — đậm hơn
                    //     cả nền thường lẫn nền khi rê chuột của các tab khác.
                    // EN: The active tab carries the ladder's darkest primary fill (0.38 light / 0.45 dark) —
                    //     stronger than both the inactive and hovered backgrounds of the other tabs.
                    backgroundColor: selectedBackgroundColor
                  },
                  '& .MuiTab-root.Mui-selected:hover': {
                    backgroundColor: selectedHoverBackgroundColor
                  },
                  '& .MuiTabs-indicator': {
                    height: 2
                  }
                }
              }}
            >
              {groups.map(group => (
                <Tab key={group.key} value={group.key} label={group.label} />
              ))}
            </Tabs>
          )}

          {/* VI: Phần nội dung trong tab bắt đầu bằng khoảng thở trên: pt: 4 (16px theo spacing 4px của
              theme) cộng mb: 1.5 của Tabs (6px) thành ~22px từ đường kẻ tab xuống hàng trạng thái —
              cân với dấu ngắt Divider my: 6 (24px mỗi phía) bên dưới ô giờ. Hàng trạng thái cách các
              thẻ ca bên dưới bằng mb: 4 (16px) của chính nó.
              EN: The in-tab panel starts with top breathing room: pt: 4 (16px at this theme's 4px spacing
              unit) plus the Tabs' mb: 1.5 (6px) makes ~22px from the tab rule down to the status row —
              matching the Divider below the time fields (my: 6, 24px each side). The status row sits
              16px (its mb: 4) above the shift cards below it. */}
          <Box sx={{ pt: 4 }}>
          {/* VI: Hàng trạng thái NẰM TRONG tab, ngay đầu phần nội dung tab: nút Xác nhận/Từ chối canh
              trái, wordmark (kèm cờ "Ca đang mở" khi tab có ca đang mở) canh phải — cả hai đều là của
              TAB đang chọn ở hàng phía trên. Hàng cao cố định 30px theo wordmark đã giảm 4px (nút icon Xác
              nhận/Từ chối thu xuống 28px cho cân với wordmark, chip 30px, tất cả canh giữa) nên đổi tab/đổi
              trạng thái/ẩn-hiện chip không làm hàng cao thấp khác nhau.
              Chỉ có hai trạng thái: đang Nháp thì nút "Xác nhận", đang Đã xác nhận thì nút "Từ chối" để quay
              về Nháp.
              EN: Status row INSIDE the tab, at the top of the tab panel: the Confirm/Refuse button
              left-aligned, the wordmark (plus the "open shift" flag when the tab has one) right-aligned
              — both belong to the tab selected in the row above. The row is a fixed 30px tall following the
              wordmark reduced by 4px (Confirm/Refuse icon buttons shrunk to 28px to balance the wordmark, chip
              30px, all centered), so tab/state switches and chip show/hide never change its height. Only two
              states exist: Draft shows
              "Xác nhận", Validated shows
              "Từ chối" to return to Draft. */}
          <Box sx={{ display: 'flex', alignItems: 'center', height: 30, mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {/* VI: Hai nút Xác nhận/Từ chối thay nhau hiển thị theo trạng thái của tab đang chọn: Đã xác
                  nhận thì chỉ nút Từ chối tồn tại (gửi `draft` quay về Nháp), Nháp thì chỉ nút Xác nhận.
                  EN: The Confirm/Refuse buttons alternate with the selected tab's state: while Validated
                  only Refuse exists (sends `draft` back to Draft), while Draft only Confirm exists. */}
              {groupState === 'validated' ? (

                /* VI: Nút Từ chối dạng icon vòng cấm theo định dạng nút "Quay lại danh sách" ở trang sản phẩm/nhân
                    viên (IconButton size small, viền divider, nền trong suốt, tooltip + aria-label đầy đủ với span
                    bọc ngoài cho tooltip khi disabled, spinner khi đang lưu) nhưng hộp thu xuống 28x28 và icon
                    18px cho cân với wordmark cao 30px; icon giữ màu error để phân biệt hành động.
                    EN: Refuse button as a ban icon following the "Quay lại danh sách" (Back to list) button format
                    on the product/employee pages (size-small IconButton, divider border, transparent background,
                    full tooltip + aria-label with span-wrapped disabled tooltip, spinner while applying) but with
                    the box shrunk to 28x28 and an 18px icon to balance the 30px-tall wordmark; the icon keeps the
                    error hue to distinguish the action. */
                <Tooltip title={stateBusy ? 'Đang lưu…' : 'Từ chối'}>
                  <span>
                    <IconButton
                      size='small'
                      color='error'
                      onClick={() => handleGroupStateChange('draft')}
                      disabled={stateBusy}
                      aria-label={stateBusy ? 'Đang lưu…' : 'Từ chối'}
                      sx={{ border: 1, borderColor: 'divider', width: 28, height: 28, flexShrink: 0, fontSize: '1.125rem' }}
                    >
                      {stateBusy ? <CircularProgress size={14} color='inherit' /> : <i className='tabler-ban' />}
                    </IconButton>
                  </span>
                </Tooltip>
              ) : (

                /* VI: Nút Xác nhận dạng icon dấu tích theo định dạng nút "Quay lại danh sách" ở trang sản
                    phẩm/nhân viên (IconButton size small, viền divider, nền trong suốt, tooltip + aria-label đầy
                    đủ với span bọc ngoài cho tooltip khi disabled, spinner khi đang lưu) nhưng hộp thu xuống
                    28x28 và icon 18px cho cân với wordmark cao 30px; icon giữ màu primary để phân biệt hành động.
                    EN: Confirm button as a check icon following the "Quay lại danh sách" (Back to list) button
                    format on the product/employee pages (size-small IconButton, divider border, transparent
                    background, full tooltip + aria-label with span-wrapped disabled tooltip, spinner while
                    applying) but with the box shrunk to 28x28 and an 18px icon to balance the 30px-tall wordmark;
                    the icon keeps the primary hue to distinguish the action. */
                <Tooltip title={stateBusy ? 'Đang lưu…' : 'Xác nhận'}>
                  <span>
                    <IconButton
                      size='small'
                      color='primary'
                      onClick={() => handleGroupStateChange('validated')}
                      disabled={stateBusy}
                      aria-label={stateBusy ? 'Đang lưu…' : 'Xác nhận'}
                      sx={{ border: 1, borderColor: 'divider', width: 28, height: 28, flexShrink: 0, fontSize: '1.125rem' }}
                    >
                      {stateBusy ? <CircularProgress size={14} color='inherit' /> : <i className='tabler-check' />}
                    </IconButton>
                  </span>
                </Tooltip>
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 'auto', pl: 2 }}>
              {hasOpenShiftInGroup && (
                <Chip size='small' color='warning' variant='outlined' label='Ca đang mở' sx={{ height: 30 }} />
              )}
              <AttendanceStateWordmark state={groupState} />
            </Box>
          </Box>

          {stateError && (
            <Alert severity='error' sx={{ mb: 2 }}>
              {stateError}
            </Alert>
          )}

          {activeGroup?.records.map((record, index) => (
            <AttendanceShiftEditor
              key={record.id ?? index}
              record={record}

              // VI: Mốc quy đổi giờ là NGÀY GIỜ VIỆT NAM của check-in (không phải cột `date` của lưới) để ca qua
              //     nửa đêm không bị lùi một ngày khi Lưu; bản ghi không có check-in thì mới dùng ngày của ô lưới.
              // EN: Times convert against the VIETNAM-TIME DATE of check-in (not the grid's `date` column) so an
              //     overnight shift does not move a day back on Save; only records without check-in fall back to the cell date.
              date={toVnDateKey(record.checkIn) || date}
              erpUrl={erpUrl}
              showDivider={index < (activeGroup?.records.length ?? 0) - 1}
              onSaved={handleSaved}
              onDeleted={handleDeleted}
              onLiveHoursChange={handleLiveHours}
            />
          ))}
          </Box>
        </>
      ) : (
        <Alert severity='info'>Ngày này không còn ca chấm công nào.</Alert>
      )}
    </DraggableDialog>
  )
}

export default AttendanceDayDialog
