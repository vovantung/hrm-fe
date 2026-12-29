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
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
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
import { calendarTypeLabel, formatDecimalHours, weekdayLabel } from './lichLamViecTypes'
import type { CalendarAttendanceRowType } from './lichLamViecTypes'
import { fetchAllMasterDataRows } from '@/views/demo/nghiphep/timeOffUtils'

// VI: Số lịch làm việc hiển thị trên mỗi trang (theo yêu cầu: 20/trang, khác nhân viên là 3/trang); đồng thời là
//     limit gửi BE cho mỗi lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Calendars per page (as requested: 20/page, unlike employees at 3/page); also the per-call limit sent to
//     the BE, so each fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Định dạng bảng danh sách sao chép từ trang Bút toán (ButToanList): một chuẩn font duy nhất
//     (system-sans kiểu Odoo, 0.85rem) cho ô bảng/ô nhập và các bề mặt gắn với bảng (Alert,
//     Tooltip, dialog xoá) qua các hằng/sx dưới đây thay cho literal rời rạc trước đây.
// EN: List-table format copied from the journal-entry page (ButToanList): a single font standard
//     (Odoo-style system-sans, 0.85rem) for table cells/inputs and the table-attached surfaces
//     (Alert, Tooltip, delete dialog) through the constants/sx below instead of scattered literals.
const LIST_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const LIST_TEXT_FONT_SIZE = '0.85rem'
const listTextSx = { fontFamily: LIST_TEXT_FONT_FAMILY, fontSize: LIST_TEXT_FONT_SIZE }
const listTooltipSlotProps = { tooltip: { sx: listTextSx } }
const listDialogSx = { '& .MuiDialogTitle-root, & .MuiTypography-root, & .MuiButton-root': listTextSx }

// VI: Nút xoá trong dòng thu gọn đúng cao 21px (bằng wordmark Trạng thái): IconButton size small mặc định cao
//     30px (đệm dọc 5px + icon 20px) ở mọi dòng đội độ cao dòng lên 43px, trong khi dòng trang Bút toán không
//     có nút (chỉ dòng đã huỷ mới có nút này) cao 34.5px — đã đo trực tiếp trên trình duyệt. display:flex +
//     width fit-content để nút là khối block cao đúng 21px căn giữa ô; inline-flex bị line-box của ô đội thêm vài px.
// EN: The in-row delete button is compacted to exactly 21px tall (matching the Status wordmark): a default
//     size-small IconButton is 30px tall (5px vertical padding + 20px icon) on every row, pushing rows to 43px
//     versus 34.5px for journal rows without a button (only cancelled journal rows have one) — measured live in
//     a browser. display:flex + fit-content width makes it a true 21px-tall block centered in the cell instead
//     of an inline-flex inflated by the cell's line box.
const rowDeleteButtonSx = {
  display: 'flex',
  width: 'fit-content',
  mx: 'auto',
  height: 21,
  paddingTop: 0,
  paddingBottom: 0,
  lineHeight: 1
}

// VI: Bản ghi lịch làm việc ERP trả về theo cột snake_case của bảng resource_calendar (xem MasterDataListResponse
//     phía Java); chỉ giữ các cột trang danh sách hiển thị.
// EN: Calendar records keep the original resource_calendar columns in snake_case (see Java MasterDataListResponse);
//     only the columns shown in the list are kept.
type ScheduleType = {
  id: number
  name?: string | null
  calendar_type?: string | null
  company_id?: number | null
  hours_per_week?: number | string | null
  hours_per_day?: number | string | null
  days_per_week?: number | string | null
  active?: boolean | null
}

type CompanyRowType = {
  id: number
  name?: string | null
}

