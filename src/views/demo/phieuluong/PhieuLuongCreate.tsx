'use client'

// React Imports
import { Fragment, useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CircularProgress from '@mui/material/CircularProgress'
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
import { useUiText } from '@/hooks/useUiText'

type EmployeeOptionType = {
  id: number
  name?: string | null
}

type InputRowType = {
  code: string
  name: string
  amount: string
  inputTypeId: string
}

function defaultPeriod() {
  const now = new Date()
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)

  return {
    dateFrom: firstDay.toISOString().slice(0, 10),
    dateTo: lastDay.toISOString().slice(0, 10)
  }
}

// VI: Form tạo phiếu lương mới (POST /hrm/hr/payslips): chọn nhân viên, kỳ lương và các dòng nhập liệu tùy chọn.
// EN: New payslip form (POST /hrm/hr/payslips): pick an employee, the pay period and optional input rows.
const PhieuLuongCreate = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  const [employees, setEmployees] = useState<EmployeeOptionType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const [employeeId, setEmployeeId] = useState<string>('')
  const [dateFrom, setDateFrom] = useState<string>(defaultPeriod().dateFrom)
  const [dateTo, setDateTo] = useState<string>(defaultPeriod().dateTo)
  const [inputRows, setInputRows] = useState<InputRowType[]>([])

  async function loadEmployees() {
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/api/config/employees?limit=100&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      setEmployees((json?.data?.items ?? []) as EmployeeOptionType[])
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.employeeListLoadFailed)
      setEmployees([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const updateRow = (index: number, field: keyof InputRowType, value: string) => {
    setInputRows(prev => prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)))
  }

  const removeRow = (index: number) => {
    setInputRows(prev => prev.filter((_, i) => i !== index))
  }

  async function handleCreate() {
    if (!employeeId) {
      setError(t.selectEmployeeMessage)

      return
    }

    if (!dateFrom || !dateTo) {
      setError(t.payPeriodRequiredMessage)

      return
    }

    if (dateFrom > dateTo) {
      setError(t.payPeriodStartBeforeEndMessage)

      return
    }

    const inputs: { code: string | null; name: string | null; amount: number; inputTypeId: number | null }[] = []

    for (const row of inputRows) {
      if (!row.code.trim() && !row.name.trim() && !row.amount.trim() && !row.inputTypeId.trim()) continue

      const amount = Number(row.amount)

      if (row.amount.trim() === '' || Number.isNaN(amount)) {
        setError(t.inputLinesValidAmountMessage)

        return
      }

      // VI: Mỗi dòng nhập liệu đã chạm vào bắt buộc có Input Type ID dạng số nguyên dương — chặn ngay tại FE
      //     thay vì gửi inputTypeId=null và nhận lỗi 400 "Payslip input type is required" từ BE
      //     (đã kiểm chứng trực tiếp: POST kèm dòng thiếu inputTypeId trả 400 đó).
      // EN: Every touched input row must carry a positive-integer Input Type ID — block here at the FE
      //     instead of sending inputTypeId=null and getting the BE 400 "Payslip input type is required"
      //     (verified live: POSTing a row without inputTypeId returns exactly that 400).
      const inputTypeId = Number(row.inputTypeId)

      if (row.inputTypeId.trim() === '' || !Number.isInteger(inputTypeId) || inputTypeId < 1) {
        setError(t.inputLinePositiveIntegerIdMessage)

        return
      }

      inputs.push({
        code: row.code.trim() || null,
        name: row.name.trim() || null,
        amount,
        inputTypeId
      })
    }

    setSaving(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/payslips`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: Number(employeeId),
          dateFrom,
          dateTo,
          inputs
        })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      // VI: API HR trả thẳng DTO { payslipId, ... } (hoặc bọc ApiResponse) — lấy id phiếu vừa tạo để mở chi tiết.
      // EN: The HR API returns the bare DTO { payslipId, ... } (or the ApiResponse envelope) — open the new payslip.
      const newId = json?.payslipId ?? json?.data?.payslipId ?? json?.data?.id

      if (newId != null) {
        router.push(pathname.replace(/\/create$/, `/${newId}`))
      } else {
        goBackToList()
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.createPayslipFailed2)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    // VI: Nhánh tải đầu giữ nguyên sườn Card của bản đã tải bên dưới (flexGrow: 1 ôm trọn layout) như
    //     nhánh loading của trang Bút toán — Box trơ không flexGrow bị khung flex của HistoryPanelSplit
    //     ép co về góc trái-trên của layout chính. Spinner đặt đúng vị trí trang Bút toán: căn giữa theo
    //     chiều ngang ở vùng trên của khung (justifyContent center + py 10).
    // EN: The first-load branch keeps the loaded state's Card skeleton below (flexGrow: 1 filling the
    //     layout) like the journal page's loading branch — a bare Box without flexGrow gets squeezed
    //     into the top-left corner of the main layout by HistoryPanelSplit's flex frame. The spinner
    //     sits exactly where the journal page puts it: horizontally centered in the frame's upper area
    //     (justifyContent center + py 10).
    return (
      <Card
        className={commonLayoutClasses.contentHeightFixed}
        sx={{ p: 4, borderRadius: '2px', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', flexGrow: 1, minWidth: 0 }}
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
        //     0.85rem, cùng đợt với trang danh sách và trang chi tiết phiếu lương) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — header cố định, phần form bên dưới cuộn trong vùng riêng, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the old
        //     0.8rem page standard as requested, applying the size of the Product/Employee/Category/report
        //     pages that already moved to 0.85rem, in the same pass as the payslip list and detail pages) like
        //     the report pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the header stays fixed, the form below scrolls in its own area; the page itself does not scroll.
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
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.createPayslip}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Button variant='contained' onClick={handleCreate} disabled={saving || !employeeId}>
            {saving ? t.creatingLabel : t.createPayslip}
          </Button>
          {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt cuối cụm nút header, sau nút Tạo — góc phải
              trên cùng như trang danh sách và chi tiết phiếu lương (hàng tiêu đề căn trên) nên nút đứng đúng một
              vị trí khi chuyển qua lại giữa các trang.
              EN: Toggle for this page's own right history panel at the end of the header button cluster, after the
              Create button — the top-right corner like the list and payslip detail pages (top-aligned title row),
              so the button sits in exactly the same spot when moving between pages. */}
          <UserHistoryToggleButton />
        </Box>
      </Box>

      <Alert severity='info' sx={{ mt: 3 }}>
        {t.payslipCreateAutoComputeNote}
      </Alert>

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần form cuộn bên trong khung cố định; minWidth: 0 + overflowX auto để nội dung rộng cuộn ngang trong khung thay vì tràn/cắt ở mép phải).
          EN: Internal scroll area like the report-page skeleton (fixed header above, form scrolls inside the fixed frame; minWidth: 0 + overflowX auto let wide content scroll horizontally within the frame instead of overflowing/getting clipped at the right edge). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        {/* VI: Hàng kỳ lương và các dòng nhập liệu dùng đúng lưới cột chuẩn trang chi tiết như mọi trang chi tiết khác — nhân viên là ô rộng (md=8/lg=6/xl=4.8), từ/đến ngày và 4 ô nhập liệu mỗi dòng (mã/tên/số tiền/loại nhập liệu) là ô thường, ô nút xóa cũng là một ô thường.
            EN: The pay-period row and the input lines use the standard detail-page column grid like every other detail page — employee is the wide cell (md=8/lg=6/xl=4.8), from/to dates and the four input-line fields (code/name/amount/input type) are normal cells, and the delete-button cell is a normal cell too. */}
        <Grid container spacing={4} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
          <FormControl fullWidth size='small' required>
            <InputLabel>{t.employee}</InputLabel>
            <Select label={t.employee} value={employeeId} onChange={event => setEmployeeId(event.target.value)}>
              {employees.map(employee => (
                <MenuItem key={employee.id} value={String(employee.id)}>
                  {employee.name ?? t.employeeById(employee.id)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label={t.fromDate}
            format='yyyy-MM-dd'
            value={dateFrom ? parseISO(dateFrom) : null}
            onChange={value => {
              setDateFrom(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
            }}
            slotProps={{ textField: { size: 'small', fullWidth: true, required: true } }}
          />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label={t.toDate}
            format='yyyy-MM-dd'
            value={dateTo ? parseISO(dateTo) : null}
            onChange={value => {
              setDateTo(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
            }}
            slotProps={{ textField: { size: 'small', fullWidth: true, required: true } }}
          />
          </LocalizationProvider>
        </Grid>
      </Grid>

      <Box sx={{ mt: 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant='h6' sx={{ fontWeight: 600 }}>{t.optionalInputLines}</Typography>
          <Button
            variant='outlined'
            startIcon={<i className='tabler-plus' />}
            onClick={() => setInputRows(prev => [...prev, { code: '', name: '', amount: '', inputTypeId: '' }])}
          >{t.addInputLine}</Button>
        </Box>

        {inputRows.length === 0 ? (
          <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
            {t.noInputLinesNote}
          </Typography>
        ) : (
          <Grid container spacing={3} sx={{ mt: 1 }}>
            {inputRows.map((row, index) => (
              <Fragment key={index}>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    label={t.inputCodeLabel}
                    value={row.code}
                    onChange={event => updateRow(index, 'code', event.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    label={t.inputNameLabel}
                    value={row.name}
                    onChange={event => updateRow(index, 'name', event.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    type='number'
                    label={t.amount}
                    value={row.amount}
                    inputProps={{ step: 'any' }}
                    onChange={event => updateRow(index, 'amount', event.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                  <TextField
                    fullWidth
                    size='small'
                    type='number'
                    label='Input Type ID'
                    required
                    value={row.inputTypeId}
                    inputProps={{ min: 1, step: 1 }}
                    onChange={event => updateRow(index, 'inputTypeId', event.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4} sx={{ display: 'flex', alignItems: 'center' }}>
                  <Tooltip title={t.deleteLine}>
                    <IconButton color='error' size='small' onClick={() => removeRow(index)} aria-label={t.deleteInputLine}>
                      <i className='tabler-trash' />
                    </IconButton>
                  </Tooltip>
                </Grid>
              </Fragment>
            ))}
          </Grid>
          )}
        </Box>
      </Box>
    </Card>
  )
}

export default PhieuLuongCreate
