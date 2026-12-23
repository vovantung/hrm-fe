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

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { buildServerPageCacheKey, getServerTotalPages } from '@/utils/serverPagination'
import type { ServerPageCacheEntryType } from '@/utils/serverPagination'

// Hook Imports
import { useServerPagination } from '@/hooks/useServerPagination'
import { useServerPageCache } from '@/hooks/useServerPageCache'

// Component Imports
import ServerPagination from '@/components/erp/ServerPagination'
import ListStatusWordmark from '@/components/erp/ListStatusWordmark'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'
import { formatDate, pickingKindConfig } from '@/views/demo/phieukho/pickingTypes'
import type { PickingDetailType, PickingKind } from '@/views/demo/phieukho/pickingTypes'

// VI: Số phiếu trên mỗi trang (20/trang như các trang hệ thống); đồng thời là limit gửi BE cho mỗi lần gọi
//     nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Pickings per page (20/page like the system pages); also the per-call limit sent to the BE, so each
//     fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Cột Trạng thái ở danh sách dùng wordmark dùng chung ListStatusWordmark (định dạng 1 khối bo góc 3px,
//     cao 21px + padding dưới 1px, đệm ngang 7px — cùng định dạng cột Trạng thái danh sách Bút toán) hiện
//     NGUYÊN giá trị state API trả về, không map nhãn/chuẩn hoá/fallback. Wordmark 5 đoạn ở trang chi tiết
//     (vẫn dùng pickingStateLabel) giữ nguyên như cũ.
// EN: The list's Status column uses the shared ListStatusWordmark (single-block format: 3px corners, 21px tall
//     + '1px' bottom padding, 7px horizontal padding — the same format as the journal list's Status column),
//     displaying the RAW state value returned by the API with no label mapping/case normalisation/fallback.
//     The detail page's 5-segment wordmark (still using pickingStateLabel) stays as before.

