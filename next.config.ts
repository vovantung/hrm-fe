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
      // VI: 2026-12-30 trang tài liệu đổi tên thành Tài liệu người dùng và chuyển path
      //     demo/tailieu→demo/user-documentation (bản sao Tài liệu kỹ thuật ở demo/technical-documentation);
      //     giữ redirect từ path cũ như các slug trên.
      // EN: 2026-12-30 the documentation page was renamed User Documentation and moved to
      //     demo/user-documentation (its Technical Documentation copy lives at demo/technical-documentation);
      //     the old path keeps a temporary redirect like the slugs above.
      // VI: 2026-12-31 các trang tài liệu (người dùng/kỹ thuật/kiến trúc) đưa ra root path, bỏ tiền tố demo:
      //     demo/user-documentation→user-documentation, demo/technical-documentation→technical-documentation,
      //     demo/tailieu-kien-truc→architecture-documentation; mọi path demo cũ vẫn redirect về root.
      // EN: 2026-12-31 the documentation pages (user/technical/architecture) moved to root paths without the
      //     demo prefix: demo/user-documentation→user-documentation, demo/technical-documentation→
      //     technical-documentation, demo/tailieu-kien-truc→architecture-documentation; every old demo path
      //     above still redirects to the root path.
      // VI: Pattern chung dưới đây (kể cả vi từ 2026-12-31) bao mọi path cũ; các entry vi riêng cho tài liệu
      //     ở ngay dưới giữ nguyên để không đổi hành vi đã kiểm chứng của lượt trước.
      // EN: The shared pattern below (including vi since 2026-12-31) covers every old path; the vi-only
      //     documentation entries right below stay as-is to preserve the previously verified behavior.
      {
        source: '/vi/demo/tailieu',
        destination: '/vi/user-documentation',
        permanent: false,
        locale: false as const
      },
      {
        source: '/vi/demo/user-documentation',
        destination: '/vi/user-documentation',
        permanent: false,
        locale: false as const
      },
      {
        source: '/vi/demo/technical-documentation',
        destination: '/vi/technical-documentation',
        permanent: false,
        locale: false as const
      },
      {
        source: '/vi/demo/tailieu-kien-truc',
        destination: '/vi/architecture-documentation',
        permanent: false,
        locale: false as const
      },

      // VI: Sổ nhật ký cũ nằm ở gốc /accounting (danh sách) và /accounting/[id]|/create — chuyển vào
      //     accounting/configuration/journals; redirect riêng cho gốc (không :path* để không nuốt các
      //     trang accounting/* khác), chi tiết số và create.
      // EN: Journals used to sit at the /accounting root (list) and /accounting/[id]|/create — now under
      //     accounting/configuration/journals; dedicated redirects for the root (no :path* so other
      //     accounting/* pages are not swallowed), numeric detail ids and create.
      {
        source: '/:lang(en|vi|fr|ar)/accounting',
        destination: '/:lang/accounting/configuration/journals',
        permanent: false,
        locale: false as const
      },
      {
        source: '/:lang(en|vi|fr|ar)/accounting/create',
        destination: '/:lang/accounting/configuration/journals/create',
        permanent: false,
        locale: false as const
      },
      {
        source: '/:lang(en|vi|fr|ar)/accounting/:id(\\d+)',
        destination: '/:lang/accounting/configuration/journals/:id',
        permanent: false,
        locale: false as const
      },
      ...[
        ['demo/buttoan', 'accounting/entries'],
        ['accounting/buttoan', 'accounting/entries'],
        ['demo/chungtuthanhtoan', 'accounting/customer-payments'],
        ['accounting/chungtuthanhtoan', 'accounting/customer-payments'],
        ['demo/doisoat', 'accounting/reconcile'],
        ['accounting/doisoat', 'accounting/reconcile'],
        ['demo/sonhatky', 'accounting/configuration/journals'],
        ['accounting/sonhatky', 'accounting/configuration/journals'],
        ['demo/nhanvien', 'hr/employees'],
        ['hr/nhanvien', 'hr/employees'],
        ['demo/phieuluong', 'payroll/payslips'],
        ['hr/phieuluong', 'payroll/payslips'],
        ['hr/payslips', 'payroll/payslips'],
        ['demo/phieunhapkho', 'warehouse/receipts'],
        ['demo/giaohang', 'warehouse/deliveries'],
        ['demo/taikhoan', 'accounting/configuration/chart-of-accounts'],
        ['accounting/taikhoan', 'accounting/configuration/chart-of-accounts'],
        ['demo/tiente', 'accounting/configuration/currencies'],
        ['accounting/tiente', 'accounting/configuration/currencies'],
        ['demo/thue', 'accounting/configuration/taxes'],
        ['accounting/thue', 'accounting/configuration/taxes'],
        ['demo/chamcong', 'payroll/attendance'],
        ['hr/chamcong', 'payroll/attendance'],
        ['demo/tailieu', 'user-documentation'],
        ['demo/user-documentation', 'user-documentation'],
        ['demo/technical-documentation', 'technical-documentation'],
        ['demo/tailieu-kien-truc', 'architecture-documentation'],

        // VI: 2026-12-31 các trang nghiệp vụ thuộc Cấu hình kế toán/Báo cáo (trong Kế toán), Bảng lương, Kho,
        //     Mua hàng, Bán hàng chuyển sang path tiếng Anh theo đúng nghĩa trang và đúng menu cha; mọi path cũ
        //     (/demo/*, /accounting/<slug cũ>, /hr/<slug cũ>) redirect về path mới.
        // EN: 2026-12-31 the business pages under Accounting Configuration/Reports (inside Accounting), Payroll,
        //     Warehouse, Purchases and Sales moved to English paths matching each page's meaning and parent menu;
        //     every old path (/demo/*, /accounting/<old slug>, /hr/<old slug>) redirects to the new path.
        ['demo/baocaocandoi', 'accounting/reports/balance-sheet'],
        ['demo/bangcandoithu', 'accounting/reports/trial-balance'],
        ['demo/socai', 'accounting/reports/general-ledger'],
        ['demo/ketquakinhdoanh', 'accounting/reports/income-statement'],
        ['demo/danhmuc', 'warehouse/product-categories'],
        ['demo/sanpham', 'warehouse/products'],
        ['demo/receipts', 'warehouse/receipts'],
        ['demo/deliveries', 'warehouse/deliveries'],
        ['demo/internal-transfers', 'warehouse/internal-transfers'],
        ['demo/yeucaubaogia', 'purchases/requests-for-quotation'],
        ['demo/baogia', 'sales/quotations'],
        ['hr/leaves', 'payroll/leaves'],
        ['hr/time-off', 'payroll/time-off'],
        ['hr/leave-allocations', 'payroll/leave-allocations'],
        ['hr/time-types', 'payroll/configuration/time-types'],
        ['hr/working-schedules', 'payroll/configuration/working-schedules'],
        ['hr/payroll-structures', 'payroll/configuration/payroll-structures'],
        ['hr/salary-rules', 'payroll/configuration/salary-rules'],
        ['hr/salary-rule-categories', 'payroll/configuration/salary-rule-categories']
      ].flatMap(([from, to]) => [
        {
          source: `/:lang(en|vi|fr|ar)/${from}`,
          destination: `/:lang/${to}`,
          permanent: false,
          locale: false as const
        },
        {
          source: `/:lang(en|vi|fr|ar)/${from}/:path*`,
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
