// VI: Các loại sản phẩm (product.product.type) mà BE chấp nhận khi lưu (saveProduct) — product/consu/service,
//     dịch sang tiếng Việt cho danh sách và form chi tiết dùng chung.
// EN: Product types (product.product.type) accepted by the BE on save (saveProduct) — product/consu/service,
//     translated to Vietnamese for the list and detail form to share.
import type { UiLocale } from '@/utils/uiText'

export type ProductTypeOptionType = {
  value: string
  label: string
}

const PRODUCT_TYPE_LABELS: Record<UiLocale, Record<string, string>> = {
  vi: { product: 'Hàng hóa lưu kho', consu: 'Hàng tiêu hao', service: 'Dịch vụ' },
  en: { product: 'Stockable product', consu: 'Consumable product', service: 'Service' },
  fr: { product: 'Produit stockable', consu: 'Produit consommable', service: 'Service' },
  ar: { product: 'منتج قابل للتخزين', consu: 'منتج مستهلك', service: 'خدمة' }
}

export const PRODUCT_TYPE_OPTIONS = (locale: UiLocale): ProductTypeOptionType[] =>
  Object.entries(PRODUCT_TYPE_LABELS[locale]).map(([value, label]) => ({ value, label }))

// VI: Nhãn tiếng Việt của một loại sản phẩm; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Vietnamese label of a product type; unknown values show verbatim so nothing is hidden.
export function productTypeLabel(locale: UiLocale, value?: string | null): string {
  if (!value) return '—'

  return PRODUCT_TYPE_LABELS[locale][value] ?? value
}
