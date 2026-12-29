'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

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
import { PRODUCT_TYPE_OPTIONS } from './productTypes'
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'

// Util Imports (local)
import { logProductActivity } from './productHistory'
import { ProductHistoryPanel, ProductHistoryToggleButton } from './ProductHistoryPanel'

// VI: Bản ghi chi tiết sản phẩm (GET /api/config/products/{id}) trả các cột bảng product_product theo snake_case;
//     thuế bán/mua nằm ở bảng quan hệ trên template nên đọc riêng qua GET /api/config/products/{id}/taxes.
// EN: Product detail records (GET /api/config/products/{id}) return product_product columns in snake_case;
//     sales/purchase taxes live in relation tables on the template and are read via GET /products/{id}/taxes.
type ProductRecordType = {
  id: number
  name?: string | null
  default_code?: string | null
  barcode?: string | null
  type?: string | null
  categ_id?: number | null
  uom_id?: number | null
  company_id?: number | null
  list_price?: number | null
  standard_price?: number | null
  avg_cost?: number | null
  tracking?: string | null
  lot_valuated?: boolean | null
  sale_ok?: boolean | null
  purchase_ok?: boolean | null
  property_account_income_id?: number | null
  property_account_expense_id?: number | null
  tax_string?: string | null
  qty_available?: number | null
  virtual_available?: number | null
  incoming_qty?: number | null
  outgoing_qty?: number | null
  active?: boolean | null
}

type OptionType = {
  id: number
  name?: string | null
  complete_name?: string | null
  code?: string | null
  amount?: number | null
  amount_type?: string | null
}

