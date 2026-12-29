'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// MUI Imports
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Next Imports

// Third-party Imports
import { useSelector } from 'react-redux'
import { format, isValid, parse, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { alpha } from '@mui/material/styles'

// Component Imports
import AttendanceDayDialog from './AttendanceDayDialog'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import {
  formatDateDmY,
  formatDurationHours,
  formatHours,
  formatTime,
  recordNormalHours,
  recordOvertimeHours,
  type AttendanceRecordType
} from './attendanceUtils'
import { useUiText, useUiLocale } from '@/hooks/useUiText'
import type { UiLocale } from '@/utils/uiText'

// VI: Nhân viên từ GET /api/config/employees (bản ghi master-data theo cột snake_case, chỉ đọc các cột lưới tháng cần).
// EN: Employee from GET /api/config/employees (master-data record in snake_case; only the monthly-grid columns).
type EmployeeRowType = {
  id: number
  name?: string | null
  resource_id?: number | null
  resource_calendar_id?: number | null
}

// VI: Một dòng lịch làm việc trong tuần từ GET /api/config/resource-calendar-attendances
//     (bảng resource_calendar_attendance): dayofweek theo quy ước Odoo 0 = Thứ Hai ... 6 = Chủ Nhật (kiểu TEXT trong DB).
// EN: One weekday schedule line from GET /api/config/resource-calendar-attendances
//     (resource_calendar_attendance table): dayofweek uses the Odoo convention 0 = Monday ... 6 = Sunday (TEXT in DB).
type CalendarAttendanceLineType = {
  calendar_id?: number | null
  dayofweek?: number | string | null
  duration_hours?: number | string | null
}

// VI: Một ngày nghỉ lịch (lễ chung/nghỉ riêng) từ GET /api/config/resource-calendar-leaves
//     (bảng resource_calendar_leaves): chỉ các dòng resource_id = null (lễ chung) mới trừ vào giờ chuẩn như BE.
// EN: One calendar leave (public holiday / scoped leave) from GET /api/config/resource-calendar-leaves
//     (resource_calendar_leaves table): only resource_id = null rows (public holidays) reduce standard hours, like the BE.
type CalendarLeaveType = {
  calendar_id?: number | null
  resource_id?: number | null
  date_from?: string | null
  date_to?: string | null
  count_as?: string | null
}

// VI: Tổng hợp một ô ngày của một nhân viên: trong một ngày có thể có nhiều ca (vd ca thường 8h + ca tăng ca riêng 1h
//     như dữ liệu Simon Jones ngày 01/06/2026). Số giờ lấy theo phân loại BE (hr.time.rule ở đường đọc) khi
//     có, chưa phân loại thì worked_hours − overtime_hours đã lưu của từng ca cộng lại. `blockedLeaveHours`
//     là số NGÀY phía BE gửi kèm mọi ca (lấy giá trị lớn nhất trong ngày, không cộng dồn); giờ thiếu
//     (`dayMissingHours`) BE vẫn trả nhưng FE không hiển thị trên bảng chấm công theo yêu cầu người dùng.
//     `overtimeByType` gom các đoạn tăng ca đã phân loại theo loại công của rule/ca typed.
// EN: One employee-day cell aggregate: a day may hold several shifts (e.g. a regular 8h shift + a separate 1h
//     overtime shift like Simon Jones on 2026-06-01). Hours prefer the BE hr.time.rule read-path
//     classification; unclassified shifts keep stored worked_hours − overtime_hours. The day-level
//     blocked-leave figure repeats on every shift (max wins, never summed); missing hours
//     (`dayMissingHours`) are still returned by the BE but no longer displayed on the attendance
//     grid per user request. overtimeByType groups classified overtime segments by rule/typed work entry type.
type DayAggregateType = {
  normalHours: number
  overtimeHours: number
  blockedLeaveHours: number
  overtimeByType: Array<{ key: string; label: string; hours: number }>

  // VI: Đoạn trong cửa sổ giờ của rule `day` (vd ca đêm) gom theo tên rule — hiển thị riêng ở tooltip, không cộng vào tăng ca.
  // EN: In-window (`day` rule) segments grouped by rule name — shown separately in the tooltip, never added to overtime.
  windowByType: Array<{ key: string; label: string; hours: number }>
  records: AttendanceRecordType[]
}

type MonthDayType = {
  dateStr: string
  day: number
  weekdayLabel: string
  odooDayOfWeek: number
  isToday: boolean
}

const ODOO_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const WEEKDAY_LABELS_BY_LOCALE: Record<UiLocale, string[]> = {
  vi: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  fr: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
  ar: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
}

// VI: Các ngày trong tháng được chọn: mỗi ngày gồm chuỗi ngày yyyy-mm-dd, số ngày, nhãn thứ tiếng Việt,
//     thứ theo quy ước Odoo và cờ hôm nay. Ngày tháng tính theo UTC để không lệch theo múi giờ trình duyệt.
// EN: Days of the selected month: each with its yyyy-mm-dd string, day number, Vietnamese weekday label,
//     Odoo-convention weekday and today flag. Month math uses UTC so browser timezones cannot shift it.
function getMonthDays(locale: UiLocale, monthValue: string): MonthDayType[] {
  const [year, monthIdx] = monthValue.split('-').map(Number)

  if (!year || !monthIdx) return []

  const lastDay = new Date(Date.UTC(year, monthIdx, 0)).getUTCDate()
  const now = new Date()
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  const days: MonthDayType[] = []

  for (let day = 1; day <= lastDay; day++) {
    const dateStr = `${monthValue}-${String(day).padStart(2, '0')}`
    const utcDay = new Date(Date.UTC(year, monthIdx - 1, day)).getUTCDay()

    days.push({
      dateStr,
      day,
      weekdayLabel: WEEKDAY_LABELS_BY_LOCALE[locale][utcDay],
      odooDayOfWeek: (utcDay + 6) % 7,
      isToday: dateStr === todayStr
    })
  }

  return days
}

function shiftMonth(monthValue: string, delta: number): string {
  const [year, monthIdx] = monthValue.split('-').map(Number)
  const shifted = new Date(Date.UTC(year, monthIdx - 1 + delta, 1))

  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, '0')}`
}

// VI: Số giờ chuẩn của một ngày, tính ĐÚNG như AttendanceService.expectedHours phía Java:
//     tổng duration_hours của các dòng lịch theo thứ trong tuần; nếu bằng 0 thì rơi xuống mặc định hành chính
//     Thứ Hai–Thứ Sáu 8h (kể cả khi lịch có dòng cho ngày khác), cuối tuần 0;
//     cuối cùng trừ đi giờ bị chắn bởi ngày nghỉ lịch chung (resource_id = null, count_as <> 'work',
//     thuộc lịch của nhân viên hoặc không gắn lịch) giao với ngày đó, không xuống dưới 0.
//     Ngày có giờ chuẩn đã điều chỉnh = 0 là ngày nghỉ theo lịch của nhân viên đó (ô bị tô mờ, vô hiệu).
// EN: A day's standard hours, computed EXACTLY like the Java AttendanceService.expectedHours:
//     sum of duration_hours over weekday schedule lines; when zero, falls back to the office default
//     Monday–Friday 8h (even if the calendar has lines for other weekdays), weekends 0;
//     finally subtracts hours blocked by public calendar leaves (resource_id = null, count_as <> 'work',
//     scoped to the employee's calendar or unscoped) overlapping that day, never below 0.
//     A day whose adjusted standard hours are 0 is that employee's scheduled day off (greyed, disabled cell).
function getAdjustedStandardHours(
  employee: EmployeeRowType,
  day: MonthDayType,
  linesByCalendar: Map<number, CalendarAttendanceLineType[]>,
  leaves: CalendarLeaveType[]
): number {
  const calendarId = employee.resource_calendar_id ?? null
  const lines = calendarId != null ? (linesByCalendar.get(calendarId) ?? []) : []

  const scheduled = lines
    .filter(line => Number(line.dayofweek) === day.odooDayOfWeek)
    .reduce((sum, line) => sum + (Number(line.duration_hours) || 0), 0)

  const isOfficeWeekday = day.odooDayOfWeek <= 4
  const base = scheduled > 0 ? scheduled : isOfficeWeekday ? 8 : 0

  if (base <= 0) return 0

  const dayStartMs = Date.parse(`${day.dateStr}T00:00:00`)
  const dayEndMs = dayStartMs + 24 * 60 * 60 * 1000
  let blocked = 0

  for (const leave of leaves) {
    if (leave.resource_id != null) continue
    if ((leave.count_as ?? 'leave') === 'work') continue
    if (leave.calendar_id != null && calendarId != null && Number(leave.calendar_id) !== calendarId) continue
    if (!leave.date_from || !leave.date_to) continue

    const fromMs = Date.parse(leave.date_from)
    const toMs = Date.parse(leave.date_to)

    if (Number.isNaN(fromMs) || Number.isNaN(toMs)) continue

    const overlapMs = Math.min(toMs, dayEndMs) - Math.max(fromMs, dayStartMs)

    if (overlapMs > 0) blocked += overlapMs / (60 * 60 * 1000)
  }

  return Math.max(base - blocked, 0)
}

// VI: Trang Bảng chấm công theo mẫu lưới tháng của Odoo txu1 (/odoo/attendances, view gantt monthly
//     `hr.attendance.gantt.view.employee.monthly.hours` với display_unavailability=1):
//     chọn một THÁNG → toàn bộ các ngày trong tháng hiện theo chiều ngang, mỗi dòng là một nhân viên;
//     ngày nghỉ theo lịch làm việc gắn với nhân viên (giờ chuẩn đã điều chỉnh = 0) bị tô mờ và vô hiệu;
//     ngày có chấm công hiện giờ làm thường và giờ tăng ca trong ô (rê chuột xem chi tiết từng ca).
//     Khung trang, font Odoo 0.85rem, hover và dòng tổng cuối bảng sao chép định dạng các trang báo cáo.
//     Dữ liệu: chấm công theo tháng qua endpoint search phân trang mới của BE (vòng lặp limit=200 tới hết totalCount),
//     nhân viên đang active + dòng lịch làm việc + ngày nghỉ lịch qua endpoint danh mục chung (vòng lặp limit=500).
// EN: Attendance Sheet page following the txu1 Odoo month grid (/odoo/attendances, the monthly gantt view
//     `hr.attendance.gantt.view.employee.monthly.hours` with display_unavailability=1):
//     selecting a MONTH shows every day of the month across columns, one row per employee;
//     days off per the employee's work schedule (adjusted standard hours = 0) are greyed out and disabled;
//     days with attendance show regular work hours and overtime inside the cell (hover for per-shift details).
//     The page frame, Odoo 0.85rem font, hover and footer total row copy the report pages' formats.
//     Data: month attendances via the BE's new paged search endpoint (200-per-call loop until totalCount),
//     active employees + schedule lines + calendar leaves via the common catalog endpoint (500-per-call loop).
const BangChamCong = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // VI: Chế độ lọc-theo-phiếu-lương khi vào từ chi tiết phiếu lương (tab Chứng từ liên quan): các tham số
  //     employeeId + month + payslipId khóa trang đúng một nhân viên và đúng tháng của phiếu hiện tại — định dạng
  //     lưới tháng và hộp thoại ngày giữ nguyên như trang chấm công này, chỉ phạm vi dữ liệu bị thu hẹp.
  //     Thiếu/sai định dạng tham số thì coi như vào trang bình thường (không khóa).
  // EN: Payslip-filtered mode when arriving from the payslip detail (Related Documents tab): employeeId + month +
  //     payslipId lock the page to exactly one employee and the current payslip's month — the month-grid format and
  //     day dialog stay identical to this attendance page, only the data scope narrows. Missing/malformed params
  //     mean a normal visit (unlocked).
  const parsePositiveIntParam = (value: string | null): number | null =>
    value != null && /^\d+$/.test(value) && Number(value) > 0 ? Number(value) : null

  const lockedEmployeeId = parsePositiveIntParam(searchParams.get('employeeId'))
  const lockedPayslipId = parsePositiveIntParam(searchParams.get('payslipId'))
  const monthParam = searchParams.get('month')

  const initialMonth =
    monthParam != null && /^\d{4}-(0[1-9]|1[0-2])$/.test(monthParam) ? monthParam : null

  // VI: Ngữ cảnh phiếu lương cho banner khi vào theo link từ chi tiết phiếu (tên phiếu/nhân viên/kỳ) — đọc từ API
  //     phiếu để banner luôn đúng dữ liệu thật thay vì tin chữ trên URL.
  // EN: Payslip context for the banner when arriving via the payslip-detail link (payslip/employee names + period)
  //     — read from the payslip API so the banner always shows real data instead of trusting URL text.
  const [payslipContext, setPayslipContext] = useState<{
    name?: string | null
    employeeName?: string | null
    dateFrom?: string | null
    dateTo?: string | null
  } | null>(null)

  const today = new Date().toISOString().slice(0, 10)

  const [month, setMonth] = useState<string>(initialMonth ?? today.slice(0, 7))
  const [employees, setEmployees] = useState<EmployeeRowType[]>([])
  const [byEmployee, setByEmployee] = useState<Map<number, Map<string, DayAggregateType>>>(new Map())
  const [calendarLines, setCalendarLines] = useState<CalendarAttendanceLineType[]>([])
  const [calendarLeaves, setCalendarLeaves] = useState<CalendarLeaveType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  // VI: Ô ngày đang mở trong cửa sổ chi tiết (nhân viên + ngày); null = cửa sổ đang đóng.
  // EN: The day cell currently open in the detail window (employee + date); null = window closed.
  const [activeDay, setActiveDay] = useState<{ employeeId: number; date: string } | null>(null)

  // VI: Bộ đếm lần tải để các lần tải cũ về muộn không ghi đè tháng mới hơn (đổi tháng nhanh).
  // EN: Fetch sequence counter so late stale loads cannot overwrite a newer month (fast month switching).
  const requestSeqRef = useRef(0)

  const days = getMonthDays(locale, month)

  // VI: Khoảng ngày của tháng được chọn: từ ngày 01 tới ngày cuối tháng.
  // EN: Date range of the selected month: the 1st through the last day of the month.
  const monthRange = (value: string) => {
    const [year, monthIdx] = value.split('-').map(Number)
    const lastDay = new Date(Date.UTC(year, monthIdx, 0)).getUTCDate()

    return { dateFrom: `${value}-01`, dateTo: `${value}-${String(lastDay).padStart(2, '0')}` }
  }

  // VI: Tải TOÀN BỘ một danh mục qua endpoint chung theo từng trang 500 (trần mỗi lần gọi của BE) tới khi đủ total —
  //     không gọi một lần limit lớn rồi bị cắt im lặng, cũng không giữ trần cứng như limit=100 trước đây.
  // EN: Load a whole catalog via the common endpoint in 500-record pages (the BE per-call cap) until total is reached —
  //     no single oversized call silently truncated, and no hard cap like the former limit=100.
  async function fetchAllMasterData<T>(model: string, params: Record<string, string> = {}): Promise<T[]> {
    const all: T[] = []
    let offset = 0
    let total = Number.POSITIVE_INFINITY

    while (all.length < total) {
      const query = new URLSearchParams({ limit: '500', offset: String(offset), ...params })
      const res = await fetch(`${erpUrl}/api/config/${model}?${query.toString()}`, { method: 'GET' })

      if (!res.ok) {
        throw new Error(t.erpApiHttpErrorConfig(res.status, erpUrl, model))
      }

      const json = await res.json().catch(() => null)

      if (json?.success === false) {
        throw new Error(json?.message || t.erpApiErrorConfig(model))
      }

      const items = (json?.data?.items ?? []) as T[]

      total = Number(json?.data?.total ?? items.length)

      if (items.length === 0) break
      all.push(...items)
      offset += items.length
    }

    return all
  }

  // VI: Tải TOÀN BỘ chấm công của tháng qua endpoint search mới (PageResponse { items, totalCount }, trần 200/lần gọi)
  //     theo từng trang tới khi hết totalCount; vẫn chấp nhận cả dạng mảng trần/response cũ nếu BE trả khác.
  // EN: Load ALL of the month's attendances via the new search endpoint (PageResponse { items, totalCount }, 200/call cap)
  //     page by page until totalCount is reached; legacy bare-array shapes are still accepted if the BE differs.
  async function fetchAllAttendances(
    dateFrom: string,
    dateTo: string,
    employeeId?: number | null
  ): Promise<AttendanceRecordType[]> {
    const all: AttendanceRecordType[] = []
    let offset = 0
    let total = Number.POSITIVE_INFINITY

    while (all.length < total) {
      // VI: Chế độ lọc-theo-phiếu: chỉ tải ca của đúng nhân viên cần hiện, không tải cả tháng của mọi người.
      // EN: Payslip-filtered mode: load only the target employee's shifts, not the whole month for everyone.
      const query = new URLSearchParams({
        dateFrom,
        dateTo,
        limit: '200',
        offset: String(offset),
        ...(employeeId != null ? { employeeId: String(employeeId) } : {})
      })

      const res = await fetch(`${erpUrl}/hrm/hr/attendances/search?${query.toString()}`, { method: 'GET' })

      if (!res.ok) {
        throw new Error(t.erpApiHttpErrorAttendancesSearch(res.status, erpUrl))
      }

      const json = await res.json().catch(() => null)
      const items = (Array.isArray(json) ? json : (json?.items ?? json?.data?.items ?? json?.data ?? [])) as AttendanceRecordType[]

      total = Number(json?.totalCount ?? json?.total ?? json?.data?.total ?? items.length)

      if (items.length === 0) break
      all.push(...items)
      offset += items.length
    }

    return all
  }

  async function loadMonth(targetMonth: string = month) {
    if (!targetMonth) return

    const requestSeq = ++requestSeqRef.current

    setLoading(true)
    setError('')

    try {
      const { dateFrom, dateTo } = monthRange(targetMonth)

      // VI: Lịch làm việc/dòng nghỉ lịch là dữ liệu phụ để tô mờ ngày nghỉ: tải lỗi (vd BE chưa khởi động lại với model mới)
      //     thì bỏ qua và lưới tự rơi xuống quy tắc mặc định Thứ Hai–Thứ Sáu như BE; nhân viên/chấm công là dữ liệu chính, lỗi thì báo rõ.
      // EN: Schedule lines/calendar leaves are supporting data for shading days off: on failure (e.g. BE not yet restarted
      //     with the new models) they are skipped and the grid falls back to the BE's Monday–Friday default;
      //     employees/attendances are primary data whose failure is reported clearly.
      const [employeeRows, attendanceRecords, calendarLineRows, calendarLeaveRows] = await Promise.all([
        fetchAllMasterData<EmployeeRowType>('employees', { active: 'true' }),
        fetchAllAttendances(dateFrom, dateTo, lockedEmployeeId),
        fetchAllMasterData<CalendarAttendanceLineType>('resource-calendar-attendances').catch(() => [] as CalendarAttendanceLineType[]),
        fetchAllMasterData<CalendarLeaveType>('resource-calendar-leaves').catch(() => [] as CalendarLeaveType[])
      ])

      if (requestSeq !== requestSeqRef.current) return

      // VI: Nhân viên có chấm công trong tháng nhưng không có trong danh sách đang active (vd đã lưu trữ) vẫn được thêm hàng
      //     để dữ liệu chấm công không bị mất khỏi lưới; sắp xếp hàng theo tên nhân viên.
      // EN: Employees with attendances this month but absent from the active roster (e.g. archived) still get a row
      //     so no attendance data is lost from the grid; rows are ordered by employee name.
      const employeeById = new Map<number, EmployeeRowType>()

      for (const employee of employeeRows) {
        employeeById.set(employee.id, employee)
      }

      for (const record of attendanceRecords) {
        if (record.employeeId != null && !employeeById.has(record.employeeId)) {
          employeeById.set(record.employeeId, {
            id: record.employeeId,
            name: record.employeeName ?? t.employeeByRecordId(record.employeeId),
            resource_calendar_id: record.resourceCalendarId ?? null
          })
        }
      }

      // VI: Chế độ lọc-theo-phiếu: lưới chỉ còn đúng hàng của nhân viên trên phiếu. Nhân viên đã lưu trữ / không
      //     có mặt trong danh sách active mà cũng không có ca nào trong tháng thì tải trực tiếp một bản ghi để
      //     hàng vẫn hiện (kèm lịch làm việc để tô ngày nghỉ đúng); các nhân viên khác bị loại khỏi lưới.
      // EN: Payslip-filtered mode: the grid keeps only the payslip employee's row. An archived/absent employee with
      //     no shifts this month is fetched directly so the row (and its schedule shading) still shows; every other
      //     employee is removed from the grid.
      if (lockedEmployeeId != null) {
        if (!employeeById.has(lockedEmployeeId)) {
          try {
            const empRes = await fetch(`${erpUrl}/api/config/employees/${lockedEmployeeId}`, { method: 'GET' })

            if (empRes.ok) {
              const empJson = await empRes.json().catch(() => null)
              const employee = empJson?.data

              if (employee) {
                employeeById.set(lockedEmployeeId, {
                  id: Number(employee.id ?? lockedEmployeeId),
                  name: employee.name ?? null,
                  resource_calendar_id: employee.resource_calendar_id ?? employee.resourceCalendarId ?? null
                })
              }
            }
          } catch {
            // VI: Không tải được nhân viên phụ trợ thì lưới đã có ca (nếu có) vẫn dựng từ bản ghi chấm công ở trên.
            // EN: If the auxiliary employee fetch fails, shifts already in the grid (when any) still build the row above.
          }
        }

        for (const id of [...employeeById.keys()]) {
          if (id !== lockedEmployeeId) employeeById.delete(id)
        }
      }

      const sortedEmployees = [...employeeById.values()].sort((a, b) =>
        String(a.name ?? '').localeCompare(String(b.name ?? ''), 'vi')
      )

      // VI: Gom các ca theo nhân viên × ngày (khóa ngày dùng cột `date` của bản ghi — ngày check-in phía BE đã chuẩn hóa).
      // EN: Aggregate shifts by employee × day (day key uses the record's `date` column — the BE-normalized check-in day).
      const aggregated = new Map<number, Map<string, DayAggregateType>>()

      for (const record of attendanceRecords) {
        if (record.employeeId == null) continue

        const dayKey = (record.date ?? record.checkIn ?? '').slice(0, 10)

        if (!dayKey) continue

        if (!aggregated.has(record.employeeId)) {
          aggregated.set(record.employeeId, new Map())
        }

        const byDay = aggregated.get(record.employeeId) as Map<string, DayAggregateType>

        const current = byDay.get(dayKey) ?? {
          normalHours: 0,
          overtimeHours: 0,
          blockedLeaveHours: 0,
          overtimeByType: [],
          windowByType: [],
          records: []
        }

        current.normalHours += recordNormalHours(record)
        current.overtimeHours += recordOvertimeHours(record)

        // VI: Số giờ bị nghỉ lịch chặn là số của CẢ NGÀY do BE gửi kèm từng ca — lấy lớn nhất trong ngày
        //     chứ không cộng dồn theo ca (cộng sẽ nhân đôi khi ngày có nhiều ca). Giờ thiếu
        //     (`dayMissingHours`) không còn hiển thị trên bảng chấm công nên không gom ở đây.
        // EN: Blocked-leave hours are a whole-DAY figure the BE repeats on every shift — take the
        //     day maximum instead of summing per shift (summing would double-count multi-shift days).
        //     Missing hours (`dayMissingHours`) are no longer shown on the attendance grid, so they
        //     are not aggregated here.
        current.blockedLeaveHours = Math.max(
          current.blockedLeaveHours,
          Math.max(Number(record.blockedLeaveHours) || 0, 0)
        )

        for (const segment of record.workSegments ?? []) {
          const segmentHours = Math.max(Number(segment.hours) || 0, 0)

          if (segmentHours <= 0) continue

          // VI: Đoạn cửa sổ giờ (`day`, vd ca đêm) gom riêng theo tên rule; đoạn còn lại (tăng ca theo
          //     tổng thời lượng của ngày) gom theo loại công như trước.
          // EN: Time-window (`day`, e.g. night work) segments group separately by rule name; the rest
          //     (day-total overtime) keeps grouping by work type as before.
          const isWindowSegment = segment.kind === 'window'

          const segmentKey = isWindowSegment
            ? `window-${segment.ruleName || segment.workEntryTypeId || segment.workEntryTypeCode || 'window'}`
            : String(segment.workEntryTypeId ?? segment.workEntryTypeCode ?? segment.workEntryTypeName ?? 'overtime')

          const bucket = isWindowSegment ? current.windowByType : current.overtimeByType
          const existingSegment = bucket.find(entry => entry.key === segmentKey)

          if (existingSegment) {
            existingSegment.hours += segmentHours
          } else {
            bucket.push({
              key: segmentKey,
              label: isWindowSegment
                ? segment.ruleName || segment.workEntryTypeName || segment.workEntryTypeCode || t.timeWindow
                : segment.workEntryTypeName || segment.workEntryTypeCode || t.overtime,
              hours: segmentHours
            })
          }
        }

        current.records.push(record)
        byDay.set(dayKey, current)
      }

      setEmployees(sortedEmployees)
      setByEmployee(aggregated)
      setCalendarLines(calendarLineRows)
      setCalendarLeaves(calendarLeaveRows)
    } catch (exception) {
      if (requestSeq !== requestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
    } finally {
      if (requestSeq === requestSeqRef.current) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    // VI: Đổi tháng thì đóng cửa sổ chi tiết đang mở — ô ngày của tháng cũ không còn trên lưới.
    // EN: Changing the month closes the open detail window — the old month's day cell is no longer on the grid.
    setActiveDay(null)
    loadMonth(month)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month])

  // VI: Đọc ngữ cảnh phiếu lương cho banner khi đến từ link chi tiết phiếu (payslipId trên URL). Lỗi tải là dữ
  //     liệu phụ — banner khi đó hiện theo id + nhân viên đang khóa thay vì chặn lưới.
  // EN: Load the payslip context for the banner when arriving from the payslip-detail link (payslipId in the URL).
  //     A load failure is auxiliary — the banner then falls back to the id plus the locked employee.
  useEffect(() => {
    if (lockedPayslipId == null) return

    let cancelled = false

    ;(async () => {
      try {
        const res = await fetch(`${erpUrl}/hrm/hr/payslips/${lockedPayslipId}`, { method: 'GET' })

        if (!res.ok) return

        const json = await res.json().catch(() => null)
        const slip = json?.data?.payslip ?? json?.payslip

        if (slip && !cancelled) {
          setPayslipContext({
            name: slip.name ?? null,
            employeeName: slip.employeeName ?? null,
            dateFrom: slip.dateFrom ?? null,
            dateTo: slip.dateTo ?? null
          })
        }
      } catch {
        // VI: Banner tự rơi xuống dạng id + tên nhân viên trên lưới khi không đọc được phiếu.
        // EN: The banner falls back to the id plus the grid employee name when the payslip cannot be read.
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lockedPayslipId])

  // VI: Gom dòng lịch làm việc theo calendar_id để tính giờ chuẩn từng ngày cho từng nhân viên.
  // EN: Group schedule lines by calendar_id to compute each employee's daily standard hours.
  const linesByCalendar = new Map<number, CalendarAttendanceLineType[]>()

  for (const line of calendarLines) {
    if (line.calendar_id == null) continue

    const calendarId = Number(line.calendar_id)

    if (!linesByCalendar.has(calendarId)) {
      linesByCalendar.set(calendarId, [])
    }

    ;(linesByCalendar.get(calendarId) as CalendarAttendanceLineType[]).push(line)
  }

  // VI: Tooltip chi tiết một ô: chỉ tổng ngày công thường/tăng ca dạng giờ-phút (không liệt kê giờ vào/ra từng ca
  //     theo yêu cầu người dùng). Màu chữ đặt TRẮNG tường minh vì nền tooltip mặc định của MUI là tối — bản trước
  //     kế thừa màu chữ đậm của theme sáng nên chữ chìm vào nền, không đọc được.
  // EN: One cell's detail tooltip: only the day totals of regular/overtime in hour-minute wording (per-shift
  //     in/out lines removed per user request). Text color is explicitly WHITE because the MUI tooltip background
  //     is dark by default — previously the inherited light-theme text color sank into the background and was unreadable.
  const renderDayTooltip = (employee: EmployeeRowType, day: MonthDayType, aggregate: DayAggregateType, isNonWorking: boolean) => (
    <Box sx={{ color: '#ffffff' }}>
      <Typography variant='body2' sx={{ fontWeight: 700, color: '#ffffff' }}>
        {employee.name ?? t.employeeById(employee.id)} — {formatDateDmY(locale, day.dateStr)}
      </Typography>
      <Typography variant='body2' sx={{ color: '#ffffff' }}>
        {t.normalWorkHoursValue(formatDurationHours(locale, aggregate.normalHours))}
      </Typography>
      {aggregate.overtimeByType.length > 0 ? (

        // VI: Tăng ca theo từng loại công BE phân loại (rule khớp / ca typed) — vd "Làm thêm giờ: 1 giờ".
        // EN: Overtime per BE-classified work type (matched rule / typed shift) — e.g. "Làm thêm giờ: 1 giờ".
        aggregate.overtimeByType.map(entry => (
          <Typography key={entry.key} variant='body2' sx={{ color: '#ffab91', fontWeight: 600 }}>
            {entry.label}: {formatDurationHours(locale, entry.hours)}
          </Typography>
        ))
      ) : (
        aggregate.overtimeHours > 0 && (
          <Typography variant='body2' sx={{ color: '#ffab91', fontWeight: 600 }}>
            {t.overtimeHoursValue(formatDurationHours(locale, aggregate.overtimeHours))}
          </Typography>
        )
      )}
      {/* VI: Đoạn trong cửa sổ giờ của rule `day` (vd ca đêm) hiện theo tên rule — lớp phụ trợ riêng,
          không cộng vào dòng tăng ca ở trên.
          EN: In-window (`day` rule, e.g. night work) segments by rule name — a separate auxiliary layer,
          never added into the overtime line above. */}
      {aggregate.windowByType.map(entry => (
        <Typography key={entry.key} variant='body2' sx={{ color: '#ffd54f', fontWeight: 600 }}>
          {entry.label}: {formatDurationHours(locale, entry.hours)}
        </Typography>
      ))}
      {aggregate.blockedLeaveHours > 0 && (
        <Typography variant='body2' sx={{ color: 'rgba(255,255,255,0.75)' }}>
          {t.scheduledLeaveHoursValue(formatDurationHours(locale, aggregate.blockedLeaveHours))}
        </Typography>
      )}
      {isNonWorking && (
        <Typography variant='body2' sx={{ color: 'rgba(255,255,255,0.75)' }}>{t.leaveBySchedule}</Typography>
      )}
      {/* VI: Gợi ý thao tác — bấm ô để mở cửa sổ xem/sửa/xóa ca trong ngày.
          EN: Action hint — click the cell to open the window that views/edits/deletes the day's shifts. */}
      <Typography variant='body2' sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.7rem', mt: 0.5 }}>{t.viewAttendanceShort}</Typography>
    </Box>
  )

  // VI: Dòng tổng chân bảng theo từng ngày + tổng chung, tính từ dữ liệu đã gom của tháng đang hiển thị.
  // EN: Footer totals per day plus the grand total, computed from the displayed month's aggregates.
  const dayTotals = days.map(day => {
    let normal = 0
    let overtime = 0

    for (const employee of employees) {
      const aggregate = byEmployee.get(employee.id)?.get(day.dateStr)

      if (aggregate) {
        normal += aggregate.normalHours
        overtime += aggregate.overtimeHours
      }
    }

    return { normal, overtime }
  })

  const grandNormal = dayTotals.reduce((sum, day) => sum + day.normal, 0)
  const grandOvertime = dayTotals.reduce((sum, day) => sum + day.overtime, 0)

  // VI: Bề rộng cột tên nhân viên: tối thiểu 240px cho vừa họ tên tiếng Việt dài, tự mở rộng theo tên dài nhất
  //     đang hiển thị (ước lượng ~7.5px/ký tự ở cỡ 0.85rem đậm + padding) tới tối đa 360px — tên dài hơn vẫn xuống
  //     dòng trong ô thay vì tràn. Bảng layout cố định nên bề rộng này lấy từ ô header của cột đầu tiên.
  // EN: Employee-name column width: at least 240px to fit long Vietnamese full names, expanding with the longest
  //     displayed name (estimated ~7.5px/character at 0.85rem semibold + padding) up to 360px — longer names wrap
  //     inside the cell instead of overflowing. The table uses fixed layout, so this width comes from the first header cell.
  const employeeColumnWidth = Math.min(
    360,
    Math.max(
      240,
      employees.reduce(
        (max, employee) => Math.max(max, (employee.name ?? t.employeeById(employee.id)).length),
        0
      ) *
        7.5 +
        24
    )
  )

  // VI: Các ngày được coi là ngày nghỉ ở hàng tiêu đề cột: cuối tuần (Thứ Bảy/Chủ Nhật, quy ước Odoo >= 5) hoặc ngày lễ
  //     chung toàn công ty (resource_calendar_leaves với resource_id = null, calendar_id = null, count_as <> 'work'
  //     giao với ngày). Header dùng chung mọi nhân viên nên ngày nghỉ theo lịch RIÊNG từng người vẫn do ô thân bảng thể hiện.
  // EN: Dates treated as days off in the column header: weekends (Saturday/Sunday, Odoo convention >= 5) or company-wide
  //     public holidays (resource_calendar_leaves with resource_id = null, calendar_id = null, count_as <> 'work'
  //     overlapping the day). The header is shared by all employees, so per-employee schedule days off still show on body cells.
  const headerOffDayDates = new Set<string>()

  for (const day of days) {
    if (day.odooDayOfWeek >= 5) {
      headerOffDayDates.add(day.dateStr)
    }
  }

  for (const leave of calendarLeaves) {
    if (leave.resource_id != null || leave.calendar_id != null) continue
    if ((leave.count_as ?? 'leave') === 'work') continue
    if (!leave.date_from || !leave.date_to) continue

    const fromMs = Date.parse(leave.date_from)
    const toMs = Date.parse(leave.date_to)

    if (Number.isNaN(fromMs) || Number.isNaN(toMs)) continue

    for (const day of days) {
      const dayStartMs = Date.parse(`${day.dateStr}T00:00:00`)

      if (fromMs < dayStartMs + 24 * 60 * 60 * 1000 && toMs > dayStartMs) {
        headerOffDayDates.add(day.dateStr)
      }
    }
  }

  // VI: Ô giờ trong lưới: dòng 1 giờ thường (đậm ở dòng tổng), dòng 2 tăng ca đỏ `+x` khi có —
  //     chi tiết theo từng loại nằm ở tooltip. Giờ thiếu của ngày (`dayMissingHours`, BE dry-run theo
  //     hr.time.rule) không hiển thị trên bảng chấm công theo yêu cầu người dùng.
  // EN: Grid hours cell: line 1 normal hours (bold in total rows), line 2 red `+x` overtime when
  //     present — per-type detail lives in the tooltip. The day's missing hours (`dayMissingHours`,
  //     BE hr.time.rule dry-run) are not displayed on the attendance grid per user request.
  const renderHoursCell = (normal: number, overtime: number, strong: boolean) => (
    <Box>
      <Box sx={{ fontWeight: strong ? 700 : 600, lineHeight: 1.25 }}>{formatHours(locale, normal)}</Box>
      {overtime > 0 && (
        <Box sx={{ color: 'error.main', fontWeight: 600, lineHeight: 1.25 }}>+{formatHours(locale, overtime)}</Box>
      )}
    </Box>
  )

  // VI: Dữ liệu cho cửa sổ chi tiết ô ngày đang mở — nhân viên và danh sách ca của đúng ngày đã bấm.
  //     Cửa sổ chỉ mở cho ô có chấm công nên danh sách ca luôn có ít nhất một bản ghi lúc mở.
  // EN: Data for the open day-cell detail window — the employee and the shift list of the clicked day.
  //     The window only opens for cells with attendance, so the list always has at least one record when opened.
  const activeEmployee = activeDay ? (employees.find(employee => employee.id === activeDay.employeeId) ?? null) : null

  const activeRecords = activeDay ? (byEmployee.get(activeDay.employeeId)?.get(activeDay.date)?.records ?? []) : []

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 4,

        // VI: Bo góc 2px — để chuỗi '2px' vì số nguyên trong MUI bị nhân với shape.borderRadius (4) thành 16px.
        // EN: 2px corner radius — use the string '2px' because numeric MUI radius is multiplied by shape.borderRadius (4) into 16px.
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
        <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.attendanceSheet}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          {/* VI: Ở chế độ lọc-theo-phiếu, tháng và nhân viên bị khóa theo phiếu (nút chuyển tháng/ô chọn tháng
              disabled) để trang luôn chỉ hiện phần chấm công của phiếu hiện tại; nút Tải lại vẫn dùng được.
              EN: In payslip-filtered mode the month and employee stay locked to the payslip (stepper buttons and
              month picker disabled) so the page always shows only the current payslip's attendance portion; the
              reload button stays usable. */}
          <IconButton
            size='small'
            onClick={() => setMonth(shiftMonth(month, -1))}
            disabled={loading || lockedEmployeeId != null}
            aria-label={t.previousMonth}
            sx={{ border: 1, borderColor: 'divider' }}
          >
            <i className='tabler-chevron-left' />
          </IconButton>
          {/* VI: Ô tháng rộng 100% trong wrapper flex tự co của cụm nút chuyển tháng (không min/max) — đặt width trực tiếp trên cụm sẽ đẩy các nút sang hàng dưới.
              EN: The month field is 100% wide inside its own auto flex wrapper in the month-stepper cluster (no min/max) — width directly on the cluster would push the buttons onto lower rows. */}
          <Box sx={{ flex: '1 1 auto' }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.attendanceMonth}
                views={['year', 'month']}
                format='yyyy-MM'
                value={month ? parseISO(`${month}-01`) : null}
                disabled={lockedEmployeeId != null}
                onChange={value => {
                  setMonth(value && isValid(value) ? format(value, 'yyyy-MM') : '')
                }}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
                sx={{ width: '100%' }}
              />
            </LocalizationProvider>
          </Box>
          <IconButton
            size='small'
            onClick={() => setMonth(shiftMonth(month, 1))}
            disabled={loading || lockedEmployeeId != null}
            aria-label={t.nextMonth}
            sx={{ border: 1, borderColor: 'divider' }}
          >
            <i className='tabler-chevron-right' />
          </IconButton>
          {/* VI: Nút tải lại chỉ để icon cho gọn, cùng kiểu IconButton viền với hai nút chuyển tháng hai bên;
              nhãn chữ giữ ở aria-label/title để rê chuột vẫn rõ ý nghĩa.
              EN: Reload as a compact icon-only IconButton, bordered like the month-stepper buttons beside it;
              the text label stays in aria-label/title so hovering still explains it. */}
          <IconButton
            size='small'
            onClick={() => loadMonth(month)}
            disabled={loading}
            aria-label={t.reload}
            title={t.reload}
            sx={{ border: 1, borderColor: 'divider' }}
          >
            <i className='tabler-refresh' />
          </IconButton>
          {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt cuối cụm điều khiển tháng như trang Sản phẩm. */}
          {/* EN: Toggle for this page's own right history panel at the end of the month controls, like the Product page. */}
          {/* VI: Dấu ngắt dọc giữa cụm nút hành động và nút đóng/mở panel lịch sử. */}
          {/* EN: Vertical divider separating the action buttons from the history-panel toggle. */}
          <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
          <UserHistoryToggleButton />
        </Box>
      </Box>

      {/* VI: Đã bỏ dòng chú thích lưới tháng (ô ngày nghỉ theo lịch làm việc / số giờ làm thường / +giờ tăng ca)
          theo yêu cầu — lưới tháng nay đứng ngay dưới hàng điều khiển tháng. Ý nghĩa từng ô vẫn nằm trong tooltip
          khi rê chuột (kể cả dòng "Ngày nghỉ theo lịch làm việc" cho ô ngày nghỉ).
          EN: Month-grid legend line (scheduled day-off swatch / regular-hours number / +overtime) removed as
          requested — the grid now sits right under the month controls. Per-cell meaning stays in the hover
          tooltip (including the "scheduled day off" line for day-off cells). */}

      {/* VI: Banner ngữ cảnh khi đến từ link chi tiết phiếu lương: nêu rõ lưới đang khóa theo phiếu nào/nhân
          viên nào/kỳ nào và đường quay lại phiếu — đây là thông tin liên quan phiếu hiện tại mà link trần trước
          đây không mang theo.
          EN: Payslip-context banner when arriving from the payslip-detail link: states exactly which payslip /
          employee / period the grid is locked to, plus the way back — the current-payslip context the old bare
          link never carried. */}
      {(lockedPayslipId != null || lockedEmployeeId != null) && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            mt: 3,
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: '2px'
          }}
        >
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {t.showingAttendanceOfPrefix}{' '}
            <strong>
              {payslipContext?.employeeName ??
                employees.find(employee => employee.id === lockedEmployeeId)?.name ??
                t.employeesOnSheet}
            </strong>
            {lockedPayslipId != null && (
              <>
                {' '}
                {t.forPayslipFragment}{' '}<strong>{payslipContext?.name ?? `#${lockedPayslipId}`}</strong>
                {payslipContext?.dateFrom && payslipContext?.dateTo
                  ? t.payslipPeriodRangeLabel(formatDateDmY(locale, payslipContext.dateFrom.slice(0, 10)), formatDateDmY(locale, payslipContext.dateTo.slice(0, 10)))
                  : ''}
              </>
            )}{' '}
            {t.lockedPayslipAttendanceNote}
          </Typography>
          {lockedPayslipId != null && (
            <Button
              variant='outlined'
              size='small'
              startIcon={<i className='tabler-arrow-left' aria-hidden />}
              onClick={() =>
                router.push(`/${pathname.split('/').filter(Boolean)[0] ?? ''}/hr/payslips/${lockedPayslipId}`)
              }
            >{t.backToPayslip}</Button>
          )}
        </Box>
      )}

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}

      {/* VI: Chỉ spinner toàn bảng khi chưa có dữ liệu nào (lần tải đầu); đổi tháng giữ lưới cũ mờ đi (keepPreviousData)
          kèm thanh tiến trình nhỏ trong lúc chờ dữ liệu tháng mới.
          EN: Full-table spinner only when there is no data yet (first load); month changes keep the previous grid dimmed
          (keepPreviousData) with a small progress bar while the new month loads. */}
      {loading && employees.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ height: 4, mb: 2, mt: 2 }}>{loading && <LinearProgress sx={{ height: 4 }} />}</Box>
          {/* VI: Đường bao trái/phải/trên đặt trên chính Table (xem sx của Table bên dưới) chứ KHÔNG đặt trên
              container này: container giãn hết chiều cao khung (flex: 1) nên viền hai bên của nó chạy dài quá
              chiều cao bảng khi bảng ngắn. EN: The left/right/top surround border sits on the Table itself (see
              its sx below), NOT on this container: the container flexes to the full frame height, so its side
              borders overshot short tables before. */}
          <TableContainer
            sx={{
              flex: 1,
              minHeight: 0,
              minWidth: 0,
              overflowY: 'auto',
              overflowX: 'auto',
              opacity: loading ? 0.55 : 1,
              transition: 'opacity 0.15s ease-in-out',
              pointerEvents: loading ? 'none' : 'auto'
            }}
          >
            <Table
              size='small'
              sx={theme => ({
                // VI: borderCollapse separate để mọi viền ô (gồm nét chấm dọc giữa các cột ngày) hiển thị đúng khai báo
                //     thay vì bị mô hình gộp viền nuốt mất.
                // EN: borderCollapse separate so every cell border (including the dotted vertical lines between day
                //     columns) renders exactly as declared instead of being swallowed by the collapsing model.
                borderCollapse: 'separate',
                borderSpacing: 0,

                // VI: Đường bao quanh bảng ở ba phía trái/phải/trên (không đường dưới) đặt trên chính Table để ôm
                //     đúng chiều cao bảng; đặt trên TableContainer (flex: 1 giãn hết khung) khiến hai đường bên
                //     chạy dài quá bảng khi bảng ngắn.
                // EN: Surround border on the left/right/top only (no bottom line) placed on the Table itself so it
                //     hugs the table's own height; on the flex:1 TableContainer it overshot short tables.
                borderTop: 1,
                borderLeft: 1,
                borderRight: 1,
                borderColor: 'divider',

                // VI: Layout cố định + rộng 100%: các cột ngày (chỉ đặt minWidth ở header) tự giãn đều theo bề ngang
                //     khung khi còn chỗ trống; minWidth tổng của bảng (cột nhân viên động theo tên dài nhất + 40/ngày
                //     + 64 tổng) đảm bảo khung hẹp thì cuộn ngang trong vùng bảng thay vì bóp cột ngày xuống dưới mức đọc được.
                // EN: Fixed layout + 100% width: day columns (minWidth only on the header) expand evenly with any
                //     spare frame width; the table's overall minWidth (dynamic employee column by longest name +
                //     40/day + 64 total) makes a narrow frame scroll horizontally instead of crushing day columns below readability.
                tableLayout: 'fixed',
                width: '100%',
                minWidth: employeeColumnWidth + days.length * 40 + 64,

                // VI: Toàn bộ ô dùng font Odoo và cỡ 0.85rem như các trang báo cáo; màu chữ đậm nhất
                //     (đen theme sáng, trắng theme tối). Cột nhân viên đầu tiên ghim trái (sticky) khi cuộn ngang lưới tháng.
                // EN: Every cell uses the Odoo font and 0.85rem size like the report pages; strongest text color
                //     (black in light theme, white in dark). The first employee column sticks left while scrolling the month grid.
                '& .MuiTableCell-root': {
                  py: 1.2,
                  px: 0.75,
                  fontSize: '0.85rem',
                  fontFamily: ODOO_FONT_FAMILY,
                  color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',

                  // VI: Nét chấm mờ dọc giữa các cột để dễ lần theo từng ngày trong tháng trên lưới rộng.
                  //     Độ đậm 0.38 (đen/trắng theo theme) — bản 0.22 trước đây mờ tới mức không nhìn thấy trên nền ô.
                  // EN: Faint dotted vertical lines between columns so each day of the month is easy to trace
                  //     across the wide grid. Opacity 0.38 (black/white by theme) — the previous 0.22 was too faint to see on cell backgrounds.
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.38)' : 'rgba(255,255,255,0.38)'}`
                },
                '& .MuiTableCell-root:last-of-type': {
                  borderRight: 'none'
                },

                // VI: Lề trái cột nhân viên (ô đầu tiên của mỗi hàng) đặt tại đây bằng selector :first-of-type —
                //     paddingLeft: 2 đơn vị spacing = 8px với theme này, đủ thấy khoảng cách từ mép trái. Đặt trong
                //     sx của Table thay vì pl ở từng ô: pl của ô bị px: 0.75 ở rule '& .MuiTableCell-root' phía trên
                //     (selector tổ tiên, độ ưu tiên cao hơn) ghi đè nên chữ vẫn sát mép dù khai pl: 3 hay pl: 0.5.
                // EN: Employee-column left inset (first cell of every row) declared here via :first-of-type —
                //     paddingLeft: 2 spacing units = 8px on this theme, a visible gap from the left edge. Declared
                //     in the Table sx instead of per-cell pl: a cell's pl is overridden by the px: 0.75 above
                //     (ancestor selector, higher specificity), so text stayed glued to the edge either way.
                '& .MuiTableCell-root:first-of-type': {
                  paddingLeft: 2
                },

                // VI: Lưới tháng cố tình KHÔNG có hiệu ứng hover theo dòng (khác chuẩn báo cáo ở mục 5):
                //     rê vào một ô ngày chỉ đổi màu đúng ô đó (khai báo tại từng ô ngày trong thân bảng),
                //     tránh cả hàng nhân viên bị đổi nền/chữ theo khi chỉ xem một ngày.
                // EN: The month grid intentionally has NO row hover effect (unlike the section-5 report standard):
                //     hovering one day cell recolors only that cell (declared on each body day cell),
                //     instead of the employee's whole row changing background/text while inspecting a single day.
                '& .MuiTableFooter-root .MuiTableCell-root': {
                  borderTop: 2,
                  borderTopColor: 'divider'
                }
              })}
            >
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={theme => ({
                      position: 'sticky',
                      left: 0,
                      zIndex: 3,
                      width: employeeColumnWidth,
                      minWidth: employeeColumnWidth,

                      fontWeight: 700,
                      bgcolor: theme.palette.mode === 'light' ? '#f5f5f5' : '#2a2a2a'
                    })}
                  >{t.employee}</TableCell>
                  {days.map(day => (
                    <TableCell
                      key={day.dateStr}
                      align='center'
                      sx={theme => ({
                        minWidth: 40,
                        fontWeight: 700,

                        // VI: Ô header của cột ngày nghỉ chung (cuối tuần/lễ toàn công ty) được tô nền primary đậm hơn
                        //     các ô header khác để cột ngày nghỉ nổi bật thành dải liền mạch xuống thân bảng,
                        //     nhưng vẫn là sắc primary pha loãng của theme hiện tại.
                        // EN: Header cells of shared day-off columns (weekends/company holidays) get a stronger primary
                        //     tint than other header cells so day-off columns stand out as continuous bands down the grid,
                        //     still in the current theme's diluted primary.
                        ...(headerOffDayDates.has(day.dateStr)
                          ? { bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.1 : 0.2) }
                          : {}),

                        // VI: Cột hôm nay tô nền CAM NHẠT (pha từ warning của theme) thay cho vòng trong inset cũ —
                        //     cam phân biệt rõ với nền primary của ngày nghỉ nên không nhầm như đợt tô nền primary trước.
                        //     Spread này đặt sau nền ngày nghỉ ở header nên hôm nay trùng ngày nghỉ chung vẫn cam.
                        // EN: Today's column gets a LIGHT ORANGE fill (tinted from the theme warning color) instead
                        //     of the old inset ring — orange reads clearly apart from the primary day-off tint, unlike
                        //     the earlier primary-fill confusion. This spread follows the header day-off fill, so a
                        //     today that is also a shared day off still shows orange.
                        ...(day.isToday
                          ? {
                              bgcolor: alpha(
                                theme.palette.warning.main,
                                theme.palette.mode === 'light' ? 0.18 : 0.28
                              )
                            }
                          : {})
                      })}
                    >
                      <Box sx={{ fontSize: '0.65rem', lineHeight: 1.2, color: 'text.secondary', fontWeight: 400 }}>
                        {day.weekdayLabel}
                      </Box>
                      {/* VI: Số ngày của cột ngày nghỉ dùng màu text.secondary của theme (hài hòa sáng/tối, vẫn đọc rõ trên nền xám của ô)
                          thay vì màu đậm nhất như ngày thường.
                          EN: The day number of a day-off column uses the theme's text.secondary (harmonized light/dark,
                          still readable on the greyed cell background) instead of the strongest text color. */}
                      <Box
                        sx={{
                          lineHeight: 1.2,
                          color: headerOffDayDates.has(day.dateStr) ? 'text.secondary' : undefined
                        }}
                      >
                        {day.day}
                      </Box>
                    </TableCell>
                  ))}
                  <TableCell align='center' sx={{ minWidth: 64, fontWeight: 700 }}>{t.total}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map(employee => {
                  let rowNormal = 0
                  let rowOvertime = 0

                  return (
                    <TableRow key={employee.id}>
                      <TableCell
                        sx={theme => ({
                          position: 'sticky',
                          left: 0,
                          zIndex: 2,
                          fontWeight: 600,
                          bgcolor: theme.palette.mode === 'light' ? '#ffffff' : '#191919'
                        })}
                      >
                        {employee.name ?? t.employeeById(employee.id)}
                      </TableCell>
                      {days.map(day => {
                        const aggregate = byEmployee.get(employee.id)?.get(day.dateStr)

                        const isNonWorking =
                          getAdjustedStandardHours(employee, day, linesByCalendar, calendarLeaves) <= 0

                        if (aggregate) {
                          rowNormal += aggregate.normalHours
                          rowOvertime += aggregate.overtimeHours
                        }

                        // VI: Ca đang mở (chưa có giờ làm) hiện giờ vào ca thay cho số giờ.
                        // EN: An open shift (no hours yet) shows its check-in time instead of hours.
                        const content =
                          !aggregate ? null : aggregate.normalHours > 0 || aggregate.overtimeHours > 0 ? (
                            renderHoursCell(aggregate.normalHours, aggregate.overtimeHours, false)
                          ) : (
                          <Box sx={{ color: 'text.secondary', lineHeight: 1.25 }}>
                            {aggregate.records[0] ? formatTime(aggregate.records[0].checkIn) : '—'}
                          </Box>
                        )

                        return (
                          <TableCell
                            key={day.dateStr}
                            align='center'
                            onClick={

                              // VI: Ô ngày làm việc bấm được kể cả khi trống (mở hộp thoại tạo ca mới như
                              //     bấm ô trống trên gantt Odoo); ngày nghỉ theo lịch (hour chuẩn = 0) vẫn không bấm.
                              // EN: Working-day cells are clickable even when empty (opens the create-shift
                              //     dialog like clicking an empty gantt cell in Odoo); scheduled days off stay inert.
                              aggregate || !isNonWorking
                                ? () => setActiveDay({ employeeId: employee.id, date: day.dateStr })
                                : undefined
                            }
                            sx={theme => ({
                              // VI: Ô ngày làm việc bấm được (có ca xem/sửa, trống thì tạo mới); ngày nghỉ giữ mặc định.
                              // EN: Working-day cells are clickable (view/edit when filled, create when empty); days off keep default.
                              cursor: aggregate || !isNonWorking ? 'pointer' : 'default',

                              // VI: Ngày nghỉ theo lịch của nhân viên tô nền primary đậm hơn các ô khác (alpha 0.10/0.22 theo theme
                              //     — nổi bật nhưng vẫn hài hòa màu theme hiện tại; ô vô hiệu, không tạo thêm chấm công ở ô này);
                              //     có chấm công trong ngày nghỉ vẫn hiện số giờ trên nền đó.
                              // EN: Scheduled days off get a stronger primary tint than other cells (alpha 0.10/0.22 by theme
                              //     — prominent yet harmonious with the current theme; disabled cell, no new attendance can be added there);
                              //     attendance on a day off still shows its hours on that background.
                              ...(isNonWorking
                                ? {
                                    bgcolor: alpha(
                                      theme.palette.primary.main,
                                      theme.palette.mode === 'light' ? 0.1 : 0.22
                                    )
                                  }
                                : {}),

                              // VI: Cột hôm nay tô nền cam nhạt như ô header (thay vòng inset cũ) để cả cột hiện tại
                              //     thành dải cam liền mạch; đặt sau nền ngày nghỉ nên hôm nay trùng ngày nghỉ vẫn cam.
                              // EN: Today's column gets the same light-orange fill as the header cell (replacing the
                              //     old inset ring) so the whole current-day column reads as one orange band; placed
                              //     after the day-off fill so a today falling on a day off still shows orange.
                              ...(day.isToday
                                ? {
                                    bgcolor: alpha(
                                      theme.palette.warning.main,
                                      theme.palette.mode === 'light' ? 0.18 : 0.28
                                    )
                                  }
                                : {}),

                              // VI: Hover theo TỪNG Ô ngày (không theo dòng): chỉ ô đang rê đổi nền primary đậm hơn và chữ
                              //     chuyển primary.light/trắng theo theme như chuẩn hover báo cáo; số tăng ca đỏ giữ nguyên màu riêng.
                              // EN: Hover per DAY CELL (not per row): only the hovered cell deepens its primary background and
                              //     shifts text to primary.light/white by theme like the report hover standard;
                              //     the red overtime figure keeps its own color.
                              '&:hover': {
                                bgcolor: alpha(
                                  theme.palette.primary.main,
                                  theme.palette.mode === 'light' ? 0.14 : 0.28
                                ),
                                color:
                                  theme.palette.mode === 'light' ? theme.palette.primary.light : '#ffffff'
                              }
                            })}
                          >
                            {aggregate ? (
                              <Tooltip title={renderDayTooltip(employee, day, aggregate, isNonWorking)} arrow>
                                <Box>{content}</Box>
                              </Tooltip>
                            ) : (
                              content
                            )}
                          </TableCell>
                        )
                      })}
                      <TableCell align='center'>{renderHoursCell(rowNormal, rowOvertime, true)}</TableCell>
                    </TableRow>
                  )
                })}
                {employees.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={days.length + 2} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noActiveEmployees}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              {employees.length > 0 && (
                <TableFooter>
                  <TableRow>
                    <TableCell
                      sx={theme => ({
                        position: 'sticky',
                        left: 0,
                        zIndex: 2,
                        fontWeight: 700,
                        bgcolor: theme.palette.mode === 'light' ? '#ffffff' : '#191919'
                      })}
                    >
                      {t.monthlyTotalLabel(month)}
                    </TableCell>
                    {dayTotals.map((total, index) => (
                      <TableCell key={days[index].dateStr} align='center'>
                        {renderHoursCell(total.normal, total.overtime, true)}
                      </TableCell>
                    ))}
                    <TableCell align='center'>{renderHoursCell(grandNormal, grandOvertime, true)}</TableCell>
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </TableContainer>
        </>
      )}

      {/* VI: Cửa sổ nổi xem/sửa/xóa chấm công của ô ngày đang bấm: kéo được bằng thanh tiêu đề, có nút đóng;
          lưu/xóa xong tải lại tháng để số giờ của ô và dòng tổng cập nhật ngay.
          EN: Floating window to view/edit/delete the clicked day cell's attendance: draggable by its title bar with a
          close button; after saving/deleting the month reloads so the cell's hours and total rows refresh immediately. */}
      <AttendanceDayDialog
        open={activeDay != null}
        onClose={() => setActiveDay(null)}
        erpUrl={erpUrl}
        employee={activeEmployee ? { id: activeEmployee.id, name: activeEmployee.name } : null}
        date={activeDay?.date ?? ''}
        records={activeRecords}
        onChanged={() => loadMonth(month)}
      />
    </Card>
  )
}

export default BangChamCong
