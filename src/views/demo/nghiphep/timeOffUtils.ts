// VI: Kiểu dữ liệu và hàm thuần cho trang Ngày nghỉ (/payroll/time-off): bản ghi đơn nghỉ từ BE
//     (/hrm/hr/time-offs) và loại công từ endpoint danh mục chung, nhãn ngắn cho ô lưới, phân đoạn
//     trong ngày (cả ngày/buổi sáng/buổi chiều/theo giờ), và phép tính ngày nghỉ theo lịch làm việc
//     sao chép từ trang Chấm công để tô mờ ô ngày nghỉ giống hệt lưới chấm công.
// EN: Types and pure helpers for the Time Off page (/payroll/time-off): leave records from the BE
//     (/hrm/hr/time-offs) and work entry types from the common catalog endpoint, short cell labels,
//     within-day segments (full day/morning/afternoon/by hours), and the scheduled-day-off shading
//     computation copied from the Attendance page so leave cells shade exactly like attendance cells.


import type { UiLocale } from '@/utils/uiText'

export type TimeOffRecordType = {
  id: number
  employeeId: number
  employeeName?: string | null
  departmentId?: number | null
  departmentName?: string | null
  workEntryTypeId: number
  workEntryTypeName?: string | null
  workEntryTypeCode?: string | null
  name?: string | null
  state?: string | null
  payslipState?: string | null
  requestDateFrom?: string | null
  requestDateTo?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  numberOfHours?: number | string | null
  numberOfDays?: number | string | null
  requestDateFromPeriod?: string | null
  requestDateToPeriod?: string | null
  requestDuration?: string | null
  validationType?: string | null
  countAs?: string | null
  firstApproverId?: number | null
  firstApproverName?: string | null
  secondApproverId?: number | null
  secondApproverName?: string | null
}

// VI: Phân bổ ngày nghỉ (`hr.leave.allocation`) từ BE `/hrm/hr/time-offs/allocations` — action
//     "Allocations" (913) của Odoo đã đối chiếu live trên txu1: hiệu lực từ/đến ngày, số lượng
//     cấp theo ngày hoặc giờ, số dư đã cấp/đã dùng/còn lại, người duyệt và cờ nút bấm `can_*`.
// EN: Leave allocation (`hr.leave.allocation`) from the BE `/hrm/hr/time-offs/allocations` — Odoo's
//     "Allocations" action (913) verified live on txu1: validity window, granted quantity in days
//     or hours, granted/taken/remaining balances, approvers and `can_*` action flags.
export type TimeOffAllocationRecordType = {
  id: number
  employeeId: number
  employeeName?: string | null
  departmentId?: number | null
  departmentName?: string | null
  workEntryTypeId: number
  workEntryTypeName?: string | null
  workEntryTypeCode?: string | null
  accrualPlanId?: number | null
  accrualPlanName?: string | null
  name?: string | null
  nameValidity?: string | null
  notes?: string | null
  state?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  numberOfDays?: number | string | null
  numberOfDaysDisplay?: number | string | null
  numberOfHours?: number | string | null
  maxLeaves?: number | string | null
  leavesTaken?: number | string | null
  virtualRemainingLeaves?: number | string | null
  validationType?: string | null
  typeRequestUnit?: string | null
  approverId?: number | null
  approverName?: string | null
  secondApproverId?: number | null
  secondApproverName?: string | null
  canApprove?: boolean | null
  canValidate?: boolean | null
  canRefuse?: boolean | null
}

// VI: Loại công từ GET /api/config/work-entry-types (bản ghi master-data theo cột snake_case).
// EN: Work entry type from GET /api/config/work-entry-types (master-data record in snake_case).
export type WorkEntryTypeRowType = {
  id: number
  name?: string | null
  code?: string | null
  count_as?: string | null
  leave_validation_type?: string | null
  allocation_validation_type?: string | null
  request_unit?: string | null
  requires_allocation?: boolean | null
  time_off_selectable?: boolean | null
  unpaid?: boolean | null
  support_document?: boolean | null
}

// VI: Nhân viên từ GET /api/config/employees (như trang Chấm công).
// EN: Employee from GET /api/config/employees (like the Attendance page).
export type EmployeeRowType = {
  id: number
  name?: string | null
  department_id?: number | null
  resource_id?: number | null
  resource_calendar_id?: number | null
}

