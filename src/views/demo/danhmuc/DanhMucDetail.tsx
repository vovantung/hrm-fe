'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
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

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'

// VI: Bản ghi chi tiết danh mục (GET /api/config/product-categories/{id}) trả các cột bảng product_category
//     theo snake_case; các field kế toán property_* chỉ danh sách một phần nằm trong DTO của BE.
// EN: Category detail records (GET /api/config/product-categories/{id}) return product_category columns in
//     snake_case; only part of the property_* accounting fields live in the BE DTO.
type CategoryRecordType = {
  id: number
  name?: string | null
  complete_name?: string | null
  parent_id?: number | null
  company_id?: number | null
  property_account_income_categ_id?: number | null
  property_account_expense_categ_id?: number | null
  property_stock_valuation_account_id?: number | null
  account_stock_variation_id?: number | null
  property_price_difference_account_id?: number | null
  property_price_difference_account_active?: boolean | null
  property_stock_journal?: number | null
  property_cost_method?: string | null
  property_valuation?: string | null
  property_account_billed_not_received_id?: number | null
  property_account_bills_to_receive_id?: number | null
  property_account_invoiced_not_delivered_id?: number | null
  property_account_invoices_to_issue_id?: number | null
  packaging_reserve_method?: string | null
  removal_strategy_id?: number | null
}

type OptionType = {
  id: number
  name?: string | null
  complete_name?: string | null
  code?: string | null
}

