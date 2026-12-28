// VI: Các loại sổ nhật ký (account.journal.type) của Odoo 20 — sale/purchase/cash/bank/credit/general,
//     dịch sang tiếng Việt cho danh sách và form chi tiết dùng chung (BE chỉ chấp nhận đúng các giá trị này).
// EN: Journal types (account.journal.type) of Odoo 20 — sale/purchase/cash/bank/credit/general, translated
//     to Vietnamese for the list and detail form to share (the BE accepts exactly these values).
import type { UiLocale } from '@/utils/uiText'

export type JournalTypeOptionType = {
  value: string
  label: string
}

export const JOURNAL_TYPE_OPTIONS = (locale: UiLocale): JournalTypeOptionType[] =>
  ({
    vi: [
      { value: 'sale', label: 'Bán hàng' },
      { value: 'purchase', label: 'Mua hàng' },
      { value: 'cash', label: 'Tiền mặt' },
      { value: 'bank', label: 'Ngân hàng' },
      { value: 'credit', label: 'Thẻ tín dụng' },
      { value: 'general', label: 'Nhật ký chung' }
    ],
    en: [
      { value: 'sale', label: 'Sales' },
      { value: 'purchase', label: 'Purchases' },
      { value: 'cash', label: 'Cash' },
      { value: 'bank', label: 'Bank' },
      { value: 'credit', label: 'Credit card' },
      { value: 'general', label: 'General journal' }
    ],
    fr: [
      { value: 'sale', label: 'Ventes' },
      { value: 'purchase', label: 'Achats' },
      { value: 'cash', label: 'Espèces' },
      { value: 'bank', label: 'Banque' },
      { value: 'credit', label: 'Carte de crédit' },
      { value: 'general', label: 'Journal général' }
    ],
    ar: [
      { value: 'sale', label: 'مبيعات' },
      { value: 'purchase', label: 'مشتريات' },
      { value: 'cash', label: 'نقداً' },
      { value: 'bank', label: 'بنك' },
      { value: 'credit', label: 'بطاقة ائتمان' },
      { value: 'general', label: 'دفتر اليومية العام' }
    ]
  }[locale])

const JOURNAL_TYPE_LABELS = (locale: UiLocale): Record<string, string> =>
  Object.fromEntries(JOURNAL_TYPE_OPTIONS(locale).map(option => [option.value, option.label]))

// VI: Nhãn tiếng Việt của một loại nhật ký; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Vietnamese label of a journal type; unknown values show verbatim so nothing is hidden.
export function journalTypeLabel(locale: UiLocale, value?: string | null): string {
  if (!value) return '—'

  return JOURNAL_TYPE_LABELS(locale)[value] ?? value
}
