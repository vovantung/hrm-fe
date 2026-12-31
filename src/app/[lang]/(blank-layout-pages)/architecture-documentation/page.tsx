// Next Imports
import type { Metadata } from 'next'

// Component Imports
import TaiLieuKienTruc from '@/views/demo/tailieu-kien-truc/TaiLieuKienTruc'

export const metadata: Metadata = {
  title: 'Tài liệu kiến trúc',
  description: 'Tài liệu kiến trúc hệ thống Cloud Native On-Premise của ERP Txuyen: microservices, Kubernetes, Istio, Keycloak, Saga…'
}

// VI: Trang tài liệu kiến trúc nằm trong (blank-layout-pages) — dùng BlankLayout trống của template, KHÔNG dùng
//     layout dashboard chung của ứng dụng (không sidebar/topbar/footer của app), giống trang Hướng dẫn sử dụng.
//     Trang tự mang header tài liệu riêng kiểu Odoo docs ngay trong view (TaiLieuKienTruc.tsx).
// EN: The architecture documentation page lives in (blank-layout-pages) — it uses the template's empty BlankLayout,
//     NOT the shared application dashboard layout (no app sidebar/topbar/footer), like the user guide page.
//     The page carries its own Odoo-docs-style header inside the view (TaiLieuKienTruc.tsx).
const TaiLieuKienTrucPage = () => {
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
      <TaiLieuKienTruc />
    </>
  )
}

export default TaiLieuKienTrucPage
