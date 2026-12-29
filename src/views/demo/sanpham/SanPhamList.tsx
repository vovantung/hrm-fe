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
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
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
import { buildMasterDataPageQuery, buildServerPageCacheKey, getServerTotalPages } from '@/utils/serverPagination'
import type { ServerPageCacheEntryType } from '@/utils/serverPagination'
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// Hook Imports
import { useServerPagination } from '@/hooks/useServerPagination'
import { useServerPageCache } from '@/hooks/useServerPageCache'

// Component Imports
import ServerPagination from '@/components/erp/ServerPagination'
import ListStatusWordmark from '@/components/erp/ListStatusWordmark'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Util Imports (local)
import { productTypeLabel } from './productTypes'
import { logProductActivity } from './productHistory'
import { ProductHistoryPanel, ProductHistoryToggleButton } from './ProductHistoryPanel'

// VI: Số sản phẩm hiển thị trên mỗi trang (20/trang như các hệ thống trước; nhân viên là 3/trang); đồng thời
//     là limit gửi BE cho mỗi lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Products per page (20/page like the previous systems; employees are 3/page); also the per-call limit sent to
//     the BE, so each fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Bản ghi sản phẩm ERP trả về theo cột snake_case của bảng product_product (xem MasterDataListResponse
//     phía Java); `categ_id` tra tên danh mục từ danh mục sản phẩm tải song song bên dưới.
// EN: Product records keep the product_product columns in snake_case (see Java MasterDataListResponse);
//     `categ_id` is resolved to a category name from the product catalog loaded in parallel below.
type ProductType = {
  id: number
  name?: string | null
  default_code?: string | null
  type?: string | null
  categ_id?: number | null
  list_price?: number | null
  standard_price?: number | null
  active?: boolean | null
}

// VI: Tiền tệ hiển thị theo vi-VN không lẻ như các trang báo cáo.
// EN: Money shown in vi-VN with no fractional part, like the report pages.
function formatMoney(value?: number | null): string {
  if (value == null) return '—'

  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(value)
}

