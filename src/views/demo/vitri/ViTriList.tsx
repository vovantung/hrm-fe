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
import { useUiText } from '@/hooks/useUiText'

// Hook Imports
import { useServerPagination } from '@/hooks/useServerPagination'
import { useServerPageCache } from '@/hooks/useServerPageCache'

// Component Imports
import ServerPagination from '@/components/erp/ServerPagination'
import ListStatusWordmark from '@/components/erp/ListStatusWordmark'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Util Imports (local)
import { fetchAllMasterDataRows } from '@/views/demo/nghiphep/timeOffUtils'
import type { EmployeeCountRowType, JobRecordType, OptionRowType } from './viTriTypes'

// VI: Số vị trí công việc hiển thị trên mỗi trang (20/trang như các trang danh mục khác); đồng thời là
//     limit gửi BE cho mỗi lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Job positions per page (20/page like the other master-data pages); also the per-call limit sent
//     to the BE, so each fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Định dạng bảng danh sách sao chép từ trang Bút toán (ButToanList): một chuẩn font duy nhất
//     (system-sans kiểu Odoo, 0.85rem) cho ô bảng/ô nhập và các bề mặt gắn với bảng (Alert, Tooltip,
//     dialog xoá) qua các hằng/sx dưới đây thay cho literal rời rạc trước đây.
// EN: List-table format copied from the journal-entry page (ButToanList): a single font standard
//     (Odoo-style system-sans, 0.85rem) for table cells/inputs and the table-attached surfaces
//     (Alert, Tooltip, delete dialog) through the constants/sx below instead of scattered literals.
const LIST_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const LIST_TEXT_FONT_SIZE = '0.85rem'
const listTextSx = { fontFamily: LIST_TEXT_FONT_FAMILY, fontSize: LIST_TEXT_FONT_SIZE }
const listTooltipSlotProps = { tooltip: { sx: listTextSx } }
const listDialogSx = { '& .MuiDialogTitle-root, & .MuiTypography-root, & .MuiButton-root': listTextSx }

// VI: Nút xoá trong dòng thu gọn đúng cao 21px (bằng wordmark Trạng thái) như các trang danh mục khác.
// EN: The in-row delete button is compacted to exactly 21px tall (matching the Status wordmark), like other master-data pages.
const rowDeleteButtonSx = {
  display: 'flex',
  width: 'fit-content',
  mx: 'auto',
  height: 21,
  paddingTop: 0,
  paddingBottom: 0,
  lineHeight: 1
}

