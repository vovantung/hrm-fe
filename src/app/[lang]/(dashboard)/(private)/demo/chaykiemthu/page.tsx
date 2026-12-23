'use client'

import ChayKiemThu from '@/views/demo/chaykiemthu/ChayKiemThu'

// VI: KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như các trang danh sách).
// EN: Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (as on the list pages).
const ChayKiemThuPage = () => {
  return <ChayKiemThu />
}

export default ChayKiemThuPage
