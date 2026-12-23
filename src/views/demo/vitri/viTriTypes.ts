// VI: Kiểu dữ liệu cho trang Vị trí công việc (`hr.job` — action 567 của Odoo txu1 đã đo live qua RPC:
//     fields_get + arch list/form/skills-inherit/search/kanban + dữ liệu mẫu; schema txu3 đối chiếu qua
//     information_schema).
// EN: Types for the Job Positions page (`hr.job` — Odoo txu1 action 567 measured live via RPC:
//     fields_get + list/form/skills-inherit/search/kanban arch + sample data; txu3 schema cross-checked
//     via information_schema).

export type JobRecordType = {
  id: number
  name?: string | null
  active?: boolean | null
  sequence?: number | string | null
  department_id?: number | null
  company_id?: number | null
  employee_type_id?: number | null
  recruiter_id?: number | null
  no_of_recruitment?: number | string | null
  expected_employees?: number | string | null
  no_of_employee?: number | string | null
  company_country_code?: string | null
  description?: string | null
  requirements?: string | null
}

export type OptionRowType = {
  id: number
  name?: string | null
  code?: string | null
  company_id?: number | null
  department_id?: number | null
  job_id?: number | null
  employee_type_id?: number | null
  user_id?: number | null
  active?: boolean | null
}

export type EmployeeCountRowType = {
  id: number
  name?: string | null
  job_id?: number | null
  company_id?: number | null
}

export type JobSkillRowType = {
  id: number
  job_id?: number | null
  skill_id?: number | null
  skill_level_id?: number | null
}
