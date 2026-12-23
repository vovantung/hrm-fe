'use client'

// React Imports
import { Suspense } from 'react'

import DoiSoat from '@/views/demo/doisoat/DoiSoat'

// VI: KHÔNG bọc Card ở route này: Card gốc trong view phải là con trực tiếp của <main>
//     để class contentHeightFixed kích hoạt cơ chế khóa chiều cao của layout (như các trang danh sách).
//     Suspense chỉ để useSearchParams (chế độ lọc-theo-phiếu) hợp lệ khi prerender — không sinh thẻ DOM nào.
// EN: Do NOT wrap in a Card here: the view's root Card must be a direct child of <main>
//     so contentHeightFixed triggers the layout height lock (as on the list pages). Suspense only makes
//     useSearchParams (payslip-filtered mode) valid during prerender — it renders no DOM element.
const DoiSoatPage = () => {
  return (
    <Suspense fallback={null}>
      <DoiSoat />
    </Suspense>
  )
}

export default DoiSoatPage
