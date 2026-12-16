'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { alpha, useTheme } from '@mui/material/styles'

import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'

// Local Imports
import type { PayslipDetailType } from './types'
import { formatDate, formatMoney, formatNumber, payslipStateMeta } from './types'

type OptionType = {
  id: number
  name?: string | null
}

// VI: Trang chi tiết phiếu lương theo mẫu form hr.payslip của Odoo (chỉ đọc):
//     header có summary Thực nhận/Ngày công, các tab bảng Ngày công | Tính lương | Nhập liệu | Thông tin khác.
//     ERP chưa có API sửa/tính lại (Compute/Validate) phiếu nên trang này không có nút Lưu.
// EN: Payslip detail page following Odoo's hr.payslip form (read-only): header with Net/Worked summary,
//     tabbed tables Worked Days | Salary Lines | Inputs | Other Information.
//     The ERP has no edit/recompute (Compute/Validate) endpoint yet, so this page has no Save button.
// VI: Ánh xạ state của ERP sang chỉ số bước trên statusbar 3 đoạn kiểu Odoo (Nháp → Đã xác nhận → Đã trả lương).
//     Trạng thái lạ (cancel, done…) trả -1: không đoạn nào sáng, header sẽ hiện chip trạng thái thô thay thế.
// EN: Map the ERP state to a step index on the 3-segment Odoo-style statusbar (Draft → Validated → Paid).
//     Unknown states (cancel, done…) return -1: no segment is lit and the header falls back to a raw state chip.
function payslipStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'validated':
    case 'done':
    case 'verify':
      return 1
    case 'paid':
      return 2
    default:
      return -1
  }
}

// VI: Nhãn 3 đoạn hiển thị nguyên văn giá trị state trong DB ("draft" | "validated" | "paid"), không dịch.
// EN: The 3 segment labels show the raw DB state values ("draft" | "validated" | "paid"), untranslated.
const PAYSLIP_STATUS_STEPS = [
  { key: 'draft', label: 'draft' },
  { key: 'validated', label: 'validated' },
  { key: 'paid', label: 'paid' }
]

// VI: Thanh trạng thái 3 đoạn mũi tên kiểu statusbar của Odoo, phối màu nhạt: đoạn hiện tại nền primary pha loãng
//     đậm nhất trong ba đoạn nhưng vẫn nhạt, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — cả ba khít liền nhau
//     và bo góc ngoài 2px. Màu đi theo theme (sáng/tối) như các tab.
// EN: 3-segment arrow statusbar in the Odoo style with a pale palette: the current step uses the strongest but
//     still light primary tint, completed steps are paler, upcoming steps are the most muted — all three sit
//     tight together with 2px rounded outer corners. Colors follow the theme like the tabs.
const PayslipStatusBar = ({ state }: { state?: string | null }) => {
  const theme = useTheme()
  const activeIndex = payslipStateStepIndex(state)
  const isLight = theme.palette.mode === 'light'

  // VI: Góc ngoài cắt 2px trong polygon để tạo cảm giác bo tròn 2px (clip-path ghi đè border-radius thông thường).
  // EN: Outer corners are cut by 2px in the polygons to mimic a 2px radius (clip-path overrides border-radius).
  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label='Trạng thái phiếu lương'>
      {PAYSLIP_STATUS_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex

        return (
          <Box
            key={step.key}
            sx={{
              // VI: Khoảng trống NHÌN THẤY giữa hai đoạn = độ sâu hõm mũi tên (8px) + độ chồng lấn (-6px) = 2px.
              //     Đặt gap thuần 1px mà không chồng lấn sẽ ra dải trống 8+1=9px — đó là lý do trước đây trông vẫn xa.
              // EN: The VISIBLE gap between segments = arrow notch depth (8px) + overlap (-6px) = 2px.
              //     A plain 1px flex gap without overlap yields a 8+1=9px visible strip — why it still looked far.
              ml: index === 0 ? 0 : '-6px',

              // VI: Đoạn cao 28px (chuỗi giảm 34px → 30px → 28px); bề ngang tối thiểu giảm theo tỷ lệ
              //     {xs: 85, sm: 92} → {xs: 80, sm: 87} và đệm ngang thu lại cho cân đối với chiều cao mới.
              // EN: Segments are 28px tall (34px → 30px → 28px); min width shrinks in proportion
              //     {xs: 85, sm: 92} → {xs: 80, sm: 87} and horizontal padding tightens to match.
              minWidth: { xs: 80, sm: 87 },
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: 1.5,
              pl: index === 0 ? 1.5 : 2.75,
              clipPath: clipPaths[index],
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
              fontSize: '0.85rem',
              fontWeight: isActive ? 600 : 500,
              color: isActive
                ? isLight
                  ? theme.palette.primary.main
                  : theme.palette.primary.light
                : isPast
                  ? 'text.primary'
                  : 'text.secondary',
              backgroundColor: isActive
                ? alpha(theme.palette.primary.main, isLight ? 0.16 : 0.28)
                : isPast
                  ? alpha(theme.palette.primary.main, isLight ? 0.08 : 0.14)
                  : isLight
                    ? 'action.hover'
                    : 'transparent'
            }}
          >
            {step.label}
          </Box>
        )
      })}
    </Box>
  )
}

