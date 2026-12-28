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
import { TAX_AMOUNT_TYPE_OPTIONS, TAX_EXIGIBILITY_OPTIONS, TAX_USE_OPTIONS } from './taxTypes'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// VI: Bản ghi chi tiết thuế (GET /api/config/taxes/{id}) trả các cột bảng account_tax theo snake_case.
// EN: Tax detail records (GET /api/config/taxes/{id}) return account_tax columns in snake_case.
type TaxRecordType = {
  id: number
  name?: string | null
  description?: string | null
  amount?: number | null
  amount_type?: string | null
  type_tax_use?: string | null
  company_id?: number | null
  country_id?: number | null
  tax_group_id?: number | null
  sequence?: number | null
  active?: boolean | null
  price_include?: boolean | null
  tax_exigibility?: string | null
  cash_basis_transition_account_id?: number | null
}

type OptionType = {
  id: number
  name?: string | null
  code?: string | null
}

// VI: Trang chi tiết thuế (chỉnh sửa) và tạo thuế mới — cùng một form theo sườn các trang chi tiết trước
//     (header cố định nút quay lại + Lưu, form cuộn trong khung Card cao cố định). Không có taxId = chế độ
//     tạo mới (route /thue/create); có taxId = chế độ sửa (/thue/[id]).
//     ⚠️ BE saveTax() buộc tên thuế, kiểm tra loại/giá trị hợp lệ và thay repartition line CHỈ khi gửi kèm
//     tài khoản thuế — để trống ô Tài khoản thuế khi sửa sẽ giữ nguyên các dòng phân bổ hiện có ở DB.
//     Mô tả (description) và thuế con của thuế nhóm (group) không nằm trong DTO của BE nên không sửa ở
//     form này: mô tả được giữ nguyên ở DB khi sửa, danh sách thuế con của thuế nhóm cũng vậy.
// EN: Tax detail (edit) and tax creation — one shared form on the previous detail skeletons
//     (fixed header with back + Save, form scrolls inside the fixed-height Card frame). No taxId =
//     create mode (route /thue/create); with taxId = edit mode (/thue/[id]).
//     ⚠️ The BE saveTax() requires the tax name, validates type/amount, and replaces repartition lines ONLY
//     when a tax account is sent — leaving Tax account empty on edit keeps the existing repartition lines.
//     Description and a group tax's child taxes are not in the BE DTO, so they are not edited here: the
//     description is preserved in the DB on update, and so are a group tax's child taxes.
const ThueDetail = ({ taxId }: { taxId?: string }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !taxId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<TaxRecordType | null>(null)
  const [accountOptions, setAccountOptions] = useState<OptionType[]>([])
  const [groupOptions, setGroupOptions] = useState<OptionType[]>([])
  const [countryOptions, setCountryOptions] = useState<OptionType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [amountType, setAmountType] = useState<string>('percent')
  const [amount, setAmount] = useState<string>('')
  const [typeTaxUse, setTypeTaxUse] = useState<string>('sale')
  const [taxGroupId, setTaxGroupId] = useState<string>('')
  const [countryId, setCountryId] = useState<string>('')
  const [taxAccountId, setTaxAccountId] = useState<string>('')
  const [cashBasisAccountId, setCashBasisAccountId] = useState<string>('')
  const [sequence, setSequence] = useState<string>('')
  const [priceInclude, setPriceInclude] = useState<boolean>(false)
  const [taxExigibility, setTaxExigibility] = useState<string>('on_invoice')
  const [active, setActive] = useState<boolean>(true)

  // VI: Tải một danh mục cho select (tài khoản/nhóm thuế/quốc gia) — lỗi nguồn phụ không chặn form.
  // EN: Load one catalog for a select (accounts/tax groups/countries) — an auxiliary failure never blocks the form.
  async function fetchOptions(model: string, limit: number): Promise<OptionType[]> {
    try {
      const res = await fetch(`${erpUrl}/api/config/${model}?limit=${limit}&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return []

      const json = await res.json().catch(() => null)

      return (json?.data?.items ?? []) as OptionType[]
    } catch {
      return []
    }
  }

  // VI: Bổ sung một tài khoản đã chọn (có thể đã lưu trữ nên không nằm trong danh mục active) vào select —
  //     tải riêng bản ghi đó theo id để form không làm mất giá trị khi lưu.
  // EN: Add one selected account (possibly archived, hence absent from the active catalog) into the select —
  //     fetch that single record by id so saving never loses the value.
  async function fetchAccountById(accountId: number): Promise<OptionType | null> {
    try {
      const res = await fetch(`${erpUrl}/api/config/accounts/${accountId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!res.ok) return null

      const json = await res.json().catch(() => null)
      const account = json?.data as OptionType | undefined

      return account?.id != null ? account : null
    } catch {
      return null
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    const [accounts, groups, countries] = await Promise.all([
      fetchOptions('accounts', 500),
      fetchOptions('tax-groups', 100),
      fetchOptions('countries', 500)
    ])

    setGroupOptions(groups)
    setCountryOptions(countries)

    // VI: Chế độ tạo mới không tải bản ghi — chỉ tải các danh mục cho select, nhóm thuế mặc định chọn nhóm đầu tiên.
    // EN: Create mode loads no record — only the catalogs for the selects, defaulting the tax group to the first option.
    if (isCreate) {
      setAccountOptions(accounts)

      if (groups.length > 0) {
        setTaxGroupId(String(groups[0].id))
      }

      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/taxes/${taxId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const tax = json?.data as TaxRecordType

      setRecord(tax)
      setName(tax?.name ?? '')
      setAmountType(tax?.amount_type || 'percent')
      setAmount(tax?.amount != null ? String(tax.amount) : '')
      setTypeTaxUse(tax?.type_tax_use || 'sale')
      setTaxGroupId(tax?.tax_group_id != null ? String(tax.tax_group_id) : '')
      setCountryId(tax?.country_id != null ? String(tax.country_id) : '')
      setSequence(tax?.sequence != null ? String(tax.sequence) : '')
      setPriceInclude(Boolean(tax?.price_include))
      setTaxExigibility(tax?.tax_exigibility || 'on_invoice')
      setActive(Boolean(tax?.active ?? true))
      setCashBasisAccountId(
        tax?.cash_basis_transition_account_id != null ? String(tax.cash_basis_transition_account_id) : ''
      )

      // VI: Tài khoản thuế hiện tại của thuế không nằm trên account_tax (nằm ở repartition line) nên form luôn
      //     bắt đầu trống và chỉ ghi dòng phân bổ mới khi người dùng chọn tài khoản khác — xem cảnh báo đầu file.
      let options = accounts

      for (const selectedId of [tax?.cash_basis_transition_account_id]) {
        if (selectedId != null && !options.some(account => account.id === selectedId)) {
          const current = await fetchAccountById(selectedId)

          if (current) {
            options = [current, ...options]
          }
        }
      }

      setAccountOptions(options)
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
  }, [taxId])

  async function handleSave() {
    if (!isCreate && !record) return

    if (!name.trim()) {
      setSuccess('')
      setError('Tên thuế là bắt buộc.')

      return
    }

    const amountValue = amount.trim() === '' ? null : Number(amount)

    if (amountValue !== null && Number.isNaN(amountValue)) {
      setError('Giá trị thuế không hợp lệ (phải là số).')
      setSaving(false)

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

    // VI: Payload theo DTO TaxConfigRequest phía Java; company_id gửi lại từ bản ghi gốc (form này không sửa
    //     công ty), taxAccountId trống thì gửi null để BE giữ nguyên repartition line hiện có khi sửa.
    // EN: Payload per the Java TaxConfigRequest DTO; company_id is echoed from the original record (this form
    //     does not edit the company), and an empty taxAccountId sends null so the BE keeps existing lines on edit.
    const payload = {
      name: name.trim(),
      amount: amountValue,
      amountType,
      typeTaxUse,
      companyId: record?.company_id ?? null,
      countryId: countryId ? Number(countryId) : null,
      taxGroupId: taxGroupId ? Number(taxGroupId) : null,
      sequence: sequenceValue,
      active,
      priceInclude,
      taxExigibility,
      cashBasisTransitionAccountId: cashBasisAccountId ? Number(cashBasisAccountId) : null,
      taxAccountId: taxAccountId ? Number(taxAccountId) : null
    }

    try {
      const res = await fetch(isCreate ? `${erpUrl}/api/config/taxes` : `${erpUrl}/api/config/taxes/${record?.id}`, {
        method: isCreate ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      if (isCreate) {
        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của thuế vừa tạo (id nằm trong data.details).
        // EN: On success, navigate straight to the new tax's detail page (id lives in data.details).
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess('Đã lưu thuế.')
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveTaxFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createTax : 'Lưu thay đổi'

  // VI: Loại/nhóm của bản ghi cũ có thể nằm ngoài danh sách tải được (giá trị lạ/id đã lưu trữ) — bổ sung chính
  //     giá trị đó vào select tương ứng để form không làm mất dữ liệu khi lưu.
  // EN: A legacy record's type/group may fall outside the loaded lists — add that very value to the matching
  //     select so saving never loses data.
  const amountTypeOptions =
    amountType && !TAX_AMOUNT_TYPE_OPTIONS(locale).some(option => option.value === amountType)
      ? [...TAX_AMOUNT_TYPE_OPTIONS(locale), { value: amountType, label: amountType }]
      : TAX_AMOUNT_TYPE_OPTIONS(locale)

  const groupSelectOptions =
    taxGroupId && !groupOptions.some(group => String(group.id) === taxGroupId)
      ? [{ id: Number(taxGroupId), name: `Nhóm thuế #${taxGroupId}` }, ...groupOptions]
      : groupOptions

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
            {isCreate ? t.createTax : `Chi tiết thuế${record?.name ? ` ${record.name}` : ''}`}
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
              disabled={saving || !name.trim()}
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
          Thuế mới sẽ được tạo qua POST {erpUrl}/api/config/taxes. Chỉ tên thuế là bắt buộc.
        </Typography>
      )}

      {record?.amount_type === 'group' && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          Đây là thuế nhóm (group): danh sách thuế con hiện tại được giữ nguyên ở DB, form này không sửa được
          các thuế con.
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
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                size='small'
                label={t.taxName}
                value={name}
                onChange={event => setName(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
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
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.taxType}</InputLabel>
                <Select
                  label={t.taxType}
                  value={amountType}
                  onChange={event => setAmountType(event.target.value)}
                  disabled={saving}
                >
                  {amountTypeOptions.map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                size='small'
                label='Giá trị thuế'
                value={amount}
                onChange={event => setAmount(event.target.value)}
                disabled={saving}
                inputProps={{ inputMode: 'decimal' }}
                helperText='Theo % với loại phần trăm; để trống = 0'
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.appliesTo}</InputLabel>
                <Select
                  label={t.appliesTo}
                  value={typeTaxUse}
                  onChange={event => setTypeTaxUse(event.target.value)}
                  disabled={saving}
                >
                  {TAX_USE_OPTIONS(locale).map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.taxGroup}</InputLabel>
                <Select
                  label={t.taxGroup}
                  value={taxGroupId}
                  onChange={event => setTaxGroupId(event.target.value)}
                  disabled={saving}
                >
                  <MenuItem value=''>
                    <em>{t.notSetGroup}</em>
                  </MenuItem>
                  {groupSelectOptions.map(group => (
                    <MenuItem key={group.id} value={String(group.id)}>
                      {group.name ?? `Nhóm thuế #${group.id}`}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.country}</InputLabel>
                <Select
                  label={t.country}
                  value={countryId}
                  onChange={event => setCountryId(event.target.value)}
                  disabled={saving}
                >
                  <MenuItem value=''>
                    <em>{t.systemDefault}</em>
                  </MenuItem>
                  {countryOptions.map(country => (
                    <MenuItem key={country.id} value={String(country.id)}>
                      {country.name ?? `Quốc gia #${country.id}`}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.taxAccount}</InputLabel>
                <Select
                  label={t.taxAccount}
                  value={taxAccountId}
                  onChange={event => setTaxAccountId(event.target.value)}
                  disabled={saving}
                >
                  <MenuItem value=''>
                    <em>(Không đặt — giữ nguyên dòng phân bổ hiện có khi sửa)</em>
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
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.cashBasisTransitAccount}</InputLabel>
                <Select
                  label={t.cashBasisTransitAccount}
                  value={cashBasisAccountId}
                  onChange={event => setCashBasisAccountId(event.target.value)}
                  disabled={saving}
                >
                  <MenuItem value=''>
                    <em>{t.notSet}</em>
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
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.taxPointLabel}</InputLabel>
                <Select
                  label={t.taxPointLabel}
                  value={taxExigibility}
                  onChange={event => setTaxExigibility(event.target.value)}
                  disabled={saving}
                >
                  {TAX_EXIGIBILITY_OPTIONS(locale).map(option => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Switch checked={priceInclude} onChange={event => setPriceInclude(event.target.checked)} disabled={saving} />
                }
                label='Giá đã bao gồm thuế'
              />
            </Grid>
            <Grid item xs={12}>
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

export default ThueDetail
