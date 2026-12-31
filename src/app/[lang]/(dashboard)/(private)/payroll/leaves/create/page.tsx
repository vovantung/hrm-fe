'use client'

import NghiPhepDetail from '@/views/demo/nghiphep/NghiPhepDetail'

// VI: KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như các trang báo cáo).
// EN: Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (as on the report pages).
const NghiPhepCreatePage = () => {
  return <NghiPhepDetail />
}

export default NghiPhepCreatePage
