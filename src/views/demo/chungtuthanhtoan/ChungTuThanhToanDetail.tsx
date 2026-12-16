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

// VI: Chi tiết chứng từ thanh toán (GET /api/payments/{id}) — header đầy đủ + hoá đơn liên quan
//     + bút toán thanh toán gắn kèm (id/số/trạng thái) để FE liên kết về trang Bút toán.
// EN: Payment detail (GET /api/payments/{id}) — full header + related invoices
//     + the linked journal entry (id/number/state) for linking to the Journal page.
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
//     tạo mới, bảng Hoá đơn liên quan (bấm dòng mở trang Bút toán của hoá đơn) và khối Bút toán thanh toán gắn kèm
//     (số bút toán bấm mở trang Bút toán); tab Thông tin khác gồm loại đối tác/tiền tệ/ghi chú chỉ đọc.
// EN: Payment detail (mirrors Odoo's account.payment form) on the journal-detail skeleton: back button + payment
//     number on the left; right column with the status wordmark on top and the state-driven action row directly
//     below (Save draft/Register payment while creating; Post/Cancel on a draft detail); the General tab holds the
//     header grid (partner, payment type, journal, date, amount) + the invoice picker while creating, the Related
//     Invoices table (row click opens the invoice's Journal page) and the linked journal-entry block (its number
//     opens the Journal page); the Other Information tab holds read-only partner type/currency/memo.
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

  // VI: Cờ chẩn đoán khi DTO chi tiết không kèm relatedInvoices (BE đang chạy bản cũ chưa restart) — hiện thông
  //     báo rõ trong bảng hoá đơn thay vì nói trống chung chung.
  // EN: Diagnostic flag when the detail DTO carries no relatedInvoices (the BE is still running the pre-restart
  //     build) — shows a clear notice in the invoices table instead of a generic empty message.
  const [relatedMissing, setRelatedMissing] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(!isCreate)
  const [saving, setSaving] = useState<boolean>(false)
  const [acting, setActing] = useState<boolean>(false)
  const [saveError, setSaveError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')
  const [cancelDialogOpen, setCancelDialogOpen] = useState<boolean>(false)

  // VI: State của form tạo mới (chi tiết đã lưu chỉ đọc các trường này từ DTO): hoá đơn chọn, sổ nhật ký, ngày, số tiền.
  // EN: Create-form state (a saved detail reads these from the DTO instead): chosen invoice, journal, date, amount.
  const [invoiceId, setInvoiceId] = useState<string>('')
  const [journalId, setJournalId] = useState<string>('')
  const [paymentDate, setPaymentDate] = useState<string>(todayInputValue())
  const [amount, setAmount] = useState<string>('')

  const [invoiceOptions, setInvoiceOptions] = useState<InvoiceOptionType[]>([])
  const [journalOptions, setJournalOptions] = useState<JournalOptionType[]>([])

  const busy = saving || acting
  const normalizedState = (record?.state ?? '').toLowerCase()
  const isDraft = !isCreate && normalizedState === 'draft'

  // VI: Hoá đơn đang chọn ở form tạo mới (nguồn suy đối tác/loại thanh toán/số tiền mặc định).
  // EN: The invoice chosen in the create form (source of the derived partner/payment type/default amount).
  const selectedInvoice = invoiceOptions.find(option => String(option.id) === invoiceId) ?? null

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

        if (!cancelled) setInvoiceOptions(collected)
      } catch {
        // VI: Lỗi nguồn phụ này không chặn trang — ô chọn hoá đơn trống và BE vẫn là chốt chặn cuối khi lưu.
        // EN: A failure here never blocks the page — the invoice picker stays empty and the BE remains the final gate on save.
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
    setRelatedMissing(!Array.isArray(data.relatedInvoices))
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

  const validateForCreate = (): string | null => {
    if (!invoiceId) return 'Chưa chọn hoá đơn để thanh toán.'
    if (!journalId) return 'Chưa chọn sổ nhật ký thanh toán.'

    const parsedAmount = Number(amount)

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return 'Số tiền thanh toán phải lớn hơn 0.'

    if (selectedInvoice?.amountResidual != null && parsedAmount > Number(selectedInvoice.amountResidual)) {
      return `Số tiền thanh toán (${formatMoney(parsedAmount)}) vượt quá số còn nợ của hoá đơn (${formatMoney(selectedInvoice.amountResidual)}).`
    }

    return null
  }

  // VI: Tạo chứng từ thanh toán cho hoá đơn đã chọn: mode='draft' lưu nháp (POST /api/payments),
  //     mode='register' đăng ký + ghi sổ + đối soát một bước (POST /api/payments/register) như nút Confirm
  //     của wizard Register Payment phía Odoo. Thành công chuyển sang trang chi tiết của chứng từ vừa tạo.
  // EN: Creates the payment for the chosen invoice: mode='draft' saves a draft (POST /api/payments),
  //     mode='register' registers + posts + reconciles in one step (POST /api/payments/register) like Odoo's
  //     Register Payment wizard Confirm button. On success it moves to the new payment's detail page.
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
      const res = await fetch(`${erpUrl}/api/payments${mode === 'register' ? '/register' : ''}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceId: Number(invoiceId),
          amount: Number(amount),
          journalId: Number(journalId),
          paymentDate: paymentDate || null
        })
      })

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
    ? selectedInvoice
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

  const invoicesTable = (
    <>
      {relatedMissing && !isCreate ? (
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Không tải được hoá đơn liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.
        </Typography>
      ) : displayedRelatedInvoices.length > 0 ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size='small' sx={linesTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>Số hoá đơn</TableCell>
                <TableCell>Loại chứng từ</TableCell>
                <TableCell>Ngày hoá đơn</TableCell>
                <TableCell>Trạng thái</TableCell>
                <TableCell>Thanh toán</TableCell>
                <TableCell align='right'>Tổng tiền</TableCell>
                <TableCell align='right'>Đã đối soát với chứng từ này</TableCell>
                <TableCell align='right'>Còn nợ</TableCell>
                <TableCell sx={{ width: 40 }} />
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
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{invoiceMoveTypeLabel(invoice.moveType)}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(invoice.invoiceDate)}</TableCell>
                  <TableCell>{invoiceStateLabel(invoice.state)}</TableCell>
                  <TableCell>{invoicePaymentStateLabel(invoice.paymentState)}</TableCell>
                  <TableCell align='right'>{formatMoney(invoice.amountTotal)}</TableCell>
                  <TableCell align='right'>{formatMoney(invoice.reconciledAmount)}</TableCell>
                  <TableCell align='right'>{formatMoney(invoice.amountResidual)}</TableCell>
                  <TableCell align='center' sx={{ color: 'text.secondary' }}>
                    {!isCreate ? <i className='tabler-external-link' aria-hidden /> : null}
                  </TableCell>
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

  const generalTabContent = (
    <Box>
      <Grid container spacing={4}>
        {isCreate && (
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
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField
            label='Đối tác'
            value={isCreate ? (selectedInvoice?.partnerName ?? '—') : (record?.partnerName ?? '—')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField
            label='Loại thanh toán'
            value={isCreate ? derivedPaymentTypeLabel(selectedInvoice?.moveType) : paymentTypeLabel(record?.paymentType)}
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

      <Typography variant='subtitle2' sx={{ ...sectionHeadingSx, mt: 4, mb: 1 }}>
        Hoá đơn liên quan
      </Typography>
      {invoicesTable}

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
          placeholder={isCreate ? 'Ghi chú sẽ mang số hoá đơn được thanh toán (BE tự điền khi tạo).' : '—'}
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
    </Card>
  )
}

export default ChungTuThanhToanDetail
