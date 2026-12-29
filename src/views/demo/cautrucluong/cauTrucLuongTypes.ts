// VI: Kiểu dữ liệu cho trang Cấu trúc lương (`hr.payroll.structure` — action 939 của Odoo txu1 đã đo live
//     qua RPC: fields_get + arch list/form + bản ghi mẫu id 2/3) và nhãn lựa chọn dùng chung.
// EN: Types for the Salary Structures page (`hr.payroll.structure` — Odoo txu1 action 939 measured live
//     via RPC: fields_get + list/form arch + sample records 2/3) and shared option labels.

import type { UiLocale } from '@/utils/uiText'

export type PayrollStructureRecordType = {
  id: number
  name?: string | null
  code?: string | null
  type_id?: number | null
  journal_id?: number | null
  country_id?: number | null
  country_code?: string | null
  sequence?: number | string | null
  active?: boolean | null
  schedule_pay?: string | null
  use_worked_day_lines?: boolean | null
  ytd_computation?: boolean | null
  hide_basic_on_pdf?: boolean | null
  report_id?: number | null
  payslip_name?: string | null
  note?: string | null
  version_properties_definition?: string | null
}

export type OptionRowType = {
  id: number
  name?: string | null
  code?: string | null
}

// VI: Quan hệ m2m của cấu trúc từ GET /payroll-structures/{id}/rules (đợt này).
// EN: Structure m2m relations from GET /payroll-structures/{id}/rules (this batch).
export type StructureRelationsType = {
  ruleIds: number[]
  employeeTypeIds: number[]
  workEntryTypeIds: number[]
  inputTypeIds: number[]
}

// VI: Số thập phân hiển thị trong ô số (dấu phẩy thập phân kiểu vi-VN như các trang khác, bỏ số 0 thừa).
// EN: Compact decimal formatting for numeric fields (vi-VN decimal comma like other pages, trailing zeros trimmed).
export function formatCompactNumber(locale: UiLocale, value: number | string | null | undefined): string {
  const num = Number(value)

  return Number.isFinite(num) ? num.toLocaleString(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 4 }) : '—'
}
