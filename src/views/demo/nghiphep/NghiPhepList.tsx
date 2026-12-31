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

// Util Imports (local)
import {
  fetchAllMasterDataRows,
  filterLeaveTypes,
  formatDateDmY,
  formatLeaveDays,
  formatLeaveHours,
  type TimeOffRecordType,
  type WorkEntryTypeRowType
} from './timeOffUtils'

// VI: Số đơn nghỉ hiển thị trên mỗi trang (20/trang như các trang danh sách chuẩn ngoài Nhân viên);
//     đồng thời là limit gửi BE cho mỗi lần gọi search.
// EN: Leave requests per page (20/page like the standard list pages other than Employees); also the
//     per-call limit sent to the BE search.
const PAGE_SIZE = 20

// VI: Định dạng bảng danh sách sao chép từ trang Bút toán (như TaiKhoanList): một chuẩn font duy nhất
//     0.85rem system-sans kiểu Odoo cho ô bảng/ô nhập và Alert/Tooltip gắn với bảng.
// EN: List-table format copied from the journal page (like TaiKhoanList): one Odoo-style system-sans
//     0.85rem standard for table cells/inputs and table-attached Alerts/Tooltips.
const LIST_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const LIST_TEXT_FONT_SIZE = '0.85rem'
const listTextSx = { fontFamily: LIST_TEXT_FONT_FAMILY, fontSize: LIST_TEXT_FONT_SIZE }
const listTooltipSlotProps = { tooltip: { sx: listTextSx } }

// VI: Nút thao tác nhanh trong dòng thu gọn đúng cao 21px (bằng wordmark Trạng thái) như nút xoá của
//     TaiKhoanList (rowDeleteButtonSx) để độ cao dòng giữ nguyên 34.5px.
// EN: In-row quick-action buttons compacted to exactly 21px tall (matching the Status wordmark) like
//     TaiKhoanList's delete button (rowDeleteButtonSx), keeping rows at 34.5px.
const rowActionButtonSx = {
  display: 'flex',
  width: 'fit-content',
  mx: 'auto',
  height: 21,
  paddingTop: 0,
  paddingBottom: 0,
  lineHeight: 1
}

const getStateFilterOptions = (t: ReturnType<typeof useUiText>) => [
  { value: '', label: t.allStatuses },
  { value: 'confirm', label: t.pendingApproval },
  { value: 'validate1', label: t.approvedStep1 },
  { value: 'validate', label: t.approved },
  { value: 'refuse', label: t.refused },
  { value: 'cancel', label: t.cancelledLabel }
]

