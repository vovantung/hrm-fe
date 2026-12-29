'use client'

// VI: Cửa sổ nổi của một ô ngày trên lưới Ngày nghỉ (kiểu AttendanceDayDialog của trang Chấm công):
//     liệt kê các đơn nghỉ phủ ngày đã bấm với wordmark trạng thái theo Odoo 20 (Chờ duyệt ->
//     Duyệt bước 1 -> Đã duyệt khi loại nghỉ duyệt hai bậc; nút Duyệt/Từ chối/Huỷ/Đưa về chờ duyệt/Xoá
//     theo trạng thái như form Odoo với các nút can_approve/can_validate/can_refuse/can_cancel/
//     can_back_to_approve), kèm form tạo/sửa đơn (loại nghỉ, buổi sáng/chiều/theo giờ, số dư còn lại
//     khi loại yêu cầu cấp phát). Mọi thao tác gọi thẳng các endpoint /hrm/hr/time-offs của BE và
//     tải lại tháng sau khi thành công.
// EN: Floating window for one day cell on the Time Off grid (Atten­danceDayDialog style): lists leaves
//     covering the clicked day with an Odoo 20 state wordmark (Pending -> First approval -> Approved
//     for two-step types; Approve/Refuse/Cancel/Back-to-approval/Delete buttons by state like the
//     Odoo form's can_* buttons), plus a create/edit form (leave type, morning/afternoon/by-hours,
//     remaining balance for allocation-required types). Every action calls the BE /hrm/hr/time-offs
//     endpoints directly and reloads the month on success.

import { useEffect, useMemo, useState } from 'react'

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { format, isValid, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

import { alpha, useTheme } from '@mui/material/styles'

import DraggableDialog from '@/components/erp/DraggableDialog'

import {
  formatDateDmY,
  formatLeaveDays,
  formatLeaveHours,
  leaveSegmentForDay,
  leaveStateLabel,
  type TimeOffRecordType,
  type WorkEntryTypeRowType
} from './timeOffUtils'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

type EmployeeInfoType = {
  id: number
  name?: string | null
}

type LeaveDayDialogProps = {
  open: boolean
  onClose: () => void
  erpUrl: string
  employee: EmployeeInfoType | null
  date: string
  leaves: TimeOffRecordType[]
  workEntryTypes: WorkEntryTypeRowType[]

  // VI: Gọi sau khi tạo/sửa/duyệt/xoá thành công để lưới tháng tải lại số liệu mới.
  // EN: Called after a successful create/edit/approve/delete so the month grid reloads fresh data.
  onChanged: () => void
}

export type DurationModeType = 'full' | 'am' | 'pm' | 'specific'

// VI: Các lựa chọn đơn vị thời lượng theo request_unit của loại công như form Odoo: loại giờ chỉ có
//     t.byHourLabel; loại nửa ngày có cả ngày/sáng/chiều; loại ngày chỉ có cả ngày.
// EN: Duration-unit choices by the type's request_unit like the Odoo form: hour types only offer
//     "By hours"; half-day types offer full/morning/afternoon; day types only full day.
export function durationOptionsFor(t: ReturnType<typeof useUiText>, wet: WorkEntryTypeRowType | undefined): { value: DurationModeType; label: string }[] {
  switch ((wet?.request_unit ?? '').trim().toLowerCase()) {
    case 'hour':
      return [{ value: 'specific', label: t.hourlySpecificLabel }]
    case 'half_day':
      return [
        { value: 'full', label: t.fullDay },
        { value: 'am', label: t.morningLabel },
        { value: 'pm', label: t.afternoonLabel }
      ]
    default:
      return [{ value: 'full', label: t.fullDay }]
  }
}

export function defaultModeFor(wet: WorkEntryTypeRowType | undefined): DurationModeType {
  return (wet?.request_unit ?? '').trim().toLowerCase() === 'hour' ? 'specific' : 'full'
}

// VI: Wordmark trạng thái đơn nghỉ cao 30px như wordmark phiếu lương/chấm công: loại duyệt hai bậc
//     (validation_type='both' hoặc đơn đang ở validate1) hiện 3 đoạn, còn lại 2 đoạn; từ chối/huỷ
//     hiện chip một khối vì nằm ngoài luồng duyệt tiến.
// EN: Leave state wordmark, 30px tall like the payslip/attendance wordmarks: two-step types
//     (validation_type='both' or a leave sitting in validate1) show 3 segments, others 2; refused/
//     cancelled show a single chip because they sit outside the forward approval flow.
export const LeaveStateWordmark = ({ leave }: { leave: TimeOffRecordType }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const theme = useTheme()
  const isLight = theme.palette.mode === 'light'
  const stateKey = (leave.state ?? '').trim().toLowerCase()
  const both = (leave.validationType ?? '').trim().toLowerCase() === 'both' || stateKey === 'validate1'

  if (stateKey === 'refuse' || stateKey === 'cancel') {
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
          borderColor: stateKey === 'refuse' ? 'error.main' : 'divider',
          color: stateKey === 'refuse' ? 'error.main' : 'text.secondary',
          fontSize: '0.85rem',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          userSelect: 'none'
        }}
      >
        {leaveStateLabel(locale, stateKey)}
      </Box>
    )
  }

  const steps = both
    ? [
        { key: 'confirm', label: t.pendingApproval },
        { key: 'validate1', label: t.approvedStep1 },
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
          'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
        ]
      : [
          'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
          'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
        ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none', flexShrink: 0 }} role='status' aria-label={t.leaveRequestStatusLabel}>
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

// VI: Thẻ số liệu nhỏ ở đầu nội dung như AttendanceDayDialog (đơn trong ngày / ngày đã duyệt hôm nay).
// EN: Small figure tile at the top of the content like AttendanceDayDialog (leaves today / validated days).
const SummaryStat = ({ label, value }: { label: string; value: string }) => (
  <Box
    sx={{
      minWidth: 84,
      px: 2,
      py: 1,
      borderRadius: '3px',
      border: 1,
      borderColor: 'divider',
      bgcolor: 'action.hover'
    }}
  >
    <Typography sx={{ fontSize: '0.7rem', color: 'text.secondary', lineHeight: 1.3 }}>{label}</Typography>
    <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3, color: 'text.primary' }}>{value}</Typography>
  </Box>
)

