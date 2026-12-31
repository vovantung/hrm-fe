// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Type Imports
import type { getDictionary } from '@/utils/getDictionary'
import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu'

// Component Imports
import HorizontalNav, { Menu, SubMenu, MenuItem } from '@menu/horizontal-menu'
import VerticalNavContent from './VerticalNavContent'

// import CustomChip from '@core/components/mui/Chip'

// import { GenerateHorizontalMenu } from '@components/GenerateMenu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledHorizontalNavExpandIcon from '@menu/styles/horizontal/StyledHorizontalNavExpandIcon'
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/horizontal/menuItemStyles'
import menuRootStyles from '@core/styles/horizontal/menuRootStyles'
import verticalNavigationCustomStyles from '@core/styles/vertical/navigationCustomStyles'
import verticalMenuItemStyles from '@core/styles/vertical/menuItemStyles'
import verticalMenuSectionStyles from '@core/styles/vertical/menuSectionStyles'

// Menu Data Imports
// import menuData from '@/data/navigation/horizontalMenuData'

type RenderExpandIconProps = {
  level?: number
}

type RenderVerticalExpandIconProps = {
  open?: boolean
  transitionDuration?: VerticalMenuContextProps['transitionDuration']
}

const RenderExpandIcon = ({ level }: RenderExpandIconProps) => (
  <StyledHorizontalNavExpandIcon level={level}>
    <i className='tabler-chevron-right' />
  </StyledHorizontalNavExpandIcon>
)

const RenderVerticalExpandIcon = ({ open, transitionDuration }: RenderVerticalExpandIconProps) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
)

