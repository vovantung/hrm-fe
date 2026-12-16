// VI: Các loại tài khoản (account.account.account_type) của Odoo 20 — đo live bằng fields_get ngày 2026-12-14,
//     dịch sang tiếng Việt cho danh sách và form chi tiết dùng chung. Giá trị legacy (asset/liability/asset_bank)
//     vẫn hiển thị nhãn riêng để các dòng cũ không bị mất loại khi mở chi tiết.
// EN: Account types (account.account.account_type) of Odoo 20 — measured live via fields_get on 2026-12-14,
//     translated to Vietnamese for the list and detail form to share. Legacy values (asset/liability/asset_bank)
//     keep their own labels so old rows do not lose their type in the detail form.
export type AccountTypeOptionType = {
  value: string
  label: string
}

export const ACCOUNT_TYPE_OPTIONS: AccountTypeOptionType[] = [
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
]

const ACCOUNT_TYPE_LABELS: Record<string, string> = {
  ...Object.fromEntries(ACCOUNT_TYPE_OPTIONS.map(option => [option.value, option.label])),

  // VI: Giá trị legacy BE vẫn chấp nhận khi lưu — giữ nhãn hiển thị để dòng cũ không rơi về mã thô.
  // EN: Legacy values the BE still accepts on save — kept so old rows do not fall back to the raw code.
  asset: 'Tài sản (cũ)',
  liability: 'Nợ phải trả (cũ)',
  asset_bank: 'Ngân hàng (cũ)'
}

// VI: Nhãn tiếng Việt của một loại tài khoản; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Vietnamese label of an account type; unknown values show verbatim so nothing is hidden.
export function accountTypeLabel(value?: string | null): string {
  if (!value) return '—'

  return ACCOUNT_TYPE_LABELS[value] ?? value
}
