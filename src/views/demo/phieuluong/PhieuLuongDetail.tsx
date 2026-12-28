'use client'

// React Imports
import { useEffect, useState } from 'react'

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
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { alpha, useTheme } from '@mui/material/styles'

import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Local Imports
import type { PayslipDetailType } from './types'
import { formatDate, formatMoney, formatNumber, payslipPaymentStatusLabel, payslipStateMeta } from './types'
import type { AttendanceRecordType } from '../chamcong/attendanceUtils'
import { recordNormalHours, recordOvertimeHours } from '../chamcong/attendanceUtils'

// VI: Chi tiết bút toán lương gắn với phiếu (GET /acc/journal-entries/{moveId}) — chỉ đọc các trường header phục vụ tab Chứng từ liên quan.
// EN: The journal entry attached to the payslip (GET /acc/journal-entries/{moveId}) — header fields read by the related-documents tab.
type PayslipMoveDetailType = {
  id?: number | null
  name?: string | null
  state?: string | null
  moveType?: string | null
  journalId?: number | null
  journalName?: string | null
  date?: string | null
  amountTotal?: number | null
  totalDebit?: number | null
  totalCredit?: number | null
  invoiceOrigin?: string | null
  lines?: unknown[] | null

  // VI: Chứng từ thanh toán lương đã đối soát với dòng phải trả của bút toán này (BE tính relatedPayments
  //     cho mọi bút toán có phần thanh toán, gồm cả bút toán lương) — bảng "Chứng từ thanh toán lương"
  //     ở tab Chứng từ liên quan; trạng thái thanh toán tổng hợp của phiếu đọc từ paymentStatus trên DTO
  //     phiếu (BE suy tại thời điểm đọc), không suy từ bảng này.
  // EN: Payroll payments reconciled against this entry's payable lines (the BE computes relatedPayments for
  //     every entry with a payment part, payroll entries included) — the "Payroll payments" table on the
  //     related-documents tab; the payslip's overall payment status comes from paymentStatus on the payslip
  //     DTO (BE-derived at read time), never derived from this table.
  relatedPayments?: Array<{
    paymentId?: number | null
    name?: string | null
    date?: string | null
    journalName?: string | null
    amount?: number | string | null
    state?: string | null
    reconciledAmount?: number | string | null
  }> | null
}

type OptionType = {
  id: number
  name?: string | null
}

// VI: Họ font chữ chuẩn của trang phiếu lương (system-sans kiểu Odoo như các bảng trong trang này) —
//     dùng cho khối "Dư có chưa phân bổ" ở cuối tab Chứng từ liên quan.
// EN: The payslip page's standard text font family (Odoo-style system sans, as in this page's tables) —
//     used by the "Unallocated credit" block at the end of the Related-documents tab.
const PAYSLIP_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

// VI: Một khoản dư có chưa phân bổ của phiếu lương hiện tại (GET
//     /api/payments/reconcile/payslip-payments?payslipId=) — hàng trong khối "Dư có chưa phân bổ" ở
//     cuối-góc phải tab Chứng từ liên quan, bản sao của khối cùng tên ở tab Chi tiết hoá đơn tính
//     cho phiếu lương: MỌI thanh toán đã ghi sổ có dòng Nợ 334* còn dư trên cùng tài khoản với dòng
//     phải trả còn mở của bút toán lương và thuộc nhân viên của phiếu (đã liên kết với SLR này, cùng
//     họ commercial partner trên dòng phải trả, hoặc đúng đối tác nhân viên) — không cần đã liên kết
//     với phiếu này (tiền thừa còn sót đều hiện đủ số dư trong `amountResidual`); `amountToApply` =
//     min(residual dòng thanh toán, residual dòng phải trả) theo từng tài khoản 334* là số nút Thêm
//     sẽ áp, do BE suy tại thời điểm đọc.
// EN: One unallocated credit of the current payslip (GET
//     /api/payments/reconcile/payslip-payments?payslipId=) — a row in the "Unallocated credit" block
//     at the bottom-right of the Related-documents tab, the invoice page's block of the same name
//     computed for a payslip: EVERY posted payment carrying a residual debit 334* line on an account
//     with a still-open payroll-entry payable line and belonging to the slip's employee (linked to
//     this SLR, same commercial family on the payable line, or the employee partner itself) — no link
//     to this slip required (surplus leftovers show their full residual in `amountResidual`);
//     `amountToApply` = min(payment-line residual, payable-line residual) per 334* account is what
//     the Add button will apply, derived by the BE at read time.
type PayslipReconcilePaymentCandidateType = {
  paymentId: number
  paymentName?: string | null
  paymentDate?: string | null
  journalName?: string | null
  partnerName?: string | null
  accountCode?: string | null
  accountName?: string | null
  lineId?: number | null
  moveId?: number | null
  moveName?: string | null
  amount?: number | string | null
  amountResidual?: number | string | null
  amountToApply?: number | string | null
}

// VI: Trang chi tiết phiếu lương theo mẫu form hr.payslip của Odoo (chỉ đọc):
//     header có summary Thực nhận/Ngày công, các tab bảng Ngày công | Tính lương | Nhập liệu | Chứng từ liên quan
//     (quan hệ với chấm công đã sinh phiếu và bút toán lương gắn vào phiếu) | Thông tin khác.
//     ERP chưa có API sửa/tính lại (Compute/Validate) phiếu nên trang này không có nút Lưu; từ
//     2026-12-22 có thêm vòng đời ngược ở header: Xác nhận / Đưa về nháp / Huỷ / Xoá (chỉ hiện theo trạng thái,
//     xử lý cả bút toán lương và thanh toán liên quan ở BE — xem PayslipLifecycleService).
// EN: Payslip detail page following Odoo's hr.payslip form (read-only): header with Net/Worked summary,
//     tabbed tables Worked Days | Salary Lines | Inputs | Related Documents (relation to the generating
//     attendances and the attached payroll journal entry) | Other Information.
//     The ERP has no edit/recompute (Compute/Validate) endpoint yet, so this page has no Save button;
//     since 2026-12-22 the header also carries the reverse lifecycle: Reset to draft / Cancel / Delete
//     (shown per state, handling the payroll entry and related payments on the BE — see PayslipLifecycleService).
// VI: Ánh xạ state của ERP sang chỉ số bước trên statusbar 4 đoạn kiểu Odoo (Nháp → Đã xác nhận → Đã trả lương
//     → Đã huỷ). "cancel" là một trạng thái phiếu lương được lưu thật trong DB (PayslipLifecycleService đặt
//     state="cancel" khi huỷ từ draft) nên nằm ngay trong wordmark cùng các trạng thái còn lại thay vì chip
//     riêng; biến thể cũ "cancelled" gộp vào cùng đoạn. Trạng thái thật sự lạ (ngoài bốn giá trị trên, trừ
//     done/verify tính như validated) trả -1: không đoạn nào sáng, header hiện chip trạng thái thô thay thế.
// EN: Map the ERP state to a step index on the 4-segment Odoo-style statusbar (Draft → Validated → Paid →
//     Cancelled). "cancel" is a real payslip state stored in the DB (PayslipLifecycleService sets
//     state="cancel" when cancelling from draft), so it sits inside the wordmark with the other states
//     instead of a separate chip; the legacy "cancelled" spelling folds into the same segment. Truly unknown
//     states (outside those four, apart from done/verify counting as validated) return -1: no segment is lit
//     and the header falls back to a raw state chip.
function payslipStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'validated':
    case 'done':
    case 'verify':
      return 1
    case 'paid':
      return 2
    case 'cancel':
    case 'cancelled':
      return 3
    default:
      return -1
  }
}

// VI: Nhãn 4 đoạn hiển thị nguyên văn giá trị state trong DB ("draft" | "validated" | "paid" | "cancel"), không dịch.
// EN: The 4 segment labels show the raw DB state values ("draft" | "validated" | "paid" | "cancel"), untranslated.
const PAYSLIP_STATUS_STEPS = [
  { key: 'draft', label: 'draft' },
  { key: 'validated', label: 'validated' },
  { key: 'paid', label: 'paid' },
  { key: 'cancel', label: 'cancel' }
]

