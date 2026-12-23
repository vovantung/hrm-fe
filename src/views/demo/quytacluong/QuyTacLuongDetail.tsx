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

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import type { OdooTabItem } from '@/components/erp/OdooTabs'

// Util Imports (local)
import {
  AMOUNT_SELECT_OPTIONS,
  APPEARS_ON_PAYSLIP_OPTIONS,
  CONDITION_SELECT_OPTIONS,
  PYTHON_VARS_HELP,
  normalizeAmountSelect,
  normalizeConditionSelect
} from './quyTacLuongTypes'
import type { OptionRowType, RuleRelationsType, SalaryRuleRecordType } from './quyTacLuongTypes'

// VI: Trang chi tiết quy tắc lương (`hr.salary.rule`) và tạo mới — cùng một form theo sườn trang chi tiết
//     nhân viên (header cố định quay lại + Lưu, notebook tab cuộn trong Card cao cố định). Không có ruleId =
//     tạo mới; có = sửa. Cấu trúc tab theo form Odoo action 944 đã đo live: khối chính (mã/nhóm/cấu trúc/
//     inputtable/quốc gia/trình tự) phía trên notebook Chung (điều kiện + tính toán) | Tuỳ chọn đầu vào
//     (chỉ hiện khi quy tắc nhận đầu vào) | Hiển thị | Kế toán. ⚠️ BE saveSalaryRule() ghi đè mọi field
//     trong DTO: các quan hệ m2m (cấu trúc/nhóm/tag) chỉ gửi khi đã đọc được qua endpoint relations;
//     analytic_distribution không sửa từ trang này (BE giữ nguyên trong DB).
// EN: Salary rule detail (`hr.salary.rule`) and creation — one shared form on the employee-detail skeleton
//     (fixed back + Save header, tab notebook scrolling inside the fixed-height Card). No ruleId = create;
//     with one = edit. Tab structure follows the live-measured Odoo action-944 form: main block (code/
//     categories/structures/inputtable/country/sequence) above the notebook General (condition +
//     computation) | Input Options (only when the rule takes input) | Display | Accounting. ⚠️ BE
//     saveSalaryRule() overwrites every DTO field: m2m relations (structures/categories/tags) are sent
//     only after being read via the relations endpoint; analytic_distribution is not edited here (BE keeps it).
const QuyTacLuongDetail = ({ ruleId }: { ruleId?: string }) => {
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !ruleId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<SalaryRuleRecordType | null>(null)
  const [structures, setStructures] = useState<OptionRowType[]>([])
  const [categories, setCategories] = useState<OptionRowType[]>([])
  const [partners, setPartners] = useState<OptionRowType[]>([])
  const [countries, setCountries] = useState<OptionRowType[]>([])
  const [accounts, setAccounts] = useState<OptionRowType[]>([])
  const [tags, setTags] = useState<OptionRowType[]>([])
  const [sections, setSections] = useState<OptionRowType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [sequence, setSequence] = useState<string>('10')
  const [countryId, setCountryId] = useState<string>('')
  const [conditionSelect, setConditionSelect] = useState<string>('none')
  const [conditionPython, setConditionPython] = useState<string>('result = True')
  const [conditionDomain, setConditionDomain] = useState<string>('')
  const [amountSelect, setAmountSelect] = useState<string>('fix')
  const [amountFix, setAmountFix] = useState<string>('0')
  const [amountPercentage, setAmountPercentage] = useState<string>('0')
  const [amountPercentageBase, setAmountPercentageBase] = useState<string>('')
  const [amountPythonCompute, setAmountPythonCompute] = useState<string>('result = 0')
  const [quantity, setQuantity] = useState<string>('1.0')
  const [note, setNote] = useState<string>('')
  const [color, setColor] = useState<string>('#000000')
  const [appearsOnPayslip, setAppearsOnPayslip] = useState<string>('always')
  const [appearsOnEmployeeCostDashboard, setAppearsOnEmployeeCostDashboard] = useState<boolean>(false)
  const [titleOnly, setTitleOnly] = useState<boolean>(false)
  const [bold, setBold] = useState<boolean>(false)
  const [underline, setUnderline] = useState<boolean>(false)
  const [italic, setItalic] = useState<boolean>(false)
  const [indented, setIndented] = useState<boolean>(false)
  const [spaceAbove, setSpaceAbove] = useState<boolean>(false)
  const [inputName, setInputName] = useState<string>('')
  const [inputUsageEmployee, setInputUsageEmployee] = useState<boolean>(false)
  const [inputUsagePayslip, setInputUsagePayslip] = useState<boolean>(false)
  const [inputDefaultValue, setInputDefaultValue] = useState<string>('0')
  const [inputSelectedByDefault, setInputSelectedByDefault] = useState<boolean>(false)
  const [inputSectionId, setInputSectionId] = useState<string>('')
  const [inputSuffix, setInputSuffix] = useState<string>('')
  const [displayInPdfExtraInfo, setDisplayInPdfExtraInfo] = useState<boolean>(false)
  const [explanationTemplate, setExplanationTemplate] = useState<string>('')
  const [hideAmount, setHideAmount] = useState<boolean>(false)
  const [userInstructions, setUserInstructions] = useState<string>('')
  const [roundOfComputation, setRoundOfComputation] = useState<string>('')
  const [notComputedInNet, setNotComputedInNet] = useState<boolean>(false)
  const [splitMoveLines, setSplitMoveLines] = useState<boolean>(false)
  const [employeeMoveLine, setEmployeeMoveLine] = useState<boolean>(false)
  const [accountDebitId, setAccountDebitId] = useState<string>('')
  const [accountCreditId, setAccountCreditId] = useState<string>('')
  const [partnerId, setPartnerId] = useState<string>('')
  const [active, setActive] = useState<boolean>(true)

  const [structureIds, setStructureIds] = useState<number[]>([])
  const [categoryIds, setCategoryIds] = useState<number[]>([])
  const [debitTagIds, setDebitTagIds] = useState<number[]>([])
  const [creditTagIds, setCreditTagIds] = useState<number[]>([])
  const [relationsLoaded, setRelationsLoaded] = useState<boolean>(false)

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Các danh mục cho ô chọn là nguồn phụ — tải nền, lỗi không chặn form.
    // EN: Select catalogs are auxiliary — background loads, failures never block the form.
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'payroll-structures')
      .then(setStructures)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'salary-rule-categories')
      .then(setCategories)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'partners')
      .then(setPartners)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'countries')
      .then(setCountries)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'accounts')
      .then(setAccounts)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'account-tags')
      .then(rows => setTags(rows.filter(tag => !tag.applicability || tag.applicability === 'taxes')))
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'salary-rule-sections')
      .then(setSections)
      .catch(() => undefined)

    if (isCreate) {
      setRelationsLoaded(true)
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/salary-rules/${ruleId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const rule = json?.data as SalaryRuleRecordType

      setRecord(rule)
      setName(rule?.name ?? '')
      setCode(rule?.code ?? '')
      setSequence(rule?.sequence != null ? String(rule.sequence) : '10')
      setCountryId(rule?.country_id != null ? String(rule.country_id) : '')
      setConditionSelect(normalizeConditionSelect(rule?.condition_select))
      setConditionPython(rule?.condition_python ?? 'result = True')
      setConditionDomain(rule?.condition_domain ?? '')
      setAmountSelect(normalizeAmountSelect(rule?.amount_select))
      setAmountFix(rule?.amount_fix != null ? String(rule.amount_fix) : '0')
      setAmountPercentage(rule?.amount_percentage != null ? String(rule.amount_percentage) : '0')
      setAmountPercentageBase(rule?.amount_percentage_base ?? '')
      setAmountPythonCompute(rule?.amount_python_compute ?? '')
      setQuantity(rule?.quantity ?? '1.0')
      setNote(rule?.note ?? '')
      setColor(rule?.color || '#000000')
      setAppearsOnPayslip(rule?.appears_on_payslip || 'always')
      setAppearsOnEmployeeCostDashboard(Boolean(rule?.appears_on_employee_cost_dashboard))
      setTitleOnly(Boolean(rule?.title))
      setBold(Boolean(rule?.bold))
      setUnderline(Boolean(rule?.underline))
      setItalic(Boolean(rule?.italic))
      setIndented(Boolean(rule?.indented))
      setSpaceAbove(Boolean(rule?.space_above))
      setInputName(rule?.input_name ?? '')
      setInputUsageEmployee(Boolean(rule?.input_usage_employee))
      setInputUsagePayslip(Boolean(rule?.input_usage_payslip))
      setInputDefaultValue(rule?.input_default_value != null ? String(rule.input_default_value) : '0')
      setInputSelectedByDefault(Boolean(rule?.input_selected_by_default))
      setInputSectionId(rule?.input_section != null ? String(rule.input_section) : '')
      setInputSuffix(rule?.input_suffix ?? '')
      setDisplayInPdfExtraInfo(Boolean(rule?.display_in_pdf_extra_info))
      setExplanationTemplate(rule?.explanation_template ?? '')
      setHideAmount(Boolean(rule?.hide_amount))
      setUserInstructions(rule?.user_instructions ?? '')
      setRoundOfComputation(rule?.round_of_computation != null ? String(rule.round_of_computation) : '')
      setNotComputedInNet(Boolean(rule?.not_computed_in_net))
      setSplitMoveLines(Boolean(rule?.split_move_lines))
      setEmployeeMoveLine(Boolean(rule?.employee_move_line))
      setAccountDebitId(rule?.account_debit != null ? String(rule.account_debit) : '')
      setAccountCreditId(rule?.account_credit != null ? String(rule.account_credit) : '')
      setPartnerId(rule?.partner_id != null ? String(rule.partner_id) : '')
      setActive(Boolean(rule?.active ?? true))

      // VI: Đọc quan hệ m2m hiện tại qua endpoint riêng; chỉ khi đọc thành công mới gửi kèm khi lưu.
      // EN: Read current m2m relations via the dedicated endpoint; sent on save only after a successful read.
      try {
        const relRes = await fetch(`${erpUrl}/api/config/salary-rules/${ruleId}/relations`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const relJson = await relRes.json().catch(() => null)

        if (relRes.ok && relJson?.success !== false) {
          const relations = relJson?.data as RuleRelationsType

          setStructureIds(relations?.structureIds ?? [])
          setCategoryIds(relations?.categoryIds ?? [])
          setDebitTagIds(relations?.debitTagIds ?? [])
          setCreditTagIds(relations?.creditTagIds ?? [])
          setRelationsLoaded(true)
        }
      } catch {
        // VI: Bỏ qua — các ô quan hệ giữ trống và bị khoá; khi lưu FE báo rõ thay vì lặng.
        // EN: Ignore — relation selects stay empty and locked; saving reports it explicitly instead of silently.
      }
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
  }, [ruleId])

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError('Tên quy tắc lương là bắt buộc.')

      return
    }

    if (!code.trim()) {
      setSuccess('')
      setError('Mã quy tắc lương là bắt buộc.')

      return
    }

    if (!relationsLoaded) {
      setSuccess('')
      setError('Chưa tải được cấu trúc/nhóm/tag hiện tại của quy tắc từ ERP — hãy tải lại trang trước khi lưu.')

      return
    }

    if (structureIds.length === 0) {
      setSuccess('')
      setError('Quy tắc lương phải thuộc ít nhất một cấu trúc lương.')

      return
    }

    if (conditionSelect === 'python' && !conditionPython.trim()) {
      setSuccess('')
      setError('Điều kiện Python là bắt buộc khi điều kiện theo biểu thức Python.')

      return
    }

    if (amountSelect === 'percentage') {
      if (conditionSelect !== 'property_input' && !amountPercentageBase.trim()) {
        setSuccess('')
        setError('Cơ sở tính phần trăm là bắt buộc khi tính theo phần trăm.')

        return
      }

      if (!Number.isFinite(Number(amountPercentage))) {
        setSuccess('')
        setError('Phần trăm tính lương phải là một số.')

        return
      }
    }

    if (amountSelect === 'fix' && !Number.isFinite(Number(amountFix))) {
      setSuccess('')
      setError('Giá trị cố định phải là một số.')

      return
    }

    if (amountSelect === 'code' && !amountPythonCompute.trim()) {
      setSuccess('')
      setError('Mã Python tính lương là bắt buộc khi tính theo mã Python.')

      return
    }

    if (amountSelect !== 'code' && amountSelect !== 'property_input' && !quantity.trim()) {
      setSuccess('')
      setError('Số lượng là bắt buộc với cách tính này.')

      return
    }

    // VI: Đúng required động trên form Odoo: input_section bắt buộc khi rule nhận đầu vào từ nhân viên,
    //     hoặc nhận từ phiếu lương với điều kiện theo giá trị đầu vào — NGOẠI LỆ khi danh mục phần trống:
    //     txu3 hiện có 0 bản ghi hr_salary_rule_section (đo live qua API) nên không có gì để chọn; ép bắt
    //     buộc sẽ khiến mọi quy tắc bật cờ đầu vào đều không lưu được. BE không kiểm tồn tại section và
    //     chịu cả tham chiếu trống/treo, nên danh mục trống thì cho lưu với phần để trống.
    // EN: Mirrors the Odoo form's dynamic required: input_section is mandatory when the rule takes
    //     employee input, or payslip input with an input-value condition — EXCEPT when the section
    //     catalog is empty: txu3 currently has 0 hr_salary_rule_section rows (measured live via API), so
    //     there is nothing to pick and enforcing it would block every input-using rule from saving. The BE
    //     does not validate section existence and tolerates empty/dangling references, so an empty catalog
    //     allows saving with the section left blank.
    if ((inputUsageEmployee || (inputUsagePayslip && conditionSelect === 'property_input')) && !inputSectionId && sections.length > 0) {
      setSuccess('')
      setError('Phần đầu vào là bắt buộc với quy tắc nhận đầu vào này.')

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo SalaryRuleConfigRequest phía Java (selection Odoo 20, quan hệ m2m gửi kèm khi đã tải).
    // EN: Payload per the Java SalaryRuleConfigRequest (Odoo 20 selections, m2m relations sent when loaded).
    const payload = {
      name: name.trim(),
      code: code.trim(),
      sequence: Math.trunc(Number(sequence) || 0),
      countryId: countryId ? Number(countryId) : null,
      conditionSelect,
      conditionPython,
      conditionDomain: conditionDomain.trim() || null,
      amountSelect,
      amountFix: Number(amountFix) || 0,
      amountPercentage: Number(amountPercentage) || 0,
      amountPercentageBase: amountPercentageBase.trim() || null,
      amountPythonCompute,
      quantity: quantity.trim() || '1.0',
      note: note.trim() || null,
      color: color.trim() || null,
      appearsOnPayslip,
      appearsOnEmployeeCostDashboard,
      title: titleOnly,
      bold,
      underline,
      italic,
      indented,
      spaceAbove,
      inputName: inputName.trim() || null,
      inputUsageEmployee,
      inputUsagePayslip,
      inputDefaultValue: Number(inputDefaultValue) || 0,
      inputSelectedByDefault,
      inputSectionId: inputSectionId ? Number(inputSectionId) : null,
      inputSuffix: inputSuffix.trim() || null,
      displayInPdfExtraInfo,
      explanationTemplate: explanationTemplate.trim() || null,
      hideAmount,
      userInstructions: userInstructions.trim() || null,
      roundOfComputation: roundOfComputation.trim() ? Math.trunc(Number(roundOfComputation)) : null,
      notComputedInNet,
      splitMoveLines,
      employeeMoveLine,
      accountDebitId: accountDebitId ? Number(accountDebitId) : null,
      accountCreditId: accountCreditId ? Number(accountCreditId) : null,
      partnerId: partnerId ? Number(partnerId) : null,
      active,
      structureIds,
      categoryIds,
      debitTagIds,
      creditTagIds
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/salary-rules` : `${erpUrl}/api/config/salary-rules/${record?.id}`,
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
        setSuccess('Đã lưu quy tắc lương.')
        setRecord({ ...(record as SalaryRuleRecordType), name: name.trim(), code: code.trim() })
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message : 'Lưu quy tắc lương thất bại')
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? 'Tạo mới quy tắc lương' : 'Lưu thay đổi'
  const inputUsedInDefinition = Boolean(record?.input_used_in_definition)

  const renderSwitchField = (
    label: string,
    checked: boolean,
    onChange: (value: boolean) => void,
    disabled = false
  ) => (
    <Grid item xs={12} sm={6} md={4}>
      <FormControlLabel
        control={<Switch checked={checked} onChange={event => onChange(event.target.checked)} disabled={saving || disabled} size='small' />}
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
    <Grid item xs={12} sm={6} md={4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={saving || disabled}>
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
    <Grid item xs={12} sm={6} md={4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select
          multiple
          label={label}
          value={value}
          onChange={(event: SelectChangeEvent<number[]>) => onChange(event.target.value as number[])}
          disabled={saving || disabled || !relationsLoaded}
          renderValue={selected =>
            (selected as number[])
              .map(id => options.find(option => option.id === id)?.name ?? `#${id}`)
              .join(', ')
          }
        >
          {options.map(option => (
            <MenuItem key={option.id} value={option.id}>
              {option.name ?? `Mục #${option.id}`}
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
    <Grid item xs={12} sm={6} md={4}>
      <FormControl fullWidth size='small'>
        <InputLabel>{label}</InputLabel>
        <Select label={label} value={value} onChange={event => onChange(event.target.value)} disabled={saving || disabled}>
          <MenuItem value=''>
            <em>{emptyLabel}</em>
          </MenuItem>
          {value &&
            !options.some(option => String(option.id) === value) && (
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

  const generalTabContent = (
    <Box>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>
        Điều kiện
      </Typography>
      <Grid container spacing={4} sx={{ mb: 3 }}>
        {renderSelectField(
          'Dựa trên (điều kiện)',
          conditionSelect,
          setConditionSelect,
          CONDITION_SELECT_OPTIONS,
          inputUsedInDefinition
        )}
        {conditionSelect === 'domain' && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              label='Miền áp dụng (domain)'
              placeholder="VD: [('country_id', '=', 241)] — áp dụng trên phiếu lương (hr.payslip)"
              value={conditionDomain}
              onChange={event => setConditionDomain(event.target.value)}
              disabled={saving}
            />
          </Grid>
        )}
        {conditionSelect === 'python' && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={5}
              label='Điều kiện Python'
              value={conditionPython}
              onChange={event => setConditionPython(event.target.value)}
              disabled={saving}
            />
            <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
              {PYTHON_VARS_HELP}
            </Typography>
          </Grid>
        )}
      </Grid>
      <Typography variant='subtitle2' sx={{ fontWeight: 600, mb: 2 }}>
        Tính toán
      </Typography>
      <Grid container spacing={4}>
        {renderSelectField('Cách tính', amountSelect, setAmountSelect, AMOUNT_SELECT_OPTIONS)}
        {amountSelect === 'percentage' && (
          <>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size='small'
                label='Cơ sở tính phần trăm'
                placeholder='VD: BASIC'
                value={amountPercentageBase}
                onChange={event => setAmountPercentageBase(event.target.value)}
                disabled={saving}
                required={conditionSelect !== 'property_input'}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size='small'
                type='number'
                label='Phần trăm (%)'
                value={amountPercentage}
                onChange={event => setAmountPercentage(event.target.value)}
                disabled={saving}
                inputProps={{ step: 'any' }}
              />
            </Grid>
          </>
        )}
        {amountSelect === 'fix' && (
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              size='small'
              type='number'
              label='Giá trị cố định'
              value={amountFix}
              onChange={event => setAmountFix(event.target.value)}
              disabled={saving}
              inputProps={{ step: 'any' }}
            />
          </Grid>
        )}
        {amountSelect !== 'code' && amountSelect !== 'property_input' && (
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              size='small'
              label='Số lượng (quantity)'
              placeholder='VD: 1.0'
              value={quantity}
              onChange={event => setQuantity(event.target.value)}
              disabled={saving}
              required
            />
          </Grid>
        )}
        {amountSelect === 'code' && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              size='small'
              multiline
              rows={6}
              label='Mã Python tính lương'
              value={amountPythonCompute}
              onChange={event => setAmountPythonCompute(event.target.value)}
              disabled={saving}
            />
            <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
              {PYTHON_VARS_HELP}
            </Typography>
          </Grid>
        )}
        {renderOptionSelectField('Đối tác (khoản phải đóng của công ty)', partnerId, setPartnerId, partners, '(Không chọn)')}
      </Grid>
    </Box>
  )

  const inputTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          label='Tên đầu vào'
          placeholder='VD: Basic Salary'
          value={inputName}
          onChange={event => setInputName(event.target.value)}
          disabled={saving}
        />
      </Grid>
      {renderOptionSelectField(
        'Phần (section)',
        inputSectionId,
        setInputSectionId,
        sections,
        '(Không chọn)',
        false,
        sections.length === 0 ? 'Chưa có phần đầu vào nào trong hệ thống — có thể lưu để trống phần.' : undefined
      )}
      {renderSwitchField('Chọn mặc định', inputSelectedByDefault, setInputSelectedByDefault)}
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label='Giá trị mặc định'
          value={inputDefaultValue}
          onChange={event => setInputDefaultValue(event.target.value)}
          disabled={saving || !inputSelectedByDefault}
          inputProps={{ step: 'any' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          label='Hậu tố đầu vào'
          placeholder='VD: monthly…'
          value={inputSuffix}
          onChange={event => setInputSuffix(event.target.value)}
          disabled={saving}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={3}
          label='Hướng dẫn người dùng nhập'
          value={userInstructions}
          onChange={event => setUserInstructions(event.target.value)}
          disabled={saving}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          label='Đang dùng trong định nghĩa?'
          value={inputUsedInDefinition ? 'Có' : 'Không'}
          helperText='Trường hệ thống tính (input_used_in_definition) — chỉ đọc'
          disabled
        />
      </Grid>
    </Grid>
  )

  const displayTabContent = (
    <Grid container spacing={4}>
      {renderSelectField('Hiển thị trên phiếu lương', appearsOnPayslip, setAppearsOnPayslip, APPEARS_ON_PAYSLIP_OPTIONS)}
      {renderSwitchField('Hiện trong mục thông tin bổ sung trên PDF', displayInPdfExtraInfo, setDisplayInPdfExtraInfo)}
      {renderSwitchField('Chỉ là tiêu đề (Title only)', titleOnly, setTitleOnly)}
      <Grid item xs={12} sm={6} md={4}>
        {/^#[0-9a-fA-F]{6}$/.test(color) ? (
          <TextField
            fullWidth
            size='small'
            type='color'
            label='Màu sắc'
            value={color}
            onChange={event => setColor(event.target.value)}
            disabled={saving}
            InputLabelProps={{ shrink: true }}
          />
        ) : (
          <TextField
            fullWidth
            size='small'
            label='Màu sắc'
            value={color}
            onChange={event => setColor(event.target.value)}
            disabled={saving}
          />
        )}
      </Grid>
      {renderSwitchField('In đậm', bold, setBold)}
      {renderSwitchField('In nghiêng', italic, setItalic)}
      {renderSwitchField('Gạch chân', underline, setUnderline)}
      {renderSwitchField('Thụt đầu dòng (Indented)', indented, setIndented)}
      {renderSwitchField('Để trống phía trên (Space Above)', spaceAbove, setSpaceAbove)}
      {renderSwitchField('Ẩn số tiền (Hide Amount)', hideAmount, setHideAmount)}
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          label='Tên hiển thị bổ sung (note)'
          placeholder='Thông tin thêm in dưới dòng quy tắc này'
          value={note}
          onChange={event => setNote(event.target.value)}
          disabled={saving}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={3}
          label='Mẫu giải thích (Explanation Template)'
          value={explanationTemplate}
          onChange={event => setExplanationTemplate(event.target.value)}
          disabled={saving}
        />
      </Grid>
    </Grid>
  )

  const accountingTabContent = (
    <Grid container spacing={4}>
      {renderOptionSelectField('Tài khoản ghi Nợ', accountDebitId, setAccountDebitId, accounts, '(Không)')}
      {renderOptionSelectField('Tài khoản ghi Có', accountCreditId, setAccountCreditId, accounts, '(Không)')}
      {renderMultiSelectField('Tag thuế GTGT dòng Nợ', debitTagIds, setDebitTagIds, tags, !accountDebitId)}
      {renderMultiSelectField('Tag thuế GTGT dòng Có', creditTagIds, setCreditTagIds, tags, !accountCreditId)}
      {renderSwitchField('Tách dòng bút toán theo tên (Split on names)', splitMoveLines, setSplitMoveLines)}
      {renderSwitchField('Loại trừ khỏi số thực nhận (Excluded from Net)', notComputedInNet, setNotComputedInNet)}
      {/* VI: Đúng arch Odoo: ô này invisible khi batch_payroll_move_lines bật (cờ readonly hệ thống tính) — ở đây khoá thay vì ẩn.
          EN: Per the Odoo arch: this field is invisible when batch_payroll_move_lines is on (a readonly computed flag) — locked here instead of hidden. */}
      {renderSwitchField(
        'Đặt nhân viên trên dòng bút toán',
        employeeMoveLine,
        setEmployeeMoveLine,
        Boolean(record?.batch_payroll_move_lines)
      )}
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          type='number'
          label='Vòng tính (Round of Computation)'
          value={roundOfComputation}
          onChange={event => setRoundOfComputation(event.target.value)}
          disabled={saving}
          inputProps={{ step: 1 }}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={2}
          label='Phân bổ phân tích (analytic_distribution)'
          helperText='Hệ thống quản lý theo cấu hình phân bổ phân tích — trang này chỉ hiển thị để đối chiếu, giữ nguyên khi lưu'
          value={record?.analytic_distribution == null ? '—' : JSON.stringify(record.analytic_distribution)}
          disabled
        />
      </Grid>
    </Grid>
  )

  const tabs: OdooTabItem[] = [
    { value: 'general', label: 'Chung', icon: 'tabler-info-circle', content: generalTabContent },
    ...((inputUsageEmployee || inputUsagePayslip)
      ? [{ value: 'input', label: 'Tuỳ chọn đầu vào', icon: 'tabler-input', content: inputTabContent } as OdooTabItem]
      : []),
    { value: 'display', label: 'Hiển thị', icon: 'tabler-eye', content: displayTabContent },
    { value: 'accounting', label: 'Kế toán', icon: 'tabler-calculator', content: accountingTabContent }
  ]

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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Tooltip title='Quay lại danh sách'>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label='Quay lại danh sách'
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {isCreate ? 'Tạo mới quy tắc lương' : `Chi tiết quy tắc lương${record?.name ? ` ${record.name}` : ''}`}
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
                disabled={saving || !name.trim() || !code.trim()}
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

      {record?.modified_by_user && (
        <Alert severity='warning' sx={{ mt: 3 }}>
          Quy tắc này đã được sửa thủ công và sẽ không còn được hệ thống tự động cập nhật.
        </Alert>
      )}
      {record?.created_by_user && (
        <Alert severity='info' sx={{ mt: 3 }}>
          Quy tắc này do người dùng tự tạo; hệ thống sẽ không tự động cập nhật nó.
        </Alert>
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

      <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>
        <Box sx={{ mt: 4 }}>
          {/* VI: Khối chính phía trên notebook như form Odoo (main_details): mã/nhóm/cấu trúc/inputtable/quốc gia/trình tự.
              EN: Main block above the notebook like the Odoo form (main_details): code/categories/structures/inputtable/country/sequence. */}
          <Grid container spacing={4} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={8}>
              <TextField
                fullWidth
                size='small'
                label='Tên quy tắc'
                placeholder='VD: Lương thực nhận'
                value={name}
                onChange={event => setName(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size='small'
                label='Mã'
                value={code}
                onChange={event => setCode(event.target.value)}
                disabled={saving}
                required
              />
            </Grid>
            {renderMultiSelectField('Nhóm lương (Categories)', categoryIds, setCategoryIds, categories)}
            {renderMultiSelectField(
              'Cấu trúc lương',
              structureIds,
              setStructureIds,
              structures,
              inputUsedInDefinition
            )}
            <Grid item xs={12} sm={6} md={4}>
              <FormControlLabel
                control={
                  <Switch
                    checked={inputUsageEmployee}
                    onChange={event => setInputUsageEmployee(event.target.checked)}
                    disabled={saving}
                    size='small'
                  />
                }
                label='Nhận đầu vào: Nhân viên'
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <FormControlLabel
                control={
                  <Switch
                    checked={inputUsagePayslip}
                    onChange={event => setInputUsagePayslip(event.target.checked)}
                    disabled={saving}
                    size='small'
                  />
                }
                label='Nhận đầu vào: Phiếu lương'
              />
            </Grid>
            {renderOptionSelectField('Quốc gia', countryId, setCountryId, countries, '(Tất cả quốc gia)')}
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                size='small'
                type='number'
                label='Trình tự (sequence)'
                value={sequence}
                onChange={event => setSequence(event.target.value)}
                disabled={saving}
                inputProps={{ step: 1 }}
              />
            </Grid>
            {renderSwitchField(
              'Tính vào chi phí người sử dụng lao động (Employer Cost)',
              appearsOnEmployeeCostDashboard,
              setAppearsOnEmployeeCostDashboard
            )}
            {renderSwitchField('Đang sử dụng', active, setActive)}
          </Grid>
          <OdooTabs tabGap='2px' strongTabColors roundedTabCorners tabHeight={38} defaultValue='general' tabs={tabs} />
        </Box>
      </Box>
    </Card>
  )
}

export default QuyTacLuongDetail
