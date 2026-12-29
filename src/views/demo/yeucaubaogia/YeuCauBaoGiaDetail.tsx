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
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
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

// VI: Dòng hàng hoá trên chi tiết yêu cầu báo giá (mirror purchase.order.line của Odoo) — trả về kèm đơn ở
//     GET /acc/purchase-orders/{id}.
// EN: Order line on the RFQ detail (mirrors Odoo purchase.order.line) — returned with the order from
//     GET /acc/purchase-orders/{id}.
type PurchaseOrderLineType = {
  id?: number | null
  productId?: number | null
  productName?: string | null
  name?: string | null
  quantity?: number | string | null
  uomId?: number | null
  uomName?: string | null
  datePlanned?: string | null
  priceUnit?: number | string | null
  priceSubtotal?: number | string | null
  priceTax?: number | string | null
  priceTotal?: number | string | null
  taxIds?: number[] | null
  taxNames?: string[] | null
  qtyReceived?: number | string | null
  qtyInvoiced?: number | string | null
  qtyToInvoice?: number | string | null
  state?: string | null
  analyticDistribution?: string | null
}

// VI: Hoá đơn mua liên quan tới đơn (tab Chứng từ liên quan) — một dòng tóm tắt account_move in_invoice.
// EN: A vendor bill related to the order (Related Documents tab) — a summary row of an in_invoice move.
type PurchaseRelatedBillType = {
  id: number
  name?: string | null
  moveType?: string | null
  state?: string | null
  paymentState?: string | null
  invoiceDate?: string | null
  amountTotal?: number | string | null
}

// VI: Phiếu nhập kho liên quan tới đơn (tab Chứng từ liên quan) — một dòng tóm tắt stock_picking incoming.
// EN: A receipt related to the order (Related Documents tab) — a summary row of an incoming stock picking.
type PurchaseRelatedPickingType = {
  id: number
  name?: string | null
  state?: string | null
  pickingType?: string | null
  scheduledDate?: string | null
  doneDate?: string | null

  // VI: Tóm tắt move của phiếu (BE mới trả từ 2026-12-27, mirror phía bán) — cổng xoá dòng dùng để
  //     biết dòng nào còn phiếu mở mang lượng thực nhập; BE cũ thiếu trường thì cổng này tự tắt.
  // EN: Per-move summary (newer BE from 2026-12-27, sales mirror) — the line-removal gate uses it to
  //     know which line still has an open picking carrying actual quantities; absent on older BE,
  //     this check disables itself.
  moves?: Array<{
    id: number
    productId?: number | null
    purchaseLineId?: number | null
    demandQty?: number | string | null
    doneQty?: number | string | null
    state?: string | null
  }> | null
}

// VI: Chi tiết yêu cầu báo giá/đơn mua (GET /acc/purchase-orders/{id}) — header + toàn bộ dòng hàng
//     + hoá đơn mua/phiếu nhập liên quan.
// EN: RFQ/purchase-order detail (GET /acc/purchase-orders/{id}) — header + all order lines
//     + related vendor bills/receipts.
type PurchaseOrderDetailType = {
  id: number
  name?: string | null
  state?: string | null
  invoiceStatus?: string | null
  receiptStatus?: string | null
  partnerId?: number | null
  partnerName?: string | null
  dateOrder?: string | null
  dateApprove?: string | null
  currencyId?: number | null
  currencyName?: string | null
  amountUntaxed?: number | string | null
  amountTax?: number | string | null
  amountTotal?: number | string | null
  lines?: PurchaseOrderLineType[] | null
  vendorBills?: PurchaseRelatedBillType[] | null
  receipts?: PurchaseRelatedPickingType[] | null
}

// VI: Dòng đang sửa trong form — mọi số liệu giữ dạng chuỗi như ô nhập; key ổn định để React theo dõi khi
//     thêm/xóa dòng giữa chừng. Số tiền BE tính lại toàn bộ khi lưu (PUT/POST) nên ở chế độ sửa cột
//     "Thành tiền" chỉ là dự kiến số lượng × đơn giá.
// EN: A line being edited in the form — every number kept as text like the inputs; a stable key lets React
//     track rows as they are added/removed mid-edit. The BE recomputes all amounts on save (PUT/POST), so
//     in edit mode the Subtotal column is only a quantity × price preview.
type EditableLineType = {
  key: string

  // VI: Id dòng đã lưu trên BE (null với dòng mới thêm) — gửi lại khi Lưu để BE khớp đúng thực thể dòng
  //     khi đơn đã xác nhận đưa về yêu cầu báo giá (khớp theo vị trí từng lệch thứ tự gây lỗi đổi sản phẩm giả).
  // EN: Saved BE line id (null for newly added lines) — sent back on save so the BE matches the exact line
  //     entity when a confirmed order is reset to RFQ (position matching once mismatched row order and
  //     raised a false product-change error).
  id: number | null
  productId: string
  productName: string
  name: string
  quantity: string
  uomName: string
  datePlanned: string
  priceUnit: string
  taxIds: number[]
  taxNames: string[]
  priceSubtotal: string
  qtyReceived: string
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

// VI: Ánh xạ state đơn mua sang chỉ số bước trên wordmark (RFQ → Đã gửi → Cần phê duyệt → Đã xác nhận → Đã hủy,
//     mirror vòng đời purchase.order của Odoo 20; trạng thái done cũ của BE coi như đã xác nhận). Trạng thái lạ
//     trả -1: không đoạn nào sáng, header hiện chip trạng thái thay thế (như trang chi tiết phiếu lương/bút toán).
// EN: Map the purchase-order state to a wordmark step index (RFQ → Sent → To Approve → Confirmed → Cancelled,
//     mirroring Odoo 20's purchase.order lifecycle; the BE's legacy done counts as confirmed). Unknown states
//     return -1: no segment lit and the header falls back to a state chip (like the payslip/journal details).
function purchaseOrderStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'sent':
      return 1
    case 'to approve':
      return 2
    case 'purchase':
    case 'done':
      return 3
    case 'cancel':
      return 4
    default:
      return -1
  }
}

// VI: Nhãn 5 đoạn wordmark theo tiếng Việt của trang (Odoo dịch draft thành "RFQ" — giữ nguyên khác biệt này).
// EN: The 5 wordmark segment labels in this page's Vietnamese (Odoo translates draft as "RFQ" — kept as-is).

// VI: Wordmark trạng thái đơn mua theo mẫu phiếu lương/bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Purchase-order status wordmark following the payslip/journal mẫu: tight arrow segments, active segment
//     strongest light primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via
//     clip-path, Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const PurchaseOrderStatusBar = ({ state }: { state?: string | null }) => {
  const t = useUiText()

  const steps = [
    { key: 'draft', label: 'RFQ' },
    { key: 'sent', label: t.sent },
    { key: 'to approve', label: t.toApprove },
    { key: 'purchase', label: t.confirmed },
    { key: 'cancel', label: t.cancelled }
  ]

  const theme = useTheme()
  const activeIndex = purchaseOrderStateStepIndex(state)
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
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label={t.rfqStatusAria}>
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

// VI: Nhãn trạng thái hoá đơn/nhận hàng ở tab Thông tin khác (từ vựng selection của Odoo 20).
// EN: Invoice/receipt status labels on the Other Information tab (Odoo 20 selection vocabulary).
const purchaseInvoiceStatusLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'no':
      return t.nothingToPayLabel
    case 'to invoice':
      return t.awaitingBillLabel
    case 'invoiced':
      return t.fullyPaidLabel
    default:
      return value ?? '—'
  }
}

const purchaseReceiptStatusLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'pending':
      return t.goodsNotReceivedLabel
    case 'partial':
      return t.partiallyReceivedLabel
    case 'full':
      return t.fullyReceivedLabel
    default:
      return value ?? '—'
  }
}

// VI: Nhãn trạng thái hoá đơn mua/phiếu nhập ở tab Chứng từ liên quan (BE trả enum name DRAFT/POSTED/CANCEL,
//     NOT_PAID/PAID… và trạng thái phiếu kho của Odoo — chuẩn hoá hoa/thường).
// EN: Vendor-bill/receipt status labels on the Related Documents tab (the BE returns DRAFT/POSTED/CANCEL,
//     NOT_PAID/PAID… enum names and Odoo picking states — case-normalised).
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