// VI: Danh sách lịch làm việc từ ERP Java (GET /api/config/resource-calendars) theo sườn phân trang server-driven dùng chung
//     (useServerPagination + ServerPagination): mỗi lần gọi chỉ tải một trang (limit/offset phía BE, total dùng để
//     tính tổng số trang), chuyển trang luôn tải lại từ BE — chuẩn phân trang để tránh tràn dữ liệu với danh sách lớn.
// EN: Calendar list from the Java ERP (GET /api/config/resource-calendars) on the shared server-driven pagination skeleton
//     (useServerPagination + ServerPagination): each fetch loads exactly one page (BE limit/offset, total drives the
//     page count), and page changes always refetch from the BE — the standard paging pattern avoiding data overflow on large lists.
const LichLamViecList = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột danh sách chỉ ẩn hiển thị, dữ liệu state nguyên và không lưu localStorage.
  // EN: Column show/hide only hides display; state data stays intact and nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  // VI: Chỉ giữ các dòng của trang hiện tại tải từ BE (tối đa PAGE_SIZE bản ghi) — không giữ toàn bộ danh sách trong trình duyệt.
  // EN: Only the current page's rows loaded from the BE are kept (at most PAGE_SIZE records) — the full list never lives in the browser.
  const [schedules, setSchedules] = useState<ScheduleType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)

  // VI: Cache các trang đã tải (tối đa 20 trang LRU, hết hạn theo TTL) để quay lại trang cũ/prefetch hiển thị ngay không gọi lại BE.
  // EN: Cache of loaded pages (at most 20 LRU pages, TTL expiry) so revisiting a page/prefetched page renders instantly without refetching.
  const serverPageCache = useServerPageCache<ScheduleType>(20)

  // VI: Bộ đếm lần tải để bỏ qua kết quả của các lần gọi cũ về muộn (vd gõ tìm kiếm liên tục/đổi trang nhanh) không ghi đè trang mới hơn.
  // EN: Fetch sequence counter to discard late results from superseded calls (e.g. continuous typing/fast page changes) so they cannot overwrite newer pages.
  const scheduleListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [showArchived, setShowArchived] = useState<boolean>(false)
  const [scheduleToDelete, setScheduleToDelete] = useState<ScheduleType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Tên công ty theo id (cho cột Công ty như form Odoo) và chuỗi xem trước tuần theo lịch — tương ứng widget
  //     Preview (resource_calendar_hours_by_day) của list view Odoo: tính từ các dòng attendance của chính lịch đó.
  //     Cả hai nguồn phụ này tải một lần nền; lỗi ở đây không làm hỏng danh sách chính (ô hiện "—").
  // EN: Company names by id (for the Company column like the Odoo form) and the per-calendar weekly preview string —
  //     matching the Odoo list's Preview widget (resource_calendar_hours_by_day), computed from that calendar's own
  //     attendance lines. Both auxiliary sources load once in the background; failures here never break the main list.
  const [companyNames, setCompanyNames] = useState<Record<number, string>>({})
  const [previewByCalendar, setPreviewByCalendar] = useState<Record<number, string>>({})

  useEffect(() => {
    let cancelled = false

    fetchAllMasterDataRows<CompanyRowType>(erpUrl, 'companies')
      .then(rows => {
        if (!cancelled) {
          setCompanyNames(Object.fromEntries(rows.filter(row => row.name).map(row => [row.id, row.name as string])))
        }
      })
      .catch(() => undefined)

    fetchAllMasterDataRows<CalendarAttendanceRowType>(erpUrl, 'resource-calendar-attendances')
      .then(rows => {
        if (cancelled) return

        const totals = new Map<number, Map<string, number>>()

        for (const row of rows) {
          if (row.calendar_id == null) continue

          const byDay = totals.get(row.calendar_id) ?? new Map<string, number>()
          const dayKey = row.dayofweek != null && row.dayofweek !== '' ? `d${row.dayofweek}` : (row.date ? `date:${row.date}` : null)

          if (!dayKey) continue

          byDay.set(dayKey, (byDay.get(dayKey) ?? 0) + (Number(row.duration_hours) || 0))
          totals.set(row.calendar_id, byDay)
        }

        setPreviewByCalendar(
          Object.fromEntries(
            [...totals.entries()].map(([calendarId, byDay]) => [
              calendarId,
              [...byDay.entries()]
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([dayKey, hours]) => `${weekdayLabel(locale, dayKey.startsWith('d') ? dayKey.slice(1) : undefined)}: ${formatDecimalHours(locale, hours)}h`)
                .join(' · ')
            ])
          )
        )
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // VI: Khóa cache của một trang lịch làm việc theo bộ lọc hiện tại (từ khóa + toggle đã lưu trữ) + pageSize + số trang.
  // EN: Cache key of an calendar page under the current filters (keyword + archived toggle) + pageSize + page number.
  const schedulePageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['schedules', keyword.trim(), showArchived ? 'archived' : 'active', PAGE_SIZE, targetPage])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): chỉ xin PAGE_SIZE bản ghi của trang đó
  //     (limit/offset/q/active) — BE kẹp limit trong [1, 500], sắp xếp theo id và trả total sau lọc trong cùng một lần gọi.
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): request only PAGE_SIZE
  //     records of that page (limit/offset/q/active) — the BE clamps limit to [1, 500], orders by id and returns the filtered total in the same call.
  const fetchSchedulePage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<ScheduleType>> => {
    const query = buildMasterDataPageQuery({
      page: targetPage,
      pageSize: PAGE_SIZE,
      q: keyword,

      // VI: Mặc định chỉ hiện lịch làm việc đang active; bật toggle "đã lưu trữ" mới tải cả lịch làm việc archived.
      // EN: By default only active schedules are shown; enable the archived toggle to load archived schedules too.
      active: showArchived ? null : true
    })

    const res = await fetch(`${erpUrl}/api/config/resource-calendars?${query.toString()}`, {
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

    const items = (json?.data?.items ?? []) as ScheduleType[]

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  // VI: Tải trước (prefetch) các trang kề trong nền sau khi một trang đã hiển thị thành công, để lần chuyển trang kế tiếp
  //     vào/ra các trang này gần như tức thì; lỗi prefetch bị bỏ qua (không hiện lỗi, không spinner) và không ghi đè trang đang xem.
  // EN: Prefetch neighbouring pages in the background after a page renders successfully, so the next move to/from them is near-instant;
  //     prefetch failures are ignored (no error, no spinner) and never overwrite the page being viewed.
  const prefetchSchedulePages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = schedulePageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchSchedulePage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++scheduleListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = schedulePageCacheKey(requestedPage, keyword)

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

        setSchedules(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchSchedulePages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      // VI: runOnce khử trùng lặp: nếu trang này đang được prefetch dở thì dùng chung request đó thay vì gọi BE lần hai.
      // EN: runOnce deduplicates: if this page is mid-prefetch, share that request instead of calling the BE again.
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchSchedulePage(requestedPage, keyword),
        options.forceRefresh
      )

      // VI: Bỏ qua kết quả của lần tải cũ đã bị thay thế bởi lần tải mới hơn trong lúc chờ mạng.
      // EN: Discard this result if a newer fetch has superseded it while waiting on the network.
      if (requestSeq !== scheduleListRequestSeqRef.current) return

      // VI: Chốt trang hợp lệ theo total mới (vd trang vừa trống sau khi xóa dòng cuối): khác trang đã xin thì tải lại đúng trang đã chốt.
      // EN: Settle the valid page from the fresh total (e.g. the page just emptied by a deletion): if it differs from the requested page, refetch the settled page.
      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setSchedules(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchSchedulePages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== scheduleListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setSchedules([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === scheduleListRequestSeqRef.current) {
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

  // VI: t.delete lịch làm việc = archive qua POST /api/config/resource-calendars/{id}/archive (ERP không xóa cứng, giống Odoo).
  // EN: "Deleting" an calendar = archive via POST /api/config/resource-calendars/{id}/archive (the ERP never hard-deletes, like Odoo).
  async function handleDelete() {
    if (!scheduleToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/api/config/resource-calendars/${scheduleToDelete.id}/archive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = scheduleToDelete.name ?? `#${scheduleToDelete.id}`

      setScheduleToDelete(null)

      // VI: Xóa xong làm mất hiệu lực toàn bộ cache trang để không hiển thị lại dữ liệu trước khi xóa từ cache/prefetch.
      // EN: Invalidate the whole page cache after deletion so pre-delete data is never shown again from cache/prefetch.

      serverPageCache.invalidate()

      // VI: Tải lại trang hiện tại (bỏ qua cache); nếu trang này vừa trống (xóa dòng cuối của trang cuối), loadData tự lùi về trang hợp lệ cuối cùng.
      // EN: Reload the current page (bypassing cache); if it just emptied (deleted the last row of the last page), loadData falls back to the last valid page.
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.workScheduleDeleted(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteScheduleFailed)
      setScheduleToDelete(null)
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

        // VI: Ô nhập liệu và nhãn dùng font/cỡ Odoo (system-sans, 0.85rem) như các trang báo cáo.
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — thanh cuộn nằm trong vùng bảng bên dưới, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the report pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the scrollbar lives in the table area below; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily: LIST_TEXT_FONT_FAMILY,
          fontSize: LIST_TEXT_FONT_SIZE
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.scheduleParen}</Typography>
        </Box>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* VI: Cụm nút Tải lại + Tạo mới lịch làm việc đặt ở hàng tiêu đề, ngay bên TRÁI nút đóng/mở panel lịch sử (ngăn cách bằng dấu ngắt dọc; thay
              vì Tạo mới ở header tách xa phía trên), cùng định dạng sắp xếp của trang danh sách sản phẩm: IconButton
              viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở tooltip + aria-label; Tải lại bọc span
              và hiện spinner 20px lúc đang tải.
              EN: Reload + Create-calendar buttons grouped side by side on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider; instead of Create alone in the header above), in the same arrangement as the product
              list page: bordered divider IconButton, 32x32 box (size small, 20px icon) — full labels in tooltip +
              aria-label; Reload is span-wrapped with a 20px spinner while loading. */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Tooltip title={t.reload} slotProps={listTooltipSlotProps}>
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
            <Tooltip title={t.createSchedule} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createSchedule}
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
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước công tắc hiển thị đã lưu trữ.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the archived-display switch. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchBySchedulePh}
          placeholder='VD: 40 hours/week…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControlLabel
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' }}}
          control={
            <Switch checked={showArchived} onChange={event => setShowArchived(event.target.checked)} size='small' />
          }
          label={t.showArchivedSchedule}
        />
      </Box>

      {error && (
        <Alert severity='error' sx={{ mb: 3, ...listTextSx }}>
          {error}
        </Alert>
      )}
      {notice && (
        <Alert severity='success' sx={{ mb: 3, ...listTextSx }} onClose={() => setNotice('')}>
          {notice}
        </Alert>
      )}

      {/* VI: Chỉ hiện spinner toàn bảng khi chưa có dữ liệu nào (lần tải đầu); các lần tải trang/filter sau giữ bảng cũ hiển thị
          (keepPreviousData) — bảng mờ đi và thanh phân trang bị khóa trong lúc chờ trang mới, tránh chớp màn hình khi chuyển trang.
          EN: Show the full-table spinner only when there is no data yet (first load); later page/filter loads keep the previous
          table visible (keepPreviousData) — the table dims and pagination locks while the new page loads, avoiding flicker on page changes. */}
      {loading && schedules.length === 0 ? (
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

                // VI: Ô bảng dùng định dạng của trang Bút toán (ButToanList): chuẩn font duy nhất system-sans
                //     0.85rem (LIST_TEXT_*) và màu chữ đậm nhất (đen theme sáng, trắng theme tối) như các trang báo cáo.
                // EN: Table cells use the journal-entry page format (ButToanList): the single system-sans 0.85rem
                //     standard (LIST_TEXT_*) and strongest text color (black in light theme, white in dark) like the report pages.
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
                  {isColumnVisible('name') && <TableCell>{t.scheduleName}</TableCell>}
                  {isColumnVisible('calendarType') && <TableCell>{t.scheduleType}</TableCell>}
                  {isColumnVisible('hoursPerWeek') && <TableCell>{t.hoursPerWeek}</TableCell>}
                  {isColumnVisible('hoursPerDay') && <TableCell>{t.hoursPerDay}</TableCell>}
                  {isColumnVisible('daysPerWeek') && <TableCell>{t.daysPerWeek}</TableCell>}
                  {isColumnVisible('weeklyPreview') && <TableCell>{t.weeklyPreview}</TableCell>}
                  {isColumnVisible('company') && <TableCell>{t.company}</TableCell>}
                  {isColumnVisible('status') && <TableCell align='center'>{t.status}</TableCell>}
                  <TableCell align='center'>{t.actions}</TableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'name', label: t.scheduleName },
                      { key: 'calendarType', label: t.scheduleType },
                      { key: 'hoursPerWeek', label: t.hoursPerWeek },
                      { key: 'hoursPerDay', label: t.hoursPerDay },
                      { key: 'daysPerWeek', label: t.daysPerWeek },
                      { key: 'weeklyPreview', label: t.weeklyPreview },
                      { key: 'company', label: t.company },
                      { key: 'status', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                    popoverTextSx={listTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {/* VI: Cột đầu là STT (số thứ tự trong danh sách đã lọc), KHÔNG hiện id thật của lịch làm việc;
                    id thật chỉ dùng cho các thao tác xử lý bên dưới (key của dòng, mở chi tiết, xóa/lưu trữ).
                    schedules chỉ chứa một trang tải từ BE nên STT = offset của trang hiện tại + vị trí trong trang + 1
                    (pagination.rowNumber) — liên tục đúng qua các trang dù tổng số bản ghi lớn tới đâu.
                    EN: The first column is STT (row number within the filtered list), NOT the calendar's real id;
                    the real id is used only by the handlers below (row key, open detail, delete/archive).
                    schedules holds only one BE-loaded page, so STT = current page offset + in-page index + 1
                    (pagination.rowNumber) — continuous and correct across pages however large the total gets. */}
                {schedules.map((schedule, scheduleIndex) => (
                  <TableRow
                    key={schedule.id}
                    hover
                    onClick={() => openDetail(schedule.id)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(scheduleIndex)}</TableCell>
                    {isColumnVisible('name') && (
                      <TableCell sx={{ fontWeight: 500 }}>{schedule.name ?? '—'}</TableCell>
                    )}
                    {isColumnVisible('calendarType') && (
                      <TableCell>{calendarTypeLabel(locale, schedule.calendar_type)}</TableCell>
                    )}
                    {isColumnVisible('hoursPerWeek') && (
                      <TableCell>{formatDecimalHours(locale, schedule.hours_per_week)}</TableCell>
                    )}
                    {isColumnVisible('hoursPerDay') && (
                      <TableCell>{formatDecimalHours(locale, schedule.hours_per_day)}</TableCell>
                    )}
                    {isColumnVisible('daysPerWeek') && (
                      <TableCell>{formatDecimalHours(locale, schedule.days_per_week)}</TableCell>
                    )}
                    {isColumnVisible('weeklyPreview') && (
                      <TableCell>{previewByCalendar[schedule.id] ?? '—'}</TableCell>
                    )}
                    {isColumnVisible('company') && (
                      <TableCell>
                        {schedule.company_id != null
                          ? (companyNames[schedule.company_id] ?? t.scheduleCompanyIdLabel(schedule.company_id))
                          : '—'}
                      </TableCell>
                    )}
                    {isColumnVisible('status') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {/* VI: Cột Trạng thái dùng wordmark dùng chung ListStatusWordmark (cùng định dạng danh sách Bút toán) hiện NGUYÊN boolean active API trả (true/false), không map nhãn.
                            EN: Status uses the shared ListStatusWordmark (same format as the journal list), showing the RAW active boolean from the API (true/false) with no label mapping. */}
                        <ListStatusWordmark value={schedule.active} ariaLabelPrefix={t.workScheduleStatus} />
                      </TableCell>
                    )}
                    <TableCell align='center' onClick={event => event.stopPropagation()}>
                      <Tooltip title={t.archiveDeleteScheduleTitle} slotProps={listTooltipSlotProps}>
                        <IconButton
                          color='error'
                          size='small'
                          sx={rowDeleteButtonSx}
                          aria-label={t.deleteWorkScheduleNamed(schedule.name ?? schedule.id)}
                          onClick={() => setScheduleToDelete(schedule)}
                        >
                          <i className='tabler-trash' />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                    <TableCell />
                  </TableRow>
                ))}
                {schedules.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10 + 1} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noMatchingWorkSchedules}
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

      <Dialog
        open={scheduleToDelete !== null}
        onClose={() => !deleting && setScheduleToDelete(null)}
        sx={listDialogSx}
      >
        <DialogTitle>{t.deleteScheduleTitle}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteWorkingSchedulePrefix}{' '}
            <strong>
              {scheduleToDelete?.name ?? (scheduleToDelete ? `#${scheduleToDelete.id}` : '')}
            </strong>
            ?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.archiveWorkingScheduleNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setScheduleToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteScheduleTitle}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default LichLamViecList
