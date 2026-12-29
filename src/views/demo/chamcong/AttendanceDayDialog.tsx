'use client'

// React Imports
import { useCallback, useEffect, useMemo, useState } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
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
  formatWeekday,
  recordNormalHours,
  recordOvertimeHours,
  toVnDateKey,
  vnShiftToUtcNaive,
  workedHoursFromTimes,
  type AttendanceRecordType
} from './attendanceUtils'
import { useUiText, useUiLocale } from '@/hooks/useUiText'
import { format, isValid, parse } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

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

// VI: Ngày chấm công chỉ có HAI trạng thái trên wordmark: Nháp → Đã xác nhận. Không có trạng thái
//     t.reject: t.reject là nút bấm khi đang Đã xác nhận để đưa trạng thái quay về Nháp (xem nút ở hàng trạng
//     thái), đang Nháp thì chỉ có nút "Xác nhận". `state` null/khác lạ coi như nháp.
// EN: A work day has only TWO wordmark states: Draft → Validated. There is no "Refused" state: t.reject
//     is the button shown while Validated that sends the state back to Draft (see the status-row buttons);
//     while Draft only the "Xác nhận" button shows. Null/unknown `state` counts as draft.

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

// VI: Trạng thái của CẢ NGÀY suy từ mọi ca trong ngày (hộp thoại không còn tab theo loại công): mọi ca đã xác
//     nhận thì ngày Đã xác nhận; còn lại (chưa có ca nào/không phải mọi ca đã xác nhận) thì Nháp. Wordmark và
//     nút Xác nhận/Từ chối luôn áp cho toàn bộ ca trong ngày.
// EN: The state of the WHOLE DAY derived from every shift of the day (the dialog no longer splits shifts into
//     work-type tabs): every shift validated means the day is Validated; anything else (no shifts / not all
//     validated) is Draft. The wordmark and Confirm/Refuse buttons always apply to all of the day's shifts.
function aggregateGroupState(records: AttendanceRecordType[]): string {
  if (records.length > 0 && records.every(record => normalizeAttendanceState(record.state) === 'validated'))
    return 'validated'

  return 'draft'
}

