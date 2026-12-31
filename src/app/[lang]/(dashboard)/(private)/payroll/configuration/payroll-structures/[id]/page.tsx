'use client'

import { useParams } from 'next/navigation'

import CauTrucLuongDetail from '@/views/demo/cautrucluong/CauTrucLuongDetail'

// VI: KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như các trang báo cáo).
// EN: Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (as on the report pages).
const CauTrucLuongDetailPage = () => {
  const params = useParams()
  const id = String(params.id ?? '')

  return <CauTrucLuongDetail structureId={id} />
}

export default CauTrucLuongDetailPage