const LeaveDayDialog = ({ open, onClose, erpUrl, employee, date, leaves, workEntryTypes, onChanged }: LeaveDayDialogProps) => {
  const t = useUiText()
  const locale = useUiLocale()


  // VI: Danh sách loại nghỉ chọn được trên form: loại công thuộc nhóm nghỉ (mã LEAVE* hoặc count_as
  //     leave/absence) còn chọn được trong Time Off — lọc như domain allowed_work_entry_type_ids của
  //     form Odoo ở mức danh mục; khử trùng theo mã+tên vì dữ liệu ERP có loại trùng theo công ty.
  // EN: Selectable leave types for the form: leave work entry types (LEAVE* code or count_as
  //     leave/absence) selectable in Time Off — the catalog-level slice of the Odoo form's
  //     allowed_work_entry_type_ids domain; deduped by code+name because the ERP data repeats types per company.
  const leaveTypes = useMemo(() => {
    const seen = new Set<string>()
    const result: WorkEntryTypeRowType[] = []

    for (const wet of workEntryTypes) {
      const code = (wet.code ?? '').trim()

      const isLeaveType =
        code.toUpperCase().startsWith('LEAVE') || wet.count_as === 'leave' || wet.count_as === 'absence'

      if (!isLeaveType || wet.time_off_selectable === false) continue

      const key = `${code}|${(wet.name ?? '').trim()}`

      if (seen.has(key)) continue
      seen.add(key)
      result.push(wet)
    }

    return result
  }, [workEntryTypes])

  const pickDefaultWetId = (): number | '' => {
    const priority = (wet: WorkEntryTypeRowType) => {
      const code = (wet.code ?? '').trim().toUpperCase()

      if (code === 'LEAVE120') return 0
      if (code === 'LEAVE110') return 1

      return 2
    }

    const sorted = [...leaveTypes].sort((a, b) => priority(a) - priority(b) || a.id - b.id)

    return sorted[0]?.id ?? ''
  }

  const [editingId, setEditingId] = useState<number | 'new' | null>(null)
  const [formWetId, setFormWetId] = useState<number | ''>('')
  const [formName, setFormName] = useState('')
  const [formFrom, setFormFrom] = useState('')
  const [formTo, setFormTo] = useState('')
  const [formMode, setFormMode] = useState<DurationModeType>('full')
  const [formHours, setFormHours] = useState('')
  const [formError, setFormError] = useState('')
  const [actionError, setActionError] = useState('')
  const [busyKey, setBusyKey] = useState('')
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null)
  const [balanceText, setBalanceText] = useState('')

  const selectedWet = leaveTypes.find(wet => wet.id === formWetId)
  const durationOptions = durationOptionsFor(t, selectedWet)

  // VI: Mỗi lần mở cửa sổ cho một ô ngày khác thì đóng form đang sửa dở và xoá lỗi cũ.
  // EN: Opening the window on another day cell closes any half-edited form and clears stale errors.
  useEffect(() => {
    if (open) {
      setEditingId(null)
      setFormError('')
      setActionError('')
      setDeleteConfirmId(null)
      setBusyKey('')
    }
  }, [open, date, employee?.id])

  // VI: Số dư nghỉ còn lại chỉ khi loại công yêu cầu cấp phát (mirror cảnh báo số dư trên form Odoo):
  //     gọi /balances tại ngày bắt đầu của đơn; lỗi/thiếu dữ liệu thì ẩn dòng số dư thay vì chặn thao tác.
  // EN: Remaining balance only for allocation-required types (mirrors the Odoo form's balance hint):
  //     calls /balances as of the leave start; any failure hides the line instead of blocking work.
  useEffect(() => {
    let cancelled = false

    const loadBalance = async () => {
      if (!employee || !selectedWet?.requires_allocation || !formWetId || !formFrom) {
        setBalanceText('')

        return
      }

      try {
        const query = new URLSearchParams({
          employeeId: String(employee.id),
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

    loadBalance()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employee?.id, formWetId, formFrom, erpUrl])

  const openCreateForm = () => {
    const wetId = pickDefaultWetId()
    const wet = leaveTypes.find(item => item.id === wetId)

    setEditingId('new')
    setFormWetId(wetId)
    setFormName('')
    setFormFrom(date)
    setFormTo(date)
    setFormMode(defaultModeFor(wet))
    setFormHours('')
    setFormError('')
  }

  const openEditForm = (leave: TimeOffRecordType) => {
    const wet = leaveTypes.find(item => item.id === leave.workEntryTypeId)
    const duration = (leave.requestDuration ?? '').trim().toLowerCase()
    const fromPeriod = (leave.requestDateFromPeriod ?? '').trim().toLowerCase()
    const toPeriod = (leave.requestDateToPeriod ?? '').trim().toLowerCase()
    const fromDate = (leave.requestDateFrom ?? '').slice(0, 10)
    const toDate = (leave.requestDateTo ?? '').slice(0, 10)
    let mode: DurationModeType = 'full'

    if (duration === 'specific' || duration === 'hour') {
      mode = 'specific'
    } else if (fromDate && fromDate === toDate && fromPeriod && fromPeriod === toPeriod && (fromPeriod === 'am' || fromPeriod === 'pm')) {
      mode = fromPeriod === 'am' ? 'am' : 'pm'
    }

    setEditingId(leave.id)
    setFormWetId(leave.workEntryTypeId)
    setFormName(leave.name ?? '')
    setFormFrom(fromDate)
    setFormTo(toDate)
    setFormMode(mode)
    setFormHours(leave.numberOfHours != null ? String(leave.numberOfHours) : '')
    setFormError('')
    void wet
  }

  const closeForm = () => {
    setEditingId(null)
    setFormError('')
  }

  const saveForm = async () => {
    if (!employee) return

    const wetId = Number(formWetId)

    if (!wetId) {
      setFormError(t.leaveTypeNotSelectedError)

      return
    }

    if (!formFrom || !formTo) {
      setFormError(t.leaveStartEndDateMissingError)

      return
    }

    if (formTo < formFrom) {
      setFormError(t.leaveEndDateFromStartError)

      return
    }

    if ((formMode === 'am' || formMode === 'pm') && formFrom !== formTo) {
      setFormError(t.halfDayLeaveSingleDayError)

      return
    }

    if (formMode === 'specific' && !(Number(formHours) > 0)) {
      setFormError(t.hourlyLeaveHoursPositiveError)

      return
    }

    const payload = {
      employeeId: employee.id,
      workEntryTypeId: wetId,
      name: formName.trim() || undefined,
      requestDateFrom: formFrom,
      requestDateTo: formTo,
      requestDateFromPeriod: formMode === 'pm' ? 'pm' : 'am',
      requestDateToPeriod: formMode === 'am' ? 'am' : 'pm',
      requestDuration: formMode === 'specific' ? 'hour' : formMode === 'full' ? 'day' : 'half_day',
      numberOfHours: formMode === 'specific' ? Number(formHours) : undefined
    }

    const isCreate = editingId === 'new'

    setBusyKey('save')
    setFormError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs${isCreate ? '' : `/${editingId}`}`, {
        method: isCreate ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setEditingId(null)
      onChanged()
    } catch (exception) {
      setFormError(exception instanceof Error ? exception.message: t.saveLeaveFailed2)
    } finally {
      setBusyKey('')
    }
  }

  const runAction = async (leave: TimeOffRecordType, action: string) => {
    const key = `${leave.id}-${action}`

    setBusyKey(key)
    setActionError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/${leave.id}/${action}`, { method: 'POST' })
      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      if (deleteConfirmId === leave.id) setDeleteConfirmId(null)
      onChanged()
    } catch (exception) {
      setActionError(exception instanceof Error ? exception.message: t.operationFailed)
    } finally {
      setBusyKey('')
    }
  }

  const runDelete = async (leave: TimeOffRecordType) => {
    setBusyKey(`${leave.id}-delete`)
    setActionError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/${leave.id}`, { method: 'DELETE' })
      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setDeleteConfirmId(null)
      if (editingId === leave.id) setEditingId(null)
      onChanged()
    } catch (exception) {
      setActionError(exception instanceof Error ? exception.message: t.deleteLeaveFailedAlt)
    } finally {
      setBusyKey('')
    }
  }

  const validatedTodayDays = leaves
    .filter(leave => (leave.state ?? '').trim().toLowerCase() === 'validate')
    .reduce((sum, leave) => sum + (leaveSegmentForDay(locale, leave, date)?.fraction ?? 1), 0)

  const periodLabel = (leave: TimeOffRecordType): string => {
    const segment = leaveSegmentForDay(locale, leave, date)

    if (!segment) return ''

    if (segment.kind === 'am') return t.morningLabel
    if (segment.kind === 'pm') return t.afternoonLabel
    if (segment.kind === 'hours') return t.byHourLabel

    return t.fullDay
  }

  const validationTypeLabel = (leave: TimeOffRecordType): string => {
    switch ((leave.validationType ?? '').trim().toLowerCase()) {
      case 'both':
        return t.twoStepApprovalManagerHrLabel
      case 'manager':
        return t.managerApprovalLabel
      case 'hr':
        return t.hrApprovalLabel
      case 'no_validation':
        return t.noApprovalNeededLabel
      default:
        return ''
    }
  }

  const renderLeaveCard = (leave: TimeOffRecordType) => {
    const stateKey = (leave.state ?? '').trim().toLowerCase()
    const isBoth = (leave.validationType ?? '').trim().toLowerCase() === 'both'
    const canApprove = stateKey === 'confirm' || stateKey === 'validate1'
    const canRefuse = stateKey === 'confirm' || stateKey === 'validate1'
    const canCancel = stateKey === 'confirm' || stateKey === 'validate1' || stateKey === 'validate'
    const canBack = stateKey === 'validate1' || stateKey === 'validate' || stateKey === 'refuse'
    const canDelete = stateKey !== 'validate'
    const canEdit = stateKey === 'confirm' || stateKey === 'validate1' || stateKey === 'cancel'
    const approveLabel = stateKey === 'confirm' && isBoth ? t.approvedStep1 : t.approveLabel
    const busy = busyKey.startsWith(`${leave.id}-`)

    const actionButtonSx = { border: 1, borderColor: 'divider', width: 32, height: 32 } as const

    return (
      <Box key={leave.id} sx={{ border: 1, borderColor: 'divider', borderRadius: '3px', p: 2, mb: 1.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5, flexWrap: 'wrap' }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.4 }}>
              {leave.workEntryTypeName ?? leaveTypeLabelFallback(leave)} ({leaveTypeLabelFallback(leave)})
            </Typography>
            <Typography variant='body2' sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.5 }}>
              {formatDateDmY(locale, (leave.requestDateFrom ?? '').slice(0, 10))} →{' '}
              {formatDateDmY(locale, (leave.requestDateTo ?? '').slice(0, 10))} · {periodLabel(leave)} ·{' '}
              {formatLeaveDays(locale, leave.numberOfDays)} {t.daysWord} ({formatLeaveHours(locale, leave.numberOfHours)})
            </Typography>
            {leave.name && (
              <Typography variant='body2' sx={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                {leave.name}
              </Typography>
            )}
            {validationTypeLabel(leave) && (
              <Typography variant='body2' sx={{ fontSize: '0.8rem', color: 'text.secondary', lineHeight: 1.5 }}>
                {validationTypeLabel(leave)}
              </Typography>
            )}
          </Box>
          <LeaveStateWordmark leave={leave} />
        </Box>

        <Box sx={{ display: 'flex', gap: 1, mt: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
          {canApprove && (
            <Tooltip title={approveLabel}>
              <span>
                <IconButton
                  size='small'
                  color='success'
                  disabled={busy}
                  onClick={() => runAction(leave, 'approve')}
                  aria-label={t.approveLeaveRequestLeaveIdLabel(approveLabel, leave.id)}
                  sx={actionButtonSx}
                >
                  {busyKey === `${leave.id}-approve` ? <CircularProgress size={18} /> : <i className='tabler-check' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {canBack && (
            <Tooltip title={t.sendForApproval}>
              <span>
                <IconButton
                  size='small'
                  disabled={busy}
                  onClick={() => runAction(leave, 'back-to-approval')}
                  aria-label={t.returnLeaveRequestToPendingLeaveIdLabel(leave.id)}
                  sx={actionButtonSx}
                >
                  {busyKey === `${leave.id}-back-to-approval` ? <CircularProgress size={18} /> : <i className='tabler-arrow-back-up' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {canRefuse && (
            <Tooltip title={t.reject}>
              <span>
                <IconButton
                  size='small'
                  color='error'
                  disabled={busy}
                  onClick={() => runAction(leave, 'refuse')}
                  aria-label={t.rejectLeaveRequestLeaveIdLabel(leave.id)}
                  sx={actionButtonSx}
                >
                  {busyKey === `${leave.id}-refuse` ? <CircularProgress size={18} /> : <i className='tabler-ban' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {canCancel && (
            <Tooltip title={t.cancelLeaveBtn}>
              <span>
                <IconButton
                  size='small'
                  disabled={busy}
                  onClick={() => runAction(leave, 'cancel')}
                  aria-label={t.cancelLeaveRequestLeaveIdLabel(leave.id)}
                  sx={actionButtonSx}
                >
                  {busyKey === `${leave.id}-cancel` ? <CircularProgress size={18} /> : <i className='tabler-x' />}
                </IconButton>
              </span>
            </Tooltip>
          )}
          {canEdit && (
            <Tooltip title={t.editLeaveBtn}>
              <span>
                <IconButton
                  size='small'
                  disabled={busy}
                  onClick={() => openEditForm(leave)}
                  aria-label={t.editLeaveRequestLeaveIdLabel(leave.id)}
                  sx={actionButtonSx}
                >
                  <i className='tabler-pencil' />
                </IconButton>
              </span>
            </Tooltip>
          )}
          {canDelete &&
            (deleteConfirmId === leave.id ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant='body2' sx={{ fontWeight: 600 }}>{t.deleteRequestQ}</Typography>
                <Button size='small' color='error' variant='contained' disabled={busy} onClick={() => runDelete(leave)} sx={{ textTransform: 'none' }}>{t.delete}</Button>
                <Button size='small' variant='outlined' disabled={busy} onClick={() => setDeleteConfirmId(null)} sx={{ textTransform: 'none' }}>{t.no}</Button>
              </Box>
            ) : (
              <Tooltip title={t.deleteLeaveShort}>
                <span>
                  <IconButton
                    size='small'
                    color='error'
                    disabled={busy}
                    onClick={() => setDeleteConfirmId(leave.id)}
                    aria-label={t.deleteLeaveRequestLeaveIdLabel(leave.id)}
                    sx={actionButtonSx}
                  >
                    <i className='tabler-trash' />
                  </IconButton>
                </span>
              </Tooltip>
            ))}
        </Box>

        {/* VI: BE cho sửa đơn đang chờ/duyệt bước 1/đã huỷ (update dựng lại đơn ở trạng thái chờ duyệt).
            EN: The BE allows editing pending/first-approved/cancelled leaves (update rebuilds the leave as pending). */}
        {canEdit && stateKey === 'validate1' && (
          <Typography variant='body2' sx={{ mt: 1, fontSize: '0.82rem', color: 'text.secondary' }}>{t.saveEditPendingNotice}</Typography>
        )}
      </Box>
    )
  }

  const leaveTypeLabelFallback = (leave: TimeOffRecordType): string => {
    const wet = workEntryTypes.find(item => item.id === leave.workEntryTypeId)

    return leave.workEntryTypeCode ?? wet?.code ?? leave.workEntryTypeName ?? wet?.name ?? t.leaveWorkEntryTypeLabel(leave.workEntryTypeId)
  }

  const title = employee ? `${employee.name ?? `Nhân viên #${employee.id}`} — ${formatDateDmY(locale, date)}` : formatDateDmY(locale, date)

  return (
    <DraggableDialog
      open={open}
      onClose={onClose}
      title={<Typography sx={{ fontWeight: 700, fontSize: '0.95rem' }}>{title}</Typography>}
      width={560}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, flexWrap: 'wrap', mb: 2, mt: 0.5 }}>
        <SummaryStat label={t.leaveRequestsTodayLabel} value={String(leaves.length)} />
        <SummaryStat label={t.approvedTodayLabel} value={t.todayApprovedDaysLabel(formatLeaveDays(locale, validatedTodayDays))} />
      </Box>

      {actionError && (
        <Alert severity='error' sx={{ mb: 2 }} onClose={() => setActionError('')}>
          {actionError}
        </Alert>
      )}

      {leaves.length === 0 ? (
        <Typography variant='body2' sx={{ color: 'text.secondary', mb: 2 }}>{t.dayNoLeaveHint}</Typography>
      ) : (
        leaves.map(renderLeaveCard)
      )}

      {editingId === null ? (
        <Button
          variant='outlined'
          size='small'
          startIcon={<i className='tabler-plus' />}
          onClick={openCreateForm}
          sx={{ textTransform: 'none', fontWeight: 600, mt: 0.5 }}
        >{t.createLeaveBtn}</Button>
      ) : (
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: '3px', p: 2, mt: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.92rem' }}>
              {editingId === 'new' ? t.createNewLeaveRequestLabel : t.editLeaveRequestLabel}
            </Typography>
            <IconButton size='small' onClick={closeForm} aria-label={t.closeForm} sx={{ border: 1, borderColor: 'divider' }}>
              <i className='tabler-x' />
            </IconButton>
          </Box>

          {formError && (
            <Typography variant='body2' sx={{ color: 'error.main', fontWeight: 600, mb: 1.5 }}>
              {formError}
            </Typography>
          )}

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
            <TextField
              size='small'
              select
              fullWidth
              label={t.leaveTypeRequiredLabel}
              value={formWetId}
              onChange={event => {
                const wetId = Number(event.target.value) || ''
                const wet = leaveTypes.find(item => item.id === wetId)

                setFormWetId(wetId)
                if (editingId === 'new' && wet) setFormMode(defaultModeFor(wet))
              }}
            >
              {leaveTypes.map(wet => (
                <MenuItem key={wet.id} value={wet.id}>
                  {wet.name ?? t.leaveTypeWetLabel(wet.id)}
                  {wet.code ? ` (${wet.code})` : ''}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              size='small'
              fullWidth
              label={t.reasonOptionalLabel}
              value={formName}
              onChange={event => setFormName(event.target.value)}
            />
            <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t.fromDateRequiredLabel}
              format='yyyy-MM-dd'
              value={formFrom ? parseISO(formFrom) : null}
              onChange={value => {
                setFormFrom(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
              }}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
            </LocalizationProvider>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t.toDateRequiredLabel}
              format='yyyy-MM-dd'
              value={formTo ? parseISO(formTo) : null}
              onChange={value => {
                setFormTo(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
              }}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
            </LocalizationProvider>
            <TextField
              size='small'
              select
              fullWidth
              label={t.duration}
              value={formMode}
              onChange={event => setFormMode(event.target.value as DurationModeType)}
            >
              {durationOptions.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
            {formMode === 'specific' && (
              <TextField
                size='small'
                fullWidth
                type='number'
                label={t.leaveHoursRequiredLabel}
                value={formHours}
                onChange={event => setFormHours(event.target.value)}
                inputProps={{ min: 0, step: 0.5 }}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>{t.hoursWord}</InputAdornment>
                }}
              />
            )}
          </Box>

          {balanceText && (
            <Typography variant='body2' sx={{ mt: 1.5, color: 'primary.main', fontWeight: 600 }}>
              {balanceText}
            </Typography>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}>
            <Button variant='outlined' size='small' onClick={closeForm} sx={{ textTransform: 'none' }}>{t.cancelEdit}</Button>
            <Button
              variant='contained'
              size='small'
              startIcon={busyKey === 'save' ? <CircularProgress size={16} color='inherit' /> : <i className='tabler-device-floppy' />}
              disabled={busyKey === 'save'}
              onClick={saveForm}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              {editingId === 'new' ? t.createLeaveRequestLabel : t.saveChangesLabel}
            </Button>
          </Box>
        </Box>
      )}
    </DraggableDialog>
  )
}

export default LeaveDayDialog
