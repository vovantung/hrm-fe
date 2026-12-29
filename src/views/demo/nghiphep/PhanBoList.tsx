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
  filterAllocationTypes,
  formatAllocationQty,
  formatAllocationRemaining,
  formatDateDmY,
  type TimeOffAllocationRecordType,
  type WorkEntryTypeRowType
} from './timeOffUtils'

// VI: Số phân bổ hiển thị trên mỗi trang (20/trang như các trang danh sách chuẩn ngoài Nhân viên);
//     đồng thời là limit gửi BE cho mỗi lần gọi search phân bổ.
// EN: Allocations per page (20/page like the standard list pages other than Employees); also the
//     per-call limit sent to the BE allocation search.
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

// VI: Nút thao tác nhanh trong dòng thu gọn đúng cao 21px (bằng wordmark Trạng thái) như
//     TaiKhoanList để độ cao dòng giữ nguyên 34.5px.
// EN: In-row quick-action buttons compacted to exactly 21px tall (matching the Status wordmark) like
//     TaiKhoanList, keeping rows at 34.5px.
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
  { value: 'validate1', label: t.approvedStep2 },
  { value: 'validate', label: t.approved },
  { value: 'refuse', label: t.refused }
]

// VI: Danh sách phân bổ ngày nghỉ (`hr.leave.allocation`) theo sườn phân trang server dùng chung,
//     dữ liệu từ GET /hrm/hr/time-offs/allocations/search — tương đương action "Allocations" (913)
//     của Odoo đã đối chiếu live trên txu1 (kanban/list/form, nút Phê duyệt/Xác thực, Từ chối trên dòng).
// EN: Leave allocation list (`hr.leave.allocation`) on the shared server-pagination skeleton, data
//     from GET /hrm/hr/time-offs/allocations/search — equivalent to Odoo's "Allocations" action
//     (913) verified live on txu1 (kanban/list/form with per-row Approve/Validate and Refuse buttons).
const PhanBoList = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  const [records, setRecords] = useState<TimeOffAllocationRecordType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)
  const serverPageCache = useServerPageCache<TimeOffAllocationRecordType>(20)
  const listRequestSeqRef = useRef(0)

  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [stateFilter, setStateFilter] = useState<string>('')
  const [workEntryTypeFilter, setWorkEntryTypeFilter] = useState<string>('')
  const [workEntryTypes, setWorkEntryTypes] = useState<WorkEntryTypeRowType[]>([])
  const [actingId, setActingId] = useState<number | null>(null)

  // VI: Danh mục loại công yêu cầu phân bổ cho ô lọc (đọc một lần, lỗi danh mục thì ô lọc trống).
  // EN: Allocation-required work-entry catalog for the type filter (loaded once; failures leave it empty).
  useEffect(() => {
    let cancelled = false

    fetchAllMasterDataRows<WorkEntryTypeRowType>(erpUrl, 'work-entry-types')
      .then(rows => {
        if (!cancelled) setWorkEntryTypes(filterAllocationTypes(rows))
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
    buildServerPageCacheKey(['time-off-allocations', keyword.trim(), stateFilter, workEntryTypeFilter, PAGE_SIZE, targetPage])

  const fetchRecordPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<TimeOffAllocationRecordType>> => {
    const query = new URLSearchParams({
      limit: String(PAGE_SIZE),
      offset: String((targetPage - 1) * PAGE_SIZE),
      sortBy: 'dateFrom',
      sortDir: 'desc'
    })

    if (keyword.trim()) query.set('q', keyword.trim())
    if (stateFilter) query.set('state', stateFilter)
    if (workEntryTypeFilter) query.set('workEntryTypeId', workEntryTypeFilter)

    const res = await fetch(`${erpUrl}/hrm/hr/time-offs/allocations/search?${query.toString()}`, {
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

    const items = (json?.items ?? json?.data?.items ?? []) as TimeOffAllocationRecordType[]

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
          ? t.erpJavaNotRunningAllocationSearchError(exception.message, erpUrl)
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

  // VI: Thao tác nhanh trên dòng như nút Phê duyệt/Xác thực (action_approve) và Từ chối
  //     (action_refuse) của list phân bổ Odoo; điều kiện hiện nút theo cờ can_* BE trả (rơi xuống
  //     suy từ trạng thái + kiểu duyệt khi BE cũ chưa trả cờ). Lỗi BE hiện nguyên văn ở Alert.
  // EN: Quick row actions like the Odoo allocation list's Approve/Validate (action_approve) and
  //     Refuse (action_refuse) buttons; visibility follows the BE can_* flags (falling back to
  //     state+validation-type derivation when an older BE omits them). BE errors surface verbatim.
  async function runQuickAction(record: TimeOffAllocationRecordType, action: 'approve' | 'refuse') {
    setActingId(record.id)
    setError('')
    setNotice('')

    try {
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/allocations/${record.id}/${action}`, {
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
          ? t.approvedAllocationOfEmployee(record.employeeName ?? `#${record.employeeId}`)
          : t.rejectedAllocationOfEmployee(record.employeeName ?? `#${record.employeeId}`)
      )
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.operationFailed)
    } finally {
      setActingId(null)
    }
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
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.leaveAllocationDoc}</Typography>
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
            <Tooltip title={t.createAllocation} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createAllocation}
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
          label={t.searchByLeaveTypePh}
          placeholder='VD: Annual Leave, 2026…'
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
          <InputLabel>{t.allocationType}</InputLabel>
          <Select
            label={t.allocationType}
            value={workEntryTypeFilter}
            onChange={event => setWorkEntryTypeFilter(event.target.value)}
          >
            <MenuItem value=''>{t.allTypesWord}</MenuItem>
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
                  <TableCell>{t.department}</TableCell>
                  <TableCell>{t.allocationType}</TableCell>
                  <TableCell>{t.titleLabel}</TableCell>
                  <TableCell>{t.validFrom}</TableCell>
                  <TableCell>{t.validUntil}</TableCell>
                  <TableCell>{t.allocationQty}</TableCell>
                  <TableCell>{t.remaining}</TableCell>
                  <TableCell align='center'>{t.status}</TableCell>
                  <TableCell align='center'>{t.actions}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {records.map((record, recordIndex) => {
                  const stateKey = (record.state ?? '').trim().toLowerCase()
                  const both = (record.validationType ?? '').trim().toLowerCase() === 'both'
                  const canApprove = record.canApprove ?? (both && (stateKey === 'confirm' || stateKey === 'refuse'))
                  const canValidate = record.canValidate ?? (stateKey === 'validate1' || (stateKey === 'confirm' && !both))

                  const canRefuse =
                    record.canRefuse ?? (stateKey === 'confirm' || stateKey === 'validate1' || stateKey === 'validate')

                  const approveLabel = canApprove ? t.approvalLabel : t.validationLabel

                  return (
                    <TableRow key={record.id} hover onClick={() => openDetail(record.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(recordIndex)}</TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>{record.employeeName ?? t.employeeByRecordId(record.employeeId)}</TableCell>
                      <TableCell>{record.departmentName ?? '—'}</TableCell>
                      <TableCell>
                        {record.workEntryTypeName ?? t.recordWorkEntryTypeLabel(record.workEntryTypeId)}
                        {record.workEntryTypeCode ? ` (${record.workEntryTypeCode})` : ''}
                      </TableCell>
                      <TableCell>{record.nameValidity ?? record.name ?? '—'}</TableCell>
                      <TableCell>{record.dateFrom ? formatDateDmY(locale, record.dateFrom.slice(0, 10)) : '—'}</TableCell>
                      <TableCell>{record.dateTo ? formatDateDmY(locale, record.dateTo.slice(0, 10)) : t.unlimitedLabel}</TableCell>
                      <TableCell>{formatAllocationQty(locale, record)}</TableCell>
                      <TableCell>{formatAllocationRemaining(locale, record)}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <ListStatusWordmark value={record.state} ariaLabelPrefix={t.allocationStatusLabel} />
                      </TableCell>
                      <TableCell align='center' onClick={event => event.stopPropagation()}>
                        {canApprove || canValidate || canRefuse ? (
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                            {(canApprove || canValidate) && (
                              <Tooltip title={approveLabel} slotProps={listTooltipSlotProps}>
                                <span>
                                  <IconButton
                                    color='success'
                                    size='small'
                                    sx={rowActionButtonSx}
                                    disabled={actingId === record.id}
                                    aria-label={t.approveAllocationRecordLabel(approveLabel, record.id)}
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
                            )}
                            {canRefuse && (
                              <Tooltip title={t.reject} slotProps={listTooltipSlotProps}>
                                <span>
                                  <IconButton
                                    color='error'
                                    size='small'
                                    sx={rowActionButtonSx}
                                    disabled={actingId === record.id}
                                    aria-label={t.rejectAllocationRecordLabel(record.id)}
                                    onClick={() => void runQuickAction(record, 'refuse')}
                                >
                                  <i className='tabler-x' />
                                </IconButton>
                              </span>
                            </Tooltip>
                            )}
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
                    <TableCell colSpan={11} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noAllocationsMatchMessage}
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

export default PhanBoList
