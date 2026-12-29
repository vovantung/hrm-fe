// VI: Kiểu dữ liệu và hàm định dạng dùng chung cho trang Bảng chấm công + cửa sổ chi tiết ngày công.
// EN: Shared data types and formatting helpers for the Attendance Sheet page and its day-detail window.

// VI: Dữ liệu chấm công từ endpoint danh sách chấm công phía Java (AttendanceResponse):
//     GET /hrm/hr/attendances/search?dateFrom=&dateTo=&limit=200&offset= trả PageResponse { items, totalCount, hasNext }
//     (trần limit 200/lần gọi — trang chấm công tải đủ mọi trang 200 tới khi hết totalCount).
// EN: Attendance data from the Java attendance list endpoint (AttendanceResponse):
//     GET /hrm/hr/attendances/search?... returns PageResponse { items, totalCount, hasNext }
//     (200/call cap — the attendance sheet loads every 200-record page until totalCount is reached).
import type { UiLocale } from '@/utils/uiText'

export type AttendanceRecordType = {
  id?: number | null
  employeeId?: number | null
  employeeName?: string | null
  date?: string | null
  checkIn?: string | null
  checkOut?: string | null
  workedHours?: number | null
  expectedHours?: number | null
  overtimeHours?: number | null
  validatedOvertimeHours?: number | null
  overtimeStatus?: string | null
  breakDuration?: number | null
  open?: boolean | null
  resourceCalendarId?: number | null
  resourceCalendarName?: string | null

  // VI: Các trường Odoo 20 mà API chi tiết trả kèm — gửi lại khi cập nhật để BE giữ nguyên loại công/trạng thái.
  // EN: Odoo 20 fields returned by the detail API — echoed back on update so the BE preserves type/state.
  state?: string | null
  workEntryTypeId?: number | null
  workEntryTypeCode?: string | null
  workEntryTypeName?: string | null
  departmentId?: number | null
  departmentName?: string | null
  managerId?: number | null
  managerName?: string | null

  // VI: Phân loại ngày công theo `hr.time.rule` do BE tính ở đường đọc (dry-run như lúc validate,
  //     không ghi DB) từ 2026-12-19 — FE chỉ hiển thị, không tự phân loại lại. `normalWorkHours` /
  //     `classifiedOvertimeHours` là phần của RIÊNG ca này; nhóm `day*` giống nhau trên mọi ca đã đóng
  //     của cùng ngày (giờ thiếu = giờ chuẩn đã điều chỉnh − giờ thường của ngày). Nguồn phân loại:
  //     materialized (đã vật chất hoá hr_leave) | computed (dry-run) | typed (ca tăng ca tường minh) |
  //     unclassified/open (chưa có phân loại — FE quay về công thức cũ worked − overtime đã lưu).
  // EN: hr.time.rule workday classification computed by the BE on the read path (validate-like
  //     dry-run, no DB writes) since 2026-12-19 — FE only displays it. Per-shift fields belong to
  //     this shift alone; the `day*` group is identical on every closed shift of the day (missing =
  //     adjusted standard − day normal). Source: materialized | computed | typed |
  //     unclassified/open (no classification — FE falls back to stored worked − overtime).
  normalWorkHours?: number | null
  classifiedOvertimeHours?: number | null
  overtimeWorkEntryTypeId?: number | null
  overtimeWorkEntryTypeCode?: string | null
  overtimeWorkEntryTypeName?: string | null
  classificationSource?: string | null
  dayWorkedHours?: number | null
  dayScheduledHours?: number | null
  dayExpectedHours?: number | null
  dayNormalWorkHours?: number | null
  dayClassifiedOvertimeHours?: number | null
  dayMissingHours?: number | null
  blockedLeaveHours?: number | null
  workSegments?: AttendanceWorkSegmentType[] | null
}

