// VI: Kiểu dữ liệu và nhãn lựa chọn cho trang Loại thời gian (Time Types, `hr.work.entry.type` —
//     action 854 của Odoo txu1, đã đo live qua RPC: fields_get + form/list arch + dữ liệu mẫu).
//     Giá trị lựa chọn là nguyên văn selection của Odoo 20 (count_as working_time/absence,
//     unit_of_measure day/hour, round_days_type HALF-UP/UP/DOWN…) — BE lưu đúng các giá trị này.
// EN: Types and option labels for the Time Types page (`hr.work.entry.type` — Odoo txu1 action 854,
//     measured live via RPC: fields_get + form/list arch + sample data). Option values are the raw
//     Odoo 20 selections (count_as working_time/absence, unit_of_measure day/hour, round_days_type
//     HALF-UP/UP/DOWN…); the BE stores exactly these values.
import type { UiLocale } from '@/utils/uiText'

export type TimeTypeRecordType = {
  id: number
  name?: string | null
  code?: string | null
  display_code?: string | null
  external_code?: string | null
  description?: string | null
  count_as?: string | null
  request_unit?: string | null
  unit_of_measure?: string | null
  round_days_type?: string | null
  leave_validation_type?: string | null
  allocation_validation_type?: string | null
  count_days_as?: string | null
  employee_requests?: boolean | null
  requires_allocation?: boolean | null
  unpaid?: boolean | null
  is_extra_hours?: boolean | null
  time_off_selectable?: boolean | null
  resource_calendar_selectable?: boolean | null
  support_document?: boolean | null
  allow_request_on_top?: boolean | null
  elligible_for_accrual_rate?: boolean | null
  allows_negative?: boolean | null
  max_allowed_negative?: number | string | null
  include_public_holidays_in_duration?: boolean | null
  display_hours?: boolean | null
  create_calendar_meeting?: boolean | null
  hide_on_dashboard?: boolean | null
  color?: number | string | null
  amount_rate?: number | string | null
  sequence?: number | string | null
  country_id?: number | null
  active?: boolean | null
  allocation_count?: number | string | null
  group_days_leave?: number | string | null
  max_leaves?: number | string | null
  leaves_taken?: number | string | null
  virtual_remaining_leaves?: number | string | null
}

// VI: Nhóm quy tắc lương từ GET /api/config/salary-rule-categories (bản ghi master-data snake_case).
// EN: Salary rule category from GET /api/config/salary-rule-categories (master-data snake_case record).
export type SalaryCategoryRowType = {
  id: number
  name?: string | null
  code?: string | null
  active?: boolean | null
}

// VI: Quốc gia từ GET /api/config/countries cho ô chọn quốc gia của loại thời gian.
// EN: Country from GET /api/config/countries for the time type country select.
export type CountryRowType = {
  id: number
  name?: string | null
  code?: string | null
}

export const COUNT_AS_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'working_time', label: 'Thời gian làm việc' },
      { value: 'absence', label: 'Vắng mặt' }
    ],
    en: [
      { value: 'working_time', label: 'Working time' },
      { value: 'absence', label: 'Absence' }
    ],
    fr: [
      { value: 'working_time', label: 'Temps de travail' },
      { value: 'absence', label: 'Absence' }
    ],
    ar: [
      { value: 'working_time', label: 'وقت العمل' },
      { value: 'absence', label: 'الغياب' }
    ]
  }[locale])

export const UNIT_OF_MEASURE_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'day', label: 'Ngày' },
      { value: 'hour', label: 'Giờ' }
    ],
    en: [
      { value: 'day', label: 'Day' },
      { value: 'hour', label: 'Hour' }
    ],
    fr: [
      { value: 'day', label: 'Jour' },
      { value: 'hour', label: 'Heure' }
    ],
    ar: [
      { value: 'day', label: 'يوم' },
      { value: 'hour', label: 'ساعة' }
    ]
  }[locale])

export const REQUEST_UNIT_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'day', label: 'Cả ngày' },
      { value: 'half_day', label: 'Nửa ngày' },
      { value: 'hour', label: 'Theo giờ tùy chọn' }
    ],
    en: [
      { value: 'day', label: 'Full day' },
      { value: 'half_day', label: 'Half day' },
      { value: 'hour', label: 'Optional hours' }
    ],
    fr: [
      { value: 'day', label: 'Journée entière' },
      { value: 'half_day', label: 'Demi-journée' },
      { value: 'hour', label: 'Heures optionnelles' }
    ],
    ar: [
      { value: 'day', label: 'يوم كامل' },
      { value: 'half_day', label: 'نصف يوم' },
      { value: 'hour', label: 'بالساعات الاختيارية' }
    ]
  }[locale])

