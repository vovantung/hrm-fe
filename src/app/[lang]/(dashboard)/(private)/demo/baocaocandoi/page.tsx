'use client'

import BaoCaoCanDoi from '@/views/demo/baocaocandoi/BaoCaoCanDoi'

// VI: KHÔNG bọc Card ở route này: ở dạng A4, Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như trang Kanban).
// EN: Do NOT wrap in a Card here: in A4 mode the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (as on the Kanban page).
const BaoCaoCanDoiPage = () => {
  return <BaoCaoCanDoi />
}

export default BaoCaoCanDoiPage
