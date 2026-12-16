// VI: Kiểu dữ liệu phiếu lương từ ERP Java (GET /hrm/hr/payslips/search và GET /hrm/hr/payslips/{id}).
// EN: Payslip data types from the Java ERP (GET /hrm/hr/payslips/search and GET /hrm/hr/payslips/{id}).

export type PayslipSummaryType = {
  id: number
  name?: string | null
  employeeId?: number | null
  employeeName?: string | null
  companyId?: number | null
  dateFrom?: string | null
  dateTo?: string | null
  state?: string | null
  structId?: number | null
  structName?: string | null
  basicWage?: number | null
  grossWage?: number | null
  netWage?: number | null
  sumWorkedDays?: number | null
  sumWorkedHours?: number | null
  sumWorkedPaidDays?: number | null
  versionId?: number | null
  accountingDate?: string | null
  journalId?: number | null
  moveId?: number | null
  currencyId?: number | null
  payslipRunId?: number | null
}

export type PayslipWorkedDayType = {
  id: number
  code?: string | null
  name?: string | null
  workEntryTypeId?: number | null
  numberOfDays?: number | null
  numberOfHours?: number | null
  amount?: number | null
  isPaid?: boolean | null
  sequence?: number | null
  dateFrom?: string | null
  periodStartDate?: string | null
  periodEndDate?: string | null
}

export type PayslipInputType = {
  id: number
  code?: string | null
  name?: string | null
  amount?: number | null
  sequence?: number | null
}

export type PayslipLineType = {
  id: number
  code?: string | null
  name?: string | null
  sequence?: number | null
  amount?: number | null
  quantity?: number | null
  rate?: number | null
  total?: number | null
  salaryRuleId?: number | null
}

export type PayslipDetailType = {
  payslip?: PayslipSummaryType | null
  workedDays?: PayslipWorkedDayType[]
  inputs?: PayslipInputType[]
  lines?: PayslipLineType[]
}

// VI: Định dạng tiền VND không số lẻ như các cột monetary trên list view Odoo.
// EN: VND money formatting without decimals, like the monetary columns on the Odoo list view.
export function formatMoney(value?: number | null): string {
  if (value == null) return '—'

  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(value)
}

export function formatNumber(value?: number | null): string {
  if (value == null) return '—'

  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(value)
}

// VI: Ngày ISO (yyyy-MM-dd...) hiển thị dd/MM/yyyy.
// EN: ISO dates (yyyy-MM-dd...) displayed as dd/MM/yyyy.
export function formatDate(value?: string | null): string {
  if (!value) return '—'

  const dateOnly = value.slice(0, 10)
  const parts = dateOnly.split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : value
}

// VI: Nhãn chip trạng thái phiếu lương hiển thị NGUYÊN VĂN giá trị state trong DB (vd "draft", "validated", "paid")
//     theo yêu cầu hiển thị đúng dữ liệu thật — chỉ màu chip được suy từ state.
// EN: Payslip state chip labels display the RAW state value from the DB (e.g. "draft", "validated", "paid")
//     as requested — only the chip color is derived from the state.
export function payslipStateMeta(state?: string | null): { label: string; color: 'default' | 'success' | 'primary' | 'error' | 'warning' } {
  switch ((state ?? '').toLowerCase()) {
    case 'validated':
      return { label: state as string, color: 'success' }
    case 'paid':
      return { label: state as string, color: 'primary' }
    case 'done':
      return { label: state as string, color: 'success' }
    case 'cancel':
    case 'cancelled':
      return { label: state as string, color: 'error' }
    case 'verify':
      return { label: state as string, color: 'warning' }
    case 'draft':
    default:
      return { label: state ? state : 'draft', color: 'default' }
  }
}
