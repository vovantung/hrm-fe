'use client'

import { useParams } from 'next/navigation'

import ButToanDetail from '@/views/demo/buttoan/ButToanDetail'

// VI: Chi tiết hoá đơn bán hàng dùng ĐÚNG trang chi tiết Bút toán của chứng từ INV đó (cùng nguồn dữ liệu
//     account.move out_invoice) — chỉ khác đường dẫn gốc để quay lại danh sách hoá đơn bán hàng.
//     KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>.
// EN: The customer-invoice detail IS the exact Journal detail of that INV document (same account.move
//     out_invoice data source) — only the base path differs so Back returns to the customer-invoices list.
//     Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>.
const HoaDonBanHangDetailPage = () => {
  const params = useParams()
  const id = String(params.id ?? '')

  return <ButToanDetail entryId={id} />
}

export default HoaDonBanHangDetailPage
