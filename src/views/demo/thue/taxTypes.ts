// VI: Các giá trị phân loại của thuế (account.tax) mà BE chấp nhận khi lưu — đo từ saveTax phía Java và dữ liệu
//     thật trong DB. amount_type: percent/fixed/division/group; type_tax_use: sale/purchase/none;
//     tax_exigibility: on_invoice/on_payment. Nhãn tiếng Việt dùng chung cho danh sách và form chi tiết.
// EN: Tax classification values (account.tax) accepted by the BE on save — measured from the Java saveTax and
//     the live DB. amount_type: percent/fixed/division/group; type_tax_use: sale/purchase/none;
//     tax_exigibility: on_invoice/on_payment. Vietnamese labels shared by the list and the detail form.
import type { UiLocale } from '@/utils/uiText'

export type TaxOptionType = {
  value: string
  label: string
}

export const TAX_AMOUNT_TYPE_OPTIONS = (locale: UiLocale): TaxOptionType[] =>
  ({
    vi: [
      { value: 'percent', label: 'Theo phần trăm (%)' },
      { value: 'fixed', label: 'Số tiền cố định' },
      { value: 'division', label: 'Theo tỷ lệ chia' },
      { value: 'group', label: 'Nhóm thuế' }
    ],
    en: [
      { value: 'percent', label: 'Percentage (%)' },
      { value: 'fixed', label: 'Fixed amount' },
      { value: 'division', label: 'By division ratio' },
      { value: 'group', label: 'Tax group' }
    ],
    fr: [
      { value: 'percent', label: 'Pourcentage (%)' },
      { value: 'fixed', label: 'Montant fixe' },
      { value: 'division', label: 'Selon le taux de répartition' },
      { value: 'group', label: 'Groupe de taxes' }
    ],
    ar: [
      { value: 'percent', label: 'نسبة مئوية (%)' },
      { value: 'fixed', label: 'مبلغ ثابت' },
      { value: 'division', label: 'حسب نسبة القسمة' },
      { value: 'group', label: 'مجموعة ضريبية' }
    ]
  }[locale])

export const TAX_USE_OPTIONS = (locale: UiLocale): TaxOptionType[] =>
  ({
    vi: [
      { value: 'sale', label: 'Bán hàng' },
      { value: 'purchase', label: 'Mua hàng' },
      { value: 'none', label: 'Không áp dụng' }
    ],
    en: [
      { value: 'sale', label: 'Sales' },
      { value: 'purchase', label: 'Purchases' },
      { value: 'none', label: 'Not applicable' }
    ],
    fr: [
      { value: 'sale', label: 'Ventes' },
      { value: 'purchase', label: 'Achats' },
      { value: 'none', label: 'Non applicable' }
    ],
    ar: [
      { value: 'sale', label: 'مبيعات' },
      { value: 'purchase', label: 'مشتريات' },
      { value: 'none', label: 'لا ينطبق' }
    ]
  }[locale])

export const TAX_EXIGIBILITY_OPTIONS = (locale: UiLocale): TaxOptionType[] =>
  ({
    vi: [
      { value: 'on_invoice', label: 'Khi xuất hóa đơn' },
      { value: 'on_payment', label: 'Khi thanh toán' }
    ],
    en: [
      { value: 'on_invoice', label: 'On invoice' },
      { value: 'on_payment', label: 'On payment' }
    ],
    fr: [
      { value: 'on_invoice', label: 'À la facturation' },
      { value: 'on_payment', label: 'Au paiement' }
    ],
    ar: [
      { value: 'on_invoice', label: 'عند إصدار الفاتورة' },
      { value: 'on_payment', label: 'عند الدفع' }
    ]
  }[locale])

const AMOUNT_TYPE_LABELS = (locale: UiLocale): Record<string, string> =>
  Object.fromEntries(TAX_AMOUNT_TYPE_OPTIONS(locale).map(option => [option.value, option.label]))

const TAX_USE_LABELS = (locale: UiLocale): Record<string, string> =>
  Object.fromEntries(TAX_USE_OPTIONS(locale).map(option => [option.value, option.label]))

const TAX_EXIGIBILITY_LABELS = (locale: UiLocale): Record<string, string> =>
  Object.fromEntries(TAX_EXIGIBILITY_OPTIONS(locale).map(option => [option.value, option.label]))

// VI: Nhãn của một giá trị phân loại; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Label of a classification value; unknown values show verbatim so nothing is hidden.
export function taxAmountTypeLabel(locale: UiLocale, value?: string | null): string {
  if (!value) return '—'

  return AMOUNT_TYPE_LABELS(locale)[value] ?? value
}

export function taxUseLabel(locale: UiLocale, value?: string | null): string {
  if (!value) return '—'

  return TAX_USE_LABELS(locale)[value] ?? value
}

export function taxExigibilityLabel(locale: UiLocale, value?: string | null): string {
  if (!value) return '—'

  return TAX_EXIGIBILITY_LABELS(locale)[value] ?? value
}

// VI: Giá trị thuế hiển thị theo loại: percent/division kèm dấu %, fixed là số tiền nguyên, group không có giá trị riêng.
// EN: Tax amount shown per type: percent/division carry a % suffix, fixed is a plain amount, group has no own amount.
export function formatTaxAmount(amount?: number | null, amountType?: string | null): string {
  if (amount == null) return '—'
  if (amountType === 'group') return '—'
  if (amountType === 'percent' || amountType === 'division') return `${amount}%`

  return String(amount)
}