// VI: Một đoạn tăng ca đã phân loại thuộc về một ca (phần vượt chuẩn gán cho loại công theo rule,
//     hoặc toàn bộ ca tăng ca tường minh). Giờ thường không nằm ở đây — suy từ worked − tăng ca của ca.
// EN: One classified overtime segment of a shift (the excess part assigned to a work type by rule,
//     or a whole explicit overtime shift). Normal hours are not listed here — they derive from
//     the shift's worked − overtime.
export type AttendanceWorkSegmentType = {
  from?: string | null
  to?: string | null
  hours?: number | null

  // VI: `overtime` (tăng ca theo tổng thời lượng ngày) | `window` (trong cửa sổ giờ của rule `day`, vd ca đêm — không cộng vào tăng ca).
  // EN: `overtime` (day-total overtime) | `window` (inside a `day` rule's time window, e.g. night work — not added to overtime).
  kind?: string | null
  ruleName?: string | null
  workEntryTypeId?: number | null
  workEntryTypeCode?: string | null
  workEntryTypeName?: string | null
  timeRuleId?: number | null
  source?: string | null
}

// VI: Ca này đã có phân loại phía BE dùng được chưa: nguồn materialized/computed/typed và có số giờ
//     thường. Bản BE cũ (chưa có trường phân loại) và ngày không khớp rule nào trả unclassified/open
//     — khi đó FE giữ nguyên công thức cũ để hiển thị không đổi.
// EN: Whether this shift carries a usable BE classification: a materialized/computed/typed source
//     with normal hours present. Legacy BE rows and rule-less days report unclassified/open —
//     then FE keeps the previous stored worked − overtime formula so displays stay unchanged.
export function isClassifiedRecord(record: AttendanceRecordType): boolean {
  const source = (record.classificationSource ?? '').trim().toLowerCase()

  return (
    (source === 'materialized' || source === 'computed' || source === 'typed') &&
    record.normalWorkHours != null
  )
}

// VI: Giờ làm thường của một ca: ưu tiên số BE phân loại; chưa phân loại thì worked − overtime đã lưu như cũ.
// EN: A shift's normal hours: BE-classified value first; otherwise stored worked − overtime as before.
export function recordNormalHours(record: AttendanceRecordType): number {
  if (isClassifiedRecord(record)) return Math.max(Number(record.normalWorkHours) || 0, 0)

  return Math.max((Number(record.workedHours) || 0) - (Number(record.overtimeHours) || 0), 0)
}

// VI: Giờ tăng ca của một ca: ưu tiên số BE phân loại; chưa phân loại thì overtime_hours đã lưu như cũ.
// EN: A shift's overtime hours: BE-classified value first; otherwise stored overtime_hours as before.
export function recordOvertimeHours(record: AttendanceRecordType): number {
  if (isClassifiedRecord(record)) return Math.max(Number(record.classifiedOvertimeHours) || 0, 0)

  return Math.max(Number(record.overtimeHours) || 0, 0)
}

export function formatHours(locale: UiLocale, value?: number | string | null): string {
  if (value == null || value === '') return '—'

  const num = typeof value === 'string' ? Number(value) : value

  if (Number.isNaN(num)) return String(value)

  return new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(num)
}

