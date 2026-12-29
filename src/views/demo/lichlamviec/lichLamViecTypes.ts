// VI: Kiểu dữ liệu và hàm thuần cho trang Lịch làm việc (`resource.calendar` — action 104 của Odoo txu1,
//     đã đo live qua RPC: fields_get form/list + dữ liệu mẫu; đối chiếu schema txu3 qua information_schema).
//     Dòng attendance có hai dạng thật: theo giờ (hour_from/hour_to) và theo thời lượng cả ngày
//     (duration_based, giờ lưu 0, chỉ có duration_hours) — trang này giữ nguyên cả hai dạng khi sửa.
// EN: Types and pure helpers for the Working Schedules page (`resource.calendar` — Odoo txu1 action 104,
//     measured live via RPC: form/list fields_get + sample data; cross-checked against the txu3 schema).
//     Attendance lines come in two real shapes: timed (hour_from/hour_to) and duration-based full-day
//     (duration_based, hours stored as 0, only duration_hours) — this page preserves both shapes on save.

import type { UiLocale } from '@/utils/uiText'

export type WorkingScheduleRecordType = {
  id: number
  name?: string | null
  active?: boolean | null
  company_id?: number | null
  country_id?: number | null
  calendar_type?: string | null
  reference_calendar_id?: number | null
  leave_accrual_plan_id?: number | null
  hours_per_day?: number | string | null
  hours_per_week?: number | string | null
  days_per_week?: number | string | null
  full_time_required_hours?: number | string | null
  is_fulltime?: boolean | null
  work_time_rate?: number | string | null
  employees_count?: number | string | null
  work_resources_count?: number | string | null
  material_resources_count?: number | string | null
  associated_leaves_count?: number | string | null
}

// VI: Dòng attendance từ GET /api/config/resource-calendar-attendances (cột snake_case của bảng gốc).
// EN: Attendance line from GET /api/config/resource-calendar-attendances (original-table snake_case columns).
export type CalendarAttendanceRowType = {
  id: number
  calendar_id?: number | null
  calendar_type?: string | null
  dayofweek?: number | string | null
  date?: string | null
  hour_from?: number | string | null
  hour_to?: number | string | null
  duration_hours?: number | string | null
  duration_based?: boolean | null
  day_period?: string | null
  work_entry_type_id?: number | null
  sequence?: number | string | null
  recurrency?: boolean | null
  recurrency_type?: string | null
  recurrency_interval?: number | string | null
  recurrency_count?: number | string | null
  recurrency_end_type?: string | null
  recurrency_until?: string | null
}

// VI: Dòng attendance đang sửa trên form (trạng thái cục bộ, giờ dạng chuỗi HH:MM để gắn ô nhập time).
// EN: Attendance line being edited on the form (local state, hours as HH:MM strings for time inputs).
export type AttendanceDraftLineType = {
  key: string
  dayOfWeek: string
  date: string
  durationBased: boolean
  dayPeriod: string
  hourFrom: string
  hourTo: string
  durationHours: string
  workEntryTypeId: number | ''
  sequence: number
  recurrency?: boolean | null
  recurrencyType?: string | null
  recurrencyInterval?: number | string | null
  recurrencyCount?: number | string | null
  recurrencyEndType?: string | null
  recurrencyUntil?: string | null
}

export const CALENDAR_TYPE_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'fixed', label: 'Cố định (lặp theo tuần)' },
      { value: 'variable', label: 'Theo ngày cụ thể' },
      { value: 'undefined', label: 'Chưa xác định' }
    ],
    en: [
      { value: 'fixed', label: 'Fixed (repeats weekly)' },
      { value: 'variable', label: 'Specific dates' },
      { value: 'undefined', label: 'Undefined' }
    ],
    fr: [
      { value: 'fixed', label: 'Fixe (répété chaque semaine)' },
      { value: 'variable', label: 'Dates spécifiques' },
      { value: 'undefined', label: 'Indéfini' }
    ],
    ar: [
      { value: 'fixed', label: 'ثابت (يتكرر أسبوعياً)' },
      { value: 'variable', label: 'تواريخ محددة' },
      { value: 'undefined', label: 'غير محدد' }
    ]
  }[locale])

export const WEEKDAY_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: '0', label: 'Thứ Hai' },
      { value: '1', label: 'Thứ Ba' },
      { value: '2', label: 'Thứ Tư' },
      { value: '3', label: 'Thứ Năm' },
      { value: '4', label: 'Thứ Sáu' },
      { value: '5', label: 'Thứ Bảy' },
      { value: '6', label: 'Chủ Nhật' }
    ],
    en: [
      { value: '0', label: 'Monday' },
      { value: '1', label: 'Tuesday' },
      { value: '2', label: 'Wednesday' },
      { value: '3', label: 'Thursday' },
      { value: '4', label: 'Friday' },
      { value: '5', label: 'Saturday' },
      { value: '6', label: 'Sunday' }
    ],
    fr: [
      { value: '0', label: 'Lundi' },
      { value: '1', label: 'Mardi' },
      { value: '2', label: 'Mercredi' },
      { value: '3', label: 'Jeudi' },
      { value: '4', label: 'Vendredi' },
      { value: '5', label: 'Samedi' },
      { value: '6', label: 'Dimanche' }
    ],
    ar: [
      { value: '0', label: 'الاثنين' },
      { value: '1', label: 'الثلاثاء' },
      { value: '2', label: 'الأربعاء' },
      { value: '3', label: 'الخميس' },
      { value: '4', label: 'الجمعة' },
      { value: '5', label: 'السبت' },
      { value: '6', label: 'الأحد' }
    ]
  }[locale])

