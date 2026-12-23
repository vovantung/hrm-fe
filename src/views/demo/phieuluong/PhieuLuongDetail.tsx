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
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label='Trạng thái phiếu lương'>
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
  //     khối header (FE chỉ gate hiển thị, BE là nguồn chốt). Thanh toán/Đối soát không qua hộp này:
  //     Thanh toán đưa thẳng sang form thanh toán của phiếu ở F-21, Đối soát đưa sang trang Đối soát
  //     đã lọc sẵn cặp dòng ứng viên (open-items?payslipId=).
  // EN: Payslip lifecycle (2026-12-22): the open confirm dialog (Validate/Reset to draft/Cancel/Delete),
  //     the in-flight flag and the BE error shown inside the dialog — which buttons appear is decided
  //     by the payslip state in the header block (the FE only gates visibility; the BE is authoritative).
  //     Pay/Reconcile skip this dialog: Pay goes straight to this slip's payment form on F-21, Reconcile
  //     to the Reconciliation screen pre-filtered to the candidate pair (open-items?payslipId=).
  const [lifecycleDialog, setLifecycleDialog] = useState<null | 'validate' | 'draft' | 'cancel' | 'delete' | 'compute'>(null)

  // VI: Phiếu validated có cặp dòng đủ điều kiện đối soát hay không (open-items?payslipId= trả cả dòng
  //     Nợ của payment cũ lẫn dòng Có phải trả của SLR) — quyết định hiện nút Đối soát ở header.
  // EN: Whether a validated slip has an eligible reconciliation pair (open-items?payslipId= returns both
  //     the old payment's debit line and the SLR payable credit line) — gates the header Reconcile button.
  const [hasReconcileCandidate, setHasReconcileCandidate] = useState(false)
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

  // VI: Kiểm tra phiếu có cặp dòng ứng viên đối soát hay không qua open-items?payslipId= (chế độ ứng viên
  //     ở BE: dòng phải trả 334* của SLR + dòng Nợ của payment cũ khớp nhất đủ điều kiện) — cả hai phía
  //     đều có dòng còn mở thì nút Đối soát ở header mới hiện. Lỗi tải thì ẩn nút (an toàn).
  // EN: Whether the slip has an eligible reconciliation pair via open-items?payslipId= (the BE candidate
  //     mode: SLR 334* payable lines + the best-matching eligible old payment's debit lines) — both sides open
  //     means the header Reconcile button shows. Load failures hide it (fail-safe).
  async function fetchHasReconcileCandidate(): Promise<boolean> {
    try {
      const res = await fetch(`${erpUrl}/api/payments/reconcile/open-items?payslipId=${payslipId}&limit=200&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return false

      const json = await res.json().catch(() => null)

      if (json?.success === false) return false

      const items = (json?.data?.items ?? []) as Array<{ debit?: number | string | null; credit?: number | string | null; amountResidual?: number | string | null }>
      const hasOpen = (item: (typeof items)[number]) => Number(item.amountResidual ?? 0) > 0

      return (
        items.some(item => hasOpen(item) && Number(item.credit ?? 0) > Number(item.debit ?? 0)) &&
        items.some(item => hasOpen(item) && Number(item.debit ?? 0) > Number(item.credit ?? 0))
      )
    } catch {
      return false
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setRelatedAttendances(null)
    setRelatedAttendancesError(false)
    setRelatedMove(null)
    setRelatedMoveError(false)
    setHasReconcileCandidate(false)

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

      const [departmentOptions, jobOptions, attendanceRows, moveDetail, reconcileCandidate] = await Promise.all([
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
        isCandidateState && Number(data?.payslip?.amountRemaining ?? 0) > 0
          ? fetchHasReconcileCandidate()
          : Promise.resolve(false)
      ])

      setHasReconcileCandidate(reconcileCandidate)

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
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    )
  }

  const payslip = detail?.payslip
  const stateMeta = payslipStateMeta(payslip?.state)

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

  // VI: Đối soát (2026-12-22): chỉ khi phiếu khớp chứng từ đủ điều kiện đối soát (open-items?payslipId=
  //     trả cả hai dòng ứng viên) — bấm nút đưa sang trang Đối soát đã gắn sẵn điều kiện lọc đó.
  // EN: Reconcile (2026-12-22): only when the slip matches an eligible document (open-items?payslipId=
  //     returns both candidate lines) — the button opens the Reconciliation screen with that filter preset.
  const canReconcilePayslip = canPayPayslip && hasReconcileCandidate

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
            <TableCell>Loại ngày công</TableCell>
            {isWorkedDayColumnVisible('code') && <TableCell>Mã</TableCell>}
            {isWorkedDayColumnVisible('numberOfDays') && <TableCell align='right'>Số ngày</TableCell>}
            {isWorkedDayColumnVisible('numberOfHours') && <TableCell align='right'>Số giờ</TableCell>}
            {isWorkedDayColumnVisible('amount') && <TableCell align='right'>Thành tiền</TableCell>}
            {isWorkedDayColumnVisible('isPaid') && <TableCell>Trả lương</TableCell>}
            {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (Loại ngày công khóa — luôn tick trong popover).
                EN: Column-picker button in the last header cell (Worked-day type locked — always ticked in the popover). */}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'workedDayType', label: 'Loại ngày công' }]}
              options={[
                { key: 'code', label: 'Mã' },
                { key: 'numberOfDays', label: 'Số ngày' },
                { key: 'numberOfHours', label: 'Số giờ' },
                { key: 'amount', label: 'Thành tiền' },
                { key: 'isPaid', label: 'Trả lương' }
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
                <TableCell align='right'>{formatNumber(day.numberOfDays)}</TableCell>
              )}
              {isWorkedDayColumnVisible('numberOfHours') && (
                <TableCell align='right'>{formatNumber(day.numberOfHours)}</TableCell>
              )}
              {isWorkedDayColumnVisible('amount') && (
                <TableCell align='right'>{formatMoney(day.amount)}</TableCell>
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
              >
                Phiếu lương này chưa có dòng ngày công.
              </TableCell>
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
            <TableCell>Mã nhập liệu</TableCell>
            {isInputColumnVisible('name') && <TableCell>Tên</TableCell>}
            {isInputColumnVisible('amount') && <TableCell align='right'>Số tiền</TableCell>}
            {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (Mã nhập liệu khóa — luôn tick trong popover).
                EN: Column-picker button in the last header cell (Input code locked — always ticked in the popover). */}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'inputCode', label: 'Mã nhập liệu' }]}
              options={[
                { key: 'name', label: 'Tên' },
                { key: 'amount', label: 'Số tiền' }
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
                <TableCell align='right'>{formatMoney(input.amount)}</TableCell>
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
              >
                Phiếu lương này không có dòng nhập liệu điều chỉnh.
              </TableCell>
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
            {isSalaryLineColumnVisible('code') && <TableCell>Mã</TableCell>}
            {isSalaryLineColumnVisible('name') && <TableCell>Tên dòng lương</TableCell>}
            {isSalaryLineColumnVisible('quantity') && <TableCell align='right'>Số lượng</TableCell>}
            {isSalaryLineColumnVisible('rate') && <TableCell align='right'>Tỷ lệ (%)</TableCell>}
            {isSalaryLineColumnVisible('amount') && <TableCell align='right'>Đơn giá/Số tiền</TableCell>}
            {isSalaryLineColumnVisible('total') && <TableCell align='right'>Thành tiền</TableCell>}
            {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (# khóa — luôn tick trong popover).
                EN: Column-picker button in the last header cell (# locked — always ticked in the popover). */}
            <ColumnVisibilityPickerCell
              lockedOptions={[{ key: 'sequence', label: '#' }]}
              options={[
                { key: 'code', label: 'Mã' },
                { key: 'name', label: 'Tên dòng lương' },
                { key: 'quantity', label: 'Số lượng' },
                { key: 'rate', label: 'Tỷ lệ (%)' },
                { key: 'amount', label: 'Đơn giá/Số tiền' },
                { key: 'total', label: 'Thành tiền' }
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
                <TableCell align='right'>{formatNumber(line.quantity)}</TableCell>
              )}
              {isSalaryLineColumnVisible('rate') && (
                <TableCell align='right'>{formatNumber(line.rate)}</TableCell>
              )}
              {isSalaryLineColumnVisible('amount') && (
                <TableCell align='right'>{formatMoney(line.amount)}</TableCell>
              )}
              {isSalaryLineColumnVisible('total') && (
                <TableCell align='right' sx={{ fontWeight: 600 }}>
                  {formatMoney(line.total)}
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
              >
                Phiếu lương này chưa có dòng tính lương.
              </TableCell>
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
      {readOnlyField('Trạng thái thanh toán', payslipPaymentStatusLabel(payslip?.paymentStatus))}
      {readOnlyField('Đã trả lương', formatMoney(payslip?.amountPaid))}
      {readOnlyField('Còn phải trả lương', formatMoney(payslip?.amountRemaining))}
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
      {readOnlyField('Tổng ngày công', formatNumber(payslip?.sumWorkedDays))}
      {readOnlyField('Tổng giờ công', formatNumber(payslip?.sumWorkedHours))}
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
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mt: 3, mb: 1, fontSize: '0.85rem' }}>
        Chấm công của phiếu lương này
      </Typography>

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
              <TableCell>Nhân viên</TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>Kỳ chấm công</TableCell>
              <TableCell align='right'>Số ca</TableCell>
              <TableCell align='right'>Tổng giờ làm việc</TableCell>
              <TableCell align='right'>Giờ thường</TableCell>
              <TableCell align='right'>Tăng ca</TableCell>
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
              <TableCell align='right'>{formatNumber(attendanceWorkedHours)}</TableCell>
              <TableCell align='right'>{formatNumber(attendanceNormalHours)}</TableCell>
              <TableCell align='right'>{formatNumber(attendanceOvertimeHours)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )}

      {/* VI: Tiêu đề khối bút toán theo cùng mẫu subtitle2 của các bảng liên quan ở tab Thông tin chung trang INV.
          EN: Journal-entry block heading follows the same subtitle2 pattern as the INV General-tab related tables. */}
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mt: 4, mb: 1, fontSize: '0.85rem' }}>
        Bút toán liên quan
      </Typography>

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
                <TableCell>Số bút toán</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>Ngày bút toán</TableCell>
                <TableCell>Sổ nhật ký</TableCell>
                <TableCell>Nguồn gốc</TableCell>
                <TableCell align='right'>Tổng tiền</TableCell>
                <TableCell align='center'>Trạng thái</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow
                hover
                title='Mở chi tiết bút toán lương này'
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
                <TableCell align='right'>{formatMoney(relatedMove?.amountTotal)}</TableCell>
                <TableCell align='center'>{relatedMove?.state ?? '—'}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </>
      )}

      {/* VI: Khối chứng từ thanh toán lương (2026-12-21): trạng thái thanh toán hiển thị TẠI PHIẾU LƯƠNG —
          dòng tổng hợp đã trả/còn phải trả từ paymentStatus/amountPaid/amountRemaining BE suy tại thời
          điểm đọc, kèm lối tạo chứng từ thanh toán lương mới (mở F-21 chọn sẵn phiếu này) khi còn phải
          trả; bảng dưới liệt kê từng chứng từ đã đối soát dòng phải trả của bút toán lương
          (relatedPayments của chi tiết bút toán), bấm dòng mở chi tiết Chứng từ thanh toán. Trả lương
          nhiều lần một phần đều hiện ở đây; trả trọn thì phiếu sang paid và nút tạo mới ẩn đi.
          EN: Payroll payments block (2026-12-21): the payment status lives ON THE PAYSLIP — a summary line
          (paid/still-payable from the BE-derived paymentStatus/amountPaid/amountRemaining) with a shortcut
          to create a new payroll payment (opens F-21 pre-selecting this payslip) while anything is still
          payable; the table below lists each payment reconciled against the payroll entry's payable line
          (relatedPayments of the entry detail), row clicks open the payment detail. Repeated partial salary
          payments all show here; once settled the payslip flips to paid and the create shortcut hides. */}
      {payslip?.paymentStatus == null && payslip?.amountRemaining == null ? null : (
        <Box sx={{ mt: 4 }}>
          <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 1, fontSize: '0.85rem' }}>
            Thanh toán lương
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Typography variant='body2'>
              {`Trạng thái thanh toán: ${payslipPaymentStatusLabel(payslip?.paymentStatus)}`}
              {payslip?.amountPaid != null && ` · Đã trả ${formatMoney(payslip.amountPaid)}`}
              {payslip?.amountRemaining != null && ` · Còn phải trả ${formatMoney(payslip.amountRemaining)}`}
            </Typography>
            {Number(payslip?.amountRemaining ?? 0) > 0 && payslip?.id != null && (
              <Button
                size='small'
                variant='outlined'
                onClick={() =>
                  router.push(`${localePrefix}/accounting/customer-payments/create?payslipId=${payslip.id}`)
                }
              >
                Tạo chứng từ thanh toán lương
              </Button>
            )}
          </Box>
        </Box>
      )}

      {payslip?.moveId != null && (
        <Box sx={{ mt: 4 }}>
          <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 1, fontSize: '0.85rem' }}>
            Chứng từ thanh toán lương
          </Typography>
          {(relatedMove?.relatedPayments ?? []).length === 0 ? (
            <Typography variant='body2' sx={{ color: 'text.secondary' }}>
              Chưa có chứng từ thanh toán lương nào đã đối soát với phiếu này.
            </Typography>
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
                  <TableCell>Số chứng từ</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>Ngày thanh toán</TableCell>
                  <TableCell>Sổ nhật ký</TableCell>
                  <TableCell align='right'>Số tiền</TableCell>
                  <TableCell align='right'>Đã đối soát với phiếu này</TableCell>
                  <TableCell align='center'>Trạng thái</TableCell>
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
                    <TableCell align='right'>{formatMoney(payment.amount)}</TableCell>
                    <TableCell align='right'>{formatMoney(payment.reconciledAmount)}</TableCell>
                    <TableCell align='center'>{payment.state ?? '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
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
          ghim ở góc phải trên cùng, đúng một vị trí với trang danh sách. Khối thực nhận/ngày công và dòng mô tả
          nằm ở dòng thứ hai ngay dưới hàng này.
          EN: Top row: back button before the heading on the left (both fully in one row), status wordmark
          right-aligned on the same row. Top-aligned (flex-start) like the journal page so the history-panel
          toggle stays pinned to the top-right corner, in exactly the same spot as on the list page. Net-pay/days
          block and description line are on the second row below. */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Tooltip title='Quay lại danh sách'>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label='Quay lại danh sách'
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
              <Typography variant='h5' sx={{ fontWeight: 600 }}>
                {payslip?.employeeName ?? 'Phiếu lương'}
                {payslip?.id != null ? ` #${payslip.id}` : ''}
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

      {/* VI: Dòng thứ hai ngay dưới hàng trên cùng (khoảng cách 8px): dòng mô tả ("Payslip ... · Kỳ ...") nằm
          trên dòng riêng ngay dưới nút Quay lại ở mép trái (ngoài khối nhan đề nên nhan đề + nút quay lại
          trọn trong dòng trên); khối thực nhận/ngày công nằm ngay dưới wordmark canh phải, nội dung vẫn canh trái.
          EN: Second row right below the top row (8px gap): the description line ("Payslip ... · Kỳ ...") is
          on its own row directly under the back button at the left edge (outside the heading block, so
          heading + back button fill the top row alone); net-pay/days block sits right below the
          right-aligned wordmark, content still left-aligned. */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap', mt: 2 }}>
        {payslip && (
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {payslip.name ?? ''} · Kỳ {formatDate(payslip.dateFrom)} → {formatDate(payslip.dateTo)}
          </Typography>
        )}
        {payslip && (
          <Box sx={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'flex-start' }}>
            {/* VI: Nút vòng đời của phiếu (2026-12-22) đứng trước khối thực nhận/ngày công ở
                hàng thứ hai: Xác nhận (chỉ draft), Thanh toán (chỉ validated còn phải trả — đưa thẳng
                sang form thanh toán của phiếu này ở F-21), Đối soát (chỉ khi có cặp dòng ứng viên đủ
                điều kiện — đưa sang trang Đối soát đã lọc sẵn hai dòng đó), Đưa về nháp (validated/paid
                — không từ cancel, trạng thái cuối chỉ còn Xoá), Huỷ (chỉ draft), Xoá (chỉ cancel —
                phải huỷ trước như vòng đời Bút toán) — IconButton viền divider 36px + tooltip như các
                trang chi tiết khác; hậu quả lên bút toán/thanh toán liên quan nêu rõ trong hộp xác nhận.
                EN: Payslip lifecycle buttons (2026-12-22) ahead of the net/days block on the
                second row: Validate (draft only), Pay (validated slips still owing only — straight to
                this slip's payment form on F-21), Reconcile (only with an eligible candidate pair —
                opens the Reconciliation screen pre-filtered to those two lines), Reset to draft
                (validated/paid only — never from cancel, which is terminal with Delete only), Cancel
                (draft only), Delete (cancel only — cancel first, like the journal lifecycle)
                — 36px bordered IconButtons with tooltips like the other detail pages;
                effects on the entry/payments are spelled out in the confirmation dialog. */}
            {(canValidatePayslip || canPayPayslip || canReconcilePayslip || canComputePayslip || canResetPayslipToDraft || canCancelPayslip || canDeletePayslip) && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                {canComputePayslip && (
                  <Tooltip title='Tính lại phiếu lương (Compute)'>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('compute')
                      }}
                      aria-label='Tính lại phiếu lương'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-calculator' />
                    </IconButton>
                  </Tooltip>
                )}
                {canValidatePayslip && (
                  <Tooltip title='Xác nhận phiếu lương'>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('validate')
                      }}
                      aria-label='Xác nhận phiếu lương'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-check' />
                    </IconButton>
                  </Tooltip>
                )}
                {canPayPayslip && (
                  <Tooltip title='Thanh toán phiếu lương'>
                    <IconButton
                      size='small'
                      onClick={() =>
                        router.push(`${localePrefix}/accounting/customer-payments/create?payslipId=${payslipId}`)
                      }
                      aria-label='Thanh toán phiếu lương'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-cash' />
                    </IconButton>
                  </Tooltip>
                )}
                {canReconcilePayslip && (
                  <Tooltip title='Đối soát phiếu lương'>
                    <IconButton
                      size='small'
                      onClick={() =>
                        router.push(`${localePrefix}/accounting/reconcile?payslipId=${payslipId}`)
                      }
                      aria-label='Đối soát phiếu lương'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-link' />
                    </IconButton>
                  </Tooltip>
                )}
                {canResetPayslipToDraft && (
                  <Tooltip title='Đưa phiếu lương về nháp'>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('draft')
                      }}
                      aria-label='Đưa phiếu lương về nháp'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-arrow-back-up' />
                    </IconButton>
                  </Tooltip>
                )}
                {canCancelPayslip && (
                  <Tooltip title='Huỷ phiếu lương'>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('cancel')
                      }}
                      aria-label='Huỷ phiếu lương'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-ban' />
                    </IconButton>
                  </Tooltip>
                )}
                {canDeletePayslip && (
                  <Tooltip title='Xoá phiếu lương'>
                    <IconButton
                      size='small'
                      onClick={() => {
                        setLifecycleError('')
                        setLifecycleDialog('delete')
                      }}
                      aria-label='Xoá phiếu lương'
                      sx={{ border: 1, borderColor: 'divider', width: 36, height: 36 }}
                    >
                      <i className='tabler-trash' />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
            )}
            <Box>
              <Typography variant='h4' sx={{ fontWeight: 700 }}>
                {formatMoney(payslip.netWage)}
              </Typography>
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                Thực nhận (Net Salary)
              </Typography>
            </Box>
            <Box>
              <Typography variant='h6' sx={{ fontWeight: 600 }}>
                {formatNumber(payslip.sumWorkedPaidDays)} ngày
              </Typography>
              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                Ngày công trả lương · {formatNumber(payslip.sumWorkedHours)} giờ
              </Typography>
            </Box>
          </Box>
        )}
      </Box>

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần tab cuộn bên trong khung cố định; minWidth: 0 + overflowX auto để nội dung rộng cuộn ngang trong khung thay vì tràn/cắt ở mép phải).
          EN: Internal scroll area like the report-page skeleton (fixed header above, tabs scroll inside the fixed frame; minWidth: 0 + overflowX auto let wide content scroll horizontally within the frame instead of overflowing/getting clipped at the right edge). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        {detail && (
          <>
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
              tabs={[
                { value: 'worked', label: 'Ngày công', icon: 'tabler-calendar-time', content: workedDaysTab },
                { value: 'lines', label: 'Tính lương', icon: 'tabler-cash', content: linesTab },
                { value: 'inputs', label: 'Nhập liệu', icon: 'tabler-file-text', content: inputsTab },
                { value: 'related', label: 'Chứng từ liên quan', icon: 'tabler-link', content: relatedTab },
                { value: 'other', label: 'Thông tin khác', icon: 'tabler-info-circle', content: otherTab }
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
          <Button variant='outlined' onClick={() => setLifecycleDialog(null)} disabled={lifecycleBusy}>
            Huỷ
          </Button>
          {lifecycleDialog === 'compute' && (
            <Button
              variant='contained'
              onClick={() => void runLifecycleAction('compute')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : 'Tính lại phiếu lương'}
            </Button>
          )}
          {lifecycleDialog === 'validate' && (
            <Button
              variant='contained'
              onClick={() => void runLifecycleAction('validate')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : 'Xác nhận phiếu lương'}
            </Button>
          )}
          {lifecycleDialog === 'draft' && (
            <Button
              variant='contained'
              onClick={() => void runLifecycleAction('draft')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : 'Đưa về nháp'}
            </Button>
          )}
          {lifecycleDialog === 'cancel' && (
            <Button
              variant='contained'
              color='warning'
              onClick={() => void runLifecycleAction('cancel')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : 'Huỷ phiếu lương'}
            </Button>
          )}
          {lifecycleDialog === 'delete' && (
            <Button
              variant='contained'
              color='error'
              onClick={() => void runLifecycleAction('delete')}
              disabled={lifecycleBusy}
            >
              {lifecycleBusy ? 'Đang xử lý…' : 'Xoá phiếu lương'}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhieuLuongDetail
