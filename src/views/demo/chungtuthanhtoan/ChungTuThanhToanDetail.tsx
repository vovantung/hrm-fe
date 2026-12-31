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

  // VI: Số còn dư chưa đối soát trên dòng công nợ của chứng từ (residual suy ở BE, bổ sung
  //     2026-12-27) — > 0 cùng lúc đã đối soát một phần thì hiện dòng thông tin phần dư còn áp tiếp
  //     được (nghĩa is_reconciled=false của Odoo); BE cũ không trả trường này thì dòng tự ẩn.
  // EN: Still-unreconciled remainder on the payment's counterpart lines (BE-derived residual, added
  //     2026-12-27) — together with a positive reconciled amount it drives the info line about the
  //     remainder still applicable (Odoo's is_reconciled=false semantics); an older BE returning
  //     nothing keeps the line hidden.
  amountResidual?: number | string | null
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

  // VI: Đối tác của hoá đơn khi DTO danh sách bút toán có trả — dùng để chặn sớm chọn lẫn hoá đơn
  //     khác đối tác vào một chứng từ gộp (BE vẫn là chốt chặn cuối khi lưu).
  // EN: The invoice's partner when the journal list DTO carries it — used to pre-block mixing another
  //     partner's invoices into one grouped payment (the BE remains the final gate on save).
  partnerId?: number | null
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


// VI: Wordmark trạng thái chứng từ thanh toán theo mẫu bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Payment status wordmark following the journal mẫu: tight arrow segments, active segment strongest light
//     primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via clip-path,
//     Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const PaymentStatusBar = ({ state }: { state?: string | null }) => {
  const t = useUiText()

  const steps = [
    { key: 'draft', label: t.draft },
    { key: 'posted', label: t.posted },
    { key: 'cancel', label: t.cancelled }
  ]

  const theme = useTheme()
  const activeIndex = paymentStateStepIndex(state)
  const isLight = theme.palette.mode === 'light'

  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label={t.paymentStatusAria}>
      {steps.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === steps.length - 1 ? clipPaths[2] : clipPaths[1]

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
const paymentStateLabel = (t: ReturnType<typeof useUiText>, state?: string | null) => {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return t.draftParen
    case 'posted':
      return t.postedParen
    case 'cancel':
      return t.cancelledParen
    default:
      return state ?? '—'
  }
}

// VI: Nhãn loại thanh toán (payment_type của Odoo: inbound thu tiền / outbound chi tiền).
// EN: Payment-type labels (Odoo payment_type: inbound receipts / outbound payments).
const paymentTypeLabel = (t: ReturnType<typeof useUiText>, paymentType?: string | null) => {
  switch ((paymentType ?? '').toLowerCase()) {
    case 'inbound':
      return t.cashIn
    case 'outbound':
      return t.cashOut
    default:
      return paymentType ?? '—'
  }
}

// VI: Nhãn loại đối tác (partner_type của Odoo).
// EN: Partner-type labels (Odoo partner_type).
const partnerTypeLabel = (t: ReturnType<typeof useUiText>, partnerType?: string | null) => {
  switch ((partnerType ?? '').toLowerCase()) {
    case 'customer':
      return t.customer
    case 'supplier':
      return t.vendor
    default:
      return partnerType ?? '—'
  }
}

// VI: Nhãn loại chứng từ hoá đơn cho bảng liên quan (move_type của account.move).
// EN: Invoice move-type labels for the related table (account.move move_type).
const invoiceMoveTypeLabel = (t: ReturnType<typeof useUiText>, moveType?: string | null) => {
  switch ((moveType ?? '').toLowerCase()) {
    case 'out_invoice':
      return t.customerInvoice
    case 'in_invoice':
      return t.vendorInvoice
    case 'out_refund':
      return t.salesReturnInvoiceLabel
    case 'in_refund':
      return t.purchaseReturnInvoiceLabel
    default:
      return moveType ?? '—'
  }
}

// VI: Nhãn trạng thái bút toán của hoá đơn liên quan (BE trả value draft/posted/cancel ở DTO này).
// EN: Related-invoice journal-state labels (this DTO carries draft/posted/cancel values).
const invoiceStateLabel = (t: ReturnType<typeof useUiText>, state?: string | null) => {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return t.draftParen
    case 'posted':
      return t.postedParen
    case 'cancel':
      return t.cancelledParen
    default:
      return state ?? '—'
  }
}

// VI: Nhãn trạng thái thanh toán của hoá đơn liên quan (payment_state của Odoo, chuẩn hoá hoa/thường).
// EN: Related-invoice payment-state labels (Odoo payment_state, case-normalised).
const invoicePaymentStateLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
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

// VI: Loại thanh toán suy từ loại hoá đơn khi tạo mới (vendor/refund-out = chi tiền; còn lại thu tiền) —
//     cùng quy tắc isOutboundPayment phía BE để hiển thị nhãn trước khi lưu.
// EN: The payment type derived from the chosen invoice's move type while creating (vendor/out-refund = money
//     out; otherwise money in) — the same rule as the BE's isOutboundPayment, shown before saving.
const derivedPaymentTypeLabel = (t: ReturnType<typeof useUiText>, moveType?: string | null) => {
  const normalized = (moveType ?? '').toLowerCase()

  return normalized === 'in_invoice' || normalized === 'out_refund' ? t.cashOut : t.cashIn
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
  const t = useUiText()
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

  // VI: Chứng từ gộp nhiều hoá đơn (2026-12-26): ô chọn hoá đơn giờ chọn ĐƯỢC NHIỀU hoá đơn và mỗi
  //     hoá đơn có một dòng phân bổ số tiền riêng (mặc định bằng số còn nợ của hoá đơn đó, sửa xuống
  //     được khi trả một phần từng hoá đơn) — mirror các dòng line_ids của wizard Register Payment
  //     Odoo. Chọn đúng một hoá đơn thì payload vẫn gửi theo đường một hoá đơn như cũ; từ hai hoá
  //     đơn trở lên gửi `allocations` để BE tạo một chứng từ gộp (một dòng tiền tổng, một dòng công
  //     nợ tổng, một partial cho từng hoá đơn).
  // EN: Grouped multi-invoice payment (2026-12-26): the invoice picker now accepts MANY invoices,
  //     each with its own allocation amount line (defaulting to that invoice's residual, lowered for
  //     partial settlement per invoice) — mirroring Odoo's Register Payment wizard line_ids. Exactly
  //     one invoice still submits through the legacy single-invoice payload; two or more send
  //     `allocations` so the BE creates one grouped document (one total liquidity line, one total
  //     receivable/payable line, one partial per invoice).
  const [invoiceIds, setInvoiceIds] = useState<string[]>([])
  const [invoiceAllocations, setInvoiceAllocations] = useState<Record<string, string>>({})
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

  // VI: Các hoá đơn đang chọn ở form tạo mới, sắp theo THỨ TỰ MENU của ô chọn (thứ tự invoiceOptions
  //     BE trả) chứ không theo thứ tự tick — sửa 2026-12-27 sau ca PBNK1/2026/00016 (payment 32) áp
  //     10.400.000 vào INV/2026/00006 thay vì INV/2026/00007: hàng phân bổ khi ấy hiện theo thứ tự
  //     tick [INV/00006, INV/00005, INV/00007] với hai hàng INV/00006–INV/00007 giống hệt nhau ngoài
  //     số hoá đơn nên số tiền gõ vào hàng đầu tiên đã đi theo hoá đơn đó (BE áp đúng từng dòng nhận
  //     được — đã tái hiện bằng trình duyệt tự động cả hai thứ tự tick, payload luôn ghép đúng theo
  //     id của hàng đã sửa). Thứ tự cố định theo menu + tên hoá đơn ngay trên nhãn ô nhập (hàng phân
  //     bổ phía dưới) làm vị trí hàng không còn phụ thuộc cách tick nên không thể nhập nhầm vị trí.
  //     Nguồn suy đối tác/loại khi một hoá đơn; và danh sách dòng phân bổ của chứng từ gộp.
  // EN: The invoices chosen in the create form, ordered by the PICKER MENU order (the BE-returned
  //     invoiceOptions order), not by tick order — fixed 2026-12-27 after PBNK1/2026/00016 (payment 32)
  //     applied 10,400,000 to INV/2026/00006 instead of INV/2026/00007: allocation rows then followed
  //     tick order [INV/00006, INV/00005, INV/00007] with the INV/00006–INV/00007 rows identical apart
  //     from the invoice number, so the amount typed into the first row went with that invoice (the BE
  //     applies exactly what it receives — both tick orders were reproduced with a headless browser and
  //     the payload always pairs amounts with the edited row's invoice id). Fixed menu order plus the
  //     invoice name on each amount input's label (allocation rows below) removes tick-order position
  //     dependence entirely. Source of derived partner/type for one invoice; grouped allocation lines.
  const selectedInvoices = invoiceIds
    .map(optionId => invoiceOptions.find(option => String(option.id) === optionId))
    .filter((option): option is InvoiceOptionType => Boolean(option))
    .sort(
      (left, right) =>
        invoiceOptions.findIndex(option => option.id === left.id) -
        invoiceOptions.findIndex(option => option.id === right.id)
    )

  // VI: Hoá đơn đầu tiên trong tập đã chọn — đại diện suy đối tác/loại thanh toán ở form tạo mới
  //     (mọi hoá đơn trong chứng từ gộp bị chặn cùng đối tác/chiều ở bước validate phía dưới).
  // EN: The first invoice of the chosen set — the representative for the derived partner/payment type
  //     in the create form (every invoice of a grouped document is pre-blocked to one partner/direction
  //     by the validation below).
  const selectedInvoice = selectedInvoices[0] ?? null

  // VI: Tổng số tiền phân bổ của các hoá đơn đã chọn — tổng của chứng từ gộp (và của hoá đơn duy
  //     nhất khi chỉ chọn một), hiển thị ở ô Số tiền khi tạo mới phía hoá đơn.
  // EN: Total allocated amount across the chosen invoices — the grouped document's total (and the
  //     single invoice's amount when only one is chosen), shown in the Amount field in invoice mode.
  const totalInvoiceAllocation = selectedInvoices.reduce((sum, option) => {
    const parsed = Number(invoiceAllocations[String(option.id)] ?? '')

    return sum + (Number.isFinite(parsed) ? parsed : 0)
  }, 0)

  // VI: Phiếu lương đang chọn ở form tạo mới thanh toán lương (nguồn suy đối tác/số tiền mặc định=còn phải trả).
  // EN: The payslip chosen in the payroll create form (source of the derived partner/default amount=still payable).
  const selectedPayslip = payslipOptions.find(option => String(option.id) === payslipId) ?? null

  // VI: Tải toàn bộ hoá đơn đã ghi sổ còn nợ làm ô chọn (out_invoice/in_invoice cộng thêm chứng từ hoàn
  //     out_refund/in_refund từ 2026-12-23 để thanh toán hoàn cho RINV chọn sẵn được, lặp trang 200/lần tới đủ
  //     total rồi chỉ giữ dòng còn nợ > 0) và sổ nhật ký ngân hàng/tiền mặt cho form tạo mới.
  // EN: Loads every posted invoice still owing as picker options (out_invoice/in_invoice plus refund documents
  //     out_refund/in_refund since 2026-12-23 so a refund pre-selection resolves for refund settlement, paging
  //     200 at a time until the total is covered, then keeping only residual > 0 rows) plus bank/cash journals.
  useEffect(() => {
    if (!isCreate) return

    let cancelled = false

    void (async () => {
      try {
        const collected: InvoiceOptionType[] = []

        for (const moveType of ['out_invoice', 'in_invoice', 'out_refund', 'in_refund']) {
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
              setInvoiceIds([String(preselected.id)])
              setInvoiceAllocations(
                preselected.amountResidual != null
                  ? { [String(preselected.id)]: String(preselected.amountResidual) }
                  : {}
              )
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
      throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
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
          throw new Error(json?.message || t.erpApiHttpErrorAtUrlMessage(res.status, erpUrl, erpUrl))
        }

        applyRecord(json.data as PaymentDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message: t.paymentDocLoadFailed)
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
  //     khác nhau: dòng phiếu lương ở thanh toán lương phải mở chi tiết phiếu (/payroll/payslips/{id}), không mở
  //     trang Bút toán của bút toán lương đối tác (đích đó chỉ đúng với INV/BILL ở bảng hoá đơn liên quan).
  // EN: Opens a related payslip on the Payslips page — a payslip and its payroll journal entry are two
  //     different documents: payslip rows on a payroll payment must open the payslip detail
  //     (/payroll/payslips/{id}), not the counterpart payroll entry's Journal page (that target is only right for
  //     INV/BILL rows in the related-invoices table).
  const openPayslip = (payslipId: number) => {
    router.push(`${localePrefix}/payroll/payslips/${payslipId}`)
  }

  // VI: Chọn hoá đơn trong form tạo mới (chọn được nhiều hoá đơn cho chứng từ gộp): mỗi hoá đơn mới
  //     tick vào có dòng phân bổ mặc định bằng đúng số còn nợ của hoá đơn đó (thanh toán trọn), người
  //     dùng sửa xuống nếu trả một phần từng hoá đơn — BE vẫn kiểm từng phân bổ ≤ còn nợ của hoá đơn
  //     đó khi lưu. Hoá đơn bị bỏ tick thì dòng phân bổ của nó bị loại; hoá đơn đã tick giữ nguyên
  //     số tiền người dùng đã sửa.
  // EN: Picking invoices in the create form (several allowed for a grouped payment): each newly ticked
  //     invoice gets an allocation line defaulting to its exact residual (full settlement); the user
  //     lowers it per invoice for partial payments — the BE still checks every allocation ≤ that
  //     invoice's residual on save. Unticking drops its allocation line; kept invoices preserve the
  //     amount the user already edited.
  const handleInvoicesChange = (nextInvoiceIds: string[]) => {
    setInvoiceIds(nextInvoiceIds)
    setInvoiceAllocations(previous => {
      const nextAllocations: Record<string, string> = {}

      for (const nextId of nextInvoiceIds) {
        if (previous[nextId] != null) {
          nextAllocations[nextId] = previous[nextId]
        } else {
          const chosen = invoiceOptions.find(option => String(option.id) === nextId)

          nextAllocations[nextId] = chosen?.amountResidual != null ? String(chosen.amountResidual) : ''
        }
      }

      return nextAllocations
    })
  }

  // VI: Sửa số tiền phân bổ của một hoá đơn trong chứng từ gộp (tổng ở ô Số tiền tự tính lại theo).
  // EN: Edits one invoice's allocation amount in a grouped payment (the Amount field total follows).
  const handleInvoiceAllocationChange = (optionId: number, value: string) => {
    setInvoiceAllocations(previous => ({ ...previous, [String(optionId)]: value }))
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

    if (selectedInvoices.length === 0) return 'Chưa chọn hoá đơn để thanh toán.'
    if (!journalId) return 'Chưa chọn sổ nhật ký thanh toán.'

    // VI: Rào sớm của chứng từ gộp trước khi gửi cho BE (BE vẫn kiểm lại toàn bộ): mọi hoá đơn phải
    //     cùng một đối tác và cùng chiều thu/chi (hoá đơn bán/chứng từ hoàn mua là thu tiền; hoá đơn
    //     mua/chứng từ hoàn bán là chi tiền) — một chứng từ thanh toán chỉ có một đối tác và một chiều.
    // EN: Early grouped-document gates before sending to the BE (the BE re-checks everything): all
    //     invoices must share one partner and one payment direction (customer invoices / vendor refunds
    //     are receipts; vendor bills / customer refunds are payments) — one payment document has exactly
    //     one partner and one direction.
    if (selectedInvoices.length > 1) {
      const partnerKey = (option: InvoiceOptionType) =>
        option.partnerId != null ? `id:${option.partnerId}` : `name:${option.partnerName ?? ''}`

      if (selectedInvoices.some(option => partnerKey(option) !== partnerKey(selectedInvoices[0]))) {
        return 'Mọi hoá đơn trong một chứng từ thanh toán gộp phải thuộc cùng một đối tác.'
      }

      const directionKey = (option: InvoiceOptionType) => {
        const normalizedMoveType = (option.moveType ?? '').toLowerCase()

        return normalizedMoveType === 'in_invoice' || normalizedMoveType === 'out_refund' ? 'outbound' : 'inbound'
      }

      if (selectedInvoices.some(option => directionKey(option) !== directionKey(selectedInvoices[0]))) {
        return 'Mọi hoá đơn trong một chứng từ thanh toán gộp phải cùng chiều thu tiền hoặc cùng chiều chi tiền.'
      }
    }

    for (const option of selectedInvoices) {
      const allocationAmount = Number(invoiceAllocations[String(option.id)] ?? '')
      const optionLabel = option.name ?? `#${option.id}`

      if (!Number.isFinite(allocationAmount) || allocationAmount <= 0) {
        return `Số tiền phân bổ cho hoá đơn ${optionLabel} phải lớn hơn 0.`
      }

      if (option.amountResidual != null && allocationAmount > Number(option.amountResidual)) {
        return `Số tiền phân bổ cho hoá đơn ${optionLabel} (${formatMoney(allocationAmount)}) vượt quá số còn nợ của hoá đơn (${formatMoney(option.amountResidual)}).`
      }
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

      // VI: Payload theo loại đích: phiếu lương dùng đường payslip riêng; đúng một hoá đơn giữ nguyên
      //     payload một hoá đơn như cũ (invoiceId + amount của dòng phân bổ đó); từ hai hoá đơn trở lên
      //     gửi `allocations` (mỗi dòng invoiceId + số tiền phân bổ) kèm amount = tổng các dòng để BE
      //     tạo một chứng từ gộp và đối soát từng hoá đơn theo dòng phân bổ khi đăng ký một bước.
      // EN: Payload per target kind: payslips use their own route; exactly one invoice keeps the legacy
      //     single-invoice payload (invoiceId + that allocation line's amount); two or more invoices send
      //     `allocations` (each line invoiceId + allocated amount) with amount = their sum so the BE
      //     creates one grouped document and reconciles each invoice per its line on one-step registration.
      const invoicePayload = isPayslipKind
        ? { payslipId: Number(payslipId) }
        : selectedInvoices.length === 1
          ? {
              invoiceId: selectedInvoices[0].id,
              amount: Number(invoiceAllocations[String(selectedInvoices[0].id)] ?? '')
            }
          : {
              allocations: selectedInvoices.map(option => ({
                invoiceId: option.id,
                amount: Number(invoiceAllocations[String(option.id)] ?? '')
              })),
              amount: totalInvoiceAllocation
            }

      const res = await fetch(
        `${erpUrl}/api/payments${isPayslipKind ? '/payslip' : ''}${mode === 'register' ? '/register' : ''}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...invoicePayload,
            amount: isPayslipKind ? Number(amount) : totalInvoiceAllocation,
            journalId: Number(journalId),
            paymentDate: paymentDate || null
          })
        }
      )

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const newId = json?.data?.id

      if (newId != null) {
        router.replace(`${pathname.replace(/\/create$/, '')}/${newId}`)
      } else {
        setSuccess(mode === 'register' ? 'Đã đăng ký thanh toán.' : 'Đã lưu nháp chứng từ thanh toán.')
      }
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.createPaymentFailed)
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
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      await loadDetail(paymentNumericId)
      setSuccess('Đã ghi sổ chứng từ thanh toán.')
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.paymentPostFailed)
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
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setCancelDialogOpen(false)

      if (json?.data) {
        applyRecord(json.data as PaymentDetailType)
      } else {
        await loadDetail(paymentNumericId)
      }

      setSuccess('Đã hủy chứng từ thanh toán.')
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.cancelPaymentFailed)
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
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setDeleteDialogOpen(false)
      goBackToList()
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.deletePaymentFailed)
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
      : selectedInvoices.map(option => ({
          id: option.id,
          name: option.name ?? null,
          moveType: option.moveType ?? null,
          amountTotal: option.amountTotal ?? null,
          amountResidual: option.amountResidual ?? null,
          reconciledAmount: 0
        }))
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
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.relatedDocsLoadFailed}</Typography>
      ) : displayedRelatedInvoices.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>{t.invoiceNumber}</TableCell>
                {relatedInvoicesCols.isColumnVisible('moveType') && <TableCell>{t.documentType}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('invoiceDate') && <TableCell>{t.invoiceDate}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('paymentState') && <TableCell>{t.payment}</TableCell>}
                {relatedInvoicesCols.isColumnVisible('amountTotal') && (
                  <TableCell align='right'>{t.totalAmount}</TableCell>
                )}
                {relatedInvoicesCols.isColumnVisible('reconciledAmount') && (
                  <TableCell align='right'>{t.reconciledWithThisDocument}</TableCell>
                )}
                {relatedInvoicesCols.isColumnVisible('amountResidual') && (
                  <TableCell align='right'>{t.outstanding}</TableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'invoiceName', label: t.invoiceNumber }]}
                  options={[
                    { key: 'moveType', label: t.documentType },
                    { key: 'invoiceDate', label: t.invoiceDate },
                    { key: 'state', label: t.status },
                    { key: 'paymentState', label: t.payment },
                    { key: 'amountTotal', label: t.totalAmount },
                    { key: 'reconciledAmount', label: t.reconciledWithThisDocument },
                    { key: 'amountResidual', label: t.outstanding }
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
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{invoiceMoveTypeLabel(t, invoice.moveType)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('invoiceDate') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(invoice.invoiceDate)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('state') && (
                    <TableCell align='center'>{invoiceStateLabel(t, invoice.state)}</TableCell>
                  )}
                  {relatedInvoicesCols.isColumnVisible('paymentState') && (
                    <TableCell>{invoicePaymentStateLabel(t, invoice.paymentState)}</TableCell>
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
          {isCreate ? t.noInvoiceSelectedYet : t.documentNoRelatedInvoiceAttached}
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
            <TableCell>{t.payslipNumber}</TableCell>
            {relatedPayslipsCols.isColumnVisible('employeeName') && <TableCell>{t.employee}</TableCell>}
            {relatedPayslipsCols.isColumnVisible('period') && <TableCell>{t.payrollPeriod}</TableCell>}
            {relatedPayslipsCols.isColumnVisible('netWage') && <TableCell align='right'>{t.netPay}</TableCell>}
            {relatedPayslipsCols.isColumnVisible('reconciledAmount') && (
              <TableCell align='right'>{t.reconciledWithThisDocument}</TableCell>
            )}
            {relatedPayslipsCols.isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'payslipName', label: t.payslipNumber }]}
              options={[
                { key: 'employeeName', label: t.employee },
                { key: 'period', label: t.payrollPeriod },
                { key: 'netWage', label: t.netPay },
                { key: 'reconciledAmount', label: t.reconciledWithThisDocument },
                { key: 'state', label: t.status }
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
              title={payslip.payslipId != null ? t.openPayslipDetail : undefined}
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
          >{t.payInvoiceHeading}</Button>
          <Button
            size='small'
            variant={createKind === 'payslip' ? 'contained' : 'outlined'}
            disabled={busy}
            onClick={() => setCreateKind('payslip')}
          >{t.payPayrollHeading}</Button>
        </Box>
      )}
      <Grid container spacing={4}>
        {isCreate && createKind === 'invoice' && (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.invoiceRequired}</InputLabel>
              <Select
                multiple
                label={t.invoiceRequired}
                value={invoiceIds}
                disabled={busy}
                onChange={event => handleInvoicesChange(event.target.value as string[])}
                renderValue={selected =>
                  (selected as string[])
                    .map(optionId => {
                      const chosen = invoiceOptions.find(option => String(option.id) === optionId)

                      return chosen?.name ?? `#${optionId}`
                    })
                    .join(', ')
                }
              >
                {invoiceOptions.map(option => (
                  <MenuItem key={option.id} value={String(option.id)}>
                    {option.name ?? `#${option.id}`}
                    {option.partnerName ? ` · ${option.partnerName}` : ''}
                    {t.amountStillOwed(formatMoney(option.amountResidual))}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        )}
        {isCreate && createKind === 'invoice' && selectedInvoices.length > 0 && (
          <Grid item xs={12}>
            {/* VI: Mỗi hàng phân bổ nằm trong lưới cột chuẩn trang chi tiết — thông tin hoá đơn ô rộng, ô số tiền phân bổ ô thường.
                EN: Each allocation row sits in the standard detail-page column grid — invoice info in the wide cell, allocation amount in a normal cell. */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {selectedInvoices.map(option => (
                <Grid key={option.id} container spacing={2} alignItems='center'>
                  <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
                    <Typography sx={{ fontSize: '0.85rem' }}>
                      {option.name ?? `#${option.id}`}
                      {option.partnerName ? ` · ${option.partnerName}` : ''}
                      {t.amountStillOwed(formatMoney(option.amountResidual))}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <TextField
                      fullWidth
                      size='small'
                      label={t.allocatedAmountLabel(option.name ?? `#${option.id}`)}
                      value={invoiceAllocations[String(option.id)] ?? ''}
                      disabled={busy}
                      inputProps={{ inputMode: 'decimal' }}
                      onChange={event => handleInvoiceAllocationChange(option.id, event.target.value)}
                    />
                  </Grid>
                </Grid>
              ))}
            </Box>
          </Grid>
        )}
        {isCreate && createKind === 'payslip' && (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.payslipRequired}</InputLabel>
              <Select
                label={t.payslipRequired}
                value={payslipId}
                disabled={busy}
                onChange={event => handlePayslipChange(event.target.value)}
              >
                <MenuItem value=''>
                  <em>{t.selectPayslipToPayOption}</em>
                </MenuItem>
                {payslipOptions.map(option => (
                  <MenuItem key={option.id} value={String(option.id)}>
                    {option.name ?? `#${option.id}`}
                    {option.employeeName ? ` · ${option.employeeName}` : ''}
                    {t.amountStillPayable(formatMoney(option.amountRemaining))}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        )}
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <ReadOnlyField
            label={t.partner}
            value={
              isCreate
                ? createKind === 'payslip'
                  ? (selectedPayslip?.employeeName ?? '—')
                  : (selectedInvoice?.partnerName ?? '—')
                : (record?.partnerName ?? '—')
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <ReadOnlyField
            label={t.paymentType}
            value={
              isCreate
                ? createKind === 'payslip'
                  ? t.cashOut
                  : derivedPaymentTypeLabel(t, selectedInvoice?.moveType)
                : paymentTypeLabel(t, record?.paymentType)
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          {isCreate ? (
            <FormControl fullWidth size='small'>
              <InputLabel>{t.journalRequired}</InputLabel>
              <Select label={t.journalRequired} value={journalId} disabled={busy} onChange={event => setJournalId(event.target.value)}>
                <MenuItem value=''>
                  <em>{t.selectBankBookOption}</em>
                </MenuItem>
                {journalOptions.map(journal => (
                  <MenuItem key={journal.id} value={String(journal.id)}>
                    {journal.name ?? t.journalNumberLabel(journal.id)}
                    {journal.code ? ` (${journal.code})` : ''}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ) : (
            <ReadOnlyField label={t.journal} value={record?.journalName ?? '—'} />
          )}
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          {isCreate ? (
            <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t.paymentDate}
              format='yyyy-MM-dd'
              value={paymentDate ? parseISO(paymentDate) : null}
              onChange={value => {
                setPaymentDate(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
              }}
              disabled={busy}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
            </LocalizationProvider>
          ) : (
            <ReadOnlyField label={t.paymentDate} value={formatDate(record?.paymentDate)} />
          )}
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          {isCreate && createKind === 'invoice' ? (

            // VI: Tổng chứng từ là tổng các dòng phân bổ phía trên (sửa từng dòng để trả một phần
            //     từng hoá đơn) nên ô này chỉ đọc tổng đã tính — không nhập tay tại đây.
            // EN: The document total is the sum of the allocation lines above (edit each line for
            //     per-invoice partials), so this field is read-only showing the computed total.
            <ReadOnlyField
              label={t.amount}
              value={selectedInvoices.length > 0 ? formatMoney(totalInvoiceAllocation) : '—'}
            />
          ) : isCreate ? (
            <TextField
              fullWidth
              size='small'
              label={t.amountRequiredLabel}
              value={amount}
              disabled={busy}
              inputProps={{ inputMode: 'decimal' }}
              onChange={event => setAmount(event.target.value)}
            />
          ) : (
            <ReadOnlyField label={t.amount} value={formatMoney(record?.amount)} />
          )}
        </Grid>
        {!isCreate && (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <Box sx={{ flexGrow: 1 }}>
                <ReadOnlyField label={t.entryNumber} value={record?.journalEntryName ?? '—'} />
              </Box>
              {record?.journalEntryId != null && (
                <Tooltip title={t.openPaymentEntry}>
                  <IconButton
                    size='small'
                    aria-label={t.openPaymentEntry}
                    onClick={() => openJournalEntry(record.journalEntryId as number)}
                    sx={{ border: 1, borderColor: 'divider', width: 32, height: 32, mt: 0.5 }}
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
          <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>{t.relatedPayslips}</Typography>
          {payslipsTable}
        </>
      )}
      {(displayedRelatedPayslips.length === 0 ||
        displayedRelatedInvoices.length > 0 ||
        (isCreate && createKind === 'invoice')) && (
        <>
          <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>{t.relatedInvoiceHeading}</Typography>
          {invoicesTable}
        </>
      )}

      {/* VI: Khối bút toán thanh toán gắn kèm: chứng từ chỉ đọc ở trang này (sửa dòng qua trang Bút toán như
          hoá đơn) — số bút toán bấm mở thẳng trang chi tiết Bút toán của bút toán đó.
          EN: The linked journal entry block: this page stays read-only for the entry (its lines are edited on
          the Journal page like invoices) — the entry number opens that journal detail directly. */}
      {!isCreate && (
        <>
          <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>{t.paymentEntryHeading}</Typography>
          {record?.journalEntryId != null ? (
            <Typography variant='body2'>
              <Typography
                component='span'
                variant='body2'
                title={t.openPaymentDetailEntry}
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
              {` · ${invoiceStateLabel(t, record.journalEntryState)}`}
            </Typography>
          ) : (
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              {t.noJournalEntryYetNote}
            </Typography>
          )}
        </>
      )}
    </Box>
  )

  const otherTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.partnerTypeLabel} value={isCreate ? '—' : partnerTypeLabel(t, record?.partnerType)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.currency} value={isCreate ? '—' : (record?.currencyName ?? '—')} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.documentStatusLabel} value={isCreate ? t.draftNewLabel : paymentStateLabel(t, record?.state)} />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          minRows={3}
          label={t.note}
          value={record?.memo ?? ''}
          disabled
          InputLabelProps={{ shrink: true }}
          InputProps={{ readOnly: true }}
          placeholder={
            isCreate
              ? createKind === 'payslip'
                ? t.noteWillContainPayslipNumber
                : t.noteWillContainInvoiceNumber
              : '—'
          }
        />
      </Grid>
    </Grid>
  )

  const saveDraftLabel = saving ? t.savingLabel : t.savePaymentDraft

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
            {isCreate ? t.createPaymentDocument : record?.name ?? t.paymentDocumentById(paymentId ?? '')}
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
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end', alignItems: 'center' }}>
            {isCreate &&
              actionButton(
                saveDraftLabel,
                saving ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-device-floppy' />,
                () => void handleCreate('draft'),
                saving || acting
              )}
            {isCreate &&
              actionButton(t.registerAndPostPayment, <i className='tabler-check' />, () => void handleCreate('register'))}
            {isDraft && actionButton(t.postPaymentEntry, <i className='tabler-check' />, () => void handlePost())}
            {isDraft && actionButton(t.cancelPaymentDocHeading, <i className='tabler-ban' />, () => setCancelDialogOpen(true))}
            {/* VI: Nút Xoá chỉ hiện khi BE cho xoá hẳn (deletable): nháp/đã huỷ hoặc chứng từ không còn
                đối soát sống (đã bị gỡ đối soát). Chứng từ còn đối soát thật không có nút này.
                EN: Delete shows only when the BE allows hard deletion (deletable): draft/cancelled or no
                surviving reconciliation. Still-reconciled payments never show this button. */}
            {!isCreate &&
              record?.deletable &&
              actionButton(t.deletePaymentEntry, <i className='tabler-trash' />, () => setDeleteDialogOpen(true))}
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
      {/* VI: Banner đã gỡ đối soát (2026-12-21): chứng từ đã ghi sổ + có hoá đơn đăng ký nhưng số đã đối
          soát hiện tại bằng 0 — hiện rõ thay vì lẫn với chứng từ đã ghi sổ bình thường, kèm lối xoá hẳn.
          EN: Unreconciled banner (2026-12-21): posted with registered invoice(s) but a current reconciled
          amount of 0 — shown explicitly instead of blending into ordinary posted rows, with the delete path. */}
      {!isCreate && record?.unreconciled && (
        <Alert severity='warning' sx={{ mt: 2 }}>
          {t.unreconciledPaymentAlert(
            displayedRelatedPayslips.length > 0 ? t.payslipFragment : t.invoiceFragment,
            formatMoney(record.reconciledAmount)
          )}
          {record.journalEntryState?.toLowerCase() === 'cancel' && ` ${t.attachedPaymentEntryCancelled}`}
        </Alert>
      )}
      {/* VI: Dòng thông tin đối soát một phần (2026-12-27): đã đối soát một phần nhưng còn dư trên
          dòng công nợ — phần dư vẫn áp được cho hoá đơn cùng khách ở khối “Dư có chưa phân bổ” trên
          trang hoá đơn (hoặc màn Đối soát tay), đúng nghĩa is_reconciled = false của Odoo (state
          của payment lúc đó vẫn là paid/“Đã ghi sổ”, không phải “Đã đối soát”).
          EN: Partly-reconciled info line (2026-12-27): partly reconciled with a remainder on the
          counterpart line — the remainder still applies to same-customer invoices via the
          “Unallocated credit” block on the invoice page (or the manual Reconciliation screen),
          exactly Odoo's is_reconciled = false case (the payment's state stays paid/posted, never
          “Reconciled”, until the remainder clears). */}
      {!isCreate &&
        record?.state?.toLowerCase() === 'posted' &&
        Number(record.reconciledAmount ?? 0) > 0 &&
        Number(record.amountResidual ?? 0) > 0 && (
          <Alert severity='info' sx={{ mt: 2 }}>
            {t.partlyReconciledPaymentAlert(
              formatMoney(record.reconciledAmount),
              formatMoney(record.amount),
              formatMoney(record.amountResidual)
            )}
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
            defaultValue='general'
            tabs={[
              { value: 'general', label: t.generalInfo, icon: 'tabler-info-circle', content: generalTabContent },
              { value: 'other', label: t.otherInfo, icon: 'tabler-list-details', content: otherTabContent }
            ]}
          />
        </Box>
      </Box>

      <Dialog open={cancelDialogOpen} onClose={() => !busy && setCancelDialogOpen(false)}>
        <DialogTitle>{t.cancelPaymentDocHeading}</DialogTitle>
        <DialogContent>
          <Typography>{t.confirmCancelPaymentFrag}<strong>{record?.name ?? ''}</strong>? {t.cancelledDocumentCannotPost}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setCancelDialogOpen(false)} disabled={busy}>{t.no}</Button>
          <Button variant='contained' color='error' disabled={busy} onClick={handleCancel}>
            {busy ? t.processingLabel : t.cancelEntry2}
          </Button>
        </DialogActions>
      </Dialog>

      {/* VI: Xác nhận xoá hẳn chứng từ thanh toán — xoá kèm bút toán thanh toán gắn kèm và liên kết hoá
          đơn/phiếu lương liên quan; BE từ chối nếu chứng từ vẫn còn đối soát thật.
          EN: Hard-delete confirmation — cascades to the linked journal entry and invoice/payslip links;
          the BE refuses while any reconciliation still survives. */}
      <Dialog open={deleteDialogOpen} onClose={() => !busy && setDeleteDialogOpen(false)}>
        <DialogTitle>{t.deletePaymentDocument}</DialogTitle>
        <DialogContent>
          <Typography>{t.confirmDeletePayment}<strong>{record?.name ?? ''}</strong>? Bút toán thanh
            toán gắn kèm và liên kết hoá đơn liên quan sẽ bị xoá theo, không khôi phục được.
            {record?.unreconciled &&
              t.entryNoLongerReconciled(displayedRelatedPayslips.length > 0 ? t.payslipFragment : t.invoiceFragment)}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDeleteDialogOpen(false)} disabled={busy}>{t.no}</Button>
          <Button variant='contained' color='error' disabled={busy} onClick={() => void handleDelete()}>
            {busy ? t.deletingLabel2 : t.deleteEntry2}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default ChungTuThanhToanDetail
