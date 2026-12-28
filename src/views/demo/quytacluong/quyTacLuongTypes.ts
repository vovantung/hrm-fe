// VI: Kiểu dữ liệu và nhãn lựa chọn cho trang Quy tắc lương (`hr.salary.rule` — action 944 của Odoo txu1
//     đã đo live qua RPC: fields_get + arch list/form/inherit + dữ liệu mẫu; schema txu3 đối chiếu qua
//     information_schema: 6 quy tắc thật BASIC/PCAT/BHXH/GROSS/TTNCN/NET).
// EN: Types and option labels for the Salary Rules page (`hr.salary.rule` — Odoo txu1 action 944 measured
//     live via RPC: fields_get + list/form/inherit arch + sample data; txu3 schema cross-checked via
//     information_schema: 6 real rules BASIC/PCAT/BHXH/GROSS/TTNCN/NET).
import type { UiLocale } from '@/utils/uiText'

export type SalaryRuleRecordType = {
  id: number
  name?: string | null
  code?: string | null
  sequence?: number | string | null
  country_id?: number | null
  country_code?: string | null
  condition_select?: string | null
  condition_python?: string | null
  condition_domain?: string | null
  amount_select?: string | null
  amount_fix?: number | string | null
  amount_percentage?: number | string | null
  amount_percentage_base?: string | null
  amount_python_compute?: string | null
  quantity?: string | null
  note?: string | null
  color?: string | null
  appears_on_payslip?: string | null
  appears_on_employee_cost_dashboard?: boolean | null
  title?: boolean | null
  bold?: boolean | null
  underline?: boolean | null
  italic?: boolean | null
  indented?: boolean | null
  space_above?: boolean | null
  input_name?: string | null
  input_usage_employee?: boolean | null
  input_usage_payslip?: boolean | null
  input_default_value?: number | string | null
  input_selected_by_default?: boolean | null
  input_section?: number | null
  input_suffix?: string | null
  input_used_in_definition?: boolean | null
  display_in_pdf_extra_info?: boolean | null
  explanation_template?: string | null
  hide_amount?: boolean | null
  user_instructions?: string | null
  round_of_computation?: number | string | null
  not_computed_in_net?: boolean | null
  split_move_lines?: boolean | null
  employee_move_line?: boolean | null
  batch_payroll_move_lines?: boolean | null
  account_debit?: number | null
  account_credit?: number | null
  partner_id?: number | null
  active?: boolean | null
  analytic_distribution?: unknown
  modified_by_user?: boolean | null
  created_by_user?: boolean | null
}

export type OptionRowType = {
  id: number
  name?: string | null
  code?: string | null
  applicability?: string | null
}

// VI: Quan hệ m2m của quy tắc từ GET /salary-rules/{id}/relations (đợt này).
// EN: Rule m2m relations from GET /salary-rules/{id}/relations (this batch).
export type RuleRelationsType = {
  structureIds: number[]
  categoryIds: number[]
  debitTagIds: number[]
  creditTagIds: number[]
}

// VI: Trạng thái form đầy đủ của một quy tắc lương (dùng cho trang chi tiết lẫn hộp thoại sửa quy tắc
//     nhúng trong tab Quy tắc lương của cấu trúc lương) — mọi ô là chuỗi/boolean/number[] như state của
//     QuyTacLuongDetail để hai nơi dùng chung một hình dạng dữ liệu.
// EN: Full form state of a salary rule (shared by the detail page and the edit dialog embedded in the
//     payroll structure's Salary Rules tab) — every field is string/boolean/number[] like the
//     QuyTacLuongDetail states, so both surfaces share one data shape.
export type SalaryRuleFormState = {
  name: string
  code: string
  sequence: string
  countryId: string
  conditionSelect: string
  conditionPython: string
  conditionDomain: string
  amountSelect: string
  amountFix: string
  amountPercentage: string
  amountPercentageBase: string
  amountPythonCompute: string
  quantity: string
  note: string
  color: string
  appearsOnPayslip: string
  appearsOnEmployeeCostDashboard: boolean
  titleOnly: boolean
  bold: boolean
  underline: boolean
  italic: boolean
  indented: boolean
  spaceAbove: boolean
  inputName: string
  inputUsageEmployee: boolean
  inputUsagePayslip: boolean
  inputDefaultValue: string
  inputSelectedByDefault: boolean
  inputSectionId: string
  inputSuffix: string
  displayInPdfExtraInfo: boolean
  explanationTemplate: string
  hideAmount: boolean
  userInstructions: string
  roundOfComputation: string
  notComputedInNet: boolean
  splitMoveLines: boolean
  employeeMoveLine: boolean
  accountDebitId: string
  accountCreditId: string
  partnerId: string
  active: boolean
  categoryIds: number[]
  debitTagIds: number[]
  creditTagIds: number[]
}

