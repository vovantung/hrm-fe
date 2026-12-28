'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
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
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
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

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Util Imports (local)
import type { OptionRowType, PayrollStructureRecordType, StructureRelationsType } from './cauTrucLuongTypes'
import type { SalaryRuleFormState, SalaryRuleRecordType } from '@/views/demo/quytacluong/quyTacLuongTypes'
import { salaryRuleFormFromRecord } from '@/views/demo/quytacluong/quyTacLuongTypes'
import QuyTacLuongDialog from '@/views/demo/quytacluong/QuyTacLuongDialog'

// VI: Dòng quy tắc trên tab Quy tắc lương — bảng thuần chữ, sửa qua hộp thoại QuyTacLuongDialog (thiết kế
//     như trang chi tiết Quy tắc lương): `form` là toàn bộ trạng thái sửa của dòng (áp dụng từ hộp thoại
//     trước khi lưu cấu trúc), `original` giữ bản ghi gốc để đối chiếu, `relationsLoaded` cho biết
//     category/tag đã đọc được hay chưa (chưa đọc thì khi lưu không gửi quan hệ để BE giữ nguyên).
// EN: Rule row on the Salary Rules tab — a plain-text table edited via the QuyTacLuongDialog (designed like
//     the Salary Rules detail page): `form` is the row's full edited state (applied from the dialog before
//     the structure is saved), `original` keeps the source record, `relationsLoaded` tells whether
//     categories/tags were read (when not, relations are omitted on save so the BE keeps them).
type RuleDraftType = {
  key: string
  existingId: number | null
  original: SalaryRuleRecordType | null
  form: SalaryRuleFormState
  relationsLoaded: boolean
  structureIds: number[]
}

// VI: Định dạng bảng trên tab Quy tắc lương sao chép từ trang Quy tắc lương (QuyTacLuongList — cùng chuẩn
//     trang Bút toán): một chuẩn font duy nhất (system-sans, 0.85rem) cho ô bảng và các bề mặt gắn với bảng
//     (Tooltip, popover chọn cột).
// EN: Salary Rules tab table format copied from the Salary Rules page (QuyTacLuongList — the same journal-page
//     standard): a single font standard (system-sans, 0.85rem) for table cells and table-attached surfaces
//     (Tooltip, column-picker popover).
const LIST_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const LIST_TEXT_FONT_SIZE = '0.85rem'
const listTextSx = { fontFamily: LIST_TEXT_FONT_FAMILY, fontSize: LIST_TEXT_FONT_SIZE }
const listTooltipSlotProps = { tooltip: { sx: listTextSx } }

// VI: Nút xoá/gỡ trong dòng cao đúng 21px như trang Quy tắc lương (IconButton small mặc định 30px đội độ cao
//     dòng lên 43px): display:flex + width fit-content để nút là khối block cao đúng 21px căn giữa ô.
// EN: The in-row remove button is exactly 21px tall like the Salary Rules page (a default size-small
//     IconButton is 30px and pushes rows to 43px): display:flex + fit-content width makes it a true
//     21px-tall block centered in the cell.
const rowDeleteButtonSx = {
  display: 'flex',
  width: 'fit-content',
  mx: 'auto',
  height: 21,
  paddingTop: 0,
  paddingBottom: 0,
  lineHeight: 1
}

