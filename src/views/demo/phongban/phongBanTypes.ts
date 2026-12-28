// VI: Kiểu dữ liệu cho trang Phòng ban (`hr.department` — actions 579/580 của Odoo txu1 đã đo live qua
//     RPC: fields_get + arch list/form/kanban/search/hierarchy + dữ liệu mẫu; schema txu3 đối chiếu qua
//     information_schema).
// EN: Types for the Departments page (`hr.department` — Odoo txu1 actions 579/580 measured live via RPC:
//     fields_get + list/form/kanban/search/hierarchy arch + sample data; txu3 schema cross-checked via
//     information_schema).

import type { UiLocale } from '@/utils/uiText'

export type DepartmentRecordType = {
  id: number
  name?: string | null
  complete_name?: string | null
  active?: boolean | null
  company_id?: number | null
  parent_id?: number | null
  manager_id?: number | null
  color?: number | string | null
  note?: string | null
  parent_path?: string | null
  total_employee?: number | string | null
  plans_count?: number | string | null
}

export type OptionRowType = {
  id: number
  name?: string | null
  complete_name?: string | null
  company_id?: number | null
  parent_id?: number | null
  active?: boolean | null
}

export type EmployeeCountRowType = {
  id: number
  name?: string | null
  department_id?: number | null
  company_id?: number | null
}

// VI: Bảng màu color_picker của Odoo (chỉ số 0–11) — nhãn hiển thị dạng số màu cho dễ đối chiếu dữ liệu.
// EN: Odoo color-picker palette indices (0–11) — display labels use the color number for data matching.
export const DEPARTMENT_COLOR_OPTIONS = (locale: UiLocale) =>
  Array.from({ length: 12 }, (_, index) => ({
    value: String(index),
    label:
      index === 0
        ? ({ vi: '0 — Mặc định', en: '0 — Default', fr: '0 — Par défaut', ar: '0 — افتراضي' }[locale])
        : ({ vi: `Màu ${index}`, en: `Color ${index}`, fr: `Couleur ${index}`, ar: `اللون ${index}` }[locale])
  }))
