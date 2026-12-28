// VI: Kiểu dữ liệu phiếu lương từ ERP Java (GET /hrm/hr/payslips/search và GET /hrm/hr/payslips/{id}).
// EN: Payslip data types from the Java ERP (GET /hrm/hr/payslips/search and GET /hrm/hr/payslips/{id}).

import type { UiLocale } from '@/utils/uiText'

export type PayslipSummaryType = {
  id: number
  name?: string | null
  employeeId?: number | null
  employeeName?: string | null
  companyId?: number | null
  dateFrom?: string | null
  dateTo?: string | null
  state?: string | null

  // VI: Ngày trả lương (hr_payslip.paid_date của Odoo 20) — chỉ có khi state = paid, BE đã trả sẵn trong summary.
  // EN: Paid date (Odoo 20 hr_payslip.paid_date) — present only when state = paid, already returned by the BE summary.
  paidDate?: string | null

  // VI: Trạng thái thanh toán của phiếu suy tại thời điểm đọc ở BE (2026-12-21): đã trả/còn phải trả qua
  //     các chứng từ thanh toán lương đối soát dòng 334* và nhãn not_paid/partial/paid hiển thị tại phần
  //     phiếu lương (khác hoá đơn hiện ở bút toán). BE cũ chưa restart không trả các trường này (null).
  // EN: Payment status of the payslip derived at read time by the BE (2026-12-21): paid/still-payable
  //     amounts through payroll payments reconciled against the 334* lines plus a not_paid/partial/paid
  //     label shown on the payslip itself (unlike invoices, whose payment state sits on the journal entry).
  //     An older BE returns none of these (null).
  amountPaid?: number | string | null
  amountRemaining?: number | string | null
  paymentStatus?: string | null

  // VI: Cấu trúc lương của phiếu do BE xác định: ưu tiên cấu trúc của chính phiếu còn tồn tại,
  //     phiếu cũ trỏ tới cấu trúc đã bị xoá (vd struct_id=3) thì rơi xuống cấu trúc gắn TRỰC TIẾP
  //     trên nhân viên (hr_employee.structure_id) — hiện không còn resolve qua loại cấu trúc
  //     (hr_payroll_structure_type.default_struct_id) như trước. FE chỉ hiển thị giá trị BE trả về.
  // EN: The payslip's payroll structure as resolved by the BE: the payslip's own structure when it
  //     still exists; legacy payslips pointing at a deleted structure (e.g. struct_id=3) fall back
  //     to the structure attached DIRECTLY to the employee (hr_employee.structure_id) — structure
  //     types (hr_payroll_structure_type.default_struct_id) are no longer used for this resolution.
  //     The FE only displays the value returned by the BE.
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

// VI: Nhãn trạng thái thanh toán của phiếu lương từ paymentStatus BE trả (not_paid/partial/paid — cùng từ
//     điển payment_state của hoá đơn, nhưng hiển thị ở phần phiếu lương). Giá trị lạ hiện nguyên văn;
//     thiếu trường (BE cũ) hiện "—".
// EN: Payslip payment-status labels from the BE's paymentStatus (not_paid/partial/paid — the same vocabulary
//     as an invoice's payment_state, but shown on the payslip itself). Unknown values render verbatim;
//     a missing field (older BE) renders "—".
const PAYSLIP_PAYMENT_STATUS_LABELS: Record<UiLocale, Record<string, string>> = {
  vi: { not_paid: 'Chưa trả', partial: 'Trả một phần', paid: 'Đã trả' },
  en: { not_paid: 'Not paid', partial: 'Partially paid', paid: 'Paid' },
  fr: { not_paid: 'Non payé', partial: 'Partiellement payé', paid: 'Payé' },
  ar: { not_paid: 'غير مدفوع', partial: 'مدفوع جزئيًا', paid: 'مدفوع' }
}

export function payslipPaymentStatusLabel(locale: UiLocale, status?: string | null): string {
  return PAYSLIP_PAYMENT_STATUS_LABELS[locale][(status ?? '').toLowerCase()] ?? status ?? '—'
}

// VI: Định dạng tiền VND không số lẻ như các cột monetary trên list view Odoo.
// EN: VND money formatting without decimals, like the monetary columns on the Odoo list view.
export function formatMoney(locale: UiLocale, value?: number | string | null): string {
  if (value == null) return '—'

  return new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 0 }).format(Number(value))
}

export function formatNumber(locale: UiLocale, value?: number | null): string {
  if (value == null) return '—'

  return new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 2 }).format(value)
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