export const DAY_PERIOD_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'full_day', label: 'Cả ngày' },
      { value: 'morning', label: 'Buổi sáng' },
      { value: 'afternoon', label: 'Buổi chiều' }
    ],
    en: [
      { value: 'full_day', label: 'Full day' },
      { value: 'morning', label: 'Morning' },
      { value: 'afternoon', label: 'Afternoon' }
    ],
    fr: [
      { value: 'full_day', label: 'Journée entière' },
      { value: 'morning', label: 'Matin' },
      { value: 'afternoon', label: 'Après-midi' }
    ],
    ar: [
      { value: 'full_day', label: 'يوم كامل' },
      { value: 'morning', label: 'الصباح' },
      { value: 'afternoon', label: 'بعد الظهر' }
    ]
  }[locale])

// VI: Đổi giờ thập phân của Odoo (8.5 = 08:30, widget float_time) sang chuỗi HH:MM cho ô nhập time.
// EN: Convert Odoo decimal hours (8.5 = 08:30, the float_time widget) to an HH:MM string for time inputs.
export function decimalToTimeString(value: number | string | null | undefined): string {
  const num = Number(value)

  if (!Number.isFinite(num)) return '00:00'

  const totalMinutes = Math.round(num * 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

// VI: Đổi chuỗi HH:MM sang giờ thập phân (ngược lại của hàm trên); chuỗi rỗng/trị sai trả NaN để validate bắt.
export function timeStringToDecimal(value: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim())

  if (!match) return NaN

  return Number(match[1]) + Number(match[2]) / 60
}

// VI: Định dạng giờ thập phân cho ô chỉ đọc (8 -> "8", 8.5 -> "8,5" theo quy ước vi-VN).
// EN: Format decimal hours for read-only cells (8 -> "8", 8.5 -> "8,5" per vi-VN convention).
export function formatDecimalHours(locale: UiLocale, value: number | string | null | undefined): string {
  const num = Number(value)

  return Number.isFinite(num) ? num.toLocaleString(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 2 }) : '—'
}

// VI: Buổi trong ngày suy từ giờ bắt đầu như BE/Odoo (trước 12h là sáng, từ 12h là chiều) — dùng hiển thị ở cột Buổi.
// EN: Day period derived from the start hour like BE/Odoo (before noon = morning, from noon = afternoon) — shown in the Period column.
export function deriveDayPeriod(hourFrom: number): string {
  return hourFrom < 12 ? 'morning' : 'afternoon'
}

// VI: Tổng giờ + số ngày khác nhau của các dòng đang sửa (phục vụ các ô tính sẵn giờ/tuần, giờ/ngày của form).
// EN: Total hours + distinct-day count of the draft lines (feeds the form's computed hours/week & hours/day cells).
export function summarizeAttendanceLines(
  lines: AttendanceDraftLineType[],
  calendarType: string
): { totalHours: number; distinctDays: number; hoursPerDay: number } {
  let totalHours = 0
  const days = new Set<string>()

  for (const line of lines) {
    const duration = line.durationBased
      ? Number(line.durationHours)
      : timeStringToDecimal(line.hourTo) - timeStringToDecimal(line.hourFrom)

    if (Number.isFinite(duration) && duration > 0) totalHours += duration

    const dayKey = calendarType === 'variable' ? line.date : line.dayOfWeek

    if (dayKey) days.add(dayKey)
  }

  return {
    totalHours,
    distinctDays: days.size,
    hoursPerDay: days.size > 0 ? totalHours / days.size : 0
  }
}

export function calendarTypeLabel(locale: UiLocale, calendarType?: string | null): string {
  if (!calendarType) return '—'

  return CALENDAR_TYPE_OPTIONS(locale).find(option => option.value === calendarType)?.label ?? calendarType
}

export function dayPeriodLabel(locale: UiLocale, dayPeriod?: string | null): string {
  if (!dayPeriod) return '—'

  return DAY_PERIOD_OPTIONS(locale).find(option => option.value === dayPeriod)?.label ?? dayPeriod
}

export function weekdayLabel(locale: UiLocale, dayOfWeek?: number | string | null): string {
  if (dayOfWeek == null || dayOfWeek === '') return '—'

  return WEEKDAY_OPTIONS(locale).find(option => option.value === String(dayOfWeek))?.label ?? String(dayOfWeek)
}
