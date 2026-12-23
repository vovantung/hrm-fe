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

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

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
  state?: string | null
  analyticDistribution?: string | null
}

// VI: Hoá đơn mua liên quan tới đơn (tab Chứng từ liên quan) — một dòng tóm tắt account_move in_invoice.
// EN: A vendor bill related to the order (Related Documents tab) — a summary row of an in_invoice move.
type PurchaseRelatedBillType = {
  id: number
  name?: string | null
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
const PURCHASE_ORDER_STATUS_STEPS = [
  { key: 'draft', label: 'RFQ' },
  { key: 'sent', label: 'Đã gửi' },
  { key: 'to approve', label: 'Cần phê duyệt' },
  { key: 'purchase', label: 'Đã xác nhận' },
  { key: 'cancel', label: 'Đã hủy' }
]

// VI: Wordmark trạng thái đơn mua theo mẫu phiếu lương/bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Purchase-order status wordmark following the payslip/journal mẫu: tight arrow segments, active segment
//     strongest light primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via
//     clip-path, Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const PurchaseOrderStatusBar = ({ state }: { state?: string | null }) => {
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
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label='Trạng thái yêu cầu báo giá'>
      {PURCHASE_ORDER_STATUS_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === PURCHASE_ORDER_STATUS_STEPS.length - 1 ? clipPaths[2] : clipPaths[1]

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
const purchaseInvoiceStatusLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'no':
      return 'Không có gì để thanh toán'
    case 'to invoice':
      return 'Chờ hoá đơn'
    case 'invoiced':
      return 'Đã thanh toán hết'
    default:
      return value ?? '—'
  }
}

const purchaseReceiptStatusLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'pending':
      return 'Chưa nhận hàng'
    case 'partial':
      return 'Đã nhận một phần'
    case 'full':
      return 'Đã nhận đủ'
    default:
      return value ?? '—'
  }
}

