'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CircularProgress from '@mui/material/CircularProgress'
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

// VI: Số hoá đơn trên mỗi trang (20/trang như các trang hệ thống); đồng thời là limit gửi BE cho mỗi lần gọi
//     nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Invoices per page (20/page like the system pages); also the per-call limit sent to the BE, so each
//     fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Phía hoá đơn của trang danh sách: bán (out_invoice, INV) hay mua (in_invoice, BILL) — hai trang riêng
//     trong menu Kế toán dùng chung sườn này, chỉ khác loại chứng từ lọc ở BE và nhãn đối tác/còn nợ.
// EN: The invoice side of the list page: sales (out_invoice, INV) or purchases (in_invoice, BILL) — the two
//     separate Accounting-menu pages share this skeleton, differing only in the BE move-type filter and the
//     partner/residual labels.
export type HoaDonKind = 'customer' | 'vendor'

const getHoaDonKindConfig = (
  t: ReturnType<typeof useUiText>
): Record<
  HoaDonKind,
  { moveType: string; listTitle: string; partnerLabel: string; residualLabel: string; invoiceLabel: string }
> => ({
  customer: {
    moveType: 'out_invoice',
    listTitle: t.customerInvoice,
    partnerLabel: t.customer,
    residualLabel: t.stillToReceiveLabel,
    invoiceLabel: t.salesInvoiceFragment
  },
  vendor: {
    moveType: 'in_invoice',
    listTitle: t.vendorInvoice,
    partnerLabel: t.vendor,
    residualLabel: t.stillToPayLabel,
    invoiceLabel: t.purchaseInvoiceFragment
  }
})

// VI: Một dòng danh sách hoá đơn (GET /acc/journal-entries lọc theo moveType) — mirror các cột list view
//     customer-invoices/vendor-bills của Odoo: số hoá đơn, đối tác, ngày, tổng tiền, còn nợ, thanh toán, trạng thái.
// EN: One invoice list row (GET /acc/journal-entries filtered by moveType) — mirrors the Odoo
//     customer-invoices/vendor-bills list columns: number, partner, date, total, residual, payment state, state.
type HoaDonSummaryType = {
  id: number
  name?: string | null
  date?: string | null
  partnerName?: string | null
  ref?: string | null
  state?: string | null
  moveType?: string | null
  amountTotal?: number | string | null
  paymentState?: string | null
  amountResidual?: number | string | null
}

// VI: Nhãn trạng thái thanh toán của hoá đơn (payment_state của Odoo, chuẩn hoá hoa/thường vì BE trả lẫn
//     enum name/value tuỳ đường đọc — cùng quy tắc với dải băng ở chi tiết INV/BILL).
// EN: Invoice payment-state labels (Odoo payment_state, case-normalised because BE surfaces mix enum
//     names/values per read path — same rule as the INV/BILL detail ribbon).
const hoaDonPaymentStateLabel = (t: ReturnType<typeof useUiText>, value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'not_paid':
      return t.unpaid
    case 'in_payment':
      return t.payingLabel
    case 'partial':
      return t.partiallyPaidLabel
    case 'paid':
      return t.paid
    case 'reversed':
      return t.reversedLabel
    default:
      return value ?? '—'
  }
}

// VI: Cột Trạng thái ở danh sách dùng wordmark dùng chung ListStatusWordmark (định dạng 1 khối bo góc 3px,
//     cao 21px + padding dưới 1px, đệm ngang 7px — cùng định dạng cột Trạng thái danh sách Bút toán) hiện
//     NGUYÊN giá trị state API trả về, không map nhãn/chuẩn hoá/fallback. Cột Thanh toán (paymentState) bên
//     cạnh giữ nguyên hoaDonPaymentStateLabel như cũ — thay đổi này chỉ áp cho cột Trạng thái.
// EN: The list's Status column uses the shared ListStatusWordmark (single-block format: 3px corners, 21px tall
//     + '1px' bottom padding, 7px horizontal padding — the same format as the journal list's Status column),
//     displaying the RAW state value returned by the API with no label mapping/case normalisation/fallback.
//     The neighbouring Payment column (paymentState) keeps hoaDonPaymentStateLabel as before — this change
//     applies only to the Status column.

// VI: Định dạng ngày ISO của BE sang dd/mm/yyyy của Việt Nam (BE trả date dạng date thuần).
// EN: Formats the BE ISO date to Vietnamese dd/mm/yyyy (the BE returns date as a plain date).
const formatDate = (value?: string | null) => {
  if (!value) return '—'

  const parts = String(value).slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : String(value)
}

