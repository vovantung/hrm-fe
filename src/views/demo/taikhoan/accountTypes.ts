// VI: Các loại tài khoản (account.account.account_type) của Odoo 20 — đo live bằng fields_get ngày 2026-12-14,
//     dịch sang tiếng Việt cho danh sách và form chi tiết dùng chung. Giá trị legacy (asset/liability/asset_bank)
//     vẫn hiển thị nhãn riêng để các dòng cũ không bị mất loại khi mở chi tiết.
// EN: Account types (account.account.account_type) of Odoo 20 — measured live via fields_get on 2026-12-14,
//     translated to Vietnamese for the list and detail form to share. Legacy values (asset/liability/asset_bank)
//     keep their own labels so old rows do not lose their type in the detail form.
import type { UiLocale } from '@/utils/uiText'

export type AccountTypeOptionType = {
  value: string
  label: string
}

export const ACCOUNT_TYPE_OPTIONS = (locale: UiLocale): AccountTypeOptionType[] =>
  ({
    vi: [
      { value: 'asset_receivable', label: 'Phải thu khách hàng' },
      { value: 'asset_cash', label: 'Tiền và ngân hàng' },
      { value: 'asset_current', label: 'Tài sản ngắn hạn' },
      { value: 'asset_non_current', label: 'Tài sản dài hạn' },
      { value: 'asset_prepayments', label: 'Chi phí trả trước' },
      { value: 'asset_fixed', label: 'Tài sản cố định' },
      { value: 'liability_payable', label: 'Phải trả người bán' },
      { value: 'liability_credit_card', label: 'Thẻ tín dụng' },
      { value: 'liability_current', label: 'Nợ ngắn hạn' },
      { value: 'liability_non_current', label: 'Nợ dài hạn' },
      { value: 'equity', label: 'Vốn chủ sở hữu' },
      { value: 'equity_unaffected', label: 'Lợi nhuận năm nay' },
      { value: 'equity_retained', label: 'Lợi nhuận để lại' },
      { value: 'income', label: 'Doanh thu' },
      { value: 'income_other', label: 'Thu nhập khác' },
      { value: 'expense', label: 'Chi phí hoạt động' },
      { value: 'expense_other', label: 'Chi phí khác' },
      { value: 'expense_depreciation', label: 'Khấu hao' },
      { value: 'expense_direct_cost', label: 'Giá vốn hàng bán' },
      { value: 'off_balance', label: 'Ngoài bảng cân đối' }
    ],
    en: [
      { value: 'asset_receivable', label: 'Accounts receivable' },
      { value: 'asset_cash', label: 'Cash and bank' },
      { value: 'asset_current', label: 'Current assets' },
      { value: 'asset_non_current', label: 'Non-current assets' },
      { value: 'asset_prepayments', label: 'Prepaid expenses' },
      { value: 'asset_fixed', label: 'Fixed assets' },
      { value: 'liability_payable', label: 'Accounts payable' },
      { value: 'liability_credit_card', label: 'Credit card' },
      { value: 'liability_current', label: 'Current liabilities' },
      { value: 'liability_non_current', label: 'Non-current liabilities' },
      { value: 'equity', label: 'Equity' },
      { value: 'equity_unaffected', label: 'Current year earnings' },
      { value: 'equity_retained', label: 'Retained earnings' },
      { value: 'income', label: 'Income' },
      { value: 'income_other', label: 'Other income' },
      { value: 'expense', label: 'Operating expenses' },
      { value: 'expense_other', label: 'Other expenses' },
      { value: 'expense_depreciation', label: 'Depreciation' },
      { value: 'expense_direct_cost', label: 'Cost of goods sold' },
      { value: 'off_balance', label: 'Off-balance sheet' }
    ],
    fr: [
      { value: 'asset_receivable', label: 'Créances clients' },
      { value: 'asset_cash', label: 'Trésorerie et banque' },
      { value: 'asset_current', label: 'Actifs à court terme' },
      { value: 'asset_non_current', label: 'Actifs à long terme' },
      { value: 'asset_prepayments', label: "Charges payées d'avance" },
      { value: 'asset_fixed', label: 'Immobilisations' },
      { value: 'liability_payable', label: 'Dettes fournisseurs' },
      { value: 'liability_credit_card', label: 'Carte de crédit' },
      { value: 'liability_current', label: 'Passifs à court terme' },
      { value: 'liability_non_current', label: 'Passifs à long terme' },
      { value: 'equity', label: 'Capitaux propres' },
      { value: 'equity_unaffected', label: "Résultat de l'exercice en cours" },
      { value: 'equity_retained', label: 'Bénéfices non distribués' },
      { value: 'income', label: 'Revenus' },
      { value: 'income_other', label: 'Autres revenus' },
      { value: 'expense', label: "Charges d'exploitation" },
      { value: 'expense_other', label: 'Autres charges' },
      { value: 'expense_depreciation', label: 'Amortissement' },
      { value: 'expense_direct_cost', label: 'Coût des marchandises vendues' },
      { value: 'off_balance', label: 'Hors bilan' }
    ],
    ar: [
      { value: 'asset_receivable', label: 'حسابات مدينة' },
      { value: 'asset_cash', label: 'النقد والبنك' },
      { value: 'asset_current', label: 'الأصول المتداولة' },
      { value: 'asset_non_current', label: 'الأصول غير المتداولة' },
      { value: 'asset_prepayments', label: 'المصروفات المدفوعة مقدماً' },
      { value: 'asset_fixed', label: 'الأصول الثابتة' },
      { value: 'liability_payable', label: 'حسابات دائنة' },
      { value: 'liability_credit_card', label: 'بطاقة ائتمان' },
      { value: 'liability_current', label: 'الالتزامات المتداولة' },
      { value: 'liability_non_current', label: 'الالتزامات غير المتداولة' },
      { value: 'equity', label: 'حقوق الملكية' },
      { value: 'equity_unaffected', label: 'أرباح السنة الحالية' },
      { value: 'equity_retained', label: 'الأرباح المحتجزة' },
      { value: 'income', label: 'الدخل' },
      { value: 'income_other', label: 'دخل آخر' },
      { value: 'expense', label: 'مصروفات التشغيل' },
      { value: 'expense_other', label: 'مصروفات أخرى' },
      { value: 'expense_depreciation', label: 'الإهلاك' },
      { value: 'expense_direct_cost', label: 'تكلفة البضاعة المباعة' },
      { value: 'off_balance', label: 'خارج الميزانية العمومية' }
    ]
  }[locale])

