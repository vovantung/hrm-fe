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
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { ACCOUNT_TYPE_OPTIONS } from './accountTypes'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// VI: Bản ghi chi tiết tài khoản (GET /api/config/accounts/{id}) trả các cột bảng account_account theo snake_case.
// EN: Account detail records (GET /api/config/accounts/{id}) return account_account columns in snake_case.
type AccountRecordType = {
  id: number
  code?: string | null
  name?: string | null
  account_type?: string | null
  company_id?: number | null
  reconcile?: boolean | null
  active?: boolean | null
  is_deferred?: boolean | null
}

// VI: Trang chi tiết tài khoản (chỉnh sửa) và tạo tài khoản mới — cùng một form theo sườn trang chi tiết nhân viên
//     (header cố định nút quay lại + Lưu, phần form cuộn trong khung Card cao cố định). Không có accountId =
//     chế độ tạo mới (route /taikhoan/create); có accountId = chế độ sửa (/taikhoan/[id]).
//     ⚠️ BE saveAccount() kiểm tra mã trùng và danh sách loại hợp lệ; các field không có trên form (company_id,
//     is_deferred) được gửi lại từ bản ghi gốc để không bị ghi đè thành null/false.
// EN: Account detail (edit) and account creation — one shared form on the employee-detail skeleton
//     (fixed header with back + Save, form scrolls inside the fixed-height Card frame). No accountId =
//     create mode (route /taikhoan/create); with accountId = edit mode (/taikhoan/[id]).
//     ⚠️ The BE saveAccount() checks duplicate codes and the valid type list; fields not on this form
//     (company_id, is_deferred) are echoed from the original record so they are not overwritten with null/false.
const TaiKhoanDetail = ({ accountId }: { accountId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !accountId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<AccountRecordType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [code, setCode] = useState<string>('')
  const [name, setName] = useState<string>('')
  const [accountType, setAccountType] = useState<string>('off_balance')
  const [reconcile, setReconcile] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(true)
  const [deferred, setDeferred] = useState<boolean>(false)

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Chế độ tạo mới không tải bản ghi — form trống với các mặc định ở trên.
    // EN: Create mode loads no record — an empty form with the defaults above.
    if (isCreate) {
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/accounts/${accountId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const account = json?.data as AccountRecordType

      setRecord(account)
      setCode(account?.code ?? '')
      setName(account?.name ?? '')
      setAccountType(account?.account_type || 'off_balance')
      setReconcile(Boolean(account?.reconcile))
      setActive(Boolean(account?.active ?? true))
      setDeferred(Boolean(account?.is_deferred))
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
  }, [accountId])

  async function handleSave() {
    if (!isCreate && !record) return

    if (!code.trim()) {
      setSuccess('')
      setError('Mã tài khoản là bắt buộc.')

      return
    }

    if (!name.trim()) {
      setSuccess('')
      setError('Tên tài khoản là bắt buộc.')

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload dùng chung tạo/sửa theo DTO AccountConfigRequest phía Java; company_id/is_deferred giữ
    //     nguyên từ bản ghi gốc (form này không sửa hai field đó).
    // EN: Shared create/edit payload per the Java AccountConfigRequest DTO; company_id/is_deferred are echoed
    //     from the original record (this form does not edit them).
    const payload = {
      code: code.trim(),
      name: name.trim(),
      accountType,
      companyId: record?.company_id ?? null,
      reconcile,
      active,
      deferred
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/accounts` : `${erpUrl}/api/config/accounts/${record?.id}`,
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
        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của tài khoản vừa tạo (id nằm trong data.details).
        // EN: On success, navigate straight to the new account's detail page (id lives in data.details).
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess('Đã lưu tài khoản.')
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveAccountFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createAccount : 'Lưu thay đổi'

  // VI: Loại của bản ghi cũ có thể nằm ngoài danh sách Odoo 20 hiện hành (giá trị legacy) — bổ sung chính giá
  //     trị đó vào select để form không làm mất loại khi lưu, giữ nguyên nhãn mã thô nếu lạ.
  // EN: A legacy record's type may fall outside the current Odoo 20 list — add that very value to the select
  //     so saving never loses the type, keeping the raw code as its label when unknown.
  const accountTypeOptions =
    accountType && !ACCOUNT_TYPE_OPTIONS(locale).some(option => option.value === accountType)
      ? [...ACCOUNT_TYPE_OPTIONS(locale), { value: accountType, label: accountType }]
      : ACCOUNT_TYPE_OPTIONS(locale)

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
      {/* Header kiểu Odoo: nút quay lại + tiêu đề bên trái, trạng thái + nút Lưu luôn hiển thị bên phải */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          {/* VI: Nút quay lại thu nhỏ xuống hộp 32x32 (size small, icon 20px) như trang chi tiết sản phẩm.
              EN: Back button shrunk to a 32x32 box (size small, 20px icon) like the product detail page. */}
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
            {isCreate ? t.createAccount : `Chi tiết tài khoản${record?.code ? ` ${record.code}` : ''}`}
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
        {/* VI: Nút Lưu cùng định dạng trang chi tiết sản phẩm: IconButton viền divider, nền trong suốt, hộp 36x36,
            icon đĩa mềm 24px (lớn hơn nút quay lại 32px một cỡ vì glyph nhẹ hơn); nhãn đầy đủ ở tooltip + aria-label
            qua saveLabel (span bọc ngoài cho tooltip khi disabled), đang lưu hiện spinner 24px.
            EN: Save button in the product detail formatting: bordered transparent IconButton, 36x36 box, 24px
            floppy icon (one size up from the 32px back button because the glyph reads lighter); full label in
            tooltip + aria-label via saveLabel (span-wrapped so it shows while disabled), 24px spinner while saving. */}
        <Tooltip title={saveLabel}>
          <span>
            <IconButton
              onClick={handleSave}
              disabled={saving || !code.trim() || !name.trim()}
              aria-label={saveLabel}
              sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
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
          Tài khoản mới sẽ được tạo qua POST {erpUrl}/api/config/accounts. Mã và tên tài khoản là bắt buộc; mã
          không được trùng với tài khoản khác.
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

      {/* VI: Vùng cuộn nội bộ như sườn trang chi tiết nhân viên (header cố định, form cuộn trong khung cố định). */}
      {/* EN: Internal scroll area like the employee-detail skeleton (fixed header, form scrolls in the fixed frame). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        <Box sx={{ mt: 4, maxWidth: 760 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                size='small'
                label={t.accountCode}
                value={code}
                onChange={event => setCode(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                size='small'
                label={t.accountName}
                value={name}
                onChange={event => setName(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.accountType}</InputLabel>
                <Select
                  label={t.accountType}
                  value={accountType}
                  onChange={event => setAccountType(event.target.value)}
                  disabled={saving}
                >
                  {accountTypeOptions.map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={<Switch checked={reconcile} onChange={event => setReconcile(event.target.checked)} disabled={saving} />}
                label='Cho phép đối soát (reconcile)'
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={<Switch checked={active} onChange={event => setActive(event.target.checked)} disabled={saving} />}
                label={t.active}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={<Switch checked={deferred} onChange={event => setDeferred(event.target.checked)} disabled={saving} />}
                label='Tài khoản hoãn (deferred)'
              />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Card>
  )
}

export default TaiKhoanDetail
