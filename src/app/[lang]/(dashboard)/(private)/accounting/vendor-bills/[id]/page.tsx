'use client'

import { useParams } from 'next/navigation'

import ButToanDetail from '@/views/demo/buttoan/ButToanDetail'

// VI: Chi tiết hoá đơn mua hàng dùng ĐÚNG trang chi tiết Bút toán của chứng từ BILL đó (cùng nguồn dữ liệu
//     account.move in_invoice) — chỉ khác đường dẫn gốc để quay lại danh sách hoá đơn mua hàng.
//     KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>.
// EN: The vendor-bill detail IS the exact Journal detail of that BILL document (same account.move
//     in_invoice data source) — only the base path differs so Back returns to the vendor-bills list.
//     Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>.
const HoaDonMuaHangDetailPage = () => {
  const params = useParams()
  const id = String(params.id ?? '')

  return <ButToanDetail entryId={id} />
}

export default HoaDonMuaHangDetailPage