// VI: Danh sách phiếu nhập kho (incoming) hoặc giao hàng (outgoing) từ ERP Java
//     (GET /acc/stock-pickings/search?pickingType=...) theo sườn phân trang server-driven dùng chung
//     như các trang hệ thống (useServerPagination + cache trang + prefetch): mỗi lần gọi chỉ tải một
//     trang, chuyển trang luôn tải lại từ BE. Phiếu kho sinh tự động từ đơn mua/bán đã xác nhận nên
//     trang này không có nút Tạo mới/Xóa — chỉ xem, mở chi tiết để xác nhận/hủy/trả hàng.
// EN: Receipt (incoming) or delivery (outgoing) list from the Java ERP
//     (GET /acc/stock-pickings/search?pickingType=...) on the shared server-driven pagination skeleton
//     like the system pages (useServerPagination + page cache + prefetch): each fetch loads exactly one
//     page, and page changes always refetch from the BE. Pickings are born from confirmed orders, so this
//     page has no Create/Delete — view only, opening the detail to validate/cancel/return.
const PhieuKhoList = ({ kind }: { kind: PickingKind }) => {
  const config = pickingKindConfig[kind]
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột chỉ ẩn hiển thị — dữ liệu state nguyên vẹn, không persist (không lưu lựa chọn).
  // EN: Column show/hide only hides display — state data stays intact, nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  // VI: Chỉ giữ các dòng của trang hiện tại tải từ BE (tối đa PAGE_SIZE bản ghi) — không giữ toàn bộ danh sách trong trình duyệt.
  // EN: Only the current page's rows loaded from the BE are kept (at most PAGE_SIZE records) — the full list never lives in the browser.
  const [pickings, setPickings] = useState<PickingDetailType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)

  // VI: Cache các trang đã tải (tối đa 20 trang LRU, hết hạn theo TTL) để quay lại trang cũ/prefetch hiển thị ngay không gọi lại BE.
  // EN: Cache of loaded pages (at most 20 LRU pages, TTL expiry) so revisiting a page/prefetched page renders instantly without refetching.
  const serverPageCache = useServerPageCache<PickingDetailType>(20)

  // VI: Bộ đếm lần tải để bỏ qua kết quả của các lần gọi cũ về muộn (vd gõ tìm kiếm liên tục/đổi trang nhanh) không ghi đè trang mới hơn.
  // EN: Fetch sequence counter to discard late results from superseded calls (e.g. continuous typing/fast page changes) so they cannot overwrite newer pages.
  const pickingListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')

  // VI: Khóa cache của một trang phiếu theo loại phiếu + toàn bộ bộ lọc hiện tại + pageSize + số trang.
  // EN: Cache key of a picking page under the picking type + current filters + pageSize + page number.
  const pickingPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey([
      'stockPickings',
      kind,
      keyword.trim(),
      stateFilter,
      dateFrom,
      dateTo,
      PAGE_SIZE,
      targetPage
    ])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): chỉ xin PAGE_SIZE bản ghi của
  //     trang đó (limit/offset/q/state/pickingType/dateFrom/dateTo) — BE trả totalCount sau lọc.
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): request only
  //     PAGE_SIZE records of that page (limit/offset/q/state/pickingType/dateFrom/dateTo) — the BE returns the filtered totalCount.
  const fetchPickingPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<PickingDetailType>> => {
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String(Math.max(0, (targetPage - 1) * PAGE_SIZE)),
      pickingType: kind
    })

    if (keyword.trim()) query.set('q', keyword.trim())
    if (stateFilter) query.set('state', stateFilter)
    if (dateFrom) query.set('dateFrom', dateFrom)
    if (dateTo) query.set('dateTo', dateTo)

    const res = await fetch(`${erpUrl}/acc/stock-pickings/search?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    if (!res.ok) {
      throw new Error(`ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
    }

    const json = await res.json()

    // VI: ERP bọc response trong ApiResponse { success, message, data: PageResponse{items,totalCount,...} }
    // EN: ERP wraps responses in ApiResponse { success, message, data: PageResponse{items,totalCount,...} }
    if (json?.success === false) {
      throw new Error(json?.message || 'ERP API báo lỗi')
    }

    const page = json?.data && !json?.items ? json.data : json
    const items = (page?.items ?? []) as PickingDetailType[]

    return { items, total: Number(page?.totalCount ?? page?.total ?? items.length) }
  }

  // VI: Tải trước (prefetch) các trang kề trong nền sau khi một trang đã hiển thị thành công, để lần chuyển trang kế tiếp
  //     vào/ra các trang này gần như tức thì; lỗi prefetch bị bỏ qua (không hiện lỗi, không spinner) và không ghi đè trang đang xem.
  // EN: Prefetch neighbouring pages in the background after a page renders successfully, so the next move to/from them is near-instant;
  //     prefetch failures are ignored (no error, no spinner) and never overwrite the page being viewed.
  const prefetchPickingPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = pickingPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchPickingPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++pickingListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = pickingPageCacheKey(requestedPage, keyword)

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

        setPickings(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchPickingPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      // VI: runOnce khử trùng lặp: nếu trang này đang được prefetch dở thì dùng chung request đó thay vì gọi BE lần hai.
      // EN: runOnce deduplicates: if this page is mid-prefetch, share that request instead of calling the BE again.
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchPickingPage(requestedPage, keyword),
        options.forceRefresh
      )

      // VI: Bỏ qua kết quả của lần tải cũ đã bị thay thế bởi lần tải mới hơn trong lúc chờ mạng.
      // EN: Discard this result if a newer fetch has superseded it while waiting on the network.
      if (requestSeq !== pickingListRequestSeqRef.current) return

      // VI: Chốt trang hợp lệ theo total mới; khác trang đã xin thì tải lại đúng trang đã chốt.
      // EN: Settle the valid page from the fresh total; if it differs from the requested page, refetch the settled page.
      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setPickings(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchPickingPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== pickingListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? `${exception.message}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`
          : 'Không gọi được ERP API'
      )
      setPickings([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === pickingListRequestSeqRef.current) {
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

  // VI: Mở chi tiết đơn gốc (đơn mua với phiếu nhập, đơn bán với phiếu giao) bằng cách thay đoạn slug cuối URL
  //     hiện tại — giữ nguyên tiền tố ngôn ngữ; chặn lan truyền để click không mở nhầm chi tiết phiếu.
  // EN: Opens the origin order's detail (purchase order for receipts, sale order for deliveries) by swapping the
  //     trailing URL slug — the locale prefix is preserved; propagation is stopped so the picking detail does not open too.
  const openOriginOrder = (event: React.MouseEvent, row: PickingDetailType) => {
    event.stopPropagation()

    const orderId = kind === 'incoming' ? row.purchaseOrderId : row.saleOrderId

    if (orderId == null) return

    router.push(pathname.replace(new RegExp(`/${config.slug}$`), `/${config.originSlug}/${orderId}`))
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
        <UserHistoryToggleButton />
      </Box>

      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        {/* VI: Nút Tải lại đặt đầu thanh công cụ, ngay TRƯỚC ô tìm kiếm (như các trang danh sách hệ thống):
            IconButton viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở tooltip + aria-label;
            hiện spinner 20px lúc đang tải. Phiếu kho không tạo tay từ trang này (sinh từ đơn đã xác nhận) nên không có nút Tạo mới.
            EN: The Reload button sits at the start of the toolbar, right BEFORE the search box (like the system list pages):
            a bordered divider IconButton, 32x32 box (size small, 20px icon) — full label in tooltip + aria-label; shows a 20px
            spinner while loading. Pickings are not created by hand here (they are born from confirmed orders), so there is no Create button. */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Tooltip title='Tải lại'>
            <span>
              <IconButton
                size='small'
                onClick={() => loadData(pagination.page, searchText, { forceRefresh: true })}
                disabled={loading}
                aria-label='Tải lại'
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                {loading ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-refresh' />}
              </IconButton>
            </span>
          </Tooltip>
        </Box>
        {/* VI: Ô tìm kiếm đặt SAU nút Tải lại như các trang danh sách hệ thống — vẫn flexGrow chiếm phần giãn còn lại
            của thanh (tới maxWidth 480) trước các bộ lọc trạng thái/ngày. BE khớp q trên số phiếu hoặc tên đối tác.
            EN: The search box sits AFTER the Reload button as on the system list pages — it still flex-grows through the
            row's remaining space (up to maxWidth 480) ahead of the state/date filters. The BE matches q against the picking number or partner name. */}
        <TextField
          size='small'
          sx={{ minWidth: 320, flexGrow: 1, maxWidth: 480 }}
          label={`Tìm theo số phiếu hoặc ${config.partnerLabel.toLowerCase()}`}
          placeholder={kind === 'incoming' ? 'VD: WH/IN/00001…, công ty ABC…' : 'VD: WH/OUT/00001…, khách hàng XYZ…'}
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ minWidth: 180 }}>
          <InputLabel>Trạng thái</InputLabel>
          <Select label='Trạng thái' value={stateFilter} onChange={event => setStateFilter(event.target.value)}>
            <MenuItem value=''>Tất cả</MenuItem>
            <MenuItem value='draft'>Nháp</MenuItem>
            <MenuItem value='waiting'>Chờ xử lý</MenuItem>
            <MenuItem value='assigned'>Sẵn sàng</MenuItem>
            <MenuItem value='done'>Hoàn thành</MenuItem>
            <MenuItem value='cancel'>Đã hủy</MenuItem>
          </Select>
        </FormControl>
        <TextField
          size='small'
          type='date'
          label='Từ ngày dự kiến'
          sx={{ minWidth: 170 }}
          value={dateFrom}
          InputLabelProps={{ shrink: true }}
          onChange={event => setDateFrom(event.target.value)}
        />
        <TextField
          size='small'
          type='date'
          label='Đến ngày dự kiến'
          sx={{ minWidth: 170 }}
          value={dateTo}
          InputLabelProps={{ shrink: true }}
          onChange={event => setDateTo(event.target.value)}
        />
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
      {loading && pickings.length === 0 ? (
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
                  {isColumnVisible('number') && <TableCell>Số phiếu</TableCell>}
                  {isColumnVisible('partner') && <TableCell>{config.partnerLabel}</TableCell>}
                  {isColumnVisible('scheduledDate') && <TableCell>Ngày dự kiến</TableCell>}
                  {isColumnVisible('doneDate') && <TableCell>Ngày hoàn thành</TableCell>}
                  {isColumnVisible('origin') && <TableCell>{config.originLabel}</TableCell>}
                  {isColumnVisible('state') && <TableCell align='center'>Trạng thái</TableCell>}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'number', label: 'Số phiếu' },
                      { key: 'partner', label: config.partnerLabel },
                      { key: 'scheduledDate', label: 'Ngày dự kiến' },
                      { key: 'doneDate', label: 'Ngày hoàn thành' },
                      { key: 'origin', label: config.originLabel },
                      { key: 'state', label: 'Trạng thái' }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {/* VI: Cột đầu là STT (số thứ tự trong danh sách đã lọc), KHÔNG hiện id thật của phiếu;
                    id thật chỉ dùng cho các thao tác xử lý bên dưới (key của dòng, mở chi tiết, mở đơn gốc).
                    pickings chỉ chứa một trang tải từ BE nên STT = offset của trang hiện tại + vị trí trong trang + 1
                    (pagination.rowNumber) — liên tục đúng qua các trang dù tổng số bản ghi lớn tới đâu.
                    EN: The first column is STT (row number within the filtered list), NOT the picking's real id;
                    the real id is used only by the handlers below (row key, open detail, open origin order).
                    pickings holds only one BE-loaded page, so STT = current page offset + in-page index + 1
                    (pagination.rowNumber) — continuous and correct across pages however large the total gets. */}
                {pickings.map((picking, pickingIndex) => {
                  const originOrderId = kind === 'incoming' ? picking.purchaseOrderId : picking.saleOrderId

                  const originName =
                    kind === 'incoming'
                      ? (picking.purchaseOrderName ?? picking.origin)
                      : (picking.saleOrderName ?? picking.origin)

                  return (
                    <TableRow key={picking.id} hover onClick={() => openDetail(picking.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(pickingIndex)}</TableCell>
                      {isColumnVisible('number') && (
                        <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{picking.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('partner') && <TableCell>{picking.partnerName ?? '—'}</TableCell>}
                      {isColumnVisible('scheduledDate') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(picking.scheduledDate)}</TableCell>
                      )}
                      {isColumnVisible('doneDate') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(picking.doneDate)}</TableCell>
                      )}
                      {isColumnVisible('origin') && (
                        <TableCell>
                          {originName ? (
                            originOrderId != null ? (
                              <Typography
                                component='span'
                                variant='body2'
                                title={`Mở chi tiết ${config.originLabel.toLowerCase()}`}
                                onClick={(event: React.MouseEvent) => openOriginOrder(event, picking)}
                                sx={{
                                  color: 'primary.main',
                                  cursor: 'pointer',
                                  fontWeight: 500,
                                  '&:hover': { textDecoration: 'underline' }
                                }}
                              >
                                {originName}
                              </Typography>
                            ) : (
                              originName
                            )
                          ) : (
                            '—'
                          )}
                        </TableCell>
                      )}
                      {/* VI: Cột Trạng thái dạng wordmark một khối (chỉ hiển thị trạng thái hiện tại) thay chip dạng nút.
                          EN: The Status column is the single-block wordmark (current state only) instead of a button-like chip. */}
                      {isColumnVisible('state') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          <ListStatusWordmark
                            value={picking.state}
                            ariaLabelPrefix={`Trạng thái ${config.pickingLabel}`}
                          />
                        </TableCell>
                      )}
                      <TableCell />
                    </TableRow>
                  )
                })}
                {pickings.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? 'Chưa tải được dữ liệu từ ERP.' : `Không có ${config.pickingLabel} nào khớp điều kiện lọc.`}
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

export default PhieuKhoList