// VI: Định dạng số tiền vi-VN không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats money in vi-VN without trailing decimals (the BE returns BigDecimal as numbers).
const formatMoney = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount) ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount) : '—'
}

// VI: Danh sách hoá đơn bán hàng hoặc mua hàng từ ERP Java (GET /acc/journal-entries lọc moveType) theo sườn
//     phân trang server-driven dùng chung như các trang hệ thống (useServerPagination + cache trang + prefetch):
//     mỗi lần gọi chỉ tải một trang, chuyển trang luôn tải lại từ BE. Hoá đơn thực chất là bút toán INV/BILL trên
//     cùng nguồn dữ liệu với trang Bút toán — trang này chỉ lọc sẵn một loại chứng từ để tiện theo dõi, chi tiết
//     mở đúng trang chi tiết bút toán của hoá đơn đó. Không có nút Tạo mới: hoá đơn sinh từ đơn bán/mua đã xác nhận
//     (luồng sửa hoá đơn nháp thuộc F-15 chưa xây dựng).
// EN: Customer- or vendor-invoice list from the Java ERP (GET /acc/journal-entries filtered by moveType) on the
//     shared server-driven pagination skeleton like the system pages (useServerPagination + page cache +
//     prefetch): each fetch loads exactly one page, and page changes always refetch from the BE. Invoices are in
//     substance INV/BILL journal entries on the same data source as the Journal page — this page merely pre-filters
//     one move type for tracking convenience, and its detail opens the exact journal detail of that invoice. There
//     is no Create button: invoices are born from confirmed sale/purchase orders (draft-invoice editing belongs to
//     the not-yet-built F-15).
const HoaDonList = ({ kind }: { kind: HoaDonKind }) => {
  const t = useUiText()
  const config = getHoaDonKindConfig(t)[kind]
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột chỉ ẩn hiển thị — dữ liệu state nguyên vẹn, không persist (không lưu lựa chọn).
  // EN: Column show/hide only hides display — state data stays intact, nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  // VI: Chỉ giữ các dòng của trang hiện tại tải từ BE (tối đa PAGE_SIZE bản ghi) — không giữ toàn bộ danh sách trong trình duyệt.
  // EN: Only the current page's rows loaded from the BE are kept (at most PAGE_SIZE records) — the full list never lives in the browser.
  const [invoices, setInvoices] = useState<HoaDonSummaryType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)

  // VI: Cache các trang đã tải (tối đa 20 trang LRU, hết hạn theo TTL) để quay lại trang cũ/prefetch hiển thị ngay không gọi lại BE.
  // EN: Cache of loaded pages (at most 20 LRU pages, TTL expiry) so revisiting a page/prefetched page renders instantly without refetching.
  const serverPageCache = useServerPageCache<HoaDonSummaryType>(20)

  // VI: Bộ đếm lần tải để bỏ qua kết quả của các lần gọi cũ về muộn (vd gõ tìm kiếm liên tục/đổi trang nhanh) không ghi đè trang mới hơn.
  // EN: Fetch sequence counter to discard late results from superseded calls (e.g. continuous typing/fast page changes) so they cannot overwrite newer pages.
  const invoiceListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')

  // VI: Khóa cache của một trang hoá đơn theo loại chứng từ + toàn bộ bộ lọc hiện tại + pageSize + số trang.
  // EN: Cache key of an invoice page under the move type + current filters + pageSize + page number.
  const invoicePageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey([
      'invoices',
      config.moveType,
      keyword.trim(),
      stateFilter,
      dateFrom,
      dateTo,
      PAGE_SIZE,
      targetPage
    ])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): chỉ xin PAGE_SIZE bản ghi của
  //     trang đó (limit/offset/q/state/moveType/dateFrom/dateTo) — BE trả total sau lọc.
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): request only
  //     PAGE_SIZE records of that page (limit/offset/q/state/moveType/dateFrom/dateTo) — the BE returns the filtered total.
  const fetchInvoicePage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<HoaDonSummaryType>> => {
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String(Math.max(0, (targetPage - 1) * PAGE_SIZE)),
      moveType: config.moveType
    })

    if (keyword.trim()) query.set('q', keyword.trim())
    if (stateFilter) query.set('state', stateFilter)
    if (dateFrom) query.set('dateFrom', dateFrom)
    if (dateTo) query.set('dateTo', dateTo)

    const res = await fetch(`${erpUrl}/acc/journal-entries?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    if (!res.ok) {
      throw new Error(t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    const json = await res.json()

    // VI: ERP bọc response trong ApiResponse { success, message, data: {items,total,...} }
    // EN: ERP wraps responses in ApiResponse { success, message, data: {items,total,...} }
    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
    }

    const items = (json?.data?.items ?? []) as HoaDonSummaryType[]

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  // VI: Tải trước (prefetch) các trang kề trong nền sau khi một trang đã hiển thị thành công, để lần chuyển trang kế tiếp
  //     vào/ra các trang này gần như tức thì; lỗi prefetch bị bỏ qua (không hiện lỗi, không spinner) và không ghi đè trang đang xem.
  // EN: Prefetch neighbouring pages in the background after a page renders successfully, so the next move to/from them is near-instant;
  //     prefetch failures are ignored (no error, no spinner) and never overwrite the page being viewed.
  const prefetchInvoicePages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = invoicePageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchInvoicePage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++invoiceListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = invoicePageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')

    // VI: Trang đã có sẵn trong cache (vừa thăm qua hoặc được prefetch, còn trong TTL) thì hiển thị ngay, không gọi lại BE.
    //     Tải lại chủ động (nút Tải lại) truyền forceRefresh để bỏ qua cache và lấy dữ liệu tươi.
    // EN: A page already in cache (just visited or prefetched, within TTL) renders immediately without refetching.
    //     Explicit reloads (Reload button) pass forceRefresh to bypass the cache for fresh data.
    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setInvoices(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchInvoicePages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      // VI: runOnce khử trùng lặp: nếu trang này đang được prefetch dở thì dùng chung request đó thay vì gọi BE lần hai.
      // EN: runOnce deduplicates: if this page is mid-prefetch, share that request instead of calling the BE again.
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchInvoicePage(requestedPage, keyword),
        options.forceRefresh
      )

      // VI: Bỏ qua kết quả của lần tải cũ đã bị thay thế bởi lần tải mới hơn trong lúc chờ mạng.
      // EN: Discard this result if a newer fetch has superseded it while waiting on the network.
      if (requestSeq !== invoiceListRequestSeqRef.current) return

      // VI: Chốt trang hợp lệ theo total mới; khác trang đã xin thì tải lại đúng trang đã chốt.
      // EN: Settle the valid page from the fresh total; if it differs from the requested page, refetch the settled page.
      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setInvoices(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchInvoicePages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== invoiceListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setInvoices([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === invoiceListRequestSeqRef.current) {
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
  }, [searchText, stateFilter, dateFrom, dateTo, kind])

  // VI: Chuyển trang: trang đích có trong cache/prefetch thì hiển thị ngay; chưa có thì tải từ BE trong khi trang trước
  //     vẫn hiển thị mờ đi (keepPreviousData) — không cắt mảng đã tải, cũng không chớp spinner toàn bảng.
  // EN: Page change: a cached/prefetched target renders instantly; otherwise it loads from the BE while the previous page
  //     stays visible dimmed (keepPreviousData) — no array slicing, and no full-table spinner flash.
  const handlePageChange = (nextPage: number) => {
    loadData(nextPage, searchText)
  }

  const openDetail = (id: number) => {
    router.push(`${pathname}/${id}`)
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
        //     Trang cao cố định như các trang báo cáo — thanh cuộn nằm trong vùng bảng bên dưới, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the newer system pages.
        //     Fixed-height page like the report pages — the scrollbar lives in the table area below; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {config.listTitle}
          </Typography>
        </Box>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* VI: Nút Tải lại đặt ở hàng tiêu đề, ngay bên TRÁI nút đóng/mở panel lịch sử (ngăn cách bằng dấu ngắt dọc) (như các trang danh sách hệ thống):
              IconButton viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở tooltip + aria-label;
              hiện spinner 20px lúc đang tải. Hoá đơn không tạo tay từ trang này (sinh từ đơn đã xác nhận) nên không có nút Tạo mới.
              EN: The Reload button sits on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider) (like the system list pages):
              a bordered divider IconButton, 32x32 box (size small, 20px icon) — full label in tooltip + aria-label; shows a 20px
              spinner while loading. Invoices are not created by hand here (they are born from confirmed orders), so there is no Create button. */}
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
          </Box>

          {/* VI: Dấu ngắt dọc giữa cụm nút hành động và nút đóng/mở panel lịch sử. */}
          {/* EN: Vertical divider separating the action buttons from the history-panel toggle. */}
          <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
          <UserHistoryToggleButton />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước các bộ lọc trạng thái/ngày. BE khớp q trên số chứng từ/tham chiếu/đối tác/sổ.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the state/date filters. The BE matches q against number/ref/partner/journal. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByInvoiceNumberOrPartner(config.partnerLabel.toLowerCase())}
          placeholder={kind === 'customer' ? t.invoiceNumberExample : t.billNumberExample}
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.status}</InputLabel>
          <Select label={t.status} value={stateFilter} onChange={event => setStateFilter(event.target.value)}>
            <MenuItem value=''>{t.all}</MenuItem>
            <MenuItem value='draft'>{t.draft}</MenuItem>
            <MenuItem value='posted'>{t.posted}</MenuItem>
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

      {/* VI: Chỉ hiện spinner toàn bảng khi chưa có dữ liệu nào (lần tải đầu); các lần tải trang/filter sau giữ bảng cũ hiển thị
          (keepPreviousData) — bảng mờ đi và thanh phân trang bị khóa trong lúc chờ trang mới, tránh chớp màn hình khi chuyển trang.
          EN: Show the full-table spinner only when there is no data yet (first load); later page/filter loads keep the previous
          table visible (keepPreviousData) — the table dims and pagination locks while the new page loads, avoiding flicker on page changes. */}
      {loading && invoices.length === 0 ? (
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
                  {isColumnVisible('number') && <TableCell>{t.invoiceNumber}</TableCell>}
                  {isColumnVisible('date') && <TableCell>{t.invoiceDate}</TableCell>}
                  {isColumnVisible('partner') && <TableCell>{config.partnerLabel}</TableCell>}
                  {isColumnVisible('amountTotal') && <TableCell align='right'>{t.totalAmount}</TableCell>}
                  {isColumnVisible('amountResidual') && (
                    <TableCell align='right'>{config.residualLabel}</TableCell>
                  )}
                  {isColumnVisible('paymentState') && <TableCell>{t.payment}</TableCell>}
                  {isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'number', label: t.invoiceNumber },
                      { key: 'date', label: t.invoiceDate },
                      { key: 'partner', label: config.partnerLabel },
                      { key: 'amountTotal', label: t.totalAmount },
                      { key: 'amountResidual', label: config.residualLabel },
                      { key: 'paymentState', label: t.payment },
                      { key: 'state', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {/* VI: Cột đầu là STT (số thứ tự trong danh sách đã lọc), KHÔNG hiện id thật của hoá đơn;
                    id thật chỉ dùng cho các thao tác xử lý bên dưới (key của dòng, mở chi tiết).
                    invoices chỉ chứa một trang tải từ BE nên STT = offset của trang hiện tại + vị trí trong trang + 1
                    (pagination.rowNumber) — liên tục đúng qua các trang dù tổng số bản ghi lớn tới đâu.
                    EN: The first column is STT (row number within the filtered list), NOT the invoice's real id;
                    the real id is used only by the handlers below (row key, open detail).
                    invoices holds only one BE-loaded page, so STT = current page offset + in-page index + 1
                    (pagination.rowNumber) — continuous and correct across pages however large the total gets. */}
                {invoices.map((invoice, invoiceIndex) => (
                  <TableRow key={invoice.id} hover onClick={() => openDetail(invoice.id)} sx={{ cursor: 'pointer' }}>
                    <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(invoiceIndex)}</TableCell>
                    {isColumnVisible('number') && (
                      <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                        {invoice.name && invoice.name !== '/' ? invoice.name : t.draftDocumentLabel}
                      </TableCell>
                    )}
                    {isColumnVisible('date') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(invoice.date)}</TableCell>
                    )}
                    {isColumnVisible('partner') && <TableCell>{invoice.partnerName ?? '—'}</TableCell>}
                    {isColumnVisible('amountTotal') && (
                      <TableCell align='right' sx={{ fontWeight: 500 }}>
                        {formatMoney(invoice.amountTotal)}
                      </TableCell>
                    )}
                    {isColumnVisible('amountResidual') && (
                      <TableCell align='right'>{formatMoney(invoice.amountResidual)}</TableCell>
                    )}
                    {isColumnVisible('paymentState') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {hoaDonPaymentStateLabel(t, invoice.paymentState)}
                      </TableCell>
                    )}
                    {/* VI: Cột Trạng thái dạng wordmark một khối (chỉ hiển thị trạng thái hiện tại) thay chip dạng nút.
                        EN: The Status column is the single-block wordmark (current state only) instead of a button-like chip. */}
                    {isColumnVisible('state') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <ListStatusWordmark
                          value={invoice.state}
                          ariaLabelPrefix={t.invoiceStatusLabel(config.invoiceLabel)}
                        />
                      </TableCell>
                    )}
                    <TableCell />
                  </TableRow>
                ))}
                {invoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noMatchingInvoices(config.invoiceLabel)}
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
    </Card>
  )
}

export default HoaDonList
