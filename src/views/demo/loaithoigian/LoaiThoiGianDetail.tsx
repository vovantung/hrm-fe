'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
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
import type { SelectChangeEvent } from '@mui/material/Select'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { fetchAllMasterDataRows } from '@/views/demo/nghiphep/timeOffUtils'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import type { OdooTabItem } from '@/components/erp/OdooTabs'

// Util Imports (local)
import {
  COLOR_OPTIONS,
  COUNT_AS_OPTIONS,
  COUNT_DAYS_AS_OPTIONS,
  REQUEST_UNIT_OPTIONS,
  ROUND_DAYS_OPTIONS,
  UNIT_OF_MEASURE_OPTIONS,
  VALIDATION_TYPE_OPTIONS,
  formatCompactNumber
} from './loaiThoiGianTypes'
import type { CountryRowType, SalaryCategoryRowType, TimeTypeRecordType } from './loaiThoiGianTypes'

// VI: Chuẩn hoá giá trị legacy (nếu DB còn từ vựng DTO cũ) về selection Odoo hiện hành trước khi nạp ô chọn,
//     để form không trống khi sửa bản ghi cũ. BE cũng chuẩn hoá lại khi lưu.
// EN: Normalize legacy values (if the DB still holds old-DTO vocabulary) to current Odoo selections before
//     filling selects, so editing an old record never shows a blank select. The BE re-normalizes on save.
function normalizeCountAs(value?: string | null): string {
  if (value === 'work') return 'working_time'
  if (value === 'leave') return 'absence'

  return value || 'working_time'
}

function normalizeUnit(value?: string | null): string {
  if (value === 'days') return 'day'
  if (value === 'hours') return 'hour'

  return value || 'day'
}

function normalizeRound(value?: string | null): string {
  if (value === 'half') return 'HALF-UP'
  if (value === 'day') return 'DOWN'

  return value || 'HALF-UP'
}

