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

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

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
  customerLead?: number | null
  analyticDistribution?: string | null
}

// VI: Hoá đơn bán liên quan tới đơn (tab Chứng từ liên quan) — một dòng tóm tắt account_move out_invoice.
// EN: A customer invoice related to the order (Related Documents tab) — a summary row of an out_invoice move.
type SaleRelatedInvoiceType = {
  id: number
  name?: string | null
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
const SALE_ORDER_STATUS_STEPS = [
  { key: 'draft', label: 'Báo giá' },
  { key: 'sent', label: 'Đã gửi' },
  { key: 'sale', label: 'Đơn bán hàng' },
  { key: 'cancel', label: 'Đã hủy' }
]

// VI: Wordmark trạng thái đơn bán theo mẫu phiếu lương/bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Sale-order status wordmark following the payslip/journal mẫu: tight arrow segments, active segment
//     strongest light primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via
//     clip-path, Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const SaleOrderStatusBar = ({ state }: { state?: string | null }) => {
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
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label='Trạng thái báo giá'>
      {SALE_ORDER_STATUS_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === SALE_ORDER_STATUS_STEPS.length - 1 ? clipPaths[2] : clipPaths[1]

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
const saleInvoiceStatusLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'no':
      return 'Không có hóa đơn cần xuất'
    case 'to invoice':
      return 'Cần xuất hoá đơn'
    case 'invoiced':
      return 'Đã xuất hoá đơn hết'
    case 'upselling':
      return 'Cơ hội bán thêm'
    default:
      return value ?? '—'
  }
}

const saleDeliveryStatusLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'pending':
    case 'not_delivered':
      return 'Chưa giao'
    case 'started':
      return 'Đã bắt đầu'
    case 'partial':
      return 'Đã giao một phần'
    case 'full':
    case 'delivered':
      return 'Đã giao hết'
    default:
      return value ?? '—'
  }
}

// VI: Nhãn trạng thái hoá đơn bán/phiếu giao ở tab Chứng từ liên quan (BE trả enum name DRAFT/POSTED/CANCEL,
//     NOT_PAID/PAID… và trạng thái phiếu kho của Odoo — chuẩn hoá hoa/thường).
// EN: Customer-invoice/delivery status labels on the Related Documents tab (the BE returns
//     DRAFT/POSTED/CANCEL, NOT_PAID/PAID… enum names and Odoo picking states — case-normalised).
const billStateLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'draft':
      return 'Nháp'
    case 'posted':
      return 'Đã ghi sổ'
    case 'cancel':
      return 'Đã hủy'
    default:
      return value ?? '—'
  }
}

const billPaymentStateLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'not_paid':
      return 'Chưa thanh toán'
    case 'in_payment':
      return 'Đang thanh toán'
    case 'partial':
      return 'Thanh toán một phần'
    case 'paid':
      return 'Đã thanh toán'
    case 'reversed':
      return 'Đã đảo chiều'
    default:
      return value ?? '—'
  }
}

const pickingStateLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'draft':
      return 'Nháp'
    case 'waiting':
      return 'Chờ xử lý'
    case 'confirmed':
      return 'Đã xác nhận'
    case 'assigned':
      return 'Sẵn sàng'
    case 'done':
      return 'Hoàn thành'
    case 'cancel':
      return 'Đã hủy'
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
      throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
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
          throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`)
        }

        applyRecord(json.data as SaleOrderDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message : 'Không tải được báo giá')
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

  const removeLine = (key: string) => {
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

      if (!Number.isFinite(qty) || qty <= 0) return 'Số lượng trên mỗi dòng sản phẩm phải lớn hơn 0.'
    }

    return null
  }

  const handleSave = async () => {
    const validationError = validateForSave()

    if (validationError) {
      setSaveError(validationError)
      setSuccess('')

      return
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
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const data = json.data as SaleOrderDetailType

      if (isCreate && data?.id != null) {
        applyRecord(data)
        router.replace(`${pathname.replace(/\/create$/, '')}/${data.id}`)
      } else if (data) {
        applyRecord(data)
        setSuccess('Đã lưu báo giá.')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Lưu báo giá thất bại')
    } finally {
      setSaving(false)
    }
  }

  // VI: Chạy một nút trạng thái (gửi/xác nhận/đặt lại báo giá) rồi tải lại bản ghi.
  // EN: Run a state button (send/confirm/back to quotation) then reload the record.
  const runAction = async (action: string, successMessage: string) => {
    if (orderNumericId == null) return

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
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      await loadDetail(orderNumericId)
      setSuccess(successMessage)
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Thực hiện thao tác thất bại')
    } finally {
      setActing(false)
    }
  }

  // VI: Tạo hoá đơn bán hàng từ đơn đã xác nhận rồi mở thẳng hoá đơn đó ở trang Bút toán.
  // EN: Creates the customer invoice from the confirmed order and opens that invoice right on the Journal page.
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
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const invoiceId = json?.data?.id

      if (invoiceId != null) {
        router.push(`${localePrefix}/accounting/entries/${invoiceId}`)
      } else {
        await loadDetail(orderNumericId)
        setSuccess('Đã tạo hoá đơn từ báo giá này.')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Tạo hoá đơn thất bại')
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
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setDialogAction(null)
      goBackToList()
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Xóa báo giá thất bại')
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
      label: 'Số tiền trước thuế:',
      value: editable ? formatMoney(previewUntaxedTotal) : formatMoney(record?.amountUntaxed)
    },
    { label: 'Thuế GTGT:', value: editable ? '—' : formatMoney(record?.amountTax) },
    { label: 'Tổng cộng', value: editable ? '—' : formatMoney(record?.amountTotal), bold: true }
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
        <Grid item xs={12} sm={6} md={4}>
          <FormControl fullWidth size='small'>
            <InputLabel>Khách hàng *</InputLabel>
            <Select
              label='Khách hàng *'
              value={partnerId}
              disabled={!editable || busy}
              onChange={event => setPartnerId(event.target.value)}
            >
              <MenuItem value=''>
                <em>— Chưa chọn —</em>
              </MenuItem>
              {partnerOptions.map(partner => (
                <MenuItem key={partner.id} value={String(partner.id)}>
                  {optionLabel(partner)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            size='small'
            type='date'
            label='Ngày đặt hàng'
            value={dateOrder}
            disabled={!editable || busy}
            InputLabelProps={{ shrink: true }}
            onChange={event => setDateOrder(event.target.value)}
          />
        </Grid>
        {showValidityDate && (
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              size='small'
              type='date'
              label='Hiệu lực đến'
              value={validityDate}
              disabled={!editable || busy}
              InputLabelProps={{ shrink: true }}
              onChange={event => setValidityDate(event.target.value)}
            />
          </Grid>
        )}
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField label='Tiền tệ' value={record?.currencyName ?? '—'} />
        </Grid>
      </Grid>

      <TableContainer sx={{ overflowX: 'auto', mt: 3 }}>
        <Table size='small' sx={linesTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ minWidth: 220 }}>Sản phẩm</TableCell>
              {orderLinesCols.isColumnVisible('description') && (
                <TableCell sx={{ minWidth: 180 }}>Mô tả</TableCell>
              )}
              {orderLinesCols.isColumnVisible('quantity') && (
                <TableCell align='right'>Số lượng</TableCell>
              )}
              {orderLinesCols.isColumnVisible('uomName') && <TableCell>Đơn vị</TableCell>}
              {orderLinesCols.isColumnVisible('qtyDelivered') && (
                <TableCell align='right'>Đã giao</TableCell>
              )}
              {orderLinesCols.isColumnVisible('qtyInvoiced') && (
                <TableCell align='right'>Đã lập hoá đơn</TableCell>
              )}
              {orderLinesCols.isColumnVisible('priceUnit') && (
                <TableCell align='right'>Đơn giá</TableCell>
              )}
              {orderLinesCols.isColumnVisible('taxNames') && (
                <TableCell sx={{ minWidth: 170 }}>Thuế</TableCell>
              )}
              {orderLinesCols.isColumnVisible('priceSubtotal') && (
                <TableCell align='right'>Thành tiền</TableCell>
              )}
              {editable && <TableCell align='center' sx={{ width: 48 }} />}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'productName', label: 'Sản phẩm' }]}
                options={[
                  { key: 'description', label: 'Mô tả' },
                  { key: 'quantity', label: 'Số lượng' },
                  { key: 'uomName', label: 'Đơn vị' },
                  { key: 'qtyDelivered', label: 'Đã giao' },
                  { key: 'qtyInvoiced', label: 'Đã lập hoá đơn' },
                  { key: 'priceUnit', label: 'Đơn giá' },
                  { key: 'taxNames', label: 'Thuế' },
                  { key: 'priceSubtotal', label: 'Thành tiền' }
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
                      {line.name || (line.displayType === 'section' ? 'Mục phân đoạn' : 'Ghi chú')}
                    </TableCell>
                  </TableRow>
                )
              }

              const lineEditable = isEditableProductLine(line)

              return (
                <TableRow key={line.key}>
                  <TableCell>
                    {lineEditable ? (
                      <Select
                        fullWidth
                        size='small'
                        value={line.productId}
                        disabled={busy}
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
                          <em>— Chọn sản phẩm —</em>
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

                    // VI: Tô cam ô đã lập hoá đơn khi vượt đã giao (cảnh báo bổ sung 2026-12-23, Odoo chỉ hiện
                    // số không tô) — hoá đơn không đổi tồn kho nên cần giao thêm qua phiếu giao hàng.
                    // EN: Highlight invoiced beyond delivered in warning colour (added 2026-12-23; Odoo shows
                    // plain figures) — invoices never move stock, so deliver more via a delivery picking.
                    <TableCell align='right'>
                      {Number(line.qtyInvoiced) > Number(line.qtyDelivered) ? (
                        <Typography
                          component='span'
                          title='Đã lập hoá đơn vượt đã giao — kiểm tra phiếu giao hàng'
                          sx={{ color: 'warning.main', fontWeight: 600 }}
                        >
                          {formatMoney(line.qtyInvoiced)}
                        </Typography>
                      ) : (
                        formatMoney(line.qtyInvoiced)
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
                        <Tooltip title='Xóa dòng'>
                          <span>
                            <IconButton
                              size='small'
                              color='error'
                              aria-label='Xóa dòng'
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
                    ? 'Không tải được dòng hàng từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.'
                    : 'Chưa có dòng sản phẩm nào.'}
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
        >
          Thêm dòng sản phẩm
        </Button>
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
            <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>
              Số tiền trước thuế là dự kiến theo số lượng × đơn giá; BE tính thuế và tổng cộng khi lưu.
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  )

  const otherTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={
            <Switch
              checked={requirePayment}
              disabled={!editable || busy}
              onChange={event => setRequirePayment(event.target.checked)}
            />
          }
          label='Yêu cầu thanh toán'
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={
            <Switch
              checked={requireSignature}
              disabled={!editable || busy}
              onChange={event => setRequireSignature(event.target.checked)}
            />
          }
          label='Yêu cầu chữ ký'
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Trạng thái hoá đơn' value={saleInvoiceStatusLabel(record?.invoiceStatus)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Trạng thái giao hàng' value={saleDeliveryStatusLabel(record?.deliveryStatus)} />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          minRows={3}
          label='Ghi chú'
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
  //     nhập/trả → Phiếu nhập kho); chuyển nội bộ chưa có trang nên không bấm được.
  // EN: Opens a related picking on the detail page of its own type (delivery → Deliveries,
  //     receipt/return → Receipts); internal transfers have no page yet, so they stay unclickable.
  const openPicking = (picking: SaleRelatedPickingType) => {
    const type = (picking.pickingType ?? '').toLowerCase()
    const slug = type === 'incoming' ? 'receipts' : type === 'outgoing' ? 'deliveries' : null

    if (!slug) return

    router.push(pathname.replace(/\/baogia\/[^/]+$/, `/${slug}/${picking.id}`))
  }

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
      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 0, mb: 1 }}>
        Hoá đơn bán hàng
      </Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Không tải được chứng từ liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.
        </Typography>
      ) : relatedInvoices.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Số hoá đơn</TableCell>
                {relatedInvoicesCols.isColumnVisible('invoiceDate') && <TableCell>Ngày hoá đơn</TableCell>}
                {relatedInvoicesCols.isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
                {relatedInvoicesCols.isColumnVisible('paymentState') && <TableCell>Thanh toán</TableCell>}
                {relatedInvoicesCols.isColumnVisible('amountTotal') && (
                  <TableCell align='right'>Tổng tiền</TableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'invoiceName', label: 'Số hoá đơn' }]}
                  options={[
                    { key: 'invoiceDate', label: 'Ngày hoá đơn' },
                    { key: 'state', label: 'Trạng thái' },
                    { key: 'paymentState', label: 'Thanh toán' },
                    { key: 'amountTotal', label: 'Tổng tiền' }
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
                  title='Mở chi tiết bút toán của hoá đơn bán này'
                  onClick={() => openJournalEntry(invoice.id)}
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>
                    {invoice.name && invoice.name !== '/' ? invoice.name : '(Chứng từ nháp)'}
                  </TableCell>
                  {relatedInvoicesCols.isColumnVisible('invoiceDate') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(invoice.invoiceDate)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('state') && (
                    <TableCell align='center'>{billStateLabel(invoice.state)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('paymentState') && (
                    <TableCell>{billPaymentStateLabel(invoice.paymentState)}</TableCell>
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
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Chưa có hoá đơn bán hàng nào.
        </Typography>
      )}

      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>
        Phiếu giao hàng
      </Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Không tải được chứng từ liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.
        </Typography>
      ) : relatedDeliveries.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Số phiếu</TableCell>
                {relatedDeliveriesCols.isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
                {relatedDeliveriesCols.isColumnVisible('scheduledDate') && <TableCell>Ngày dự kiến</TableCell>}
                {relatedDeliveriesCols.isColumnVisible('doneDate') && <TableCell>Ngày giao thực tế</TableCell>}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'pickingName', label: 'Số phiếu' }]}
                  options={[
                    { key: 'state', label: 'Trạng thái' },
                    { key: 'scheduledDate', label: 'Ngày dự kiến' },
                    { key: 'doneDate', label: 'Ngày giao thực tế' }
                  ]}
                  isColumnVisible={relatedDeliveriesCols.isColumnVisible}
                  onToggleColumnVisible={relatedDeliveriesCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {relatedDeliveries.map(picking => {
                const pickingType = (picking.pickingType ?? '').toLowerCase()
                const pickingSlug = pickingType === 'incoming' ? 'receipts' : pickingType === 'outgoing' ? 'deliveries' : null

                return (
                  <TableRow
                    key={picking.id}
                    hover={Boolean(pickingSlug)}
                    title={pickingSlug ? 'Mở chi tiết phiếu kho này' : undefined}
                    onClick={pickingSlug ? () => openPicking(picking) : undefined}
                    sx={{ cursor: pickingSlug ? 'pointer' : 'default' }}
                  >
                    <TableCell sx={{ fontWeight: 500 }}>{picking.name ?? '—'}</TableCell>
                    {relatedDeliveriesCols.isColumnVisible('state') && (
                      <TableCell align='center'>{pickingStateLabel(picking.state)}</TableCell>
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
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Chưa có phiếu giao hàng nào.
        </Typography>
      )}
    </Box>
  )

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? 'Tạo mới báo giá' : 'Lưu thay đổi'

  const showSend = !isCreate && normalizedState === 'draft'
  const showConfirm = !isCreate && (normalizedState === 'draft' || normalizedState === 'sent')

  const showCreateInvoice =
    !isCreate &&
    normalizedState === 'sale' &&
    (record?.invoiceStatus ?? '').toLowerCase() === 'to invoice'

  const showCancel =
    !isCreate &&
    (normalizedState === 'draft' || normalizedState === 'sent' || normalizedState === 'sale')

  const showBackToDraft = !isCreate && normalizedState === 'cancel'
  const showDelete = !isCreate && (normalizedState === 'draft' || normalizedState === 'cancel')

  const actionButton = (tooltip: string, icon: ReactNode, onClick: () => void, disabled: boolean = busy) => (
    <Tooltip title={tooltip}>
      <span>
        <IconButton
          size='small'
          onClick={onClick}
          disabled={disabled}
          aria-label={tooltip}
          sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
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
          <Tooltip title='Quay lại danh sách'>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label='Quay lại danh sách'
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {isCreate ? 'Tạo mới báo giá' : record?.name ?? `Báo giá #${saleOrderId ?? ''}`}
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
            {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng wordmark với tiêu đề trang. */}
            {/* EN: Toggle for this page's own right history panel at the top-right, on the wordmark row with the page title. */}
            <UserHistoryToggleButton />
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {editable &&
              actionButton(
                saveLabel,
                saving ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-device-floppy' />,
                handleSave,
                saving || acting
              )}
            {showSend &&
              actionButton('Gửi báo giá', <i className='tabler-send' />, () =>
                void runAction('send', 'Đã gửi báo giá cho khách hàng.')
              )}
            {showConfirm &&
              actionButton('Xác nhận đơn hàng', <i className='tabler-check' />, () =>
                void runAction('confirm', 'Đã xác nhận đơn bán hàng.')
              )}
            {showCreateInvoice &&
              actionButton('Tạo hoá đơn bán hàng', <i className='tabler-file-invoice' />, () =>
                void handleCreateInvoice()
              )}
            {showCancel && actionButton('Hủy báo giá', <i className='tabler-ban' />, () => setDialogAction('cancel'))}
            {showBackToDraft &&
              actionButton('Đặt lại báo giá', <i className='tabler-arrow-back-up' />, () =>
                void runAction('draft', 'Đã đặt lại báo giá thành nháp.')
              )}
            {showDelete && actionButton('Xóa báo giá', <i className='tabler-trash' />, () => setDialogAction('delete'))}
            {acting && <CircularProgress size={36} />}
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
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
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
            defaultValue='lines'
            tabs={[
              { value: 'lines', label: 'Chi tiết đơn hàng', icon: 'tabler-list-details', content: linesTabContent },
              { value: 'other', label: 'Thông tin khác', icon: 'tabler-info-circle', content: otherTabContent },

              // VI: Tab Chứng từ liên quan chỉ hiện với báo giá đã lưu (bản nháp mới tạo chưa có chứng từ liên quan).
              // EN: The Related Documents tab only shows for saved quotations (a fresh draft has none yet).
              ...(isCreate
                ? []
                : [
                    {
                      value: 'related',
                      label: `Chứng từ liên quan${relatedInvoices.length + relatedDeliveries.length > 0 ? ` (${relatedInvoices.length + relatedDeliveries.length})` : ''}`,
                      icon: 'tabler-link',
                      content: relatedTabContent
                    }
                  ])
            ]}
          />
        </Box>
      </Box>

      <Dialog open={dialogAction !== null} onClose={() => !busy && setDialogAction(null)}>
        <DialogTitle>{dialogAction === 'delete' ? 'Xóa báo giá' : 'Hủy báo giá'}</DialogTitle>
        <DialogContent>
          <Typography>
            {dialogAction === 'delete'
              ? `Bạn có chắc muốn xóa hẳn ${record?.name ?? 'báo giá này'}? Thao tác này không thể hoàn tác.`
              : `Bạn có chắc muốn hủy ${record?.name ?? 'báo giá này'}? Báo giá đã hủy có thể đặt lại nháp hoặc xóa hẳn.`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDialogAction(null)} disabled={busy}>
            Không
          </Button>
          <Button
            variant='contained'
            color='error'
            disabled={busy}
            onClick={async () => {
              if (dialogAction === 'delete') {
                await handleDelete()
              } else {
                await runAction('cancel', 'Đã hủy báo giá.')
                setDialogAction(null)
              }
            }}
          >
            {busy ? 'Đang xử lý…' : dialogAction === 'delete' ? 'Xóa' : 'Hủy đơn'}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default BaoGiaDetail