// VI: Danh sách sản phẩm từ ERP Java (GET /api/config/products) theo sườn phân trang server-driven dùng chung
//     (useServerPagination + ServerPagination): mỗi lần gọi chỉ tải một trang (limit/offset phía BE, total dùng để
//     tính tổng số trang), chuyển trang luôn tải lại từ BE — chuẩn phân trang để tránh tràn dữ liệu với danh sách lớn.
// EN: Product list from the Java ERP (GET /api/config/products) on the shared server-driven pagination skeleton
//     (useServerPagination + ServerPagination): each fetch loads exactly one page (BE limit/offset, total drives the
//     page count), and page changes always refetch from the BE — the standard paging pattern avoiding data overflow on large lists.
const SanPhamList = () => {
  const t = useUiText()
  const searchForKeywordLabel = t.searchForKeywordLabel
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Chỉ giữ các dòng của trang hiện tại tải từ BE (tối đa PAGE_SIZE bản ghi) — không giữ toàn bộ danh sách trong trình duyệt.
  // EN: Only the current page's rows loaded from the BE are kept (at most PAGE_SIZE records) — the full list never lives in the browser.
  const [products, setProducts] = useState<ProductType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)

  // VI: Cột hiển thị của bảng danh sách qua nút chọn cột (STT luôn hiện); ẩn cột chỉ ẩn ô — dữ liệu trong state vẫn nguyên,
  //     lựa chọn chỉ sống trong phiên trang, không lưu localStorage.
  // EN: List-table columns shown via the column picker (STT always shown); hiding a column only hides its cells — its data
  //     in state stays intact, and choices live only for this page session (never persisted to localStorage).
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  // VI: Cache các trang đã tải (tối đa 20 trang LRU, hết hạn theo TTL) để quay lại trang cũ/prefetch hiển thị ngay không gọi lại BE.
  // EN: Cache of loaded pages (at most 20 LRU pages, TTL expiry) so revisiting a page/prefetched page renders instantly without refetching.
  const serverPageCache = useServerPageCache<ProductType>(20)

  // VI: Bộ đếm lần tải để bỏ qua kết quả của các lần gọi cũ về muộn (vd gõ tìm kiếm liên tục/đổi trang nhanh) không ghi đè trang mới hơn.
  // EN: Fetch sequence counter to discard late results from superseded calls (e.g. continuous typing/fast page changes) so they cannot overwrite newer pages.
  const productListRequestSeqRef = useRef(0)
  const [categoryNames, setCategoryNames] = useState<Record<number, string>>({})
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [showArchived, setShowArchived] = useState<boolean>(false)
  const [productToDelete, setProductToDelete] = useState<ProductType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Khóa cache của một trang sản phẩm theo bộ lọc hiện tại (từ khóa + toggle đã lưu trữ) + pageSize + số trang.
  // EN: Cache key of a product page under the current filters (keyword + archived toggle) + pageSize + page number.
  const productPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['products', keyword.trim(), showArchived ? 'archived' : 'active', PAGE_SIZE, targetPage])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): chỉ xin PAGE_SIZE bản ghi của trang đó
  //     (limit/offset/q/active) — BE kẹp limit trong [1, 500], sắp xếp theo id và trả total sau lọc trong cùng một lần gọi.
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): request only PAGE_SIZE
  //     records of that page (limit/offset/q/active) — the BE clamps limit to [1, 500], orders by id and returns the filtered total in the same call.
  const fetchProductPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<ProductType>> => {
    const query = buildMasterDataPageQuery({
      page: targetPage,
      pageSize: PAGE_SIZE,
      q: keyword,

      // VI: Mặc định chỉ hiện sản phẩm đang active; bật toggle "đã lưu trữ" mới tải cả sản phẩm archived.
      // EN: By default only active products are shown; enable the archived toggle to load archived products too.
      active: showArchived ? null : true
    })

    const res = await fetch(`${erpUrl}/api/config/products?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    if (!res.ok) {
      throw new Error(t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    const json = await res.json()

    // VI: ERP bọc response trong ApiResponse { success, message, data: { items, total, model } }
    // EN: ERP wraps responses in ApiResponse { success, message, data: { items, total, model } }
    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
    }

    const items = (json?.data?.items ?? []) as ProductType[]

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  // VI: Tải tên danh mục sản phẩm song song với trang sản phẩm để hiển thị cột Danh mục; lỗi ở nguồn này
  //     không được làm hỏng danh sách sản phẩm (cột đó sẽ hiện id danh mục).
  // EN: Load product-category names in parallel with the product page to show the Category column; a failure
  //     here must not break the product list (that column falls back to the category id).
  const loadCategoryNames = async () => {
    try {
      const catRes = await fetch(`${erpUrl}/api/config/product-categories?limit=100&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (catRes.ok) {
        const catJson = await catRes.json()
        const cats = (catJson?.data?.items ?? []) as { id: number; name?: string | null; complete_name?: string | null }[]

        setCategoryNames(
          Object.fromEntries(
            cats.filter(c => c.name || c.complete_name).map(c => [c.id, (c.complete_name ?? c.name) as string])
          )
        )
      }
    } catch {
      // VI: Bỏ qua — cột Danh mục sẽ hiển thị id danh mục.
      // EN: Ignore — the Category column falls back to the category id.
    }
  }

  // VI: Tải trước (prefetch) các trang kề trong nền sau khi một trang đã hiển thị thành công, để lần chuyển trang kế tiếp
  //     vào/ra các trang này gần như tức thì; lỗi prefetch bị bỏ qua (không hiện lỗi, không spinner) và không ghi đè trang đang xem.
  // EN: Prefetch neighbouring pages in the background after a page renders successfully, so the next move to/from them is near-instant;
  //     prefetch failures are ignored (no error, no spinner) and never overwrite the page being viewed.
  const prefetchProductPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = productPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchProductPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++productListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = productPageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')
    setNotice('')

    // VI: Trang đã có sẵn trong cache (vừa thăm qua hoặc được prefetch, còn trong TTL) thì hiển thị ngay, không gọi lại BE.
    //     Tải lại chủ động (nút Tải lại / sau khi xóa) truyền forceRefresh để bỏ qua cache và lấy dữ liệu tươi.
    // EN: A page already in cache (just visited or prefetched, within TTL) renders immediately without refetching.
    //     Explicit reloads (Reload button / after deletion) pass forceRefresh to bypass the cache for fresh data.
    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setProducts(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchProductPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      // VI: runOnce khử trùng lặp: nếu trang này đang được prefetch dở thì dùng chung request đó thay vì gọi BE lần hai.
      // EN: runOnce deduplicates: if this page is mid-prefetch, share that request instead of calling the BE again.
      const categoriesPromise = loadCategoryNames()

      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchProductPage(requestedPage, keyword),
        options.forceRefresh
      )

      // VI: Bỏ qua kết quả của lần tải cũ đã bị thay thế bởi lần tải mới hơn trong lúc chờ mạng.
      // EN: Discard this result if a newer fetch has superseded it while waiting on the network.
      if (requestSeq !== productListRequestSeqRef.current) return

      // VI: Chốt trang hợp lệ theo total mới (vd trang vừa trống sau khi xóa dòng cuối): khác trang đã xin thì tải lại đúng trang đã chốt.
      // EN: Settle the valid page from the fresh total (e.g. the page just emptied by a deletion): if it differs from the requested page, refetch the settled page.
      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setProducts(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchProductPages(correctedPage, total, keyword)
      await categoriesPromise
    } catch (exception) {
      if (requestSeq !== productListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setProducts([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === productListRequestSeqRef.current) {
        setLoading(false)
      }
    }
  }

  // VI: Debounce tìm kiếm 400ms; lần chạy đầu (mount) cũng tải dữ liệu qua effect này.
  //     Đổi từ khóa/toggle đều quay về trang 1 rồi tải trang đó từ BE (đúng hành vi phân trang ở FE trước đây).
  // EN: 400ms search debounce; the first run (mount) also loads through this effect.
  //     Keyword/toggle changes reset to page 1 and fetch that page from the BE (the same behavior as the previous FE paging).
  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(1, searchText)
    }, 400)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, showArchived])

  // VI: Ghi lịch sử vào panel bên phải: mở danh sách (mỗi lần vào trang) và từ khóa tìm kiếm đã áp dụng sau
  //     debounce (bỏ qua từ khóa rỗng/trùng lần trước; util tự khử sự kiện trùng trong 3 giây).
  // EN: Log activity into the right panel: opening the list (each entry) and applied search keywords after the
  //     debounce (empty/duplicate keywords skipped; the util dedupes identical events within 3 seconds).
  useEffect(() => {
    logProductActivity('view', t.openProductListLabel)
  }, [t.openProductListLabel])

  const lastLoggedSearchRef = useRef<string>('')

  useEffect(() => {
    const keyword = searchText.trim()

    if (keyword && keyword !== lastLoggedSearchRef.current) {
      lastLoggedSearchRef.current = keyword
      logProductActivity('search', searchForKeywordLabel(keyword))
    }
  }, [searchText, searchForKeywordLabel])

  // VI: Chuyển trang: trang đích có trong cache/prefetch thì hiển thị ngay; chưa có thì tải từ BE trong khi trang trước
  //     vẫn hiển thị mờ đi (keepPreviousData) — không cắt mảng đã tải như PaginationTXU cũ, cũng không chớp spinner toàn bảng.
  // EN: Page change: a cached/prefetched target renders instantly; otherwise it loads from the BE while the previous page
  //     stays visible dimmed (keepPreviousData) — no array slicing like the old PaginationTXU, and no full-table spinner flash.
  const handlePageChange = (nextPage: number) => {
    loadData(nextPage, searchText)
  }

  const openDetail = (product: ProductType) => {
    logProductActivity('view', t.openProductActivity(product.name ?? `#${product.id}`), `#${product.id}`)
    router.push(`${pathname}/${product.id}`)
  }

  // VI: t.delete sản phẩm = archive qua POST /api/config/products/{id}/archive (ERP không xóa cứng, giống Odoo).
  // EN: "Deleting" an product = archive via POST /api/config/products/{id}/archive (the ERP never hard-deletes, like Odoo).
  async function handleDelete() {
    if (!productToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/api/config/products/${productToDelete.id}/archive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = productToDelete.name ?? `#${productToDelete.id}`

      setProductToDelete(null)

      // VI: Xóa xong làm mất hiệu lực toàn bộ cache trang để không hiển thị lại dữ liệu trước khi xóa từ cache/prefetch.
      // EN: Invalidate the whole page cache after deletion so pre-delete data is never shown again from cache/prefetch.

      serverPageCache.invalidate()

      // VI: Tải lại trang hiện tại (bỏ qua cache); nếu trang này vừa trống (xóa dòng cuối của trang cuối), loadData tự lùi về trang hợp lệ cuối cùng.
      // EN: Reload the current page (bypassing cache); if it just emptied (deleted the last row of the last page), loadData falls back to the last valid page.
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.productDeletedMessage(deletedName))
      logProductActivity('archive', t.archiveProductLabel(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteProductFailed)
      setProductToDelete(null)
    } finally {
      setDeleting(false)
    }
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

        // VI: Card bỏ viền/bo góc/bóng riêng — khung ngoài thống nhất (bóng/viền theo skin theme cha + bo góc 2px,
        //     qua rule .txu-history-split trong globals.css) nằm ở wrapper bọc Card cùng panel lịch sử để hai bên
        //     nhìn như một khối, chỉ chia bằng đường đứt ở giữa.
        // EN: The Card drops its own border/radius/shadow — the unified outer frame (parent-skin shadow/border +
        //     2px radius, via the .txu-history-split rules in globals.css) lives on the wrapper around Card +
        //     history panel so both sides read as one block split by a dashed line.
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
        //     theo yêu cầu áp dụng cỡ chữ mới cho trang Sản phẩm/Danh mục và các trang con) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) —
        //     thanh cuộn nằm trong vùng bảng bên dưới, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem — raised one step from the 0.8rem
        //     page standard as the new size rolls out to the Product/Category pages and their sub-pages) like
        //     the report pages. Fixed-height page like the report pages (the Card skeleton of the correctly
        //     displaying report pages) — the scrollbar lives in the table area below; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.product}</Typography>
        </Box>
        {/* VI: Nút bật/tắt panel lịch sử bên phải đặt ở góc phải trên cùng, cùng hàng tiêu đề (mở lại panel sau khi đóng hẳn). */}
        {/* EN: History-panel toggle at the top-right, on the title row (reopens the panel after it was fully closed). */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* VI: Cụm nút Tải lại + Tạo mới sản phẩm đặt ở hàng tiêu đề, ngay bên TRÁI nút đóng/mở panel lịch sử (ngăn cách bằng dấu ngắt dọc; thay
              vì Tạo mới ở header tách xa phía trên), cùng định dạng nút Lưu của trang chi tiết nhưng thu nhỏ một
              bậc: IconButton viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở tooltip + aria-label;
              Tải lại bọc span và hiện spinner 20px lúc đang tải.
              EN: Reload + Create-product buttons grouped side by side on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider; instead of Create alone in the header above), both in the detail Save button's
              formatting stepped one size down: bordered divider IconButton, 32x32 box (size small, 20px icon) —
              full labels in tooltip + aria-label; Reload is span-wrapped with a 20px spinner while loading. */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Tooltip title={t.reload}>
              <span>
                <IconButton
                  size='small'
                  onClick={() => loadData(pagination.page, searchText, { forceRefresh: true })}
                  disabled={loading}
                  aria-label={t.reload}
                  sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
                >
                  {loading ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-refresh' />}
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title={t.createProduct}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createProduct}
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                <i className='tabler-plus' />
              </IconButton>
            </Tooltip>
          </Box>

          {/* VI: Dấu ngắt dọc giữa cụm nút hành động và nút đóng/mở panel lịch sử. */}
          {/* EN: Vertical divider separating the action buttons from the history-panel toggle. */}
          <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
          <ProductHistoryToggleButton />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước công tắc hiển thị đã lưu trữ.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the archived-display switch. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByProductPh}
          placeholder='VD: Laptop, RAM…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControlLabel
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' }}}
          control={
            <Switch
              checked={showArchived}
              onChange={event => {
                setShowArchived(event.target.checked)
                logProductActivity(
                  'filter',
                  event.target.checked ? t.showArchivedProductsLabel : t.hideArchivedProductsLabel
                )
              }}
              size='small'
            />
          }
          label={t.showArchivedProduct}
        />
      </Box>

      {error && (
        <Alert severity='error' sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {notice && (
        <Alert severity='success' sx={{ mb: 3 }} onClose={() => setNotice('')}>
          {notice}
        </Alert>
      )}

      {/* VI: Chỉ hiện spinner toàn bảng khi chưa có dữ liệu nào (lần tải đầu); các lần tải trang/filter sau giữ bảng cũ hiển thị
          (keepPreviousData) — bảng mờ đi và thanh phân trang bị khóa trong lúc chờ trang mới, tránh chớp màn hình khi chuyển trang.
          EN: Show the full-table spinner only when there is no data yet (first load); later page/filter loads keep the previous
          table visible (keepPreviousData) — the table dims and pagination locks while the new page loads, avoiding flicker on page changes. */}
      {loading && products.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ height: 4, mb: 2 }}>{loading && <LinearProgress sx={{ height: 4 }} />}</Box>
          <TableContainer
            sx={{
              flex: 1,
              minHeight: 0,
              minWidth: 0,

              // VI: Vùng bảng cuộn bên trong trang cố định (thanh cuộn không xuất hiện ở trang lớn);
              //     minWidth: 0 để vùng bảng co theo khung và cuộn ngang nội bộ thay vì tràn/bị cắt ở mép phải.
              // EN: The table area scrolls inside the fixed-height page (no scrollbar on the outer page);
              //     minWidth: 0 lets the table area shrink to the frame and scroll horizontally internally instead of overflowing/getting clipped at the right edge.
              overflowY: 'auto',
              overflowX: 'auto',

              // VI: Trong lúc tải trang mới, bảng của trang trước mờ đi và không nhận click (tránh mở nhầm dòng cũ) cho tới khi trang mới về.
              // EN: While the new page loads, the previous page's table dims and ignores clicks (no opening stale rows) until the new page arrives.
              opacity: loading ? 0.55 : 1,
              transition: 'opacity 0.15s ease-in-out',
              pointerEvents: loading ? 'none' : 'auto'
            }}
          >
            <Table
              size='small'
              sx={theme => ({
                // VI: Định dạng cột/dòng như bảng Bút toán: gạch trên cùng solid divider, nét chấm dọc alpha 0.08 giữa
                //     các cột (nhạt hơn đường kẻ dòng); không chấm ở ranh giới trước cột nút "Chọn cột hiển thị" ở cuối bảng.
                // EN: Column/row format like the journal tables: solid divider top rule, alpha-0.08 dotted vertical
                //     separators between columns (lighter than the row lines); no dot at the boundary before the
                //     trailing "Choose displayed columns" button column.
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTableCell-root:not(:last-of-type):not(:nth-last-of-type(2))': {
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                },

                // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem — cùng đợt tăng cỡ chữ 0.8rem → 0.85rem cho nhóm
                //     trang Sản phẩm/Danh mục) và màu chữ đậm nhất (đen theme sáng, trắng theme tối) như các trang báo cáo.
                // EN: Table cells use the Odoo font (system-sans, 0.85rem — same 0.8rem → 0.85rem raise rolled out
                //     to the Product/Category page group) and strongest text color (black in light theme, white in
                //     dark) like the report pages.
                '& .MuiTableCell-root': {
                  fontSize: '0.85rem',
                  fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
                  color: theme.palette.mode === 'light' ? '#000000' : '#ffffff'
                }
              })}
            >
              <TableHead>
                <TableRow>
                  <TableCell align='center' sx={{ width: 52 }}>STT</TableCell>
                  {isColumnVisible('name') && <TableCell>{t.productName}</TableCell>}
                  {isColumnVisible('internalCode') && <TableCell>{t.internalReference}</TableCell>}
                  {isColumnVisible('productType') && <TableCell>{t.productType}</TableCell>}
                  {isColumnVisible('category') && <TableCell>{t.category}</TableCell>}
                  {isColumnVisible('salePrice') && <TableCell align='right'>{t.salePrice}</TableCell>}
                  {isColumnVisible('costPrice') && <TableCell align='right'>{t.costPrice}</TableCell>}
                  {isColumnVisible('status') && <TableCell align='center'>{t.status}</TableCell>}
                  <TableCell align='center'>{t.actions}</TableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'name', label: t.productName },
                      { key: 'internalCode', label: t.internalReference },
                      { key: 'productType', label: t.productType },
                      { key: 'category', label: t.category },
                      { key: 'salePrice', label: t.salePrice },
                      { key: 'costPrice', label: t.costPrice },
                      { key: 'status', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {/* VI: Cột đầu là STT (số thứ tự trong danh sách đã lọc), KHÔNG hiện id thật của sản phẩm;
                    id thật chỉ dùng cho các thao tác xử lý bên dưới (key của dòng, mở chi tiết, xóa/lưu trữ).
                    products chỉ chứa một trang tải từ BE nên STT = offset của trang hiện tại + vị trí trong trang + 1
                    (pagination.rowNumber) — liên tục đúng qua các trang dù tổng số bản ghi lớn tới đâu.
                    EN: The first column is STT (row number within the filtered list), NOT the product's real id;
                    the real id is used only by the handlers below (row key, open detail, delete/archive).
                    products holds only one BE-loaded page, so STT = current page offset + in-page index + 1
                    (pagination.rowNumber) — continuous and correct across pages however large the total gets. */}
                {products.map((product, productIndex) => (
                  <TableRow
                    key={product.id}
                    hover
                    onClick={() => openDetail(product)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(productIndex)}</TableCell>
                    {isColumnVisible('name') && (
                      <TableCell sx={{ fontWeight: 500 }}>{product.name ?? '—'}</TableCell>
                    )}
                    {isColumnVisible('internalCode') && (
                      <TableCell>{product.default_code ?? '—'}</TableCell>
                    )}
                    {isColumnVisible('productType') && (
                      <TableCell>{productTypeLabel(locale, product.type)}</TableCell>
                    )}
                    {isColumnVisible('category') && (
                      <TableCell>
                        {product.categ_id != null
                          ? (categoryNames[product.categ_id] ?? t.productCategoryRefLabel(product.categ_id))
                          : '—'}
                      </TableCell>
                    )}
                    {isColumnVisible('salePrice') && (
                      <TableCell align='right'>{formatMoney(product.list_price)}</TableCell>
                    )}
                    {isColumnVisible('costPrice') && (
                      <TableCell align='right'>{formatMoney(product.standard_price)}</TableCell>
                    )}
                    {isColumnVisible('status') && (
                      <TableCell>
                        {/* VI: Cột Trạng thái dùng wordmark dùng chung ListStatusWordmark (cùng định dạng danh sách Bút toán) hiện NGUYÊN boolean active API trả (true/false), không map nhãn.
                            EN: Status uses the shared ListStatusWordmark (same format as the journal list), showing the RAW active boolean from the API (true/false) with no label mapping. */}
                        <ListStatusWordmark value={product.active} ariaLabelPrefix={t.productStatusLabel} />
                      </TableCell>
                    )}
                    <TableCell align='center' onClick={event => event.stopPropagation()}>
                      <Tooltip title={t.archiveDeleteProductTitle}>
                        <IconButton
                          color='error'
                          size='small'
                          aria-label={t.deleteProductLabel(product.name ?? product.id)}
                          onClick={() => setProductToDelete(product)}
                        >
                          <i className='tabler-trash' />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                    <TableCell />
                  </TableRow>
                ))}
                {products.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noProductsMatchSearch}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {pagination.totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', mt: 4 }}>
              <ServerPagination
                page={pagination.page}
                totalItems={pagination.totalItems}
                pageSize={PAGE_SIZE}
                onPageChange={handlePageChange}
                disabled={loading}
              />
            </Box>
          )}
        </>
      )}

      <Dialog open={productToDelete !== null} onClose={() => !deleting && setProductToDelete(null)}>
        <DialogTitle>{t.deleteProductTitle}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteProductPrefix}{' '}
            <strong>
              {productToDelete?.name ?? (productToDelete ? `#${productToDelete.id}` : '')}
              {productToDelete?.default_code ? ` (${productToDelete.default_code})` : ''}
            </strong>
            ?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.archiveProductNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setProductToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteProductTitle}
          </Button>
        </DialogActions>
      </Dialog>
      </Card>
      <ProductHistoryPanel />
    </Box>
  )
}

export default SanPhamList
