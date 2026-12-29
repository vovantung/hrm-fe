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

// MUI X Date Pickers Imports
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'

// date-fns Imports
import { format, isValid, parseISO } from 'date-fns'

// Third-party Imports
import { useSelector } from 'react-redux'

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
import {
  ColumnVisibilityPickerCell,
  ResizableTableCell,
  useColumnVisibility,
  useResizableColumnWidths
} from '@/components/erp/ColumnVisibilityPicker'

// VI: Chuẩn font duy nhất của trang bút toán: một họ font (chuỗi system-sans kiểu Odoo) và một cỡ chữ 0.85rem
//     áp cho mọi thành phần text trên trang (ô nhập/nhãn, ô bảng, wordmark trạng thái, phân trang, hộp thoại,
//     tooltip, menu thả xuống) — không còn lẫn 0.8rem/mặc định theme (0.8125–0.9375rem) như trước. Tiêu đề
//     trang (h5) giữ nguyên bậc tiêu đề của theme; panel lịch sử dùng chung toàn ứng dụng giữ nguyên ngoài
//     phạm vi trang này.
// EN: The journal page's single font standard: one family (the Odoo-style system-sans stack) and one text size,
//     0.85rem, for every text component on the page (inputs/labels, table cells, status wordmark, pagination,
//     dialogs, tooltips, dropdown menus) — no more mixed 0.8rem/theme-default (0.8125–0.9375rem) sizes. The
//     page title (h5) keeps the theme's heading rank; the app-wide shared history panel stays out of scope.
const JOURNAL_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const JOURNAL_TEXT_FONT_SIZE = '0.85rem'
const journalTextSx = { fontFamily: JOURNAL_TEXT_FONT_FAMILY, fontSize: JOURNAL_TEXT_FONT_SIZE }

// VI: Menu thả xuống tắt hiệu ứng Grow mặc định (transitionDuration 0) để text các item không co giãn/dịch
//     chuyển trong lúc xổ menu; item vẫn dùng chuẩn font duy nhất của trang.
// EN: Dropdown menus disable the default Grow transition (transitionDuration 0) so item text does not
//     scale/shift while opening; items keep the page's single font standard.
const journalSelectMenuProps = { transitionDuration: 0, sx: { '& .MuiMenuItem-root': journalTextSx } }
const journalTooltipSlotProps = { tooltip: { sx: journalTextSx } }
const journalDialogSx = { '& .MuiDialogTitle-root, & .MuiTypography-root, & .MuiButton-root': journalTextSx }

// VI: Số bút toán hiển thị trên mỗi trang (20/trang như các trang hệ thống); đồng thời là limit gửi BE cho mỗi
//     lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Journal entries per page (20/page like the system pages); also the per-call limit sent to the BE, so each
//     fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Một dòng danh sách bút toán (GET /acc/journal-entries) — mirror các cột list view account.move của Odoo:
//     ngày, số chứng từ, sổ nhật ký, đối tác, tham chiếu, tổng tiền, trạng thái.
// EN: One journal-entry list row (GET /acc/journal-entries) — mirrors Odoo's account.move list columns:
//     date, entry number, journal, partner, reference, total amount, state.
type JournalEntrySummaryType = {
  id: number
  name?: string | null
  date?: string | null
  journalId?: number | null
  journalName?: string | null
  partnerId?: number | null
  partnerName?: string | null
  ref?: string | null
  state?: string | null
  amountTotal?: number | string | null

  // VI: Danh sách KHÔNG có cột trạng thái thanh toán (payment_state) — trường này chỉ có ý nghĩa với hoá đơn
  //     (một tập con nhỏ các chứng từ), không phải bút toán nào cũng có; trạng thái thanh toán của INV xem ở
  //     dải băng góc dưới-phải trang chi tiết. BE vẫn trả paymentState trong DTO danh sách, FE không dùng ở đây.
  // EN: The list deliberately has NO payment-state column (payment_state) — that field is meaningful only for
  //     invoices (a small subset of documents), not for every journal entry; an INV's payment status lives on
  //     the bottom-right corner ribbon of the detail page. The BE still returns paymentState here; FE ignores it.
}