const PhieuLuongDetail = ({ payslipId }: { payslipId: string }) => {
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  const [detail, setDetail] = useState<PayslipDetailType | null>(null)
  const [departmentNames, setDepartmentNames] = useState<Record<number, string>>({})
  const [jobNames, setJobNames] = useState<Record<number, string>>({})
  const [employeeDepartmentId, setEmployeeDepartmentId] = useState<number | null>(null)
  const [employeeJobId, setEmployeeJobId] = useState<number | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  async function fetchOptions(model: string): Promise<OptionType[]> {
    try {
      const res = await fetch(`${erpUrl}/api/config/${model}?limit=100&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return []

      const json = await res.json()

      return (json?.data?.items ?? []) as OptionType[]
    } catch {
      return []
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/payslips/${payslipId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(
          json?.message || `ERP API trả về HTTP ${res.status} (đã khởi động lại backend sau khi thêm API đọc phiếu lương chưa?)`
        )
      }

      const data = (json?.data && !json?.payslip ? json.data : json) as PayslipDetailType

      setDetail(data)

      // VI: tra tên Phòng ban/Chức danh của nhân viên từ danh mục cấu hình (phiếu chỉ mang employee_id).
      // EN: resolve the employee's Department/Job names from the configuration catalogs (the payslip only carries employee_id).
      const employeeId = data?.payslip?.employeeId

      const [departmentOptions, jobOptions] = await Promise.all([
        fetchOptions('departments'),
        fetchOptions('jobs')
      ])

      setDepartmentNames(
        Object.fromEntries(departmentOptions.filter(o => o.name).map(o => [o.id, o.name as string]))
      )
      setJobNames(Object.fromEntries(jobOptions.filter(o => o.name).map(o => [o.id, o.name as string])))

      if (employeeId != null) {
        try {
          const empRes = await fetch(`${erpUrl}/api/config/employees/${employeeId}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          if (empRes.ok) {
            const empJson = await empRes.json()
            const employee = empJson?.data

            setEmployeeDepartmentId(employee?.department_id ?? null)
            setEmployeeJobId(employee?.job_id ?? null)
          }
        } catch {
          // VI: Thông tin phòng ban/chức danh là phụ — lỗi thì hiển thị "—".
          // EN: Department/job information is auxiliary — on failure they show as "—".
        }
      }
    } catch (exception) {
      setError(
        exception instanceof Error
          ? `${exception.message}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`
          : 'Không gọi được ERP API'
      )
      setDetail(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payslipId])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    )
  }

  const payslip = detail?.payslip
  const stateMeta = payslipStateMeta(payslip?.state)

  const workedDaysTab = (
    <TableContainer>
      <Table
        size='small'
        sx={theme => ({
          // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo yêu cầu
          //     áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm nhất (đen theme
          //     sáng, trắng theme tối) như các trang báo cáo.
          // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem page
          //     standard as requested, applying the size of the Product/Employee/Category/report pages) and
          //     strongest text color (black in light theme, white in dark) like the report pages.
          '& .MuiTableCell-root': {
            fontSize: '0.85rem',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
          }
        })}
      >
        <TableHead>
          <TableRow>
            <TableCell>Loại ngày công</TableCell>
            <TableCell>Mã</TableCell>
            <TableCell align='right'>Số ngày</TableCell>
            <TableCell align='right'>Số giờ</TableCell>
            <TableCell align='right'>Thành tiền</TableCell>
            <TableCell>Trả lương</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(detail?.workedDays ?? []).map(day => (
            <TableRow key={day.id} hover>
              <TableCell>{day.name ?? '—'}</TableCell>
              <TableCell>{day.code ?? '—'}</TableCell>
              <TableCell align='right'>{formatNumber(day.numberOfDays)}</TableCell>
              <TableCell align='right'>{formatNumber(day.numberOfHours)}</TableCell>
              <TableCell align='right'>{formatMoney(day.amount)}</TableCell>
              <TableCell>
                <Chip
                  size='small'
                  variant='outlined'
                  label={day.isPaid ? 'Có trả' : 'Không trả'}
                  color={day.isPaid ? 'success' : 'default'}
                />
              </TableCell>
            </TableRow>
          ))}
          {(detail?.workedDays ?? []).length === 0 && (
            <TableRow>
              <TableCell colSpan={6} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                Phiếu lương này chưa có dòng ngày công.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )

  const inputsTab = (
    <TableContainer>
      <Table
        size='small'
        sx={theme => ({
          // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo yêu cầu
          //     áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm nhất (đen theme
          //     sáng, trắng theme tối) như các trang báo cáo.
          // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem page
          //     standard as requested, applying the size of the Product/Employee/Category/report pages) and
          //     strongest text color (black in light theme, white in dark) like the report pages.
          '& .MuiTableCell-root': {
            fontSize: '0.85rem',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
          }
        })}
      >
        <TableHead>
          <TableRow>
            <TableCell>Mã nhập liệu</TableCell>
            <TableCell>Tên</TableCell>
            <TableCell align='right'>Số tiền</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(detail?.inputs ?? []).map(input => (
            <TableRow key={input.id} hover>
              <TableCell>{input.code ?? '—'}</TableCell>
              <TableCell>{input.name ?? '—'}</TableCell>
              <TableCell align='right'>{formatMoney(input.amount)}</TableCell>
            </TableRow>
          ))}
          {(detail?.inputs ?? []).length === 0 && (
            <TableRow>
              <TableCell colSpan={3} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                Phiếu lương này không có dòng nhập liệu điều chỉnh.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )

  const linesTab = (
    <TableContainer>
      <Table
        size='small'
        sx={theme => ({
          // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo yêu cầu
          //     áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm nhất (đen theme
          //     sáng, trắng theme tối) như các trang báo cáo.
          // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem page
          //     standard as requested, applying the size of the Product/Employee/Category/report pages) and
          //     strongest text color (black in light theme, white in dark) like the report pages.
          '& .MuiTableCell-root': {
            fontSize: '0.85rem',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
          }
        })}
      >
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Mã</TableCell>
            <TableCell>Tên dòng lương</TableCell>
            <TableCell align='right'>Số lượng</TableCell>
            <TableCell align='right'>Tỷ lệ (%)</TableCell>
            <TableCell align='right'>Đơn giá/Số tiền</TableCell>
            <TableCell align='right'>Thành tiền</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(detail?.lines ?? []).map(line => (
            <TableRow key={line.id} hover>
              <TableCell>{line.sequence ?? '—'}</TableCell>
              <TableCell>{line.code ?? '—'}</TableCell>
              <TableCell>{line.name ?? '—'}</TableCell>
              <TableCell align='right'>{formatNumber(line.quantity)}</TableCell>
              <TableCell align='right'>{formatNumber(line.rate)}</TableCell>
              <TableCell align='right'>{formatMoney(line.amount)}</TableCell>
              <TableCell align='right' sx={{ fontWeight: 600 }}>
                {formatMoney(line.total)}
              </TableCell>
            </TableRow>
          ))}
          {(detail?.lines ?? []).length === 0 && (
            <TableRow>
              <TableCell colSpan={7} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                Phiếu lương này chưa có dòng tính lương.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )

  // VI: Ô chỉ đọc theo thang lưới như chi tiết nhân viên: <600px 1 cột, 600–899px 2 cột (sm=6),
  //     ≥900px 3 cột (md=4); trước đây chỉ xs=12/md=6 nên thu hẹp nhảy thẳng 2 → 1 cột.
  // EN: Read-only cells use the employee-detail grid ladder: 1 column <600px, 2 columns at 600–899px
  //     (sm=6), 3 columns ≥900px (md=4); previously xs=12/md=6 jumped straight from 2 to 1 column.
  // VI: Ô chỉ đọc không dùng disabled (chữ sẽ bị làm mờ màu disabled) — giữ readOnly để giá trị hiện đậm như
  //     trường readonly của Odoo và vẫn chọn/copy được.
  // EN: Read-only cells avoid `disabled` (which washes the text into the disabled color) — readOnly keeps
  //     values full-strength like Odoo readonly fields and still allows selection/copy.
  const readOnlyField = (label: string, value: React.ReactNode) => (
    <Grid item xs={12} sm={6} md={4}>
      <TextField
        fullWidth
        size='small'
        label={label}
        value={value ?? '—'}
        InputProps={{ readOnly: true }}
        InputLabelProps={{ shrink: true }}
      />
    </Grid>
  )

  const otherTab = (
    <Grid container spacing={4}>
      {readOnlyField('Nhân viên', payslip?.employeeName ?? '—')}
      {readOnlyField(
        'Phòng ban',
        employeeDepartmentId != null ? (departmentNames[employeeDepartmentId] ?? `#${employeeDepartmentId}`) : '—'
      )}
      {readOnlyField(
        'Chức danh (Job)',
        employeeJobId != null ? (jobNames[employeeJobId] ?? `#${employeeJobId}`) : '—'
      )}
      {readOnlyField('Công ty', payslip?.companyId != null ? `#${payslip.companyId}` : '—')}
      {readOnlyField('Kỳ lương', `${formatDate(payslip?.dateFrom)} → ${formatDate(payslip?.dateTo)}`)}
      {readOnlyField('Cấu trúc lương', payslip?.structName ?? (payslip?.structId != null ? `#${payslip.structId}` : '—'))}
      {readOnlyField('Ngày ghi sổ (Accounting Date)', formatDate(payslip?.accountingDate))}
      {readOnlyField('Sổ nhật ký lương (Journal)', payslip?.journalId != null ? `#${payslip.journalId}` : '—')}
      {readOnlyField('Bút toán (Journal Entry)', payslip?.moveId != null ? `#${payslip.moveId}` : '—')}
      {readOnlyField('Phiên bản lương (Contract/Version)', payslip?.versionId != null ? `#${payslip.versionId}` : '—')}
      {readOnlyField('Đợt trả lương (Pay Run)', payslip?.payslipRunId != null ? `#${payslip.payslipRunId}` : '—')}
      {readOnlyField('Tiền tệ (Currency)', payslip?.currencyId != null ? `#${payslip.currencyId}` : '—')}
      {readOnlyField('Tổng ngày công', formatNumber(payslip?.sumWorkedDays))}
      {readOnlyField('Tổng giờ công', formatNumber(payslip?.sumWorkedHours))}
    </Grid>
  )

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 4,

        // VI: Bo góc 2px — để chuỗi '2px' vì số nguyên trong MUI bị nhân với shape.borderRadius (4) thành 16px.
        // EN: 2px corner radius — use the string '2px' because numeric MUI radius is multiplied by shape.borderRadius (4) into 16px.
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0,

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ
        //     0.8rem theo yêu cầu áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo đã về
        //     0.85rem; header — tiêu đề, wordmark trạng thái, nút quay lại — giữ nguyên như trước, cùng cách
        //     trang chi tiết bút toán đã áp dụng) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — header cố định, phần tab bên dưới cuộn trong vùng riêng, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the old
        //     0.8rem page standard as requested, applying the size of the Product/Employee/Category/report
        //     pages that already moved to 0.85rem; the header — title, status wordmark, back button — stays
        //     as before, exactly as the journal-entry detail page applied it) like the report pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the header stays fixed, the tabs below scroll in their own area; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* VI: Dòng trên cùng: nút quay lại đứng trước nhan đề bên trái (trọn trong một dòng), wordmark trạng thái
          canh phải cùng hàng. Khối thực nhận/ngày công và dòng mô tả nằm ở dòng thứ hai ngay dưới hàng này.
          EN: Top row: back button before the heading on the left (both fully in one row), status wordmark
          right-aligned on the same row. Net-pay/days block and description line are on the second row below. */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Tooltip title='Quay lại danh sách'>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label='Quay lại danh sách'
              sx={{
                border: 1,
                borderColor: 'divider',

                // VI: Nút quay lại nhỏ hơn và cao đúng bằng segment wordmark trạng thái (28px) cho cân đối cùng hàng;
                //     glyph giữ cỡ icon chuẩn 20px (1.25rem) của nút small như các trang chi tiết khác.
                // EN: Smaller back button, exactly as tall as the status wordmark segments (28px) for a balanced row;
                //     the glyph keeps the standard 20px (1.25rem) small-button icon size of the other detail pages.
                width: 28,
                height: 28,
                p: 0,
                fontSize: '1.25rem',
                lineHeight: 1
              }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Typography variant='h5' sx={{ fontWeight: 600 }}>
                {payslip?.employeeName ?? 'Phiếu lương'}
                {payslip?.id != null ? ` #${payslip.id}` : ''}
              </Typography>
            </Box>
          </Box>
        </Box>
        {payslip && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', ml: 'auto' }}>
            <PayslipStatusBar state={payslip.state} />
            {payslipStateStepIndex(payslip.state) === -1 && payslip.state && (
              <Chip size='small' label={stateMeta.label} color={stateMeta.color} variant='outlined' sx={{ height: 28 }} />
            )}
            {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề (sau wordmark). */}
            {/* EN: Toggle for this page's own right history panel at the top-right, on the title row (after the wordmark). */}
            <UserHistoryToggleButton />
          </Box>
        )}
      </Box>

      {/* VI: Dòng thứ hai ngay dưới hàng trên cùng (khoảng cách 8px): dòng mô tả ("Payslip ... · Kỳ ...") nằm
          trên dòng riêng ngay dưới nút Quay lại ở mép trái (ngoài khối nhan đề nên nhan đề + nút quay lại
          trọn trong dòng trên); khối thực nhận/ngày công nằm ngay dưới wordmark canh phải, nội dung vẫn canh trái.
          EN: Second row right below the top row (8px gap): the description line ("Payslip ... · Kỳ ...") is
          on its own row directly under the back button at the left edge (outside the heading block, so
          heading + back button fill the top row alone); net-pay/days block sits right below the
          right-aligned wordmark, content still left-aligned. */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap', mt: 2 }}>
        {payslip && (
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {payslip.name ?? ''} · Kỳ {formatDate(payslip.dateFrom)} → {formatDate(payslip.dateTo)}
          </Typography>
        )}
        {payslip && (
          <Box sx={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant='h4' sx={{ fontWeight: 700 }}>
                {formatMoney(payslip.netWage)}
              </Typography>
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                Thực nhận (Net Salary)
              </Typography>
            </Box>
            <Box>
              <Typography variant='h6' sx={{ fontWeight: 600 }}>
                {formatNumber(payslip.sumWorkedPaidDays)} ngày
              </Typography>
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                Ngày công trả lương · {formatNumber(payslip.sumWorkedHours)} giờ
              </Typography>
            </Box>
          </Box>
        )}
      </Box>

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần tab cuộn bên trong khung cố định; minWidth: 0 + overflowX auto để nội dung rộng cuộn ngang trong khung thay vì tràn/cắt ở mép phải).
          EN: Internal scroll area like the report-page skeleton (fixed header above, tabs scroll inside the fixed frame; minWidth: 0 + overflowX auto let wide content scroll horizontally within the frame instead of overflowing/getting clipped at the right edge). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        {detail && (
          <>
            <Box sx={{ mt: 4 }}>
            {/* VI: Hàng tab dùng trọn bộ định dạng như trang chi tiết sản phẩm: các nút cách nhau 2px, thang nền
                primary đậm dần tới tab active đậm nhất, bo góc trên ngoài của tab đầu/cuối 2px, chiều cao 38px. */}
            {/* EN: Tab bar uses the full product-detail formatting: 2px gap between buttons, primary background
                ladder darkening to the active tab, 2px outer top corners, 38px height. */}
            <OdooTabs
              tabGap='2px'
              strongTabColors
              roundedTabCorners
              tabHeight={38}
              tabs={[
                { value: 'worked', label: 'Ngày công', icon: 'tabler-calendar-time', content: workedDaysTab },
                { value: 'lines', label: 'Tính lương', icon: 'tabler-cash', content: linesTab },
                { value: 'inputs', label: 'Nhập liệu', icon: 'tabler-file-text', content: inputsTab },
                { value: 'other', label: 'Thông tin khác', icon: 'tabler-info-circle', content: otherTab }
              ]}
            />
            </Box>
          </>
        )}
      </Box>
    </Card>
  )
}

export default PhieuLuongDetail