const AttendanceStateWordmark = ({ state }: { state?: string | null }) => {
  const t = useUiText()

  const steps = [
    { key: 'draft', label: t.draft },
    { key: 'validated', label: t.confirmed }
  ]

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
      aria-label={t.attendanceStatusAria}
    >
      {steps.map((step, index) => {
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
  const t = useUiText()
  const [checkInTime, setCheckInTime] = useState<string>(record.checkIn ? formatTime(record.checkIn) : '')
  const [checkOutTime, setCheckOutTime] = useState<string>(record.checkOut ? formatTime(record.checkOut) : '')

  // VI: Nghỉ giữa ca (break_duration) là trường sửa được trên form chấm công của Odoo — hiện ở thẻ ca để
  //     người dùng sửa trực tiếp; giá trị nhập theo giờ (dấu phẩy thập phân được chấp nhận), dùng cho cả
  //     giờ tạm tính ở thẻ tổng đầu cửa sổ và khi Lưu. Bản ghi chưa có id (ca tạo mới từ ô trống) cũng
  //     dùng cùng thẻ sửa này, chỉ khác đường lưu (POST thay vì PUT) và không có nút Xóa.
  // EN: Break duration is an editable field on Odoo's attendance form — shown on the shift card so it can
  //     be edited directly; entered in hours (decimal comma accepted), feeding both the provisional hours
  //     in the header cards and the Save payload. Records without an id (a new shift created from an empty
  //     cell) reuse this same editor, differing only in the save path (POST instead of PUT) and no Delete.
  const isCreate = record.id == null
  const [breakText, setBreakText] = useState<string>(record.breakDuration != null ? String(record.breakDuration) : '0')
  const parsedBreak = Math.max(Number(breakText.replace(',', '.')) || 0, 0)

  const [saving, setSaving] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)
  const [confirmDelete, setConfirmDelete] = useState<boolean>(false)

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

    const unchanged =
      checkInTime === storedIn && checkOutTime === storedOut && parsedBreak === Math.max(Number(record.breakDuration) || 0, 0)

    onLiveHoursChange(
      record.id,
      unchanged ? null : workedHoursFromTimes(checkInTime, checkOutTime, parsedBreak)
    )
  }, [
    checkInTime,
    checkOutTime,
    record.id,
    record.checkIn,
    record.checkOut,
    record.breakDuration,
    parsedBreak,
    onLiveHoursChange
  ])

  const handleSave = async () => {

    const { checkIn, checkOut } = vnShiftToUtcNaive(date, checkInTime, checkOutTime)

    // VI: Hai trường nghỉ giữa ca và tăng ca đã duyệt không còn hiện trên cửa sổ sửa nhanh, nhưng vẫn phải gửi lại
    //     giá trị hiện có — gửi null/thiếu thì BE tính lại và có thể làm mất tăng ca đã duyệt.
    // EN: The break and validated-overtime fields are no longer shown in the quick editor, but their current values
    //     must still be echoed — null/omitted makes the BE recompute and can drop the approved overtime.
    if (!checkIn) {
      // VI: Lỗi hiện bằng thông báo của trình duyệt (window.alert) chứ không dùng Alert trong hộp thoại:
      //     Alert chèn vào luồng làm đổi chiều cao form và xuất hiện thanh cuộn dọc.
      // EN: Errors surface via the browser's own alert (window.alert), never an in-dialog Alert: an Alert in
      //     the flow changes the form height and brings up the vertical scrollbar.
      window.alert(t.invalidClockInFormat)

      return
    }

    setSaving(true)

    try {
      // VI: Ca mới (chưa có id, tạo từ ô trống như form "Tạo" của Odoo) lưu bằng POST với trạng thái Nháp;
      //     lỗi chồng thời gian từ BE (validateNoOverlap) hiện nguyên văn bằng window.alert ở catch dưới —
      //     cùng thông điệp mà Odoo hiện khi tạo đăng nhập/đăng xuất trùng giờ đã có. Lưu thành công không
      //     hiện thông báo (số liệu thẻ tổng/wordmark đã phản ánh), tránh đổi chiều cao form.
      // EN: A new shift (no id yet, created from an empty cell like Odoo's create form) saves via POST in
      //     Draft state; the BE overlap error (validateNoOverlap) is shown verbatim via window.alert in the
      //     catch below — the same rejection Odoo raises for an overlapping login/logout. A successful save
      //     shows no notification (the totals/wordmark already reflect it), keeping the form height stable.
      const res = isCreate
        ? await fetch(`${erpUrl}/hrm/hr/attendances`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              employeeId: record.employeeId,
              checkIn,
              checkOut,
              breakDuration: parsedBreak,
              validatedOvertimeHours: 0,
              workEntryTypeId: null,
              state: 'draft'
            })
          })
        : await fetch(`${erpUrl}/hrm/hr/attendances/${record.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              employeeId: record.employeeId,
              checkIn,
              checkOut,
              breakDuration: parsedBreak,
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
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const updated = (json?.data && !json?.workedHours ? json.data : json) as AttendanceRecordType

      onSaved(updated)
    } catch (exception) {
      window.alert(exception instanceof Error ? exception.message : t.cannotSaveAttendance)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/attendances/${record.id}`, { method: 'DELETE' })
      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      onDeleted(Number(record.id))
    } catch (exception) {
      window.alert(exception instanceof Error ? exception.message : t.cannotDeleteAttendance)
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

        // VI: Không vẽ đường bao quanh nội dung ca; chỉ dùng đường kẻ dưới để tách các ca trong ngày.
        //     Ca cuối cùng trong ngày không có đường kẻ.
        // EN: No outline around the shift content; only a bottom rule separates the day's shifts.
        //     The last shift of the day gets no rule.
        ...(showDivider ? { borderBottom: 1, borderColor: 'divider', pb: 4 } : {})
      }}
    >
      <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2 }}>
        <TimePicker
          label={t.clockInTime}
          format='HH:mm'
          value={checkInTime ? parse(checkInTime, 'HH:mm', new Date()) : null}
          onChange={value => setCheckInTime(value && isValid(value) ? format(value, 'HH:mm') : '')}
          disabled={busy}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
        />
        <TimePicker
          label={t.clockOutTime}
          format='HH:mm'
          value={checkOutTime ? parse(checkOutTime, 'HH:mm', new Date()) : null}
          onChange={value => setCheckOutTime(value && isValid(value) ? format(value, 'HH:mm') : '')}
          disabled={busy}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
        />
        {/* VI: Nghỉ giữa ca theo giờ như trường Break Duration trên form Odoo — sửa trực tiếp tại thẻ ca,
            dùng cho giờ tạm tính và khi Lưu (xem handleSave). */}
        <TextField
          size='small'
          type='text'
          inputMode='decimal'
          label={t.midShiftBreakHours}
          value={breakText}
          onChange={event => setBreakText(event.target.value)}
          disabled={busy}
          sx={{ gridColumn: { xs: '1 / -1', sm: '1 / -1' } }}
        />
      </Box>
      </LocalizationProvider>

      {/* VI: Dòng "Phân loại BE: …" của ca (giờ thường/tăng ca theo đoạn phân loại hr.time.rule) đã bỏ
          theo yêu cầu người dùng — số liệu phân loại vẫn thể hiện ở thẻ tổng đầu hộp thoại và tooltip ô
          trên lưới; bỏ dòng này cũng giúp một ca vừa khung, hết thanh cuộn dọc. Hộp thoại cũng không dùng
          Alert thông báo nào (lỗi qua window.alert, thành công qua số liệu/wordmark phản ánh tại chỗ) vì
          Alert chèn vào luồng sẽ đổi chiều cao form làm xuất hiện thanh cuộn.
          EN: The shift's "BE classification: …" line (normal/overtime per hr.time.rule segment) is gone
          per user request — classification figures still show in the header cards and the grid cell tooltip;
          removing it also lets one shift fit the frame with no vertical scrollbar. The dialog likewise uses
          no Alert notifications (errors via window.alert, success reflected in place by figures/wordmark)
          because an in-flow Alert would change the form height and bring up the scrollbar. */}

      {/* VI: Dấu ngắt tách hai ô giờ ở trên khỏi cụm nút Lưu/Xóa ở dưới; my: 6 (24px mỗi phía theo spacing
          4px/đơn vị của theme) cho khoảng thở cân nhau trên/dưới: từ ô giờ xuống dấu ngắt và từ dấu ngắt
          xuống cụm nút đều xa, không dính nhau — cân với khoảng thở phía trên ô giờ trong thân hộp thoại. mx: -6
          (-24px) triệt tiêu đúng padding ngang spacing(6) của DialogContent để đường kẻ chạy suốt bề
          ngang hộp thoại, chạm hai mép cửa sổ thay vì dừng ở vùng nội dung. Cụm nút bên dưới kéo lên
          thêm 8px bằng mt: -2 (khoảng thở dưới dấu ngắt còn 16px) theo yêu cầu người dùng — cả hai cụm
          Lưu/Xóa và Xác nhận xóa/Hủy cùng mt: -2 nên đổi cụm không xê dịch hàng.
          EN: Divider between the time fields above and the Save/Delete buttons below; my: 6 (24px on each
          side at this theme's 4px spacing unit) gives equal breathing room top and bottom: a clear gap from
          the time fields down to the divider and from the divider down to the buttons, matching the gap
          above the time fields in the dialog body. mx: -6 (-24px) exactly cancels DialogContent's horizontal
          spacing(6) padding so the rule runs the full width of the dialog, edge to edge, instead of
          stopping at the content area. The button rows below are pulled up another 8px via mt: -2 (16px of
          breathing room under the divider) per user request — both the Save/Delete and Confirm-delete/Cancel
          clusters share mt: -2, so swapping clusters never shifts the row. */}
      <Divider sx={{ my: 6, mx: -6 }} />

      {confirmDelete ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mt: -2 }}>
          <Typography sx={{ fontSize: '0.85rem', color: 'error.main', fontWeight: 600 }}>{t.deleteShiftQ}</Typography>
          <Button
            size='small'
            color='error'
            variant='contained'
            onClick={handleDelete}
            disabled={busy}
            sx={{ height: 32 }}
          >
            {deleting ? t.deletingLabel : t.confirmDeleteLabel}
          </Button>
          <Button
            size='small'
            variant='outlined'
            onClick={() => setConfirmDelete(false)}
            disabled={busy}
            sx={{ height: 32 }}
          >{t.cancel}</Button>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mt: -2 }}>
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
          >{t.save}</Button>
          {/* VI: Ca mới chưa lưu chưa có gì để xóa — ẩn nút Xóa (form "Tạo" của Odoo cũng không có Delete,
              chỉ bản ghi đã lưu mới có). */}
          {!isCreate && (
            <Button
              size='small'
              color='error'
              variant='outlined'
              startIcon={<i className='tabler-trash' />}
              onClick={() => setConfirmDelete(true)}
              disabled={busy}
              sx={{ height: 32 }}
            >{t.delete}</Button>
          )}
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
  const t = useUiText()
  const locale = useUiLocale()
  const [items, setItems] = useState<AttendanceRecordType[]>([])

  // VI: Giờ làm tạm tính theo hai ô Giờ vào/Giờ ra đang sửa, chưa lưu — để thẻ số liệu ở đầu cửa sổ cập nhật ngay.
  //     Khoá theo id bản ghi; không có mục nào thì dùng số giờ đã lưu của bản ghi.
  // EN: Provisional worked hours from the check-in/out fields being edited, before saving, so the header figure
  //     cards update live. Keyed by record id; a missing entry falls back to the record's stored hours.
  const [liveWorked, setLiveWorked] = useState<Record<number, number | null>>({})

  // VI: Cờ đang gửi thao tác Xác nhận/Từ chối cho cả ngày. Hộp thoại không dùng Alert thông báo nào: thành
  //     công phản ánh qua wordmark/nút đổi ngay tại chỗ, lỗi hiện bằng window.alert — Alert chèn vào luồng
  //     sẽ đổi chiều cao form và làm xuất hiện thanh cuộn dọc.
  // EN: Busy flag for the whole-day confirm/refuse action. The dialog uses no Alert notifications at all:
  //     success is reflected in place by the wordmark/button swap, errors surface via window.alert — an
  //     in-flow Alert would change the form height and bring up the vertical scrollbar.
  const [stateBusy, setStateBusy] = useState<boolean>(false)

  // VI: Chỉ nạp lại danh sách ca khi cửa sổ mở cho một nhân viên/ngày mới; không đồng bộ lại theo prop `records`
  //     trong lúc đang mở để tránh đè lên nội dung người dùng đang sửa khi lưới tải lại ngầm.
  // EN: (Re)load the shift list only when the window opens for a new employee/day; deliberately do NOT resync from
  //     the `records` prop while open, so a background grid reload cannot overwrite what the user is editing.
  useEffect(() => {
    if (open) {
      setItems(records)
      setLiveWorked({})
      setStateBusy(false)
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
  const { totalNormal, totalOvertime, totalBlockedLeave } = useMemo(() => {
    let normal = 0
    let overtime = 0
    let blockedLeave = 0

    for (const record of items) {
      const liveHours = record.id != null ? liveWorked[record.id] : undefined

      if (liveHours != null) {
        const expected = Math.max(Number(record.expectedHours) || 0, 0)
        const liveOvertime = Math.max(liveHours - expected, 0)

        overtime += liveOvertime
        normal += liveHours - liveOvertime
      } else {
        // VI: Số đã lưu ưu tiên bản phân loại hr.time.rule của BE (normalWorkHours/classifiedOvertimeHours);
        //     bản BE cũ/chưa khớp rule thì quay về worked − overtime đã lưu như trước.
        // EN: Stored figures prefer the BE hr.time.rule classification; legacy BE rows / rule-less days
        //     keep the stored worked − overtime split as before.
        overtime += recordOvertimeHours(record)
        normal += recordNormalHours(record)
      }

      // VI: Giờ bị nghỉ lịch chặn là số của CẢ NGÀY do BE gửi kèm từng ca — lấy lớn nhất trong ngày.
      //     Giờ thiếu (`dayMissingHours`) không còn hiển thị ở trang Chấm công theo yêu cầu người dùng.
      // EN: Blocked-leave hours are a whole-DAY figure repeated by the BE on every shift — take the day max.
      //     Missing hours (`dayMissingHours`) are no longer displayed on the attendance page per user request.
      blockedLeave = Math.max(blockedLeave, Math.max(Number(record.blockedLeaveHours) || 0, 0))
    }

    return { totalNormal: normal, totalOvertime: overtime, totalBlockedLeave: blockedLeave }
  }, [items, liveWorked])

  // VI: Trạng thái hiển thị trên wordmark là trạng thái của CẢ NGÀY (không còn tabs theo loại công), suy từ
  //     mọi ca trong ngày; nút Xác nhận/Từ chối cũng áp cho toàn bộ ca, cờ ca đang mở xét trên mọi ca.
  // EN: The wordmark state is the WHOLE DAY's state (no more work-type tabs), derived from every shift of the
  //     day; the Confirm/Refuse button likewise applies to all shifts, and the open-shift flag considers all.
  const groupState = useMemo(() => aggregateGroupState(items), [items])
  const hasOpenShift = items.some(record => record.open)

  // VI: Chiều cao hộp thoại tính theo nội dung thật để một ca (kèm trường Nghỉ giữa ca) luôn nằm gọn, không
  //     còn thanh cuộn dọc: ngày trống 314px (thanh tiêu đề 41 + padding DialogContent 48 + hàng tổng giờ ~42 +
  //     dòng gợi ý ~28 + thẻ ca ~161 + biên đệm); ngày đã có ca gồm hàng trạng thái (~62) và ~161 cho mỗi ca
  //     trong ngày (+17 đệm đường kẻ pb: 4 giữa các ca) trên nền ~192px đã gồm đệm an toàn (nền cũ ~236px đã
  //     trừ ~44px của thanh Tabs vừa bỏ). Các đợt tăng/giảm vài px trước đó không còn cộng dồn vào số này.
  //     DraggableDialog vẫn kẹp không vượt khung nhìn nên nhiều ca thì phần thừa mới cuộn.
  // EN: Dialog height computed from the real content so one shift (with the Break Duration field) always fits
  //     with no vertical scrollbar: empty day 314px (41 title bar + 48 DialogContent padding + ~42 totals row +
  //     ~28 hint line + ~161 shift card + buffer); a day with shifts adds the status row (~62) and ~161 per
  //     shift of the day (+17 for the pb: 4 rule between shifts) on a ~192px base that already includes the
  //     safety buffer (the old ~236px base less the ~44px Tabs bar just removed). The earlier few-px passes no
  //     longer accumulate into this figure. DraggableDialog still caps at the viewport, so only content beyond
  //     that scrolls.

  const dialogHeight =
    items.length === 0 ? 314 : 192 + items.length * 161 + Math.max(items.length - 1, 0) * 17

  const handleSaved = (updated: AttendanceRecordType) => {
    // VI: Ca vừa tạo (id mới chưa có trong danh sách) được thêm ngay vào ngày; ca đã có thì cập nhật dòng đó.
    // EN: A just-created shift (new id not yet listed) is appended to the day; existing shifts update in place.
    setItems(prev =>
      updated.id != null && prev.some(record => record.id === updated.id)
        ? prev.map(record => (record.id === updated.id ? { ...record, ...updated } : record))
        : [...prev, updated]
    )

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

  // VI: Xác nhận/Từ chối cho CẢ NGÀY (không còn tabs theo loại công): gửi lại mọi ca trong ngày chưa ở trạng
  //     thái đích với `state` mới, giữ nguyên giờ vào/ra, nghỉ giữa ca, tăng ca đã duyệt và loại công hiện
  //     có để PUT không làm mất dữ liệu. Nút t.reject (chỉ hiện khi Đã xác nhận) gửi `draft` để đưa trạng
  //     thái về Nháp — không có trạng thái "bị từ chối" trên wordmark. Lỗi hiện bằng window.alert (không dùng
  //     Alert trong hộp thoại để không đổi chiều cao form); thành công phản ánh qua wordmark/nút đổi ngay.
  // EN: Confirm/Refuse for the WHOLE DAY (no more work-type tabs): resend every shift of the day not yet in
  //     the target state with the new `state`, echoing times, break, validated overtime and work type so the
  //     PUT cannot drop any data. The t.reject button (shown only while Validated) sends `draft` back to
  //     Draft — there is no "refused" state on the wordmark. Errors surface via window.alert (no in-dialog
  //     Alert, so the form height never changes); success is reflected in place by the wordmark/button swap.
  const handleGroupStateChange = async (nextState: 'validated' | 'draft') => {
    const targets = items.filter(
      record => record.id != null && normalizeAttendanceState(record.state) !== nextState
    )

    if (targets.length === 0) return

    // VI: PUT bắt buộc có giờ vào; thiếu thì dừng trước khi gửi để tránh cập nhật dở dang.
    // EN: PUT requires a check-in; abort before sending when one is missing so no half-done update happens.
    if (targets.some(record => !record.checkIn)) {
      window.alert(t.missingClockInCannotChangeDailyStatus)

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
          throw new Error(json?.message || t.erpApiHttpError(res.status))
        }

        updatedRows.push((json?.data && !json?.workedHours ? json.data : json) as AttendanceRecordType)
      }

      // VI: Không Alert thành công: các ca vừa PUT xong được áp vào `items` ở finally bên dưới nên wordmark và
      //     nút đổi ngay tại chỗ — đó là phản hồi; chèn Alert sẽ đẩy các thẻ ca xê dịch đúng lúc vừa thao tác.
      // EN: No success Alert: the just-saved shifts are applied to `items` in the finally below, so the wordmark
      //     and button swap in place — that is the feedback; an inserted Alert would shove the cards at that moment.
    } catch (exception) {
      window.alert(exception instanceof Error ? exception.message : t.cannotChangeDailyAttendanceStatus)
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
      title={t.attendanceDayTitle(employee?.name ?? t.employeeById(employee?.id ?? ''), formatWeekday(locale, date))}

      // VI: Chiều cao theo `dialogHeight` tính phía trên (ngày trống 314px; ngày có ca cộng hàng trạng thái
      //     và từng ca trong ngày) nên một ca kèm trường Nghỉ giữa ca nằm gọn không cuộn dọc; trường
      //     Break Duration thêm một hàng ~48px mỗi thẻ ca là nguyên nhân 350px cũ bị tràn cuộn.
      // EN: Height follows the `dialogHeight` computed above (empty day 314px; a day with shifts adds the
      //     status row and each shift of the day), so one shift with its Break Duration field
      //     fits without a vertical scrollbar; the Break field's extra ~48px row per card is what overflowed
      //     the old fixed 350px height.
      height={dialogHeight}
    >
      <>
          {/* VI: Đầu nội dung chỉ còn hai thẻ số liệu giờ thường/tăng ca của cả ngày (canh phải như trước);
              dòng ngày đã chuyển lên thanh tiêu đề cửa sổ, dòng "n ca · Giờ Việt Nam (UTC+7)" đã bỏ theo yêu cầu.
              EN: Content header now holds only the day's normal/overtime figure cards (right-aligned as before);
              the date line moved to the window title bar and the "n shifts · Vietnam time (UTC+7)" line is gone
              as requested. */}
          {/* VI: Khoảng cách quanh hàng tổng giờ thu hẹp cả hai phía: mt: -2 kéo lên sát padding trên của
              DialogContent (24px → ~16px), mb: 1.5 (6px) thay vì 3 (12px) ở các đợt trước để gần hàng trạng thái.
              EN: Gaps around the totals row shrink on both sides: mt: -2 pulls it toward DialogContent's top
              padding (24px → ~16px), mb: 1.5 (6px) instead of the previous mb: 3 (12px) toward the status row. */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap', mt: -2, mb: 1.5 }}>
            <SummaryStat label={t.normalHours} value={formatDurationHours(locale, totalNormal)} />
            <SummaryStat label={t.overtime} value={formatDurationHours(locale, totalOvertime)} warning={totalOvertime > 0} />
            {/* VI: Thẻ giờ bị nghỉ lịch chặn do BE dry-run theo hr.time.rule gửi kèm — chỉ hiện khi > 0.
                Giờ thiếu (`dayMissingHours`) BE vẫn trả nhưng không còn hiển thị ở trang Chấm công.
                EN: Blocked-leave card from the BE hr.time.rule dry-run — shown only when > 0.
                Missing hours (`dayMissingHours`) are still returned by the BE but no longer displayed
                on the attendance page. */}
            {totalBlockedLeave > 0 && <SummaryStat label={t.scheduledLeave} value={formatDurationHours(locale, totalBlockedLeave)} />}
          </Box>

          {items.length > 0 && (
            <>
          {/* VI: Phần thân khi đã có ca bắt đầu bằng khoảng thở trên: pt: 4 (16px theo spacing 4px của
              theme) cộng mb: 1.5 của hàng tổng giờ (6px) thành ~22px từ thẻ tổng xuống hàng trạng thái —
              cân với dấu ngắt Divider my: 6 (24px mỗi phía) bên dưới ô giờ. Hàng trạng thái cách các
              thẻ ca bên dưới bằng mb: 4 (16px) của chính nó.
              EN: The body with existing shifts starts with top breathing room: pt: 4 (16px at this theme's
              4px spacing unit) plus the totals row's mb: 1.5 (6px) makes ~22px down to the status row —
              matching the Divider below the time fields (my: 6, 24px each side). The status row sits
              16px (its mb: 4) above the shift cards below it. */}
          <Box sx={{ pt: 4 }}>
          {/* VI: Hàng trạng thái của CẢ NGÀY, ngay đầu phần thân khi đã có ca: nút Xác nhận/Từ chối canh
              trái, wordmark (kèm cờ t.openShift khi ngày có ca đang mở) canh phải. Hàng cao cố định 30px
              theo wordmark đã giảm 4px (nút icon Xác nhận/Từ chối thu xuống 28px cho cân với wordmark,
              chip 30px, tất cả canh giữa) nên đổi trạng thái/ẩn-hiện chip không làm hàng cao thấp khác nhau.
              Chỉ có hai trạng thái: đang Nháp thì nút "Xác nhận", đang Đã xác nhận thì nút t.reject để quay
              về Nháp.
              EN: Status row for the WHOLE DAY, at the top of the body when shifts exist: the Confirm/Refuse
              button left-aligned, the wordmark (plus the "open shift" flag when the day has one)
              right-aligned. The row is a fixed 30px tall following the wordmark reduced by 4px (Confirm/
              Refuse icon buttons shrunk to 28px to balance the wordmark, chip 30px, all centered), so state
              switches and chip show/hide never change its height. Only two states exist: Draft shows
              "Xác nhận", Validated shows t.reject to return to Draft. */}
          <Box sx={{ display: 'flex', alignItems: 'center', height: 30, mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {/* VI: Hai nút Xác nhận/Từ chối thay nhau hiển thị theo trạng thái của cả ngày: Đã xác
                  nhận thì chỉ nút Từ chối tồn tại (gửi `draft` quay về Nháp), Nháp thì chỉ nút Xác nhận.
                  EN: The Confirm/Refuse buttons alternate with the whole day's state: while Validated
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
                <Tooltip title={stateBusy ? t.savingLabel : t.reject}>
                  <span>
                    <IconButton
                      size='small'
                      color='error'
                      onClick={() => handleGroupStateChange('draft')}
                      disabled={stateBusy}
                      aria-label={stateBusy ? t.savingLabel : t.reject}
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
                <Tooltip title={stateBusy ? t.savingLabel : t.confirm}>
                  <span>
                    <IconButton
                      size='small'
                      color='primary'
                      onClick={() => handleGroupStateChange('validated')}
                      disabled={stateBusy}
                      aria-label={stateBusy ? t.savingLabel : t.confirm}
                      sx={{ border: 1, borderColor: 'divider', width: 28, height: 28, flexShrink: 0, fontSize: '1.125rem' }}
                    >
                      {stateBusy ? <CircularProgress size={14} color='inherit' /> : <i className='tabler-check' />}
                    </IconButton>
                  </span>
                </Tooltip>
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 'auto', pl: 2 }}>
              {hasOpenShift && (
                <Chip size='small' color='warning' variant='outlined' label={t.openShift} sx={{ height: 30 }} />
              )}
              <AttendanceStateWordmark state={groupState} />
            </Box>
          </Box>

          {/* VI: Mọi ca trong ngày hiện ở một danh sách duy nhất (không còn tab theo loại công); lỗi đổi
              trạng thái hiện bằng window.alert ở trên, không chèn Alert vào luồng làm đổi chiều cao form.
              EN: Every shift of the day lists in one single list (no more work-type tabs); state-change
              errors surface via window.alert above, never an in-flow Alert that would change form height. */}
          {items.map((record, index) => (
            <AttendanceShiftEditor
              key={record.id ?? index}
              record={record}

              // VI: Mốc quy đổi giờ là NGÀY GIỜ VIỆT NAM của check-in (không phải cột `date` của lưới) để ca qua
              //     nửa đêm không bị lùi một ngày khi Lưu; bản ghi không có check-in thì mới dùng ngày của ô lưới.
              // EN: Times convert against the VIETNAM-TIME DATE of check-in (not the grid's `date` column) so an
              //     overnight shift does not move a day back on Save; only records without check-in fall back to the cell date.
              date={toVnDateKey(record.checkIn) || date}
              erpUrl={erpUrl}
              showDivider={index < items.length - 1}
              onSaved={handleSaved}
              onDeleted={handleDeleted}
              onLiveHoursChange={handleLiveHours}
            />
          ))}
          </Box>
            </>
          )}

          {/* VI: Ngày trống dùng luôn chính hộp thoại xem/cập nhật này để tạo ca mới (không gắn thêm khối tạo
              vào dưới các ca đã có): cùng thanh tiêu đề/thẻ tổng giờ ở trên, phần thân là một thẻ ca chưa lưu
              (POST, trạng thái Nháp); lưu xong hộp thoại tự chuyển sang chế độ xem/cập nhật các ca đã có.
              Ngày đã có ca chỉ hiện các thẻ xem/sửa ở trên, không có thêm khối tạo ca nào.
              EN: An empty day uses this very view/update dialog to create a new shift (no create block is
              appended below existing shifts): the same title bar/totals cards above, and the body is a single
              unsaved shift card (POST, Draft state); once saved the dialog switches to viewing/editing the
              day's shifts. A day with shifts shows only the view/edit cards above, with no extra create block. */}
          {items.length === 0 && (
            <Box>
              <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', mb: 2 }}>{t.dayNoShiftHint}</Typography>
              <AttendanceShiftEditor
                record={{ id: null, employeeId: employee?.id ?? null, breakDuration: 0 }}
                date={date}
                erpUrl={erpUrl}
                onSaved={handleSaved}
                onDeleted={handleDeleted}
                onLiveHoursChange={handleLiveHours}
              />
            </Box>
          )}
      </>
    </DraggableDialog>
  )
}

export default AttendanceDayDialog
