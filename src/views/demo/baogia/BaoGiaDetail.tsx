'use client'

// React Imports
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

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
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Switch from '@mui/material/Switch'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { alpha, useTheme } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'

// Third-party Imports
import { useSelector } from 'react-redux'
import { format, isValid, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// VI: Dòng báo giá/đơn bán trên chi tiết (mirror sale.order.line của Odoo) — trả về kèm đơn ở
//     GET /acc/sale-orders/{id}; dòng section/note có displayType, dòng tùy chọn có optional=true.
// EN: Quotation/sale-order line on the detail (mirrors Odoo sale.order.line) — returned with the order
//     from GET /acc/sale-orders/{id}; section/note lines carry displayType, optional lines optional=true.
type SaleOrderLineType = {
  id?: number | null
  productId?: number | null
  productName?: string | null
  name?: string | null
  quantity?: number | string | null
  uomId?: number | null
  uomName?: string | null
  priceUnit?: number | string | null
  priceSubtotal?: number | string | null
  priceTax?: number | string | null
  priceTotal?: number | string | null
  taxIds?: number[] | null
  taxNames?: string[] | null
  displayType?: string | null
  optional?: boolean | null
  sequence?: number | null
  state?: string | null
  qtyDelivered?: number | string | null
  qtyInvoiced?: number | string | null
  qtyToInvoice?: number | string | null
  customerLead?: number | null
  analyticDistribution?: string | null
}

// VI: Hoá đơn bán liên quan tới đơn (tab Chứng từ liên quan) — một dòng tóm tắt account_move out_invoice.
// EN: A customer invoice related to the order (Related Documents tab) — a summary row of an out_invoice move.
type SaleRelatedInvoiceType = {
  id: number
  name?: string | null
  moveType?: string | null
  state?: string | null
  paymentState?: string | null
  invoiceDate?: string | null
  amountTotal?: number | string | null
}

// VI: Phiếu giao hàng liên quan tới đơn (tab Chứng từ liên quan) — một dòng tóm tắt stock_picking outgoing.
// EN: A delivery related to the order (Related Documents tab) — a summary row of an outgoing stock picking.
type SaleRelatedPickingType = {
  id: number
  name?: string | null
  state?: string | null
  pickingType?: string | null
  scheduledDate?: string | null
  doneDate?: string | null

  // VI: Tóm tắt move của phiếu (BE mới trả từ 2026-12-27) — cổng xoá dòng dùng để biết dòng nào còn
  //     phiếu mở mang lượng thực nhập; BE cũ thiếu trường thì cổng này tự tắt, BE chốt khi Lưu.
  // EN: Per-move summary (returned by newer BE from 2026-12-27) — the line-removal gate uses it to
  //     know which line still has an open picking carrying actual quantities; absent on older BE,
  //     this check disables itself and the BE decides at Save time.
  moves?: Array<{
    id: number
    productId?: number | null
    saleLineId?: number | null
    demandQty?: number | string | null
    doneQty?: number | string | null
    state?: string | null
  }> | null
}

// VI: Chi tiết báo giá/đơn bán (GET /acc/sale-orders/{id}) — header + toàn bộ dòng
//     + hoá đơn bán/phiếu giao liên quan.
// EN: Quotation/sale-order detail (GET /acc/sale-orders/{id}) — header + all lines
//     + related customer invoices/deliveries.
type SaleOrderDetailType = {
  id: number
  name?: string | null
  state?: string | null
  templateId?: number | null
  teamId?: number | null
  invoiceStatus?: string | null
  deliveryStatus?: string | null
  partnerId?: number | null
  partnerName?: string | null
  dateOrder?: string | null
  validityDate?: string | null
  currencyId?: number | null
  currencyName?: string | null
  note?: string | null
  requirePayment?: boolean | null
  requireSignature?: boolean | null
  amountUntaxed?: number | string | null
  amountTax?: number | string | null
  amountTotal?: number | string | null
  lines?: SaleOrderLineType[] | null
  customerInvoices?: SaleRelatedInvoiceType[] | null
  deliveries?: SaleRelatedPickingType[] | null
}

// VI: Dòng đang sửa trong form — mọi số liệu giữ dạng chuỗi như ô nhập; key ổn định để React theo dõi khi
//     thêm/xóa dòng giữa chừng. Dòng hiển thị (section/note) và dòng tùy chọn giữ nguyên khi lưu (chỉ dòng
//     sản phẩm thường sửa được). BE tính lại toàn bộ số tiền khi lưu (PUT/POST).
// EN: A line being edited in the form — every number kept as text like the inputs; a stable key lets React
//     track rows as they are added/removed mid-edit. Display lines (section/note) and optional lines are
//     preserved untouched on save (only normal product lines are editable). The BE recomputes all amounts on save.
type EditableLineType = {
  key: string

  // VI: Id dòng đã lưu trên BE (null với dòng mới thêm) — gửi lại khi Lưu để BE khớp đúng thực thể dòng
  //     khi đơn đã xác nhận đưa về báo giá (khớp theo vị trí từng lệch thứ tự gây lỗi đổi sản phẩm giả).
  // EN: Saved BE line id (null for newly added lines) — sent back on save so the BE matches the exact line
  //     entity when a confirmed order is reset to quotation (position matching once mismatched row order
  //     and raised a false product-change error).
  id: number | null
  productId: string
  productName: string
  name: string
  quantity: string
  uomName: string
  priceUnit: string
  taxIds: number[]
  taxNames: string[]
  priceSubtotal: string
  displayType: string | null
  optional: boolean
  qtyDelivered: string
  qtyInvoiced: string
  analyticDistribution: string | null
}

type OptionType = {
  id: number
  name?: string | null
  display_name?: string | null
  type_tax_use?: string | null
}

const optionLabel = (option: OptionType) => option.name ?? option.display_name ?? `#${option.id}`

// VI: Ánh xạ state đơn bán sang chỉ số bước trên wordmark (Báo giá → Đã gửi → Đơn bán hàng → Đã hủy, mirror
//     vòng đời sale.order của Odoo 20; trạng thái done cũ của BE coi như đơn bán hàng). Trạng thái lạ trả -1:
//     không đoạn nào sáng, header hiện chip trạng thái thay thế (như trang chi tiết phiếu lương/bút toán).
// EN: Map the sale-order state to a wordmark step index (Quotation → Sent → Sale Order → Cancelled,
//     mirroring Odoo 20's sale.order lifecycle; the BE's legacy done counts as sale). Unknown states return
//     -1: no segment lit and the header falls back to a state chip (like the payslip/journal details).
function saleOrderStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'sent':
      return 1
    case 'sale':
    case 'done':
      return 2
    case 'cancel':
      return 3
    default:
      return -1
  }
}

// VI: Nhãn 4 đoạn wordmark theo tiếng Việt của trang.
// EN: The 4 wordmark segment labels in this page's Vietnamese.

// VI: Wordmark trạng thái đơn bán theo mẫu phiếu lương/bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Sale-order status wordmark following the payslip/journal mẫu: tight arrow segments, active segment
//     strongest light primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via
//     clip-path, Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const SaleOrderStatusBar = ({ state }: { state?: string | null }) => {
  const t = useUiText()

  const steps = [
    { key: 'draft', label: t.quotation },
    { key: 'sent', label: t.sent },
    { key: 'sale', label: t.salesOrder },
    { key: 'cancel', label: t.cancelled }
  ]

  const theme = useTheme()
  const activeIndex = saleOrderStateStepIndex(state)
  const isLight = theme.palette.mode === 'light'

  // VI: Góc ngoài cắt 2px trong polygon để tạo cảm giác bo tròn 2px (clip-path ghi đè border-radius thông thường):
  //     đoạn đầu bo trái + mũi tên phải, các đoạn giữa hõm trái + mũi tên phải, đoạn cuối hõm trái + bo phải.
  // EN: Outer corners are cut by 2px in the polygons to mimic a 2px radius (clip-path overrides border-radius):
  //     first segment rounds left + points right, middle segments notch left + point right, last notches left + rounds right.
  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label={t.quotationStatusAria}>
      {steps.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === steps.length - 1 ? clipPaths[2] : clipPaths[1]

        return (
          <Box
            key={step.key}
            sx={{
              // VI: Khoảng trống NHÌN THẤY giữa hai đoạn = độ sâu hõm mũi tên (8px) + độ chồng lấn (-6px) = 2px.
              // EN: The VISIBLE gap between segments = arrow notch depth (8px) + overlap (-6px) = 2px.
              ml: index === 0 ? 0 : '-6px',
              minWidth: { xs: 84, sm: 96 },
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
              px: 1.5,
              pl: index === 0 ? 1.5 : 2.5,
              clipPath,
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

// VI: Nhãn trạng thái hoá đơn/giao hàng ở tab Thông tin khác (từ vựng selection của Odoo 20; BE trả enum name
//     INVOICED/TO_INVOICE/NO và NOT_DELIVERED… nên chuẩn hoá hoa/thường).
// EN: Invoice/delivery status labels on the Other Information tab (Odoo 20 selection vocabulary; the BE
//     returns enum names INVOICED/TO_INVOICE/NO and NOT_DELIVERED…, hence case normalisation).
const saleInvoiceStatusLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'no':
      return t.noInvoiceToIssue
    case 'to invoice':
      return t.invoiceToIssue
    case 'invoiced':
      return t.allInvoicesIssued
    case 'upselling':
      return t.upsellOpportunity
    default:
      return value ?? '—'
  }
}

const saleDeliveryStatusLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'pending':
    case 'not_delivered':
      return t.notDelivered
    case 'started':
      return t.startedLabel
    case 'partial':
      return t.partiallyDelivered
    case 'full':
    case 'delivered':
      return t.fullyDelivered
    default:
      return value ?? '—'
  }
}

// VI: Nhãn trạng thái hoá đơn bán/phiếu giao ở tab Chứng từ liên quan (BE trả enum name DRAFT/POSTED/CANCEL,
//     NOT_PAID/PAID… và trạng thái phiếu kho của Odoo — chuẩn hoá hoa/thường).
// EN: Customer-invoice/delivery status labels on the Related Documents tab (the BE returns
//     DRAFT/POSTED/CANCEL, NOT_PAID/PAID… enum names and Odoo picking states — case-normalised).
const billStateLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'draft':
      return t.draftParen
    case 'posted':
      return t.postedParen
    case 'cancel':
      return t.cancelledParen
    default:
      return value ?? '—'
  }
}

const billPaymentStateLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'not_paid':
      return t.unpaid
    case 'in_payment':
      return t.payingLabel
    case 'partial':
      return t.partiallyPaidLabel
    case 'paid':
      return t.paid
    case 'reversed':
      return t.reversedLabel
    default:
      return value ?? '—'
  }
}

const pickingStateLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'draft':
      return t.draftParen
    case 'waiting':
      return t.pendingProcessing
    case 'confirmed':
      return t.validatedParen
    case 'assigned':
      return t.readyStatus
    case 'done':
      return t.completed
    case 'cancel':
      return t.cancelledParen
    default:
      return value ?? '—'
  }
}

// VI: Định dạng ngày ISO của BE sang dd/mm/yyyy (BE trả datetime ISO cho các mốc ngày chứng từ liên quan).
// EN: Formats the BE ISO date to dd/mm/yyyy (the BE returns ISO datetimes for related-document dates).
const formatDate = (value?: string | null) => {
  if (!value) return '—'

  const parts = String(value).slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : String(value)
}

const toDateInputValue = (value?: string | null) => (value ? String(value).slice(0, 10) : '')

const todayInputValue = () => {
  const now = new Date()

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// VI: Định dạng số tiền/số lượng vi-VN không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats money/quantities in vi-VN without trailing decimals (the BE returns BigDecimal as numbers).
const formatMoney = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount) ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount) : '—'
}

// VI: Bộ đếm khóa dòng ở cấp module (ổn định qua các lần render, không đụng ref trong lúc render).
// EN: Module-level line-key counter (stable across renders, no ref access during render).
let editableLineSeq = 0

const nextEditableLineKey = () => `line-${++editableLineSeq}`

const makeEmptyLine = (): EditableLineType => ({
  key: nextEditableLineKey(),
  id: null,
  productId: '',
  productName: '',
  name: '',
  quantity: '1',
  uomName: '',
  priceUnit: '',
  taxIds: [],
  taxNames: [],
  priceSubtotal: '',
  displayType: null,
  optional: false,
  qtyDelivered: '0',
  qtyInvoiced: '0',
  analyticDistribution: null
})

// VI: Trường chỉ đọc dạng ô nhập bị vô hiệu (như ReadOnlyField của trang nhân viên) nhưng giữ màu chữ gần như
//     trường thường để dễ đọc giá trị đã lưu.
// EN: Read-only field shaped like a disabled input (like the employee page's ReadOnlyField) while keeping
//     near-normal text color so stored values stay readable.
const ReadOnlyField = ({ label, value }: { label: string; value?: ReactNode }) => (
  <TextField
    fullWidth
    size='small'
    label={label}
    value={value ?? '—'}
    disabled
    InputLabelProps={{ shrink: true }}
    InputProps={{ readOnly: true }}
  />
)

// VI: Chi tiết báo giá (mirror form sale.order của Odoo) theo sườn trang chi tiết nhân viên: header quay lại +
//     tiêu đề bên trái; cột phải gồm wordmark trạng thái ở trên và hàng nút hành động theo trạng thái ngay bên
//     dưới (Lưu/Gửi/Xác nhận/Tạo hoá đơn/Hủy/Đặt lại báo giá/Xóa); tab Chi tiết đơn hàng chứa lưới header
//     (khách hàng, ngày đặt, hiệu lực, tiền tệ) và bảng dòng sửa tại chỗ khi nháp/đã gửi (dòng section/note và
//     dòng tùy chọn giữ nguyên); tab Thông tin khác gồm yêu cầu thanh toán/chữ ký, ghi chú và trạng thái đọc.
//     Tạo mới lưu POST rồi chuyển sang trang chi tiết của báo giá vừa tạo.
// EN: Quotation detail (mirrors Odoo's sale.order form) on the employee-detail skeleton: back button + title
//     on the left; right column with the status wordmark on top and the state-driven action-button row directly
//     below (Save/Send/Confirm/Create Invoice/Cancel/Back to Quotation/Delete); the Order Lines tab holds the
//     header grid (customer, order date, validity, currency) and the inline-editable lines table while
//     draft/sent (section/note and optional lines preserved); the Other Information tab holds payment/
//     signature requirements, note and read-only statuses. Create saves via POST then moves to the new
//     quotation's detail page.
const BaoGiaDetail = ({ saleOrderId }: { saleOrderId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Tiền tố ngôn ngữ từ pathname hiện tại để dựng path tuyệt đối khi nhảy nhóm menu (bút toán ở /accounting/*).
  // EN: The locale prefix from the current pathname to build absolute paths across menu groups (journal entries live under /accounting/*).
  const localePrefix = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`

  const isCreate = !saleOrderId
  const orderNumericId = saleOrderId ? Number(saleOrderId) : null

  const [record, setRecord] = useState<SaleOrderDetailType | null>(null)

  // VI: Cờ chẩn đoán khi DTO chi tiết không kèm lines[] (BE đang chạy bản cũ chưa restart) — hiện thông báo
  //     rõ trong bảng dòng thay vì để bảng trống khó hiểu.
  // EN: Diagnostic flag when the detail DTO carries no lines[] (the BE is still running the pre-restart
  //     build) — shows a clear notice in the lines table instead of a silently empty table.
  const [linesMissing, setLinesMissing] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(!isCreate)
  const [saving, setSaving] = useState<boolean>(false)
  const [acting, setActing] = useState<boolean>(false)
  const [saveError, setSaveError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  // VI: Tổng lượng theo sản phẩm của cả gia đình đơn gắn kèm hoá đơn (đơn này + đơn bổ sung qua cùng hoá đơn)
  //     để ô “Đã lập hoá đơn” hiện đúng lượng hoá đơn hiện tại trên mọi đơn trong gia đình (2026-12-24 theo
  //     góp ý người dùng — ca INV/2026/00001: S00001 và S00011 cùng hiện 26, không phải phần riêng 25/1 của
  //     từng đơn; hết tô cam khi tổng đặt của gia đình đã bằng tổng đã lập hoá đơn). Tải thầm lặng theo đồ
  //     thị liên kết BE đã resolve (hoá đơn ↔ đơn liên quan hai chiều), không hiện banner/mô tả/nút nào;
  //     tải lỗi/không có hoá đơn liên quan thì để trống để ô rơi về số liệu riêng của dòng như cũ.
  //     Đính chính 2026-12-25 theo góp ý người dùng: tổng hợp CÓ DẤU theo tính chất loại chứng từ trên
  //     TOÀN BỘ hoá đơn liên quan đơn (INV cộng, RINV trừ; chứng từ đã huỷ không tính) — breakdown lưu
  //     contribution CÓ DẤU của TỪNG hoá đơn theo sản phẩm (đính chính 2026-12-25 theo góp ý người dùng, ca
  //     S00001: ô hiện “25 + 1 = 26” và “47 + (-1) = 46” từ INV/2026/00001 + INV/2026/00003, không gom theo
  //     loại thành “26 + 0 = 26”); z = tổng các contribution là số ròng quyết định màu cam của ô và nút Tạo
  //     hoá đơn khi gia đình đã tải (vd 25 + (-1) = 24 khớp đặt 24 thì không cam). Trước đây chỉ cộng trị
  //     tuyệt đối các INV nên RINV bị tính thành cộng thêm và lưới sai khi có hoàn hàng.
  // EN: Per-product totals over the whole order family sharing the invoice (this order + supplementary
  //     orders) so the Invoiced cell shows the current invoice quantity on every family order (2026-12-24
  //     per user feedback — INV/2026/00001: S00001 and S00011 both show 26, not their own 25/1 portions;
  //     the warning colour clears once the family ordered total matches the invoiced total). Loaded
  //     silently over the BE-resolved invoice ↔ related-order graph; no banner/description/button —
  //     load failures or no related invoice leave the maps empty so the cell falls back to the line's own figures.
  //     Corrected 2026-12-25 per user request: the total is SIGNED by document type over ALL invoices related
  //     to the order (INV adds, RINV subtracts; cancelled documents excluded) — the breakdown stores each
  //     document's SIGNED contribution per product (corrected 2026-12-25 per user request, S00001 case: the
  //     cell shows “25 + 1 = 26” and “47 + (-1) = 46” from INV/2026/00001 + INV/2026/00003 instead of the
  //     by-type grouping “26 + 0 = 26”); z = sum of contributions is the net driving both the cell's warning
  //     colour and the Create-Invoice button once the family is loaded (e.g. 25 + (-1) = 24 matches ordered
  //     24 → no orange). Previously only absolute INV quantities were summed, so refunds counted as additions.
  const [familyInvoiceBreakdownByProduct, setFamilyInvoiceBreakdownByProduct] = useState<
    Record<number, Array<{ invoiceId: number; quantity: number }>>
  >({})

  const [familyOrderedQtyByProduct, setFamilyOrderedQtyByProduct] = useState<Record<number, number>>({})
  const [familyLoaded, setFamilyLoaded] = useState<boolean>(false)

  const relatedInvoiceIdsKey = (record?.customerInvoices ?? []).map(invoice => invoice.id).join(',')

  // VI: Chữ ký lượng trên các dòng đã lưu của đơn này — đổi khi Lưu lượng mới (áp record từ BE) để effect
  //     tải lại tổng số đặt gia đình thay vì giữ tổng cũ tới khi tải cứng trang (typing chưa lưu không đổi
  //     record nên không tải lại thừa).
  // EN: Signature of the saved line quantities of this order — changes when a new quantity is saved
  //     (record applied from the BE) so the effect reloads the family ordered total instead of keeping
  //     the stale one until a hard reload (unsaved typing does not touch record, so no extra reloads).
  const recordLinesKey = (record?.lines ?? []).map(line => `${line.productId ?? ''}:${line.quantity ?? ''}`).join('|')

  useEffect(() => {
    const related = record?.customerInvoices ?? []

    if (!record || related.length === 0) {
      setFamilyInvoiceBreakdownByProduct({})
      setFamilyOrderedQtyByProduct({})
      setFamilyLoaded(false)

      return
    }

    let cancelled = false

    void (async () => {
      try {
        const breakdownByProduct: Record<number, Array<{ invoiceId: number; quantity: number }>> = {}
        const orderedByProduct: Record<number, number> = {}
        const moveTypeByInvoiceId: Record<number, string> = {}

        for (const relInvoice of related) {
          if (relInvoice.moveType) {
            moveTypeByInvoiceId[relInvoice.id] = relInvoice.moveType
          }
        }

        for (const orderLine of record.lines ?? []) {
          if (orderLine.productId != null) {
            orderedByProduct[orderLine.productId] =
              (orderedByProduct[orderLine.productId] ?? 0) + (Number(orderLine.quantity) || 0)
          }
        }

        const invoiceQueue = related.map(invoice => invoice.id)
        const pendingOrders: number[] = []
        const seenInvoices = new Set<number>()
        const seenOrders = new Set<number>(record.id != null ? [record.id] : [])

        while (invoiceQueue.length > 0 || pendingOrders.length > 0) {
          while (invoiceQueue.length > 0) {
            const invoiceId = invoiceQueue.shift() as number

            if (seenInvoices.has(invoiceId)) continue
            seenInvoices.add(invoiceId)

            const res = await fetch(`${erpUrl}/acc/journal-entries/${invoiceId}`, { method: 'GET' })
            const json = await res.json().catch(() => null)

            if (cancelled) return
            if (!res.ok || json?.success === false) continue

            // VI: Chỉ cộng dòng hàng hoá thật (displayType 'product') — dòng thuế/COGS trên cùng hoá đơn cũng
            //     mang productId + số lượng nhưng không phải lượng hàng (vd Ram có thêm 2 dòng COGS 47). Cộng
            //     CÓ DẤU theo loại chứng từ (2026-12-25): INV cộng lượng như lưu, RINV phủ định lượng ĐÃ LƯU
            //     (dòng âm sẵn trong chứng từ hoàn ròng hỗn hợp lật thành dương đúng chiều cân bằng — đính
            //     chính dấu 2026-12-25 ca S00001: RINV lưu Laptop −1/Ram 4 đóng góp +1/−4 chứ không −1/−4);
            //     chứng từ đã huỷ không tính. Loại chứng từ lấy từ chi tiết vừa tải, thiếu thì từ mục liên quan.
            // EN: Count only true product lines (displayType 'product') — tax/COGS lines on the same invoice
            //     also carry productId + quantity but are not goods quantities (e.g. Ram's two COGS lines of 47).
            //     Sum SIGNED by document type (2026-12-25): INV adds quantities as stored, RINV negates the
            //     STORED quantity (already-signed lines of a mixed net refund flip to the balancing direction
            //     — sign correction 2026-12-25, live S00001 case); cancelled documents never count. The document type comes from the fetched
            //     detail, falling back to the related-documents entry.
            const docMoveType = String(json?.data?.moveType ?? moveTypeByInvoiceId[invoiceId] ?? '').toLowerCase()
            const docIsRefund = docMoveType.includes('refund')
            const docIsCancelled = String(json?.data?.state ?? '').toLowerCase() === 'cancel'

            if (!docIsCancelled) {
              // VI: Contribution của CHỨNG TỪ NÀY theo từng sản phẩm (cộng có dấu các dòng hàng hoá của
              //     chính hoá đơn: INV cộng lượng như lưu kể cả dòng âm trong hoá đơn hỗn hợp, RINV phủ
              //     định lượng đã lưu từng dòng — dòng −1 đã lưu đóng góp (+1)) — breakdown cuối lưu danh
              //     sách contribution theo hoá đơn để ô hiện phép cộng chi tiết và net z = tổng các contribution.
              // EN: THIS document's contribution per product (signed sum of its own product lines: INV adds
              //     quantities as stored incl. negative lines of mixed invoices, RINV negates each stored
              //     line quantity — a stored −1 contributes (+1)) — the final breakdown keeps per-document
              //     contributions so the cell shows the detailed addition and net z = sum of contributions.
              const contributionByProduct: Record<number, number> = {}

              for (const invLine of (json?.data?.lines ?? []) as Array<{
                displayType?: string | null
                productId?: number | null
                quantity?: number | string | null
              }>) {
                if (invLine.productId != null && (invLine.displayType ?? '').toLowerCase() === 'product') {
                  const signedQty = docIsRefund
                    ? -(Number(invLine.quantity) || 0)
                    : Number(invLine.quantity) || 0

                  contributionByProduct[invLine.productId] =
                    (contributionByProduct[invLine.productId] ?? 0) + signedQty
                }
              }

              for (const [productIdKey, quantity] of Object.entries(contributionByProduct)) {
                if (Math.abs(quantity) <= 0.000001) continue
                const productId = Number(productIdKey)
                const contributions = breakdownByProduct[productId] ?? []

                contributions.push({ invoiceId, quantity })
                breakdownByProduct[productId] = contributions
              }
            }

            // VI: Chứng từ hoàn tường minh (reversed_entry_id) qua relatedRefunds của hoá đơn gốc và hoá đơn
            //     gốc của chính refund — enqueue để lưới có dấu đủ cả hai phía kể cả trước khi BE liệt kê
            //     refund trong customerInvoices.
            // EN: Explicit refunds via the original invoice's relatedRefunds and a refund's own reversedEntry —
            //     enqueued so the signed net covers both sides even before the BE lists refunds in customerInvoices.
            for (const relRefund of (json?.data?.relatedRefunds ?? []) as Array<{ id?: number | null }>) {
              if (relRefund.id != null && !seenInvoices.has(relRefund.id)) {
                invoiceQueue.push(relRefund.id)
              }
            }

            const reversedEntryId = Number((json?.data?.reversedEntry as { id?: number | null } | null)?.id)

            if (Number.isFinite(reversedEntryId) && reversedEntryId > 0 && !seenInvoices.has(reversedEntryId)) {
              invoiceQueue.push(reversedEntryId)
            }

            for (const rel of (json?.data?.relatedOrders ?? []) as Array<{
              orderId?: number | string | null
            }>) {
              const oid = rel.orderId != null ? Number(rel.orderId) : NaN

              if (!Number.isNaN(oid) && !seenOrders.has(oid)) {
                seenOrders.add(oid)
                pendingOrders.push(oid)
              }
            }
          }

          while (pendingOrders.length > 0) {
            const oid = pendingOrders.shift() as number
            const res = await fetch(`${erpUrl}/acc/sale-orders/${oid}`, { method: 'GET' })
            const json = await res.json().catch(() => null)

            if (cancelled) return
            if (!res.ok || json?.success === false) continue

            for (const orderLine of (json?.data?.lines ?? []) as Array<{
              productId?: number | null
              quantity?: number | string | null
            }>) {
              if (orderLine.productId != null) {
                orderedByProduct[orderLine.productId] =
                  (orderedByProduct[orderLine.productId] ?? 0) + (Number(orderLine.quantity) || 0)
              }
            }

            for (const inv of (json?.data?.customerInvoices ?? []) as Array<{
              id?: number | null
              moveType?: string | null
            }>) {
              if (inv.id != null) {
                if (inv.moveType) {
                  moveTypeByInvoiceId[inv.id] = inv.moveType
                }

                if (!seenInvoices.has(inv.id)) {
                  invoiceQueue.push(inv.id)
                }
              }
            }
          }
        }

        if (!cancelled && seenInvoices.size > 0) {
          setFamilyInvoiceBreakdownByProduct(breakdownByProduct)
          setFamilyOrderedQtyByProduct(orderedByProduct)
          setFamilyLoaded(true)
        }
      } catch {
        // VI: Lỗi tải gia đình — giữ map trống để ô “Đã lập hoá đơn” dùng số liệu riêng của dòng như cũ.
        // EN: Family load failure — keep the maps empty so the Invoiced cell uses the line's own figures.
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, record?.id, relatedInvoiceIdsKey, recordLinesKey])

  // VI: Trạng thái ô “Đã lập hoá đơn” của một dòng đang sửa: ưu tiên tổng gia đình (tổng đã lập hoá đơn
  //     hiện tại của hoá đơn gắn kèm theo sản phẩm — hiện như nhau trên đơn gốc lẫn đơn bổ sung; tô cam
  //     khi tổng đó LỆCH tổng số đặt của gia đình ở CẢ hai chiều — hoá đơn vượt đặt hoặc đặt lớn hơn
  //     hoá đơn đều cam, khớp nhau thì màu thường; sửa 2026-12-25 theo góp ý người dùng, trước đây chỉ
  //     cam chiều vượt đặt nên đặt > hoá đơn không thấy cảnh báo). Chưa tải được gia đình thì rơi về số
  //     liệu riêng của dòng (cam khi lượng đã lập hoá đơn của dòng lệch số lượng đặt của dòng).
  // EN: Invoiced-cell state for an editable line: prefer the family totals (current invoiced total of the
  //     attached invoices per product — shown identically on origin and supplementary orders; warning
  //     colour whenever it DIFFERS from the family ordered total in EITHER direction — invoiced beyond
  //     ordered or ordered beyond invoiced both render orange, matching totals render plain; corrected
  //     2026-12-25 per user request, previously only the beyond-ordered direction warned, so ordered >
  //     invoiced showed no signal). Without loaded family data, fall back to the line's own figures
  //     (warning colour when the line's invoiced quantity differs from its ordered quantity).
  const invoicedCellState = (line: EditableLineType) => {
    const productId = Number(line.productId)

    if (familyLoaded && Number.isFinite(productId) && productId > 0) {
      // VI: Contribution theo từng hoá đơn sắp theo mã hoá đơn tăng dần (thứ tự phát sinh chứng từ); z là
      //     tổng các contribution — cùng một z này quyết định màu cam ở đây và cổng nút Tạo hoá đơn.
      // EN: Per-document contributions sorted by invoice id ascending (document creation order); z is their
      //     sum — this same z drives both the warning colour here and the Create-Invoice button gate.
      const contributions = [...(familyInvoiceBreakdownByProduct[productId] ?? [])].sort(
        (a, b) => a.invoiceId - b.invoiceId
      )

      const net = contributions.reduce((sum, contribution) => sum + contribution.quantity, 0)
      const familyOrdered = familyOrderedQtyByProduct[productId] ?? 0

      const formatContribution = (quantity: number) =>
        quantity < -0.000001 ? `(${formatMoney(quantity)})` : formatMoney(quantity)

      // VI: Hiện phép cộng chi tiết theo từng hoá đơn “25 + 1 = 26” / “47 + (-1) = 46” (2026-12-25 theo
      //     góp ý người dùng, ca S00001) — contribution âm đóng ngoặc; chỉ một hoá đơn thì hiện thẳng lượng
      //     của hoá đơn đó, không có hoá đơn nào thì hiện 0.
      // EN: Rendered as the per-document addition “25 + 1 = 26” / “47 + (-1) = 46” (2026-12-25 per user
      //     request, S00001 case) — negative contributions parenthesised; a single document shows its own
      //     quantity plainly, and no documents show 0.
      const display =
        contributions.length > 1
          ? `${contributions.map(contribution => formatContribution(contribution.quantity)).join(' + ')} = ${formatMoney(net)}`
          : formatMoney(net)

      return {
        qty: net,
        display,
        warning: Math.abs(net - familyOrdered) > 0.000001,
        title:
          'Đã lập hoá đơn (cộng theo từng hoá đơn liên quan) lệch tổng số đặt trên các đơn gắn kèm — kiểm tra hoá đơn liên quan'
      }
    }

    const qty = Number(line.qtyInvoiced)

    return {
      qty,
      display: formatMoney(qty),
      warning: Math.abs(qty - Number(line.quantity)) > 0.000001,
      title: 'Số lượng đã lập hoá đơn lệch số lượng đặt của dòng — kiểm tra hoá đơn liên quan'
    }
  }

  const [partnerId, setPartnerId] = useState<string>('')
  const [dateOrder, setDateOrder] = useState<string>(todayInputValue())
  const [validityDate, setValidityDate] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [requirePayment, setRequirePayment] = useState<boolean>(false)
  const [requireSignature, setRequireSignature] = useState<boolean>(false)
  const [lines, setLines] = useState<EditableLineType[]>(() => [makeEmptyLine()])

  // VI: Cột hiển thị của bảng dòng chi tiết đơn hàng (Sản phẩm luôn hiện; cột xóa dòng chỉ khi sửa được không
  //     vào picker). Ẩn cột sửa được chỉ không render ô — dữ liệu trong state vẫn nguyên vẹn khi lưu.
  // EN: Visible columns of the order-lines table (Product always shown; the delete column shown only while
  //     editable is not part of the picker). Hiding an editable column only skips its cell — state data stays
  //     intact on save.
  const orderLinesCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng Hoá đơn bán hàng liên quan (Số hoá đơn luôn hiện; cột mở chi tiết cuối dòng
  //     không vào picker). EN: Visible columns of the related customer-invoices table (invoice number always
  //     shown; the trailing open-detail icon column is not part of the picker).
  const relatedInvoicesCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng Phiếu giao hàng liên quan (Số phiếu luôn hiện; cột mở chi tiết cuối dòng không
  //     vào picker). EN: Visible columns of the related deliveries table (picking number always shown; the
  //     trailing open-detail icon column is not part of the picker).
  const relatedDeliveriesCols = useColumnVisibility()

  const [partnerOptions, setPartnerOptions] = useState<OptionType[]>([])
  const [productOptions, setProductOptions] = useState<OptionType[]>([])
  const [taxOptions, setTaxOptions] = useState<OptionType[]>([])

  const [dialogAction, setDialogAction] = useState<'cancel' | 'delete' | null>(null)

  const busy = saving || acting
  const normalizedState = (record?.state ?? '').toLowerCase()

  // VI: Sửa được khi tạo mới hoặc báo giá ở nháp/đã gửi (form Odoo khóa dòng khi đã xác nhận/đã hủy).
  // EN: Editable when creating or while the quotation is draft/sent (the Odoo form locks lines once confirmed/cancelled).
  const editable = isCreate || normalizedState === 'draft' || normalizedState === 'sent'

  // VI: Ngày hết hiệu lực chỉ hiện ở báo giá nháp/đã gửi trên form Odoo (ẩn khi đã thành đơn bán hàng).
  // EN: The validity date only shows on draft/sent quotations in the Odoo form (hidden once it becomes a sale order).
  const showValidityDate = isCreate || normalizedState === 'draft' || normalizedState === 'sent'

  // VI: Thuế bán hàng cho ô chọn nhiều trên dòng: lọc theo type_tax_use nếu dữ liệu trả kèm cột này;
  //     BE vẫn kiểm tra lại và chặn thuế mua hàng trên dòng bán.
  // EN: Sale taxes for the line multi-select: filtered by type_tax_use when the payload carries it; the BE
  //     re-validates and rejects purchase taxes on sale lines regardless.
  const saleTaxOptions = taxOptions.filter(tax => !tax.type_tax_use || tax.type_tax_use.toLowerCase() === 'sale')

  // VI: Nạp một danh mục cho dropdown từ API config dùng chung (lỗi ở nguồn phụ này không chặn trang).
  // EN: Load one dropdown catalog from the shared config API (a failure here never blocks the page).
  const fetchOptions = async (model: string, limit: number = 500): Promise<OptionType[]> => {
    try {
      const res = await fetch(`${erpUrl}/api/config/${model}?limit=${limit}&offset=0`)

      if (!res.ok) return []

      const json = await res.json()

      return (json?.data?.items ?? []) as OptionType[]
    } catch {
      return []
    }
  }

  useEffect(() => {
    void (async () => {
      const [partners, products, taxes] = await Promise.all([
        fetchOptions('partners'),
        fetchOptions('products'),
        fetchOptions('taxes')
      ])

      setPartnerOptions(partners)
      setProductOptions(products)
      setTaxOptions(taxes)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl])

  // VI: Đổ dữ liệu một bản ghi đã tải (hoặc vừa lưu/xử lý xong) vào form state đang sửa.
  // EN: Pour a loaded (or just-saved/acted-on) record into the editable form state.
  const applyRecord = (data: SaleOrderDetailType) => {
    setRecord(data)
    setLinesMissing(!Array.isArray(data.lines))
    setPartnerId(data.partnerId != null ? String(data.partnerId) : '')
    setDateOrder(toDateInputValue(data.dateOrder) || todayInputValue())
    setValidityDate(toDateInputValue(data.validityDate))
    setNote(data.note ?? '')
    setRequirePayment(Boolean(data.requirePayment))
    setRequireSignature(Boolean(data.requireSignature))
    setLines(
      (data.lines ?? []).map(line => ({
        key: nextEditableLineKey(),
        id: line.id ?? null,
        productId: line.productId != null ? String(line.productId) : '',
        productName: line.productName ?? '',
        name: line.name ?? '',
        quantity: line.quantity != null ? String(line.quantity) : '1',
        uomName: line.uomName ?? '',
        priceUnit: line.priceUnit != null ? String(line.priceUnit) : '',
        taxIds: line.taxIds ?? [],
        taxNames: line.taxNames ?? [],
        priceSubtotal: line.priceSubtotal != null ? String(line.priceSubtotal) : '',
        displayType: line.displayType ?? null,
        optional: Boolean(line.optional),
        qtyDelivered: line.qtyDelivered != null ? String(line.qtyDelivered) : '0',
        qtyInvoiced: line.qtyInvoiced != null ? String(line.qtyInvoiced) : '0',
        analyticDistribution: line.analyticDistribution ?? null
      }))
    )
  }

  const loadDetail = async (id: number) => {
    const res = await fetch(`${erpUrl}/acc/sale-orders/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    const json = await res.json().catch(() => null)

    if (!res.ok || json?.success === false) {
      throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    applyRecord(json.data as SaleOrderDetailType)
  }

  useEffect(() => {
    if (isCreate || orderNumericId == null || Number.isNaN(orderNumericId)) return

    let cancelled = false

    void (async () => {
      setLoading(true)

      try {
        const res = await fetch(`${erpUrl}/acc/sale-orders/${orderNumericId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const json = await res.json().catch(() => null)

        if (cancelled) return

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || t.erpApiHttpErrorAtUrlMessage(res.status, erpUrl, erpUrl))
        }

        applyRecord(json.data as SaleOrderDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message: t.quotationLoadFailed)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, saleOrderId])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const updateLine = (key: string, patch: Partial<EditableLineType>) => {
    setLines(prev => prev.map(line => (line.key === key ? { ...line, ...patch } : line)))
  }

  const addLine = () => {
    setLines(prev => [...prev, makeEmptyLine()])
  }

  // VI: Dòng còn lịch sử THẬT hay không (2026-12-26, ca S00001 dòng HP): số lưu qtyDelivered/qtyInvoiced
  //     có thể cũ khi hoá đơn/phiếu liên quan đã bị xoá khỏi hệ thống (BE nay sửa số lưu cũ về 0 ngay
  //     trong update) — cổng xoá/khoá sản phẩm phải nhìn chứng từ thật: hoá đơn theo lưới gia đình đã
  //     tải (net theo sản phẩm), giao theo việc đơn còn phiếu DONE nào không (không có phiếu DONE thì
  //     lượng đã giao thật phải bằng 0). Chưa tải được lưới và đơn có hoá đơn liên quan thì rơi về số lưu.
  // EN: Whether a line still has ACTUAL history (2026-12-26, live S00001 HP line): stored
  //     qtyDelivered/qtyInvoiced can be stale once related invoices/pickings were deleted (the BE now
  //     settles stale counters during update) — the delete/product-lock gates must look at real
  //     documents: invoices via the loaded family net per product, delivery via whether any DONE
  //     picking remains (none → actual delivered is 0). Without a loaded net on an order that has
  //     related invoices, fall back to the stored figures.
  // VI: Dòng còn phiếu mở mang lượng thực nhập chưa xác nhận (doneQty > 0 trên move của phiếu chưa
  //     DONE/huỷ — 2026-12-27, ca S00001 dòng HP): không xoá hẳn được vì BE phải huỷ move đó khi lưu
  //     sẽ mất số liệu kho đã nhập tay — nút xoá đặt lượng về 0 như dòng có lịch sử, BE cũng chặn ở
  //     update. Phiếu mở chỉ giữ chỗ (doneQty = 0) không chặn: BE huỷ luôn move khi xoá dòng.
  // EN: A line whose open picking carries actual entered quantities (doneQty > 0 on a not-DONE/
  //     cancelled picking — 2026-12-27, live S00001 HP line): cannot be removed outright because the
  //     BE would have to cancel that move at Save and lose warehouse-entered data — the delete action
  //     zeroes it like a history line, and the BE rejects it in update too. Reservation-only open
  //     pickings (doneQty = 0) do not block: the BE cancels their moves along with the line removal.
  const lineHasDirtyOpenPicking = (line: EditableLineType) => {
    if (line.id == null || !record?.deliveries) {
      return false
    }

    return record.deliveries.some(picking => {
      const pickingState = String(picking.state ?? '').toUpperCase()

      if (pickingState === 'DONE' || pickingState === 'CANCEL') {
        return false
      }

      return (picking.moves ?? []).some(
        move => Number(move.saleLineId) === Number(line.id) && Number(move.doneQty) > 0
      )
    })
  }

  const lineHasActualHistory = (line: EditableLineType) => {
    if (line.id == null) {
      return false
    }

    if (lineHasDirtyOpenPicking(line)) {
      return true
    }

    const anyDonePicking =
      record?.deliveries == null
        ? null
        : record.deliveries.some(picking => String(picking.state ?? '').toUpperCase() === 'DONE')

    if (Number(line.qtyDelivered) > 0 && anyDonePicking !== false) {
      return true
    }

    const productId = Number(line.productId)

    if (familyLoaded && Number.isFinite(productId) && productId > 0) {
      const net = (familyInvoiceBreakdownByProduct[productId] ?? []).reduce(
        (sum, contribution) => sum + contribution.quantity,
        0
      )

      return Math.abs(net) > 0.000001
    }

    if (record && Array.isArray(record.customerInvoices) && record.customerInvoices.length === 0) {
      return false
    }

    return Number(line.qtyInvoiced) > 0
  }

  const removeLine = (key: string) => {
    const target = lines.find(line => line.key === key)

    // VI: Dòng đã lưu còn lịch sử THẬT không xoá hẳn được (BE giữ thực thể dòng để phiếu kho/hoá đơn
    //     liên kết còn nguyên và chứng từ ròng cân bằng được phần đã lập hoá đơn) — bấm xoá ở đây đặt lượng
    //     về 0 thay vì để lần Lưu mới báo lỗi. Dòng đã sạch hoá đơn/phiếu liên kết (kể cả khi số lưu cũ
    //     còn dương) xoá hẳn được như thường, như Odoo txu3.
    // EN: A saved line with ACTUAL history cannot be deleted outright (the BE keeps the line entity
    //     so picking/invoice links survive and the net document can balance the invoiced part) — the
    //     delete action here zeroes its quantity instead of failing at save time. A line whose
    //     invoices/pickings are all gone (even with stale positive counters) is removed outright,
    //     exactly as in Odoo txu3.
    if (target && lineHasActualHistory(target)) {
      updateLine(key, { quantity: '0' })

      return
    }

    setLines(prev => prev.filter(line => line.key !== key))
  }

  const isDisplayLine = (line: EditableLineType) => Boolean(line.displayType)

  // VI: Chỉ dòng sản phẩm thường (không phải section/note, không tùy chọn) sửa được trên form này.
  // EN: Only normal product lines (not section/note, not optional) are editable on this form.
  const isEditableProductLine = (line: EditableLineType) => editable && !line.displayType && !line.optional

  // VI: Dự kiến trước thuế của một dòng đang sửa (số lượng × đơn giá) chỉ để hiển thị tạm;
  //     BE tính lại chính xác (gồm thuế đã gồm giá) khi lưu.
  // EN: A being-edited line's pre-tax preview (quantity × unit price) for display only; the BE recomputes
  //     exactly (price-included taxes included) on save.
  const linePreviewSubtotal = (line: EditableLineType) => {
    const qty = Number(line.quantity)
    const price = Number(line.priceUnit)

    return Number.isFinite(qty) && Number.isFinite(price) ? formatMoney(qty * price) : '—'
  }

  const previewUntaxedTotal = lines.reduce((sum, line) => {
    if (line.displayType || line.optional) return sum

    const qty = Number(line.quantity)
    const price = Number(line.priceUnit)

    return Number.isFinite(qty) && Number.isFinite(price) ? sum + qty * price : sum
  }, 0)

  const buildPayload = () => ({
    partnerId: partnerId ? Number(partnerId) : null,
    orderDate: dateOrder || null,
    validityDate: validityDate || null,

    // VI: Đội bán hàng không có catalog ở BE (chỉ là cột team_id thô) — gửi lại nguyên giá trị đã tải
    //     để sửa dòng không làm mất đội bán hàng; form này không có ô chọn đội.
    // EN: The sales team has no BE catalog (a raw team_id column only) — echo the loaded value so edits
    //     never drop it; this form has no team picker.
    teamId: record?.teamId ?? null,
    note: note || null,
    requirePayment,
    requireSignature,
    lines: lines.map((line, index) => {
      const sequence = (index + 1) * 10

      if (line.displayType) {
        return {
          id: line.id,
          productId: null,
          name: line.name,
          displayType: line.displayType,
          optional: line.optional,
          sequence,
          quantity: 0,
          priceUnit: 0,
          taxIds: [],
          analyticDistribution: line.analyticDistribution || undefined
        }
      }

      return {
        id: line.id,
        productId: line.productId ? Number(line.productId) : null,
        name: line.name || undefined,
        displayType: null,
        optional: line.optional,
        sequence,
        quantity: Number(line.quantity),
        priceUnit: line.priceUnit.trim() ? Number(line.priceUnit) : null,
        taxIds: line.taxIds,
        analyticDistribution: line.analyticDistribution || undefined
      }
    })
  })

  const validateForSave = (): string | null => {
    if (!partnerId) return 'Chưa chọn khách hàng.'

    const commercialLines = lines.filter(line => !line.displayType && !line.optional && line.productId !== '')

    if (commercialLines.length === 0) return 'Báo giá cần ít nhất một dòng sản phẩm.'

    for (const line of lines) {
      if (line.displayType || line.productId === '') continue

      const qty = Number(line.quantity)

      // VI: Dòng đã lưu (id != null) được phép đặt lượng về 0 để bỏ hẳn dòng có lịch sử; dòng mới vẫn phải > 0.
      // EN: Saved lines (id != null) may be zeroed to remove a history line entirely; new lines still require > 0.
      if (!Number.isFinite(qty) || qty < 0 || (qty === 0 && line.id == null))
        return 'Số lượng trên mỗi dòng sản phẩm phải lớn hơn 0.'
    }

    return null
  }

  // VI: Lưu form hiện tại lên BE (dùng chung cho nút Lưu và bước tự-lưu-trước-Xác nhận bên dưới); trả về
  //     false khi validate/lưu lỗi (lỗi đã hiện ở dòng lỗi dưới header) để thao tác gọi kèm dừng lại thay
  //     vì chuyển trạng thái trên dữ liệu cũ.
  // EN: Persists the current form to the BE (shared by the Save button and the save-before-confirm step
  //     below); returns false on validation/save failure (already shown under the header) so the calling
  //     action stops instead of transitioning on stale data.
  const persistCurrentForm = async (): Promise<boolean> => {
    const validationError = validateForSave()

    if (validationError) {
      setSaveError(validationError)
      setSuccess('')

      return false
    }

    setSaving(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/acc/sale-orders/create` : `${erpUrl}/acc/sale-orders/${orderNumericId}`,
        {
          method: isCreate ? 'POST' : 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildPayload())
        }
      )

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const data = json.data as SaleOrderDetailType

      if (isCreate && data?.id != null) {
        applyRecord(data)
        router.replace(`${pathname.replace(/\/create$/, '')}/${data.id}`)
      } else if (data) {
        applyRecord(data)
      }

      return true
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.saveQuotationFailed)

      return false
    } finally {
      setSaving(false)
    }
  }

  const handleSave = async () => {
    if ((await persistCurrentForm()) && !isCreate) {
      setSuccess('Đã lưu báo giá.')
    }
  }

  // VI: Chạy một nút trạng thái (gửi/xác nhận/đặt lại báo giá) rồi tải lại bản ghi. Với `saveFirst`, form
  //     đang sửa được lưu trước (mirror hành vi form Odoo: bấm nút trạng thái là lưu thay đổi đang nhập
  //     trước khi chuyển trạng thái) — sửa lượng trên báo giá rồi bấm Xác nhận không cần bấm Lưu riêng;
  //     lưu lỗi thì dừng, không xác nhận trên số lượng cũ.
  // EN: Run a state button (send/confirm/back to quotation) then reload the record. With `saveFirst`, the
  //     form being edited is saved first (mirroring the Odoo form: a status button saves pending edits
  //     before transitioning) — editing quantities on the quotation then confirming needs no separate
  //     Save click; a save failure stops the action instead of confirming on stale quantities.
  const runAction = async (action: string, successMessage: string, saveFirst: boolean = false) => {
    if (orderNumericId == null) return

    if (saveFirst && editable && !isCreate && !(await persistCurrentForm())) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/sale-orders/${orderNumericId}/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      await loadDetail(orderNumericId)
      setSuccess(successMessage)
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.operationExecFailed)
    } finally {
      setActing(false)
    }
  }

  // VI: Tạo chứng từ từ đơn đã xác nhận theo số dư đơn↔hoá đơn rồi mở thẳng chứng từ đó ở trang Bút
  //     toán: đúng MỘT chứng từ như Odoo 20.1 live (tổng số dư dương → INV với dòng lượng âm/dương,
  //     tổng âm → RINV) — không sinh INV+RINV cùng lúc (đo live txu3 2026-12-25).
  // EN: Creates the document from the confirmed order by the order↔invoice balance and opens it right
  //     on the Journal page: exactly ONE document like Odoo 20.1 live (positive total → INV with
  //     signed lines, negative total → RINV) — never an INV and an RINV together (txu3, 2026-12-25).
  const handleCreateInvoice = async () => {
    if (orderNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/sale-orders/${orderNumericId}/create-invoice`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const invoiceId = json?.data?.id

      if (invoiceId != null) {
        router.push(`${localePrefix}/accounting/entries/${invoiceId}`)
      } else {
        await loadDetail(orderNumericId)
        setSuccess('Đã tạo chứng từ từ báo giá này (hoá đơn hoặc chứng từ hoàn theo chênh lệch đơn–hoá đơn).')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.createInvoiceFailed)
    } finally {
      setActing(false)
    }
  }

  // VI: Xóa hẳn báo giá nháp/đã hủy sau khi xác nhận ở dialog; thành công thì quay về danh sách.
  // EN: Deletes the draft/cancelled quotation after dialog confirmation; on success returns to the list.
  const handleDelete = async () => {
    if (orderNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/sale-orders/${orderNumericId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setDialogAction(null)
      goBackToList()
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.deleteQuotationFailed)
      setDialogAction(null)
    } finally {
      setActing(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    )
  }

  // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem) và màu chữ đậm nhất như các trang hệ thống mới.
  // EN: Table cells use the Odoo font (system-sans, 0.85rem) and the strongest text color like the newer system pages.
  const linesTableSx = (theme: Theme) => ({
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
    '& .MuiTableCell-root': {
      fontSize: '0.85rem',
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
      color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
      py: 0.75
    }
  })

  const totalsRows = [
    {
      label: t.untaxedAmountLabel,
      value: editable ? formatMoney(previewUntaxedTotal) : formatMoney(record?.amountUntaxed)
    },
    { label: t.vatTaxLabel, value: editable ? '—' : formatMoney(record?.amountTax) },
    { label: t.total, value: editable ? '—' : formatMoney(record?.amountTotal), bold: true }
  ]

  // VI: Tổng số cột đang hiện của bảng dòng chi tiết (Sản phẩm luôn tính 1 + các cột đang hiện + cột xóa dòng
  //     khi sửa được + cột picker) để dòng phân đoạn/ghi chú và dòng trống trải đúng chiều rộng bảng ở mọi
  //     trạng thái ẩn/hiện cột.
  // EN: Total visible columns of the order-lines table (Product always counts 1 + visible columns + the delete
  //     column while editable + the picker column) so section/note rows and the empty row span the table width
  //     in every column show/hide state.
  const orderLinesColSpan =
    1 +
    (orderLinesCols.isColumnVisible('description') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('quantity') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('uomName') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('qtyDelivered') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('qtyInvoiced') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('priceUnit') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('taxNames') ? 1 : 0) +
    (orderLinesCols.isColumnVisible('priceSubtotal') ? 1 : 0) +
    (editable ? 1 : 0) +
    1

  const linesTabContent = (
    <Box>
      <Grid container spacing={4}>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <FormControl fullWidth size='small'>
            <InputLabel>{t.customerRequired}</InputLabel>
            <Select
              label={t.customerRequired}
              value={partnerId}
              disabled={!editable || busy}
              onChange={event => setPartnerId(event.target.value)}
            >
              <MenuItem value=''>
                <em>{t.notChosenOption}</em>
              </MenuItem>
              {partnerOptions.map(partner => (
                <MenuItem key={partner.id} value={String(partner.id)}>
                  {optionLabel(partner)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label={t.orderDate}
            format='yyyy-MM-dd'
            value={dateOrder ? parseISO(dateOrder) : null}
            onChange={value => {
              setDateOrder(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
            }}
            disabled={!editable || busy}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
          />
          </LocalizationProvider>
        </Grid>
        {showValidityDate && (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t.validUntil}
              format='yyyy-MM-dd'
              value={validityDate ? parseISO(validityDate) : null}
              onChange={value => {
                setValidityDate(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
              }}
              disabled={!editable || busy}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
            </LocalizationProvider>
          </Grid>
        )}
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <ReadOnlyField label={t.currency} value={record?.currencyName ?? '—'} />
        </Grid>
      </Grid>

      <TableContainer sx={{ overflowX: 'auto', mt: 3 }}>
        <Table size='small' sx={linesTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ minWidth: 220 }}>{t.product}</TableCell>
              {orderLinesCols.isColumnVisible('description') && (
                <TableCell sx={{ minWidth: 180 }}>{t.description}</TableCell>
              )}
              {orderLinesCols.isColumnVisible('quantity') && (
                <TableCell align='right'>{t.quantity}</TableCell>
              )}
              {orderLinesCols.isColumnVisible('uomName') && <TableCell>{t.unit}</TableCell>}
              {orderLinesCols.isColumnVisible('qtyDelivered') && (
                <TableCell align='right'>{t.delivered}</TableCell>
              )}
              {orderLinesCols.isColumnVisible('qtyInvoiced') && (
                <TableCell align='right'>{t.invoiced}</TableCell>
              )}
              {orderLinesCols.isColumnVisible('priceUnit') && (
                <TableCell align='right'>{t.unitPrice}</TableCell>
              )}
              {orderLinesCols.isColumnVisible('taxNames') && (
                <TableCell sx={{ minWidth: 170 }}>{t.tax}</TableCell>
              )}
              {orderLinesCols.isColumnVisible('priceSubtotal') && (
                <TableCell align='right'>{t.lineTotal}</TableCell>
              )}
              {editable && <TableCell align='center' sx={{ width: 48 }} />}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'productName', label: t.product }]}
                options={[
                  { key: 'description', label: t.description },
                  { key: 'quantity', label: t.quantity },
                  { key: 'uomName', label: t.unit },
                  { key: 'qtyDelivered', label: t.delivered },
                  { key: 'qtyInvoiced', label: t.invoiced },
                  { key: 'priceUnit', label: t.unitPrice },
                  { key: 'taxNames', label: t.tax },
                  { key: 'priceSubtotal', label: t.lineTotal }
                ]}
                isColumnVisible={orderLinesCols.isColumnVisible}
                onToggleColumnVisible={orderLinesCols.toggleColumnVisible}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {lines.map(line => {
              if (isDisplayLine(line)) {
                return (
                  <TableRow key={line.key}>
                    <TableCell colSpan={orderLinesColSpan} sx={{ fontStyle: line.displayType === 'section' ? 'normal' : 'italic', fontWeight: line.displayType === 'section' ? 700 : 400 }}>
                      {line.name || (line.displayType === 'section' ? 'Mục phân đoạn' : t.note)}
                    </TableCell>
                  </TableRow>
                )
              }

              const lineEditable = isEditableProductLine(line)

              // VI: Dòng đã giao/đã lập hoá đơn không đổi được sản phẩm (BE chặn — phiếu kho/hoá đơn liên
              //     kết theo sản phẩm của dòng) nên khoá ô chọn sản phẩm ngay trên form; chỉ sửa lượng/giá/thuế.
              // EN: A delivered/invoiced line cannot change product (the BE rejects it — pickings/invoices
              //     link by the line's product) so the product picker is locked on the form; only
              //     quantity/price/tax may change.
              const lineHasHistory = lineHasActualHistory(line)

              return (
                <TableRow key={line.key}>
                  <TableCell>
                    {lineEditable ? (
                      <Select
                        fullWidth
                        size='small'
                        value={line.productId}
                        disabled={busy || lineHasHistory}
                        displayEmpty
                        onChange={event => {
                          const selected = productOptions.find(p => String(p.id) === event.target.value)

                          updateLine(line.key, {
                            productId: event.target.value,
                            productName: selected ? optionLabel(selected) : ''
                          })
                        }}
                      >
                        <MenuItem value=''>
                          <em>{t.selectProductOption}</em>
                        </MenuItem>
                        {productOptions.map(product => (
                          <MenuItem key={product.id} value={String(product.id)}>
                            {optionLabel(product)}
                          </MenuItem>
                        ))}
                      </Select>
                    ) : (
                      <>
                        {line.productName || line.name || '—'}
                        {line.optional && (
                          <Chip size='small' label='Tùy chọn' variant='outlined' sx={{ ml: 1, height: 20 }} />
                        )}
                      </>
                    )}
                  </TableCell>
                  {orderLinesCols.isColumnVisible('description') && (
                    <TableCell>
                      {lineEditable ? (
                        <TextField
                          fullWidth
                          size='small'
                          value={line.name}
                          disabled={busy}
                          placeholder={line.productName || 'Mặc định theo sản phẩm'}
                          onChange={event => updateLine(line.key, { name: event.target.value })}
                        />
                      ) : (
                        line.name || '—'
                      )}
                    </TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('quantity') && (
                    <TableCell align='right'>
                      {lineEditable ? (
                        <TextField
                          size='small'
                          value={line.quantity}
                          disabled={busy}
                          inputProps={{ inputMode: 'decimal' }}
                          onChange={event => updateLine(line.key, { quantity: event.target.value })}
                        />
                      ) : (
                        formatMoney(line.quantity)
                      )}
                    </TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('uomName') && (
                    <TableCell>{line.uomName || '—'}</TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('qtyDelivered') && (
                    <TableCell align='right'>{formatMoney(line.qtyDelivered)}</TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('qtyInvoiced') && (

                    // VI: Ô “Đã lập hoá đơn” hiện TỔNG lượng hoá đơn hiện tại của gia đình đơn gắn kèm hoá đơn
                    //     theo sản phẩm (đơn gốc và đơn bổ sung cùng hiện một tổng — vd INV/2026/00001: S00001 và
                    //     S00011 cùng hiện 26) và tô cam chỉ khi tổng đó vượt TỔNG số đặt của gia đình; tổng đã
                    //     khớp (đã có đủ đơn đối ứng) thì không tô cam dù số của từng đơn khác tổng. Chưa tải
                    //     được gia đình thì rơi về số liệu riêng của dòng như cũ. Trang đơn chỉ dừng ở ô này:
                    //     không banner, không nút tạo đơn bổ sung phía đơn.
                    // EN: The Invoiced cell shows the family total of current invoiced quantity per product over
                    //     all orders attached to the invoice (origin and supplementary show the same total —
                    //     e.g. INV/2026/00001: S00001 and S00011 both show 26) and is warning-coloured only when
                    //     that total exceeds the family ordered total; once totals match (enough corresponding
                    //     orders) there is no colour even though each order's own figure differs. Without loaded
                    //     family data it falls back to the line's own figures. The order page stops at this cell:
                    //     no banner, no create-supplementary-order button.
                    <TableCell align='right'>
                      {invoicedCellState(line).warning ? (
                        <Typography
                          component='span'
                          title={invoicedCellState(line).title}
                          sx={{ color: 'warning.main', fontWeight: 600 }}
                        >
                          {invoicedCellState(line).display}
                        </Typography>
                      ) : (
                        invoicedCellState(line).display
                      )}
                    </TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('priceUnit') && (
                    <TableCell align='right'>
                      {lineEditable ? (
                        <TextField
                          size='small'
                          value={line.priceUnit}
                          disabled={busy}
                          placeholder='Giá bảng giá/giá niêm yết'
                          inputProps={{ inputMode: 'decimal' }}
                          onChange={event => updateLine(line.key, { priceUnit: event.target.value })}
                        />
                      ) : (
                        formatMoney(line.priceUnit)
                      )}
                    </TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('taxNames') && (
                    <TableCell>
                      {lineEditable ? (
                        <Select
                          fullWidth
                          size='small'
                          multiple
                          value={line.taxIds}
                          disabled={busy}
                          displayEmpty
                          renderValue={selected =>
                            (selected as number[])
                              .map(id => saleTaxOptions.find(t => t.id === id))
                              .filter(Boolean)
                              .map(t => optionLabel(t as OptionType))
                              .join(', ') || '—'
                          }
                          onChange={event =>
                            updateLine(line.key, {
                              taxIds: (event.target.value as number[]).map(Number),
                              taxNames: (event.target.value as number[])
                                .map(id => saleTaxOptions.find(t => t.id === id))
                                .filter(Boolean)
                                .map(t => optionLabel(t as OptionType))
                            })
                          }
                        >
                          {saleTaxOptions.map(tax => (
                            <MenuItem key={tax.id} value={tax.id}>
                              {optionLabel(tax)}
                            </MenuItem>
                          ))}
                        </Select>
                      ) : line.taxNames.length > 0 ? (
                        line.taxNames.join(', ')
                      ) : (
                        '—'
                      )}
                    </TableCell>
                  )}
                  {orderLinesCols.isColumnVisible('priceSubtotal') && (
                    <TableCell align='right'>
                      {lineEditable ? linePreviewSubtotal(line) : formatMoney(line.priceSubtotal)}
                    </TableCell>
                  )}
                  {editable && (
                    <TableCell align='center'>
                      {!line.optional && (
                        <Tooltip
                          title={
                            lineHasHistory
                              ? 'Đặt số lượng về 0 (dòng đã giao/đã lập hoá đơn không xoá hẳn được)'
                              : t.deleteLine
                          }
                        >
                          <span>
                            <IconButton
                              size='small'
                              color='error'
                              aria-label={lineHasHistory ? 'Đặt số lượng về 0' : t.deleteLine}
                              disabled={busy}
                              onClick={() => removeLine(line.key)}
                            >
                              <i className='tabler-trash' />
                            </IconButton>
                          </span>
                        </Tooltip>
                      )}
                    </TableCell>
                  )}
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              )
            })}
            {lines.length === 0 && (
              <TableRow>
                <TableCell colSpan={orderLinesColSpan} align='center' sx={{ py: 4, color: 'text.secondary' }}>
                  {linesMissing
                    ? t.orderLinesLoadError
                    : t.noProductLinesYet}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {editable && (
        <Button
          size='small'
          variant='outlined'
          startIcon={<i className='tabler-plus' />}
          disabled={busy}
          onClick={addLine}
          sx={{ mt: 2 }}
        >{t.addProductLine}</Button>
      )}

      {/* VI: Khối tổng cộng như góc phải dưới form đơn Odoo. Ở chế độ sửa, trước thuế là số dự kiến
          (số lượng × đơn giá, chỉ dòng sản phẩm thường); BE tính lại thuế/tổng khi lưu.
          EN: Totals block like the bottom-right of Odoo's order form. While editing, pre-tax is the preview
          (quantity × price, normal product lines only); the BE recomputes tax/total on save. */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Box sx={{ minWidth: 320 }}>
          {totalsRows.map(row => (
            <Box key={row.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, py: 0.375 }}>
              <Typography variant='body2' sx={{ fontWeight: row.bold ? 700 : 400 }}>
                {row.label}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: row.bold ? 700 : 400 }}>
                {row.value}
              </Typography>
            </Box>
          ))}
          {editable && (
            <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>{t.untaxedExpectedNotice}</Typography>
          )}
        </Box>
      </Box>
    </Box>
  )

  const otherTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControlLabel
          control={
            <Switch
              checked={requirePayment}
              disabled={!editable || busy}
              onChange={event => setRequirePayment(event.target.checked)}
            />
          }
          label={t.paymentRequestLabel}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControlLabel
          control={
            <Switch
              checked={requireSignature}
              disabled={!editable || busy}
              onChange={event => setRequireSignature(event.target.checked)}
            />
          }
          label={t.signatureRequestLabel}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.invoiceStatus} value={saleInvoiceStatusLabel(t, record?.invoiceStatus)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.deliveryStatusLabel} value={saleDeliveryStatusLabel(t, record?.deliveryStatus)} />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          minRows={3}
          label={t.note}
          value={note}
          disabled={!editable || busy}
          onChange={event => setNote(event.target.value)}
        />
      </Grid>
    </Grid>
  )

  // VI: Mở một hoá đơn bán liên quan ở trang Bút toán — INV chính là chi tiết bút toán loại out_invoice
  //     (account.move dùng chung trang chi tiết Bút toán, gồm tab Chi tiết hoá đơn + dải băng thanh toán).
  // EN: Opens a related customer invoice on the Journal page — an INV is exactly the out_invoice
  //     journal-entry detail (account.move documents share the journal detail page, incl. its
  //     Invoice-details tab + payment-status ribbon).
  const openJournalEntry = (entryId: number) => {
    router.push(`${localePrefix}/accounting/entries/${entryId}`)
  }

  // VI: Mở một phiếu kho liên quan ở trang chi tiết đúng loại phiếu của nó (giao hàng → Giao hàng,
  //     nhập/trả → Phiếu nhập kho, chuyển nội bộ → Chuyển kho nội bộ).
  // EN: Opens a related picking on the detail page of its own type (delivery → Deliveries,
  //     receipt/return → Receipts, internal → Internal transfers).
  const openPicking = (picking: SaleRelatedPickingType) => {
    const type = (picking.pickingType ?? '').toLowerCase()

    const slug =
      type === 'incoming' ? 'receipts' : type === 'outgoing' ? 'deliveries' : type === 'internal' ? 'internal-transfers' : null

    if (!slug) return

    router.push(pathname.replace(/\/baogia\/[^/]+$/, `/${slug}/${picking.id}`))
  }

  // VI: Bảng hoá đơn bán hiện cả RINV liên quan đơn (đính chính 2026-12-25 theo góp ý người dùng): chứng từ
  //     hoàn sinh từ chính đơn này qua nút Tạo hoá đơn để cộng lưới với INV nhằm cân bằng số lượng với đơn
  //     phải nằm trong mục hoá đơn của tab Chứng từ liên quan như các hoá đơn khác (phân biệt bằng số RINV/…);
  //     trước đây bảng lọc bỏ refund nên RINV cân bằng bị ẩn khỏi tab này.
  // EN: The customer-invoices table also lists related RINVs (corrected 2026-12-25 per user request): a refund
  //     created from this very order via Create Invoice to net against the INV and balance the order quantity
  //     belongs in the invoices section of the Related Documents tab like any other invoice (distinguished by
  //     its RINV/… number); the table previously filtered refunds out, hiding the balancing RINV from this tab.
  const relatedInvoices = record?.customerInvoices ?? []

  const relatedDeliveries = record?.deliveries ?? []

  // VI: DTO thiếu hẳn customerInvoices/deliveries = BE đang chạy bản cũ (chưa restart) — hiện gợi ý restart
  //     thay vì nói trống chung chung; cùng cơ chế chẩn đoán với linesMissing ở tab Chi tiết đơn hàng.
  // EN: A DTO with no customerInvoices/deliveries at all means the BE is still on the old build (not yet
  //     restarted) — show the restart hint instead of a generic empty message; same diagnostic as
  //     linesMissing on the Order Lines tab.
  const relatedMissing = record != null && record.customerInvoices === undefined && record.deliveries === undefined

  const sectionHeadingSx = {
    fontWeight: 600,
    fontSize: '0.85rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'
  }

  // VI: Tab Chứng từ liên quan (chỉ hiện khi xem báo giá đã lưu): bảng hoá đơn bán (bấm dòng mở trang Bút toán)
  //     và bảng phiếu giao hàng (bấm dòng mở chi tiết phiếu kho đúng loại phiếu).
  // EN: Related Documents tab (shown only for saved quotations): customer-invoices table (row click opens the
  //     Journal page) and deliveries table (row click opens the picking detail of its own type).
  const relatedTabContent = (
    <Box>
      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 0, mb: 1 }}>{t.customerInvoice}</Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.relatedDocsLoadFailed}</Typography>
      ) : relatedInvoices.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>{t.invoiceNumber}</TableCell>
                {relatedInvoicesCols.isColumnVisible('invoiceDate') && <TableCell>{t.invoiceDate}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('paymentState') && <TableCell>{t.payment}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('amountTotal') && (
                  <TableCell align='right'>{t.totalAmount}</TableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'invoiceName', label: t.invoiceNumber }]}
                  options={[
                    { key: 'invoiceDate', label: t.invoiceDate },
                    { key: 'state', label: t.status },
                    { key: 'paymentState', label: t.payment },
                    { key: 'amountTotal', label: t.totalAmount }
                  ]}
                  isColumnVisible={relatedInvoicesCols.isColumnVisible}
                  onToggleColumnVisible={relatedInvoicesCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {relatedInvoices.map(invoice => (
                <TableRow
                  key={invoice.id}
                  hover
                  title={t.openCustomerInvoiceEntry}
                  onClick={() => openJournalEntry(invoice.id)}
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>
                    {invoice.name && invoice.name !== '/' ? invoice.name : t.draftDocumentLabel}
                  </TableCell>
                  {relatedInvoicesCols.isColumnVisible('invoiceDate') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(invoice.invoiceDate)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('state') && (
                    <TableCell align='center'>{billStateLabel(t, invoice.state)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('paymentState') && (
                    <TableCell>{billPaymentStateLabel(t, invoice.paymentState)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('amountTotal') && (
                    <TableCell align='right'>{formatMoney(invoice.amountTotal)}</TableCell>
                  )}
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.noCustomerInvoices}</Typography>
      )}

      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>{t.deliveryNote}</Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.relatedDocsLoadFailed}</Typography>
      ) : relatedDeliveries.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>{t.documentNo}</TableCell>
                {relatedDeliveriesCols.isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                {relatedDeliveriesCols.isColumnVisible('scheduledDate') && <TableCell>{t.scheduledDate}</TableCell>}
                {relatedDeliveriesCols.isColumnVisible('doneDate') && <TableCell>{t.actualDeliveryDate}</TableCell>}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'pickingName', label: t.documentNo }]}
                  options={[
                    { key: 'state', label: t.status },
                    { key: 'scheduledDate', label: t.scheduledDate },
                    { key: 'doneDate', label: t.actualDeliveryDate }
                  ]}
                  isColumnVisible={relatedDeliveriesCols.isColumnVisible}
                  onToggleColumnVisible={relatedDeliveriesCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {relatedDeliveries.map(picking => {
                const pickingType = (picking.pickingType ?? '').toLowerCase()

                const pickingSlug =
                  pickingType === 'incoming'
                    ? 'receipts'
                    : pickingType === 'outgoing'
                      ? 'deliveries'
                      : pickingType === 'internal'
                        ? 'internal-transfers'
                        : null

                return (
                  <TableRow
                    key={picking.id}
                    hover={Boolean(pickingSlug)}
                    title={pickingSlug ? t.openStockPickingDetail : undefined}
                    onClick={pickingSlug ? () => openPicking(picking) : undefined}
                    sx={{ cursor: pickingSlug ? 'pointer' : 'default' }}
                  >
                    <TableCell sx={{ fontWeight: 500 }}>{picking.name ?? '—'}</TableCell>
                    {relatedDeliveriesCols.isColumnVisible('state') && (
                      <TableCell align='center'>{pickingStateLabel(t, picking.state)}</TableCell>
                    )}
                    {relatedDeliveriesCols.isColumnVisible('scheduledDate') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(picking.scheduledDate)}</TableCell>
                    )}
                    {relatedDeliveriesCols.isColumnVisible('doneDate') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(picking.doneDate)}</TableCell>
                    )}
                    {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                    <TableCell />
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.noDeliveryNotes}</Typography>
      )}
    </Box>
  )

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createQuotation : t.saveChangesLabel

  const showSend = !isCreate && normalizedState === 'draft'
  const showConfirm = !isCreate && (normalizedState === 'draft' || normalizedState === 'sent')

  // VI: Nút Tạo hoá đơn hiện khi còn chênh lệch đơn↔hoá đơn ở bất kỳ chiều nào: trạng thái hoá đơn
  //     hiệu lực từ BE là 'to invoice' HOẶC tự tính ngay tại FE từ số lượng trên dòng đã lưu của
  //     đơn (số đặt ≠ đã lập hoá đơn trên chính dòng này) — phép tự tính tại FE giúp nút hiện ngay
  //     cả khi BE 8080 chưa nạp bản có phép suy trạng thái hiệu lực (BE vẫn là chủ chốt khi bấm:
  //     tính số dư theo chính sách sản phẩm và có thể từ chối không có số dư). Khớp nhau thì ẩn.
  // EN: The Create-Invoice button shows on any order↔invoice difference: the BE effective invoice
  //     status is 'to invoice' OR computed right here from the order's saved lines (ordered ≠
  //     invoiced on the line itself) — the FE-side computation surfaces the button even before the
  //     8080 BE loads the effective-status build (the BE stays authoritative on click: balances by
  //     product policy, and may refuse when there is none). Hidden when matched.
  const hasOrderInvoiceMismatch = (record?.lines ?? []).some(
    line =>
      line.productId != null &&
      !line.optional &&
      Math.abs((Number(line.quantity) || 0) - (Number(line.qtyInvoiced) || 0)) > 0.000001
  )

  // VI: Lệch theo TỔNG HỢP CÓ DẤU của mọi hoá đơn liên quan đơn (đúng lưới z ở ô Đã lập hoá đơn): tổng ròng
  //     z (INV cộng, RINV trừ) khác tổng số đặt gia đình theo sản phẩm của dòng này thì hiện nút để tạo
  //     chứng từ cân bằng (INV khi thiếu, RINV khi vượt). Cổng này bắt ca số lưu đã khớp giả (qty_invoiced
  //     lưu lệch sau khi chứng từ hoàn bị huỷ/xoá — vd. INV thật 25/đặt 24 nhưng số lưu 24) mà hai cổng
  //     theo số lưu ở trên đều im lặng; BE khi bấm sẽ sửa lại số lưu từ chứng từ thật rồi tính số dư.
  // EN: Mismatch by the SIGNED NET of every invoice related to the order (the same z shown in the Invoiced
  //     cell): net z (INV adds, RINV subtracts) differing from the family ordered total for this line's
  //     product shows the button to create the balancing document (INV when short, RINV when beyond).
  //     This catches the falsely-matched stored figure (stored invoiced qty drifted after a refund was
  //     cancelled/deleted — e.g. genuine INV 25/ordered 24 with stored 24) that both stored-based gates
  //     above miss; on click the BE repairs the stored figures from the real documents before balancing.
  const hasFamilyInvoiceMismatch =
    familyLoaded &&
    (record?.lines ?? []).some(line => {
      if (line.productId == null || line.optional) return false
      const contributions = familyInvoiceBreakdownByProduct[Number(line.productId)] ?? []
      const net = contributions.reduce((sum, contribution) => sum + contribution.quantity, 0)

      return (
        Math.abs(net - (familyOrderedQtyByProduct[Number(line.productId)] ?? 0)) > 0.000001
      )
    })

  // VI: Khi lưới gia đình đã tải, CHÍNH lưới theo từng hoá đơn quyết định nút Tạo hoá đơn (khớp màu cam
  //     của ô “Đã lập hoá đơn”: z lệch tổng đặt gia đình mới hiện nút) — các cổng theo số lưu/trạng thái
  //     hiệu lực của đơn này chỉ dùng trước khi lưới tải xong (hoặc đơn chưa có hoá đơn liên quan nào),
  //     để nút không hiện/mất ngược với màu ô khi số lưu của riêng đơn lệch phần đã phân bổ trong gia đình.
  // EN: Once the family grid is loaded, the per-document grid itself drives the Create-Invoice button
  //     (matching the Invoiced cell's warning colour: the button shows exactly when net z differs from the
  //     family ordered total) — stored-figure/effective-status gates for this order alone apply only before
  //     the grid finishes loading (or when the order has no related invoice yet), so the button can no
  //     longer disagree with the cell colour when this order's own stored portion drifts within the family.
  const showCreateInvoice =
    !isCreate &&
    normalizedState === 'sale' &&
    (familyLoaded
      ? hasFamilyInvoiceMismatch
      : (record?.invoiceStatus ?? '').toLowerCase() === 'to invoice' || hasOrderInvoiceMismatch)

  // VI: Số dư xem trước theo mốc chính sách từng sản phẩm (BE trả qtyToInvoice trên dòng đã lưu):
  //     nút theo lưới gia đình có thể hiện chỉ vì lệch tổng số đặt, nhưng khi bấm BE tính theo mốc
  //     (sản phẩm 'delivery' theo đã giao) và báo hết lượng — khóa nút kèm lý do ở tooltip thay vì
  //     để người dùng bấm vào lỗi. BE cũ chưa trả trường thì giữ nguyên hành vi cũ (không khóa).
  // EN: Policy-base balance preview (the BE sends qtyToInvoice per saved line): the family-grid
  //     gate can show the button over an ordered-total gap alone, yet on click the BE balances by
  //     policy base ('delivery' products by delivered) and refuses — disable the button with the
  //     reason in its tooltip instead of letting users click into the error. Older BEs without the
  //     field keep the previous behaviour (never disabled).
  const policyBalances = (record?.lines ?? [])
    .map(line => line.qtyToInvoice)
    .filter((value): value is number | string => value != null && value !== '')

  const createInvoiceBlockedByPolicy =
    showCreateInvoice &&
    policyBalances.length > 0 &&
    !policyBalances.some(value => Math.abs(Number(value) || 0) > 0.000001)

  const showCancel =
    !isCreate &&
    (normalizedState === 'draft' || normalizedState === 'sent' || normalizedState === 'sale')

  const showBackToDraft = !isCreate && normalizedState === 'cancel'

  // VI: Đơn đã xác nhận (sale) đưa được về báo giá để sửa lượng theo hoá đơn rồi xác nhận lại (2026-12-24
  //     lượt mới — thay đường tạo đơn bổ sung mới): BE giữ lượng đã giao/đã lập hoá đơn trên dòng; lượng
  //     tăng → xác nhận lại sinh phiếu giao BỔ SUNG phần tăng; lượng giảm xuống dưới đã giao → sinh phiếu
  //     NHẬP TRẢ (nháp) phần vượt để kho xác nhận trả hàng. Đơn DONE (đã khoá) không hiện nút.
  // EN: A confirmed order (sale) can be reset to quotation to follow the invoice quantity, then
  //     re-confirmed (2026-12-24, replacing the create-a-supplementary-order path): the BE keeps
  //     delivered/invoiced quantities on the lines; an increase generates a SUPPLEMENTARY delivery on
  //     re-confirmation, a decrease below delivered generates a DRAFT return receipt for the excess for
  //     the warehouse to validate. Locked DONE orders get no button.
  const showResetToQuotation = !isCreate && normalizedState === 'sale'
  const showDelete = !isCreate && (normalizedState === 'draft' || normalizedState === 'cancel')

  const actionButton = (tooltip: string, icon: ReactNode, onClick: () => void, disabled: boolean = busy) => (
    <Tooltip title={tooltip}>
      <span>
        <IconButton
          size='small'
          onClick={onClick}
          disabled={disabled}
          aria-label={tooltip}
          sx={{ border: 1, borderColor: 'divider', width: 32, height: 32, p: 0 }}
        >
          {icon}
        </IconButton>
      </span>
    </Tooltip>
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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem) như các trang hệ thống mới.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) —
        //     header cố định, phần tab bên dưới cuộn trong vùng riêng, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the newer system pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report
        //     pages) — the header stays fixed, the tabs below scroll in their own area; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* VI: Hàng tiêu đề: nút quay lại + số báo giá bên trái; cột phải canh phải gồm wordmark trạng thái ở trên
          và hàng nút hành động theo trạng thái ngay bên dưới (như trang chi tiết Bút toán).
          EN: Heading row: back button + quotation number on the left; right-aligned column with the status
          wordmark on top and the state-driven action-button row directly below it (like the journal detail page). */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 3,
          flexWrap: 'wrap'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Tooltip title={t.backToList}>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label={t.backToList}
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {isCreate ? t.createQuotation : record?.name ?? t.quotationNumberLabel(saleOrderId ?? '')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record &&
              (saleOrderStateStepIndex(record.state) >= 0 ? (
                <SaleOrderStatusBar state={record.state} />
              ) : (
                <Chip size='small' label={record.state ?? '—'} variant='outlined' sx={{ height: 28 }} />
              ))}
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end', alignItems: 'center' }}>
            {editable &&
              actionButton(
                saveLabel,
                saving ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-device-floppy' />,
                handleSave,
                saving || acting
              )}
            {showSend &&
              actionButton(t.sendQuotation, <i className='tabler-send' />, () =>
                void runAction('send', t.quotationSentToCustomer, true)
              )}
            {showConfirm &&
              actionButton(t.confirmOrder, <i className='tabler-check' />, () =>
                void runAction('confirm', t.salesOrderConfirmed, true)
              )}
            {showCreateInvoice &&
              actionButton(
                createInvoiceBlockedByPolicy
                  ? t.cannotCreateInvoiceMatched
                  : t.createInvoiceOrRefundByDifference,
                <i className='tabler-file-invoice' />,
                () => void handleCreateInvoice(),
                busy || createInvoiceBlockedByPolicy
              )}
            {showCancel && actionButton(t.cancelQuotation, <i className='tabler-ban' />, () => setDialogAction('cancel'))}
            {showResetToQuotation &&
              actionButton(
                t.resetToQuotationHint,
                <i className='tabler-arrow-back-up' />,
                () =>
                  void runAction(
                    'draft',
                    t.orderResetToQuotationSuccess
                  )
              )}
            {showBackToDraft &&
              actionButton(t.resetQuotation, <i className='tabler-arrow-back-up' />, () =>
                void runAction('draft', t.quotationResetToDraft)
              )}
            {showDelete && actionButton(t.deleteQuotationTitle, <i className='tabler-trash' />, () => setDialogAction('delete'))}
            {acting && <CircularProgress size={36} />}
            {(editable || showSend || showConfirm || showCreateInvoice || showCancel || showResetToQuotation || showBackToDraft || showDelete || acting) && (
              <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
            )}
            <UserHistoryToggleButton />
          </Box>
        </Box>
      </Box>

      {saveError && (
        <Typography variant='body2' sx={{ color: 'error.main', mt: 2 }}>
          {saveError}
        </Typography>
      )}
      {success && (
        <Alert severity='success' sx={{ mt: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần tab cuộn bên trong khung cố định).
          EN: Internal scroll area like the report-page skeleton (fixed header above, tabs scroll inside the fixed frame). */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, mt: 4 }}>
          {/* VI: Hàng tab dùng trọn bộ định dạng như trang chi tiết sản phẩm: các nút cách nhau 2px, thang nền
              primary đậm dần tới tab active đậm nhất, bo góc trên ngoài của tab đầu/cuối 2px, chiều cao 38px. */}
          {/* EN: Tab bar uses the full product-detail formatting: 2px gap between buttons, primary background
              ladder darkening to the active tab, 2px outer top corners, 38px height. */}
          <OdooTabs
            tabGap='2px'
            strongTabColors
            roundedTabCorners
            tabHeight={38}
            defaultValue='lines'
            tabs={[
              { value: 'lines', label: t.orderDetails, icon: 'tabler-list-details', content: linesTabContent },
              { value: 'other', label: t.otherInfo, icon: 'tabler-info-circle', content: otherTabContent },

              // VI: Tab Chứng từ liên quan chỉ hiện với báo giá đã lưu (bản nháp mới tạo chưa có chứng từ liên quan).
              // EN: The Related Documents tab only shows for saved quotations (a fresh draft has none yet).
              ...(isCreate
                ? []
                : [
                    {
                      value: 'related',
                      label: `${t.relatedDocumentsTab}${relatedInvoices.length + relatedDeliveries.length > 0 ? ` (${relatedInvoices.length + relatedDeliveries.length})` : ''}`,
                      icon: 'tabler-link',
                      content: relatedTabContent
                    }
                  ])
            ]}
          />
        </Box>
      </Box>

      <Dialog open={dialogAction !== null} onClose={() => !busy && setDialogAction(null)}>
        <DialogTitle>{dialogAction === 'delete' ? t.deleteQuotation : t.cancelQuotation}</DialogTitle>
        <DialogContent>
          <Typography>
            {dialogAction === 'delete'
              ? t.confirmDeleteQuotationForever(record?.name ?? t.thisQuotationName)
              : t.confirmCancelQuotation(record?.name ?? t.thisQuotationName)}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDialogAction(null)} disabled={busy}>{t.no}</Button>
          <Button
            variant='contained'
            color='error'
            disabled={busy}
            onClick={async () => {
              if (dialogAction === 'delete') {
                await handleDelete()
              } else {
                await runAction('cancel', t.quotationCancelled)
                setDialogAction(null)
              }
            }}
          >
            {busy ? t.processingLabel : dialogAction === 'delete' ? t.delete : t.cancelLeaveBtn}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default BaoGiaDetail