// VI: Kế hoạch tích lũy từ GET /api/config/hr-leave-accrual-plans (chỉ đọc để chọn trên form phân bổ;
//     BE ràng cùng loại công với phân bổ như Odoo).
// EN: Accrual plan from GET /api/config/hr-leave-accrual-plans (read-only choice on the allocation
//     form; the BE enforces the same work entry type as Odoo).
export type AccrualPlanRowType = {
  id: number
  name?: string | null
  display_name?: string | null
  work_entry_type_id?: number | null
  active?: boolean | null
}

// VI: Phòng ban từ GET /api/config/departments.
// EN: Department from GET /api/config/departments.
export type DepartmentRowType = {
  id: number
  name?: string | null
}

export type CalendarAttendanceLineType = {
  calendar_id?: number | null
  dayofweek?: number | string | null
  duration_hours?: number | string | null
}

export type CalendarLeaveType = {
  calendar_id?: number | null
  resource_id?: number | null
  date_from?: string | null
  date_to?: string | null
  count_as?: string | null
}

export type MonthDayType = {
  dateStr: string
  day: number
  weekdayLabel: string
  odooDayOfWeek: number
  isToday: boolean
}

const WEEKDAY_LABELS_BY_LOCALE: Record<UiLocale, string[]> = {
  vi: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  fr: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
  ar: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
}

