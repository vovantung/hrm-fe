// VI: Kiểu dữ liệu cho trang Nhóm quy tắc lương (`hr.salary.rule.category` — action 942 của Odoo txu1
//     đã đo live qua RPC: fields_get + arch list/premium list/form/premium form/search + dữ liệu mẫu;
//     schema txu3 đối chiếu qua information_schema) và helper dùng chung.
// EN: Types for the Salary Rule Categories page (`hr.salary.rule.category` — Odoo txu1 action 942
//     measured live via RPC: fields_get + list/premium list/form/premium form/search arch + sample data;
//     txu3 schema cross-checked via information_schema) and shared helpers.

import type { UiLocale } from '@/utils/uiText'

export type SalaryRuleCategoryRecordType = {
  id: number
  name?: string | null
  code?: string | null
  parent_id?: number | null
  country_id?: number | null
  note?: string | null
  is_premium_pay?: boolean | null
  parent_is_premium_pay?: boolean | null
  premium_amount_per_hour?: number | string | null
  premium_amount_per_day?: number | string | null
  premium_percentage_hourly_rate?: number | string | null
  active?: boolean | null
}

export type OptionRowType = {
  id: number
  name?: string | null
  code?: string | null
  country_id?: number | null
  parent_id?: number | null
  is_premium_pay?: boolean | null
}

// VI: Định dạng số gọn cho các ô số tiền/phần trăm premium (dấu phẩy thập phân vi-VN, bỏ số 0 thừa).
// EN: Compact number formatting for premium amount/percentage fields (vi-VN decimal comma, trailing zeros trimmed).
export function formatCompactNumber(locale: UiLocale, value: number | string | null | undefined): string {
  const num = Number(value)

  return Number.isFinite(num) ? num.toLocaleString(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 4 }) : '—'
}
