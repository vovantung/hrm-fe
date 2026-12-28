// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Type Imports
import type { getDictionary } from '@/utils/getDictionary'
import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu'

// Component Imports
import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'

// import CustomChip from '@core/components/mui/Chip'

// import { GenerateVerticalMenu } from '@components/GenerateMenu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
import menuItemStyles from '@/@core/styles/vertical/menuItemStyles'

// Menu Data Imports
// import menuData from '@/data/navigation/verticalMenuData'

type RenderExpandIconProps = {
  open?: boolean
  transitionDuration?: VerticalMenuContextProps['transitionDuration']
}

type Props = {
  dictionary: Awaited<ReturnType<typeof getDictionary>>
  scrollMenu: (container: any, isPerfectScrollbar: boolean) => void
}

const RenderExpandIcon = ({ open, transitionDuration }: RenderExpandIconProps) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ dictionary, scrollMenu }: Props) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const params = useParams()

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const { lang: locale } = params

  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
            className: 'bs-full overflow-y-auto overflow-x-hidden',
            onScroll: container => scrollMenu(container, false)
          }
        : {
            options: { wheelPropagation: false, suppressScrollX: true },
            onScrollY: container => scrollMenu(container, true)
          })}
    >
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}
      <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        {/* Author: Vo Van Tung; 25/7/2025 */}
        {/* VI: Thứ tự menu gốc theo yêu cầu người dùng 2026-12-16: Kế toán trên cùng; tiếp theo Nhân sự/Kho/
            Mua hàng/Bán hàng (nhóm Báo cáo trước đây đứng thứ hai nay nằm trong Kế toán từ 2026-12-27).
            Path Kế toán nằm ở /accounting/*, Nhân sự ở /hr/*, các nhóm
            còn lại giữ /demo/* (redirect từ path /demo/* cũ ở next.config.ts).
            EN: Root-menu order per the user's 2026-12-16 request: Accounting first;
            then HR/Warehousing/Purchase/Sales (the Reports group formerly second now sits inside Accounting
            since 2026-12-27). Accounting pages live under /accounting/*, HR under /hr/*, the
            remaining groups keep /demo/* (redirects from the old /demo/* paths live in next.config.ts). */}
        {/* VI: Trong menu Kế toán, các trang gom thành 4 nhóm con (ba nhóm đầu theo yêu cầu người dùng 2026-12-16,
            nhóm Báo cáo vào trong từ 2026-12-27): Nghiệp vụ (Bút toán/Chứng từ thanh toán/Đối soát), Hoá đơn (bán/mua),
            Cấu hình kế toán (Sổ nhật ký/Hệ thống tài khoản/Hệ thống tiền tệ/Hệ thống thuế), Báo cáo (cân đối/cân đối thử/sổ cái/kết quả kinh doanh).
            EN: Inside the Accounting menu, pages group into 4 subgroups (first three per the user's 2026-12-16 request,
            Reports moved inside on 2026-12-27): Operations (Journal Entries/Payments/Reconciliation), Invoices (customer/vendor),
            Accounting Configuration (Journals/Chart of Accounts/Currencies/Taxes), Reports (balance sheet/trial balance/general ledger/P&L). */}
        <SubMenu label={dictionary['navigation'].txuKeToan} icon={<i className='tabler-calculator' />} className='txu-root-menu'>
          <SubMenu
            label={dictionary['navigation'].txuKeToanNghiepVu}
            icon={<i className='tabler-briefcase' />}
            className='txu-group-submenu'
          >
            <MenuItem href={`/${locale}/accounting/entries`} icon={<i className='tabler-receipt' />}>
              {dictionary['navigation'].txuButToan}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/customer-payments`} icon={<i className='tabler-cash-banknote' />}>
              {dictionary['navigation'].txuChungTuThanhToan}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/reconcile`} icon={<i className='tabler-link' />}>
              {dictionary['navigation'].txuDoiSoat}
            </MenuItem>
          </SubMenu>
          <SubMenu
            label={dictionary['navigation'].txuKeToanHoaDon}
            icon={<i className='tabler-file-invoice' />}
            className='txu-group-submenu'
          >
            <MenuItem href={`/${locale}/accounting/customer-invoices`} icon={<i className='tabler-file-invoice' />}>
              {dictionary['navigation'].txuHoaDonBanHang}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/vendor-bills`} icon={<i className='tabler-file-dollar' />}>
              {dictionary['navigation'].txuHoaDonMuaHang}
            </MenuItem>
          </SubMenu>
          <SubMenu
            label={dictionary['navigation'].txuKeToanCauHinh}
            icon={<i className='tabler-settings' />}
            className='txu-group-submenu'
          >
            <MenuItem href={`/${locale}/accounting`} icon={<i className='tabler-book' />}>
              {dictionary['navigation'].txuSoNhatKy}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/taikhoan`} icon={<i className='tabler-wallet' />}>
              {dictionary['navigation'].txuTaiKhoan}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/tiente`} icon={<i className='tabler-coin' />}>
              {dictionary['navigation'].txuTienTe}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/thue`} icon={<i className='tabler-receipt-tax' />}>
              {dictionary['navigation'].txuThue}
            </MenuItem>
          </SubMenu>
          <SubMenu
            label={dictionary['navigation'].txuBaoCaoKeToan}
            icon={<i className='tabler-apps' />}
            className='txu-group-submenu'
          >
            <MenuItem href={`/${locale}/demo/baocaocandoi`} icon={<i className='tabler-chart-bar' />}>
              {dictionary['navigation'].txuBaoCaoCanDoi}
            </MenuItem>
            <MenuItem href={`/${locale}/demo/bangcandoithu`} icon={<i className='tabler-scale' />}>
              {dictionary['navigation'].txuBangCanDoiThu}
            </MenuItem>
            <MenuItem href={`/${locale}/demo/socai`} icon={<i className='tabler-list-details' />}>
              {dictionary['navigation'].txuSoCai}
            </MenuItem>
            <MenuItem href={`/${locale}/demo/ketquakinhdoanh`} icon={<i className='tabler-chart-line' />}>
              {dictionary['navigation'].txuKetQuaKinhDoanh}
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuNhanSu} icon={<i className='tabler-users-group' />}>
          <MenuItem href={`/${locale}/hr/employees`} icon={<i className='tabler-users' />}>
            {dictionary['navigation'].txuNhanVien}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/employee-types`} icon={<i className='tabler-user-check' />}>
            {dictionary['navigation'].txuLoaiNhanVien}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/job-positions`} icon={<i className='tabler-briefcase' />}>
            {dictionary['navigation'].txuViTriCongViec}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/departments`} icon={<i className='tabler-building' />}>
            {dictionary['navigation'].txuPhongBan}
          </MenuItem>
        </SubMenu>
        {/* VI: Menu gốc Bảng lương (theo yêu cầu người dùng 2026-12-19): các trang nghiệp vụ chấm công/nghỉ/phiếu lương
            nằm trực tiếp trong Bảng lương; 5 trang cấu hình gom vào nhóm con Cấu hình bảng lương ở cuối.
            EN: Payroll root menu (per the user's 2026-12-19 request): timesheet/leave/payslip pages sit directly under
            Payroll; the 5 configuration pages group into the trailing Payroll Configuration subgroup. */}
        <SubMenu label={dictionary['navigation'].txuBangLuong} icon={<i className='tabler-cash-banknote' />}>
          <MenuItem href={`/${locale}/hr/chamcong`} icon={<i className='tabler-calendar-check' />}>
            {dictionary['navigation'].txuBangChamCong}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/leaves`} icon={<i className='tabler-calendar-off' />}>
            {dictionary['navigation'].txuNghiPhep}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/time-off`} icon={<i className='tabler-calendar-month' />}>
            {dictionary['navigation'].txuTongQuanNghiPhep}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/leave-allocations`} icon={<i className='tabler-calendar-plus' />}>
            {dictionary['navigation'].txuPhanBoNghiPhep}
          </MenuItem>
          <MenuItem href={`/${locale}/hr/payslips`} icon={<i className='tabler-cash' />}>
            {dictionary['navigation'].txuPhieuLuong}
          </MenuItem>
          <SubMenu
            label={dictionary['navigation'].txuBangLuongCauHinh}
            icon={<i className='tabler-settings' />}
            className='txu-group-submenu'
          >
            <MenuItem href={`/${locale}/hr/time-types`} icon={<i className='tabler-clock' />}>
              {dictionary['navigation'].txuLoaiThoiGian}
            </MenuItem>
            <MenuItem href={`/${locale}/hr/working-schedules`} icon={<i className='tabler-calendar-time' />}>
              {dictionary['navigation'].txuLichLamViec}
            </MenuItem>
            <MenuItem href={`/${locale}/hr/payroll-structures`} icon={<i className='tabler-sitemap' />}>
              {dictionary['navigation'].txuCauTrucLuong}
            </MenuItem>
            <MenuItem href={`/${locale}/hr/salary-rules`} icon={<i className='tabler-list-check' />}>
              {dictionary['navigation'].txuQuyTacLuong}
            </MenuItem>
            <MenuItem href={`/${locale}/hr/salary-rule-categories`} icon={<i className='tabler-tag' />}>
              {dictionary['navigation'].txuNhomQuyTacLuong}
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuKho} icon={<i className='tabler-box' />}>
          <MenuItem href={`/${locale}/demo/danhmuc`} icon={<i className='tabler-category' />}>
            {dictionary['navigation'].txuDanhMuc}
          </MenuItem>
          <MenuItem href={`/${locale}/demo/sanpham`} icon={<i className='tabler-package' />}>
            {dictionary['navigation'].txuSanPham}
          </MenuItem>
          <MenuItem href={`/${locale}/demo/receipts`} icon={<i className='tabler-login' />}>
            {dictionary['navigation'].txuPhieuNhapKho}
          </MenuItem>
          <MenuItem href={`/${locale}/demo/deliveries`} icon={<i className='tabler-logout' />}>
            {dictionary['navigation'].txuGiaoHang}
          </MenuItem>
          <MenuItem href={`/${locale}/demo/internal-transfers`} icon={<i className='tabler-exchange' />}>
            {dictionary['navigation'].txuChuyenKhoNoiBo}
          </MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuMuaHang} icon={<i className='tabler-shopping-cart' />}>
          <MenuItem href={`/${locale}/demo/yeucaubaogia`} icon={<i className='tabler-file-text' />}>
            {dictionary['navigation'].txuYeuCauBaoGia}
          </MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuBanHang} icon={<i className='tabler-tag' />}>
          <MenuItem href={`/${locale}/demo/baogia`} icon={<i className='tabler-receipt' />}>
            {dictionary['navigation'].txuBaoGia}
          </MenuItem>
        </SubMenu>

        <SubMenu label={dictionary['navigation'].txuAdmin} icon={<i className='eos-icons-admin-outlined' />}>
          <MenuItem href={`/${locale}/admin/account`} icon={<i className='ic-round-supervisor-account' />}>
            {dictionary['navigation'].txuAccount}
          </MenuItem>
          <MenuItem href={`/${locale}/admin/department`} icon={<i className='flowbite-users-group-solid' />}>
            {dictionary['navigation'].txuDepartment}
          </MenuItem>
          <MenuItem href={`/${locale}/admin/report`} icon={<i className='fluent-mdl2-report-lock' />}>
            {dictionary['navigation'].txuSummaryReport}
          </MenuItem>
        </SubMenu>

        <SubMenu label={dictionary['navigation'].txuUser} icon={<i className='heroicons-user-solid' />}>
          <MenuItem href={`/${locale}/user/report`} icon={<i className='fluent-mdl2-report-warning' />}>
            {dictionary['navigation'].txuReport}
          </MenuItem>
          <MenuItem href={`/${locale}/user/tasks`} icon={<i className='fluent-task-list-square-24-regular' />}>
            Tasks
          </MenuItem>
          <MenuItem href={`/${locale}/user/task-details`} icon={<i className='fluent-task-list-square-24-regular' />}>
            Task Details
          </MenuItem>
        </SubMenu>

        <SubMenu label={dictionary['navigation'].txuTaiLieu} icon={<i className='tabler-book' />}>
          {/* VI: Tài liệu mở ở tab trình duyệt mới (target _blank) để không rời màn hình nghiệp vụ đang làm việc.
              EN: Documentation opens in a new browser tab (target _blank) so the working business screen stays put. */}
          <MenuItem href={`/${locale}/demo/tailieu`} icon={<i className='tabler-book-2' />} target='_blank'>
            {dictionary['navigation'].txuHuongDanSuDung}
          </MenuItem>
          <MenuItem href={`/${locale}/demo/tailieu-kien-truc`} icon={<i className='tabler-sitemap' />} target='_blank'>
            {dictionary['navigation'].txuTaiLieuKienTruc}
          </MenuItem>
          {/* VI: Trang chạy kiểm thử nằm trong dashboard (không tab mới) để theo dõi run nền và đối chiếu
              số liệu trên các trang nghiệp vụ ngay trong ứng dụng.
              EN: The test-runs page lives inside the dashboard (no new tab) so background runs can be
              followed and figures checked on the business pages within the app. */}
          <MenuItem href={`/${locale}/demo/chaykiemthu`} icon={<i className='tabler-flask-2' />}>
            {dictionary['navigation'].txuChayKiemThu}
          </MenuItem>
        </SubMenu>

        <MenuSection label={dictionary['navigation'].appsPages}>
          <SubMenu label={dictionary['navigation'].academy} icon={<i className='tabler-school' />}>
            <MenuItem href={`/${locale}/apps/academy/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
            <MenuItem href={`/${locale}/apps/academy/my-courses`}>{dictionary['navigation'].myCourses}</MenuItem>
            <MenuItem href={`/${locale}/apps/academy/course-details`}>
              {dictionary['navigation'].courseDetails}
            </MenuItem>
          </SubMenu>
          {/*
          <SubMenu label={dictionary['navigation'].invoice} icon={<i className='tabler-file-description' />}>
            <MenuItem
              href={`/${locale}/apps/invoice/preview/4987`}
              exactMatch={false}
              activeUrl='/apps/invoice/preview'
            >
              {dictionary['navigation'].preview}
            </MenuItem>
            <MenuItem href={`/${locale}/apps/invoice/edit/4987`} exactMatch={false} activeUrl='/apps/invoice/edit'>
              {dictionary['navigation'].edit}
            </MenuItem>
            <MenuItem href={`/${locale}/apps/invoice/add`}>{dictionary['navigation'].add}</MenuItem>
          </SubMenu> */}
          {/* <SubMenu
            label={dictionary['navigation'].dashboards}
            icon={<i className='tabler-smart-home' />}
            suffix={<CustomChip label='5' size='small' color='error' round='true' />}
          >
            <MenuItem href={`/${locale}/dashboards/academy`}>{dictionary['navigation'].academy}</MenuItem>
          </SubMenu> */}
          <SubMenu label={dictionary['navigation'].frontPages} icon={<i className='tabler-files' />}>
            <MenuItem href='/front-pages/landing-page' target='_blank'>
              {dictionary['navigation'].landing}
            </MenuItem>
            <MenuItem href='/front-pages/pricing' target='_blank'>
              {dictionary['navigation'].pricing}
            </MenuItem>
            <MenuItem href='/front-pages/payment' target='_blank'>
              {dictionary['navigation'].payment}
            </MenuItem>
          </SubMenu>
        </MenuSection>
      </Menu>
      {/* <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <GenerateVerticalMenu menuData={menuData(dictionary)} />
      </Menu> */}
    </ScrollWrapper>
  )
}

export default VerticalMenu
