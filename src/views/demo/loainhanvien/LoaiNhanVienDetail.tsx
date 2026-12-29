'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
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
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// Util Imports (local)
import { getPayrollClosingDateOptions } from './loaiNhanVienTypes'
import type { EmployeeCountRowType, EmployeeTypeRecordType, OptionRowType } from './loaiNhanVienTypes'

// VI: Trang chi tiết loại nhân viên (`hr.employee.type`) và tạo mới — cùng một form một khối theo sườn
//     trang chi tiết nhân viên (header cố định quay lại + Lưu, form cuộn trong Card cao cố định),
//     mirror form Odoo action 565 + inherit payroll (2791): tên bắt buộc, mã (Odoo ẩn ở list/form —
//     trang này hiện để sửa được, đã khai khác biệt), quốc gia, công ty (chỉ multi-company), ngày chốt
//     lương và Auto Post của khối payroll, trình tự; khối chỉ đọc khi sửa gồm mã quốc gia + số/tên nhân
//     viên thuộc loại (stat button View Employees của list Odoo). Không có active vì bảng không có cột
//     này. Không có employeeTypeId = tạo mới; có = sửa.
// EN: Employee type detail (`hr.employee.type`) and creation — one single-block form on the employee-
//     detail skeleton, mirroring the Odoo action-565 form + payroll inherit (2791): required name,
//     code (hidden in Odoo list/form — shown here so it stays editable, a declared deviation),
//     country, company (multi-company only), payroll closing date + Auto Post, sequence; the read-only
//     block on edit shows country code + this type's employee count/names (Odoo's View-Employees stat).
//     No active switch — the table has no such column. No employeeTypeId = create; with it = edit.
const LoaiNhanVienDetail = ({ employeeTypeId }: { employeeTypeId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !employeeTypeId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<EmployeeTypeRecordType | null>(null)
  const [countries, setCountries] = useState<OptionRowType[]>([])
  const [companies, setCompanies] = useState<OptionRowType[]>([])
  const [employees, setEmployees] = useState<EmployeeCountRowType[] | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [countryId, setCountryId] = useState<string>('')
  const [companyId, setCompanyId] = useState<string>('')
  const [sequence, setSequence] = useState<string>('10')
  const [payrollClosingDate, setPayrollClosingDate] = useState<string>('')
  const [payrollAutoPost, setPayrollAutoPost] = useState<boolean>(false)

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Các danh mục cho ô chọn là nguồn phụ — tải nền, lỗi không chặn form chính.
    // EN: Select catalogs are auxiliary — background loads, failures never block the main form.
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'countries')
      .then(setCountries)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'companies')
      .then(setCompanies)
      .catch(() => undefined)
    void fetchAllMasterDataRows<EmployeeCountRowType>(erpUrl, 'employees')
      .then(setEmployees)
      .catch(() => undefined)

    if (isCreate) {
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/employee-types/${employeeTypeId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const employeeType = json?.data as EmployeeTypeRecordType

      setRecord(employeeType)
      setName(employeeType?.name ?? '')
      setCode(employeeType?.code ?? '')
      setCountryId(employeeType?.country_id != null ? String(employeeType.country_id) : '')
      setCompanyId(employeeType?.company_id != null ? String(employeeType.company_id) : '')
      setSequence(employeeType?.sequence != null ? String(employeeType.sequence) : '10')
      setPayrollClosingDate(employeeType?.payroll_closing_date ?? '')
      setPayrollAutoPost(Boolean(employeeType?.payroll_auto_post))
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
  }, [employeeTypeId])

  const typeEmployees = isCreate || employees === null ? null : employees.filter(employee => String(employee.employee_type_id ?? '') === String(employeeTypeId))

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError(t.employeeTypeNameRequired)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo EmployeeTypeConfigRequest phía Java (payrollClosingDate thuộc selection Odoo 22–31/1–9).
    // EN: Payload per the Java EmployeeTypeConfigRequest (payrollClosingDate is an Odoo 22–31/1–9 selection).
    const payload = {
      name: name.trim(),
      code: code.trim() || null,
      countryId: countryId ? Number(countryId) : null,
      companyId: companyId ? Number(companyId) : null,
      sequence: Math.trunc(Number(sequence) || 0),
      payrollClosingDate: payrollClosingDate || null,
      payrollAutoPost
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/employee-types` : `${erpUrl}/api/config/employee-types/${record?.id}`,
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
        setSuccess(t.employeeTypeSaved)
        setRecord({ ...(record as EmployeeTypeRecordType), name: name.trim(), code: code.trim() || null })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message : t.employeeTypeSaveFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createEmployeeType : t.saveChangesLabel

  const selectedCountryCode = countryId
    ? (countries.find(country => String(country.id) === countryId)?.code ?? record?.country_code ?? '—')
    : (record?.country_code ?? '—')

  const renderOptionSelect = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: OptionRowType[],
    emptyLabel: string,
    disabled = false,
    helperText?: string
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={saving || disabled}>
          <MenuItem value=''>
            <em>{emptyLabel}</em>
          </MenuItem>
          {value && !options.some(option => String(option.id) === value) && (
            <MenuItem value={value}>{t.itemByValue(value)}</MenuItem>
          )}
          {options.map(option => (
            <MenuItem key={option.id} value={String(option.id)}>
              {option.code ? `${option.code} — ` : ''}
              {option.name ?? t.itemByOptionId(option.id)}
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
            {isCreate ? t.createEmployeeType : `${t.employeeTypeDetailsTitle}${record?.name ? ` ${record.name}` : ''}`}
          </Typography>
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
          <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
            <TextField
              fullWidth
              size='small'
              label={t.employeeTypeName}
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
              value={code}
              onChange={event => setCode(event.target.value)}
              disabled={saving}
            />
          </Grid>
          {renderOptionSelect(t.country, countryId, setCountryId, countries, t.allCountriesOption)}
          {renderOptionSelect(t.company, companyId, setCompanyId, companies, t.allCompaniesLabel)}
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.payrollClosingDate}</InputLabel>
              <Select
                label={t.payrollClosingDate}
                value={payrollClosingDate}
                onChange={event => setPayrollClosingDate(event.target.value)}
                disabled={saving}
              >
                <MenuItem value=''>
                  <em>{t.notSet}</em>
                </MenuItem>
                {getPayrollClosingDateOptions(locale).map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControlLabel
              control={
                <Switch
                  checked={payrollAutoPost}
                  onChange={event => setPayrollAutoPost(event.target.checked)}
                  disabled={saving}
                  size='small'
                />
              }
              label={t.autoPostLabel}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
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

          {!isCreate && (
            <>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField
                  fullWidth
                  size='small'
                  label={t.employeesOfTypeCountLabel}
                  value={typeEmployees === null ? '—' : typeEmployees.length}
                  helperText={t.employeeTypeCountHint}
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
                <TextField
                  fullWidth
                  size='small'
                  label={t.employeesOfTypeLabel}
                  value={
                    typeEmployees === null
                      ? '—'
                      : typeEmployees.map(employee => employee.name ?? `#${employee.id}`).join(', ') || '—'
                  }
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField fullWidth size='small' label={t.countryCodeLabel} value={selectedCountryCode} disabled />
              </Grid>
            </>
          )}
        </Grid>
      </Box>
    </Card>
  )
}

export default LoaiNhanVienDetail