// VI: Trang chi tiết sản phẩm (chỉnh sửa) và tạo sản phẩm mới — form nhiều tab theo notebook của Odoo
//     (product.template form), rút gọn còn 3 tab: Thông tin chung (gồm cả giá bán, thuế bán hàng, giá vốn
//     và thuế mua hàng ngay trên tab này), Tồn kho, Kế toán — dùng chung
//     sườn trang chi tiết nhân viên: header cố định nút quay lại + Lưu, các tab cuộn trong khung Card cao
//     cố định và dùng chung một state nên nút Lưu ở header lưu mọi tab cùng lúc. Không có productId = chế độ
//     tạo mới (route /sanpham/create); có productId = chế độ sửa (/sanpham/[id]).
//     ⚠️ BE saveProduct() ghi cả template lẫn variant: company_id và avg_cost được gửi lại từ bản ghi gốc
//     (avg_cost trống sẽ bị BE ghi thành giá vốn chuẩn) để PUT không làm mất hai giá trị này. Thuế bán/mua
//     chỉ được thay khi đọc được danh sách hiện tại thành công (endpoint /products/{id}/taxes) — nếu endpoint
//     lỗi/chưa có hiệu lực (BE chưa khởi động lại bản mới) thì không gửi hai field đó để giữ nguyên thuế cũ.
// EN: Product detail (edit) and product creation — a multi-tab form following the Odoo notebook
//     (product.template form), condensed to 3 tabs: General (including sales price, sales tax, cost and
//     purchase tax right on this tab), Inventory, Accounting — on the
//     employee-detail skeleton: fixed header with back + Save, tabs scroll inside the fixed-height Card
//     frame and share one state, so the header Save persists every tab at once. No productId = create mode
//     (route /sanpham/create); with productId = edit mode (/sanpham/[id]).
//     ⚠️ The BE saveProduct() writes both template and variant: company_id and avg_cost are echoed from the
//     original record (a blank avg_cost would be overwritten by the BE with the standard price). Sales/
//     purchase taxes are replaced only when the current lists load successfully (GET /products/{id}/taxes) —
//     if that endpoint fails (BE not yet restarted on the new code), the fields are omitted to keep them.
const SanPhamDetail = ({ productId }: { productId?: string }) => {
  const t = useUiText()
  const viewProductActivity = t.viewProductActivity
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const isCreate = !productId

  const router = useRouter()
  const pathname = usePathname()

  const [record, setRecord] = useState<ProductRecordType | null>(null)
  const [categoryOptions, setCategoryOptions] = useState<OptionType[]>([])
  const [uomOptions, setUomOptions] = useState<OptionType[]>([])
  const [accountOptions, setAccountOptions] = useState<OptionType[]>([])
  const [taxOptions, setTaxOptions] = useState<OptionType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  // VI: True khi đã đọc được thuế hiện tại của sản phẩm (chỉ khi sửa) — quyết định có gửi customerTaxIds/
  //     supplierTaxIds lên BE hay không để tránh vô tình xoá thuế hiện có khi endpoint chưa sẵn sàng.
  // EN: True once the product's current taxes loaded successfully (edit mode) — decides whether to send
  //     customerTaxIds/supplierTaxIds to the BE so existing taxes are never wiped by an unavailable endpoint.
  const [taxesLoaded, setTaxesLoaded] = useState<boolean>(false)

  const [name, setName] = useState<string>('')
  const [defaultCode, setDefaultCode] = useState<string>('')
  const [categoryId, setCategoryId] = useState<string>('')
  const [uomId, setUomId] = useState<string>('')
  const [productType, setProductType] = useState<string>('consu')
  const [tracking, setTracking] = useState<string>('none')
  const [listPrice, setListPrice] = useState<string>('')
  const [standardPrice, setStandardPrice] = useState<string>('')
  const [lotValuated, setLotValuated] = useState<boolean>(false)
  const [saleOk, setSaleOk] = useState<boolean>(true)
  const [purchaseOk, setPurchaseOk] = useState<boolean>(true)
  const [incomeAccountId, setIncomeAccountId] = useState<string>('')
  const [expenseAccountId, setExpenseAccountId] = useState<string>('')
  const [customerTaxIds, setCustomerTaxIds] = useState<string[]>([])
  const [supplierTaxIds, setSupplierTaxIds] = useState<string[]>([])

  // VI: Tab đang chọn theo kiểu controlled để ghi lịch sử chuyển tab vào panel bên phải.
  // EN: Controlled selected tab so tab switches can be logged into the right-hand history panel.
  const [activeTab, setActiveTab] = useState<string>('general')
  const viewedProductIdRef = useRef<number | null>(null)

  // VI: Ghi lịch sử: mở form tạo mới (mỗi lần vào trang) và xem một sản phẩm cụ thể khi bản ghi đã tải xong;
  //     util tự khử sự kiện trùng trong 3 giây nên StrictMode mount đôi không tạo dòng trùng.
  // EN: Log activity: opening the create form (each visit) and viewing a specific product once its record has
  //     loaded; the util dedupes identical events within 3 seconds so StrictMode double-mounts stay clean.
  useEffect(() => {
    if (isCreate) {
      logProductActivity('create', t.openCreateProductFormLabel)
    }
  }, [isCreate, t.openCreateProductFormLabel])

  useEffect(() => {
    if (!record?.id || viewedProductIdRef.current === record.id) return

    viewedProductIdRef.current = record.id
    logProductActivity('view', viewProductActivity(record.name ?? `#${record.id}`), `#${record.id}`)
  }, [record?.id, record?.name, viewProductActivity])

  // VI: Tải một danh mục cho select (danh mục sản phẩm/đơn vị tính/tài khoản/thuế) — lỗi nguồn phụ không chặn form.
  // EN: Load one catalog for a select (categories/UoMs/accounts/taxes) — an auxiliary failure never blocks the form.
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

  // VI: Đọc thuế bán/mua hiện tại của sản phẩm từ endpoint riêng; trả true khi đọc thành công (đã set state +
  //     taxesLoaded). Tách thành hàm riêng để effect thử-lại bên dưới gọi lại được nhiều lần.
  // EN: Read the product's current sales/purchase taxes from its dedicated endpoint; returns true on success
  //     (states + taxesLoaded set). Extracted so the retry effect below can call it repeatedly.
  async function loadProductTaxes(): Promise<boolean> {
    if (!productId) return false

    try {
      const taxesRes = await fetch(`${erpUrl}/api/config/products/${productId}/taxes`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (!taxesRes.ok) return false

      const taxesJson = await taxesRes.json().catch(() => null)

      if (taxesJson?.success === false || !taxesJson?.data) return false

      setCustomerTaxIds((((taxesJson.data.customerTaxIds ?? []) as number[]).map(String)))
      setSupplierTaxIds((((taxesJson.data.supplierTaxIds ?? []) as number[]).map(String)))
      setTaxesLoaded(true)

      return true
    } catch {
      return false
    }
  }

  async function loadData() {
    setLoading(true)
    setError('')
    setSuccess('')

    const [categories, uoms, accounts, taxes] = await Promise.all([
      fetchOptions('product-categories', 100),
      fetchOptions('uoms', 100),
      fetchOptions('accounts', 500),
      fetchOptions('taxes', 100)
    ])

    setCategoryOptions(categories)
    setUomOptions(uoms)
    setAccountOptions(accounts)
    setTaxOptions(taxes)

    // VI: Chế độ tạo mới không tải bản ghi — đơn vị tính mặc định lấy đơn vị đầu tiên trong danh mục,
    //     thuế mặc định trống (gửi mảng rỗng = không gắn thuế nào khi tạo).
    // EN: Create mode loads no record — the UoM defaults to the first catalog entry, taxes start empty
    //     (an empty list on create means no taxes attached).
    if (isCreate) {
      if (uoms.length > 0) {
        setUomId(String(uoms[0].id))
      }

      setTaxesLoaded(true)
      setLoading(false)

      return
    }

    try {
      const res = await fetch(`${erpUrl}/api/config/products/${productId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const product = json?.data as ProductRecordType

      setRecord(product)
      setName(product?.name ?? '')
      setDefaultCode(product?.default_code ?? '')
      setCategoryId(product?.categ_id != null ? String(product.categ_id) : '')
      setUomId(product?.uom_id != null ? String(product.uom_id) : '')
      setProductType(product?.type || 'consu')
      setTracking(product?.tracking || 'none')
      setListPrice(product?.list_price != null ? String(product.list_price) : '')
      setStandardPrice(product?.standard_price != null ? String(product.standard_price) : '')
      setLotValuated(Boolean(product?.lot_valuated))
      setSaleOk(Boolean(product?.sale_ok ?? true))
      setPurchaseOk(Boolean(product?.purchase_ok ?? true))
      setIncomeAccountId(
        product?.property_account_income_id != null ? String(product.property_account_income_id) : ''
      )
      setExpenseAccountId(
        product?.property_account_expense_id != null ? String(product.property_account_expense_id) : ''
      )

      // VI: Đọc thuế hiện tại qua hàm dùng chung; lỗi (vd BE chưa khởi động lại bản mới) thì taxesLoaded vẫn
      //     false để khi lưu KHÔNG gửi hai field thuế — thuế cũ ở DB được giữ nguyên (effect thử lại bên dưới
      //     sẽ tự tải lại khi BE sống).
      // EN: Read current taxes via the shared helper; on failure (e.g. BE not yet restarted) taxesLoaded stays
      //     false so saving omits both tax fields, keeping them intact (the retry effect below reloads them).
      await loadProductTaxes()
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
  }, [productId])

  // VI: Nếu lần tải thuế đầu tiên lỗi (vd BE chưa khởi động lại bản mới tại lúc mở trang), thử lại mỗi 5 giây
  //     cho tới khi đọc được — trang đang mở sẵn tự nhận thuế ngay sau khi BE sống lại, không cần tải lại trang.
  // EN: If the first tax load failed (e.g. BE not yet restarted when the page opened), retry every 5s until it
  //     succeeds — an already-open page picks the taxes up as soon as the BE is back, no page reload needed.
  useEffect(() => {
    if (isCreate || taxesLoaded || loading) return

    const timer = setInterval(() => {
      void loadProductTaxes()
    }, 5000)

    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCreate, taxesLoaded, loading])

  async function handleSave() {
    if (!isCreate && !record) return

    if (!name.trim()) {
      setSuccess('')
      setError(t.productNameRequired)

      return
    }

    const listPriceValue = listPrice.trim() === '' ? null : Number(listPrice)

    if (listPriceValue !== null && (Number.isNaN(listPriceValue) || listPriceValue < 0)) {
      setError(t.invalidSalePriceMessage)
      setSaving(false)

      return
    }

    const standardPriceValue = standardPrice.trim() === '' ? null : Number(standardPrice)

    if (standardPriceValue !== null && (Number.isNaN(standardPriceValue) || standardPriceValue < 0)) {
      setError(t.invalidCostPriceMessage)
      setSaving(false)

      return
    }

    setSaving(true)
    setError('')
    setSuccess('')

    // VI: Payload theo DTO ProductConfigRequest phía Java; company_id và avg_cost gửi lại từ bản ghi gốc.
    //     Hai field thuế chỉ kèm khi đã đọc được thuế hiện tại (taxesLoaded) — xem cảnh báo đầu file.
    // EN: Payload per the Java ProductConfigRequest DTO; company_id and avg_cost are echoed from the original
    //     record. The two tax fields are included only once current taxes loaded (see the header warning).
    const payload = {
      name: name.trim(),
      defaultCode: defaultCode.trim() || null,
      categoryId: categoryId ? Number(categoryId) : null,
      uomId: uomId ? Number(uomId) : null,
      companyId: record?.company_id ?? null,
      type: productType,
      listPrice: listPriceValue,
      standardPrice: standardPriceValue,
      avgCost: record?.avg_cost ?? standardPriceValue,
      tracking,
      lotValuated,
      saleOk,
      purchaseOk,
      incomeAccountId: incomeAccountId ? Number(incomeAccountId) : null,
      expenseAccountId: expenseAccountId ? Number(expenseAccountId) : null,
      ...(taxesLoaded
        ? {
            customerTaxIds: customerTaxIds.map(Number),
            supplierTaxIds: supplierTaxIds.map(Number)
          }
        : {})
    }

    try {
      const res = await fetch(
        isCreate ? `${erpUrl}/api/config/products` : `${erpUrl}/api/config/products/${record?.id}`,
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
        // VI: Tạo thành công thì chuyển thẳng sang trang chi tiết của sản phẩm vừa tạo (id nằm trong data.details).
        // EN: On success, navigate straight to the new product's detail page (id lives in data.details).
        const newId = json?.data?.details?.id ?? json?.data?.id

        logProductActivity('create', t.createProductLabel(name.trim()))

        if (newId != null) {
          router.push(pathname.replace(/\/create$/, `/${newId}`))
        } else {
          router.push(pathname.replace(/\/[^/]+$/, ''))
        }
      } else {
        setSuccess(t.productSavedMessage)
        logProductActivity(
          'save',
          t.saveProductChangesActivity(name.trim() || record?.name || `#${record?.id}`),
          record?.id ? `#${record.id}` : undefined
        )
      }
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.saveProductFailed)
      logProductActivity(
        'error',
        t.saveProductFailed,
        exception instanceof Error ? exception.message.slice(0, 120) : undefined
      )
    } finally {
      setSaving(false)
    }
  }

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  const saveLabel = saving ? t.savingLabel : isCreate ? t.createProduct : t.saveChangesLabel

  // VI: Loại của bản ghi cũ có thể nằm ngoài danh sách hiện hành — bổ sung chính giá trị đó vào select để
  //     form không làm mất loại khi lưu.
  // EN: A legacy record's type may fall outside the current list — add that very value to the select so
  //     saving never loses the type.
  const productTypeOptions =
    productType && !PRODUCT_TYPE_OPTIONS(locale).some(option => option.value === productType)
      ? [...PRODUCT_TYPE_OPTIONS(locale), { value: productType, label: productType }]
      : PRODUCT_TYPE_OPTIONS(locale)

  // VI: Nhãn thuế trong select: tên thuế kèm giá trị để phân biệt các thuế cùng tên khác mức (vd 10% KKT).
  // EN: Tax labels in the selects: tax name plus amount to tell same-named rates apart (e.g. 10% KKT).
  const taxOptionLabel = (tax: OptionType) =>
    `${tax.name ?? `Thuế #${tax.id}`}${tax.amount != null ? ` (${tax.amount}%)` : ''}`

  const renderTaxValue = (selected: string[]) =>
    selected
      .map(id => {
        const tax = taxOptions.find(option => String(option.id) === id)

        return tax ? taxOptionLabel(tax) : t.taxRefLabel(id)
      })
      .join(', ')

  // VI: Ba tab theo notebook form sản phẩm của Odoo (General Information/Inventory/Accounting): giá bán,
  //     thuế bán hàng, giá vốn và thuế mua hàng nằm ngay trên tab Thông tin chung với bề rộng trung bình
  //     (mỗi ô 4/12 cột — trước đây mỗi ô chiếm nửa hàng 6/12 rất rộng); hai công tắc Cho phép bán/mua gom
  //     trong một ô nhỏ 4 cột cạnh ô Thuế mua hàng vì chỉ cần bề ngang hẹp. Lưới cột đáp ứng theo chiều rộng
  //     cửa sổ theo thang 5 cấp (khớp thang 5 cấp của ô lọc trang danh sách): <600px một cột (xs=12),
  //     600–899px hai cột (sm=6), 900–1199px ba cột (md=4), 1200–1535px bốn cột (lg=3), từ 1536px năm cột
  //     (xl=2.4) — trước đây chỉ có xs/sm nên thu hẹp cửa sổ nhảy thẳng từ 3 cột xuống 1 cột và ở khoảng
  //     hẹp các ô bị co lại rất ngắn. Chỉ chứa các field DTO
  //     của BE sửa được + số liệu tồn kho tính sẵn để đọc; field Odoo ngoài DTO
  //     (đơn vị mua, chính sách hoá đơn, mô tả bán/mua...) không đưa vào vì BE không lưu được qua API này.
  // EN: Three tabs follow the Odoo product-form notebook (General/Inventory/Accounting): sales price, sales
  //     tax, cost and purchase tax sit right on the General tab. The responsive grid includes an intermediate
  //     5-step ladder (matching the list-page filter ladder): 1 column below 600px (xs=12), 2 at
  //     600–899px (sm=6), 3 at 900–1199px (md=4), 4 at 1200–1535px (lg=3), 5 from 1536px (xl=2.4) —
  //     previously xs/sm only, so narrowing the window jumped straight from 3 columns to 1 and squeezed
  //     the controls very short in between. They hold only BE-DTO-editable fields plus
  //     computed stock figures for reading; Odoo fields outside the DTO (purchase UoM, invoice policy,
  //     sales/purchase descriptions...) are omitted because this API cannot save them.
  const generalTabContent = (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={8} lg={6} xl={4.8}>
        <TextField
          fullWidth
          size='small'
          label={t.productName}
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
          label={t.barcodeLabel}
          value={record?.barcode ?? ''}
          disabled
          helperText={t.displayedFromDataHint}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.internalReference}
          value={defaultCode}
          onChange={event => setDefaultCode(event.target.value)}
          disabled={saving}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.productType}</InputLabel>
          <Select
            label={t.productType}
            value={productType}
            onChange={event => setProductType(event.target.value)}
            disabled={saving}
          >
            {productTypeOptions.map(option => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.category}</InputLabel>
          <Select
            label={t.category}
            value={categoryId}
            onChange={event => setCategoryId(event.target.value)}
            disabled={saving}
          >
            <MenuItem value=''>
              <em>{t.notSetCategory}</em>
            </MenuItem>
            {categoryOptions.map(category => (
              <MenuItem key={category.id} value={String(category.id)}>
                {category.complete_name ?? category.name ?? t.categoryIdLabel(category.id)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.unit}</InputLabel>
          <Select
            label={t.unit}
            value={uomId}
            onChange={event => setUomId(event.target.value)}
            disabled={saving}
          >
            <MenuItem value=''>
              <em>{t.systemDefault}</em>
            </MenuItem>
            {uomOptions.map(uom => (
              <MenuItem key={uom.id} value={String(uom.id)}>
                {uom.name ?? t.uomRefLabel(uom.id)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      {/* VI: Hai công tắc Cho phép bán/mua chuyển xuống ô nhỏ cuối tab Thông tin chung (cạnh ô Thuế mua hàng),
          không còn mỗi công tắc chiếm nửa hàng như trước.
          EN: The Sale/Purchase switches move to a small cell at the end of the General tab (beside the
          Purchase tax field), no longer each taking half a row as before. */}
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.salePrice}
          value={listPrice}
          onChange={event => setListPrice(event.target.value)}
          disabled={saving}
          inputProps={{ inputMode: 'decimal' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.salesTax}</InputLabel>
          <Select
            multiple
            label={t.salesTax}
            value={customerTaxIds}
            onChange={event => setCustomerTaxIds(event.target.value as string[])}
            disabled={saving || !taxesLoaded}
            renderValue={renderTaxValue}
          >
            {taxOptions.map(tax => (
              <MenuItem key={tax.id} value={String(tax.id)}>
                {taxOptionLabel(tax)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.costPriceLabel}
          value={standardPrice}
          onChange={event => setStandardPrice(event.target.value)}
          disabled={saving}
          inputProps={{ inputMode: 'decimal' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.purchaseTax}</InputLabel>
          <Select
            multiple
            label={t.purchaseTax}
            value={supplierTaxIds}
            onChange={event => setSupplierTaxIds(event.target.value as string[])}
            disabled={saving || !taxesLoaded}
            renderValue={renderTaxValue}
          >
            {taxOptions.map(tax => (
              <MenuItem key={tax.id} value={String(tax.id)}>
                {taxOptionLabel(tax)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      {/* VI: Cụm hai công tắc Cho phép bán/mua trong một ô cạnh ô Thuế mua hàng (4 cột ở kích thước 3 cột, 6 cột
          ở khoảng trung gian 2 cột) — mỗi công tắc chỉ cần bề ngang nhỏ, đặt riêng mỗi công tắc nửa hàng như
          trước vừa rộng vừa lẻ hàng; flexWrap để công tắc thứ hai tự xuống dòng khi ô hẹp.
          EN: Both Sale/Purchase switches grouped in one cell beside the Purchase tax field (4 columns at the
          3-column size, 6 at the intermediate 2-column range) — each switch only needs a small width, instead
          of half a row each as before; flexWrap drops the second switch to its own line when the cell is narrow. */}
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, height: '100%', flexWrap: 'wrap' }}>
          <FormControlLabel
            control={<Switch checked={saleOk} onChange={event => setSaleOk(event.target.checked)} disabled={saving} />}
            label={t.canBeSoldLabel}
            sx={{ m: 0 }}
          />
          <FormControlLabel
            control={
              <Switch checked={purchaseOk} onChange={event => setPurchaseOk(event.target.checked)} disabled={saving} />
            }
            label={t.canBePurchasedLabel}
            sx={{ m: 0 }}
          />
        </Box>
      </Grid>
      {/* VI: Ô ghi nhận số lượng hiện có trong kho đặt ngay tab Thông tin chung (cùng nguồn qty_available với ô ở
          tab Tồn kho, chỉ đọc) — giá trị do BE tính lại từ stock_quant (xem overlayProductStockQuantities phía
          BE); chỉ hiện ở chế độ sửa khi đã tải được bản ghi.
          EN: On-hand quantity field right on the General tab (same qty_available source as the Inventory tab
          field, read-only) — the BE recomputes it from stock_quant (see overlayProductStockQuantities on the BE
          side); shown only in edit mode once a record has loaded. */}
      {record?.qty_available != null && (
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
          <TextField
            fullWidth
            size='small'
            label={t.onHandQty}
            value={Number(record.qty_available).toLocaleString('vi-VN')}
            disabled
          />
        </Grid>
      )}
      {record?.tax_string && (
        <Grid item xs={12}>
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {t.currentTaxStringLabel(record.tax_string)}
          </Typography>
        </Grid>
      )}
    </Grid>
  )

  // VI: Tab Tồn kho dùng đúng thang lưới cột của tab Thông tin chung (1 cột <600px → 2 cột 600–899px →
  //     3 cột 900–1199px → 4 cột 1200–1535px → 5 cột từ 1536px, mỗi ô xs=12/sm=6/md=4/lg=3/xl=2.4) như
  //     mọi tab khác — trước đây bốn ô số lượng bật thẳng 4 cột (md=3) và hàng Theo dõi/Định giá giữ 2
  //     cột rộng ở màn hình lớn.
  // EN: The Inventory tab uses the exact General-tab column ladder (1 column below 600px → 2 at 600–899px
  //     → 3 at 900–1199px → 4 at 1200–1535px → 5 from 1536px, every cell xs=12/sm=6/md=4/lg=3/xl=2.4) like
  //     every other tab — previously the four quantity fields jumped straight to 4 columns (md=3) and the
  //     Tracking/Lot-valuation row stayed 2 wide on large screens.
  const inventoryTabContent = (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControl fullWidth size='small'>
          <InputLabel>{t.trackInventory}</InputLabel>
          <Select
            label={t.trackInventory}
            value={tracking}
            onChange={event => setTracking(event.target.value)}
            disabled={saving}
          >
            <MenuItem value='none'>{t.notTrackedLabel}</MenuItem>
            <MenuItem value='lot'>{t.byLotLabel}</MenuItem>
            <MenuItem value='serial'>{t.bySerialNumberLabel}</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <FormControlLabel
          control={
            <Switch checked={lotValuated} onChange={event => setLotValuated(event.target.checked)} disabled={saving} />
          }
          label={t.lotValuationLabel}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.onHandQty}
          value={record?.qty_available ?? ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField
          fullWidth
          size='small'
          label={t.forecastQuantityLabel}
          value={record?.virtual_available ?? ''}
          disabled
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField fullWidth size='small' label={t.incomingLabel} value={record?.incoming_qty ?? ''} disabled />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2.4}>
        <TextField fullWidth size='small' label={t.outgoingLabel} value={record?.outgoing_qty ?? ''} disabled />
      </Grid>
    </Grid>
  )

  // VI: Tab Kế toán cũng dùng đúng thang lưới cột của tab Thông tin chung (xs=12/sm=6/md=4/lg=3/xl=2.4) —
  //     trước đây hai ô tài khoản giữ sm=6 nên ở màn hình từ 900px rộng hơn hẳn các ô tab Thông tin chung.
  // EN: The Accounting tab also uses the exact General-tab column ladder (xs=12/sm=6/md=4/lg=3/xl=2.4) —
  //     previously both account fields stayed at sm=6, wider than every General-tab cell from 900px up.
  const accountingTabContent = (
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
    </Grid>
  )

  if (loading) {
    return (
      <Box className='txu-history-split' sx={{ display: 'flex', width: '100%', height: '100%', minHeight: 0, minWidth: 0, borderRadius: '2px', overflow: 'hidden', bgcolor: 'background.paper' }}>
        {/* VI: Wrapper mang class txu-history-split để hàng tiêu đề của trang hài hòa với hàng tiêu đề panel phải
            (padding-top của Card giảm xuống 12px qua rule trong globals.css). */}
        {/* EN: The wrapper carries txu-history-split so the page title row harmonizes with the panel title row
            (the Card's padding-top drops to 12px via the rule in globals.css). */}
        <Card
        className={commonLayoutClasses.contentHeightFixed}
        sx={{
          p: 4,
          borderRadius: 0,
          borderWidth: 0,
          boxShadow: 'none',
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
        <ProductHistoryPanel />
      </Box>
    )
  }

  return (
    <Box className='txu-history-split' sx={{ display: 'flex', width: '100%', height: '100%', minHeight: 0, minWidth: 0, borderRadius: '2px', overflow: 'hidden', bgcolor: 'background.paper' }}>
      {/* VI: Wrapper mang class txu-history-split để hàng tiêu đề của trang hài hòa với hàng tiêu đề panel phải
          (padding-top của Card giảm xuống 12px qua rule trong globals.css). */}
      {/* EN: The wrapper carries txu-history-split so the page title row harmonizes with the panel title row
          (the Card's padding-top drops to 12px via the rule in globals.css). */}
      <Card
        className={commonLayoutClasses.contentHeightFixed}
        sx={{
          p: 4,
          borderRadius: 0,
          borderWidth: 0,
          boxShadow: 'none',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          flexGrow: 1,
          minWidth: 0,

          // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem — tăng một bậc từ chuẩn trang 0.8rem
        //     theo yêu cầu áp dụng cỡ chữ mới cho trang Sản phẩm và các trang con; quy tắc này của Card phủ mọi
        //     field trong cả ba tab chi tiết: Thông tin chung, Tồn kho, Kế toán; header giữ nguyên như trước)
        //     như sườn trang chi tiết nhân viên.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the 0.8rem
        //     page standard as the new size rolls out to the Product page and its sub-pages; this Card rule
        //     covers every field across all three detail tabs: General, Inventory, Accounting; the header stays
        //     as before) like the employee-detail skeleton.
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
          {/* VI: Nút quay lại và nút Lưu đều chốt 32px (trước 40px) cho header gọn cân với ô nhập liệu small;
              nút quay lại dùng size small + hộp 32x32, icon theo đó nhỏ từ 24px xuống 20px.
              EN: Back and Save buttons both pinned to 32px (previously 40px) so the header matches the small
              inputs; the back button uses size small in a 32x32 box, its icon shrinking from 24px to 20px. */}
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
          {/* VI: Tiêu đề chế độ sửa chỉ hiện tên sản phẩm (không tiền tố t.productDetailsLabel); fallback khi chưa
              tải được tên để header không trống.
              EN: Edit-mode heading shows only the product name (no t.productDetailsLabel prefix); falls back when
              the name has not loaded so the header never sits empty. */}
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {isCreate ? t.createProduct : record?.name || t.productDetailsLabel}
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
        {/* VI: Nút Lưu cùng định dạng như trang chi tiết nhân viên: IconButton viền divider, nền trong suốt (thay
            cho Button contained nền primary đặc trước đây), lớn hơn nút quay lại một cỡ — hộp 36x36, icon 24px —
            vì glyph đĩa mềm ở cùng cỡ font với mũi tên trông nhỏ/nhẹ hơn. Nhãn đầy đủ nằm ở tooltip + aria-label
            (span bọc ngoài để tooltip vẫn hiện kể cả khi nút disabled); đang lưu hiện spinner 24px thay icon.
            EN: Save button with the employee detail page's formatting: bordered transparent IconButton
            (replacing the solid primary contained Button), one size up from the back button — 36x36 box, 24px
            icon — because the floppy glyph reads smaller and lighter than the arrow at the same font size. Full
            label lives in the tooltip + aria-label (span-wrapped so it shows while disabled); a 24px spinner
            replaces the icon while saving. */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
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
          {/* VI: Nút bật/tắt panel lịch sử trang Sản phẩm đặt cuối cụm nút header, sau nút Lưu (theo yêu cầu người dùng).
              EN: Product history panel toggle at the end of the header button cluster, after the Save button (per user request). */}
          <ProductHistoryToggleButton />
        </Box>
      </Box>

      {isCreate && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
          {t.newProductNote(erpUrl)}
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

      {/* VI: Vùng cuộn nội bộ như sườn trang chi tiết nhân viên (header cố định, notebook tab cuộn trong khung cố định). */}
      {/* EN: Internal scroll area like the employee-detail skeleton (fixed header, the tab notebook scrolls in the fixed frame). */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, mt: 4 }}>
          {/* VI: Khoảng cách giữa hai nút tab liên tiếp là 2px theo yêu cầu (mặc định component là dính sát);
              nền tab đậm hơn và tab active đậm hơn hẳn các tab khác (strongTabColors); bo góc trên-trái tab
              đầu và góc trên-phải tab cuối 2px (roundedTabCorners); chiều cao tab giảm 6px (38px thay vì 44px
              mặc định). */}
          {/* EN: Gap between consecutive tab buttons is 2px as requested (component default is flush); darker
              tab backgrounds with the active tab clearly darker than the rest (strongTabColors); top-left
              corner of the first tab and top-right corner of the last tab rounded 2px (roundedTabCorners);
              tab height reduced 6px (38px instead of the 44px default). */}
          <OdooTabs
            tabGap='2px'
            strongTabColors
            roundedTabCorners
            tabHeight={38}
            value={activeTab}
            onChange={value => {
              setActiveTab(value)

              const tabLabels: Record<string, string> = {
                general: t.generalInfo,
                inventory: t.inventoryLabel,
                accounting: t.accounting
              }

              logProductActivity('tab', t.switchTabLabel(tabLabels[value] ?? value))
            }}
            tabs={[
              { value: 'general', label: t.generalInfo, icon: 'tabler-info-circle', content: generalTabContent },
              { value: 'inventory', label: t.inventoryLabel, icon: 'tabler-package', content: inventoryTabContent },
              { value: 'accounting', label: t.accounting, icon: 'tabler-calculator', content: accountingTabContent }
            ]}
          />
        </Box>
      </Box>
      </Card>
      <ProductHistoryPanel />
    </Box>
  )
}

export default SanPhamDetail