export const ROUND_DAYS_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'HALF-UP', label: 'Gần nhất' },
      { value: 'UP', label: 'Lên' },
      { value: 'DOWN', label: 'Xuống' }
    ],
    en: [
      { value: 'HALF-UP', label: 'Nearest' },
      { value: 'UP', label: 'Up' },
      { value: 'DOWN', label: 'Down' }
    ],
    fr: [
      { value: 'HALF-UP', label: 'Le plus proche' },
      { value: 'UP', label: 'Vers le haut' },
      { value: 'DOWN', label: 'Vers le bas' }
    ],
    ar: [
      { value: 'HALF-UP', label: 'الأقرب' },
      { value: 'UP', label: 'لأعلى' },
      { value: 'DOWN', label: 'لأسفل' }
    ]
  }[locale])

export const VALIDATION_TYPE_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'no_validation', label: 'Không cần duyệt' },
      { value: 'hr', label: 'Nhân sự phụ trách ngày nghỉ duyệt' },
      { value: 'manager', label: 'Quản lý nghỉ phép duyệt' },
      { value: 'both', label: 'Cả nhân sự và quản lý cùng duyệt (2 bậc)' }
    ],
    en: [
      { value: 'no_validation', label: 'No validation' },
      { value: 'hr', label: 'HR leave officer approves' },
      { value: 'manager', label: 'Leave manager approves' },
      { value: 'both', label: 'Both HR and manager approve (2 levels)' }
    ],
    fr: [
      { value: 'no_validation', label: 'Aucune validation' },
      { value: 'hr', label: 'Validation par les RH responsables des congés' },
      { value: 'manager', label: 'Validation par le manager des congés' },
      { value: 'both', label: 'Validation par les RH et le manager (2 niveaux)' }
    ],
    ar: [
      { value: 'no_validation', label: 'بدون موافقة' },
      { value: 'hr', label: 'موافقة مسؤول الموارد البشرية عن الإجازات' },
      { value: 'manager', label: 'موافقة مدير الإجازات' },
      { value: 'both', label: 'موافقة الموارد البشرية والمدير معاً (مستويان)' }
    ]
  }[locale])

export const COUNT_DAYS_AS_OPTIONS = (locale: UiLocale) =>
  ({
    vi: [
      { value: 'working', label: 'Ngày làm việc' },
      { value: 'calendar', label: 'Ngày lịch' }
    ],
    en: [
      { value: 'working', label: 'Working days' },
      { value: 'calendar', label: 'Calendar days' }
    ],
    fr: [
      { value: 'working', label: 'Jours ouvrés' },
      { value: 'calendar', label: 'Jours calendaires' }
    ],
    ar: [
      { value: 'working', label: 'أيام العمل' },
      { value: 'calendar', label: 'أيام التقويم' }
    ]
  }[locale])

// VI: Màu hiển thị của loại thời gian trên badge/lịch (Odoo color_picker gồm 0..11, 0 = không màu).
// EN: Display color of the time type on badges/calendar (Odoo color_picker spans 0..11, 0 = no color).
export const COLOR_OPTIONS = (locale: UiLocale) =>
  Array.from({ length: 12 }, (_, index) => ({
    value: index,
    label:
      index === 0
        ? { vi: 'Không màu (0)', en: 'No color (0)', fr: 'Aucune couleur (0)', ar: 'بدون لون (0)' }[locale]
        : { vi: `Màu ${index}`, en: `Color ${index}`, fr: `Couleur ${index}`, ar: `اللون ${index}` }[locale]
  }))

export function optionLabel(options: { value: string; label: string }[], value?: string | null): string {
  if (!value) return '—'

  return options.find(option => option.value === value)?.label ?? value
}

// VI: Số thập phân hiển thị trong ô số (dấu phẩy thập phân kiểu vi-VN như các trang khác, bỏ số 0 thừa).
// EN: Compact decimal formatting for numeric fields (vi-VN decimal comma like other pages, trailing zeros trimmed).
export function formatCompactNumber(locale: UiLocale, value: number | string | null | undefined): string {
  const num = Number(value)

  return Number.isFinite(num) ? num.toLocaleString(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 4 }) : '—'
}