// VI: Định dạng ngày ISO của BE sang dd/mm/yyyy (BE trả datetime ISO cho dateOrder/datePlanned/dateApprove).
// EN: Formats the BE ISO date to dd/mm/yyyy (the BE returns ISO datetimes for order/planned/approve dates).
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
  datePlanned: todayInputValue(),
  priceUnit: '',
  taxIds: [],
  taxNames: [],
  priceSubtotal: '',
  qtyReceived: '0',
  qtyInvoiced: '0',
  analyticDistribution: null
})

// VI: Định dạng số tiền/số lượng vi-VN không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats money/quantities in vi-VN without trailing decimals (the BE returns BigDecimal as numbers).
const formatMoney = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount) ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount) : '—'
}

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

// VI: Chi tiết yêu cầu báo giá (mirror form purchase.order của Odoo) theo sườn trang chi tiết nhân viên:
//     header quay lại + tiêu đề bên trái; cột phải gồm wordmark trạng thái ở trên và hàng nút hành động theo
//     trạng thái ngay bên dưới (Lưu/Gửi RFQ/Xác nhận/Phê duyệt/Tạo hoá đơn mua/Hủy/Đặt lại nháp/Xóa); tab Sản
//     phẩm chứa lưới header (nhà cung cấp, ngày đặt hàng, tiền tệ) và bảng dòng sửa tại chỗ khi nháp/đã gửi;
//     tab Thông tin khác chỉ đọc. Tạo mới lưu POST rồi chuyển sang trang chi tiết của bản nháp vừa tạo.
// EN: RFQ detail (mirrors Odoo's purchase.order form) on the employee-detail skeleton: back button + title on
//     the left; right column with the status wordmark on top and the state-driven action-button row directly
//     below (Save/Send RFQ/Confirm/Approve/Create Bill/Cancel/Back to Draft/Delete); the Products tab holds
//     the header grid (vendor, order date, currency) and the inline-editable lines table while draft/sent;
//     the Other Information tab is read-only. Create saves via POST then moves to the new draft's detail page.
const YeuCauBaoGiaDetail = ({ purchaseOrderId }: { purchaseOrderId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Tiền tố ngôn ngữ từ pathname hiện tại để dựng path tuyệt đối khi nhảy nhóm menu (bút toán ở /accounting/*).
  // EN: The locale prefix from the current pathname to build absolute paths across menu groups (journal entries live under /accounting/*).
  const localePrefix = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`

  const isCreate = !purchaseOrderId
  const orderNumericId = purchaseOrderId ? Number(purchaseOrderId) : null

  const [record, setRecord] = useState<PurchaseOrderDetailType | null>(null)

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

  // VI: Tổng lượng theo sản phẩm của cả gia đình đơn mua gắn kèm hoá đơn mua (đơn này + đơn bổ sung qua
  //     cùng hoá đơn mua) để ô “Đã lập hoá đơn” hiện đúng lượng hoá đơn mua hiện tại trên mọi đơn trong gia
  //     đình (2026-12-24 theo góp ý người dùng — vd hoá đơn mua tăng 26 trên đơn gốc đặt 25 + đơn bổ sung
  //     đặt 1: cả hai đơn cùng hiện 26, không phải phần riêng 25/1; hết tô cam khi tổng đặt của gia đình đã
  //     bằng tổng đã lập hoá đơn). Tải thầm lặng theo đồ thị liên kết BE đã resolve (hoá đơn mua ↔ đơn mua
  //     liên quan hai chiều), không hiện banner/mô tả/nút nào; tải lỗi/không có hoá đơn mua liên quan thì
  //     để trống để ô rơi về số liệu riêng của dòng như cũ.
  // EN: Per-product totals over the whole purchase-order family sharing the vendor bill (this order +
  //     supplementary orders) so the Invoiced cell shows the current bill quantity on every family order
  //     (2026-12-24 per user feedback — e.g. bill raised to 26 over an origin ordered 25 + supplementary
  //     ordered 1: both orders show 26, not their own 25/1 portions; the warning colour clears once the
  //     family ordered total matches the invoiced total). Loaded silently over the BE-resolved bill ↔
  //     related-order graph; no banner/description/button — load failures or no related bill leave the
  //     maps empty so the cell falls back to the line's own figures.
  // VI: Đính chính 2026-12-25 theo góp ý người dùng (mirror phía bán): tổng hợp CÓ DẤU của toàn bộ bill
  //     liên quan đơn — breakdown lưu contribution CÓ DẤU của TỪNG bill theo sản phẩm để ô hiện phép cộng
  //     chi tiết theo từng chứng từ (vd “25 + 1 = 26” / “47 + (-1) = 46”) thay vì gom theo loại BILL/RBILL;
  //     chứng từ đã huỷ không tính. z = tổng các contribution quyết định màu cam của ô và nút Tạo hoá đơn
  //     mua khi gia đình đã tải. Cờ familyLoaded cho phép coi sản phẩm chưa xuất hiện trên chứng từ nào là 0
  //     thay vì số lưu cũ có thể đã lệch.
  // EN: Corrected 2026-12-25 per user request (sales mirror): SIGNED total over all bills related to the
  //     order — the breakdown stores each bill's SIGNED contribution per product so the cell shows the
  //     detailed per-document addition (e.g. “25 + 1 = 26” / “47 + (-1) = 46”) instead of BILL/RBILL
  //     by-type grouping; cancelled documents never count. z = sum of contributions drives both the cell's
  //     warning colour and the Create-Bill button once the family is loaded. familyLoaded lets a product
  //     absent from every document read as 0 instead of a possibly stale stored figure.
  const [familyInvoiceBreakdownByProduct, setFamilyInvoiceBreakdownByProduct] = useState<
    Record<number, Array<{ invoiceId: number; quantity: number }>>
  >({})

  const [familyOrderedQtyByProduct, setFamilyOrderedQtyByProduct] = useState<Record<number, number>>({})
  const [familyLoaded, setFamilyLoaded] = useState<boolean>(false)

  const relatedBillIdsKey = (record?.vendorBills ?? []).map(bill => bill.id).join(',')

  // VI: Chữ ký lượng trên các dòng đã lưu của đơn này — đổi khi Lưu lượng mới (áp record từ BE) để effect
  //     tải lại tổng số đặt gia đình thay vì giữ tổng cũ tới khi tải cứng trang (typing chưa lưu không đổi
  //     record nên không tải lại thừa).
  // EN: Signature of the saved line quantities of this order — changes when a new quantity is saved
  //     (record applied from the BE) so the effect reloads the family ordered total instead of keeping
  //     the stale one until a hard reload (unsaved typing does not touch record, so no extra reloads).
  const recordLinesKey = (record?.lines ?? []).map(line => `${line.productId ?? ''}:${line.quantity ?? ''}`).join('|')

  useEffect(() => {
    const related = record?.vendorBills ?? []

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
        const moveTypeByBillId: Record<number, string> = {}

        for (const relBill of related) {
          if (relBill.moveType) {
            moveTypeByBillId[relBill.id] = relBill.moveType
          }
        }

        for (const orderLine of record.lines ?? []) {
          if (orderLine.productId != null) {
            orderedByProduct[orderLine.productId] =
              (orderedByProduct[orderLine.productId] ?? 0) + (Number(orderLine.quantity) || 0)
          }
        }

        const billQueue = related.map(bill => bill.id)
        const pendingOrders: number[] = []
        const seenBills = new Set<number>()
        const seenOrders = new Set<number>(record.id != null ? [record.id] : [])

        while (billQueue.length > 0 || pendingOrders.length > 0) {
          while (billQueue.length > 0) {
            const billId = billQueue.shift() as number

            if (seenBills.has(billId)) continue
            seenBills.add(billId)

            const res = await fetch(`${erpUrl}/acc/journal-entries/${billId}`, { method: 'GET' })
            const json = await res.json().catch(() => null)

            if (cancelled) return
            if (!res.ok || json?.success === false) continue

            // VI: Chỉ cộng dòng hàng hoá thật (displayType 'product') — dòng thuế/định giá trên cùng hoá đơn
            //     mua cũng có thể mang productId + số lượng nhưng không phải lượng hàng. Cộng CÓ DẤU theo loại
            //     chứng từ (2026-12-25): BILL cộng lượng như lưu, RBILL phủ định lượng ĐÃ LƯU (dòng âm sẵn
            //     trong chứng từ hoàn ròng hỗn hợp lật thành dương đúng chiều cân bằng — đính chính dấu
            //     2026-12-25 mirror ca S00001); đã huỷ không tính.
            // EN: Count only true product lines (displayType 'product') — tax/valuation lines on the same bill
            //     may also carry productId + quantity but are not goods quantities. Sum SIGNED by document type
            //     (2026-12-25): BILL adds quantities as stored, RBILL negates the STORED quantity (already-signed
            //     lines of a mixed net refund flip to the balancing direction — sign correction 2026-12-25 mirrors S00001); cancelled excluded.
            const docMoveType = String(json?.data?.moveType ?? moveTypeByBillId[billId] ?? '').toLowerCase()
            const docIsRefund = docMoveType.includes('refund')
            const docIsCancelled = String(json?.data?.state ?? '').toLowerCase() === 'cancel'

            if (!docIsCancelled) {
              // VI: Contribution của CHỨNG TỪ NÀY theo từng sản phẩm (cộng có dấu các dòng hàng hoá của
              //     chính bill: BILL cộng lượng như lưu kể cả dòng âm trong bill hỗn hợp, RBILL phủ định
              //     lượng đã lưu từng dòng — dòng −1 đã lưu đóng góp (+1)) — breakdown cuối lưu danh sách
              //     contribution theo bill để ô hiện phép cộng chi tiết và net z = tổng các contribution.
              // EN: THIS document's contribution per product (signed sum of its own product lines: BILL adds
              //     quantities as stored incl. negative lines of mixed bills, RBILL negates each stored
              //     line quantity — a stored −1 contributes (+1)) — the final breakdown keeps per-document
              //     contributions so the cell shows the detailed addition and net z = sum of contributions.
              const contributionByProduct: Record<number, number> = {}

              for (const billLine of (json?.data?.lines ?? []) as Array<{
                displayType?: string | null
                productId?: number | null
                quantity?: number | string | null
              }>) {
                if (billLine.productId != null && (billLine.displayType ?? '').toLowerCase() === 'product') {
                  const signedQty = docIsRefund
                    ? -(Number(billLine.quantity) || 0)
                    : Number(billLine.quantity) || 0

                  contributionByProduct[billLine.productId] =
                    (contributionByProduct[billLine.productId] ?? 0) + signedQty
                }
              }

              for (const [productIdKey, quantity] of Object.entries(contributionByProduct)) {
                if (Math.abs(quantity) <= 0.000001) continue
                const productId = Number(productIdKey)
                const contributions = breakdownByProduct[productId] ?? []

                contributions.push({ invoiceId: billId, quantity })
                breakdownByProduct[productId] = contributions
              }
            }

            // VI: RBILL tường minh qua relatedRefunds của bill gốc + bill gốc của chính refund — enqueue để
            //     lưới có dấu đủ cả hai phía kể cả trước khi BE liệt kê refund trong vendorBills.
            // EN: Explicit RBILLs via the original bill's relatedRefunds and a refund's own reversedEntry —
            //     enqueued so the signed net covers both sides even before the BE lists refunds in vendorBills.
            for (const relRefund of (json?.data?.relatedRefunds ?? []) as Array<{ id?: number | null }>) {
              if (relRefund.id != null && !seenBills.has(relRefund.id)) {
                billQueue.push(relRefund.id)
              }
            }

            const reversedEntryId = Number((json?.data?.reversedEntry as { id?: number | null } | null)?.id)

            if (Number.isFinite(reversedEntryId) && reversedEntryId > 0 && !seenBills.has(reversedEntryId)) {
              billQueue.push(reversedEntryId)
            }

            for (const rel of (json?.data?.relatedPurchaseOrders ?? []) as Array<{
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
            const res = await fetch(`${erpUrl}/acc/purchase-orders/${oid}`, { method: 'GET' })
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

            for (const bill of (json?.data?.vendorBills ?? []) as Array<{
              id?: number | null
              moveType?: string | null
            }>) {
              if (bill.id != null) {
                if (bill.moveType) {
                  moveTypeByBillId[bill.id] = bill.moveType
                }

                if (!seenBills.has(bill.id)) {
                  billQueue.push(bill.id)
                }
              }
            }
          }
        }

        if (!cancelled && seenBills.size > 0) {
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
  }, [erpUrl, record?.id, relatedBillIdsKey, recordLinesKey])

  // VI: Trạng thái ô “Đã lập hoá đơn” của một dòng đang sửa: ưu tiên tổng gia đình (tổng đã lập hoá đơn
  //     mua hiện tại của hoá đơn mua gắn kèm theo sản phẩm — hiện như nhau trên đơn gốc lẫn đơn bổ sung; tô
  //     cam khi tổng đó LỆCH tổng số đặt của gia đình ở CẢ hai chiều — hoá đơn mua vượt đặt hoặc đặt lớn
  //     hơn hoá đơn đều cam, khớp nhau thì màu thường; sửa 2026-12-25 theo góp ý người dùng, trước đây chỉ
  //     cam chiều vượt đặt). Chưa tải được gia đình thì rơi về số liệu riêng của dòng (cam khi lượng đã lập
  //     hoá đơn của dòng lệch số lượng đặt của dòng).
  // EN: Invoiced-cell state for an editable line: prefer the family totals (current invoiced total of the
  //     attached bills per product — shown identically on origin and supplementary orders; warning colour
  //     whenever it DIFFERS from the family ordered total in EITHER direction — bill beyond ordered or
  //     ordered beyond bill both render orange, matching totals render plain; corrected 2026-12-25 per
  //     user request, previously only the beyond-ordered direction warned). Without loaded family data,
  //     fall back to the line's own figures (warning colour when invoiced differs from ordered).
  const invoicedCellState = (line: EditableLineType) => {
    const productId = Number(line.productId)

    if (familyLoaded && Number.isFinite(productId) && productId > 0) {
      // VI: Contribution theo từng bill sắp theo mã bill tăng dần (thứ tự phát sinh chứng từ); z là tổng
      //     các contribution — cùng một z này quyết định màu cam ở đây và cổng nút Tạo hoá đơn mua.
      // EN: Per-document contributions sorted by bill id ascending (document creation order); z is their
      //     sum — this same z drives both the warning colour here and the Create-Bill button gate.
      const contributions = [...(familyInvoiceBreakdownByProduct[productId] ?? [])].sort(
        (a, b) => a.invoiceId - b.invoiceId
      )

      const net = contributions.reduce((sum, contribution) => sum + contribution.quantity, 0)
      const familyOrdered = familyOrderedQtyByProduct[productId] ?? 0

      const formatContribution = (quantity: number) =>
        quantity < -0.000001 ? `(${formatMoney(quantity)})` : formatMoney(quantity)

      // VI: Hiện phép cộng chi tiết theo từng bill “25 + 1 = 26” / “47 + (-1) = 46” (2026-12-25 theo góp ý
      //     người dùng, mirror phía bán) — contribution âm đóng ngoặc; chỉ một bill thì hiện thẳng lượng
      //     của bill đó, không có bill nào thì hiện 0.
      // EN: Rendered as the per-document addition “25 + 1 = 26” / “47 + (-1) = 46” (2026-12-25 per user
      //     request, sales mirror) — negative contributions parenthesised; a single bill shows its own
      //     quantity plainly, and no bills show 0.
      const display =
        contributions.length > 1
          ? `${contributions.map(contribution => formatContribution(contribution.quantity)).join(' + ')} = ${formatMoney(net)}`
          : formatMoney(net)

      return {
        qty: net,
        display,
        warning: Math.abs(net - familyOrdered) > 0.000001,
        title:
          'Đã lập hoá đơn mua (cộng theo từng bill liên quan) lệch tổng số đặt trên các đơn gắn kèm — kiểm tra hoá đơn mua liên quan'
      }
    }

    const qty = Number(line.qtyInvoiced)

    return {
      qty,
      display: formatMoney(qty),
      warning: Math.abs(qty - Number(line.quantity)) > 0.000001,
      title: 'Số lượng đã lập hoá đơn mua lệch số lượng đặt của dòng — kiểm tra hoá đơn mua liên quan'
    }
  }

  const [partnerId, setPartnerId] = useState<string>('')
  const [dateOrder, setDateOrder] = useState<string>(todayInputValue())
  const [lines, setLines] = useState<EditableLineType[]>(() => [makeEmptyLine()])

  // VI: Cột hiển thị của bảng dòng sản phẩm (Sản phẩm luôn hiện; cột xóa dòng chỉ khi sửa được không vào picker).
  //     Ẩn cột sửa được chỉ không render ô — dữ liệu trong state vẫn nguyên vẹn khi lưu.
  // EN: Visible columns of the product-lines table (Product always shown; the delete column shown only while
  //     editable is not part of the picker). Hiding an editable column only skips its cell — state data stays
  //     intact on save.
  const productLinesCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng Hoá đơn mua hàng liên quan (Số hoá đơn luôn hiện; cột mở chi tiết cuối dòng
  //     không vào picker). EN: Visible columns of the related vendor-bills table (bill number always shown;
  //     the trailing open-detail icon column is not part of the picker).
  const relatedBillsCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng Phiếu nhập kho liên quan (Số phiếu luôn hiện; cột mở chi tiết cuối dòng không
  //     vào picker). EN: Visible columns of the related receipts table (picking number always shown; the
  //     trailing open-detail icon column is not part of the picker).
  const relatedReceiptsCols = useColumnVisibility()

  const [partnerOptions, setPartnerOptions] = useState<OptionType[]>([])
  const [productOptions, setProductOptions] = useState<OptionType[]>([])
  const [taxOptions, setTaxOptions] = useState<OptionType[]>([])

  const [dialogAction, setDialogAction] = useState<'cancel' | 'delete' | null>(null)

  const busy = saving || acting
  const normalizedState = (record?.state ?? '').toLowerCase()

  // VI: Sửa được khi tạo mới hoặc đơn ở nháp/đã gửi (form Odoo khóa dòng từ t.toApprove trở đi).
  // EN: Editable when creating or while draft/sent (the Odoo form locks lines from To Approve onward).
  const editable = isCreate || normalizedState === 'draft' || normalizedState === 'sent'

  // VI: Thuế mua hàng cho ô chọn nhiều trên dòng: lọc theo type_tax_use nếu dữ liệu trả kèm cột này;
  //     BE vẫn kiểm tra lại và chặn thuế bán hàng trên dòng mua.
  // EN: Purchase taxes for the line multi-select: filtered by type_tax_use when the payload carries it;
  //     the BE re-validates and rejects sale taxes on purchase lines regardless.
  const purchaseTaxOptions = taxOptions.filter(
    tax => !tax.type_tax_use || tax.type_tax_use.toLowerCase() === 'purchase'
  )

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
  const applyRecord = (data: PurchaseOrderDetailType) => {
    setRecord(data)
    setLinesMissing(!Array.isArray(data.lines))
    setPartnerId(data.partnerId != null ? String(data.partnerId) : '')
    setDateOrder(toDateInputValue(data.dateOrder) || todayInputValue())
    setLines(
      (data.lines ?? []).map(line => ({
        key: nextEditableLineKey(),
        id: line.id ?? null,
        productId: line.productId != null ? String(line.productId) : '',
        productName: line.productName ?? '',
        name: line.name ?? '',
        quantity: line.quantity != null ? String(line.quantity) : '1',
        uomName: line.uomName ?? '',
        datePlanned: toDateInputValue(line.datePlanned),
        priceUnit: line.priceUnit != null ? String(line.priceUnit) : '',
        taxIds: line.taxIds ?? [],
        taxNames: line.taxNames ?? [],
        priceSubtotal: line.priceSubtotal != null ? String(line.priceSubtotal) : '',
        qtyReceived: line.qtyReceived != null ? String(line.qtyReceived) : '0',
        qtyInvoiced: line.qtyInvoiced != null ? String(line.qtyInvoiced) : '0',
        analyticDistribution: line.analyticDistribution ?? null
      }))
    )
  }

  const loadDetail = async (id: number) => {
    const res = await fetch(`${erpUrl}/acc/purchase-orders/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    const json = await res.json().catch(() => null)

    if (!res.ok || json?.success === false) {
      throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    applyRecord(json.data as PurchaseOrderDetailType)
  }

  useEffect(() => {
    if (isCreate || orderNumericId == null || Number.isNaN(orderNumericId)) return

    let cancelled = false

    void (async () => {
      setLoading(true)

      try {
        const res = await fetch(`${erpUrl}/acc/purchase-orders/${orderNumericId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const json = await res.json().catch(() => null)

        if (cancelled) return

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || t.erpApiHttpErrorAtUrlMessage(res.status, erpUrl, erpUrl))
        }

        applyRecord(json.data as PurchaseOrderDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message: t.rfqLoadFailed)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, purchaseOrderId])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const updateLine = (key: string, patch: Partial<EditableLineType>) => {
    setLines(prev => prev.map(line => (line.key === key ? { ...line, ...patch } : line)))
  }

  const addLine = () => {
    setLines(prev => [...prev, makeEmptyLine()])
  }

  // VI: Mirror phía bán (2026-12-26): dòng còn lịch sử THẬT hay không — hoá đơn theo lưới gia đình đã
  //     tải, nhập theo việc đơn còn phiếu DONE nào không; số lưu cũ không còn chặn xoá dòng đã sạch
  //     hoá đơn/phiếu liên kết.
  // EN: Sales mirror (2026-12-26): whether a line still has ACTUAL history — invoices via the loaded
  //     family net, receipts via whether any DONE picking remains; stale stored counters no longer
  //     block removing a line whose documents are all gone.
  // VI: Mirror phía bán (2026-12-27): dòng còn phiếu mở mang lượng thực nhập chưa xác nhận
  //     (doneQty > 0) không xoá hẳn được — nút xoá đặt lượng về 0 như dòng có lịch sử, BE cũng chặn
  //     ở update. Phiếu mở chỉ giữ chỗ (doneQty = 0) không chặn: BE huỷ luôn move khi xoá dòng.
  // EN: Sales mirror (2026-12-27): a line whose open picking carries actual entered quantities
  //     (doneQty > 0) cannot be removed outright — the delete action zeroes it like a history line,
  //     and the BE rejects it in update too. Reservation-only open pickings do not block.
  const lineHasDirtyOpenPicking = (line: EditableLineType) => {
    if (line.id == null || !record?.receipts) {
      return false
    }

    return record.receipts.some(picking => {
      const pickingState = String(picking.state ?? '').toUpperCase()

      if (pickingState === 'DONE' || pickingState === 'CANCEL') {
        return false
      }

      return (picking.moves ?? []).some(
        move => Number(move.purchaseLineId) === Number(line.id) && Number(move.doneQty) > 0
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
      record?.receipts == null
        ? null
        : record.receipts.some(picking => String(picking.state ?? '').toUpperCase() === 'DONE')

    if (Number(line.qtyReceived) > 0 && anyDonePicking !== false) {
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

    if (record && Array.isArray(record.vendorBills) && record.vendorBills.length === 0) {
      return false
    }

    return Number(line.qtyInvoiced) > 0
  }

  const removeLine = (key: string) => {
    const target = lines.find(line => line.key === key)

    // VI: Dòng đã lưu có lịch sử nhập/hoá đơn không xoá hẳn được (BE giữ thực thể dòng để phiếu kho/hoá đơn
    //     liên kết còn nguyên và chứng từ ròng cân bằng được phần đã lập hoá đơn) — bấm xoá ở đây đặt lượng
    //     về 0 thay vì để lần Lưu mới báo lỗi (mirror phía bán BaoGiaDetail).
    // EN: A saved line with receipt/invoice history cannot be deleted outright (the BE keeps the line entity
    //     so picking/invoice links survive and the net document can balance the invoiced part) — the delete
    //     action here zeroes its quantity instead of failing at save time (sales mirror in BaoGiaDetail).
    if (target && lineHasActualHistory(target)) {
      updateLine(key, { quantity: '0' })

      return
    }

    setLines(prev => prev.filter(line => line.key !== key))
  }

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
    const qty = Number(line.quantity)
    const price = Number(line.priceUnit)

    return Number.isFinite(qty) && Number.isFinite(price) ? sum + qty * price : sum
  }, 0)

  const buildPayload = () => ({
    partnerId: partnerId ? Number(partnerId) : null,
    dateOrder: dateOrder || null,
    lines: lines
      .filter(line => line.productId !== '')
      .map(line => ({
        id: line.id,
        productId: Number(line.productId),
        quantity: Number(line.quantity),
        priceUnit: line.priceUnit.trim() ? Number(line.priceUnit) : null,
        taxIds: line.taxIds,
        datePlanned: line.datePlanned || null,
        analyticDistribution: line.analyticDistribution || undefined
      }))
  })

  const validateForSave = (): string | null => {
    if (!partnerId) return 'Chưa chọn nhà cung cấp.'

    const productLines = lines.filter(line => line.productId !== '')

    if (productLines.length === 0) return 'Yêu cầu báo giá cần ít nhất một dòng sản phẩm.'

    for (const line of productLines) {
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
        isCreate ? `${erpUrl}/acc/purchase-orders/create` : `${erpUrl}/acc/purchase-orders/${orderNumericId}`,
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

      const data = json.data as PurchaseOrderDetailType

      if (isCreate && data?.id != null) {
        applyRecord(data)
        router.replace(`${pathname.replace(/\/create$/, '')}/${data.id}`)
      } else if (data) {
        applyRecord(data)
      }

      return true
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.saveRFQFailed)

      return false
    } finally {
      setSaving(false)
    }
  }

  const handleSave = async () => {
    if ((await persistCurrentForm()) && !isCreate) {
      setSuccess('Đã lưu yêu cầu báo giá.')
    }
  }

  // VI: Chạy một nút trạng thái (gửi/xác nhận/phê duyệt/yêu cầu phê duyệt/đặt lại nháp) rồi tải lại bản ghi.
  //     Với `saveFirst`, form đang sửa được lưu trước (mirror hành vi form Odoo: bấm nút trạng thái là lưu
  //     thay đổi đang nhập trước khi chuyển trạng thái) — sửa lượng trên yêu cầu báo giá rồi bấm Xác nhận
  //     không cần bấm Lưu riêng; lưu lỗi thì dừng, không xác nhận trên số lượng cũ.
  // EN: Run a state button (send/confirm/approve/request approval/back to draft) then reload the record.
  //     With `saveFirst`, the form being edited is saved first (mirroring the Odoo form: a status button
  //     saves pending edits before transitioning) — editing quantities then confirming needs no separate
  //     Save click; a save failure stops the action instead of confirming on stale quantities.
  const runAction = async (action: string, successMessage: string, saveFirst: boolean = false) => {
    if (orderNumericId == null) return

    if (saveFirst && editable && !isCreate && !(await persistCurrentForm())) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/purchase-orders/${orderNumericId}/${action}`, {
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

  // VI: Tạo chứng từ mua từ đơn đã xác nhận theo số dư đơn↔bill rồi mở thẳng chứng từ đó ở trang
  //     Bút toán: đúng MỘT chứng từ như Odoo 20.1 live (tổng số dư dương → BILL, tổng âm → chứng
  //     từ hoàn mua) — không sinh BILL+RBILL cùng lúc (đo live txu3 2026-12-25).
  // EN: Creates the purchase document from the confirmed order by the order↔bill balance and opens
  //     it right on the Journal page: exactly ONE document like Odoo 20.1 live (positive total →
  //     BILL, negative total → vendor refund) — never BILL+RBILL together (txu3, 2026-12-25).
  const handleCreateBill = async () => {
    if (orderNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/purchase-orders/${orderNumericId}/create-bill`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const billId = json?.data?.id

      if (billId != null) {
        router.push(`${localePrefix}/accounting/entries/${billId}`)
      } else {
        await loadDetail(orderNumericId)
        setSuccess('Đã tạo chứng từ từ yêu cầu báo giá này (hoá đơn mua hoặc chứng từ hoàn theo chênh lệch đơn–hoá đơn).')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.createVendorInvoiceFailed)
    } finally {
      setActing(false)
    }
  }

  // VI: Xóa hẳn đơn đã hủy sau khi xác nhận ở dialog; thành công thì quay về danh sách.
  // EN: Deletes the cancelled order after dialog confirmation; on success returns to the list.
  const handleDelete = async () => {
    if (orderNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/purchase-orders/${orderNumericId}`, {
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
      setSaveError(exception instanceof Error ? exception.message: t.deleteRFQFailed)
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
    { label: 'Thuế:', value: editable ? '—' : formatMoney(record?.amountTax) },
    { label: t.total, value: editable ? '—' : formatMoney(record?.amountTotal), bold: true }
  ]

  // VI: Tổng số cột đang hiện của bảng dòng sản phẩm (Sản phẩm luôn tính 1 + các cột đang hiện + cột xóa dòng
  //     khi sửa được + cột picker) để dòng trống trải đúng chiều rộng bảng ở mọi trạng thái ẩn/hiện cột.
  // EN: Total visible columns of the product-lines table (Product always counts 1 + visible columns + the
  //     delete column while editable + the picker column) so the empty row spans the table width in every
  //     column show/hide state.
  const productLinesColSpan =
    1 +
    (productLinesCols.isColumnVisible('datePlanned') ? 1 : 0) +
    (productLinesCols.isColumnVisible('quantity') ? 1 : 0) +
    (productLinesCols.isColumnVisible('uomName') ? 1 : 0) +
    (productLinesCols.isColumnVisible('qtyReceived') ? 1 : 0) +
    (productLinesCols.isColumnVisible('qtyInvoiced') ? 1 : 0) +
    (productLinesCols.isColumnVisible('priceUnit') ? 1 : 0) +
    (productLinesCols.isColumnVisible('taxNames') ? 1 : 0) +
    (productLinesCols.isColumnVisible('priceSubtotal') ? 1 : 0) +
    (editable ? 1 : 0) +
    1

  const productsTabContent = (
    <Box>
      <Grid container spacing={4}>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <FormControl fullWidth size='small'>
            <InputLabel>{t.vendorRequired}</InputLabel>
            <Select
              label={t.vendorRequired}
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
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <ReadOnlyField label={t.currency} value={record?.currencyName ?? '—'} />
        </Grid>
      </Grid>

      <TableContainer sx={{ overflowX: 'auto', mt: 3 }}>
        <Table size='small' sx={linesTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ minWidth: 220 }}>{t.product}</TableCell>
              {productLinesCols.isColumnVisible('datePlanned') && <TableCell>{t.plannedDeliveryDate}</TableCell>}
              {productLinesCols.isColumnVisible('quantity') && (
                <TableCell align='right'>{t.quantity}</TableCell>
              )}
              {productLinesCols.isColumnVisible('uomName') && <TableCell>{t.unit}</TableCell>}
              {productLinesCols.isColumnVisible('qtyReceived') && (
                <TableCell align='right'>{t.received}</TableCell>
              )}
              {productLinesCols.isColumnVisible('qtyInvoiced') && (
                <TableCell align='right'>{t.invoiced}</TableCell>
              )}
              {productLinesCols.isColumnVisible('priceUnit') && (
                <TableCell align='right'>{t.unitPrice}</TableCell>
              )}
              {productLinesCols.isColumnVisible('taxNames') && (
                <TableCell sx={{ minWidth: 170 }}>{t.tax}</TableCell>
              )}
              {productLinesCols.isColumnVisible('priceSubtotal') && (
                <TableCell align='right'>{t.lineTotal}</TableCell>
              )}
              {editable && <TableCell align='center' sx={{ width: 48 }} />}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'productName', label: t.product }]}
                options={[
                  { key: 'datePlanned', label: t.plannedDeliveryDate },
                  { key: 'quantity', label: t.quantity },
                  { key: 'uomName', label: t.unit },
                  { key: 'qtyReceived', label: t.received },
                  { key: 'qtyInvoiced', label: t.invoiced },
                  { key: 'priceUnit', label: t.unitPrice },
                  { key: 'taxNames', label: t.tax },
                  { key: 'priceSubtotal', label: t.lineTotal }
                ]}
                isColumnVisible={productLinesCols.isColumnVisible}
                onToggleColumnVisible={productLinesCols.toggleColumnVisible}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {lines.map(line => (
              <TableRow key={line.key}>
                <TableCell>
                  {editable ? (

                    // VI: Dòng đã nhập/đã lập hoá đơn không đổi được sản phẩm (BE chặn) nên khoá ô chọn.
                    // EN: A received/invoiced line cannot change product (the BE rejects it) so the picker is locked.
                    <Select
                      fullWidth
                      size='small'
                      value={line.productId}
                      disabled={busy || lineHasActualHistory(line)}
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
                    line.productName || line.name || '—'
                  )}
                </TableCell>
                {productLinesCols.isColumnVisible('datePlanned') && (
                  <TableCell>
                    {editable ? (
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          format='yyyy-MM-dd'
                          value={line.datePlanned ? parseISO(line.datePlanned) : null}
                          onChange={value => updateLine(line.key, { datePlanned: value && isValid(value) ? format(value, 'yyyy-MM-dd') : '' })}
                          disabled={busy}
                          slotProps={{ textField: { size: 'small', fullWidth: true } }}
                        />
                      </LocalizationProvider>
                    ) : (
                      formatDate(line.datePlanned)
                    )}
                  </TableCell>
                )}
                {productLinesCols.isColumnVisible('quantity') && (
                  <TableCell align='right'>
                    {editable ? (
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
                {productLinesCols.isColumnVisible('uomName') && (
                  <TableCell>{line.uomName || '—'}</TableCell>
                )}
                {productLinesCols.isColumnVisible('qtyReceived') && (
                  <TableCell align='right'>{formatMoney(line.qtyReceived)}</TableCell>
                )}
                {productLinesCols.isColumnVisible('qtyInvoiced') && (

                  // VI: Ô “Đã lập hoá đơn” hiện TỔNG lượng hoá đơn mua hiện tại của gia đình đơn gắn kèm hoá
                  //     đơn mua theo sản phẩm (đơn gốc và đơn bổ sung cùng hiện một tổng) và tô cam chỉ khi tổng
                  //     đó vượt TỔNG số đặt của gia đình; tổng đã khớp (đã có đủ đơn đối ứng) thì không tô cam
                  //     dù số của từng đơn khác tổng. Chưa tải được gia đình thì rơi về số liệu riêng của dòng
                  //     như cũ. Trang đơn chỉ dừng ở ô này: không banner, không nút tạo đơn bổ sung phía đơn.
                  // EN: The Invoiced cell shows the family total of current bill quantity per product over all
                  //     orders attached to the bill (origin and supplementary show the same total) and is
                  //     warning-coloured only when that total exceeds the family ordered total; once totals
                  //     match (enough corresponding orders) there is no colour even though each order's own
                  //     figure differs. Without loaded family data it falls back to the line's own figures.
                  //     The order page stops at this cell: no banner, no create-supplementary-order button.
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
                {productLinesCols.isColumnVisible('priceUnit') && (
                  <TableCell align='right'>
                    {editable ? (
                      <TextField
                        size='small'
                        value={line.priceUnit}
                        disabled={busy}
                        placeholder='Giá NCC/giá chuẩn'
                        inputProps={{ inputMode: 'decimal' }}
                        onChange={event => updateLine(line.key, { priceUnit: event.target.value })}
                      />
                    ) : (
                      formatMoney(line.priceUnit)
                    )}
                  </TableCell>
                )}
                {productLinesCols.isColumnVisible('taxNames') && (
                  <TableCell>
                    {editable ? (
                      <Select
                        fullWidth
                        size='small'
                        multiple
                        value={line.taxIds}
                        disabled={busy}
                        displayEmpty
                        renderValue={selected =>
                          (selected as number[])
                            .map(id => purchaseTaxOptions.find(t => t.id === id))
                            .filter(Boolean)
                            .map(t => optionLabel(t as OptionType))
                            .join(', ') || '—'
                        }
                        onChange={event =>
                          updateLine(line.key, {
                            taxIds: (event.target.value as number[]).map(Number),
                            taxNames: (event.target.value as number[])
                              .map(id => purchaseTaxOptions.find(t => t.id === id))
                              .filter(Boolean)
                              .map(t => optionLabel(t as OptionType))
                          })
                        }
                      >
                        {purchaseTaxOptions.map(tax => (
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
                {productLinesCols.isColumnVisible('priceSubtotal') && (
                  <TableCell align='right'>
                    {editable ? linePreviewSubtotal(line) : formatMoney(line.priceSubtotal)}
                  </TableCell>
                )}
                {editable && (
                  <TableCell align='center'>
                    <Tooltip
                      title={
                        lineHasActualHistory(line)
                          ? 'Đặt số lượng về 0 (dòng đã nhập/đã lập hoá đơn không xoá hẳn được)'
                          : t.deleteLine
                      }
                    >
                      <span>
                        <IconButton
                          size='small'
                          color='error'
                          aria-label={
                            lineHasActualHistory(line)
                              ? 'Đặt số lượng về 0'
                              : t.deleteLine
                          }
                          disabled={busy}
                          onClick={() => removeLine(line.key)}
                        >
                          <i className='tabler-trash' />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </TableCell>
                )}
                {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                <TableCell />
              </TableRow>
            ))}
            {lines.length === 0 && (
              <TableRow>
                <TableCell colSpan={productLinesColSpan} align='center' sx={{ py: 4, color: 'text.secondary' }}>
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
          (số lượng × đơn giá) và thuế/tổng BE tính lại khi lưu.
          EN: Totals block like the bottom-right of Odoo's order form. While editing, pre-tax is the preview
          (quantity × price) and the BE recomputes tax/total on save. */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Box sx={{ minWidth: 320 }}>
          {totalsRows.map(row => (
            <Box
              key={row.label}
              sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, py: 0.375 }}
            >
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
        <ReadOnlyField label={t.approvalDateLabel} value={formatDate(record?.dateApprove)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.invoiceStatus} value={purchaseInvoiceStatusLabel(t, record?.invoiceStatus)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.receiptStatusLabel} value={purchaseReceiptStatusLabel(t, record?.receiptStatus)} />
      </Grid>
    </Grid>
  )

  // VI: Mở một hoá đơn mua liên quan ở trang Bút toán — BILL chính là chi tiết bút toán loại in_invoice
  //     (account.move dùng chung trang chi tiết Bút toán, cùng route /accounting/entries/{id}).
  // EN: Opens a related vendor bill on the Journal page — a BILL is exactly the in_invoice journal-entry
  //     detail (account.move documents share the journal detail page, same /accounting/entries/{id} route).
  const openJournalEntry = (entryId: number) => {
    router.push(`${localePrefix}/accounting/entries/${entryId}`)
  }

  // VI: Mở một phiếu kho liên quan ở trang chi tiết đúng loại phiếu của nó (nhập hàng → Phiếu nhập kho,
  //     giao/trả → Giao hàng, chuyển nội bộ → Chuyển kho nội bộ).
  // EN: Opens a related picking on the detail page of its own type (receipt → Receipts, delivery/return →
  //     Deliveries, internal → Internal transfers).
  const openPicking = (picking: PurchaseRelatedPickingType) => {
    const type = (picking.pickingType ?? '').toLowerCase()

    const slug =
      type === 'incoming' ? 'receipts' : type === 'outgoing' ? 'deliveries' : type === 'internal' ? 'internal-transfers' : null

    if (!slug) return

    router.push(pathname.replace(/\/yeucaubaogia\/[^/]+$/, `/${slug}/${picking.id}`))
  }

  // VI: Bảng hoá đơn mua hiện cả RBILL liên quan đơn (đính chính 2026-12-25 theo góp ý người dùng, mirror
  //     phía bán): chứng từ hoàn sinh từ chính đơn này qua nút Tạo hoá đơn để cộng lưới với BILL nhằm cân
  //     bằng số lượng với đơn phải nằm trong mục hoá đơn của tab Chứng từ liên quan như các bill khác
  //     (phân biệt bằng số RBILL/…); trước đây bảng lọc bỏ refund nên RBILL cân bằng bị ẩn khỏi tab này.
  // EN: The vendor-bills table also lists related RBILLs (corrected 2026-12-25 per user request, sales mirror):
  //     a refund created from this very order via Create Bill to net against the BILL and balance the order
  //     quantity belongs in the invoices section of the Related Documents tab like any other bill
  //     (distinguished by its RBILL/… number); the table previously filtered refunds out, hiding the
  //     balancing RBILL from this tab.
  const relatedBills = record?.vendorBills ?? []

  const relatedReceipts = record?.receipts ?? []

  // VI: DTO thiếu hẳn vendorBills/receipts = BE đang chạy bản cũ (chưa restart) — hiện gợi ý restart thay vì
  //     nói trống chung chung; cùng cơ chế chẩn đoán với linesMissing ở tab Sản phẩm.
  // EN: A DTO with no vendorBills/receipts at all means the BE is still on the old build (not yet restarted)
  //     — show the restart hint instead of a generic empty message; same diagnostic as linesMissing above.
  const relatedMissing = record != null && record.vendorBills === undefined && record.receipts === undefined

  const sectionHeadingSx = {
    fontWeight: 600,
    fontSize: '0.85rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'
  }

  // VI: Tab Chứng từ liên quan (chỉ hiện khi xem đơn đã lưu): bảng hoá đơn mua (bấm dòng mở trang Bút toán)
  //     và bảng phiếu nhập kho (bấm dòng mở chi tiết phiếu kho đúng loại phiếu).
  // EN: Related Documents tab (shown only for saved orders): vendor-bills table (row click opens the Journal
  //     page) and receipts table (row click opens the picking detail of its own type).
  const relatedTabContent = (
    <Box>
      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 0, mb: 1 }}>{t.vendorInvoice}</Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.relatedDocsLoadFailed}</Typography>
      ) : relatedBills.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>{t.invoiceNumber}</TableCell>
                {relatedBillsCols.isColumnVisible('invoiceDate') && <TableCell>{t.invoiceDate}</TableCell>}
                {relatedBillsCols.isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                {relatedBillsCols.isColumnVisible('paymentState') && <TableCell>{t.payment}</TableCell>}
                {relatedBillsCols.isColumnVisible('amountTotal') && (
                  <TableCell align='right'>{t.totalAmount}</TableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'billName', label: t.invoiceNumber }]}
                  options={[
                    { key: 'invoiceDate', label: t.invoiceDate },
                    { key: 'state', label: t.status },
                    { key: 'paymentState', label: t.payment },
                    { key: 'amountTotal', label: t.totalAmount }
                  ]}
                  isColumnVisible={relatedBillsCols.isColumnVisible}
                  onToggleColumnVisible={relatedBillsCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {relatedBills.map(bill => (
                <TableRow
                  key={bill.id}
                  hover
                  title={t.openVendorInvoiceEntry}
                  onClick={() => openJournalEntry(bill.id)}
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>{bill.name && bill.name !== '/' ? bill.name : t.draftDocumentLabel}</TableCell>
                  {relatedBillsCols.isColumnVisible('invoiceDate') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(bill.invoiceDate)}</TableCell>
                  )}
                  {relatedBillsCols.isColumnVisible('state') && (
                    <TableCell align='center'>{billStateLabel(t, bill.state)}</TableCell>
                  )}
                  {relatedBillsCols.isColumnVisible('paymentState') && (
                    <TableCell>{billPaymentStateLabel(t, bill.paymentState)}</TableCell>
                  )}
                  {relatedBillsCols.isColumnVisible('amountTotal') && (
                    <TableCell align='right'>{formatMoney(bill.amountTotal)}</TableCell>
                  )}
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.noVendorInvoices}</Typography>
      )}

      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>{t.stockReceipt}</Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.relatedDocsLoadFailed}</Typography>
      ) : relatedReceipts.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>{t.documentNo}</TableCell>
                {relatedReceiptsCols.isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                {relatedReceiptsCols.isColumnVisible('scheduledDate') && <TableCell>{t.scheduledDate}</TableCell>}
                {relatedReceiptsCols.isColumnVisible('doneDate') && <TableCell>{t.actualReceiptDate}</TableCell>}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'pickingName', label: t.documentNo }]}
                  options={[
                    { key: 'state', label: t.status },
                    { key: 'scheduledDate', label: t.scheduledDate },
                    { key: 'doneDate', label: t.actualReceiptDate }
                  ]}
                  isColumnVisible={relatedReceiptsCols.isColumnVisible}
                  onToggleColumnVisible={relatedReceiptsCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {relatedReceipts.map(picking => {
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
                    {relatedReceiptsCols.isColumnVisible('state') && (
                      <TableCell align='center'>{pickingStateLabel(t, picking.state)}</TableCell>
                    )}
                    {relatedReceiptsCols.isColumnVisible('scheduledDate') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(picking.scheduledDate)}</TableCell>
                    )}
                    {relatedReceiptsCols.isColumnVisible('doneDate') && (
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
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.noReceiptNotes}</Typography>
      )}
    </Box>
  )

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createRFQ : t.saveChangesLabel

  const showSend = !isCreate && normalizedState === 'draft'
  const showConfirm = !isCreate && (normalizedState === 'draft' || normalizedState === 'sent')
  const showRequestApproval = !isCreate && (normalizedState === 'draft' || normalizedState === 'sent')
  const showApprove = !isCreate && normalizedState === 'to approve'

  // VI: Nút Tạo hoá đơn mua hiện khi còn chênh lệch đơn↔bill ở bất kỳ chiều nào: trạng thái hoá đơn
  //     hiệu lực từ BE là 'to invoice' HOẶC tự tính ngay tại FE từ số lượng trên dòng đã lưu của
  //     đơn (số đặt ≠ đã lập hoá đơn trên chính dòng này) — tự tính tại FE giúp nút hiện ngay cả khi
  //     BE 8080 chưa nạp bản mới (BE vẫn là chủ chốt khi bấm: số dư theo purchase_method của sản
  //     phẩm — 'receive' chờ đã nhận giảm theo phiếu trả đã xác thực — và có thể từ chối không có
  //     số dư theo mốc đó). Khớp nhau thì ẩn.
  // EN: The Create-Bill button shows on any order↔bill difference: the BE effective invoice status
  //     is 'to invoice' OR computed right here from the order's saved lines (ordered ≠ invoiced on
  //     the line itself) — the FE-side computation surfaces the button even before the 8080 BE
  //     loads the new build (the BE stays authoritative on click: balances by the product's
  //     purchase_method — 'receive' waits for received to drop via a validated return — and may
  //     refuse when that base has no balance). Hidden when matched.
  const hasOrderInvoiceMismatch = (record?.lines ?? []).some(
    line =>
      line.productId != null &&
      Math.abs((Number(line.quantity) || 0) - (Number(line.qtyInvoiced) || 0)) > 0.000001
  )

  // VI: Lệch theo TỔNG HỢP CÓ DẤU của mọi hoá đơn mua liên quan đơn (đúng lưới z ở ô Đã lập hoá đơn): tổng
  //     ròng z (BILL cộng, RBILL trừ) khác tổng số đặt gia đình theo sản phẩm của dòng này thì hiện nút để
  //     tạo chứng từ cân bằng (BILL khi thiếu, RBILL khi vượt). Cổng này bắt ca số lưu đã khớp giả
  //     (qty_invoiced phía PO không cập nhật theo sửa tay bill/hoàn bị huỷ-xoá) mà hai cổng theo số lưu
  //     ở trên đều im lặng; BE khi bấm sẽ sửa lại số lưu từ chứng từ thật rồi tính số dư.
  // EN: Mismatch by the SIGNED NET of every bill related to the order (the same z shown in the Invoiced
  //     cell): net z (BILL adds, RBILL subtracts) differing from the family ordered total for this line's
  //     product shows the button to create the balancing document (BILL when short, RBILL when beyond).
  //     This catches the falsely-matched stored figure (PO invoiced qty not updated by manual bill edits
  //     or cancelled/deleted refunds) that both stored-based gates above miss; on click the BE repairs
  //     the stored figures from the real documents before balancing.
  const hasFamilyInvoiceMismatch =
    familyLoaded &&
    (record?.lines ?? []).some(line => {
      if (line.productId == null) return false
      const contributions = familyInvoiceBreakdownByProduct[Number(line.productId)] ?? []
      const net = contributions.reduce((sum, contribution) => sum + contribution.quantity, 0)

      return (
        Math.abs(net - (familyOrderedQtyByProduct[Number(line.productId)] ?? 0)) > 0.000001
      )
    })

  // VI: Khi lưới gia đình đã tải, CHÍNH lưới theo từng bill quyết định nút Tạo hoá đơn mua (khớp màu cam
  //     của ô “Đã lập hoá đơn”: z lệch tổng đặt gia đình mới hiện nút) — các cổng theo số lưu/trạng thái
  //     hiệu lực của đơn này chỉ dùng trước khi lưới tải xong (hoặc đơn chưa có bill liên quan nào), để nút
  //     không hiện/mất ngược với màu ô khi số lưu của riêng đơn lệch phần đã phân bổ trong gia đình.
  // EN: Once the family grid is loaded, the per-document grid itself drives the Create-Bill button (matching
  //     the Invoiced cell's warning colour: the button shows exactly when net z differs from the family
  //     ordered total) — stored-figure/effective-status gates for this order alone apply only before the
  //     grid finishes loading (or when the order has no related bill yet), so the button can no longer
  //     disagree with the cell colour when this order's own stored portion drifts within the family.
  const showCreateBill =
    !isCreate &&
    (normalizedState === 'purchase' || normalizedState === 'done') &&
    (familyLoaded
      ? hasFamilyInvoiceMismatch
      : (record?.invoiceStatus ?? '').toLowerCase() === 'to invoice' || hasOrderInvoiceMismatch)

  // VI: Số dư xem trước theo phương thức của sản phẩm (BE trả qtyToInvoice trên dòng đã lưu): nút
  //     theo lưới gia đình có thể hiện chỉ vì lệch tổng đặt, nhưng khi bấm BE tính theo mốc
  //     (sản phẩm 'receive' theo đã nhận) và báo hết lượng — khóa nút kèm lý do ở tooltip thay vì
  //     để người dùng bấm vào lỗi. BE cũ chưa trả trường thì giữ nguyên hành vi cũ (không khóa).
  // EN: Policy-base balance preview (the BE sends qtyToInvoice per saved line): the family-grid
  //     gate can show the button over an ordered-total gap alone, yet on click the BE balances by
  //     purchase method ('receive' products by received) and refuses — disable the button with the
  //     reason in its tooltip instead of letting users click into the error. Older BEs without the
  //     field keep the previous behaviour (never disabled).
  const policyBalances = (record?.lines ?? [])
    .map(line => line.qtyToInvoice)
    .filter((value): value is number | string => value != null && value !== '')

  const createBillBlockedByPolicy =
    showCreateBill &&
    policyBalances.length > 0 &&
    !policyBalances.some(value => Math.abs(Number(value) || 0) > 0.000001)

  const showCancel =
    !isCreate &&
    (normalizedState === 'draft' ||
      normalizedState === 'sent' ||
      normalizedState === 'to approve' ||
      normalizedState === 'purchase')

  const showBackToDraft = !isCreate && normalizedState === 'cancel'

  // VI: Đơn mua đã xác nhận (purchase) đưa được về yêu cầu báo giá để sửa lượng theo bill rồi xác nhận
  //     lại (2026-12-24 lượt mới, mirror phía bán — thay đường tạo đơn mua bổ sung mới): BE giữ lượng đã
  //     nhập/đã lập hoá đơn trên dòng; lượng tăng → xác nhận lại sinh phiếu nhập BỔ SUNG phần tăng; lượng
  //     giảm xuống dưới đã nhập → sinh phiếu GIAO TRẢ (nháp) phần vượt để kho xác nhận trả hàng. Đơn DONE
  //     (đã khoá) không hiện nút.
  // EN: A confirmed purchase order (purchase) can be reset to RFQ to follow the bill quantity, then
  //     re-confirmed (2026-12-24, sales mirror — replacing the create-a-supplementary-order path): the BE
  //     keeps received/invoiced quantities on the lines; an increase generates a SUPPLEMENTARY receipt on
  //     re-confirmation, a decrease below received generates a DRAFT return delivery for the excess for
  //     the warehouse to validate. Locked DONE orders get no button.
  const showResetToDraft = !isCreate && normalizedState === 'purchase'
  const showDelete = !isCreate && normalizedState === 'cancel'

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
      {/* VI: Hàng tiêu đề: nút quay lại + số chứng từ bên trái; cột phải canh phải gồm wordmark trạng thái ở trên
          và hàng nút hành động theo trạng thái ngay bên dưới (như trang chi tiết Bút toán).
          EN: Heading row: back button + order number on the left; right-aligned column with the status wordmark
          on top and the state-driven action-button row directly below it (like the journal detail page). */}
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
            {isCreate ? t.createRFQ : record?.name ?? t.requestForQuotationRefLabel(purchaseOrderId ?? '')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record &&
              (purchaseOrderStateStepIndex(record.state) >= 0 ? (
                <PurchaseOrderStatusBar state={record.state} />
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
              actionButton(t.sendRfqLabel, <i className='tabler-send' />, () =>
                void runAction('send', t.rfqSentToVendorMsg, true)
              )}
            {showRequestApproval &&
              actionButton(t.requestApprovalLabel, <i className='tabler-clock' />, () =>
                void runAction('request-approval', t.purchaseApprovalRequestedMsg, true)
              )}
            {showApprove &&
              actionButton(t.approveOrderLabel, <i className='tabler-user-check' />, () =>
                void runAction('approve', t.purchaseOrderApprovedConfirmedMsg)
              )}
            {showConfirm &&
              actionButton(t.confirmOrder, <i className='tabler-check' />, () =>
                void runAction('confirm', t.purchaseOrderConfirmedMsg, true)
              )}
            {showCreateBill &&
              actionButton(
                createBillBlockedByPolicy
                  ? t.cannotCreatePurchaseBillMsg
                  : t.createPurchaseBillForDifference,
                <i className='tabler-file-invoice' />,
                () => void handleCreateBill(),
                busy || createBillBlockedByPolicy
              )}
            {showCancel &&
              actionButton(t.cancelRfqLabel, <i className='tabler-ban' />, () => setDialogAction('cancel'))}
            {showResetToDraft &&
              actionButton(
                t.backToRfqHint,
                <i className='tabler-arrow-back-up' />,
                () =>
                  void runAction(
                    'draft',
                    t.backToRfqMsg
                  )
              )}
            {showBackToDraft &&
              actionButton(t.resetToDraftLabel, <i className='tabler-arrow-back-up' />, () =>
                void runAction('draft', t.rfqResetToDraftMsg)
              )}
            {showDelete &&
              actionButton(t.deleteRFQTitle, <i className='tabler-trash' />, () => setDialogAction('delete'))}
            {acting && <CircularProgress size={36} />}
                      {/* VI: Phân cách nút lịch sử với các nút hành động phía trước. */}
            {/* EN: Separator between action buttons and the history toggle. */}
            <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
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
            defaultValue='products'
            tabs={[
              { value: 'products', label: t.product, icon: 'tabler-package', content: productsTabContent },
              { value: 'other', label: t.otherInfo, icon: 'tabler-info-circle', content: otherTabContent },

              // VI: Tab Chứng từ liên quan chỉ hiện với đơn đã lưu (bản nháp mới tạo chưa có chứng từ liên quan).
              // EN: The Related Documents tab only shows for saved orders (a fresh draft has none yet).
              ...(isCreate
                ? []
                : [
                    {
                      value: 'related',
                      label: `${t.relatedDocumentsTab}${relatedBills.length + relatedReceipts.length > 0 ? ` (${relatedBills.length + relatedReceipts.length})` : ''}`,
                      icon: 'tabler-link',
                      content: relatedTabContent
                    }
                  ])
            ]}
          />
        </Box>
      </Box>

      <Dialog open={dialogAction !== null} onClose={() => !busy && setDialogAction(null)}>
        <DialogTitle>{dialogAction === 'delete' ? t.deleteRFQTitle : t.cancelRfqLabel}</DialogTitle>
        <DialogContent>
          <Typography>
            {dialogAction === 'delete'
              ? t.confirmDeleteRfqPermanently(record?.name ?? t.thisRfqName)
              : t.confirmCancelRfq(record?.name ?? t.thisRfqName)}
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
                await runAction('cancel', t.rfqCancelledMsg)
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

export default YeuCauBaoGiaDetail
