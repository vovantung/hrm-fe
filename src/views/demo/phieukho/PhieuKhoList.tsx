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
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// Hook Imports
import { useServerPagination } from '@/hooks/useServerPagination'
import { useServerPageCache } from '@/hooks/useServerPageCache'

// Component Imports
import ServerPagination from '@/components/erp/ServerPagination'
import ListStatusWordmark from '@/components/erp/ListStatusWordmark'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'
import { formatDate, getPickingKindConfig } from '@/views/demo/phieukho/pickingTypes'
import type { PickingDetailType, PickingKind } from '@/views/demo/phieukho/pickingTypes'

// VI: Số phiếu trên mỗi trang (20/trang như các trang hệ thống); đồng thời là limit gửi BE cho mỗi lần gọi
//     nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Pickings per page (20/page like the system pages); also the per-call limit sent to the BE, so each
//     fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Một lựa chọn trong hộp thoại tạo phiếu thủ công (danh mục config dùng chung trả id/name
//     dạng cột thô; kho còn kèm cột usage để lọc kho nội bộ).
// EN: One option in the manual-create dialog (the shared config catalogs return raw id/name
//     columns; locations also carry a usage column used to keep internal locations only).
type CreateOptionType = {
  id: number
  name?: string | null
  display_name?: string | null
  usage?: string | null
}

type CreateLineType = {
  productId: string
  quantity: string
  description: string
}

const createOptionLabel = (option: CreateOptionType) => option.name ?? option.display_name ?? `#${option.id}`

// VI: Cột Trạng thái ở danh sách dùng wordmark dùng chung ListStatusWordmark (định dạng 1 khối bo góc 3px,
//     cao 21px + padding dưới 1px, đệm ngang 7px — cùng định dạng cột Trạng thái danh sách Bút toán) hiện
//     NGUYÊN giá trị state API trả về, không map nhãn/chuẩn hoá/fallback. Wordmark 5 đoạn ở trang chi tiết
//     (vẫn dùng pickingStateLabel) giữ nguyên như cũ.
// EN: The list's Status column uses the shared ListStatusWordmark (single-block format: 3px corners, 21px tall
//     + '1px' bottom padding, 7px horizontal padding — the same format as the journal list's Status column),
//     displaying the RAW state value returned by the API with no label mapping/case normalisation/fallback.
//     The detail page's 5-segment wordmark (still using pickingStateLabel) stays as before.