// VI: Trang chi tiết danh mục sản phẩm (chỉnh sửa) và tạo danh mục mới — cùng một form theo sườn các trang
//     chi tiết trước (header cố định nút quay lại + Lưu, form cuộn trong khung Card cao cố định). Không có
//     categoryId = chế độ tạo mới (route /danhmuc/create); có categoryId = chế độ sửa (/danhmuc/[id]).
//     ⚠️ BE saveProductCategory() ghi đè mọi field trong DTO: các tài khoản kế toán không có trên form này
//     (chênh lệch giá, 4 tài khoản trung gian Anglo-Saxon, biến động tồn kho, chiến lược xuất kho) và
//     company_id được gửi lại nguyên từ bản ghi gốc. Bảng danh mục không có cột active nên không có
//     công tắc Đang sử dụng và không lưu trữ được.
// EN: Product-category detail (edit) and category creation — one shared form on the previous detail skeletons
//     (fixed header with back + Save, form scrolls inside the fixed-height Card frame). No categoryId =
//     create mode (route /danhmuc/create); with categoryId = edit mode (/danhmuc/[id]).
//     ⚠️ The BE saveProductCategory() overwrites every DTO field: accounting fields not on this form
//     (price difference, the 4 Anglo-Saxon interim accounts, stock variation, removal strategy) and
//     company_id are echoed unchanged from the original record. The category table has no active column,
//     so there is no Active switch and categories cannot be archived.
const DanhMucDetail = ({ categoryId }: { categoryId?: string }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !categoryId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<CategoryRecordType | null>(null)
  const [categoryOptions, setCategoryOptions] = useState<OptionType[]>([])
  const [accountOptions, setAccountOptions] = useState<OptionType[]>([])
  const [journalOptions, setJournalOptions] = useState<OptionType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [name, setName] = useState<string>('')
  const [parentId, setParentId] = useState<string>('')
  const [incomeAccountId, setIncomeAccountId] = useState<string>('')
  const [expenseAccountId, setExpenseAccountId] = useState<string>('')
  const [stockValuationAccountId, setStockValuationAccountId] = useState<string>('')
  const [stockJournalId, setStockJournalId] = useState<string>('')
  const [costMethod, setCostMethod] = useState<string>('standard')
  const [valuation, setValuation] = useState<string>('real_time')

  // VI: Tải một danh mục cho select — lỗi nguồn phụ không chặn form (các ô chọn vẫn trống/để mặc định).
  // EN: Load one catalog for a select — an auxiliary failure never blocks the form (selects stay empty/default).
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

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    const [categories, accounts, journals] = await Promise.all([
      fetchOptions('product-categories', 100),
      fetchOptions('accounts', 500),
      fetchOptions('journals', 100)
    ])

    setCategoryOptions(categories)
    setAccountOptions(accounts)
    setJournalOptions(journals)

    // VI: Chế độ tạo mới không tải bản ghi — chỉ tải các danh mục cho select ở trên.
    // EN: Create mode loads no record — only the catalogs for the selects above.
    if (isCreate) {
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/product-categories/${categoryId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const category = json?.data as CategoryRecordType

      setRecord(category)
      setName(category?.name ?? '')
      setParentId(category?.parent_id != null ? String(category.parent_id) : '')
      setIncomeAccountId(
        category?.property_account_income_categ_id != null ? String(category.property_account_income_categ_id) : ''
      )
      setExpenseAccountId(
        category?.property_account_expense_categ_id != null ? String(category.property_account_expense_categ_id) : ''
      )
      setStockValuationAccountId(
        category?.property_stock_valuation_account_id != null
          ? String(category.property_stock_valuation_account_id)
          : ''
      )
      setStockJournalId(category?.property_stock_journal != null ? String(category.property_stock_journal) : '')
      setCostMethod(category?.property_cost_method || 'standard')
      setValuation(category?.property_valuation || 'real_time')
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

  async function handleSave() {
    if (!isCreate && !record) return

    if (!name.trim()) {
      setSuccess('')
      setError(t.categoryNameRequired)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo DTO ProductCategoryConfigRequest phía Java; các field không sửa trên form gửi lại nguyên
    //     giá trị từ bản ghi gốc để PUT không ghi đè thành null/mặc định.
    // EN: Payload per the Java ProductCategoryConfigRequest DTO; fields not edited on this form are echoed
    //     unchanged from the original record so PUT cannot overwrite them with null/defaults.
    const payload = {
      name: name.trim(),
      parentId: parentId ? Number(parentId) : null,
      incomeAccountId: incomeAccountId ? Number(incomeAccountId) : null,
      expenseAccountId: expenseAccountId ? Number(expenseAccountId) : null,
      stockValuationAccountId: stockValuationAccountId ? Number(stockValuationAccountId) : null,
      stockVariationAccountId: record?.account_stock_variation_id ?? null,
      priceDifferenceAccountId: record?.property_price_difference_account_id ?? null,
      priceDifferenceAccountActive: record?.property_price_difference_account_active ?? null,
      stockJournalId: stockJournalId ? Number(stockJournalId) : null,
      costMethod,
      valuation,
      billedNotReceivedAccountId: record?.property_account_billed_not_received_id ?? null,
      billsToReceiveAccountId: record?.property_account_bills_to_receive_id ?? null,
      invoicedNotDeliveredAccountId: record?.property_account_invoiced_not_delivered_id ?? null,
      invoicesToIssueAccountId: record?.property_account_invoices_to_issue_id ?? null,
      companyId: record?.company_id ?? null,
      packagingReserveMethod: record?.packaging_reserve_method || 'partial',
      removalStrategyId: record?.removal_strategy_id ?? null
    }

    try {
      const res = await fetch(
        isCreate
          ? `${erpUrl}/api/config/product-categories`
          : `${erpUrl}/api/config/product-categories/${record?.id}`,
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
        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của danh mục vừa tạo (id nằm trong data.details).
        // EN: On success, navigate straight to the new category's detail page (id lives in data.details).
        const newId = json?.data?.details?.id ?? json?.data?.id

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess(t.categorySaved)
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveCategoryFailed)
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createCategory : t.saveChangesLabel

  // VI: Danh mục cha không được là chính nó; đồng thời bổ sung bản ghi hiện tại vào select nếu danh mục cha
  //     hiện tại không nằm trong danh mục đã tải (vd đã vượt limit) để form không làm mất giá trị khi lưu.
  // EN: The parent cannot be the category itself; also add the current parent into the select when it is
  //     absent from the loaded catalog (e.g. beyond the limit) so saving never loses the value.
  const parentOptions = categoryOptions.filter(category => String(category.id) !== categoryId)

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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang 0.8rem
        //     theo yêu cầu áp dụng cỡ chữ mới cho trang Danh mục và các trang con; quy tắc này của Card phủ mọi
        //     field trong cả hai tab chi tiết: Thông tin chung, Kế toán; header giữ nguyên như trước) như sườn
        //     các trang chi tiết trước.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the 0.8rem
        //     page standard as the new size rolls out to the Category page and its sub-pages; this Card rule
        //     covers every field across both detail tabs: General, Accounting; the header stays as before) like
        //     the previous detail skeletons.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* Header kiểu Odoo: nút quay lại + tiêu đề bên trái, nút Lưu luôn hiển thị bên phải */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          {/* VI: Nút quay lại chốt 32px (size small + hộp 32x32, icon 20px) như các trang chi tiết sản phẩm/
              nhân viên; nút Lưu ở đầu phải lớn hơn một cỡ 36px/icon 24px cho cân thị giác.
              EN: Back button pinned to 32px (size small, 32x32 box, 20px icon) like the product/employee detail
              pages; the Save button at the right end steps one size up (36px, 24px icon) for optical balance. */}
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
            {isCreate ? t.createCategory : `${t.categoryDetailsTitle}${record?.complete_name ? ` ${record.complete_name}` : ''}`}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        {/* VI: Nút Lưu cùng định dạng các trang chi tiết sản phẩm/nhân viên: IconButton viền divider, nền trong
            suốt, hộp 36x36 với icon 24px (lớn hơn nút quay lại một cỡ cho cân thị giác) — nhãn đầy đủ nằm ở
            tooltip + aria-label (span bọc ngoài để tooltip vẫn hiện khi nút disabled); đang lưu hiện spinner 24px.
            EN: Save button with the product/employee detail pages' formatting: bordered transparent IconButton,
            36x36 box with a 24px icon (one size up from the back button for optical balance) — full label lives
            in the tooltip + aria-label (span-wrapped so it shows while disabled); a 24px spinner while saving. */}
        <Tooltip title={saveLabel}>
          <span>
            <IconButton
              onClick={handleSave}
              disabled={saving || !name.trim()}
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
          {t.newProductCategoryNote(erpUrl)}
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
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, mt: 4 }}>
          {/* VI: Form danh mục chuyển sang notebook tab như trang chi tiết sản phẩm: tab Thông tin chung chứa
              Tên danh mục + Danh mục cha, tab Kế toán chứa các ô tài khoản/kho; cả hai tab dùng thang lưới cột
              5 cấp <600px một cột (xs=12), 600–899px hai cột (sm=6), 900–1199px ba cột (md=4), 1200–1535px
              bốn cột (lg=3), từ 1536px năm cột (xl=2.4) cho ô thường, Tên là ô rộng (sm=6/md=8/lg=6/xl=4.8,
              nhịp 2 cột từ md) ghép cặp Danh mục cha (ô thường) — và bỏ giới hạn maxWidth 760 cũ để form trải đều
              bề ngang như các trang chi tiết khác. Nút Lưu ở header lưu mọi tab cùng lúc (một state chung).
              EN: The category form becomes a tab notebook like the product detail page: General tab holds the
              category name + parent, Accounting tab holds the account/stock fields; both tabs use the column
              5-step ladder 1 column below 600px (xs=12), 2 at 600–899px (sm=6), 3 at 900–1199px (md=4),
              4 at 1200–1535px (lg=3), 5 from 1536px (xl=2.4) for standard cells, Name is the wide cell
              (sm=6/md=8/lg=6/xl=4.8, a 2-column span from md up) paired with Parent (standard) — and the old
              maxWidth 760 cap is dropped so the form spans the frame like the other detail pages. The header
              Save persists every tab at once (one shared state). */}
          <OdooTabs
            tabGap='2px'
            strongTabColors
            roundedTabCorners
            tabHeight={38}
            defaultValue='general'
            tabs={[
              {
                value: 'general',
                label: t.generalInfo,
                icon: 'tabler-info-circle',
                content: (
                  <Grid container spacing={3}>
                  <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
                    <TextField
                      fullWidth
                      size='small'
                      label={t.categoryName}
                      value={name}
                      onChange={event => setName(event.target.value)}
                      disabled={saving}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.parentCategory}</InputLabel>
                      <Select
                        label={t.parentCategory}
                        value={parentId}
                        onChange={event => setParentId(event.target.value)}
                        disabled={saving}
                      >
                        <MenuItem value=''>
                          <em>{t.rootCategoryOption}</em>
                        </MenuItem>
                        {parentOptions.map(category => (
                          <MenuItem key={category.id} value={String(category.id)}>
                            {category.complete_name ?? category.name ?? t.categoryIdLabel(category.id)}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  </Grid>
                )
              },
              {
                value: 'accounting',
                label: t.accounting,
                icon: 'tabler-calculator',
                content: (
                  <Grid container spacing={3}>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.revenueAccount}</InputLabel>
                      <Select
                        label={t.revenueAccount}
                        value={incomeAccountId}
                        onChange={event => setIncomeAccountId(event.target.value)}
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
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.expenseAccount}</InputLabel>
                      <Select
                        label={t.expenseAccount}
                        value={expenseAccountId}
                        onChange={event => setExpenseAccountId(event.target.value)}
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
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.inventoryValuationAccount}</InputLabel>
                      <Select
                        label={t.inventoryValuationAccount}
                        value={stockValuationAccountId}
                        onChange={event => setStockValuationAccountId(event.target.value)}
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
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.warehouseJournal}</InputLabel>
                      <Select
                        label={t.warehouseJournal}
                        value={stockJournalId}
                        onChange={event => setStockJournalId(event.target.value)}
                        disabled={saving}
                      >
                        <MenuItem value=''>
                          <em>{t.notSet}</em>
                        </MenuItem>
                        {journalOptions.map(journal => (
                          <MenuItem key={journal.id} value={String(journal.id)}>
                            {journal.code ?? journal.id}
                            {journal.name ? ` — ${journal.name}` : ''}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.costMethod}</InputLabel>
                      <Select
                        label={t.costMethod}
                        value={costMethod}
                        onChange={event => setCostMethod(event.target.value)}
                        disabled={saving}
                      >
                        <MenuItem value='standard'>{t.standardLabel}</MenuItem>
                        <MenuItem value='fifo'>{t.fifoLabel}</MenuItem>
                        <MenuItem value='average'>{t.averageLabel}</MenuItem>
                        <MenuItem value='avco'>{t.avcoLabel}</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
                    <FormControl fullWidth size='small'>
                      <InputLabel>{t.valuation}</InputLabel>
                      <Select
                        label={t.valuation}
                        value={valuation}
                        onChange={event => setValuation(event.target.value)}
                        disabled={saving}
                      >
                        <MenuItem value='real_time'>{t.realtimeValuation}</MenuItem>
                        <MenuItem value='periodic'>{t.periodicValuation}</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  </Grid>
                )
              }
            ]}
          />
        </Box>
      </Box>
    </Card>
  )
}

export default DanhMucDetail
