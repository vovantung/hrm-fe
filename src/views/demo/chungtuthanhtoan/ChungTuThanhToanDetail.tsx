'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'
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

// VI: Phiếu lương liên quan tới chứng từ thanh toán lương (bảng ở tab Thông tin chung) — phiếu gắn với bút toán
//     lương là chứng từ đối tác đã đối soát thật qua partial của bút toán thanh toán (BE tách riêng khỏi bảng
//     hoá đơn vì phiếu lương và bút toán lương là hai chứng từ khác nhau; bấm dòng mở chi tiết Phiếu lương).
// EN: A payslip related to a payroll payment (table on the General tab) — the payslip attached to the payroll
//     entry that is the payment entry's really-reconciled counterpart (the BE splits it out of the invoices
//     table because a payslip and its payroll entry are two different documents; clicking a row opens the
//     payslip detail).
type RelatedPayslipType = {
  payslipId?: number | null
  name?: string | null
  employeeId?: number | null
  employeeName?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  netWage?: number | string | null
  state?: string | null
  reconciledAmount?: number | string | null
}

// VI: Hoá đơn liên quan tới chứng từ thanh toán (bảng ở tab Thông tin chung) — một dòng tóm tắt account.move
//     đã đăng ký gắn với payment và/hoặc đã đối soát thật qua partial của bút toán thanh toán.
// EN: An invoice related to the payment (table on the General tab) — a summary row of an account.move either
//     registered against the payment and/or actually reconciled through partials on the payment entry.
type RelatedInvoiceType = {
  id: number
  name?: string | null
  moveType?: string | null
  invoiceDate?: string | null
  state?: string | null
  paymentState?: string | null
  amountTotal?: number | string | null
  amountResidual?: number | string | null
  reconciledAmount?: number | string | null
}

// VI: Chi tiết chứng từ thanh toán (GET /api/payments/{id}) — header đầy đủ + hoá đơn liên quan (thanh toán
//     mua/bán hàng) hoặc phiếu lương liên quan (thanh toán lương, BE tách riêng) + bút toán thanh toán gắn kèm
//     (id/số/trạng thái) để FE liên kết về trang Bút toán.
// EN: Payment detail (GET /api/payments/{id}) — full header + related invoices (sale/purchase payments) or
//     related payslips (payroll payments, split out by the BE) + the linked journal entry (id/number/state)
//     for linking to the Journal page.
type PaymentDetailType = {
  id: number
  name?: string | null
  state?: string | null
  amount?: number | string | null
  partnerId?: number | null
  partnerName?: string | null
  journalId?: number | null
  journalName?: string | null
  paymentDate?: string | null
  paymentType?: string | null
  partnerType?: string | null
  memo?: string | null
  currencyName?: string | null
  journalEntryId?: number | null
  journalEntryName?: string | null
  journalEntryState?: string | null
  relatedInvoices?: RelatedInvoiceType[] | null
  relatedPayslips?: RelatedPayslipType[] | null

  // VI: Thông tin đối soát suy tại thời điểm đọc ở BE (2026-12-21): tổng đã đối soát còn sống, cờ đã-gỡ
  //     đối soát (hiện banner cảnh báo) và cờ xoá được (hiện nút Xoá ở header). BE cũ chưa restart không
  //     trả các trường này — banner/nút tự ẩn.
  // EN: Reconciliation info derived at read time by the BE (2026-12-21): surviving reconciled total,
  //     unreconciled flag (drives the warning banner) and deletable flag (drives the header delete button).
  //     An older BE without a restart returns none of these — banner/button simply stay hidden.
  reconciledAmount?: number | string | null
  unreconciled?: boolean | null
  deletable?: boolean | null
}

// VI: Hoá đơn đã ghi sổ còn nợ dùng làm ô chọn khi tạo chứng từ (GET /acc/journal-entries lọc posted +
//     in_invoice/out_invoice, phía FE chỉ giữ dòng còn nợ > 0).
// EN: A posted invoice still owing, used by the create form's picker (GET /acc/journal-entries filtered to
//     posted + in_invoice/out_invoice; the FE keeps only residual > 0 rows).
type InvoiceOptionType = {
  id: number
  name?: string | null
  moveType?: string | null
  partnerName?: string | null
  amountTotal?: number | string | null
  amountResidual?: number | string | null
}

type JournalOptionType = {
  id: number
  name?: string | null
  code?: string | null
  type?: string | null
}

// VI: Phiếu lương đã xác nhận còn phải trả dùng làm ô chọn khi tạo chứng từ thanh toán lương
//     (GET /hrm/hr/payslips/search lọc state=validated, phía FE chỉ giữ dòng còn phải trả > 0 theo
//     amountRemaining BE suy tại thời điểm đọc — cùng cơ chế trả một phần nhiều lần như hoá đơn).
// EN: A validated payslip still owing, used by the create form's picker for payroll payments
//     (GET /hrm/hr/payslips/search filtered to state=validated; the FE keeps only rows whose BE-derived
//     amountRemaining is > 0 — the same repeated-partial-payment mechanism as invoices).
type PayslipOptionType = {
  id: number
  name?: string | null
  employeeName?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  state?: string | null
  netWage?: number | string | null
  amountPaid?: number | string | null
  amountRemaining?: number | string | null
  paymentStatus?: string | null
}

// VI: Ánh xạ trạng thái chứng từ thanh toán sang chỉ số bước trên wordmark (Nháp → Đã ghi sổ → Đã hủy).
//     Trạng thái lạ trả -1: không đoạn nào sáng, header hiện chip trạng thái thay thế (như trang bút toán).
// EN: Map the payment state to a wordmark step index (Draft → Posted → Cancelled). Unknown states return -1:
//     no segment lit and the header falls back to a state chip (like the journal detail).
function paymentStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'posted':
      return 1
    case 'cancel':
      return 2
    default:
      return -1
  }
}

const PAYMENT_STATUS_STEPS = [
  { key: 'draft', label: 'Nháp' },
  { key: 'posted', label: 'Đã ghi sổ' },
  { key: 'cancel', label: 'Đã hủy' }
]

// VI: Wordmark trạng thái chứng từ thanh toán theo mẫu bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Payment status wordmark following the journal mẫu: tight arrow segments, active segment strongest light
//     primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via clip-path,
//     Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const PaymentStatusBar = ({ state }: { state?: string | null }) => {
  const theme = useTheme()
  const activeIndex = paymentStateStepIndex(state)
  const isLight = theme.palette.mode === 'light'

  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label='Trạng thái chứng từ thanh toán'>
      {PAYMENT_STATUS_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === PAYMENT_STATUS_STEPS.length - 1 ? clipPaths[2] : clipPaths[1]

        return (
          <Box
            key={step.key}
            sx={{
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

// VI: Nhãn trạng thái chứng từ thanh toán (BE trả tên enum DRAFT/POSTED/CANCEL, chuẩn hoá hoa/thường).
// EN: Payment state labels (the BE returns enum names DRAFT/POSTED/CANCEL, case-normalised).
const paymentStateLabel = (state?: string | null) => {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 'Nháp'
    case 'posted':
      return 'Đã ghi sổ'
    case 'cancel':
      return 'Đã hủy'
    default:
      return state ?? '—'
  }
}

// VI: Nhãn loại thanh toán (payment_type của Odoo: inbound thu tiền / outbound chi tiền).
// EN: Payment-type labels (Odoo payment_type: inbound receipts / outbound payments).
const paymentTypeLabel = (paymentType?: string | null) => {
  switch ((paymentType ?? '').toLowerCase()) {
    case 'inbound':
      return 'Thu tiền'
    case 'outbound':
      return 'Chi tiền'
    default:
      return paymentType ?? '—'
  }
}

// VI: Nhãn loại đối tác (partner_type của Odoo).
// EN: Partner-type labels (Odoo partner_type).
const partnerTypeLabel = (partnerType?: string | null) => {
  switch ((partnerType ?? '').toLowerCase()) {
    case 'customer':
      return 'Khách hàng'
    case 'supplier':
      return 'Nhà cung cấp'
    default:
      return partnerType ?? '—'
  }
}

// VI: Nhãn loại chứng từ hoá đơn cho bảng liên quan (move_type của account.move).
// EN: Invoice move-type labels for the related table (account.move move_type).
const invoiceMoveTypeLabel = (moveType?: string | null) => {
  switch ((moveType ?? '').toLowerCase()) {
    case 'out_invoice':
      return 'Hoá đơn bán hàng'
    case 'in_invoice':
      return 'Hoá đơn mua hàng'
    case 'out_refund':
      return 'Hoá đơn bán trả lại'
    case 'in_refund':
      return 'Hoá đơn mua trả lại'
    default:
      return moveType ?? '—'
  }
}

// VI: Nhãn trạng thái bút toán của hoá đơn liên quan (BE trả value draft/posted/cancel ở DTO này).
// EN: Related-invoice journal-state labels (this DTO carries draft/posted/cancel values).
const invoiceStateLabel = (state?: string | null) => {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 'Nháp'
    case 'posted':
      return 'Đã ghi sổ'
    case 'cancel':
      return 'Đã hủy'
    default:
      return state ?? '—'
  }
}

// VI: Nhãn trạng thái thanh toán của hoá đơn liên quan (payment_state của Odoo, chuẩn hoá hoa/thường).
// EN: Related-invoice payment-state labels (Odoo payment_state, case-normalised).
const invoicePaymentStateLabel = (value?: string | null) => {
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

// VI: Loại thanh toán suy từ loại hoá đơn khi tạo mới (vendor/refund-out = chi tiền; còn lại thu tiền) —
//     cùng quy tắc isOutboundPayment phía BE để hiển thị nhãn trước khi lưu.
// EN: The payment type derived from the chosen invoice's move type while creating (vendor/out-refund = money
//     out; otherwise money in) — the same rule as the BE's isOutboundPayment, shown before saving.
const derivedPaymentTypeLabel = (moveType?: string | null) => {
  const normalized = (moveType ?? '').toLowerCase()

  return normalized === 'in_invoice' || normalized === 'out_refund' ? 'Chi tiền' : 'Thu tiền'
}

// VI: Định dạng ngày ISO của BE sang dd/mm/yyyy (BE trả LocalDate dạng ISO cho các mốc ngày chứng từ).
// EN: Formats the BE ISO date to dd/mm/yyyy (the BE returns LocalDate ISO values for document dates).
const formatDate = (value?: string | null) => {
  if (!value) return '—'

  const parts = String(value).slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : String(value)
}

const todayInputValue = () => {
  const now = new Date()

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// VI: Định dạng số tiền vi-VN không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats money in vi-VN without trailing decimals (the BE returns BigDecimal as numbers).
const formatMoney = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount) ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount) : '—'
}

// VI: Trường chỉ đọc dạng ô nhập bị vô hiệu (như ReadOnlyField của các trang chi tiết khác) nhưng giữ màu chữ
//     gần như trường thường để dễ đọc giá trị đã lưu.
// EN: Read-only field shaped like a disabled input (like the other detail pages' ReadOnlyField) while keeping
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

// VI: Chi tiết chứng từ thanh toán (mirror form account.payment của Odoo) theo sườn trang chi tiết bút toán:
//     header quay lại + số chứng từ bên trái; cột phải gồm wordmark trạng thái ở trên và hàng nút hành động theo
//     trạng thái ngay bên dưới (Lưu nháp/Xác nhận thanh toán khi tạo mới; Ghi sổ/Hủy khi nháp ở chi tiết); tab
//     Thông tin chung gồm lưới header (đối tác, loại thanh toán, sổ nhật ký, ngày, số tiền) + ô chọn hoá đơn khi
//     tạo mới, bảng Hoá đơn liên quan (thanh toán mua/bán hàng; bấm dòng mở trang Bút toán của hoá đơn) hoặc —
//     với thanh toán lương — bảng Phiếu lương liên quan (bấm dòng mở chi tiết Phiếu lương, vì phiếu và bút toán
//     lương là hai chứng từ khác nhau), rồi khối Bút toán thanh toán gắn kèm (số bút toán bấm mở trang Bút toán);
//     tab Thông tin khác gồm loại đối tác/tiền tệ/ghi chú chỉ đọc.
// EN: Payment detail (mirrors Odoo's account.payment form) on the journal-detail skeleton: back button + payment
//     number on the left; right column with the status wordmark on top and the state-driven action row directly
//     below (Save draft/Register payment while creating; Post/Cancel on a draft detail); the General tab holds the
//     header grid (partner, payment type, journal, date, amount) + the invoice picker while creating, the Related
//     Invoices table (sale/purchase payments; row click opens the invoice's Journal page) or — for payroll
//     payments — the Related Payslips table (row click opens the payslip detail, since a payslip and its payroll
//     entry are two different documents), then the linked journal-entry block (its number opens the Journal
//     page); the Other Information tab holds read-only partner type/currency/memo.
const ChungTuThanhToanDetail = ({ paymentId }: { paymentId?: string }) => {
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Tiền tố ngôn ngữ từ pathname hiện tại để dựng path tuyệt đối khi nhảy nhóm menu (bút toán ở /accounting/*).
  // EN: The locale prefix from the current pathname to build absolute paths across menu groups (journal entries live under /accounting/*).
  const localePrefix = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`

  const isCreate = !paymentId
  const paymentNumericId = paymentId ? Number(paymentId) : null

  const [record, setRecord] = useState<PaymentDetailType | null>(null)

  // VI: Cờ chẩn đoán khi DTO chi tiết không kèm relatedInvoices/relatedPayslips (BE đang chạy bản cũ chưa
  //     restart) — hiện thông báo rõ trong khối liên quan thay vì nói trống chung chung.
  // EN: Diagnostic flag when the detail DTO carries no relatedInvoices/relatedPayslips (the BE is still
  //     running the pre-restart build) — shows a clear notice in the related block instead of a generic
  //     empty message.
  const [relatedMissing, setRelatedMissing] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(!isCreate)
  const [saving, setSaving] = useState<boolean>(false)
  const [acting, setActing] = useState<boolean>(false)
  const [saveError, setSaveError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')
  const [cancelDialogOpen, setCancelDialogOpen] = useState<boolean>(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)

  // VI: Cột hiển thị của bảng Hoá đơn liên quan (Số hoá đơn luôn hiện; cột mở chi tiết cuối dòng không vào picker).
  // EN: Visible columns of the Related Invoices table (invoice number always shown; the trailing open-detail
  //     icon column is not part of the picker).
  const relatedInvoicesCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng Phiếu lương liên quan ở thanh toán lương (Số phiếu lương luôn hiện; cột mở chi
  //     tiết cuối dòng không vào picker) — cùng cơ chế với bảng hoá đơn ở trên.
  // EN: Visible columns of the Related Payslips table on payroll payments (payslip number always shown; the
  //     trailing open-detail icon column is not part of the picker) — same mechanism as the invoices table.
  const relatedPayslipsCols = useColumnVisibility()

  // VI: State của form tạo mới (chi tiết đã lưu chỉ đọc các trường này từ DTO): hoá đơn chọn, sổ nhật ký, ngày, số tiền.
  // EN: Create-form state (a saved detail reads these from the DTO instead): chosen invoice, journal, date, amount.
  const [invoiceId, setInvoiceId] = useState<string>('')
  const [journalId, setJournalId] = useState<string>('')
  const [paymentDate, setPaymentDate] = useState<string>(todayInputValue())
  const [amount, setAmount] = useState<string>('')

  // VI: Loại chứng từ đích ở form tạo mới (2026-12-21): 'invoice' thanh toán hoá đơn như cũ,
  //     'payslip' thanh toán lương từ một phiếu còn phải trả (trả một phần nhiều lần; trạng thái thanh
  //     toán của phiếu hiển thị ở trang Phiếu lương). Vào từ chi tiết phiếu với ?payslipId= thì tự chuyển
  //     sang 'payslip' và chọn sẵn phiếu đó (đọc window.location trong effect để khỏi cần Suspense cho
  //     useSearchParams ở route này).
  // EN: The create form's target kind (2026-12-21): 'invoice' pays an invoice as before, 'payslip' pays
  //     salary from a payslip still owing (repeated partial payments; the payslip's payment status shows
  //     on the Payslip page). Arriving from the payslip detail with ?payslipId= flips to 'payslip' and
  //     pre-selects that payslip (read from window.location in an effect, avoiding a useSearchParams
  //     Suspense boundary on this route).
  const [createKind, setCreateKind] = useState<'invoice' | 'payslip'>('invoice')
  const [payslipId, setPayslipId] = useState<string>('')
  const payslipPreselectAppliedRef = useRef<boolean>(false)

  // VI: Chọn sẵn hoá đơn khi vào từ nút Thanh toán trên chi tiết INV/BILL (?invoiceId=, từ 2026-12-22):
  //     cùng cơ chế một lần như payslipId ở trên — chỉ áp khi hoá đơn còn nợ nằm trong danh sách chọn.
  // EN: Pre-selects the invoice when arriving from the Pay button on an INV/BILL detail (?invoiceId=,
  //     since 2026-12-22): the same one-shot mechanism as payslipId above — applied only when the
  //     invoice still owing is in the picker list.
  const invoicePreselectAppliedRef = useRef<boolean>(false)

  const [invoiceOptions, setInvoiceOptions] = useState<InvoiceOptionType[]>([])
  const [payslipOptions, setPayslipOptions] = useState<PayslipOptionType[]>([])
  const [journalOptions, setJournalOptions] = useState<JournalOptionType[]>([])

  const busy = saving || acting
  const normalizedState = (record?.state ?? '').toLowerCase()
  const isDraft = !isCreate && normalizedState === 'draft'

  // VI: Hoá đơn đang chọn ở form tạo mới (nguồn suy đối tác/loại thanh toán/số tiền mặc định).
  // EN: The invoice chosen in the create form (source of the derived partner/payment type/default amount).
  const selectedInvoice = invoiceOptions.find(option => String(option.id) === invoiceId) ?? null

  // VI: Phiếu lương đang chọn ở form tạo mới thanh toán lương (nguồn suy đối tác/số tiền mặc định=còn phải trả).
  // EN: The payslip chosen in the payroll create form (source of the derived partner/default amount=still payable).
  const selectedPayslip = payslipOptions.find(option => String(option.id) === payslipId) ?? null

  // VI: Tải toàn bộ hoá đơn đã ghi sổ còn nợ làm ô chọn (hai loại out_invoice/in_invoice, lặp trang 200/lần tới đủ
  //     total rồi chỉ giữ dòng còn nợ > 0) và sổ nhật ký ngân hàng/tiền mặt cho form tạo mới.
  // EN: Loads every posted invoice still owing as picker options (both in_invoice and out_invoice, paging 200 at a
  //     time until the total is covered, then keeping only residual > 0 rows) plus bank/cash journals for the form.
  useEffect(() => {
    if (!isCreate) return

    let cancelled = false

    void (async () => {
      try {
        const collected: InvoiceOptionType[] = []

        for (const moveType of ['out_invoice', 'in_invoice']) {
          let offset = 0

          // VI: Lặp trang journal search (limit 200) tới khi đủ total của từng loại hoá đơn.
          // EN: Page through the journal search (limit 200) until each move type's total is covered.
          for (;;) {
            const query = new URLSearchParams({
              state: 'posted',
              moveType,
              limit: '200',
              offset: String(offset)
            })

            const res = await fetch(`${erpUrl}/acc/journal-entries?${query.toString()}`, {
              method: 'GET',
              headers: { 'Content-Type': 'application/json' }
            })

            if (!res.ok) break

            const json = await res.json().catch(() => null)

            if (json?.success === false) break

            const items = (json?.data?.items ?? []) as InvoiceOptionType[]
            const total = Number(json?.data?.total ?? items.length)

            collected.push(...items.filter(item => Number(item.amountResidual ?? 0) > 0))
            offset += items.length

            if (items.length === 0 || offset >= total) break
          }
        }

        if (!cancelled) {
          setInvoiceOptions(collected)

          // VI: Vào từ chi tiết INV/BILL (?invoiceId=): chọn sẵn hoá đơn đó kèm số tiền mặc định bằng
          //     còn nợ — chỉ áp đúng một lần, mirror payslipId ở khối phiếu lương phía dưới.
          // EN: Arriving from an INV/BILL detail (?invoiceId=): pre-select that invoice with the default
          //     amount = still owing — applied exactly once, mirroring payslipId below.
          if (!invoicePreselectAppliedRef.current) {
            invoicePreselectAppliedRef.current = true
            const preselectId = new URLSearchParams(window.location.search).get('invoiceId')

            const preselected = preselectId
              ? collected.find(option => String(option.id) === preselectId)
              : undefined

            if (preselected) {
              setCreateKind('invoice')
              setInvoiceId(String(preselected.id))

              if (preselected.amountResidual != null) {
                setAmount(String(preselected.amountResidual))
              }
            }
          }
        }
      } catch {
        // VI: Lỗi nguồn phụ này không chặn trang — ô chọn hoá đơn trống và BE vẫn là chốt chặn cuối khi lưu.
        // EN: A failure here never blocks the page — the invoice picker stays empty and the BE remains the final gate on save.
      }

      try {
        // VI: Phiếu lương đã xác nhận còn phải trả cho ô chọn thanh toán lương: lặp trang qua
        //     payslips/search (PageResponse trần không envelope, limit 200) rồi giữ dòng
        //     amountRemaining > 0 — một phiếu trả một phần vẫn chọn lại được cho lần trả tiếp theo,
        //     phiếu đã trả trọn (remaining = 0) tự rời danh sách. BE cũ chưa restart không có
        //     amountRemaining thì ô chọn trống và BE vẫn là chốt chặn cuối khi lưu.
        // EN: Validated payslips still owing for the payroll picker: page through payslips/search (raw
        //     PageResponse without envelope, limit 200), keeping amountRemaining > 0 rows — a partly
        //     paid payslip stays selectable for the next installment, a fully paid one (remaining = 0)
        //     drops out. An older BE without amountRemaining leaves the picker empty; the BE remains
        //     the final gate on save regardless.
        const collectedPayslips: PayslipOptionType[] = []
        let payslipOffset = 0

        for (;;) {
          const query = new URLSearchParams({
            state: 'validated',
            limit: '200',
            offset: String(payslipOffset)
          })

          const res = await fetch(`${erpUrl}/hrm/hr/payslips/search?${query.toString()}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          if (!res.ok) break

          const json = await res.json().catch(() => null)

          if (json?.success === false) break

          const items = (json?.items ?? json?.data?.items ?? []) as PayslipOptionType[]
          const total = Number(json?.totalCount ?? json?.data?.totalCount ?? items.length)

          collectedPayslips.push(...items.filter(item => Number(item.amountRemaining ?? 0) > 0))
          payslipOffset += items.length

          if (items.length === 0 || payslipOffset >= total) break
        }

        if (!cancelled) {
          setPayslipOptions(collectedPayslips)

          // VI: Vào từ chi tiết phiếu lương (?payslipId=): tự chuyển sang chế độ thanh toán lương và
          //     chọn sẵn phiếu đó kèm số tiền mặc định bằng phần còn phải trả — chỉ áp đúng một lần.
          // EN: Arriving from the payslip detail (?payslipId=): flip to payroll mode and pre-select that
          //     payslip with the default amount = still payable — applied exactly once.
          if (!payslipPreselectAppliedRef.current) {
            payslipPreselectAppliedRef.current = true
            const preselectId = new URLSearchParams(window.location.search).get('payslipId')

            const preselected = preselectId
              ? collectedPayslips.find(option => String(option.id) === preselectId)
              : undefined

            if (preselected) {
              setCreateKind('payslip')
              setPayslipId(String(preselected.id))

              if (preselected.amountRemaining != null) {
                setAmount(String(preselected.amountRemaining))
              }
            }
          }
        }
      } catch {
        // VI: Lỗi nguồn phụ không chặn trang (như ô hoá đơn ở trên).
        // EN: A failure here never blocks the page (like the invoice picker above).
      }

      try {
        const res = await fetch(`${erpUrl}/api/config/journals?limit=500&offset=0`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        if (res.ok) {
          const json = await res.json().catch(() => null)
          const items = (json?.data?.items ?? []) as JournalOptionType[]

          // VI: Chỉ sổ ngân hàng/tiền mặt thanh toán được (BE cũng kiểm journal BANK/CASH khi tạo/ghi sổ).
          // EN: Only bank/cash journals can pay (the BE also enforces BANK/CASH journals on create/post).
          const paymentJournals = items.filter(journal => {
            const type = (journal.type ?? '').toLowerCase()

            return type === '' || type === 'bank' || type === 'cash'
          })

          if (!cancelled) {
            setJournalOptions(paymentJournals)

            if (paymentJournals.length > 0) {
              setJournalId(prev => prev || String(paymentJournals[0].id))
            }
          }
        }
      } catch {
        // VI: Như trên — dropdown sổ trống không chặn trang, lỗi BE hiện nguyên văn khi lưu.
        // EN: As above — an empty journal dropdown never blocks the page; BE errors surface verbatim on save.
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, isCreate])

  // VI: Đổ một chứng từ đã tải (hoặc vừa xử lý xong) vào state hiển thị.
  // EN: Pour a loaded (or just-acted-on) payment into the display state.
  const applyRecord = (data: PaymentDetailType) => {
    setRecord(data)
    setRelatedMissing(!Array.isArray(data.relatedInvoices) || !Array.isArray(data.relatedPayslips))
  }

  const loadDetail = async (id: number) => {
    const res = await fetch(`${erpUrl}/api/payments/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    const json = await res.json().catch(() => null)

    if (!res.ok || json?.success === false) {
      throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
    }

    applyRecord(json.data as PaymentDetailType)
  }

  useEffect(() => {
    if (isCreate || paymentNumericId == null || Number.isNaN(paymentNumericId)) return

    let cancelled = false

    void (async () => {
      setLoading(true)

      try {
        const res = await fetch(`${erpUrl}/api/payments/${paymentNumericId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const json = await res.json().catch(() => null)

        if (cancelled) return

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`)
        }

        applyRecord(json.data as PaymentDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message : 'Không tải được chứng từ thanh toán')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, paymentId])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  // VI: Mở một hoá đơn liên quan ở trang Bút toán — INV/BILL chính là chi tiết bút toán của hoá đơn đó
  //     (account.move dùng chung trang chi tiết Bút toán, cùng route /accounting/entries/{id}).
  // EN: Opens a related invoice on the Journal page — INV/BILL documents are exactly the journal detail
  //     (account.move documents share the journal detail page, same /accounting/entries/{id} route).
  const openJournalEntry = (entryId: number) => {
    router.push(`${localePrefix}/accounting/entries/${entryId}`)
  }

  // VI: Mở một phiếu lương liên quan ở trang Phiếu lương — phiếu lương và bút toán lương của nó là hai chứng từ
  //     khác nhau: dòng phiếu lương ở thanh toán lương phải mở chi tiết phiếu (/hr/payslips/{id}), không mở
  //     trang Bút toán của bút toán lương đối tác (đích đó chỉ đúng với INV/BILL ở bảng hoá đơn liên quan).
  // EN: Opens a related payslip on the Payslips page — a payslip and its payroll journal entry are two
  //     different documents: payslip rows on a payroll payment must open the payslip detail
  //     (/hr/payslips/{id}), not the counterpart payroll entry's Journal page (that target is only right for
  //     INV/BILL rows in the related-invoices table).
  const openPayslip = (payslipId: number) => {
    router.push(`${localePrefix}/hr/payslips/${payslipId}`)
  }

  // VI: Chọn hoá đơn trong form tạo mới: điền sẵn số tiền bằng đúng số còn nợ của hoá đơn đó (thanh toán trọn),
  //     người dùng sửa xuống nếu trả một phần — BE vẫn kiểm amount ≤ residual khi lưu.
  // EN: Picking an invoice in the create form pre-fills the amount with that invoice's exact residual (full
  //     payment); the user lowers it for partial payments — the BE still checks amount ≤ residual on save.
  const handleInvoiceChange = (nextInvoiceId: string) => {
    setInvoiceId(nextInvoiceId)

    const chosen = invoiceOptions.find(option => String(option.id) === nextInvoiceId)

    if (chosen?.amountResidual != null) {
      setAmount(String(chosen.amountResidual))
    }
  }

  // VI: Chọn phiếu lương trong form tạo mới thanh toán lương: điền sẵn số tiền bằng đúng phần còn
  //     phải trả của phiếu (trả trọn phần còn lại), người dùng sửa xuống nếu trả một phần — BE vẫn
  //     kiểm amount ≤ còn phải trả khi lưu.
  // EN: Picking a payslip in the payroll create form pre-fills the amount with that payslip's exact
  //     still-payable amount (settling the rest); the user lowers it for a partial payment — the BE
  //     still checks amount ≤ still payable on save.
  const handlePayslipChange = (nextPayslipId: string) => {
    setPayslipId(nextPayslipId)

    const chosen = payslipOptions.find(option => String(option.id) === nextPayslipId)

    if (chosen?.amountRemaining != null) {
      setAmount(String(chosen.amountRemaining))
    }
  }

  const validateForCreate = (): string | null => {
    if (createKind === 'payslip') {
      if (!payslipId) return 'Chưa chọn phiếu lương để thanh toán.'

      const parsedAmount = Number(amount)

      if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return 'Số tiền thanh toán phải lớn hơn 0.'

      if (selectedPayslip?.amountRemaining != null && parsedAmount > Number(selectedPayslip.amountRemaining)) {
        return `Số tiền thanh toán (${formatMoney(parsedAmount)}) vượt quá phần còn phải trả của phiếu lương (${formatMoney(selectedPayslip.amountRemaining)}).`
      }

      if (!journalId) return 'Chưa chọn sổ nhật ký thanh toán.'

      return null
    }

    if (!invoiceId) return 'Chưa chọn hoá đơn để thanh toán.'
    if (!journalId) return 'Chưa chọn sổ nhật ký thanh toán.'

    const parsedAmount = Number(amount)

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return 'Số tiền thanh toán phải lớn hơn 0.'

    if (selectedInvoice?.amountResidual != null && parsedAmount > Number(selectedInvoice.amountResidual)) {
      return `Số tiền thanh toán (${formatMoney(parsedAmount)}) vượt quá số còn nợ của hoá đơn (${formatMoney(selectedInvoice.amountResidual)}).`
    }

    return null
  }

  // VI: Tạo chứng từ thanh toán cho chứng từ đích đã chọn (hoá đơn hoặc phiếu lương): mode='draft' lưu
  //     nháp, mode='register' đăng ký + ghi sổ + đối soát một bước như nút Confirm của wizard Register
  //     Payment phía Odoo. Thành công chuyển sang trang chi tiết của chứng từ vừa tạo.
  // EN: Creates the payment for the chosen target (invoice or payslip): mode='draft' saves a draft,
  //     mode='register' registers + posts + reconciles in one step like Odoo's Register Payment wizard
  //     Confirm button. On success it moves to the new payment's detail page.
  const handleCreate = async (mode: 'draft' | 'register') => {
    const validationError = validateForCreate()

    if (validationError) {
      setSaveError(validationError)
      setSuccess('')

      return
    }

    setSaving(true)
    setSaveError('')
    setSuccess('')

    try {
      // VI: Đường thanh toán lương dùng endpoint payslip riêng (POST /api/payments/payslip[/register]):
      //     BE gắn chứng từ với phiếu, đối soát dòng 334* và chuyển phiếu sang paid khi trả trọn.
      // EN: The payroll route uses its own payslip endpoints (POST /api/payments/payslip[/register]):
      //     the BE links the document to the payslip, reconciles the 334* line and flips the payslip to
      //     paid once settled in full.
      const isPayslipKind = createKind === 'payslip'

      const res = await fetch(
        `${erpUrl}/api/payments${isPayslipKind ? '/payslip' : ''}${mode === 'register' ? '/register' : ''}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...(isPayslipKind ? { payslipId: Number(payslipId) } : { invoiceId: Number(invoiceId) }),
            amount: Number(amount),
            journalId: Number(journalId),
            paymentDate: paymentDate || null
          })
        }
      )

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const newId = json?.data?.id

      if (newId != null) {
        router.replace(`${pathname.replace(/\/create$/, '')}/${newId}`)
      } else {
        setSuccess(mode === 'register' ? 'Đã đăng ký thanh toán.' : 'Đã lưu nháp chứng từ thanh toán.')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Tạo chứng từ thanh toán thất bại')
    } finally {
      setSaving(false)
    }
  }

  // VI: Ghi sổ chứng từ nháp (BE sinh bút toán thanh toán Nợ/Có tiền mặt-ngân hàng với công nợ) rồi tải lại chi tiết.
  // EN: Posts a draft payment (the BE creates the cash/bank vs receivable/payable journal entry) then reloads the detail.
  const handlePost = async () => {
    if (paymentNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/api/payments/${paymentNumericId}/post`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      await loadDetail(paymentNumericId)
      setSuccess('Đã ghi sổ chứng từ thanh toán.')
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Ghi sổ chứng từ thanh toán thất bại')
    } finally {
      setActing(false)
    }
  }

  // VI: Hủy chứng từ nháp sau khi xác nhận ở dialog; BE trả DTO chi tiết đã hủy dùng luôn không cần tải lại.
  // EN: Cancels the draft payment after dialog confirmation; the BE returns the cancelled detail DTO, used directly.
  const handleCancel = async () => {
    if (paymentNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/api/payments/${paymentNumericId}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setCancelDialogOpen(false)

      if (json?.data) {
        applyRecord(json.data as PaymentDetailType)
      } else {
        await loadDetail(paymentNumericId)
      }

      setSuccess('Đã hủy chứng từ thanh toán.')
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Hủy chứng từ thanh toán thất bại')
      setCancelDialogOpen(false)
    } finally {
      setActing(false)
    }
  }

  // VI: Xoá hẳn chứng từ sau xác nhận ở dialog (DELETE /api/payments/{id}) — BE chỉ cho xoá nháp/đã huỷ
  //     hoặc chứng từ không còn đối soát sống; xoá xong quay về danh sách. Lỗi BE hiện ở dòng lỗi dưới header.
  // EN: Hard-deletes the payment after dialog confirmation (DELETE /api/payments/{id}) — the BE only
  //     allows drafts/cancelled or no-surviving-reconciliation payments; on success returns to the list.
  //     BE errors show in the error line under the header.
  const handleDelete = async () => {
    if (paymentNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/api/payments/${paymentNumericId}`, { method: 'DELETE' })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setDeleteDialogOpen(false)
      goBackToList()
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Xoá chứng từ thanh toán thất bại')
      setDeleteDialogOpen(false)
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

  const sectionHeadingSx = {
    fontWeight: 600,
    fontSize: '0.85rem',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'
  }

  // VI: Hàng hoá đơn liên quan hiển thị ở bảng: chi tiết thật từ DTO; form tạo mới dựng một dòng tạm từ hoá đơn
  //     đã chọn (chưa đối soát — số đã đối soát 0) để người dùng thấy đối tác/số còn nợ trước khi lưu.
  // EN: Related-invoice rows for the table: the real DTO rows on the detail; in create mode a temporary row built
  //     from the chosen invoice (not yet reconciled — reconciled amount 0) so the partner/residual are visible pre-save.
  const displayedRelatedInvoices: RelatedInvoiceType[] = isCreate
    ? createKind === 'payslip'
      ? []
      : selectedInvoice
      ? [
          {
            id: selectedInvoice.id,
            name: selectedInvoice.name ?? null,
            moveType: selectedInvoice.moveType ?? null,
            amountTotal: selectedInvoice.amountTotal ?? null,
            amountResidual: selectedInvoice.amountResidual ?? null,
            reconciledAmount: 0
          }
        ]
      : []
    : (record?.relatedInvoices ?? [])

  // VI: Phiếu lương liên quan ở thanh toán lương (BE tách riêng khỏi bảng hoá đơn): có dòng nào thì khối liên
  //     quan đổi nhãn thành "Phiếu lương liên quan" và bấm dòng mở chi tiết Phiếu lương. Form tạo mới
  //     thanh toán lương dựng một dòng tạm từ phiếu đã chọn (chưa đối soát — số đã đối soát 0) như hoá đơn.
  // EN: Payslips related to a payroll payment (split out of the invoices table by the BE): any row switches the
  //     related block's heading to "Related Payslips" and row clicks open the payslip detail. The payroll
  //     create form builds a temporary row from the chosen payslip (not yet reconciled — reconciled amount 0),
  //     like the invoice picker.
  const displayedRelatedPayslips: RelatedPayslipType[] = isCreate
    ? createKind === 'payslip' && selectedPayslip
      ? [
          {
            payslipId: selectedPayslip.id,
            name: selectedPayslip.name ?? null,
            employeeId: null,
            employeeName: selectedPayslip.employeeName ?? null,
            dateFrom: selectedPayslip.dateFrom ?? null,
            dateTo: selectedPayslip.dateTo ?? null,
            netWage: selectedPayslip.netWage ?? null,
            state: selectedPayslip.state ?? null,
            reconciledAmount: 0
          }
        ]
      : []
    : (record?.relatedPayslips ?? [])

  const invoicesTable = (
    <>
      {relatedMissing && !isCreate ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Không tải được chứng từ liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.
        </Typography>
      ) : displayedRelatedInvoices.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Số hoá đơn</TableCell>
                {relatedInvoicesCols.isColumnVisible('moveType') && <TableCell>Loại chứng từ</TableCell>}
                {relatedInvoicesCols.isColumnVisible('invoiceDate') && <TableCell>Ngày hoá đơn</TableCell>}
                {relatedInvoicesCols.isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
                {relatedInvoicesCols.isColumnVisible('paymentState') && <TableCell>Thanh toán</TableCell>}
                {relatedInvoicesCols.isColumnVisible('amountTotal') && (
                  <TableCell align='right'>Tổng tiền</TableCell>
                )}
                {relatedInvoicesCols.isColumnVisible('reconciledAmount') && (
                  <TableCell align='right'>Đã đối soát với chứng từ này</TableCell>
                )}
                {relatedInvoicesCols.isColumnVisible('amountResidual') && (
                  <TableCell align='right'>Còn nợ</TableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'invoiceName', label: 'Số hoá đơn' }]}
                  options={[
                    { key: 'moveType', label: 'Loại chứng từ' },
                    { key: 'invoiceDate', label: 'Ngày hoá đơn' },
                    { key: 'state', label: 'Trạng thái' },
                    { key: 'paymentState', label: 'Thanh toán' },
                    { key: 'amountTotal', label: 'Tổng tiền' },
                    { key: 'reconciledAmount', label: 'Đã đối soát với chứng từ này' },
                    { key: 'amountResidual', label: 'Còn nợ' }
                  ]}
                  isColumnVisible={relatedInvoicesCols.isColumnVisible}
                  onToggleColumnVisible={relatedInvoicesCols.toggleColumnVisible}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {displayedRelatedInvoices.map(invoice => (
                <TableRow
                  key={invoice.id}
                  hover={!isCreate}
                  title={!isCreate ? 'Mở chi tiết bút toán của hoá đơn này' : undefined}
                  onClick={!isCreate ? () => openJournalEntry(invoice.id) : undefined}
                  sx={{ cursor: !isCreate ? 'pointer' : 'default' }}
                >
                  <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{invoice.name ?? '—'}</TableCell>
                  {relatedInvoicesCols.isColumnVisible('moveType') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{invoiceMoveTypeLabel(invoice.moveType)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('invoiceDate') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(invoice.invoiceDate)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('state') && (
                    <TableCell align='center'>{invoiceStateLabel(invoice.state)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('paymentState') && (
                    <TableCell>{invoicePaymentStateLabel(invoice.paymentState)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('amountTotal') && (
                    <TableCell align='right'>{formatMoney(invoice.amountTotal)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('reconciledAmount') && (
                    <TableCell align='right'>{formatMoney(invoice.reconciledAmount)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('amountResidual') && (
                    <TableCell align='right'>{formatMoney(invoice.amountResidual)}</TableCell>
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
          {isCreate ? 'Chưa chọn hoá đơn.' : 'Chứng từ chưa gắn hoá đơn liên quan nào.'}
        </Typography>
      )}
    </>
  )

  // VI: Bảng Phiếu lương liên quan của thanh toán lương — cùng mẫu bảng hoá đơn ở trên (cột đầu khoá, nút chọn
  //     cột ở cuối header, thân cột chọn-cột trống) nhưng bấm dòng mở chi tiết Phiếu lương vì phiếu và bút toán
  //     lương là hai chứng từ khác nhau. Trạng thái hiện nguyên văn giá trị API trả như bảng phiếu lương liên
  //     quan ở chi tiết bút toán.
  // EN: Related Payslips table of a payroll payment — same presentation as the invoices table above (locked
  //     first column, column-picker button at the header row's end, empty picker-column body) but row clicks
  //     open the payslip detail because a payslip and its payroll entry are two different documents. States are
  //     shown as the raw API values like the related-payslips table on the journal detail.
  const payslipsTable = (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table size='small' sx={linesTableSx}>
        <TableHead>
          <TableRow>
            <TableCell>Số phiếu lương</TableCell>
            {relatedPayslipsCols.isColumnVisible('employeeName') && <TableCell>Nhân viên</TableCell>}
            {relatedPayslipsCols.isColumnVisible('period') && <TableCell>Kỳ lương</TableCell>}
            {relatedPayslipsCols.isColumnVisible('netWage') && <TableCell align='right'>Thực nhận</TableCell>}
            {relatedPayslipsCols.isColumnVisible('reconciledAmount') && (
              <TableCell align='right'>Đã đối soát với chứng từ này</TableCell>
            )}
            {relatedPayslipsCols.isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'payslipName', label: 'Số phiếu lương' }]}
              options={[
                { key: 'employeeName', label: 'Nhân viên' },
                { key: 'period', label: 'Kỳ lương' },
                { key: 'netWage', label: 'Thực nhận' },
                { key: 'reconciledAmount', label: 'Đã đối soát với chứng từ này' },
                { key: 'state', label: 'Trạng thái' }
              ]}
              isColumnVisible={relatedPayslipsCols.isColumnVisible}
              onToggleColumnVisible={relatedPayslipsCols.toggleColumnVisible}
            />
          </TableRow>
        </TableHead>
        <TableBody>
          {displayedRelatedPayslips.map(payslip => (
            <TableRow
              key={payslip.payslipId ?? payslip.name}
              hover={payslip.payslipId != null}
              title={payslip.payslipId != null ? 'Mở chi tiết phiếu lương này' : undefined}
              onClick={payslip.payslipId != null ? () => openPayslip(payslip.payslipId as number) : undefined}
              sx={{ cursor: payslip.payslipId != null ? 'pointer' : 'default' }}
            >
              <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                {payslip.name ?? (payslip.payslipId != null ? `#${payslip.payslipId}` : '—')}
              </TableCell>
              {relatedPayslipsCols.isColumnVisible('employeeName') && (
                <TableCell>{payslip.employeeName ?? '—'}</TableCell>
              )}
              {relatedPayslipsCols.isColumnVisible('period') && (
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  {payslip.dateFrom || payslip.dateTo
                    ? `${formatDate(payslip.dateFrom)} → ${formatDate(payslip.dateTo)}`
                    : '—'}
                </TableCell>
              )}
              {relatedPayslipsCols.isColumnVisible('netWage') && (
                <TableCell align='right'>{formatMoney(payslip.netWage)}</TableCell>
              )}
              {relatedPayslipsCols.isColumnVisible('reconciledAmount') && (
                <TableCell align='right'>{formatMoney(payslip.reconciledAmount)}</TableCell>
              )}
              {relatedPayslipsCols.isColumnVisible('state') && (
                <TableCell align='center'>{payslip.state ?? '—'}</TableCell>
              )}
              {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
              <TableCell />
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )

  const generalTabContent = (
    <Box>
      {/* VI: Chọn loại chứng từ đích khi tạo mới (2026-12-21): thanh toán hoá đơn (mặc định như cũ) hoặc
          thanh toán lương từ phiếu — đổi loại giữ nguyên sổ/ngày/số tiền đã nhập, chỉ đổi ô chọn đích. */}
      {isCreate && (
        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <Button
            size='small'
            variant={createKind === 'invoice' ? 'contained' : 'outlined'}
            disabled={busy}
            onClick={() => setCreateKind('invoice')}
          >
            Thanh toán hoá đơn
          </Button>
          <Button
            size='small'
            variant={createKind === 'payslip' ? 'contained' : 'outlined'}
            disabled={busy}
            onClick={() => setCreateKind('payslip')}
          >
            Thanh toán lương
          </Button>
        </Box>
      )}
      <Grid container spacing={4}>
        {isCreate && createKind === 'invoice' && (
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size='small'>
              <InputLabel>Hoá đơn *</InputLabel>
              <Select label='Hoá đơn *' value={invoiceId} disabled={busy} onChange={event => handleInvoiceChange(event.target.value)}>
                <MenuItem value=''>
                  <em>— Chọn hoá đơn đã ghi sổ còn nợ —</em>
                </MenuItem>
                {invoiceOptions.map(option => (
                  <MenuItem key={option.id} value={String(option.id)}>
                    {option.name ?? `#${option.id}`}
                    {option.partnerName ? ` · ${option.partnerName}` : ''}
                    {` · Còn nợ ${formatMoney(option.amountResidual)}`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        )}
        {isCreate && createKind === 'payslip' && (
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size='small'>
              <InputLabel>Phiếu lương *</InputLabel>
              <Select
                label='Phiếu lương *'
                value={payslipId}
                disabled={busy}
                onChange={event => handlePayslipChange(event.target.value)}
              >
                <MenuItem value=''>
                  <em>— Chọn phiếu lương đã xác nhận còn phải trả —</em>
                </MenuItem>
                {payslipOptions.map(option => (
                  <MenuItem key={option.id} value={String(option.id)}>
                    {option.name ?? `#${option.id}`}
                    {option.employeeName ? ` · ${option.employeeName}` : ''}
                    {` · Còn phải trả ${formatMoney(option.amountRemaining)}`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        )}
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField
            label='Đối tác'
            value={
              isCreate
                ? createKind === 'payslip'
                  ? (selectedPayslip?.employeeName ?? '—')
                  : (selectedInvoice?.partnerName ?? '—')
                : (record?.partnerName ?? '—')
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField
            label='Loại thanh toán'
            value={
              isCreate
                ? createKind === 'payslip'
                  ? 'Chi tiền'
                  : derivedPaymentTypeLabel(selectedInvoice?.moveType)
                : paymentTypeLabel(record?.paymentType)
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          {isCreate ? (
            <FormControl fullWidth size='small'>
              <InputLabel>Sổ nhật ký *</InputLabel>
              <Select label='Sổ nhật ký *' value={journalId} disabled={busy} onChange={event => setJournalId(event.target.value)}>
                <MenuItem value=''>
                  <em>— Chọn sổ ngân hàng/tiền mặt —</em>
                </MenuItem>
                {journalOptions.map(journal => (
                  <MenuItem key={journal.id} value={String(journal.id)}>
                    {journal.name ?? `Sổ #${journal.id}`}
                    {journal.code ? ` (${journal.code})` : ''}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ) : (
            <ReadOnlyField label='Sổ nhật ký' value={record?.journalName ?? '—'} />
          )}
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          {isCreate ? (
            <TextField
              fullWidth
              size='small'
              type='date'
              label='Ngày thanh toán'
              value={paymentDate}
              disabled={busy}
              InputLabelProps={{ shrink: true }}
              onChange={event => setPaymentDate(event.target.value)}
            />
          ) : (
            <ReadOnlyField label='Ngày thanh toán' value={formatDate(record?.paymentDate)} />
          )}
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          {isCreate ? (
            <TextField
              fullWidth
              size='small'
              label='Số tiền *'
              value={amount}
              disabled={busy}
              inputProps={{ inputMode: 'decimal' }}
              onChange={event => setAmount(event.target.value)}
            />
          ) : (
            <ReadOnlyField label='Số tiền' value={formatMoney(record?.amount)} />
          )}
        </Grid>
        {!isCreate && (
          <Grid item xs={12} sm={6} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <Box sx={{ flexGrow: 1 }}>
                <ReadOnlyField label='Số bút toán' value={record?.journalEntryName ?? '—'} />
              </Box>
              {record?.journalEntryId != null && (
                <Tooltip title='Mở bút toán thanh toán'>
                  <IconButton
                    size='small'
                    aria-label='Mở bút toán thanh toán'
                    onClick={() => openJournalEntry(record.journalEntryId as number)}
                    sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, mt: 0.5 }}
                  >
                    <i className='tabler-external-link' />
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Grid>
        )}
      </Grid>

      {/* VI: Khối liên quan đổi theo loại chứng từ: thanh toán lương (BE trả relatedPayslips) hiện "Phiếu lương
          liên quan" mở chi tiết Phiếu lương; còn lại hiện "Hoá đơn liên quan" mở trang Bút toán của INV/BILL.
          Bảng hoá đơn vẫn hiện thêm khi vừa có phiếu lương vừa có hoá đơn (đối soát hỗn hợp hiếm gặp).
          EN: The related block follows the document type: payroll payments (the BE returns relatedPayslips)
          show "Related Payslips" opening the payslip detail; otherwise "Related Invoices" opening the
          INV/BILL Journal page. The invoices table still shows alongside when both payslips and invoices are
          present (a rare mixed reconciliation). */}
      {displayedRelatedPayslips.length > 0 && (
        <>
          <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>
            Phiếu lương liên quan
          </Typography>
          {payslipsTable}
        </>
      )}
      {(displayedRelatedPayslips.length === 0 ||
        displayedRelatedInvoices.length > 0 ||
        (isCreate && createKind === 'invoice')) && (
        <>
          <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>
            Hoá đơn liên quan
          </Typography>
          {invoicesTable}
        </>
      )}

      {/* VI: Khối bút toán thanh toán gắn kèm: chứng từ chỉ đọc ở trang này (sửa dòng qua trang Bút toán như
          hoá đơn) — số bút toán bấm mở thẳng trang chi tiết Bút toán của bút toán đó.
          EN: The linked journal entry block: this page stays read-only for the entry (its lines are edited on
          the Journal page like invoices) — the entry number opens that journal detail directly. */}
      {!isCreate && (
        <>
          <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>
            Bút toán thanh toán
          </Typography>
          {record?.journalEntryId != null ? (
            <Typography variant='body2'>
              <Typography
                component='span'
                variant='body2'
                title='Mở chi tiết bút toán thanh toán'
                onClick={() => openJournalEntry(record.journalEntryId as number)}
                sx={{
                  color: 'primary.main',
                  cursor: 'pointer',
                  fontWeight: 500,
                  '&:hover': { textDecoration: 'underline' }
                }}
              >
                {record.journalEntryName ?? `#${record.journalEntryId}`}
              </Typography>
              {` · ${invoiceStateLabel(record.journalEntryState)}`}
            </Typography>
          ) : (
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              Chưa có bút toán — bút toán thanh toán sẽ được tạo khi ghi sổ chứng từ.
            </Typography>
          )}
        </>
      )}
    </Box>
  )

  const otherTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Loại đối tác' value={isCreate ? '—' : partnerTypeLabel(record?.partnerType)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Tiền tệ' value={isCreate ? '—' : (record?.currencyName ?? '—')} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Trạng thái chứng từ' value={isCreate ? 'Nháp (mới)' : paymentStateLabel(record?.state)} />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          minRows={3}
          label='Ghi chú'
          value={record?.memo ?? ''}
          disabled
          InputLabelProps={{ shrink: true }}
          InputProps={{ readOnly: true }}
          placeholder={
            isCreate
              ? createKind === 'payslip'
                ? 'Ghi chú sẽ mang số phiếu lương được thanh toán (BE tự điền khi tạo).'
                : 'Ghi chú sẽ mang số hoá đơn được thanh toán (BE tự điền khi tạo).'
              : '—'
          }
        />
      </Grid>
    </Grid>
  )

  const saveDraftLabel = saving ? 'Đang lưu…' : 'Lưu nháp chứng từ thanh toán'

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
          và hàng nút hành động theo trạng thái ngay bên dưới (như trang chi tiết bút toán/báo giá).
          EN: Heading row: back button + payment number on the left; right-aligned column with the status
          wordmark on top and the state-driven action-button row directly below it (like the journal/quotation details). */}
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
            {isCreate ? 'Tạo mới chứng từ thanh toán' : record?.name ?? `Chứng từ thanh toán #${paymentId ?? ''}`}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record &&
              (paymentStateStepIndex(record.state) >= 0 ? (
                <PaymentStatusBar state={record.state} />
              ) : (
                <Chip size='small' label={record.state ?? '—'} variant='outlined' sx={{ height: 28 }} />
              ))}
            {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng wordmark với tiêu đề trang. */}
            {/* EN: Toggle for this page's own right history panel at the top-right, on the wordmark row with the page title. */}
            <UserHistoryToggleButton />
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {isCreate &&
              actionButton(
                saveDraftLabel,
                saving ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-device-floppy' />,
                () => void handleCreate('draft'),
                saving || acting
              )}
            {isCreate &&
              actionButton('Đăng ký và ghi sổ thanh toán', <i className='tabler-check' />, () => void handleCreate('register'))}
            {isDraft && actionButton('Ghi sổ chứng từ thanh toán', <i className='tabler-check' />, () => void handlePost())}
            {isDraft && actionButton('Hủy chứng từ thanh toán', <i className='tabler-ban' />, () => setCancelDialogOpen(true))}
            {/* VI: Nút Xoá chỉ hiện khi BE cho xoá hẳn (deletable): nháp/đã huỷ hoặc chứng từ không còn
                đối soát sống (đã bị gỡ đối soát). Chứng từ còn đối soát thật không có nút này.
                EN: Delete shows only when the BE allows hard deletion (deletable): draft/cancelled or no
                surviving reconciliation. Still-reconciled payments never show this button. */}
            {!isCreate &&
              record?.deletable &&
              actionButton('Xoá chứng từ thanh toán', <i className='tabler-trash' />, () => setDeleteDialogOpen(true))}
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
      {/* VI: Banner đã gỡ đối soát (2026-12-21): chứng từ đã ghi sổ + có hoá đơn đăng ký nhưng số đã đối
          soát hiện tại bằng 0 — hiện rõ thay vì lẫn với chứng từ đã ghi sổ bình thường, kèm lối xoá hẳn.
          EN: Unreconciled banner (2026-12-21): posted with registered invoice(s) but a current reconciled
          amount of 0 — shown explicitly instead of blending into ordinary posted rows, with the delete path. */}
      {!isCreate && record?.unreconciled && (
        <Alert severity='warning' sx={{ mt: 2 }}>
          Chứng từ này hiện không còn đối soát với{' '}
          {displayedRelatedPayslips.length > 0 ? 'phiếu lương' : 'hoá đơn'} liên quan (số đã đối soát hiện tại:{' '}
          {formatMoney(record.reconciledAmount)}). Nếu không còn cần nữa, có thể xoá hẳn chứng từ này bằng nút
          thùng rác ở header — bút toán thanh toán gắn kèm và liên kết hoá đơn sẽ bị xoá theo.
          {record.journalEntryState?.toLowerCase() === 'cancel' &&
            ' Bút toán thanh toán gắn kèm hiện đang ở trạng thái đã huỷ.'}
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
            defaultValue='general'
            tabs={[
              { value: 'general', label: 'Thông tin chung', icon: 'tabler-info-circle', content: generalTabContent },
              { value: 'other', label: 'Thông tin khác', icon: 'tabler-list-details', content: otherTabContent }
            ]}
          />
        </Box>
      </Box>

      <Dialog open={cancelDialogOpen} onClose={() => !busy && setCancelDialogOpen(false)}>
        <DialogTitle>Hủy chứng từ thanh toán</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn hủy chứng từ thanh toán <strong>{record?.name ?? ''}</strong>? Chứng từ đã hủy không ghi sổ được nữa.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setCancelDialogOpen(false)} disabled={busy}>
            Không
          </Button>
          <Button variant='contained' color='error' disabled={busy} onClick={handleCancel}>
            {busy ? 'Đang xử lý…' : 'Hủy chứng từ'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* VI: Xác nhận xoá hẳn chứng từ thanh toán — xoá kèm bút toán thanh toán gắn kèm và liên kết hoá
          đơn/phiếu lương liên quan; BE từ chối nếu chứng từ vẫn còn đối soát thật.
          EN: Hard-delete confirmation — cascades to the linked journal entry and invoice/payslip links;
          the BE refuses while any reconciliation still survives. */}
      <Dialog open={deleteDialogOpen} onClose={() => !busy && setDeleteDialogOpen(false)}>
        <DialogTitle>Xoá chứng từ thanh toán</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn xoá hẳn chứng từ thanh toán <strong>{record?.name ?? ''}</strong>? Bút toán thanh
            toán gắn kèm và liên kết hoá đơn liên quan sẽ bị xoá theo, không khôi phục được.
            {record?.unreconciled &&
              ` Chứng từ hiện không còn đối soát với ${displayedRelatedPayslips.length > 0 ? 'phiếu lương' : 'hoá đơn'} liên quan nào nên xoá được.`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDeleteDialogOpen(false)} disabled={busy}>
            Không
          </Button>
          <Button variant='contained' color='error' disabled={busy} onClick={() => void handleDelete()}>
            {busy ? 'Đang xoá…' : 'Xoá chứng từ'}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default ChungTuThanhToanDetail
