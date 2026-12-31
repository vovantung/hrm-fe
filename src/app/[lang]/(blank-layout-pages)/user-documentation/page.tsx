// Next Imports
import type { Metadata } from 'next'

// Component Imports
import TaiLieuNguoiDung from '@/views/demo/user-documentation/TaiLieuNguoiDung'

export const metadata: Metadata = {
  title: 'Tài liệu người dùng',
  description: 'Tài liệu người dùng hệ thống hoạch định nguồn lực doanh nghiệp (ERP) Txuyen'
}

// VI: Trang tài liệu nằm trong (blank-layout-pages) — dùng BlankLayout trống của template, KHÔNG dùng
//     layout dashboard chung của ứng dụng (không sidebar/topbar/footer của app). Trang tự mang header
//     tài liệu riêng kiểu Odoo docs ngay trong view (TaiLieuNguoiDung.tsx); các nút "Mở chức năng" trong trang
//     dẫn trở lại màn hình nghiệp vụ thuộc dashboard layout như bình thường.
// EN: The documentation page lives in (blank-layout-pages) — it uses the template's empty BlankLayout,
//     NOT the shared application dashboard layout (no app sidebar/topbar/footer). The page carries its
//     own Odoo-docs-style header inside the view (TaiLieu.tsx); its "Open feature" links lead back to
//     the business screens under the dashboard layout as usual.
const TaiLieuNguoiDungPage = () => {
  // VI: Style element rendered in the SSR HTML so the scrollbar-gutter reservation is applied
  //     before the first paint. Without it, the layout width changes when the late content
  //     load makes the scrollbar appear (1920 → 1905) and the centered block ("wrap") shifts
  //     ~7.5px on load.
  // EN: Render a style element in the SSR HTML so the scrollbar-gutter reservation is applied
  //     before the first paint. Without it, the layout width changes when the late content
  //     load makes the scrollbar appear (1920 → 1905) and the centered block ("wrap") shifts
  //     ~7.5px on load.
  const GutterStyle = <style>{'html { scrollbar-gutter: stable; }'}</style>

  return (
    <>
      {GutterStyle}
      <TaiLieuNguoiDung />
    </>
  )
}

export default TaiLieuNguoiDungPage
