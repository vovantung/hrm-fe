// VI: Các giá trị phân loại của thuế (account.tax) mà BE chấp nhận khi lưu — đo từ saveTax phía Java và dữ liệu
//     thật trong DB. amount_type: percent/fixed/division/group; type_tax_use: sale/purchase/none;
//     tax_exigibility: on_invoice/on_payment. Nhãn tiếng Việt dùng chung cho danh sách và form chi tiết.
// EN: Tax classification values (account.tax) accepted by the BE on save — measured from the Java saveTax and
//     the live DB. amount_type: percent/fixed/division/group; type_tax_use: sale/purchase/none;
//     tax_exigibility: on_invoice/on_payment. Vietnamese labels shared by the list and the detail form.
export type TaxOptionType = {
  value: string
  label: string
}

export const TAX_AMOUNT_TYPE_OPTIONS: TaxOptionType[] = [
  { value: 'percent', label: 'Theo phần trăm (%)' },
  { value: 'fixed', label: 'Số tiền cố định' },
  { value: 'division', label: 'Theo tỷ lệ chia (division)' },
  { value: 'group', label: 'Nhóm thuế (group)' }
]

export const TAX_USE_OPTIONS: TaxOptionType[] = [
  { value: 'sale', label: 'Bán hàng' },
  { value: 'purchase', label: 'Mua hàng' },
  { value: 'none', label: 'Không áp dụng' }
]

export const TAX_EXIGIBILITY_OPTIONS: TaxOptionType[] = [
  { value: 'on_invoice', label: 'Khi xuất hóa đơn' },
  { value: 'on_payment', label: 'Khi thanh toán' }
]

const AMOUNT_TYPE_LABELS: Record<string, string> = Object.fromEntries(
  TAX_AMOUNT_TYPE_OPTIONS.map(option => [option.value, option.label])
)

const TAX_USE_LABELS: Record<string, string> = Object.fromEntries(
  TAX_USE_OPTIONS.map(option => [option.value, option.label])
)

const TAX_EXIGIBILITY_LABELS: Record<string, string> = Object.fromEntries(
  TAX_EXIGIBILITY_OPTIONS.map(option => [option.value, option.label])
)

// VI: Nhãn của một giá trị phân loại; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Label of a classification value; unknown values show verbatim so nothing is hidden.
export function taxAmountTypeLabel(value?: string | null): string {
  if (!value) return '—'

  return AMOUNT_TYPE_LABELS[value] ?? value
}

export function taxUseLabel(value?: string | null): string {
  if (!value) return '—'

  return TAX_USE_LABELS[value] ?? value
}

export function taxExigibilityLabel(value?: string | null): string {
  if (!value) return '—'

  return TAX_EXIGIBILITY_LABELS[value] ?? value
}

// VI: Giá trị thuế hiển thị theo loại: percent/division kèm dấu %, fixed là số tiền nguyên, group không có giá trị riêng.
// EN: Tax amount shown per type: percent/division carry a % suffix, fixed is a plain amount, group has no own amount.
export function formatTaxAmount(amount?: number | null, amountType?: string | null): string {
  if (amount == null) return '—'
  if (amountType === 'group') return '—'
  if (amountType === 'percent' || amountType === 'division') return `${amount}%`

  return String(amount)
}
