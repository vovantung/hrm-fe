'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'
import { format, isValid, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// Component Imports
import PaginationTXU from '@/views/admin/PaginationTXU'
import ListStatusWordmark from '@/components/erp/ListStatusWordmark'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Local Imports
import type { PayslipSummaryType } from './types'
import { formatDate, formatMoney, formatNumber, payslipPaymentStatusLabel } from './types'

const PAGE_SIZE = 3

type JournalType = {
  id: number
  name?: string | null
  code?: string | null
  type?: string | null
}

// VI: Danh sách phiếu lương kiểu list view hr.payslip của Odoo:
//     Employee | Period | Pay Structure | Worked Paid Days | Basic | Gross | Net | Status,
//     kèm tổng cộng cuối bảng và hành động chọn nhiều phiếu để Trả lương (POST /hrm/hr/payslips/pay).
// EN: Payslip list in the style of Odoo's hr.payslip list view, with footer totals and a bulk Pay action.
const PhieuLuongList = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột chỉ ẩn hiển thị — dữ liệu state nguyên vẹn, không persist (không lưu lựa chọn).
  // EN: Column show/hide only hides display — state data stays intact, nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  const [payslips, setPayslips] = useState<PayslipSummaryType[]>([])
  const [payslipsOfPage, setPayslipsOfPage] = useState<PayslipSummaryType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [payDialogOpen, setPayDialogOpen] = useState<boolean>(false)
  const [journals, setJournals] = useState<JournalType[]>([])
  const [journalId, setJournalId] = useState<string>('')
  const [paymentDate, setPaymentDate] = useState<string>(new Date().toISOString().slice(0, 10))

  const [paymentReference, setPaymentReference] = useState<string>(
    `PAYROLL-${new Date().toISOString().slice(0, 7)}`
  )

  const [paying, setPaying] = useState<boolean>(false)

  function onChangePage(payslipsOfPage_: any) {
    setPayslipsOfPage(payslipsOfPage_)
  }

  async function loadData(keyword: string = searchText, state: string = stateFilter) {
    setLoading(true)
    setError('')
    setNotice('')

    try {
      const query = new URLSearchParams({ limit: '100', offset: '0', sortBy: 'id', sortDir: 'desc' })

      if (keyword.trim()) {
        query.set('q', keyword.trim())
      }

      if (state) {
        query.set('state', state)
      }

      const res = await fetch(`${erpUrl}/hrm/hr/payslips/search?${query.toString()}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(
          json?.message ||
            t.erpApiPayslipsSearchRestartMessage(res.status, erpUrl)
        )
      }

      // VI: Endpoint HR trả PageResponse trần { items, totalCount }; chấp nhận cả dạng bọc ApiResponse để an toàn.
      // EN: HR endpoints return a bare PageResponse { items, totalCount }; also accept the ApiResponse envelope.
      const page = json?.data && !json?.items ? json.data : json
      const items = (page?.items ?? []) as PayslipSummaryType[]

      setPayslips(items)
      setSelectedIds(new Set())
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setPayslips([])
      setPayslipsOfPage([])
    } finally {
      setLoading(false)
    }
  }

  async function loadJournals() {
    try {
      const res = await fetch(`${erpUrl}/api/config/journals?limit=100&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return

      const json = await res.json()
      const all = (json?.data?.items ?? []) as JournalType[]
      const cashBank = all.filter(journal => journal.type === 'cash' || journal.type === 'bank')

      setJournals(cashBank.length > 0 ? cashBank : all)
    } catch {
      // VI: Danh sách sổ nhật ký là dữ liệu phụ cho dialog trả lương — lỗi thì dialog vẫn mở với danh sách trống.
      // EN: The journal list is auxiliary for the pay dialog — on failure the dialog still opens empty.
    }
  }

  // VI: Debounce tìm kiếm 400ms; đổi bộ lọc trạng thái cũng tải lại ngay.
  // EN: 400ms search debounce; changing the state filter reloads immediately too.
  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(searchText, stateFilter)
    }, 400)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, stateFilter])

  useEffect(() => {
    loadJournals()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const openDetail = (id: number) => {
    router.push(`${pathname}/${id}`)
  }

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev)

      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }

      return next
    })
  }

  const toggleSelectPage = () => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      const pageIds = payslipsOfPage.map(payslip => payslip.id)
      const allSelected = pageIds.every(id => next.has(id))

      if (allSelected) {
        pageIds.forEach(id => next.delete(id))
      } else {
        pageIds.forEach(id => next.add(id))
      }

      return next
    })
  }

  async function handlePay() {
    if (selectedIds.size === 0 || !journalId) return

    setPaying(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/payslips/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payslipIds: [...selectedIds],
          journalId: Number(journalId),
          paymentDate: paymentDate || null,
          reference: paymentReference.trim() || null
        })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const paidCount = selectedIds.size

      setPayDialogOpen(false)
      await loadData(searchText, stateFilter)
      setNotice(t.paidSalaryForPayslipsMessage(paidCount))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.payPayslipFailed)
    } finally {
      setPaying(false)
    }
  }

  const sumBasic = payslips.reduce((sum, p) => sum + (p.basicWage ?? 0), 0)
  const sumGross = payslips.reduce((sum, p) => sum + (p.grossWage ?? 0), 0)
  const sumNet = payslips.reduce((sum, p) => sum + (p.netWage ?? 0), 0)

  const allPageSelected =
    payslipsOfPage.length > 0 && payslipsOfPage.every(payslip => selectedIds.has(payslip.id))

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
        //     0.85rem) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — thanh cuộn nằm trong vùng bảng bên dưới, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the old
        //     0.8rem page standard as requested, applying the size of the Product/Employee/Category/report
        //     pages that already moved to 0.85rem) like the report pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the scrollbar lives in the table area below; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.payslip}</Typography>
        </Box>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* VI: Cụm nút Tải lại + Tạo phiếu lương đặt ở hàng tiêu đề, ngay bên TRÁI nút đóng/mở panel lịch sử (ngăn cách bằng dấu ngắt dọc; thay
              vì Tạo phiếu lương ở header tách xa phía trên), cùng định dạng sắp xếp của trang danh sách sản phẩm/
              nhân viên: IconButton viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở tooltip +
              aria-label; Tải lại bọc span và hiện spinner 20px lúc đang tải.
              EN: Reload + Create-payslip buttons grouped side by side on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider; instead of Create alone in the header above), in the same arrangement as the product/
              employee list pages: bordered divider IconButton, 32x32 box (size small, 20px icon) — full labels in
              tooltip + aria-label; Reload is span-wrapped with a 20px spinner while loading. */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Tooltip title={t.reload}>
              <span>
                <IconButton
                  size='small'
                  onClick={() => loadData()}
                  disabled={loading}
                  aria-label={t.reload}
                  sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
                >
                  {loading ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-refresh' />}
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title={t.createPayslip}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createPayslip}
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                <i className='tabler-plus' />
              </IconButton>
            </Tooltip>
          </Box>

          {/* VI: Dấu ngắt dọc giữa cụm nút hành động và nút đóng/mở panel lịch sử. */}
          {/* EN: Vertical divider separating the action buttons from the history-panel toggle. */}
          <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
          <UserHistoryToggleButton />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước bộ lọc Trạng thái.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the status filter. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByPayslipNamePh}
          placeholder='VD: Simon, Payslip…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.status}</InputLabel>
          <Select label={t.status} value={stateFilter} onChange={event => setStateFilter(event.target.value)}>
            <MenuItem value=''>{t.all}</MenuItem>
            <MenuItem value='draft'>{t.draftParen}</MenuItem>
            <MenuItem value='validated'>{t.validatedParen}</MenuItem>
            <MenuItem value='paid'>{t.paidParen}</MenuItem>
            <MenuItem value='cancel'>{t.cancelledParen}</MenuItem>
          </Select>
        </FormControl>
        {/* VI: Nút Trả lương giữ dạng chữ (không chuyển icon-only như Tải lại/Tạo mới) vì nhãn mang số phiếu đã
            chọn "Trả lương (n)" cần đọc được ngay; nút Tải lại cũ dạng chữ đã chuyển lên cụm icon ở đầu thanh.
            EN: The Pay button keeps its text form (not icon-only like Reload/Create) because its label carries the
            selected count "Trả lương (n)" that must stay readable at a glance; the old text Reload button moved
            up into the icon group at the toolbar start. */}
        <Button
          variant='contained'
          color='success'
          startIcon={<i className='tabler-cash' />}
          disabled={selectedIds.size === 0}
          onClick={() => setPayDialogOpen(true)}
        >
          {t.paySelectedPayslipsLabel(selectedIds.size)}
        </Button>
      </Box>

      {error && (
        <Alert severity='error' sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {notice && (
        <Alert severity='success' sx={{ mb: 3 }} onClose={() => setNotice('')}>
          {notice}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <TableContainer
            sx={{
              flex: 1,
              minHeight: 0,
              minWidth: 0,

              // VI: Vùng bảng cuộn bên trong trang cố định (thanh cuộn không xuất hiện ở trang lớn);
              //     minWidth: 0 để vùng bảng co theo khung và cuộn ngang nội bộ thay vì tràn/bị cắt ở mép phải.
              // EN: The table area scrolls inside the fixed-height page (no scrollbar on the outer page);
              //     minWidth: 0 lets the table area shrink to the frame and scroll horizontally internally instead of overflowing/getting clipped at the right edge.
              overflowY: 'auto',
              overflowX: 'auto'
            }}
          >
            <Table
              size='small'
              sx={theme => ({
                // VI: Định dạng cột/dòng như bảng Bút toán: gạch trên cùng solid divider, nét chấm dọc alpha 0.08 giữa
                //     các cột (nhạt hơn đường kẻ dòng); không chấm ở ranh giới trước cột nút "Chọn cột hiển thị" ở cuối bảng.
                // EN: Column/row format like the journal tables: solid divider top rule, alpha-0.08 dotted vertical
                //     separators between columns (lighter than the row lines); no dot at the boundary before the
                //     trailing "Choose displayed columns" button column.
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTableCell-root:not(:last-of-type):not(:nth-last-of-type(2))': {
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                },

                // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo
                //     yêu cầu áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm
                //     nhất (đen theme sáng, trắng theme tối) như các trang báo cáo.
                // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem
                //     page standard as requested, applying the size of the Product/Employee/Category/report pages)
                //     and strongest text color (black in light theme, white in dark) like the report pages.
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
                  <TableCell padding='checkbox'>
                    <Checkbox checked={allPageSelected} onChange={toggleSelectPage} size='small' />
                  </TableCell>
                  {isColumnVisible('employee') && <TableCell>{t.employee}</TableCell>}
                  {isColumnVisible('period') && <TableCell>{t.payrollPeriod}</TableCell>}
                  {isColumnVisible('struct') && <TableCell>{t.payrollStructure}</TableCell>}
                  {isColumnVisible('workedDays') && <TableCell align='right'>{t.paidWorkedDays}</TableCell>}
                  {isColumnVisible('basicWage') && <TableCell align='right'>{t.basicSalary}</TableCell>}
                  {isColumnVisible('grossWage') && <TableCell align='right'>{t.totalIncome}</TableCell>}
                  {isColumnVisible('netWage') && <TableCell align='right'>{t.netPay}</TableCell>}
                  {isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                  {/* VI: Cột Thanh toán (2026-12-21): trạng thái thanh toán của phiếu hiển thị tại phần phiếu
                      lương — not_paid/partial/paid BE suy từ đối soát dòng 334*, tách khỏi cột Trạng thái
                      (vòng đời phiếu draft/validated/paid); phiếu trả một phần hiện "Trả một phần" ở đây dù
                      cột Trạng thái vẫn validated. Thiếu trường (BE cũ/phiếu chưa có bút toán) hiện "—".
                      EN: Payment column (2026-12-21): the payslip's payment status lives on the payslip —
                      not_paid/partial/paid derived by the BE from 334* reconciliations, separate from the
                      Status column (the draft/validated/paid lifecycle); a partly paid payslip shows
                      "Trả một phần" here while Status stays validated. Missing fields (older BE / no entry
                      yet) render "—". */}
                  {isColumnVisible('paymentStatus') && <TableCell align='center'>{t.payment}</TableCell>}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'select', label: t.selectPayslipLabel }]}
                    options={[
                      { key: 'employee', label: t.employee },
                      { key: 'period', label: t.payrollPeriod },
                      { key: 'struct', label: t.payrollStructure },
                      { key: 'workedDays', label: t.paidWorkedDays },
                      { key: 'basicWage', label: t.basicSalary },
                      { key: 'grossWage', label: t.totalIncome },
                      { key: 'netWage', label: t.netPay },
                      { key: 'state', label: t.status },
                      { key: 'paymentStatus', label: t.payment }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {payslipsOfPage.map(payslip => {
                  return (
                    <TableRow
                      key={payslip.id}
                      hover
                      selected={selectedIds.has(payslip.id)}
                      onClick={() => openDetail(payslip.id)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell padding='checkbox' onClick={event => event.stopPropagation()}>
                        {/* VI: P1-1: chỉ phiếu đã validated (done/verify là từ vựng cũ) mới trả lương được —
                            BE chặn phiếu draft/paid/cancel; khoá checkbox tại FE cho khỏi chọn nhầm rồi nhận lỗi.
                            EN: P1-1: only validated payslips (done/verify are legacy spellings) can be paid —
                            the BE refuses draft/paid/cancel; disabling the checkbox here prevents a doomed selection. */}
                        <Checkbox
                          size='small'
                          checked={selectedIds.has(payslip.id)}
                          disabled={!(payslip.state ?? '').trim().toLowerCase().match(/^(validated|done|verify)$/)}
                          onChange={() => toggleSelect(payslip.id)}
                        />
                      </TableCell>
                      {isColumnVisible('employee') && (
                        <TableCell>
                          {/* VI: Cả hai dòng trong ô Nhân viên đều chốt 0.85rem như ô bảng của các trang khác — trước
                              đây tên nhân viên ăn cỡ body1 của theme (~1rem) và tên phiếu ăn caption (0.75rem) nên
                              lệch chuẩn trang; phân cấp giữa hai dòng giờ chỉ còn ở độ đậm chữ.
                              EN: Both lines of the Employee cell are pinned to 0.85rem like the other pages' table
                              cells — previously the employee name took the theme body1 size (~1rem) and the payslip
                              name the caption size (0.75rem), both off-standard; the hierarchy between the lines is
                              now weight only. */}
                          <Typography sx={theme => ({ fontWeight: 500, fontSize: '0.85rem', color: theme.palette.mode === 'light' ? '#000000' : '#ffffff' })}>
                            {payslip.employeeName ?? '—'}
                          </Typography>
                          <Typography variant='caption' sx={theme => ({ fontSize: '0.85rem', color: theme.palette.mode === 'light' ? '#000000' : '#ffffff' })}>
                            {payslip.name ?? t.payslipRefLabel(payslip.id)}
                          </Typography>
                        </TableCell>
                      )}
                      {isColumnVisible('period') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {formatDate(payslip.dateFrom)} → {formatDate(payslip.dateTo)}
                        </TableCell>
                      )}
                      {/* VI: Cột Cấu trúc lương hiện structName BE trả về: cấu trúc của chính phiếu, phiếu cũ
                          trỏ tới cấu trúc đã bị xoá thì BE rơi xuống cấu trúc gắn trực tiếp trên nhân viên —
                          không còn qua loại cấu trúc (xem chú thích ở types.ts). FE không tự resolve.
                          EN: The structure column shows the BE-returned structName: the payslip's own structure,
                          with BE falling back to the employee's directly attached structure for legacy payslips
                          pointing at a deleted structure — no longer via a structure type (see types.ts).
                          The FE does no resolution of its own. */}
                      {isColumnVisible('struct') && <TableCell>{payslip.structName ?? '—'}</TableCell>}
                      {isColumnVisible('workedDays') && (
                        <TableCell align='right'>{formatNumber(locale, payslip.sumWorkedPaidDays)}</TableCell>
                      )}
                      {isColumnVisible('basicWage') && (
                        <TableCell align='right'>{formatMoney(locale, payslip.basicWage)}</TableCell>
                      )}
                      {isColumnVisible('grossWage') && (
                        <TableCell align='right'>{formatMoney(locale, payslip.grossWage)}</TableCell>
                      )}
                      {isColumnVisible('netWage') && (
                        <TableCell align='right' sx={{ fontWeight: 700 }}>
                          {formatMoney(locale, payslip.netWage)}
                        </TableCell>
                      )}
                      {isColumnVisible('state') && (
                        <TableCell>
                          {/* VI: Cột Trạng thái dùng wordmark dùng chung ListStatusWordmark (cùng định dạng danh sách Bút toán) hiện NGUYÊN giá trị state API trả, không map nhãn qua payslipStateMeta.
                              EN: Status uses the shared ListStatusWordmark (same format as the journal list), showing the RAW state value from the API with no label mapping via payslipStateMeta. */}
                          <ListStatusWordmark value={payslip.state} ariaLabelPrefix={t.payslipStatusAria} />
                        </TableCell>
                      )}
                      {isColumnVisible('paymentStatus') && (
                        <TableCell align='center' sx={{ whiteSpace: 'nowrap' }}>
                          {payslipPaymentStatusLabel(locale, payslip.paymentStatus)}
                        </TableCell>
                      )}
                      <TableCell />
                    </TableRow>
                  )
                })}
                {payslipsOfPage.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noPayslipsMatchSearch}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              {payslips.length > 0 && (
                <TableFooter>
                  <TableRow>
                    <TableCell
                      colSpan={
                        1 +
                        (isColumnVisible('employee') ? 1 : 0) +
                        (isColumnVisible('period') ? 1 : 0) +
                        (isColumnVisible('struct') ? 1 : 0) +
                        (isColumnVisible('workedDays') ? 1 : 0)
                      }
                      sx={{ fontWeight: 600 }}
                    >
                      {t.loadedPayslipsTotalLabel(payslips.length)}
                    </TableCell>
                    {isColumnVisible('basicWage') && (
                      <TableCell align='right' sx={{ fontWeight: 700 }}>
                        {formatMoney(locale, sumBasic)}
                      </TableCell>
                    )}
                    {isColumnVisible('grossWage') && (
                      <TableCell align='right' sx={{ fontWeight: 700 }}>
                        {formatMoney(locale, sumGross)}
                      </TableCell>
                    )}
                    {isColumnVisible('netWage') && (
                      <TableCell align='right' sx={{ fontWeight: 700 }}>
                        {formatMoney(locale, sumNet)}
                      </TableCell>
                    )}
                    {isColumnVisible('state') && <TableCell />}
                    <TableCell />
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </TableContainer>

          {payslips.length > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', mt: 4 }}>
              <PaginationTXU shape='rounded' color='primary' pageSize={PAGE_SIZE} items={payslips} onChangePage={onChangePage} />
            </Box>
          )}
        </>
      )}

      <Dialog open={payDialogOpen} onClose={() => !paying && setPayDialogOpen(false)} fullWidth maxWidth='sm'>
        <DialogTitle>{t.payForPayslipsTitle(selectedIds.size)}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 2 }}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.payrollJournalDoc}</InputLabel>
              <Select label={t.payrollJournalDoc} value={journalId} onChange={event => setJournalId(event.target.value)}>
                {journals.map(journal => (
                  <MenuItem key={journal.id} value={String(journal.id)}>
                    {journal.name ?? `Journal #${journal.id}`}
                    {journal.code ? ` (${journal.code})` : ''}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.paymentDate}
                format='yyyy-MM-dd'
                value={paymentDate ? parseISO(paymentDate) : null}
                onChange={value => {
                  setPaymentDate(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
                }}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
              />
            </LocalizationProvider>
            <TextField
              fullWidth
              size='small'
              label={t.referenceLabel}
              value={paymentReference}
              onChange={event => setPaymentReference(event.target.value)}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setPayDialogOpen(false)} disabled={paying}>{t.cancel}</Button>
          <Button variant='contained' color='success' onClick={handlePay} disabled={paying || !journalId}>
            {paying ? t.payingSalaryLabel : t.confirmSalaryPaymentLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhieuLuongList
