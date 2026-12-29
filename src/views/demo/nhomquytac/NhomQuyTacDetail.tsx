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
import { useUiText } from '@/hooks/useUiText'

// Util Imports (local)
import type { OptionRowType, SalaryRuleCategoryRecordType } from './nhomQuyTacTypes'

// VI: Trang chi tiết nhóm quy tắc lương (`hr.salary.rule.category`) và tạo mới — cùng một form một khối
//     theo sườn trang chi tiết nhân viên, mirror form Odoo action 942: tên/mã bắt buộc, danh mục cha
//     (domain quốc gia như Odoo, không chọn chính nó/con cháu), quốc gia, mô tả, các loại thời gian tuỳ
//     chọn ("Optional on"), cờ Premium Pay hợp pháp; khối số tiền premium (giờ/ngày/% giờ) chỉ hiện khi
//     cha là Premium Pay — đúng invisible="not parent_is_premium_pay" của arch. Khi sửa còn hiện số quy
//     tắc thuộc nhóm + danh mục con (chỉ đọc). Không có categoryId = tạo mới; có = sửa.
// EN: Salary rule category detail (`hr.salary.rule.category`) and creation — one single-block form on the
//     employee-detail skeleton, mirroring the Odoo action-942 form: required name/code, parent category
//     (Odoo country domain, never itself/descendants), country, note, optional-on work entry types, legal
//     Premium Pay flag; the premium amounts block (per hour/day/% rate) shows only when the parent is a
//     Premium Pay — Odoo's invisible="not parent_is_premium_pay". Editing also shows the rule count and
//     child categories (read-only).
const NhomQuyTacDetail = ({ categoryId }: { categoryId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !categoryId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<SalaryRuleCategoryRecordType | null>(null)
  const [categories, setCategories] = useState<OptionRowType[]>([])
  const [countries, setCountries] = useState<OptionRowType[]>([])
  const [workEntryTypes, setWorkEntryTypes] = useState<OptionRowType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [parentId, setParentId] = useState<string>('')
  const [countryId, setCountryId] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [isPremiumPay, setIsPremiumPay] = useState<boolean>(false)
  const [premiumPerHour, setPremiumPerHour] = useState<string>('0')
  const [premiumPerDay, setPremiumPerDay] = useState<string>('0')
  const [premiumPercentage, setPremiumPercentage] = useState<string>('0')
  const [active, setActive] = useState<boolean>(true)
  const [optionalOnIds, setOptionalOnIds] = useState<number[]>([])
  const [optionalLoaded, setOptionalLoaded] = useState<boolean>(false)
  const [ruleCount, setRuleCount] = useState<number | null>(null)

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Các danh mục cho ô chọn là nguồn phụ — tải nền, lỗi không chặn form chính.
    // EN: Select catalogs are auxiliary — background loads, failures never block the main form.
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'salary-rule-categories')
      .then(setCategories)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'countries')
      .then(setCountries)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'work-entry-types')
      .then(setWorkEntryTypes)
      .catch(() => undefined)

    if (isCreate) {
      setOptionalLoaded(true)
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/salary-rule-categories/${categoryId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const category = json?.data as SalaryRuleCategoryRecordType

      setRecord(category)
      setName(category?.name ?? '')
      setCode(category?.code ?? '')
      setParentId(category?.parent_id != null ? String(category.parent_id) : '')
      setCountryId(category?.country_id != null ? String(category.country_id) : '')
      setNote(category?.note ?? '')
      setIsPremiumPay(Boolean(category?.is_premium_pay))
      setPremiumPerHour(category?.premium_amount_per_hour != null ? String(category.premium_amount_per_hour) : '0')
      setPremiumPerDay(category?.premium_amount_per_day != null ? String(category.premium_amount_per_day) : '0')
      setPremiumPercentage(
        category?.premium_percentage_hourly_rate != null ? String(category.premium_percentage_hourly_rate) : '0'
      )
      setActive(Boolean(category?.active ?? true))

      // VI: Đọc quan hệ Optional on + đếm quy tắc thuộc nhóm (nguồn phụ; lỗi không chặn form, khi lưu
      //     không gửi quan hệ Optional on để BE giữ nguyên).
      // EN: Read Optional-on relations + count this category's rules (auxiliary; failures never block
      //     the form, and saving then omits Optional-on so the BE keeps it).
      void (async () => {
        try {
          const relRes = await fetch(`${erpUrl}/api/config/salary-rule-categories/${categoryId}/relations`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          const relJson = await relRes.json().catch(() => null)

          if (relRes.ok && relJson?.success !== false) {
            setOptionalOnIds((relJson?.data?.optionalOnWorkEntryTypeIds ?? []) as number[])
            setOptionalLoaded(true)
          }
        } catch {
          // VI: Bỏ qua — ô Optional on khoá tới khi đọc lại được.
          // EN: Ignore — the Optional-on field stays locked until a successful re-read.
        }

        try {
          const rules = await fetchAllMasterDataRows<{ id: number }>(erpUrl, 'salary-rules')

          const entries = await Promise.all(
            rules.map(async rule => {
              try {
                const ruleRes = await fetch(`${erpUrl}/api/config/salary-rules/${rule.id}/relations`, {
                  method: 'GET',
                  headers: { 'Content-Type': 'application/json' }
                })

                const ruleJson = await ruleRes.json().catch(() => null)

                if (!ruleRes.ok || ruleJson?.success === false) return null

                return (ruleJson?.data?.categoryIds ?? []) as number[]
              } catch {
                return null
              }
            })
          )

          if (entries.some(entry => entry === null)) return

          const count = (entries.filter(Boolean) as number[][]).filter(ids =>
            ids.includes(Number(categoryId))
          ).length

          setRuleCount(count)
        } catch {
          // VI: Bỏ qua — ô số quy tắc hiện '—'.
          // EN: Ignore — the rule-count field shows '—'.
        }
      })()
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
  }, [categoryId])

  // VI: Danh mục cha không được là chính nó hay cháu của nó, và đúng domain quốc gia của Odoo
  //     (quốc gia trống hoặc bằng quốc gia của nhóm đang sửa khi đã chọn).
  // EN: The parent cannot be the category itself or a descendant, and follows Odoo's country domain
  //     (empty country or equal to this category's chosen country).
  const excludedParentIds = (() => {
    if (isCreate || !categoryId) return new Set<number>()

    const excluded = new Set<number>([Number(categoryId)])
    const queue = [Number(categoryId)]

    while (queue.length > 0) {
      const current = queue.shift() as number

      for (const row of categories.filter(item => String(item.parent_id ?? '') === String(current))) {
        if (!excluded.has(row.id)) {
          excluded.add(row.id)
          queue.push(row.id)
        }
      }
    }

    return excluded
  })()

  const parentOptions = categories.filter(
    row => !excludedParentIds.has(row.id) && (!countryId || row.country_id == null || String(row.country_id) === countryId)
  )

  const selectedParent = parentId ? categories.find(row => String(row.id) === parentId) : undefined

  const parentIsPremiumPay = parentId
    ? Boolean(selectedParent?.is_premium_pay ?? (record?.parent_id != null && String(record.parent_id) === parentId ? record.parent_is_premium_pay : false))
    : false

  const childNames = isCreate
    ? []
    : categories.filter(row => String(row.parent_id ?? '') === String(categoryId)).map(row => row.name ?? `#${row.id}`)

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError(t.salaryRuleGroupNameRequiredMessage)

      return
    }

    if (!code.trim()) {
      setSuccess('')
      setError(t.salaryRuleGroupCodeRequiredMessage)

      return
    }

    const premiumValues = [premiumPerHour, premiumPerDay, premiumPercentage]

    if (premiumValues.some(value => value.trim() !== '' && (!Number.isFinite(Number(value)) || Number(value) < 0))) {
      setSuccess('')
      setError(t.premiumAmountPercentNonNegativeMessage)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo SalaryRuleCategoryConfigRequest phía Java. Optional on chỉ gửi khi đã đọc được
    //     quan hệ hiện tại (null ở BE = giữ nguyên, tránh xoá nhầm khi tải lỗi).
    // EN: Payload per the Java SalaryRuleCategoryConfigRequest. Optional-on is sent only after its
    //     relations were read (null at the BE keeps them, avoiding accidental clears on load failures).
    const payload = {
      name: name.trim(),
      code: code.trim(),
      parentId: parentId ? Number(parentId) : null,
      countryId: countryId ? Number(countryId) : null,
      note: note.trim() || null,
      isPremiumPay,
      premiumAmountPerHour: premiumPerHour.trim() ? Number(premiumPerHour) : null,
      premiumAmountPerDay: premiumPerDay.trim() ? Number(premiumPerDay) : null,
      premiumPercentageHourlyRate: premiumPercentage.trim() ? Number(premiumPercentage) : null,
      active,
      ...(optionalLoaded ? { optionalOnWorkEntryTypeIds: optionalOnIds } : {})
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/salary-rule-categories` : `${erpUrl}/api/config/salary-rule-categories/${record?.id}`,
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
        setSuccess(t.salaryRuleGroupSavedMessage)
        setRecord({ ...(record as SalaryRuleCategoryRecordType), name: name.trim(), code: code.trim() })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveRuleCategoryFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createRuleCategory : t.saveChangesLabel

  const renderOptionSelect = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: OptionRowType[],
    emptyLabel: string,
    disabled = false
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
            {isCreate ? t.createRuleCategory : `${t.salaryRuleGroupDetailsTitle}${record?.name ? ` ${record.name}` : ''}`}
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
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32, p: 0 }}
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
              label={t.ruleCategoryName}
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
              required
            />
          </Grid>
          {renderOptionSelect(t.parentCategory, parentId, setParentId, parentOptions, t.noParentRootGroupLabel)}
          {renderOptionSelect(t.country, countryId, setCountryId, countries, t.allCountriesOption)}
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={3}
              label={t.descriptionNoteLabel}
              value={note}
              onChange={event => setNote(event.target.value)}
              disabled={saving}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.optionalOnLabel}</InputLabel>
              <Select
                multiple
                label={t.optionalOnLabel}
                value={optionalOnIds}
                onChange={(event: SelectChangeEvent<number[]>) => setOptionalOnIds(event.target.value as number[])}
                disabled={saving || !optionalLoaded}
                renderValue={selected =>
                  (selected as number[]).length > 0
                    ? (selected as number[])
                        .map(id => workEntryTypes.find(option => option.id === id)?.name ?? `#${id}`)
                        .join(', ')
                    : t.notUsedOnTimelineLabel
                }
              >
                {workEntryTypes.map(option => (
                  <MenuItem key={option.id} value={option.id}>
                    {option.code ? `${option.code} — ` : ''}
                    {option.name ?? t.itemByOptionId(option.id)}
                  </MenuItem>
                ))}
              </Select>
              {!optionalLoaded && <FormHelperText>{t.relationLockedNotice}</FormHelperText>}
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControlLabel
              control={
                <Switch checked={isPremiumPay} onChange={event => setIsPremiumPay(event.target.checked)} disabled={saving} size='small' />
              }
              label={t.premiumPayValidGroupLabel}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControlLabel
              control={<Switch checked={active} onChange={event => setActive(event.target.checked)} disabled={saving} size='small' />}
              label={t.active}
            />
          </Grid>

          {/* VI: Khối số tiền premium chỉ hiện khi cha là Premium Pay — đúng invisible="not parent_is_premium_pay" của arch Odoo.
              EN: The premium amounts block shows only when the parent is a Premium Pay — Odoo's invisible="not parent_is_premium_pay". */}
          {parentIsPremiumPay && (
            <>
              <Grid item xs={12}>
                <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                  Premium Pay
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField
                  fullWidth
                  size='small'
                  type='number'
                  label={t.premiumAmountPerHourLabel}
                  value={premiumPerHour}
                  onChange={event => setPremiumPerHour(event.target.value)}
                  disabled={saving}
                  inputProps={{ step: 'any', min: 0 }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField
                  fullWidth
                  size='small'
                  type='number'
                  label={t.premiumAmountPerDayLabel}
                  value={premiumPerDay}
                  onChange={event => setPremiumPerDay(event.target.value)}
                  disabled={saving}
                  inputProps={{ step: 'any', min: 0 }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField
                  fullWidth
                  size='small'
                  type='number'
                  label={t.hourlyRatePercentLabel}
                  value={premiumPercentage}
                  onChange={event => setPremiumPercentage(event.target.value)}
                  disabled={saving}
                  inputProps={{ step: 'any', min: 0 }}
                />
              </Grid>
            </>
          )}

          {!isCreate && (
            <>
              <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                <TextField
                  fullWidth
                  size='small'
                  label={t.salaryRuleGroupRuleCountLabel}
                  value={ruleCount === null ? '—' : ruleCount}
                  helperText={t.salaryRuleCountReadOnlyLabel}
                  disabled
                />
              </Grid>
              <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
                <TextField
                  fullWidth
                  size='small'
                  label={t.subcategoryLabel}
                  value={childNames.join(', ') || '—'}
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

export default NhomQuyTacDetail