// VI: Danh sách phiếu nhập kho (incoming), giao hàng (outgoing) hoặc chuyển kho nội bộ (internal)
//     từ ERP Java (GET /acc/stock-pickings/search?pickingType=...) theo sườn phân trang server-driven
//     dùng chung như các trang hệ thống (useServerPagination + cache trang + prefetch): mỗi lần gọi
//     chỉ tải một trang, chuyển trang luôn tải lại từ BE. Ngoài phiếu sinh tự động từ đơn mua/bán đã
//     xác nhận, trang này còn có nút Tạo phiếu thủ công (hàng đi ngoài đơn; chuyển nội bộ tạo tay
//     giữa hai kho nội bộ) — không có nút Xóa, mở chi tiết để xác nhận/hủy/trả hàng.
// EN: Receipt (incoming), delivery (outgoing) or internal transfer list from the Java ERP
//     (GET /acc/stock-pickings/search?pickingType=...) on the shared server-driven pagination skeleton
//     like the system pages (useServerPagination + page cache + prefetch): each fetch loads exactly
//     one page, and page changes always refetch from the BE. Besides pickings born from confirmed
//     orders, this list also offers a manual-create button (goods moving outside orders; internal
//     transfers created by hand between two internal locations) — no Delete, open the detail to
//     validate/cancel/return.
const PhieuKhoList = ({ kind }: { kind: PickingKind }) => {
  const t = useUiText()
  const locale = useUiLocale()
  const config = getPickingKindConfig(locale)[kind]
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

  // VI: Trạng thái nút "Kiểm tra giữ chỗ tất cả phiếu mở" (chỉ trang Phiếu giao): đang gọi API + thông báo thành công.
  // EN: State for the "Check availability for all open pickings" button (deliveries list only): in-flight flag + success notice.
  const [reservingAll, setReservingAll] = useState<boolean>(false)
  const [reserveMessage, setReserveMessage] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')

  // VI: Hộp thoại tạo phiếu THỦ CÔNG (không qua đơn; riêng internal chọn kho nguồn/đích): danh mục
  //     nạp lười khi mở hộp lần đầu, dòng phiếu sửa tại chỗ trong hộp trước khi POST.
  // EN: The MANUAL-create dialog (not rooted in an order; internal picks source/destination):
  //     catalogs load lazily on first open, lines are edited in place before the POST.
  const [createOpen, setCreateOpen] = useState<boolean>(false)
  const [creating, setCreating] = useState<boolean>(false)
  const [createError, setCreateError] = useState<string>('')
  const [createPartnerId, setCreatePartnerId] = useState<string>('')
  const [createSourceLocationId, setCreateSourceLocationId] = useState<string>('')
  const [createDestinationLocationId, setCreateDestinationLocationId] = useState<string>('')
  const [createScheduledDate, setCreateScheduledDate] = useState<string>('')
  const [createLines, setCreateLines] = useState<CreateLineType[]>([{ productId: '', quantity: '', description: '' }])
  const [productOptions, setProductOptions] = useState<CreateOptionType[]>([])
  const [partnerOptions, setPartnerOptions] = useState<CreateOptionType[]>([])
  const [locationOptions, setLocationOptions] = useState<CreateOptionType[]>([])
  const [createCatalogsLoaded, setCreateCatalogsLoaded] = useState<boolean>(false)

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
      throw new Error(t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    const json = await res.json()

    // VI: ERP bọc response trong ApiResponse { success, message, data: PageResponse{items,totalCount,...} }
    // EN: ERP wraps responses in ApiResponse { success, message, data: PageResponse{items,totalCount,...} }
    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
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
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setPickings([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === pickingListRequestSeqRef.current) {
        setLoading(false)
      }
    }
  }

  // VI: Kiểm tra giữ chỗ cho MỌI phiếu giao đang mở một lần (endpoint vận hành reserve-open, thứ tự phiếu cũ nhất
  //     trước): hàng vừa về được giữ tự động sau validate phiếu nhập, nút này là đường chủ động khi tồn được
  //     giải phóng bằng đường khác (hủy phiếu, sửa quant...). Xong thì tải lại danh sách để trạng thái tươi.
  // EN: Checks availability for EVERY open delivery at once (the reserve-open operational endpoint, oldest
  //     picking first): receipts now re-reserve automatically on validation, so this button is the explicit
  //     path when stock is freed some other way (cancelling a picking, quant edits...). Reloads afterwards.
  const handleReserveAll = async () => {
    setReservingAll(true)
    setError('')
    setReserveMessage('')

    try {
      const res = await fetch(`${erpUrl}/acc/stock-pickings/reserve-open`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const count = Number(json?.data)

      setReserveMessage(
        Number.isFinite(count) && count > 0
          ? t.reservationCheckedOpenPickingsCountMessage(count)
          : t.reservationCheckedOpenPickingsMessage
      )
      void loadData(pagination.page, searchText, { forceRefresh: true })
    } catch (exception) {
      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
    } finally {
      setReservingAll(false)
    }
  }

  // VI: Nạp danh mục cho hộp tạo phiếu từ API config dùng chung (lỗi nguồn phụ không chặn danh sách).
  // EN: Loads the create-dialog catalogs from the shared config API (a failing side source never
  //     blocks the list).
  const fetchCreateOptions = async (model: string): Promise<CreateOptionType[]> => {
    try {
      const res = await fetch(`${erpUrl}/api/config/${model}?limit=500&offset=0`)

      if (!res.ok) return []

      const json = await res.json()

      return (json?.data?.items ?? []) as CreateOptionType[]
    } catch {
      return []
    }
  }

  const openCreateDialog = () => {
    setCreatePartnerId('')
    setCreateSourceLocationId('')
    setCreateDestinationLocationId('')
    setCreateScheduledDate('')
    setCreateLines([{ productId: '', quantity: '', description: '' }])
    setCreateError('')
    setCreateOpen(true)

    if (!createCatalogsLoaded) {
      void (async () => {
        const [products, partners, locations] = await Promise.all([
          fetchCreateOptions('products'),
          fetchCreateOptions('partners'),
          fetchCreateOptions('stock-locations')
        ])

        setProductOptions(products)
        setPartnerOptions(partners)

        // VI: Chuyển nội bộ chỉ giữa hai kho usage=internal (BE cũng chặn kho khác nội bộ).
        // EN: Internal transfers run only between usage=internal locations (the BE rejects others too).
        setLocationOptions(locations.filter(loc => !loc.usage || loc.usage.toLowerCase() === 'internal'))
        setCreateCatalogsLoaded(true)
      })()
    }
  }

  // VI: Tạo phiếu thủ công: nhập/giao không qua đơn gọi POST /acc/stock-pickings/manual, chuyển
  //     nội bộ gọi POST /acc/stock-pickings/internal-transfers; thành công thì mở thẳng chi tiết
  //     phiếu vừa tạo (BE trả id phiếu mới).
  // EN: Creates the manual picking: orderless receipts/deliveries call POST
  //     /acc/stock-pickings/manual, internal transfers call POST
  //     /acc/stock-pickings/internal-transfers; on success opens the new picking's detail directly
  //     (the BE returns the new picking id).
  const handleCreatePicking = async () => {
    const lines: { productId: number; quantity: number; description?: string }[] = []

    for (const line of createLines) {
      const quantity = Number(line.quantity)

      if (!line.productId || !Number.isFinite(quantity) || quantity <= 0) {
        setCreateError(t.pickingLineProductQuantityMessage)

        return
      }

      lines.push({
        productId: Number(line.productId),
        quantity,
        ...(line.description.trim() ? { description: line.description.trim() } : {})
      })
    }

    if (kind === 'internal') {
      if (!createSourceLocationId || !createDestinationLocationId) {
        setCreateError(t.selectSourceDestinationWarehousesMessage)

        return
      }

      if (createSourceLocationId === createDestinationLocationId) {
        setCreateError(t.sourceDestinationWarehousesDifferentMessage)

        return
      }
    }

    setCreating(true)
    setCreateError('')

    try {
      const scheduledDate = createScheduledDate ? `${createScheduledDate}T00:00:00` : undefined
      const isInternal = kind === 'internal'

      const body = isInternal
        ? {
            sourceLocationId: Number(createSourceLocationId),
            destinationLocationId: Number(createDestinationLocationId),
            scheduledDate,
            lines
          }
        : {
            pickingType: kind,
            partnerId: createPartnerId ? Number(createPartnerId) : undefined,
            scheduledDate,
            lines
          }

      const res = await fetch(`${erpUrl}/acc/stock-pickings/${isInternal ? 'internal-transfers' : 'manual'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpErrorAtUrl(res.status, erpUrl))
      }

      const newId = json?.data?.id as number | undefined

      setCreateOpen(false)

      if (newId != null) {
        router.push(`${pathname}/${newId}`)
      } else {
        void loadData(pagination.page, searchText, { forceRefresh: true })
      }
    } catch (exception) {
      setCreateError(
        exception instanceof Error ? exception.message: t.manualPayslipCreateFailed
      )
    } finally {
      setCreating(false)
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

    // VI: Đơn gốc nằm ở nhóm menu khác (Mua hàng/Bán hàng) nên dựng path tuyệt đối theo locale thay vì thay slug cuối.
    // EN: The origin order lives under a different menu group (Purchases/Sales), so build the absolute locale path
    //     instead of swapping the trailing slug.
    const localePrefix = `/${pathname.split('/').filter(Boolean)[0] ?? ''}`

    router.push(
      kind === 'incoming'
        ? `${localePrefix}/purchases/requests-for-quotation/${orderId}`
        : `${localePrefix}/sales/quotations/${orderId}`
    )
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
              hiện spinner 20px lúc đang tải. Nút dấu cộng ngay sau là nút tạo phiếu thủ công (hàng đi ngoài đơn / chuyển nội bộ).
              EN: The Reload button sits on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider) (like the system list pages):
              a bordered divider IconButton, 32x32 box (size small, 20px icon) — full label in tooltip + aria-label; shows a 20px
              spinner while loading. The plus button right after it creates a picking by hand (orderless goods / internal transfers). */}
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
            {/* VI: Nút giữ chỗ tất cả (chỉ Phiếu giao): gọi reserve-open cho mọi phiếu mở rồi tải lại trang hiện tại. */}
            {/* EN: Reserve-for-all button (deliveries only): calls reserve-open for every open picking, then reloads. */}
            {(kind === 'outgoing' || kind === 'internal') && (
              <Tooltip title={t.checkReservedAllOpen}>
                <span>
                  <IconButton
                    size='small'
                    onClick={() => void handleReserveAll()}
                    disabled={reservingAll || loading}
                    aria-label={t.checkReservedAllDeliveryOpen}
                    sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
                  >
                    {reservingAll ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-package' />}
                  </IconButton>
                </span>
              </Tooltip>
            )}
            {/* VI: Nút tạo phiếu THỦ CÔNG (cả ba trang): hàng đi ngoài đơn nhập/giao qua POST
                /acc/stock-pickings/manual, chuyển nội bộ qua internal-transfers; mở hộp chọn
                đối tác (tuỳ chọn với nhập/giao), kho nguồn/đích (chuyển nội bộ) và các dòng hàng.
                EN: Manual-create button (all three pages): orderless receipts/deliveries via POST
                /acc/stock-pickings/manual, internal transfers via internal-transfers; opens a dialog
                picking the partner (optional for receipts/deliveries), source/destination (internal)
                and the product lines. */}
            <Tooltip
              title={
                kind === 'internal'
                  ? t.createInternalTransferPickingLabel
                  : t.createManualPickingNotViaOrderMessage(config.pickingLabel)
              }
            >
              <span>
                <IconButton
                  size='small'
                  onClick={openCreateDialog}
                  disabled={loading}
                  aria-label={kind === 'internal' ? t.createInternalTransferPickingLabel : t.createManualPickingLabel}
                  sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
                >
                  <i className='tabler-plus' />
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
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước các bộ lọc trạng thái/ngày. BE khớp q trên số phiếu hoặc tên đối tác.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the state/date filters. The BE matches q against the picking number or partner name. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByPickingOrPartnerPlaceholder(config.partnerLabel.toLowerCase())}
          placeholder={
            kind === 'incoming'
              ? t.warehouseInExamplePlaceholder
              : kind === 'outgoing'
                ? t.warehouseOutExamplePlaceholder
                : 'VD: WH/INT/00001…'
          }
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.status}</InputLabel>
          <Select label={t.status} value={stateFilter} onChange={event => setStateFilter(event.target.value)}>
            <MenuItem value=''>{t.all}</MenuItem>
            <MenuItem value='draft'>{t.draft}</MenuItem>
            <MenuItem value='waiting'>{t.pendingProcessing}</MenuItem>
            <MenuItem value='confirmed'>{t.pendingReservation}</MenuItem>
            <MenuItem value='assigned'>{t.readyStatus}</MenuItem>
            <MenuItem value='done'>{t.completed}</MenuItem>
            <MenuItem value='cancel'>{t.cancelled}</MenuItem>
          </Select>
        </FormControl>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label={t.expectedDateFromLabel}
          format='yyyy-MM-dd'
          value={dateFrom ? parseISO(dateFrom) : null}
          onChange={value => {
            setDateFrom(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
          }}
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
        />
        <DatePicker
          label={t.expectedDateToLabel}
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
      {reserveMessage && (
        <Alert severity='success' sx={{ mb: 3 }}>
          {reserveMessage}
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
                  {isColumnVisible('number') && <TableCell>{t.documentNo}</TableCell>}
                  {isColumnVisible('partner') && <TableCell>{config.partnerLabel}</TableCell>}
                  {isColumnVisible('scheduledDate') && <TableCell>{t.scheduledDate}</TableCell>}
                  {isColumnVisible('doneDate') && <TableCell>{t.completionDate}</TableCell>}
                  {isColumnVisible('origin') && <TableCell>{config.originLabel}</TableCell>}
                  {isColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'number', label: t.documentNo },
                      { key: 'partner', label: config.partnerLabel },
                      { key: 'scheduledDate', label: t.scheduledDate },
                      { key: 'doneDate', label: t.completionDate },
                      { key: 'origin', label: config.originLabel },
                      { key: 'state', label: t.status }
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
                      : kind === 'outgoing'
                        ? (picking.saleOrderName ?? picking.origin)
                        : (picking.origin ?? null)

                  return (
                    <TableRow key={picking.id} hover onClick={() => openDetail(picking.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(pickingIndex)}</TableCell>
                      {isColumnVisible('number') && (
                        <TableCell sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{picking.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('partner') && (
                        <TableCell>
                          {kind === 'internal'
                            ? `${picking.sourceLocationName ?? '—'} → ${picking.destinationLocationName ?? '—'}`
                            : (picking.partnerName ?? '—')}
                        </TableCell>
                      )}
                      {isColumnVisible('scheduledDate') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(locale, picking.scheduledDate)}</TableCell>
                      )}
                      {isColumnVisible('doneDate') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(locale, picking.doneDate)}</TableCell>
                      )}
                      {isColumnVisible('origin') && (
                        <TableCell>
                          {originName ? (
                            originOrderId != null ? (
                              <Typography
                                component='span'
                                variant='body2'
                                title={t.openOriginDetailsLabel(config.originLabel.toLowerCase())}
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
                            ariaLabelPrefix={t.pickingStatusLabel(config.pickingLabel)}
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
                      {error ? t.erpDataLoadFailed : t.noPickingMatchesFilterMessage(config.pickingLabel)}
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

      {/* VI: Hộp thoại tạo phiếu thủ công: đối tác tuỳ chọn (nhập/giao), kho nguồn/đích (chuyển
          nội bộ) và các dòng hàng hoá; phiếu tạo xong ở trạng thái Nháp, xác nhận ở trang chi tiết.
          EN: The manual-create dialog: optional partner (receipts/deliveries), source/destination
          (internal) and the product lines; the created picking starts as Draft, validated on its
          detail page. */}
      <Dialog open={createOpen} onClose={() => !creating && setCreateOpen(false)} fullWidth maxWidth='sm'>
        <DialogTitle>
          {kind === 'internal' ? t.createInternalTransferPickingLabel : t.createManualPickingWithLabelMessage(config.pickingLabel)}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            {kind === 'internal' ? (
              <>
                <FormControl size='small' fullWidth>
                  <InputLabel>{t.sourceWarehouse}</InputLabel>
                  <Select
                    label={t.sourceWarehouse}
                    value={createSourceLocationId}
                    onChange={event => setCreateSourceLocationId(event.target.value)}
                  >
                    {locationOptions.map(location => (
                      <MenuItem key={location.id} value={String(location.id)}>
                        {createOptionLabel(location)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl size='small' fullWidth>
                  <InputLabel>{t.destinationWarehouse}</InputLabel>
                  <Select
                    label={t.destinationWarehouse}
                    value={createDestinationLocationId}
                    onChange={event => setCreateDestinationLocationId(event.target.value)}
                  >
                    {locationOptions.map(location => (
                      <MenuItem key={location.id} value={String(location.id)}>
                        {createOptionLabel(location)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {createCatalogsLoaded && locationOptions.length < 2 && (
                  <Alert severity='warning'>{t.internalTransferNeedsTwoWarehousesNote(locationOptions.length)}</Alert>
                )}
              </>
            ) : (
              <FormControl size='small' fullWidth>
                <InputLabel>{t.partnerOptionalLabel(config.partnerLabel)}</InputLabel>
                <Select
                  label={t.partnerOptionalLabel(config.partnerLabel)}
                  value={createPartnerId}
                  onChange={event => setCreatePartnerId(event.target.value)}
                >
                  <MenuItem value=''>
                    <em>{t.notSelectedWord}</em>
                  </MenuItem>
                  {partnerOptions.map(partner => (
                    <MenuItem key={partner.id} value={String(partner.id)}>
                      {createOptionLabel(partner)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.scheduledDate}
                format='yyyy-MM-dd'
                value={createScheduledDate ? parseISO(createScheduledDate) : null}
                onChange={value => {
                  setCreateScheduledDate(value && isValid(value) ? format(value, 'yyyy-MM-dd') : '')
                }}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
              />
            </LocalizationProvider>
            {createLines.map((line, lineIndex) => (
              <Box key={lineIndex} sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1, alignItems: 'stretch' }}>
                <FormControl size='small' sx={{ width: { xs: '100%' }, minWidth: { xs: 0, sm: 180 }, flexGrow: 1 }}>
                  <InputLabel>{t.product}</InputLabel>
                  <Select
                    label={t.product}
                    value={line.productId}
                    onChange={event =>
                      setCreateLines(prev =>
                        prev.map((item, index) => (index === lineIndex ? { ...item, productId: event.target.value } : item))
                      )
                    }
                  >
                    {productOptions.map(product => (
                      <MenuItem key={product.id} value={String(product.id)}>
                        {createOptionLabel(product)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  size='small'
                  label={t.quantity}
                  value={line.quantity}
                  onChange={event =>
                    setCreateLines(prev =>
                      prev.map((item, index) => (index === lineIndex ? { ...item, quantity: event.target.value } : item))
                    )
                  }
                  sx={{ width: { xs: '100%', sm: 110 } }}
                />
                <TextField
                  size='small'
                  label={t.narration}
                  value={line.description}
                  onChange={event =>
                    setCreateLines(prev =>
                      prev.map((item, index) =>
                        index === lineIndex ? { ...item, description: event.target.value } : item
                      )
                    )
                  }
                  sx={{ width: { xs: '100%' }, minWidth: { xs: 0, sm: 120 }, flexGrow: 1 }}
                />
                <Tooltip title={t.deleteLine}>
                  <span>
                    <IconButton
                      size='small'
                      disabled={createLines.length <= 1 || creating}
                      aria-label={t.deleteLine}
                      onClick={() => setCreateLines(prev => prev.filter((_, index) => index !== lineIndex))}
                      sx={{ mt: 0.5 }}
                    >
                      <i className='tabler-trash' />
                    </IconButton>
                  </span>
                </Tooltip>
              </Box>
            ))}
            <Box>
              <Button
                size='small'
                variant='outlined'
                startIcon={<i className='tabler-plus' />}
                disabled={creating}
                onClick={() => setCreateLines(prev => [...prev, { productId: '', quantity: '', description: '' }])}
              >{t.addLine}</Button>
            </Box>
            {createError && <Alert severity='error'>{createError}</Alert>}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateOpen(false)} disabled={creating}>{t.cancel}</Button>
          <Button onClick={() => void handleCreatePicking()} disabled={creating} variant='contained'>
            {creating ? t.creatingLabel : t.createPickingLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhieuKhoList
