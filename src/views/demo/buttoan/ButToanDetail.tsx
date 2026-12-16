'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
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
import Popover from '@mui/material/Popover'
import Select from '@mui/material/Select'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { alpha, useTheme, type Theme } from '@mui/material/styles'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'

// VI: Chuẩn font duy nhất của trang chi tiết bút toán: một họ font (chuỗi system-sans kiểu Odoo) và một cỡ chữ
//     0.85rem áp cho mọi thành phần text trên trang (ô nhập/nhãn, ô bảng, wordmark, dải băng, tab, hộp thoại,
//     popover chọn cột, tooltip, menu thả xuống) — không còn lẫn 0.8rem/mặc định theme (0.8125–0.9375rem) như
//     trước. Tiêu đề trang (h5) giữ nguyên bậc tiêu đề của theme; panel lịch sử dùng chung toàn ứng dụng giữ
//     nguyên ngoài phạm vi trang này.
// EN: The journal-detail page's single font standard: one family (the Odoo-style system-sans stack) and one
//     text size, 0.85rem, for every text component on the page (inputs/labels, table cells, wordmark, ribbon,
//     tabs, dialogs, column-picker popover, tooltips, dropdown menus) — no more mixed 0.8rem/theme-default
//     (0.8125–0.9375rem) sizes. The page title (h5) keeps the theme's heading rank; the app-wide shared
//     history panel stays out of scope.
const JOURNAL_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const JOURNAL_TEXT_FONT_SIZE = '0.85rem'
const journalTextSx = { fontFamily: JOURNAL_TEXT_FONT_FAMILY, fontSize: JOURNAL_TEXT_FONT_SIZE }

// VI: Menu thả xuống tắt hiệu ứng Grow mặc định (transitionDuration 0) để text các item không co giãn/dịch
//     chuyển trong lúc xổ menu; item vẫn dùng chuẩn font duy nhất của trang.
// EN: Dropdown menus disable the default Grow transition (transitionDuration 0) so item text does not
//     scale/shift while opening; items keep the page's single font standard.
const journalSelectMenuProps = { transitionDuration: 0, sx: { '& .MuiMenuItem-root': journalTextSx } }
const journalTooltipSlotProps = { tooltip: { sx: journalTextSx } }
const journalDialogSx = { '& .MuiDialogTitle-root, & .MuiTypography-root, & .MuiButton-root': journalTextSx }

// VI: Các lựa chọn sổ nhật ký/tài khoản/đối tác cho các select trên form (chỉ giữ cột hiển thị + id để gửi BE).
// EN: Journal/account/partner select options for the form (only display columns + id sent to the BE).
type JournalOptionType = {
  id: number
  name?: string | null
  code?: string | null
}

type AccountOptionType = {
  id: number
  code?: string | null
  name?: string | null
  active?: boolean | null
}

type PartnerOptionType = {
  id: number
  name?: string | null
}

// VI: Bản ghi chi tiết bút toán (GET /acc/journal-entries/{id}) — header + dòng kèm mã tài khoản/tên đối tác.
// EN: Journal-entry detail record (GET /acc/journal-entries/{id}) — header + lines with account codes/partner names.
type JournalEntryLineRecordType = {
  accountId?: number | null
  accountCode?: string | null
  debit?: number | string | null
  credit?: number | string | null
  balance?: number | string | null
  name?: string | null
  partnerId?: number | null
  partnerName?: string | null
  dateMaturity?: string | null

  // VI: Payment sở hữu dòng (bút toán thanh toán) + dòng thuộc nhóm đối soát đầy đủ — chỉ để hiện cảnh báo
  //     gỡ đối soát khi sửa số liệu nhạy cảm, không gửi lại khi lưu.
  // EN: Owning payment (payment entries) + full-reconcile membership — only for the unreconcile warning,
  //     never sent back on save.
  paymentId?: number | null
  reconciled?: boolean | null

  // VI: Các trường dòng hoá đơn cho tab Chi tiết hoá đơn (product/tax/payment_term…) — chỉ đọc.
  // EN: Invoice-line fields for the Invoice-details tab (product/tax/payment_term…) — read-only.
  displayType?: string | null
  productName?: string | null
  quantity?: number | string | null
  uomName?: string | null
  priceUnit?: number | string | null
  priceSubtotal?: number | string | null
  priceTotal?: number | string | null
  taxNames?: string[] | null
  taxLineName?: string | null
  accountName?: string | null
  amountResidual?: number | string | null
}

type JournalEntryRecordType = {
  id: number
  name?: string | null
  state?: string | null
  moveType?: string | null
  journalId?: number | null
  journalName?: string | null
  partnerId?: number | null
  partnerName?: string | null
  date?: string | null
  ref?: string | null
  totalDebit?: number | string | null
  totalCredit?: number | string | null
  lines?: JournalEntryLineRecordType[] | null

  // VI: Số liệu thanh toán + liên quan của hoá đơn (BE chỉ điền ý nghĩa với loại hoá đơn; trang này hiện
  //     khối INV ở bước hiện tại).
  // EN: Payment figures + relations of an invoice (BE only fills meaningfully for invoice types; this page
  //     renders the INV block at this step).
  paymentState?: string | null
  amountTotal?: number | string | null
  amountResidual?: number | string | null
  invoiceOrigin?: string | null

  // VI: Thông tin hoá đơn cho tab Chi tiết hoá đơn (chỉ đọc).
  // EN: Invoice information for the Invoice-details tab (read-only).
  invoiceDate?: string | null
  invoiceDateDue?: string | null
  invoicePaymentTermId?: number | null
  amountUntaxed?: number | string | null
  amountTax?: number | string | null
  amountTotalWords?: string | null
  currencyName?: string | null
  companyName?: string | null
  relatedPayments?: RelatedPaymentRecordType[] | null
  relatedOrders?: RelatedOrderRecordType[] | null

  // VI: Đơn mua liên quan của BILL (tra qua invoice_origin) — FE trỏ về chi tiết Yêu cầu báo giá.
  // EN: A BILL's related purchase orders (resolved via invoice_origin) — linked to the RFQ detail page.
  relatedPurchaseOrders?: RelatedOrderRecordType[] | null
}

type RelatedPaymentRecordType = {
  paymentId?: number | null
  name?: string | null
  date?: string | null
  journalName?: string | null
  amount?: number | string | null
  state?: string | null
  reconciledAmount?: number | string | null
}

type RelatedOrderRecordType = {
  orderId?: number | null
  name?: string | null

  // VI: Cột bảng Đơn liên quan (bản BE cũ chưa restart trả thiếu → FE hiện "—" thay vì lỗi).
  // EN: Related-orders table columns (an older BE build omits them → FE shows "—" instead of failing).
  dateOrder?: string | null
  partnerName?: string | null
  amountTotal?: number | string | null
  state?: string | null
}

// VI: Dòng đang sửa trên form — mọi ô nhập để dạng chuỗi, chỉ đổi sang số khi gửi BE (giữ nguyên cách gõ của người dùng).
// EN: A form line being edited — every input stays a string, converted to numbers only when sending to the BE (keeps the user's typing intact).
type EditableLineType = {
  accountId: string
  name: string
  partnerId: string
  dateMaturity: string
  debit: string
  credit: string
}

const emptyLine = (): EditableLineType => ({
  accountId: '',
  name: '',
  partnerId: '',
  dateMaturity: '',
  debit: '',
  credit: ''
})

// VI: Nhãn/màu chip trạng thái bút toán (draft/posted/cancel như Odoo account.move.state) — chỉ dùng làm
//     phương án dự phòng khi state không khớp bước nào của wordmark (như chi tiết phiếu lương).
// EN: Journal-entry state chip label/color (draft/posted/cancel like Odoo account.move.state) — only a fallback
//     when the state matches no wordmark step (like the payslip detail).
const journalEntryStateMeta = (state?: string | null) => {
  switch (state) {
    case 'posted':
      return { label: 'Đã ghi sổ', color: 'success' as const }
    case 'cancel':
      return { label: 'Đã hủy', color: 'error' as const }
    default:
      return { label: 'Nháp', color: 'default' as const }
  }
}

// VI: Nhãn trạng thái chứng từ payment cho bảng thanh toán liên quan (chuẩn hoá hoa/thường như danh sách
//     vì BE trả lẫn enum name/value tuỳ đường đọc).
// EN: Payment document-state label for the related-payments table (case-normalised like the list page
//     because BE surfaces mix enum names/values per read path).
const paymentDocumentStateLabel = (state?: string | null) => {
  switch (state?.toLowerCase()) {
    case 'posted':
      return 'Đã ghi sổ'
    case 'cancel':
      return 'Đã hủy'
    case 'draft':
      return 'Nháp'
    default:
      return state ?? '—'
  }
}

// VI: Nhãn trạng thái đơn bán cho bảng Đơn liên quan (từ vựng sale.order của Odoo 20 như trang Báo giá,
//     BE trả tên enum nên chuẩn hoá hoa/thường).
// EN: Sale-order state labels for the related-orders table (Odoo 20 sale.order vocabulary like the Quotation
//     page; the BE returns enum names, hence case normalisation).
const relatedSaleOrderStateLabel = (state?: string | null) => {
  switch (state?.toLowerCase()) {
    case 'draft':
      return 'Báo giá'
    case 'sent':
      return 'Báo giá đã gửi'
    case 'sale':
      return 'Đơn bán hàng'
    case 'done':
      return 'Hoàn thành'
    case 'cancel':
      return 'Đã hủy'
    default:
      return state ?? '—'
  }
}

// VI: Nhãn trạng thái đơn mua cho bảng Đơn mua liên quan (từ vựng purchase.order của Odoo 20 như trang
//     Yêu cầu báo giá, BE trả tên enum nên chuẩn hoá hoa/thường).
// EN: Purchase-order state labels for the related-purchase-orders table (Odoo 20 purchase.order vocabulary
//     like the RFQ page; the BE returns enum names, hence case normalisation).
const relatedPurchaseOrderStateLabel = (state?: string | null) => {
  switch (state?.toLowerCase()) {
    case 'draft':
      return 'RFQ'
    case 'sent':
      return 'RFQ đã gửi'
    case 'to approve':
      return 'Cần phê duyệt'
    case 'purchase':
      return 'Đơn mua hàng'
    case 'done':
      return 'Hoàn thành'
    case 'cancel':
      return 'Đã hủy'
    default:
      return state ?? '—'
  }
}

