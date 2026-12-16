import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  basePath: process.env.BASEPATH,
  redirects: async () => {
    return [
      {
        source: '/',
        destination: '/en/dashboards/crm',
        permanent: true,
        locale: false as const
      },
      {
        source: '/:lang(en|fr|ar)',
        destination: '/:lang/dashboards/crm',
        permanent: true,
        locale: false as const
      },

      // VI: Đổi tên slug path 2026-12-16 (Kế toán/Nhân sự chuyển /demo/* → /accounting|hr/* ở lượt trước,
      //     lượt này đổi tên các slug: buttoan→entries, chungtuthanhtoan→customer-payments, doisoat→reconcile,
      //     sonhatky→(gốc /accounting), nhanvien→employees, phieuluong→payslips, phieunhapkho→receipts,
      //     giaohang→deliveries). Giữ redirect tạm thời từ MỌI path cũ (cả /demo/* gốc lẫn /accounting|hr/<slug cũ>)
      //     để bookmark liên kết cũ không gãy.
      // EN: Slug renames 2026-12-16 (Accounting/HR moved /demo/* → /accounting|hr/* in the previous step; this
      //     step renames slugs: buttoan→entries, chungtuthanhtoan→customer-payments, doisoat→reconcile,
      //     sonhatky→(the /accounting root), nhanvien→employees, phieuluong→payslips, phieunhapkho→receipts,
      //     giaohang→deliveries). Temporary redirects cover EVERY old path (both the original /demo/* and the
      //     intermediate /accounting|hr/<old-slug>) so existing bookmarks keep working.
      ...[
        ['demo/buttoan', 'accounting/entries'],
        ['accounting/buttoan', 'accounting/entries'],
        ['demo/chungtuthanhtoan', 'accounting/customer-payments'],
        ['accounting/chungtuthanhtoan', 'accounting/customer-payments'],
        ['demo/doisoat', 'accounting/reconcile'],
        ['accounting/doisoat', 'accounting/reconcile'],
        ['demo/sonhatky', 'accounting'],
        ['accounting/sonhatky', 'accounting'],
        ['demo/nhanvien', 'hr/employees'],
        ['hr/nhanvien', 'hr/employees'],
        ['demo/phieuluong', 'hr/payslips'],
        ['hr/phieuluong', 'hr/payslips'],
        ['demo/phieunhapkho', 'demo/receipts'],
        ['demo/giaohang', 'demo/deliveries'],
        ['demo/taikhoan', 'accounting/taikhoan'],
        ['demo/tiente', 'accounting/tiente'],
        ['demo/thue', 'accounting/thue'],
        ['demo/chamcong', 'hr/chamcong']
      ].flatMap(([from, to]) => [
        {
          source: `/:lang(en|fr|ar)/${from}`,
          destination: `/:lang/${to}`,
          permanent: false,
          locale: false as const
        },
        {
          source: `/:lang(en|fr|ar)/${from}/:path*`,
          destination: `/:lang/${to}/:path*`,
          permanent: false,
          locale: false as const
        }
      ]),
      {
        source: '/((?!(?:en|fr|ar|front-pages|favicon.ico)\\b)):path',
        destination: '/en/:path',
        permanent: true,
        locale: false as const
      }
    ]
  }
}

export default nextConfig