// VI: Nhãn trạng thái hoá đơn mua/phiếu nhập ở tab Chứng từ liên quan (BE trả enum name DRAFT/POSTED/CANCEL,
//     NOT_PAID/PAID… và trạng thái phiếu kho của Odoo — chuẩn hoá hoa/thường).
// EN: Vendor-bill/receipt status labels on the Related Documents tab (the BE returns DRAFT/POSTED/CANCEL,
//     NOT_PAID/PAID… enum names and Odoo picking states — case-normalised).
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

  // VI: Sửa được khi tạo mới hoặc đơn ở nháp/đã gửi (form Odoo khóa dòng từ "Cần phê duyệt" trở đi).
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
      throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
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
          throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`)
        }

        applyRecord(json.data as PurchaseOrderDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message : 'Không tải được yêu cầu báo giá')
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

  const removeLine = (key: string) => {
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
        isCreate ? `${erpUrl}/acc/purchase-orders/create` : `${erpUrl}/acc/purchase-orders/${orderNumericId}`,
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

      const data = json.data as PurchaseOrderDetailType

      if (isCreate && data?.id != null) {
        applyRecord(data)
        router.replace(`${pathname.replace(/\/create$/, '')}/${data.id}`)
      } else if (data) {
        applyRecord(data)
        setSuccess('Đã lưu yêu cầu báo giá.')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Lưu yêu cầu báo giá thất bại')
    } finally {
      setSaving(false)
    }
  }

  // VI: Chạy một nút trạng thái (gửi/xác nhận/phê duyệt/yêu cầu phê duyệt/đặt lại nháp) rồi tải lại bản ghi.
  // EN: Run a state button (send/confirm/approve/request approval/back to draft) then reload the record.
  const runAction = async (action: string, successMessage: string) => {
    if (orderNumericId == null) return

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

  // VI: Tạo hoá đơn mua (vendor bill) từ đơn đã xác nhận rồi mở thẳng bút toán đó ở trang Bút toán.
  // EN: Creates the vendor bill from the confirmed order and opens that entry right on the Journal page.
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
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const billId = json?.data?.id

      if (billId != null) {
        router.push(`${localePrefix}/accounting/entries/${billId}`)
      } else {
        await loadDetail(orderNumericId)
        setSuccess('Đã tạo hoá đơn mua từ yêu cầu báo giá này.')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Tạo hoá đơn mua thất bại')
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
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setDialogAction(null)
      goBackToList()
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Xóa yêu cầu báo giá thất bại')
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
    { label: 'Thuế:', value: editable ? '—' : formatMoney(record?.amountTax) },
    { label: 'Tổng cộng', value: editable ? '—' : formatMoney(record?.amountTotal), bold: true }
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
        <Grid item xs={12} sm={6} md={4}>
          <FormControl fullWidth size='small'>
            <InputLabel>Nhà cung cấp *</InputLabel>
            <Select
              label='Nhà cung cấp *'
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
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField label='Tiền tệ' value={record?.currencyName ?? '—'} />
        </Grid>
      </Grid>

      <TableContainer sx={{ overflowX: 'auto', mt: 3 }}>
        <Table size='small' sx={linesTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ minWidth: 220 }}>Sản phẩm</TableCell>
              {productLinesCols.isColumnVisible('datePlanned') && <TableCell>Ngày giao dự kiến</TableCell>}
              {productLinesCols.isColumnVisible('quantity') && (
                <TableCell align='right'>Số lượng</TableCell>
              )}
              {productLinesCols.isColumnVisible('uomName') && <TableCell>Đơn vị</TableCell>}
              {productLinesCols.isColumnVisible('qtyReceived') && (
                <TableCell align='right'>Đã nhận</TableCell>
              )}
              {productLinesCols.isColumnVisible('qtyInvoiced') && (
                <TableCell align='right'>Đã lập hoá đơn</TableCell>
              )}
              {productLinesCols.isColumnVisible('priceUnit') && (
                <TableCell align='right'>Đơn giá</TableCell>
              )}
              {productLinesCols.isColumnVisible('taxNames') && (
                <TableCell sx={{ minWidth: 170 }}>Thuế</TableCell>
              )}
              {productLinesCols.isColumnVisible('priceSubtotal') && (
                <TableCell align='right'>Thành tiền</TableCell>
              )}
              {editable && <TableCell align='center' sx={{ width: 48 }} />}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'productName', label: 'Sản phẩm' }]}
                options={[
                  { key: 'datePlanned', label: 'Ngày giao dự kiến' },
                  { key: 'quantity', label: 'Số lượng' },
                  { key: 'uomName', label: 'Đơn vị' },
                  { key: 'qtyReceived', label: 'Đã nhận' },
                  { key: 'qtyInvoiced', label: 'Đã lập hoá đơn' },
                  { key: 'priceUnit', label: 'Đơn giá' },
                  { key: 'taxNames', label: 'Thuế' },
                  { key: 'priceSubtotal', label: 'Thành tiền' }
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
                    line.productName || line.name || '—'
                  )}
                </TableCell>
                {productLinesCols.isColumnVisible('datePlanned') && (
                  <TableCell>
                    {editable ? (
                      <TextField
                        size='small'
                        type='date'
                        value={line.datePlanned}
                        disabled={busy}
                        InputLabelProps={{ shrink: true }}
                        onChange={event => updateLine(line.key, { datePlanned: event.target.value })}
                      />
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

                  // VI: Tô cam ô đã lập hoá đơn khi vượt đã nhận (cảnh báo bổ sung 2026-12-23, Odoo chỉ hiện
                  // số không tô) — hoá đơn mua không tăng tồn kho nên cần nhập thêm qua phiếu nhập kho.
                  // EN: Highlight invoiced beyond received in warning colour (added 2026-12-23; Odoo shows
                  // plain figures) — vendor bills never move stock, so receive more via a receipt picking.
                  <TableCell align='right'>
                    {Number(line.qtyInvoiced) > Number(line.qtyReceived) ? (
                      <Typography
                        component='span'
                        title='Đã lập hoá đơn vượt đã nhận — kiểm tra phiếu nhập kho'
                        sx={{ color: 'warning.main', fontWeight: 600 }}
                      >
                        {formatMoney(line.qtyInvoiced)}
                      </Typography>
                    ) : (
                      formatMoney(line.qtyInvoiced)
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
        <ReadOnlyField label='Ngày phê duyệt' value={formatDate(record?.dateApprove)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Trạng thái hoá đơn' value={purchaseInvoiceStatusLabel(record?.invoiceStatus)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Trạng thái nhận hàng' value={purchaseReceiptStatusLabel(record?.receiptStatus)} />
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
  //     giao/trả → Giao hàng); chuyển nội bộ chưa có trang nên không bấm được.
  // EN: Opens a related picking on the detail page of its own type (receipt → Receipts, delivery/return →
  //     Deliveries); internal transfers have no page yet, so they stay unclickable.
  const openPicking = (picking: PurchaseRelatedPickingType) => {
    const type = (picking.pickingType ?? '').toLowerCase()
    const slug = type === 'incoming' ? 'receipts' : type === 'outgoing' ? 'deliveries' : null

    if (!slug) return

    router.push(pathname.replace(/\/yeucaubaogia\/[^/]+$/, `/${slug}/${picking.id}`))
  }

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
      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 0, mb: 1 }}>
        Hoá đơn mua hàng
      </Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Không tải được chứng từ liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.
        </Typography>
      ) : relatedBills.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Số hoá đơn</TableCell>
                {relatedBillsCols.isColumnVisible('invoiceDate') && <TableCell>Ngày hoá đơn</TableCell>}
                {relatedBillsCols.isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
                {relatedBillsCols.isColumnVisible('paymentState') && <TableCell>Thanh toán</TableCell>}
                {relatedBillsCols.isColumnVisible('amountTotal') && (
                  <TableCell align='right'>Tổng tiền</TableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'billName', label: 'Số hoá đơn' }]}
                  options={[
                    { key: 'invoiceDate', label: 'Ngày hoá đơn' },
                    { key: 'state', label: 'Trạng thái' },
                    { key: 'paymentState', label: 'Thanh toán' },
                    { key: 'amountTotal', label: 'Tổng tiền' }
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
                  title='Mở chi tiết bút toán của hoá đơn mua này'
                  onClick={() => openJournalEntry(bill.id)}
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>{bill.name && bill.name !== '/' ? bill.name : '(Chứng từ nháp)'}</TableCell>
                  {relatedBillsCols.isColumnVisible('invoiceDate') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(bill.invoiceDate)}</TableCell>
                  )}
                  {relatedBillsCols.isColumnVisible('state') && (
                    <TableCell align='center'>{billStateLabel(bill.state)}</TableCell>
                  )}
                  {relatedBillsCols.isColumnVisible('paymentState') && (
                    <TableCell>{billPaymentStateLabel(bill.paymentState)}</TableCell>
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
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Chưa có hoá đơn mua hàng nào.
        </Typography>
      )}

      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>
        Phiếu nhập kho
      </Typography>
      {relatedMissing ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Không tải được chứng từ liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.
        </Typography>
      ) : relatedReceipts.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Số phiếu</TableCell>
                {relatedReceiptsCols.isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
                {relatedReceiptsCols.isColumnVisible('scheduledDate') && <TableCell>Ngày dự kiến</TableCell>}
                {relatedReceiptsCols.isColumnVisible('doneDate') && <TableCell>Ngày nhập thực tế</TableCell>}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'pickingName', label: 'Số phiếu' }]}
                  options={[
                    { key: 'state', label: 'Trạng thái' },
                    { key: 'scheduledDate', label: 'Ngày dự kiến' },
                    { key: 'doneDate', label: 'Ngày nhập thực tế' }
                  ]}
                  isColumnVisible={relatedReceiptsCols.isColumnVisible}
                  onToggleColumnVisible={relatedReceiptsCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {relatedReceipts.map(picking => {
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
                    {relatedReceiptsCols.isColumnVisible('state') && (
                      <TableCell align='center'>{pickingStateLabel(picking.state)}</TableCell>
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
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Chưa có phiếu nhập kho nào.
        </Typography>
      )}
    </Box>
  )

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? 'Tạo mới yêu cầu báo giá' : 'Lưu thay đổi'

  const showSend = !isCreate && normalizedState === 'draft'
  const showConfirm = !isCreate && (normalizedState === 'draft' || normalizedState === 'sent')
  const showRequestApproval = !isCreate && (normalizedState === 'draft' || normalizedState === 'sent')
  const showApprove = !isCreate && normalizedState === 'to approve'

  const showCreateBill =
    !isCreate &&
    (normalizedState === 'purchase' || normalizedState === 'done') &&
    (record?.invoiceStatus ?? '').toLowerCase() === 'to invoice'

  const showCancel =
    !isCreate &&
    (normalizedState === 'draft' ||
      normalizedState === 'sent' ||
      normalizedState === 'to approve' ||
      normalizedState === 'purchase')

  const showBackToDraft = !isCreate && normalizedState === 'cancel'
  const showDelete = !isCreate && normalizedState === 'cancel'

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
            {isCreate ? 'Tạo mới yêu cầu báo giá' : record?.name ?? `Yêu cầu báo giá #${purchaseOrderId ?? ''}`}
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
              actionButton('Gửi RFQ', <i className='tabler-send' />, () =>
                void runAction('send', 'Đã gửi RFQ cho nhà cung cấp.')
              )}
            {showRequestApproval &&
              actionButton('Yêu cầu phê duyệt', <i className='tabler-clock' />, () =>
                void runAction('request-approval', 'Đã gửi yêu cầu phê duyệt đơn mua.')
              )}
            {showApprove &&
              actionButton('Phê duyệt đơn hàng', <i className='tabler-user-check' />, () =>
                void runAction('approve', 'Đã phê duyệt và xác nhận đơn mua.')
              )}
            {showConfirm &&
              actionButton('Xác nhận đơn hàng', <i className='tabler-check' />, () =>
                void runAction('confirm', 'Đã xác nhận đơn mua hàng.')
              )}
            {showCreateBill &&
              actionButton('Tạo hoá đơn mua', <i className='tabler-file-invoice' />, () => void handleCreateBill())}
            {showCancel &&
              actionButton('Hủy yêu cầu báo giá', <i className='tabler-ban' />, () => setDialogAction('cancel'))}
            {showBackToDraft &&
              actionButton('Đặt lại nháp', <i className='tabler-arrow-back-up' />, () =>
                void runAction('draft', 'Đã đặt lại yêu cầu báo giá thành nháp.')
              )}
            {showDelete &&
              actionButton('Xóa yêu cầu báo giá', <i className='tabler-trash' />, () => setDialogAction('delete'))}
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
            defaultValue='products'
            tabs={[
              { value: 'products', label: 'Sản phẩm', icon: 'tabler-package', content: productsTabContent },
              { value: 'other', label: 'Thông tin khác', icon: 'tabler-info-circle', content: otherTabContent },

              // VI: Tab Chứng từ liên quan chỉ hiện với đơn đã lưu (bản nháp mới tạo chưa có chứng từ liên quan).
              // EN: The Related Documents tab only shows for saved orders (a fresh draft has none yet).
              ...(isCreate
                ? []
                : [
                    {
                      value: 'related',
                      label: `Chứng từ liên quan${relatedBills.length + relatedReceipts.length > 0 ? ` (${relatedBills.length + relatedReceipts.length})` : ''}`,
                      icon: 'tabler-link',
                      content: relatedTabContent
                    }
                  ])
            ]}
          />
        </Box>
      </Box>

      <Dialog open={dialogAction !== null} onClose={() => !busy && setDialogAction(null)}>
        <DialogTitle>{dialogAction === 'delete' ? 'Xóa yêu cầu báo giá' : 'Hủy yêu cầu báo giá'}</DialogTitle>
        <DialogContent>
          <Typography>
            {dialogAction === 'delete'
              ? `Bạn có chắc muốn xóa hẳn ${record?.name ?? 'yêu cầu báo giá này'}? Thao tác này không thể hoàn tác.`
              : `Bạn có chắc muốn hủy ${record?.name ?? 'yêu cầu báo giá này'}? Đơn đã hủy có thể đặt lại nháp hoặc xóa hẳn.`}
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
                await runAction('cancel', 'Đã hủy yêu cầu báo giá.')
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

export default YeuCauBaoGiaDetail