const HorizontalMenu = ({ dictionary }: { dictionary: Awaited<ReturnType<typeof getDictionary>> }) => {
  // Hooks
  const verticalNavOptions = useVerticalNav()
  const theme = useTheme()
  const params = useParams()

  // Vars
  const { transitionDuration } = verticalNavOptions
  const { lang: locale } = params

  return (
    <HorizontalNav
      switchToVertical
      verticalNavContent={VerticalNavContent}
      verticalNavProps={{
        customStyles: verticalNavigationCustomStyles(verticalNavOptions, theme),
        backgroundColor: 'var(--mui-palette-background-paper)'
      }}
    >
      <Menu
        rootStyles={menuRootStyles(theme)}
        renderExpandIcon={({ level }) => <RenderExpandIcon level={level} />}
        menuItemStyles={menuItemStyles(theme, 'tabler-circle')}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        popoutMenuOffset={{
          mainAxis: ({ level }) => (level && level > 0 ? 14 : 12),
          alignmentAxis: 0
        }}
        verticalMenuProps={{
          menuItemStyles: verticalMenuItemStyles(verticalNavOptions, theme),
          renderExpandIcon: ({ open }) => (
            <RenderVerticalExpandIcon open={open} transitionDuration={transitionDuration} />
          ),
          renderExpandedMenuItemIcon: { icon: <i className='tabler-circle text-xs' /> },
          menuSectionStyles: verticalMenuSectionStyles(verticalNavOptions, theme)
        }}
      >
        {/* Author: Vo Van Tung; 25/7/2025 */}
        {/* VI: Thứ tự menu gốc theo yêu cầu người dùng 2026-12-16: Kế toán trên cùng; tiếp theo Nhân sự/Kho/
            Mua hàng/Bán hàng (nhóm Báo cáo trước đây đứng thứ hai nay nằm trong Kế toán từ 2026-12-27).
            Path từng nhóm theo đúng menu cha bằng tiếng Anh (từ 2026-12-31): Kế toán ở /accounting/* (Cấu hình ở
            /accounting/configuration/*, Báo cáo ở /accounting/reports/*), Nhân sự ở /hr/*, Bảng lương ở /payroll/*
            (Cấu hình bảng lương ở /payroll/configuration/*), Kho ở /warehouse/*, Mua hàng ở /purchases/*,
            Bán hàng ở /sales/*; mọi path cũ còn redirect ở next.config.ts.
            EN: Root-menu order per the user's 2026-12-16 request: Accounting first;
            then HR/Warehousing/Purchase/Sales (the Reports group formerly second now sits inside Accounting
            since 2026-12-27). Each group lives under its English parent path (since 2026-12-31): Accounting at
            /accounting/* (Configuration at /accounting/configuration/*, Reports at /accounting/reports/*), HR at
            /hr/*, Payroll at /payroll/* (Payroll Configuration at /payroll/configuration/*), Warehouse at
            /warehouse/*, Purchases at /purchases/*, Sales at /sales/*; every old path still redirects in
            next.config.ts. */}
        {/* VI: Trong menu Kế toán, các trang gom thành 4 nhóm con (ba nhóm đầu theo yêu cầu người dùng 2026-12-16,
            nhóm Báo cáo vào trong từ 2026-12-27): Nghiệp vụ (Bút toán/Chứng từ thanh toán/Đối soát), Hoá đơn (bán/mua),
            Cấu hình kế toán (Sổ nhật ký/Hệ thống tài khoản/Hệ thống tiền tệ/Hệ thống thuế), Báo cáo (cân đối/cân đối thử/sổ cái/kết quả kinh doanh).
            EN: Inside the Accounting menu, pages group into 4 subgroups (first three per the user's 2026-12-16 request,
            Reports moved inside on 2026-12-27): Operations (Journal Entries/Payments/Reconciliation), Invoices (customer/vendor),
            Accounting Configuration (Journals/Chart of Accounts/Currencies/Taxes), Reports (balance sheet/trial balance/general ledger/P&L). */}
        <SubMenu
          label={dictionary['navigation'].txuKeToan}
          icon={<i className='tabler-calculator' />}
          className='txu-root-menu'
        >
          <SubMenu
            label={dictionary['navigation'].txuKeToanNghiepVu}
            icon={<i className='tabler-briefcase' />}
            className='txu-group-submenu txu-horizontal-submenu'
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
            className='txu-group-submenu txu-horizontal-submenu'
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
            className='txu-group-submenu txu-horizontal-submenu'
          >
            <MenuItem href={`/${locale}/accounting`} icon={<i className='tabler-book' />}>
              {dictionary['navigation'].txuSoNhatKy}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/configuration/chart-of-accounts`} icon={<i className='tabler-wallet' />}>
              {dictionary['navigation'].txuTaiKhoan}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/configuration/currencies`} icon={<i className='tabler-coin' />}>
              {dictionary['navigation'].txuTienTe}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/configuration/taxes`} icon={<i className='tabler-receipt-tax' />}>
              {dictionary['navigation'].txuThue}
            </MenuItem>
          </SubMenu>
          <SubMenu
            label={dictionary['navigation'].txuBaoCaoKeToan}
            icon={<i className='tabler-apps' />}
            className='txu-group-submenu txu-horizontal-submenu'
          >
            <MenuItem href={`/${locale}/accounting/reports/balance-sheet`} icon={<i className='tabler-chart-bar' />}>
              {dictionary['navigation'].txuBaoCaoCanDoi}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/reports/trial-balance`} icon={<i className='tabler-scale' />}>
              {dictionary['navigation'].txuBangCanDoiThu}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/reports/general-ledger`} icon={<i className='tabler-list-details' />}>
              {dictionary['navigation'].txuSoCai}
            </MenuItem>
            <MenuItem href={`/${locale}/accounting/reports/income-statement`} icon={<i className='tabler-chart-line' />}>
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
          <MenuItem href={`/${locale}/payroll/attendance`} icon={<i className='tabler-calendar-check' />}>
            {dictionary['navigation'].txuBangChamCong}
          </MenuItem>
          <MenuItem href={`/${locale}/payroll/leaves`} icon={<i className='tabler-calendar-off' />}>
            {dictionary['navigation'].txuNghiPhep}
          </MenuItem>
          <MenuItem href={`/${locale}/payroll/time-off`} icon={<i className='tabler-calendar-month' />}>
            {dictionary['navigation'].txuTongQuanNghiPhep}
          </MenuItem>
          <MenuItem href={`/${locale}/payroll/leave-allocations`} icon={<i className='tabler-calendar-plus' />}>
            {dictionary['navigation'].txuPhanBoNghiPhep}
          </MenuItem>
          <MenuItem href={`/${locale}/payroll/payslips`} icon={<i className='tabler-cash' />}>
            {dictionary['navigation'].txuPhieuLuong}
          </MenuItem>
          <SubMenu
            label={dictionary['navigation'].txuBangLuongCauHinh}
            icon={<i className='tabler-settings' />}
            className='txu-group-submenu txu-horizontal-submenu'
          >
            <MenuItem href={`/${locale}/payroll/configuration/time-types`} icon={<i className='tabler-clock' />}>
              {dictionary['navigation'].txuLoaiThoiGian}
            </MenuItem>
            <MenuItem href={`/${locale}/payroll/configuration/working-schedules`} icon={<i className='tabler-calendar-time' />}>
              {dictionary['navigation'].txuLichLamViec}
            </MenuItem>
            <MenuItem href={`/${locale}/payroll/configuration/payroll-structures`} icon={<i className='tabler-sitemap' />}>
              {dictionary['navigation'].txuCauTrucLuong}
            </MenuItem>
            <MenuItem href={`/${locale}/payroll/configuration/salary-rules`} icon={<i className='tabler-list-check' />}>
              {dictionary['navigation'].txuQuyTacLuong}
            </MenuItem>
            <MenuItem href={`/${locale}/payroll/configuration/salary-rule-categories`} icon={<i className='tabler-tag' />}>
              {dictionary['navigation'].txuNhomQuyTacLuong}
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuKho} icon={<i className='tabler-box' />}>
          <MenuItem href={`/${locale}/warehouse/product-categories`} icon={<i className='tabler-category' />}>
            {dictionary['navigation'].txuDanhMuc}
          </MenuItem>
          <MenuItem href={`/${locale}/warehouse/products`} icon={<i className='tabler-package' />}>
            {dictionary['navigation'].txuSanPham}
          </MenuItem>
          <MenuItem href={`/${locale}/warehouse/receipts`} icon={<i className='tabler-login' />}>
            {dictionary['navigation'].txuPhieuNhapKho}
          </MenuItem>
          <MenuItem href={`/${locale}/warehouse/deliveries`} icon={<i className='tabler-logout' />}>
            {dictionary['navigation'].txuGiaoHang}
          </MenuItem>
          <MenuItem href={`/${locale}/warehouse/internal-transfers`} icon={<i className='tabler-exchange' />}>
            {dictionary['navigation'].txuChuyenKhoNoiBo}
          </MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuMuaHang} icon={<i className='tabler-shopping-cart' />}>
          <MenuItem href={`/${locale}/purchases/requests-for-quotation`} icon={<i className='tabler-file-text' />}>
            {dictionary['navigation'].txuYeuCauBaoGia}
          </MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].txuBanHang} icon={<i className='tabler-tag' />}>
          <MenuItem href={`/${locale}/sales/quotations`} icon={<i className='tabler-receipt' />}>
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
          <MenuItem href={`/${locale}/user/task`} icon={<i className='fluent-task-list-square-24-regular' />}>
            Task
          </MenuItem>
        </SubMenu>

        <SubMenu label={dictionary['navigation'].txuTaiLieu} icon={<i className='tabler-book' />}>
          {/* VI: Tài liệu mở ở tab trình duyệt mới (target _blank) để không rời màn hình nghiệp vụ đang làm việc.
              EN: Documentation opens in a new browser tab (target _blank) so the working business screen stays put. */}
          <MenuItem href={`/${locale}/user-documentation`} icon={<i className='tabler-book-2' />} target='_blank'>
            {dictionary['navigation'].txuHuongDanSuDung}
          </MenuItem>
          <MenuItem href={`/${locale}/technical-documentation`} icon={<i className='tabler-code' />} target='_blank'>
            {dictionary['navigation'].txuTaiLieuKyThuat}
          </MenuItem>
          <MenuItem href={`/${locale}/architecture-documentation`} icon={<i className='tabler-sitemap' />} target='_blank'>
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

        <SubMenu label={dictionary['navigation'].dashboards} icon={<i className='tabler-smart-home' />}>
          <MenuItem href={`/${locale}/dashboards/crm`} icon={<i className='tabler-chart-pie-2' />}>
            {dictionary['navigation'].crm}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/analytics`} icon={<i className='tabler-trending-up' />}>
            {dictionary['navigation'].analytics}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/ecommerce`} icon={<i className='tabler-shopping-cart' />}>
            {dictionary['navigation'].eCommerce}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/academy`} icon={<i className='tabler-school' />}>
            {dictionary['navigation'].academy}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/logistics`} icon={<i className='tabler-truck' />}>
            {dictionary['navigation'].logistics}
          </MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].apps} icon={<i className='tabler-mail' />}>
          <SubMenu label={dictionary['navigation'].eCommerce} icon={<i className='tabler-shopping-cart' />}>
            <MenuItem href={`/${locale}/apps/ecommerce/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
            <SubMenu label={dictionary['navigation'].products}>
              <MenuItem href={`/${locale}/apps/ecommerce/products/list`}>{dictionary['navigation'].list}</MenuItem>
              <MenuItem href={`/${locale}/apps/ecommerce/products/add`}>{dictionary['navigation'].add}</MenuItem>
              <MenuItem href={`/${locale}/apps/ecommerce/products/category`}>
                {dictionary['navigation'].category}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].orders}>
              <MenuItem href={`/${locale}/apps/ecommerce/orders/list`}>{dictionary['navigation'].list}</MenuItem>
              <MenuItem
                href={`/${locale}/apps/ecommerce/orders/details/5434`}
                exactMatch={false}
                activeUrl='/apps/ecommerce/orders/details'
              >
                {dictionary['navigation'].details}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].customers}>
              <MenuItem href={`/${locale}/apps/ecommerce/customers/list`}>{dictionary['navigation'].list}</MenuItem>
              <MenuItem
                href={`/${locale}/apps/ecommerce/customers/details/879861`}
                exactMatch={false}
                activeUrl='/apps/ecommerce/customers/details'
              >
                {dictionary['navigation'].details}
              </MenuItem>
            </SubMenu>
            <MenuItem href={`/${locale}/apps/ecommerce/manage-reviews`}>
              {dictionary['navigation'].manageReviews}
            </MenuItem>
            <MenuItem href={`/${locale}/apps/ecommerce/referrals`}>{dictionary['navigation'].referrals}</MenuItem>
            <MenuItem href={`/${locale}/apps/ecommerce/settings`}>{dictionary['navigation'].settings}</MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].academy} icon={<i className='tabler-school' />}>
            <MenuItem href={`/${locale}/apps/academy/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
            <MenuItem href={`/${locale}/apps/academy/my-courses`}>{dictionary['navigation'].myCourses}</MenuItem>
            <MenuItem href={`/${locale}/apps/academy/course-details`}>
              {dictionary['navigation'].courseDetails}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].logistics} icon={<i className='tabler-truck' />}>
            <MenuItem href={`/${locale}/apps/logistics/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
            <MenuItem href={`/${locale}/apps/logistics/fleet`}>{dictionary['navigation'].fleet}</MenuItem>
          </SubMenu>
          <MenuItem
            href={`/${locale}/apps/email`}
            icon={<i className='tabler-mail' />}
            exactMatch={false}
            activeUrl='/apps/email'
          >
            {dictionary['navigation'].email}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/chat`} icon={<i className='tabler-message-circle-2' />}>
            {dictionary['navigation'].chat}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/calendar`} icon={<i className='tabler-calendar' />}>
            {dictionary['navigation'].calendar}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/kanban`} icon={<i className='tabler-copy' />}>
            {dictionary['navigation'].kanban}
          </MenuItem>
          <SubMenu label={dictionary['navigation'].invoice} icon={<i className='tabler-file-description' />}>
            <MenuItem href={`/${locale}/apps/invoice/list`}>{dictionary['navigation'].list}</MenuItem>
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
          </SubMenu>
          <SubMenu label={dictionary['navigation'].user} icon={<i className='tabler-user' />}>
            <MenuItem href={`/${locale}/apps/user/list`}>{dictionary['navigation'].list}</MenuItem>
            <MenuItem href={`/${locale}/apps/user/view`}>{dictionary['navigation'].view}</MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].rolesPermissions} icon={<i className='tabler-lock' />}>
            <MenuItem href={`/${locale}/apps/roles`}>{dictionary['navigation'].roles}</MenuItem>
            <MenuItem href={`/${locale}/apps/permissions`}>{dictionary['navigation'].permissions}</MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].pages} icon={<i className='tabler-file' />}>
          <MenuItem href={`/${locale}/pages/user-profile`} icon={<i className='tabler-user-circle' />}>
            {dictionary['navigation'].userProfile}
          </MenuItem>
          <MenuItem href={`/${locale}/pages/account-settings`} icon={<i className='tabler-settings' />}>
            {dictionary['navigation'].accountSettings}
          </MenuItem>
          <MenuItem href={`/${locale}/pages/faq`} icon={<i className='tabler-help-circle' />}>
            {dictionary['navigation'].faq}
          </MenuItem>
          <MenuItem href={`/${locale}/pages/pricing`} icon={<i className='tabler-currency-dollar' />}>
            {dictionary['navigation'].pricing}
          </MenuItem>
          <SubMenu label={dictionary['navigation'].miscellaneous} icon={<i className='tabler-file-info' />}>
            <MenuItem href={`/${locale}/pages/misc/coming-soon`} target='_blank'>
              {dictionary['navigation'].comingSoon}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/misc/under-maintenance`} target='_blank'>
              {dictionary['navigation'].underMaintenance}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/misc/404-not-found`} target='_blank'>
              {dictionary['navigation'].pageNotFound404}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/misc/401-not-authorized`} target='_blank'>
              {dictionary['navigation'].notAuthorized401}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].authPages} icon={<i className='tabler-shield-lock' />}>
            <SubMenu label={dictionary['navigation'].login}>
              <MenuItem href={`/${locale}/pages/auth/login-v1`} target='_blank'>
                {dictionary['navigation'].loginV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/login-v2`} target='_blank'>
                {dictionary['navigation'].loginV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].register}>
              <MenuItem href={`/${locale}/pages/auth/register-v1`} target='_blank'>
                {dictionary['navigation'].registerV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/register-v2`} target='_blank'>
                {dictionary['navigation'].registerV2}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/register-multi-steps`} target='_blank'>
                {dictionary['navigation'].registerMultiSteps}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].verifyEmail}>
              <MenuItem href={`/${locale}/pages/auth/verify-email-v1`} target='_blank'>
                {dictionary['navigation'].verifyEmailV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/verify-email-v2`} target='_blank'>
                {dictionary['navigation'].verifyEmailV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].forgotPassword}>
              <MenuItem href={`/${locale}/pages/auth/forgot-password-v1`} target='_blank'>
                {dictionary['navigation'].forgotPasswordV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/forgot-password-v2`} target='_blank'>
                {dictionary['navigation'].forgotPasswordV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].resetPassword}>
              <MenuItem href={`/${locale}/pages/auth/reset-password-v1`} target='_blank'>
                {dictionary['navigation'].resetPasswordV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/reset-password-v2`} target='_blank'>
                {dictionary['navigation'].resetPasswordV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].twoSteps}>
              <MenuItem href={`/${locale}/pages/auth/two-steps-v1`} target='_blank'>
                {dictionary['navigation'].twoStepsV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/two-steps-v2`} target='_blank'>
                {dictionary['navigation'].twoStepsV2}
              </MenuItem>
            </SubMenu>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].wizardExamples} icon={<i className='tabler-dots' />}>
            <MenuItem href={`/${locale}/pages/wizard-examples/checkout`}>{dictionary['navigation'].checkout}</MenuItem>
            <MenuItem href={`/${locale}/pages/wizard-examples/property-listing`}>
              {dictionary['navigation'].propertyListing}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/wizard-examples/create-deal`}>
              {dictionary['navigation'].createDeal}
            </MenuItem>
          </SubMenu>
          <MenuItem href={`/${locale}/pages/dialog-examples`} icon={<i className='tabler-square' />}>
            {dictionary['navigation'].dialogExamples}
          </MenuItem>
          <SubMenu label={dictionary['navigation'].widgetExamples} icon={<i className='tabler-chart-bar' />}>
            <MenuItem href={`/${locale}/pages/widget-examples/basic`}>{dictionary['navigation'].basic}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/advanced`}>{dictionary['navigation'].advanced}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/statistics`}>
              {dictionary['navigation'].statistics}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/charts`}>{dictionary['navigation'].charts}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/actions`}>{dictionary['navigation'].actions}</MenuItem>
          </SubMenu>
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
            <MenuItem href='/front-pages/checkout' target='_blank'>
              {dictionary['navigation'].checkout}
            </MenuItem>
            <MenuItem href='/front-pages/help-center' target='_blank'>
              {dictionary['navigation'].helpCenter}
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].formsAndTables} icon={<i className='tabler-file-invoice' />}>
          <MenuItem href={`/${locale}/forms/form-layouts`} icon={<i className='tabler-layout' />}>
            {dictionary['navigation'].formLayouts}
          </MenuItem>
          <MenuItem href={`/${locale}/forms/form-validation`} icon={<i className='tabler-checkup-list' />}>
            {dictionary['navigation'].formValidation}
          </MenuItem>
          <MenuItem href={`/${locale}/forms/form-wizard`} icon={<i className='tabler-git-merge' />}>
            {dictionary['navigation'].formWizard}
          </MenuItem>
          <MenuItem href={`/${locale}/react-table`} icon={<i className='tabler-table' />}>
            {dictionary['navigation'].reactTable}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-checkbox' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/form-elements`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].formELements}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-layout-board-split' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/mui-table`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].muiTables}
          </MenuItem>
        </SubMenu>
        {/* <SubMenu label={dictionary['navigation'].charts} icon={<i className='tabler-chart-donut-2' />}>
          <MenuItem href={`/${locale}/charts/apex-charts`} icon={<i className='tabler-chart-ppf' />}>
            {dictionary['navigation'].apex}
          </MenuItem>
          <MenuItem href={`/${locale}/charts/recharts`} icon={<i className='tabler-chart-sankey' />}>
            {dictionary['navigation'].recharts}
          </MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].others} icon={<i className='tabler-dots' />}>
          <MenuItem
            icon={<i className='tabler-cards' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/foundation`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].foundation}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-atom' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/components`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].components}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-list-search' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/menu-examples/overview`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].menuExamples}
          </MenuItem>
          <MenuItem
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
            href='#'
            icon={<i className='tabler-lifebuoy' />}
          >
            {dictionary['navigation'].raiseSupport}
          </MenuItem>
          <MenuItem
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
            icon={<i className='tabler-book-2' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}`}
          >
            {dictionary['navigation'].documentation}
          </MenuItem>
          <MenuItem
            suffix={<CustomChip label='New' size='small' color='info' round='true' />}
            icon={<i className='tabler-notification' />}
          >
            {dictionary['navigation'].itemWithBadge}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-link' />}
            href='#'
            target='_blank'
            suffix={<i className='tabler-external-link text-xl' />}
          >
            {dictionary['navigation'].externalLink}
          </MenuItem>
          <SubMenu label={dictionary['navigation'].menuLevels} icon={<i className='tabler-menu-2' />}>
            <MenuItem>{dictionary['navigation'].menuLevel2}</MenuItem>
            <SubMenu label={dictionary['navigation'].menuLevel2}>
              <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
              <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
            </SubMenu>
          </SubMenu>
          <MenuItem disabled>{dictionary['navigation'].disabledMenu}</MenuItem>
        </SubMenu> */}
      </Menu>
      {/* <Menu
        rootStyles={menuRootStyles(theme)}
        renderExpandIcon={({ level }) => <RenderExpandIcon level={level} />}
        menuItemStyles={menuItemStyles(theme, 'tabler-circle')}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        popoutMenuOffset={{
          mainAxis: ({ level }) => (level && level > 0 ? 14 : 12),
          alignmentAxis: 0
        }}
        verticalMenuProps={{
          menuItemStyles: verticalMenuItemStyles(verticalNavOptions, theme),
          renderExpandIcon: ({ open }) => (
            <RenderVerticalExpandIcon open={open} transitionDuration={transitionDuration} />
          ),
          renderExpandedMenuItemIcon: { icon: <i className='tabler-circle text-xs' /> },
          menuSectionStyles: verticalMenuSectionStyles(verticalNavOptions, theme)
        }}
      >
        <GenerateHorizontalMenu menuData={menuData(dictionary)} />
      </Menu> */}
    </HorizontalNav>
  )
}

export default HorizontalMenu