// VI: Trang chi tiết cấu trúc lương (`hr.payroll.structure`) và tạo mới — cùng một form theo sườn trang chi
//     tiết nhân viên (header cố định quay lại + Lưu, notebook tab cuộn trong Card cao cố định). Không có
//     structureId = tạo mới; có = sửa. Tab Quy tắc lương mirror trang Quy tắc lương trên form Odoo (action
//     939): chỉ sửa được sau khi cấu trúc đã lưu (readonly="not id" của Odoo); bảng dòng thuần chữ — bấm
//     một dòng mở hộp thoại sửa quy tắc (thiết kế như trang chi tiết Quy tắc lương), áp dụng trong hộp chỉ
//     áp vào dòng và ghi thật khi lưu cấu trúc. ⚠️ BE savePayrollStructure()
//     thay tập liên kết rule theo `ruleIds` ∪ rule lồng nhau đã lưu và giữ các cấu trúc khác của rule cũ;
//     workEntryTypeIds/inputTypeIds là khóa legacy echo từ relations nhưng BE bỏ qua (Odoo 20 không có field,
//     txu3 không có bảng quan hệ — kiểm chứng live gây lỗi 500 nếu ghi).
// EN: Payroll structure detail (`hr.payroll.structure`) and creation — one shared form on the employee-detail
//     skeleton (fixed back + Save header, tab notebook scrolling inside the fixed-height Card). No structureId
//     = create; with one = edit. The Salary Rules tab mirrors the rules page on the Odoo form (action 939):
//     editable only after the structure is saved (Odoo's readonly="not id"); rows are plain text — clicking
//     one opens the rule edit dialog (designed like the Salary Rules detail page), applying inside the
//     dialog only stages into the row and persists when the structure is saved. ⚠️ BE savePayrollStructure()
//     resets the rule link set to `ruleIds` ∪ saved nested rules and keeps an existing rule's other structures;
//     workEntryTypeIds/inputTypeIds are legacy keys echoed from relations but ignored by the BE (Odoo 20 has
//     no such fields and txu3 has no relation tables — verified live to cause SQL 500 if written).
const CauTrucLuongDetail = ({ structureId }: { structureId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !structureId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<PayrollStructureRecordType | null>(null)
  const [structureTypes, setStructureTypes] = useState<OptionRowType[]>([])
  const [journals, setJournals] = useState<OptionRowType[]>([])
  const [countries, setCountries] = useState<OptionRowType[]>([])
  const [reports, setReports] = useState<OptionRowType[]>([])
  const [employeeTypes, setEmployeeTypes] = useState<OptionRowType[]>([])
  const [allRules, setAllRules] = useState<SalaryRuleRecordType[]>([])
  const [partners, setPartners] = useState<OptionRowType[]>([])
  const [accounts, setAccounts] = useState<OptionRowType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [code, setCode] = useState<string>('')
  const [typeId, setTypeId] = useState<string>('')
  const [journalId, setJournalId] = useState<string>('')
  const [countryId, setCountryId] = useState<string>('')
  const [reportId, setReportId] = useState<string>('')
  const [payslipName, setPayslipName] = useState<string>('')
  const [sequence, setSequence] = useState<string>('10')
  const [useWorkedDayLines, setUseWorkedDayLines] = useState<boolean>(true)
  const [ytdComputation, setYtdComputation] = useState<boolean>(false)
  const [hideBasicOnPdf, setHideBasicOnPdf] = useState<boolean>(false)
  const [active, setActive] = useState<boolean>(true)
  const [employeeTypeIds, setEmployeeTypeIds] = useState<number[]>([])

  const [relations, setRelations] = useState<StructureRelationsType | null>(null)
  const [relationsLoaded, setRelationsLoaded] = useState<boolean>(false)
  const [ruleDrafts, setRuleDrafts] = useState<RuleDraftType[]>([])
  const [touchedRuleIds, setTouchedRuleIds] = useState<Set<number>>(new Set())

  // VI: Cột hiển thị của bảng quy tắc lương thuần chữ (STT luôn hiện, như trang Quy tắc lương). Ẩn cột chỉ ẩn hiển
  //     thị — form của dòng trong state và click dòng mở hộp thoại sửa giữ nguyên, giá trị vẫn nguyên khi lưu cấu trúc.
  // EN: Visible columns of the plain-text salary-rules table (the index column is always shown, like the Salary
  //     Rules page). Hiding a column only hides it — each row's form in state and the row-click edit dialog stay
  //     intact, values kept whole on save.
  const { isColumnVisible: isRuleColumnVisible, toggleColumnVisible: toggleRuleColumnVisible } = useColumnVisibility()

  // VI: Danh mục cho bảng chữ trên tab Quy tắc lương và cho hộp thoại sửa quy tắc (tên đối tác/tài khoản/
  //     nhóm/tag/cấu trúc ở dạng chữ; tag lọc applicability='taxes' như domain của Odoo).
  // EN: Catalogs for the plain-text Salary Rules tab and its edit dialog (partner/account/category/tag/
  //     structure names as text; tags filtered to applicability='taxes' like the Odoo domain).
  const [tags, setTags] = useState<(OptionRowType & { applicability?: string | null })[]>([])
  const [payrollStructures, setPayrollStructures] = useState<OptionRowType[]>([])
  const [categories, setCategories] = useState<OptionRowType[]>([])
  const [sections, setSections] = useState<OptionRowType[]>([])
  const [pickerRuleId, setPickerRuleId] = useState<string>('')

  // VI: Hộp thoại sửa/thêm quy tắc: ảnh chụp form lúc mở (để huỷ bỏ thay đổi không chạm dữ liệu bảng).
  // EN: Rule edit/create dialog: a form snapshot taken at open time (cancelling never touches table data).
  const [dialogOpen, setDialogOpen] = useState<boolean>(false)
  const [dialogIsNew, setDialogIsNew] = useState<boolean>(false)
  const [dialogDraft, setDialogDraft] = useState<RuleDraftType | null>(null)
  const [dialogInitialForm, setDialogInitialForm] = useState<SalaryRuleFormState>(() => salaryRuleFormFromRecord(null))
  const draftKeySeqRef = useRef(0)

  const nextDraftKey = () => {
    draftKeySeqRef.current += 1

    return `rule-draft-${draftKeySeqRef.current}`
  }

  const draftFromRecord = (rule: SalaryRuleRecordType): RuleDraftType => ({
    key: nextDraftKey(),
    existingId: rule.id,
    original: rule,
    form: salaryRuleFormFromRecord(rule),
    relationsLoaded: false,
    structureIds: structureId ? [Number(structureId)] : []
  })

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    // VI: Các danh mục cho ô chọn/bảng dòng là nguồn phụ — tải nền, lỗi không chặn form chính.
    // EN: Select/line catalogs are auxiliary — background loads, failures never block the main form.
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'payroll-structure-types')
      .then(setStructureTypes)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'journals')
      .then(setJournals)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'countries')
      .then(setCountries)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'reports')
      .then(setReports)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'employee-types')
      .then(setEmployeeTypes)
      .catch(() => undefined)
    void fetchAllMasterDataRows<SalaryRuleRecordType>(erpUrl, 'salary-rules')
      .then(setAllRules)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'partners')
      .then(setPartners)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'accounts')
      .then(setAccounts)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType & { applicability?: string | null }>(erpUrl, 'account-tags')
      .then(rows => setTags(rows.filter(tag => !tag.applicability || tag.applicability === 'taxes')))
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'payroll-structures')
      .then(setPayrollStructures)
      .catch(() => undefined)
    void fetchAllMasterDataRows<OptionRowType>(erpUrl, 'salary-rule-categories')
      .then(setCategories)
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
      const res = await fetch(`${erpUrl}/api/config/payroll-structures/${structureId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const structure = json?.data as PayrollStructureRecordType

      setRecord(structure)
      setName(structure?.name ?? '')
      setCode(structure?.code ?? '')
      setTypeId(structure?.type_id != null ? String(structure.type_id) : '')
      setJournalId(structure?.journal_id != null ? String(structure.journal_id) : '')
      setCountryId(structure?.country_id != null ? String(structure.country_id) : '')
      setReportId(structure?.report_id != null ? String(structure.report_id) : '')
      setPayslipName(structure?.payslip_name ?? '')
      setSequence(structure?.sequence != null ? String(structure.sequence) : '10')
      setUseWorkedDayLines(Boolean(structure?.use_worked_day_lines ?? true))
      setYtdComputation(Boolean(structure?.ytd_computation))
      setHideBasicOnPdf(Boolean(structure?.hide_basic_on_pdf))
      setActive(Boolean(structure?.active ?? true))

      // VI: Đọc quan hệ hiện tại (rule gắn theo sequence tính lương, loại nhân viên…) qua endpoint riêng.
      // EN: Read current relations (attached rules by computation sequence, employee types…) via the dedicated endpoint.
      try {
        const relRes = await fetch(`${erpUrl}/api/config/payroll-structures/${structureId}/rules`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const relJson = await relRes.json().catch(() => null)

        if (relRes.ok && relJson?.success !== false) {
          const rel = relJson?.data as StructureRelationsType

          setRelations(rel)
          setEmployeeTypeIds(rel?.employeeTypeIds ?? [])
          setRelationsLoaded(true)

          // VI: Dựng các dòng quy tắc từ danh mục quy tắc đã tải song song (lọc theo tập ruleIds vừa đọc).
          // EN: Build rule rows from the parallel-loaded rule catalog (filtered by the ids just read).
          fetchAllMasterDataRows<SalaryRuleRecordType>(erpUrl, 'salary-rules')
            .then(all => {
              const byId = new Map(all.map(rule => [rule.id, rule]))

              const drafts = (rel?.ruleIds ?? [])
                .map(id => byId.get(id))
                .filter(Boolean)
                .map(rule => draftFromRecord(rule as SalaryRuleRecordType))

              setRuleDrafts(drafts)
              setAllRules(all)

              // VI: Đọc relations (nhóm/tag/cấu trúc) của từng rule gắn kèm để nạp vào form của dòng —
              //     bảng chữ hiển thị đúng ngay, hộp thoại sửa mở lên là dùng được, và khi lưu chỉ gửi
              //     quan hệ của các rule đã đọc được (chưa đọc thì BE giữ nguyên như cũ).
              // EN: Read each attached rule's relations (categories/tags/structures) into its row form —
              //     the text table renders correctly right away, the edit dialog opens ready to use, and
              //     saving sends relations only for rules that were read (otherwise the BE keeps them).
              void Promise.all(
                drafts.map(async draft => {
                  try {
                    const catRes = await fetch(`${erpUrl}/api/config/salary-rules/${draft.existingId}/relations`, {
                      method: 'GET',
                      headers: { 'Content-Type': 'application/json' }
                    })

                    const catJson = await catRes.json().catch(() => null)

                    if (!catRes.ok || catJson?.success === false) return null

                    return [
                      draft.existingId as number,
                      (catJson?.data?.categoryIds ?? []) as number[],
                      (catJson?.data?.debitTagIds ?? []) as number[],
                      (catJson?.data?.creditTagIds ?? []) as number[],
                      (catJson?.data?.structureIds ?? []) as number[]
                    ] as const
                  } catch {
                    return null
                  }
                })
              ).then(entries => {
                const loaded = entries.filter(Boolean) as [number, number[], number[], number[], number[]][]

                if (loaded.length > 0) {
                  setRuleDrafts(current =>
                    current.map(draft => {
                      const hit = loaded.find(entry => entry[0] === draft.existingId)

                      return hit
                        ? {
                            ...draft,
                            form: { ...draft.form, categoryIds: hit[1], debitTagIds: hit[2], creditTagIds: hit[3] },
                            relationsLoaded: true,
                            structureIds: hit[4]
                          }
                        : draft
                    })
                  )
                }
              })
            })
            .catch(() => undefined)
        }
      } catch {
        // VI: Bỏ qua — tab quy tắc giữ trống và các nút gắn/gỡ bị khoá; khi lưu FE báo rõ thay vì lặng.
        // EN: Ignore — the rules tab stays empty and attach/detach buttons lock; saving reports it explicitly.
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
  }, [structureId])

  // VI: Mở hộp thoại sửa cho một dòng đã gắn/mới tạo trong bảng (chụp form lúc mở vào state hộp thoại).
  // EN: Open the edit dialog for one attached/new table row (snapshot its form into dialog state).
  const openRuleDialog = (draft: RuleDraftType) => {
    setDialogIsNew(false)
    setDialogDraft(draft)
    setDialogInitialForm(draft.form)
    setDialogOpen(true)
  }

  const openNewRuleDialog = () => {
    const maxSequence = ruleDrafts.reduce((max, draft) => Math.max(max, Number(draft.form.sequence) || 0), 0)

    setDialogIsNew(true)
    setDialogDraft(null)
    setDialogInitialForm({ ...salaryRuleFormFromRecord(null), sequence: String(maxSequence + 10) })
    setDialogOpen(true)
  }

  // VI: Áp dụng thay đổi từ hộp thoại vào dòng trong bảng (chưa ghi BE — ghi khi lưu cấu trúc ở header).
  //     Rule có sẵn được đánh dấu đã chạm để lần lưu cấu trúc tới gửi kèm DTO sửa của rule đó.
  // EN: Apply dialog changes into the table row (not persisted yet — written when the structure is saved).
  //     Existing rules are marked touched so the next structure save sends their edited DTO.
  const handleRuleDialogApply = (form: SalaryRuleFormState, loaded: boolean) => {
    if (dialogIsNew) {
      setRuleDrafts(current => [
        ...current,
        {
          key: nextDraftKey(),
          existingId: null,
          original: null,
          form,
          relationsLoaded: true,
          structureIds: structureId ? [Number(structureId)] : []
        }
      ])
    } else if (dialogDraft) {
      const targetKey = dialogDraft.key

      setRuleDrafts(current =>
        current.map(draft => (draft.key === targetKey ? { ...draft, form, relationsLoaded: loaded || draft.relationsLoaded } : draft))
      )

      if (dialogDraft.existingId != null) {
        setTouchedRuleIds(prev => new Set(prev).add(dialogDraft.existingId as number))
      }
    }

    setDialogOpen(false)
  }

  const attachExistingRule = () => {
    const rule = allRules.find(item => String(item.id) === pickerRuleId)

    if (!rule || ruleDrafts.some(draft => draft.existingId === rule.id)) return

    setRuleDrafts(current => [...current, draftFromRecord(rule)])
    setPickerRuleId('')

    // VI: Đọc relations của rule vừa gắn (nhóm/tag/cấu trúc) như lúc tải trang để nạp vào form của dòng —
    //     bảng chữ hiển thị đúng và hộp thoại sửa mở lên là dùng được.
    // EN: Read the just-attached rule's relations (categories/tags/structures) like the initial load into
    //     the row form — the text table is correct and the edit dialog opens ready to use.
    void (async () => {
      try {
        const relRes = await fetch(`${erpUrl}/api/config/salary-rules/${rule.id}/relations`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const relJson = await relRes.json().catch(() => null)

        if (!relRes.ok || relJson?.success === false) return

        setRuleDrafts(current =>
          current.map(draft =>
            draft.existingId === rule.id
              ? {
                  ...draft,
                  form: {
                    ...draft.form,
                    categoryIds: (relJson?.data?.categoryIds ?? []) as number[],
                    debitTagIds: (relJson?.data?.debitTagIds ?? []) as number[],
                    creditTagIds: (relJson?.data?.creditTagIds ?? []) as number[]
                  },
                  relationsLoaded: true,
                  structureIds: (relJson?.data?.structureIds ?? []) as number[]
                }
              : draft
          )
        )
      } catch {
        // VI: Bỏ qua — quan hệ của rule này chưa nạp được; hộp thoại sửa sẽ đọc lại khi mở, khi lưu chưa
        //     đọc được thì không gửi quan hệ (BE giữ nguyên).
        // EN: Ignore — this rule's relations aren't loaded yet; the dialog re-reads on open, and saving
        //     without a successful read omits relations (the BE keeps them).
      }
    })()
  }

  const removeDraft = (key: string) => {
    setRuleDrafts(current => current.filter(draft => draft.key !== key))
  }

  // VI: Dựng DTO đầy đủ từ form của dòng (đã sửa qua hộp thoại sửa quy tắc — mọi trường điều kiện/tính
  //     toán/input/hiển thị/kế toán đều nằm trong form). Quan hệ category/tag chỉ gửi khi đã đọc được
  //     relations của rule đó (null ở BE = giữ nguyên quan hệ cũ); structureIds để trống vì BE tự hợp
  //     nhất với cấu trúc hiện tại khi lưu lồng nhau.
  // EN: Build the full DTO from the row form (edited via the rule dialog — every condition/computation/
  //     input/display/accounting field lives in the form). Category/tag relations are sent only when the
  //     rule's relations were read (null at the BE keeps existing relations); structureIds stays empty
  //     because the BE unions it with the current structure on nested save.
  const buildRulePayload = (draft: RuleDraftType) => {
    const form = draft.form

    return {
      ...(draft.existingId != null ? { id: draft.existingId } : {}),
      name: form.name.trim(),
      code: form.code.trim(),
      sequence: Math.trunc(Number(form.sequence) || 0),
      countryId: form.countryId ? Number(form.countryId) : null,
      conditionSelect: form.conditionSelect,
      conditionPython: form.conditionPython,
      conditionDomain: form.conditionDomain.trim() || null,
      amountSelect: form.amountSelect,
      amountFix: Number(form.amountFix) || 0,
      amountPercentage: Number(form.amountPercentage) || 0,
      amountPercentageBase: form.amountPercentageBase.trim() || null,
      amountPythonCompute: form.amountPythonCompute,
      quantity: form.quantity.trim() || '1.0',
      note: form.note.trim() || null,
      color: form.color.trim() || null,
      appearsOnPayslip: form.appearsOnPayslip,
      appearsOnEmployeeCostDashboard: form.appearsOnEmployeeCostDashboard,
      title: form.titleOnly,
      bold: form.bold,
      underline: form.underline,
      italic: form.italic,
      indented: form.indented,
      spaceAbove: form.spaceAbove,
      inputName: form.inputName.trim() || null,
      inputUsageEmployee: form.inputUsageEmployee,
      inputUsagePayslip: form.inputUsagePayslip,
      inputDefaultValue: Number(form.inputDefaultValue) || 0,
      inputSelectedByDefault: form.inputSelectedByDefault,
      inputSectionId: form.inputSectionId ? Number(form.inputSectionId) : null,
      inputSuffix: form.inputSuffix.trim() || null,
      displayInPdfExtraInfo: form.displayInPdfExtraInfo,
      explanationTemplate: form.explanationTemplate.trim() || null,
      hideAmount: form.hideAmount,
      userInstructions: form.userInstructions.trim() || null,
      roundOfComputation: form.roundOfComputation.trim() ? Math.trunc(Number(form.roundOfComputation)) : null,
      notComputedInNet: form.notComputedInNet,
      splitMoveLines: form.splitMoveLines,
      employeeMoveLine: form.employeeMoveLine,
      accountDebitId: form.accountDebitId ? Number(form.accountDebitId) : null,
      accountCreditId: form.accountCreditId ? Number(form.accountCreditId) : null,
      partnerId: form.partnerId ? Number(form.partnerId) : null,
      active: form.active,
      ...(draft.relationsLoaded
        ? { categoryIds: form.categoryIds, debitTagIds: form.debitTagIds, creditTagIds: form.creditTagIds }
        : {}),
      structureIds: []
    }
  }

  async function handleSave() {
    if (!name.trim()) {
      setSuccess('')
      setError('Tên cấu trúc lương là bắt buộc.')

      return
    }

    if (!typeId) {
      setSuccess('')
      setError('Loại cấu trúc lương là bắt buộc.')

      return
    }

    if (!journalId) {
      setSuccess('')
      setError('Sổ nhật ký lương là bắt buộc.')

      return
    }

    for (const [index, draft] of ruleDrafts.entries()) {
      if (!draft.form.name.trim() || !draft.form.code.trim()) {
        setSuccess('')
        setError(`Dòng quy tắc ${index + 1}: tên và mã quy tắc là bắt buộc.`)

        return
      }
    }

    setSaving(true)
    setError('')
    setSuccess('')

    const editedExisting = ruleDrafts
      .filter(draft => draft.existingId != null && touchedRuleIds.has(draft.existingId))
      .map(buildRulePayload)

    const newRules = ruleDrafts.filter(draft => draft.existingId == null).map(buildRulePayload)

    // VI: Payload theo PayrollStructureConfigRequest phía Java. workEntryTypeIds/inputTypeIds chỉ là khóa
    //     legacy echo lại từ relations (Odoo 20 không có hai field này, txu3 không có bảng quan hệ tương ứng
    //     nên BE bỏ qua tường minh — đã kiểm chứng live: ghi vào hai bảng không tồn tại gây lỗi 500).
    // EN: Payload per the Java PayrollStructureConfigRequest. workEntryTypeIds/inputTypeIds are only legacy
    //     keys echoed from relations (Odoo 20 has neither field and txu3 has no matching relation tables,
    //     so the BE explicitly ignores them — verified live: writing to those tables caused SQL 500).
    const payload = {
      name: name.trim(),
      code: code.trim() || null,
      typeId: Number(typeId),
      journalId: Number(journalId),
      countryId: countryId ? Number(countryId) : null,
      schedulePay: 'monthly',
      useWorkedDayLines,
      ytdComputation,
      hideBasicOnPdf,
      reportId: reportId ? Number(reportId) : null,
      payslipName: payslipName.trim() || null,
      note: record?.note ?? null,
      active,
      sequence: Math.trunc(Number(sequence) || 0),
      versionPropertiesDefinition: record?.version_properties_definition ?? null,
      ...(relationsLoaded
        ? {
            employeeTypeIds,
            workEntryTypeIds: relations?.workEntryTypeIds ?? [],
            inputTypeIds: relations?.inputTypeIds ?? [],
            ruleIds: ruleDrafts.filter(draft => draft.existingId != null).map(draft => draft.existingId as number)
          }
        : {}),
      rules: [...editedExisting, ...newRules]
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/payroll-structures` : `${erpUrl}/api/config/payroll-structures/${record?.id}`,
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
        setSuccess('Đã lưu cấu trúc lương.')
        setRecord({ ...(record as PayrollStructureRecordType), name: name.trim(), code: code.trim() || null })
        setTouchedRuleIds(new Set())
        void loadData()
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveStructureFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? 'Đang lưu…' : isCreate ? t.createPayrollStructure : 'Lưu thay đổi'
  const attachLocked = !relationsLoaded && !isCreate
  const availableForPicker = allRules.filter(rule => !ruleDrafts.some(draft => draft.existingId === rule.id))

  // VI: Nhãn dạng chữ thuần cho bảng quy tắc (tên đối tác/tài khoản theo mã — tên, nhóm/tag nối chuỗi).
  // EN: Plain-text labels for the rules table (partner/account names with account code, joined category/tag names).
  const textById = (options: OptionRowType[], idValue: string) =>
    idValue ? (options.find(option => String(option.id) === idValue)?.name ?? `#${idValue}`) : '—'

  const namesByIds = (options: OptionRowType[], ids: number[]) =>
    ids.length > 0 ? ids.map(id => options.find(option => option.id === id)?.name ?? `#${id}`).join(', ') : '—'

  const accountText = (idValue: string) => {
    if (!idValue) return '—'

    const hit = accounts.find(option => String(option.id) === idValue)

    if (!hit) return `#${idValue}`

    return hit.code ? `${hit.code} — ${hit.name ?? `#${hit.id}`}` : (hit.name ?? `#${hit.id}`)
  }

  const renderOptionSelect = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options: OptionRowType[],
    emptyLabel: string,
    disabled = false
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
      </FormControl>
    </Grid>
  )

  const generalTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={8}>
        <TextField
          fullWidth
          size='small'
          label={t.structureNameLabel}
          placeholder='VD: Lương thông thường'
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
          label={t.payrollStructureCode}
          value={code}
          onChange={event => setCode(event.target.value)}
          disabled={saving}
        />
      </Grid>
      {renderOptionSelect('Loại cấu trúc', typeId, setTypeId, structureTypes, '(Chưa chọn)', false)}
      {renderOptionSelect('Sổ nhật ký lương', journalId, setJournalId, journals, '(Chưa chọn)')}
      {renderOptionSelect('Quốc gia', countryId, setCountryId, countries, '(Tất cả quốc gia)')}
      {renderOptionSelect('Mẫu phiếu lương (report)', reportId, setReportId, reports, '(Không chọn)')}
      <Grid item xs={12} sm={6} md={4}>
        <TextField
          fullWidth
          size='small'
          label={t.payslipNameLabel}
          value={payslipName}
          onChange={event => setPayslipName(event.target.value)}
          disabled={saving}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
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
      <Grid item xs={12} sm={6} md={4}>
        <TextField fullWidth size='small' label='Kỳ trả lương' value='Hàng tháng (monthly)' disabled />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.applicableEmployeeTypes}</InputLabel>
          <Select
            multiple
            label={t.applicableEmployeeTypes}
            value={employeeTypeIds}
            onChange={event => setEmployeeTypeIds(event.target.value as number[])}
            disabled={saving || attachLocked}
            renderValue={selected =>
              (selected as number[])
                .map(id => employeeTypes.find(option => option.id === id)?.name ?? `#${id}`)
                .join(', ')
            }
          >
            {employeeTypes.map(option => (
              <MenuItem key={option.id} value={option.id}>
                {option.name ?? `Mục #${option.id}`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={
            <Switch
              checked={useWorkedDayLines}
              onChange={event => setUseWorkedDayLines(event.target.checked)}
              disabled={saving}
              size='small'
            />
          }
          label='Sử dụng chi tiết ngày công'
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={
            <Switch
              checked={ytdComputation}
              onChange={event => setYtdComputation(event.target.checked)}
              disabled={saving}
              size='small'
            />
          }
          label='Tính toán YTD'
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={
            <Switch
              checked={hideBasicOnPdf}
              onChange={event => setHideBasicOnPdf(event.target.checked)}
              disabled={saving}
              size='small'
            />
          }
          label='Ẩn lương cơ bản trên PDF'
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <FormControlLabel
          control={
            <Switch checked={active} onChange={event => setActive(event.target.checked)} disabled={saving} size='small' />
          }
          label={t.active}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          size='small'
          multiline
          rows={3}
          label='Định nghĩa thuộc tính lương (version properties)'
          helperText='Chỉ đọc — giữ nguyên khi lưu (định nghĩa các khoản phụ cấp theo hợp đồng dùng trên phiếu lương)'
          value={record?.version_properties_definition ?? '—'}
          disabled
        />
      </Grid>
    </Grid>
  )

  const rulesTabContent = (
    <Box>
      {isCreate ? (
        <Alert severity='info' sx={{ mb: 3 }}>
          Lưu cấu trúc lương trước rồi mới gắn và sửa quy tắc lương được (đúng hành vi form Odoo).
        </Alert>
      ) : (
        <>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3, flexWrap: 'wrap' }}>
            <FormControl size='small' sx={{ minWidth: 320, flexGrow: 1, maxWidth: 480 }}>
              <InputLabel>{t.existingSalaryRule}</InputLabel>
              <Select
                label={t.existingSalaryRule}
                value={pickerRuleId}
                onChange={event => setPickerRuleId(event.target.value)}
                disabled={saving || attachLocked}
              >
                <MenuItem value=''>
                  <em>{t.selectRuleToAttach}</em>
                </MenuItem>
                {availableForPicker.map(rule => (
                  <MenuItem key={rule.id} value={String(rule.id)}>
                    {rule.code ? `${rule.code} — ` : ''}
                    {rule.name ?? `Quy tắc #${rule.id}`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              variant='outlined'
              size='small'
              onClick={attachExistingRule}
              disabled={saving || attachLocked || !pickerRuleId}
              startIcon={<i className='tabler-plus' />}
            >{t.attachToStructure}</Button>
            <Button
              variant='outlined'
              size='small'
              onClick={openNewRuleDialog}
              disabled={saving || attachLocked}
              startIcon={<i className='tabler-plus' />}
            >{t.addNewRule}</Button>
          </Box>
          {attachLocked && (
            <Alert severity='warning' sx={{ mb: 3 }}>
              Chưa tải được danh sách quy tắc hiện tại của cấu trúc từ ERP — nút gắn/gỡ đang khoá và khi lưu sẽ giữ
              nguyên tập quy tắc đã gắn. Hãy tải lại trang trước khi thay đổi quy tắc.
            </Alert>
          )}
        </>
      )}
      <TableContainer>
        <Table
          size='small'
          sx={theme => ({
            // VI: Định dạng cột/dòng như trang Quy tắc lương (QuyTacLuongList) / bảng Bút toán: gạch trên cùng solid
            //     divider, nét chấm dọc alpha 0.08 giữa các cột (nhạt hơn đường kẻ dòng); không chấm ở ranh giới trước
            //     cột nút "Chọn cột hiển thị" ở cuối bảng.
            // EN: Column/row format like the Salary Rules page (QuyTacLuongList) / journal tables: solid divider top
            //     rule, alpha-0.08 dotted vertical separators between columns (lighter than the row lines); no dot at
            //     the boundary before the trailing "Choose displayed columns" button column.
            borderCollapse: 'separate',
            borderSpacing: 0,
            borderTop: `1px solid ${theme.palette.divider}`,
            '& .MuiTableCell-root:not(:last-of-type):not(:nth-last-of-type(2))': {
              borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
            },

            // VI: Ô bảng dùng định dạng của trang Quy tắc lương (QuyTacLuongList): chuẩn font duy nhất system-sans
            //     0.85rem (LIST_TEXT_*) và màu chữ đậm nhất (đen theme sáng, trắng theme tối).
            // EN: Table cells use the Salary Rules page format (QuyTacLuongList): the single system-sans 0.85rem
            //     standard (LIST_TEXT_*) and strongest text color (black in light theme, white in dark).
            '& .MuiTableCell-root': {
              fontSize: LIST_TEXT_FONT_SIZE,
              fontFamily: LIST_TEXT_FONT_FAMILY,
              color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
            }
          })}
        >
          <TableHead>
            <TableRow>
              <TableCell align='center' sx={{ width: 52 }}>STT</TableCell>
              {isRuleColumnVisible('name') && <TableCell>{t.salaryRuleName}</TableCell>}
              {isRuleColumnVisible('code') && <TableCell>{t.code}</TableCell>}
              {isRuleColumnVisible('category') && <TableCell>{t.salaryCategory}</TableCell>}
              {isRuleColumnVisible('sequence') && <TableCell>{t.sequence}</TableCell>}
              {isRuleColumnVisible('partner') && <TableCell>{t.partner}</TableCell>}
              {isRuleColumnVisible('accountDebit') && <TableCell>{t.debitAccount}</TableCell>}
              {isRuleColumnVisible('accountCredit') && <TableCell>{t.creditAccount}</TableCell>}
              {isRuleColumnVisible('debitTag') && <TableCell>{t.debitTag}</TableCell>}
              {isRuleColumnVisible('creditTag') && <TableCell>{t.creditTag}</TableCell>}
              <TableCell align='center'>{t.actions}</TableCell>
              {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề, sau cột Thao tác (STT khóa — luôn tick trong
                  popover), cùng định dạng trang Quy tắc lương. EN: Column-picker button in the last header cell,
                  after the Actions column (index locked — always ticked in the popover), same format as the
                  Salary Rules page. */}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'stt', label: 'STT' }]}
                options={[
                  { key: 'name', label: t.salaryRuleName },
                  { key: 'code', label: t.code },
                  { key: 'category', label: t.salaryCategory },
                  { key: 'sequence', label: t.sequence },
                  { key: 'partner', label: t.partner },
                  { key: 'accountDebit', label: t.debitAccount },
                  { key: 'accountCredit', label: t.creditAccount },
                  { key: 'debitTag', label: t.debitTag },
                  { key: 'creditTag', label: t.creditTag }
                ]}
                isColumnVisible={isRuleColumnVisible}
                onToggleColumnVisible={toggleRuleColumnVisible}
                popoverTextSx={listTextSx}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {/* VI: Bảng thuần chữ (không ô nhập) — bấm một dòng mở hộp thoại sửa quy tắc; sửa qua hộp thoại rồi áp dụng vào dòng.
                EN: Plain-text table (no inputs) — clicking a row opens the rule edit dialog; edits apply into the row. */}
            {ruleDrafts.map((draft, draftIndex) => (
              <TableRow
                key={draft.key}
                hover
                onClick={() => {
                  if (!isCreate && !attachLocked && !saving) openRuleDialog(draft)
                }}
                sx={{ cursor: !isCreate && !attachLocked ? 'pointer' : 'default' }}
              >
                {/* VI: Cột STT đầu bảng như trang Quy tắc lương: số thứ tự trong bảng (không phải id thật của quy tắc).
                    EN: The leading index column like the Salary Rules page: the row number in the table (not the rule's real id). */}
                <TableCell align='center' sx={{ width: 52 }}>{draftIndex + 1}</TableCell>
                {isRuleColumnVisible('name') && (
                  <TableCell sx={{ fontWeight: 500 }}>{draft.form.name || '—'}</TableCell>
                )}
                {isRuleColumnVisible('code') && <TableCell>{draft.form.code || '—'}</TableCell>}
                {isRuleColumnVisible('category') && (
                  <TableCell>{namesByIds(categories, draft.form.categoryIds)}</TableCell>
                )}
                {isRuleColumnVisible('sequence') && <TableCell>{draft.form.sequence || '—'}</TableCell>}
                {isRuleColumnVisible('partner') && (
                  <TableCell>{textById(partners, draft.form.partnerId)}</TableCell>
                )}
                {isRuleColumnVisible('accountDebit') && (
                  <TableCell>{accountText(draft.form.accountDebitId)}</TableCell>
                )}
                {isRuleColumnVisible('accountCredit') && (
                  <TableCell>{accountText(draft.form.accountCreditId)}</TableCell>
                )}
                {isRuleColumnVisible('debitTag') && (
                  <TableCell>{namesByIds(tags, draft.form.debitTagIds)}</TableCell>
                )}
                {isRuleColumnVisible('creditTag') && (
                  <TableCell>{namesByIds(tags, draft.form.creditTagIds)}</TableCell>
                )}
                <TableCell align='center' onClick={event => event.stopPropagation()}>
                  <Tooltip
                    title={draft.existingId != null ? 'Gỡ khỏi cấu trúc này' : 'Xoá dòng quy tắc mới'}
                    slotProps={listTooltipSlotProps}
                  >
                    <IconButton
                      color='error'
                      size='small'
                      sx={rowDeleteButtonSx}
                      onClick={() => removeDraft(draft.key)}
                      disabled={saving || isCreate || attachLocked}
                      aria-label='Gỡ quy tắc khỏi cấu trúc'
                    >
                      <i className='tabler-trash' />
                    </IconButton>
                  </Tooltip>
                </TableCell>
                  {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                  <TableCell />
                </TableRow>
              ))}
            {ruleDrafts.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={
                    1 +
                    (isRuleColumnVisible('name') ? 1 : 0) +
                    (isRuleColumnVisible('code') ? 1 : 0) +
                    (isRuleColumnVisible('category') ? 1 : 0) +
                    (isRuleColumnVisible('sequence') ? 1 : 0) +
                    (isRuleColumnVisible('partner') ? 1 : 0) +
                    (isRuleColumnVisible('accountDebit') ? 1 : 0) +
                    (isRuleColumnVisible('accountCredit') ? 1 : 0) +
                    (isRuleColumnVisible('debitTag') ? 1 : 0) +
                    (isRuleColumnVisible('creditTag') ? 1 : 0) +
                    1 +
                    1
                  }
                  align='center'
                  sx={{ py: 6, color: 'text.secondary' }}
                >
                  {isCreate
                    ? 'Lưu cấu trúc trước rồi mới gắn quy tắc lương được.'
                    : 'Cấu trúc này chưa gắn quy tắc lương nào.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
        Bảng chỉ hiển thị dạng chữ — bấm vào một dòng để sửa quy tắc trong hộp thoại (thiết kế như trang chi tiết Quy tắc
        lương); thay đổi áp dụng vào bảng và chỉ ghi xuống ERP khi bấm Lưu cấu trúc lương. Gỡ khỏi cấu trúc không xoá bản
        ghi quy tắc.
      </Typography>
    </Box>
  )

  const tabs = [
    { value: 'general', label: t.generalInfo, icon: 'tabler-info-circle', content: generalTabContent },
    { value: 'rules', label: t.salaryRule, icon: 'tabler-list-check', content: rulesTabContent }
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
            {isCreate ? t.createPayrollStructure : `Chi tiết cấu trúc lương${record?.name ? ` ${record.name}` : ''}`}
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
                disabled={saving || !name.trim() || !typeId || !journalId}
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

      {isCreate && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          Cấu trúc lương mới sẽ được tạo qua POST {erpUrl}/api/config/payroll-structures. Tên, loại cấu trúc và sổ
          nhật ký lương là bắt buộc.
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

      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, mt: 4 }}>
          <OdooTabs tabGap='2px' strongTabColors roundedTabCorners tabHeight={38} defaultValue='general' tabs={tabs} />
        </Box>
      </Box>

      {/* VI: Hộp thoại sửa/thêm quy tắc (thiết kế như trang chi tiết Quy tắc lương) — mở bằng cách bấm một
          dòng trong bảng chữ hoặc nút Thêm quy tắc mới; áp dụng thay đổi chỉ áp vào dòng, ghi thật khi
          lưu cấu trúc lương ở header.
          EN: Rule edit/create dialog (designed like the Salary Rules detail page) — opened by clicking a
          table row or the Add new rule button; applying stages into the row, persistence on structure save. */}
      <QuyTacLuongDialog
        open={dialogOpen}
        erpUrl={erpUrl}
        existingId={dialogIsNew ? null : (dialogDraft?.existingId ?? null)}
        original={dialogIsNew ? null : (dialogDraft?.original ?? null)}
        initialForm={dialogInitialForm}
        relationsLoaded={dialogIsNew ? true : (dialogDraft?.relationsLoaded ?? false)}
        structureIds={dialogIsNew ? (structureId ? [Number(structureId)] : []) : (dialogDraft?.structureIds ?? [])}
        structures={payrollStructures}
        categories={categories}
        partners={partners}
        countries={countries}
        accounts={accounts}
        tags={tags}
        sections={sections}
        onClose={() => setDialogOpen(false)}
        onApply={handleRuleDialogApply}
      />
    </Card>
  )
}

export default CauTrucLuongDetail
