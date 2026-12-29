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

// MUI theme helpers cho wordmark trạng thái phân bổ (cùng mẫu LeaveStateWordmark ở LeaveDayDialog).
// MUI theme helpers for the allocation state wordmark (same pattern as LeaveStateWordmark).
import { alpha, useTheme } from '@mui/material/styles'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { useUiText, useUiLocale } from '@/hooks/useUiText'
import type { UiLocale } from '@/utils/uiText'

// Util Imports (local)
import {
  allocationStateLabel,
  fetchAllMasterDataRows,
  filterAllocationTypes,
  formatAllocationQty,
  formatAllocationRemaining,
  formatLeaveDays,
  formatLeaveHours,
  validationTypeLabel,
  type AccrualPlanRowType,
  type DepartmentRowType,
  type EmployeeRowType,
  type TimeOffAllocationRecordType,
  type WorkEntryTypeRowType
} from './timeOffUtils'

function todayIsoLocal(): string {
  const now = new Date()

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// VI: Wordmark trạng thái phân bổ cao 30px như wordmark đơn nghỉ: loại duyệt hai bậc hiện 3 đoạn
//     (Chờ duyệt -> Duyệt lần hai -> Đã duyệt), còn lại 2 đoạn; từ chối hiện chip một khối.
// EN: Allocation state wordmark, 30px tall like the leave wordmark: two-step types show 3 segments
//     (Pending -> Second approval -> Approved), others 2; refused shows a single chip.
const AllocationStateWordmark = ({ allocation }: { allocation: TimeOffAllocationRecordType }) => {
  const t = useUiText()
  const theme = useTheme()
  const isLight = theme.palette.mode === 'light'
  const stateKey = (allocation.state ?? '').trim().toLowerCase()
  const both = (allocation.validationType ?? '').trim().toLowerCase() === 'both' || stateKey === 'validate1'

  if (stateKey === 'refuse') {
    return (
      <Box
        role='status'
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          height: 30,
          px: 2,
          borderRadius: '3px',
          border: 1,
          borderColor: 'error.main',
          color: 'error.main',
          fontSize: '0.85rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}
      >{t.refused}</Box>
    )
  }

  const steps = both
    ? [
        { key: 'confirm', label: t.pendingApproval },
        { key: 'validate1', label: t.approvedStep2 },
        { key: 'validate', label: t.approved }
      ]
    : [
        { key: 'confirm', label: t.pendingApproval },
        { key: 'validate', label: t.approved }
      ]

  const activeIndex = Math.max(
    0,
    steps.findIndex(step => step.key === stateKey)
  )

  const clipPaths =
    steps.length === 3
      ? [
          'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
          'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
          'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 8px 50%)'
        ]
      : [
          'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
          'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)'
        ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none', flexShrink: 0 }} role='status' aria-label={t.allocationStatusLabel}>
      {steps.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = index < activeIndex

        return (
          <Box
            key={step.key}
            aria-current={isActive ? 'true' : undefined}
            sx={{
              ml: index === 0 ? 0 : '-6px',
              minWidth: { xs: 92, sm: 104 },
              height: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
              px: 2,
              pl: index === 0 ? 2 : 3.5,
              clipPath: clipPaths[index],
              fontSize: '0.85rem',
              fontWeight: isActive ? 600 : 500,
              color: isActive ? (isLight ? theme.palette.primary.main : theme.palette.primary.light) : isPast ? 'text.primary' : 'text.secondary',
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

// VI: Hiển thị một số lượng ĐÃ LƯU THEO NGÀY (max_leaves/leaves_taken phía BE) theo đơn vị của phân bổ:
//     loại giờ quy đổi theo tỉ lệ giờ/ngày của chính phân bổ, loại ngày hiện thẳng số ngày.
// EN: Display a quantity STORED IN DAYS (BE max_leaves/leaves_taken) in the allocation's unit: hour
//     types convert via the allocation's own hours/days ratio, day types show days directly.
function formatStoredDaysQty(
  t: ReturnType<typeof useUiText>,
  locale: UiLocale,
  record: TimeOffAllocationRecordType,
  daysValue?: number | string | null
): string {
  if ((record.typeRequestUnit ?? '').trim().toLowerCase() === 'hour') {
    const grantDays = Number(record.numberOfDays)
    const grantHours = Number(record.numberOfHours)
    const days = Number(daysValue)

    if (Number.isFinite(days) && grantDays > 0 && Number.isFinite(grantHours)) {
      return formatLeaveHours(locale, days * (grantHours / grantDays))
    }
  }

  return t.allocationDaysValueLabel(formatLeaveDays(locale, daysValue))
}

// VI: Trang chi tiết (phê duyệt/xem/sửa) và tạo mới phân bổ ngày nghỉ — một form dùng chung theo
//     sườn trang chi tiết Nhân viên, mirror form phân bổ của Odoo (action 913): tiêu đề, hiệu lực,
//     loại công yêu cầu phân bổ, số lượng theo ngày/giờ của loại, kế hoạch tích lũy, lý do và
//     số dư đã cấp/đã dùng/còn lại; nút Phê duyệt/Xác thực một nút action_approve theo can_*.
// EN: Allocation detail (approve/view/edit) and creation — one shared form on the employee-detail
//     skeleton, mirroring Odoo's allocation form (action 913): title, validity, allocation-required
//     type, quantity in the type's unit, accrual plan, reason and granted/taken/remaining balances;
//     a single action_approve button labelled Approve/Validate by the can_* flags.
const PhanBoDetail = ({ allocationId }: { allocationId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !allocationId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<TimeOffAllocationRecordType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [employees, setEmployees] = useState<EmployeeRowType[]>([])
  const [workEntryTypes, setWorkEntryTypes] = useState<WorkEntryTypeRowType[]>([])
  const [departments, setDepartments] = useState<DepartmentRowType[]>([])
  const [accrualPlans, setAccrualPlans] = useState<AccrualPlanRowType[]>([])

  const [formEmployeeId, setFormEmployeeId] = useState<number | ''>('')
  const [formWetId, setFormWetId] = useState<number | ''>('')
  const [formDepartmentId, setFormDepartmentId] = useState<number | ''>('')
  const [formAccrualPlanId, setFormAccrualPlanId] = useState<number | ''>('')
  const [formName, setFormName] = useState('')
  const [formDateFrom, setFormDateFrom] = useState('')
  const [formDateTo, setFormDateTo] = useState('')
  const [formAmount, setFormAmount] = useState('')
  const [formNotes, setFormNotes] = useState('')

  const [actionBusy, setActionBusy] = useState<string | null>(null)
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)

  const allocationTypes = useMemo(() => filterAllocationTypes(workEntryTypes), [workEntryTypes])

  const selectedWet = useMemo(
    () => workEntryTypes.find(wet => wet.id === formWetId),
    [workEntryTypes, formWetId]
  )

  // VI: Loại công của bản ghi cũ có thể không còn trong danh mục đã lọc — bổ sung chính loại đó vào
  //     select như fallback legacy của các trang chi tiết khác để không mất dữ liệu khi lưu.
  // EN: A stored record's type may no longer be in the filtered catalog — add it to the select like
  //     other detail pages' legacy fallback so saving never loses it.
  const wetOptions = useMemo(() => {
    if (record && !allocationTypes.some(wet => wet.id === record.workEntryTypeId)) {
      return [
        ...allocationTypes,
        { id: record.workEntryTypeId, name: record.workEntryTypeName ?? undefined, code: record.workEntryTypeCode ?? undefined }
      ]
    }

    return allocationTypes
  }, [allocationTypes, record])

  // VI: Chỉ hiện kế hoạch tích lũy thuộc đúng loại công đang chọn (BE cũng ràng như Odoo); chưa chọn
  //     loại thì hiện tất cả.
  // EN: Only accrual plans of the selected work entry type (the BE enforces the same as Odoo);
  //     with no type chosen yet, show all.
  const accrualPlanOptions = useMemo(() => {
    if (formWetId === '') return accrualPlans

    return accrualPlans.filter(plan => plan.work_entry_type_id != null && Number(plan.work_entry_type_id) === Number(formWetId))
  }, [accrualPlans, formWetId])

  const stateKey = (record?.state ?? '').trim().toLowerCase()

  // VI: Sửa được khi tạo mới hoặc đang chờ duyệt (confirm/validate1 — BE chặn validate/refuse);
  //     khoá từng field theo đúng readonly của form Odoo trong từng trạng thái (xem disabled bên dưới).
  // EN: Editable when creating or pending (confirm/validate1 — the BE blocks validate/refuse);
  //     per-field locking follows the Odoo form's readonly rules by state (see disabled flags below).
  const editable = isCreate || stateKey === 'confirm' || stateKey === 'validate1'
  const formDisabled = saving || !editable || actionBusy !== null
  const wetLocked = formDisabled || stateKey === 'validate1' || stateKey === 'validate' || stateKey === 'refuse'
  const departmentLocked = formDisabled || (!isCreate && stateKey !== 'confirm')
  const dateToLocked = formDisabled || stateKey === 'validate1' || stateKey === 'validate' || stateKey === 'refuse'
  const notesLocked = formDisabled || (!isCreate && stateKey !== 'confirm')

  const isHourType = (selectedWet?.request_unit ?? '').trim().toLowerCase() === 'hour'
  const amountLabel = isHourType ? t.allocationQuantityHoursLabel : t.allocationQuantityDaysLabel

  const syncFormFromRecord = (rec: TimeOffAllocationRecordType) => {
    setRecord(rec)
    setFormEmployeeId(rec.employeeId ?? '')
    setFormWetId(rec.workEntryTypeId ?? '')
    setFormDepartmentId(rec.departmentId ?? '')
    setFormAccrualPlanId(rec.accrualPlanId ?? '')
    setFormName(rec.name ?? '')
    setFormDateFrom((rec.dateFrom ?? '').slice(0, 10))
    setFormDateTo((rec.dateTo ?? '').slice(0, 10))
    setFormAmount(
      (rec.typeRequestUnit ?? '').trim().toLowerCase() === 'hour'
        ? String(rec.numberOfHours ?? '')
        : String(rec.numberOfDaysDisplay ?? rec.numberOfDays ?? '')
    )
    setFormNotes(rec.notes ?? '')
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const [employeeRows, wetRows, departmentRows, planRows] = await Promise.all([
        fetchAllMasterDataRows<EmployeeRowType>(erpUrl, 'employees', { active: 'true' }).catch(() => [] as EmployeeRowType[]),
        fetchAllMasterDataRows<WorkEntryTypeRowType>(erpUrl, 'work-entry-types').catch(() => [] as WorkEntryTypeRowType[]),
        fetchAllMasterDataRows<DepartmentRowType>(erpUrl, 'departments').catch(() => [] as DepartmentRowType[]),
        fetchAllMasterDataRows<AccrualPlanRowType>(erpUrl, 'hr-leave-accrual-plans').catch(() => [] as AccrualPlanRowType[])
      ])

      setEmployees(employeeRows)
      setWorkEntryTypes(wetRows)
      setDepartments(departmentRows)
      setAccrualPlans(planRows.filter(plan => plan.active !== false))

      if (isCreate) {
        setFormDateFrom(todayIsoLocal())

        const firstAllocationType = filterAllocationTypes(wetRows).sort((a, b) => a.id - b.id)[0]

        if (firstAllocationType) setFormWetId(firstAllocationType.id)

        return
      }

      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/allocations/${allocationId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      syncFormFromRecord((json?.data ?? json) as TimeOffAllocationRecordType)
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningAllocationError(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allocationId])

  const handleEmployeeChange = (nextEmployeeId: number | '') => {
    setFormEmployeeId(nextEmployeeId)

    // VI: Phòng ban mặc định theo nhân viên như Odoo (compute department_id theo employee).
    // EN: Department defaults from the employee like Odoo (department_id computed from employee).
    const employee = employees.find(row => row.id === nextEmployeeId)

    if (employee) {
      setFormDepartmentId(employee.department_id ?? '')
    }
  }

  const handleWetChange = (nextWetId: number | '') => {
    setFormWetId(nextWetId)
    setFormAccrualPlanId('')
  }

  async function handleSave() {
    if (!editable) return

    const wetId = typeof formWetId === 'number' ? formWetId : null
    const amount = Number(formAmount)

    if (!formEmployeeId) {
      setSuccess('')
      setError(t.employeeNotSelectedError)

      return
    }

    if (!wetId) {
      setSuccess('')
      setError(t.allocationTypeNotSelectedError)

      return
    }

    if (!formDateFrom) {
      setSuccess('')
      setError(t.allocationEffectiveStartNotSelectedError)

      return
    }

    if (formDateTo && formDateTo < formDateFrom) {
      setSuccess('')
      setError(t.allocationEffectiveEndAfterStartError)

      return
    }

    if (!(amount > 0)) {
      setSuccess('')
      setError(isHourType ? t.allocationHoursPositiveError : t.allocationDaysPositiveError)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload hợp đồng BE: loại theo giờ gửi numberOfHours (BE suy số ngày), loại theo ngày
    //     gửi numberOfDays; ngày hết hiệu lực trống gửi null = không giới hạn như form Odoo.
    // EN: BE payload contract: hour types send numberOfHours (the BE derives days), day types send
    //     numberOfDays; an empty validity end sends null = open-ended like the Odoo form.
    const payload = {
      employeeId: formEmployeeId,
      workEntryTypeId: wetId,
      accrualPlanId: formAccrualPlanId === '' ? null : formAccrualPlanId,
      departmentId: formDepartmentId === '' ? null : formDepartmentId,
      name: formName.trim() || undefined,
      dateFrom: formDateFrom,
      dateTo: formDateTo || null,
      numberOfDays: isHourType ? undefined : amount,
      numberOfHours: isHourType ? amount : undefined,
      notes: formNotes.trim() || undefined
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/hrm/hr/time-offs/allocations` : `${erpUrl}/hrm/hr/time-offs/allocations/${record?.id}`,
        {
          method: isCreate ? 'POST' : 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      )

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const saved = (json?.data ?? json) as TimeOffAllocationRecordType

      if (isCreate) {
        if (saved?.id != null) {
          router.push(pathname.replace(/\/create$/, `/${saved.id}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        if (saved?.id != null) syncFormFromRecord(saved)
        setSuccess(t.allocationSavedMessage)
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveAllocationFailed)
    } finally {
      setSaving(false)
    }
  }

  type AllocationActionType = 'approve' | 'refuse'

  async function runAction(action: AllocationActionType) {
    if (!record) return

    setActionBusy(action)
    setError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/allocations/${record.id}/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const updated = (json?.data ?? json) as TimeOffAllocationRecordType

      if (updated?.id != null) syncFormFromRecord(updated)

      setSuccess(
        action === 'refuse'
          ? t.allocationRejectedMessage
          : (updated?.state ?? '').trim().toLowerCase() === 'validate1'
            ? t.allocationStep1ApprovedMessage
            : t.allocationApprovedMessage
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
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/allocations/${record.id}`, { method: 'DELETE' })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      router.push(pathname.replace(/\/[^/]+$/, ''))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteAllocationFailed)
      setDeleteOpen(false)
    } finally {
      setDeleting(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createAllocation : t.saveChangesLabel

  const both = (record?.validationType ?? '').trim().toLowerCase() === 'both'

  const canApprove =
    record?.canApprove ?? (both && (stateKey === 'confirm' || stateKey === 'refuse'))

  const canValidate = record?.canValidate ?? (stateKey === 'validate1' || (stateKey === 'confirm' && !both))

  const canRefuse =
    record?.canRefuse ?? (stateKey === 'confirm' || stateKey === 'validate1' || stateKey === 'validate')

  const canDelete = !isCreate && (stateKey === 'confirm' || stateKey === 'refuse')
  const approveLabel = canApprove ? t.approvalLabel : t.validationLabel

  const chipColor =
    stateKey === 'validate'
      ? 'success'
      : stateKey === 'confirm' || stateKey === 'validate1'
        ? 'warning'
        : stateKey === 'refuse'
          ? 'error'
          : 'default'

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
              ? t.createNewLeaveAllocationLabel
              : `${t.allocationDetailsTitle}${record?.employeeName ? ` — ${record.employeeName}` : ''}${record?.id ? ` #${record.id}` : ''}`}
          </Typography>
          {record && (
            <Chip size='small' label={allocationStateLabel(locale, record.state)} color={chipColor} variant='outlined' />
          )}
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record && <AllocationStateWordmark allocation={record} />}
            {/* VI: Nút bật/tắt panel lịch sử đặt ở góc phải trên cùng, cùng hàng wordmark với tiêu đề trang (như
                trang Bút toán) — luôn đứng đúng một vị trí ở cả danh sách lẫn chi tiết/tạo mới.
                EN: History-panel toggle at the top-right, on the wordmark row with the page title (like the journal
                page) — always in exactly the same spot on list and detail/create pages. */}
            <UserHistoryToggleButton />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {(canApprove || canValidate) &&
              renderActionButton('tabler-check', approveLabel, () => void runAction('approve'), 'approve')}
            {canRefuse && renderActionButton('tabler-x', t.reject, () => void runAction('refuse'), 'refuse')}
            {canDelete && renderActionButton('tabler-trash', t.deleteAllocationTitle, () => setDeleteOpen(true), 'delete')}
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
          {t.allocationEditBlockedNote}
        </Typography>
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
            <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
              <TextField
                fullWidth
                size='small'
                label={t.titleLabel}
                placeholder={t.annualLeaveExamplePlaceholder}
                value={formName}
                onChange={event => setFormName(event.target.value)}
                disabled={formDisabled || stateKey === 'refuse'}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                disabled
                label={t.allocationApprovalTypeLabel}
                value={
                  isCreate
                    ? validationTypeLabel(locale, selectedWet?.allocation_validation_type)
                    : validationTypeLabel(locale, record?.validationType)
                }
                InputProps={{ readOnly: true }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel required>{t.employee}</InputLabel>
                <Select
                  label={t.employee}
                  value={formEmployeeId === '' ? '' : String(formEmployeeId)}
                  onChange={event => handleEmployeeChange(event.target.value === '' ? '' : Number(event.target.value))}
                  disabled={formDisabled || stateKey === 'refuse' || stateKey === 'validate'}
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
                <InputLabel>{t.department}</InputLabel>
                <Select
                  label={t.department}
                  value={formDepartmentId === '' ? '' : String(formDepartmentId)}
                  onChange={event => setFormDepartmentId(event.target.value === '' ? '' : Number(event.target.value))}
                  disabled={departmentLocked}
                >
                  <MenuItem value=''>
                    <em>{t.notSelectedOption}</em>
                  </MenuItem>
                  {departments.map(department => (
                    <MenuItem key={department.id} value={String(department.id)}>
                      {department.name ?? t.departmentByIdLabel(department.id)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel required>{t.allocationType}</InputLabel>
                <Select
                  label={t.allocationType}
                  value={formWetId === '' ? '' : String(formWetId)}
                  onChange={event => handleWetChange(event.target.value === '' ? '' : Number(event.target.value))}
                  disabled={wetLocked}
                >
                  <MenuItem value=''>
                    <em>{t.selectAllocationTypeOption}</em>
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
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.effectiveStartDateLabel}
                format='yyyy-MM-dd'
                value={formDateFrom ? parseISO(formDateFrom) : null}
                onChange={value => {
                  setFormDateFrom(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
                }}
                disabled={formDisabled}
                slotProps={{ textField: { size: 'small', fullWidth: true, required: true } }}
              />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.effectiveEndDateUnlimitedLabel}
                format='yyyy-MM-dd'
                value={formDateTo ? parseISO(formDateTo) : null}
                onChange={value => {
                  setFormDateTo(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
                }}
                disabled={dateToLocked}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
              />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                required
                type='number'
                label={amountLabel}
                value={formAmount}
                onChange={event => setFormAmount(event.target.value)}
                disabled={formDisabled}
                inputProps={{ min: 0, step: 'any' }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.accrualPlan}</InputLabel>
                <Select
                  label={t.accrualPlan}
                  value={formAccrualPlanId === '' ? '' : String(formAccrualPlanId)}
                  onChange={event => setFormAccrualPlanId(event.target.value === '' ? '' : Number(event.target.value))}
                  disabled={formDisabled}
                >
                  <MenuItem value=''>
                    <em>{t.regularAllocation}</em>
                  </MenuItem>
                  {accrualPlanOptions.map(plan => (
                    <MenuItem key={plan.id} value={String(plan.id)}>
                      {plan.name ?? plan.display_name ?? t.planIdLabel(plan.id)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            {!isCreate && record && (
              <>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.maxAllocatedQuantityLabel}
                    value={formatStoredDaysQty(t, locale, record, record.maxLeaves)}
                    InputProps={{ readOnly: true }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.usedLabel}
                    value={formatStoredDaysQty(t, locale, record, record.leavesTaken)}
                    InputProps={{ readOnly: true }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.remaining}
                    value={formatAllocationRemaining(locale, record)}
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
                    value={record.approverName ?? '—'}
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
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    disabled
                    label={t.savedAllocationQuantityLabel}
                    value={formatAllocationQty(locale, record)}
                    InputProps={{ readOnly: true }}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </>
            )}
            <Grid item xs={12}>
              <TextField
                fullWidth
                size='small'
                multiline
                minRows={2}
                label={t.reasonLabel}
                placeholder={t.addReasonPh}
                value={formNotes}
                onChange={event => setFormNotes(event.target.value)}
                disabled={notesLocked}
              />
            </Grid>
          </Grid>
        </Box>
      </Box>

      <Dialog open={deleteOpen} onClose={() => !deleting && setDeleteOpen(false)}>
        <DialogTitle>{t.deleteAllocationTitle2}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteAllocationPrefix}{' '}
            <strong>
              {record?.nameValidity ?? record?.name ?? `#${record?.id ?? ''}`} —{' '}
              {record?.employeeName ?? t.employeeByIdLabel(record?.employeeId ?? '')}
            </strong>
            ?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.allocationDeleteOnlyPendingNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDeleteOpen(false)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteAllocationTitle}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhanBoDetail
