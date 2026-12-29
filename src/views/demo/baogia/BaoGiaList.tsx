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
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import LinearProgress from '@mui/material/LinearProgress'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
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
import { format, isValid, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { buildServerPageCacheKey, getServerTotalPages } from '@/utils/serverPagination'
import type { ServerPageCacheEntryType } from '@/utils/serverPagination'
import { useUiText } from '@/hooks/useUiText'

// Hook Imports
import { useServerPagination } from '@/hooks/useServerPagination'
import { useServerPageCache } from '@/hooks/useServerPageCache'

// Component Imports
import ServerPagination from '@/components/erp/ServerPagination'
import ListStatusWordmark from '@/components/erp/ListStatusWordmark'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// VI: Số báo giá trên mỗi trang (20/trang như các trang hệ thống); đồng thời là limit gửi BE cho mỗi lần gọi
//     nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Quotations per page (20/page like the system pages); also the per-call limit sent to the BE, so each
//     fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Một dòng danh sách báo giá/đơn bán (GET /acc/sale-orders/search) — mirror các cột list view sale.order
//     của Odoo: số báo giá, ngày đặt hàng, ngày hết hiệu lực, khách hàng, tổng tiền, trạng thái (BE còn trả
//     kèm dòng hàng + trạng thái hoá đơn/giao hàng cho trang chi tiết; danh sách chỉ dùng các trường dưới).
// EN: One quotation/sale-order list row (GET /acc/sale-orders/search) — mirrors the sale.order list columns
//     of Odoo: number, order date, validity date, customer, total, state (the BE also returns lines and
//     invoice/delivery statuses for the detail page; the list uses only the fields below).
type SaleOrderSummaryType = {
  id: number
  name?: string | null
  state?: string | null
  invoiceStatus?: string | null
  deliveryStatus?: string | null
  partnerId?: number | null
  partnerName?: string | null
  dateOrder?: string | null
  validityDate?: string | null
  amountTotal?: number | string | null
}

// VI: Cột Trạng thái ở danh sách dùng wordmark dùng chung ListStatusWordmark (định dạng 1 khối bo góc 3px,
//     cao 21px + padding dưới 1px, đệm ngang 7px — cùng định dạng cột Trạng thái danh sách Bút toán) hiện
//     NGUYÊN giá trị state API trả về, không map nhãn/chuẩn hoá/fallback. Wordmark 4 đoạn ở trang chi tiết
//     giữ nguyên như cũ.
// EN: The list's Status column uses the shared ListStatusWordmark (single-block format: 3px corners, 21px tall
//     + '1px' bottom padding, 7px horizontal padding — the same format as the journal list's Status column),
//     displaying the RAW state value returned by the API with no label mapping/case normalisation/fallback.
//     The detail page's 4-segment wordmark stays as before.

// VI: Định dạng ngày ISO của BE sang dd/mm/yyyy của Việt Nam (BE trả dateOrder dạng datetime ISO,
//     validityDate dạng date thuần).
// EN: Formats the BE ISO date to Vietnamese dd/mm/yyyy (the BE returns dateOrder as an ISO datetime,
//     validityDate as a plain date).
const formatDate = (value?: string | null) => {
  if (!value) return '—'

  const parts = value.slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : value
}

// VI: Định dạng số tiền vi-VN không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats money in vi-VN without trailing decimals (the BE returns BigDecimal as numbers).
const formatMoney = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount) ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount) : '—'
}

// VI: Danh sách báo giá/đơn bán từ ERP Java (GET /acc/sale-orders/search) theo sườn phân trang
//     server-driven dùng chung như các trang hệ thống (useServerPagination + cache trang + prefetch):
//     mỗi lần gọi chỉ tải một trang, chuyển trang luôn tải lại từ BE.
// EN: Quotation/sale-order list from the Java ERP (GET /acc/sale-orders/search) on the shared
//     server-driven pagination skeleton like the system pages (useServerPagination + page cache +
//     prefetch): each fetch loads exactly one page, and page changes always refetch from the BE.
const BaoGiaList = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột chỉ ẩn hiển thị — dữ liệu state nguyên vẹn, không persist (không lưu lựa chọn).
  // EN: Column show/hide only hides display — state data stays intact, nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  // VI: Chỉ giữ các dòng của trang hiện tại tải từ BE (tối đa PAGE_SIZE bản ghi) — không giữ toàn bộ danh sách trong trình duyệt.
  // EN: Only the current page's rows loaded from the BE are kept (at most PAGE_SIZE records) — the full list never lives in the browser.
  const [orders, setOrders] = useState<SaleOrderSummaryType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)

  // VI: Cache các trang đã tải (tối đa 20 trang LRU, hết hạn theo TTL) để quay lại trang cũ/prefetch hiển thị ngay không gọi lại BE.
  // EN: Cache of loaded pages (at most 20 LRU pages, TTL expiry) so revisiting a page/prefetched page renders instantly without refetching.
  const serverPageCache = useServerPageCache<SaleOrderSummaryType>(20)

  // VI: Bộ đếm lần tải để bỏ qua kết quả của các lần gọi cũ về muộn (vd gõ tìm kiếm liên tục/đổi trang nhanh) không ghi đè trang mới hơn.
  // EN: Fetch sequence counter to discard late results from superseded calls (e.g. continuous typing/fast page changes) so they cannot overwrite newer pages.
  const quotationListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')
  const [orderToDelete, setOrderToDelete] = useState<SaleOrderSummaryType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Khóa cache của một trang báo giá theo toàn bộ bộ lọc hiện tại + pageSize + số trang.
  // EN: Cache key of a quotation page under the current filters + pageSize + page number.
  const quotationPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey([
      'saleOrders',
      keyword.trim(),
      stateFilter,
      dateFrom,
      dateTo,
      PAGE_SIZE,
      targetPage
    ])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): chỉ xin PAGE_SIZE bản ghi của
  //     trang đó (limit/offset/q/state/dateFrom/dateTo, sắp xếp id giảm dần như mặc định của BE) — BE trả totalCount sau lọc.
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): request only
  //     PAGE_SIZE records of that page (limit/offset/q/state/dateFrom/dateTo, BE-default id-descending sort) —
  //     the BE returns the filtered totalCount in the same call.
  const fetchSaleOrderPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<SaleOrderSummaryType>> => {
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String(Math.max(0, (targetPage - 1) * PAGE_SIZE))
    })

    if (keyword.trim()) query.set('q', keyword.trim())
    if (stateFilter) query.set('state', stateFilter)
    if (dateFrom) query.set('dateFrom', dateFrom)
    if (dateTo) query.set('dateTo', dateTo)

    const res = await fetch(`${erpUrl}/acc/sale-orders/search?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    if (!res.ok) {
      throw new Error(t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    const json = await res.json()

    // VI: ERP bọc response trong ApiResponse { success, message, data: PageResponse{items,totalCount,...} }
    // EN: ERP wraps responses in ApiResponse { success, message, data: PageResponse{items,totalCount,...} }
    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
    }

    const page = json?.data && !json?.items ? json.data : json
    const items = (page?.items ?? []) as SaleOrderSummaryType[]

    return { items, total: Number(page?.totalCount ?? page?.total ?? items.length) }
  }

  // VI: Tải trước (prefetch) các trang kề trong nền sau khi một trang đã hiển thị thành công, để lần chuyển trang kế tiếp
  //     vào/ra các trang này gần như tức thì; lỗi prefetch bị bỏ qua (không hiện lỗi, không spinner) và không ghi đè trang đang xem.
  // EN: Prefetch neighbouring pages in the background after a page renders successfully, so the next move to/from them is near-instant;
  //     prefetch failures are ignored (no error, no spinner) and never overwrite the page being viewed.
  const prefetchSaleOrderPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = quotationPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchSaleOrderPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++quotationListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = quotationPageCacheKey(requestedPage, keyword)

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

        setOrders(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchSaleOrderPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      // VI: runOnce khử trùng lặp: nếu trang này đang được prefetch dở thì dùng chung request đó thay vì gọi BE lần hai.
      // EN: runOnce deduplicates: if this page is mid-prefetch, share that request instead of calling the BE again.
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchSaleOrderPage(requestedPage, keyword),
        options.forceRefresh
      )

      // VI: Bỏ qua kết quả của lần tải cũ đã bị thay thế bởi lần tải mới hơn trong lúc chờ mạng.
      // EN: Discard this result if a newer fetch has superseded it while waiting on the network.
      if (requestSeq !== quotationListRequestSeqRef.current) return

      // VI: Chốt trang hợp lệ theo total mới (vd trang vừa trống sau khi xóa dòng cuối): khác trang đã xin thì tải lại đúng trang đã chốt.
      // EN: Settle the valid page from the fresh total (e.g. the page just emptied by a deletion): if it differs from the requested page, refetch the settled page.
      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setOrders(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchSaleOrderPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== quotationListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setOrders([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === quotationListRequestSeqRef.current) {
        setLoading(false)
      }
    }
  }

  // VI: Debounce tìm kiếm/lọc 400ms; lần chạy đầu (mount) cũng tải dữ liệu qua effect này.
  //     Đổi từ khóa/bộ lọc đều quay về trang 1 rồi tải trang đó từ BE.
  // EN: 400ms search/filter debounce; the first run (mount) also loads through this effect.
  //     Keyword/filter changes reset to page 1 and fetch that page from the BE.
  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(1, searchText)
    }, 400)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, stateFilter, dateFrom, dateTo])

  // VI: Chuyển trang: trang đích có trong cache/prefetch thì hiển thị ngay; chưa có thì tải từ BE trong khi trang trước
  //     vẫn hiển thị mờ đi (keepPreviousData) — không cắt mảng đã tải như PaginationTXU cũ, cũng không chớp spinner toàn bảng.
  // EN: Page change: a cached/prefetched target renders instantly; otherwise it loads from the BE while the previous page
  //     stays visible dimmed (keepPreviousData) — no array slicing like the old PaginationTXU, and no full-table spinner flash.
  const handlePageChange = (nextPage: number) => {
    loadData(nextPage, searchText)
  }

  const openDetail = (id: number) => {
    router.push(`${pathname}/${id}`)
  }

  // VI: Xóa báo giá chỉ áp cho báo giá NHÁP hoặc ĐÃ HỦY (mirror sale.order.unlink
  //     _unlink_except_draft_or_cancel của Odoo): DELETE /acc/sale-orders/{id}.
  // EN: Deleting applies only to DRAFT or CANCELLED quotations (mirrors Odoo sale.order.unlink
  //     _unlink_except_draft_or_cancel): DELETE /acc/sale-orders/{id}.
  async function handleDelete() {
    if (!orderToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/acc/sale-orders/${orderToDelete.id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = orderToDelete.name ?? `#${orderToDelete.id}`

      setOrderToDelete(null)

      // VI: Xóa xong làm mất hiệu lực toàn bộ cache trang để không hiển thị lại dữ liệu trước khi xóa từ cache/prefetch.
      // EN: Invalidate the whole page cache after deletion so pre-delete data is never shown again from cache/prefetch.
      serverPageCache.invalidate()

      // VI: Tải lại trang hiện tại (bỏ qua cache); nếu trang này vừa trống (xóa dòng cuối của trang cuối), loadData tự lùi về trang hợp lệ cuối cùng.
      // EN: Reload the current page (bypassing cache); if it just emptied (deleted the last row of the last page), loadData falls back to the last valid page.
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.quotationDeletedSuccess(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteQuotationFailed)
      setOrderToDelete(null)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 4,

        // VI: Bo góc 2px — để chuỗi '2px' vì số nguyên trong MUI bị nhân với shape.borderRadius (4) thành 16px.
        // EN: 2px corner radius — use the string '2px' because numeric MUI radius is multiplied by shape.borderRadius (4) into 16px.
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0,

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem) như các trang hệ thống mới.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — thanh cuộn nằm trong vùng bảng bên dưới, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the newer system pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the scrollbar lives in the table area below; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.quotation}</Typography>
        </Box>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* VI: Cụm nút Tải lại + Tạo mới đặt ở hàng tiêu đề, ngay bên TRÁI nút đóng/mở panel lịch sử (ngăn cách bằng dấu ngắt dọc) (như các trang
              danh sách hệ thống): IconButton viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở
              tooltip + aria-label; Tải lại bọc span và hiện spinner 20px lúc đang tải.
              EN: Reload + Create buttons grouped side by side on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider) (like the system list pages): bordered divider IconButton, 32x32 box (size small, 20px
              icon) — full labels in tooltip + aria-label; Reload is span-wrapped with a 20px spinner while loading. */}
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
            <Tooltip title={t.createQuotation}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createQuotation}
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                <i className='tabler-plus' />
              </IconButton>
            </Tooltip>
          </Box>

          {/* VI: Dấu ngắt dọc giữa cụm nút hành động và nút đóng/mở panel lịch sử. */}
          {/* EN: Vertical divider separating the action buttons from the history-panel toggle. */}
          <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
          <UserHistoryToggleButton />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước các bộ lọc trạng thái/ngày. BE khớp q trên số
            chứng từ hoặc tên khách hàng.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the state/date filters.
            The BE matches q against the order number or customer name. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByQuotationPh}
          placeholder='VD: S00001…, Vo Van Tung…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.status}</InputLabel>
          <Select label={t.status} value={stateFilter} onChange={event => setStateFilter(event.target.value)}>
            <MenuItem value=''>{t.all}</MenuItem>
            <MenuItem value='draft'>{t.draftQuotation}</MenuItem>
            <MenuItem value='sent'>{t.quotationSent}</MenuItem>
            <MenuItem value='sale'>{t.salesOrder}</MenuItem>
            <MenuItem value='done'>{t.completed}</MenuItem>
            <MenuItem value='cancel'>{t.cancelled}</MenuItem>
          </Select>
        </FormControl>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label={t.fromDate}
          format='yyyy-MM-dd'
          value={dateFrom ? parseISO(dateFrom) : null}
          onChange={value => {
            setDateFrom(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
        />
        <DatePicker
          label={t.toDate}
          format='yyyy-MM-dd'
          value={dateTo ? parseISO(dateTo) : null}
          onChange={value => {
            setDateTo(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
        />
        </LocalizationProvider>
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
      {loading && orders.length === 0 ? (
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

                // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem) và màu chữ đậm nhất (đen theme sáng, trắng theme tối) như các trang hệ thống mới.
                // EN: Table cells use the Odoo font (system-sans, 0.85rem) and strongest text color (black in light theme, white in dark) like the newer system pages.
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
                  {isColumnVisible('number') && <TableCell>{t.quotationNumber}</TableCell>}
                  {isColumnVisible('dateOrder') && <TableCell>{t.orderDate}</TableCell>}
                  {isColumnVisible('partner') && <TableCell>{t.customer}</TableCell>}
                  {isColumnVisible('validityDate') && <TableCell>{t.validUntil}</TableCell>}
                  {isColumnVisible('amountTotal') && <TableCell align='right'>{t.totalAmount}</TableCell>}
                  {isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                  <TableCell align='center'>{t.actions}</TableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'number', label: t.quotationNumber },
                      { key: 'dateOrder', label: t.orderDate },
                      { key: 'partner', label: t.customer },
                      { key: 'validityDate', label: t.validUntil },
                      { key: 'amountTotal', label: t.totalAmount },
                      { key: 'state', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {/* VI: Cột đầu là STT (số thứ tự trong danh sách đã lọc), KHÔNG hiện id thật của báo giá;
                    id thật chỉ dùng cho các thao tác xử lý bên dưới (key của dòng, mở chi tiết, xóa báo giá).
                    orders chỉ chứa một trang tải từ BE nên STT = offset của trang hiện tại + vị trí trong trang + 1
                    (pagination.rowNumber) — liên tục đúng qua các trang dù tổng số bản ghi lớn tới đâu.
                    EN: The first column is STT (row number within the filtered list), NOT the quotation's real id;
                    the real id is used only by the handlers below (row key, open detail, quotation deletion).
                    orders holds only one BE-loaded page, so STT = current page offset + in-page index + 1
                    (pagination.rowNumber) — continuous and correct across pages however large the total gets. */}
                {orders.map((order, orderIndex) => {
                  const normalizedState = (order.state ?? '').toLowerCase()

                  return (
                    <TableRow key={order.id} hover onClick={() => openDetail(order.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(orderIndex)}</TableCell>
                      {isColumnVisible('number') && (
                        <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{order.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('dateOrder') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(order.dateOrder)}</TableCell>
                      )}
                      {isColumnVisible('partner') && <TableCell>{order.partnerName ?? '—'}</TableCell>}
                      {isColumnVisible('validityDate') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(order.validityDate)}</TableCell>
                      )}
                      {isColumnVisible('amountTotal') && (
                        <TableCell align='right' sx={{ fontWeight: 500 }}>
                          {formatMoney(order.amountTotal)}
                        </TableCell>
                      )}
                      {/* VI: Cột Trạng thái dạng wordmark một khối (chỉ hiển thị trạng thái hiện tại) thay chip dạng nút.
                          EN: The Status column is the single-block wordmark (current state only) instead of a button-like chip. */}
                      {isColumnVisible('state') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          <ListStatusWordmark value={order.state} ariaLabelPrefix={t.quotationStatusAria} />
                        </TableCell>
                      )}
                      <TableCell align='center' onClick={event => event.stopPropagation()}>
                        {/* VI: Chỉ báo giá NHÁP hoặc ĐÃ HỦY mới xóa được ở danh sách (mirror sale.order.unlink của
                            Odoo) — các trạng thái khác không hiện nút xóa.
                            EN: Only DRAFT or CANCELLED quotations can be deleted from the list (mirrors Odoo
                            sale.order.unlink) — other states show no delete button. */}
                        {(normalizedState === 'draft' || normalizedState === 'cancel') && (
                          <Tooltip title={t.deleteQuotation}>
                            <IconButton
                              color='error'
                              size='small'
                              aria-label={t.deleteQuotationNamed(order.name ?? order.id)}
                              onClick={() => setOrderToDelete(order)}
                            >
                              <i className='tabler-trash' />
                            </IconButton>
                          </Tooltip>
                        )}
                      </TableCell>
                      <TableCell />
                    </TableRow>
                  )
                })}
                {orders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noQuotationMatchingFilter}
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

      <Dialog open={orderToDelete !== null} onClose={() => !deleting && setOrderToDelete(null)}>
        <DialogTitle>{t.deleteQuotation}</DialogTitle>
        <DialogContent>
          <Typography>{t.confirmDeleteQuotationFrag}<strong>{orderToDelete?.name ?? (orderToDelete ? `#${orderToDelete.id}` : '')}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.quotationDeleteDraftCancelledOnlyNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setOrderToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteQuotation}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default BaoGiaList
