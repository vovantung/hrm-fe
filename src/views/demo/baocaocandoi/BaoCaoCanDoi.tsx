'use client'

// React Imports
import { Fragment, useEffect, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Popover from '@mui/material/Popover'
import Select from '@mui/material/Select'
import Switch from '@mui/material/Switch'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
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
import { alpha } from '@mui/material/styles'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { useUiText } from '@/hooks/useUiText'

type ColumnCellType = {
  expressionLabel?: string | null
  figureType?: string | null
  name?: string | null
  value?: number | string | null
  blankIfZero?: boolean | null
}

// VI: Một dòng trong cây báo cáo ERP trả về từ GET/POST /acc/report (BalanceSheetLineDto phía Java).
// EN: One line in the report tree returned by GET/POST /acc/report (Java BalanceSheetLineDto).
type BalanceLineType = {
  id?: number | null
  code?: string | null
  displayCode?: string | null
  name?: string | null
  level?: number | null
  sequence?: number | null
  amount?: number | null
  children?: BalanceLineType[] | null
  columns?: ColumnCellType[] | null
}

type DrillLineType = {
  moveId?: number | null
  moveName?: string | null
  lineId?: number | null
  date?: string | null
  accountCode?: string | null
  accountName?: string | null
  partnerName?: string | null
  label?: string | null
  debit?: number | null
  credit?: number | null
  balance?: number | null
}

type DrillDownType = {
  reportId?: number | null
  accountCodePrefix?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  totalBalance?: number | null
  lines?: DrillLineType[] | null
}

// VI: Một mục trong danh sách chọn loại báo cáo — reportId được resolve động từ ERP, không hardcode
//     (số id thay đổi sau mỗi lần import lại dữ liệu).
// EN: One item in the report-type selector — reportId is resolved dynamically from the ERP, never hardcoded
//     (numeric ids change after every data re-import).
type ReportOptionType = {
  kind: string
  label: string

  // VI: Chỉ để hiển thị lựa chọn; KHÔNG bao giờ dùng để gọi API (mỗi lần tải đều resolve lại theo xmlid).
  // EN: Display purposes only; NEVER used for API calls (every load re-resolves by xmlid).
  reportId?: number
  name?: string
}

// VI: XML ID (ir_model_data, model account.report) của từng loại bảng cân đối — khóa ổn định do
//     module Odoo sở hữu, là đường resolve chuẩn của BE (GET /acc/report/resolve?xmlid=...).
//     Không resolve theo handler `account.balance.sheet.report.handler` hay tên hiển thị
//     t.balanceSheetLabel: cả hai đều bị trùng (handler dùng chung 2 báo cáo, tên có ở cả bản
//     gốc lẫn bản VN) nên BE trả HTTP 400 ambiguous — đã đo live 2026-12-18.
// EN: XML ID (ir_model_data, account.report model) per balance-sheet kind — the stable module-owned
//     key and the BE's standard resolution path (GET /acc/report/resolve?xmlid=...). Never resolve
//     by the `account.balance.sheet.report.handler` handler or the t.balanceSheetLabel display
//     name: both are duplicated (shared handler / name on root and VN reports), so the BE returns
//     HTTP 400 ambiguous — measured live 2026-12-18.
const BALANCE_SHEET_XMLID_BY_KIND: Record<string, string> = {
  international: 'account_reports.balance_sheet',
  vietnam: 'l10n_vn_reports.balance_sheet_l10n_vn'
}

type FlatRowType = {
  node: BalanceLineType
  depth: number
  key: string
  hasChildren: boolean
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

// VI: Giá trị tiền của dòng: ưu tiên amount, thiếu thì lấy ô cột "balance" (mirror account.report.column của Odoo).
// EN: Line money value: prefer amount, fall back to the "balance" column cell (mirrors Odoo account.report.column).
function lineAmount(node: BalanceLineType): number | string | null {
  if (node.amount != null) return node.amount

  const balanceCell = (node.columns ?? []).find(cell => cell.expressionLabel === 'balance')

  return balanceCell?.value ?? null
}

function collectGroupKeys(nodes: BalanceLineType[], parentKey: string, out: Set<string>) {
  nodes.forEach((node, index) => {
    const key = `${parentKey}/${node.id ?? node.code ?? index}`

    if (node.children && node.children.length > 0) {
      out.add(key)
      collectGroupKeys(node.children, key, out)
    }
  })
}

function flattenLines(nodes: BalanceLineType[], expanded: Set<string>, maxDepth: number = Infinity): FlatRowType[] {
  const out: FlatRowType[] = []

  const walk = (current: BalanceLineType[], depth: number, parentKey: string) => {
    current.forEach((node, index) => {
      const key = `${parentKey}/${node.id ?? node.code ?? index}`
      const hasChildren = Boolean(node.children && node.children.length > 0) && depth + 1 < maxDepth

      out.push({ node, depth, key, hasChildren })

      if (hasChildren && expanded.has(key)) {
        walk(node.children as BalanceLineType[], depth + 1, key)
      }
    })
  }

  walk(nodes, 0, '')

  return out
}

// VI: Chế độ "chỉ dòng có giá trị khác không" (filter_hide_0_lines của Odoo): giữ dòng có số tiền khác 0
//     hoặc còn ít nhất một dòng con được giữ lại.
// EN: "Hide zero lines" mode (Odoo filter_hide_0_lines): keep lines with a non-zero amount
//     or at least one kept descendant.
function pruneZeroLines(nodes: BalanceLineType[]): BalanceLineType[] {
  const result: BalanceLineType[] = []

  for (const node of nodes) {
    const children = node.children && node.children.length > 0 ? pruneZeroLines(node.children) : node.children
    const amount = lineAmount(node)
    const amountNum = typeof amount === 'string' ? Number(amount) : amount

    if ((amountNum != null && !Number.isNaN(amountNum) && amountNum !== 0) || (children && children.length > 0)) {
      result.push({ ...node, children })
    }
  }

  return result
}

// VI: Gom số tiền theo id dòng của cây kỳ so sánh để ghép cột so sánh (id account_report_line ổn định giữa hai lần gọi).
// EN: Collect amounts by line id from the comparison-period tree (account_report_line ids are stable across calls).
function collectAmounts(nodes: BalanceLineType[], out: Record<number, number | string | null>) {
  for (const node of nodes) {
    if (node.id != null) {
      out[node.id] = lineAmount(node)
    }

    if (node.children && node.children.length > 0) {
      collectAmounts(node.children, out)
    }
  }
}

function shiftYear(date: string, years: number): string {
  const [y, m, d] = date.split('-').map(Number)
  const clampedDay = m === 2 && d === 29 ? 28 : d

  return `${y + years}-${String(m).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`
}

// VI: Trang Bảng cân đối kế toán theo mẫu Odoo /odoo/balance-sheet:
//     resolve động reportId qua GET /acc/report/resolve (không hardcode id — id thay đổi theo từng lần nạp DB),
//     render cây chỉ tiêu qua GET /acc/report?reportId=&asOfDate=, click dòng tài khoản mở drill-down bút toán.
// EN: Balance Sheet page following Odoo's /odoo/balance-sheet:
//     dynamically resolve reportId via GET /acc/report/resolve (never hardcode — ids change per DB import),
//     render the indicator tree via GET /acc/report?reportId=&asOfDate=, click an account line to drill down.
const BaoCaoCanDoi = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const today = new Date().toISOString().slice(0, 10)

  const [asOfDate, setAsOfDate] = useState<string>(today)

  // VI: Không giữ reportId trong state — mỗi lần gọi chi tiết đều resolve lại theo xmlid ngay trước đó,
  //     nên không có id cũ nào bị dùng lại sau khi DB được nạp lại.
  // EN: No reportId is kept in state — every detail call re-resolves by xmlid right before it,
  //     so no stale id is ever reused after a DB re-import.
  const [reportName, setReportName] = useState<string>(t.balanceSheetLabel)
  const [roots, setRoots] = useState<BalanceLineType[]>([])
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  // VI: Các chế độ hiển thị theo mẫu filter của Odoo (filter_hide_0_lines / filter_hierarchy / filter_period_comparison).
  // EN: Display modes following Odoo's filters (filter_hide_0_lines / filter_hierarchy / filter_period_comparison).
  const [hideZeroLines, setHideZeroLines] = useState<boolean>(true)

  // VI: Neo popover của nút lọc dòng khác không (nút icon 32px như nút chọn cột hiển thị).
  // EN: Anchor for the non-zero-lines filter popover (32px icon button like the column-picker button).
  const [hideZeroAnchorEl, setHideZeroAnchorEl] = useState<HTMLElement | null>(null)
  const [comparison, setComparison] = useState<string>('none')
  const [compAmounts, setCompAmounts] = useState<Record<number, number | string | null>>({})
  const [compDate, setCompDate] = useState<string>('')
  const [viewMode, setViewMode] = useState<string>('a4')

  // VI: Loại bảng cân đối: Việt Nam (mẫu statutory Việt Nam) hoặc Nước ngoài (báo cáo gốc generic quốc tế).
  //     Cả hai cùng tên t.balanceSheetLabel trong DB nên resolve bằng XML ID riêng từng loại (xem resolveReportId).
  // EN: Balance sheet kind: Vietnam (Vietnamese statutory template) or International (generic root report).
  //     Both share the name t.balanceSheetLabel in the DB, so each resolves by its own XML ID (see resolveReportId).
  const [reportType, setReportType] = useState<string>('vietnam')
  const [reportOptions, setReportOptions] = useState<ReportOptionType[]>([])

  const [drillOpen, setDrillOpen] = useState<boolean>(false)
  const [drillLoading, setDrillLoading] = useState<boolean>(false)
  const [drillError, setDrillError] = useState<string>('')
  const [drillPrefix, setDrillPrefix] = useState<string>('')
  const [drillData, setDrillData] = useState<DrillDownType | null>(null)

  async function resolveReportId(kind: string = reportType): Promise<{ reportId: number; name?: string }> {
    // VI: Resolve reportId ĐỘNG theo XML ID của loại báo cáo đang chọn qua GET /acc/report/resolve —
    //     gọi ở mỗi lần tải, ngay trước khi gọi chi tiết /acc/report, không bao giờ dùng số id cứng
    //     hay id đã lưu từ lần tải trước (id thay đổi theo từng lần nạp DB).
    // EN: Dynamically resolve the reportId by the selected kind's XML ID via GET /acc/report/resolve —
    //     on every load, right before the /acc/report detail call; never a hardcoded id or one cached
    //     from a previous load (ids change per DB import).
    const xmlid = BALANCE_SHEET_XMLID_BY_KIND[kind] ?? BALANCE_SHEET_XMLID_BY_KIND.vietnam
    const query = new URLSearchParams({ xmlid })

    const res = await fetch(`${erpUrl}/acc/report/resolve?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    const json = await res.json().catch(() => null)
    const data = json?.data && !json?.reportId ? json.data : json
    const resolvedId = data?.reportId == null ? NaN : Number(data.reportId)

    if (!res.ok || json?.success === false || Number.isNaN(resolvedId)) {
      throw new Error(
        json?.message ||
          t.balanceSheetReportIdResolveError(xmlid, res.status, erpUrl)
      )
    }

    return { reportId: resolvedId, name: data.name }
  }

  // VI: Gọi ERP resolve CẢ HAI loại báo cáo theo XML ID riêng từng loại để dựng danh sách chọn —
  //     hai lần resolve độc lập, không hardcode id nào và không còn phụ thuộc rootReportId.
  // EN: Call the ERP to resolve BOTH report kinds by their own XML IDs to build the selector —
  //     two independent resolutions, no hardcoded ids and no rootReportId dependency anymore.
  async function loadReportOptions(): Promise<ReportOptionType[]> {
    const options: ReportOptionType[] = []
    let firstError: unknown = null

    try {
      const international = await resolveReportId('international')

      options.push({
        kind: 'international',
        label: t.foreign,
        reportId: international.reportId,
        name: international.name
      })
    } catch (e) {
      firstError = e
    }

    try {
      const vietnam = await resolveReportId('vietnam')

      options.push({ kind: 'vietnam', label: t.vietnam, reportId: vietnam.reportId, name: vietnam.name })
    } catch (e) {
      if (!firstError) firstError = e
    }

    if (options.length === 0) {
      throw firstError instanceof Error
        ? firstError
        : new Error(t.balanceSheetReportResolveError)
    }

    // VI: Việt Nam đứng trước trong danh sách chọn (mặc định).
    // EN: Vietnam first in the selector (the default).
    options.sort((a, b) => (a.kind === 'vietnam' ? 0 : 1) - (b.kind === 'vietnam' ? 0 : 1))
    setReportOptions(options)

    return options
  }

  async function loadReport(date: string = asOfDate, compMode: string = comparison, kind: string = reportType) {
    setLoading(true)
    setError('')

    try {
      // VI: Luôn resolve reportId mới theo XML ID ngay trước khi gọi chi tiết báo cáo (không dùng id
      //     cứng, không dùng lại id đã lưu trong danh sách chọn từ lần tải trước).
      // EN: Always freshly resolve the reportId by XML ID right before calling the report detail
      //     (never a hardcoded id, never the id cached in the selector from a previous load).
      const resolved = await resolveReportId(kind)

      // VI: Cập nhật/ghi thêm mục chọn loại báo cáo với reportId vừa resolve (chỉ để hiển thị lựa chọn).
      // EN: Upsert the selector entry with the just-resolved reportId (display purposes only).
      setReportOptions(prev => {
        const entry: ReportOptionType = {
          kind,
          label: kind === 'vietnam' ? t.vietnam : t.foreign,
          reportId: resolved.reportId,
          name: resolved.name
        }

        return prev.some(o => o.kind === kind) ? prev.map(o => (o.kind === kind ? entry : o)) : [...prev, entry]
      })

      if (resolved.name) {
        setReportName(resolved.name)
      }

      const res = await fetch(`${erpUrl}/acc/report?reportId=${resolved.reportId}&asOfDate=${date}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorReport(res.status, erpUrl))
      }

      // VI: Endpoint report trả mảng cây trần (không bọc ApiResponse) — chấp nhận cả dạng bọc data nếu có.
      // EN: The report endpoint returns a bare tree array (no ApiResponse envelope) — also accept a data envelope.
      const tree = (Array.isArray(json) ? json : (json?.data ?? [])) as BalanceLineType[]

      const allGroups = new Set<string>()

      collectGroupKeys(tree, '', allGroups)
      setExpanded(allGroups)
      setRoots(tree)

      // VI: So sánh kỳ trước (filter_period_comparison của Odoo): gọi lại cùng báo cáo tại asOfDate lùi 1 năm
      //     và ghép số tiền theo id dòng vào cột Kỳ trước.
      // EN: Previous-period comparison (Odoo filter_period_comparison): re-call the same report one year
      //     before asOfDate and merge amounts by line id into the Previous period column.
      if (compMode === 'previousYear') {
        const previousDate = shiftYear(date, -1)

        try {
          const compRes = await fetch(
            `${erpUrl}/acc/report?reportId=${resolved.reportId}&asOfDate=${previousDate}`,
            {
              method: 'GET',
              headers: { 'Content-Type': 'application/json' }
            }
          )

          const compJson = await compRes.json().catch(() => null)

          if (!compRes.ok || compJson?.success === false) {
            throw new Error(compJson?.message || t.erpApiHttpErrorComparison(compRes.status))
          }

          const compTree = (Array.isArray(compJson) ? compJson : (compJson?.data ?? [])) as BalanceLineType[]
          const amounts: Record<number, number | string | null> = {}

          collectAmounts(compTree, amounts)
          setCompAmounts(amounts)
          setCompDate(previousDate)
        } catch {
          setCompAmounts({})
          setCompDate(previousDate)
        }
      } else {
        setCompAmounts({})
        setCompDate('')
      }
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setRoots([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // VI: Resolve cả hai loại báo cáo từ ERP trước để dựng danh sách chọn, rồi mới tải báo cáo mặc định (Việt Nam).
    //     loadReport luôn resolve lại reportId theo xmlid ngay trước khi gọi chi tiết /acc/report
    //     (không dùng id cứng, không dùng lại id từ danh sách chọn).
    // EN: Resolve both report kinds from the ERP first to build the selector, then load the default (Vietnam) report.
    //     loadReport always re-resolves the reportId by xmlid right before calling the /acc/report detail
    //     (never a hardcoded id, never the id kept in the selector).
    const loadInitialReport = async () => {
      try {
        const options = await loadReportOptions()
        const initial = options.find(o => o.kind === 'vietnam') ?? options[0]

        setReportType(initial.kind)
        await loadReport(today, 'none', initial.kind)
      } catch {
        loadReport(today)
      }
    }

    loadInitialReport()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleRow = (row: FlatRowType) => {
    if (row.hasChildren) {
      setExpanded(prev => {
        const next = new Set(prev)

        if (next.has(row.key)) {
          next.delete(row.key)
        } else {
          next.add(row.key)
        }

        return next
      })
    } else {
      openDrillDown(row.node)
    }
  }

  async function openDrillDown(node: BalanceLineType) {
    const prefix = (node.displayCode ?? '').trim()

    // VI: Chỉ dòng lá có mã số tài khoản mới drill-down được (mã "0" là dòng cổ phiếu thặng dư — không có tài khoản tương ứng).
    // EN: Only leaf lines with an account code can drill down (code "0" is the share-premium line — no such account).
    if (!/^\d+$/.test(prefix) || prefix === '0') return

    setDrillPrefix(prefix)
    setDrillOpen(true)
    setDrillLoading(true)
    setDrillError('')
    setDrillData(null)

    try {
      // VI: Resolve reportId MỚI theo xmlid ngay trước khi gọi chi tiết drill-down (không dùng id
      //     cứng hay id đã lưu trong state từ lần tải trước — id thay đổi sau mỗi lần import lại DB).
      // EN: Resolve a FRESH reportId by xmlid right before the drill-down detail call (never a hardcoded
      //     id or one kept in state from a previous load — ids change after every DB re-import).
      const resolved = await resolveReportId(reportType)

      const dateFrom = `${asOfDate.slice(0, 4)}-01-01`

      const query = new URLSearchParams({
        reportId: String(resolved.reportId),
        accountCodePrefix: prefix,
        dateFrom,
        dateTo: asOfDate,
        limit: '200'
      })

      const res = await fetch(`${erpUrl}/acc/reports/drill-down?${query.toString()}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setDrillData((json?.data && !json?.lines ? json.data : json) as DrillDownType)
    } catch (exception) {
      setDrillError(exception instanceof Error ? exception.message: t.entryDetailLoadFailed)
    } finally {
      setDrillLoading(false)
    }
  }

  const visibleRoots = hideZeroLines ? pruneZeroLines(roots) : roots
  const maxDepth = Infinity
  const flatRows = flattenLines(visibleRoots, expanded, maxDepth)

  // VI: Dòng cho bản in A4: tôn trọng lọc dòng 0 + mức phân cấp, nhưng luôn mở rộng toàn bộ nhóm trong giới hạn đó
  //     (trạng thái thu gọn trên màn hình không áp dụng cho bản in).
  // EN: Rows for the A4 print sheet: respect the zero-line filter + hierarchy level, but always expand all
  //     groups within that limit (the on-screen collapse state does not apply to print).
  const printExpanded = (() => {
    const all = new Set<string>()

    collectGroupKeys(visibleRoots, '', all)

    return all
  })()

  const printRows = flattenLines(visibleRoots, printExpanded, maxDepth)

  const handlePrint = () => {
    if (viewMode !== 'a4') {
      setViewMode('a4')
    }

    setTimeout(() => window.print(), 350)
  }

  return (

    // VI: Ở CẢ HAI dạng xem, Card gốc (con trực tiếp của <main> — route KHÔNG bọc thêm Card nào khác) gắn
    //     contentHeightFixed để StyledContentWrapper khóa tổng chiều cao 100dvh và main chuyển sang
    //     flex + overflow hidden (cơ chế của Kanban/Chat/Email). Nhờ đó trang chính không cuộn,
    //     chỉ vùng bảng/tờ giấy bên dưới cuộn khi vượt quá khung nhìn. Gắn class này ở tầng con sâu hơn
    //     sẽ không kích hoạt điều kiện :has(> .contentHeightFixed) của wrapper.
    // EN: In BOTH views, the root Card (direct child of <main> — the route wraps nothing else around it)
    //     carries contentHeightFixed so StyledContentWrapper caps height at 100dvh and main becomes
    //     flex + overflow hidden (the Kanban/Chat/Email mechanism). The page itself never scrolls;
    //     only the table/sheet area below scrolls past the viewport. Attaching the class deeper would not
    //     satisfy the wrapper's :has(> .contentHeightFixed) condition.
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

        // VI: minWidth: 0 để Card co giãn theo bề ngang khung chứa thay vì bị khóa cứng theo bề ngang
        //     tối thiểu của tờ A4; flexGrow: 1 để Card giãn đầy bề ngang của <main> — trang này không có
        //     layout cột bên phải (như admin/report) nên không chừa bất kỳ khoảng trống bên phải nào.
        // EN: minWidth: 0 lets the Card shrink to the container width instead of being locked to the
        //     A4 sheet's minimum width; flexGrow: 1 makes it fill <main>'s width — this page has no
        //     right-side layout (unlike admin/report), so no right-hand space may be reserved.
        flexGrow: 1,
        minWidth: 0
      }}
    >
      {/* VI: Hàng tiêu đề dạng grid 3 vùng theo breakpoint: màn hình đủ rộng thì nhan đề trái — nút điều chỉnh giữa —
          cụm nút phải trên một hàng; màn hình hẹp thì nút điều chỉnh xuống hàng riêng canh giữa bên dưới
          (thay vì wrap lung tung từng nút). Cột giữa giãn đúng 3 cột của lưới layout (3 điều khiển, mỗi điều khiển
          đúng một cột: vùng giữa chiếm 3fr trong tổng 4fr ở lg / 5fr ở xl, hai cột bên chia phần còn lại) nên cụm
          điều khiển luôn nằm đúng tâm toàn bộ bề ngang nội dung — không bị kéo lệch theo độ dài tên báo cáo — tức
          cũng đúng tâm tờ Print căn giữa bên dưới; tiêu đề tự xuống dòng trong cột của nó khi bề ngang hẹp.
          Khoảng cách xuống nội dung = padding của Card (32px) cho cân đối với lề trái/phải/trên.
          EN: Title row as a 3-zone responsive grid: on wide screens title left — controls center — button cluster
          right on one row; on narrow screens the controls drop as one centered block below (instead of ad-hoc
          wrapping). The middle column spans exactly 3 layout-grid columns (3 controls, each exactly one column: the
          middle zone takes 3fr of 4fr at lg / 5fr at xl, the side columns share the rest), so the controls always sit
          at the exact center of the full content width — never shifted by the report-title length — i.e. also centered
          over the centered Print sheet below; the title wraps inside its own column on narrow widths.
          Spacing down to the content equals the Card padding (32px), balanced with the left/right/top margins. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateAreas: { xs: '"title print" "controls controls"', lg: '"title controls print"' },
          gridTemplateColumns: { xs: '1fr auto', lg: 'minmax(0, 0.5fr) minmax(0, 3fr) minmax(0, 0.5fr)', xl: 'minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr)' },
          alignItems: 'flex-start',
          columnGap: 3,
          rowGap: 2,
          mb: 4
        }}
      >
        <Typography variant='h5' sx={{ fontWeight: 600, gridArea: 'title', minWidth: 0 }}>
          {reportName}
        </Typography>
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
          label={t.asOfDate}
          format='yyyy-MM-dd'
          value={asOfDate ? parseISO(asOfDate) : null}
          onChange={value => {
            const next = value && isValid(value) ? format(value, 'yyyy-MM-dd') : ''

            setAsOfDate(next)

            if (next) {
              loadReport(next, comparison)
            }
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(33.333% - 5.333px)', lg: 'calc(33.333% - 5.333px)', xl: 'calc(33.333% - 5.333px)' } }}
        />
        </LocalizationProvider>
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(33.333% - 5.333px)', lg: 'calc(33.333% - 5.333px)', xl: 'calc(33.333% - 5.333px)' } }}>
          <InputLabel>{t.comparePreviousPeriod}</InputLabel>
          <Select
            label={t.comparePreviousPeriod}
            value={comparison}
            onChange={event => {
              setComparison(event.target.value)
              loadReport(asOfDate, event.target.value)
            }}
          >
            <MenuItem value='none'>{t.noComparison}</MenuItem>
            <MenuItem value='previousYear'>{t.samePeriodLastYear}</MenuItem>
          </Select>
        </FormControl>
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(33.333% - 5.333px)', lg: 'calc(33.333% - 5.333px)', xl: 'calc(33.333% - 5.333px)' } }}>
          <InputLabel>{t.reportType}</InputLabel>
          <Select
            label={t.reportType}
            value={reportType}
            onChange={event => {
              setReportType(event.target.value)
              loadReport(asOfDate, comparison, event.target.value)
            }}
          >
            {(reportOptions.length > 0
              ? reportOptions
              : [
                  { kind: 'vietnam', label: t.vietnam },
                  { kind: 'international', label: t.foreign }
                ]
            ).map(option => (
              <MenuItem key={option.kind} value={option.kind}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        </Box>
        {/* VI: Cụm nút lọc dòng khác không + chuyển dạng hiển thị + in báo cáo đứng ngay sau nhau ở vùng 'print'
            canh phải của hàng tiêu đề, thẳng cạnh phải của vùng nội dung báo cáo bên dưới ở cả hai dạng
            bảng/Print layout; nếu cụm tràn bề ngang thì tự xuống hàng riêng canh phải (khung vẫn nguyên).
            EN: The cluster of the non-zero-lines filter + view-mode switch + print buttons sits consecutively in the
            right-aligned 'print' header zone, flush with the right edge of the report content area below in both
            table and Print layout views. */}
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
          {/* VI: Nút lọc dòng khác không dạng icon 32px viền divider (như nút chọn cột hiển thị), đặt ngay cạnh nút
              dạng hiển thị: nhãn đầy đủ ở tooltip/aria-label, công tắc nằm trong popover xổ xuống nên hàng điều khiển
              gọn lại; nút tô primary khi đang bật lọc (như nút panel lịch sử khi panel mở).
              EN: Non-zero-lines filter as a 32px divider-bordered icon button (like the column-picker button), placed
              right next to the view-mode button: the full label lives in the tooltip/aria-label and the switch in the
              dropdown popover, keeping the control row compact; the button is tinted primary while the filter is on
              (like the history-panel toggle when open). */}
          <Tooltip title={t.nonzeroOnly}>
            <IconButton
              size='small'
              aria-label={t.nonzeroOnly}
              aria-haspopup='true'
              aria-expanded={hideZeroAnchorEl ? true : undefined}
              onClick={event => setHideZeroAnchorEl(event.currentTarget)}
              sx={{
                border: 1,
                borderColor: 'divider',
                width: 32,
                height: 32,
                color: hideZeroLines ? 'primary.main' : undefined
              }}
            >
              <i className='tabler-filter' />
            </IconButton>
          </Tooltip>
          <Popover
            open={Boolean(hideZeroAnchorEl)}
            anchorEl={hideZeroAnchorEl}
            onClose={() => setHideZeroAnchorEl(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            transitionDuration={0}
          >
            <Box sx={{ p: 2, minWidth: 260 }}>
              <FormControlLabel
                control={
                  <Switch
                    size='small'
                    checked={hideZeroLines}
                    onChange={event => setHideZeroLines(event.target.checked)}
                  />
                }
                label={t.nonzeroOnly}
              />
            </Box>
          </Popover>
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

              // VI: Dạng bảng dùng đúng font/cỡ của trang Balance Sheet Odoo txu1: stack system-sans của Odoo
              //     (--font-sans-serif) và 0.85rem cho bảng báo cáo (tăng một bậc từ mức 0.8rem của Odoo txu1
              //     (.account_report .table) theo yêu cầu người dùng) — thử nghiệm thay cho font serif trước đây;
              //     màu chữ đậm nhất (đen tuyền ở theme sáng/system, trắng sáng ở theme tối) thay vì xám của theme để dễ đọc trên nền bảng.
              // EN: Table view uses the exact Odoo txu1 Balance Sheet font/size: Odoo's system-sans stack
              //     (--font-sans-serif) and 0.85rem for the report table (raised one step from Odoo txu1's 0.8rem
              //     (.account_report .table) as requested) — a trial replacing the previous serif font;
              //     strongest text color (pure black in the light/system theme, bright white in the dark theme) instead of theme gray for readability on the table background.
              //     Cell vertical padding raised to 1.4 for slightly taller rows.
              '& .MuiTableCell-root': {
                py: 1.4,
                fontSize: '0.85rem',
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
              }
            })}
          >
            <TableHead>
              <TableRow>
                {/* VI: Bỏ tên cột "Chỉ tiêu" — ô tiêu đề đầu để trống ở cả hai dạng xem. EN: The "Indicator" column title is omitted — the first header cell stays blank in both views. */}
                <TableCell sx={{ fontWeight: 700 }} />
                <TableCell sx={{ width: 110, fontWeight: 700 }}>{t.codeNumber}</TableCell>
                <TableCell align='right' sx={{ width: 240, fontWeight: 700 }}>{t.closingBalance}</TableCell>
                {comparison === 'previousYear' && (
                  <TableCell align='right' sx={{ width: 240, fontWeight: 700 }}>
                    {t.previousPeriodParen(formatDate(compDate))}
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {flatRows.map((row, rowIndex) => {
                const isGroup = row.hasChildren
                const isExpanded = expanded.has(row.key)

                // VI: Chỉ dòng level=0 (dòng chỉ tiêu chính/dòng tổng của mẫu báo cáo) mới in đậm và có nền; mọi dòng còn lại chữ thường, không nền.
                // EN: Only level=0 rows (the template's main indicator/total lines) are bold with a background; every other row stays regular with no background.
                const isLevelZero = row.node.level === 0
                const fontWeight = isLevelZero ? 700 : 400

                // VI: Dòng level=0 (đậm + có nền) có thêm khoảng cách 22px phía trên nếu đã có dòng phía trên để tách khối;
                //     các dòng còn lại cách đều nhau, không hàng trống.
                // EN: Level=0 rows (bold + highlighted) get an extra 22px gap above when a row already sits above them, separating the block;
                //     all other rows remain evenly spaced with no spacer rows.
                return (
                  <Fragment key={row.key}>
                    {isLevelZero && rowIndex > 0 && (
                      <TableRow aria-hidden='true' sx={{ height: '22px', '&:hover': { backgroundColor: 'transparent !important' } }}>
                        <TableCell
                          colSpan={comparison === 'previousYear' ? 4 : 3}
                          style={{ padding: 0, border: 'none', height: 22, fontSize: 0, lineHeight: 0 }}
                        />
                      </TableRow>
                    )}
                  <TableRow
                    hover
                    onClick={() => toggleRow(row)}
                    sx={theme => ({
                      cursor: 'pointer',
                      fontWeight,

                      // VI: Chỉ dòng level=0 mới có nền primary pha loãng nhạt để phân biệt khối.
                      // EN: Only level=0 rows get a pale primary-tinted background to distinguish blocks.
                      backgroundColor:
                        isLevelZero
                          ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.06 : 0.16)
                          : undefined,

                      // VI: Hover: nền NHẠT hơn + chữ đổi màu theo theme (xanh nhạt ở theme sáng, trắng sáng ở theme tối)
                      //     nhưng GIỮ NGUYÊN độ đậm của dòng — không tô đậm khi rê chuột.
                      // EN: Hover: PALER background + theme-based text color (pale blue in the light theme, bright
                      //     white in the dark theme) while KEEPING the row's original weight — no bolding on hover.
                      '&:hover': {
                        backgroundColor: alpha(
                          theme.palette.primary.main,
                          theme.palette.mode === 'light' ? 0.06 : 0.14
                        ),
                        '& .MuiTableCell-root, & .MuiTypography-root': {
                          color: theme.palette.mode === 'light' ? theme.palette.primary.light : '#ffffff'
                        }
                      }
                    })}
                  >
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', pl: row.depth * 4 }}>
                        {isGroup ? (
                          <IconButton
                            size='small'
                            sx={{
                              mr: 1,
                              p: 0.25,

                              // VI: Icon xổ/thu gọn nhỏ hơn một chút (1rem thay vì mặc định 1.5rem); tổng bề rộng vẫn khớp ô trống 28px của dòng lá.
                              // EN: Slightly smaller expand/collapse icon (1rem instead of the default 1.5rem); total width still matches the 28px leaf spacer.
                              fontSize: '1rem',
                              lineHeight: 1
                            }}
                            aria-label={isExpanded ? t.collapseLabel : t.expandLabel}
                            onClick={event => {
                              event.stopPropagation()
                              toggleRow(row)
                            }}
                          >
                            <i className={isExpanded ? 'tabler-chevron-down' : 'tabler-chevron-right'} />
                          </IconButton>
                        ) : (
                          <Box sx={{ width: 28, flexShrink: 0 }} />
                        )}
                        <Typography
                          sx={theme => ({
                            fontWeight,

                            // VI: Giá trị cột Chỉ tiêu ở dạng bảng dùng font/cỡ/màu Odoo như các ô còn lại
                            //     (Typography mặc định theo font/cỡ/màu của theme nên phải đặt trực tiếp tại đây);
                            //     màu chữ đặt trực tiếp cùng màu với cột Mã số/Số cuối kỳ (đen tuyền theme sáng, trắng sáng theme tối).
                            // EN: Table-view Indicator values use the Odoo font/size/color like every other cell
                            //     (Typography defaults to the theme font/size/color, so all must be set directly here);
                            //     text color set directly to match the Code/Ending columns (pure black in light theme, bright white in dark).
                            fontFamily:
                              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                            fontSize: '0.85rem',
                            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
                          })}
                        >
                          {row.node.name ?? '—'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontWeight, color: 'text.secondary' }}>{row.node.displayCode ?? ''}</TableCell>
                    <TableCell align='right' sx={{ fontWeight }}>
                      {formatMoney(lineAmount(row.node))}
                    </TableCell>
                    {comparison === 'previousYear' && (
                      <TableCell align='right' sx={{ fontWeight, color: 'text.secondary' }}>
                        {formatMoney(row.node.id != null ? compAmounts[row.node.id] : null)}
                      </TableCell>
                    )}
                  </TableRow>
                  </Fragment>
                )
              })}
              {flatRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={comparison === 'previousYear' ? 4 : 3} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                    {error ? t.erpDataLoadFailed : t.noReportDataAtDate}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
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

            // VI: Chỉ vùng tờ giấy cuộn (khi chiều cao tờ A4 vượt quá khung nhìn) — trang chính đứng yên.
            // EN: Only the sheet area scrolls (when the A4 sheet exceeds the viewport) — the main page stays put.
            flex: 1,
            minHeight: 0,
            minWidth: 0,
            overflowY: 'auto'
          })}
        >
          <Box
            className='balance-sheet-print-area'
            sx={{
              // VI: Preview rộng hơn A4 một chút (230mm — giảm từ 250mm theo yêu cầu người dùng) cho dễ đọc trên
              //     màn hình — khi in, CSS @media print ép về 100% bề ngang trang A4 (@page) nên giấy in vẫn chuẩn
              //     A4. Khung hẹp hơn thì vùng chứa ở trên cuộn ngang.
              // EN: Preview slightly wider than A4 (230mm — reduced from 250mm as requested) for on-screen
              //     readability — in print, the @media print CSS forces it to 100% of the A4 page width (@page),
              //     so output stays true A4. Narrower containers scroll horizontally in the wrapper above.
              width: '230mm',
              minHeight: '297mm',
              margin: '0 auto',
              bgcolor: '#ffffff',
              color: '#000000',
              boxShadow: 3,

              // VI: Lề trong nội dung báo cáo: trên/dưới 40px, trái/phải 35px (khi in, @page trong globals.css cũng 40px/35px).
              // EN: Inner report margins: 40px top/bottom, 35px left/right (in print, @page in globals.css is also 40px/35px).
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
                mt: 2,

                // VI: Cỡ chữ trên tờ A4 dùng 0.85rem như dạng bảng (tăng từ mức 0.8rem của Odoo txu1 theo yêu cầu);
                //     padding dọc của ô cũng tăng lên 1.4 như dạng bảng cho dòng cao hơn một chút.
                // EN: A4 sheet text uses 0.85rem like table view (raised from Odoo txu1's 0.8rem as requested).
                '& .MuiTableCell-root': {
                  fontFamily: 'inherit',
                  color: '#000000',
                  fontSize: '0.85rem',
                  py: 1.4,

                  // VI: Giữa các dòng dùng nét chấm mờ mịn thay cho kẻ liền.
                  // EN: Between rows use a faint fine dotted line instead of a solid one.
                  borderBottom: '1px dotted rgba(0,0,0,0.18)',
                  borderTop: 'none'
                },

                // VI: Hover trên tờ A4: chữ đổi màu theo theme như dạng bảng (xanh nhạt ở theme sáng, trắng sáng ở
                //     theme tối) và giữ nguyên độ đậm của dòng. Ở theme tối nền hover đậm hơn (alpha 0.6) để chữ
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
              <TableHead>
                <TableRow>
                  {/* VI: Bỏ tên cột "Chỉ tiêu" — ô tiêu đề đầu để trống ở cả hai dạng xem. EN: The "Indicator" column title is omitted — the first header cell stays blank in both views. */}
                  <TableCell sx={{ fontWeight: 700 }} />
                  <TableCell sx={{ width: 90, fontWeight: 700 }}>{t.codeNumber}</TableCell>
                  <TableCell align='right' sx={{ width: 200, fontWeight: 700 }}>{t.closingBalance}</TableCell>
                  {comparison === 'previousYear' && (
                    <TableCell align='right' sx={{ width: 200, fontWeight: 700 }}>
                      {t.previousPeriodParen(formatDate(compDate))}
                    </TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {printRows.map((row, rowIndex) => {
                  // VI: Chỉ dòng level=0 mới in đậm (như dạng bảng); mọi dòng còn lại giữ chữ thường.
                  // EN: Only level=0 rows are bold (like table view); every other row stays regular.
                  const fontWeight = row.node.level === 0 ? 700 : 400

                  return (
                    <Fragment key={row.key}>
                      {row.node.level === 0 && rowIndex > 0 && (
                        <TableRow aria-hidden='true' sx={{ height: '22px', '&:hover': { backgroundColor: 'transparent !important' } }}>
                          <TableCell
                            colSpan={comparison === 'previousYear' ? 4 : 3}
                            style={{ padding: 0, border: 'none', height: 22, fontSize: 0, lineHeight: 0 }}
                          />
                        </TableRow>
                      )}
                    <TableRow
                      sx={theme => ({
                        // VI: Chỉ dòng level=0 mới có nền primary pha loãng nhạt trên tờ giấy trắng.
                        // EN: Only level=0 rows get a pale primary-tinted background on the white sheet.
                        backgroundColor:
                          row.node.level === 0
                            ? alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.07 : 0.14)
                            : undefined
                      })}
                    >
                      <TableCell>
                        <Box sx={{ pl: row.depth * 4, fontWeight }}>{row.node.name ?? '—'}</Box>
                      </TableCell>
                      <TableCell sx={{ fontWeight }}>{row.node.displayCode ?? ''}</TableCell>
                      <TableCell align='right' sx={{ fontWeight }}>
                        {formatMoney(lineAmount(row.node))}
                      </TableCell>
                      {comparison === 'previousYear' && (
                        <TableCell align='right' sx={{ fontWeight }}>
                          {formatMoney(row.node.id != null ? compAmounts[row.node.id] : null)}
                        </TableCell>
                      )}
                    </TableRow>
                    </Fragment>
                  )
                })}
                {printRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={comparison === 'previousYear' ? 4 : 3} align='center'>{t.noReportDataAtDate}</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Box>
      )}

      <Dialog open={drillOpen} onClose={() => setDrillOpen(false)} fullWidth maxWidth='lg'>
        <DialogTitle>
          {t.accountDetailsTitle} {drillPrefix}
          {drillData?.totalBalance != null ? t.balanceDrillDownLabel(formatMoney(drillData.totalBalance)) : ''}
        </DialogTitle>
        <DialogContent>
          {drillLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : drillError ? (
            <Alert severity='error'>{drillError}</Alert>
          ) : (
            <TableContainer>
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
                  }
                })}
              >
                <TableHead>
                  <TableRow>
                    <TableCell>{t.date}</TableCell>
                    <TableCell>{t.journalEntry}</TableCell>
                    <TableCell>{t.account}</TableCell>
                    <TableCell>{t.partner}</TableCell>
                    <TableCell>{t.narration}</TableCell>
                    <TableCell align='right'>{t.debit}</TableCell>
                    <TableCell align='right'>{t.credit}</TableCell>
                    <TableCell align='right'>{t.balance}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(drillData?.lines ?? []).map(line => (
                    <TableRow key={line.lineId} hover>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(line.date)}</TableCell>
                      <TableCell>{line.moveName ?? '—'}</TableCell>
                      <TableCell>
                        {line.accountCode ?? ''} {line.accountName ?? ''}
                      </TableCell>
                      <TableCell>{line.partnerName ?? '—'}</TableCell>
                      <TableCell>{line.label ?? '—'}</TableCell>
                      <TableCell align='right'>{formatMoney(line.debit)}</TableCell>
                      <TableCell align='right'>{formatMoney(line.credit)}</TableCell>
                      <TableCell align='right' sx={{ fontWeight: 600 }}>
                        {formatMoney(line.balance)}
                      </TableCell>
                    </TableRow>
                  ))}
                  {(drillData?.lines ?? []).length === 0 && (
                    <TableRow>
                      <TableCell colSpan={8} align='center' sx={{ py: 4, color: 'text.secondary' }}>{t.noEntriesInPeriod}</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <DialogActions>
          <Tooltip title={t.close}>
            <span>
              <Button variant='outlined' onClick={() => setDrillOpen(false)}>{t.close}</Button>
            </span>
          </Tooltip>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default BaoCaoCanDoi