// VI: Danh sách đơn nghỉ (`hr.leave`) theo sườn phân trang server dùng chung, dữ liệu từ
//     GET /hrm/hr/time-offs/search (PageResponse trần, không envelope). Đây là trang "Ngày nghỉ"
//     dạng danh sách/chi tiết đối chiếu UI duyệt đơn của Odoo (time-off-approval, action 907
//     list/form), còn lưới tháng ở /payroll/time-off là "Tổng quan ngày nghỉ" (F-24).
// EN: Leave request list (`hr.leave`) on the shared server-pagination skeleton, data from
//     GET /hrm/hr/time-offs/search (bare PageResponse, no envelope). This is the list/detail
//     "Leave" page mirroring Odoo's approval UI (time-off-approval, action 907 list/form), while
//     the month grid at /payroll/time-off is the "Leave Overview" (F-24).
const NghiPhepList = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  const [records, setRecords] = useState<TimeOffRecordType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)
  const serverPageCache = useServerPageCache<TimeOffRecordType>(20)
  const listRequestSeqRef = useRef(0)

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [workEntryTypeFilter, setWorkEntryTypeFilter] = useState<string>('')
  const [workEntryTypes, setWorkEntryTypes] = useState<WorkEntryTypeRowType[]>([])
  const [actingId, setActingId] = useState<number | null>(null)

  // VI: Danh mục loại nghỉ cho ô lọc loại công (đọc một lần, lỗi danh mục thì ô lọc trống thay vì chặn trang).
  // EN: Leave-type catalog for the type filter (loaded once; catalog failures leave the filter empty
  //     instead of blocking the page).
  useEffect(() => {
    let cancelled = false

    fetchAllMasterDataRows<WorkEntryTypeRowType>(erpUrl, 'work-entry-types')
      .then(rows => {
        if (!cancelled) setWorkEntryTypes(filterLeaveTypes(rows))
      })
      .catch(() => {
        if (!cancelled) setWorkEntryTypes([])
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const listPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['time-offs', keyword.trim(), stateFilter, workEntryTypeFilter, PAGE_SIZE, targetPage])

  // VI: Tải đúng một trang từ BE (dùng chung cho lần tải hiển thị và prefetch nền): search của BE tự
  //     tính total theo bộ lọc và sắp xếp theo ngày bắt đầu giảm dần (đơn mới nhất trước).
  // EN: Fetch exactly one page from the BE (shared by the visible load and background prefetch): the BE
  //     search computes the filtered total and sorts by request start date descending (newest first).
  const fetchRecordPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<TimeOffRecordType>> => {
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String((targetPage - 1) * PAGE_SIZE),
      sortBy: 'requestDateFrom',
      sortDir: 'desc'
    })

    if (keyword.trim()) query.set('q', keyword.trim())
    if (stateFilter) query.set('state', stateFilter)
    if (workEntryTypeFilter) query.set('workEntryTypeId', workEntryTypeFilter)

    const res = await fetch(`${erpUrl}/hrm/hr/time-offs/search?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    if (!res.ok) {
      throw new Error(t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    const json = await res.json().catch(() => null)

    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
    }

    const items = (json?.items ?? json?.data?.items ?? []) as TimeOffRecordType[]

    return { items, total: Number(json?.totalCount ?? json?.data?.totalCount ?? json?.total ?? json?.data?.total ?? items.length) }
  }

  const prefetchRecordPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = listPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchRecordPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++listRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = listPageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')
    setNotice('')

    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setRecords(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchRecordPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchRecordPage(requestedPage, keyword),
        options.forceRefresh
      )

      if (requestSeq !== listRequestSeqRef.current) return

      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setRecords(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchRecordPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== listRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningSearchError(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setRecords([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === listRequestSeqRef.current) {
        setLoading(false)
      }
    }
  }

  // VI: Debounce tìm kiếm 400ms; đổi từ khóa/bộ lọc đều quay về trang 1 qua effect này (kể cả lần đầu).
  // EN: 400ms search debounce; keyword/filter changes reset to page 1 through this effect (including first mount).
  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(1, searchText)
    }, 400)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, stateFilter, workEntryTypeFilter])

  const handlePageChange = (nextPage: number) => {
    loadData(nextPage, searchText)
  }

  const openDetail = (id: number) => {
    router.push(`${pathname}/${id}`)
  }

  // VI: Thao tác nhanh trên dòng như các nút Phê duyệt/Từ chối ở header list của Odoo (action_approve/
  //     action_refuse) nhưng tại đây duyệt/từ chối từng dòng đang chờ; lỗi BE hiện nguyên văn ở Alert.
  // EN: Quick row actions like Odoo's list-header Approve/Refuse buttons (action_approve/action_refuse),
  //     here per pending row; BE errors surface verbatim in the Alert.
  async function runQuickAction(record: TimeOffRecordType, action: 'approve' | 'refuse') {
    setActingId(record.id)
    setError('')
    setNotice('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/${record.id}/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      serverPageCache.invalidate()
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(
        action === 'approve'
          ? t.approvedLeaveOfEmployee(record.employeeName ?? `#${record.employeeId}`)
          : t.rejectedLeaveOfEmployee(record.employeeName ?? `#${record.employeeId}`)
      )
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.operationFailed)
    } finally {
      setActingId(null)
    }
  }

  const formatDuration = (record: TimeOffRecordType) => {
    const duration = (record.requestDuration ?? '').trim().toLowerCase()

    if (duration === 'specific' || duration === 'hour') return formatLeaveHours(locale, record.numberOfHours)

    return t.recordLeaveDaysLabel(formatLeaveDays(locale, record.numberOfDays))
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
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily: LIST_TEXT_FONT_FAMILY,
          fontSize: LIST_TEXT_FONT_SIZE
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.leaveDate}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
            <Tooltip title={t.createLeave} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createLeave}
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
        <TextField
          size='small'
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}
          label={t.searchByLeavePh}
          placeholder='VD: Vo Van Tung, LEAVE120…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.status}</InputLabel>
          <Select label={t.status} value={stateFilter} onChange={event => setStateFilter(event.target.value)}>
            {getStateFilterOptions(t).map(option => (
              <MenuItem key={option.value || 'all-states'} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size='small' sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' } }}>
          <InputLabel>{t.leaveType}</InputLabel>
          <Select
            label={t.leaveType}
            value={workEntryTypeFilter}
            onChange={event => setWorkEntryTypeFilter(event.target.value)}
          >
            <MenuItem value=''>{t.allLeaveTypesWord}</MenuItem>
            {workEntryTypes.map(wet => (
              <MenuItem key={wet.id} value={String(wet.id)}>
                {wet.name ?? `#${wet.id}`}
                {wet.code ? ` (${wet.code})` : ''}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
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

      {loading && records.length === 0 ? (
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
              overflowY: 'auto',
              overflowX: 'auto',
              opacity: loading ? 0.55 : 1,
              transition: 'opacity 0.15s ease-in-out',
              pointerEvents: loading ? 'none' : 'auto'
            }}
          >
            <Table
              size='small'
              sx={theme => ({
                // VI: Định dạng cột/dòng như bảng Bút toán: gạch trên cùng solid divider, nét chấm dọc alpha 0.08
                //     giữa các cột (nhạt hơn đường kẻ dòng).
                // EN: Column/row format like the journal tables: solid divider top rule, alpha-0.08 dotted vertical
                //     separators between columns (lighter than the row lines).
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTableCell-root:not(:last-of-type)': {
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                },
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
                  <TableCell>{t.employee}</TableCell>
                  <TableCell>{t.leaveType}</TableCell>
                  <TableCell>{t.fromDate}</TableCell>
                  <TableCell>{t.toDate}</TableCell>
                  <TableCell>{t.duration}</TableCell>
                  <TableCell align='center'>{t.status}</TableCell>
                  <TableCell align='center'>{t.actions}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {records.map((record, recordIndex) => {
                  const stateKey = (record.state ?? '').trim().toLowerCase()
                  const canAct = stateKey === 'confirm' || stateKey === 'validate1'

                  const approveLabel =
                    stateKey === 'confirm' && (record.validationType ?? '').trim().toLowerCase() === 'both'
                      ? t.approvedStep1
                      : t.approveLabel

                  return (
                    <TableRow key={record.id} hover onClick={() => openDetail(record.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(recordIndex)}</TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>{record.employeeName ?? t.employeeByRecordId(record.employeeId)}</TableCell>
                      <TableCell>
                        {record.workEntryTypeName ?? t.recordWorkEntryTypeLabel(record.workEntryTypeId)}
                        {record.workEntryTypeCode ? ` (${record.workEntryTypeCode})` : ''}
                      </TableCell>
                      <TableCell>{record.requestDateFrom ? formatDateDmY(locale, record.requestDateFrom.slice(0, 10)) : '—'}</TableCell>
                      <TableCell>{record.requestDateTo ? formatDateDmY(locale, record.requestDateTo.slice(0, 10)) : '—'}</TableCell>
                      <TableCell>{formatDuration(record)}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <ListStatusWordmark value={record.state} ariaLabelPrefix={t.leaveRequestStatusLabel} />
                      </TableCell>
                      <TableCell align='center' onClick={event => event.stopPropagation()}>
                        {canAct ? (
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                            <Tooltip title={approveLabel} slotProps={listTooltipSlotProps}>
                              <span>
                                <IconButton
                                  color='success'
                                  size='small'
                                  sx={rowActionButtonSx}
                                  disabled={actingId === record.id}
                                  aria-label={t.approveRecordLeaveRequestLabel(approveLabel, record.id)}
                                  onClick={() => void runQuickAction(record, 'approve')}
                                >
                                  {actingId === record.id ? (
                                    <CircularProgress size={16} color='inherit' />
                                  ) : (
                                    <i className='tabler-check' />
                                  )}
                                </IconButton>
                              </span>
                            </Tooltip>
                            <Tooltip title={t.reject} slotProps={listTooltipSlotProps}>
                              <span>
                                <IconButton
                                  color='error'
                                  size='small'
                                  sx={rowActionButtonSx}
                                  disabled={actingId === record.id}
                                  aria-label={t.rejectRecordLeaveRequestLabel(record.id)}
                                  onClick={() => void runQuickAction(record, 'refuse')}
                                >
                                  <i className='tabler-x' />
                                </IconButton>
                              </span>
                            </Tooltip>
                          </Box>
                        ) : (
                          '—'
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
                {records.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noLeaveRequestsMatchMessage}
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

export default NghiPhepList