type JournalType = {
  id: number
  name?: string | null
  code?: string | null
  type?: string | null
}

// VI: Cột Trạng thái ở danh sách dùng wordmark dùng chung ListStatusWordmark (định dạng 1 khối bo góc 3px,
//     cao 21px + padding dưới 1px, đệm ngang 7px — sao chép từ wordmark cục bộ trước đây của trang này và nay
//     dùng chung cho các trang danh sách đã áp chuẩn) hiện NGUYÊN giá trị state API trả về, không map nhãn/
//     chuẩn hoá/fallback. Wordmark 3 đoạn ở trang chi tiết giữ nguyên như cũ.
// EN: The list's Status column uses the shared ListStatusWordmark (single-block format: 3px corners, 21px tall
//     + '1px' bottom padding, 7px horizontal padding — copied from this page's former local wordmark and now
//     shared by the list pages that adopted the standard), displaying the RAW state value returned by the API
//     with no label mapping/case normalisation/fallback. The detail page's 3-segment wordmark stays as before.

// VI: Định dạng ngày yyyy-mm-dd của BE sang dd/mm/yyyy của Việt Nam.
// EN: Formats the BE yyyy-mm-dd date to Vietnamese dd/mm/yyyy.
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

// VI: Danh sách bút toán (journal entries) từ ERP Java (GET /acc/journal-entries) theo sườn phân trang
//     server-driven dùng chung như các trang hệ thống (useServerPagination + cache trang + prefetch):
//     mỗi lần gọi chỉ tải một trang, chuyển trang luôn tải lại từ BE.
// EN: Journal-entry list from the Java ERP (GET /acc/journal-entries) on the shared server-driven pagination
//     skeleton like the system pages (useServerPagination + page cache + prefetch): each fetch loads exactly
//     one page, and page changes always refetch from the BE.
const ButToanList = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột chỉ ẩn hiển thị — dữ liệu state nguyên vẹn, không persist (không lưu lựa chọn).
  // EN: Column show/hide only hides display — state data stays intact, nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  // VI: Độ rộng cột kéo-được của bảng danh sách (kéo mép phải ô tiêu đề, lưu localStorage như panel lịch sử;
  //     cột chọn-cột cuối giữ bề rộng cố định 48 trong defaults nhưng không kéo được). Cột STT thuộc
  //     fixedColumnKeys: cố định 52 (chuẩn STT chung cho mọi bảng có cột STT), không kéo trực tiếp được và
  //     không đổi khi kéo các cột khác.
  // EN: Resizable column widths of the list table (drag a header cell's right edge, persisted to localStorage
  //     like the history panel; the trailing column-picker column keeps its fixed 48 width in defaults but is
  //     not resizable). The STT column is in fixedColumnKeys: fixed at 52 (the shared STT standard for every
  //     table with an STT column), cannot be dragged directly and does not change when other columns are
  //     dragged.
  const listColumnWidths = useResizableColumnWidths(
    'txu-buttoan-list-column-widths-v2',
    {
      stt: 52,
      date: 115,
      entryNumber: 165,
      journal: 165,
      partner: 230,
      ref: 180,
      amountTotal: 175,
      state: 140,
      actions: 95,
      picker: 48
    },
    ['stt', 'picker']
  )

  const visibleListColumnKeys = [
    'stt',
    ...(isColumnVisible('date') ? ['date'] : []),
    ...(isColumnVisible('entryNumber') ? ['entryNumber'] : []),
    ...(isColumnVisible('journal') ? ['journal'] : []),
    ...(isColumnVisible('partner') ? ['partner'] : []),
    ...(isColumnVisible('ref') ? ['ref'] : []),
    ...(isColumnVisible('amountTotal') ? ['amountTotal'] : []),
    ...(isColumnVisible('state') ? ['state'] : []),
    'actions'
  ]

  const renderedListColumnKeys = [...visibleListColumnKeys, 'picker']

  // VI: Chỉ giữ các dòng của trang hiện tại tải từ BE (tối đa PAGE_SIZE bản ghi) — không giữ toàn bộ danh sách trong trình duyệt.
  // EN: Only the current page's rows loaded from the BE are kept (at most PAGE_SIZE records) — the full list never lives in the browser.
  const [entries, setEntries] = useState<JournalEntrySummaryType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)

  // VI: Cache các trang đã tải (tối đa 20 trang LRU, hết hạn theo TTL) để quay lại trang cũ/prefetch hiển thị ngay không gọi lại BE.
  // EN: Cache of loaded pages (at most 20 LRU pages, TTL expiry) so revisiting a page/prefetched page renders instantly without refetching.
  const serverPageCache = useServerPageCache<JournalEntrySummaryType>(20)

  // VI: Bộ đếm lần tải để bỏ qua kết quả của các lần gọi cũ về muộn (vd gõ tìm kiếm liên tục/đổi trang nhanh) không ghi đè trang mới hơn.
  // EN: Fetch sequence counter to discard late results from superseded calls (e.g. continuous typing/fast page changes) so they cannot overwrite newer pages.
  const journalEntryListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [journalFilter, setJournalFilter] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')
  const [journals, setJournals] = useState<JournalType[]>([])
  const [entryToDelete, setEntryToDelete] = useState<JournalEntrySummaryType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Khóa cache của một trang bút toán theo toàn bộ bộ lọc hiện tại + pageSize + số trang.
  // EN: Cache key of a journal-entry page under the current filters + pageSize + page number.
  const journalEntryPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey([
      'journalEntries',
      keyword.trim(),
      journalFilter,
      stateFilter,
      dateFrom,
      dateTo,
      PAGE_SIZE,
      targetPage
    ])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): chỉ xin PAGE_SIZE bản ghi của
  //     trang đó (limit/offset/q/journalId/state/dateFrom/dateTo) — BE trả total sau lọc trong cùng một lần gọi.
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): request only
  //     PAGE_SIZE records of that page (limit/offset/q/journalId/state/dateFrom/dateTo) — the BE returns the filtered total in the same call.
  const fetchJournalEntryPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<JournalEntrySummaryType>> => {
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String(Math.max(0, (targetPage - 1) * PAGE_SIZE))
    })

    if (keyword.trim()) query.set('q', keyword.trim())
    if (journalFilter) query.set('journalId', journalFilter)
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

    // VI: ERP bọc response trong ApiResponse { success, message, data: { items, total } }
    // EN: ERP wraps responses in ApiResponse { success, message, data: { items, total } }
    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
    }

    const items = (json?.data?.items ?? []) as JournalEntrySummaryType[]

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  // VI: Tải danh sách sổ nhật ký cho bộ lọc (dữ liệu phụ) — lỗi ở nguồn này không được làm hỏng danh sách bút toán.
  // EN: Load the journal list for the filter (auxiliary data) — a failure here must not break the entry list.
  const loadJournals = async () => {
    try {
      const res = await fetch(`${erpUrl}/api/config/journals?limit=100&offset=0`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      if (res.ok) {
        const json = await res.json()

        setJournals((json?.data?.items ?? []) as JournalType[])
      }
    } catch {
      // VI: Bỏ qua — bộ lọc sổ nhật ký sẽ chỉ còn lựa chọn "Tất cả sổ".
      // EN: Ignore — the journal filter keeps only the "All journals" choice.
    }
  }

  // VI: Tải trước (prefetch) các trang kề trong nền sau khi một trang đã hiển thị thành công, để lần chuyển trang kế tiếp
  //     vào/ra các trang này gần như tức thì; lỗi prefetch bị bỏ qua (không hiện lỗi, không spinner) và không ghi đè trang đang xem.
  // EN: Prefetch neighbouring pages in the background after a page renders successfully, so the next move to/from them is near-instant;
  //     prefetch failures are ignored (no error, no spinner) and never overwrite the page being viewed.
  const prefetchJournalEntryPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = journalEntryPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchJournalEntryPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++journalEntryListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = journalEntryPageCacheKey(requestedPage, keyword)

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

        setEntries(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchJournalEntryPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      // VI: runOnce khử trùng lặp: nếu trang này đang được prefetch dở thì dùng chung request đó thay vì gọi BE lần hai.
      // EN: runOnce deduplicates: if this page is mid-prefetch, share that request instead of calling the BE again.
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchJournalEntryPage(requestedPage, keyword),
        options.forceRefresh
      )

      // VI: Bỏ qua kết quả của lần tải cũ đã bị thay thế bởi lần tải mới hơn trong lúc chờ mạng.
      // EN: Discard this result if a newer fetch has superseded it while waiting on the network.
      if (requestSeq !== journalEntryListRequestSeqRef.current) return

      // VI: Chốt trang hợp lệ theo total mới (vd trang vừa trống sau khi xóa dòng cuối): khác trang đã xin thì tải lại đúng trang đã chốt.
      // EN: Settle the valid page from the fresh total (e.g. the page just emptied by a deletion): if it differs from the requested page, refetch the settled page.
      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setEntries(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchJournalEntryPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== journalEntryListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setEntries([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === journalEntryListRequestSeqRef.current) {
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
  }, [searchText, journalFilter, stateFilter, dateFrom, dateTo])

  useEffect(() => {
    void loadJournals()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  // VI: Xóa bút toán chỉ áp cho bút toán ĐÃ HỦY (nháp chưa hủy thì chưa xóa được — phải hủy trước ở trang chi
  //     tiết): DELETE /acc/journal-entries/{id}.
  // EN: Deleting applies only to CANCELLED entries (an uncancelled draft cannot be deleted yet — cancel it first
  //     on the detail page): DELETE /acc/journal-entries/{id}.
  async function handleDelete() {
    if (!entryToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/acc/journal-entries/${entryToDelete.id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = entryToDelete.name ?? `#${entryToDelete.id}`

      setEntryToDelete(null)

      // VI: Xóa xong làm mất hiệu lực toàn bộ cache trang để không hiển thị lại dữ liệu trước khi xóa từ cache/prefetch.
      // EN: Invalidate the whole page cache after deletion so pre-delete data is never shown again from cache/prefetch.

      serverPageCache.invalidate()

      // VI: Tải lại trang hiện tại (bỏ qua cache); nếu trang này vừa trống (xóa dòng cuối của trang cuối), loadData tự lùi về trang hợp lệ cuối cùng.
      // EN: Reload the current page (bypassing cache); if it just emptied (deleted the last row of the last page), loadData falls back to the last valid page.
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.deletedCancelledJournalEntry(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteEntryFailed)
      setEntryToDelete(null)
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

        // VI: Ô nhập liệu và nhãn dùng chuẩn font duy nhất của trang bút toán (system-sans, 0.85rem).
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) — thanh cuộn nằm trong vùng bảng bên dưới, trang chính không cuộn.
        // EN: Inputs and labels use the journal page's single font standard (system-sans, 0.85rem).
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report pages) — the scrollbar lives in the table area below; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            JOURNAL_TEXT_FONT_FAMILY,
          fontSize: JOURNAL_TEXT_FONT_SIZE
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.journalEntry}</Typography>
        </Box>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* VI: Cụm nút Tải lại + Tạo mới bút toán đặt ở hàng tiêu đề, ngay bên TRÁI nút đóng/mở panel lịch sử (ngăn cách bằng dấu ngắt dọc; thay
              vì Tạo mới ở header tách xa phía trên), cùng định dạng sắp xếp của trang danh sách sản phẩm: IconButton
              viền divider, hộp 32x32 (size small, icon 20px) — nhãn đầy đủ ở tooltip + aria-label; Tải lại bọc span
              và hiện spinner 20px lúc đang tải.
              EN: Reload + Create-journal-entry buttons grouped side by side on the title row, immediately LEFT of the history-panel toggle (separated by a vertical divider; instead of Create alone in the header above), in the same arrangement as the product
              list page: bordered divider IconButton, 32x32 box (size small, 20px icon) — full labels in tooltip +
              aria-label; Reload is span-wrapped with a 20px spinner while loading. */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Tooltip title={t.reload} slotProps={journalTooltipSlotProps}>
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
            <Tooltip title={t.createJournalEntry} slotProps={journalTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createJournalEntry}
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

      {/* VI: Bộ lọc ngày dùng DatePicker của vuexy, cần LocalizationProvider + AdapterDateFns như README của @mui/x-date-pickers. EN: The date filters use the Vuexy DatePicker, needing LocalizationProvider + AdapterDateFns as per the @mui/x-date-pickers README. */}
      <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        {/* VI: Ô tìm kiếm đứng ĐẦU thanh công cụ (cụm nút hành động đã chuyển lên hàng tiêu đề bên trái nút lịch sử) — rộng 100% trong cột của ô như ô form trang chi tiết (flexBasis chia cột 1→2→3→4→5 theo xs/sm/md/lg/xl đã trừ gap container — mỗi ô chiếm đúng một cột tại vị trí của nó, thanh công cụ ít ô hơn số cột của mốc vẫn để trống các cột cuối hàng như lưới chi tiết), bỏ giới hạn min/max trước các bộ lọc sổ nhật ký/trạng thái/ngày.
            EN: The search box starts the toolbar (the action buttons moved onto the title row to the left of the history toggle) — 100% wide within its detail-form column (flexBasis split 1→2→3→4→5 columns at xs/sm/md/lg/xl with the container gap subtracted — each field occupies exactly one column at its position, and a toolbar with fewer fields than the breakpoint's column count leaves the trailing columns empty like the detail grid), with no min/max limits ahead of the journal/state/date filters. */}
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByDocRefPartnerPh}
          placeholder='VD: STJ/2026…, Vo Van Tung…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.journal}</InputLabel>
          <Select
            label={t.journal}
            value={journalFilter}
            MenuProps={journalSelectMenuProps}
            onChange={event => setJournalFilter(event.target.value)}
          >
            <MenuItem value=''>{t.allJournals}</MenuItem>
            {journals.map(journal => (
              <MenuItem key={journal.id} value={String(journal.id)}>
                {journal.name ?? t.journalNumberLabel(journal.id)}
                {journal.code ? ` (${journal.code})` : ''}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.status}</InputLabel>
          <Select
            label={t.status}
            value={stateFilter}
            MenuProps={journalSelectMenuProps}
            onChange={event => setStateFilter(event.target.value)}
          >
            <MenuItem value=''>{t.all}</MenuItem>
            <MenuItem value='draft'>{t.draftParen}</MenuItem>
            <MenuItem value='posted'>{t.postedParen}</MenuItem>
            <MenuItem value='cancel'>{t.cancelledParen}</MenuItem>
          </Select>
        </FormControl>
        {/* VI: Hai ô từ/đến ngày (fromDate/toDate) dùng DatePicker của vuexy (@mui/x-date-pickers)
            thay TextField type='date' mặc định; giá trị vẫn là chuỗi 'YYYY-MM-DD' nên dateFrom/dateTo
            và query param dateFrom/dateTo giữ nguyên. EN: The from/to date fields use the Vuexy
            DatePicker (@mui/x-date-pickers) instead of the default native date TextField; values stay
            'YYYY-MM-DD' strings so dateFrom/dateTo and the dateFrom/dateTo query params are unchanged. */}
        <DatePicker
          label={t.fromDate}
          value={dateFrom ? parseISO(dateFrom) : null}
          onChange={newValue => {
            // VI: Chỉ ghi chuỗi YYYY-MM-DD khi ngày hợp lệ; xóa/giá trị không hợp lệ thì xóa bộ lọc.
            // EN: Only store a YYYY-MM-DD string for a valid date; clear/invalid input clears the filter.
            if (newValue && isValid(newValue)) setDateFrom(format(newValue, 'yyyy-MM-dd'))
            else if (!newValue) setDateFrom('')
          }}
          format='yyyy-MM-dd'
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
        />
        <DatePicker
          label={t.toDate}
          value={dateTo ? parseISO(dateTo) : null}
          onChange={newValue => {
            if (newValue && isValid(newValue)) setDateTo(format(newValue, 'yyyy-MM-dd'))
            else if (!newValue) setDateTo('')
          }}
          format='yyyy-MM-dd'
          slotProps={{ textField: { size: 'small', fullWidth: true } }}
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
        />
      </Box>
      </LocalizationProvider>

      {error && (
        <Alert severity='error' sx={{ mb: 3, ...journalTextSx }}>
          {error}
        </Alert>
      )}
      {notice && (
        <Alert severity='success' sx={{ mb: 3, ...journalTextSx }} onClose={() => setNotice('')}>
          {notice}
        </Alert>
      )}

      {/* VI: Chỉ hiện spinner toàn bảng khi chưa có dữ liệu nào (lần tải đầu); các lần tải trang/filter sau giữ bảng cũ hiển thị
          (keepPreviousData) — bảng mờ đi và thanh phân trang bị khóa trong lúc chờ trang mới, tránh chớp màn hình khi chuyển trang.
          EN: Show the full-table spinner only when there is no data yet (first load); later page/filter loads keep the previous
          table visible (keepPreviousData) — the table dims and pagination locks while the new page loads, avoiding flicker on page changes. */}
      {loading && entries.length === 0 ? (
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
                // VI: Ô bảng dùng chuẩn font duy nhất của trang bút toán (system-sans, 0.85rem) và màu chữ đậm nhất (đen theme sáng, trắng theme tối) như các trang báo cáo.
                // EN: Table cells use the journal page's single font standard (system-sans, 0.85rem) and strongest text color (black in light theme, white in dark) like the report pages.
                tableLayout: 'fixed',
                width: '100%',

                // VI: Nét chấm mịn dọc phân cách từng cột (mẫu lưới Chấm công), màu nhạt hơn đường kẻ dòng mặc định
                //     (divider alpha 0.12; chấm dùng 0.08): borderCollapse separate để viền chấm hiển thị đúng như
                //     khai báo thay vì bị mô hình gộp viền nuốt mất. Ngoại lệ cột đứng ngay trước cột nút "Chọn cột
                //     hiển thị" (ô cuối bảng) không có nét chấm ở ranh giới này — selector loại trừ ô áp chót đang
                //     render nên tự thích ứng khi ẩn/hiện cột. Gạch ngang trên cùng đúng định dạng đường kẻ dòng
                //     (1px solid divider); hai đầu trái/phải không đóng bằng gạch dọc.
                // EN: Fine dotted vertical separators between columns (the attendance-grid pattern), in a color
                //     lighter than the default row lines (divider alpha 0.12; dots use 0.08): borderCollapse
                //     separate so the dotted borders render as declared instead of being swallowed by the collapsing
                //     model. Exception: the column right before the "Choose displayed columns" button column (the
                //     table's last cell) gets no dotted line at that boundary — the selector excludes the rendered
                //     penultimate cell, so it adapts as columns are hidden/shown. The top rule matches the row-line
                //     format (1px solid divider); neither end is closed with a vertical rule.
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTableCell-root:not(:last-of-type):not(:nth-last-of-type(2))': {
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                },
                '& .MuiTableCell-root': {
                  fontSize: JOURNAL_TEXT_FONT_SIZE,
                  fontFamily:
                    JOURNAL_TEXT_FONT_FAMILY,
                  color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
                  overflow: 'hidden'
                }
              })}
            >
              {/* VI: Cột chọn-cột cuối cố định 48px không resize (các cột dữ liệu vẫn kéo độ rộng như cũ). EN: Fixed 48px picker column, no resizing (data columns keep resizing). */}
              <colgroup>
                {visibleListColumnKeys.map(key => (
                  <col
                    key={key}
                    style={{ width: `${listColumnWidths.getColumnPercent(key, renderedListColumnKeys)}%` }}
                  />
                ))}
                <col style={{ width: 48 }} />
              </colgroup>
              <TableHead>
                <TableRow>
                  {/* VI: Cột STT cố định độ rộng hiện tại: không có đường kéo độ rộng và không tham gia phần bù khi
                      kéo các cột khác (fixedColumnKeys). Vẫn dùng ResizableTableCell không kéo để ô mang
                      data-txu-col làm mốc đo cho hook.
                      EN: The STT column's width is fixed at its current value: no resize divider and no part in
                      the compensation when other columns are dragged (fixedColumnKeys). It still uses a
                      non-resizable ResizableTableCell so the cell carries data-txu-col as the hook's measure
                      baseline. */}
                  <ResizableTableCell columnKey='stt' align='center'>
                    STT
                  </ResizableTableCell>
                  {isColumnVisible('date') && (
                    <ResizableTableCell
                      columnKey='date'
                      resizeAriaLabel={t.resizeDateColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.date}</ResizableTableCell>
                  )}
                  {isColumnVisible('entryNumber') && (
                    <ResizableTableCell
                      columnKey='entryNumber'
                      resizeAriaLabel={t.resizeDocumentNumberColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.documentNumber}</ResizableTableCell>
                  )}
                  {isColumnVisible('journal') && (
                    <ResizableTableCell
                      columnKey='journal'
                      resizeAriaLabel={t.resizeJournalColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.journal}</ResizableTableCell>
                  )}
                  {isColumnVisible('partner') && (
                    <ResizableTableCell
                      columnKey='partner'
                      resizeAriaLabel={t.dragResizePartnerColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.partner}</ResizableTableCell>
                  )}
                  {isColumnVisible('ref') && (
                    <ResizableTableCell
                      columnKey='ref'
                      resizeAriaLabel={t.dragResizeReferenceColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.reference}</ResizableTableCell>
                  )}
                  {isColumnVisible('amountTotal') && (
                    <ResizableTableCell
                      columnKey='amountTotal'
                      align='right'
                      resizeAriaLabel={t.resizeTotalAmountColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.totalAmount}</ResizableTableCell>
                  )}
                  {isColumnVisible('state') && (
                    <ResizableTableCell
                      columnKey='state'
                      align='center'
                      resizeAriaLabel={t.resizeStatusColumn}
                      onResizePointerDown={(event, key) => listColumnWidths.startColumnResize(event, key, visibleListColumnKeys)}
                    >{t.status}</ResizableTableCell>
                  )}
                  {/* VI: Cột Thao tác nằm ngay trước cột chọn-cột nên không có đường kéo độ rộng tại ranh giới này
                      (cột vẫn tham gia colgroup/compensation như các cột khác).
                      EN: The Actions column sits right before the column-picker column, so there is no resize
                      divider at this boundary (the column still takes part in the colgroup/compensation). */}
                  <ResizableTableCell columnKey='actions' align='center'>{t.actions}</ResizableTableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'date', label: t.date },
                      { key: 'entryNumber', label: t.documentNumber },
                      { key: 'journal', label: t.journal },
                      { key: 'partner', label: t.partner },
                      { key: 'ref', label: t.reference },
                      { key: 'amountTotal', label: t.totalAmount },
                      { key: 'state', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                    popoverTextSx={journalTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {/* VI: Cột đầu là STT (số thứ tự trong danh sách đã lọc), KHÔNG hiện id thật của bút toán;
                    id thật chỉ dùng cho các thao tác xử lý bên dưới (key của dòng, mở chi tiết, xóa bút toán đã hủy).
                    entries chỉ chứa một trang tải từ BE nên STT = offset của trang hiện tại + vị trí trong trang + 1
                    (pagination.rowNumber) — liên tục đúng qua các trang dù tổng số bản ghi lớn tới đâu.
                    EN: The first column is STT (row number within the filtered list), NOT the entry's real id;
                    the real id is used only by the handlers below (row key, open detail, cancelled-entry deletion).
                    entries holds only one BE-loaded page, so STT = current page offset + in-page index + 1
                    (pagination.rowNumber) — continuous and correct across pages however large the total gets. */}
                {entries.map((entry, entryIndex) => {
                  return (
                    <TableRow key={entry.id} hover onClick={() => openDetail(entry.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center'>{pagination.rowNumber(entryIndex)}</TableCell>
                      {isColumnVisible('date') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(entry.date)}</TableCell>
                      )}
                      {isColumnVisible('entryNumber') && (
                        <TableCell sx={{ fontWeight: 500 }}>{entry.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('journal') && (
                        <TableCell>
                          {entry.journalName ?? (entry.journalId != null ? t.journalNumber(entry.journalId) : '—')}
                        </TableCell>
                      )}
                      {isColumnVisible('partner') && <TableCell>{entry.partnerName ?? '—'}</TableCell>}
                      {isColumnVisible('ref') && <TableCell>{entry.ref ?? '—'}</TableCell>}
                      {isColumnVisible('amountTotal') && (
                        <TableCell align='right' sx={{ fontWeight: 500 }}>
                          {formatMoney(entry.amountTotal)}
                        </TableCell>
                      )}
                      {/* VI: Cột Trạng thái dạng wordmark một khối chữ nhật bo góc 3px ôm sát text, chỉ hiện trạng thái hiện tại
                          của dòng thay chip viền dạng nút — chỉ hiển thị, không phải nút bấm; click cả dòng vẫn
                          mở chi tiết như cũ. Ô này không đặt đệm/margin riêng cho wordmark (giữ đệm chuẩn của bảng);
                          các số đo đã chỉnh là text so với lề của chính khối wordmark — xem ListStatusWordmark.
                          EN: The Status column is a single-block 3px-radius rectangular wordmark hugging its text, showing only the
                          row's current state instead of a button-like outlined chip — display only, not a
                          button; whole-row clicks still open the detail as before. */}
                      {isColumnVisible('state') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          <ListStatusWordmark value={entry.state} ariaLabelPrefix={t.journalStatusAria} />
                        </TableCell>
                      )}
                      <TableCell align='center' onClick={event => event.stopPropagation()}>
                        {/* VI: Chỉ bút toán ĐÃ HỦY mới xóa được (nháp phải hủy trước ở trang chi tiết) — các trạng
                            thái khác không hiện nút xóa.
                            EN: Only CANCELLED entries can be deleted (a draft must be cancelled first on the detail
                            page) — other states show no delete button. */}
                        {entry.state === 'cancel' && (
                          <Tooltip title={t.deleteCancelledEntry} slotProps={journalTooltipSlotProps}>
                            <IconButton
                              color='error'
                              size='small'
                              aria-label={t.deleteJournalEntry(entry.name ?? entry.id)}
                              onClick={() => setEntryToDelete(entry)}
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
                {entries.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noJournalEntriesMatchFilter}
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
        open={entryToDelete !== null}
        onClose={() => !deleting && setEntryToDelete(null)}
        sx={journalDialogSx}
      >
        <DialogTitle>{t.deleteEntryTitle}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteJournalEntryPrefix}{' '}
            <strong>{entryToDelete?.name ?? (entryToDelete ? `#${entryToDelete.id}` : '')}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.journalEntryDeleteListNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setEntryToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteEntryTitle}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default ButToanList