// VI: Dựng form state từ bản ghi gốc (mirror đúng cách nạp của QuyTacLuongDetail) hoặc mặc định tạo mới
//     khi record null — dùng chung cho hộp thoại sửa nhúng để hai bề mặt không lệch nhau.
// EN: Build form state from an original record (mirroring QuyTacLuongDetail's loading) or the create
//     defaults when record is null — shared by the embedded edit dialog so both surfaces never diverge.
export function salaryRuleFormFromRecord(record: SalaryRuleRecordType | null): SalaryRuleFormState {
  if (!record) {
    return {
      name: '',
      code: '',
      sequence: '10',
      countryId: '',
      conditionSelect: 'none',
      conditionPython: 'result = True',
      conditionDomain: '',
      amountSelect: 'fix',
      amountFix: '0',
      amountPercentage: '0',
      amountPercentageBase: '',
      amountPythonCompute: 'result = 0',
      quantity: '1.0',
      note: '',
      color: '#000000',
      appearsOnPayslip: 'always',
      appearsOnEmployeeCostDashboard: false,
      titleOnly: false,
      bold: false,
      underline: false,
      italic: false,
      indented: false,
      spaceAbove: false,
      inputName: '',
      inputUsageEmployee: false,
      inputUsagePayslip: false,
      inputDefaultValue: '0',
      inputSelectedByDefault: false,
      inputSectionId: '',
      inputSuffix: '',
      displayInPdfExtraInfo: false,
      explanationTemplate: '',
      hideAmount: false,
      userInstructions: '',
      roundOfComputation: '',
      notComputedInNet: false,
      splitMoveLines: false,
      employeeMoveLine: false,
      accountDebitId: '',
      accountCreditId: '',
      partnerId: '',
      active: true,
      categoryIds: [],
      debitTagIds: [],
      creditTagIds: []
    }
  }

  return {
    name: record.name ?? '',
    code: record.code ?? '',
    sequence: record.sequence != null ? String(record.sequence) : '10',
    countryId: record.country_id != null ? String(record.country_id) : '',
    conditionSelect: normalizeConditionSelect(record.condition_select),
    conditionPython: record.condition_python ?? 'result = True',
    conditionDomain: record.condition_domain ?? '',
    amountSelect: normalizeAmountSelect(record.amount_select),
    amountFix: record.amount_fix != null ? String(record.amount_fix) : '0',
    amountPercentage: record.amount_percentage != null ? String(record.amount_percentage) : '0',
    amountPercentageBase: record.amount_percentage_base ?? '',
    amountPythonCompute: record.amount_python_compute ?? '',
    quantity: record.quantity ?? '1.0',
    note: record.note ?? '',
    color: record.color || '#000000',
    appearsOnPayslip: record.appears_on_payslip || 'always',
    appearsOnEmployeeCostDashboard: Boolean(record.appears_on_employee_cost_dashboard),
    titleOnly: Boolean(record.title),
    bold: Boolean(record.bold),
    underline: Boolean(record.underline),
    italic: Boolean(record.italic),
    indented: Boolean(record.indented),
    spaceAbove: Boolean(record.space_above),
    inputName: record.input_name ?? '',
    inputUsageEmployee: Boolean(record.input_usage_employee),
    inputUsagePayslip: Boolean(record.input_usage_payslip),
    inputDefaultValue: record.input_default_value != null ? String(record.input_default_value) : '0',
    inputSelectedByDefault: Boolean(record.input_selected_by_default),
    inputSectionId: record.input_section != null ? String(record.input_section) : '',
    inputSuffix: record.input_suffix ?? '',
    displayInPdfExtraInfo: Boolean(record.display_in_pdf_extra_info),
    explanationTemplate: record.explanation_template ?? '',
    hideAmount: Boolean(record.hide_amount),
    userInstructions: record.user_instructions ?? '',
    roundOfComputation: record.round_of_computation != null ? String(record.round_of_computation) : '',
    notComputedInNet: Boolean(record.not_computed_in_net),
    splitMoveLines: Boolean(record.split_move_lines),
    employeeMoveLine: Boolean(record.employee_move_line),
    accountDebitId: record.account_debit != null ? String(record.account_debit) : '',
    accountCreditId: record.account_credit != null ? String(record.account_credit) : '',
    partnerId: record.partner_id != null ? String(record.partner_id) : '',
    active: Boolean(record.active ?? true),
    categoryIds: [],
    debitTagIds: [],
    creditTagIds: []
  }
}

