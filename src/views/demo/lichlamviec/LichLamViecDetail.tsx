'use client'

// React Imports
import { useEffect, useMemo, useRef, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Switch from '@mui/material/Switch'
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
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { fetchAllMasterDataRows } from '@/views/demo/nghiphep/timeOffUtils'
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Util Imports (local)
import {
  CALENDAR_TYPE_OPTIONS,
  DAY_PERIOD_OPTIONS,
  WEEKDAY_OPTIONS,
  dayPeriodLabel,
  decimalToTimeString,
  deriveDayPeriod,
  formatDecimalHours,
  summarizeAttendanceLines,
  timeStringToDecimal
} from './lichLamViecTypes'
import type {
  AttendanceDraftLineType,
  CalendarAttendanceRowType,
  WorkingScheduleRecordType
} from './lichLamViecTypes'

type OptionRowType = {
  id: number
  name?: string | null
  code?: string | null
}

// VI: Trang chi tiết lịch làm việc (`resource.calendar`) và tạo mới — cùng một form theo sườn trang chi tiết
//     nhân viên (header cố định quay lại + Lưu, notebook tab cuộn trong Card cao cố định). Không có
//     scheduleId = tạo mới; có = sửa. Tab Thông tin chung theo form Odoo action 104 (tên, công ty, loại lịch,
//     giờ/tuần, giờ/ngày, ngày/tuần, lịch tham chiếu, kế hoạch tích lũy); tab Giờ làm việc là bảng dòng
//     attendance sửa tại chỗ cho cả hai dạng dòng thật của Odoo: theo giờ và theo thời lượng cả ngày
//     (duration_based). ⚠️ BE saveResourceCalendar() thay toàn bộ dòng attendance khi payload có attendances
//     nên form luôn gửi kèm các dòng đang tải (kể cả khi chỉ sửa phần thông tin chung).
// EN: Working-schedule detail (`resource.calendar`) and creation — one shared form on the employee-detail
//     skeleton (fixed back + Save header, tab notebook scrolling inside the fixed-height Card). No scheduleId
//     = create; with one = edit. The General tab follows the Odoo action-104 form (name, company, calendar
//     type, hours/week, hours/day, days/week, reference calendar, accrual plan); the Working Hours tab is an
//     inline-editable attendance-line table supporting both real Odoo line shapes: timed and duration-based
//     full-day (duration_based). ⚠️ BE saveResourceCalendar() replaces all attendance lines whenever the
//     payload carries attendances, so the form always sends the loaded lines along.
const LichLamViecDetail = ({ scheduleId }: { scheduleId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !scheduleId
  const isVariable = (value: string) => value === 'variable'

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<WorkingScheduleRecordType | null>(null)
  const [companies, setCompanies] = useState<OptionRowType[]>([])
  const [accrualPlans, setAccrualPlans] = useState<OptionRowType[]>([])
  const [timeTypeOptions, setTimeTypeOptions] = useState<OptionRowType[]>([])
  const [calendarOptions, setCalendarOptions] = useState<OptionRowType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [companyId, setCompanyId] = useState<string>('')
  const [calendarType, setCalendarType] = useState<string>('fixed')
  const [referenceCalendarId, setReferenceCalendarId] = useState<string>('')
  const [leaveAccrualPlanId, setLeaveAccrualPlanId] = useState<string>('')
  const [hoursPerWeekInput, setHoursPerWeekInput] = useState<string>('')
  const [daysPerWeekInput, setDaysPerWeekInput] = useState<string>('')
  const [fullTimeRequiredHours, setFullTimeRequiredHours] = useState<string>('40')
  const [active, setActive] = useState<boolean>(true)

  const [lines, setLines] = useState<AttendanceDraftLineType[]>([])

  // VI: Cột hiển thị của bảng dòng giờ làm việc (Thứ/Ngày luôn hiện). Ẩn cột chỉ ẩn ô — toàn bộ attendances trong
  //     state vẫn được gửi nguyên khi lưu (kể cả cột đang ẩn).
  // EN: Visible columns of the working-hours lines table (Weekday/Date always shown). Hiding a column only hides its
  //     cells — all attendances in state are still sent whole on save (hidden columns included).
  const { isColumnVisible: isAttendanceColumnVisible, toggleColumnVisible: toggleAttendanceColumnVisible } =
    useColumnVisibility()

  const lineKeySeqRef = useRef(0)

  const nextLineKey = () => {
    lineKeySeqRef.current += 1

    return `draft-${lineKeySeqRef.current}`
  }

  const summary = useMemo(() => summarizeAttendanceLines(lines, calendarType), [lines, calendarType])
  const isFixedType = calendarType === 'fixed'

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Công ty/kế hoạch tích lũy/loại thời gian/lịch tham chiếu là nguồn phụ cho ô chọn — tải nền, lỗi không chặn form.
    // EN: Companies/accrual plans/time types/reference calendars feed selects — background loads, failures never block.
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'companies')
      .then(setCompanies)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'hr-leave-accrual-plans')
      .then(setAccrualPlans)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'work-entry-types')
      .then(setTimeTypeOptions)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'resource-calendars')
      .then(setCalendarOptions)
      .catch(() => undefined)

    if (isCreate) {
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/resource-calendars/${scheduleId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const calendar = json?.data as WorkingScheduleRecordType

      setRecord(calendar)
      setName(calendar?.name ?? '')
      setCompanyId(calendar?.company_id != null ? String(calendar.company_id) : '')
      setCalendarType(calendar?.calendar_type || 'fixed')
      setReferenceCalendarId(calendar?.reference_calendar_id != null ? String(calendar.reference_calendar_id) : '')
      setLeaveAccrualPlanId(calendar?.leave_accrual_plan_id != null ? String(calendar.leave_accrual_plan_id) : '')
      setHoursPerWeekInput(calendar?.hours_per_week != null ? String(calendar.hours_per_week) : '')
      setDaysPerWeekInput(calendar?.days_per_week != null ? String(calendar.days_per_week) : '')
      setFullTimeRequiredHours(
        calendar?.full_time_required_hours != null ? String(calendar.full_time_required_hours) : '40'
      )
      setActive(Boolean(calendar?.active ?? true))

      // VI: Dòng attendance của lịch này lọc từ danh mục dùng chung theo calendar_id (endpoint danh sách không lọc theo lịch).
      // EN: This calendar's attendance lines are filtered client-side by calendar_id from the common catalog
      //     (the list endpoint has no per-calendar filter).
      try {
        const allLines = await fetchAllMasterDataRows<CalendarAttendanceRowType>(erpUrl, 'resource-calendar-attendances')

        const ownLines = allLines
          .filter(line => Number(line.calendar_id) === Number(scheduleId))
          .sort((a, b) => Number(a.sequence ?? 0) - Number(b.sequence ?? 0) || a.id - b.id)

        setLines(
          ownLines.map(line => ({
            key: nextLineKey(),
            dayOfWeek: line.dayofweek != null && line.dayofweek !== '' ? String(line.dayofweek) : '0',
            date: (line.date ?? '').slice(0, 10),
            durationBased: Boolean(line.duration_based),
            dayPeriod:
              line.day_period ||
              (line.duration_based ? 'full_day' : deriveDayPeriod(Number(line.hour_from) || 0)),
            hourFrom: decimalToTimeString(line.hour_from),
            hourTo: decimalToTimeString(line.hour_to),
            durationHours: line.duration_hours != null ? String(line.duration_hours) : '',
            workEntryTypeId: line.work_entry_type_id ?? '',
            sequence: Number(line.sequence) || 10,
            recurrency: line.recurrency,
            recurrencyType: line.recurrency_type,
            recurrencyInterval: line.recurrency_interval,
            recurrencyCount: line.recurrency_count,
            recurrencyEndType: line.recurrency_end_type,
            recurrencyUntil: line.recurrency_until
          }))
        )
      } catch {
        // VI: Bỏ qua — bảng dòng trống; khi lưu sẽ gửi attendances rỗng (thay toàn bộ), người dùng được cảnh báo ở mục nhập liệu.
        // EN: Ignore — the line table stays empty; saving would send empty attendances (full replace), guarded by the validation note below.
      }
    } catch (exception) {
      setError(
        exception instanceof Error
          ? `${exception.message}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`
          : 'Không gọi được ERP API'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scheduleId])

  const updateLine = (key: string, patch: Partial<AttendanceDraftLineType>) => {
    setLines(current => current.map(line => (line.key === key ? { ...line, ...patch } : line)))
  }

  const addLine = () => {
    const today = new Date()
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

    setLines(current => [
      ...current,
      {
        key: nextLineKey(),
        dayOfWeek: '0',
        date: todayStr,
        durationBased: false,
        dayPeriod: 'morning',
        hourFrom: '08:00',
        hourTo: '12:00',
        durationHours: '4',
        workEntryTypeId: '',
        sequence: (current.length + 1) * 10
      }
    ])
  }

  const removeLine = (key: string) => {
    setLines(current => current.filter(line => line.key !== key))
  }

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError('Tên lịch làm việc là bắt buộc.')

      return
    }

    const variable = isVariable(calendarType)

    for (const [index, line] of lines.entries()) {
      const rowLabel = `Dòng giờ làm việc ${index + 1}`

      if (variable && !line.date) {
        setSuccess('')
        setError(`${rowLabel}: ngày cụ thể là bắt buộc với lịch theo ngày.`)

        return
      }

      if (!variable && !line.dayOfWeek) {
        setSuccess('')
        setError(`${rowLabel}: thứ trong tuần là bắt buộc.`)

        return
      }

      if (line.durationBased) {
        const duration = Number(line.durationHours)

        if (!Number.isFinite(duration) || duration <= 0) {
          setSuccess('')
          setError(`${rowLabel}: số giờ theo thời lượng phải lớn hơn 0.`)

          return
        }
      } else if (!(timeStringToDecimal(line.hourTo) > timeStringToDecimal(line.hourFrom))) {
        setSuccess('')
        setError(`${rowLabel}: giờ đến phải lớn hơn giờ từ.`)

        return
      }
    }

    setSaving(true)
    setError('')
    setSuccess('')

    const attendances = lines.map(line => {
      const durationBased = line.durationBased
      const hourFrom = durationBased ? 0 : timeStringToDecimal(line.hourFrom)
      const hourTo = durationBased ? 0 : timeStringToDecimal(line.hourTo)

      return {
        dayOfWeek: variable ? null : line.dayOfWeek,
        date: variable ? line.date : null,
        hourFrom,
        hourTo,
        durationHours: durationBased ? Number(line.durationHours) : hourTo - hourFrom,
        durationBased,
        dayPeriod: durationBased ? line.dayPeriod : deriveDayPeriod(hourFrom),
        workEntryTypeId: line.workEntryTypeId === '' ? null : Number(line.workEntryTypeId),
        sequence: line.sequence,
        recurrency: Boolean(line.recurrency ?? false),
        recurrencyType: line.recurrencyType || 'weeks',
        recurrencyInterval: Number(line.recurrencyInterval ?? 1) || 1,
        recurrencyCount: Number(line.recurrencyCount ?? 1) || 1,
        recurrencyEndType: line.recurrencyEndType || 'forever',
        recurrencyUntil: line.recurrencyUntil ? String(line.recurrencyUntil).slice(0, 10) : null
      }
    })

    // VI: Lịch fixed tính giờ/tuần + ngày/tuần từ chính các dòng (như ô readonly của form Odoo); lịch variable
    //     dùng số người dùng nhập, thiếu thì rơi xuống giá trị tính từ dòng.
    // EN: Fixed calendars derive hours/week + days/week from their own lines (like the Odoo form's readonly
    //     cells); variable calendars use the entered numbers, falling back to line-derived values.
    const hoursPerWeekValue = isFixedType
      ? summary.totalHours
      : Number(hoursPerWeekInput) || summary.totalHours

    const daysPerWeekValue = isFixedType
      ? summary.distinctDays
      : Number(daysPerWeekInput) || summary.distinctDays

    const hoursPerDayValue =
      isFixedType || summary.distinctDays > 0
        ? summary.hoursPerDay
        : Number(record?.hours_per_day) || 8

    const payload = {
      name: name.trim(),
      companyId: companyId ? Number(companyId) : null,
      calendarType,
      referenceCalendarId: referenceCalendarId ? Number(referenceCalendarId) : null,
      leaveAccrualPlanId: leaveAccrualPlanId ? Number(leaveAccrualPlanId) : null,
      hoursPerDay: hoursPerDayValue || 8,
      hoursPerWeek: hoursPerWeekValue,
      daysPerWeek: daysPerWeekValue,
      fullTimeRequiredHours: Number(fullTimeRequiredHours) || 40,
      fulltime: Boolean(record?.is_fulltime ?? true),
      active,
      attendances
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/resource-calendars` : `${erpUrl}/api/config/resource-calendars/${record?.id}`,
        {
          method: isCreate ? 'POST' : 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      )

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      if (isCreate) {
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess('Đã lưu lịch làm việc.')
        setRecord({ ...(record as WorkingScheduleRecordType), name: name.trim() })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveScheduleFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createSchedule : 'Lưu thay đổi'

  const referenceOptions = calendarOptions.filter(option => String(option.id) !== scheduleId)

  const generalTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={8}>
        <TextField
          fullWidth
          size='small'
          label={t.scheduleName}
          value={name}
          onChange={event => setName(event.target.value)}
          disabled={saving}
          required
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.company}</InputLabel>
          <Select label={t.company} value={companyId} onChange={event => setCompanyId(event.target.value)} disabled={saving}>
            <MenuItem value=''>
              <em>{t.allCompaniesOption}</em>
            </MenuItem>
            {companies.map(company => (
              <MenuItem key={company.id} value={String(company.id)}>
                {company.name ?? `Công ty #${company.id}`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.scheduleType}</InputLabel>
          <Select label={t.scheduleType} value={calendarType} onChange={event => setCalendarType(event.target.value)} disabled={saving}>
            {CALENDAR_TYPE_OPTIONS(locale).map(option => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label='Giờ mỗi tuần'
          helperText={isFixedType ? 'Tự tính từ các dòng giờ làm việc (lịch cố định)' : undefined}
          value={isFixedType ? String(summary.totalHours) : hoursPerWeekInput}
          onChange={event => setHoursPerWeekInput(event.target.value)}
          disabled={saving || isFixedType}
          inputProps={{ min: 0, step: 'any' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          label='Giờ trung bình mỗi ngày'
          helperText='Tự tính từ các dòng giờ làm việc'
          value={formatDecimalHours(summary.distinctDays > 0 ? summary.hoursPerDay : record?.hours_per_day)}
          disabled
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label='Ngày mỗi tuần'
          helperText={isFixedType ? 'Tự tính từ các dòng giờ làm việc (lịch cố định)' : undefined}
          value={isFixedType ? String(summary.distinctDays) : daysPerWeekInput}
          onChange={event => setDaysPerWeekInput(event.target.value)}
          disabled={saving || isFixedType}
          inputProps={{ min: 0, step: 'any' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label='Giờ toàn thời gian bắt buộc'
          value={fullTimeRequiredHours}
          onChange={event => setFullTimeRequiredHours(event.target.value)}
          disabled={saving}
          inputProps={{ min: 0, step: 'any' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.referenceSchedule}</InputLabel>
          <Select
            label={t.referenceSchedule}
            value={referenceCalendarId}
            onChange={event => setReferenceCalendarId(event.target.value)}
            disabled={saving}
          >
            <MenuItem value=''>
              <em>{t.byCompanyOption}</em>
            </MenuItem>
            {referenceOptions.map(calendar => (
              <MenuItem key={calendar.id} value={String(calendar.id)}>
                {calendar.name ?? `Lịch #${calendar.id}`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.accrualPlan}</InputLabel>
          <Select
            label={t.accrualPlan}
            value={leaveAccrualPlanId}
            onChange={event => setLeaveAccrualPlanId(event.target.value)}
            disabled={saving}
          >
            <MenuItem value=''>
              <em>{t.notChosen}</em>
            </MenuItem>
            {accrualPlans.map(plan => (
              <MenuItem key={plan.id} value={String(plan.id)}>
                {plan.name ?? `Kế hoạch #${plan.id}`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={<Switch checked={active} onChange={event => setActive(event.target.checked)} disabled={saving} size='small' />}
          label={t.active}
        />
      </Grid>
      {record && (
        <>
          <Grid item xs={12} sm={6} md={4}>
            <TextField fullWidth size='small' label='Số nhân viên dùng lịch này' value={formatDecimalHours(record.employees_count)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField fullWidth size='small' label='Số tài nguyên công việc' value={formatDecimalHours(record.work_resources_count)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField fullWidth size='small' label='Số ngày lễ liên quan' value={formatDecimalHours(record.associated_leaves_count)} disabled />
          </Grid>
        </>
      )}
    </Grid>
  )

  const attendanceTabContent = (
    <Box>
      <Typography variant='body2' sx={{ color: 'text.secondary', fontStyle: 'italic', mb: 3 }}>
        Các khung giờ làm việc của lịch này. Bật “Theo thời lượng” cho dòng cả ngày tính theo số giờ (như lịch
        40 giờ/tuần), tắt để khai giờ bắt đầu–kết thúc từng ca.
      </Typography>
      <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: '2px' }}>
        <Table
          size='small'
          stickyHeader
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
            }
          })}
        >
          <TableHead>
            <TableRow>
              <TableCell>{isVariable(calendarType) ? t.date : 'Thứ'}</TableCell>
              {isAttendanceColumnVisible('durationBased') && (
                <TableCell align='center'>{t.byDuration}</TableCell>
              )}
              {isAttendanceColumnVisible('hourFrom') && <TableCell>{t.fromTime}</TableCell>}
              {isAttendanceColumnVisible('hourTo') && <TableCell>{t.toTime}</TableCell>}
              {isAttendanceColumnVisible('durationHours') && <TableCell>{t.hours}</TableCell>}
              {isAttendanceColumnVisible('dayPeriod') && <TableCell>{t.session}</TableCell>}
              {isAttendanceColumnVisible('workEntryType') && <TableCell>{t.timeType}</TableCell>}
              <TableCell align='center'>{t.actions}</TableCell>
              {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề, sau cột Thao tác (Thứ/Ngày khóa, nhãn theo
                  calendarType — luôn tick trong popover). EN: Column-picker button in the last header cell, after
                  the Actions column (Weekday/Date locked, label by calendarType — always ticked in the popover). */}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'day', label: isVariable(calendarType) ? t.date : 'Thứ' }]}
                options={[
                  { key: 'durationBased', label: t.byDuration },
                  { key: 'hourFrom', label: t.fromTime },
                  { key: 'hourTo', label: t.toTime },
                  { key: 'durationHours', label: t.hours },
                  { key: 'dayPeriod', label: t.session },
                  { key: 'workEntryType', label: t.timeType }
                ]}
                isColumnVisible={isAttendanceColumnVisible}
                onToggleColumnVisible={toggleAttendanceColumnVisible}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {lines.map(line => {
              const computedDuration = line.durationBased
                ? Number(line.durationHours) || 0
                : Math.max(timeStringToDecimal(line.hourTo) - timeStringToDecimal(line.hourFrom), 0)

              const periodText = line.durationBased
                ? dayPeriodLabel(locale, line.dayPeriod)
                : dayPeriodLabel(locale, deriveDayPeriod(timeStringToDecimal(line.hourFrom) || 0))

              return (
                <TableRow key={line.key} hover>
                  <TableCell>
                    {isVariable(calendarType) ? (
                      <TextField
                        size='small'
                        type='date'
                        value={line.date}
                        onChange={event => updateLine(line.key, { date: event.target.value })}
                        disabled={saving}
                        InputLabelProps={{ shrink: true }}
                        sx={{ minWidth: 150 }}
                      />
                    ) : (
                      <Select
                        size='small'
                        value={line.dayOfWeek}
                        onChange={event => updateLine(line.key, { dayOfWeek: event.target.value })}
                        disabled={saving}
                        sx={{ minWidth: 130 }}
                      >
                        {WEEKDAY_OPTIONS(locale).map(option => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  </TableCell>
                  {isAttendanceColumnVisible('durationBased') && (
                    <TableCell align='center'>
                      <Switch
                        size='small'
                        checked={line.durationBased}
                        onChange={event => updateLine(line.key, { durationBased: event.target.checked })}
                        disabled={saving}
                        inputProps={{ 'aria-label': t.byDuration }}
                      />
                    </TableCell>
                  )}
                  {isAttendanceColumnVisible('hourFrom') && (
                    <TableCell>
                      {line.durationBased ? (
                        '—'
                      ) : (
                        <TextField
                          size='small'
                          type='time'
                          value={line.hourFrom}
                          onChange={event => updateLine(line.key, { hourFrom: event.target.value })}
                          disabled={saving}
                          InputLabelProps={{ shrink: true }}
                          sx={{ minWidth: 115 }}
                        />
                      )}
                    </TableCell>
                  )}
                  {isAttendanceColumnVisible('hourTo') && (
                    <TableCell>
                      {line.durationBased ? (
                        '—'
                      ) : (
                        <TextField
                          size='small'
                          type='time'
                          value={line.hourTo}
                          onChange={event => updateLine(line.key, { hourTo: event.target.value })}
                          disabled={saving}
                          InputLabelProps={{ shrink: true }}
                          sx={{ minWidth: 115 }}
                        />
                      )}
                    </TableCell>
                  )}
                  {isAttendanceColumnVisible('durationHours') && (
                    <TableCell>
                      {line.durationBased ? (
                        <TextField
                          size='small'
                          type='number'
                          value={line.durationHours}
                          onChange={event => updateLine(line.key, { durationHours: event.target.value })}
                          disabled={saving}
                          inputProps={{ min: 0, step: 'any' }}
                          sx={{ minWidth: 90 }}
                        />
                      ) : (
                        formatDecimalHours(computedDuration)
                      )}
                    </TableCell>
                  )}
                  {isAttendanceColumnVisible('dayPeriod') && (
                    <TableCell>
                      {line.durationBased ? (
                        <Select
                          size='small'
                          value={line.dayPeriod}
                          onChange={event => updateLine(line.key, { dayPeriod: event.target.value })}
                          disabled={saving}
                          sx={{ minWidth: 130 }}
                        >
                          {DAY_PERIOD_OPTIONS(locale).map(option => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                      ) : (
                        periodText
                      )}
                    </TableCell>
                  )}
                  {isAttendanceColumnVisible('workEntryType') && (
                    <TableCell>
                      <Select
                        size='small'
                        value={line.workEntryTypeId === '' ? '' : String(line.workEntryTypeId)}
                        onChange={event =>
                          updateLine(line.key, { workEntryTypeId: event.target.value === '' ? '' : Number(event.target.value) })
                        }
                        disabled={saving}
                        sx={{ minWidth: 160 }}
                      >
                        <MenuItem value=''>
                          <em>{t.noTypeAttached}</em>
                        </MenuItem>
                        {timeTypeOptions.map(type => (
                          <MenuItem key={type.id} value={String(type.id)}>
                            {type.code ? `${type.code} — ` : ''}
                            {type.name ?? `Loại #${type.id}`}
                          </MenuItem>
                        ))}
                      </Select>
                    </TableCell>
                  )}
                  <TableCell align='center'>
                    <Tooltip title={t.deleteWorkLine}>
                      <IconButton
                        color='error'
                        size='small'
                        onClick={() => removeLine(line.key)}
                        disabled={saving}
                        aria-label={t.deleteWorkLine}
                      >
                        <i className='tabler-trash' />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              )
            })}
            {lines.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={
                    1 +
                    (isAttendanceColumnVisible('durationBased') ? 1 : 0) +
                    (isAttendanceColumnVisible('hourFrom') ? 1 : 0) +
                    (isAttendanceColumnVisible('hourTo') ? 1 : 0) +
                    (isAttendanceColumnVisible('durationHours') ? 1 : 0) +
                    (isAttendanceColumnVisible('dayPeriod') ? 1 : 0) +
                    (isAttendanceColumnVisible('workEntryType') ? 1 : 0) +
                    1 +
                    1
                  }
                  align='center'
                  sx={{ py: 4, color: 'text.secondary' }}
                >{t.noWorkLinesHint}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mt: 2, flexWrap: 'wrap' }}>
        <Button variant='outlined' size='small' onClick={addLine} disabled={saving} startIcon={<i className='tabler-plus' />}>{t.addWorkLine}</Button>
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Tổng: {formatDecimalHours(summary.totalHours)} giờ trên {summary.distinctDays} ngày
          {summary.distinctDays > 0 ? ` (trung bình ${formatDecimalHours(summary.hoursPerDay)} giờ/ngày)` : ''}
        </Typography>
      </Box>
      {!isCreate && lines.length === 0 && (
        <Typography variant='body2' sx={{ color: 'warning.main', mt: 2 }}>
          Chưa tải được dòng giờ làm việc nào của lịch này — lưu ngay sẽ thay toàn bộ dòng giờ bằng danh sách trống.
          Hãy tải lại trang trước khi lưu nếu lịch này vốn có khung giờ.
        </Typography>
      )}
    </Box>
  )

  const tabs = [
    { value: 'general', label: t.generalInfo, icon: 'tabler-info-circle', content: generalTabContent },
    { value: 'hours', label: 'Giờ làm việc', icon: 'tabler-clock', content: attendanceTabContent }
  ]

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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem) như sườn trang chi tiết nhân viên.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the employee-detail skeleton.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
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
            {isCreate ? t.createSchedule : `Chi tiết lịch làm việc${record?.name ? ` ${record.name}` : ''}`}
          </Typography>
          {record && (
            <Chip
              size='small'
              label={record.active === false ? 'Đã lưu trữ' : 'Đang dùng'}
              color={record.active !== false ? 'success' : 'default'}
              variant='outlined'
            />
          )}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Tooltip title={saveLabel}>
            <span>
              <IconButton
                onClick={handleSave}
                disabled={saving || !name.trim()}
                aria-label={saveLabel}
                sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
              >
                {saving ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-device-floppy' />}
              </IconButton>
            </span>
          </Tooltip>
          <UserHistoryToggleButton />
        </Box>
      </Box>

      {isCreate && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          Lịch làm việc mới sẽ được tạo qua POST {erpUrl}/api/config/resource-calendars. Chỉ tên lịch là bắt buộc;
          khai các dòng giờ ở tab Giờ làm việc.
        </Typography>
      )}

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity='success' sx={{ mt: 3 }}>
          {success}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, mt: 4 }}>
          <OdooTabs tabGap='2px' strongTabColors roundedTabCorners tabHeight={38} defaultValue='general' tabs={tabs} />
        </Box>
      </Box>
    </Card>
  )
}

export default LichLamViecDetail
