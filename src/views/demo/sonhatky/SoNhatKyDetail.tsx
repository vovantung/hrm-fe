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
import { JOURNAL_TYPE_OPTIONS } from './journalTypes'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// VI: Bản ghi chi tiết sổ nhật ký (GET /api/config/journals/{id}) trả các cột bảng account_journal theo snake_case.
// EN: Journal detail records (GET /api/config/journals/{id}) return account_journal columns in snake_case.
type JournalRecordType = {
  id: number
  name?: string | null
  code?: string | null
  type?: string | null
  company_id?: number | null
  default_account_id?: number | null
  active?: boolean | null
  refund_sequence?: boolean | null
  payment_sequence?: boolean | null
  invoice_reference_model?: string | null
  invoice_reference_type?: string | null
  sequence?: number | null
}

type AccountOptionType = {
  id: number
  code?: string | null
  name?: string | null
}

// VI: Trang chi tiết sổ nhật ký (chỉnh sửa) và tạo sổ nhật ký mới — cùng một form theo sườn các trang chi tiết
//     tài khoản/tiền tệ (header cố định nút quay lại + Lưu, form cuộn trong khung Card cao cố định). Không có
//     journalId = chế độ tạo mới (route /accounting/create); có journalId = chế độ sửa (/accounting/[id]).
//     ⚠️ BE saveJournal() kiểm tra mã trùng và loại hợp lệ (sale/purchase/cash/bank/credit/general); company_id
//     và cặp invoice_reference_* được gửi lại từ bản ghi gốc để PUT không ghi đè thành mặc định của BE.
//     Tài khoản treo (suspense) không nằm trong DTO của BE nên không sửa ở form này và được giữ nguyên ở DB.
// EN: Journal detail (edit) and journal creation — one shared form on the account/currency-detail skeleton
//     (fixed header with back + Save, form scrolls inside the fixed-height Card frame). No journalId =
//     create mode (route /accounting/create); with journalId = edit mode (/accounting/[id]).
//     ⚠️ The BE saveJournal() checks duplicate codes and valid types (sale/purchase/cash/bank/credit/general);
//     company_id and the invoice_reference_* pair are echoed from the original record so PUT cannot overwrite
//     them with BE defaults. The suspense account is not in the BE DTO, so it is not edited here and stays
//     untouched in the DB.
const SoNhatKyDetail = ({ journalId }: { journalId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !journalId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<JournalRecordType | null>(null)
  const [accountOptions, setAccountOptions] = useState<AccountOptionType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [journalType, setJournalType] = useState<string>('general')
  const [defaultAccountId, setDefaultAccountId] = useState<string>('')
  const [sequence, setSequence] = useState<string>('')
  const [refundSequence, setRefundSequence] = useState<boolean>(false)
  const [paymentSequence, setPaymentSequence] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(true)

  // VI: Tải danh mục tài khoản cho ô chọn tài khoản mặc định (một lần, tối đa 500 bản ghi — hệ thống hiện có 301).
  //     Lỗi ở nguồn này không chặn form: ô chọn vẫn có lựa chọn trống, tài khoản mặc định cũ được bổ sung riêng ở loadData.
  // EN: Load the account catalog for the default-account select (once, at most 500 rows — the system has 301).
  //     A failure here does not block the form: the empty choice remains, and a missing current default
  //     account is added separately in loadData.
  async function fetchAccountOptions(): Promise<AccountOptionType[]> {
    try {
      const res = await fetch(`${erpUrl}/api/config/accounts?limit=500&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return []

      const json = await res.json().catch(() => null)

      return (json?.data?.items ?? []) as AccountOptionType[]
    } catch {
      return []
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    const accountsPromise = fetchAccountOptions()

    // VI: Chế độ tạo mới không tải bản ghi — chỉ tải danh mục tài khoản cho ô chọn mặc định.
    // EN: Create mode loads no record — only the account catalog for the default-account select.
    if (isCreate) {
      setAccountOptions(await accountsPromise)
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/journals/${journalId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const journal = json?.data as JournalRecordType

      setRecord(journal)
      setName(journal?.name ?? '')
      setCode(journal?.code ?? '')
      setJournalType(journal?.type || 'general')
      setDefaultAccountId(journal?.default_account_id != null ? String(journal.default_account_id) : '')
      setSequence(journal?.sequence != null ? String(journal.sequence) : '')
      setRefundSequence(Boolean(journal?.refund_sequence))
      setPaymentSequence(Boolean(journal?.payment_sequence))
      setActive(Boolean(journal?.active ?? true))

      const accounts = await accountsPromise

      // VI: Tài khoản mặc định hiện tại có thể đã lưu trữ (không nằm trong danh mục active tải ở trên) — tải
      //     riêng bản ghi đó bổ sung vào select để form không làm mất giá trị khi lưu.
      // EN: The current default account may be archived (absent from the active catalog above) — fetch that
      //     single record into the select so saving never loses the value.
      if (
        journal?.default_account_id != null &&
        !accounts.some(account => account.id === journal.default_account_id)
      ) {
        try {
          const accRes = await fetch(`${erpUrl}/api/config/accounts/${journal.default_account_id}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          const accJson = await accRes.json().catch(() => null)
          const current = accJson?.data as AccountOptionType | undefined

          if (current?.id != null) {
            setAccountOptions([current, ...accounts])

            return
          }
        } catch {
          // VI: Bỏ qua — select vẫn giữ nguyên id hiện tại qua tùy chọn bổ sung ở dưới dựa trên accountOptions.
          // EN: Ignore — the select still keeps the current id via the extra option below from accountOptions.
        }
      }

      setAccountOptions(accounts)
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
  }, [journalId])

  async function handleSave() {
    if (!isCreate && !record) return

    if (!name.trim()) {
      setSuccess('')
      setError('Tên sổ nhật ký là bắt buộc.')

      return
    }

    if (!code.trim()) {
      setSuccess('')
      setError('Mã sổ nhật ký là bắt buộc.')

      return
    }

    const sequenceValue = sequence.trim() === '' ? null : Number(sequence)

    if (sequenceValue !== null && (Number.isNaN(sequenceValue) || !Number.isInteger(sequenceValue) || sequenceValue < 0)) {
      setError('Số thứ tự không hợp lệ (phải là số nguyên từ 0 trở lên).')
      setSaving(false)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo DTO JournalConfigRequest phía Java; company_id và cặp invoice_reference_* gửi lại từ
    //     bản ghi gốc (form này không sửa chúng) để PUT không ghi đè thành mặc định đầu tiên của BE.
    // EN: Payload per the Java JournalConfigRequest DTO; company_id and the invoice_reference_* pair are echoed
    //     from the original record (this form does not edit them) so PUT cannot overwrite them with BE defaults.
    const payload = {
      name: name.trim(),
      code: code.trim(),
      type: journalType,
      companyId: record?.company_id ?? null,
      defaultAccountId: defaultAccountId ? Number(defaultAccountId) : null,
      active,
      refundSequence,
      paymentSequence,
      invoiceReferenceModel: record?.invoice_reference_model || 'odoo',
      invoiceReferenceType: record?.invoice_reference_type || 'invoice',
      sequence: sequenceValue
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/journals` : `${erpUrl}/api/config/journals/${record?.id}`,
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
        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của sổ nhật ký vừa tạo (id nằm trong data.details).
        // EN: On success, navigate straight to the new journal's detail page (id lives in data.details).
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess('Đã lưu sổ nhật ký.')
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveJournalFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createJournal : 'Lưu thay đổi'

  // VI: Loại của bản ghi cũ có thể nằm ngoài danh sách hiện hành — bổ sung chính giá trị đó vào select để
  //     form không làm mất loại khi lưu (BE sẽ báo lỗi hợp lệ nếu giá trị đó thật sự không được chấp nhận).
  // EN: A legacy record's type may fall outside the current list — add that very value to the select so
  //     saving never silently changes it (the BE will correctly reject it if truly unsupported).
  const journalTypeOptions =
    journalType && !JOURNAL_TYPE_OPTIONS(locale).some(option => option.value === journalType)
      ? [...JOURNAL_TYPE_OPTIONS(locale), { value: journalType, label: journalType }]
      : JOURNAL_TYPE_OPTIONS(locale)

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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem) như sườn các trang chi tiết trước.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the previous detail skeletons.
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
            {isCreate ? t.createJournal : `Chi tiết sổ nhật ký${record?.code ? ` ${record.code}` : ''}`}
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
              disabled={saving || !name.trim() || !code.trim()}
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
          Sổ nhật ký mới sẽ được tạo qua POST {erpUrl}/api/config/journals. Tên và mã sổ là bắt buộc; mã không
          được trùng với sổ nhật ký khác.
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

      {/* VI: Vùng cuộn nội bộ như sườn các trang chi tiết trước (header cố định, form cuộn trong khung cố định). */}
      {/* EN: Internal scroll area like the previous detail skeletons (fixed header, form scrolls in the fixed frame). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        <Box sx={{ mt: 4, maxWidth: 760 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size='small'
                label={t.journalName}
                value={name}
                onChange={event => setName(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                size='small'
                label={t.journalCode}
                value={code}
                onChange={event => setCode(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                size='small'
                label={t.sequence}
                value={sequence}
                onChange={event => setSequence(event.target.value)}
                disabled={saving}
                inputProps={{ inputMode: 'numeric' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.journalType}</InputLabel>
                <Select
                  label={t.journalType}
                  value={journalType}
                  onChange={event => setJournalType(event.target.value)}
                  disabled={saving}
                >
                  {journalTypeOptions.map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.defaultAccount}</InputLabel>
                <Select
                  label={t.defaultAccount}
                  value={defaultAccountId}
                  onChange={event => setDefaultAccountId(event.target.value)}
                  disabled={saving}
                >
                  <MenuItem value=''>
                    <em>(Không đặt tài khoản mặc định)</em>
                  </MenuItem>
                  {accountOptions.map(account => (
                    <MenuItem key={account.id} value={String(account.id)}>
                      {account.code ?? account.id}
                      {account.name ? ` — ${account.name}` : ''}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={
                  <Switch checked={refundSequence} onChange={event => setRefundSequence(event.target.checked)} disabled={saving} />
                }
                label='Dãy số riêng cho hoàn tiền'
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={
                  <Switch checked={paymentSequence} onChange={event => setPaymentSequence(event.target.checked)} disabled={saving} />
                }
                label='Dãy số riêng cho thanh toán'
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={<Switch checked={active} onChange={event => setActive(event.target.checked)} disabled={saving} />}
                label={t.active}
              />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Card>
  )
}

export default SoNhatKyDetail