// VI: Các ngày trong tháng được chọn (sao chép từ BangChamCong): ngày tháng tính theo UTC để không
//     lệch theo múi giờ trình duyệt.
// EN: Days of the selected month (copied from BangChamCong): month math uses UTC so browser
//     timezones cannot shift it.
export function getMonthDays(locale: UiLocale, monthValue: string): MonthDayType[] {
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

export function shiftMonth(monthValue: string, delta: number): string {
  const [year, monthIdx] = monthValue.split('-').map(Number)
  const shifted = new Date(Date.UTC(year, monthIdx - 1 + delta, 1))

  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, '0')}`
}

export function formatDateDmY(locale: UiLocale, dateStr: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr)

  if (!match) return dateStr

  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))))
}

// VI: Giờ chuẩn của một ngày tính ĐÚNG như AttendanceService.expectedHours của BE (sao chép từ
//     BangChamCong): tổng duration_hours theo thứ trong tuần, rơi xuống Thứ Hai–Thứ Sáu 8h khi tổng
//     bằng 0, trừ phần bị chắn bởi ngày nghỉ lịch chung; kết quả 0 = ngày nghỉ theo lịch của nhân viên.
// EN: A day's standard hours computed EXACTLY like the BE AttendanceService.expectedHours (copied
//     from BangChamCong): weekday duration sum, Monday–Friday 8h fallback at zero, minus hours
//     blocked by public calendar leaves; 0 means the employee's scheduled day off.
export function getAdjustedStandardHours(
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

// VI: Nhãn máy trạng thái đơn nghỉ theo Odoo 20 (selection của hr.leave.state đã đo live qua RPC:
//     confirm = To Approve, validate1 = Second Approval, validate = Approved, refuse, cancel —
//     bản Odoo này không có 'draft'). Giá trị lạ hiển thị nguyên văn chữ thường như các cột trạng thái khác.
// EN: Leave state labels per Odoo 20 (hr.leave.state selection measured live via RPC: confirm = To Approve,
//     validate1 = Second Approval, validate = Approved, refuse, cancel — this Odoo build has no 'draft').
//     Unknown values display as-is in lowercase like other status columns.
const LEAVE_STATE_LABELS_BY_LOCALE: Record<UiLocale, Record<string, string>> = {
  vi: {
    confirm: 'Chờ duyệt',
    validate1: 'Duyệt bước 1',
    validate: 'Đã duyệt',
    refuse: 'Đã từ chối',
    cancel: 'Đã huỷ'
  },
  en: {
    confirm: 'Pending approval',
    validate1: 'Step 1 approval',
    validate: 'Approved',
    refuse: 'Refused',
    cancel: 'Cancelled'
  },
  fr: {
    confirm: 'En attente d’approbation',
    validate1: 'Approbation étape 1',
    validate: 'Approuvée',
    refuse: 'Refusée',
    cancel: 'Annulée'
  },
  ar: {
    confirm: 'بانتظار الموافقة',
    validate1: 'موافقة الخطوة 1',
    validate: 'تمت الموافقة',
    refuse: 'مرفوض',
    cancel: 'ملغي'
  }
}

export function leaveStateLabel(locale: UiLocale, state?: string | null): string {
  const key = typeof state === 'string' ? state.trim().toLowerCase() : ''

  return LEAVE_STATE_LABELS_BY_LOCALE[locale][key] ?? (key || '—')
}

// VI: Ưu tiên hiển thị khi một ô ngày có nhiều đơn: đã duyệt > duyệt bước 1 > chờ duyệt > từ chối > huỷ.
// EN: Display priority when a day cell holds several leaves: validated > first approval > pending > refused > cancelled.
export function leaveStatePriority(state?: string | null): number {
  switch ((state ?? '').trim().toLowerCase()) {
    case 'validate':
      return 5
    case 'validate1':
      return 4
    case 'confirm':
      return 3
    case 'refuse':
      return 2
    case 'cancel':
      return 1
    default:
      return 0
  }
}

// VI: Nhãn ngắn cho ô lưới: mã loại công bỏ tiền tố LEAVE (vd LEAVE110 -> "110") cho gọn trong cột 40px;
//     thiếu mã thì lấy từ đầu của tên loại. Dòng hai của ô là phân đoạn trong ngày (xem hàm bên dưới).
// EN: Short grid-cell label: work-entry code without the LEAVE prefix (e.g. LEAVE110 -> "110") to fit the
//     40px column; falls back to the first word of the type name. The cell's second line is the day segment.
export function shortLeaveTypeLabel(leave: TimeOffRecordType): string {
  const code = (leave.workEntryTypeCode ?? '').trim()

  if (code) return code.replace(/^LEAVE/i, '')

  const name = (leave.workEntryTypeName ?? '').trim()

  return name ? name.split(/\s+/)[0] : '—'
}

export type LeaveDaySegmentType = {
  kind: 'full' | 'am' | 'pm' | 'hours'
  fraction: number
  label: string
}

// VI: Phần của đơn nghỉ nằm trong một ngày cụ thể: cả ngày (fraction 1), nửa ngày sáng/chiều khi đơn một
//     ngày khai am->am hoặc pm->pm (fraction tính theo giờ chuẩn ngày đó khi có, mặc định 0.5), hoặc theo
//     giờ cụ thể (request_duration 'specific'/'hour' — giờ chồng lấp trong ngày chia cho 8 giờ chuẩn).
//     BE lưu request_duration dạng Odoo ('full' cả với đơn nửa ngày; đơn vị giờ lưu 'specific') nên buổi
//     sáng/chiều suy từ cặp period như chính BE resolveLeaveDuration.
// EN: The part of a leave falling on one day: full day (fraction 1), morning/afternoon half when a
//     single-day leave carries am->am or pm->pm (fraction from that day's standard hours when known,
//     default 0.5), or explicit hours (request_duration 'specific'/'hour' — overlapping hours over an
//     8h standard day). The BE stores Odoo vocabulary ('full' even for half-days; hour unit as
//     'specific'), so halves derive from the period pair exactly like the BE's resolveLeaveDuration.
export function leaveSegmentForDay(
  locale: UiLocale,
  leave: TimeOffRecordType,
  dateStr: string,
  standardHoursOfDay?: number
): LeaveDaySegmentType | null {
  const fromDate = (leave.requestDateFrom ?? '').slice(0, 10)
  const toDate = (leave.requestDateTo ?? '').slice(0, 10)

  if (!fromDate || !toDate || dateStr < fromDate || dateStr > toDate) return null

  const fromPeriod = (leave.requestDateFromPeriod ?? '').trim().toLowerCase()
  const toPeriod = (leave.requestDateToPeriod ?? '').trim().toLowerCase()
  const duration = (leave.requestDuration ?? '').trim().toLowerCase()

  if ((duration === 'specific' || duration === 'hour') && leave.dateFrom && leave.dateTo) {
    const dayStartMs = Date.parse(`${dateStr}T00:00:00`)
    const dayEndMs = dayStartMs + 24 * 60 * 60 * 1000
    const fromMs = Date.parse(leave.dateFrom)
    const toMs = Date.parse(leave.dateTo)
    const overlapHours = (Math.min(toMs, dayEndMs) - Math.max(fromMs, dayStartMs)) / (60 * 60 * 1000)

    if (!(overlapHours > 0)) return null

    const fmt = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, ''))

    return { kind: 'hours', fraction: Math.min(overlapHours / 8, 1), label: `${fmt(overlapHours)}h` }
  }

  if (fromDate === toDate && fromPeriod && fromPeriod === toPeriod && (fromPeriod === 'am' || fromPeriod === 'pm')) {
    const standard = standardHoursOfDay && standardHoursOfDay > 0 ? standardHoursOfDay : 8

    return {
      kind: fromPeriod === 'am' ? 'am' : 'pm',
      fraction: standard > 0 ? standard / 2 / 8 : 0.5,
      label:
        fromPeriod === 'am'
          ? { vi: '½S', en: '½AM', fr: '½AM', ar: '½ص' }[locale]
          : { vi: '½C', en: '½PM', fr: '½PM', ar: '½م' }[locale]
    }
  }

  return { kind: 'full', fraction: 1, label: '' }
}

// VI: Số ngày hiển thị gọn: bỏ số 0 thập phân thừa (vd 1.0 -> "1", 0.5 -> "0,5" theo quy ước vi-VN).
// EN: Compact day-count formatting: trim trailing zeros (1.0 -> "1", 0.5 -> "0,5" per vi-VN convention).
const LEAVE_HOUR_UNIT_BY_LOCALE: Record<UiLocale, string> = {
  vi: 'giờ',
  en: 'hours',
  fr: 'heures',
  ar: 'ساعات'
}

const LEAVE_DAY_UNIT_BY_LOCALE: Record<UiLocale, string> = {
  vi: 'ngày',
  en: 'days',
  fr: 'jours',
  ar: 'أيام'
}

export function formatLeaveDays(locale: UiLocale, value: number | string | null | undefined): string {
  const num = Number(value)

  if (!Number.isFinite(num)) return '—'

  return num.toLocaleString(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 2 })
}

export function formatLeaveHours(locale: UiLocale, value: number | string | null | undefined): string {
  const num = Number(value)

  if (!Number.isFinite(num)) return '—'

  return `${num.toLocaleString(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 2 })} ${LEAVE_HOUR_UNIT_BY_LOCALE[locale]}`
}

// VI: Tải hết một danh mục chung qua endpoint /api/config/{model} theo từng trang 500 (như lưới
//     Ngày nghỉ) để dựng ô chọn nhân viên/loại công/phòng ban/kế hoạch tích lũy trên form chi tiết.
// EN: Load a whole common catalog via /api/config/{model} in 500-row pages (like the month grid)
//     to build employee/type/department/accrual-plan selects on detail forms.
export async function fetchAllMasterDataRows<T>(
  erpUrl: string,
  model: string,
  params: Record<string, string> = {},
  locale: UiLocale = 'en'
): Promise<T[]> {
  const rows: T[] = []
  let offset = 0

  for (;;) {
    const query = new URLSearchParams({ limit: '500', offset: String(offset), ...params })
    const res = await fetch(`${erpUrl}/api/config/${model}?${query.toString()}`)

    if (!res.ok)
      throw new Error(
        {
          vi: `HTTP ${res.status} tại ${erpUrl}`,
          en: `HTTP ${res.status} at ${erpUrl}`,
          fr: `HTTP ${res.status} à ${erpUrl}`,
          ar: `HTTP ${res.status} عند ${erpUrl}`
        }[locale]
      )

    const json = await res.json().catch(() => null)

    if (json?.success === false) throw new Error(json?.message || { vi: 'ERP API báo lỗi', en: 'ERP API error', fr: 'Erreur API ERP', ar: 'خطأ واجهة ERP API' }[locale])

    const items = (json?.data?.items ?? json?.items ?? []) as T[]

    rows.push(...items)

    const total = Number(json?.data?.total ?? json?.totalCount ?? json?.total ?? rows.length)

    if (rows.length >= total || items.length === 0) break
    offset += items.length
  }

  return rows
}

// VI: Các loại nghỉ chọn được khi tạo đơn nghỉ: nhóm nghỉ (mã LEAVE* hoặc count_as leave/absence)
//     còn chọn được trong Time Off, khử trùng theo mã+tên như LeaveDayDialog. Lọc domain đầy đủ
//     theo nhân viên (allowed_work_entry_type_ids) nằm ở BE/Odoo, FE chỉ lọc ở mức danh mục.
// EN: Selectable leave types for creating a leave: leave work entry types (LEAVE* code or count_as
//     leave/absence) selectable in Time Off, deduped by code+name like LeaveDayDialog. The full
//     per-employee domain (allowed_work_entry_type_ids) lives in the BE/Odoo; FE filters catalog-wide.
export function filterLeaveTypes(workEntryTypes: WorkEntryTypeRowType[]): WorkEntryTypeRowType[] {
  const seen = new Set<string>()
  const result: WorkEntryTypeRowType[] = []

  for (const wet of workEntryTypes) {
    const code = (wet.code ?? '').trim()

    const isLeaveType = code.toUpperCase().startsWith('LEAVE') || wet.count_as === 'leave' || wet.count_as === 'absence'

    if (!isLeaveType || wet.time_off_selectable === false) continue

    const key = `${code}|${(wet.name ?? '').trim()}`

    if (seen.has(key)) continue
    seen.add(key)
    result.push(wet)
  }

  return result
}

// VI: Loại công chọn được trên form phân bổ theo domain của field work_entry_type_id trên form Odoo:
//     requires_allocation = true và time_off_selectable = true; khử trùng như trên.
// EN: Selectable types on the allocation form per the Odoo form's work_entry_type_id domain:
//     requires_allocation = true and time_off_selectable = true; deduped as above.
export function filterAllocationTypes(workEntryTypes: WorkEntryTypeRowType[]): WorkEntryTypeRowType[] {
  const seen = new Set<string>()
  const result: WorkEntryTypeRowType[] = []

  for (const wet of workEntryTypes) {
    if (wet.requires_allocation !== true || wet.time_off_selectable === false) continue

    const key = `${(wet.code ?? '').trim()}|${(wet.name ?? '').trim()}`

    if (seen.has(key)) continue
    seen.add(key)
    result.push(wet)
  }

  return result
}

// VI: Mặc định loại nghỉ khi mở form tạo mới như LeaveDayDialog: LEAVE120 trước, rồi LEAVE110, rồi id nhỏ nhất.
// EN: Default leave type when opening the create form like LeaveDayDialog: LEAVE120 first, then
//     LEAVE110, then the lowest id.
export function pickDefaultLeaveWetId(leaveTypes: WorkEntryTypeRowType[]): number | '' {
  const priority = (wet: WorkEntryTypeRowType) => {
    const code = (wet.code ?? '').trim().toUpperCase()

    if (code === 'LEAVE120') return 0
    if (code === 'LEAVE110') return 1

    return 2
  }

  const sorted = [...leaveTypes].sort((a, b) => priority(a) - priority(b) || a.id - b.id)

  return sorted[0]?.id ?? ''
}

// VI: Nhãn máy trạng thái phân bổ theo Odoo 20 (selection của hr.leave.allocation.state đã đối chiếu
//     live: confirm/validate1/validate/refuse — không có cancel). Giá trị lạ hiện nguyên văn chữ thường.
// EN: Allocation state labels per Odoo 20 (hr.leave.allocation.state selection verified live:
//     confirm/validate1/validate/refuse — no cancel). Unknown values display as-is in lowercase.
const ALLOCATION_STATE_LABELS_BY_LOCALE: Record<UiLocale, Record<string, string>> = {
  vi: {
    confirm: 'Chờ duyệt',
    validate1: 'Duyệt lần hai',
    validate: 'Đã duyệt',
    refuse: 'Đã từ chối'
  },
  en: {
    confirm: 'Pending approval',
    validate1: 'Second approval',
    validate: 'Approved',
    refuse: 'Refused'
  },
  fr: {
    confirm: 'En attente d’approbation',
    validate1: 'Seconde approbation',
    validate: 'Approuvée',
    refuse: 'Refusée'
  },
  ar: {
    confirm: 'بانتظار الموافقة',
    validate1: 'الموافقة الثانية',
    validate: 'تمت الموافقة',
    refuse: 'مرفوض'
  }
}

export function allocationStateLabel(locale: UiLocale, state?: string | null): string {
  const key = typeof state === 'string' ? state.trim().toLowerCase() : ''

  return ALLOCATION_STATE_LABELS_BY_LOCALE[locale][key] ?? (key || '—')
}

// VI: Nhãn kiểu duyệt (validation_type no_validation/hr/manager/both) như selection phía Odoo.
// EN: Validation-type labels (Odoo selection no_validation/hr/manager/both).
const VALIDATION_TYPE_LABELS_BY_LOCALE: Record<UiLocale, Record<string, string>> = {
  vi: {
    no_validation: 'Không cần duyệt',
    hr: 'Nhân sự phụ trách ngày nghỉ duyệt',
    manager: 'Quản lý nghỉ phép duyệt',
    both: 'Nhân sự và quản lý cùng duyệt (2 bậc)'
  },
  en: {
    no_validation: 'No approval required',
    hr: 'Leave HR approves',
    manager: 'Leave manager approves',
    both: 'HR and manager both approve (2 steps)'
  },
  fr: {
    no_validation: 'Aucune approbation requise',
    hr: 'Le responsable RH des congés approuve',
    manager: 'Le responsable des congés approuve',
    both: 'RH et manager approuvent ensemble (2 étapes)'
  },
  ar: {
    no_validation: 'لا حاجة إلى موافقة',
    hr: 'يعتمد مسؤول الموارد البشرية للإجازات',
    manager: 'يعتمد مدير الإجازات',
    both: 'يعتمد الموارد البشرية والمدير معًا (خطوتان)'
  }
}

export function validationTypeLabel(locale: UiLocale, validationType?: string | null): string {
  const key = typeof validationType === 'string' ? validationType.trim().toLowerCase() : ''

  return VALIDATION_TYPE_LABELS_BY_LOCALE[locale][key] ?? (key || '—')
}

// VI: Số lượng phân bổ hiển thị theo đơn vị của phân bổ như `duration_display` của Odoo: loại theo
//     giờ hiện số giờ, còn lại hiện số ngày hiển thị (number_of_days_display, rơi xuống number_of_days).
// EN: Granted quantity displayed in the allocation's unit like Odoo's `duration_display`: hour types
//     show hours, others show display days (number_of_days_display, falling back to number_of_days).
export function formatAllocationQty(
  locale: UiLocale,
  record: Pick<TimeOffAllocationRecordType, 'typeRequestUnit' | 'numberOfDays' | 'numberOfDaysDisplay' | 'numberOfHours'>,
  days?: number | string | null,
  hours?: number | string | null
): string {
  if ((record.typeRequestUnit ?? '').trim().toLowerCase() === 'hour') {
    return formatLeaveHours(locale, hours ?? record.numberOfHours)
  }

  return `${formatLeaveDays(locale, days ?? record.numberOfDaysDisplay ?? record.numberOfDays)} ${LEAVE_DAY_UNIT_BY_LOCALE[locale]}`
}

// VI: Số còn lại hiển thị theo đơn vị của phân bổ. BE lưu `virtual_remaining_leaves` theo NGÀY (kể cả
//     phân bổ theo giờ, khi number_of_days = giờ / giờ chuẩn mỗi ngày) nên loại giờ phải quy đổi
//     ngược theo tỉ lệ giờ/ngày của chính phân bổ đó thay vì đọc thẳng thành giờ.
// EN: Remaining quantity shown in the allocation's unit. The BE stores `virtual_remaining_leaves`
//     in DAYS (even for hour allocations, where number_of_days = hours / calendar hours per day),
//     so hour types must convert back via the allocation's own hours/days ratio.
export function formatAllocationRemaining(
  locale: UiLocale,
  record: Pick<TimeOffAllocationRecordType, 'typeRequestUnit' | 'numberOfDays' | 'numberOfHours' | 'virtualRemainingLeaves'>
): string {
  const remainingDays = Number(record.virtualRemainingLeaves)

  if ((record.typeRequestUnit ?? '').trim().toLowerCase() === 'hour') {
    const grantDays = Number(record.numberOfDays)
    const grantHours = Number(record.numberOfHours)

    if (Number.isFinite(remainingDays) && grantDays > 0 && Number.isFinite(grantHours)) {
      return formatLeaveHours(locale, remainingDays * (grantHours / grantDays))
    }
  }

  return `${formatLeaveDays(locale, record.virtualRemainingLeaves)} ${LEAVE_DAY_UNIT_BY_LOCALE[locale]}`
}
