// VI: Kiểu dữ liệu cho trang Loại nhân viên (`hr.employee.type` — action 565 của Odoo txu1 đã đo live
//     qua RPC: fields_get + arch list/form/inherit payroll + dữ liệu mẫu; schema txu3 đối chiếu qua
//     information_schema). Bảng không có cột `active` nên trang không có lưu trữ/trạng thái như Odoo.
// EN: Types for the Employee Types page (`hr.employee.type` — Odoo txu1 action 565 measured live via
//     RPC: fields_get + list/form/payroll-inherit arch + sample data; txu3 schema cross-checked via
//     information_schema). The table has no `active` column, so — like Odoo — there is no archive/status.

import type { UiLocale } from '@/utils/uiText'

export type EmployeeTypeRecordType = {
  id: number
  name?: string | null
  code?: string | null
  country_id?: number | null
  country_code?: string | null
  company_id?: number | null
  employees_count?: number | string | null
  sequence?: number | string | null
  payroll_closing_date?: string | null
  payroll_auto_post?: boolean | null
}

export type OptionRowType = {
  id: number
  name?: string | null
  code?: string | null
  company_id?: number | null
}

export type EmployeeCountRowType = {
  id: number
  name?: string | null
  employee_type_id?: number | null
}

// VI: Selection payroll_closing_date của Odoo 20 (đo live fields_get trên txu1): ngày 22–31 của tháng
//     lương và ngày 1–9 của tháng sau — nhãn theo đúng chuỗi tiếng Anh của selection gốc.
// EN: Odoo 20 payroll_closing_date selection (measured live via txu1 fields_get): days 22–31 of the pay
//     month and days 1–9 of the next month — labels kept as the original English selection strings.
const PAYROLL_CLOSING_DATE_TEMPLATES_BY_LOCALE: Record<
  UiLocale,
  { payMonth: (day: number) => string; lastDay: string; nextMonth: (day: number) => string }
> = {
  vi: {
    payMonth: day => `${day} của tháng lương`,
    lastDay: 'Ngày cuối của tháng lương',
    nextMonth: day => `${day} của tháng sau`
  },
  en: {
    payMonth: day => `${day} of the pay month`,
    lastDay: 'Last day of the pay month',
    nextMonth: day => `${day} of the next month`
  },
  fr: {
    payMonth: day => `${day} du mois de paie`,
    lastDay: 'Dernier jour du mois de paie',
    nextMonth: day => `${day} du mois suivant`
  },
  ar: {
    payMonth: day => `اليوم ${day} من شهر الراتب`,
    lastDay: 'آخر يوم من شهر الراتب',
    nextMonth: day => `اليوم ${day} من الشهر التالي`
  }
}

export const getPayrollClosingDateOptions = (locale: UiLocale) => {
  const templates = PAYROLL_CLOSING_DATE_TEMPLATES_BY_LOCALE[locale]

  return [
    ...Array.from({ length: 9 }, (_, index) => {
      const day = 22 + index

      return { value: String(day), label: templates.payMonth(day) }
    }),
    { value: '31', label: templates.lastDay },
    ...Array.from({ length: 9 }, (_, index) => {
      const day = index + 1

      return { value: String(day), label: templates.nextMonth(day) }
    })
  ]
}

export function optionLabel(options: { value: string; label: string }[], value?: string | null): string {
  if (!value) return '—'

  return options.find(option => option.value === value)?.label ?? value
}
