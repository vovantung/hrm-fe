// VI: Các loại sản phẩm (product.product.type) mà BE chấp nhận khi lưu (saveProduct) — product/consu/service,
//     dịch sang tiếng Việt cho danh sách và form chi tiết dùng chung.
// EN: Product types (product.product.type) accepted by the BE on save (saveProduct) — product/consu/service,
//     translated to Vietnamese for the list and detail form to share.
export type ProductTypeOptionType = {
  value: string
  label: string
}

export const PRODUCT_TYPE_OPTIONS: ProductTypeOptionType[] = [
  { value: 'product', label: 'Hàng hóa lưu kho' },
  { value: 'consu', label: 'Hàng tiêu hao' },
  { value: 'service', label: 'Dịch vụ' }
]

const PRODUCT_TYPE_LABELS: Record<string, string> = Object.fromEntries(
  PRODUCT_TYPE_OPTIONS.map(option => [option.value, option.label])
)

// VI: Nhãn tiếng Việt của một loại sản phẩm; giá trị lạ thì hiện nguyên mã để không giấu thông tin.
// EN: Vietnamese label of a product type; unknown values show verbatim so nothing is hidden.
export function productTypeLabel(value?: string | null): string {
  if (!value) return '—'

  return PRODUCT_TYPE_LABELS[value] ?? value
}
