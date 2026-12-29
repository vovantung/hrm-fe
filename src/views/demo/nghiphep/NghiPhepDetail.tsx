'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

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
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'
import { format, isValid, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

// Form logic dùng lại từ hộp thoại ngày của lưới Tổng quan ngày nghỉ (LeaveDayDialog): các lựa chọn
// thời lượng theo request_unit, wordmark trạng thái và hợp đồng payload tạo/sửa đơn nghỉ.
// Form logic reused from the overview grid's day dialog (LeaveDayDialog): duration choices by
// request_unit, the state wordmark and the leave create/edit payload contract.
import { LeaveStateWordmark, defaultModeFor, durationOptionsFor, type DurationModeType } from './LeaveDayDialog'
import {
  fetchAllMasterDataRows,
  filterLeaveTypes,
  formatLeaveDays,
  formatLeaveHours,
  leaveStateLabel,
  pickDefaultLeaveWetId,
  validationTypeLabel,
  type DepartmentRowType,
  type EmployeeRowType,
  type TimeOffRecordType,
  type WorkEntryTypeRowType
} from './timeOffUtils'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// VI: Suy chế độ thời lượng trên form từ bản ghi đã lưu, đúng cách BE lưu request_duration sang từ
//     vựng Odoo ('specific' cho loại giờ; nửa ngày suy từ cặp period như resolveLeaveDuration).
// EN: Derive the form's duration mode from a stored record, matching how the BE stores
//     request_duration in Odoo vocabulary ('specific' for hour types; halves from the period pair).
function modeFromRecord(record: TimeOffRecordType): DurationModeType {
  const duration = (record.requestDuration ?? '').trim().toLowerCase()

  if (duration === 'specific' || duration === 'hour') return 'specific'

  const fromDate = (record.requestDateFrom ?? '').slice(0, 10)
  const toDate = (record.requestDateTo ?? '').slice(0, 10)
  const fromPeriod = (record.requestDateFromPeriod ?? '').trim().toLowerCase()
  const toPeriod = (record.requestDateToPeriod ?? '').trim().toLowerCase()

  if (fromDate && fromDate === toDate && fromPeriod && fromPeriod === toPeriod && (fromPeriod === 'am' || fromPeriod === 'pm')) {
    return fromPeriod as DurationModeType
  }

  return 'full'
}

function todayIsoLocal(): string {
  const now = new Date()

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// VI: Trang chi tiết (duyệt/xem/sửa) và tạo mới đơn nghỉ — một form dùng chung theo sườn trang chi
//     tiết Nhân viên (header quay lại 32px + Lưu 36px + nút panel lịch sử cuối cụm, lưới form
//     1→2→3→4→5 cột), với các nút hành động trạng thái theo máy trạng thái Odoo trên form manager
//     (Phê duyệt/Xác thực qua action_approve, Back to Approval, Từ chối, Hủy) và Xóa khi chưa duyệt.
// EN: Leave detail (view/edit/approve) and creation — one shared form on the employee-detail
//     skeleton (32px back + 36px Save + history-panel toggle last in the header cluster, 1→2→3→4→5
//     column form grid), with state action buttons per the Odoo manager-form state machine
//     (Approve/Validate via action_approve, Back to Approval, Refuse, Cancel) and Delete pre-validation.
const NghiPhepDetail = ({ leaveId }: { leaveId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !leaveId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<TimeOffRecordType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [employees, setEmployees] = useState<EmployeeRowType[]>([])
  const [workEntryTypes, setWorkEntryTypes] = useState<WorkEntryTypeRowType[]>([])
  const [departments, setDepartments] = useState<DepartmentRowType[]>([])

  const [formEmployeeId, setFormEmployeeId] = useState<number | ''>('')
  const [formWetId, setFormWetId] = useState<number | ''>('')
  const [formName, setFormName] = useState('')
  const [formFrom, setFormFrom] = useState('')
  const [formTo, setFormTo] = useState('')
  const [formMode, setFormMode] = useState<DurationModeType>('full')
  const [formHours, setFormHours] = useState('')
  const [balanceText, setBalanceText] = useState('')

  const [actionBusy, setActionBusy] = useState<string | null>(null)
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)

  const leaveTypes = useMemo(() => filterLeaveTypes(workEntryTypes), [workEntryTypes])

  const selectedWet = useMemo(
    () => workEntryTypes.find(wet => wet.id === formWetId),
    [workEntryTypes, formWetId]
  )

  // VI: Loại nghỉ của bản ghi cũ có thể không còn trong danh mục đã lọc — bổ sung chính loại đó vào
  //     select (như fallback loại legacy của TaiKhoanDetail) để form không làm mất dữ liệu khi lưu.
  // EN: A stored record's type may no longer be in the filtered catalog — add that very type to the
  //     select (like TaiKhoanDetail's legacy fallback) so saving never loses it.
  const wetOptions = useMemo(() => {
    if (record && !leaveTypes.some(wet => wet.id === record.workEntryTypeId)) {
      return [
        ...leaveTypes,
        { id: record.workEntryTypeId, name: record.workEntryTypeName ?? undefined, code: record.workEntryTypeCode ?? undefined }
      ]
    }

    return leaveTypes
  }, [leaveTypes, record])

  const stateKey = (record?.state ?? '').trim().toLowerCase()

  // VI: Sửa được khi tạo mới hoặc đơn đang chờ duyệt/đã huỷ (BE chỉ chặn validate/refuse); form Odoo
  //     khoá sửa từ validate1 nhưng BE cho sửa cả validate1/cancel — trang này theo BE cho cancel,
  //     còn validate1 hiện chỉ-đọc như form Odoo (ghi chú ở mục 10 đặc tả F-25).
  // EN: Editable when creating or while confirm/cancelled (the BE only blocks validate/refuse);
  //     Odoo locks editing from validate1 on, while the BE also allows validate1 — this page follows
  //     the BE for cancel but keeps validate1 read-only like the Odoo form (see spec F-25 §10).
  const editable = isCreate || stateKey === 'confirm' || stateKey === 'cancel'
  const formDisabled = saving || !editable || actionBusy !== null

  const syncFormFromRecord = (rec: TimeOffRecordType) => {
    setRecord(rec)
    setFormEmployeeId(rec.employeeId ?? '')
    setFormWetId(rec.workEntryTypeId ?? '')
    setFormName(rec.name ?? '')
    setFormFrom((rec.requestDateFrom ?? '').slice(0, 10))
    setFormTo((rec.requestDateTo ?? '').slice(0, 10))
    setFormMode(modeFromRecord(rec))
    setFormHours(modeFromRecord(rec) === 'specific' ? String(rec.numberOfHours ?? '') : '')
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const [employeeRows, wetRows, departmentRows] = await Promise.all([
        fetchAllMasterDataRows<EmployeeRowType>(erpUrl, 'employees', { active: 'true' }).catch(() => [] as EmployeeRowType[]),
        fetchAllMasterDataRows<WorkEntryTypeRowType>(erpUrl, 'work-entry-types').catch(() => [] as WorkEntryTypeRowType[]),
        fetchAllMasterDataRows<DepartmentRowType>(erpUrl, 'departments').catch(() => [] as DepartmentRowType[])
      ])

      setEmployees(employeeRows)
      setWorkEntryTypes(wetRows)
      setDepartments(departmentRows)

      if (isCreate) {
        const defaultWetId = pickDefaultLeaveWetId(filterLeaveTypes(wetRows))
        const defaultWet = wetRows.find(wet => wet.id === defaultWetId)
        const today = todayIsoLocal()

        setFormWetId(defaultWetId)
        setFormMode(defaultModeFor(defaultWet))
        setFormFrom(today)
        setFormTo(today)

        return
      }

      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/${leaveId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      syncFormFromRecord((json?.data ?? json) as TimeOffRecordType)
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaveId])

  // VI: Số dư còn lại của loại yêu cầu cấp phát qua GET /balances (như LeaveDayDialog): chỉ hiển thị
  //     khi đọc được, lỗi thì ẩn dòng số dư thay vì chặn form.
  // EN: Remaining balance for allocation-required types via GET /balances (like LeaveDayDialog):
  //     shown only when readable; failures hide the line instead of blocking the form.
  useEffect(() => {
    let cancelled = false

    const loadBalance = async () => {
      if (!formEmployeeId || !selectedWet?.requires_allocation || !formWetId || !formFrom) {
        setBalanceText('')

        return
      }

      try {
        const query = new URLSearchParams({
          employeeId: String(formEmployeeId),
          workEntryTypeId: String(formWetId),
          asOfDate: formFrom
        })

        const res = await fetch(`${erpUrl}/hrm/hr/time-offs/balances?${query.toString()}`)

        if (!res.ok) throw new Error(`HTTP ${res.status}`)

        const json = await res.json().catch(() => null)
        const data = json?.data ?? json

        if (!cancelled && data) {
          setBalanceText(
            t.leaveBalanceSummary(selectedWet.name ?? selectedWet.code ?? '', formatLeaveDays(locale, data.remainingDays), formatLeaveDays(locale, data.allocatedDays), formatLeaveDays(locale, data.takenDays))
          )
        }
      } catch {
        if (!cancelled) setBalanceText('')
      }
    }

    void loadBalance()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formEmployeeId, formWetId, formFrom, erpUrl])

  const handleWetChange = (nextWetId: number | '') => {
    setFormWetId(nextWetId)
    setFormMode(defaultModeFor(workEntryTypes.find(wet => wet.id === nextWetId)))
  }

  async function handleSave() {
    if (!editable) return

    const wetId = typeof formWetId === 'number' ? formWetId : null

    if (!formEmployeeId) {
      setSuccess('')
      setError(t.employeeNotSelectedError)

      return
    }

    if (!wetId) {
      setSuccess('')
      setError(t.leaveTypeNotSelectedError)

      return
    }

    if (!formFrom || !formTo) {
      setSuccess('')
      setError(t.leaveDateRangeNotSelectedError)

      return
    }

    if (formTo < formFrom) {
      setSuccess('')
      setError(t.leaveEndDateAfterStartError)

      return
    }

    if ((formMode === 'am' || formMode === 'pm') && formFrom !== formTo) {
      setSuccess('')
      setError(t.morningAfternoonSingleDayError)

      return
    }

    if (formMode === 'specific' && !(Number(formHours) > 0)) {
      setSuccess('')
      setError(t.leaveHoursPositiveError)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload hợp đồng dùng chung với LeaveDayDialog: buổi sáng/chiều suy cặp period am/pm,
    //     đơn vị giờ gửi numberOfHours; BE tự tính số giờ/số ngày theo lịch nhân viên.
    // EN: Shared payload contract with LeaveDayDialog: am/pm modes derive the period pair, hour
    //     unit sends numberOfHours; the BE computes hours/days from the employee calendar.
    const payload = {
      employeeId: formEmployeeId,
      workEntryTypeId: wetId,
      name: formName.trim() || undefined,
      requestDateFrom: formFrom,
      requestDateTo: formTo,
      requestDateFromPeriod: formMode === 'pm' ? 'pm' : 'am',
      requestDateToPeriod: formMode === 'am' ? 'am' : 'pm',
      requestDuration: formMode === 'specific' ? 'hour' : formMode === 'full' ? 'day' : 'half_day',
      numberOfHours: formMode === 'specific' ? Number(formHours) : undefined
    }

    try {
      const res = await fetch(isCreate ? `${erpUrl}/hrm/hr/time-offs` : `${erpUrl}/hrm/hr/time-offs/${record?.id}`, {
        method: isCreate ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const saved = (json?.data ?? json) as TimeOffRecordType

      if (isCreate) {
        if (saved?.id != null) {
          router.push(pathname.replace(/\/create$/, `/${saved.id}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        // VI: BE dựng lại đơn đã sửa về confirm nên đồng bộ form từ DTO vừa lưu thay vì giữ trạng thái cũ.
        // EN: The BE rebuilds edited leaves at confirm, so resync the form from the saved DTO.
        if (saved?.id != null) syncFormFromRecord(saved)
        setSuccess(t.leaveRequestSavedPendingMessage)
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveLeaveFailed2)
    } finally {
      setSaving(false)
    }
  }

  type LeaveActionType = 'approve' | 'refuse' | 'cancel' | 'back-to-approval'

  async function runAction(action: LeaveActionType) {
    if (!record) return

    setActionBusy(action)
    setError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/${record.id}/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const updated = (json?.data ?? json) as TimeOffRecordType

      if (updated?.id != null) syncFormFromRecord(updated)

      setSuccess(
        action === 'approve'
          ? t.leaveRequestApprovedMessage
          : action === 'refuse'
            ? t.leaveRequestRejectedMessage
            : action === 'cancel'
              ? t.leaveRequestCancelledMessage
              : t.leaveRequestReturnedToPendingMessage
      )
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.operationFailed)
    } finally {
      setActionBusy(null)
    }
  }

  async function handleDelete() {
    if (!record) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/${record.id}`, { method: 'DELETE' })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      router.push(pathname.replace(/\/[^/]+$/, ''))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteLeaveFailed)
      setDeleteOpen(false)
    } finally {
      setDeleting(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createLeave : t.saveChangesLabel

  const canApprove = !isCreate && (stateKey === 'confirm' || stateKey === 'validate1')

  const approveLabel =
    stateKey === 'confirm' && (record?.validationType ?? '').trim().toLowerCase() === 'both' ? t.approvedStep1 : t.approveLabel

  const canRefuse = !isCreate && (stateKey === 'confirm' || stateKey === 'validate1')
  const canCancel = !isCreate && (stateKey === 'confirm' || stateKey === 'validate1' || stateKey === 'validate')
  const canBack = !isCreate && (stateKey === 'validate1' || stateKey === 'validate' || stateKey === 'refuse')
  const canDelete = !isCreate && stateKey !== 'validate'

  const chipColor =
    stateKey === 'validate'
      ? 'success'
      : stateKey === 'confirm' || stateKey === 'validate1'
        ? 'warning'
        : stateKey === 'refuse'
          ? 'error'
          : 'default'

  const selectedEmployee = employees.find(employee => employee.id === formEmployeeId)

  const departmentDisplayName = isCreate
    ? selectedEmployee?.department_id != null
      ? (departments.find(department => department.id === selectedEmployee.department_id)?.name ?? '—')
      : '—'
    : (record?.departmentName ?? '—')

  const supportDocumentExpected =
    Boolean(selectedWet?.support_document) && (isCreate || stateKey === 'confirm' || stateKey === 'validate1')

  const actionButtonSx = { border: 1, borderColor: 'divider', width: 32, height: 32, p: 0 }

  const renderActionButton = (icon: string, label: string, onClick: () => void, busyKey: string) => (
    <Tooltip title={label}>
      <span>
        <IconButton
          onClick={onClick}
          disabled={actionBusy !== null || saving}
          aria-label={label}
          sx={actionButtonSx}
        >
          {actionBusy === busyKey ? <CircularProgress size={20} color='inherit' /> : <i className={icon} />}
        </IconButton>
      </span>
    </Tooltip>
  )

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
        minWidth: 0,
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* VI: Hàng tiêu đề căn trên (flex-start) như trang Bút toán: cụm phải dạng cột — hàng trên là wordmark
          trạng thái + nút toggle panel lịch sử, hàng dưới là các nút hành động/Lưu — để nút toggle luôn ghim ở
          góc phải trên cùng, đứng đúng một vị trí với trang danh sách khi chuyển qua lại.
          EN: Top-aligned heading row (flex-start) like the journal page: the right side is a column — wordmark +
          history-panel toggle on top, action/Save buttons below — pinning the toggle to the top-right corner in
          exactly the same spot as on the list page. */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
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
            {isCreate
              ? t.createNewLeaveDayLabel
              : `${t.leaveDetailsTitle}${record?.employeeName ? ` — ${record.employeeName}` : ''}${record?.id ? ` #${record.id}` : ''}`}
          </Typography>
          {record && (
            <Chip size='small' label={leaveStateLabel(locale, record.state)} color={chipColor} variant='outlined' />
          )}
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record && <LeaveStateWordmark leave={record} />}
            {/* VI: Nút bật/tắt panel lịch sử đặt ở góc phải trên cùng, cùng hàng wordmark với tiêu đề trang (như
                trang Bút toán) — luôn đứng đúng một vị trí ở cả danh sách lẫn chi tiết/tạo mới.
                EN: History-panel toggle at the top-right, on the wordmark row with the page title (like the journal
                page) — always in exactly the same spot on list and detail/create pages. */}
            <UserHistoryToggleButton />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {canApprove && renderActionButton('tabler-check', approveLabel, () => void runAction('approve'), 'approve')}
            {canRefuse && renderActionButton('tabler-x', t.reject, () => void runAction('refuse'), 'refuse')}
            {canCancel && renderActionButton('tabler-ban', t.cancelRequestLabel, () => void runAction('cancel'), 'cancel')}
            {canBack &&
              renderActionButton('tabler-arrow-back-up', t.sendForApproval, () => void runAction('back-to-approval'), 'back-to-approval')}
            {canDelete &&
              renderActionButton('tabler-trash', t.deleteLeaveTitle2, () => setDeleteOpen(true), 'delete')}
            {editable && (
              <Tooltip title={saveLabel}>
                <span>
                  <IconButton
                    onClick={handleSave}
                    disabled={saving || actionBusy !== null}
                    aria-label={saveLabel}
                    sx={{ border: 1, borderColor: 'divider', width: 32, height: 32, p: 0 }}
                  >
                    {saving ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-device-floppy' />}
                  </IconButton>
                </span>
              </Tooltip>
            )}
          </Box>
        </Box>
      </Box>

      {!isCreate && !editable && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          {t.leaveEditOnlyPendingNote}
        </Typography>
      )}

      {supportDocumentExpected && (
        <Alert severity='warning' sx={{ mt: 3 }}>{t.leaveDocRequiredNotice}</Alert>
      )}

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity='success' sx={{ mt: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        <Box sx={{ mt: 4 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel required>{t.employee}</InputLabel>
                <Select
                  label={t.employee}
                  value={formEmployeeId === '' ? '' : String(formEmployeeId)}
                  onChange={event => setFormEmployeeId(event.target.value === '' ? '' : Number(event.target.value))}
                  disabled={formDisabled}
                >
                  <MenuItem value=''>
                    <em>{t.selectEmployeeOption}</em>
                  </MenuItem>
                  {employees.map(employee => (
                    <MenuItem key={employee.id} value={String(employee.id)}>
                      {employee.name ?? t.employeeById(employee.id)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel required>{t.leaveType}</InputLabel>
                <Select
                  label={t.leaveType}
                  value={formWetId === '' ? '' : String(formWetId)}
                  onChange={event => handleWetChange(event.target.value === '' ? '' : Number(event.target.value))}
                  disabled={formDisabled}
                >
                  <MenuItem value=''>
                    <em>{t.selectLeaveTypeOption}</em>
                  </MenuItem>
                  {wetOptions.map(wet => (
                    <MenuItem key={wet.id} value={String(wet.id)}>
                      {wet.name ?? t.leaveTypeWetLabel(wet.id)}
                      {wet.code ? ` (${wet.code})` : ''}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                disabled
                label={t.department}
                value={departmentDisplayName}
                InputProps={{ readOnly: true }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
              <TextField
                fullWidth
                size='small'
                label={t.description}
                placeholder={t.noDescriptionLabel}
                value={formName}
                onChange={event => setFormName(event.target.value)}
                disabled={formDisabled}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                disabled
                label={t.approvalTypeLabel}
                value={
                  isCreate
                    ? validationTypeLabel(locale, selectedWet?.leave_validation_type)
                    : validationTypeLabel(locale, record?.validationType)
                }
                InputProps={{ readOnly: true }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.fromDate}
                format='yyyy-MM-dd'
                value={formFrom ? parseISO(formFrom) : null}
                onChange={value => {
                  setFormFrom(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
                }}
                disabled={formDisabled}
                slotProps={{ textField: { size: 'small', fullWidth: true, required: true } }}
              />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.toDate}
                format='yyyy-MM-dd'
                value={formTo ? parseISO(formTo) : null}
                onChange={value => {
                  setFormTo(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
                }}
                disabled={formDisabled}
                slotProps={{ textField: { size: 'small', fullWidth: true, required: true } }}
              />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel required>{t.duration}</InputLabel>
                <Select
                  label={t.duration}
                  value={formMode}
                  onChange={event => setFormMode(event.target.value as DurationModeType)}
                  disabled={formDisabled || !formWetId}
                >
                  {durationOptionsFor(t, selectedWet).map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            {formMode === 'specific' && (
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField
                  fullWidth
                  size='small'
                  required
                  type='number'
                  label={t.leaveHoursLabel}
                  value={formHours}
                  onChange={event => setFormHours(event.target.value)}
                  disabled={formDisabled}
                  inputProps={{ min: 0, step: 'any' }}
                />
              </Grid>
            )}
            {balanceText && (
              <Grid item xs={12}>
                <Alert severity='info'>{balanceText}</Alert>
              </Grid>
            )}
            {!isCreate && record && (
              <>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.computedDurationLabel}
                    value={t.leaveDurationDaysHoursLabel(formatLeaveDays(locale, record.numberOfDays), formatLeaveHours(locale, record.numberOfHours))}
                    InputProps={{ readOnly: true }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.firstApprover}
                    value={record.firstApproverName ?? '—'}
                    InputProps={{ readOnly: true }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.secondApprover}
                    value={record.secondApproverName ?? '—'}
                    InputProps={{ readOnly: true }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </>
            )}
          </Grid>
        </Box>
      </Box>

      <Dialog open={deleteOpen} onClose={() => !deleting && setDeleteOpen(false)}>
        <DialogTitle>{t.deleteLeaveTitle2}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteLeaveRequestPrefix}{' '}
            <strong>
              {record?.employeeName ?? `#${record?.employeeId ?? ''}`} — {t.fromWord}{' '}
              {record?.requestDateFrom ? record.requestDateFrom.slice(0, 10) : '—'}{' '}{t.toWord}{' '}
              {record?.requestDateTo ? record.requestDateTo.slice(0, 10) : '—'}
            </strong>
            ?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.approvedLeaveCannotDeleteNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDeleteOpen(false)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteLeaveTitle2}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default NghiPhepDetail