// VI: Thanh trạng thái 4 đoạn mũi tên kiểu statusbar của Odoo, phối màu nhạt: đoạn hiện tại nền primary pha loãng
//     đậm nhất trong bốn đoạn nhưng vẫn nhạt, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — cả bốn khít liền nhau
//     và bo góc ngoài 2px. Màu đi theo theme (sáng/tối) như các tab.
// EN: 4-segment arrow statusbar in the Odoo style with a pale palette: the current step uses the strongest but
//     still light primary tint, completed steps are paler, upcoming steps are the most muted — all four sit
//     tight together with 2px rounded outer corners. Colors follow the theme like the tabs.
const PayslipStatusBar = ({ state }: { state?: string | null }) => {
  const t = useUiText()
  const theme = useTheme()
  const activeIndex = payslipStateStepIndex(state)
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
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label={t.payslipStatusAria}>
      {PAYSLIP_STATUS_STEPS.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === PAYSLIP_STATUS_STEPS.length - 1 ? clipPaths[2] : clipPaths[1]

        return (
          <Box
            key={step.key}
            sx={{
              // VI: Khoảng trống NHÌN THẤY giữa hai đoạn = độ sâu hõm mũi tên (8px) + độ chồng lấn (-6px) = 2px.
              //     Đặt gap thuần 1px mà không chồng lấn sẽ ra dải trống 8+1=9px — đó là lý do trước đây trông vẫn xa.
              // EN: The VISIBLE gap between segments = arrow notch depth (8px) + overlap (-6px) = 2px.
              //     A plain 1px flex gap without overlap yields a 8+1=9px visible strip — why it still looked far.
              ml: index === 0 ? 0 : '-6px',

              // VI: Đoạn cao 28px (chuỗi giảm 34px → 30px → 28px); bề ngang tối thiểu giảm theo tỷ lệ
              //     {xs: 85, sm: 92} → {xs: 80, sm: 87} và đệm ngang thu lại cho cân đối với chiều cao mới.
              // EN: Segments are 28px tall (34px → 30px → 28px); min width shrinks in proportion
              //     {xs: 85, sm: 92} → {xs: 80, sm: 87} and horizontal padding tightens to match.
              minWidth: { xs: 80, sm: 87 },
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: 1.5,
              pl: index === 0 ? 1.5 : 2.75,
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

const PhieuLuongDetail = ({ payslipId }: { payslipId: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  const [detail, setDetail] = useState<PayslipDetailType | null>(null)
  const [departmentNames, setDepartmentNames] = useState<Record<number, string>>({})
  const [jobNames, setJobNames] = useState<Record<number, string>>({})
  const [employeeDepartmentId, setEmployeeDepartmentId] = useState<number | null>(null)
  const [employeeJobId, setEmployeeJobId] = useState<number | null>(null)

  // VI: Dữ liệu phụ cho tab Chứng từ liên quan: chấm công của nhân viên trong kỳ phiếu và chi tiết bút toán
  //     lương (moveId). Lỗi tải/giá trị rỗng được ghi riêng để tab báo rõ thay vì chặn cả trang chi tiết.
  // EN: Supporting data for the related-documents tab: the employee's attendances in the payslip period and
  //     the payroll journal entry detail (moveId). Load failures/empty results are tracked separately so the
  //     tab reports them instead of blocking the whole detail page.
  const [relatedAttendances, setRelatedAttendances] = useState<AttendanceRecordType[] | null>(null)
  const [relatedAttendancesError, setRelatedAttendancesError] = useState<boolean>(false)
  const [relatedMove, setRelatedMove] = useState<PayslipMoveDetailType | null>(null)
  const [relatedMoveError, setRelatedMoveError] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  // VI: Vòng đời của phiếu (2026-12-22): hộp xác nhận Xác nhận/Đưa về nháp/Huỷ/Xoá đang mở, trạng thái
  //     đang gọi API và lỗi BE hiện ngay trong hộp — nút nào hiện do trạng thái phiếu quyết định ở
  //     khối header (FE chỉ gate hiển thị, BE là nguồn chốt). Thanh toán không qua hộp này: đưa thẳng
  //     sang form thanh toán của phiếu ở F-21. Nút Đối soát ở header đã gỡ từ 2026-12-27 — phần gắn
  //     tiền cũ xử lý tại chỗ ở khối "Dư có chưa phân bổ" cuối tab Chứng từ liên quan.
  // EN: Payslip lifecycle (2026-12-22): the open confirm dialog (Validate/Reset to draft/Cancel/Delete),
  //     the in-flight flag and the BE error shown inside the dialog — which buttons appear is decided
  //     by the payslip state in the header block (the FE only gates visibility; the BE is authoritative).
  //     Pay skips this dialog: it goes straight to this slip's payment form on F-21. The header
  //     Reconcile button was removed on 2026-12-27 — re-attaching old money is handled in place by
  //     the "Unallocated credit" block at the end of the Related-documents tab.
  const [lifecycleDialog, setLifecycleDialog] = useState<null | 'validate' | 'draft' | 'cancel' | 'delete' | 'compute'>(null)

  // VI: Danh sách dư có chưa phân bổ của phiếu lương hiện tại (GET
  //     /api/payments/reconcile/payslip-payments?payslipId=) — khối "Dư có chưa phân bổ" ở cuối-góc
  //     phải tab Chứng từ liên quan, bản sao của khối cùng tên ở tab Chi tiết hoá đơn tính cho phiếu
  //     lương. `addingPayslipPaymentId` khoá đúng hàng đang gửi Thêm; thông báo kết quả/lỗi của lần
  //     Thêm gần nhất hiện ngay trong khối — chỉ khi phiếu còn cần đối soát (vẫn phải trả và còn
  //     ứng viên); phiếu đóng trọn hoặc hết ứng viên thì khối và mọi thông báo trong khối tự ẩn cùng
  //     nhau (điều kiện hiện khối ở dưới không chứa thông báo nữa).
  // EN: The current payslip's unallocated-credit list (GET
  //     /api/payments/reconcile/payslip-payments?payslipId=) — the "Unallocated credit" block at the
  //     bottom-right of the Related-documents tab, the invoice page's block of the same name computed
  //     for a payslip. `addingPayslipPaymentId` locks the row being added; the latest Add
  //     result/error shows inside the block only while the slip still needs reconciliation (still
  //     owing with candidates left) — once settled or out of candidates the block and all its
  //     notices hide together (the block's visibility condition below no longer includes the notice).
  const [payslipReconcilePayments, setPayslipReconcilePayments] = useState<PayslipReconcilePaymentCandidateType[]>([])
  const [addingPayslipPaymentId, setAddingPayslipPaymentId] = useState<number | null>(null)
  const [payslipReconcileNotice, setPayslipReconcileNotice] = useState<{ tone: 'success' | 'error'; text: string } | null>(null)

  const [lifecycleBusy, setLifecycleBusy] = useState<boolean>(false)
  const [lifecycleError, setLifecycleError] = useState<string>('')

  // VI: Cột hiển thị riêng cho từng bảng Ngày công/Nhập liệu/Tính lương (cột định danh đầu của mỗi bảng luôn hiện).
  //     Ẩn cột chỉ ẩn ô — trang này chỉ đọc nên không có dữ liệu nào bị ảnh hưởng.
  // EN: Per-table visible columns for the Worked Days/Inputs/Salary Lines tables (each table's first identifying
  //     column always shown). Hiding a column only hides its cells — this page is read-only, so no data is affected.
  const { isColumnVisible: isWorkedDayColumnVisible, toggleColumnVisible: toggleWorkedDayColumnVisible } =
    useColumnVisibility()

  const { isColumnVisible: isInputColumnVisible, toggleColumnVisible: toggleInputColumnVisible } = useColumnVisibility()

  const { isColumnVisible: isSalaryLineColumnVisible, toggleColumnVisible: toggleSalaryLineColumnVisible } =
    useColumnVisibility()

  async function fetchOptions(model: string): Promise<OptionType[]> {
    try {
      const res = await fetch(`${erpUrl}/api/config/${model}?limit=100&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return []

      const json = await res.json()

      return (json?.data?.items ?? []) as OptionType[]
    } catch {
      return []
    }
  }

  // VI: Tải mọi ca chấm công của nhân viên trong kỳ phiếu (endpoint search trần PageResponse, trần 200/lần gọi —
  //     lặp offset tới đủ totalCount như trang Chấm công). Trả null khi lỗi để tab Chứng từ liên quan báo riêng,
  //     không chặn việc xem phiếu.
  // EN: Load every attendance shift of the employee inside the payslip period (bare PageResponse search, 200/call
  //     cap — offset-paged until totalCount like the Attendance page). Returns null on failure so the related tab
  //     reports it separately without blocking the payslip view.
  async function fetchAttendancesForPeriod(
    employeeId: number,
    dateFrom?: string | null,
    dateTo?: string | null
  ): Promise<AttendanceRecordType[] | null> {
    if (!dateFrom || !dateTo) return null

    try {
      const all: AttendanceRecordType[] = []
      let offset = 0
      let total = Number.POSITIVE_INFINITY

      while (all.length < total) {
        const query = new URLSearchParams({
          employeeId: String(employeeId),
          dateFrom: dateFrom.slice(0, 10),
          dateTo: dateTo.slice(0, 10),
          limit: '200',
          offset: String(offset)
        })

        const res = await fetch(`${erpUrl}/hrm/hr/attendances/search?${query.toString()}`, { method: 'GET' })

        if (!res.ok) return null

        const json = await res.json().catch(() => null)

        if (json?.success === false) return null

        const items = (Array.isArray(json) ? json : (json?.items ?? json?.data?.items ?? json?.data ?? [])) as AttendanceRecordType[]

        total = Number(json?.totalCount ?? json?.total ?? json?.data?.total ?? items.length)

        if (items.length === 0) break
        all.push(...items)
        offset += items.length
      }

      return all
    } catch {
      return null
    }
  }

  // VI: Đọc chi tiết bút toán lương theo moveId của phiếu (envelope {data}) cho tab Chứng từ liên quan.
  //     Trả null khi lỗi — tab khi đó hiện các trường phiếu đã có (sổ/ngày ghi sổ) và ghi rõ chưa tải được số bút toán.
  // EN: Read the payroll journal entry by the payslip's moveId (envelope {data}) for the related-documents tab.
  //     Returns null on failure — the tab then shows the payslip's own fields (journal/accounting date) and says so.
  async function fetchJournalEntry(moveId: number): Promise<PayslipMoveDetailType | null> {
    try {
      const res = await fetch(`${erpUrl}/acc/journal-entries/${moveId}`, { method: 'GET' })

      if (!res.ok) return null

      const json = await res.json().catch(() => null)

      if (json?.success === false) return null

      return (json?.data ?? json) as PayslipMoveDetailType
    } catch {
      return null
    }
  }

  // VI: Tải danh sách dư có chưa phân bổ của phiếu hiện tại (khối cuối tab Chứng từ liên quan) —
  //     nguồn phụ: lỗi chỉ để danh sách rỗng (khối tự ẩn), không chặn trang.
  // EN: Loads the current slip's unallocated credits (the block at the end of the Related-documents
  //     tab) — an auxiliary source: failures just leave the list empty (the block hides itself)
  //     without breaking the page.
  async function fetchPayslipReconcilePayments(): Promise<PayslipReconcilePaymentCandidateType[]> {
    try {
      const res = await fetch(`${erpUrl}/api/payments/reconcile/payslip-payments?payslipId=${payslipId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return []

      const json = await res.json().catch(() => null)

      if (json?.success === false) return []

      return (json?.data ?? []) as PayslipReconcilePaymentCandidateType[]
    } catch {
      return []
    }
  }

  // VI: Bấm "Thêm" một khoản dư vào đối soát với phiếu lương hiện tại (BE tự tính số áp theo từng
  //     tài khoản 334* tại thời điểm gọi như nút Thêm của khối hoá đơn — thanh toán thừa áp một
  //     phần, phần thừa ở lại cho phiếu sau của cùng nhân viên). Thành công: tải lại phiếu (còn phải
  //     trả/trạng thái thanh toán/bảng chứng từ liên quan + danh sách dư tải lại theo số còn phải trả
  //     mới) rồi hiện thông báo kèm số đã áp — chỉ còn thấy khi phiếu vẫn còn phải trả và còn ứng
  //     viên; lần Thêm vừa đóng trọn phiếu (hoặc hết ứng viên) thì khối và thông báo tự ẩn cùng nhau
  //     theo điều kiện hiện khối. Lỗi BE hiện nguyên văn ngay trong khối (khối còn hiện vì phiếu vẫn
  //     còn cần đối soát).
  // EN: Presses "Add" on one unallocated credit to reconcile it with the current payslip (the BE
  //     computes the applied amount per 334* account at call time, like the invoice block's Add —
  //     surplus payments apply partially, the excess stays for the employee's later slips). On
  //     success: reloads the payslip (amount still payable/payment status/related payments table +
  //     unallocated list resync against the new payable), then reports the applied amount — visible
  //     only while the slip still owes with candidates left; an Add that just settled the slip (or
  //     exhausted the candidates) hides the block and its notice together per the block condition.
  //     BE errors show verbatim in the block (still visible because the slip still needs reconciling).
  async function handleAddPayslipReconcilePayment(candidate: PayslipReconcilePaymentCandidateType) {
    if (addingPayslipPaymentId !== null) return

    const paymentId = candidate.paymentId

    setAddingPayslipPaymentId(paymentId)
    setPayslipReconcileNotice(null)

    try {
      const res = await fetch(`${erpUrl}/api/payments/reconcile/payslip-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payslipId: Number(payslipId), paymentId })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      await loadData()

      const result = json?.data as { appliedAmount?: number | string | null } | undefined
      const paymentLabel = candidate.paymentName ?? `Payment #${paymentId}`
      const appliedText = result?.appliedAmount != null ? formatMoney(locale, Number(result.appliedAmount)) : '—'

      setPayslipReconcileNotice({
        tone: 'success',
        text: `Đã đối soát ${appliedText} từ ${paymentLabel} với phiếu lương này.`
      })
    } catch (error) {
      setPayslipReconcileNotice({
        tone: 'error',
        text: error instanceof Error ? error.message: t.reconciliationFailed
      })
    } finally {
      setAddingPayslipPaymentId(null)
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setRelatedAttendances(null)
    setRelatedAttendancesError(false)
    setRelatedMove(null)
    setRelatedMoveError(false)
    setPayslipReconcilePayments([])
    setPayslipReconcileNotice(null)

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/payslips/${payslipId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(
          json?.message || `ERP API trả về HTTP ${res.status} (đã khởi động lại backend sau khi thêm API đọc phiếu lương chưa?)`
        )
      }

      const data = (json?.data && !json?.payslip ? json.data : json) as PayslipDetailType

      setDetail(data)

      // VI: tra tên Phòng ban/Chức danh của nhân viên từ danh mục cấu hình (phiếu chỉ mang employee_id).
      // EN: resolve the employee's Department/Job names from the configuration catalogs (the payslip only carries employee_id).
      const employeeId = data?.payslip?.employeeId

      const candidateState = (data?.payslip?.state ?? '').trim().toLowerCase()
      const isCandidateState = candidateState === 'validated' || candidateState === 'done' || candidateState === 'verify'

      const [departmentOptions, jobOptions, attendanceRows, moveDetail, unallocatedPayments] = await Promise.all([
        fetchOptions('departments'),
        fetchOptions('jobs'),

        // VI: Chấm công trong kỳ (nguồn sinh dòng ngày công) và chi tiết bút toán lương cho tab Chứng từ liên quan —
        //     dữ liệu phụ tải song song, lỗi từng nguồn chỉ làm tab đó báo riêng chứ không lỗi cả trang.
        // EN: Period attendances (the worked-days source) and the payroll entry detail for the related-documents
        //     tab — supporting data loaded in parallel; a failure in one source only flags its own tab section.
        employeeId != null
          ? fetchAttendancesForPeriod(employeeId, data?.payslip?.dateFrom, data?.payslip?.dateTo)
          : Promise.resolve(null),
        data?.payslip?.moveId != null ? fetchJournalEntry(Number(data.payslip.moveId)) : Promise.resolve(null),

        // VI: Dư có chưa phân bổ của phiếu (khối cuối tab Chứng từ liên quan) — chỉ tải khi phiếu đã
        //     xác nhận còn phải trả (BE chốt lại phiếu phải có SLR đã ghi sổ còn phải trả; lỗi nguồn
        //     phụ chỉ để danh sách rỗng nên khối tự ẩn).
        // EN: The slip's unallocated credits (block at the end of the Related-documents tab) — loaded
        //     only for validated slips still owing (the BE re-checks a posted SLR still payable; an
        //     auxiliary failure just leaves the list empty so the block hides itself).
        isCandidateState && Number(data?.payslip?.amountRemaining ?? 0) > 0
          ? fetchPayslipReconcilePayments()
          : Promise.resolve<PayslipReconcilePaymentCandidateType[]>([])
      ])

      setPayslipReconcilePayments(unallocatedPayments)

      setRelatedAttendances(attendanceRows)
      setRelatedAttendancesError(employeeId != null && attendanceRows === null)
      setRelatedMove(moveDetail)
      setRelatedMoveError(data?.payslip?.moveId != null && moveDetail === null)

      setDepartmentNames(
        Object.fromEntries(departmentOptions.filter(o => o.name).map(o => [o.id, o.name as string]))
      )
      setJobNames(Object.fromEntries(jobOptions.filter(o => o.name).map(o => [o.id, o.name as string])))

      if (employeeId != null) {
        try {
          const empRes = await fetch(`${erpUrl}/api/config/employees/${employeeId}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          if (empRes.ok) {
            const empJson = await empRes.json()
            const employee = empJson?.data

            setEmployeeDepartmentId(employee?.department_id ?? null)
            setEmployeeJobId(employee?.job_id ?? null)
          }
        } catch {
          // VI: Thông tin phòng ban/chức danh là phụ — lỗi thì hiển thị "—".
          // EN: Department/job information is auxiliary — on failure they show as "—".
        }
      }
    } catch (exception) {
      setError(
        exception instanceof Error
          ? `${exception.message}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`
          : 'Không gọi được ERP API'
      )
      setDetail(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payslipId])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  // VI: Chạy một thao tác vòng đời (xác nhận/đưa về nháp/huỷ/xoá) — endpoint trần không envelope như các
  //     endpoint phiếu lương khác; lỗi BE hiện nguyên văn trong hộp xác nhận, thành công thì đóng
  //     hộp và tải lại phiếu (xoá xong quay về danh sách).
  // EN: Runs one lifecycle action (validate/reset to draft/cancel/delete) — bare non-envelope endpoints like
  //     the other payslip endpoints; BE errors render verbatim inside the confirm dialog, success
  //     closes it and reloads the payslip (deletion returns to the list).
  async function runLifecycleAction(action: 'validate' | 'draft' | 'cancel' | 'delete' | 'compute') {
    if (payslipId == null) return

    setLifecycleBusy(true)
    setLifecycleError('')

    try {
      const url =
        action === 'delete'
          ? `${erpUrl}/hrm/hr/payslips/${payslipId}`
          : `${erpUrl}/hrm/hr/payslips/${payslipId}/${action}`

      const res = await fetch(url, {
        method: action === 'delete' ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(
          json?.message ||
            `ERP API trả về HTTP ${res.status} (đã khởi động lại backend sau khi thêm API vòng đời phiếu lương chưa?)`
        )
      }

      setLifecycleDialog(null)

      if (action === 'delete') {
        goBackToList()
        
return
      }

      await loadData()
    } catch (exception) {
      setLifecycleError(exception instanceof Error ? exception.message : 'Thao tác phiếu lương thất bại')
    } finally {
      setLifecycleBusy(false)
    }
  }

  if (loading) {
    // VI: Nhánh tải đầu giữ nguyên sườn Card của bản đã tải bên dưới (flexGrow: 1 ôm trọn layout) như
    //     nhánh loading của trang Bút toán — Box trơ không flexGrow bị khung flex của HistoryPanelSplit
    //     ép co về góc trái-trên của layout chính. Spinner đặt đúng vị trí trang Bút toán: căn giữa theo
    //     chiều ngang ở vùng trên của khung (justifyContent center + py 10).
    // EN: The first-load branch keeps the loaded state's Card skeleton below (flexGrow: 1 filling the
    //     layout) like the journal page's loading branch — a bare Box without flexGrow gets squeezed
    //     into the top-left corner of the main layout by HistoryPanelSplit's flex frame. The spinner
    //     sits exactly where the journal page puts it: horizontally centered in the frame's upper area
    //     (justifyContent center + py 10).
    return (
      <Card
        className={commonLayoutClasses.contentHeightFixed}
        sx={{ p: 4, borderRadius: '2px', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', flexGrow: 1, minWidth: 0 }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </Card>
    )
  }

  const payslip = detail?.payslip
  const stateMeta = payslipStateMeta(payslip?.state)

  // VI: Nhan đề trang dựng từ tên nhân viên + kỳ lương dạng ISO để kỳ chỉ xuất hiện một lần —
  //     "Phiếu lương - Vo Van Tung - 2026-12-01 - 2026-12-31". Tên phiếu BE trả
  //     ("Payslip Vo Van Tung 2026-12-01 - 2026-12-31") vốn đã chứa kỳ nên không nối thêm
  //     "· Kỳ ..." như trước (lặp kỳ hai lần); thiếu tên nhân viên/ngày thì giữ nguyên tên phiếu BE.
  // EN: The page heading is built from the employee name + ISO period so the period appears only
  //     once — "Phiếu lương - Vo Van Tung - 2026-12-01 - 2026-12-31". The BE payslip name
  //     ("Payslip Vo Van Tung 2026-12-01 - 2026-12-31") already carries the period, so the old
  //     appended "· Kỳ ..." duplicated it; without employee/dates the BE name is kept verbatim.
  const payslipHeading =
    payslip?.employeeName && payslip?.dateFrom && payslip?.dateTo
      ? `Phiếu lương - ${payslip.employeeName} - ${payslip.dateFrom.slice(0, 10)} - ${payslip.dateTo.slice(0, 10)}`
      : payslip?.name ?? t.payslip

  // VI: Hiện/ẩn nút vòng đời theo trạng thái BE trả (ép chữ thường; done/verify là từ vựng cũ của
  //     validated): Xác nhận chỉ từ draft, Đưa về nháp từ validated/paid (KHÔNG từ cancel — cancel
  //     là trạng thái cuối chỉ còn Xoá, quyết định 2026-12-22 sau ca Vo Van Tung 12/2026: huỷ đã gỡ
  //     mọi đối soát nên hồi sinh sẽ lệch số tiền ở Đối soát), Huỷ chỉ từ draft, Xoá chỉ từ cancel
  //     (phải huỷ trước như vòng đời Bút toán) — đúng guard phía BE (PayslipLifecycleService), BE vẫn
  //     kiểm lại khi gọi.
  // EN: Show/hide lifecycle buttons by the BE state (lower-cased; done/verify are legacy spellings of
  //     validated): Validate from draft only, Reset to draft from validated/paid only (NEVER from
  //     cancel — cancel is terminal with Delete only, decided 2026-12-22 after the Vo Van Tung
  //     12/2026 case: cancelling removed every reconciliation, so resurrection mismatched amounts at
  //     manual reconciliation), Cancel from draft only, Delete from cancel only (cancel first, like
  //     the journal lifecycle) — exactly the BE guards (PayslipLifecycleService), re-checked per call.
  //     Thanh toán chỉ ở validated còn phải trả (paid không qua Xác nhận — quyết định 2026-12-22).
  //     Pay applies to validated slips still owing only (paid never comes from Validate — 2026-12-22).
  const normalizedPayslipState = (payslip?.state ?? '').trim().toLowerCase()
  const isPayslipDraft = normalizedPayslipState === 'draft'
  const isPayslipCancel = normalizedPayslipState === 'cancel' || normalizedPayslipState === 'cancelled'

  const canResetPayslipToDraft =
    normalizedPayslipState === 'validated' ||
    normalizedPayslipState === 'done' ||
    normalizedPayslipState === 'verify' ||
    normalizedPayslipState === 'paid'

  const canValidatePayslip = isPayslipDraft

  // VI: Compute (P1-2) chỉ cho phiếu draft — BE kiểm lại (SLR phải nháp, chưa đối soát ngoài) và báo lỗi
  //     nguyên văn trong hộp xác nhận nếu không đủ điều kiện (vd phiếu cũ SLR posted).
  // EN: Compute (P1-2) is for draft payslips only — the BE re-checks (draft entry, nothing reconciled
  //     outside) and surfaces its verbatim error in the dialog when unmet (e.g. legacy posted entries).
  const canComputePayslip = isPayslipDraft

  const canCancelPayslip = isPayslipDraft
  const canDeletePayslip = isPayslipCancel

  // VI: Thanh toán (2026-12-22): chỉ phiếu đã xác nhận còn phải trả — phải qua Xác nhận trước, paid
  //     chỉ phát sinh từ thanh toán/đối soát; bấm nút đưa thẳng sang form thanh toán của phiếu này ở
  //     F-21 (BE kiểm lại rào validated + còn phải trả khi tạo chứng từ).
  // EN: Pay (2026-12-22): validated slips with something still payable only — validate first, paid
  //     comes only from payment/reconciliation; the button goes straight to this slip's payment form
  //     on F-21 (the BE re-checks the validated + still-owing gate when creating the payment).
  const canPayPayslip =
    (normalizedPayslipState === 'validated' ||
      normalizedPayslipState === 'done' ||
      normalizedPayslipState === 'verify') &&
    Number(payslip?.amountRemaining ?? 0) > 0

  const workedDaysTab = (
    <TableContainer>
      <Table
        size='small'
        sx={theme => ({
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

          // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo yêu cầu
          //     áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm nhất (đen theme
          //     sáng, trắng theme tối) như các trang báo cáo.
          // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem page
          //     standard as requested, applying the size of the Product/Employee/Category/report pages) and
          //     strongest text color (black in light theme, white in dark) like the report pages.
          '& .MuiTableCell-root': {
            fontSize: '0.85rem',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
          }
        })}
      >
        <TableHead>
          <TableRow>
            <TableCell>{t.workEntryTypeLabel}</TableCell>
            {isWorkedDayColumnVisible('code') && <TableCell>{t.code}</TableCell>}
            {isWorkedDayColumnVisible('numberOfDays') && <TableCell align='right'>{t.days}</TableCell>}
            {isWorkedDayColumnVisible('numberOfHours') && <TableCell align='right'>{t.hours}</TableCell>}
            {isWorkedDayColumnVisible('amount') && <TableCell align='right'>{t.lineTotal}</TableCell>}
            {isWorkedDayColumnVisible('isPaid') && <TableCell>{t.payPayroll}</TableCell>}
            {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (Loại ngày công khóa — luôn tick trong popover).
                EN: Column-picker button in the last header cell (Worked-day type locked — always ticked in the popover). */}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'workedDayType', label: t.workEntryTypeLabel }]}
              options={[
                { key: 'code', label: t.code },
                { key: 'numberOfDays', label: t.days },
                { key: 'numberOfHours', label: t.hours },
                { key: 'amount', label: t.lineTotal },
                { key: 'isPaid', label: t.payPayroll }
              ]}
              isColumnVisible={isWorkedDayColumnVisible}
              onToggleColumnVisible={toggleWorkedDayColumnVisible}
            />
          </TableRow>
        </TableHead>
        <TableBody>
          {(detail?.workedDays ?? []).map(day => (
            <TableRow key={day.id} hover>
              <TableCell>{day.name ?? '—'}</TableCell>
              {isWorkedDayColumnVisible('code') && <TableCell>{day.code ?? '—'}</TableCell>}
              {isWorkedDayColumnVisible('numberOfDays') && (
                <TableCell align='right'>{formatNumber(locale, day.numberOfDays)}</TableCell>
              )}
              {isWorkedDayColumnVisible('numberOfHours') && (
                <TableCell align='right'>{formatNumber(locale, day.numberOfHours)}</TableCell>
              )}
              {isWorkedDayColumnVisible('amount') && (
                <TableCell align='right'>{formatMoney(locale, day.amount)}</TableCell>
              )}
              {isWorkedDayColumnVisible('isPaid') && (
                <TableCell>
                  <Chip
                    size='small'
                    variant='outlined'
                    label={day.isPaid ? 'Có trả' : 'Không trả'}
                    color={day.isPaid ? 'success' : 'default'}
                  />
                </TableCell>
              )}
              {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
              <TableCell />
            </TableRow>
          ))}
          {(detail?.workedDays ?? []).length === 0 && (
            <TableRow>
              <TableCell
                colSpan={
                  1 +
                  (isWorkedDayColumnVisible('code') ? 1 : 0) +
                  (isWorkedDayColumnVisible('numberOfDays') ? 1 : 0) +
                  (isWorkedDayColumnVisible('numberOfHours') ? 1 : 0) +
                  (isWorkedDayColumnVisible('amount') ? 1 : 0) +
                  (isWorkedDayColumnVisible('isPaid') ? 1 : 0) +
                  1
                }
                align='center'
                sx={{ py: 6, color: 'text.secondary' }}
              >{t.payslipNoWorkLines}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )

  const inputsTab = (
    <TableContainer>
      <Table
        size='small'
        sx={theme => ({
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

          // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo yêu cầu
          //     áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm nhất (đen theme
          //     sáng, trắng theme tối) như các trang báo cáo.
          // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem page
          //     standard as requested, applying the size of the Product/Employee/Category/report pages) and
          //     strongest text color (black in light theme, white in dark) like the report pages.
          '& .MuiTableCell-root': {
            fontSize: '0.85rem',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
          }
        })}
      >
        <TableHead>
          <TableRow>
            <TableCell>{t.inputCode}</TableCell>
            {isInputColumnVisible('name') && <TableCell>{t.name}</TableCell>}
            {isInputColumnVisible('amount') && <TableCell align='right'>{t.amount}</TableCell>}
            {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (Mã nhập liệu khóa — luôn tick trong popover).
                EN: Column-picker button in the last header cell (Input code locked — always ticked in the popover). */}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'inputCode', label: t.inputCode }]}
              options={[
                { key: 'name', label: t.name },
                { key: 'amount', label: t.amount }
              ]}
              isColumnVisible={isInputColumnVisible}
              onToggleColumnVisible={toggleInputColumnVisible}
            />
          </TableRow>
        </TableHead>
        <TableBody>
          {(detail?.inputs ?? []).map(input => (
            <TableRow key={input.id} hover>
              <TableCell>{input.code ?? '—'}</TableCell>
              {isInputColumnVisible('name') && <TableCell>{input.name ?? '—'}</TableCell>}
              {isInputColumnVisible('amount') && (
                <TableCell align='right'>{formatMoney(locale, input.amount)}</TableCell>
              )}
              {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
              <TableCell />
            </TableRow>
          ))}
          {(detail?.inputs ?? []).length === 0 && (
            <TableRow>
              <TableCell
                colSpan={
                  1 + (isInputColumnVisible('name') ? 1 : 0) + (isInputColumnVisible('amount') ? 1 : 0) + 1
                }
                align='center'
                sx={{ py: 6, color: 'text.secondary' }}
              >{t.payslipNoInputLines}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )

  const linesTab = (
    <TableContainer>
      <Table
        size='small'
        sx={theme => ({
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

          // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ 0.8rem theo yêu cầu
          //     áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo) và màu chữ đậm nhất (đen theme
          //     sáng, trắng theme tối) như các trang báo cáo.
          // EN: Table cells use the Odoo font (system-sans, 0.85rem — raised one step from the old 0.8rem page
          //     standard as requested, applying the size of the Product/Employee/Category/report pages) and
          //     strongest text color (black in light theme, white in dark) like the report pages.
          '& .MuiTableCell-root': {
            fontSize: '0.85rem',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
            color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
          }
        })}
      >
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            {isSalaryLineColumnVisible('code') && <TableCell>{t.code}</TableCell>}
            {isSalaryLineColumnVisible('name') && <TableCell>{t.salaryLineName}</TableCell>}
            {isSalaryLineColumnVisible('quantity') && <TableCell align='right'>{t.quantity}</TableCell>}
            {isSalaryLineColumnVisible('rate') && <TableCell align='right'>{t.ratePercent}</TableCell>}
            {isSalaryLineColumnVisible('amount') && <TableCell align='right'>{t.unitPriceAmount}</TableCell>}
            {isSalaryLineColumnVisible('total') && <TableCell align='right'>{t.lineTotal}</TableCell>}
            {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (# khóa — luôn tick trong popover).
                EN: Column-picker button in the last header cell (# locked — always ticked in the popover). */}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'sequence', label: '#' }]}
              options={[
                { key: 'code', label: t.code },
                { key: 'name', label: t.salaryLineName },
                { key: 'quantity', label: t.quantity },
                { key: 'rate', label: t.ratePercent },
                { key: 'amount', label: t.unitPriceAmount },
                { key: 'total', label: t.lineTotal }
              ]}
              isColumnVisible={isSalaryLineColumnVisible}
              onToggleColumnVisible={toggleSalaryLineColumnVisible}
            />
          </TableRow>
        </TableHead>
        <TableBody>
          {(detail?.lines ?? []).map(line => (
            <TableRow key={line.id} hover>
              <TableCell>{line.sequence ?? '—'}</TableCell>
              {isSalaryLineColumnVisible('code') && <TableCell>{line.code ?? '—'}</TableCell>}
              {isSalaryLineColumnVisible('name') && <TableCell>{line.name ?? '—'}</TableCell>}
              {isSalaryLineColumnVisible('quantity') && (
                <TableCell align='right'>{formatNumber(locale, line.quantity)}</TableCell>
              )}
              {isSalaryLineColumnVisible('rate') && (
                <TableCell align='right'>{formatNumber(locale, line.rate)}</TableCell>
              )}
              {isSalaryLineColumnVisible('amount') && (
                <TableCell align='right'>{formatMoney(locale, line.amount)}</TableCell>
              )}
              {isSalaryLineColumnVisible('total') && (
                <TableCell align='right' sx={{ fontWeight: 600 }}>
                  {formatMoney(locale, line.total)}
                </TableCell>
              )}
              {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
              <TableCell />
            </TableRow>
          ))}
          {(detail?.lines ?? []).length === 0 && (
            <TableRow>
              <TableCell
                colSpan={
                  1 +
                  (isSalaryLineColumnVisible('code') ? 1 : 0) +
                  (isSalaryLineColumnVisible('name') ? 1 : 0) +
                  (isSalaryLineColumnVisible('quantity') ? 1 : 0) +
                  (isSalaryLineColumnVisible('rate') ? 1 : 0) +
                  (isSalaryLineColumnVisible('amount') ? 1 : 0) +
                  (isSalaryLineColumnVisible('total') ? 1 : 0) +
                  1
                }
                align='center'
                sx={{ py: 6, color: 'text.secondary' }}
              >{t.payslipNoSalaryLines}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )

  // VI: Ô chỉ đọc theo thang lưới như chi tiết nhân viên: <600px 1 cột, 600–899px 2 cột (sm=6),
  //     ≥900px 3 cột (md=4); trước đây chỉ xs=12/md=6 nên thu hẹp nhảy thẳng 2 → 1 cột.
  // EN: Read-only cells use the employee-detail grid ladder: 1 column <600px, 2 columns at 600–899px
  //     (sm=6), 3 columns ≥900px (md=4); previously xs=12/md=6 jumped straight from 2 to 1 column.
  // VI: Ô chỉ đọc không dùng disabled (chữ sẽ bị làm mờ màu disabled) — giữ readOnly để giá trị hiện đậm như
  //     trường readonly của Odoo và vẫn chọn/copy được.
  // EN: Read-only cells avoid `disabled` (which washes the text into the disabled color) — readOnly keeps
  //     values full-strength like Odoo readonly fields and still allows selection/copy.
  const readOnlyField = (label: string, value: React.ReactNode) => (
    <Grid item xs={12} sm={6} md={4}>
      <TextField
        fullWidth
        size='small'
        label={label}
        value={value ?? '—'}
        InputProps={{ readOnly: true }}
        InputLabelProps={{ shrink: true }}
      />
    </Grid>
  )

  const otherTab = (
    <Grid container spacing={4}>
      {readOnlyField('Nhân viên', payslip?.employeeName ?? '—')}
      {readOnlyField(
        'Phòng ban',
        employeeDepartmentId != null ? (departmentNames[employeeDepartmentId] ?? `#${employeeDepartmentId}`) : '—'
      )}
      {readOnlyField(
        'Chức danh (Job)',
        employeeJobId != null ? (jobNames[employeeJobId] ?? `#${employeeJobId}`) : '—'
      )}
      {readOnlyField('Công ty', payslip?.companyId != null ? `#${payslip.companyId}` : '—')}
      {readOnlyField('Kỳ lương', `${formatDate(payslip?.dateFrom)} → ${formatDate(payslip?.dateTo)}`)}
      {/* VI: Cấu trúc lương hiện structName BE trả về (cấu trúc của phiếu; phiếu cũ trỏ tới cấu trúc đã
          bị xoá thì rơi xuống cấu trúc gắn trực tiếp trên nhân viên, không qua loại cấu trúc — xem types.ts).
          EN: Salary structure shows the BE-returned structName (the payslip's structure; legacy payslips
          pointing at a deleted structure fall back to the employee's directly attached structure, not via
          a structure type — see types.ts). */}
      {readOnlyField('Cấu trúc lương', payslip?.structName ?? (payslip?.structId != null ? `#${payslip.structId}` : '—'))}
      {readOnlyField('Ngày ghi sổ (Accounting Date)', formatDate(payslip?.accountingDate))}
      {readOnlyField('Ngày trả lương (Paid Date)', formatDate(payslip?.paidDate))}
      {/* VI: Trạng thái thanh toán tại phần phiếu lương (2026-12-21): đã trả/còn phải trả BE suy từ đối
          soát trên dòng phải trả của bút toán lương — phiếu trả một phần hiện "Trả một phần" dù wordmark
          trạng thái vẫn validated; chưa có bút toán/phần phải trả thì hiện "—" như các ô cũ thiếu dữ liệu.
          EN: Payment status on the payslip itself (2026-12-21): paid/still-payable amounts the BE derives
          from reconciliations on the payroll entry's payable lines — a partly paid payslip shows "Trả một
          phần" while its status wordmark stays validated; with no entry/payable line these render "—" like
          other missing fields. */}
      {readOnlyField('Trạng thái thanh toán', payslipPaymentStatusLabel(locale, payslip?.paymentStatus))}
      {readOnlyField('Đã trả lương', formatMoney(locale, payslip?.amountPaid))}
      {readOnlyField('Còn phải trả lương', formatMoney(locale, payslip?.amountRemaining))}
      {/* VI: Tên sổ/số bút toán đọc từ chi tiết bút toán gắn với phiếu (tab Chứng từ liên quan tải về cùng lượt);
          chưa tải được thì giữ dạng #id như trước.
          EN: Journal/entry names come from the attached entry's detail (loaded for the related-documents tab in
          the same pass); the #id fallback remains when it cannot be loaded. */}
      {readOnlyField(
        'Sổ nhật ký lương (Journal)',
        relatedMove?.journalName ?? (payslip?.journalId != null ? `#${payslip.journalId}` : '—')
      )}
      {readOnlyField(
        'Bút toán (Journal Entry)',
        payslip?.moveId != null
          ? relatedMove?.name && relatedMove.name !== '/'
            ? `${relatedMove.name} (#${payslip.moveId})`
            : `#${payslip.moveId}`
          : '—'
      )}
      {readOnlyField('Phiên bản lương (Contract/Version)', payslip?.versionId != null ? `#${payslip.versionId}` : '—')}
      {readOnlyField('Đợt trả lương (Pay Run)', payslip?.payslipRunId != null ? `#${payslip.payslipRunId}` : '—')}
      {readOnlyField('Tiền tệ (Currency)', payslip?.currencyId != null ? `#${payslip.currencyId}` : '—')}
      {readOnlyField('Tổng ngày công', formatNumber(locale, payslip?.sumWorkedDays))}
      {readOnlyField('Tổng giờ công', formatNumber(locale, payslip?.sumWorkedHours))}
    </Grid>
  )

  // VI: Tab Chứng từ liên quan — ba khối bảng: tổng quan chấm công của kỳ phiếu (hàng bấm mở trang chấm
  //     công đã lọc đúng phiếu này), bút toán lương gắn vào phiếu và các chứng từ thanh toán lương đã đối
  //     soát dòng phải trả của phiếu (mở chi tiết Chứng từ thanh toán). Mọi số liệu đều đọc từ API sẵn có
  //     (chấm công theo nhân viên + kỳ qua attendances/search; bút toán + relatedPayments qua
  //     journal-entries/{moveId}; trạng thái thanh toán tổng hợp từ paymentStatus trên DTO phiếu).
  // EN: Related-documents tab — three table blocks: the payslip period's attendance overview (row opens this
  //     payslip's filtered attendance page), the attached payroll journal entry, and the payroll payments
  //     reconciled against the payslip's payable line (rows open the payment detail). Every figure comes
  //     from existing APIs (attendances by employee + period; the entry + relatedPayments via
  //     journal-entries/{moveId}; the overall payment status from paymentStatus on the payslip DTO).
  const localePrefix = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`
  const attendanceRows = relatedAttendances ?? []
  const attendanceWorkedHours = attendanceRows.reduce((sum, row) => sum + (Number(row.workedHours) || 0), 0)
  const attendanceNormalHours = attendanceRows.reduce((sum, row) => sum + recordNormalHours(row), 0)
  const attendanceOvertimeHours = attendanceRows.reduce((sum, row) => sum + recordOvertimeHours(row), 0)

  // VI: URL trang chấm công lọc-theo-phiếu (F-02): mang employeeId + tháng bắt đầu kỳ + payslipId của phiếu
  //     hiện tại; thiếu employeeId/kỳ trên phiếu thì null (dòng bảng khi đó không bấm mở được) thay vì dẫn tới
  //     trang chấm công chung không liên quan.
  // EN: Filtered-attendance page URL for this payslip (F-02): carries employeeId + period-start month + payslipId;
  //     null when the payslip lacks employee/period (the table row then does not open) instead of landing on the
  //     unrelated general attendance page.
  const attendanceUrl =
    payslip?.employeeId != null && payslip?.dateFrom
      ? `${localePrefix}/hr/chamcong?employeeId=${payslip.employeeId}&month=${payslip.dateFrom.slice(0, 7)}&payslipId=${
          payslip.id
        }`
      : null

  // VI: Ba dạng câu của dòng trạng thái thanh toán ở header (2026-12-23, sửa theo góp ý trùng lặp
  //     "Đã trả · Đã trả 4.726.087"): suy từ paymentStatus + amountPaid/amountRemaining BE trả — đã trả
  //     đủ (status paid, hoặc đã trả > 0 mà còn lại = 0 khi BE có trả amountRemaining) / trả một phần
  //     (đã trả > 0 và còn lại > 0) / chưa trả (status not_paid hoặc chưa trả đồng nào mà vẫn còn phải
  //     trả); ngoài ba dạng này (thiếu số liệu BE cũ) thì hiện nhãn trạng thái nguyên văn làm phương án dự phòng.
  // EN: The three sentence forms of the header payment-status line (2026-12-23, fixing the duplicated
  //     "Đã trả · Đã trả ..." wording): derived from the BE's paymentStatus + amountPaid/amountRemaining —
  //     fully paid (status paid, or paid > 0 with nothing left when the BE supplies amountRemaining) /
  //     partly paid (paid > 0 and still owing) / unpaid (status not_paid, or nothing paid yet while still
  //     owing); anything else (thin older-BE data) falls back to the verbatim status label.
  const paymentStatusKey = (payslip?.paymentStatus ?? '').toLowerCase()
  const paymentPaidAmount = Number(payslip?.amountPaid ?? 0)
  const paymentRemainingAmount = Number(payslip?.amountRemaining ?? 0)

  const paymentFullyPaid =
    paymentStatusKey === 'paid' ||
    (payslip?.amountRemaining != null && paymentPaidAmount > 0 && paymentRemainingAmount <= 0)

  const paymentPartlyPaid = !paymentFullyPaid && paymentPaidAmount > 0 && paymentRemainingAmount > 0

  const paymentUnpaid =
    !paymentFullyPaid &&
    !paymentPartlyPaid &&
    (paymentStatusKey === 'not_paid' || (paymentPaidAmount <= 0 && paymentRemainingAmount > 0))

  const moveDisplayName =
    payslip?.moveId != null
      ? relatedMove?.name && relatedMove.name !== '/'
        ? relatedMove.name
        : `#${payslip.moveId}`
      : null

  // VI: Tab chỉ giữ mô tả chính: các bảng liên quan (chấm công tổng quan của kỳ phiếu + bút toán lương +
  //     chứng từ thanh toán lương) theo cùng mẫu bảng liên quan của trang INV — không còn đoạn văn mô tả
  //     thêm ở đầu tab hay trong từng khối.
  // EN: The tab keeps only the main presentation: the related tables (period attendance overview + payroll
  //     entry + payroll payments) in the same related-table shape as the INV page — no extra descriptive
  //     paragraphs at the tab top or per block.
  const relatedTab = (
    <Box>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mt: 3, mb: 1, fontSize: '0.85rem' }}>{t.payslipAttendanceHeading}</Typography>

      {relatedAttendancesError && (
        <Alert severity='warning' sx={{ mt: 2 }}>
          Chưa tải được chấm công trong kỳ của phiếu này từ ERP — số liệu chấm công bên dưới có thể đang thiếu.
        </Alert>
      )}

      {relatedAttendances != null && attendanceRows.length === 0 && !relatedAttendancesError && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          Không có ca chấm công nào của nhân viên trong kỳ này. Nhân viên tính lương theo lịch làm việc (không theo
          chấm công thật) vẫn có dòng ngày công từ giờ chuẩn của lịch — xem tab Ngày công.
        </Typography>
      )}

      {attendanceRows.length > 0 && (

        // VI: Mô tả chính của chấm công trình bày dạng bảng đúng mẫu bảng bút toán liên quan bên dưới (bảng Thanh
        //     toán liên quan của INV): một dòng tổng quan kỳ phiếu, cột giờ canh phải và bấm cả dòng mở trang
        //     chấm công đã lọc đúng phiếu này (attendanceUrl ở trên) — không cột icon mở cuối dòng như chuẩn chung.
        // EN: The main attendance presentation is a table in the exact shape of the related-entry table below
        //     (the INV Related Payments table): one period-overview row, right-aligned hour columns, and the
        //     whole row opens this payslip's filtered attendance page (attendanceUrl above) — no trailing open-icon column, per the shared standard.
        <Table
          size='small'
          sx={theme => ({
            borderCollapse: 'separate',
            borderSpacing: 0,
            borderTop: `1px solid ${theme.palette.divider}`,
            '& .MuiTableCell-root:not(:last-of-type)': {
              borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
            },
            '& .MuiTableCell-root': {
              fontSize: '0.85rem',
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
              color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
            }
          })}
        >
          <TableHead>
            <TableRow>
              <TableCell>{t.employee}</TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{t.attendancePeriod}</TableCell>
              <TableCell align='right'>{t.shiftCount}</TableCell>
              <TableCell align='right'>{t.totalWorkHours}</TableCell>
              <TableCell align='right'>{t.normalHours}</TableCell>
              <TableCell align='right'>{t.overtime}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              hover={attendanceUrl != null}
              title={attendanceUrl != null ? 'Xem chấm công của phiếu lương này' : undefined}
              onClick={attendanceUrl != null ? () => router.push(attendanceUrl) : undefined}
              sx={{ cursor: attendanceUrl != null ? 'pointer' : 'default' }}
            >
              <TableCell>{payslip?.employeeName ?? '—'}</TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                {formatDate(payslip?.dateFrom)} → {formatDate(payslip?.dateTo)}
              </TableCell>
              <TableCell align='right'>{attendanceRows.length}</TableCell>
              <TableCell align='right'>{formatNumber(locale, attendanceWorkedHours)}</TableCell>
              <TableCell align='right'>{formatNumber(locale, attendanceNormalHours)}</TableCell>
              <TableCell align='right'>{formatNumber(locale, attendanceOvertimeHours)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )}

      {/* VI: Tiêu đề khối bút toán theo cùng mẫu subtitle2 của các bảng liên quan ở tab Thông tin chung trang INV.
          EN: Journal-entry block heading follows the same subtitle2 pattern as the INV General-tab related tables. */}
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mt: 4, mb: 1, fontSize: '0.85rem' }}>{t.relatedEntriesHeading}</Typography>

      {payslip?.moveId == null ? (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
          Phiếu này chưa có bút toán lương — bút toán được sinh khi phiếu được tính từ các dòng lương có cấu hình
          tài khoản Nợ/Có, thiếu cấu hình thì ghi cặp dòng theo lương thực nhận.
        </Typography>
      ) : (
        <>
          {relatedMoveError && (
            <Alert severity='warning' sx={{ mt: 2 }}>
              Chưa tải được chi tiết bút toán #{payslip.moveId} từ ERP — chỉ hiện được thông tin trên phiếu; mở
              bút toán để xem đầy đủ.
            </Alert>
          )}

          {/* VI: Bảng bút toán liên quan đúng cấu trúc bảng Thanh toán liên quan ở tab Thông tin chung của chi tiết
              INV: tiêu đề bảng riêng, cột số chứng từ đứng đầu, các cột thông tin tiếp theo, trạng thái và bấm cả
              dòng mở chi tiết chứng từ (ở đây là bút toán lương của phiếu) — không cột icon mở cuối dòng như chuẩn
              chung. Chưa tải được chi tiết bút toán thì dòng vẫn dựng từ các trường trên phiếu (số #id/phòng khi suy
              được) thay vì ẩn hẳn.
              EN: Related-entry table with the exact Related Payments shape from the INV General tab: own table
              heading, document number first, following info columns, state, and the whole row opens the document
              (here the payslip's payroll entry) — no trailing open-icon column, per the shared standard. When the
              entry detail cannot be loaded the row is still built from the payslip's own fields instead of disappearing. */}
          <Table
            size='small'
            sx={theme => ({
              borderCollapse: 'separate',
              borderSpacing: 0,
              borderTop: `1px solid ${theme.palette.divider}`,
              '& .MuiTableCell-root:not(:last-of-type)': {
                borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
              },
              '& .MuiTableCell-root': {
                fontSize: '0.85rem',
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
              }
            })}
          >
            <TableHead>
              <TableRow>
                <TableCell>{t.entryNumber}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{t.entryDate}</TableCell>
                <TableCell>{t.journal}</TableCell>
                <TableCell>{t.originWord}</TableCell>
                <TableCell align='right'>{t.totalAmount}</TableCell>
                <TableCell align='center'>{t.status}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow
                hover
                title={t.openPayslipEntry}
                onClick={() => router.push(`${localePrefix}/accounting/entries/${payslip.moveId}`)}
                sx={{ cursor: 'pointer' }}
              >
                <TableCell>{moveDisplayName}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  {formatDate(relatedMove?.date ?? payslip?.accountingDate)}
                </TableCell>
                <TableCell>
                  {relatedMove?.journalName ?? (payslip?.journalId != null ? `#${payslip.journalId}` : '—')}
                </TableCell>
                <TableCell>{relatedMove?.invoiceOrigin ?? payslip?.name ?? '—'}</TableCell>
                <TableCell align='right'>{formatMoney(locale, relatedMove?.amountTotal)}</TableCell>
                <TableCell align='center'>{relatedMove?.state ?? '—'}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </>
      )}

      {/* VI: Bảng chứng từ thanh toán lương đã đối soát dòng phải trả của bút toán lương
          (relatedPayments của chi tiết bút toán), bấm dòng mở chi tiết Chứng từ thanh toán. Dòng tổng hợp
          trạng thái thanh toán nằm ở header (một dòng canh trái dưới nhan đề Payslip, ngay dưới hai dòng
          Thực nhận/Ngày công — xem dòng trạng thái thanh toán ở header; tạo chứng từ qua nút Thanh toán ở
          khối nút phải dưới wordmark) nên tab này chỉ còn bảng chứng từ.
          EN: Table of payroll payments reconciled against the payroll entry's payable line
          (relatedPayments of the entry detail), row clicks open the payment detail. The payment-status
          line lives in the header (a single left-aligned line under the Payslip heading, directly below
          the Net-pay/Days lines — see the payment-status line in the header; payments are created via the
          Pay button in the right-hand buttons block under the wordmark), so this tab keeps only the
          payments table. */}
      {payslip?.moveId != null && (
        <Box sx={{ mt: 4 }}>
          <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 1, fontSize: '0.85rem' }}>{t.payrollPaymentDocs}</Typography>
          {(relatedMove?.relatedPayments ?? []).length === 0 ? (
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>{t.noPayslipPaymentsReconciled}</Typography>
          ) : (
            <Table
              size='small'
              sx={theme => ({
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTableCell-root:not(:last-of-type)': {
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                },
                '& .MuiTableCell-root': {
                  fontSize: '0.85rem',
                  fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                  color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
                }
              })}
            >
              <TableHead>
                <TableRow>
                  <TableCell>{t.documentNumber}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{t.paymentDate}</TableCell>
                  <TableCell>{t.journal}</TableCell>
                  <TableCell align='right'>{t.amount}</TableCell>
                  <TableCell align='right'>{t.reconciledWithThisPayslip}</TableCell>
                  <TableCell align='center'>{t.status}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(relatedMove?.relatedPayments ?? []).map(payment => (
                  <TableRow
                    key={payment.paymentId ?? payment.name}
                    hover={payment.paymentId != null}
                    title={payment.paymentId != null ? 'Mở chi tiết chứng từ thanh toán này' : undefined}
                    onClick={
                      payment.paymentId != null
                        ? () => router.push(`${localePrefix}/accounting/customer-payments/${payment.paymentId}`)
                        : undefined
                    }
                    sx={{ cursor: payment.paymentId != null ? 'pointer' : 'default' }}
                  >
                    <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {payment.name ?? (payment.paymentId != null ? `#${payment.paymentId}` : '—')}
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(payment.date)}</TableCell>
                    <TableCell>{payment.journalName ?? '—'}</TableCell>
                    <TableCell align='right'>{formatMoney(locale, payment.amount)}</TableCell>
                    <TableCell align='right'>{formatMoney(locale, payment.reconciledAmount)}</TableCell>
                    <TableCell align='center'>{payment.state ?? '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Box>
      )}

      {/* VI: Khối dư có chưa phân bổ ở cuối-góc phải tab Chứng từ liên quan — bản sao của khối cùng tên
          ngay dưới khối tổng cộng ở tab Chi tiết hoá đơn trên trang hoá đơn, tính cho phiếu lương
          (tiền của nhân viên đã ghi sổ mà chưa đối soát với phiếu này, kể cả tiền thừa còn sót sau
          khi trả phiếu khác): cùng chiều ngang 320px và cùng lối trình bày với khối hoá đơn (số hiệu
          thanh toán liên kết tới chứng từ thanh toán F-21, dài thì cắt bằng dấu … ở cuối và rê chuột
          hiện đầy đủ qua tooltip; ngày thanh toán; số sẽ đối soát = min(dư thanh toán, còn phải trả)
          do BE suy; nút Thêm thanh toán dạng icon). Chỉ hiện khi phiếu đã xác nhận còn phải trả và
          đang có ứng viên; phiếu vừa đóng trọn bằng một lần Thêm (hoặc hết ứng viên) thì khối tự ẩn
          cùng mọi thông báo trong khối — điều kiện hiện khối không giữ khối sống nhờ thông báo nữa.
          EN: The unallocated-credit block at the bottom-right of the Related-documents tab — a copy of
          the block of the same name right below the totals on the invoice page's Invoice-details tab,
          computed for this payslip (the employee's posted money not yet reconciled with this slip,
          surplus leftovers after paying another slip included): same 320px width and presentation as
          the invoice block (payment number linked to the F-21 payment detail, truncated with a
          trailing … when too long and full text on hover via tooltip; payment date; amount that will
          be reconciled = min(payment residual, amount still payable) derived by the BE; icon-only
          Add-payment button). Shown only for validated slips still owing while candidates exist; a
          slip just settled by one Add (or out of candidates) hides the block together with every
          notice inside it — the visibility condition no longer keeps the block alive for a notice. */}
      {payslip?.moveId != null && canPayPayslip && payslipReconcilePayments.length > 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
            <Box sx={{ width: 320 }}>
              <Divider sx={{ mb: 3 }} />
              <Typography
                variant='subtitle2'
                sx={theme => ({
                  fontWeight: 700,
                  mb: 1,

                  // VI: Cỡ tiêu đề khối tăng nhẹ một bậc so với chuẩn trang (0.85rem → 0.95rem) và màu chữ đậm
                  //     nhất (đen ở theme sáng, trắng ở theme tối) như khối hoá đơn; phần còn lại của khối
                  //     giữ chuẩn trang phiếu lương.
                  // EN: Block-title size nudged one step up from the page standard (0.85rem → 0.95rem) and the
                  //     boldest text color (black in the light theme, white in the dark theme) like the
                  //     invoice block; the rest of the block keeps the payslip page standard.
                  fontSize: '0.95rem',
                  color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
                  fontFamily: PAYSLIP_TEXT_FONT_FAMILY
                })}
              >{t.unallocatedCreditTitle}</Typography>
              {payslipReconcilePayments.map(candidate => {
                const paymentLabel =
                  candidate.paymentName ?? candidate.moveName ?? `Payment #${candidate.paymentId}`

                return (
                  <Box
                    key={candidate.paymentId}
                    sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.5 }}
                  >
                    <Tooltip title={paymentLabel} placement='top'>
                      <Typography
                        variant='body2'
                        onClick={() => router.push(`${localePrefix}/accounting/customer-payments/${candidate.paymentId}`)}
                        sx={{
                          flex: '1 1 auto',
                          minWidth: 0,
                          fontWeight: 500,
                          fontSize: '0.85rem',
                          fontFamily: PAYSLIP_TEXT_FONT_FAMILY,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          cursor: 'pointer',
                          '&:hover': { textDecoration: 'underline' }
                        }}
                      >
                        {paymentLabel}
                      </Typography>
                    </Tooltip>
                    <Typography
                      variant='body2'
                      sx={{
                        flexShrink: 0,
                        width: 80,
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                        fontSize: '0.85rem',
                        fontFamily: PAYSLIP_TEXT_FONT_FAMILY
                      }}
                    >
                      {candidate.paymentDate ? String(candidate.paymentDate).slice(0, 10) : '—'}
                    </Typography>
                    <Typography
                      variant='body2'
                      sx={theme => ({
                        flexShrink: 0,
                        width: 104,
                        textAlign: 'right',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        fontSize: '0.85rem',
                        fontFamily: PAYSLIP_TEXT_FONT_FAMILY,
                        color: theme.palette.mode === 'light' ? theme.palette.primary.main : '#ffffff'
                      })}
                    >
                      {formatMoney(locale, candidate.amountToApply)}
                    </Typography>
                    <Tooltip title={t.addPayment}>
                      <span>
                        <IconButton
                          size='small'
                          disabled={addingPayslipPaymentId !== null}
                          onClick={() => void handleAddPayslipReconcilePayment(candidate)}
                          aria-label={t.addPayment}
                          sx={{ border: 1, borderColor: 'divider', width: 28, height: 28, p: 0, flexShrink: 0 }}
                        >
                          {addingPayslipPaymentId === candidate.paymentId ? (
                            <CircularProgress size={16} color='inherit' />
                          ) : (
                            <i className='tabler-plus' />
                          )}
                        </IconButton>
                      </span>
                    </Tooltip>
                  </Box>
                )
              })}
              {payslipReconcileNotice && (
                <Typography
                  variant='body2'
                  sx={{
                    mt: 1,
                    color: payslipReconcileNotice.tone === 'error' ? 'error.main' : 'success.main',
                    fontSize: '0.85rem',
                    fontFamily: PAYSLIP_TEXT_FONT_FAMILY
                  }}
                >
                  {payslipReconcileNotice.text}
                </Typography>
              )}
            </Box>
          </Box>
        )}
    </Box>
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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang cũ
        //     0.8rem theo yêu cầu áp dụng cỡ chữ của các trang Sản phẩm/Nhân viên/Danh mục/báo cáo đã về
        //     0.85rem; header — tiêu đề, wordmark trạng thái, nút quay lại — giữ nguyên như trước, cùng cách
        //     trang chi tiết bút toán đã áp dụng) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — header cố định, phần tab bên dưới cuộn trong vùng riêng, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the old
        //     0.8rem page standard as requested, applying the size of the Product/Employee/Category/report
        //     pages that already moved to 0.85rem; the header — title, status wordmark, back button — stays
        //     as before, exactly as the journal-entry detail page applied it) like the report pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the header stays fixed, the tabs below scroll in their own area; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* VI: Dòng trên cùng: nút quay lại đứng trước nhan đề bên trái (trọn trong một dòng), wordmark trạng thái
          canh phải cùng hàng. Hàng căn trên (flex-start) như trang Bút toán để nút toggle panel lịch sử luôn
          ghim ở góc phải trên cùng, đúng một vị trí với trang danh sách. Nhan đề là
          "Phiếu lương - <nhân viên> - <từ ngày> - <đến ngày>" (kỳ chỉ một lần — xem payslipHeading);
          ba dòng Thực nhận / Ngày công trả lương / Trạng thái thanh toán nằm ở dòng thứ hai ngay dưới
          hàng này, canh trái dưới nhan đề.
          EN: Top row: back button before the heading on the left (both fully in one row), status wordmark
          right-aligned on the same row. Top-aligned (flex-start) like the journal page so the history-panel
          toggle stays pinned to the top-right corner, in exactly the same spot as on the list page. The
          heading is "Phiếu lương - <employee> - <from date> - <to date>" (the period appears once only —
          see payslipHeading); the three Thực nhận / Ngày công trả lương / Trạng thái thanh toán lines are
          on the second row below, left-aligned under the heading. Hàng nhan đề giữ vị trí cũ sát
          lề Card (không ml); khối thứ hai bên dưới canh mép trái thẳng với chữ nhan đề (ml: 9 =
          36px = nút quay lại 28px + gap 8px ở hàng trên — spacing của theme là 0.25rem/bậc = 4px).
          EN: The heading row keeps its original position at the Card edge (no ml); the second block
          below aligns its left edge with the heading text (ml: 9 = 36px = 28px back button +
          8px gap on the row above — this theme's spacing step is 0.25rem = 4px). */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Tooltip title={t.backToList}>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label={t.backToList}
              sx={{
                border: 1,
                borderColor: 'divider',

                // VI: Nút quay lại nhỏ hơn và cao đúng bằng segment wordmark trạng thái (28px) cho cân đối cùng hàng;
                //     glyph giữ cỡ icon chuẩn 20px (1.25rem) của nút small như các trang chi tiết khác.
                // EN: Smaller back button, exactly as tall as the status wordmark segments (28px) for a balanced row;
                //     the glyph keeps the standard 20px (1.25rem) small-button icon size of the other detail pages.
                width: 28,
                height: 28,
                p: 0,
                fontSize: '1.25rem',
                lineHeight: 1
              }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              {/* VI: Nhan đề "Phiếu lương - <nhân viên> - <từ ngày ISO> - <đến ngày ISO>" (payslipHeading
                  ở trên) — kỳ lương chỉ xuất hiện một lần, hết lặp do tên phiếu BE đã chứa kỳ.
                  EN: Heading "Phiếu lương - <employee> - <from ISO date> - <to ISO date>"
                  (payslipHeading above) — the period appears once only, no duplication from the
                  BE payslip name that already carries it. */}
              <Typography variant='h5' sx={{ fontWeight: 600 }}>
                {payslipHeading}
              </Typography>
            </Box>
          </Box>
        </Box>
        {payslip && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', ml: 'auto' }}>
            <PayslipStatusBar state={payslip.state} />
            {payslipStateStepIndex(payslip.state) === -1 && payslip.state && (
              <Chip size='small' label={stateMeta.label} color={stateMeta.color} variant='outlined' sx={{ height: 28 }} />
            )}
            {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề (sau wordmark). */}
            {/* EN: Toggle for this page's own right history panel at the top-right, on the title row (after the wordmark). */}
            <UserHistoryToggleButton />
          </Box>
        )}
      </Box>

      {/* VI: Dòng thứ hai ngay dưới hàng trên cùng (cách nhan đề 32px — mt: 4, nới lớn hơn trước theo
          góp ý bố cục; dưới khối này chừa thêm mb: 3 trước hàng tab; mép trái khối này thẳng với
          chữ nhan đề ở hàng trên (ml: 9 = 36px = nút quay lại 28px + gap 8px — spacing theme
          0.25rem/bậc = 4px — theo góp ý bố cục): cột trái canh trái xếp
          chồng ba dòng cùng mẫu nhãn + giá trị — "Thực nhận:", "Ngày công trả lương:", rồi MỘT dòng trạng
          thái thanh toán duy nhất (không tiêu đề/nút riêng); khối nút vòng đời canh phải dưới wordmark trạng
          thái ở ô phải cùng hàng — cả ba dòng đều canh trái dưới nhan đề Payslip theo yêu cầu bố cục
          2026-12-23 (trước đây thực nhận/ngày công nằm cùng hàng với dòng mô tả Payslip ở cột phải cùng hàng
          với nút vòng đời, dòng Payslip là body2 riêng dưới nhan đề tên nhân viên, và khối Thanh toán chỉ nằm
          trong tab Chứng từ liên quan).
          EN: Second row right below the top row (32px gap from the heading — mt: 4, widened per layout
          feedback, plus mb: 3 below the block before the tabs; this block's left edge aligns with
          the heading text above (ml: 9 = 36px = 28px back button + 8px gap — theme spacing
          0.25rem/step = 4px — per layout feedback): the left column (left-aligned)
          stacks three lines in the same label + value pattern — "Thực nhận:", "Ngày công trả lương:", then a
          SINGLE payment-status line (no separate heading/button); the lifecycle buttons stay right-aligned
          under the status wordmark in the right cell of the same row — all three lines are left-aligned under
          the Payslip heading per the 2026-12-23 layout request (previously net-pay/days shared the payslip
          description line's row in the right column on the same row as the lifecycle buttons, that line was a
          separate body2 under the employee-name heading, and the payment block lived only in the Related
          Documents tab). */}
      <Box sx={{ mt: 4, mb: 3, ml: 9 }}>
        {payslip && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 3,
              flexWrap: 'wrap'
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1, textAlign: 'left' }}>
            {/* VI: Hai dòng chỉ số thực nhận/ngày công (2026-12-23, cùng đợt sửa dòng trạng thái thanh
                toán): mỗi loại đúng MỘT dòng theo cùng mẫu nhãn đậm + giá trị như dòng trạng thái thanh
                toán ngay dưới — "Thực nhận: {net wage đậm}" và "Ngày công trả lương: {số ngày được trả}
                ngày · {tổng giờ} giờ" — thay cho hai khối chữ lớn (h4/h6 + chú thích riêng) đặt ngang hàng
                trước đây. Cả ba dòng xếp chồng canh trái trong cùng cột trái dưới nhan đề Payslip.
                EN: The two net-pay/days figures (2026-12-23, same round as the payment-status line): each
                exactly ONE line in the same bold-label + value pattern as the payment-status line right
                below — "Thực nhận: {bold net wage}" and "Ngày công trả lương: {paid days} ngày · {total
                hours} giờ" — replacing the two large blocks (h4/h6 + separate captions) placed side by
                side before. All three lines stack left-aligned in the same left column under the Payslip
                heading. */}
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              <Box component='span' sx={{ fontWeight: 600, color: 'text.primary' }}>{t.netPayColon}</Box>{' '}
              {/* VI: Giá trị thực nhận đặt lớn hơn nhãn một chút (1.1rem thay vì cỡ body2 0.85rem) theo
                  góp ý bố cục — chỉ phần giá trị tiền, nhãn và hai dòng dưới giữ nguyên cỡ.
                  EN: The net-pay value is set slightly larger than its label (1.1rem instead of the
                  0.85rem body2 size) per layout feedback — only the amount value; the label and the
                  two lines below keep their size. */}
              <Box component='span' sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.1rem' }}>
                {formatMoney(locale, payslip.netWage)}
              </Box>
            </Typography>
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              <Box component='span' sx={{ fontWeight: 600, color: 'text.primary' }}>{t.paidWorkdaysColon}</Box>{' '}
              <Box component='span' sx={{ fontWeight: 600, color: 'text.primary' }}>
                {formatNumber(locale, payslip.sumWorkedPaidDays)} ngày
              </Box>
              {` · ${formatNumber(locale, payslip.sumWorkedHours)} giờ`}
            </Typography>

            {/* VI: Dòng trạng thái thanh toán tại phiếu (2026-12-21, chuyển lên header 2026-12-23, rút gọn
                cùng ngày rồi sửa câu chữ 2026-12-23 theo góp ý trình bày): ngay dưới khối thực
                nhận/ngày công, canh trái dưới nhan đề Payslip — đúng MỘT dòng gồm tiền tố "Trạng thái
                thanh toán:" và một trong ba dạng câu (suy ở trên từ paymentStatus/amountPaid/
                amountRemaining BE trả tại thời điểm đọc): "Đã thanh toán đủ {số}" (số tiền xanh lá đậm =
                hoàn thành), "Đã thanh toán {số xanh lá}, còn lại {số cam}" khi trả một phần, hoặc "Chưa
                thanh toán" (cam đậm — vẫn còn phải trả). KHÔNG còn tiêu đề "Thanh toán lương" riêng và
                không nút tạo chứng từ (trùng với nút Thanh toán ở khối nút phải dưới wordmark — tạo
                chứng từ đi đường đó). Phiếu chưa có dữ liệu thanh toán (paymentStatus/amountRemaining
                cùng null) thì ẩn như trước; bảng từng chứng từ đã đối soát vẫn ở tab Chứng từ liên quan.
                EN: On-payslip payment-status line (2026-12-21, moved into the header 2026-12-23, slimmed the
                same day, wording fixed 2026-12-23 per layout feedback): directly below the net-pay/days
                lines, left-aligned under the Payslip heading — exactly ONE line: the "Trạng thái thanh
                toán:" prefix plus one of three sentence forms (derived above from the BE's paymentStatus/
                amountPaid/amountRemaining): "Đã thanh toán đủ {amount}" (bold green amount = complete),
                "Đã thanh toán {green amount}, còn lại {orange amount}" when partly paid, or "Chưa thanh
                toán" (bold orange — still owing). NO separate "Thanh toán lương" heading and no
                create-payment button (duplicates the Pay button in the right-hand buttons block under the
                wordmark — payments are created through that button). Hidden when the slip carries no
                payment data (both paymentStatus and amountRemaining null); the per-payment table stays in
                the Related Documents tab. */}
            {payslip.paymentStatus == null && payslip.amountRemaining == null ? null : (
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                <Box component='span' sx={{ fontWeight: 600, color: 'text.primary' }}>{t.paymentStatusColon}</Box>{' '}
                {paymentFullyPaid ? (
                  <>
                    Đã thanh toán đủ{' '}
                    <Box component='span' sx={{ fontWeight: 700, color: 'success.main' }}>
                      {formatMoney(locale, payslip.amountPaid ?? payslip.netWage)}
                    </Box>
                  </>
                ) : paymentPartlyPaid ? (
                  <>
                    Đã thanh toán{' '}
                    <Box component='span' sx={{ fontWeight: 700, color: 'success.main' }}>
                      {formatMoney(locale, payslip.amountPaid)}
                    </Box>
                    {', còn lại '}
                    <Box component='span' sx={{ fontWeight: 700, color: 'warning.main' }}>
                      {formatMoney(locale, payslip.amountRemaining)}
                    </Box>
                  </>
                ) : paymentUnpaid ? (
                  <Box component='span' sx={{ fontWeight: 600, color: 'warning.main' }}>{t.unpaid}</Box>
                ) : (
                  payslipPaymentStatusLabel(locale, payslip.paymentStatus)
                )}
              </Typography>
            )}
            </Box>
            {/* VI: Nút vòng đời của phiếu (2026-12-22) canh phải dưới wordmark trạng thái ở
                hàng thứ hai: Xác nhận (chỉ draft), Thanh toán (chỉ validated còn phải trả — đưa thẳng
                sang form thanh toán của phiếu này ở F-21), Đưa về nháp (validated/paid
                — không từ cancel, trạng thái cuối chỉ còn Xoá), Huỷ (chỉ draft), Xoá (chỉ cancel —
                phải huỷ trước như vòng đời Bút toán) — IconButton viền divider 36px + tooltip như các
                trang chi tiết khác; hậu quả lên bút toán/thanh toán liên quan nêu rõ trong hộp xác nhận.
                Nút Đối soát ở header đã gỡ từ 2026-12-27: gắn tiền cũ xử lý tại chỗ ở khối
                "Dư có chưa phân bổ" cuối tab Chứng từ liên quan (đường trực tiếp
                /accounting/reconcile?payslipId= ở F-16 vẫn hoạt động).
                EN: Payslip lifecycle buttons (2026-12-22) right-aligned under the status wordmark on the
                second row: Validate (draft only), Pay (validated slips still owing only — straight to
                this slip's payment form on F-21), Reset to draft
                (validated/paid only — never from cancel, which is terminal with Delete only), Cancel
                (draft only), Delete (cancel only — cancel first, like the journal lifecycle)
                — 36px bordered IconButtons with tooltips like the other detail pages;
                effects on the entry/payments are spelled out in the confirmation dialog. The header
                Reconcile button was removed on 2026-12-27: re-attaching old money is handled in place
                by the "Unallocated credit" block at the end of the Related-documents tab (the direct
                /accounting/reconcile?payslipId= route on F-16 still works). */}
            {(canValidatePayslip || canPayPayslip || canComputePayslip || canResetPayslipToDraft || canCancelPayslip || canDeletePayslip) && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                {canComputePayslip && (
                  <Tooltip title={t.computePayslipParen}>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('compute')
                      }}
                      aria-label={t.computePayslip}
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-calculator' />
                    </IconButton>
                  </Tooltip>
                )}
                {canValidatePayslip && (
                  <Tooltip title={t.validatePayslip}>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('validate')
                      }}
                      aria-label={t.validatePayslip}
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-check' />
                    </IconButton>
                  </Tooltip>
                )}
                {canPayPayslip && (
                  <Tooltip title={t.payPayslip}>
                    <IconButton
                      size='small'
                      onClick={() =>
                        router.push(`${localePrefix}/accounting/customer-payments/create?payslipId=${payslipId}`)
                      }
                      aria-label={t.payPayslip}
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-cash' />
                    </IconButton>
                  </Tooltip>
                )}
                {canResetPayslipToDraft && (
                  <Tooltip title={t.resetPayslipToDraft}>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('draft')
                      }}
                      aria-label={t.resetPayslipToDraft}
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-arrow-back-up' />
                    </IconButton>
                  </Tooltip>
                )}
                {canCancelPayslip && (
                  <Tooltip title={t.cancelPayslip}>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('cancel')
                      }}
                      aria-label={t.cancelPayslip}
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-ban' />
                    </IconButton>
                  </Tooltip>
                )}
                {canDeletePayslip && (
                  <Tooltip title={t.deletePayslip}>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('delete')
                      }}
                      aria-label={t.deletePayslip}
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-trash' />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
            )}
          </Box>
        )}
      </Box>

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}

      {/* VI: Thông báo ngay đầu trang phiếu lương khi đang có dư có chưa phân bổ dùng được ở khối cuối-góc
          phải tab Chứng từ liên quan (cùng điều kiện hiện khối đó: phiếu đã xác nhận còn phải trả và có
          ứng viên) — bản sao của Alert đầu trang hoá đơn ở khối "Dư có chưa phân bổ" (trang Bút toán):
          nằm ngoài vùng cuộn/tab nên thấy ở mọi tab; phiếu đóng trọn hoặc hết ứng viên thì tự ẩn cùng
          khối. Dùng Alert info trong ứng dụng như bản hoá đơn, cách thành phần ngay bên dưới (vùng tab)
          20px.
          EN: Notice right at the top of the payslip page while unallocated credit is available in the
          block at the bottom-right of the Related-documents tab (same visibility condition as that
          block: a validated slip still owing with candidates) — a copy of the top-of-page Alert on the
          invoice page's "Unallocated credit" block: outside the scroll/tab area so every tab sees it;
          hides together with the block once the slip settles or candidates run out. An in-app info
          Alert like the invoice version, spaced 20px from the component right below it (the tab area). */}
      {canPayPayslip && payslipReconcilePayments.length > 0 && (
        <Alert severity='info' sx={{ mt: 2, mb: '20px', fontSize: '0.85rem', fontFamily: PAYSLIP_TEXT_FONT_FAMILY }}>{t.unallocatedCreditNotice}</Alert>
      )}

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần tab cuộn bên trong khung cố định; minWidth: 0 + overflowX auto để nội dung rộng cuộn ngang trong khung thay vì tràn/cắt ở mép phải).
          EN: Internal scroll area like the report-page skeleton (fixed header above, tabs scroll inside the fixed frame; minWidth: 0 + overflowX auto let wide content scroll horizontally within the frame instead of overflowing/getting clipped at the right edge). */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        {detail && (
          <>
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
              tabs={[
                { value: 'worked', label: t.workedDaysTab, icon: 'tabler-calendar-time', content: workedDaysTab },
                { value: 'lines', label: t.payrollCalcTab, icon: 'tabler-cash', content: linesTab },
                { value: 'inputs', label: t.inputsTab, icon: 'tabler-file-text', content: inputsTab },
                { value: 'related', label: t.relatedDocumentsTab, icon: 'tabler-link', content: relatedTab },
                { value: 'other', label: t.otherInfo, icon: 'tabler-info-circle', content: otherTab }
              ]}
            />
            </Box>
          </>
        )}
      </Box>

      {/* VI: Hộp xác nhận vòng đời phiếu (2026-12-22): nêu rõ hậu quả lên bút toán lương và thanh toán
          liên quan trước khi gọi BE — xoá phiếu liệt kê cả các chứng từ thanh toán sẽ bị xoá kèm (đọc
          từ relatedPayments của chi tiết bút toán đang tải ở tab Chứng từ liên quan). Lỗi BE hiện
          nguyên văn trong hộp, hộp chỉ đóng khi thao tác thành công.
          EN: Payslip lifecycle confirmation dialog (2026-12-22): spells out the effects on the payroll
          entry and related payments before calling the BE — deletion lists the payments that will be
          deleted along with it (from relatedPayments of the entry detail loaded for the related-documents
          tab). BE errors render verbatim inside the dialog; it closes only on success. */}
      <Dialog
        open={lifecycleDialog != null}
        onClose={() => !lifecycleBusy && setLifecycleDialog(null)}
        fullWidth
        maxWidth='sm'
      >
        <DialogTitle>
          {lifecycleDialog === 'compute' && 'Tính lại phiếu lương'}
          {lifecycleDialog === 'validate' && 'Xác nhận phiếu lương'}
          {lifecycleDialog === 'draft' && 'Đưa phiếu lương về nháp'}
          {lifecycleDialog === 'cancel' && 'Huỷ phiếu lương'}
          {lifecycleDialog === 'delete' && 'Xoá phiếu lương'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            {lifecycleError && <Alert severity='error'>{lifecycleError}</Alert>}
            {lifecycleDialog === 'compute' && (
              <Typography variant='body2'>
                Hệ thống tính lại ngày công và các dòng lương của phiếu nháp theo chấm công/cấu hình hiện
                tại, đồng thời sinh bút toán lương nháp mới thay bút toán cũ. Dòng nhập liệu giữ nguyên.
                Chỉ áp dụng cho phiếu nháp chưa ghi sổ bút toán và chưa đối soát với chứng từ ngoài.
              </Typography>
            )}
            {lifecycleDialog === 'validate' && (
              <Typography variant='body2'>
                Phiếu sẽ sang trạng thái validated và bút toán lương (nếu có) sẽ được ghi sổ. Xác nhận không tự
                đưa phiếu sang Đã trả — trạng thái Đã trả chỉ phát sinh khi thanh toán/đối soát (nút Thanh toán
                hoặc Đối soát trên phiếu này đưa sang trang tương ứng của phiếu, hoặc đăng ký/đối soát tay).
                Các dòng lương giữ nguyên như đã tính khi tạo phiếu (chưa tính lại).
              </Typography>
            )}
            {lifecycleDialog === 'draft' && (
              <Typography variant='body2'>
                Phiếu sẽ về trạng thái draft và bút toán lương (nếu có) sẽ về nháp. Đối soát với các chứng từ
                thanh toán lương liên quan sẽ bị gỡ — chứng từ thanh toán không bị xoá, vẫn liên kết với phiếu
                và dùng lại được khi thanh toán lại sau khi xác nhận; đối soát khấu trừ nội bộ trong bút toán
                lương giữ nguyên.
                {normalizedPayslipState === 'paid' && ' Ngày trả lương sẽ bị bỏ.'}
              </Typography>
            )}
            {lifecycleDialog === 'cancel' && (
              <Typography variant='body2'>
                Phiếu sẽ sang trạng thái cancel; bút toán lương sẽ bị huỷ và gỡ mọi đối soát. Các chứng từ
                thanh toán lương liên quan (nếu có) sẽ thành đã gỡ đối soát và xoá được ở trang Chứng từ
                thanh toán. Phiếu đã huỷ là trạng thái cuối, chỉ còn Xoá hẳn.
              </Typography>
            )}
            {lifecycleDialog === 'delete' && (
              <Typography variant='body2'>
                {`Xoá hẳn phiếu lương này cùng bút toán lương gắn kèm${(relatedMove?.relatedPayments ?? []).length > 0 ? ` và ${(relatedMove?.relatedPayments ?? []).length} chứng từ thanh toán liên quan (${(relatedMove?.relatedPayments ?? []).map(payment => payment.name ?? `#${payment.paymentId}`).join(', ')}) sẽ bị xoá kèm` : ''}. Hành động không hoàn tác được.`}
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setLifecycleDialog(null)} disabled={lifecycleBusy}>{t.cancel}</Button>
          {lifecycleDialog === 'compute' && (
            <Button
              variant='contained'
              onClick={() => void runLifecycleAction('compute')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : t.computePayslip}
            </Button>
          )}
          {lifecycleDialog === 'validate' && (
            <Button
              variant='contained'
              onClick={() => void runLifecycleAction('validate')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : t.validatePayslip}
            </Button>
          )}
          {lifecycleDialog === 'draft' && (
            <Button
              variant='contained'
              onClick={() => void runLifecycleAction('draft')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : t.resetToDraft}
            </Button>
          )}
          {lifecycleDialog === 'cancel' && (
            <Button
              variant='contained'
              color='warning'
              onClick={() => void runLifecycleAction('cancel')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : t.cancelPayslip}
            </Button>
          )}
          {lifecycleDialog === 'delete' && (
            <Button
              variant='contained'
              color='error'
              onClick={() => void runLifecycleAction('delete')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : t.deletePayslip}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhieuLuongDetail
