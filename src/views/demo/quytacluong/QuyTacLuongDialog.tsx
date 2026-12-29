'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import Grid from '@mui/material/Grid'
import InputLabel from '@mui/material/InputLabel'
import LinearProgress from '@mui/material/LinearProgress'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import type { SelectChangeEvent } from '@mui/material/Select'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

// Component Imports
import DraggableDialog from '@/components/erp/DraggableDialog'
import OdooTabs from '@/components/erp/OdooTabs'
import type { OdooTabItem } from '@/components/erp/OdooTabs'

// Util Imports (local)
import {
  getAmountSelectOptions,
  getAppearsOnPayslipOptions,
  getConditionSelectOptions,
  getPythonVarsHelp
} from './quyTacLuongTypes'
import type { OptionRowType, SalaryRuleFormState, SalaryRuleRecordType } from './quyTacLuongTypes'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

const TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

// VI: Hộp thoại sửa/thêm một quy tắc lương, thiết kế như trang chi tiết Quy tắc lương (khối chính trên
//     notebook Chung | Tuỳ chọn đầu vào | Hiển thị | Kế toán) nhưng dùng nhúng trong tab Quy tắc lương
//     của trang Cấu trúc lương: bấm một dòng quy tắc (hoặc Thêm dòng mới) mở hộp này; bấm nút áp dụng chỉ
//     áp thay đổi vào dòng trong bảng — ghi thật xuống BE khi lưu cấu trúc lương ở header trang cha
//     (đúng mô hình staged của form nhúng Odoo, thay đổi chưa lưu cấu trúc thì chưa ghi).
// EN: Edit/create dialog for one salary rule, designed like the Salary Rules detail page (main block above
//     the General | Input Options | Display | Accounting notebook) but embedded in the payroll structure's
//     Salary Rules tab: clicking a rule row (or Add new) opens it; applying only stages the change into the
//     table row — persistence happens when the parent page saves the structure (Odoo embedded-form staging).
type QuyTacLuongDialogProps = {
  open: boolean
  erpUrl: string
  existingId: number | null
  original: SalaryRuleRecordType | null
  initialForm: SalaryRuleFormState
  relationsLoaded: boolean
  structureIds: number[]
  structures: OptionRowType[]
  categories: OptionRowType[]
  partners: OptionRowType[]
  countries: OptionRowType[]
  accounts: OptionRowType[]
  tags: OptionRowType[]
  sections: OptionRowType[]
  onClose: () => void
  onApply: (form: SalaryRuleFormState, relationsLoaded: boolean) => void
}

const QuyTacLuongDialog = ({
  open,
  erpUrl,
  existingId,
  original,
  initialForm,
  relationsLoaded,
  structureIds,
  structures,
  categories,
  partners,
  countries,
  accounts,
  tags,
  sections,
  onClose,
  onApply
}: QuyTacLuongDialogProps) => {
  const t = useUiText()
  const locale = useUiLocale()
  const [form, setForm] = useState<SalaryRuleFormState>(initialForm)
  const [error, setError] = useState<string>('')
  const [localRelationsLoaded, setLocalRelationsLoaded] = useState<boolean>(relationsLoaded)
  const [relationsLoading, setRelationsLoading] = useState<boolean>(false)
  const [relationsError, setRelationsError] = useState<boolean>(false)
  const [displayStructureIds, setDisplayStructureIds] = useState<number[]>(structureIds)

  const patch = (next: Partial<SalaryRuleFormState>) => setForm(current => ({ ...current, ...next }))

  // VI: Mỗi lần mở hộp (theo rule đang sửa) nạp lại bản sao form từ dòng được chọn để huỷ bỏ thay đổi
  //     không chạm vào dữ liệu gốc trên bảng.
  // EN: Each open (per edited rule) re-clones the form from the selected row so cancelling never mutates it.
  useEffect(() => {
    if (!open) return

    setForm({
      ...initialForm,
      categoryIds: [...initialForm.categoryIds],
      debitTagIds: [...initialForm.debitTagIds],
      creditTagIds: [...initialForm.creditTagIds]
    })
    setError('')
    setRelationsError(false)
    setLocalRelationsLoaded(relationsLoaded)
    setDisplayStructureIds(structureIds)

    // VI: Rule có sẵn mà quan hệ category/tag chưa nạp (dòng vừa gắn từ danh mục) thì đọc relations ngay
    //     khi mở hộp để các ô chọn nhiều hiển thị đúng; đọc lỗi thì giữ nguyên hành vi giữ quan hệ cũ.
    // EN: For an existing rule whose category/tag relations are not loaded yet (freshly attached row),
    //     read relations on open so the multi-selects are correct; on failure relations stay untouched.
    if (existingId != null && !relationsLoaded) {
      let cancelled = false

      setRelationsLoading(true)

      void (async () => {
        try {
          const res = await fetch(`${erpUrl}/api/config/salary-rules/${existingId}/relations`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })

          const json = await res.json().catch(() => null)

          if (cancelled) return

          if (!res.ok || json?.success === false) {
            setRelationsError(true)

            return
          }

          setForm(current => ({
            ...current,
            categoryIds: (json?.data?.categoryIds ?? []) as number[],
            debitTagIds: (json?.data?.debitTagIds ?? []) as number[],
            creditTagIds: (json?.data?.creditTagIds ?? []) as number[]
          }))
          setLocalRelationsLoaded(true)

          if (Array.isArray(json?.data?.structureIds)) {
            setDisplayStructureIds(json.data.structureIds as number[])
          }
        } catch {
          if (!cancelled) setRelationsError(true)
        } finally {
          if (!cancelled) setRelationsLoading(false)
        }
      })()

      return () => {
        cancelled = true
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, existingId])

  const inputUsedInDefinition = Boolean(original?.input_used_in_definition)
  const relationsLocked = existingId != null && !localRelationsLoaded

  // VI: Validate mirror trang chi tiết Quy tắc lương (gồm required động của input_section) trước khi áp.
  // EN: Validate mirroring the Salary Rules detail page (including the dynamic input_section required).
  const handleApply = () => {
    if (!form.name.trim()) {
      setError(t.salaryRuleNameRequired)

      return
    }

    if (!form.code.trim()) {
      setError(t.salaryRuleCodeRequired)

      return
    }

    if (form.conditionSelect === 'python' && !form.conditionPython.trim()) {
      setError(t.pythonConditionRequired)

      return
    }

    if (form.amountSelect === 'percentage') {
      if (form.conditionSelect !== 'property_input' && !form.amountPercentageBase.trim()) {
        setError(t.percentageBaseRequired)

        return
      }

      if (!Number.isFinite(Number(form.amountPercentage))) {
        setError(t.salaryPercentageMustBeNumber)

        return
      }
    }

    if (form.amountSelect === 'fix' && !Number.isFinite(Number(form.amountFix))) {
      setError(t.fixedAmountMustBeNumber)

      return
    }

    if (form.amountSelect === 'code' && !form.amountPythonCompute.trim()) {
      setError(t.payrollPythonCodeRequired)

      return
    }

    if (form.amountSelect !== 'code' && form.amountSelect !== 'property_input' && !form.quantity.trim()) {
      setError(t.quantityRequiredForComputation)

      return
    }

    // VI: Required động như trang chi tiết, trừ khi danh mục phần trống (txu3 hiện 0 phần — xem ghi chú validate ở QuyTacLuongDetail).
    // EN: Dynamic required like the detail page, except when the section catalog is empty (txu3 has 0 sections — see the note in QuyTacLuongDetail).
    if ((form.inputUsageEmployee || (form.inputUsagePayslip && form.conditionSelect === 'property_input')) && !form.inputSectionId && sections.length > 0) {
      setError(t.inputSectionRequired)

      return
    }

    setError('')
    onApply(form, localRelationsLoaded)
  }

  const renderSwitchField = (
    label: string,
    checked: boolean,
    onChange: (value: boolean) => void,
    disabled = false
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={event => onChange(event.target.checked)} disabled={disabled} size='small' />}
        label={label}
      />
    </Grid>
  )

  const renderSelectField = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: { value: string; label: string }[],
    disabled = false
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={disabled}>
          {options.map(option => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Grid>
  )

  const renderMultiSelectField = (
    label: string,
    value: number[],
    onChange: (value: number[]) => void,
    options: OptionRowType[],
    disabled = false
  ) => (
    <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select
          multiple
          label={label}
          value={value}
          onChange={(event: SelectChangeEvent<number[]>) => onChange(event.target.value as number[])}
          disabled={disabled}
          renderValue={selected =>
            (selected as number[]).map(id => options.find(option => option.id === id)?.name ?? `#${id}`).join(', ')
          }
        >
          {options.map(option => (
            <MenuItem key={option.id} value={option.id}>
              {option.name ?? t.itemByOptionId(option.id)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Grid>
  )

  const renderOptionSelectField = (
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
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={disabled}>
          <MenuItem value=''>
            <em>{emptyLabel}</em>
          </MenuItem>
          {value && !options.some(option => String(option.id) === value) && <MenuItem value={value}>{t.itemByValue(value)}</MenuItem>}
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

  const generalTabContent = (
    <Box>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>{t.condition}</Typography>
      <Grid container spacing={4} sx={{ mb: 3 }}>
        {renderSelectField(
          t.basedOnConditionLabel,
          form.conditionSelect,
          value => patch({ conditionSelect: value }),
          getConditionSelectOptions(locale),
          inputUsedInDefinition
        )}
        {form.conditionSelect === 'domain' && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              label={t.domainLabel}
              placeholder={t.domainExample}
              value={form.conditionDomain}
              onChange={event => patch({ conditionDomain: event.target.value })}
            />
          </Grid>
        )}
        {form.conditionSelect === 'python' && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={5}
              label={t.pythonCondition}
              value={form.conditionPython}
              onChange={event => patch({ conditionPython: event.target.value })}
            />
            <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
              {getPythonVarsHelp(locale)}
            </Typography>
          </Grid>
        )}
      </Grid>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>{t.computationTab}</Typography>
      <Grid container spacing={4}>
        {renderSelectField(t.computationMethodLabel, form.amountSelect, value => patch({ amountSelect: value }), getAmountSelectOptions(locale))}
        {form.amountSelect === 'percentage' && (
          <>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                label={t.percentageBase}
                placeholder='VD: BASIC'
                value={form.amountPercentageBase}
                onChange={event => patch({ amountPercentageBase: event.target.value })}
                required={form.conditionSelect !== 'property_input'}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
              <TextField
                fullWidth
                size='small'
                type='number'
                label={t.percentage}
                value={form.amountPercentage}
                onChange={event => patch({ amountPercentage: event.target.value })}
                inputProps={{ step: 'any' }}
              />
            </Grid>
          </>
        )}
        {form.amountSelect === 'fix' && (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField
              fullWidth
              size='small'
              type='number'
              label={t.fixedAmount}
              value={form.amountFix}
              onChange={event => patch({ amountFix: event.target.value })}
              inputProps={{ step: 'any' }}
            />
          </Grid>
        )}
        {form.amountSelect !== 'code' && form.amountSelect !== 'property_input' && (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField
              fullWidth
              size='small'
              label={t.quantity}
              placeholder='VD: 1.0'
              value={form.quantity}
              onChange={event => patch({ quantity: event.target.value })}
              required
            />
          </Grid>
        )}
        {form.amountSelect === 'code' && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={6}
              label={t.pythonCodeLabel}
              value={form.amountPythonCompute}
              onChange={event => patch({ amountPythonCompute: event.target.value })}
            />
            <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
              {getPythonVarsHelp(locale)}
            </Typography>
          </Grid>
        )}
        {renderOptionSelectField(t.partnerCompanyPayableLabel, form.partnerId, value => patch({ partnerId: value }), partners, t.notChosen)}
      </Grid>
    </Box>
  )

  const inputTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.inputName}
          placeholder='VD: Basic Salary'
          value={form.inputName}
          onChange={event => patch({ inputName: event.target.value })}
        />
      </Grid>
      {renderOptionSelectField(
        t.salaryRuleSectionLabel,
        form.inputSectionId,
        value => patch({ inputSectionId: value }),
        sections,
        t.notChosen,
        false,
        sections.length === 0 ? t.noInputSectionsHint : undefined
      )}
      {renderSwitchField(t.defaultSelectionLabel, form.inputSelectedByDefault, value => patch({ inputSelectedByDefault: value }))}
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label={t.defaultValue}
          value={form.inputDefaultValue}
          onChange={event => patch({ inputDefaultValue: event.target.value })}
          disabled={!form.inputSelectedByDefault}
          inputProps={{ step: 'any' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.inputSuffix}
          placeholder='VD: monthly…'
          value={form.inputSuffix}
          onChange={event => patch({ inputSuffix: event.target.value })}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={3}
          label={t.inputInstructions}
          value={form.userInstructions}
          onChange={event => patch({ userInstructions: event.target.value })}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.usedInDefinition}
          value={inputUsedInDefinition ? t.credit : t.no}
          helperText={t.computedFieldReadonlyHint}
          disabled
        />
      </Grid>
    </Grid>
  )

  const displayTabContent = (
    <Grid container spacing={4}>
      {renderSelectField(t.showOnPayslipLabel, form.appearsOnPayslip, value => patch({ appearsOnPayslip: value }), getAppearsOnPayslipOptions(locale))}
      {renderSwitchField(t.showInPdfAdditionalInfoLabel, form.displayInPdfExtraInfo, value => patch({ displayInPdfExtraInfo: value }))}
      {renderSwitchField(t.titleOnlyLabel, form.titleOnly, value => patch({ titleOnly: value }))}
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        {/^#[0-9a-fA-F]{6}$/.test(form.color) ? (
          <TextField
            fullWidth
            size='small'
            type='color'
            label={t.color}
            value={form.color}
            onChange={event => patch({ color: event.target.value })}
            InputLabelProps={{ shrink: true }}
          />
        ) : (
          <TextField fullWidth size='small' label={t.color} value={form.color} onChange={event => patch({ color: event.target.value })} />
        )}
      </Grid>
      {renderSwitchField(t.boldLabel, form.bold, value => patch({ bold: value }))}
      {renderSwitchField(t.italicLabel, form.italic, value => patch({ italic: value }))}
      {renderSwitchField(t.underlineLabel, form.underline, value => patch({ underline: value }))}
      {renderSwitchField(t.indentedLabel, form.indented, value => patch({ indented: value }))}
      {renderSwitchField(t.spaceAboveLabel, form.spaceAbove, value => patch({ spaceAbove: value }))}
      {renderSwitchField(t.hideAmountLabel, form.hideAmount, value => patch({ hideAmount: value }))}
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          label={t.additionalDisplayName}
          placeholder={t.additionalInfoPrintedBelow}
          value={form.note}
          onChange={event => patch({ note: event.target.value })}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={3}
          label={t.explanationTemplate}
          value={form.explanationTemplate}
          onChange={event => patch({ explanationTemplate: event.target.value })}
        />
      </Grid>
    </Grid>
  )

  const accountingTabContent = (
    <Grid container spacing={4}>
      {renderOptionSelectField(t.debitAccountLabel, form.accountDebitId, value => patch({ accountDebitId: value }), accounts, t.noneLabel)}
      {renderOptionSelectField(t.creditAccountLabel, form.accountCreditId, value => patch({ accountCreditId: value }), accounts, t.noneLabel)}
      {renderMultiSelectField(t.debitLineVatTagLabel, form.debitTagIds, value => patch({ debitTagIds: value }), tags, !form.accountDebitId || relationsLocked)}
      {renderMultiSelectField(t.creditLineVatTagLabel, form.creditTagIds, value => patch({ creditTagIds: value }), tags, !form.accountCreditId || relationsLocked)}
      {renderSwitchField(t.splitOnNamesLabel, form.splitMoveLines, value => patch({ splitMoveLines: value }))}
      {renderSwitchField(t.excludedFromNetLabel, form.notComputedInNet, value => patch({ notComputedInNet: value }))}
      {renderSwitchField(
        t.employeeOnJournalLineLabel,
        form.employeeMoveLine,
        value => patch({ employeeMoveLine: value }),
        Boolean(original?.batch_payroll_move_lines)
      )}
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label={t.computationRound}
          value={form.roundOfComputation}
          onChange={event => patch({ roundOfComputation: event.target.value })}
          inputProps={{ step: 1 }}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={2}
          label={t.analyticDistribution}
          helperText={t.analyticAllocationDialogHint}
          value={original?.analytic_distribution == null ? '—' : JSON.stringify(original.analytic_distribution)}
          disabled
        />
      </Grid>
    </Grid>
  )

  const tabs: OdooTabItem[] = [
    { value: 'general', label: 'Chung', icon: 'tabler-info-circle', content: generalTabContent },
    ...(form.inputUsageEmployee || form.inputUsagePayslip
      ? [{ value: 'input', label: t.inputOptionsTab, icon: 'tabler-input', content: inputTabContent } as OdooTabItem]
      : []),
    { value: 'display', label: t.displayTab, icon: 'tabler-eye', content: displayTabContent },
    { value: 'accounting', label: t.accounting, icon: 'tabler-calculator', content: accountingTabContent }
  ]

  // VI: Hộp thoại dùng DraggableDialog dùng chung (kéo bằng thanh tiêu đề + kéo giãn cạnh/góc khi bật resizable);
  //     bề rộng khởi đầu 1200px, chiều cao khóa 840px (nội dung cuộn bên trong), chân hộp chứa ghi chú staged + Huỷ/Áp dụng.
  // EN: The dialog uses the shared DraggableDialog (title-bar drag + edge/corner resize when resizable is on);
  //     it starts 1200px wide and locked 840px tall (content scrolls inside), with the staged note + Cancel/Apply in the footer.
  return (
    <DraggableDialog
      open={open}
      onClose={onClose}
      resizable
      width={1200}
      height={840}
      title={
        existingId != null
          ? `${t.editSalaryRuleTitle}${original?.code ? ` ${original.code}` : ''}${original?.name ? ` — ${original.name}` : ''}`
          : t.addNewSalaryRuleLabel
      }
      footer={
        <>
          <Typography variant='body2' sx={{ color: 'text.secondary', flexGrow: 1 }}>
            {t.applyRuleChangesToTableNote}
          </Typography>
          <Button variant='outlined' size='small' onClick={onClose}>{t.cancel}</Button>
          <Button variant='contained' size='small' onClick={handleApply} startIcon={<i className='tabler-device-floppy' />}>{t.applyChanges}</Button>
        </>
      }
    >
      <Box sx={{ '& .MuiInputBase-root, & .MuiInputLabel-root': { fontFamily: TEXT_FONT_FAMILY, fontSize: '0.85rem' } }}>
        {relationsLoading && <LinearProgress sx={{ mb: 2 }} />}
        {original?.modified_by_user && (
          <Alert severity='warning' sx={{ mb: 3 }}>{t.manualRuleEditedNotice}</Alert>
        )}
        {original?.created_by_user && (
          <Alert severity='info' sx={{ mb: 3 }}>{t.manualRuleCreatedNotice}</Alert>
        )}
        {relationsError && (
          <Alert severity='warning' sx={{ mb: 3 }}>
            {t.ruleGroupsTagsLoadFailedNote}
          </Alert>
        )}
        {error && (
          <Alert severity='error' sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* VI: Khối chính phía trên notebook như trang chi tiết (main_details của Odoo), riêng ô Cấu trúc lương
            chỉ đọc dạng chọn nhiều bị khoá: gắn/gỡ cấu trúc quản lý bằng bảng quy tắc ở trang cha, tránh sửa
            ở đây mâu thuẫn với cơ chế hợp nhất liên kết của BE khi lưu cấu trúc.
            EN: Main block above the notebook like the detail page (Odoo main_details), except the structures
            field is a disabled multi-select: attach/detach is managed by the parent page's rules table,
            avoiding contradictions with the BE's link-union on structure save. */}
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
            <TextField
              fullWidth
              size='small'
              label={t.salaryRuleName}
              placeholder={t.exampleNetSalary}
              value={form.name}
              onChange={event => patch({ name: event.target.value })}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField
              fullWidth
              size='small'
              label={t.code}
              value={form.code}
              onChange={event => patch({ code: event.target.value })}
              required
            />
          </Grid>
          {renderMultiSelectField(t.salaryCategoriesLabel, form.categoryIds, value => patch({ categoryIds: value }), categories, relationsLocked)}
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControl fullWidth size='small'>
              <InputLabel>{t.payrollStructure}</InputLabel>
              <Select
                multiple
                label={t.payrollStructure}
                value={displayStructureIds}
                disabled
                renderValue={selected =>
                  (selected as number[]).map(id => structures.find(option => option.id === id)?.name ?? `#${id}`).join(', ')
                }
              >
                {structures.map(option => (
                  <MenuItem key={option.id} value={option.id}>
                    {option.name ?? t.itemByOptionId(option.id)}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{t.attachDetachStructureHint}</FormHelperText>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControlLabel
              control={
                <Switch
                  checked={form.inputUsageEmployee}
                  onChange={event => patch({ inputUsageEmployee: event.target.checked })}
                  size='small'
                />
              }
              label={t.inputFromEmployee}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <FormControlLabel
              control={
                <Switch
                  checked={form.inputUsagePayslip}
                  onChange={event => patch({ inputUsagePayslip: event.target.checked })}
                  size='small'
                />
              }
              label={t.inputFromPayslip}
            />
          </Grid>
          {renderOptionSelectField(t.country, form.countryId, value => patch({ countryId: value }), countries, t.allCountriesOption)}
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
            <TextField
              fullWidth
              size='small'
              type='number'
              label={t.sequence}
              value={form.sequence}
              onChange={event => patch({ sequence: event.target.value })}
              inputProps={{ step: 1 }}
            />
          </Grid>
          {renderSwitchField(
            t.employerCostLabel,
            form.appearsOnEmployeeCostDashboard,
            value => patch({ appearsOnEmployeeCostDashboard: value })
          )}
          {renderSwitchField(t.active, form.active, value => patch({ active: value }))}
        </Grid>

        <OdooTabs tabGap='2px' strongTabColors roundedTabCorners tabHeight={38} defaultValue='general' tabs={tabs} />

        <Box sx={{ mt: 2 }} />
      </Box>
    </DraggableDialog>
  )
}

export default QuyTacLuongDialog