// VI: Danh sách vị trí công việc từ ERP Java (GET /api/config/jobs) theo sườn phân trang server-driven
//     dùng chung (useServerPagination + ServerPagination), mirror list action 567 của Odoo (sequence
//     handle, tên, số nhân viên) bổ sung phòng ban/kiểu nhân viên/mục tiêu tuyển theo form.
// EN: Job list from the Java ERP on the shared server-driven pagination skeleton, mirroring Odoo
//     action-567 list (sequence handle, name, employee count) plus form fields (department, type, target).
const ViTriList = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột danh sách chỉ ẩn hiển thị, dữ liệu state nguyên và không lưu localStorage.
  // EN: Column show/hide only hides display; state data stays intact and nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  const [jobs, setJobs] = useState<JobRecordType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)
  const serverPageCache = useServerPageCache<JobRecordType>(20)
  const jobListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [showArchived, setShowArchived] = useState<boolean>(false)
  const [jobToDelete, setJobToDelete] = useState<JobRecordType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Tên phòng ban/kiểu nhân viên theo id + số nhân viên hiện tại của từng vị trí cho các cột hiển
  //     thị — nguồn phụ tải một lần nền; số hiện tại đếm tại FE từ employees theo job_id (đúng nghĩa
  //     trường readonly no_of_employee của Odoo, thay cột vật chất hoá có thể đóng băng ở DB clone),
  //     lỗi chỉ hiện fallback; tổng dự kiến = hiện tại + mục tiêu tuyển như phép tính của Odoo.
  // EN: Department/employee-type names by id + current headcount per job for display columns — one-shot
  //     auxiliary loads; the current count is computed FE-side from employees by job_id (Odoo's readonly
  //     no_of_employee semantics, instead of the possibly frozen materialised column), failures only
  //     show fallbacks; expected total = current + recruitment target per Odoo's compute.
  const [departmentNames, setDepartmentNames] = useState<Record<number, string>>({})
  const [employeeTypeNames, setEmployeeTypeNames] = useState<Record<number, string>>({})
  const [employeeCounts, setEmployeeCounts] = useState<Record<number, number> | null>(null)

  useEffect(() => {
    let cancelled = false

    const loadNames = (model: string, setter: (names: Record<number, string>) => void) => {
      fetchAllMasterDataRows<OptionRowType>(erpUrl, model)
        .then(rows => {
          if (!cancelled) {
            setter(Object.fromEntries(rows.filter(row => row.name).map(row => [row.id, row.name as string])))
          }
        })
        .catch(() => undefined)
    }

    loadNames('departments', setDepartmentNames)
    loadNames('employee-types', setEmployeeTypeNames)
    fetchAllMasterDataRows<EmployeeCountRowType>(erpUrl, 'employees')
      .then(rows => {
        if (cancelled) return

        const counts: Record<number, number> = {}

        for (const row of rows) {
          if (row.job_id != null) counts[row.job_id] = (counts[row.job_id] ?? 0) + 1
        }

        setEmployeeCounts(counts)
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const jobPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['jobs', keyword.trim(), showArchived ? 'archived' : 'active', PAGE_SIZE, targetPage])

  const fetchJobPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<JobRecordType>> => {
    const query = buildMasterDataPageQuery({
      page: targetPage,
      pageSize: PAGE_SIZE,
      q: keyword,
      active: showArchived ? null : true
    })

    const res = await fetch(`${erpUrl}/api/config/jobs?${query.toString()}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    if (!res.ok) {
      throw new Error(t.erpApiHttpErrorAtUrl(res.status, erpUrl))
    }

    const json = await res.json()

    if (json?.success === false) {
      throw new Error(json?.message || t.erpApiError)
    }

    const items = (json?.data?.items ?? []) as JobRecordType[]

    // VI: List Odoo sắp theo sequence handle — trang này sắp lại trong trang hiện tại theo sequence rồi id
    //     (giới hạn đã khai: sắp xếp chỉ trong trang tải về, không đổi thứ tự phân trang server theo id).
    // EN: The Odoo list orders by the sequence handle — this page re-sorts the fetched page by sequence
    //     then id (declared limit: sorting is page-local, server id paging is untouched).
    items.sort((a, b) => {
      const seqA = Number(a.sequence ?? 0)
      const seqB = Number(b.sequence ?? 0)

      return seqA !== seqB ? seqA - seqB : a.id - b.id
    })

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  const prefetchJobPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = jobPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchJobPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++jobListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = jobPageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')
    setNotice('')

    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setJobs(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchJobPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchJobPage(requestedPage, keyword),
        options.forceRefresh
      )

      if (requestSeq !== jobListRequestSeqRef.current) return

      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setJobs(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchJobPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== jobListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setJobs([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === jobListRequestSeqRef.current) {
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
  }, [searchText, showArchived])

  const handlePageChange = (nextPage: number) => {
    loadData(nextPage, searchText)
  }

  const openDetail = (id: number) => {
    router.push(`${pathname}/${id}`)
  }

  // VI: t.delete vị trí = archive qua POST /api/config/jobs/{id}/archive.
  // EN: "Deleting" a job = archive via POST /api/config/jobs/{id}/archive.
  async function handleDelete() {
    if (!jobToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/api/config/jobs/${jobToDelete.id}/archive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = jobToDelete.name ?? `#${jobToDelete.id}`

      setJobToDelete(null)
      serverPageCache.invalidate()
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.deletedJobPositionArchivedMsg(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteJobFailed)
      setJobToDelete(null)
    } finally {
      setDeleting(false)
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
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.jobPositionLabel2}</Typography>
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
            <Tooltip title={t.createJobPosition} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createJobPosition}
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
          label={t.searchByJobPh}
          placeholder='VD: Consultant…'
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControlLabel
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' }}}
          control={
            <Switch checked={showArchived} onChange={event => setShowArchived(event.target.checked)} size='small' />
          }
          label={t.showArchivedJob}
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

      {loading && jobs.length === 0 ? (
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
                  {isColumnVisible('name') && <TableCell>{t.jobPositionName}</TableCell>}
                  {isColumnVisible('department') && <TableCell>{t.department}</TableCell>}
                  {isColumnVisible('employeeType') && <TableCell>{t.employeeClass}</TableCell>}
                  {isColumnVisible('currentEmployees') && <TableCell>{t.currentHeadcount}</TableCell>}
                  {isColumnVisible('recruitmentTarget') && <TableCell>{t.recruitmentTarget}</TableCell>}
                  {isColumnVisible('expectedTotal') && <TableCell>{t.expectedTotal}</TableCell>}
                  {isColumnVisible('status') && <TableCell align='center'>{t.status}</TableCell>}
                  <TableCell align='center'>{t.actions}</TableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'name', label: t.jobPositionName },
                      { key: 'department', label: t.department },
                      { key: 'employeeType', label: t.employeeClass },
                      { key: 'currentEmployees', label: t.currentHeadcount },
                      { key: 'recruitmentTarget', label: t.recruitmentTarget },
                      { key: 'expectedTotal', label: t.expectedTotal },
                      { key: 'status', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                    popoverTextSx={listTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs.map((job, jobIndex) => {
                  const currentCount = employeeCounts === null ? null : (employeeCounts[job.id] ?? 0)
                  const recruitmentTarget = Number(job.no_of_recruitment ?? 0)

                  return (
                    <TableRow key={job.id} hover onClick={() => openDetail(job.id)} sx={{ cursor: 'pointer' }}>
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(jobIndex)}</TableCell>
                      {isColumnVisible('name') && (
                        <TableCell sx={{ fontWeight: 500 }}>{job.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('department') && (
                        <TableCell>
                          {job.department_id != null
                            ? (departmentNames[job.department_id] ?? t.departmentRefLabel(job.department_id))
                            : '—'}
                        </TableCell>
                      )}
                      {isColumnVisible('employeeType') && (
                        <TableCell>
                          {job.employee_type_id != null
                            ? (employeeTypeNames[job.employee_type_id] ?? t.employeeTypeRefLabel(job.employee_type_id))
                            : '—'}
                        </TableCell>
                      )}
                      {isColumnVisible('currentEmployees') && (
                        <TableCell>{currentCount === null ? '…' : currentCount}</TableCell>
                      )}
                      {isColumnVisible('recruitmentTarget') && (
                        <TableCell>{Number.isFinite(recruitmentTarget) ? recruitmentTarget : '—'}</TableCell>
                      )}
                      {isColumnVisible('expectedTotal') && (
                        <TableCell>{currentCount === null ? '…' : currentCount + recruitmentTarget}</TableCell>
                      )}
                      {isColumnVisible('status') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          <ListStatusWordmark value={job.active} ariaLabelPrefix={t.jobPositionStatusLabel} />
                        </TableCell>
                      )}
                      <TableCell align='center' onClick={event => event.stopPropagation()}>
                        <Tooltip title={t.archiveDeleteJobTitle} slotProps={listTooltipSlotProps}>
                          <IconButton
                            color='error'
                            size='small'
                            sx={rowDeleteButtonSx}
                            aria-label={t.deleteJobPositionLabel(job.name ?? job.id)}
                            onClick={() => setJobToDelete(job)}
                          >
                            <i className='tabler-trash' />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                      <TableCell />
                    </TableRow>
                  )
                })}
                {jobs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9 + 1} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noJobPositionsMatchSearch}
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

      <Dialog open={jobToDelete !== null} onClose={() => !deleting && setJobToDelete(null)} sx={listDialogSx}>
        <DialogTitle>{t.deleteJobTitle}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteJobPositionPrefix}{' '}
            <strong>{jobToDelete?.name ?? (jobToDelete ? `#${jobToDelete.id}` : '')}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.archiveJobPositionNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setJobToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteJobTitle}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default ViTriList
