'use client'

// React Imports
import { Fragment, useEffect, useRef, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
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
import { alpha } from '@mui/material/styles'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { useUiText } from '@/hooks/useUiText'

// VI: Dữ liệu Bảng cân đối thử từ GET /acc/trial-balance?dateFrom=&dateTo= (TrialBalanceResponse phía Java, chỉ đọc).
//     Mỗi dòng là số liệu RIÊNG của tài khoản đó (chưa cộng dồn tài khoản con) — frontend tự gom nhóm theo mã.
// EN: Trial Balance data from GET /acc/trial-balance?dateFrom=&dateTo= (Java TrialBalanceResponse, read-only).
//     Each line holds the account's OWN amounts (children not yet aggregated) — the frontend groups by code.
type TrialLineType = {
  accountId?: number | null
  accountCode?: string | null
  accountName?: string | null
  openingBalance?: number | null
  debit?: number | null
  credit?: number | null
  endingBalance?: number | null
}

type TrialBalanceType = {
  dateFrom?: string | null
  dateTo?: string | null
  totalOpening?: number | null
  totalDebit?: number | null
  totalCredit?: number | null
  totalEnding?: number | null
  balanced?: boolean | null
  lines?: TrialLineType[] | null
}

type AmountsType = {
  openingBalance: number
  debit: number
  credit: number
  endingBalance: number
}

// VI: Nút cây trên bảng cân đối thử: tài khoản cha (kể cả nút cha tổng hợp không có dòng riêng) ôm các tài khoản con.
// EN: Tree node on the trial balance: a parent account (including synthetic parents with no own line) holding children.
type TrialTreeNode = {
  key: string
  code: string
  name: string
  synthetic: boolean
  own: AmountsType
  total: AmountsType
  children: TrialTreeNode[]
  line?: TrialLineType
}

type FlatTrialRow = {
  node: TrialTreeNode
  depth: number

  // VI: group = nút cha xổ các con (không số liệu); account = tài khoản lá (có số liệu riêng);
  //     total = dòng Cộng tổng của nhóm hiện ngay sau các nút con.
  // EN: group = parent expander button (no figures); account = leaf account (own figures);
  //     total = the group's total row right after its children.
  kind: 'group' | 'account' | 'total'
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
  totalBalance?: number | null
  lines?: DrillLineType[] | null
}

type AccountCatalogEntry = {
  id?: number | null
  code?: string | null
  name?: string | null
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

// VI: Tách số có dấu thành cột Nợ (số dương) / cột Có (giá trị tuyệt đối của số âm) cho các cột đầu kỳ.
// EN: Split a signed amount into the Debit column (positive) / Credit column (absolute value) for opening columns.
function debitColumn(value?: number | null): string {
  return value != null && value > 0 ? formatMoney(value) : ''
}

function creditColumn(value?: number | null): string {
  return value != null && value < 0 ? formatMoney(-value) : ''
}

// VI: Dựng cây tài khoản theo tiền tố mã số tài khoản (giống phân cấp tài khoản cha của Odoo):
//     cha TRỰC TIẾP của một tài khoản là tiền tố thật dài nhất của nó tồn tại trong danh mục (hoặc trong dữ liệu),
//     nên cây giữ đủ các cấp trung gian — ví dụ 333 là cha của 3331 và 3335, 3331 là cha của 33311,
//     3335 là cha của 33351. Mỗi nút còn nút con là một nút xổ và có dòng Tổng riêng (xem flattenTrialTree):
//     dòng Tổng của nút = số liệu riêng của nút đó + tổng mọi nút cháu (đệ quy). Thành viên hiện số liệu CHỈ là
//     các tài khoản endpoint trả về (kể cả tài khoản cha tự thân khi có dòng dữ liệu); nút cha tổng hợp
//     (không có dòng riêng) chỉ dùng để gom nhóm.
// EN: Build the account tree by code prefix (like Odoo's parent-account hierarchy): an account's DIRECT parent
//     is the longest proper prefix present in the account catalog (or in the data), so the tree keeps every
//     intermediate level — e.g. 333 is the parent of 3331 and 3335, 3331 is the parent of 33311, 3335 is the
//     parent of 33351. Every node that still has children is an expander button with its own total row (see
//     flattenTrialTree): a node's total row = its own amounts + all descendants (recursive). Rows showing
//     figures are ONLY the accounts the endpoint returned (including the parent account itself when it has a
//     data line); synthetic parents (no own line) serve purely as grouping nodes.
function buildTrialTree(lines: TrialLineType[], catalog: Map<string, AccountCatalogEntry>): TrialTreeNode[] {
  const sorted = [...lines].sort((a, b) =>
    String(a.accountCode ?? '').localeCompare(String(b.accountCode ?? ''))
  )

  const knownCodes = new Set<string>([...catalog.keys(), ...sorted.map(l => l.accountCode ?? '').filter(Boolean)])
  const nodes = new Map<string, TrialTreeNode>()

  const ensureNode = (code: string): TrialTreeNode => {
    const existing = nodes.get(code)

    if (existing) return existing

    const catalogEntry = catalog.get(code)
    const line = sorted.find(l => l.accountCode === code)

    const own: AmountsType = {
      openingBalance: line?.openingBalance ?? 0,
      debit: line?.debit ?? 0,
      credit: line?.credit ?? 0,
      endingBalance: line?.endingBalance ?? 0
    }

    const node: TrialTreeNode = {
      key: code,
      code,
      name: line?.accountName ?? catalogEntry?.name ?? code,
      synthetic: !line,
      own,
      total: { ...own },
      children: [],
      line
    }

    nodes.set(code, node)

    return node
  }

  const findParentCode = (code: string): string | null => {
    for (let len = code.length - 1; len >= 1; len--) {
      const prefix = code.slice(0, len)

      if (knownCodes.has(prefix)) return prefix
    }

    return null
  }

  // VI: Chuỗi nút cần dựng = mọi tài khoản endpoint trả về + mọi tiền tố cha tồn tại trong danh mục/dữ liệu
  //     dọc theo mã của chúng (ví dụ dòng 33311 cần thêm nút tổng hợp 3331 và 333; 33351 cần 3335 và 333).
  //     Không bổ sung tài khoản 0 nào ngoài chuỗi cha này.
  // EN: The node chain to build = every account the endpoint returned + every parent prefix present in the
  //     catalog/data along its code (e.g. line 33311 also needs synthetic nodes 3331 and 333; 33351 needs
  //     3335 and 333). No zero accounts beyond this parent chain are added.
  const neededCodes = new Set<string>()

  for (const line of sorted) {
    const code = line.accountCode ?? ''

    if (!code) continue

    neededCodes.add(code)

    for (let len = code.length - 1; len >= 1; len--) {
      const prefix = code.slice(0, len)

      if (knownCodes.has(prefix)) neededCodes.add(prefix)
    }
  }

  neededCodes.forEach(code => ensureNode(code))

  // VI: Gắn mỗi nút vào cha TRỰC TIẾP của nó (tiền tố thật dài nhất còn lại); nút không còn cha là gốc.
  //     Nhờ vậy cây giữ đủ cấp trung gian: 333 chứa 3331/3335, 3331 chứa 33311, 3335 chứa 33351.
  // EN: Attach each node to its DIRECT parent (the longest remaining proper prefix); nodes with no parent are
  //     roots. The tree therefore keeps every intermediate level: 333 holds 3331/3335, 3331 holds 33311,
  //     3335 holds 33351.
  const roots: TrialTreeNode[] = []

  nodes.forEach(node => {
    const parentCode = findParentCode(node.code)

    if (parentCode && nodes.has(parentCode)) {
      const parent = nodes.get(parentCode) as TrialTreeNode

      if (!parent.children.some(child => child.key === node.key)) {
        parent.children.push(node)
      }
    } else {
      roots.push(node)
    }
  })

  const sortChildren = (node: TrialTreeNode) => {
    node.children.sort((a, b) => a.code.localeCompare(b.code))
    node.children.forEach(sortChildren)
  }

  roots.forEach(sortChildren)
  roots.sort((a, b) => a.code.localeCompare(b.code))

  const computeTotals = (node: TrialTreeNode): AmountsType => {
    const total: AmountsType = { ...node.own }

    for (const child of node.children) {
      const childTotal = computeTotals(child)

      total.openingBalance += childTotal.openingBalance
      total.debit += childTotal.debit
      total.credit += childTotal.credit
      total.endingBalance += childTotal.endingBalance
    }

    node.total = total

    return total
  }

  roots.forEach(computeTotals)

  return roots
}

function flattenTrialTree(nodes: TrialTreeNode[], expanded: Set<string>): FlatTrialRow[] {
  const out: FlatTrialRow[] = []

  const walk = (current: TrialTreeNode[], depth: number) => {
    for (const node of current) {
      if (node.children.length > 0) {
        // VI: Nút cha chỉ xổ các thành viên — không hiển thị số liệu. Chính tài khoản cha cũng là một thành viên
        //     của nhóm (dòng đầu nhóm với số liệu riêng), sau các con là dòng Tổng của nhóm.
        // EN: The parent button only expands to its members — no figures. The parent account itself is also a
        //     group member (first row inside the group, with its own figures), followed by the group total row.
        out.push({ node, depth, kind: 'group' })

        if (expanded.has(node.key)) {
          // VI: Tài khoản cha chỉ hiện thành viên khi nó có dòng dữ liệu thật từ endpoint (không hiện dòng 0 tự tạo).
          // EN: The parent account appears as a member row only when it has a real endpoint line (no invented zero rows).
          if (node.line) {
            out.push({ node, depth: depth + 1, kind: 'account' })
          }

          walk(node.children, depth + 1)

          // VI: Dòng Tổng đặt ngang cấp với nút cha (cùng depth với dòng nút cha).
          // EN: The total row sits at the same level as the parent button row (same depth as the group row).
          out.push({ node, depth, kind: 'total' })
        }
      } else {
        out.push({ node, depth, kind: 'account' })
      }
    }
  }

  walk(nodes, 0)

  return out
}

// VI: Trang Bảng cân đối thử theo mẫu Odoo /odoo/trial-balance, khung trang dùng chung với Bảng cân đối kế toán:
//     dữ liệu phẳng từ ERP được gom nhóm theo mã tài khoản thành cây cha-con — nút cha chỉ xổ các thành viên
//     (không hiển thị số liệu), tài khoản cha tự thân cũng là một thành viên hiện đầu nhóm với số liệu riêng,
//     cuối mỗi nhóm có dòng "Tổng <mã> <tên tài khoản cha>" cộng cả cha lẫn các con; số dư cuối kỳ để
//     MỘT cột ký số âm/dương như Odoo.
// EN: Trial Balance page following Odoo's /odoo/trial-balance, sharing the Balance Sheet page frame:
//     flat ERP rows are grouped by account code into a parent/child tree — parent buttons only expand to
//     their members (no figures), the parent account itself is also a member shown first in the group with
//     its own figures, and each group ends with a "Tổng <code> <parent name>" total row; the ending balance
//     is a single signed column like Odoo.
const BangCanDoiThu = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const today = new Date().toISOString().slice(0, 10)

  const [dateTo, setDateTo] = useState<string>(today)

  // VI: Không có ô chọn Từ ngày: báo cáo luôn lấy từ 01/01 của năm được chọn (năm của Đến ngày) tới Đến ngày.
  // EN: No From-date picker: the report always runs from Jan 1 of the selected year to the To date.
  const dateFrom = `${dateTo.slice(0, 4)}-01-01`

  const [data, setData] = useState<TrialBalanceType | null>(null)
  const [roots, setRoots] = useState<TrialTreeNode[]>([])
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  const [viewMode, setViewMode] = useState<string>('a4')

  const [drillOpen, setDrillOpen] = useState<boolean>(false)
  const [drillLoading, setDrillLoading] = useState<boolean>(false)
  const [drillError, setDrillError] = useState<string>('')
  const [drillTitle, setDrillTitle] = useState<string>('')
  const [drillData, setDrillData] = useState<DrillDownType | null>(null)

  const catalogCacheRef = useRef<Map<string, AccountCatalogEntry> | null>(null)

  async function loadAccountCatalog(): Promise<Map<string, AccountCatalogEntry>> {
    if (catalogCacheRef.current) return catalogCacheRef.current

    const map = new Map<string, AccountCatalogEntry>()

    try {
      const res = await fetch(`${erpUrl}/api/config/accounts?limit=500&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (res.ok) {
        const json = await res.json()
        const items = (json?.data?.items ?? []) as AccountCatalogEntry[]

        for (const item of items) {
          if (item.code) map.set(item.code, item)
        }
      }
    } catch {
      // VI: Danh mục tài khoản lỗi thì vẫn gom nhóm theo tiền tố mã có trong dữ liệu.
      // EN: If the account catalog fails, grouping falls back to prefixes present in the data itself.
    }

    catalogCacheRef.current = map

    return map
  }

  async function loadTrialBalance(to: string = dateTo) {
    setLoading(true)
    setError('')

    try {
      const from = `${to.slice(0, 4)}-01-01`
      const query = new URLSearchParams({ dateFrom: from, dateTo: to })

      const [res, catalog] = await Promise.all([
        fetch(`${erpUrl}/acc/trial-balance?${query.toString()}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }),
        loadAccountCatalog()
      ])

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorTrialBalance(res.status, erpUrl))
      }

      // VI: Endpoint trial-balance trả TrialBalanceResponse trần (không bọc ApiResponse).
      // EN: The trial-balance endpoint returns a bare TrialBalanceResponse (no ApiResponse envelope).
      const trial = (json?.data && !json?.lines ? json.data : json) as TrialBalanceType
      const tree = buildTrialTree(trial.lines ?? [], catalog)

      // VI: Mặc định các mục cha thu gọn khi tải trang — chỉ xổ ra khi người dùng bấm vào nút cha.
      // EN: Parent groups start collapsed on load — they expand only when the user clicks a parent row.
      setExpanded(new Set())
      setRoots(tree)
      setData(trial)
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setData(null)
      setRoots([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTrialBalance()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleRow = (row: FlatTrialRow) => {
    if (row.kind === 'group') {
      setExpanded(prev => {
        const next = new Set(prev)

        if (next.has(row.node.key)) {
          next.delete(row.node.key)
        } else {
          next.add(row.node.key)
        }

        return next
      })
    } else {
      // VI: Dòng tài khoản và dòng Cộng đều drill-down theo mã (dòng Cộng lấy cả bút toán của tài khoản cha + các con theo tiền tố).
      // EN: Account and Cộng rows drill down by code (the Cộng row's prefix also captures the parent account's own entries).
      openDrillDown({
        accountCode: row.node.code,
        accountName: row.node.name,
        accountId: row.node.line?.accountId
      })
    }
  }

  async function openDrillDown(line: TrialLineType) {
    const prefix = (line.accountCode ?? '').trim()

    if (!prefix) return

    setDrillTitle(`${prefix} — ${line.accountName ?? ''}`)
    setDrillOpen(true)
    setDrillLoading(true)
    setDrillError('')
    setDrillData(null)

    try {
      const query = new URLSearchParams({
        accountCodePrefix: prefix,
        dateFrom,
        dateTo,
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

  const handlePrint = () => {
    if (viewMode !== 'a4') {
      setViewMode('a4')
    }

    setTimeout(() => window.print(), 350)
  }

  const flatRows = flattenTrialTree(roots, expanded)

  // VI: Bản Print layout dùng đúng trạng thái xổ hiện tại — mặc định các nút cha thu gọn, bấm vào nút cha
  //     ngay trên tờ giấy để xổ các tài khoản con (và dòng Tổng của nhóm) trước khi in.
  // EN: The Print layout uses the current expand state — parent buttons start collapsed by default; click a
  //     parent row right on the sheet to unfold its child accounts (and the group total row) before printing.
  const printRows = flatRows

  // VI: Cộng toàn bộ cây theo tổng của các nút gốc (không cộng trùng các nút con).
  const sumOpeningDebit = roots.reduce(
    (sum, n) => sum + (n.total.openingBalance > 0 ? n.total.openingBalance : 0),
    0
  )

  const sumOpeningCredit = roots.reduce(
    (sum, n) => sum + (n.total.openingBalance < 0 ? -n.total.openingBalance : 0),
    0
  )

  const sumDebit = roots.reduce((sum, n) => sum + n.total.debit, 0)
  const sumCredit = roots.reduce((sum, n) => sum + n.total.credit, 0)
  const sumEnding = roots.reduce((sum, n) => sum + n.total.endingBalance, 0)

  // VI: Bề rộng cột cố định để hàng tên cột hai tầng thẳng đúng với các cột số liệu bên dưới ở cả dạng bảng
  //     lẫn Print layout. Số dư đầu kỳ hiện gần như luôn bằng 0 (không có dữ liệu) nên hai cột đầu kỳ thu hẹp
  //     xuống tối thiểu (4% mỗi cột) và nhường bề ngang cho cột Tài khoản (45%) cùng các cột phát sinh/cuối kỳ;
  //     khi có số liệu đầu kỳ thật thì trở lại bề rộng đầy đủ.
  // EN: Fixed column widths so the two-row header aligns exactly with the data columns in both table and Print
  //     layout modes. Opening balances are currently almost always zero (no data), so the two opening columns
  //     shrink to a minimum (4% each) and yield width to the Account column (45%) and the period/ending columns;
  //     when real opening data appears they return to full width.
  const hasOpeningData = (data?.lines ?? []).some(line => (line.openingBalance ?? 0) !== 0)
  const accountColWidth = hasOpeningData ? '34%' : '45%'
  const openingColWidth = hasOpeningData ? '13.2%' : '4%'
  const moneyColWidth = hasOpeningData ? '13.2%' : '15.66%'

  const trialColGroup = (
    <colgroup>
      <col style={{ width: accountColWidth }} />
      <col style={{ width: openingColWidth }} />
      <col style={{ width: openingColWidth }} />
      <col style={{ width: moneyColWidth }} />
      <col style={{ width: moneyColWidth }} />
      <col style={{ width: moneyColWidth }} />
    </colgroup>
  )

  const headerRow = (
    <>
      <TableRow>
        <TableCell rowSpan={2} sx={{ fontWeight: 700, verticalAlign: 'bottom' }}>{t.account}</TableCell>
        <TableCell colSpan={2} align='center' sx={{ fontWeight: 700 }}>{t.openingBalanceAbbr}</TableCell>
        <TableCell colSpan={2} align='center' sx={{ fontWeight: 700 }}>{t.movementInPeriod}</TableCell>
        <TableCell rowSpan={2} align='right' sx={{ fontWeight: 700, verticalAlign: 'bottom' }}>{t.closingBalanceFull}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell align='right' sx={{ fontWeight: 700 }}>{t.debit}</TableCell>
        <TableCell align='right' sx={{ fontWeight: 700 }}>{t.credit}</TableCell>
        <TableCell align='right' sx={{ fontWeight: 700 }}>{t.debit}</TableCell>
        <TableCell align='right' sx={{ fontWeight: 700 }}>{t.credit}</TableCell>
      </TableRow>
    </>
  )

  const renderBodyRows = (rows: FlatTrialRow[], interactive: boolean) => (
    <>
      {rows.map(row => {
        const isExpanded = expanded.has(row.node.key)
        const isGroupRow = row.kind === 'group'
        const isTotalRow = row.kind === 'total'

        // VI: Nút cha thu gọn dùng kiểu chữ thường (400), xổ ra thì đậm (700).
        // EN: Collapsed parent buttons use regular weight (400); expanded parents are bold (700).
        const fontWeight = isGroupRow ? (isExpanded ? 700 : 400) : isTotalRow || row.depth === 0 ? 700 : 400

        const accountFontWeight =
          isGroupRow || (row.kind === 'account' && row.depth > 0)
            ? row.kind === 'account' && row.depth > 0
              ? 400
              : fontWeight
            : Math.max(fontWeight, 600)

        // VI: Dòng tài khoản hiện số liệu RIÊNG; dòng Tổng hiện số cộng dồn của cả nhóm. Nút cha thu gọn hiện
        //     tổng của nhóm ngay trên dòng cha; xổ ra thì dòng cha trống và tổng nằm ở dòng Tổng phía dưới các con.
        // EN: Account rows show OWN amounts; total rows show the whole group's accumulated amounts. A collapsed
        //     parent shows the group total on its own row; when expanded the parent row is blank and the total
        //     sits on the total row below the children.
        const amounts = row.kind === 'account' ? row.node.own : row.node.total

        // VI: Số dư cuối kỳ âm hiển thị màu đỏ đậm để dễ nhận biết (áp dụng cho cả hai dạng xem qua render dùng chung).
        //     Ô cuối kỳ dùng !important cho màu đỏ vì bảng A4 có quy tắc ép mọi ô thành màu đen với độ ưu tiên cao hơn.
        // EN: A negative ending balance is shown in dark red for easy recognition (applies to both views via shared
        //     rendering). The ending cell uses !important for the red because the A4 table forces every cell to
        //     black with higher specificity.

        // VI: Các dòng cách đều nhau — không chèn hàng trống giữa các nhóm (tránh khoảng cách dư ở dạng bảng).
        // EN: Rows are evenly spaced — no blank spacer rows between groups (avoids excess gaps in table mode).
        return (
          <Fragment key={`${row.node.key}-${row.kind}`}>
            <TableRow
              hover={interactive}
              onClick={interactive || isGroupRow ? () => toggleRow(row) : undefined}
              sx={theme => ({
                cursor: interactive ? 'pointer' : 'default',
                fontWeight,

                // VI: Hover (chỉ dạng tương tác): nền NHẠT hơn + chữ đổi màu theo theme (xanh nhạt ở theme sáng,
                //     trắng sáng ở theme tối) nhưng GIỮ NGUYÊN độ đậm của dòng — không ép đậm khi rê chuột.
                // EN: Hover (interactive mode only): PALER background + theme-based text color (pale blue in the
                //     light theme, bright white in the dark theme) while KEEPING the row's original weight — no
                //     forced bolding on hover.
                ...(interactive
                  ? {
                      '&:hover': {
                        backgroundColor: alpha(
                          theme.palette.primary.main,
                          theme.palette.mode === 'light' ? 0.06 : 0.14
                        ),
                        '& .MuiTableCell-root, & .MuiTypography-root': {
                          color: theme.palette.mode === 'light' ? theme.palette.primary.light : '#ffffff'
                        }
                      }
                    }
                  : {})
              })}
            >
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', pl: row.depth * 4 }}>
                  {isGroupRow ? (
                    <IconButton
                      className='no-print'
                      size='small'
                      sx={{
                        mr: 1,
                        p: 0.25,

                        // VI: Icon xổ/thu gọn nhỏ hơn một chút (1rem thay vì mặc định 1.5rem); bề rộng tổng
                        //     (icon + padding + margin) vẫn khớp ô trống 28px của dòng con.
                        // EN: Slightly smaller expand/collapse icon (1rem instead of the default 1.5rem); total
                        //     width (icon + padding + margin) still matches the 28px leaf-row spacer.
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
                    component='span'
                    sx={theme => ({
                      fontWeight: accountFontWeight,
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                      fontSize: '0.85rem',
                      mr: 2,

                      // VI: Màu chữ đậm nhất ở dạng bảng (đen theme sáng, trắng theme tối); đen trên tờ A4 trắng ở dạng in.
                      // EN: Strongest text color in table mode (black in light theme, white in dark theme); black on the white A4 sheet in print mode.
                      color: interactive ? (theme.palette.mode === 'light' ? '#000000' : '#ffffff') : '#000000'
                    })}
                  >
                    {isTotalRow ? t.totalForCode(row.node.code) : row.node.code}
                  </Typography>
                  <Typography
                    component='span'
                    sx={theme => ({
                      fontWeight: accountFontWeight,
                      fontFamily:
                        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                      fontSize: '0.85rem',
                      color: interactive ? (theme.palette.mode === 'light' ? '#000000' : '#ffffff') : '#000000'
                    })}
                  >
                    {row.node.name}
                  </Typography>
                </Box>
              </TableCell>
              {isGroupRow && isExpanded ? (
                <>
                  <TableCell />
                  <TableCell />
                  <TableCell />
                  <TableCell />
                  <TableCell />
                  <TableCell />
                </>
              ) : (
                <>
                  <TableCell align='right'>{debitColumn(amounts.openingBalance)}</TableCell>
                  <TableCell align='right'>{creditColumn(amounts.openingBalance)}</TableCell>
                  <TableCell align='right'>{formatMoney(amounts.debit)}</TableCell>
                  <TableCell align='right'>{formatMoney(amounts.credit)}</TableCell>
                  <TableCell
                    align='right'
                    sx={theme => ({
                      fontWeight,
                      ...(amounts.endingBalance < 0
                        ? { color: `${theme.palette.error.dark} !important` }
                        : {})
                    })}
                  >
                    {formatMoney(amounts.endingBalance)}
                  </TableCell>
                </>
              )}
            </TableRow>
          </Fragment>
        )
      })}
      {rows.length === 0 && (
        <TableRow>
          <TableCell colSpan={6} align='center' sx={{ py: 6, color: 'text.secondary' }}>
            {error ? t.erpDataLoadFailed : t.noAccountBalanceInPeriod}
          </TableCell>
        </TableRow>
      )}
    </>
  )

  const footerRow = (
    <TableRow>
      <TableCell sx={{ fontWeight: 700 }}>{t.subtotalWord}</TableCell>
      <TableCell align='right' sx={{ fontWeight: 700 }}>{formatMoney(sumOpeningDebit)}</TableCell>
      <TableCell align='right' sx={{ fontWeight: 700 }}>{formatMoney(sumOpeningCredit)}</TableCell>
      <TableCell align='right' sx={{ fontWeight: 700 }}>{formatMoney(sumDebit)}</TableCell>
      <TableCell align='right' sx={{ fontWeight: 700 }}>{formatMoney(sumCredit)}</TableCell>
      <TableCell
        align='right'
        sx={theme => ({
          fontWeight: 700,
          ...(sumEnding < 0 ? { color: `${theme.palette.error.dark} !important` } : {})
        })}
      >
        {formatMoney(sumEnding)}
      </TableCell>
    </TableRow>
  )

  return (

    // VI: Ở CẢ HAI dạng xem, Card gốc (con trực tiếp của <main>) gắn contentHeightFixed như trang Bảng cân đối kế toán — trang không cuộn, vùng bảng/tờ giấy bên trong cuộn.
    // EN: In BOTH views, the root Card (direct child of <main>) carries contentHeightFixed like the Balance Sheet page — the page does not scroll; the table/sheet area inside scrolls.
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
      {/* VI: Cột giữa của hàng tiêu đề giãn đúng 1 cột của lưới layout (1 điều khiển chiếm đúng một cột: vùng giữa
          chiếm 1fr trong tổng 4fr ở lg / 5fr ở xl, hai cột bên chia phần còn lại) nên cụm điều khiển luôn nằm đúng
          tâm toàn bộ bề ngang nội dung — không bị kéo lệch theo độ dài tên báo cáo — tức cũng đúng tâm tờ Print căn
          giữa bên dưới.
          EN: The middle column of the title row spans exactly 1 layout-grid column (1 control taking exactly one
          column: the middle zone takes 1fr of 4fr at lg / 5fr at xl, the side columns share the rest), so the
          controls always sit at the exact center of the full content width — never shifted by the report-title
          length — i.e. also centered over the centered Print sheet below. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateAreas: { xs: '"title print" "controls controls"', lg: '"title controls print"' },
          gridTemplateColumns: { xs: '1fr auto', lg: 'minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1.5fr)', xl: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 2fr)' },
          alignItems: 'flex-start',
          columnGap: 3,
          rowGap: 2,
          mb: 4
        }}
      >
        <Box sx={{ gridArea: 'title', display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', minWidth: 0 }}>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.trialBalance}</Typography>
          {data?.balanced != null && (
            <Chip
              size='small'
              variant='outlined'
              color={data.balanced ? 'success' : 'error'}
              label={data.balanced ? t.balancedLabel : t.unbalancedLabel}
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
            label={t.toDate}
            format='yyyy-MM-dd'
            value={dateTo ? parseISO(dateTo) : null}
            onChange={value => {
              const next = value && isValid(value) ? format(value, 'yyyy-MM-dd') : ''

              setDateTo(next)

              if (next) {
                loadTrialBalance(next)
              }
            }}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
            sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 4px)', md: 'calc(33.333% - 5.333px)', lg: '100%', xl: '100%' } }}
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
              //     (tăng một bậc từ 0.8rem theo yêu cầu người dùng),
              //     gồm cả các cột chỉ số; màu chữ đậm nhất (đen tuyền theme sáng, trắng sáng theme tối) cho mọi cột.
              //     Padding dọc của ô tăng lên 1.4 cho dòng cao hơn một chút.
              // EN: Every cell in table mode uses the Odoo font (--font-sans-serif) and 0.85rem size like the txu1
              //     Balance Sheet page (raised one step from 0.8rem as requested), including the amount columns;
              //     strongest text color (pure black in light
              //     theme, bright white in dark theme) for every column. Cell vertical padding raised to 1.4 for slightly taller rows.
              '& .MuiTableCell-root': {
                py: 1.4,
                fontSize: '0.85rem',
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
              }
            })}
          >
            {trialColGroup}
            <TableHead>{headerRow}</TableHead>
            <TableBody>{renderBodyRows(flatRows, true)}</TableBody>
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
              width: '250mm',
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

                // VI: Cỡ chữ trên tờ A4 dùng 0.85rem như dạng bảng (tăng từ mức 0.8rem của Odoo txu1 theo yêu cầu);
                //     padding dọc của ô cũng tăng lên 1.4 như dạng bảng cho dòng cao hơn một chút.
                // EN: A4 sheet text uses 0.85rem like table view (raised from Odoo txu1's 0.8rem as requested);
                //     cell vertical padding is also raised to 1.4 like table view for slightly taller rows.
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
              {trialColGroup}
              <TableHead>{headerRow}</TableHead>
              <TableBody>{renderBodyRows(printRows, false)}</TableBody>
              <TableFooter>{footerRow}</TableFooter>
            </Table>
          </Box>
        </Box>
      )}

      <Dialog open={drillOpen} onClose={() => setDrillOpen(false)} fullWidth maxWidth='lg'>
        <DialogTitle>{t.accountDetailsTitle} {drillTitle}</DialogTitle>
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
                    <TableCell>{t.document}</TableCell>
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

export default BangCanDoiThu
