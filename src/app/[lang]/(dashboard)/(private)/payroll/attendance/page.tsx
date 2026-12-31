'use client'

// React Imports
import { Suspense } from 'react'

import BangChamCong from '@/views/demo/chamcong/BangChamCong'

// VI: KHÔNG bọc Card ở route này: ở dạng A4, Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như trang Kanban).
//     Suspense chỉ để useSearchParams (chế độ lọc-theo-phiếu) hợp lệ khi prerender — không sinh thẻ DOM nào.
// EN: Do NOT wrap in a Card here: in A4 mode the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (like the Kanban page). Suspense only makes
//     useSearchParams (payslip-filtered mode) valid during prerender — it renders no DOM element.
const BangChamCongPage = () => {
  return (
    <Suspense fallback={null}>
      <BangChamCong />
    </Suspense>
  )
}

export default BangChamCongPage