const LEGACY_ACCOUNT_TYPE_LABELS: Record<UiLocale, Record<string, string>> = {
  vi: {
    asset: 'Tài sản (cũ)',
    liability: 'Nợ phải trả (cũ)',
    asset_bank: 'Ngân hàng (cũ)'
  },
  en: {
    asset: 'Asset (legacy)',
    liability: 'Liability (legacy)',
    asset_bank: 'Bank (legacy)'
  },
  fr: {
    asset: 'Actif (ancien)',
    liability: 'Passif (ancien)',
    asset_bank: 'Banque (ancien)'
  },
  ar: {
    asset: 'أصل (قديم)',
    liability: 'التزام (قديم)',
    asset_bank: 'بنك (قديم)'
  }
}

const ACCOUNT_TYPE_LABELS = (locale: UiLocale): Record<string, string> => ({
  ...Object.fromEntries(ACCOUNT_TYPE_OPTIONS(locale).map(option => [option.value, option.label])),

  // VI: Giá trị legacy BE vẫn chấp nhận khi lưu — giữ nhãn hiển thị để dòng cũ không rơi về mã thô.
  // EN: Legacy values the BE still accepts on save — kept so old rows do not fall back to the raw code.
  ...LEGACY_ACCOUNT_TYPE_LABELS[locale]
})

// VI: Nhãn tiếng Việt của một loại tài khoản; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Vietnamese label of an account type; unknown values show verbatim so nothing is hidden.
export function accountTypeLabel(locale: UiLocale, value?: string | null): string {
  if (!value) return '—'

  return ACCOUNT_TYPE_LABELS(locale)[value] ?? value
}
