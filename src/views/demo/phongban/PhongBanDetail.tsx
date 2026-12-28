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
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// Util Imports (local)
import { DEPARTMENT_COLOR_OPTIONS } from './phongBanTypes'
import type { DepartmentRecordType, EmployeeCountRowType, OptionRowType } from './phongBanTypes'

// VI: Trang chi tiết phòng ban (`hr.department`) và tạo mới — cùng một form một khối theo sườn trang
//     chi tiết nhân viên (header cố định quay lại + Lưu, form cuộn trong Card cao cố định), mirror form
//     Odoo actions 579/580: tên bắt buộc, quản lý, phòng ban cấp trên (domain cùng công ty, loại trừ
//     chính nó/con cháu), công ty (để trống = hiển thị với tất cả), màu color_picker, đang sử dụng;
//     khối chỉ đọc khi sửa gồm tên đầy đủ (compute theo cây), số nhân viên + thành viên, phòng ban cấp
//     dưới và số kế hoạch (stat button của form Odoo). Không có departmentId = tạo mới; có = sửa.
// EN: Department detail (`hr.department`) and creation — one single-block form on the employee-detail
//     skeleton, mirroring the Odoo actions-579/580 form: required name, manager, parent department
//     (same-company domain, excluding itself/descendants), company (blank = shown for all), color
//     picker, active; the read-only block on edit shows complete name (tree compute), headcount +
//     members, child departments and plan count (the Odoo form's stat buttons). No departmentId =
//     create; with it = edit.
const PhongBanDetail = ({ departmentId }: { departmentId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !departmentId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<DepartmentRecordType | null>(null)
  const [departments, setDepartments] = useState<OptionRowType[]>([])
  const [companies, setCompanies] = useState<OptionRowType[]>([])
  const [employees, setEmployees] = useState<EmployeeCountRowType[] | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [managerId, setManagerId] = useState<string>('')
  const [parentId, setParentId] = useState<string>('')
  const [companyId, setCompanyId] = useState<string>('')
  const [color, setColor] = useState<string>('0')
  const [active, setActive] = useState<boolean>(true)

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Các danh mục cho ô chọn là nguồn phụ — tải nền, lỗi không chặn form chính.
    // EN: Select catalogs are auxiliary — background loads, failures never block the main form.
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'departments')
      .then(setDepartments)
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
      const res = await fetch(`${erpUrl}/api/config/departments/${departmentId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const department = json?.data as DepartmentRecordType

      setRecord(department)
      setName(department?.name ?? '')
      setManagerId(department?.manager_id != null ? String(department.manager_id) : '')
      setParentId(department?.parent_id != null ? String(department.parent_id) : '')
      setCompanyId(department?.company_id != null ? String(department.company_id) : '')
      setColor(department?.color != null ? String(department.color) : '0')
      setActive(Boolean(department?.active ?? true))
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
  }, [departmentId])

  // VI: Phòng ban cấp trên không được là chính nó hay cháu của nó, và đúng domain công ty của Odoo
  //     (không gắn công ty hoặc bằng công ty đã chọn). Quản lý lọc cùng domain công ty.
  // EN: The parent cannot be the department itself or a descendant, and follows Odoo's company domain
  //     (company-less or equal to the chosen company). Managers filter by the same company domain.
  const excludedParentIds = (() => {
    if (isCreate || !departmentId) return new Set<number>()

    const excluded = new Set<number>([Number(departmentId)])
    const queue = [Number(departmentId)]

    while (queue.length > 0) {
      const current = queue.shift() as number

      for (const row of departments.filter(item => String(item.parent_id ?? '') === String(current))) {
        if (!excluded.has(row.id)) {
          excluded.add(row.id)
          queue.push(row.id)
        }
      }
    }

    return excluded
  })()

  const parentOptions = departments.filter(
    row =>
      !excludedParentIds.has(row.id) && (!companyId || row.company_id == null || String(row.company_id) === companyId)
  )

  const managerOptions = (employees ?? []).filter(
    employee => !companyId || employee.company_id == null || String(employee.company_id) === companyId
  )

  const departmentMembers = isCreate || employees === null ? null : employees.filter(employee => String(employee.department_id ?? '') === String(departmentId))

  const childNames = isCreate
    ? []
    : departments.filter(row => String(row.parent_id ?? '') === String(departmentId)).map(row => row.name ?? `#${row.id}`)

  // VI: Tên đầy đủ chỉ đọc suy tại FE từ chuỗi cha đang chọn (BE tính lại toàn cây khi lưu) để đổi tên/di
  //     chuyển hiện ngay trên form trước khi tải lại bản ghi.
  // EN: The read-only complete name is derived FE-side from the selected parent chain (the BE recomputes
  //     the whole tree on save) so renames/moves show on the form before any refetch.
  const displayCompleteName = (() => {
    if (!name.trim()) return record?.complete_name ?? '—'

    if (!parentId) return name.trim()

    const parent = departments.find(row => String(row.id) === parentId)
    const parentComplete = parent?.complete_name ?? parent?.name

    return parentComplete ? `${parentComplete} / ${name.trim()}` : name.trim()
  })()

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError('Tên phòng ban là bắt buộc.')

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo DepartmentConfigRequest phía Java.
    // EN: Payload per the Java DepartmentConfigRequest.
    const payload = {
      name: name.trim(),
      parentId: parentId ? Number(parentId) : null,
      managerId: managerId ? Number(managerId) : null,
      companyId: companyId ? Number(companyId) : null,
      color: Math.trunc(Number(color) || 0),
      active
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/departments` : `${erpUrl}/api/config/departments/${record?.id}`,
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
        setSuccess('Đã lưu phòng ban.')
        setRecord({ ...(record as DepartmentRecordType), name: name.trim() })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveDepartmentFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createDepartment : 'Lưu thay đổi'

  const renderOptionSelect = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: OptionRowType[] | EmployeeCountRowType[],
    emptyLabel: string,
    disabled = false,
    helperText?: string
  ) => (
    <Grid item xs={12} sm={6} md={4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={saving || disabled}>
          <MenuItem value=''>
            <em>{emptyLabel}</em>
          </MenuItem>
          {value && !options.some(option => String(option.id) === value) && (
            <MenuItem value={value}>{`Mục #${value}`}</MenuItem>
          )}
          {options.map(option => (
            <MenuItem key={option.id} value={String(option.id)}>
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
            {isCreate ? t.createDepartment : `Chi tiết phòng ban${record?.name ? ` ${record.name}` : ''}`}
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
              label={t.departmentName}
              value={name}
              onChange={event => setName(event.target.value)}
              disabled={saving}
              required
            />
          </Grid>
          {renderOptionSelect('Quản lý', managerId, setManagerId, managerOptions, '(Không chọn)')}
          {renderOptionSelect('Phòng ban cấp trên', parentId, setParentId, parentOptions, '(Phòng ban gốc)')}
          {renderOptionSelect(
            'Công ty',
            companyId,
            setCompanyId,
            companies,
            '(Hiển thị với tất cả công ty)',
            false,
            'Để trống như form Odoo: phòng ban dùng chung mọi công ty (BE rơi xuống công ty đầu tiên khi tạo mới).'
          )}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.color}</InputLabel>
              <Select label={t.color} value={color} onChange={event => setColor(event.target.value)} disabled={saving}>
                {DEPARTMENT_COLOR_OPTIONS(locale).map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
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

          {!isCreate && (
            <>
              <Grid item xs={12} sm={6} md={8}>
                <TextField fullWidth size='small' label={t.fullName} value={displayCompleteName} disabled />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Số nhân viên'
                  value={departmentMembers === null ? '—' : departmentMembers.length}
                  helperText='Đếm từ nhân viên hiện tại trong phòng ban (stat button trên form Odoo) — chỉ đọc'
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={8}>
                <TextField
                  fullWidth
                  size='small'
                  label='Thành viên'
                  value={
                    departmentMembers === null
                      ? '—'
                      : departmentMembers.map(employee => employee.name ?? `#${employee.id}`).join(', ') || '—'
                  }
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Phòng ban cấp dưới'
                  value={childNames.join(', ') || '—'}
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Số kế hoạch'
                  value={record?.plans_count ?? '—'}
                  helperText='Kế hoạch hoạt động gắn với phòng ban — chỉ đọc'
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

export default PhongBanDetail