// VI: Selection của Odoo 20 (đo live fields_get trên txu1) — format [value, nhãn tiếng Việt của txu1].
export const CONDITION_SELECT_OPTIONS = [
  { value: 'none', label: 'Luôn áp dụng (Always Present)' },
  { value: 'property_input', label: 'Giá trị đầu vào (Input Value)' },
  { value: 'domain', label: 'Miền (Domain)' },
  { value: 'python', label: 'Biểu thức Python' }
]

export const AMOUNT_SELECT_OPTIONS = [
  { value: 'percentage', label: 'Phần trăm (%)' },
  { value: 'property_input', label: 'Giá trị đầu vào (Input Value)' },
  { value: 'fix', label: 'Giá trị cố định' },
  { value: 'code', label: 'Mã Python' }
]

export const APPEARS_ON_PAYSLIP_OPTIONS = [
  { value: 'always', label: 'Luôn hiện (Always)' },
  { value: 'never', label: 'Không bao giờ hiện (Never)' },
  { value: 'non_zero', label: 'Nếu kết quả khác 0 (If Result is not zero)' }
]

export function optionLabel(options: { value: string; label: string }[], value?: string | null): string {
  if (!value) return '—'

  return options.find(option => option.value === value)?.label ?? value
}

// VI: Chuẩn hoá selection legacy của DTO BE cũ về từ vựng Odoo 20 khi nạp form (condition range -> domain).
// EN: Normalize legacy selections from the old BE DTO to the Odoo 20 vocabulary when loading the form.
export function normalizeConditionSelect(value?: string | null): string {
  if (value === 'range') return 'domain'

  return value || 'none'
}

export function normalizeAmountSelect(value?: string | null): string {
  return value || 'fix'
}

// VI: Danh sách biến/kết quả mẫu hiển thị cạnh ô nhập Python như form Odoo (chỉ đọc, không gửi đi).
// EN: Sample variables/output shown beside the Python editors like the Odoo form (read-only, never sent).
export const PYTHON_VARS_HELP =
  'Biến khả dụng: payslip, employee, version, company, result_rules, categories, worked_days, inputs. ' +
  'Đầu ra điều kiện: result (boolean). Đầu ra tính lương: result (số tiền gốc), result_rate (mặc định 100.0), ' +
  'result_qty (mặc định 1), result_name; tổng = result * result_rate / 100 * result_qty.'

export function formatCompactNumber(value: number | string | null | undefined): string {
  const num = Number(value)

  return Number.isFinite(num) ? num.toLocaleString('vi-VN', { maximumFractionDigits: 4 }) : '—'
}
