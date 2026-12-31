'use client'

import { useParams } from 'next/navigation'

import NhomQuyTacDetail from '@/views/demo/nhomquytac/NhomQuyTacDetail'

// VI: KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như các trang báo cáo).
// EN: Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (as on the report pages).
const NhomQuyTacLuongDetailPage = () => {
  const params = useParams()
  const id = String(params.id ?? '')

  return <NhomQuyTacDetail categoryId={id} />
}

export default NhomQuyTacLuongDetailPage