// VI: Đổi số giờ thập phân sang diễn đạt giờ/phút cho tooltip (vd 7.75 -> "7 giờ 45 phút", 0.5 -> "30 phút").
// EN: Convert decimal hours to hour/minute wording for tooltips (e.g. 7.75 -> "7 giờ 45 phút", 0.5 -> "30 phút").
export function formatDurationHours(locale: UiLocale, value?: number | string | null): string {
  const totalMinutes = Math.round(Math.max(Number(value) || 0, 0) * 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  const hourWord =
    locale === 'vi' ? 'giờ' : locale === 'en' ? (hours === 1 ? 'hour' : 'hours') : locale === 'fr' ? (hours === 1 ? 'heure' : 'heures') : 'ساعات'

  const minuteWord =
    locale === 'vi' ? 'phút' : locale === 'en' ? (minutes === 1 ? 'minute' : 'minutes') : locale === 'fr' ? (minutes === 1 ? 'minute' : 'minutes') : 'دقائق'

  if (hours > 0 && minutes > 0) return `${hours} ${hourWord} ${minutes} ${minuteWord}`
  if (hours > 0) return `${hours} ${hourWord}`

  return `${minutes} ${minuteWord}`
}

// VI: Số giờ làm việc tính từ cặp giờ Việt Nam (HH:mm) trừ nghỉ giữa ca — dùng cho các thẻ số liệu ở đầu cửa sổ
//     ngày công cập nhật ngay khi người dùng sửa ô Giờ vào/Giờ ra (chưa cần Lưu). Ca qua nửa đêm coi như giờ ra
//     thuộc ngày hôm sau. Trả null khi thiếu/không hợp lệ giờ vào hoặc giờ ra để nơi gọi giữ số liệu đã lưu.
// EN: Worked hours from a Vietnam wall-clock pair (HH:mm) minus the break — feeds the day window's figure cards
//     so they update live while the user edits the check-in/out fields (before saving). An overnight shift rolls
//     over to the next day. Returns null when a time is missing/invalid so the caller keeps the stored figure.
export function workedHoursFromTimes(
  checkInTime: string,
  checkOutTime: string,
  breakHours?: number | null
): number | null {
  const start = timeToMinutes(checkInTime)
  const end = timeToMinutes(checkOutTime)

  if (start == null || end == null) return null

  const span = end <= start ? end + 24 * 60 - start : end - start
  const workedMinutes = span - Math.max(Number(breakHours) || 0, 0) * 60

  if (workedMinutes <= 0) return 0

  return Math.round((workedMinutes / 60) * 100) / 100
}

// VI: ERP lưu giờ chấm công theo UTC naive (đồng bộ từ Odoo, vd 01:45 UTC = 08:45 giờ Việt Nam) nên hiển thị
//     cộng thêm 7 giờ; chuỗi đã có múi giờ thì dùng nguyên như Date hiểu.
// EN: The ERP stores attendance times as naive UTC (synced from Odoo, e.g. 01:45 UTC = 08:45 Vietnam time),
//     so display adds 7 hours; zone-aware strings are used as Date parses them.
export function toVnDate(value?: string | null): Date | null {
  if (!value) return null

  const hasZone = value.endsWith('Z') || /[+-]\d{2}:?\d{2}$/.test(value)
  const parsed = new Date(hasZone ? value : `${value}Z`)

  if (Number.isNaN(parsed.getTime())) return null

  return hasZone ? parsed : new Date(parsed.getTime() + 7 * 60 * 60 * 1000)
}

export function formatTime(value?: string | null): string {
  const d = toVnDate(value)

  if (!d) return '—'

  return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`
}

// VI: Ngày (yyyy-mm-dd) theo giờ Việt Nam của một mốc naive UTC — dùng làm mốc quy đổi giờ khi sửa ca.
//     Cần riêng khỏi cột `date` của lưới: ca qua nửa đêm giờ VN (vd vào 00:00 ngày 02/06 giờ VN) được BE ghi
//     `date` = ngày UTC của check-in (01/06), nên quy đổi theo `date` của lưới sẽ làm ca bị lùi một ngày.
// EN: Vietnam-time date (yyyy-mm-dd) of a naive-UTC instant — the anchor used when editing a shift's times.
//     Needed apart from the grid's `date` column: a shift whose VN time crosses midnight (e.g. in 00:00 on 02/06 VN)
//     is stored by the BE with `date` = the check-in's UTC date (01/06), so converting against the grid date would
//     move the shift one day back.
export function toVnDateKey(value?: string | null): string {
  const d = toVnDate(value)

  if (!d) return ''

  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`
}

export function formatDateDmY(locale: UiLocale, dateStr: string): string {
  const parts = dateStr.split('-')

  if (parts.length !== 3) return dateStr

  const [year, month, day] = parts.map(Number)

  if (!year || !month || !day) return dateStr

  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

const WEEKDAY_LONG_BY_LOCALE: Record<UiLocale, string[]> = {
  vi: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
}

// VI: Nhãn ngày đầy đủ kiểu "Thứ Hai, 01/06/2026" cho phần đầu nội dung cửa sổ ngày công (ngày tính theo UTC
//     để không lệch thứ do múi giờ trình duyệt). Chuỗi không hợp lệ thì trả lại đúng chuỗi đã nhận.
// EN: Full date label like "Thứ Hai, 01/06/2026" for the day window's content header (day math uses UTC so the
//     browser timezone cannot shift the weekday). Invalid input is returned unchanged.
export function formatWeekday(locale: UiLocale, dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number)

  if (!year || !month || !day) return dateStr

  const weekday = WEEKDAY_LONG_BY_LOCALE[locale][new Date(Date.UTC(year, month - 1, day)).getUTCDay()]

  return `${weekday}, ${formatDateDmY(locale, dateStr)}`
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function timeToMinutes(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value)

  if (!match) return null

  const hours = Number(match[1])
  const minutes = Number(match[2])

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null

  return hours * 60 + minutes
}

function addDays(dateStr: string, days: number): string {
  const [year, month, day] = dateStr.split('-').map(Number)
  const shifted = new Date(Date.UTC(year, month - 1, day + days))

  return `${shifted.getUTCFullYear()}-${pad2(shifted.getUTCMonth() + 1)}-${pad2(shifted.getUTCDate())}`
}

// VI: Đổi một mốc giờ Việt Nam (HH:mm) trong ngày của lưới thành chuỗi UTC naive mà ERP lưu
//     (vd 08:00 ngày 01/06/2026 → "2026-06-01T01:00:00"). Trả null nếu giờ không hợp lệ.
// EN: Convert a Vietnam wall-clock time (HH:mm) on the grid's date into the naive-UTC string the ERP stores
//     (e.g. 08:00 on 2026-06-01 → "2026-06-01T01:00:00"). Returns null for invalid input.
export function vnTimeToUtcNaive(dateStr: string, timeStr: string): string | null {
  const minutes = timeToMinutes(timeStr)

  if (minutes == null) return null

  const [year, month, day] = dateStr.split('-').map(Number)
  const utc = new Date(Date.UTC(year, month - 1, day, 0, minutes - 7 * 60))

  return `${utc.getUTCFullYear()}-${pad2(utc.getUTCMonth() + 1)}-${pad2(utc.getUTCDate())}T${pad2(
    utc.getUTCHours()
  )}:${pad2(utc.getUTCMinutes())}:00`
}

// VI: Ca qua nửa đêm: nếu giờ ra không lớn hơn giờ vào (vd vào 22:00, ra 02:00) thì hiểu là ngày kế tiếp,
//     tránh BE báo "checkOut must be after checkIn" và giữ đúng số giờ làm việc.
// EN: Overnight shift: when check-out is not later than check-in (e.g. in 22:00, out 02:00), treat check-out
//     as the next day so the BE does not reject it and the worked duration stays correct.
export function vnShiftToUtcNaive(
  dateStr: string,
  checkInTime: string,
  checkOutTime: string
): { checkIn: string | null; checkOut: string | null } {
  const checkInMinutes = timeToMinutes(checkInTime)
  const checkOutMinutes = timeToMinutes(checkOutTime)

  const checkOutDate =
    checkInMinutes != null && checkOutMinutes != null && checkOutMinutes <= checkInMinutes
      ? addDays(dateStr, 1)
      : dateStr

  return {
    checkIn: vnTimeToUtcNaive(dateStr, checkInTime),
    checkOut: checkOutTime ? vnTimeToUtcNaive(checkOutDate, checkOutTime) : null
  }
}
