'use client'

// React Imports
import { Fragment, useEffect, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import IconButton from '@mui/material/IconButton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'
import { format, isValid, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { alpha, type Theme } from '@mui/material/styles'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { useUiText } from '@/hooks/useUiText'

// VI: Dữ liệu Sổ cái từ GET /acc/general-ledger?dateFrom=&dateTo= (GeneralLedgerAccountDto phía Java, chỉ đọc):
//     mảng các tài khoản đã gom nhóm sẵn, mỗi tài khoản ôm danh sách bút toán trong kỳ kèm số dư lũy kế.
// EN: General Ledger data from GET /acc/general-ledger?dateFrom=&dateTo= (Java GeneralLedgerAccountDto, read-only):
//     accounts pre-grouped by the ERP, each holding its period journal lines with running balances.
type GeneralLedgerLineType = {
  date?: string | null
  moveName?: string | null
  partnerName?: string | null
  ref?: string | null
  journalCode?: string | null
  label?: string | null
  openingLine?: boolean | null
  debit?: number | null
  credit?: number | null
  runningBalance?: number | null
}

type GeneralLedgerAccountType = {
  accountId?: number | null
  accountCode?: string | null
  accountName?: string | null
  openingBalance?: number | null
  totalDebit?: number | null
  totalCredit?: number | null
  endingBalance?: number | null
  lines?: GeneralLedgerLineType[] | null
}

function formatMoney(value?: number | string | null): string {
  if (value == null || value === '') return '—'

  const num = typeof value === 'string' ? Number(value) : value

  if (Number.isNaN(num)) return String(value)

  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(num)
}

function formatDate(value?: string | null): string {
  if (!value) return '—'

  const parts = value.slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : value
}

// VI: Trang Sổ cái theo mẫu Odoo /odoo/general-ledger: gom bút toán theo tài khoản — nút tài khoản thu gọn hiện
//     tổng Nợ/Có và số dư cuối kỳ của nhóm ngay trên dòng nút, xổ ra thì dòng nút trống, các bút toán hiện bên dưới
//     (Sổ cái chung (Ngày · Nhật ký · Chứng từ · Diễn giải) | Đối tác | Phát sinh Nợ/Có | Số dư Nợ/Có). Sổ cái không
//     có dòng tính tổng theo từng tài khoản (không chép dòng Tổng theo tài khoản từ Bảng cân đối thử), chỉ có dòng
//     Tổng sổ cái chung ở cuối bảng. Số dư lũy kế ký số được tách
//     thành hai cột Số dư Nợ/Số dư Có như chuẩn sổ cái (không để cột Số dư ký số âm/dương); mọi cột tiền canh trái
//     thống nhất. Khung trang, dạng bảng/Print layout A4, font Odoo (system-sans, 0.85rem — tăng từ chuẩn 0.8rem
//     theo yêu cầu người dùng) và màu hover theo theme sao chép
//     nguyên định dạng của trang Bảng cân đối thử. ERP chỉ hỗ trợ lọc theo khoảng ngày nên trang chỉ có hai ô chọn
//     Từ ngày/Đến ngày (không dựng thêm bộ lọc chưa được backend hỗ trợ).
// EN: General Ledger page following Odoo's /odoo/general-ledger: journal lines grouped by account — a collapsed
//     account button shows the group's total Debit/Credit and ending balance on its own row; expanded, the button
//     row goes blank, its lines show below (General ledger (Date · Journal · Reference · Description) | Partner |
//     Period Debit/Credit | Debit/Credit balance). The ledger has no per-account total row (the Trial Balance
//     per-account total row is not copied) — only the final General ledger total row. The signed running balance
//     splits into Debit/Credit balance columns per ledger
//     convention (no single signed balance column); every money column is uniformly left-aligned. The page frame,
//     table/Print-layout A4 views, Odoo font (system-sans, 0.85rem — raised from the 0.8rem standard as
//     requested) and theme-based hover colors all copy the Trial Balance
//     page formats. The ERP only supports date-range filtering, so the page carries just From/To date pickers (no
//     unsupported backend filters are faked).
const SoCai = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const today = new Date().toISOString().slice(0, 10)

  const [dateFrom, setDateFrom] = useState<string>(`${today.slice(0, 4)}-01-01`)
  const [dateTo, setDateTo] = useState<string>(today)

  const [accounts, setAccounts] = useState<GeneralLedgerAccountType[]>([])
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const [viewMode, setViewMode] = useState<string>('a4')

  async function loadLedger(from: string = dateFrom, to: string = dateTo) {
    // VI: ERP bắt buộc Từ ngày <= Đến ngày; chặn ngay phía client để không gọi API lỗi.
    // EN: The ERP requires From <= To; guard client-side instead of calling a failing API.
    if (from && to && from > to) {
      setError(t.fromDateBeforeToDateMessage)

      return
    }

    setLoading(true)
    setError('')

    try {
      const query = new URLSearchParams({ dateFrom: from, dateTo: to })

      const res = await fetch(`${erpUrl}/acc/general-ledger?${query.toString()}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpGeneralLedgerHttpErrorMessage(res.status, erpUrl))
      }

      // VI: Endpoint general-ledger trả mảng tài khoản trần (không bọc ApiResponse) — chấp nhận cả dạng bọc data nếu có.
      // EN: The general-ledger endpoint returns a bare account array (no ApiResponse envelope) — also accept a data envelope.
      const ledger = (Array.isArray(json) ? json : (json?.data ?? [])) as GeneralLedgerAccountType[]

      // VI: Mặc định các nhóm tài khoản thu gọn khi tải trang — chỉ xổ ra khi người dùng bấm vào nút tài khoản.
      // EN: Account groups start collapsed on load — they expand only when the user clicks an account row.
      setExpanded(new Set())
      setAccounts(ledger)
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setAccounts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLedger()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const accountKey = (account: GeneralLedgerAccountType, index: number) =>
    account.accountCode ?? String(account.accountId ?? index)

  const toggleAccount = (key: string) => {
    setExpanded(prev => {
      const next = new Set(prev)

      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }

      return next
    })
  }

  const handlePrint = () => {
    if (viewMode !== 'a4') {
      setViewMode('a4')
    }

    setTimeout(() => window.print(), 350)
  }

  const sumDebit = accounts.reduce((sum, a) => sum + (a.totalDebit ?? 0), 0)
  const sumCredit = accounts.reduce((sum, a) => sum + (a.totalCredit ?? 0), 0)

  // VI: Tổng Số dư Nợ/Số dư Có của dòng Tổng sổ cái chung = cộng các số dư cuối kỳ dương / trị tuyệt đối các số dư cuối kỳ âm.
  // EN: Debit/Credit balance totals of the General ledger total row = sum of positive ending balances / absolute values of negative ones.
  const sumEndingDebit = accounts.reduce(
    (sum, a) => sum + ((a.endingBalance ?? 0) > 0 ? (a.endingBalance ?? 0) : 0),
    0
  )

  const sumEndingCredit = accounts.reduce(
    (sum, a) => sum + ((a.endingBalance ?? 0) < 0 ? -(a.endingBalance ?? 0) : 0),
    0
  )

  const balanced = Math.abs(sumDebit - sumCredit) < 0.005

  // VI: Hover của dạng tương tác dùng chung cho mọi dòng: nền NHẠT hơn + chữ đổi màu theo theme (xanh nhạt ở theme
  //     sáng, trắng sáng ở theme tối) nhưng GIỮ NGUYÊN độ đậm của dòng — giống hệt trang Bảng cân đối thử.
  // EN: Interactive hover shared by every row: PALER background + theme-based text color (pale blue in the light
  //     theme, bright white in the dark theme) while KEEPING the row's original weight — identical to the Trial
  //     Balance page.
  const getInteractiveHoverSx = (theme: Theme) => ({
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.06 : 0.14),
      '& .MuiTableCell-root, & .MuiTypography-root': {
        color: theme.palette.mode === 'light' ? theme.palette.primary.light : '#ffffff'
      }
    }
  })

  // VI: Bề rộng cột cố định cho 6 cột sổ cái (Sổ cái chung 42% | Đối tác 18% | Phát sinh Nợ 10% | Phát sinh Có 10% |
  //     Số dư Nợ 10% | Số dư Có 10%) để hàng tên cột thẳng với các cột số liệu ở cả dạng bảng lẫn Print layout.
  //     Mọi cột tiền (Phát sinh Nợ/Có và Số dư Nợ/Có) đều canh trái thống nhất ở cả tên cột lẫn giá trị (kể cả ô trống phía 0) để dễ đối soát.
  // EN: Fixed widths for the 6 ledger columns (General ledger 42% | Partner 18% | Period Debit 10% |
  //     Period Credit 10% | Debit balance 10% | Credit balance 10%) so the header rows align with the amount
  //     columns in both table and Print layout modes. All money columns (Period Debit/Credit and Debit/Credit
  //     balance) are uniformly left-aligned in both headers and values (including blank zero-side cells) for easy checking.
  const ledgerColGroup = (
    <colgroup>
      <col style={{ width: '42%' }} />
      <col style={{ width: '18%' }} />
      <col style={{ width: '10%' }} />
      <col style={{ width: '10%' }} />
      <col style={{ width: '10%' }} />
      <col style={{ width: '10%' }} />
    </colgroup>
  )

  // VI: Hàng tên cột hai tầng như Bảng cân đối thử: cột t.generalLedgerLabel gom Ngày · Nhật ký · Chứng từ · Diễn giải,
  //     cột Đối tác, rồi hai nhóm Phát sinh trong kỳ (Nợ/Có) và Số dư (Số dư Nợ/Số dư Có) — mọi tên cột tiền canh trái theo các dòng giá trị.
  // EN: Two-row header like the Trial Balance: the "General ledger" column merges Date · Journal · Reference ·
  //     Description, then Partner, then the Period group (Debit/Credit) and Balance group (Debit/Credit balance) —
  //     all money headers left-aligned following the value rows.
  const headerRow = (
    <>
      <TableRow>
        <TableCell rowSpan={2} sx={{ fontWeight: 700, verticalAlign: 'bottom' }}>{t.generalLedgerLabel}</TableCell>
        <TableCell rowSpan={2} sx={{ fontWeight: 700, verticalAlign: 'bottom' }}>{t.partner}</TableCell>
        <TableCell colSpan={2} align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.movementInPeriod}</TableCell>
        <TableCell colSpan={2} align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.balance}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.debit}</TableCell>
        <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.credit}</TableCell>
        <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.debit}</TableCell>
        <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.credit}</TableCell>
      </TableRow>
    </>
  )

  // VI: Số dư ký số tách thành hai cột như chuẩn sổ cái: số dương vào cột Số dư Nợ, số âm vào cột Số dư Có theo trị
  //     tuyệt đối; phía còn lại để trống. Không còn cột Số dư ký số âm/dương (và không tô đỏ số âm).
  // EN: The signed balance splits into two columns per ledger convention: positive into the Debit balance column,
  //     negative into the Credit balance column as absolute value; the other side stays blank. No single signed
  //     balance column remains (and negatives are no longer shown in red).
  const debitBalanceCell = (value?: number | null, fontWeight: number = 400) => (
    <TableCell align='left' sx={{ fontWeight, textAlign: 'left' }}>
      {(value ?? 0) > 0 ? formatMoney(value) : ''}
    </TableCell>
  )

  const creditBalanceCell = (value?: number | null, fontWeight: number = 400) => (
    <TableCell align='left' sx={{ fontWeight, textAlign: 'left' }}>
      {(value ?? 0) < 0 ? formatMoney(-(value ?? 0)) : ''}
    </TableCell>
  )

  const renderBodyRows = (interactive: boolean) => (
    <>
      {accounts.map((account, accountIndex) => {
        const key = accountKey(account, accountIndex)
        const isExpanded = expanded.has(key)
        const lines = account.lines ?? []

        // VI: Nút tài khoản thu gọn dùng kiểu chữ thường (400), xổ ra thì đậm (700) — như nút cha của Bảng cân đối thử.
        // EN: Collapsed account buttons use regular weight (400); expanded ones are bold (700) — like Trial Balance parents.
        const groupFontWeight = isExpanded ? 700 : 400

        return (
          <Fragment key={key}>
            <TableRow
              hover={interactive}
              onClick={() => toggleAccount(key)}
              sx={theme => ({
                cursor: interactive ? 'pointer' : 'default',
                fontWeight: groupFontWeight,
                ...(interactive ? getInteractiveHoverSx(theme) : {})
              })}
            >
              <TableCell colSpan={2}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <IconButton
                    className='no-print'
                    size='small'
                    sx={{
                      mr: 1,
                      p: 0.25,

                      // VI: Icon xổ/thu gọn nhỏ (1rem) như trang Bảng cân đối thử.
                      // EN: Small expand/collapse icon (1rem) like the Trial Balance page.
                      fontSize: '1rem',
                      lineHeight: 1
                    }}
                    aria-label={isExpanded ? t.collapseLabel : t.expandLabel}
                    onClick={event => {
                      event.stopPropagation()
                      toggleAccount(key)
                    }}
                  >
                    <i className={isExpanded ? 'tabler-chevron-down' : 'tabler-chevron-right'} />
                  </IconButton>
                  <Typography
                    component='span'
                    sx={theme => ({
                      fontWeight: groupFontWeight,
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                      fontSize: '0.85rem',
                      mr: 2,

                      // VI: Màu chữ đậm nhất ở dạng bảng (đen theme sáng, trắng theme tối); đen trên tờ A4 trắng ở dạng in.
                      // EN: Strongest text color in table mode (black in light theme, white in dark theme); black on the white A4 sheet in print mode.
                      color: interactive ? (theme.palette.mode === 'light' ? '#000000' : '#ffffff') : '#000000'
                    })}
                  >
                    {account.accountCode ?? ''}
                  </Typography>
                  <Typography
                    component='span'
                    sx={theme => ({
                      fontWeight: groupFontWeight,
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                      fontSize: '0.85rem',
                      color: interactive ? (theme.palette.mode === 'light' ? '#000000' : '#ffffff') : '#000000'
                    })}
                  >
                    {account.accountName ?? ''}
                  </Typography>
                </Box>
              </TableCell>

              {/* VI: Nút thu gọn hiện tổng của nhóm ngay trên dòng nút; xổ ra thì dòng nút trống. Sổ cái không có dòng tính tổng theo tài khoản. */}
              {/* EN: A collapsed button shows the group total on its own row; when expanded the button row is blank. The ledger has no per-account total row. */}
              {isExpanded ? (
                <>
                  <TableCell />
                  <TableCell />
                  <TableCell />
                  <TableCell />
                </>
              ) : (
                <>
                  <TableCell align='left'>{formatMoney(account.totalDebit)}</TableCell>
                  <TableCell align='left'>{formatMoney(account.totalCredit)}</TableCell>
                  {debitBalanceCell(account.endingBalance, groupFontWeight)}
                  {creditBalanceCell(account.endingBalance, groupFontWeight)}
                </>
              )}
            </TableRow>

            {isExpanded &&
              lines.map((line, lineIndex) => {
                const isOpeningLine = Boolean(line.openingLine)

                // VI: Cột t.generalLedgerLabel gom Ngày · Nhật ký · Chứng từ · Diễn giải của bút toán vào một ô.
                // EN: The "General ledger" column merges Date · Journal · Reference · Description of each line into one cell.
                const ledgerDescription = [
                  formatDate(line.date),
                  line.journalCode ?? '',
                  line.moveName ?? '',
                  isOpeningLine ? t.openingBalanceLabel : (line.label ?? line.ref ?? '')
                ]
                  .filter(Boolean)
                  .join(' · ')

                return (
                  <TableRow
                    key={`${key}-line-${lineIndex}`}
                    hover={interactive}
                    sx={theme => ({
                      fontWeight: 400,
                      ...(interactive ? getInteractiveHoverSx(theme) : {})
                    })}
                  >
                    {/* VI: Dòng bút toán con lùi vào một cấp: padding trái 72px (mã tài khoản cha bắt đầu ở ~44px gồm padding ô + nút xổ). */}
                    {/* EN: Child journal lines indent one level: 72px left padding (the parent account code starts at ~44px including cell padding + button). */}
                    <TableCell sx={{ pl: 9, ...(isOpeningLine ? { fontStyle: 'italic' } : {}) }}>
                      {ledgerDescription}
                    </TableCell>
                    <TableCell>{line.partnerName ?? ''}</TableCell>

                    {/* VI: Cột Nợ/Có để trống khi bằng 0 (phía ngược của bút toán) như sổ cái Odoo; số dư lũy kế tách cột Số dư Nợ/Số dư Có. */}
                    {/* EN: Debit/Credit stay blank when zero (the entry's opposite side) like Odoo's ledger; the running balance splits into Debit/Credit balance columns. */}
                    <TableCell align='left'>
                      {(line.debit ?? 0) > 0 ? formatMoney(line.debit) : ''}
                    </TableCell>
                    <TableCell align='left'>
                      {(line.credit ?? 0) > 0 ? formatMoney(line.credit) : ''}
                    </TableCell>
                    {debitBalanceCell(line.runningBalance)}
                    {creditBalanceCell(line.runningBalance)}
                  </TableRow>
                )
              })}

          </Fragment>
        )
      })}
      {accounts.length === 0 && (
        <TableRow>
          <TableCell colSpan={6} align='center' sx={{ py: 6, color: 'text.secondary' }}>
            {error ? t.erpDataLoadFailed : t.noJournalEntriesInPeriod}
          </TableCell>
        </TableRow>
      )}
    </>
  )

  // VI: Dòng Tổng sổ cái chung cuối bảng: tổng Phát sinh Nợ/Có và tổng Số dư Nợ/Có toàn bộ tài khoản trong kỳ.
  //     Sổ cái không có dòng tính tổng theo từng tài khoản — chỉ có dòng tổng chung này ở cuối bảng.
  // EN: General ledger total row at the bottom: total Period Debit/Credit and Debit/Credit balances across all
  //     accounts in the period. There is no per-account total row — only this grand-total row at the table end.
  const footerRow = (
    <TableRow>
      <TableCell colSpan={2} align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{t.generalLedgerTotalLabel}</TableCell>
      <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{formatMoney(sumDebit)}</TableCell>
      <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{formatMoney(sumCredit)}</TableCell>
      <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{formatMoney(sumEndingDebit)}</TableCell>
      <TableCell align='left' sx={{ fontWeight: 700, textAlign: 'left' }}>{formatMoney(sumEndingCredit)}</TableCell>
    </TableRow>
  )

  return (

    // VI: Ở CẢ HAI dạng xem, Card gốc (con trực tiếp của <main>) gắn contentHeightFixed như trang Bảng cân đối thử — trang không cuộn, vùng bảng/tờ giấy bên trong cuộn.
    // EN: In BOTH views, the root Card (direct child of <main>) carries contentHeightFixed like the Trial Balance page — the page does not scroll; the table/sheet area inside scrolls.
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 4,
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0
      }}
    >
      {/* VI: Cột giữa của hàng tiêu đề giãn đúng 2 cột của lưới layout (2 điều khiển, mỗi điều khiển đúng một cột:
          vùng giữa chiếm 2fr trong tổng 4fr ở lg / 5fr ở xl, hai cột bên chia phần còn lại) nên cụm điều khiển luôn
          nằm đúng tâm toàn bộ bề ngang nội dung — không bị kéo lệch theo độ dài tên báo cáo — tức cũng đúng tâm tờ
          Print căn giữa bên dưới.
          EN: The middle column of the title row spans exactly 2 layout-grid columns (2 controls, each exactly one
          column: the middle zone takes 2fr of 4fr at lg / 5fr at xl, the side columns share the rest), so the
          controls always sit at the exact center of the full content width — never shifted by the report-title
          length — i.e. also centered over the centered Print sheet below. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateAreas: { xs: '"title print" "controls controls"', lg: '"title controls print"' },
          gridTemplateColumns: { xs: '1fr auto', lg: 'minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)', xl: 'minmax(0, 1.5fr) minmax(0, 2fr) minmax(0, 1.5fr)' },
          alignItems: 'flex-start',
          columnGap: 3,
          rowGap: 2,
          mb: 4
        }}
      >
        <Box sx={{ gridArea: 'title', display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', minWidth: 0 }}>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.generalLedger}</Typography>
          {accounts.length > 0 && (
            <Chip
              size='small'
              variant='outlined'
              color={balanced ? 'success' : 'error'}
              label={balanced ? t.balancedLabel : t.unbalancedLabel}
            />
          )}
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gridArea: 'controls'
          }}
        >
          <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label={t.fromDate}
            format='yyyy-MM-dd'
            value={dateFrom ? parseISO(dateFrom) : null}
            onChange={value => {
              const next = value && isValid(value) ? format(value, 'yyyy-MM-dd') : ''

              setDateFrom(next)

              if (next) {
                loadLedger(next, dateTo)
              }
            }}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
            sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(33.333% - 5.333px)', lg: 'calc(50% - 4px)', xl: 'calc(50% - 4px)' } }}
          />
          <DatePicker
            label={t.toDate}
            format='yyyy-MM-dd'
            value={dateTo ? parseISO(dateTo) : null}
            onChange={value => {
              const next = value && isValid(value) ? format(value, 'yyyy-MM-dd') : ''

              setDateTo(next)

              if (next) {
                loadLedger(dateFrom, next)
              }
            }}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
            sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(33.333% - 5.333px)', lg: 'calc(50% - 4px)', xl: 'calc(50% - 4px)' } }}
          />
          </LocalizationProvider>
        </Box>
        {/* VI: Cụm nút chuyển dạng hiển thị + in báo cáo đứng ngay sau nhau ở vùng 'print' canh phải của hàng tiêu
            đề, thẳng cạnh phải của vùng nội dung báo cáo bên dưới ở cả hai dạng bảng/Print layout; nếu cụm tràn
            bề ngang thì tự xuống hàng riêng canh phải (khung vẫn nguyên).
            EN: The cluster of the view-mode switch + print buttons sits consecutively in the right-aligned 'print'
            header zone, flush with the right edge of the report content area below in both table and Print layout
            views. */}
        <Box
          sx={{
            gridArea: 'print',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 2
          }}
        >
          {/* VI: Hai nút dạng hiển thị thay nhau hiển thị: chỉ hiện nút của dạng còn lại — đang ở Dạng bảng thì hiện
              nút Print layout để bấm chuyển sang, và ngược lại; nút icon 32px viền divider (như nút đóng/mở panel
              lịch sử), nhãn đầy đủ ở tooltip/aria-label.
              EN: The two view buttons alternate: only the other view's button is shown — in Table view the Print
              layout button appears to switch to it, and vice versa; 32px divider-bordered icon buttons (like the
              history-panel toggle), with full labels in tooltip/aria-label. */}
          {viewMode === 'table' ? (
            <Tooltip title='Print layout'>
              <IconButton
                size='small'
                aria-label='Print layout'
                onClick={() => setViewMode('a4')}
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                <i className='tabler-file-text' />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title={t.tableView}>
              <IconButton
                size='small'
                aria-label={t.tableView}
                onClick={() => setViewMode('table')}
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                <i className='tabler-table' />
              </IconButton>
            </Tooltip>
          )}
          {/* VI: In báo cáo đặt ngay sau nút chuyển dạng hiển thị (nút Print layout khi đang ở dạng bảng),
              dạng nút icon 32px viền divider (như nút đóng/mở panel lịch sử), nhãn ở tooltip/aria-label.
              EN: Print report placed right after the view-mode button (the Print layout button in table view), as a
              32px divider-bordered icon button (like the history-panel toggle), label in tooltip/aria-label. */}
          <Tooltip title={t.printReport}>
            <IconButton
              size='small'
              onClick={handlePrint}
              aria-label={t.printReport}
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              <i className='tabler-printer' />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {error && (
        <Alert severity='error' sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : viewMode === 'table' ? (
        <TableContainer
          sx={{
            flex: 1,
            minHeight: 0,

            // VI: Dạng bảng cao cố định như Print layout — thanh cuộn nằm trong vùng bảng này, trang chính không cuộn.
            // EN: Table view has a fixed height like Print layout — the scrollbar lives inside this table area; the page itself does not scroll.
            overflowY: 'auto'
          }}
        >
          <Table
            size='small'
            sx={theme => ({
              // VI: Định dạng cột/dòng như bảng Bút toán: gạch trên cùng solid divider, nét chấm dọc alpha 0.08
              //     giữa các cột (nhạt hơn đường kẻ dòng).
              // EN: Column/row format like the journal tables: solid divider top rule, alpha-0.08 dotted vertical
              //     separators between columns (lighter than the row lines).
              borderCollapse: 'separate',
              borderSpacing: 0,
              borderTop: `1px solid ${theme.palette.divider}`,
              '& .MuiTableCell-root:not(:last-of-type)': {
                borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
              },
              tableLayout: 'fixed',

              // VI: Toàn bộ ô của dạng bảng dùng font Odoo (--font-sans-serif) và cỡ 0.85rem như trang Balance Sheet txu1
              //     (tăng một bậc từ 0.8rem theo yêu cầu người dùng), gồm cả tên cột và dòng Tổng sổ cái chung (đồng nhất
              //     0.85rem); màu chữ đậm nhất (đen theme sáng, trắng theme tối) cho mọi cột. Padding dọc của ô tăng lên 1.4
              //     cho dòng cao hơn một chút.
              // EN: Every cell in table mode uses the Odoo font (--font-sans-serif) and 0.85rem size like the txu1
              //     Balance Sheet page (raised one step from 0.8rem as requested), including headers and the General
              //     ledger total row (uniform 0.85rem); strongest text color (black in light theme, white in dark theme)
              //     for every column. Cell
              //     vertical padding raised to 1.4 for slightly taller rows.
              '& .MuiTableCell-root': {
                py: 1.4,
                fontSize: '0.85rem',
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
              }
            })}
          >
            {ledgerColGroup}
            <TableHead>{headerRow}</TableHead>
            <TableBody>{renderBodyRows(true)}</TableBody>
            <TableFooter>{footerRow}</TableFooter>
          </Table>
        </TableContainer>
      ) : (
        <Box
          sx={theme => ({
            // VI: Nền khung bao quanh tờ giấy nhạt xuống một chút so với action.hover mặc định.
            // EN: The backdrop around the sheet is lightened a bit versus the default action.hover.
            bgcolor:
              theme.palette.mode === 'light'
                ? alpha(theme.palette.primary.main, 0.03)
                : alpha('#ffffff', 0.02),
            p: { xs: 2, sm: 4 },
            overflowX: 'auto',
            flex: 1,
            minHeight: 0,
            minWidth: 0,
            overflowY: 'auto'
          })}
        >
          <Box
            className='balance-sheet-print-area'
            sx={{
              // VI: Tờ A4 xem trước rộng hơn các báo cáo khác (310mm thay vì 250mm) cho sổ cái 6 cột đỡ chật;
              //     khi in, CSS @media print ép về 100% bề ngang trang A4 nên giấy in vẫn chuẩn A4.
              // EN: Wider A4 preview sheet (310mm instead of 250mm) so the 6-column ledger breathes;
              //     in print, the @media print CSS forces 100% of the A4 page width, so output stays true A4.
              width: '310mm',
              minHeight: '297mm',
              margin: '0 auto',
              bgcolor: '#ffffff',
              color: '#000000',
              boxShadow: 3,
              p: '40px 35px',

              // VI: Font Odoo (--font-sans-serif) như trang Balance Sheet txu1, đồng nhất ở cả hai dạng xem.
              // EN: Odoo font (--font-sans-serif) as on the txu1 Balance Sheet page, consistent across both views.
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'
            }}
          >
            <Table
              size='small'
              sx={theme => ({
                tableLayout: 'fixed',
                mt: 2,

                // VI: Cỡ chữ trên tờ A4 dùng 0.85rem như dạng bảng (tăng từ mức 0.8rem của Odoo txu1 theo yêu cầu),
                //     đồng nhất cho cả tên cột và dòng Tổng sổ cái chung; padding dọc của ô cũng tăng lên 1.4 như dạng bảng cho dòng cao hơn một chút.
                // EN: A4 sheet text uses 0.85rem like table view (raised from Odoo txu1's 0.8rem as requested),
                //     uniform for headers and the General ledger total row as well; cell vertical padding is also raised to 1.4 like table view for slightly taller rows.
                '& .MuiTableCell-root': {
                  fontFamily: 'inherit',
                  color: '#000000',
                  fontSize: '0.85rem',
                  py: 1.4,
                  borderBottom: '1px dotted rgba(0,0,0,0.18)',
                  borderTop: 'none'
                },

                // VI: Hover trên tờ A4: chữ đổi màu theo theme như dạng bảng (xanh nhạt ở theme sáng, trắng sáng ở
                //     theme tối) và giữ nguyên độ đậm của dòng. Ở theme tối, nền hover đậm hơn (alpha 0.6) để chữ
                //     trắng đọc được trên tờ giấy trắng; chỉ áp dụng cho dòng trong thân bảng (tbody).
                // EN: A4 sheet hover: theme-based text color like the table view (pale blue in the light theme,
                //     bright white in the dark theme) keeping the row's original weight. In the dark theme the
                //     hover background is deeper (alpha 0.6) so white text stays readable on the white sheet;
                //     scoped to body rows only (tbody).
                '& .MuiTableBody-root .MuiTableRow-root:hover': {
                  backgroundColor: alpha(
                    theme.palette.primary.main,
                    theme.palette.mode === 'light' ? 0.06 : 0.6
                  ),
                  '& .MuiTableCell-root, & .MuiTypography-root': {
                    color: theme.palette.mode === 'light' ? theme.palette.primary.light : '#ffffff'
                  }
                }
              })}
            >
              {ledgerColGroup}
              <TableHead>{headerRow}</TableHead>
              <TableBody>{renderBodyRows(false)}</TableBody>
              <TableFooter>{footerRow}</TableFooter>
            </Table>
          </Box>
        </Box>
      )}
    </Card>
  )
}

export default SoCai
