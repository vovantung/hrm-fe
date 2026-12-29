'use client'

// React Imports
import type { ReactNode } from 'react'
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
import Switch from '@mui/material/Switch'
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
import { useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'

// VI: Bản ghi chi tiết nhân viên (GET /api/config/employees/{id}) trả toàn bộ cột bảng hr_employee theo snake_case.
// EN: Employee detail record (GET /api/config/employees/{id}) returns every hr_employee column in snake_case.
type EmployeeRecordType = {
  id: number
  name?: string | null
  company_id?: number | null
  work_contact_id?: number | null
  user_id?: number | null
  hr_responsible_id?: number | null
  coach_id?: number | null
  attendance_manager_id?: number | null
  leave_manager_id?: number | null
  department_id?: number | null
  job_id?: number | null
  employee_type_id?: number | null
  resource_calendar_id?: number | null
  work_location_id?: number | null
  work_location_name?: string | null
  structure_id?: number | null
  structure_type_id?: number | null
  wage?: number | null
  wage_type?: string | null
  schedule_pay?: string | null
  hourly_wage?: number | null
  attendance_based?: boolean | null
  primary_bank_account_id?: number | null
  is_trusted_bank_account?: boolean | null
  is_in_contract?: boolean | null
  work_email?: string | null
  work_phone?: string | null
  job_title?: string | null
  date_start?: string | null
  contract_date_start?: string | null
  contract_date_end?: string | null
  active?: boolean | null
  active_employee?: boolean | null
  attendance_state?: string | null
  birthday?: string | null
  marital?: string | null
  identification_id?: string | null
  passport_id?: string | null
  country_code?: string | null
  place_of_birth?: string | null
  private_street?: string | null
  private_city?: string | null
  private_zip?: string | null
  private_country_id?: number | null
  emergency_contact?: string | null
  emergency_phone?: string | null
  child_count?: number | null
  children?: number | null
  driving_license?: string | null
  certificate?: string | null
  current_leave_state?: string | null
  last_check_in?: string | null
  last_check_out?: string | null
  last_attendance_worked_hours?: number | null
  allocation_remaining_display?: string | null
  allocations_count?: number | null
  holidays?: number | null
}

type OptionType = {
  id: number
  name?: string | null
}

type WorkContactType = {
  id: number
  name?: string | null
  email?: string | null
  phone?: string | null
  street?: string | null
  city?: string | null
}

// VI: DTO phía Java (EmployeeConfigRequest) nhận ngày kiểu LocalDate "yyyy-MM-dd",
//     còn bản ghi chi tiết trả datetime ISO theo UTC — phải quy đổi sang ngày Việt Nam trước khi gửi lại.
// EN: The Java DTO (EmployeeConfigRequest) takes LocalDate "yyyy-MM-dd", while detail records return
//     ISO datetimes in UTC — convert to the Vietnam date before sending them back.
function toDateOnly(value?: string | null): string | null {
  if (!value) return null

  const dateOnly = value.slice(0, 10)

  if (!value.includes('T')) {
    return dateOnly
  }

  const parsed = new Date(value)

  if (Number.isNaN(parsed.getTime())) {
    return dateOnly
  }

  return parsed.toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })
}

function blankToNull(value: string): string | null {
  const trimmed = value.trim()

  return trimmed ? trimmed : null
}

function toNameMap(options: OptionType[]): Record<number, string> {
  return Object.fromEntries(options.filter(option => option.name).map(option => [option.id, option.name as string]))
}

// VI: Tra tên theo id từ danh mục đã tải; chưa tải được hoặc không có tên thì hiện #id để không mất thông tin.
// EN: Resolve a name by id from a loaded catalog; fall back to #id so information is never lost.
function nameOf(map: Record<number, string>, id?: number | null): string {
  if (id == null) return '—'

  return map[id] ?? `#${id}`
}

function formatDateOnly(value?: string | null): string {
  const dateOnly = toDateOnly(value)

  return dateOnly ?? '—'
}

function formatDateTime(value?: string | null): string {
  if (!value) return '—'

  const parsed = new Date(value)

  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString('vi-VN')
}

function maritalLabel(t: ReturnType<typeof useUiText>, value?: string | null): string {
  if (!value) return '—'

  const labels: Record<string, string> = {
    single: t.singleMaritalStatusLabel,
    married: t.marriedMaritalStatusLabel,
    divorced: t.divorcedMaritalStatusLabel,
    widowed: t.widowedMaritalStatusLabel
  }

  return labels[value] ?? value
}

function attendanceStateLabel(t: ReturnType<typeof useUiText>, value?: string | null): string {
  if (!value) return '—'

  const labels: Record<string, string> = {
    checked_in: t.checkedInLabel,
    checked_out: t.checkedOutLabel
  }

  return labels[value] ?? value
}

// VI: Trường chỉ xem (disabled) dùng cho các thông tin API hiện chưa cho sửa — trình bày giống ô nhập để đồng nhất giao diện.
// EN: Read-only (disabled) field for information the API cannot edit yet — rendered like an input for a consistent UI.
const ReadOnlyField = ({ label, value }: { label: string; value: ReactNode }) => (
  <TextField
    fullWidth
    size='small'
    disabled
    label={label}
    value={value ?? '—'}
    InputProps={{ readOnly: true }}
    InputLabelProps={{ shrink: true }}
  />
)

// VI: Trang chi tiết nhân viên (chế độ sửa) và tạo mới nhân viên (khi không truyền employeeId) — dùng chung một form dạng tab kiểu Odoo.
//     Sửa: PUT /api/config/employees/{id} · Tạo mới: POST /api/config/employees.
// ⚠️ PUT phía Java ghi đè TOÀN BỘ field từ DTO: field không gửi sẽ thành null/mặc định
//    (workContactId null sẽ tạo đối tác mới!). Vì vậy payload phải gửi lại mọi field giữ nguyên
//    không sửa trên form (companyId, workContactId, userId, lịch làm việc, cấu trúc lương…) lấy từ bản ghi gốc.
// EN: Employee detail page (edit mode) and employee creation (no employeeId) — one shared Odoo-style tabbed form.
// ⚠️ The Java PUT overwrites EVERY field from the DTO: fields not sent become null/default
//    (a null workContactId creates a NEW partner!). The payload must echo back every preserved
//    field that is not edited on this form, taken from the original record.
const NhanVienDetail = ({ employeeId }: { employeeId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  // VI: Không có employeeId = chế độ tạo mới (route /employees/create); có employeeId = chế độ sửa chi tiết.
  // EN: No employeeId = create mode (route /employees/create); with employeeId = edit/detail mode.
  const isCreate = !employeeId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<EmployeeRecordType | null>(null)
  const [departments, setDepartments] = useState<OptionType[]>([])
  const [jobs, setJobs] = useState<OptionType[]>([])
  const [employeeNames, setEmployeeNames] = useState<Record<number, string>>({})
  const [calendarNames, setCalendarNames] = useState<Record<number, string>>({})
  const [structureNames, setStructureNames] = useState<Record<number, string>>({})
  const [structureTypeNames, setStructureTypeNames] = useState<Record<number, string>>({})
  const [workContact, setWorkContact] = useState<WorkContactType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  // Form state — các field được sửa trên giao diện, nằm rải trên các tab nhưng dùng chung một state
  // (đổi '' thành null khi gửi payload). Nhấn Lưu (ở header, luôn thấy được) là lưu mọi tab cùng lúc.
  const [name, setName] = useState<string>('')
  const [workEmail, setWorkEmail] = useState<string>('')
  const [workPhone, setWorkPhone] = useState<string>('')

  // VI: Chức danh hiện tại không còn ô nhập trên giao diện (theo yêu cầu) — state vẫn giữ giá trị từ bản ghi
  //     và vẫn gửi trong payload để không bị PUT ghi đè thành null.
  // EN: Job title no longer has a form field (as requested) — the state still holds the record value
  //     and is still sent in the payload so PUT cannot overwrite it with null.
  const [jobTitle, setJobTitle] = useState<string>('')
  const [departmentId, setDepartmentId] = useState<string>('')
  const [jobId, setJobId] = useState<string>('')
  const [wage, setWage] = useState<string>('')
  const [hourlyWage, setHourlyWage] = useState<string>('')
  const [wageType, setWageType] = useState<string>('monthly')
  const [schedulePay, setSchedulePay] = useState<string>('monthly')
  const [dateStart, setDateStart] = useState<string>('')
  const [contractDateStart, setContractDateStart] = useState<string>('')
  const [contractDateEnd, setContractDateEnd] = useState<string>('')
  const [attendanceBased, setAttendanceBased] = useState<boolean>(false)
  const [inContract, setInContract] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(true)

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

  async function fetchWorkContact(partnerId: number) {
    try {
      const res = await fetch(`${erpUrl}/api/config/partners/${partnerId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return

      const json = await res.json()

      setWorkContact(json?.data as WorkContactType)
    } catch {
      // VI: Liên hệ công việc là thông tin hiển thị phụ — lỗi thì bỏ qua, các phần khác vẫn hoạt động.
      // EN: The work contact is auxiliary display information — ignore failures, the rest still works.
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Chế độ tạo mới không tải bản ghi — chỉ tải danh mục phòng ban/công việc cho các ô select.
    // EN: Create mode loads no record — only the department/job catalogs for the selects.
    if (isCreate) {
      const [departmentOptions, jobOptions] = await Promise.all([
        fetchOptions('departments'),
        fetchOptions('jobs')
      ])

      setDepartments(departmentOptions)
      setJobs(jobOptions)
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/employees/${employeeId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const employee = json?.data as EmployeeRecordType

      setRecord(employee)
      setName(employee?.name ?? '')
      setWorkEmail(employee?.work_email ?? '')
      setWorkPhone(employee?.work_phone ?? '')
      setJobTitle(employee?.job_title ?? '')
      setDepartmentId(employee?.department_id != null ? String(employee.department_id) : '')
      setJobId(employee?.job_id != null ? String(employee.job_id) : '')
      setWage(employee?.wage != null ? String(employee.wage) : '')
      setHourlyWage(employee?.hourly_wage != null ? String(employee.hourly_wage) : '')
      setWageType(employee?.wage_type || 'monthly')
      setSchedulePay(employee?.schedule_pay || 'monthly')
      setDateStart(toDateOnly(employee?.date_start) ?? '')
      setContractDateStart(toDateOnly(employee?.contract_date_start) ?? '')
      setContractDateEnd(toDateOnly(employee?.contract_date_end) ?? '')
      setAttendanceBased(Boolean(employee?.attendance_based))
      setInContract(Boolean(employee?.is_in_contract))
      setActive(Boolean(employee?.active_employee ?? employee?.active ?? true))

      const [departmentOptions, jobOptions, employeeOptions, calendarOptions, structureOptions, structureTypeOptions] =
        await Promise.all([
          fetchOptions('departments'),
          fetchOptions('jobs'),
          fetchOptions('employees'),
          fetchOptions('resource-calendars'),
          fetchOptions('payroll-structures'),
          fetchOptions('payroll-structure-types')
        ])

      setDepartments(departmentOptions)
      setJobs(jobOptions)
      setEmployeeNames(toNameMap(employeeOptions))
      setCalendarNames(toNameMap(calendarOptions))
      setStructureNames(toNameMap(structureOptions))
      setStructureTypeNames(toNameMap(structureTypeOptions))

      if (employee?.work_contact_id != null) {
        fetchWorkContact(employee.work_contact_id)
      }
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setRecord(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employeeId])

  async function handleSave() {
    if (!isCreate && !record) return

    if (!name.trim()) {
      setSuccess('')
      setError(t.employeeFullNameRequiredError)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    const wageValue = wage.trim() === '' ? null : Number(wage)

    if (wageValue !== null && (Number.isNaN(wageValue) || wageValue < 0)) {
      setError(t.invalidSalaryError)
      setSaving(false)

      return
    }

    const hourlyValue = hourlyWage.trim() === '' ? null : Number(hourlyWage)

    if (hourlyValue !== null && (Number.isNaN(hourlyValue) || hourlyValue < 0)) {
      setError(t.invalidHourlySalaryError)
      setSaving(false)

      return
    }

    // VI: Chế độ tạo mới: POST với các field trên form — backend tự tạo đối tác liên hệ,
    //     công ty/người phụ trách mặc định và lịch làm việc mặc định của công ty.
    // EN: Create mode: POST with the form fields — the backend creates the work-contact partner,
    //     default company/responsible user and the company default work calendar.
    if (isCreate) {
      const createPayload = {
        name: name.trim(),
        workEmail: blankToNull(workEmail),
        workPhone: blankToNull(workPhone),
        jobTitle: blankToNull(jobTitle),
        departmentId: departmentId ? Number(departmentId) : null,
        jobId: jobId ? Number(jobId) : null,
        wage: wageValue,
        hourlyWage: hourlyValue,
        wageType: wageType || 'monthly',
        schedulePay: schedulePay || 'monthly',
        dateStart: dateStart || null,
        contractDateStart: contractDateStart || dateStart || null,
        contractDateEnd: contractDateEnd || null,
        attendanceBased,
        inContract,
        active
      }

      try {
        const res = await fetch(`${erpUrl}/api/config/employees`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(createPayload)
        })

        const json = await res.json().catch(() => null)

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || t.erpApiHttpError(res.status))
        }

        const newId = json?.data?.id

        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của nhân viên vừa tạo.
        // EN: On success, navigate straight to the new employee's detail page.
        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } catch (exception) {
        setError(exception instanceof Error ? exception.message : t.createEmployeeFailedMessage)
      } finally {
        setSaving(false)
      }

      return
    }

    if (!record) return

    // VI: Payload PUT — field sửa từ form (nằm trên mọi tab) + field giữ nguyên từ bản ghi gốc (xem cảnh báo đầu file).
    //     Ngày tháng: ô ngày để trống thì giữ ngày cũ, không để backend tự điền "hôm nay".
    // EN: PUT payload — form-edited fields (across all tabs) + fields preserved from the original record (see warning above).
    //     Empty date inputs keep the stored dates instead of letting the backend default them to today.
    const payload = {
      name: name.trim(),
      workEmail: blankToNull(workEmail),
      workPhone: blankToNull(workPhone),
      jobTitle: blankToNull(jobTitle),
      departmentId: departmentId ? Number(departmentId) : null,
      jobId: jobId ? Number(jobId) : null,
      wage: wageValue,
      hourlyWage: hourlyValue,
      wageType: wageType || 'monthly',
      schedulePay: schedulePay || 'monthly',
      dateStart: dateStart || toDateOnly(record.date_start),
      contractDateStart:
        contractDateStart || dateStart || toDateOnly(record.contract_date_start) || toDateOnly(record.date_start),
      contractDateEnd: contractDateEnd || null,
      attendanceBased,
      inContract,
      active,

      // Các field giữ nguyên — KHÔNG sửa trên form này
      companyId: record.company_id ?? null,
      workContactId: record.work_contact_id ?? null,
      userId: record.user_id ?? null,
      employeeTypeId: record.employee_type_id ?? null,
      resourceCalendarId: record.resource_calendar_id ?? null,
      structureId: record.structure_id ?? null,
      structureTypeId: record.structure_type_id ?? null,
      primaryBankAccountId: record.primary_bank_account_id ?? null,
      trustedBankAccount: record.is_trusted_bank_account ?? null
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/employees/${record.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setSuccess(t.employeeUpdatedMessage(record.id, name.trim()))

      // VI: Tải lại bản ghi để giao diện phản ánh đúng dữ liệu đã lưu.
      // EN: Reload the record so the form reflects the persisted data.
      await loadData()
      setSuccess(t.employeeUpdatedMessage(record.id, name.trim()))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveEmployeeInfoFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    // VI: Bỏ segment cuối URL (id hoặc 'create') để quay về trang danh sách cùng ngôn ngữ.
    // EN: Drop the trailing segment (id or 'create') to return to the list page in the same locale.
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    )
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createEmployee : t.saveChangesLabel

  const workContactSummary = workContact
    ? [workContact.name, workContact.email, workContact.phone].filter(Boolean).join(' · ')
    : record?.work_contact_id != null
      ? t.partnerByIdLabel(record.work_contact_id)
      : '—'

  const workContactAddress = workContact
    ? [workContact.street, workContact.city].filter(Boolean).join(', ') || '—'
    : '—'

  // VI: Nội dung các tab — mọi field sửa được đều bind vào cùng một form state phía trên,
  //     nên nút Lưu ở header lưu được tất cả các tab trong một lần PUT/POST.
  // EN: Tab contents — every editable field binds to the same form state above,
  //     so the header Save button persists all tabs in a single PUT/POST.

  // VI: Lưới cột mọi tab dùng thang 5 cấp của trang chi tiết sản phẩm (khớp thang 5 cấp của ô lọc trang
  //     danh sách): <600px một cột (xs=12), 600–899px hai cột (sm=6), 900–1199px ba cột (md=4),
  //     1200–1535px bốn cột (lg=3), từ 1536px năm cột (xl=2.4) cho ô thường; Họ tên là ô rộng
  //     (sm=6/md=8/lg=6/xl=4.8, nhịp 2 cột từ md) ghép cặp với ô công tắc Đang làm việc (ô thường); hai
  //     dòng chạy trọn hàng (Alert chế độ tạo mới, Địa chỉ riêng — Đường) giữ xs=12. Trước đây mọi ô chỉ
  //     có xs/md=6 nên thu hẹp cửa sổ nhảy thẳng từ 2 cột xuống 1 cột. Khoảng cách lưới (spacing=4) của
  //     trang nhân viên giữ nguyên, chỉ đổi cột.
  // EN: Every tab's grid uses the product detail page's 5-step ladder (matching the list-page filter
  //     ladder): 1 column below 600px (xs=12), 2 at 600–899px (sm=6), 3 at 900–1199px (md=4), 4 at
  //     1200–1535px (lg=3), 5 from 1536px (xl=2.4) for standard cells; the name is the wide cell
  //     (sm=6/md=8/lg=6/xl=4.8, a 2-column span from md up) paired with the Active switch cell (standard);
  //     the two full-row lines (create-mode Alert, Private Street) stay xs=12. Previously everything was
  //     xs/md=6 only, so narrowing jumped straight from 2 columns to 1. Grid spacing (spacing=4) is
  //     unchanged — only the columns changed.
  const workTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          type='email'
          label={t.workEmail}
          value={workEmail}
          onChange={event => setWorkEmail(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.workPhoneLabel}
          value={workPhone}
          onChange={event => setWorkPhone(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.department}</InputLabel>
          <Select label={t.department} value={departmentId} onChange={event => setDepartmentId(event.target.value)}>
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
          <InputLabel>{t.jobTab}</InputLabel>
          <Select label={t.jobTab} value={jobId} onChange={event => setJobId(event.target.value)}>
            <MenuItem value=''>
              <em>{t.notSelectedOption}</em>
            </MenuItem>
            {jobs.map(job => (
              <MenuItem key={job.id} value={String(job.id)}>
                {job.name ?? t.jobByIdLabel(job.id)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.company} value={record?.company_id != null ? `#${record.company_id}` : '—'} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField
          label={t.employeeTypeParen}
          value={record?.employee_type_id != null ? `#${record.employee_type_id}` : '—'}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.workingScheduleParen} value={nameOf(calendarNames, record?.resource_calendar_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField
          label={t.workLocationLabel}
          value={record?.work_location_name ?? (record?.work_location_id != null ? `#${record.work_location_id}` : '—')}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.hrResponsibleLabel} value={nameOf(employeeNames, record?.hr_responsible_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label='Coach' value={nameOf(employeeNames, record?.coach_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.attendanceManagerLabel} value={nameOf(employeeNames, record?.attendance_manager_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.leaveManagerLabel} value={nameOf(employeeNames, record?.leave_manager_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.workContact} value={workContactSummary} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.workContactAddressLabel} value={workContactAddress} />
      </Grid>
    </Grid>
  )

  const payrollTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label={t.salaryLabel}
          value={wage}
          inputProps={{ min: 0, step: 'any' }}
          onChange={event => setWage(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label={t.hourlyWageLabel}
          value={hourlyWage}
          inputProps={{ min: 0, step: 'any' }}
          onChange={event => setHourlyWage(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.salaryType}</InputLabel>
          <Select label={t.salaryType} value={wageType} onChange={event => setWageType(event.target.value)}>
            <MenuItem value='monthly'>{t.monthlyLabel}</MenuItem>
            <MenuItem value='hourly'>{t.hourlyLabel}</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.payrollSchedule}</InputLabel>
          <Select label={t.payrollSchedule} value={schedulePay} onChange={event => setSchedulePay(event.target.value)}>
            <MenuItem value='monthly'>{t.everyMonth}</MenuItem>
            <MenuItem value='quarterly'>{t.everyQuarter}</MenuItem>
            <MenuItem value='semi-annually'>{t.halfYearly}</MenuItem>
            <MenuItem value='annually'>{t.everyYear}</MenuItem>
            <MenuItem value='weekly'>{t.everyWeek}</MenuItem>
            <MenuItem value='bi-weekly'>{t.everyTwoWeeks}</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label={t.workStartDateLabel}
          format='yyyy-MM-dd'
          value={dateStart ? parseISO(dateStart) : null}
          onChange={value => {
            setDateStart(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
        />
        </LocalizationProvider>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label={t.contractStartDateLabel}
          format='yyyy-MM-dd'
          value={contractDateStart ? parseISO(contractDateStart) : null}
          onChange={value => {
            setContractDateStart(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
        />
        </LocalizationProvider>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label={t.contractEndDateOptionalLabel}
          format='yyyy-MM-dd'
          value={contractDateEnd ? parseISO(contractDateEnd) : null}
          onChange={value => {
            setContractDateEnd(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
        />
        </LocalizationProvider>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField
          label={t.primarySalaryBankAccountLabel}
          value={record?.primary_bank_account_id != null ? `#${record.primary_bank_account_id}` : '—'}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.payrollStructureParen} value={nameOf(structureNames, record?.structure_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.salaryStructureTypeLabel} value={nameOf(structureTypeNames, record?.structure_type_id)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControlLabel
          control={<Switch checked={attendanceBased} onChange={event => setAttendanceBased(event.target.checked)} />}
          label={t.attendanceBasedSalaryLabel}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControlLabel
          control={<Switch checked={inContract} onChange={event => setInContract(event.target.checked)} />}
          label={t.inContractLabel}
        />
      </Grid>
    </Grid>
  )

  const personalTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
        <TextField
          fullWidth
          size='small'
          required
          label={t.fullName}
          value={name}
          error={!name.trim()}
          helperText={!name.trim() ? t.fullNameRequiredError : ''}
          onChange={event => setName(event.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControlLabel
          control={<Switch checked={active} onChange={event => setActive(event.target.checked)} />}
          label={t.activeEmployeeLabel}
        />
        {record && (
          <Typography component='span' variant='body2' sx={{ color: 'text.secondary', ml: 3 }}>
            {t.currentAttendanceLabel(attendanceStateLabel(t, record.attendance_state))}
          </Typography>
        )}
      </Grid>
      {isCreate ? (
        <Grid item xs={12}>
          <Alert severity='info'>
            {t.employeePersonalInfoCreateNote}
          </Alert>
        </Grid>
      ) : (
        <>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <ReadOnlyField label={t.dateOfBirthLabel} value={formatDateOnly(record?.birthday)} />
          </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.maritalStatusLabel} value={maritalLabel(t, record?.marital)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.numberOfChildrenLabel} value={record?.child_count ?? record?.children ?? '—'} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.personalIdentificationNumberLabel} value={record?.identification_id} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.passportNumberLabel} value={record?.passport_id} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.placeOfBirthLabel} value={record?.place_of_birth} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.countryCodeLabel2} value={record?.country_code} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.drivingLicenseLabel} value={record?.driving_license} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.certificateLabel} value={record?.certificate} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.emergencyContact} value={record?.emergency_contact} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.emergencyPhoneLabel} value={record?.emergency_phone} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField
          label={t.privateCountryLabel}
          value={record?.private_country_id != null ? `#${record.private_country_id}` : '—'}
        />
      </Grid>
      <Grid item xs={12}>
        <ReadOnlyField label={t.privateAddressStreetLabel} value={record?.private_street} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.privateAddressCityLabel} value={record?.private_city} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.privateAddressPostalCodeLabel} value={record?.private_zip} />
      </Grid>
        </>
      )}
    </Grid>
  )

  const attendanceTabContent = isCreate ? (
    <Alert severity='info'>
      {t.employeeAttendanceTabCreateNote}
    </Alert>
  ) : (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.currentAttendanceStatusLabel} value={attendanceStateLabel(t, record?.attendance_state)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.currentLeaveStatusLabel} value={record?.current_leave_state} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.latestCheckInLabel} value={formatDateTime(record?.last_check_in)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.latestCheckOutLabel} value={formatDateTime(record?.last_check_out)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField
          label={t.lastAttendanceWorkedHoursLabel}
          value={record?.last_attendance_worked_hours != null ? t.lastAttendanceWorkedHoursValue(record.last_attendance_worked_hours) : '—'}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.leaveAllocationRemainingLabel} value={record?.allocation_remaining_display} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.leaveAllocationsLabel} value={record?.allocations_count} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <ReadOnlyField label={t.totalHolidaysLabel} value={record?.holidays} />
      </Grid>
    </Grid>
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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang 0.8rem
        //     theo yêu cầu áp dụng cỡ chữ mới cho trang Nhân viên và các trang con của nhân viên; quy tắc này
        //     của Card phủ mọi field trong cả bốn tab chi tiết: Công việc, Lương & Hợp đồng, Thông tin cá nhân,
        //     Chấm công & Nghỉ phép; header (tiêu đề/tab bar/nút) giữ nguyên như trước) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) —
        //     header cố định, phần tab bên dưới cuộn trong vùng riêng, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the 0.8rem
        //     page standard as the new size rolls out to the Employee page and its sub-pages; this Card rule
        //     covers every field across all four detail tabs: Work, Salary & Contract, Personal Information,
        //     Attendance & Leaves; the header (title/tab bar/buttons) stays as before) like the report pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report
        //     pages) — the header stays fixed, the tabs below scroll in their own area; the page itself does
        //     not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* Header kiểu Odoo: nút quay lại + tiêu đề bên trái, trạng thái + nút Lưu luôn hiển thị bên phải */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          {/* VI: Nút quay lại chốt 32px (trước mặc định 40px) như trang chi tiết sản phẩm cho header gọn cân với
              ô nhập liệu small; nút quay lại dùng size small + hộp 32x32, icon 20px. Nút Lưu ở đầu phải lớn hơn
              một cỡ (36px, icon 24px) vì glyph đĩa mềm ở cùng cỡ font trông nhỏ/nhẹ hơn glyph mũi tên.
              EN: Back button pinned to 32px (previously the 40px default) like the product detail page, keeping
              the header compact against the small inputs: size small in a 32x32 box with a 20px icon. The Save
              button at the right end steps one size up (36px, 24px icon) because the floppy glyph reads smaller
              and lighter than the arrow glyph at the same font size. */}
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
            {isCreate ? t.createEmployee : `${t.employeeDetailsTitle}${record ? ` #${record.id}` : ''}`}
          </Typography>
          {record && (
            <Chip
              size='small'
              label={record.active === false ? t.archivedLabel : record.active_employee ? t.employeeWorkingLabel : t.employeeSuspendedLabel}
              color={record.active !== false && record.active_employee ? 'success' : 'default'}
              variant='outlined'
            />
          )}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        {/* VI: Nút Lưu cùng định dạng nút Quay lại (IconButton viền divider, nền trong suốt) nhưng lớn hơn một cỡ:
            bỏ size small (icon 24px cỡ medium), hộp 36x36, padding 0 — glyph đĩa mềm ở cùng cỡ font với mũi tên
            trông nhỏ và nhẹ hơn nên cần tăng cỡ mới cân thị giác với nút quay lại 32px/icon 20px. Nhãn đầy đủ nằm
            ở tooltip + aria-label (span bọc ngoài để tooltip vẫn hiện kể cả khi nút disabled); đang lưu hiện
            spinner 24px thay icon.
            EN: Save button shares the Back button's formatting (bordered transparent IconButton) but one size up:
            no size small (24px medium icon), 36x36 box, zero padding — the floppy glyph reads smaller and lighter
            than the arrow at the same font size, so it needs the step up to balance the 32px/20px back button.
            Full label lives in the tooltip + aria-label (span-wrapped so it shows while disabled); a 24px
            spinner replaces the icon while saving. */}
        <Tooltip title={saveLabel}>
          <span>
            <IconButton
              onClick={handleSave}
              disabled={saving || !name.trim()}
              aria-label={saveLabel}
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32, p: 0 }}
            >
              {saving ? <CircularProgress size={24} color='inherit' /> : <i className='tabler-device-floppy' />}
            </IconButton>
          </span>
        </Tooltip>
          {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt cuối cụm nút header, sau nút Lưu (theo yêu cầu người dùng). */}
          {/* EN: Toggle for this page's own right history panel at the end of the header button cluster, after the Save button (per user request). */}
          <UserHistoryToggleButton />
        </Box>
      </Box>

      {isCreate && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          {t.newEmployeeNote(erpUrl)}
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

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần tab cuộn bên trong khung cố định; minWidth: 0 + overflowX auto để nội dung rộng cuộn ngang trong khung thay vì tràn/cắt ở mép phải).
          EN: Internal scroll area like the report-page skeleton (fixed header above, tabs scroll inside the fixed frame; minWidth: 0 + overflowX auto let wide content scroll horizontally within the frame instead of overflowing/getting clipped at the right edge). */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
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
            defaultValue={isCreate ? 'personal' : 'work'}
          tabs={[
            { value: 'work', label: t.jobTab, icon: 'tabler-briefcase', content: workTabContent },
            { value: 'payroll', label: t.salaryAndContract, icon: 'tabler-cash', content: payrollTabContent },
            { value: 'personal', label: t.personalInfo, icon: 'tabler-user', content: personalTabContent },
            {
              value: 'attendance',
              label: t.attendanceAndLeave,
              icon: 'tabler-calendar-time',
              content: attendanceTabContent
            }
            ]}
          />
        </Box>
      </Box>
    </Card>
  )
}

export default NhanVienDetail
