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
import { useUiText } from '@/hooks/useUiText'

// VI: Bản ghi chi tiết tiền tệ (GET /api/config/currencies/{id}) trả các cột bảng res_currency theo snake_case;
//     `name` là mã ISO 4217, `decimal_places` là trường BE tính lại từ `rounding`.
// EN: Currency detail records (GET /api/config/currencies/{id}) return res_currency columns in snake_case;
//     `name` is the ISO 4217 code and `decimal_places` is recomputed by the BE from `rounding`.
type CurrencyRecordType = {
  id: number
  name?: string | null
  full_name?: string | null
  symbol?: string | null
  rounding?: number | null
  decimal_places?: number | null
  active?: boolean | null
  position?: string | null
  iso_numeric?: number | null
  currency_unit_label?: string | null
  currency_subunit_label?: string | null
}

// VI: Trang chi tiết tiền tệ (chỉnh sửa) và tạo tiền tệ mới — cùng một form theo sườn trang chi tiết tài khoản
//     (header cố định nút quay lại + Lưu, phần form cuộn trong khung Card cao cố định). Không có currencyId =
//     chế độ tạo mới (route /tiente/create); có currencyId = chế độ sửa (/tiente/[id]).
//     ⚠️ BE saveCurrency() buộc mã ISO tối đa 3 ký tự và không trùng, ký hiệu bắt buộc, rounding > 0;
//     `decimal_places` không gửi lên (BE tự tính và từ chối nếu client gửi lệch) nên chỉ hiển thị đọc.
// EN: Currency detail (edit) and currency creation — one shared form on the account-detail skeleton
//     (fixed header with back + Save, form scrolls inside the fixed-height Card frame). No currencyId =
//     create mode (route /tiente/create); with currencyId = edit mode (/tiente/[id]).
//     ⚠️ The BE saveCurrency() requires an ISO code of at most 3 chars, unique, a symbol, and rounding > 0;
//     `decimal_places` is never sent (the BE computes it and rejects mismatches) so it is display-only here.
const TienTeDetail = ({ currencyId }: { currencyId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !currencyId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<CurrencyRecordType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [code, setCode] = useState<string>('')
  const [fullName, setFullName] = useState<string>('')
  const [symbol, setSymbol] = useState<string>('')
  const [rounding, setRounding] = useState<string>('')
  const [unitLabel, setUnitLabel] = useState<string>('')
  const [subunitLabel, setSubunitLabel] = useState<string>('')
  const [isoNumeric, setIsoNumeric] = useState<string>('')
  const [position, setPosition] = useState<string>('after')
  const [active, setActive] = useState<boolean>(true)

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
      const res = await fetch(`${erpUrl}/api/config/currencies/${currencyId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const currency = json?.data as CurrencyRecordType

      setRecord(currency)
      setCode(currency?.name ?? '')
      setFullName(currency?.full_name ?? '')
      setSymbol(currency?.symbol ?? '')
      setRounding(currency?.rounding != null ? String(currency.rounding) : '')
      setUnitLabel(currency?.currency_unit_label ?? '')
      setSubunitLabel(currency?.currency_subunit_label ?? '')
      setIsoNumeric(currency?.iso_numeric != null ? String(currency.iso_numeric) : '')
      setPosition(currency?.position || 'after')
      setActive(Boolean(currency?.active ?? true))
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
  }, [currencyId])

  async function handleSave() {
    if (!isCreate && !record) return

    if (!code.trim()) {
      setSuccess('')
      setError(t.currencyCodeRequired)

      return
    }

    if (code.trim().length > 3) {
      setSuccess('')
      setError(t.currencyCodeMaxLength)

      return
    }

    if (!symbol.trim()) {
      setSuccess('')
      setError(t.currencySymbolRequired)

      return
    }

    const roundingValue = rounding.trim() === '' ? null : Number(rounding)

    if (roundingValue !== null && (Number.isNaN(roundingValue) || roundingValue <= 0)) {
      setError(t.roundingInvalid)
      setSaving(false)

      return
    }

    const isoNumericValue = isoNumeric.trim() === '' ? null : Number(isoNumeric)

    if (isoNumericValue !== null && (Number.isNaN(isoNumericValue) || !Number.isInteger(isoNumericValue))) {
      setError(t.numericIsoCodeInvalid)
      setSaving(false)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo DTO CurrencyConfigRequest phía Java; KHÔNG gửi decimalPlaces (BE tự tính từ rounding
    //     và báo lỗi nếu client gửi lệch). Ô trống gửi null để BE giữ mặc định của nó (rounding 0.01 khi null).
    // EN: Payload per the Java CurrencyConfigRequest DTO; decimalPlaces is never sent (the BE recomputes it
    //     from rounding and rejects mismatches). Blank fields send null for the BE defaults (rounding 0.01).
    const payload = {
      name: code.trim(),
      fullName: fullName.trim() || null,
      symbol: symbol.trim(),
      rounding: roundingValue,
      position,
      isoNumeric: isoNumericValue,
      currencyUnitLabel: unitLabel.trim() || null,
      currencySubunitLabel: subunitLabel.trim() || null,
      active
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/currencies` : `${erpUrl}/api/config/currencies/${record?.id}`,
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
        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của tiền tệ vừa tạo (id nằm trong data.details).
        // EN: On success, navigate straight to the new currency's detail page (id lives in data.details).
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess(t.currencySaved)
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveCurrencyFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createCurrency : t.saveChangesLabel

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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem) như sườn trang chi tiết tài khoản.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the account-detail skeleton.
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
            {isCreate ? t.createCurrency : `${t.currencyDetailsTitle}${record?.name ? ` ${record.name}` : ''}`}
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
              disabled={saving || !code.trim() || !symbol.trim()}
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
          {t.newCurrencyNote(erpUrl)}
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

      {/* VI: Vùng cuộn nội bộ như sườn trang chi tiết tài khoản (header cố định, form cuộn trong khung cố định). */}
      {/* EN: Internal scroll area like the account-detail skeleton (fixed header, form scrolls in the fixed frame). */}
      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        <Box sx={{ mt: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.currencyCodeIsoLabel}
                value={code}
                onChange={event => setCode(event.target.value)}
                disabled={saving}
                required
                helperText={t.currencyCodeMaxHint}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
              <TextField
                fullWidth
                size='small'
                label={t.fullName}
                value={fullName}
                onChange={event => setFullName(event.target.value)}
                disabled={saving}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.symbol}
                value={symbol}
                onChange={event => setSymbol(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.roundingLabel}
                value={rounding}
                onChange={event => setRounding(event.target.value)}
                disabled={saving}
                inputProps={{ inputMode: 'decimal' }}
                helperText={t.roundingEmptyDefaultHint}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              {/* VI: Số thập phân là trường BE tính từ rounding — chỉ hiển thị, không gửi lên khi lưu. */}
              {/* EN: Decimal places are computed by the BE from rounding — display-only, never sent on save. */}
              <TextField
                fullWidth
                size='small'
                label={t.decimalPlaces}
                value={record?.decimal_places ?? ''}
                disabled
                helperText={t.autoCalculatedFromRounding}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.currencyUnitTextLabel}
                value={unitLabel}
                onChange={event => setUnitLabel(event.target.value)}
                disabled={saving}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.minorCurrencyUnitLabel}
                value={subunitLabel}
                onChange={event => setSubunitLabel(event.target.value)}
                disabled={saving}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.numericIsoCodeLabel}
                value={isoNumeric}
                onChange={event => setIsoNumeric(event.target.value)}
                disabled={saving}
                inputProps={{ inputMode: 'numeric' }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t.symbolPosition}</InputLabel>
                <Select
                  label={t.symbolPosition}
                  value={position}
                  onChange={event => setPosition(event.target.value)}
                  disabled={saving}
                >
                  <MenuItem value='before'>{t.beforeAmountLabel}</MenuItem>
                  <MenuItem value='after'>{t.afterAmountLabel}</MenuItem>
                </Select>
              </FormControl>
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

export default TienTeDetail
