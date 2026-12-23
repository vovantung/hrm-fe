'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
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
import TableFooter from '@mui/material/TableFooter'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { alpha, darken, useTheme, type Theme } from '@mui/material/styles'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import {
  ColumnVisibilityPickerCell,
  ResizableTableCell,
  useColumnVisibility,
  useResizableColumnWidths
} from '@/components/erp/ColumnVisibilityPicker'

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

  // VI: Loại sổ (general/bank/cash/…) từ /api/config/journals — để lọc miền sổ như Odoo
  //     (suitable_journal_ids): bút toán tay chỉ sổ general, bút toán thanh toán có sẵn giữ sổ bank/cash.
  // EN: Journal type (general/bank/cash/…) from /api/config/journals — to mirror Odoo's journal domain
  //     (suitable_journal_ids): manual entries only on general journals, existing payment entries keep bank/cash.
  type?: string | null
}

type AccountOptionType = {
  id: number
  code?: string | null
  name?: string | null
  active?: boolean | null
}

// VI: Lựa chọn sản phẩm/thuế cho lưới sửa dòng hoá đơn nháp (tải từ /api/config/{products,taxes},
//     item là Map cột snake_case như các trang cấu hình khác).
// EN: Product/tax options for the draft-invoice line editor (loaded from /api/config/{products,taxes},
//     whose items are snake_case column maps like the other config pages).
type InvoiceProductOptionType = {
  id: number
  name?: string | null
  display_name?: string | null

  // VI: Giá bán niêm yết trên item danh mục sản phẩm — tự điền đơn giá khi chọn sản phẩm trên INV
  //     (phía BILL giá mua do BE resolve giá NCC/giá chuẩn khi lưu, FE không điền sẵn ở đây).
  // EN: List sale price on the product catalog item — auto-fills the unit price when picking a
  //     product on INV (BILL purchase prices are resolved by the BE from supplier/standard cost).
  list_price?: number | string | null
  standard_price?: number | string | null
}

type InvoiceTaxOptionType = {
  id: number
  name?: string | null
  display_name?: string | null
  type_tax_use?: string | null
  amount?: number | string | null
  amount_type?: string | null
  price_include?: boolean | null
}

// VI: Một dòng hàng hoá đang sửa ở tab Chi tiết hoá đơn (hoá đơn nháp) — `key` ổn định cho React
//     khi thêm dòng mới chưa có lineId; các trường còn lại gửi thẳng lên BE khi lưu.
// EN: One product line being edited on the Invoice-details tab (draft invoice) — a stable React
//     `key` for newly added lines without a lineId yet; the remaining fields go to the BE on save.
type EditableInvoiceLineType = {
  key: string
  lineId: number | null
  productId: string
  name: string
  quantity: string
  priceUnit: string

  // VI: null = chưa xác định — BE tự điền thuế đã gán trên sản phẩm khi lưu (dòng mới/đổi sản phẩm
  //     mà chưa tải được thuế từ endpoint; [] tường minh = không thuế như người dùng chủ động xóa).
  // EN: null = undetermined — the BE auto-fills the product's assigned taxes on save (new/changed
  //     lines whose taxes could not load yet; explicit [] = no taxes as the user cleared them).
  taxIds: number[] | null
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

  // VI: Các trường dòng hoá đơn cho tab Chi tiết hoá đơn (product/tax/payment_term…).
  // EN: Invoice-line fields for the Invoice-details tab (product/tax/payment_term…).
  displayType?: string | null

  // VI: Id thật của dòng + sản phẩm + các thuế áp dụng — FE dùng khi sửa dòng hoá đơn nháp
  //     ở tab Chi tiết hoá đơn (PUT /api/invoices/{id}/lines từ 2026-12-22).
  // EN: The line's real id + product + applied taxes — the FE uses them when editing draft
  //     invoice lines on the Invoice-details tab (PUT /api/invoices/{id}/lines since 2026-12-22).
  lineId?: number | null
  productId?: number | null
  taxIds?: number[] | null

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
  //     khối INV ở bước hiện tại). relatedPayments tính cho mọi loại bút toán có phần thanh toán từ 2026-12-21.
  // EN: Payment figures + relations of an invoice (BE only fills meaningfully for invoice types; this page
  //     renders the INV block at this step). relatedPayments is computed for every entry type with a payment
  //     part since 2026-12-21.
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

  // VI: Khối riêng của bút toán lương (BE chỉ điền với bút toán có phiếu gắn move_id): phiếu liên quan +
  //     hạng mục đối chiếu; relatedPayments tính cho mọi loại bút toán có thanh toán (khối phiếu lương chỉ là
  //     một trong ba ngữ cảnh FE hiện bảng đó).
  // EN: Payroll-entry-only fields (BE fills them only for entries with an attached payslip): related payslips +
  //     reconciliation items; relatedPayments is computed for every entry type with a payment part (the payroll
  //     block is just one of the three FE contexts rendering that table).
  relatedPayslips?: RelatedPayslipRecordType[] | null
  reconciledItems?: ReconciledItemRecordType[] | null

  // VI: Cảnh báo chênh lệch lượng hoá đơn so với đơn gốc/phiếu nhập-xuất (BE tính lúc đọc từ 2026-12-23 —
  //     tính năng bổ sung của ERP, Odoo không có; thuần hiển thị, không chặn ghi sổ).
  // EN: Invoice-vs-origin/picking quantity-mismatch warnings (BE-computed at read time since 2026-12-23 —
  // an ERP addition, Odoo has none; display-only, never blocks posting).
  quantityWarnings?: QuantityWarningRecordType[] | null
}

type QuantityWarningRecordType = {
  code?: string | null
  severity?: string | null
  productId?: number | null
  productName?: string | null
  orderId?: number | null
  orderName?: string | null
  orderedQty?: number | string | null
  fulfilledQty?: number | string | null
  invoicedQty?: number | string | null
  invoiceQty?: number | string | null
  excessQty?: number | string | null
  uomName?: string | null
  message?: string | null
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

// VI: Phiếu lương liên quan tới bút toán lương này (BE trả theo hr_payslip.move_id; bút toán thường/hoá đơn
//     trả rỗng) — khối riêng của bút toán phiếu lương ở tab Thông tin chung, đối xứng khối hoá đơn của INV/BILL.
// EN: Payslip related to this payroll entry (BE returns it by hr_payslip.move_id; ordinary/invoice entries
//     return empty) — the payroll-entry block on the General tab, mirrored against the INV/BILL invoice block.
type RelatedPayslipRecordType = {
  payslipId?: number | null
  name?: string | null
  employeeId?: number | null
  employeeName?: string | null
  dateFrom?: string | null
  dateTo?: string | null
  netWage?: number | string | null
  state?: string | null
}

// VI: Một hạng mục đối soát của bút toán (mọi loại chứng từ có đối soát từ 2026-12-21): MỘT DÒNG bút toán
//     (`account.move.line`) tham gia các partial chạm tới bút toán này — mirror nút stat “Hạng mục đã đối chiếu” (`open_reconcile_view`) của Odoo
//     txu3 (đối chiếu 2026-12-21: entry 2488 liệt kê 3 dòng [6223, 6226, 6228] gồm dòng đối tác phía chứng từ
//     thanh toán, trong khi bản cặp-Nợ/Có trước đó của ERP chỉ 2 dòng theo partial). Hai trường BE trả
//     `reconciledAmount`/`fullReconcileIds` không hiện thành cột theo yêu cầu người dùng cùng ngày (danh sách
//     dòng của Odoo cũng không có hai cột này) nên type không khai báo nữa.
// EN: One reconciled item of a journal entry (every document type with reconciliations since 2026-12-21): ONE journal line (`account.move.line`) taking part in
//     partials touching this entry — mirroring Odoo txu3's "Reconciled Entries" stat button
//     (`open_reconcile_view`; reconciled against it 2026-12-21: entry 2488 lists 3 lines [6223, 6226, 6228]
//     including the counterpart line on the payment entry, while ERP's earlier debit/credit-pair version had
//     only 2 rows, one per partial). The BE's `reconciledAmount`/`fullReconcileIds` fields are not shown as
//     columns per the user's same-day request (Odoo's line list has neither), so they are not declared here.
type ReconciledItemRecordType = {
  lineId?: number | null
  moveId?: number | null
  moveName?: string | null
  accountCode?: string | null
  accountName?: string | null
  lineName?: string | null
  partnerName?: string | null
  debit?: number | string | null
  credit?: number | string | null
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
  const theme = useTheme()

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

  // VI: Cột hiển thị của bảng Thanh toán liên quan (Chứng từ thanh toán luôn hiện; cột mở chi tiết cuối dòng
  //     không vào picker). EN: Visible columns of the Related Payments table (payment document always shown;
  //     the trailing open-detail icon column is not part of the picker).
  const relatedPaymentsCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng Đơn liên quan (số đơn luôn hiện; cột mở chi tiết cuối dòng không vào picker).
  // EN: Visible columns of the Related Orders table (order number always shown; the trailing open-detail
  //     icon column is not part of the picker).
  const relatedOrdersCols = useColumnVisibility()

  // VI: Cột hiển thị của bảng dòng hàng hoá ở tab Chi tiết hoá đơn (Sản phẩm / Diễn giải luôn hiện).
  // EN: Visible columns of the product-lines table on the Invoice-details tab (Product / Label always shown).
  const invoiceProductLinesCols = useColumnVisibility()

  // VI: Cột hiển thị của các bảng khối bút toán phiếu lương + Hạng mục đối soát ở tab Thông tin chung (cột đầu mỗi
  //     bảng luôn hiện; cột chọn-cột cuối không có icon/mô tả ở thân cột) — cùng mẫu các bảng liên quan INV ở cùng tab.
  // EN: Visible columns of the payroll-block + Reconciled Items tables on the General tab (each table's first column
  //     always shows; the trailing picker column carries no icon/description in its body) — the same pattern as the INV related tables.
  const relatedPayslipsCols = useColumnVisibility()
  const payrollPaymentsCols = useColumnVisibility()
  const reconciledItemsCols = useColumnVisibility()

  // VI: Độ rộng cột kéo-được của các cột dữ liệu ở trang chi tiết (kéo mép phải ô tiêu đề, lưu localStorage như panel
  //     lịch sử; riêng cột chọn-cột cuối khóa trong fixedColumnKeys + colgroup phát px 48px nên không resize được).
  // EN: Resizable data-column widths of the detail-page tables (drag a header cell's right edge, persisted to
  //     localStorage like the history panel; only the trailing column-picker column is locked via fixedColumnKeys
  //     and emitted as fixed 48px by the colgroup, so it never resizes).
  const linesColumnWidths = useResizableColumnWidths('txu-buttoan-lines-column-widths-v2', {
    account: 300,
    name: 250,
    partner: 210,
    dateMaturity: 160,
    debit: 180,
    credit: 180,
    actions: 85,
    picker: 48
  }, ['picker'])

  const relatedPaymentsColumnWidths = useResizableColumnWidths('txu-buttoan-related-payments-column-widths-v2', {
    paymentName: 210,
    date: 115,
    journalName: 170,
    amount: 155,
    reconciledAmount: 210,
    state: 135,
    picker: 48
  }, ['picker'])

  const relatedOrdersColumnWidths = useResizableColumnWidths('txu-buttoan-related-orders-column-widths-v2', {
    orderName: 170,
    dateOrder: 135,
    partnerName: 230,
    amountTotal: 155,
    state: 135,
    picker: 48
  }, ['picker'])

  const invoiceLinesColumnWidths = useResizableColumnWidths('txu-buttoan-invoice-lines-column-widths-v2', {
    productName: 360,
    quantity: 125,
    uomName: 115,
    priceUnit: 155,
    taxNames: 190,
    priceSubtotal: 200,
    picker: 48
  }, ['picker'])

  // VI: Độ rộng cột kéo-được của ba bảng khối bút toán phiếu lương (cùng mẫu bảng Thanh toán liên quan của INV;
  //     bảng Chứng từ thanh toán dùng lại bộ bề rộng mặc định của bảng thanh toán hoá đơn).
  // EN: Resizable column widths of the three payroll-block tables (same pattern as the INV related-payments table;
  //     the payments table reuses that table's default widths).
  const relatedPayslipsColumnWidths = useResizableColumnWidths('txu-buttoan-related-payslips-column-widths-v1', {
    payslipName: 320,
    employeeName: 190,
    period: 230,
    netWage: 155,
    state: 135,
    picker: 48
  }, ['picker'])

  const payrollPaymentsColumnWidths = useResizableColumnWidths('txu-buttoan-payroll-payments-column-widths-v1', {
    paymentName: 210,
    date: 115,
    journalName: 170,
    amount: 155,
    reconciledAmount: 215,
    state: 135,
    picker: 48
  }, ['picker'])

  // VI: Cột chọn-cột đứng cuối bảng đối chiếu có bề rộng CỐ ĐỊNH 48px (nút chọn cột 32px + đệm trái ô 16px) —
  //     khóa trong fixedColumnKeys để không kéo được và không đọc bề rộng đã lưu; colgroup của bảng đặt riêng
  //     cột này theo px cố định thay vì tỷ lệ % như các cột còn lại (xem chỗ render colgroup).
  // EN: The trailing column-picker column of the reconciled-items table has a FIXED 48px width (the 32px picker
  //     button plus the cell's 16px left padding) — locked via fixedColumnKeys so it cannot be dragged and
  //     ignores stored widths; the table's colgroup emits this column in fixed px instead of a percentage
  //     like the rest (see the colgroup render site).
  const reconciledItemsColumnWidths = useResizableColumnWidths(
    'txu-buttoan-reconciled-items-column-widths-v1',
    {
      moveName: 210,
      account: 240,
      lineName: 190,
      partnerName: 165,
      debit: 140,
      credit: 140,
      picker: 48
    },
    ['picker']
  )

  const visibleRelatedPaymentsKeys = [
    'paymentName',
    ...(relatedPaymentsCols.isColumnVisible('date') ? ['date'] : []),
    ...(relatedPaymentsCols.isColumnVisible('journalName') ? ['journalName'] : []),
    ...(relatedPaymentsCols.isColumnVisible('amount') ? ['amount'] : []),
    ...(relatedPaymentsCols.isColumnVisible('reconciledAmount') ? ['reconciledAmount'] : []),
    ...(relatedPaymentsCols.isColumnVisible('state') ? ['state'] : [])
  ]

  const visibleRelatedOrdersKeys = [
    'orderName',
    ...(relatedOrdersCols.isColumnVisible('dateOrder') ? ['dateOrder'] : []),
    ...(relatedOrdersCols.isColumnVisible('partnerName') ? ['partnerName'] : []),
    ...(relatedOrdersCols.isColumnVisible('amountTotal') ? ['amountTotal'] : []),
    ...(relatedOrdersCols.isColumnVisible('state') ? ['state'] : [])
  ]

  const visibleInvoiceLinesKeys = [
    'productName',
    ...(invoiceProductLinesCols.isColumnVisible('quantity') ? ['quantity'] : []),
    ...(invoiceProductLinesCols.isColumnVisible('uomName') ? ['uomName'] : []),
    ...(invoiceProductLinesCols.isColumnVisible('priceUnit') ? ['priceUnit'] : []),
    ...(invoiceProductLinesCols.isColumnVisible('taxNames') ? ['taxNames'] : []),
    ...(invoiceProductLinesCols.isColumnVisible('priceSubtotal') ? ['priceSubtotal'] : [])
  ]

  // VI: Các cột đang hiện của ba bảng khối bút toán phiếu lương (cột đầu luôn hiện, đứng đầu danh sách colgroup).
  // EN: Visible columns of the three payroll-block tables (each table's first column always shows, first in the colgroup list).
  const visibleRelatedPayslipsKeys = [
    'payslipName',
    ...(relatedPayslipsCols.isColumnVisible('employeeName') ? ['employeeName'] : []),
    ...(relatedPayslipsCols.isColumnVisible('period') ? ['period'] : []),
    ...(relatedPayslipsCols.isColumnVisible('netWage') ? ['netWage'] : []),
    ...(relatedPayslipsCols.isColumnVisible('state') ? ['state'] : [])
  ]

  const visiblePayrollPaymentsKeys = [
    'paymentName',
    ...(payrollPaymentsCols.isColumnVisible('date') ? ['date'] : []),
    ...(payrollPaymentsCols.isColumnVisible('journalName') ? ['journalName'] : []),
    ...(payrollPaymentsCols.isColumnVisible('amount') ? ['amount'] : []),
    ...(payrollPaymentsCols.isColumnVisible('reconciledAmount') ? ['reconciledAmount'] : []),
    ...(payrollPaymentsCols.isColumnVisible('state') ? ['state'] : [])
  ]

  const visibleReconciledItemsKeys = [
    'moveName',
    ...(reconciledItemsCols.isColumnVisible('account') ? ['account'] : []),
    ...(reconciledItemsCols.isColumnVisible('lineName') ? ['lineName'] : []),
    ...(reconciledItemsCols.isColumnVisible('partnerName') ? ['partnerName'] : []),
    ...(reconciledItemsCols.isColumnVisible('debit') ? ['debit'] : []),
    ...(reconciledItemsCols.isColumnVisible('credit') ? ['credit'] : [])
  ]

  // VI: Cột đang hiện cuối cùng nằm ngay trước cột chọn-cột — không có đường kéo độ rộng tại ranh giới này
  //     (cột đó vẫn tham gia bù bề rộng khi kéo các cột khác, chỉ không tự kéo trực tiếp được qua mép sát cột
  //     chọn-cột — nếu không người dùng vẫn nắm được ranh giới của cột chọn-cột để resize).
  // EN: The last visible column sits right before the column-picker column — no resize divider at this boundary
  //     (it still takes part in the width compensation when other columns are dragged, it just cannot be dragged
  //     directly through the edge next to the picker column — otherwise that edge still grabs/resizes).
  const invoiceLinesPickerBoundaryKey = visibleInvoiceLinesKeys[visibleInvoiceLinesKeys.length - 1]
  const relatedPaymentsPickerBoundaryKey = visibleRelatedPaymentsKeys[visibleRelatedPaymentsKeys.length - 1]
  const relatedOrdersPickerBoundaryKey = visibleRelatedOrdersKeys[visibleRelatedOrdersKeys.length - 1]
  const relatedPayslipsPickerBoundaryKey = visibleRelatedPayslipsKeys[visibleRelatedPayslipsKeys.length - 1]
  const payrollPaymentsPickerBoundaryKey = visiblePayrollPaymentsKeys[visiblePayrollPaymentsKeys.length - 1]
  const reconciledItemsPickerBoundaryKey = visibleReconciledItemsKeys[visibleReconciledItemsKeys.length - 1]

  // VI: Danh sách lựa chọn cho các select (sổ nhật ký/tài khoản/đối tác) tải một lần lúc mở trang.
  // EN: Option lists for the selects (journals/accounts/partners) loaded once when the page opens.
  const [journals, setJournals] = useState<JournalOptionType[]>([])
  const [accounts, setAccounts] = useState<AccountOptionType[]>([])
  const [partners, setPartners] = useState<PartnerOptionType[]>([])

  // VI: Danh mục sản phẩm/thuế cho lưới sửa dòng hoá đơn nháp + bản sao dòng hàng hoá đang sửa
  //     (`supplierTaxIds` trên Sản phẩm dùng đúng cơ chế options này) — chỉ nạp khi mở hoá đơn/bill
  //     (trang khác không cần mà vẫn tải sẽ lãng phí); cờ dirty để nút Lưu dòng/Ghi sổ biết phải lưu
  //     dòng trước khi ghi sổ.
  // EN: Product/tax catalogs for the draft-invoice line editor + the editable copy of the product
  //     lines (same options mechanism as product taxes on the Products page) — loaded only when an
  //     invoice/bill opens; the dirty flag tells the Save-lines/Post buttons to save lines first.
  const [invoiceProducts, setInvoiceProducts] = useState<InvoiceProductOptionType[]>([])
  const [invoiceTaxes, setInvoiceTaxes] = useState<InvoiceTaxOptionType[]>([])
  const [invoiceEditLines, setInvoiceEditLines] = useState<EditableInvoiceLineType[]>([])
  const [invoiceLinesDirty, setInvoiceLinesDirty] = useState(false)

  // VI: Hoá đơn đã ghi sổ còn nợ có payment cũ đủ điều kiện đối soát lại hay không (BE chế độ ứng
  //     viên open-items?invoiceId=, mirror nút Đối soát của phiếu lương) — quyết định hiện nút Đối soát.
  // EN: Whether a posted invoice still owing has an eligible old payment to re-reconcile with (BE
  //     candidate mode open-items?invoiceId=, mirroring the payslip Reconcile button) — gates the button.
  const [hasInvoiceReconcileCandidate, setHasInvoiceReconcileCandidate] = useState(false)

  // VI: Bút toán đã ghi sổ/huỷ là chỉ đọc (đúng Odoo: phải đưa về nháp mới sửa được). Chứng từ không phải
  //     bút toán tay (hoá đơn/bill — moveType khác 'entry'): header + tab Hạng mục bút toán luôn chỉ đọc ở
  //     trang này, riêng tab Chi tiết hoá đơn SỬA ĐƯỢC khi nháp từ 2026-12-22 (thêm/sửa/xoá dòng sản phẩm
  //     qua PUT /api/invoices/{id}/lines như form hoá đơn Odoo ở draft); Đưa về nháp đi qua endpoint reset
  //     mọi loại và từ 2026-12-22 gỡ đối soát thanh toán liên quan cho INV/BILL đã ghi sổ như phiếu lương.
  //     Bút toán thanh toán (entry gắn payment, đã đối soát) sửa được như bút toán tay thường ở trạng
  //     thái nháp: BE tự gỡ đối soát khi đổi tài khoản/số tiền/ngày của dòng đã đối soát (đúng Odoo).
  // EN: Posted/cancelled entries are read-only (as in Odoo: reset to draft before editing again).
  //     Non-manual documents (invoices/bills — moveType other than 'entry'): the header + Journal Items
  //     tab stay read-only here, while the Invoice-details tab became editable in draft since 2026-12-22
  //     (add/edit/remove product lines via PUT /api/invoices/{id}/lines like Odoo's draft invoice form);
  //     Reset-to-draft goes through the all-types reset endpoint and since 2026-12-22 removes payment
  //     reconciliations for posted INV/BILL like payslips. Payment entries (payment-tied, reconciled
  //     entries) edit like ordinary manual entries in draft: the BE unreconciles itself when
  //     account/amount/date on a reconciled line changes (as Odoo).
  const isManualEntry = record?.moveType == null || record.moveType === 'entry'
  const isReadonly = !isCreate && record != null && (record.state !== 'draft' || !isManualEntry)

  const visibleLinesKeys = [
    'account',
    ...(visibleLineColumns.name ? ['name'] : []),
    ...(visibleLineColumns.partner ? ['partner'] : []),
    ...(visibleLineColumns.dateMaturity ? ['dateMaturity'] : []),
    ...(visibleLineColumns.debit ? ['debit'] : []),
    ...(visibleLineColumns.credit ? ['credit'] : []),
    ...(!isReadonly ? ['actions'] : [])
  ]

  // VI: Cột đang hiện cuối cùng nằm ngay trước cột chọn-cột — không có đường kéo độ rộng tại ranh giới này.
  // EN: The last visible column sits right before the column-picker column — no resize divider at this boundary.
  const linesPickerBoundaryKey = visibleLinesKeys[visibleLinesKeys.length - 1]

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

  // VI: Bút toán lương được nhận diện bằng phiếu liên quan BE trả về (hr_payslip.move_id) thay vì suy từ tên
  //     chứng từ — khối phiếu lương liên quan + chứng từ thanh toán chỉ hiện với bút toán lương, đối xứng khối
  //     hoá đơn của INV/BILL ở cùng tab; bảng Hạng mục đối soát phía dưới khối này dùng chung mọi bút toán có
  //     đối soát (mở rộng 2026-12-21), và bảng Thanh toán liên quan dùng chung ngay phía trên nó hiện với mọi
  //     bút toán ngoài hai khối trên có relatedPayments (cùng đợt mở rộng).
  // EN: A payroll entry is identified by the related payslips the BE returns (hr_payslip.move_id) rather than by
  //     document-name guessing — the related-payslips + payments block shows only for payroll entries,
  //     mirroring the INV/BILL invoice block on the same tab; the Reconciled Items table below it is shared by
  //     every entry with reconciliations (widened 2026-12-21), as is the shared Related Payments table right
  //     above it for every other entry carrying relatedPayments (same widening).
  const isPayrollEntry = (record?.relatedPayslips?.length ?? 0) > 0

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

  // VI: Mở chi tiết phiếu lương của một phiếu trong bảng Phiếu lương liên quan (trang Phiếu lương).
  // EN: Opens the payslip detail of a related payslip (Payslips page).
  const openPayslip = (payslipId: number) => {
    router.push(`${localePrefix}/hr/payslips/${payslipId}`)
  }

  // VI: Đổ một bản ghi BE vào toàn bộ state của form (dùng chung sau tải trang/sửa/ghi sổ/đưa về nháp).
  // EN: Applies a BE record to all form state (shared after load/save/post/reset).
  const applyRecord = (entry: JournalEntryRecordType) => {
    setSaveError('')
    setRecord(entry)

    // VI: Đổ dòng hàng hoá (trừ dòng chênh lệch giá BILL — BE tự tái sinh khi lưu) vào lưới sửa của
    //     tab Chi tiết hoá đơn và xoá cờ dirty; đồng thời kiểm tra payment cũ đủ điều kiện đối soát
    //     lại cho nút Đối soát (chỉ hoá đơn đã ghi sổ còn nợ — lỗi nguồn phụ chỉ ẩn nút, không chặn trang).
    // EN: Pours product lines (excluding BILL price-difference lines — the BE regenerates them on
    //     save) into the Invoice-details editor grid and clears dirty; also checks for an eligible
    //     old payment for the Reconcile button (posted invoices still owing only — an auxiliary-source
    //     failure merely hides the button, never blocks the page).
    setInvoiceEditLines(
      (entry.lines ?? [])
        .filter(
          line =>
            line.displayType === 'product' &&
            !(line.name?.startsWith('Purchase Price Difference - ') && (line.taxIds?.length ?? 0) === 0)
        )
        .map((line, index) => ({
          key: `invoice-line-${line.lineId ?? index}`,
          lineId: line.lineId ?? null,
          productId: line.productId != null ? String(line.productId) : '',
          name: line.name ?? '',
          quantity: line.quantity != null ? String(line.quantity) : '1',
          priceUnit: line.priceUnit != null ? String(line.priceUnit) : '',
          taxIds: line.taxIds ?? []
        }))
    )
    setInvoiceLinesDirty(false)

    const entryIsInvoice = entry.moveType === 'out_invoice' || entry.moveType === 'in_invoice'
    const entryOwes = Number(entry.amountResidual ?? 0) > 0

    if (entryIsInvoice && entry.state === 'posted' && entryOwes) {
      void (async () => {
        try {
          const res = await fetch(`${erpUrl}/api/payments/reconcile/open-items?invoiceId=${entry.id}&limit=200&offset=0`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          if (!res.ok) return

          const json = await res.json().catch(() => null)

          if (json?.success === false) return

          const items = (json?.data?.items ?? []) as unknown[]

          // VI: Ứng viên đủ khi có cả dòng kỳ hạn của hoá đơn lẫn dòng công nợ của payment đối tác.
          // EN: A candidate exists when both the invoice term line and a counterpart payment line are present.
          setHasInvoiceReconcileCandidate(items.length >= 2)
        } catch {
          // VI: Nguồn phụ hỏng chỉ ẩn nút Đối soát — người dùng vẫn đối soát tay được ở màn Đối soát.
          // EN: A broken auxiliary source merely hides the Reconcile button — manual reconciliation stays available.
        }
      })()
    } else {
      setHasInvoiceReconcileCandidate(false)
    }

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
      const [journalOptions, accountOptions, partnerOptions, productOptions, taxOptions] = await Promise.all([
        loadOptions('/api/config/journals?limit=100&offset=0'),
        loadOptions('/api/config/accounts?limit=500&offset=0') as Promise<AccountOptionType[]>,
        loadOptions('/api/config/partners?limit=500&offset=0') as Promise<PartnerOptionType[]>,

        // VI: Sản phẩm/thuế cho lưới sửa dòng hoá đơn nháp (chỉ dùng khi bản ghi là INV/BILL nháp;
        //     trang không phải hoá đơn tải thừa vẫn vô hại như các nguồn phụ khác của trang này).
        // EN: Products/taxes for the draft-invoice line editor (used only for draft INV/BILL records;
        //     loading them on other entries is harmless like this page's other auxiliary sources).
        loadOptions('/api/config/products?limit=500&offset=0') as Promise<InvoiceProductOptionType[]>,
        loadOptions('/api/config/taxes?limit=500&offset=0') as Promise<InvoiceTaxOptionType[]>
      ])

      setJournals(journalOptions)
      setAccounts(accountOptions)
      setPartners(partnerOptions)
      setInvoiceProducts(productOptions)
      setInvoiceTaxes(taxOptions)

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

  // VI: Sửa một dòng hàng hoá trên lưới hoá đơn nháp — mọi sửa đổi đều đánh dấu dirty để nút
  //     Lưu/Ghi sổ lưu dòng trước khi ghi sổ (BE tính lại thuế/tổng/COGS-152 khi lưu).
  // EN: Edits one product line on the draft-invoice grid — every change marks dirty so Save/Post
  //     persists the lines before posting (the BE recomputes taxes/totals/COGS-152 on save).
  const updateInvoiceEditLine = (key: string, patch: Partial<EditableInvoiceLineType>) => {
    setInvoiceEditLines(prev => prev.map(line => (line.key === key ? { ...line, ...patch } : line)))
    setInvoiceLinesDirty(true)
  }

  const addInvoiceEditLine = () => {
    setInvoiceEditLines(prev => [
      ...prev,
      {
        key: `invoice-line-new-${Date.now()}-${prev.length}`,
        lineId: null,
        productId: '',
        name: '',
        quantity: '1',
        priceUnit: '',
        taxIds: null
      }
    ])
    setInvoiceLinesDirty(true)
  }

  const removeInvoiceEditLine = (key: string) => {
    setInvoiceEditLines(prev => prev.filter(line => line.key !== key))
    setInvoiceLinesDirty(true)
  }

  // VI: Lưu tập dòng hàng hoá của hoá đơn/bill NHÁP (PUT /api/invoices/{id}/lines) — validate phía FE
  //     tối thiểu trước khi gửi (mỗi dòng có sản phẩm, số lượng > 0, đơn giá >= 0), lỗi BE hiện
  //     nguyên văn ở dòng lỗi dưới header như các thao tác lưu khác của trang này. Thành công thì
  //     nạp lại chi tiết bút toán từ BE (số liệu chính thức sau tính lại) thay vì tự suy tại FE.
  // EN: Saves the product-line set of a DRAFT invoice/bill (PUT /api/invoices/{id}/lines) — minimal
  //     FE validation before sending (product chosen, quantity > 0, unit price >= 0); BE errors show
  //     verbatim on the error line under the header like this page's other saves. On success the
  //     journal detail reloads from the BE (official recomputed figures) instead of FE derivation.
  async function saveInvoiceLines(): Promise<boolean> {
    if (!record || !isInvoice || record.state !== 'draft') return false

    if (invoiceEditLines.length === 0) {
      setSaveError('Hoá đơn phải có ít nhất một dòng hàng hoá.')

      return false
    }

    for (const line of invoiceEditLines) {
      const quantity = Number(line.quantity)
      const priceUnit = Number(line.priceUnit)

      if (!line.productId && line.lineId == null) {
        setSaveError('Mỗi dòng hàng hoá thêm mới phải chọn sản phẩm.')

        return false
      }

      if (!Number.isFinite(quantity) || quantity <= 0) {
        setSaveError('Số lượng trên mỗi dòng hàng hoá phải lớn hơn 0.')

        return false
      }

      // VI: Đơn giá trống được phép khi dòng có sản phẩm — BE tự resolve giá bán niêm yết (INV) hoặc
      //     giá nhà cung cấp/giá chuẩn (BILL) khi lưu, như form hoá đơn Odoo.
      // EN: An empty unit price is allowed when the line carries a product — the BE resolves the list
      //     sale price (INV) or supplier/standard price (BILL) on save, like the Odoo invoice form.
      if (line.priceUnit !== '' && (!Number.isFinite(priceUnit) || priceUnit < 0)) {
        setSaveError('Đơn giá trên mỗi dòng hàng hoá phải từ 0 trở lên.')

        return false
      }
    }

    setActing(true)

    try {
      const res = await fetch(`${erpUrl}/api/invoices/${record.id}/lines`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines: invoiceEditLines.map(line => ({
            lineId: line.lineId,
            productId: line.productId ? Number(line.productId) : null,
            name: line.name || null,
            quantity: Number(line.quantity),
            priceUnit: line.priceUnit === '' ? null : Number(line.priceUnit),
            taxIds: line.taxIds
          }))
        })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const detailRes = await fetch(`${erpUrl}/acc/journal-entries/${record.id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const detailJson = await detailRes.json().catch(() => null)

      if (!detailRes.ok || detailJson?.success === false) {
        throw new Error(detailJson?.message || `ERP API trả về HTTP ${detailRes.status}`)
      }

      applyRecord(detailJson?.data as JournalEntryRecordType)

      return true
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message : 'Lưu dòng hoá đơn thất bại.')

      return false
    } finally {
      setActing(false)
    }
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

    // VI: Rào loại sổ như Odoo (suitable_journal_ids/_get_valid_journal_types, đo live txu3 2026-12-21):
    //     bút toán tay chỉ vào sổ general; sổ tiền mặt/ngân hàng chỉ dành cho bút toán sinh từ chứng từ
    //     thanh toán. Bút toán thanh toán có sẵn (dòng gắn payment) giữ sổ bank/cash của nó khi sửa.
    //     BE kiểm lại rào này ở JournalEntryService.assertManualEntryJournalType — đây là chặn sớm phía FE.
    // EN: Journal-type guard as in Odoo (suitable_journal_ids/_get_valid_journal_types, live-measured
    //     txu3 2026-12-21): manual entries may only use general journals; cash/bank journals are reserved
    //     for entries born from payment documents. An existing payment entry (lines tied to a payment)
    //     keeps its bank/cash journal when edited. The BE re-checks this guard in
    //     JournalEntryService.assertManualEntryJournalType — this is the FE-side early block.
    const selectedJournal = journals.find(journal => String(journal.id) === journalId)
    const isPaymentOriginEntry = (record?.lines ?? []).some(line => line.paymentId != null)
    const selectedJournalType = selectedJournal?.type?.toLowerCase() ?? null

    if (selectedJournalType && isPaymentOriginEntry && selectedJournalType !== 'bank' && selectedJournalType !== 'cash') {
      setSaveError('Bút toán thanh toán chỉ dùng sổ ngân hàng hoặc tiền mặt.')

      return null
    }

    if (selectedJournalType && !isPaymentOriginEntry && selectedJournalType !== 'general') {
      setSaveError(
        'Bút toán tay chỉ dùng sổ nhật ký loại Chung (general). Muốn ghi tiền mặt/ngân hàng hãy tạo Chứng từ thanh toán mới.'
      )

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

      // VI: Hoá đơn/bill nháp có sửa dòng hàng hoá chưa lưu thì lưu dòng trước (BE tính lại
      //     thuế/tổng/COGS-152), đạt mới ghi sổ — như nhánh bút toán tay tự lưu trước khi ghi sổ.
      // EN: A draft invoice/bill with unsaved product-line edits saves its lines first (the BE
      //     recomputes taxes/totals/COGS-152), then posts — like the manual-entry branch auto-saving.
      if (isInvoice && invoiceLinesDirty) {
        const linesSaved = await saveInvoiceLines()

        if (!linesSaved) return
      }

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
  const journalOptionsWithCurrent =
    record?.journalId != null && !journals.some(journal => journal.id === record.journalId)
      ? [...journals, { id: record.journalId, name: record.journalName ?? null, code: null }]
      : journals

  // VI: Miền sổ nhật ký như Odoo (suitable_journal_ids đo live txu3 2026-12-21): tạo/sửa bút toán tay
  //     chỉ liệt kê sổ general; bút toán thanh toán có sẵn (dòng gắn payment) chỉ liệt kê sổ bank/cash.
  //     Sổ hiện tại của bản ghi luôn giữ trong danh sách (kể cả loại không hợp lệ như bút toán tay cũ ở sổ
  //     ngân hàng) để form không mất giá trị — BE từ chối khi lưu kèm thông điệp rõ ràng, xem
  //     JournalEntryService.assertManualEntryJournalType.
  // EN: Journal domain as in Odoo (suitable_journal_ids, live-measured txu3 2026-12-21): creating/editing a
  //     manual entry lists only general journals; an existing payment entry (lines tied to a payment) lists
  //     only bank/cash journals. The record's current journal always stays listed (even an invalid type such
  //     as a legacy manual entry on a bank journal) so the form never loses its value — the BE refuses on
  //     save with a clear message, see JournalEntryService.assertManualEntryJournalType.
  const isPaymentOriginEntryOptions = (record?.lines ?? []).some(line => line.paymentId != null)

  const journalOptions = journalOptionsWithCurrent.filter(journal => {
    if (record?.journalId != null && journal.id === record.journalId) return true

    const type = journal.type?.toLowerCase() ?? null

    if (!type) return false

    return isPaymentOriginEntryOptions ? type === 'bank' || type === 'cash' : type === 'general'
  })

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
    // VI: tableLayout cố định để colgroup theo tỷ lệ phần trăm quyết định bề rộng cột (kéo-độ-rộng ở hàng tiêu đề).
    // EN: Fixed layout so the percentage colgroup decides column widths (header-row column resizing).
    tableLayout: 'fixed',
    width: '100%',

    // VI: Nét chấm mịn dọc phân cách từng cột như lưới Chấm công, màu nhạt hơn đường kẻ dòng mặc định (divider
    //     alpha 0.12; chấm dùng 0.08 — áp chung cho ba bảng chỉ đọc dùng style này): borderCollapse separate để
    //     viền chấm hiển thị đúng như khai báo. Ngoại lệ cột đứng ngay trước cột nút "Chọn cột hiển thị" (ô cuối
    //     bảng) không có nét chấm ở ranh giới này — selector loại trừ ô áp chót đang render nên tự thích ứng khi
    //     ẩn/hiện cột. Gạch ngang trên cùng đúng định dạng đường kẻ dòng (1px solid divider); hai đầu trái/phải
    //     không đóng bằng gạch dọc.
    // EN: Fine dotted vertical separators between columns like the attendance grid, in a color lighter than the
    //     default row lines (divider alpha 0.12; dots use 0.08 — shared by the three read-only tables using this
    //     style): borderCollapse separate so the dotted borders render as declared. Exception: the column right
    //     before the "Choose displayed columns" button column (the table's last cell) gets no dotted line at that
    //     boundary — the selector excludes the rendered penultimate cell, so it adapts as columns are hidden/shown.
    //     The top rule matches the row-line format (1px solid divider); neither end is closed with a vertical rule.
    borderCollapse: 'separate',
    borderSpacing: 0,
    borderTop: `1px solid ${theme.palette.divider}`,
    '& .MuiTableCell-root:not(:last-of-type):not(:nth-last-of-type(2))': {
      borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
    },
    '& .MuiTableCell-root': {
      fontSize: JOURNAL_TEXT_FONT_SIZE,
      fontFamily:
        JOURNAL_TEXT_FONT_FAMILY,
      color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
      overflow: 'hidden'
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
              {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
              <colgroup>
                {[...visibleRelatedPaymentsKeys].map(key => (
                  <col
                    key={key}
                    style={{ width: `${relatedPaymentsColumnWidths.getColumnPercent(key, [...visibleRelatedPaymentsKeys, 'picker'])}%` }}
                  />
                ))}
                <col style={{ width: 48 }} />
              </colgroup>
              <TableHead>
                <TableRow>
                  <ResizableTableCell
                    columnKey='paymentName'
                    hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'paymentName'}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Chứng từ thanh toán'
                    onResizePointerDown={(event, key) =>
                      relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                    }
                  >
                    Chứng từ thanh toán
                  </ResizableTableCell>
                  {relatedPaymentsCols.isColumnVisible('date') && (
                    <ResizableTableCell
                      columnKey='date'
                      hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'date'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Ngày'
                      onResizePointerDown={(event, key) =>
                        relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                      }
                    >
                      Ngày
                    </ResizableTableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('journalName') && (
                    <ResizableTableCell
                      columnKey='journalName'
                      hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'journalName'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Sổ nhật ký'
                      onResizePointerDown={(event, key) =>
                        relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                      }
                    >
                      Sổ nhật ký
                    </ResizableTableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('amount') && (
                    <ResizableTableCell
                      columnKey='amount'
                      hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'amount'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Số tiền'
                      onResizePointerDown={(event, key) =>
                        relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                      }
                    >
                      Số tiền
                    </ResizableTableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('reconciledAmount') && (
                    <ResizableTableCell
                      columnKey='reconciledAmount'
                      hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'reconciledAmount'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Đã đối soát với hoá đơn này'
                      onResizePointerDown={(event, key) =>
                        relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                      }
                    >
                      Đã đối soát với hoá đơn này
                    </ResizableTableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('state') && (
                    <ResizableTableCell
                      columnKey='state'
                      hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'state'}
                      align='center'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Trạng thái'
                      onResizePointerDown={(event, key) =>
                        relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                      }
                    >
                      Trạng thái
                    </ResizableTableCell>
                  )}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'paymentName', label: 'Chứng từ thanh toán' }]}
                    options={[
                      { key: 'date', label: 'Ngày' },
                      { key: 'journalName', label: 'Sổ nhật ký' },
                      { key: 'amount', label: 'Số tiền' },
                      { key: 'reconciledAmount', label: 'Đã đối soát với hoá đơn này' },
                      { key: 'state', label: 'Trạng thái' }
                    ]}
                    isColumnVisible={relatedPaymentsCols.isColumnVisible}
                    onToggleColumnVisible={relatedPaymentsCols.toggleColumnVisible}
                    popoverTextSx={journalTextSx}
                  />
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
                    {relatedPaymentsCols.isColumnVisible('date') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {payment.date ? String(payment.date).slice(0, 10) : '—'}
                      </TableCell>
                    )}
                    {relatedPaymentsCols.isColumnVisible('journalName') && (
                      <TableCell>{payment.journalName ?? '—'}</TableCell>
                    )}
                    {relatedPaymentsCols.isColumnVisible('amount') && (
                      <TableCell align='right'>
                        {payment.amount != null ? formatMoney(Number(payment.amount)) : '—'}
                      </TableCell>
                    )}
                    {relatedPaymentsCols.isColumnVisible('reconciledAmount') && (
                      <TableCell align='right'>
                        {payment.reconciledAmount != null ? formatMoney(Number(payment.reconciledAmount)) : '—'}
                      </TableCell>
                    )}
                    {relatedPaymentsCols.isColumnVisible('state') && (
                      <TableCell align='center'>{paymentDocumentStateLabel(payment.state)}</TableCell>
                    )}
                    {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                    <TableCell />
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
              {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
              <colgroup>
                {[...visibleRelatedOrdersKeys].map(key => (
                  <col
                    key={key}
                    style={{ width: `${relatedOrdersColumnWidths.getColumnPercent(key, [...visibleRelatedOrdersKeys, 'picker'])}%` }}
                  />
                ))}
                <col style={{ width: 48 }} />
              </colgroup>
              <TableHead>
                <TableRow>
                  <ResizableTableCell
                    columnKey='orderName'
                    hideResizeHandle={relatedOrdersPickerBoundaryKey === 'orderName'}
                    resizeAriaLabel={`Kéo để thay đổi độ rộng cột ${relatedOrderNumberLabel}`}
                    onResizePointerDown={(event, key) =>
                      relatedOrdersColumnWidths.startColumnResize(event, key, visibleRelatedOrdersKeys)
                    }
                  >
                    {relatedOrderNumberLabel}
                  </ResizableTableCell>
                  {relatedOrdersCols.isColumnVisible('dateOrder') && (
                    <ResizableTableCell
                      columnKey='dateOrder'
                      hideResizeHandle={relatedOrdersPickerBoundaryKey === 'dateOrder'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Ngày đặt hàng'
                      onResizePointerDown={(event, key) =>
                        relatedOrdersColumnWidths.startColumnResize(event, key, visibleRelatedOrdersKeys)
                      }
                    >
                      Ngày đặt hàng
                    </ResizableTableCell>
                  )}
                  {relatedOrdersCols.isColumnVisible('partnerName') && (
                    <ResizableTableCell
                      columnKey='partnerName'
                      hideResizeHandle={relatedOrdersPickerBoundaryKey === 'partnerName'}
                      resizeAriaLabel={`Kéo để thay đổi độ rộng cột ${relatedOrderPartnerLabel}`}
                      onResizePointerDown={(event, key) =>
                        relatedOrdersColumnWidths.startColumnResize(event, key, visibleRelatedOrdersKeys)
                      }
                    >
                      {relatedOrderPartnerLabel}
                    </ResizableTableCell>
                  )}
                  {relatedOrdersCols.isColumnVisible('amountTotal') && (
                    <ResizableTableCell
                      columnKey='amountTotal'
                      hideResizeHandle={relatedOrdersPickerBoundaryKey === 'amountTotal'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Tổng tiền'
                      onResizePointerDown={(event, key) =>
                        relatedOrdersColumnWidths.startColumnResize(event, key, visibleRelatedOrdersKeys)
                      }
                    >
                      Tổng tiền
                    </ResizableTableCell>
                  )}
                  {relatedOrdersCols.isColumnVisible('state') && (
                    <ResizableTableCell
                      columnKey='state'
                      hideResizeHandle={relatedOrdersPickerBoundaryKey === 'state'}
                      align='center'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Trạng thái'
                      onResizePointerDown={(event, key) =>
                        relatedOrdersColumnWidths.startColumnResize(event, key, visibleRelatedOrdersKeys)
                      }
                    >
                      Trạng thái
                    </ResizableTableCell>
                  )}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'orderName', label: relatedOrderNumberLabel }]}
                    options={[
                      { key: 'dateOrder', label: 'Ngày đặt hàng' },
                      { key: 'partnerName', label: relatedOrderPartnerLabel },
                      { key: 'amountTotal', label: 'Tổng tiền' },
                      { key: 'state', label: 'Trạng thái' }
                    ]}
                    isColumnVisible={relatedOrdersCols.isColumnVisible}
                    onToggleColumnVisible={relatedOrdersCols.toggleColumnVisible}
                    popoverTextSx={journalTextSx}
                  />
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
                      {relatedOrdersCols.isColumnVisible('dateOrder') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {order.dateOrder ? String(order.dateOrder).slice(0, 10) : '—'}
                        </TableCell>
                      )}
                      {relatedOrdersCols.isColumnVisible('partnerName') && (
                        <TableCell>{order.partnerName ?? '—'}</TableCell>
                      )}
                      {relatedOrdersCols.isColumnVisible('amountTotal') && (
                        <TableCell align='right'>
                          {order.amountTotal != null ? formatMoney(Number(order.amountTotal)) : '—'}
                        </TableCell>
                      )}
                      {relatedOrdersCols.isColumnVisible('state') && (
                        <TableCell align='center'>{relatedOrderStateLabelFn(order.state)}</TableCell>
                      )}
                      {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                      <TableCell />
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

      {/* VI: Khối riêng của bút toán phiếu lương trên tab Thông tin chung — đối xứng khối hoá đơn của INV/BILL
          ở trên nhưng với đặc thù của phiếu lương: bảng Phiếu lương liên quan (phiếu sinh ra bút toán này) và
          bảng Chứng từ thanh toán của bút toán (các payment đang đối soát thật với dòng phải trả của bút toán,
          suy từ partial như relatedPayments của hoá đơn). Bảng Hạng mục đối soát phía dưới khối này dùng chung
          cho MỌI bút toán có đối soát (mở rộng 2026-12-21 theo yêu cầu người dùng, trước đó chỉ trong khối lương).
          EN: Payroll-entry block on the General tab — mirrored against the INV/BILL invoice block above but with
          payslip specifics: the Related Payslips table (the payslip that generated this entry) and this entry's
          payment documents (payments really reconciled with its payable lines, from partials like invoice
          relatedPayments). The Reconciled Items table below this block is shared by EVERY entry that has
          reconciliations (widened 2026-12-21 per user request; previously payroll-block only). */}
      {isPayrollEntry && (
        <Box sx={{ mt: 3 }}>
          <Typography
            variant='subtitle2'
            sx={{ fontWeight: 600, mt: 3, mb: 1, fontSize: JOURNAL_TEXT_FONT_SIZE, fontFamily: JOURNAL_TEXT_FONT_FAMILY }}
          >
            Phiếu lương liên quan
          </Typography>
          <Table size='small' sx={invoiceTableSx}>
            {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
            <colgroup>
              {[...visibleRelatedPayslipsKeys].map(key => (
                <col
                  key={key}
                  style={{ width: `${relatedPayslipsColumnWidths.getColumnPercent(key, [...visibleRelatedPayslipsKeys, 'picker'])}%` }}
                />
              ))}
              <col style={{ width: 48 }} />
            </colgroup>
            <TableHead>
              <TableRow>
                <ResizableTableCell
                  columnKey='payslipName'
                  hideResizeHandle={relatedPayslipsPickerBoundaryKey === 'payslipName'}
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Phiếu lương'
                  onResizePointerDown={(event, key) =>
                    relatedPayslipsColumnWidths.startColumnResize(event, key, visibleRelatedPayslipsKeys)
                  }
                >
                  Phiếu lương
                </ResizableTableCell>
                {relatedPayslipsCols.isColumnVisible('employeeName') && (
                  <ResizableTableCell
                    columnKey='employeeName'
                    hideResizeHandle={relatedPayslipsPickerBoundaryKey === 'employeeName'}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Nhân viên'
                    onResizePointerDown={(event, key) =>
                      relatedPayslipsColumnWidths.startColumnResize(event, key, visibleRelatedPayslipsKeys)
                    }
                  >
                    Nhân viên
                  </ResizableTableCell>
                )}
                {relatedPayslipsCols.isColumnVisible('period') && (
                  <ResizableTableCell
                    columnKey='period'
                    hideResizeHandle={relatedPayslipsPickerBoundaryKey === 'period'}
                    sx={{ whiteSpace: 'nowrap' }}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Kỳ lương'
                    onResizePointerDown={(event, key) =>
                      relatedPayslipsColumnWidths.startColumnResize(event, key, visibleRelatedPayslipsKeys)
                    }
                  >
                    Kỳ lương
                  </ResizableTableCell>
                )}
                {relatedPayslipsCols.isColumnVisible('netWage') && (
                  <ResizableTableCell
                    columnKey='netWage'
                    hideResizeHandle={relatedPayslipsPickerBoundaryKey === 'netWage'}
                    align='right'
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Thực nhận'
                    onResizePointerDown={(event, key) =>
                      relatedPayslipsColumnWidths.startColumnResize(event, key, visibleRelatedPayslipsKeys)
                    }
                  >
                    Thực nhận
                  </ResizableTableCell>
                )}
                {relatedPayslipsCols.isColumnVisible('state') && (
                  <ResizableTableCell
                    columnKey='state'
                    hideResizeHandle={relatedPayslipsPickerBoundaryKey === 'state'}
                    align='center'
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Trạng thái'
                    onResizePointerDown={(event, key) =>
                      relatedPayslipsColumnWidths.startColumnResize(event, key, visibleRelatedPayslipsKeys)
                    }
                  >
                    Trạng thái
                  </ResizableTableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'payslipName', label: 'Phiếu lương' }]}
                  options={[
                    { key: 'employeeName', label: 'Nhân viên' },
                    { key: 'period', label: 'Kỳ lương' },
                    { key: 'netWage', label: 'Thực nhận' },
                    { key: 'state', label: 'Trạng thái' }
                  ]}
                  isColumnVisible={relatedPayslipsCols.isColumnVisible}
                  onToggleColumnVisible={relatedPayslipsCols.toggleColumnVisible}
                  popoverTextSx={journalTextSx}
                />
              </TableRow>
            </TableHead>
            <TableBody>
              {(record?.relatedPayslips ?? []).map(payslip => (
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
                        ? `${payslip.dateFrom ? String(payslip.dateFrom).slice(0, 10) : '—'} → ${
                            payslip.dateTo ? String(payslip.dateTo).slice(0, 10) : '—'
                          }`
                        : '—'}
                    </TableCell>
                  )}
                  {relatedPayslipsCols.isColumnVisible('netWage') && (
                    <TableCell align='right'>
                      {payslip.netWage != null ? formatMoney(Number(payslip.netWage)) : '—'}
                    </TableCell>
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

          <Typography
            variant='subtitle2'
            sx={{ fontWeight: 600, mt: 3, mb: 1, fontSize: JOURNAL_TEXT_FONT_SIZE, fontFamily: JOURNAL_TEXT_FONT_FAMILY }}
          >
            Chứng từ thanh toán của bút toán
          </Typography>
          {(record?.relatedPayments?.length ?? 0) > 0 ? (
            <Table size='small' sx={invoiceTableSx}>
              {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
              <colgroup>
                {[...visiblePayrollPaymentsKeys].map(key => (
                  <col
                    key={key}
                    style={{ width: `${payrollPaymentsColumnWidths.getColumnPercent(key, [...visiblePayrollPaymentsKeys, 'picker'])}%` }}
                  />
                ))}
                <col style={{ width: 48 }} />
              </colgroup>
              <TableHead>
                <TableRow>
                  <ResizableTableCell
                    columnKey='paymentName'
                    hideResizeHandle={payrollPaymentsPickerBoundaryKey === 'paymentName'}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Chứng từ thanh toán'
                    onResizePointerDown={(event, key) =>
                      payrollPaymentsColumnWidths.startColumnResize(event, key, visiblePayrollPaymentsKeys)
                    }
                  >
                    Chứng từ thanh toán
                  </ResizableTableCell>
                  {payrollPaymentsCols.isColumnVisible('date') && (
                    <ResizableTableCell
                      columnKey='date'
                      hideResizeHandle={payrollPaymentsPickerBoundaryKey === 'date'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Ngày'
                      onResizePointerDown={(event, key) =>
                        payrollPaymentsColumnWidths.startColumnResize(event, key, visiblePayrollPaymentsKeys)
                      }
                    >
                      Ngày
                    </ResizableTableCell>
                  )}
                  {payrollPaymentsCols.isColumnVisible('journalName') && (
                    <ResizableTableCell
                      columnKey='journalName'
                      hideResizeHandle={payrollPaymentsPickerBoundaryKey === 'journalName'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Sổ nhật ký'
                      onResizePointerDown={(event, key) =>
                        payrollPaymentsColumnWidths.startColumnResize(event, key, visiblePayrollPaymentsKeys)
                      }
                    >
                      Sổ nhật ký
                    </ResizableTableCell>
                  )}
                  {payrollPaymentsCols.isColumnVisible('amount') && (
                    <ResizableTableCell
                      columnKey='amount'
                      hideResizeHandle={payrollPaymentsPickerBoundaryKey === 'amount'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Số tiền'
                      onResizePointerDown={(event, key) =>
                        payrollPaymentsColumnWidths.startColumnResize(event, key, visiblePayrollPaymentsKeys)
                      }
                    >
                      Số tiền
                    </ResizableTableCell>
                  )}
                  {payrollPaymentsCols.isColumnVisible('reconciledAmount') && (
                    <ResizableTableCell
                      columnKey='reconciledAmount'
                      hideResizeHandle={payrollPaymentsPickerBoundaryKey === 'reconciledAmount'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Đã đối soát với bút toán này'
                      onResizePointerDown={(event, key) =>
                        payrollPaymentsColumnWidths.startColumnResize(event, key, visiblePayrollPaymentsKeys)
                      }
                    >
                      Đã đối soát với bút toán này
                    </ResizableTableCell>
                  )}
                  {payrollPaymentsCols.isColumnVisible('state') && (
                    <ResizableTableCell
                      columnKey='state'
                      hideResizeHandle={payrollPaymentsPickerBoundaryKey === 'state'}
                      align='center'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Trạng thái'
                      onResizePointerDown={(event, key) =>
                        payrollPaymentsColumnWidths.startColumnResize(event, key, visiblePayrollPaymentsKeys)
                      }
                    >
                      Trạng thái
                    </ResizableTableCell>
                  )}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'paymentName', label: 'Chứng từ thanh toán' }]}
                    options={[
                      { key: 'date', label: 'Ngày' },
                      { key: 'journalName', label: 'Sổ nhật ký' },
                      { key: 'amount', label: 'Số tiền' },
                      { key: 'reconciledAmount', label: 'Đã đối soát với bút toán này' },
                      { key: 'state', label: 'Trạng thái' }
                    ]}
                    isColumnVisible={payrollPaymentsCols.isColumnVisible}
                    onToggleColumnVisible={payrollPaymentsCols.toggleColumnVisible}
                    popoverTextSx={journalTextSx}
                  />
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
                    <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {payment.name ?? (payment.paymentId != null ? `Payment #${payment.paymentId}` : '—')}
                    </TableCell>
                    {payrollPaymentsCols.isColumnVisible('date') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {payment.date ? String(payment.date).slice(0, 10) : '—'}
                      </TableCell>
                    )}
                    {payrollPaymentsCols.isColumnVisible('journalName') && (
                      <TableCell>{payment.journalName ?? '—'}</TableCell>
                    )}
                    {payrollPaymentsCols.isColumnVisible('amount') && (
                      <TableCell align='right'>
                        {payment.amount != null ? formatMoney(Number(payment.amount)) : '—'}
                      </TableCell>
                    )}
                    {payrollPaymentsCols.isColumnVisible('reconciledAmount') && (
                      <TableCell align='right'>
                        {payment.reconciledAmount != null ? formatMoney(Number(payment.reconciledAmount)) : '—'}
                      </TableCell>
                    )}
                    {payrollPaymentsCols.isColumnVisible('state') && (
                      <TableCell align='center'>{paymentDocumentStateLabel(payment.state)}</TableCell>
                    )}
                    {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                    <TableCell />
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography variant='body2' sx={{ color: 'text.secondary', ...journalTextSx }}>
              Chưa có chứng từ thanh toán liên quan.
            </Typography>
          )}
        </Box>
      )}

      {/* VI: Bảng Thanh toán liên quan dùng chung cho MỌI bút toán CÓ PHẦN THANH TOÁN (mở rộng 2026-12-21 theo
          yêu cầu người dùng, tương tự bảng Hạng mục đối soát phía dưới): các bút toán ngoài khối hoá đơn INV/BILL
          và ngoài khối phiếu lương — bút toán thanh toán (PCSH/PBNK tự nó), bút toán tay đã đối soát với payment —
          hiện bảng đúng mẫu trình bày Thanh toán liên quan của INV/BILL (tiêu đề “Thanh toán liên quan”, các cột
          Chứng từ thanh toán/Ngày/Sổ nhật ký/Số tiền/Đã đối soát với bút toán này/Trạng thái,
          bấm cả dòng mở chi tiết Chứng từ thanh toán; colgroup kéo-được các cột dữ liệu + cột chọn-cột cuối cố định 48px như các bảng trên). Chỉ hiện
          khi BE trả relatedPayments có dòng — bút toán không có thanh toán nào thì khối tự ẩn như Hạng mục đối soát.
          BE suy danh sách theo tập đối soát bao đóng của bút toán (đính chính 2026-12-21) nên xem từ một bút toán
          thanh toán vẫn thấy payment anh em cùng trả một hoá đơn (vd entries/11 thấy cả PCSH1 + PBNK1).
          Bảng dùng chung bộ cột/bề rộng visibleRelatedPayments/relatedPaymentsColumnWidths với bảng thanh toán của
          INV vì ba ngữ cảnh (hoá đơn/bút toán lương/bút toán thường) không bao giờ cùng xuất hiện trên một chứng từ.
          EN: The Related Payments table shared by EVERY entry WITH a payment part (widened 2026-12-21 per user
          request, like the Reconciled Items table below): entries outside the INV/BILL invoice block and the
          payroll block — payment entries themselves (PCSH/PBNK), manual entries reconciled with a payment —
          get a table in the INV/BILL Related Payments presentation (the “Thanh toán liên quan” heading, the
          payment document/date/journal/amount/reconciled-with-this-entry/state columns,
          whole-row click opening the payment detail; resizable data columns + fixed-48px picker column like the tables above).
          It shows only when the BE returns relatedPayments rows — entries with no payment part hide it, like
          Reconciled Items. The BE derives the list over this entry's closure-expanded reconciliation set
          (corrected 2026-12-21), so a payment entry also shows its sibling payment settling the same invoice
          (e.g. entries/11 shows both PCSH1 + PBNK1). It shares the INV payments table's column/width state because the three contexts
          (invoice/payroll/ordinary entry) never co-occur on one document. */}
      {!isInvoice && !isPayrollEntry && (record?.relatedPayments?.length ?? 0) > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography
            variant='subtitle2'
            sx={{ fontWeight: 600, mt: 3, mb: 1, fontSize: JOURNAL_TEXT_FONT_SIZE, fontFamily: JOURNAL_TEXT_FONT_FAMILY }}
          >
            Thanh toán liên quan
          </Typography>
          <Table size='small' sx={invoiceTableSx}>
            {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
            <colgroup>
              {[...visibleRelatedPaymentsKeys].map(key => (
                <col
                  key={key}
                  style={{ width: `${relatedPaymentsColumnWidths.getColumnPercent(key, [...visibleRelatedPaymentsKeys, 'picker'])}%` }}
                />
              ))}
              <col style={{ width: 48 }} />
            </colgroup>
            <TableHead>
              <TableRow>
                <ResizableTableCell
                  columnKey='paymentName'
                  hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'paymentName'}
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Chứng từ thanh toán'
                  onResizePointerDown={(event, key) =>
                    relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                  }
                >
                  Chứng từ thanh toán
                </ResizableTableCell>
                {relatedPaymentsCols.isColumnVisible('date') && (
                  <ResizableTableCell
                    columnKey='date'
                    hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'date'}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Ngày'
                    onResizePointerDown={(event, key) =>
                      relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                    }
                  >
                    Ngày
                  </ResizableTableCell>
                )}
                {relatedPaymentsCols.isColumnVisible('journalName') && (
                  <ResizableTableCell
                    columnKey='journalName'
                    hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'journalName'}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Sổ nhật ký'
                    onResizePointerDown={(event, key) =>
                      relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                    }
                  >
                    Sổ nhật ký
                  </ResizableTableCell>
                )}
                {relatedPaymentsCols.isColumnVisible('amount') && (
                  <ResizableTableCell
                    columnKey='amount'
                    hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'amount'}
                    align='right'
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Số tiền'
                    onResizePointerDown={(event, key) =>
                      relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                    }
                  >
                    Số tiền
                  </ResizableTableCell>
                )}
                {relatedPaymentsCols.isColumnVisible('reconciledAmount') && (
                  <ResizableTableCell
                    columnKey='reconciledAmount'
                    hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'reconciledAmount'}
                    align='right'
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Đã đối soát với bút toán này'
                    onResizePointerDown={(event, key) =>
                      relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                    }
                  >
                    Đã đối soát với bút toán này
                  </ResizableTableCell>
                )}
                {relatedPaymentsCols.isColumnVisible('state') && (
                  <ResizableTableCell
                    columnKey='state'
                    hideResizeHandle={relatedPaymentsPickerBoundaryKey === 'state'}
                    align='center'
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Trạng thái'
                    onResizePointerDown={(event, key) =>
                      relatedPaymentsColumnWidths.startColumnResize(event, key, visibleRelatedPaymentsKeys)
                    }
                  >
                    Trạng thái
                  </ResizableTableCell>
                )}
                <ColumnVisibilityPickerCell
                  lockedOptions={[{ key: 'paymentName', label: 'Chứng từ thanh toán' }]}
                  options={[
                    { key: 'date', label: 'Ngày' },
                    { key: 'journalName', label: 'Sổ nhật ký' },
                    { key: 'amount', label: 'Số tiền' },
                    { key: 'reconciledAmount', label: 'Đã đối soát với bút toán này' },
                    { key: 'state', label: 'Trạng thái' }
                  ]}
                  isColumnVisible={relatedPaymentsCols.isColumnVisible}
                  onToggleColumnVisible={relatedPaymentsCols.toggleColumnVisible}
                  popoverTextSx={journalTextSx}
                />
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
                  <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                    {payment.name ?? (payment.paymentId != null ? `Payment #${payment.paymentId}` : '—')}
                  </TableCell>
                  {relatedPaymentsCols.isColumnVisible('date') && (
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      {payment.date ? String(payment.date).slice(0, 10) : '—'}
                    </TableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('journalName') && (
                    <TableCell>{payment.journalName ?? '—'}</TableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('amount') && (
                    <TableCell align='right'>
                      {payment.amount != null ? formatMoney(Number(payment.amount)) : '—'}
                    </TableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('reconciledAmount') && (
                    <TableCell align='right'>
                      {payment.reconciledAmount != null ? formatMoney(Number(payment.reconciledAmount)) : '—'}
                    </TableCell>
                  )}
                  {relatedPaymentsCols.isColumnVisible('state') && (
                    <TableCell align='center'>{paymentDocumentStateLabel(payment.state)}</TableCell>
                  )}
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}

      {/* VI: Bảng Hạng mục đối soát dùng chung mọi bút toán CÓ ĐỐI SOÁT (mở rộng 2026-12-21 theo yêu cầu người
          dùng từ phạm vi bút toán lương): mỗi dòng bút toán tham gia đối chiếu một mục — gồm dòng đối tác phía
          chứng từ thanh toán — mirror danh sách mở từ nút stat “Hạng mục đã đối chiếu” `open_reconcile_view`
          của Odoo (đối chiếu txu3 entry 2488 ↔ ERP 16 cùng ngày: Odoo hiện 3 dòng). BE mở rộng hạng mục theo
          NHÓM đối soát đầy đủ (`full_reconcile_id`) chứ không chỉ các partial chạm trực tiếp bút toán này —
          đính chính 2026-12-21 theo ERP 11 ↔ txu3 2483: hoá đơn trả bằng hai chứng từ thanh toán thì xem từ
          một chứng từ thanh toán Odoo vẫn hiện đủ 3 dòng cân bằng, FE map thẳng danh sách BE trả (không tự
          lọc/gom lại) nên tự đúng theo. Bút toán không có đối soát thì khối tự ẩn (BE trả reconciledItems rỗng).
          EN: The Reconciled Items table shared by EVERY entry WITH reconciliations (widened 2026-12-21 per user
          request from the payroll-only scope): one row per journal line taking part in the reconciliations —
          including counterpart lines on payment entries — mirroring the list opened from Odoo's
          `open_reconcile_view` stat button (reconciled against txu3 entry 2488 ↔ ERP 16 the same day: Odoo
          shows 3 lines). The BE expands the items by FULL RECONCILE GROUP (`full_reconcile_id`), not only by
          partials directly touching this entry — corrected 2026-12-21 per ERP 11 ↔ txu3 2483: an invoice
          settled by two payments shows all 3 balanced lines from either payment on Odoo, and the FE simply
          renders the BE list as-is (no own filtering/grouping), so it follows automatically. Entries without
          reconciliations hide the block (the BE returns no reconciled items). */}
      {(record?.reconciledItems?.length ?? 0) > 0 && (
        <>
          <Typography
            variant='subtitle2'
            sx={{ fontWeight: 600, mt: 3, mb: 1, fontSize: JOURNAL_TEXT_FONT_SIZE, fontFamily: JOURNAL_TEXT_FONT_FAMILY }}
          >
            Hạng mục đối soát
          </Typography>
          <Table size='small' sx={invoiceTableSx}>
              {/* VI: Colgroup riêng của bảng đối chiếu: các cột dữ liệu theo tỷ lệ % như thường lệ, cột chọn-cột
                  cuối đặt bề rộng px CỐ ĐỊNH 48px vừa nút 32px trên header (không còn cột icon mở ở thân bảng
                  theo yêu cầu người dùng — bấm cả dòng vẫn mở bút toán chứa dòng).
                  EN: This table's own colgroup: data columns keep percentage widths as usual, while the
                  trailing column-picker column is a FIXED 48px fitting the 32px header button (the body
                  open-icon column is gone per the user's request — whole-row clicks still open the entry). */}
              <colgroup>
                {visibleReconciledItemsKeys.map(key => (
                  <col
                    key={key}
                    style={{
                      width: `${reconciledItemsColumnWidths.getColumnPercent(key, [...visibleReconciledItemsKeys, 'picker'])}%`
                    }}
                  />
                ))}
                <col style={{ width: 48 }} />
              </colgroup>
              <TableHead>
                <TableRow>
                  <ResizableTableCell
                    columnKey='moveName'
                    hideResizeHandle={reconciledItemsPickerBoundaryKey === 'moveName'}
                    resizeAriaLabel='Kéo để thay đổi độ rộng cột Số chứng từ'
                    onResizePointerDown={(event, key) =>
                      reconciledItemsColumnWidths.startColumnResize(event, key, visibleReconciledItemsKeys)
                    }
                  >
                    Số chứng từ
                  </ResizableTableCell>
                  {reconciledItemsCols.isColumnVisible('account') && (
                    <ResizableTableCell
                      columnKey='account'
                      hideResizeHandle={reconciledItemsPickerBoundaryKey === 'account'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Tài khoản'
                      onResizePointerDown={(event, key) =>
                        reconciledItemsColumnWidths.startColumnResize(event, key, visibleReconciledItemsKeys)
                      }
                    >
                      Tài khoản
                    </ResizableTableCell>
                  )}
                  {reconciledItemsCols.isColumnVisible('lineName') && (
                    <ResizableTableCell
                      columnKey='lineName'
                      hideResizeHandle={reconciledItemsPickerBoundaryKey === 'lineName'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Diễn giải'
                      onResizePointerDown={(event, key) =>
                        reconciledItemsColumnWidths.startColumnResize(event, key, visibleReconciledItemsKeys)
                      }
                    >
                      Diễn giải
                    </ResizableTableCell>
                  )}
                  {reconciledItemsCols.isColumnVisible('partnerName') && (
                    <ResizableTableCell
                      columnKey='partnerName'
                      hideResizeHandle={reconciledItemsPickerBoundaryKey === 'partnerName'}
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Đối tác'
                      onResizePointerDown={(event, key) =>
                        reconciledItemsColumnWidths.startColumnResize(event, key, visibleReconciledItemsKeys)
                      }
                    >
                      Đối tác
                    </ResizableTableCell>
                  )}
                  {reconciledItemsCols.isColumnVisible('debit') && (
                    <ResizableTableCell
                      columnKey='debit'
                      hideResizeHandle={reconciledItemsPickerBoundaryKey === 'debit'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Nợ'
                      onResizePointerDown={(event, key) =>
                        reconciledItemsColumnWidths.startColumnResize(event, key, visibleReconciledItemsKeys)
                      }
                    >
                      Nợ
                    </ResizableTableCell>
                  )}
                  {reconciledItemsCols.isColumnVisible('credit') && (
                    <ResizableTableCell
                      columnKey='credit'
                      hideResizeHandle={reconciledItemsPickerBoundaryKey === 'credit'}
                      align='right'
                      resizeAriaLabel='Kéo để thay đổi độ rộng cột Có'
                      onResizePointerDown={(event, key) =>
                        reconciledItemsColumnWidths.startColumnResize(event, key, visibleReconciledItemsKeys)
                      }
                    >
                      Có
                    </ResizableTableCell>
                  )}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'moveName', label: 'Số chứng từ' }]}
                    options={[
                      { key: 'account', label: 'Tài khoản' },
                      { key: 'lineName', label: 'Diễn giải' },
                      { key: 'partnerName', label: 'Đối tác' },
                      { key: 'debit', label: 'Nợ' },
                      { key: 'credit', label: 'Có' }
                    ]}
                    isColumnVisible={reconciledItemsCols.isColumnVisible}
                    onToggleColumnVisible={reconciledItemsCols.toggleColumnVisible}
                    popoverTextSx={journalTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {(record?.reconciledItems ?? []).map((item, index) => {
                  // VI: Mỗi mục là một dòng bút toán tham gia đối chiếu (mirror danh sách mở từ nút stat
                  //     "Hạng mục đã đối chiếu" của Odoo): bấm dòng mở bút toán chứa dòng đó — dòng của chính
                  //     bút toán này mở lại trang hiện tại, dòng đối tác mở chứng từ đối ứng.
                  // EN: Each item is one journal line taking part in the reconciliations (mirroring the list
                  //     opened from Odoo's "Reconciled Entries" stat button): clicking a row opens the entry
                  //     holding that line — own lines reopen this page, counterpart lines open their document.
                  const accountLabel = (code?: string | null, name?: string | null) =>
                    [code, name].filter(Boolean).join(' — ') || '—'

                  const sideAmount = (value?: number | string | null) =>
                    value != null && Number(value) !== 0 ? formatMoney(Number(value)) : '—'

                  return (
                    <TableRow
                      key={`${item.lineId ?? 'line'}-${index}`}
                      hover={item.moveId != null}
                      title={item.moveId != null ? 'Mở bút toán chứa dòng này' : undefined}
                      onClick={
                        item.moveId != null
                          ? () => router.push(`${localePrefix}/accounting/entries/${item.moveId}`)
                          : undefined
                      }
                      sx={{ cursor: item.moveId != null ? 'pointer' : 'default' }}
                    >
                      <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                        {item.moveName ?? (item.moveId != null ? `#${item.moveId}` : '—')}
                      </TableCell>
                      {reconciledItemsCols.isColumnVisible('account') && (
                        <TableCell>{accountLabel(item.accountCode, item.accountName)}</TableCell>
                      )}
                      {reconciledItemsCols.isColumnVisible('lineName') && (
                        <TableCell>{item.lineName ?? '—'}</TableCell>
                      )}
                      {reconciledItemsCols.isColumnVisible('partnerName') && (
                        <TableCell>{item.partnerName ?? '—'}</TableCell>
                      )}
                      {reconciledItemsCols.isColumnVisible('debit') && (
                        <TableCell align='right'>{sideAmount(item.debit)}</TableCell>
                      )}
                      {reconciledItemsCols.isColumnVisible('credit') && (
                        <TableCell align='right'>{sideAmount(item.credit)}</TableCell>
                      )}
                      {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề (cột cố định 48px, không còn icon mở ở thân bảng).
                          EN: Empty cell matching the header row's column-picker cell (fixed 48px column, no body open icon). */}
                      <TableCell />
                    </TableRow>
                  )
                })}
              </TableBody>
          </Table>
        </>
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
  // VI: Tab Chi tiết hoá đơn (INV/BILL) — bản gọn theo yêu cầu: chỉ bảng dòng hàng hoá (product)
  //     và khối tổng cộng; dòng COGS (phía INV) nằm ở tab Hạng mục bút toán như journal items phía Odoo.
  //     Từ 2026-12-22 hoá đơn NHÁP sửa được dòng hàng hoá ngay tại tab này (lưới sửa riêng ở dưới,
  //     cùng một tab khi nháp); các trạng thái khác giữ bản chỉ đọc này.
  // EN: Invoice-details tab (INV/BILL) — trimmed per request: only the product-lines table and the
  //     totals block; COGS lines stay on the Journal Items tab like Odoo's journal items. Since
  //     2026-12-22 DRAFT invoices edit their product lines on this very tab (a separate editor grid
  //     below, on the same tab while draft); other states keep this read-only view.
  const invoiceLines = record?.lines ?? []
  const invoiceProductLines = invoiceLines.filter(line => line.displayType === 'product')

  // VI: Hoá đơn/bill NHÁP sửa được dòng hàng hoá ngay trên trang này (từ 2026-12-22, mirror form hoá
  //     đơn Odoo ở draft + vòng đời phiếu lương: ghi sổ → đưa về nháp (gỡ đối soát thanh toán) → sửa
  //     dòng → ghi sổ lại). Tab Hạng mục bút toán vẫn chỉ đọc với hoá đơn — dòng Nợ/Có do BE sinh lại
  //     từ dòng hàng hoá khi lưu.
  // EN: DRAFT invoices/bills edit their product lines right here (since 2026-12-22, mirroring the Odoo
  //     invoice form in draft + the payslip lifecycle: post → reset to draft (payment reconciliations
  //     removed) → edit lines → re-post). The Journal Items tab stays read-only for invoices — the BE
  //     regenerates the Dr/Cr lines from the product lines on save.
  const isInvoiceDraftEditable = isInvoice && record?.state === 'draft'

  // VI: Thuế cho ô chọn nhiều trên dòng sửa: lọc đúng chiều như domain UI Odoo (INV chỉ thuế bán,
  //     BILL chỉ thuế mua) khi dữ liệu kèm type_tax_use; BE vẫn kiểm lại khi lưu.
  // EN: Taxes for the edit-line multi-select: filtered to the Odoo UI domain direction (sale taxes on
  //     INV, purchase on BILL) when the payload carries type_tax_use; the BE re-validates on save.
  const invoiceLineTaxOptions = invoiceTaxes.filter(
    tax => !tax.type_tax_use || tax.type_tax_use.toLowerCase() === (isCustomerInvoice ? 'sale' : 'purchase')
  )

  // VI: Dự kiến trước thuế/thuế/tổng khi đang sửa dòng (BE tính chính thức khi lưu, kể cả tách thuế
  //     đã nằm trong giá — phép suy ở đây chỉ là ước lượng hiển thị như các trang đơn khác của ERP).
  // EN: Preview untaxed/tax/total while editing lines (the BE computes officially on save, including
  //     splitting price-included taxes — this derivation is display-only estimate like ERP's order pages).
  const invoicePreviewTotals = invoiceEditLines.reduce(
    (totals, line) => {
      const quantity = Number(line.quantity) || 0
      const gross = quantity * (Number(line.priceUnit) || 0)

      const lineTaxes = (line.taxIds ?? [])
        .map(id => invoiceLineTaxOptions.find(tax => tax.id === id) ?? invoiceTaxes.find(tax => tax.id === id))
        .filter((tax): tax is InvoiceTaxOptionType => !!tax)

      const includedPercentRate = lineTaxes
        .filter(tax => tax.price_include && (tax.amount_type ?? 'percent') === 'percent')
        .reduce((sum, tax) => sum + (Number(tax.amount ?? 0) || 0), 0)

      const untaxed = includedPercentRate > 0 ? gross / (1 + includedPercentRate / 100) : gross

      const tax = lineTaxes.reduce((sum, tax) => {
        const amount = Number(tax.amount ?? 0) || 0

        if ((tax.amount_type ?? 'percent') === 'fixed') return sum + amount * quantity
        if ((tax.amount_type ?? 'percent') === 'division') return sum + (amount < 100 ? (untaxed * amount) / (100 - amount) : 0)

        return sum + (untaxed * amount) / 100
      }, 0)

      return { untaxed: totals.untaxed + untaxed, tax: totals.tax + tax }
    },
    { untaxed: 0, tax: 0 }
  )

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
          {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
          <colgroup>
            {[...visibleInvoiceLinesKeys].map(key => (
              <col
                key={key}
                style={{ width: `${invoiceLinesColumnWidths.getColumnPercent(key, [...visibleInvoiceLinesKeys, 'picker'])}%` }}
              />
            ))}
            <col style={{ width: 48 }} />
          </colgroup>
          <TableHead>
            <TableRow>
              <ResizableTableCell
                columnKey='productName'
                resizeAriaLabel='Kéo để thay đổi độ rộng cột Sản phẩm / Diễn giải'
                hideResizeHandle={invoiceLinesPickerBoundaryKey === 'productName'}
                onResizePointerDown={(event, key) =>
                  invoiceLinesColumnWidths.startColumnResize(event, key, visibleInvoiceLinesKeys)
                }
              >
                Sản phẩm / Diễn giải
              </ResizableTableCell>
              {invoiceProductLinesCols.isColumnVisible('quantity') && (
                <ResizableTableCell
                  columnKey='quantity'
                  align='right'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Số lượng'
                  hideResizeHandle={invoiceLinesPickerBoundaryKey === 'quantity'}
                  onResizePointerDown={(event, key) =>
                    invoiceLinesColumnWidths.startColumnResize(event, key, visibleInvoiceLinesKeys)
                  }
                >
                  Số lượng
                </ResizableTableCell>
              )}
              {invoiceProductLinesCols.isColumnVisible('uomName') && (
                <ResizableTableCell
                  columnKey='uomName'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Đơn vị'
                  hideResizeHandle={invoiceLinesPickerBoundaryKey === 'uomName'}
                  onResizePointerDown={(event, key) =>
                    invoiceLinesColumnWidths.startColumnResize(event, key, visibleInvoiceLinesKeys)
                  }
                >
                  Đơn vị
                </ResizableTableCell>
              )}
              {invoiceProductLinesCols.isColumnVisible('priceUnit') && (
                <ResizableTableCell
                  columnKey='priceUnit'
                  align='right'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Đơn giá'
                  hideResizeHandle={invoiceLinesPickerBoundaryKey === 'priceUnit'}
                  onResizePointerDown={(event, key) =>
                    invoiceLinesColumnWidths.startColumnResize(event, key, visibleInvoiceLinesKeys)
                  }
                >
                  Đơn giá
                </ResizableTableCell>
              )}
              {invoiceProductLinesCols.isColumnVisible('taxNames') && (
                <ResizableTableCell
                  columnKey='taxNames'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Thuế'
                  hideResizeHandle={invoiceLinesPickerBoundaryKey === 'taxNames'}
                  onResizePointerDown={(event, key) =>
                    invoiceLinesColumnWidths.startColumnResize(event, key, visibleInvoiceLinesKeys)
                  }
                >
                  Thuế
                </ResizableTableCell>
              )}
              {invoiceProductLinesCols.isColumnVisible('priceSubtotal') && (
                <ResizableTableCell
                  columnKey='priceSubtotal'
                  align='right'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Thành tiền (chưa thuế)'
                  hideResizeHandle={invoiceLinesPickerBoundaryKey === 'priceSubtotal'}
                  onResizePointerDown={(event, key) =>
                    invoiceLinesColumnWidths.startColumnResize(event, key, visibleInvoiceLinesKeys)
                  }
                >
                  Thành tiền (chưa thuế)
                </ResizableTableCell>
              )}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'productName', label: 'Sản phẩm / Diễn giải' }]}
                options={[
                  { key: 'quantity', label: 'Số lượng' },
                  { key: 'uomName', label: 'Đơn vị' },
                  { key: 'priceUnit', label: 'Đơn giá' },
                  { key: 'taxNames', label: 'Thuế' },
                  { key: 'priceSubtotal', label: 'Thành tiền (chưa thuế)' }
                ]}
                isColumnVisible={invoiceProductLinesCols.isColumnVisible}
                onToggleColumnVisible={invoiceProductLinesCols.toggleColumnVisible}
                popoverTextSx={journalTextSx}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {invoiceProductLines.map((line, index) => (
              <TableRow key={index}>
                <TableCell>{line.productName || line.name || '—'}</TableCell>
                {invoiceProductLinesCols.isColumnVisible('quantity') && (
                  <TableCell align='right'>{fmtInvoiceMoney(line.quantity)}</TableCell>
                )}
                {invoiceProductLinesCols.isColumnVisible('uomName') && (
                  <TableCell>{line.uomName ?? '—'}</TableCell>
                )}
                {invoiceProductLinesCols.isColumnVisible('priceUnit') && (
                  <TableCell align='right'>{fmtInvoiceMoney(line.priceUnit)}</TableCell>
                )}
                {invoiceProductLinesCols.isColumnVisible('taxNames') && (
                  <TableCell>{(line.taxNames ?? []).join(', ') || '—'}</TableCell>
                )}
                {invoiceProductLinesCols.isColumnVisible('priceSubtotal') && (
                  <TableCell align='right'>{fmtInvoiceMoney(Math.abs(Number(line.priceSubtotal ?? 0)))}</TableCell>
                )}
                {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                <TableCell />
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

  // VI: Lưới sửa dòng hàng hoá khi hoá đơn/bill ở NHÁP (thay thế bản chỉ đọc ở trên): chọn sản phẩm,
  //     sửa diễn giải/số lượng/đơn giá/thuế, thêm/xoá dòng — Lưu (đĩa mềm header) hoặc Ghi sổ sẽ gửi
  //     toàn bộ tập dòng lên BE để tính lại thuế/tổng/dòng công nợ/định giá kho (COGS-152). Số lượng
  //     tồn vật lý không đổi qua hoá đơn (qua phiếu nhập/xuất) — xem ghi chú dưới lưới.
  // EN: The product-line editor grid while an invoice/bill is in DRAFT (replacing the read-only version
  //     above): pick a product, edit label/quantity/unit price/taxes, add/remove lines — Save (header
  //     floppy) or Post sends the whole line set to the BE to recompute taxes/totals/receivable/stock
  //     valuation (COGS-152). Physical quantities never move via invoices (pickings own them) — see note.
  const invoiceEditTabContent = (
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
      <Table size='small' sx={invoiceTableSx}>
        <TableHead>
          <TableRow>
            <TableCell>Sản phẩm</TableCell>
            <TableCell>Diễn giải</TableCell>
            <TableCell align='right'>Số lượng</TableCell>
            <TableCell align='right'>Đơn giá</TableCell>
            <TableCell>Thuế</TableCell>
            <TableCell align='right'>Thành tiền (dự kiến)</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {invoiceEditLines.map(line => {
            const lineGross = (Number(line.quantity) || 0) * (Number(line.priceUnit) || 0)

            return (
              <TableRow key={line.key}>
                <TableCell sx={{ minWidth: 200 }}>
                  <FormControl fullWidth size='small'>
                    <Select
                      value={line.productId}
                      displayEmpty
                      disabled={acting}
                      MenuProps={journalSelectMenuProps}
                      inputProps={{ 'aria-label': 'Sản phẩm trên dòng hoá đơn' }}
                      sx={journalTextSx}
                      onChange={event => {
                        const productId = String(event.target.value)
                        const product = invoiceProducts.find(option => String(option.id) === productId)
                        const changedProduct = line.productId !== productId

                        // VI: Đổi sản phẩm thì đặt lại diễn giải theo tên sản phẩm mới + tự điền như form
                        //     hoá đơn Odoo: INV điền giá bán niêm yết; BILL để trống giá cho BE resolve
                        //     giá nhà cung cấp/giá chuẩn khi lưu. Thuế đã gán trên sản phẩm tải từ
                        //     GET /api/config/products/{id}/taxes (bán cho INV, mua cho BILL qua
                        //     customerTaxIds/supplierTaxIds) — tải lỗi thì giữ taxIds null để BE tự điền.
                        // EN: Changing product resets the label to the new product name and auto-fills
                        //     like the Odoo invoice form: INV gets the list sale price; BILL leaves the
                        //     price blank for BE supplier/standard resolution on save. Product-assigned
                        //     taxes load from GET /api/config/products/{id}/taxes (sale for INV, purchase
                        //     for BILL) — a load failure keeps taxIds null so the BE auto-fills instead.
                        updateInvoiceEditLine(line.key, {
                          productId,
                          ...(changedProduct && product
                            ? {
                                name: product.name ?? product.display_name ?? '',
                                taxIds: null,
                                ...(isCustomerInvoice && product.list_price != null
                                  ? { priceUnit: String(product.list_price) }
                                  : isVendorBill
                                    ? { priceUnit: '' }
                                    : {})
                              }
                            : product && !line.name
                              ? { name: product.name ?? product.display_name ?? '' }
                              : {})
                        })

                        if (changedProduct && productId) {
                          void (async () => {
                            try {
                              const res = await fetch(`${erpUrl}/api/config/products/${productId}/taxes`, {
                                method: 'GET',
                                headers: { 'Content-Type': 'application/json' }
                              })

                              if (!res.ok) return

                              const json = await res.json().catch(() => null)

                              if (json?.success === false) return

                              const taxIds = (isCustomerInvoice
                                ? json?.data?.customerTaxIds
                                : json?.data?.supplierTaxIds) as number[] | undefined

                              if (Array.isArray(taxIds)) {
                                updateInvoiceEditLine(line.key, { taxIds })
                              }
                            } catch {
                              // VI: Lỗi nguồn phụ không chặn — taxIds null để BE tự điền khi lưu.
                              // EN: Auxiliary-source failure never blocks — taxIds stays null for BE auto-fill.
                            }
                          })()
                        }
                      }}
                    >
                      <MenuItem value='' disabled>
                        Chọn sản phẩm…
                      </MenuItem>
                      {invoiceProducts.map(option => (
                        <MenuItem key={option.id} value={String(option.id)}>
                          {option.name ?? option.display_name ?? `#${option.id}`}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell sx={{ minWidth: 160 }}>
                  <TextField
                    size='small'
                    fullWidth
                    value={line.name}
                    disabled={acting}
                    inputProps={{ 'aria-label': 'Diễn giải dòng hoá đơn' }}
                    sx={{ '& .MuiInputBase-input': journalTextSx }}
                    onChange={event => updateInvoiceEditLine(line.key, { name: event.target.value })}
                  />
                </TableCell>
                <TableCell align='right' sx={{ minWidth: 100 }}>
                  <TextField
                    size='small'
                    type='number'
                    value={line.quantity}
                    disabled={acting}
                    inputProps={{ 'aria-label': 'Số lượng dòng hoá đơn', min: 0, step: 'any' }}
                    sx={{ '& .MuiInputBase-input': { ...journalTextSx, textAlign: 'right' } }}
                    onChange={event => updateInvoiceEditLine(line.key, { quantity: event.target.value })}
                  />
                </TableCell>
                <TableCell align='right' sx={{ minWidth: 140 }}>
                  <TextField
                    size='small'
                    type='number'
                    value={line.priceUnit}
                    disabled={acting}
                    placeholder={isVendorBill ? 'Giá NCC/giá chuẩn khi lưu' : undefined}
                    inputProps={{ 'aria-label': 'Đơn giá dòng hoá đơn', min: 0, step: 'any' }}
                    sx={{ '& .MuiInputBase-input': { ...journalTextSx, textAlign: 'right' } }}
                    onChange={event => updateInvoiceEditLine(line.key, { priceUnit: event.target.value })}
                  />
                </TableCell>
                <TableCell sx={{ minWidth: 180 }}>
                  <FormControl fullWidth size='small'>
                    <Select
                      multiple
                      value={line.taxIds ?? []}
                      disabled={acting}
                      MenuProps={journalSelectMenuProps}
                      inputProps={{ 'aria-label': 'Thuế áp dụng trên dòng hoá đơn' }}
                      sx={journalTextSx}
                      renderValue={selected =>
                        selected
                          .map(id => {
                            const tax = invoiceTaxes.find(option => option.id === id)

                            return tax?.name ?? tax?.display_name ?? `#${id}`
                          })
                          .join(', ')
                      }
                      onChange={event =>
                        updateInvoiceEditLine(line.key, {
                          taxIds: (typeof event.target.value === 'string'
                            ? event.target.value.split(',').filter(Boolean).map(Number)
                            : (event.target.value as number[])) ?? []
                        })
                      }
                    >
                      {invoiceLineTaxOptions.map(option => (
                        <MenuItem key={option.id} value={option.id}>
                          {option.name ?? option.display_name ?? `#${option.id}`}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell align='right'>{fmtInvoiceMoney(lineGross)}</TableCell>
                <TableCell align='right'>
                  <Tooltip title='Xoá dòng hàng hoá' slotProps={journalTooltipSlotProps}>
                    <span>
                      <IconButton
                        size='small'
                        disabled={acting}
                        aria-label='Xoá dòng hàng hoá'
                        onClick={() => removeInvoiceEditLine(line.key)}
                        sx={{ border: 1, borderColor: 'divider', width: 32, height: 32, p: 0 }}
                      >
                        <i className='tabler-trash' />
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            )
          })}
          {invoiceEditLines.length === 0 && (
            <TableRow>
              <TableCell colSpan={7}>
                <Typography variant='body2' sx={{ color: 'text.secondary', ...journalTextSx }}>
                  Chưa có dòng hàng hoá — bấm Thêm dòng để thêm sản phẩm.
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <Button
        size='small'
        variant='outlined'
        startIcon={<i className='tabler-plus' />}
        disabled={acting}
        onClick={addInvoiceEditLine}
        sx={{ ...journalTextSx, mt: 1 }}
      >
        Thêm dòng
      </Button>
      <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1, ...journalTextSx }}>
        Bấm Lưu (đĩa mềm) hoặc Ghi sổ để hệ thống tính lại thuế, tổng tiền, dòng công nợ và định giá kho
        (COGS/152) theo các dòng trên. Số lượng tồn kho vật lý chỉ thay đổi qua phiếu nhập/xuất kho.
      </Typography>

      {/* VI: Khối tổng cộng dự kiến khi đang sửa (BE chốt số chính thức khi lưu/ghi sổ).
          EN: Preview totals while editing (the BE finalizes figures on save/post). */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Box sx={{ minWidth: 320 }}>
          {[
            { label: 'Số tiền trước thuế (dự kiến):', value: fmtInvoiceMoney(invoicePreviewTotals.untaxed) },
            { label: 'Thuế (dự kiến):', value: fmtInvoiceMoney(invoicePreviewTotals.tax) },
            {
              label: 'Tổng cộng (dự kiến)',
              value: fmtInvoiceMoney(invoicePreviewTotals.untaxed + invoicePreviewTotals.tax),
              bold: true
            }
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
            tableLayout: 'fixed',
            width: '100%',

            // VI: Nét chấm mịn dọc phân cách từng cột như lưới Chấm công, màu nhạt hơn đường kẻ dòng mặc định
            //     (divider alpha 0.12; chấm dùng 0.08): borderCollapse separate để viền chấm hiển thị đúng như
            //     khai báo. Ngoại lệ cột đứng ngay trước cột nút "Chọn cột hiển thị" (ô cuối bảng — cột Thao tác
            //     khi sửa được, cột số tiền cuối cùng khi chỉ đọc) không có nét chấm ở ranh giới này; selector
            //     loại trừ ô áp chót đang render nên tự thích ứng theo cột đang hiện. Gạch ngang trên cùng đúng
            //     định dạng đường kẻ dòng (1px solid divider); hai đầu trái/phải không đóng bằng gạch dọc.
            // EN: Fine dotted vertical separators between columns like the attendance grid, in a color lighter
            //     than the default row lines (divider alpha 0.12; dots use 0.08): borderCollapse separate so the
            //     dotted borders render as declared. Exception: the column right before the "Choose displayed
            //     columns" button column (the table's last cell — the Actions column when editable, otherwise the
            //     last amount column) gets no dotted line at that boundary; the selector excludes the rendered
            //     penultimate cell so it adapts to the currently visible columns. The top rule matches the
            //     row-line format (1px solid divider); neither end is closed with a vertical rule.
            borderCollapse: 'separate',
            borderSpacing: 0,
            borderTop: `1px solid ${theme.palette.divider}`,
            '& .MuiTableCell-root:not(:last-of-type):not(:nth-last-of-type(2))': {
              borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
            },
            '& .MuiTableCell-root': {
              fontSize: JOURNAL_TEXT_FONT_SIZE,
              fontFamily:
                JOURNAL_TEXT_FONT_FAMILY,
              color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
              overflow: 'hidden',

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
          {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
          <colgroup>
            {[...visibleLinesKeys].map(key => (
              <col
                key={key}
                style={{ width: `${linesColumnWidths.getColumnPercent(key, [...visibleLinesKeys, 'picker'])}%` }}
              />
            ))}
            <col style={{ width: 48 }} />
          </colgroup>
          <TableHead>
            <TableRow>
              <ResizableTableCell
                columnKey='account'
                resizeAriaLabel='Kéo để thay đổi độ rộng cột Tài khoản'
                hideResizeHandle={linesPickerBoundaryKey === 'account'}
                onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
              >
                Tài khoản
              </ResizableTableCell>
              {visibleLineColumns.name && (
                <ResizableTableCell
                  columnKey='name'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Diễn giải'
                  hideResizeHandle={linesPickerBoundaryKey === 'name'}
                  onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
                >
                  Diễn giải
                </ResizableTableCell>
              )}
              {visibleLineColumns.partner && (
                <ResizableTableCell
                  columnKey='partner'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Đối tác'
                  hideResizeHandle={linesPickerBoundaryKey === 'partner'}
                  onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
                >
                  Đối tác
                </ResizableTableCell>
              )}
              {visibleLineColumns.dateMaturity && (
                <ResizableTableCell
                  columnKey='dateMaturity'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Ngày đến hạn'
                  hideResizeHandle={linesPickerBoundaryKey === 'dateMaturity'}
                  onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
                >
                  Ngày đến hạn
                </ResizableTableCell>
              )}
              {visibleLineColumns.debit && (
                <ResizableTableCell
                  columnKey='debit'
                  align='right'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Nợ'
                  hideResizeHandle={linesPickerBoundaryKey === 'debit'}
                  onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
                >
                  Nợ
                </ResizableTableCell>
              )}
              {visibleLineColumns.credit && (
                <ResizableTableCell
                  columnKey='credit'
                  align='right'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Có'
                  hideResizeHandle={linesPickerBoundaryKey === 'credit'}
                  onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
                >
                  Có
                </ResizableTableCell>
              )}
              {!isReadonly && (
                <ResizableTableCell
                  columnKey='actions'
                  align='center'
                  resizeAriaLabel='Kéo để thay đổi độ rộng cột Thao tác'
                  hideResizeHandle={linesPickerBoundaryKey === 'actions'}
                  onResizePointerDown={(event, key) => linesColumnWidths.startColumnResize(event, key, visibleLinesKeys)}
                >
                  Thao tác
                </ResizableTableCell>
              )}
              {/* VI: Nút chọn cột hiển thị dùng chung nằm ngay trên dòng tiêu đề của bảng (ô cuối hàng) để tiết kiệm
                  một hàng riêng phía trên bảng; mở popover checkbox thêm/bớt cột (Tài khoản luôn hiện — hiện dạng
                  đã tick không tắt được trong popover, không kèm dòng mô tả).
                  EN: The shared column-picker button sits right on the table's header row (last cell) instead of a
                  separate row above the table; it opens the checkbox popover to add/remove columns (Account always
                  shown — ticked and non-toggleable in the popover, with no description line). */}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'account', label: 'Tài khoản' }]}
                options={lineColumnOptions}
                isColumnVisible={key => visibleLineColumns[key as keyof typeof visibleLineColumns]}
                onToggleColumnVisible={(key, visible) =>
                  setVisibleLineColumns(prev => ({ ...prev, [key]: visible }))
                }
                popoverTextSx={journalTextSx}
              />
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
          Màu chữ giữ kiểu chữ thường; độ sáng màu theme sau khi hạ xuống ~70% được tăng thêm 35% (lên ~95% màu gốc, darken 0.055)
          cho cả hai trạng thái theo yêu cầu người dùng.
          EN: Live balance check derived from the lines being edited (the BE save rules shrunk into immediate feedback).
          The text keeps the regular weight; after being lowered to ~70%, the theme color's brightness is raised by a further 35%
          (to ~95% of the original, darken 0.055) for both states, as requested. */}
      {lines.length > 0 && (
        <Typography
          variant='body2'
          sx={{
            mt: 2,
            color: balanced ? darken(theme.palette.success.main, 0.055) : darken(theme.palette.error.main, 0.055),
            ...journalTextSx
          }}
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
          {isInvoiceDraftEditable && (

            /* VI: Nút Lưu dòng hoá đơn dạng đĩa mềm (cùng định dạng các nút header khác) — chỉ hiện khi
                INV/BILL ở nháp; khóa khi chưa sửa dòng nào (chưa dirty) để tránh lưu thừa. Bấm vào gửi
                toàn bộ tập dòng lên BE (PUT /api/invoices/{id}/lines), BE tính lại thuế/tổng/COGS-152.
                EN: Save-invoice-lines floppy (same header-button formatting) — shown only for draft
                INV/BILL; disabled until a line changes (not dirty) to avoid redundant saves. Sends the
                whole line set to the BE (PUT /api/invoices/{id}/lines), which recomputes taxes/totals/COGS-152. */
            <Tooltip title='Lưu dòng hoá đơn' slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={() => void saveInvoiceLines()}
                  disabled={acting || !invoiceLinesDirty}
                  aria-label='Lưu dòng hoá đơn'
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  {acting ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-device-floppy' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {isInvoice && record?.state === 'posted' && Number(record.amountResidual ?? 0) > 0 && (

            /* VI: Nút Thanh toán (tiền mặt) — chỉ hoá đơn đã ghi sổ còn nợ: đưa thẳng sang form tạo
                chứng từ thanh toán của đúng hoá đơn này ở Chứng từ thanh toán (tự chọn sẵn hoá đơn,
                số tiền điền bằng còn nợ), mirror nút Thanh toán trên chi tiết phiếu lương.
                EN: Pay button (cash) — posted invoices still owing only: straight to the payment-create
                form for this exact invoice (pre-selected, amount = still owing), mirroring the payslip
                detail's Pay button. */
            <Tooltip title='Thanh toán' slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={() => router.push(`${localePrefix}/accounting/customer-payments/create?invoiceId=${record.id}`)}
                  disabled={acting}
                  aria-label='Thanh toán hoá đơn này'
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  <i className='tabler-cash' />
                </IconButton>
              </span>
            </Tooltip>
          )}
          {isInvoice && record?.state === 'posted' && Number(record.amountResidual ?? 0) > 0 && hasInvoiceReconcileCandidate && (

            /* VI: Nút Đối soát (mắt xích) — chỉ khi BE có cặp ứng viên (payment cũ đã liên kết đủ điều
                kiện, điển hình payment bị gỡ đối soát khi hoá đơn đưa về nháp rồi ghi sổ lại): mở màn
                Đối soát đã lọc sẵn theo hoá đơn này, mirror nút Đối soát trên chi tiết phiếu lương.
                EN: Reconcile button (link) — only when the BE has a candidate pair (an eligible linked
                old payment, typically one unreconciled by the invoice's reset-to-draft + re-post):
                opens the Reconciliation screen pre-filtered to this invoice, mirroring the payslip button. */
            <Tooltip title='Đối soát với thanh toán cũ' slotProps={journalTooltipSlotProps}>
              <span>
                <IconButton
                  onClick={() => router.push(`${localePrefix}/accounting/reconcile?invoiceId=${record.id}`)}
                  disabled={acting}
                  aria-label='Đối soát hoá đơn này với thanh toán cũ'
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
                >
                  <i className='tabler-link' />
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

      {/* VI: Hoá đơn/bill nháp sửa được dòng hàng hoá: nói rõ đường đi (sửa ở tab Chi tiết hoá đơn,
          Lưu/Ghi sổ tính lại toàn bộ) ngay dưới header ở mọi tab như dòng cảnh báo của bút toán tay.
          EN: Draft invoice/bill lines are editable: states the path (edit on the Invoice-details tab;
          Save/Post recomputes everything) right under the header on every tab, like the manual-entry warning. */}
      {isInvoiceDraftEditable && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2, ...journalTextSx }}>
          Hoá đơn/bill nháp: sửa, thêm hoặc xoá dòng hàng hoá ở tab Chi tiết hoá đơn rồi bấm Lưu hoặc Ghi sổ —
          hệ thống tính lại thuế, tổng tiền, dòng công nợ và định giá kho (COGS/152). Đưa về nháp từ trạng thái đã
          ghi sổ sẽ gỡ đối soát với các chứng từ thanh toán liên quan (chứng từ thanh toán giữ nguyên).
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

      {/* VI: Cảnh báo chênh lệch lượng hoá đơn so với đơn gốc và phiếu nhập/xuất (BE suy lúc đọc, bổ sung
          2026-12-23 — ERP tự thêm, Odoo không có cảnh báo này): dòng chữ cam dưới header ở mọi tab như dòng
          lỗi lưu, không dùng Alert và không chặn Ghi sổ. Hoá đơn không đổi tồn kho trong mọi trường hợp.
          EN: Invoice-vs-origin/picking quantity warnings (BE-derived at read time, added 2026-12-23 — an ERP
          addition, Odoo has no such warning): warning-coloured lines under the header on every tab like the
          save-error line, no Alert and never blocking Post. Invoices never change stock quantities. */}
      {(record?.quantityWarnings ?? []).length > 0 && (
        <Box sx={{ mt: 2 }}>
          {(record?.quantityWarnings ?? []).map((warning, index) => (
            <Typography key={`${warning.code ?? 'qty-warning'}-${index}`} variant='body2' sx={{ color: 'warning.main', ...journalTextSx }}>
              {warning.message ?? 'Chênh lệch số lượng hoá đơn so với đơn/phiếu kho.'}
            </Typography>
          ))}
        </Box>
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

                        // VI: Hoá đơn nháp hiện lưới sửa dòng; các trạng thái khác giữ bản chỉ đọc.
                        // EN: Draft invoices show the line editor; other states keep the read-only view.
                        content: isInvoiceDraftEditable ? invoiceEditTabContent : invoiceTabContent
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
          {isInvoice && record?.state === 'posted' && (

            // VI: Riêng INV/BILL đã ghi sổ (mirror phiếu lương): đối soát với chứng từ thanh toán bị gỡ
            //     trước khi về nháp, chứng từ thanh toán giữ nguyên để dùng lại (đối soát tay nút Đối soát
            //     hoặc tạo thanh toán mới) sau khi ghi sổ lại.
            // EN: Posted INV/BILL only (mirroring payslips): payment reconciliations are removed before
            //     drafting; the payment documents stay for reuse (the Reconcile button or a new payment)
            //     once the invoice re-posts.
            <Typography variant='body2' sx={{ mt: 2, color: 'warning.main' }}>
              Riêng hoá đơn/bill đã ghi sổ: đối soát với các chứng từ thanh toán liên quan sẽ bị gỡ khi đưa về
              nháp (chứng từ thanh toán giữ nguyên, hiện đã gỡ đối soát ở trang Chứng từ thanh toán). Sau khi ghi
              sổ lại, dùng nút Đối soát để đối soát với thanh toán cũ nếu phù hợp, hoặc tạo chứng từ thanh toán mới.
            </Typography>
          )}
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