// VI: Ánh xạ state bút toán sang chỉ số bước trên wordmark 3 đoạn kiểu phiếu lương (Nháp → Đã ghi sổ → Đã hủy).
//     Trạng thái lạ trả -1: không đoạn nào sáng, header sẽ hiện chip trạng thái thay thế.
// EN: Map the journal-entry state to a step index on the payslip-style 3-segment wordmark (Draft → Posted → Cancelled).
//     Unknown states return -1: no segment is lit and the header falls back to a state chip.
function journalEntryStateStepIndex(state?: string | null): number {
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

// VI: Nhãn 3 đoạn wordmark theo tiếng Việt của trang (khác phiếu lương hiện nguyên giá trị state thô).
// EN: The 3 wordmark segment labels in this page's Vietnamese (unlike payslips, which show raw state values).
const JOURNAL_ENTRY_STATUS_STEPS = [
  { key: 'draft', label: 'Nháp' },
  { key: 'posted', label: 'Đã ghi sổ' },
  { key: 'cancel', label: 'Đã hủy' }
]

// VI: Wordmark trạng thái bút toán theo mẫu PayslipStatusBar của chi tiết phiếu lương: 3 đoạn mũi tên khít nhau,
//     đoạn hiện tại nền primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ
//     nhất — cả ba bo góc ngoài 2px qua clip-path, font chuẩn duy nhất của trang (0.85rem), màu theo theme sáng/tối. Kích thước thu nhỏ
//     một bậc so với mẫu phiếu lương (cao 28px thay 34px, bề ngang tối thiểu 84px thay 104px, đệm ngang giảm theo)
//     để cân đối với cỡ chữ bên trong đoạn; chiều cao đã chỉnh qua lại theo yêu cầu (26px → 30px → 28px).
// EN: Journal-entry status wordmark following the payslip detail's PayslipStatusBar mẫu: 3 tight arrow segments,
//     active segment strongest light primary tint + primary 600 text, past paler, upcoming most muted — all with
//     2px outer corners via clip-path, the page's single 0.85rem standard font, theme-aware colors. Sized one step down from the payslip
//     mẫu (28px tall instead of 34px, 84px minimum width instead of 104px, reduced horizontal padding) to balance
//     the text inside each segment; height adjusted back and forth as requested (26px → 30px → 28px).
const JournalEntryStatusBar = ({ state }: { state?: string | null }) => {
  const theme = useTheme()
  const activeIndex = journalEntryStateStepIndex(state)
  const isLight = theme.palette.mode === 'light'

  // VI: Góc ngoài cắt 2px trong polygon để tạo cảm giác bo tròn 2px (clip-path ghi đè border-radius thông thường).
  // EN: Outer corners are cut by 2px in the polygons to mimic a 2px radius (clip-path overrides border-radius).
  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label='Trạng thái bút toán'>
      {JOURNAL_ENTRY_STATUS_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex

        return (
          <Box
            key={step.key}
            sx={{
              // VI: Khoảng trống NHÌN THẤY giữa hai đoạn = độ sâu hõm mũi tên (8px) + độ chồng lấn (-6px) = 2px.
              // EN: The VISIBLE gap between segments = arrow notch depth (8px) + overlap (-6px) = 2px.
              ml: index === 0 ? 0 : '-6px',
              minWidth: { xs: 76, sm: 84 },
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: 1.5,
              pl: index === 0 ? 1.5 : 2.5,
              clipPath: clipPaths[index],
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY,
              fontSize: JOURNAL_TEXT_FONT_SIZE,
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

// VI: Nhãn + màu wordmark trạng thái thanh toán của hoá đơn INV/BILL theo payment_state của Odoo (chuẩn hoá hoa/thường).
// EN: INV/BILL payment-status wordmark label + palette by Odoo payment_state (case-normalised).
const paymentStatusWordmarkMeta = (paymentState?: string | null) => {
  switch (paymentState?.toLowerCase()) {
    case 'paid':
      return { label: 'Đã thanh toán', tone: 'success' as const }
    case 'partial':
      return { label: 'Thanh toán một phần', tone: 'warning' as const }
    case 'in_payment':
      return { label: 'Đang thanh toán', tone: 'warning' as const }
    case 'reversed':
      return { label: 'Đã đảo chiều', tone: 'grey' as const }
    case 'not_paid':
      return { label: 'Chưa thanh toán', tone: 'grey' as const }
    default:
      return null
  }
}

// VI: DẢI BĂNG CHÉO trạng thái thanh toán ở góc DƯỚI-BÊN PHẢI layout chi tiết (hoá đơn INV/BILL): một dải băng rộng
//     xoay -45° CẮT QUA HAI CẠNH layout (cạnh phải + cạnh dưới) tại góc dưới-phải, nền ĐẶC đậm theo trạng
//     thái, chữ TRẮNG IN HOA thường (500) cỡ chuẩn duy nhất của trang (0.85rem), nằm ở lớp dưới nội dung (z-index 1,
//     không nhận click) nên không cản thao tác. Băng rộng 256px và tâm băng đẩy sát góc hơn để nhãn dài
//     "THANH TOÁN MỘT PHẦN" nằm gọn trong đoạn băng nhìn thấy được, không bị khuất. Màu: chưa thanh toán
//     xám đậm, một phần/đang thanh toán cam đặc (warning), đã thanh toán xanh lá đặc (success), đã đảo chiều
//     xám đậm.
// EN: DIAGONAL RIBBON payment-status band at the detail layout's BOTTOM-RIGHT corner (INV/BILL invoices): a wide band
//     rotated -45° CUTTING ACROSS BOTH layout edges (right + bottom) at the bottom-right corner, SOLID bold
//     background by state with regular-weight (500) UPPERCASE white text at the page's single 0.85rem standard size,
//     layered under the content (z-index 1, click-through) so it never blocks interaction. The 256px band
//     sits closer to the corner so the long "THANH TOÁN MỘT PHẦN" label stays fully inside the visible
//     diagonal segment, never obscured. Colours: unpaid dark grey, partial/in-payment solid orange
//     (warning), paid solid green (success), reversed dark grey.
const PaymentStatusCornerRibbon = ({ paymentState }: { paymentState?: string | null }) => {
  const theme = useTheme()
  const meta = paymentStatusWordmarkMeta(paymentState)

  if (!meta) return null

  const solidBackground =
    meta.tone === 'success'
      ? theme.palette.success.main
      : meta.tone === 'warning'
        ? theme.palette.warning.main
        : theme.palette.grey[600]

  return (
    <Box
      aria-hidden='true'
      sx={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 210,
        height: 210,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1
      }}
    >
      <Box
        role='status'
        aria-label={`Trạng thái thanh toán: ${meta.label}`}
        sx={{
          position: 'absolute',
          bottom: 40,
          right: -66,
          width: 256,
          py: 1.25,
          transform: 'rotate(-45deg)',
          transformOrigin: 'center',
          textAlign: 'center',
          fontFamily:
            JOURNAL_TEXT_FONT_FAMILY,
          fontSize: JOURNAL_TEXT_FONT_SIZE,
          fontWeight: 500,
          letterSpacing: '0.09em',
          color: '#ffffff',
          backgroundColor: solidBackground,
          boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
          whiteSpace: 'nowrap'
        }}
      >
        {meta.label.toUpperCase()}
      </Box>
    </Box>
  )
}

// VI: Đổi chuỗi ô nhập số sang số (chấp nhận dấu phẩy thập phân kiểu Việt Nam); rỗng/lạ → 0.
// EN: Converts a numeric input string to a number (accepts the Vietnamese decimal comma); empty/invalid → 0.
const parseAmount = (value: string) => {
  const parsed = parseFloat(value.replace(',', '.'))

  return Number.isFinite(parsed) ? parsed : 0
}

// VI: Định dạng số tiền vi-VN (tối đa 2 chữ số lẻ để khớp số liệu BigDecimal từ BE).
// EN: Formats money in vi-VN (up to 2 decimals to match BigDecimal figures from the BE).
const formatMoney = (value: number) =>
  new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(value)

// VI: Trang chi tiết bút toán (chỉnh sửa) và tạo bút toán mới — cùng một form theo sườn trang chi tiết sản phẩm
//     (header cố định nút quay lại 32px + nút Ghi sổ icon 36px — bấm vào tự kiểm tra cân bằng, lưu và ghi sổ luôn,
//     không còn nút Lưu riêng — các tab dùng trọn bộ định dạng chuẩn, lưới cột 1→2→3).
//     Không có entryId = tạo mới (BE tạo ở trạng thái Nháp); có entryId = xem/sửa (/entries/[id]) — bút toán đã
//     ghi sổ/huỷ chỉ xem được và đưa về nháp mới sửa tiếp được (đúng hành vi Odoo).
// EN: Journal-entry detail (edit) and journal-entry creation — one shared form on the product-detail skeleton
//     (fixed header with 32px back + 36px Save buttons, tabs in the full standard bundle, 1→2→3 column grid).
//     No entryId = create mode (the BE creates it as Draft); with entryId = view/edit (/entries/[id]) — posted/
//     cancelled entries are read-only and must be reset to draft before editing again (as in Odoo).
const ButToanDetail = ({ entryId }: { entryId?: string }) => {
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  // VI: Sau khi lưu lần đầu ở chế độ tạo mới, id bút toán vừa tạo được giữ tại đây để nút Ghi sổ đăng tiếp trên
  //     cùng trang mà không cần điều hướng — chế độ tạo mới suy ra từ cả entryId của route lẫn id đã lưu này.
  // EN: After the first save in create mode, the new entry id is kept here so the Post button can continue on the
  //     same page without navigation — create mode derives from both the route entryId and this saved id.
  const [savedEntryId, setSavedEntryId] = useState<number | null>(null)

  const isCreate = !entryId && savedEntryId == null

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<JournalEntryRecordType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [acting, setActing] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Lý do lần lưu gần nhất bị chặn/lỗi từ BE, hiện bằng dòng chữ đỏ ngay dưới header (không Alert) — chặn lưu
  //     từng dừng lặng khiến người dùng tưởng đã lưu mà không thấy nút Ghi sổ/bút toán mới (thiếu sổ nhật ký).
  // EN: Reason of the latest blocked/failed save, shown as a red line right under the header (no Alert) — blocked
  //     saves used to stop silently, leaving users thinking they had saved with no Post button/new list row.
  const [saveError, setSaveError] = useState<string>('')

  // VI: Trang này không dùng Alert thông báo (theo yêu cầu): phản hồi luồng nằm ở wordmark trạng thái (lưu/ghi sổ/
  //     hủy/đưa về nháp đều đổi đoạn sáng) và dòng kiểm tra cân bằng dưới bảng dòng; lý do chặn lưu hiện ở dòng lỗi
  //     ngay dưới header (saveError) thay vì dừng lặng.
  // EN: This page uses no notification Alerts (as requested): flow feedback lives in the status wordmark (save/post/
  //     cancel/reset all move the lit segment) and the balance-check line under the items table; the reason a save
  //     was blocked shows on the error line right under the header (saveError) instead of stopping silently.
  const [resetDialogOpen, setResetDialogOpen] = useState<boolean>(false)
  const [cancelDialogOpen, setCancelDialogOpen] = useState<boolean>(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)

  // VI: Các field header của bút toán trên form.
  // EN: The entry header fields on the form.
  const [journalId, setJournalId] = useState<string>('')
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10))
  const [ref, setRef] = useState<string>('')
  const [partnerId, setPartnerId] = useState<string>('')

  // VI: Các dòng hạng mục bút toán đang sửa (tab Hạng mục bút toán).
  // EN: The journal-item lines being edited (Journal Items tab).
  const [lines, setLines] = useState<EditableLineType[]>([emptyLine(), emptyLine()])

  // VI: Cột nào đang hiện trong bảng hạng mục bút toán (Tài khoản luôn hiện; các cột còn lại bật/tắt qua nút chọn cột
  //     trên bảng). Ẩn một cột chỉ ẩn hiển thị — dữ liệu của cột đó vẫn được gửi khi lưu.
  // EN: Which columns are visible in the journal-items table (Account always shown; the rest toggled via the table's
  //     column-picker button). Hiding a column only hides it — its data is still sent on save.
  const [visibleLineColumns, setVisibleLineColumns] = useState({
    name: true,
    partner: true,
    dateMaturity: true,
    debit: true,
    credit: true
  })

  const [columnPickerAnchorEl, setColumnPickerAnchorEl] = useState<HTMLElement | null>(null)

  // VI: Danh sách lựa chọn cho các select (sổ nhật ký/tài khoản/đối tác) tải một lần lúc mở trang.
  // EN: Option lists for the selects (journals/accounts/partners) loaded once when the page opens.
  const [journals, setJournals] = useState<JournalOptionType[]>([])
  const [accounts, setAccounts] = useState<AccountOptionType[]>([])
  const [partners, setPartners] = useState<PartnerOptionType[]>([])

  // VI: Bút toán đã ghi sổ/huỷ là chỉ đọc (đúng Odoo: phải đưa về nháp mới sửa được). Chứng từ không phải
  //     bút toán tay (hoá đơn/bill — moveType khác 'entry') luôn chỉ đọc ở trang này: sửa/ghi sổ/huỷ/xoá
  //     thuộc luồng nghiệp vụ hoá đơn, endpoint journal-entries chỉ xử lý 'entry' cho các thao tác đó;
  //     riêng Đưa về nháp đi qua endpoint reset mọi loại chứng từ (chỉ rào theo trạng thái như Odoo).
  //     Bút toán thanh toán (entry gắn payment, đã đối soát) sửa được như bút toán tay thường ở trạng
  //     thái nháp: BE tự gỡ đối soát khi đổi tài khoản/số tiền/ngày của dòng đã đối soát (đúng Odoo).
  // EN: Posted/cancelled entries are read-only (as in Odoo: reset to draft before editing again).
  //     Non-manual documents (invoices/bills — moveType other than 'entry') are always read-only here:
  //     edit/post/cancel/delete belong to the invoice flows and the journal-entries endpoints only handle
  //     'entry' for those; only Reset-to-draft goes through the all-types reset endpoint (state-guarded
  //     like Odoo). Payment entries (payment-tied, reconciled entries) edit like ordinary manual entries
  //     in draft: the BE unreconciles itself when account/amount/date on a reconciled line changes (as Odoo).
  const isManualEntry = record?.moveType == null || record.moveType === 'entry'
  const isReadonly = !isCreate && record != null && (record.state !== 'draft' || !isManualEntry)

  // VI: Bản ghi đang mở có dòng gắn payment hoặc đã đối soát (chỉ hiện dòng cảnh báo ở trạng thái nháp sửa
  //     được — xem khối hint ngay dưới header).
  // EN: The opened record has payment-tied or reconciled lines (the warning line below the header only
  //     shows for an editable draft — see the hint block there).
  const hasPaymentOrReconciledLine = (record?.lines ?? []).some(line => line.paymentId != null || line.reconciled === true)

  // VI: Hoá đơn bán INV (out_invoice) và hoá đơn mua BILL (in_invoice) dùng chung một bộ hiển thị hoá đơn
  //     trên trang chi tiết này: dải băng trạng thái thanh toán, khối còn nợ/đã thanh toán + thanh toán liên
  //     quan ở tab Thông tin chung, và tab Chi tiết hoá đơn — chỉ khác nhãn còn nợ (phải thu/phải trả) và đơn
  //     liên quan (đơn bán/đơn mua). BE suy paymentState/amountResidual/relatedPayments từ dòng + partial thật
  //     cho mọi loại hoá đơn (isInvoiceMoveType), FE chỉ trình bày.
  // EN: Customer invoices INV (out_invoice) and vendor bills BILL (in_invoice) share one invoice presentation on
  //     this detail page: the payment-status ribbon, the open/settled amounts + related payments block on the
  //     General tab, and the Invoice-details tab — differing only in the residual label (receivable/payable) and
  //     the related order (sale/purchase). The BE derives paymentState/amountResidual/relatedPayments from live
  //     lines + partials for every invoice type; the FE only presents them.
  const isCustomerInvoice = record?.moveType === 'out_invoice'
  const isVendorBill = record?.moveType === 'in_invoice'
  const isInvoice = isCustomerInvoice || isVendorBill

  // VI: Nhãn số còn nợ theo phía hoá đơn: INV là khoản phải thu, BILL là khoản phải trả.
  // EN: The open-residual label by invoice side: a receivable for INV, a payable for BILL.
  const residualLabel = isVendorBill ? 'Còn phải trả' : 'Còn phải thu'

  // VI: Tiền tố ngôn ngữ từ pathname hiện tại để dựng path tuyệt đối khi nhảy nhóm menu (cách thay-đoạn-slug cũ
  //     chỉ đúng khi trang đích cùng nhóm path; trang này nay còn mở từ /accounting/customer-invoices|vendor-bills).
  // EN: The locale prefix from the current pathname to build absolute paths across menu groups (the old
  //     slug-swap only worked within one path group; this page also opens from /accounting/customer-invoices|vendor-bills now).
  const localePrefix = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`

  // VI: Mở chi tiết đơn bán liên quan (INV → trang Báo giá) / đơn mua liên quan (BILL → trang Yêu cầu báo giá).
  // EN: Opens a related sale order (INV → quotation page) / purchase order (BILL → RFQ page).
  const openSaleOrder = (orderId: number) => {
    router.push(`${localePrefix}/demo/baogia/${orderId}`)
  }

  const openPurchaseOrder = (orderId: number) => {
    router.push(`${localePrefix}/demo/yeucaubaogia/${orderId}`)
  }

  // VI: Mở chi tiết chứng từ thanh toán của một payment trong bảng Thanh toán liên quan (trang Chứng từ thanh toán).
  // EN: Opens the payment detail of a related payment (Payments page).
  const openPayment = (paymentId: number) => {
    router.push(`${localePrefix}/accounting/customer-payments/${paymentId}`)
  }

  // VI: Đổ một bản ghi BE vào toàn bộ state của form (dùng chung sau tải trang/sửa/ghi sổ/đưa về nháp).
  // EN: Applies a BE record to all form state (shared after load/save/post/reset).
  const applyRecord = (entry: JournalEntryRecordType) => {
    setSaveError('')
    setRecord(entry)
    setJournalId(entry.journalId != null ? String(entry.journalId) : '')
    setDate(entry.date ? String(entry.date).slice(0, 10) : new Date().toISOString().slice(0, 10))
    setRef(entry.ref ?? '')
    setPartnerId(entry.partnerId != null ? String(entry.partnerId) : '')
    setLines(
      (entry.lines ?? []).map(line => {
        const debit = line.debit != null ? Number(line.debit) : 0
        const credit = line.credit != null ? Number(line.credit) : 0

        return {
          accountId: line.accountId != null ? String(line.accountId) : '',
          name: line.name ?? '',
          partnerId: line.partnerId != null ? String(line.partnerId) : '',
          dateMaturity: line.dateMaturity ? String(line.dateMaturity).slice(0, 10) : '',
          debit: debit > 0 ? String(debit) : '',
          credit: credit > 0 ? String(credit) : ''
        }
      })
    )
  }

  // VI: Tải một danh sách lựa chọn master-data; lỗi ở nguồn phụ này không được làm hỏng trang (select rỗng vẫn dùng được).
  // EN: Loads one master-data option list; a failure in this auxiliary source must not break the page (selects stay usable).
  const loadOptions = async (path: string) => {
    try {
      const res = await fetch(`${erpUrl}${path}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return []

      const json = await res.json().catch(() => null)

      if (json?.success === false) return []

      return (json?.data?.items ?? []) as JournalOptionType[]
    } catch {
      return []
    }
  }

  async function loadData() {
    setLoading(true)


    try {
      const [journalOptions, accountOptions, partnerOptions] = await Promise.all([
        loadOptions('/api/config/journals?limit=100&offset=0'),
        loadOptions('/api/config/accounts?limit=500&offset=0') as Promise<AccountOptionType[]>,
        loadOptions('/api/config/partners?limit=500&offset=0') as Promise<PartnerOptionType[]>
      ])

      setJournals(journalOptions)
      setAccounts(accountOptions)
      setPartners(partnerOptions)

      // VI: Chế độ tạo mới không tải bản ghi — form trống với 2 dòng trắng chờ nhập.
      // EN: Create mode loads no record — an empty form with 2 blank lines ready to fill.
      if (isCreate) {
        return
      }

      const res = await fetch(`${erpUrl}/acc/journal-entries/${entryId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      applyRecord(json?.data as JournalEntryRecordType)
    } catch {
      // VI: Không hiện Alert theo yêu cầu — tải thất bại thì form trống đứng yên (người dùng tải lại trang).
      // EN: No Alert as requested — a failed load leaves the empty form standing (the user reloads the page).
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entryId])

  // VI: Sửa một ô của một dòng hạng mục bút toán (theo vị trí).
  // EN: Edits one cell of one journal-item line (by position).
  const updateLine = (index: number, patch: Partial<EditableLineType>) => {
    setLines(prev => prev.map((line, lineIndex) => (lineIndex === index ? { ...line, ...patch } : line)))
  }

  // VI: Tổng Nợ/Có suy từ các dòng đang sửa trên form (để hiện chân bảng + kiểm tra cân bằng trước khi lưu,
  //     đúng quy tắc BE: tối thiểu 2 dòng, mỗi dòng một phía dương, tổng Nợ = tổng Có tuyệt đối).
  // EN: Debit/credit totals derived from the lines being edited (shown in the footer + checked before acting,
  //     mirroring the BE rules: at least 2 lines, exactly one positive side each, total debit exactly equals total credit).
  const totalDebit = lines.reduce((sum, line) => sum + parseAmount(line.debit), 0)
  const totalCredit = lines.reduce((sum, line) => sum + parseAmount(line.credit), 0)

  const balanced =
    lines.length >= 2 &&
    Math.round(totalDebit * 100) === Math.round(totalCredit * 100) &&
    lines.every(line => line.accountId && parseAmount(line.debit) + parseAmount(line.credit) > 0)

  // VI: Lưu bút toán nháp (tạo mới qua POST hoặc sửa qua PUT) sau khi đã vượt qua toàn bộ kiểm tra cân bằng phía
  //     dưới; trả về bản ghi đã lưu hoặc null khi bị chặn (kèm lý do ở saveError hiện ngay dưới header, không lưu).
  // EN: Saves the draft entry (create via POST or edit via PUT) after passing every balance check below;
  //     returns the saved record, or null when blocked (reason in saveError shown right under the header; nothing saved).
  async function saveEntry(): Promise<JournalEntryRecordType | null> {
    if (isReadonly) return null

    setSaveError('')

    // VI: Mỗi điều kiện chặn lưu đều ghi rõ lý do vào saveError (hiện ngay dưới header, không Alert) thay vì dừng
    //     lặng: thiếu sổ nhật ký từng khiến người dùng tưởng đã lưu mà nút Ghi sổ không hiện, bút toán không có
    //     trong danh sách.
    // EN: Every blocking condition writes its reason into saveError (shown right under the header, no Alert)
    //     instead of stopping silently: a missing journal once made users think they had saved while no Post
    //     button appeared and no new row showed in the list.
    if (!journalId) {
      setSaveError('Chưa chọn sổ nhật ký.')

      return null
    }

    if (!date) {
      setSaveError('Chưa chọn ngày bút toán.')

      return null
    }

    if (lines.length < 2) {
      setSaveError('Bút toán cần tối thiểu 2 dòng.')

      return null
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const debit = parseAmount(line.debit)
      const credit = parseAmount(line.credit)

      if (!line.accountId) {
        setSaveError(`Dòng ${i + 1} chưa chọn tài khoản.`)

        return null
      }

      if (debit < 0 || credit < 0) {
        setSaveError(`Dòng ${i + 1}: số tiền không được âm.`)

        return null
      }

      if ((debit > 0) === (credit > 0)) {
        setSaveError(`Dòng ${i + 1} cần đúng một phía Nợ hoặc Có lớn hơn 0.`)

        return null
      }
    }

    if (Math.round(totalDebit * 100) !== Math.round(totalCredit * 100)) {
      setSaveError(`Tổng Nợ (${formatMoney(totalDebit)}) chưa bằng Tổng Có (${formatMoney(totalCredit)}).`)

      return null
    }



    // VI: Payload theo CreateJournalEntryRequest phía Java (tạo/sửa dùng chung); các dòng gửi kèm tài khoản theo id.
    // EN: Payload per the Java CreateJournalEntryRequest (shared by create/edit); lines carry accounts by id.
    const payload = {
      journalId: Number(journalId),
      date,
      ref: ref.trim() || null,
      partnerId: partnerId ? Number(partnerId) : null,
      lines: lines.map(line => ({
        accountId: Number(line.accountId),
        debit: parseAmount(line.debit),
        credit: parseAmount(line.credit),
        name: line.name.trim() || null,
        partnerId: line.partnerId ? Number(line.partnerId) : null,
        dateMaturity: line.dateMaturity || null
      }))
    }

    try {
      const res = await fetch(isCreate ? `${erpUrl}/acc/journal-entries` : `${erpUrl}/acc/journal-entries/${record?.id}`, {
        method: isCreate ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      return json?.data as JournalEntryRecordType
    } catch (exception) {
      // VI: Lưu thất bại (vd BE từ chối): hiện thông điệp của BE ở dòng lỗi dưới header (vẫn không Alert) — form
      //     giữ nguyên dữ liệu đang nhập để sửa tiếp.
      // EN: Save failed (e.g. BE rejection): show the BE message on the error line under the header (still no
      //     Alert) — the form keeps the entered data for fixing.
      setSaveError(exception instanceof Error ? exception.message : 'Lưu bút toán thất bại.')

      return null
    }
  }

  // VI: Nút Lưu ở chế độ tạo mới (icon đĩa mềm): lưu bút toán thành bản NHÁP trước (POST qua saveEntry; giữ id
  //     vừa tạo trong savedEntryId + nạp bản nháp lên form để ở lại trang này sửa tiếp) — nút Ghi sổ chỉ xuất
  //     hiện sau khi đã lưu, tức trang tạo mới bắt buộc lưu trước khi ghi sổ.
  // EN: The Save button in create mode (floppy icon): saves the entry as a DRAFT first (POST via saveEntry; keeps
  //     the new id in savedEntryId and loads the draft onto the form so the page stays here for further edits) —
  //     the Post button only appears after saving, i.e. create mode must save before posting.
  async function handleSaveDraft() {
    if (!isCreate || acting) return

    setActing(true)

    const saved = await saveEntry()

    setActing(false)

    if (!saved) return

    setSavedEntryId(saved.id)
    applyRecord(saved)
  }

  // VI: Nút Ghi sổ (icon ổ khoá) ở chế độ sửa nháp: kiểm tra toàn bộ điều kiện cân bằng kép trong saveEntry; đạt
  //     thì tự động lưu các sửa đổi (PUT) rồi đăng ghi sổ luôn (POST /acc/journal-entries/{id}/post — BE kiểm
  //     tra khoá sổ và cấp số chứng từ). Ghi sổ thất bại sau khi đã lưu thì nạp bản nháp đã lưu lên form, không
  //     hiện Alert — người dùng sửa tiếp rồi ghi sổ lại. Chế độ tạo mới chưa lưu không dùng nút này (phải Lưu trước).
  // EN: The Post button (lock icon) in draft-edit mode: checks every double-entry balance rule in saveEntry; when
  //     valid it auto-saves the edits (PUT) and posts immediately (POST /acc/journal-entries/{id}/post — the BE
  //     checks lock dates and assigns the entry number). A post failure after saving reloads the saved draft onto
  //     the form with no Alert — fix and press Post again. Unsaved create mode does not use this button (Save first).
  async function handleSaveAndPost() {
    // VI: Chứng từ không phải bút toán tay (hoá đơn/bill): đăng thẳng không qua PUT sửa dòng (PUT chỉ dành
    //     cho 'entry' — sửa dòng hoá đơn thuộc luồng hoá đơn riêng). Dòng giữ nguyên từ lúc đưa về nháp
    //     nên ghi sổ trực tiếp qua POST /post là an toàn và đối xứng với Đưa về nháp.
    // EN: Non-manual documents (invoices/bills): post directly without the edit PUT (PUT is 'entry'-only —
    //     invoice-line editing belongs to the invoice flows). Lines are untouched since the reset, so a
    //     direct POST /post is safe and symmetric with Reset-to-Draft.
    if (!isCreate && !isManualEntry) {
      if (acting || record?.state !== 'draft') return

      setActing(true)

      try {
        const res = await fetch(`${erpUrl}/acc/journal-entries/${record.id}/post`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        })

        const json = await res.json().catch(() => null)

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
        }

        applyRecord(json?.data as JournalEntryRecordType)
      } catch (exception) {
        setSaveError(exception instanceof Error ? exception.message : 'Ghi sổ thất bại.')
      } finally {
        setActing(false)
      }

      return
    }

    if (isReadonly) return

    setActing(true)


    const saved = await saveEntry()

    if (!saved) {
      setActing(false)

      return
    }

    // VI: Phòng hờ giữ id của bản ghi (thường đã nằm trong savedEntryId từ nút Lưu ở tạo mới) để các lần bấm tiếp
    //     theo (sau khi đưa về nháp) đi đúng bản ghi này.
    // EN: Safety net keeping the record id (usually already in savedEntryId from the create-mode Save button) so
    //     later clicks (after a reset to draft) target this record.
    if (savedEntryId == null) {
      setSavedEntryId(saved.id)
    }

    applyRecord(saved)

    try {
      const res = await fetch(`${erpUrl}/acc/journal-entries/${saved.id}/post`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      applyRecord(json?.data as JournalEntryRecordType)
    } catch {
      // VI: Ghi sổ thất bại sau khi đã lưu (vd khoá sổ): bản nháp đã lưu vẫn nằm trên form (đã nạp trước đó) —
      //     không Alert; người dùng sửa rồi bấm Ghi sổ lại.
      // EN: Post failed after saving (e.g. lock date): the saved draft stays on the form (applied above) — no Alert;
      //     fix and press Post again.
    } finally {
      setActing(false)
    }
  }

  // VI: Đưa bút toán đã ghi sổ/huỷ về nháp (POST /acc/journal-entries/{id}/draft) sau khi xác nhận ở dialog.
  // EN: Resets a posted/cancelled entry back to draft (POST /acc/journal-entries/{id}/draft) after dialog confirmation.
  async function handleResetToDraft() {
    if (!record) return

    setActing(true)


    try {
      const res = await fetch(`${erpUrl}/acc/journal-entries/${record.id}/draft`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setResetDialogOpen(false)
      applyRecord(json?.data as JournalEntryRecordType)
    } catch (exception) {
      // VI: Đưa về nháp bị BE chặn (chỉ khi chứng từ không ở trạng thái posted/cancel — đúng rào duy nhất
      //     của button_draft trong Odoo; đã thanh toán/đối soát vẫn đưa về nháp được): hiện nguyên thông
      //     điệp BE ở dòng lỗi dưới header thay vì nuốt lặng như trước.
      // EN: Reset rejected by the BE (only when not posted/cancelled — Odoo button_draft's sole guard;
      //     paid/reconciled documents still reset fine): show the BE message on the error line under the
      //     header instead of failing silently as before.
      setSaveError(exception instanceof Error ? exception.message : 'Đưa về nháp thất bại.')
      setResetDialogOpen(false)
    } finally {
      setActing(false)
    }
  }

  // VI: Hủy bút toán nháp (POST /acc/journal-entries/{id}/cancel) sau khi xác nhận ở dialog: wordmark chuyển sang
  //     đoạn Đã hủy và nút Xóa xuất hiện ở hàng nút (thay nút Hủy) để xóa hẳn bút toán.
  // EN: Cancels a draft entry (POST /acc/journal-entries/{id}/cancel) after dialog confirmation: the wordmark moves
  //     to the Cancelled segment and the Delete button appears in the button row (replacing the Cancel button) to
  //     remove the entry for good.
  async function handleCancelEntry() {
    if (!record) return

    setActing(true)

    try {
      const res = await fetch(`${erpUrl}/acc/journal-entries/${record.id}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setCancelDialogOpen(false)
      applyRecord(json?.data as JournalEntryRecordType)
    } catch {
      setCancelDialogOpen(false)
    } finally {
      setActing(false)
    }
  }

  // VI: Xoá bút toán ĐÃ HỦY khỏi trang chi tiết (DELETE /acc/journal-entries/{id}) rồi quay về danh sách — bút toán
  //     nháp chưa hủy thì chưa xóa được, nút Xóa chỉ hiện ở trạng thái Đã hủy.
  // EN: Deletes a CANCELLED entry from the detail page (DELETE /acc/journal-entries/{id}), then returns to the
  //     list — an uncancelled draft cannot be deleted yet; the Delete button only shows in the Cancelled state.
  async function handleDelete() {
    if (!record) return

    setDeleting(true)


    try {
      const res = await fetch(`${erpUrl}/acc/journal-entries/${record.id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      router.push(pathname.replace(/\/[^/]+$/, ''))
    } catch {
      setDeleteDialogOpen(false)
    } finally {
      setDeleting(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const postLabel = acting ? 'Đang ghi sổ…' : 'Ghi sổ'

  const saveLabel = acting ? 'Đang lưu…' : 'Lưu bút toán'

  // VI: Tên hiển thị của bản ghi ở tiêu đề/dialog: nháp chưa ghi sổ có name='/' từ BE (số chứng từ chưa cấp) nên
  //     hiện #id thay cho '/'; ô Số chứng từ ở tab Thông tin chung vẫn hiện '/' như cũ.
  // EN: Display name for the heading/dialogs: an unposted draft carries BE name='/' (no entry number yet), so show
  //     #id instead of '/'; the Entry Number field on the General tab still shows '/' as before.
  const recordDisplayName =
    record && record.name && record.name !== '/' ? record.name : record ? `#${record.id}` : ''

  // VI: Sổ nhật ký của bản ghi có thể đã lưu trữ/không nằm trong 100 sổ đầu — bổ sung chính sổ đó vào select
  //     để form không mất giá trị khi lưu (nhãn lấy từ journalName BE trả về nếu có).
  // EN: A record's journal may be archived/outside the first 100 — add that very journal to the select so
  //     acting never loses the value (label from the BE-returned journalName when present).
  const journalOptions =
    record?.journalId != null && !journals.some(journal => journal.id === record.journalId)
      ? [...journals, { id: record.journalId, name: record.journalName ?? null, code: null }]
      : journals

  // VI: Tài khoản để chọn trên dòng: chỉ tài khoản đang dùng cho dòng mới; tài khoản của dòng cũ đã lưu trữ
  //     (không có trong danh sách đang dùng) được bổ sung làm lựa chọn riêng để không mất giá trị khi lưu.
  // EN: Account choices per line: active accounts only for new lines; a legacy archived account from an existing
  //     line (absent from the active list) is appended so its value survives acting.
  const activeAccounts = accounts.filter(account => account.active !== false)

  const missingAccountIds = Array.from(new Set(lines.map(line => line.accountId).filter(Boolean))).filter(
    id => !activeAccounts.some(account => String(account.id) === id)
  )

  const accountOptions: AccountOptionType[] = [
    ...activeAccounts,
    ...missingAccountIds.map(id => {
      const fromRecord = record?.lines?.find(line => String(line.accountId) === id)

      return { id: Number(id), code: fromRecord?.accountCode ?? null, name: null, active: false }
    })
  ]

  const accountLabel = (account: AccountOptionType) =>
    account.code || account.name ? [account.code, account.name].filter(Boolean).join(' — ') : `#${account.id}`

  // VI: Đối tác để chọn (header + dòng): bổ sung đối tác đã lưu trong bản ghi nếu không nằm trong danh sách tải về.
  // EN: Partner choices (header + lines): append partners already saved on the record when absent from the loaded list.
  const missingPartnerIds = Array.from(
    new Set([
      ...lines.map(line => line.partnerId).filter(Boolean),
      ...(partnerId ? [partnerId] : [])
    ])
  ).filter(id => !partners.some(partner => String(partner.id) === id))

  const partnerOptions: PartnerOptionType[] = [
    ...partners,
    ...missingPartnerIds.map(id => {
      const fromHeader = String(record?.partnerId ?? '') === id ? record?.partnerName : null
      const fromLine = record?.lines?.find(line => String(line.partnerId) === id)?.partnerName

      return { id: Number(id), name: fromLine ?? fromHeader ?? null }
    })
  ]

  const partnerLabel = (partner: PartnerOptionType) => partner.name ?? `#${partner.id}`

  if (loading) {
    return (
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
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </Card>
    )
  }

  const stateMeta = journalEntryStateMeta(record?.state)

  // VI: Font/cỡ cho các bảng chỉ đọc (khối hoá đơn ở tab Thông tin chung + tab Chi tiết hoá đơn): ô bảng theo
  //     chuẩn font duy nhất của trang (system-sans, 0.85rem — cùng cỡ với wordmark, dải băng, ô nhập/nhãn và
  //     mọi text còn lại trên trang; xem hằng JOURNAL_TEXT_* đầu file), màu chữ đậm nhất.
  // EN: Font/size for the read-only tables (INV block on the General tab + Invoice-details tab): cells follow
  //     the page's single font standard (system-sans, 0.85rem — the same size as the wordmark, ribbon,
  //     inputs/labels and every other text on the page; see the JOURNAL_TEXT_* constants at the top) in the
  //     strongest text color.
  const invoiceTableSx = (theme: Theme) => ({
    '& .MuiTableCell-root': {
      fontSize: JOURNAL_TEXT_FONT_SIZE,
      fontFamily:
        JOURNAL_TEXT_FONT_FAMILY,
      color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
    }
  })

  // VI: Bảng đơn liên quan dùng chung cho hai phía hoá đơn: INV lấy relatedOrders (đơn bán), BILL lấy
  //     relatedPurchaseOrders (đơn mua) — nhãn cột/nút mở theo phía, cấu trúc bảng giống Thanh toán liên quan.
  // EN: The related-orders table is shared by both invoice sides: INV reads relatedOrders (sale orders), BILL
  //     reads relatedPurchaseOrders (purchase orders) — column labels and the open action follow the side, with
  //     the same table structure as Related Payments.
  const relatedOrdersForInvoice = isVendorBill ? (record?.relatedPurchaseOrders ?? []) : (record?.relatedOrders ?? [])
  const relatedOrdersHeading = isVendorBill ? 'Đơn mua liên quan' : 'Đơn liên quan'
  const relatedOrderNumberLabel = isVendorBill ? 'Số đơn mua' : 'Số đơn bán'
  const relatedOrderPartnerLabel = isVendorBill ? 'Nhà cung cấp' : 'Khách hàng'
  const relatedOrderStateLabelFn = isVendorBill ? relatedPurchaseOrderStateLabel : relatedSaleOrderStateLabel
  const openRelatedOrder = (orderId: number) => (isVendorBill ? openPurchaseOrder(orderId) : openSaleOrder(orderId))

  // VI: Tab Thông tin chung: các field header của bút toán theo lưới cột chuẩn 1→2→3 cột như trang sản phẩm.
  // EN: General tab: the entry header fields on the standard 1→2→3 column grid like the product page.
  const generalTabContent = (
    <>
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={4}>
        {/* VI: Số chứng từ do BE cấp khi ghi sổ (bản nháp là "/") — chỉ đọc.
            EN: The entry number is assigned by the BE on posting (drafts show "/") — read-only. */}
        <TextField
          fullWidth
          size='small'
          label='Số chứng từ'
          value={isCreate ? '/' : record?.name ?? '/'}
          disabled
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>Sổ nhật ký</InputLabel>
          <Select
            label='Sổ nhật ký'
            value={journalId}
            MenuProps={journalSelectMenuProps}
            disabled={isReadonly || acting}
            onChange={event => setJournalId(event.target.value)}
          >
            {journalOptions.map(journal => (
              <MenuItem key={journal.id} value={String(journal.id)}>
                {journal.name ?? `Sổ #${journal.id}`}
                {journal.code ? ` (${journal.code})` : ''}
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
          label='Ngày bút toán'
          value={date}
          disabled={isReadonly || acting}
          InputLabelProps={{ shrink: true }}
          onChange={event => setDate(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          label='Tham chiếu'
          placeholder='VD: HD-001, QĐ vay…'
          value={ref}
          disabled={isReadonly || acting}
          onChange={event => setRef(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>Đối tác</InputLabel>
          <Select
            label='Đối tác'
            value={partnerId}
            MenuProps={journalSelectMenuProps}
            disabled={isReadonly || acting}
            onChange={event => setPartnerId(event.target.value)}
          >
            <MenuItem value=''>—</MenuItem>
            {partnerOptions.map(partner => (
              <MenuItem key={partner.id} value={String(partner.id)}>
                {partnerLabel(partner)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
    </Grid>

      {/* VI: Khối riêng cho hoá đơn (INV bán / BILL mua đối xứng nhau): số còn nợ (phải thu với INV, phải trả
          với BILL) + đã thanh toán (chỉ đọc) và bảng thanh toán liên quan — mirror các smart button/status của
          form hoá đơn Odoo. Số liệu BE tính ở DTO chi tiết (paymentState/amountResidual/relatedPayments); hoá
          đơn nháp chưa có đối soát nào hiển thị "Chưa thanh toán" với còn nợ = tổng. Bảng đơn liên quan nằm
          ngay dưới bảng thanh toán trong cùng khối này, nhãn/link đổi theo phía hoá đơn.
          EN: Invoice-only block (INV sales / BILL purchases mirrored): the open residual (receivable for INV,
          payable for BILL) + settled amount (read-only) and the related-payments table — mirrors the Odoo
          invoice form's status/smart buttons. The BE computes the figures in the detail DTO; a draft invoice
          with no reconciliation shows "Chưa thanh toán" with the full residual. The related-orders table sits
          right below the payments table in this same block, with labels/links following the invoice side. */}
      {isInvoice && (
        <Box sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size='small'
                label={residualLabel}
                value={record?.amountResidual != null ? formatMoney(Number(record.amountResidual)) : '—'}
                disabled
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size='small'
                label='Đã thanh toán'
                value={
                  record?.amountTotal != null && record?.amountResidual != null
                    ? formatMoney(Number(record.amountTotal) - Number(record.amountResidual))
                    : '—'
                }
                disabled
              />
            </Grid>
          </Grid>

          <Typography variant='subtitle2' sx={{
              fontWeight: 600,
              mt: 3,
              mb: 1,
              fontSize: JOURNAL_TEXT_FONT_SIZE,
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY
            }}>
            Thanh toán liên quan
          </Typography>
          {(record?.relatedPayments?.length ?? 0) > 0 ? (
            <Table size='small' sx={invoiceTableSx}>
              <TableHead>
                <TableRow>
                  <TableCell>Chứng từ thanh toán</TableCell>
                  <TableCell>Ngày</TableCell>
                  <TableCell>Sổ nhật ký</TableCell>
                  <TableCell align='right'>Số tiền</TableCell>
                  <TableCell align='right'>Đã đối soát với hoá đơn này</TableCell>
                  <TableCell>Trạng thái</TableCell>
                  <TableCell sx={{ width: 40 }} />
                </TableRow>
              </TableHead>
              <TableBody>
                {(record?.relatedPayments ?? []).map(payment => (
                  <TableRow
                    key={payment.paymentId ?? payment.name}
                    hover={payment.paymentId != null}
                    title={payment.paymentId != null ? 'Mở chi tiết chứng từ thanh toán này' : undefined}
                    onClick={payment.paymentId != null ? () => openPayment(payment.paymentId as number) : undefined}
                    sx={{ cursor: payment.paymentId != null ? 'pointer' : 'default' }}
                  >
                    <TableCell>{payment.name ?? `Payment #${payment.paymentId ?? ''}`}</TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      {payment.date ? String(payment.date).slice(0, 10) : '—'}
                    </TableCell>
                    <TableCell>{payment.journalName ?? '—'}</TableCell>
                    <TableCell align='right'>
                      {payment.amount != null ? formatMoney(Number(payment.amount)) : '—'}
                    </TableCell>
                    <TableCell align='right'>
                      {payment.reconciledAmount != null ? formatMoney(Number(payment.reconciledAmount)) : '—'}
                    </TableCell>
                    <TableCell>{paymentDocumentStateLabel(payment.state)}</TableCell>
                    <TableCell align='center' sx={{ color: 'text.secondary' }}>
                      {payment.paymentId != null ? <i className='tabler-external-link' aria-hidden /> : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography variant='body2' sx={{ color: 'text.secondary', ...journalTextSx }}>
              Chưa có thanh toán liên quan.
            </Typography>
          )}

          {/* VI: Bảng đơn liên quan dạng bảng như Thanh toán liên quan ở trên (đơn bán với INV, đơn mua với BILL):
              bấm dòng mở chi tiết đơn; không có đơn nào khớp thì hiện invoiceOrigin dạng chữ như trước. Bản BE cũ
              chưa restart trả RelatedOrder thiếu cột mới → các ô đó hiện "—".
              EN: Related-orders table shaped like the Related Payments table above (sale orders for INV, purchase
              orders for BILL): row clicks open the order detail; with no matching order the plain invoiceOrigin
              text shows as before. An older BE build omits the new RelatedOrder columns → those cells show "—". */}
          <Typography variant='subtitle2' sx={{
              fontWeight: 600,
              mt: 3,
              mb: 1,
              fontSize: JOURNAL_TEXT_FONT_SIZE,
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY
            }}>
            {relatedOrdersHeading}
          </Typography>
          {relatedOrdersForInvoice.length > 0 ? (
            <Table size='small' sx={invoiceTableSx}>
              <TableHead>
                <TableRow>
                  <TableCell>{relatedOrderNumberLabel}</TableCell>
                  <TableCell>Ngày đặt hàng</TableCell>
                  <TableCell>{relatedOrderPartnerLabel}</TableCell>
                  <TableCell align='right'>Tổng tiền</TableCell>
                  <TableCell>Trạng thái</TableCell>
                  <TableCell sx={{ width: 40 }} />
                </TableRow>
              </TableHead>
              <TableBody>
                {relatedOrdersForInvoice.map(order => {
                  const hasLink = order.orderId != null

                  return (
                    <TableRow
                      key={order.orderId ?? order.name}
                      hover={hasLink}
                      title={
                        hasLink
                          ? isVendorBill
                            ? 'Mở chi tiết yêu cầu báo giá'
                            : 'Mở chi tiết đơn bán'
                          : undefined
                      }
                      onClick={hasLink ? () => openRelatedOrder(order.orderId as number) : undefined}
                      sx={{ cursor: hasLink ? 'pointer' : 'default' }}
                    >
                      <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                        {order.name ?? (order.orderId != null ? `#${order.orderId}` : '—')}
                      </TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {order.dateOrder ? String(order.dateOrder).slice(0, 10) : '—'}
                      </TableCell>
                      <TableCell>{order.partnerName ?? '—'}</TableCell>
                      <TableCell align='right'>
                        {order.amountTotal != null ? formatMoney(Number(order.amountTotal)) : '—'}
                      </TableCell>
                      <TableCell>{relatedOrderStateLabelFn(order.state)}</TableCell>
                      <TableCell align='center' sx={{ color: 'text.secondary' }}>
                        {hasLink ? <i className='tabler-external-link' aria-hidden /> : null}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          ) : (
            <Typography variant='body2' sx={{ color: 'text.secondary', ...journalTextSx }}>
              {record?.invoiceOrigin || 'Chưa có đơn liên quan.'}
            </Typography>
          )}
        </Box>
      )}

    </>
  )

  // VI: Điều khiển trong mỗi dòng bút toán dùng dạng KHÔNG khung viền bao quanh (variant standard, không nhãn —
  //     tên cột đã có ở hàng đầu bảng) và chiều cao gọn (đệm dọc nhỏ) để vừa trong một dòng bảng như editor
  //     x2many của Odoo; gạch dưới chỉ hiện mờ khi rê chuột và đậm primary khi đang sửa.
  // EN: Controls inside each journal line use a BORDERLESS form (standard variant, no labels — column names are
  //     in the table head) and a compact height (small vertical padding) to fit within one table row like Odoo's
  //     x2many editor; the underline appears faint on hover and solid primary while editing.
  const lineControlSx = {
    '& .MuiInputBase-input': { py: 0.75 },

    // VI: Gạch dưới tàng hình ở trạng thái thường (transparent + !important để thắng override của theme — trước đây
    //     nét mờ vẫn lọt qua), chỉ hiện mờ khi rê chuột và đậm primary khi đang sửa để người dùng nhận ra ô sửa được.
    //     Áp dụng thống nhất cho MỌI điều khiển trong dòng kể cả Tài khoản/Diễn giải (không tắt hẳn như đợt trước).
    // EN: The underline is invisible by default (transparent + !important to beat theme overrides — a faint line used
    //     to leak through), appearing faint on hover and solid primary while editing so users recognise editable cells.
    //     Applied uniformly to EVERY in-line control including Account/Label (no longer fully disabled as before).
    '& .MuiInput-underline:before': { borderBottomColor: 'transparent !important' },
    '& .MuiInput-underline:hover:before': { borderBottomColor: 'divider !important' },
    '& .MuiInput-underline:after': { borderBottomColor: 'primary.main' }
  }

  // VI: Các cột có thể bật/tắt qua nút chọn cột (Tài khoản luôn hiện nên không nằm trong danh sách này).
  // EN: Columns toggleable via the column picker (Account always shows, so it is not part of this list).
  const lineColumnOptions = [
    { key: 'name', label: 'Diễn giải' },
    { key: 'partner', label: 'Đối tác' },
    { key: 'dateMaturity', label: 'Ngày đến hạn' },
    { key: 'debit', label: 'Nợ' },
    { key: 'credit', label: 'Có' }
  ] as const

  // VI: Ô nhãn "Tổng cộng" ở chân bảng trải rộng qua các cột đang hiện đứng trước cột Nợ (Tài khoản luôn tính 1).
  // EN: The footer's "Tổng cộng" label cell spans the currently visible columns before Debit (Account always counts as 1).
  const labelColSpanBeforeAmounts =
    1 +
    (visibleLineColumns.name ? 1 : 0) +
    (visibleLineColumns.partner ? 1 : 0) +
    (visibleLineColumns.dateMaturity ? 1 : 0)

  // VI: Tab Hạng mục bút toán: bảng dòng Nợ/Có sửa trực tiếp trên ô (mirror tab Journal Items của Odoo) kèm
  //     chân tổng Nợ/Có và dòng kiểm tra cân bằng suy từ dữ liệu đang sửa.
  // EN: Journal Items tab: the Dr/Cr lines table edited inline (mirrors Odoo's Journal Items tab) with Dr/Cr
  //     totals in the footer and a live balance check derived from the lines being edited.
  // VI: Tab Chi tiết hoá đơn (INV/BILL, chỉ đọc) — bản gọn theo yêu cầu: chỉ bảng dòng hàng hoá (product)
  //     và khối tổng cộng; dòng COGS (phía INV) nằm ở tab Hạng mục bút toán như journal items phía Odoo. Việc sửa
  //     dòng hoá đơn thuộc màn hình Hoá đơn riêng (F-15) khi được xây dựng — tab này chỉ trình bày.
  // EN: Invoice-details tab (INV/BILL, read-only) — trimmed per request: only the product-lines table and
  //     the totals block; COGS lines stay on the Journal Items tab like Odoo's journal items. Editing
  //     invoice lines belongs to the dedicated Invoices screen (F-15) once built — this tab only presents.
  const invoiceLines = record?.lines ?? []
  const invoiceProductLines = invoiceLines.filter(line => line.displayType === 'product')

  // VI: Nhãn dòng thuế trong khối tổng cộng suy từ các dòng thuế thật của hoá đơn: một tỷ lệ duy nhất ⇒
  //     "Thuế GTGT 10%:", nhiều tỷ lệ ⇒ "Thuế GTGT:" chung.
  // EN: The tax label in the totals block derives from the invoice's real tax lines: a single rate ⇒
  //     "Thuế GTGT 10%:", multiple rates ⇒ a plain "Thuế GTGT:".
  const invoiceTaxRates = Array.from(
    new Set(
      invoiceLines
        .filter(line => line.displayType === 'tax')
        .map(line => line.taxLineName || line.name)
        .filter((name): name is string => !!name)
    )
  ).sort()

  const invoiceTaxTotalLabel = invoiceTaxRates.length === 1 ? `Thuế GTGT ${invoiceTaxRates[0]}:` : 'Thuế GTGT:'

  // VI: Nhãn dòng còn nợ trong khối tổng cộng theo phía hoá đơn (INV: còn nợ/phải thu; BILL: còn phải trả).
  // EN: The residual row label in the totals block by invoice side (INV: still owed/receivable; BILL: payable).
  const invoiceResidualLabel = isVendorBill ? 'Còn phải trả' : 'Còn nợ'

  const fmtInvoiceMoney = (value?: number | string | null) =>
    value == null || value === '' ? '—' : formatMoney(Number(value))

  const invoiceTabContent = (
    <Box>
      <Typography variant='subtitle2' sx={{
              fontWeight: 600,
              mt: 0,
              mb: 1,
              fontSize: JOURNAL_TEXT_FONT_SIZE,
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY
            }}>
        Dòng hàng hoá
      </Typography>
      {invoiceProductLines.length > 0 ? (
        <Table size='small' sx={invoiceTableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Sản phẩm / Diễn giải</TableCell>
              <TableCell align='right'>Số lượng</TableCell>
              <TableCell>Đơn vị</TableCell>
              <TableCell align='right'>Đơn giá</TableCell>
              <TableCell>Thuế</TableCell>
              <TableCell align='right'>Thành tiền (chưa thuế)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoiceProductLines.map((line, index) => (
              <TableRow key={index}>
                <TableCell>{line.productName || line.name || '—'}</TableCell>
                <TableCell align='right'>{fmtInvoiceMoney(line.quantity)}</TableCell>
                <TableCell>{line.uomName ?? '—'}</TableCell>
                <TableCell align='right'>{fmtInvoiceMoney(line.priceUnit)}</TableCell>
                <TableCell>{(line.taxNames ?? []).join(', ') || '—'}</TableCell>
                <TableCell align='right'>{fmtInvoiceMoney(Math.abs(Number(line.priceSubtotal ?? 0)))}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <Typography variant='body2' sx={{ color: 'text.secondary', ...journalTextSx }}>
          Chưa có dòng hàng hoá.
        </Typography>
      )}

      {/* VI: Khối tổng cộng như góc phải dưới của form hoá đơn Odoo.
          EN: Totals block like the bottom-right of Odoo's invoice form. */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Box sx={{ minWidth: 320 }}>
          {[
            { label: 'Số tiền trước thuế:', value: fmtInvoiceMoney(record?.amountUntaxed) },
            { label: invoiceTaxTotalLabel, value: fmtInvoiceMoney(record?.amountTax) },
            { label: 'Tổng cộng', value: fmtInvoiceMoney(record?.amountTotal), bold: true },
            {
              label: 'Đã thanh toán',
              value:
                record?.amountTotal != null && record?.amountResidual != null
                  ? fmtInvoiceMoney(Number(record.amountTotal) - Number(record.amountResidual))
                  : '—'
            },
            { label: invoiceResidualLabel, value: fmtInvoiceMoney(record?.amountResidual), bold: true }
          ].map(row => (
            <Box
              key={row.label}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 4,
                py: 0.5,
                fontWeight: row.bold ? 700 : 400
              }}
            >
              <Typography variant='body2' sx={{
                  fontWeight: row.bold ? 700 : 400,
                  fontSize: JOURNAL_TEXT_FONT_SIZE,
                  fontFamily:
                    JOURNAL_TEXT_FONT_FAMILY
                }}>
                {row.label}
              </Typography>
              <Typography variant='body2' sx={{
                  fontWeight: row.bold ? 700 : 400,
                  fontSize: JOURNAL_TEXT_FONT_SIZE,
                  fontFamily:
                    JOURNAL_TEXT_FONT_FAMILY
                }}>
                {row.value}
              </Typography>
            </Box>
          ))}
          {record?.amountTotalWords && (
            <Typography variant='body2' sx={{
              color: 'text.secondary',
              mt: 1,
              fontStyle: 'italic',
              fontSize: JOURNAL_TEXT_FONT_SIZE,
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY
            }}>
              {record.amountTotalWords}
            </Typography>
          )}
        </Box>
      </Box>

    </Box>
  )

  const linesTabContent = (
    <Box>
      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table
          size='small'
          sx={theme => ({
            // VI: Ô bảng dùng chuẩn font duy nhất của trang chi tiết (system-sans, 0.85rem) và màu chữ đậm
            //     nhất như các trang danh sách.
            // EN: Table cells use this detail page's single font standard (system-sans, 0.85rem) and the
            //     strongest text color like the list pages.
            '& .MuiTableCell-root': {
              fontSize: JOURNAL_TEXT_FONT_SIZE,
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY,
              color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',

              // VI: Đệm dọc ô thu nhỏ để các điều khiển không viền trong dòng vừa gọn, dòng bảng không bị cao.
              // EN: Reduced cell padding so the borderless in-row controls fit compactly and rows stay short.
              py: 0.75
            },

            // VI: Dòng "Tổng cộng" ở chân bảng cao hơn các dòng khác 2px theo yêu cầu: đệm dọc mỗi phía tăng từ
            //     0.75 lên 1 đơn vị spacing (3px → 4px mỗi phía), tổng cộng +2px chiều cao dòng.
            // EN: The footer's "Tổng cộng" row is 2px taller than the other rows as requested: vertical padding on
            //     each side rises from 0.75 to 1 spacing unit (3px → 4px per side), +2px of row height in total.
            '& .MuiTableFooter-root .MuiTableCell-root': {
              py: 1
            }
          })}
        >
          <TableHead>
            <TableRow>
              <TableCell>Tài khoản</TableCell>
              {visibleLineColumns.name && <TableCell>Diễn giải</TableCell>}
              {visibleLineColumns.partner && <TableCell>Đối tác</TableCell>}
              {visibleLineColumns.dateMaturity && <TableCell>Ngày đến hạn</TableCell>}
              {visibleLineColumns.debit && <TableCell align='right'>Nợ</TableCell>}
              {visibleLineColumns.credit && <TableCell align='right'>Có</TableCell>}
              {!isReadonly && <TableCell align='center'>Thao tác</TableCell>}
              {/* VI: Nút chọn cột hiển thị nằm ngay trên dòng tiêu đề của bảng (ô cuối hàng) để tiết kiệm một hàng
                  riêng phía trên bảng; mở popover checkbox thêm/bớt cột (Tài khoản luôn hiện; ẩn cột chỉ ẩn hiển
                  thị — dữ liệu vẫn gửi khi lưu).
                  EN: The column-picker button sits right on the table's header row (last cell) instead of a separate
                  row above the table, acting vertical space; it opens the checkbox popover to add/remove columns
                  (Account always shown; hiding only hides — data still sends on save). */}
              <TableCell align='right' sx={{ width: 48 }}>
                <Tooltip title='Chọn cột hiển thị' slotProps={journalTooltipSlotProps}>
                  <IconButton
                    size='small'
                    aria-label='Chọn cột hiển thị'
                    aria-haspopup='true'
                    aria-expanded={columnPickerAnchorEl ? true : undefined}
                    onClick={event => setColumnPickerAnchorEl(event.currentTarget)}
                    sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
                  >
                    <i className='tabler-layout-columns' />
                  </IconButton>
                </Tooltip>
                <Popover
                  open={Boolean(columnPickerAnchorEl)}
                  anchorEl={columnPickerAnchorEl}
                  onClose={() => setColumnPickerAnchorEl(null)}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  transitionDuration={0}
                  sx={{ '& .MuiTypography-root, & .MuiFormControlLabel-label': journalTextSx }}
                >
                  <Box sx={{ p: 2, minWidth: 220 }}>
                    <Typography variant='subtitle2' sx={{ mb: 1 }}>
                      Cột hiển thị
                    </Typography>
                    <Box>
                      <FormControlLabel control={<Checkbox checked disabled size='small' />} label='Tài khoản' />
                    </Box>
                    {lineColumnOptions.map(option => (
                      <Box key={option.key}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              size='small'
                              checked={visibleLineColumns[option.key]}
                              onChange={event =>
                                setVisibleLineColumns(prev => {
                                  const next = { ...prev }

                                  next[option.key] = event.target.checked

                                  return next
                                })
                              }
                            />
                          }
                          label={option.label}
                        />
                      </Box>
                    ))}
                    <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>
                      Tài khoản luôn hiển thị. Ẩn cột không xoá dữ liệu của cột đó khi lưu.
                    </Typography>
                  </Box>
                </Popover>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lines.map((line, lineIndex) => {
              return (
                <TableRow key={lineIndex}>
                  <TableCell>
                    <FormControl variant='standard' size='small' sx={{ minWidth: 240, ...lineControlSx }}>
                      <Select
                        variant='standard'
                        value={line.accountId}
                        MenuProps={journalSelectMenuProps}
                        disabled={isReadonly || acting}
                        inputProps={{ 'aria-label': 'Tài khoản' }}
                        onChange={event => updateLine(lineIndex, { accountId: event.target.value })}
                      >
                        {accountOptions.map(account => (
                          <MenuItem key={account.id} value={String(account.id)}>
                            {accountLabel(account)}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </TableCell>
                  {visibleLineColumns.name && (
                    <TableCell>
                      <TextField
                        variant='standard'
                        size='small'
                        sx={{ minWidth: 180, ...lineControlSx }}
                        placeholder='Diễn giải…'
                        value={line.name}
                        disabled={isReadonly || acting}
                        inputProps={{ 'aria-label': 'Diễn giải' }}
                        onChange={event => updateLine(lineIndex, { name: event.target.value })}
                      />
                    </TableCell>
                  )}
                  {visibleLineColumns.partner && (
                    <TableCell>
                      <FormControl variant='standard' size='small' sx={{ minWidth: 170, ...lineControlSx }}>
                        <Select
                          variant='standard'
                          value={line.partnerId}
                          MenuProps={journalSelectMenuProps}
                          disabled={isReadonly || acting}
                          inputProps={{ 'aria-label': 'Đối tác' }}
                          onChange={event => updateLine(lineIndex, { partnerId: event.target.value })}
                        >
                          <MenuItem value=''>—</MenuItem>
                          {partnerOptions.map(partner => (
                            <MenuItem key={partner.id} value={String(partner.id)}>
                              {partnerLabel(partner)}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                  )}
                  {visibleLineColumns.dateMaturity && (
                    <TableCell>
                      <TextField
                        variant='standard'
                        size='small'
                        type='date'
                        sx={{ minWidth: 160, ...lineControlSx }}
                        value={line.dateMaturity}
                        disabled={isReadonly || acting}
                        inputProps={{ 'aria-label': 'Ngày đến hạn' }}
                        onChange={event => updateLine(lineIndex, { dateMaturity: event.target.value })}
                      />
                    </TableCell>
                  )}
                  {visibleLineColumns.debit && (
                    <TableCell align='right'>
                      <TextField
                        variant='standard'
                        size='small'
                        type='number'
                        sx={{ minWidth: 130, ...lineControlSx }}
                        value={line.debit}
                        disabled={isReadonly || acting}
                        inputProps={{ min: 0, step: 'any', 'aria-label': 'Nợ', style: { textAlign: 'right' } }}
                        onChange={event => updateLine(lineIndex, { debit: event.target.value })}
                      />
                    </TableCell>
                  )}
                  {visibleLineColumns.credit && (
                    <TableCell align='right'>
                      <TextField
                        variant='standard'
                        size='small'
                        type='number'
                        sx={{ minWidth: 130, ...lineControlSx }}
                        value={line.credit}
                        disabled={isReadonly || acting}
                        inputProps={{ min: 0, step: 'any', 'aria-label': 'Có', style: { textAlign: 'right' } }}
                        onChange={event => updateLine(lineIndex, { credit: event.target.value })}
                      />
                    </TableCell>
                  )}
                  {!isReadonly && (
                    <TableCell align='center'>
                      <Tooltip title='Xóa dòng' slotProps={journalTooltipSlotProps}>
                        <IconButton
                          color='error'
                          size='small'
                          aria-label={`Xóa dòng ${lineIndex + 1}`}
                          disabled={acting}
                          onClick={() => setLines(prev => prev.filter((_, i) => i !== lineIndex))}
                        >
                          <i className='tabler-trash' />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              )
            })}
            {lines.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={
                    labelColSpanBeforeAmounts +
                    (visibleLineColumns.debit ? 1 : 0) +
                    (visibleLineColumns.credit ? 1 : 0) +
                    (!isReadonly ? 1 : 0) +
                    1
                  }
                  align='center'
                  sx={{ py: 6, color: 'text.secondary' }}
                >
                  Bút toán chưa có dòng nào. Nhấn “Thêm dòng” để bắt đầu nhập.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          {lines.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={labelColSpanBeforeAmounts} sx={{ fontWeight: 600 }}>
                  Tổng cộng
                </TableCell>
                {visibleLineColumns.debit && (
                  <TableCell align='right' sx={{ fontWeight: 700 }}>
                    {formatMoney(totalDebit)}
                  </TableCell>
                )}
                {visibleLineColumns.credit && (
                  <TableCell align='right' sx={{ fontWeight: 700 }}>
                    {formatMoney(totalCredit)}
                  </TableCell>
                )}
                {!isReadonly && <TableCell />}
                <TableCell />
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </TableContainer>

      {/* VI: Dòng kiểm tra cân bằng suy trực tiếp từ các dòng đang sửa (điều kiện lưu của BE thu nhỏ lại cho người dùng thấy ngay).
          EN: Live balance check derived from the lines being edited (the BE save rules shrunk into immediate feedback). */}
      {lines.length > 0 && (
        <Typography
          variant='body2'
          sx={{ mt: 2, color: balanced ? 'success.main' : 'error.main', ...journalTextSx }}
        >
          {balanced
            ? `Cân bằng: Tổng Nợ = Tổng Có = ${formatMoney(totalDebit)}.`
            : `Chênh lệch: ${formatMoney(totalDebit - totalCredit)} (Tổng Nợ − Tổng Có). Mỗi dòng cần một tài khoản và đúng một phía Nợ hoặc Có.`}
        </Typography>
      )}

      {!isReadonly && (
        <Button
          variant='outlined'
          size='small'
          startIcon={<i className='tabler-plus' />}
          disabled={acting}
          sx={{ mt: 3, ...journalTextSx }}
          onClick={() => setLines(prev => [...prev, emptyLine()])}
        >
          Thêm dòng
        </Button>
      )}
    </Box>
  )

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        position: 'relative',
        p: 4,
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0,

        // VI: Ô nhập liệu và nhãn dùng chuẩn font duy nhất của trang chi tiết (system-sans, 0.85rem, áp cho
        //     toàn bộ các tab: field header ở tab Thông tin chung và các ô sửa trong dòng ở tab Hạng mục đều
        //     ăn theo quy tắc này của Card).
        // EN: Inputs and labels use this detail page's single font standard (system-sans, 0.85rem, applied
        //     across all tabs: the General tab's header fields and the Journal Items tab's in-line editors all
        //     inherit this Card rule).
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            JOURNAL_TEXT_FONT_FAMILY,
          fontSize: JOURNAL_TEXT_FONT_SIZE
        }
      }}
    >
      {/* VI: Dải băng chéo góc dưới-bên phải cho trạng thái thanh toán của hoá đơn INV/BILL (xem PaymentStatusCornerRibbon).
          EN: Bottom-right corner ribbon for the INV/BILL payment status (see PaymentStatusCornerRibbon). */}
      {isInvoice && record && <PaymentStatusCornerRibbon paymentState={record.paymentState} />}
      {/* VI: Header kiểu Odoo như trang chi tiết sản phẩm — nút quay lại + tiêu đề bên trái; bên phải là một cột
          canh phải gồm wordmark trạng thái ở trên và cụm nút hành động theo trạng thái (lưu khi tạo mới/hủy
          nháp/ghi sổ/đưa về nháp/xóa khi đã hủy) nằm ngay bên dưới wordmark.
          EN: Product-page style header — back button + heading on the left; on the right a right-aligned column of
          the status wordmark on top with the state-driven action buttons (save in create mode/cancel draft/post/
          reset to draft/delete once cancelled) directly below it. */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* VI: Hàng tiêu đề: nút quay lại + số chứng từ/tiêu đề bên trái; bên phải là cột canh phải gồm wordmark
            trạng thái ở trên với hàng nút hành động ngay bên dưới. Hàng căn trên (flex-start) để cụm trái ngang
            hàng với wordmark thay vì bị kéo xuống giữa cột phải cao hơn.
            EN: Heading row: back button + entry number/heading on the left; on the right a right-aligned column of
            the status wordmark on top with the action buttons directly below it. The row is top-aligned
            (flex-start) so the left cluster lines up with the wordmark instead of being pulled down to the middle
            of the taller right column. */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          {/* VI: Nút quay lại thu nhỏ xuống hộp 32x32 (size small, icon 20px) như trang chi tiết sản phẩm.
              EN: Back button shrunk to a 32x32 box (size small, 20px icon) like the product detail page. */}
          <Tooltip title='Quay lại danh sách' slotProps={journalTooltipSlotProps}>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label='Quay lại danh sách'
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          {/* VI: Tiêu đề chế độ sửa chỉ hiện số chứng từ (không tiền tố "Chi tiết bút toán"); fallback khi chưa tải được tên.
              EN: Edit-mode heading shows only the entry number (no "Chi tiết bút toán" prefix); falls back when the name has not loaded. */}
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {isCreate ? 'Tạo mới bút toán' : recordDisplayName || 'Chi tiết bút toán'}
          </Typography>
          </Box>
          {/* VI: Cụm phải của hàng tiêu đề dạng cột canh phải (alignItems flex-end): wordmark trạng thái ở trên,
              hàng nút hành động theo trạng thái nằm ngay bên dưới wordmark và vẫn canh phải theo mép của cột (ở
              chế độ tạo mới chưa có wordmark thì nút ghi sổ vẫn nằm ở cụm phải này, ngay dưới khoảng trống của
              wordmark).
              EN: Right cluster of the heading row as a right-aligned column (alignItems flex-end): the status
              wordmark on top, the state-driven action-button row directly below the wordmark and still
              right-aligned to the column's edge (in create mode, with no wordmark yet, the post button still sits
              in this right cluster, below where the wordmark would be). */}
          {/* VI: Cụm phải (wordmark + nút hành động) có position/z-index cao hơn dải băng góc để wordmark che một phần dải băng.
              EN: The right cluster (wordmark + action buttons) sits above the corner ribbon (position/z-index) so the wordmark partly covers the band. */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2, position: 'relative', zIndex: 2 }}>
          {/* VI: Trạng thái bút toán bằng wordmark mẫu phiếu lương (Nháp → Đã ghi sổ → Đã hủy) ở đầu cột phải của
              hàng tiêu đề; trạng thái lạ không khớp bước nào thì rơi về chip dự phòng ở cùng vị trí này. Hàng nút
              hành động nằm ngay bên dưới wordmark này.
              EN: Journal-entry status via the payslip-style wordmark (Draft → Posted → Cancelled) at the top of the
              heading row's right column; an unmatched state falls back to a chip in this same spot. The action
              button row sits directly below this wordmark. */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record &&
              (journalEntryStateStepIndex(record.state) >= 0 ? (
                <JournalEntryStatusBar state={record.state} />
              ) : record.state ? (
                <Chip
                  size='small'
                  label={stateMeta.label}
                  color={stateMeta.color}
                  variant='outlined'
                  sx={{ ...journalTextSx, '& .MuiChip-label': journalTextSx }}
                />
              ) : null)}
            {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng wordmark với tiêu đề trang. */}
            {/* EN: Toggle for this page's own right history panel at the top-right, on the wordmark row with the page title. */}
            <UserHistoryToggleButton />
          </Box>
          {/* VI: Hàng nút hành động theo trạng thái (lưu khi tạo mới/hủy nháp/ghi sổ/đưa về nháp/xóa khi đã hủy)
              ngay bên dưới wordmark, canh phải theo mép của cột phải (các nút vẫn nằm ngang hàng với nhau trong
              hàng này).
              EN: State-driven action button row (save in create mode/cancel draft/post/reset to draft/delete once
              cancelled) directly below the wordmark, right-aligned to the right column's edge (the buttons still
              sit side by side within this row). */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {record?.state === 'draft' && (

            /* VI: Nút Hủy bút toán dạng icon vòng cấm (tabler-ban) cùng định dạng IconButton viền divider 36x36 như
                các nút header khác (tooltip + aria-label "Hủy bút toán", spinner khi đang xử lý) — thay vị trí nút
                Xóa trước đây ở trạng thái nháp: nháp chưa xóa được, phải hủy trước rồi mới xóa (nút Xóa chỉ hiện
                khi đã hủy). Bấm vào qua dialog xác nhận.
                EN: Cancel-entry button as a ban icon (tabler-ban) in the same bordered 36x36 IconButton formatting
                as the other header buttons (tooltip + aria-label "Hủy bút toán", spinner while working) — it takes
                the former Delete button's slot in draft state: a draft cannot be deleted yet, it must be cancelled
                first (the Delete button only shows once cancelled). Opens a confirm dialog. */
            <Tooltip title='Hủy bút toán' slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={() => setCancelDialogOpen(true)}
                  disabled={acting || deleting}
                  aria-label='Hủy bút toán'
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  {acting ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-ban' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {isCreate && (

            /* VI: Nút Lưu dạng icon đĩa mềm cùng định dạng IconButton viền divider 36x36 như các nút header khác
                (tooltip + aria-label qua saveLabel với span bọc ngoài cho tooltip khi disabled, spinner khi đang
                xử lý) — chỉ hiện ở chế độ tạo mới chưa lưu: phải lưu thành nháp trước, nút Ghi sổ chỉ xuất hiện
                sau khi đã lưu.
                EN: Save button as a floppy icon in the same bordered 36x36 IconButton formatting as the other
                header buttons (tooltip + aria-label via saveLabel span-wrapped for the disabled tooltip, spinner
                while saving) — only shown in unsaved create mode: save as a draft first; the Post button appears
                only after saving. */
            <Tooltip title={saveLabel} slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={handleSaveDraft}
                  disabled={acting}
                  aria-label={saveLabel}
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  {acting ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-device-floppy' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {!isCreate && record?.state === 'draft' && (

            /* VI: Nút Ghi sổ dạng icon ổ khoá cùng định dạng nút Lưu trước đây (IconButton viền divider, nền trong
                suốt, hộp 36x36, icon 24px, tooltip + aria-label qua postLabel với span bọc ngoài cho tooltip khi
                disabled, spinner khi đang xử lý) — chỉ hiện khi bút toán đã lưu (sửa nháp): bấm vào kiểm tra điều
                kiện cân bằng kép, đạt thì tự động lưu các sửa đổi rồi ghi sổ luôn. Chế độ tạo mới chưa lưu thì ẩn
                hẳn — phải bấm Lưu (đĩa mềm) trước.
                EN: Post button as a lock icon in the former Save button's formatting (bordered transparent IconButton,
                36x36 box, 24px icon, tooltip + aria-label via postLabel span-wrapped for the disabled tooltip, spinner
                while working) — shown only once the entry exists (draft edit): clicking checks the double-entry
                balance rules, then auto-saves the edits and posts. Hidden in unsaved create mode — Save (floppy) first. */
            <Tooltip title={postLabel} slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={handleSaveAndPost}
                  disabled={acting}
                  aria-label={postLabel}
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  {acting ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-lock' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {record?.state === 'cancel' && isManualEntry && (

            /* VI: Nút Xóa bút toán dạng icon thùng rác cùng định dạng IconButton viền divider 36x36 (tooltip +
                aria-label "Xóa bút toán đã hủy", spinner khi đang xóa) — chỉ hiện sau khi đã hủy bút toán; bấm vào
                qua dialog xác nhận xóa.
                EN: Delete button as a trash icon in the same bordered 36x36 IconButton formatting (tooltip +
                aria-label "Xóa bút toán đã hủy", spinner while deleting) — only shown after the entry has been
                cancelled; opens the delete confirm dialog. */
            <Tooltip title='Xóa bút toán đã hủy' slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  color='error'
                  onClick={() => setDeleteDialogOpen(true)}
                  disabled={acting || deleting}
                  aria-label='Xóa bút toán đã hủy'
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  {deleting ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-trash' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {(record?.state === 'posted' || record?.state === 'cancel') && (

            /* VI: Nút Đưa về nháp dạng icon mũi tên-quay-lại cùng định dạng IconButton viền divider 36x36 như các
                nút header khác (tooltip + aria-label "Đưa về nháp", spinner khi đang xử lý) — vẫn qua dialog xác nhận.
                EN: Reset-to-draft button as an undo-arrow icon in the same bordered 36x36 IconButton formatting as the
                other header buttons (tooltip + aria-label "Đưa về nháp", spinner while working) — still via confirm dialog. */
            <Tooltip title='Đưa về nháp' slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={() => setResetDialogOpen(true)}
                  disabled={acting}
                  aria-label='Đưa về nháp'
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  {acting ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-arrow-back-up' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          </Box>
          </Box>
        </Box>
      </Box>

      {isCreate && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2, ...journalTextSx }}>
          Nhấn nút Lưu (icon đĩa mềm ở header) để lưu bút toán nháp trước; lưu xong nút Ghi sổ (icon ổ khoá) mới
          hiện để ghi sổ (số chứng từ được cấp khi ghi sổ).
        </Typography>
      )}

      {/* VI: Bút toán thanh toán đã đối soát ở trạng thái nháp (sửa được): cảnh báo trước đúng hành vi Odoo —
          đổi tài khoản/số tiền/ngày của dòng đã đối soát rồi lưu sẽ gỡ đối soát với hoá đơn/bill liên quan
          (hoá đơn về chưa thanh toán hoặc thanh toán một phần); chỉ sửa diễn giải/đối tác/ngày đến hạn thì
          đối soát giữ nguyên. BE thực thi việc gỡ này khi lưu (xem JournalEntryService.update).
          EN: Reconciled payment entry in an editable draft: warns upfront about the exact Odoo behavior —
          changing account/amount/date on a reconciled line and saving removes the reconciliation with the
          related invoice/bill (it falls back to not_paid/partial); label/partner/maturity-only edits keep
          it. The BE performs the removal on save (see JournalEntryService.update). */}
      {record && isManualEntry && record.state === 'draft' && hasPaymentOrReconciledLine && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2, ...journalTextSx }}>
          Bút toán thanh toán đã đối soát: đổi tài khoản, số tiền hoặc ngày của dòng đã đối soát rồi lưu sẽ gỡ đối
          soát với hoá đơn/bill liên quan (hoá đơn về chưa thanh toán hoặc thanh toán một phần); chỉ sửa diễn
          giải, đối tác hoặc ngày đến hạn thì đối soát giữ nguyên.
        </Typography>
      )}

      {/* VI: Lý do lưu bị chặn/thất bại hiện ngay dưới header để thấy ở mọi tab, vẫn không dùng Alert; tự xóa khi
          lưu thành công (applyRecord) hoặc ở lần lưu tiếp theo.
          EN: Reason a save was blocked/failed shown right under the header so every tab sees it, still no Alert;
          clears on a successful save (applyRecord) or at the next save attempt. */}
      {saveError && (
        <Typography variant='body2' sx={{ color: 'error.main', mt: 2, ...journalTextSx }}>
          {saveError}
        </Typography>
      )}

      {/* VI: Không dùng Alert thông báo trên trang này (theo yêu cầu): phản hồi nằm ở wordmark trạng thái trên dòng
          tiêu đề và dòng kiểm tra cân bằng dưới bảng dòng.
          EN: No notification Alerts on this page (as requested): feedback lives in the status wordmark on the heading
          row and the balance-check line under the items table. */}

      {/* VI: Vùng cuộn nội bộ như sườn trang chi tiết sản phẩm (header cố định ở trên, phần tab cuộn bên trong khung cố định).
          EN: Internal scroll area like the product-detail skeleton (fixed header above, tabs scroll inside the fixed frame). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        {/* VI: Hàng tab giữ nguyên toàn bề ngang (wordmark trạng thái nằm trên hàng tiêu đề ở header với hàng nút
            hành động ngay bên dưới nó, nên không ăn mất bề ngang của tab khi thu hẹp cửa sổ — prop tabBarRight của
            OdooTabs vẫn giữ lại nhưng trang này không dùng nữa).
            EN: The tab bar keeps its full width (the status wordmark sits on the header's heading row with the
            action button row directly below it, so it no longer eats tab width when the window narrows — OdooTabs'
            tabBarRight prop stays available but this page no longer uses it). */}
        {/* VI: Khoảng cách từ hàng nút (ngay dưới wordmark) tới hàng tab bằng 0px theo yêu cầu — Box bọc Tabs
            không còn margin trên (trước mt: 4 = 16px).
            EN: The gap from the button row (directly below the wordmark) to the tab bar is 0px as requested — the
            Box wrapping the Tabs no longer has a top margin (was mt: 4 = 16px). */}
        <Box sx={{ mt: 0 }}>
            {/* VI: Hàng tab dùng trọn bộ định dạng như trang chi tiết sản phẩm: các nút cách nhau 2px, thang nền
                primary đậm dần tới tab active đậm nhất, bo góc trên ngoài của tab đầu/cuối 2px, chiều cao 38px. */}
            {/* EN: Tab bar uses the full product-detail formatting: 2px gap between buttons, primary background
                ladder darkening to the active tab, 2px outer top corners, 38px height. */}
            <OdooTabs
              tabGap='2px'
              strongTabColors
              roundedTabCorners
              tabHeight={38}
              defaultValue={isCreate ? 'general' : isInvoice ? 'invoice' : 'lines'}
              tabs={[
                { value: 'general', label: 'Thông tin chung', icon: 'tabler-info-circle', content: generalTabContent },

                // VI: Tab Chi tiết hoá đơn hiện với cả INV (out_invoice) và BILL (in_invoice) — mirror form hoá đơn Odoo.
                // EN: The Invoice-details tab appears for both INV (out_invoice) and BILL (in_invoice) — mirrors Odoo's invoice form.
                ...(isInvoice
                  ? [
                      {
                        value: 'invoice',
                        label: 'Chi tiết hoá đơn',
                        icon: 'tabler-file-text',
                        content: invoiceTabContent
                      }
                    ]
                  : []),
                { value: 'lines', label: 'Hạng mục bút toán', icon: 'tabler-list-details', content: linesTabContent }
              ]}
            />

        </Box>
      </Box>

      <Dialog open={resetDialogOpen} onClose={() => !acting && setResetDialogOpen(false)} sx={journalDialogSx}>
        <DialogTitle>Đưa bút toán về nháp</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn đưa bút toán{' '}
            <strong>{recordDisplayName}</strong> về trạng thái Nháp?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            Sau khi đưa về nháp sẽ sửa được bút toán; muốn xóa phải hủy bút toán trước rồi mới xóa được. Số chứng
            từ đã cấp được giữ nguyên và dùng lại khi ghi sổ lần sau nếu BE cho phép.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setResetDialogOpen(false)} disabled={acting}>
            Hủy
          </Button>
          <Button variant='contained' onClick={handleResetToDraft} disabled={acting}>
            {acting ? 'Đang đưa về nháp…' : 'Đưa về nháp'}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={cancelDialogOpen} onClose={() => !acting && setCancelDialogOpen(false)} sx={journalDialogSx}>
        <DialogTitle>Hủy bút toán</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn hủy bút toán{' '}
            <strong>{recordDisplayName}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            Sau khi hủy, bút toán chuyển sang Đã hủy và nút Xóa sẽ xuất hiện để xóa hẳn; vẫn có thể đưa về nháp
            bằng nút Đưa về nháp nếu muốn sửa tiếp.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setCancelDialogOpen(false)} disabled={acting}>
            Không hủy
          </Button>
          <Button variant='contained' onClick={handleCancelEntry} disabled={acting}>
            {acting ? 'Đang hủy…' : 'Hủy bút toán'}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => !deleting && setDeleteDialogOpen(false)} sx={journalDialogSx}>
        <DialogTitle>Xóa bút toán</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn xóa bút toán đã hủy{' '}
            <strong>{recordDisplayName}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            Thao tác này xóa cứng bút toán đã hủy qua DELETE /acc/journal-entries/{'{id}'} và không thể hoàn tác.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDeleteDialogOpen(false)} disabled={deleting}>
            Hủy
          </Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Đang xóa…' : 'Xóa bút toán'}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default ButToanDetail