// VI: Trang chi tiết loại thời gian (Time Type, `hr.work.entry.type`) và tạo mới — cùng một form theo sườn
//     trang chi tiết nhân viên (header cố định quay lại + Lưu, notebook tab cuộn trong Card cao cố định).
//     Cấu trúc tab theo form Odoo action 854 đã đo live: Thông tin chung (nhận diện + khả năng chọn) |
//     Tính lương (tỷ lệ trả lương, làm tròn, nhóm lương, mô tả) | Ngày nghỉ (chỉ hiện khi chọn được trong
//     Time Off). Không có timeTypeId = tạo mới; có = sửa. ⚠️ BE saveWorkEntryType() ghi đè mọi field trong
//     DTO: các field không có trên form Odoo (unpaid, is_extra_hours) được echo từ bản ghi gốc; nhóm lương
//     chỉ gửi khi đã đọc được danh sách hiện tại (null = giữ nguyên ở BE).
// EN: Time type detail (`hr.work.entry.type`) and creation — one shared form on the employee-detail skeleton
//     (fixed back + Save header, tab notebook scrolling inside the fixed-height Card). Structure follows the
//     live-measured Odoo action-854 form: General (identification + selectability) | Payroll (pay rate,
//     rounding, salary categories, description) | Time Off (only when selectable in Time Off). No timeTypeId
//     = create; with one = edit. ⚠️ BE saveWorkEntryType() overwrites every DTO field: fields absent from the
//     Odoo form (unpaid, is_extra_hours) are echoed from the original record; salary categories are sent only
//     after the current lists were read (null = keep at the BE).
const LoaiThoiGianDetail = ({ timeTypeId }: { timeTypeId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !timeTypeId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<TimeTypeRecordType | null>(null)
  const [countries, setCountries] = useState<CountryRowType[]>([])
  const [salaryCategories, setSalaryCategories] = useState<SalaryCategoryRowType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [displayCode, setDisplayCode] = useState<string>('')
  const [externalCode, setExternalCode] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [countAs, setCountAs] = useState<string>('working_time')
  const [unitOfMeasure, setUnitOfMeasure] = useState<string>('day')
  const [requestUnit, setRequestUnit] = useState<string>('day')
  const [roundDaysType, setRoundDaysType] = useState<string>('HALF-UP')
  const [leaveValidationType, setLeaveValidationType] = useState<string>('no_validation')
  const [allocationValidationType, setAllocationValidationType] = useState<string>('no_validation')
  const [countDaysAs, setCountDaysAs] = useState<string>('working')
  const [countryId, setCountryId] = useState<string>('')
  const [color, setColor] = useState<string>('0')
  const [sequence, setSequence] = useState<string>('10')
  const [amountRatePercent, setAmountRatePercent] = useState<string>('100')
  const [maxAllowedNegative, setMaxAllowedNegative] = useState<string>('0')

  const [employeeRequests, setEmployeeRequests] = useState<boolean>(false)
  const [requiresAllocation, setRequiresAllocation] = useState<boolean>(false)
  const [timeOffSelectable, setTimeOffSelectable] = useState<boolean>(true)
  const [resourceCalendarSelectable, setResourceCalendarSelectable] = useState<boolean>(true)
  const [supportDocument, setSupportDocument] = useState<boolean>(false)
  const [allowRequestOnTop, setAllowRequestOnTop] = useState<boolean>(false)
  const [elligibleForAccrualRate, setElligibleForAccrualRate] = useState<boolean>(true)
  const [allowsNegative, setAllowsNegative] = useState<boolean>(false)
  const [includePublicHolidays, setIncludePublicHolidays] = useState<boolean>(false)
  const [displayHours, setDisplayHours] = useState<boolean>(false)
  const [createCalendarMeeting, setCreateCalendarMeeting] = useState<boolean>(true)
  const [hideOnDashboard, setHideOnDashboard] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(true)

  const [categoryIds, setCategoryIds] = useState<number[]>([])
  const [optionalCategoryIds, setOptionalCategoryIds] = useState<number[]>([])
  const [categoriesLoaded, setCategoriesLoaded] = useState<boolean>(false)

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Quốc gia và nhóm lương là nguồn phụ cho ô chọn — tải nền, lỗi không chặn form.
    // EN: Countries and salary categories feed selects — loaded in the background, failures never block the form.
    void fetchAllMasterDataRows<CountryRowType>(erpUrl, 'countries')
      .then(setCountries)
      .catch(() => undefined)
    void fetchAllMasterDataRows<SalaryCategoryRowType>(erpUrl, 'salary-rule-categories')
      .then(setSalaryCategories)
      .catch(() => undefined)

    if (isCreate) {
      setCategoriesLoaded(true)
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/work-entry-types/${timeTypeId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const typeRecord = json?.data as TimeTypeRecordType

      setRecord(typeRecord)
      setName(typeRecord?.name ?? '')
      setCode(typeRecord?.code ?? '')
      setDisplayCode(typeRecord?.display_code ?? '')
      setExternalCode(typeRecord?.external_code ?? '')
      setDescription(typeRecord?.description ?? '')
      setCountAs(normalizeCountAs(typeRecord?.count_as))
      setUnitOfMeasure(normalizeUnit(typeRecord?.unit_of_measure))
      setRequestUnit(typeRecord?.request_unit || 'day')
      setRoundDaysType(normalizeRound(typeRecord?.round_days_type))
      setLeaveValidationType(typeRecord?.leave_validation_type || 'no_validation')
      setAllocationValidationType(typeRecord?.allocation_validation_type || 'no_validation')
      setCountDaysAs(typeRecord?.count_days_as || 'working')
      setCountryId(typeRecord?.country_id != null ? String(typeRecord.country_id) : '')
      setColor(typeRecord?.color != null ? String(typeRecord.color) : '0')
      setSequence(typeRecord?.sequence != null ? String(typeRecord.sequence) : '10')
      setAmountRatePercent(String(Number((Number(typeRecord?.amount_rate ?? 1) * 100).toFixed(4))))
      setMaxAllowedNegative(typeRecord?.max_allowed_negative != null ? String(typeRecord.max_allowed_negative) : '0')
      setEmployeeRequests(Boolean(typeRecord?.employee_requests))
      setRequiresAllocation(Boolean(typeRecord?.requires_allocation))
      setTimeOffSelectable(Boolean(typeRecord?.time_off_selectable))
      setResourceCalendarSelectable(Boolean(typeRecord?.resource_calendar_selectable))
      setSupportDocument(Boolean(typeRecord?.support_document))
      setAllowRequestOnTop(Boolean(typeRecord?.allow_request_on_top))
      setElligibleForAccrualRate(Boolean(typeRecord?.elligible_for_accrual_rate ?? true))
      setAllowsNegative(Boolean(typeRecord?.allows_negative))
      setIncludePublicHolidays(Boolean(typeRecord?.include_public_holidays_in_duration))
      setDisplayHours(Boolean(typeRecord?.display_hours))
      setCreateCalendarMeeting(Boolean(typeRecord?.create_calendar_meeting ?? true))
      setHideOnDashboard(Boolean(typeRecord?.hide_on_dashboard))
      setActive(Boolean(typeRecord?.active ?? true))

      // VI: Đọc nhóm lương hiện tại qua endpoint riêng (như thuế của Sản phẩm); chỉ khi đọc thành công mới
      //     đánh dấu đã tải — khi lưu sẽ chỉ gửi kèm nếu đã tải được, tránh xoá nhầm quan hệ cũ.
      // EN: Read current salary categories via the dedicated endpoint (like product taxes); only a successful
      //     read marks them loaded — saving sends them only then, avoiding accidental clearing of relations.
      try {
        const catRes = await fetch(`${erpUrl}/api/config/work-entry-types/${timeTypeId}/categories`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const catJson = await catRes.json().catch(() => null)

        if (catRes.ok && catJson?.success !== false) {
          setCategoryIds((catJson?.data?.categoryIds ?? []) as number[])
          setOptionalCategoryIds((catJson?.data?.optionalCategoryIds ?? []) as number[])
          setCategoriesLoaded(true)
        }
      } catch {
        // VI: Bỏ qua — ô nhóm lương giữ trống và payload khi lưu không kèm categoryIds (BE giữ nguyên quan hệ cũ).
        // EN: Ignore — category selects stay empty and the save payload omits categoryIds (BE keeps old relations).
      }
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
  }, [timeTypeId])

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError(t.timeTypeNameRequired)

      return
    }

    if (!code.trim()) {
      setSuccess('')
      setError(t.timeTypeCodeRequired)

      return
    }

    const ratePercent = Number(amountRatePercent)

    if (!Number.isFinite(ratePercent) || ratePercent < 0) {
      setSuccess('')
      setError(t.payRateMustBeNonNegative)

      return
    }

    const maxNegative = Number(maxAllowedNegative)

    if (!Number.isFinite(maxNegative) || maxNegative < 0) {
      setSuccess('')
      setError(t.maxNegativeDaysHoursMustBeNonNegative)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo WorkEntryTypeConfigRequest phía Java (selection Odoo, amount_rate phân số).
    //     unpaid/is_extra_hours không có trên form Odoo — echo từ bản ghi gốc để không bị ghi đè.
    // EN: Payload per the Java WorkEntryTypeConfigRequest (Odoo selections, fractional amount_rate).
    //     unpaid/is_extra_hours are absent from the Odoo form — echoed from the original record.
    const payload = {
      name: name.trim(),
      code: code.trim(),
      displayCode: displayCode.trim() || null,
      externalCode: externalCode.trim() || null,
      description: description.trim() || null,
      countAs,
      requestUnit,
      unitOfMeasure,
      roundDaysType,
      leaveValidationType,
      allocationValidationType,
      countDaysAs,
      employeeRequests,
      requiresAllocation,
      unpaid: Boolean(record?.unpaid),
      extraHours: Boolean(record?.is_extra_hours),
      timeOffSelectable,
      resourceCalendarSelectable,
      supportDocument,
      allowRequestOnTop,
      elligibleForAccrualRate,
      allowsNegative,
      maxAllowedNegative: Math.trunc(maxNegative),
      includePublicHolidaysInDuration: includePublicHolidays,
      displayHours,
      createCalendarMeeting,
      hideOnDashboard,
      color: Number(color),
      amountRate: ratePercent / 100,
      sequence: Math.trunc(Number(sequence) || 0),
      countryId: countryId ? Number(countryId) : null,
      active,
      ...(categoriesLoaded ? { categoryIds, optionalCategoryIds } : {})
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/work-entry-types` : `${erpUrl}/api/config/work-entry-types/${record?.id}`,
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

      if (isCreate) {
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess(t.timeTypeSaved)
        setRecord({ ...(record as TimeTypeRecordType), name: name.trim(), code: code.trim() })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveTimeTypeFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createTimeType : t.saveChangesLabel

  // VI: Ô công tắc trong lưới form (mẫu Nhân viên/TaiKhoanDetail) — nhãn đầy đủ, ô nhập disabled khi đang lưu.
  // EN: Switch cell in the form grid (employee/account-detail pattern) — full label, disabled while saving.
  const renderSwitchField = (
    label: string,
    checked: boolean,
    onChange: (value: boolean) => void,
    disabled = false
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={event => onChange(event.target.checked)} disabled={saving || disabled} size='small' />}
        label={label}
      />
    </Grid>
  )

  const renderSelectField = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: { value: string; label: string }[],
    disabled = false
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={saving || disabled}>
          {options.map(option => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Grid>
  )

  const renderMultiCategorySelect = (
    label: string,
    value: number[],
    onChange: (value: number[]) => void
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select
          multiple
          label={label}
          value={value}
          onChange={(event: SelectChangeEvent<number[]>) => onChange(event.target.value as number[])}
          disabled={saving || !categoriesLoaded}
          renderValue={selected =>
            (selected as number[])
              .map(id => salaryCategories.find(category => category.id === id)?.name ?? `#${id}`)
              .join(', ')
          }
        >
          {salaryCategories.map(category => (
            <MenuItem key={category.id} value={category.id}>
              {category.name ?? t.timeTypeGroupIdLabel(category.id)}
              {category.code ? ` (${category.code})` : ''}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Grid>
  )

  const isHourRequest = requestUnit === 'hour'

  const generalTabContent = (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
        <TextField
          fullWidth
          size='small'
          label={t.timeTypeName}
          placeholder='VD: Paid Time Off, Sick Leave, Work From Home'
          value={name}
          onChange={event => setName(event.target.value)}
          disabled={saving}
          required
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.code}
          placeholder='VD: 002.00, 128.00, LEAVE120…'
          value={code}
          onChange={event => setCode(event.target.value)}
          disabled={saving}
          required
        />
      </Grid>
      {renderSelectField(t.countsAs, countAs, setCountAs, COUNT_AS_OPTIONS(locale))}
      {renderSelectField(t.unit, unitOfMeasure, setUnitOfMeasure, UNIT_OF_MEASURE_OPTIONS(locale))}
      {renderSelectField(t.durationType, requestUnit, setRequestUnit, REQUEST_UNIT_OPTIONS(locale))}
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.country}</InputLabel>
          <Select label={t.country} value={countryId} onChange={event => setCountryId(event.target.value)} disabled={saving}>
            <MenuItem value=''>
              <em>{t.allCountriesOption}</em>
            </MenuItem>
            {countries.map(country => (
              <MenuItem key={country.id} value={String(country.id)}>
                {country.name ?? t.countryIdLabel(country.id)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.displayCodeLabel}
          placeholder={t.timeTypeCodeExample}
          value={displayCode}
          onChange={event => setDisplayCode(event.target.value)}
          disabled={saving}
          inputProps={{ maxLength: 3 }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.displayColor}</InputLabel>
          <Select label={t.displayColor} value={color} onChange={event => setColor(event.target.value)} disabled={saving}>
            {COLOR_OPTIONS(locale).map(option => (
              <MenuItem key={option.value} value={String(option.value)}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label={t.sequenceLabel}
          value={sequence}
          onChange={event => setSequence(event.target.value)}
          disabled={saving}
        />
      </Grid>
      {renderSwitchField(t.selectableInWorkScheduleLabel, resourceCalendarSelectable, setResourceCalendarSelectable)}
      {renderSwitchField(t.selectableWhenCreatingLeaveLabel, timeOffSelectable, setTimeOffSelectable)}
      {renderSwitchField(t.active, active, setActive)}
      {record && (
        <>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField fullWidth size='small' label={t.allocationCountLabel} value={formatCompactNumber(locale, record.allocation_count)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField fullWidth size='small' label={t.groupLeaveDaysLabel} value={formatCompactNumber(locale, record.group_days_leave)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField fullWidth size='small' label={t.maximumLeaveDaysLabel} value={formatCompactNumber(locale, record.max_leaves)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField fullWidth size='small' label={t.leaveDaysTakenLabel} value={formatCompactNumber(locale, record.leaves_taken)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField fullWidth size='small' label={t.remainingLeaveDaysLabel} value={formatCompactNumber(locale, record.virtual_remaining_leaves)} disabled />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField fullWidth size='small' label={t.isOvertimeHoursLabel} value={record.is_extra_hours ? t.credit : t.no} disabled />
          </Grid>
        </>
      )}
    </Grid>
  )

  const payrollTabContent = (
    <Box>
      <Typography variant='body2' sx={{ color: 'text.secondary', fontStyle: 'italic', mb: 3 }}>
        {t.workEntryTypePayrollImpactNote}
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <TextField
            fullWidth
            size='small'
            type='number'
            label={t.payRatePercentLabel}
            helperText={t.payRateHint}
            value={amountRatePercent}
            onChange={event => setAmountRatePercent(event.target.value)}
            disabled={saving}
            inputProps={{ min: 0, step: 'any' }}
          />
        </Grid>
        {renderSwitchField(t.showHoursOnPayslipLabel, displayHours, setDisplayHours, isHourRequest)}
        {renderSelectField(t.roundDaysLabel, roundDaysType, setRoundDaysType, ROUND_DAYS_OPTIONS(locale), isHourRequest)}
        {renderMultiCategorySelect(t.salaryRuleCategoryFull, categoryIds, setCategoryIds)}
        {renderMultiCategorySelect(t.optionalSalaryGroupLabel, optionalCategoryIds, setOptionalCategoryIds)}
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <TextField
            fullWidth
            size='small'
            label={t.externalExportCodeLabel}
            placeholder={t.manualExportCodeLabel}
            value={externalCode}
            onChange={event => setExternalCode(event.target.value)}
            disabled={saving}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            size='small'
            multiline
            rows={4}
            label={t.description}
            placeholder={t.timeTypeDescriptionHint}
            value={description}
            onChange={event => setDescription(event.target.value)}
            disabled={saving}
          />
        </Grid>
      </Grid>
      {!categoriesLoaded && !isCreate && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          {t.salaryRuleGroupsLoadFailedNote}
        </Typography>
      )}
    </Box>
  )

  const timeOffTabContent = (
    <Box>
      <Typography variant='body2' sx={{ color: 'text.secondary', fontStyle: 'italic', mb: 3 }}>
        {t.workEntryTypeConfigNote}
      </Typography>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>{t.leaveRequestDoc}</Typography>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {renderSelectField(t.leaveRequestApprovalLabel, leaveValidationType, setLeaveValidationType, VALIDATION_TYPE_OPTIONS(locale))}
      </Grid>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>{t.allocationWord}</Typography>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {renderSwitchField(t.allocationRequestLabel, requiresAllocation, setRequiresAllocation)}
        {renderSwitchField(t.allowEmployeeRequestLabel, employeeRequests, setEmployeeRequests, !requiresAllocation)}
        {requiresAllocation &&
          employeeRequests &&
          renderSelectField(t.allocationApprovalLabel, allocationValidationType, setAllocationValidationType, VALIDATION_TYPE_OPTIONS(locale))}
      </Grid>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>{t.configurationHeading}</Typography>
      <Grid container spacing={3}>
        {renderSwitchField(t.allowNegativeBeyondAllocationLabel, allowsNegative, setAllowsNegative, !requiresAllocation)}
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <TextField
            fullWidth
            size='small'
            type='number'
            label={unitOfMeasure === 'hour' ? t.maxNegativeHoursLabel : t.maxNegativeDaysLabel}
            value={maxAllowedNegative}
            onChange={event => setMaxAllowedNegative(event.target.value)}
            disabled={saving || !allowsNegative}
            inputProps={{ min: 0, step: 1 }}
          />
        </Grid>
        {renderSelectField(t.calculateDaysByLabel, countDaysAs, setCountDaysAs, COUNT_DAYS_AS_OPTIONS(locale))}
        {renderSwitchField(t.includeHolidaysInDurationLabel, includePublicHolidays, setIncludePublicHolidays)}
        {renderSwitchField(t.hideOnDashboardLabel, hideOnDashboard, setHideOnDashboard)}
        {renderSwitchField(t.requiresSupportingDocumentLabel, supportDocument, setSupportDocument)}
        {renderSwitchField(
          t.countedOnAccrualLabel,
          elligibleForAccrualRate,
          setElligibleForAccrualRate,
          countAs !== 'absence'
        )}
        {renderSwitchField(t.allowOverlappingLeaveLabel, allowRequestOnTop, setAllowRequestOnTop, countAs === 'absence')}
        {renderSwitchField(t.showLeaveOnCalendarLabel, createCalendarMeeting, setCreateCalendarMeeting, countAs === 'absence')}
      </Grid>
    </Box>
  )

  const tabs: OdooTabItem[] = [
    { value: 'general', label: t.generalInfo, icon: 'tabler-info-circle', content: generalTabContent },
    { value: 'payroll', label: t.payrollCalcTab, icon: 'tabler-cash', content: payrollTabContent },
    ...(timeOffSelectable
      ? [{ value: 'timeoff', label: t.leaveDate, icon: 'tabler-calendar-off', content: timeOffTabContent } as OdooTabItem]
      : [])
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
            {isCreate ? t.createTimeType : `${t.workEntryTypeDetailsTitle}${record?.name ? ` ${record.name}` : ''}`}
          </Typography>
          {record && (
            <Chip
              size='small'
              label={record.active === false ? t.archivedLabel : t.inUseLabel}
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
                disabled={saving || !name.trim() || !code.trim()}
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
          {t.newWorkEntryTypeNote(erpUrl)}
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

export default LoaiThoiGianDetail
