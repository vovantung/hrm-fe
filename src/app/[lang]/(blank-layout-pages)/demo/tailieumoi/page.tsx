// Next Imports
import type { Metadata } from 'next'

// Component Imports
import TaiLieuMoi from '@/views/demo/tailieumoi/TaiLieuMoi'

export const metadata: Metadata = {
  title: 'Tài liệu mới',
  description: 'Trang tài liệu mới (bản sao cấu trúc) của hệ thống hoạch định nguồn lực doanh nghiệp (ERP) Txuq'
}

// VI: Trang tài liệu mới nằm trong (blank-layout-pages) — dùng BlankLayout trống của template, KHÔNG dùng
//     layout dashboard chung của ứng dụng (không sidebar/topbar/footer của app), giống hệt trang
//     /demo/tailieu cũ. Trang tự mang header tài liệu riêng kiểu Odoo docs ngay trong view (TaiLieuMoi.tsx).
// EN: The new documentation page lives in (blank-layout-pages) — it uses the template's empty BlankLayout,
//     NOT the shared application dashboard layout (no app sidebar/topbar/footer), exactly like the old
//     /demo/tailieu page. The page carries its own Odoo-docs-style header inside the view (TaiLieuMoi.tsx).
const TaiLieuMoiPage = () => {
  return <TaiLieuMoi />
}

export default TaiLieuMoiPage
