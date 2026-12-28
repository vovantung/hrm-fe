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
import FormHelperText from '@mui/material/FormHelperText'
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

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { fetchAllMasterDataRows } from '@/views/demo/nghiphep/timeOffUtils'
import { useUiText } from '@/hooks/useUiText'

// Util Imports (local)
import type { EmployeeCountRowType, JobRecordType, JobSkillRowType, OptionRowType } from './viTriTypes'

// VI: Trang chi tiết vị trí công việc (`hr.job`) và tạo mới — cùng một form một khối theo sườn trang
//     chi tiết nhân viên (header cố định quay lại + Lưu, form cuộn trong Card cao cố định), mirror form
//     Odoo action 567: tên bắt buộc (placeholder như form Odoo), công ty bắt buộc, phòng ban (domain
//     cùng công ty), kiểu nhân viên, chuyên viên tuyển dụng, mục tiêu tuyển, trình tự, đang sử dụng,
//     mô tả công việc (trang Tổng kết, giữ nguyên văn HTML vì chưa có rich-text editor), yêu cầu; khối
//     chỉ đọc khi sửa gồm số nhân viên hiện tại + tên nhân viên, tổng dự kiến (hiện tại + mục tiêu tuyển
//     như phép tính của Odoo), mã quốc gia công ty và kỹ năng mong đợi (widget chỉ đọc của inherit
//     hr.skills). Không có jobId = tạo mới; có = sửa.
// EN: Job position detail (`hr.job`) and creation — one single-block form on the employee-detail
//     skeleton, mirroring the Odoo action-567 form: required name (Odoo placeholder), required company,
//     department (same-company domain), employee type, recruiter, recruitment target, sequence, active,
//     job description (the summary page, kept as raw HTML — no rich-text editor yet), requirements; the
//     read-only block on edit shows current headcount + employee names, expected total (current +
//     target per Odoo's compute), company country code and expected skills (the hr.skills inherit
//     read-only widget). No jobId = create; with it = edit.
const ViTriDetail = ({ jobId }: { jobId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !jobId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<JobRecordType | null>(null)
  const [companies, setCompanies] = useState<OptionRowType[]>([])
  const [departments, setDepartments] = useState<OptionRowType[]>([])
  const [employeeTypes, setEmployeeTypes] = useState<OptionRowType[]>([])
  const [employees, setEmployees] = useState<EmployeeCountRowType[] | null>(null)
  const [jobSkills, setJobSkills] = useState<JobSkillRowType[] | null>(null)
  const [skills, setSkills] = useState<OptionRowType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [companyId, setCompanyId] = useState<string>('')
  const [departmentId, setDepartmentId] = useState<string>('')
  const [employeeTypeId, setEmployeeTypeId] = useState<string>('')
  const [recruiterId, setRecruiterId] = useState<string>('')
  const [noOfRecruitment, setNoOfRecruitment] = useState<string>('0')
  const [sequence, setSequence] = useState<string>('10')
  const [active, setActive] = useState<boolean>(true)
  const [description, setDescription] = useState<string>('')
  const [requirements, setRequirements] = useState<string>('')

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Các danh mục cho ô chọn là nguồn phụ — tải nền, lỗi không chặn form chính; lúc tạo mới công ty
    //     mặc định rơi xuống công ty đầu tiên trong danh mục (company_id bắt buộc trên form Odoo).
    // EN: Select catalogs are auxiliary — background loads, failures never block the main form; on
    //     create the company defaults to the first catalog company (company_id is required in Odoo).
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'companies')
      .then(rows => {
        setCompanies(rows)

        if (isCreate) {
          setCompanyId(current => current || (rows[0] ? String(rows[0].id) : ''))
        }
      })
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'departments')
      .then(setDepartments)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'employee-types')
      .then(setEmployeeTypes)
      .catch(() => undefined)
    void fetchAllMasterDataRows<EmployeeCountRowType>(erpUrl, 'employees')
      .then(setEmployees)
      .catch(() => undefined)
    void fetchAllMasterDataRows<JobSkillRowType>(erpUrl, 'job-skills')
      .then(setJobSkills)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'skills')
      .then(setSkills)
      .catch(() => undefined)

    if (isCreate) {
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/jobs/${jobId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const job = json?.data as JobRecordType

      setRecord(job)
      setName(job?.name ?? '')
      setCompanyId(job?.company_id != null ? String(job.company_id) : '')
      setDepartmentId(job?.department_id != null ? String(job.department_id) : '')
      setEmployeeTypeId(job?.employee_type_id != null ? String(job.employee_type_id) : '')
      setRecruiterId(job?.recruiter_id != null ? String(job.recruiter_id) : '')
      setNoOfRecruitment(job?.no_of_recruitment != null ? String(job.no_of_recruitment) : '0')
      setSequence(job?.sequence != null ? String(job.sequence) : '10')
      setActive(Boolean(job?.active ?? true))
      setDescription(job?.description ?? '')
      setRequirements(job?.requirements ?? '')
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
  }, [jobId])

  // VI: Domain của Odoo cho phòng ban/chuyên viên tuyển dụng: cùng công ty hoặc không gắn công ty.
  //     Riêng phần "đã có tài khoản nội bộ" của domain chuyên viên tuyển dụng không lọc ở FE vì dữ liệu
  //     txu3 hiện chưa có user_id trên nhân viên (sẽ làm trống ô chọn) — đã khai khác biệt.
  // EN: Odoo domains for department/recruiter: same company or company-less. The recruiter domain's
  //     having-an-internal-user part is not applied FE-side because txu3 employees currently carry no
  //     user_id (it would empty the select) — a declared deviation.
  const departmentOptions = companyId
    ? departments.filter(option => option.company_id == null || String(option.company_id) === companyId)
    : departments

  const recruiterOptions = (employees ?? []).filter(
    employee => employee.company_id == null || String(employee.company_id) === companyId || !companyId
  )

  const jobEmployees = isCreate || employees === null ? null : employees.filter(employee => String(employee.job_id ?? '') === String(jobId))
  const currentCount = jobEmployees === null ? null : jobEmployees.length
  const recruitmentTarget = Math.trunc(Number(noOfRecruitment) || 0)

  const expectedSkills = isCreate || jobSkills === null
    ? null
    : jobSkills
        .filter(line => String(line.job_id ?? '') === String(jobId))
        .map(line => skills.find(skill => String(skill.id) === String(line.skill_id ?? ''))?.name ?? `#${line.skill_id}`)

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError('Tên vị trí công việc là bắt buộc.')

      return
    }

    if (!companyId) {
      setSuccess('')
      setError('Công ty là bắt buộc.')

      return
    }

    if (noOfRecruitment.trim() !== '' && (!Number.isFinite(Number(noOfRecruitment)) || Number(noOfRecruitment) < 0)) {
      setSuccess('')
      setError('Mục tiêu tuyển phải là số không âm.')

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo JobConfigRequest phía Java; expected_employees/no_of_employee là readonly compute
    //     của Odoo nên không gửi (BE giữ nguyên/dẫn xuất khi thiếu).
    // EN: Payload per the Java JobConfigRequest; expected_employees/no_of_employee are Odoo readonly
    //     computes and are never sent (the BE keeps/derives them when absent).
    const payload = {
      name: name.trim(),
      companyId: Number(companyId),
      departmentId: departmentId ? Number(departmentId) : null,
      employeeTypeId: employeeTypeId ? Number(employeeTypeId) : null,
      recruiterId: recruiterId ? Number(recruiterId) : null,
      noOfRecruitment: noOfRecruitment.trim() ? Math.trunc(Number(noOfRecruitment)) : null,
      sequence: Math.trunc(Number(sequence) || 0),
      active,
      description: description.trim() ? description : null,
      requirements: requirements.trim() ? requirements : null
    }

    try {
      const res = await fetch(isCreate ? `${erpUrl}/api/config/jobs` : `${erpUrl}/api/config/jobs/${record?.id}`, {
        method: isCreate ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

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
        setSuccess('Đã lưu vị trí công việc.')
        setRecord({ ...(record as JobRecordType), name: name.trim() })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveJobFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createJobPosition : 'Lưu thay đổi'

  const renderOptionSelect = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: OptionRowType[],
    emptyLabel: string,
    disabled = false,
    helperText?: string,
    required = false
  ) => (
    <Grid item xs={12} sm={6} md={4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select
          label={label}
          value={value}
          onChange={event => onChange(event.target.value)}
          disabled={saving || disabled}
          required={required}
        >
          <MenuItem value=''>
            <em>{emptyLabel}</em>
          </MenuItem>
          {value && !options.some(option => String(option.id) === value) && (
            <MenuItem value={value}>{`Mục #${value}`}</MenuItem>
          )}
          {options.map(option => (
            <MenuItem key={option.id} value={String(option.id)}>
              {option.code ? `${option.code} — ` : ''}
              {option.name ?? `Mục #${option.id}`}
            </MenuItem>
          ))}
        </Select>
        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    </Grid>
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
            {isCreate ? t.createJobPosition : `Chi tiết vị trí công việc${record?.name ? ` ${record.name}` : ''}`}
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
                disabled={saving || !name.trim() || !companyId}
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

      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={6} md={8}>
            <TextField
              fullWidth
              size='small'
              label={t.jobPositionName}
              placeholder='VD: Quản lý Sales'
              value={name}
              onChange={event => setName(event.target.value)}
              disabled={saving}
              required
            />
          </Grid>
          {renderOptionSelect('Công ty', companyId, setCompanyId, companies, '(Chưa chọn)', false, undefined, true)}
          {renderOptionSelect('Phòng ban', departmentId, setDepartmentId, departmentOptions, '(Không chọn)')}
          {renderOptionSelect('Kiểu nhân viên', employeeTypeId, setEmployeeTypeId, employeeTypes, '(Không chọn)')}
          {renderOptionSelect('Chuyên viên tuyển dụng', recruiterId, setRecruiterId, recruiterOptions, '(Không chọn)')}
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              size='small'
              type='number'
              label='Mục tiêu tuyển (nhân viên)'
              value={noOfRecruitment}
              onChange={event => setNoOfRecruitment(event.target.value)}
              disabled={saving}
              inputProps={{ step: 1, min: 0 }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              size='small'
              type='number'
              label={t.sequence}
              value={sequence}
              onChange={event => setSequence(event.target.value)}
              disabled={saving}
              inputProps={{ step: 1 }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormControlLabel
              control={<Switch checked={active} onChange={event => setActive(event.target.checked)} disabled={saving} size='small' />}
              label={t.active}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={3}
              label='Mô tả công việc'
              helperText='Giữ nguyên văn HTML như dữ liệu Odoo (chưa có trình soạn thảo giàu văn bản)'
              value={description}
              onChange={event => setDescription(event.target.value)}
              disabled={saving}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={3}
              label='Yêu cầu'
              value={requirements}
              onChange={event => setRequirements(event.target.value)}
              disabled={saving}
            />
          </Grid>

          {!isCreate && (
            <>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label={t.currentHeadcount}
                  value={currentCount === null ? '—' : currentCount}
                  helperText='Đếm từ nhân viên hiện tại theo vị trí — chỉ đọc'
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Tổng số dự kiến'
                  value={currentCount === null ? '—' : currentCount + recruitmentTarget}
                  helperText='Hiện tại + mục tiêu tuyển như phép tính của Odoo — chỉ đọc'
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Mã quốc gia công ty'
                  value={record?.company_country_code ?? '—'}
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Nhân viên thuộc vị trí'
                  value={
                    jobEmployees === null
                      ? '—'
                      : jobEmployees.map(employee => employee.name ?? `#${employee.id}`).join(', ') || '—'
                  }
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={8}>
                <TextField
                  fullWidth
                  size='small'
                  label='Kỹ năng mong đợi'
                  value={expectedSkills === null ? '—' : expectedSkills.join(', ') || '—'}
                  helperText='Dòng kỹ năng hr.job.skill — chỉ đọc (chưa sửa dòng kỹ năng trên trang này)'
                  disabled
                />
              </Grid>
            </>
          )}
        </Grid>
      </Box>
    </Card>
  )
}

export default ViTriDetail
