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
import type { DepartmentRecordType, EmployeeCountRowType, OptionRowType } from './phongBanTypes'

// VI: Số phòng ban hiển thị trên mỗi trang (20/trang như các trang danh mục khác); đồng thời là limit
//     gửi BE cho mỗi lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Departments per page (20/page like the other master-data pages); also the per-call limit sent to
//     the BE, so each fetch transfers exactly 20 records no matter how long the list is.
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

// VI: Ô màu phòng ban ở danh sách: khối màu nhỏ theo chỉ số color_picker của Odoo (0–11) kèm số màu để
//     đối chiếu dữ liệu; màu 0 là mặc định (không tô).
// EN: Department color cell in the list: a small swatch by Odoo color-picker index (0–11) plus the index
//     for data matching; 0 is the default (no fill).
const DEPARTMENT_COLOR_SWATCHES = [
  'transparent',
  '#f06060',
  '#f5a13d',
  '#f2e33d',
  '#9ee37d',
  '#7dcea0',
  '#6fd3e7',
  '#7d9fda',
  '#b18fe0',
  '#e08bd0',
  '#a16a4e',
  '#8a9299'
]

// VI: Danh sách phòng ban từ ERP Java (GET /api/config/departments) theo sườn phân trang server-driven
//     dùng chung (useServerPagination + ServerPagination), mirror list action 579 của Odoo (tên, công
//     ty, quản lý, tổng nhân viên, phòng ban cha, màu) bổ sung tên đầy đủ cho cây phòng ban.
// EN: Department list from the Java ERP on the shared server-driven pagination skeleton, mirroring Odoo
//     action-579 list (name, company, manager, total employees, parent, color) plus complete_name.
const PhongBanList = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột danh sách chỉ ẩn hiển thị, dữ liệu state nguyên và không lưu localStorage.
  // EN: Column show/hide only hides display; state data stays intact and nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  const [departments, setDepartments] = useState<DepartmentRecordType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)
  const serverPageCache = useServerPageCache<DepartmentRecordType>(20)
  const departmentListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [showArchived, setShowArchived] = useState<boolean>(false)
  const [departmentToDelete, setDepartmentToDelete] = useState<DepartmentRecordType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Tên phòng ban cha/quản lý/công ty theo id + số nhân viên thuộc từng phòng ban cho các cột hiển
  //     thị — nguồn phụ tải một lần nền; số nhân viên đếm tại FE từ employees theo department_id (đúng
  //     nghĩa trường readonly total_employee của Odoo, thay cột vật chất hoá có thể đóng băng ở DB
  //     clone), lỗi chỉ hiện fallback.
  // EN: Parent/manager/company names by id + per-department headcounts for display columns — one-shot
  //     auxiliary loads; headcounts are computed FE-side from employees by department_id (Odoo's
  //     readonly total_employee semantics, instead of the possibly frozen materialised column),
  //     failures only show fallbacks.
  const [departmentNames, setDepartmentNames] = useState<Record<number, string>>({})
  const [managerNames, setManagerNames] = useState<Record<number, string>>({})
  const [companyNames, setCompanyNames] = useState<Record<number, string>>({})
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
    loadNames('companies', setCompanyNames)

    // VI: Tải employees một lần rồi suy cả tên quản lý lẫn số nhân viên/phòng ban từ cùng một mảng (trước đây
    //     tải hai lần toàn bộ danh mục nhân viên cho hai cột hiển thị này).
    // EN: Load employees once and derive both manager names and per-department headcounts from the same array
    //     (previously the whole employee catalog was fetched twice for these two display columns).
    fetchAllMasterDataRows<EmployeeCountRowType>(erpUrl, 'employees')
      .then(rows => {
        if (cancelled) return

        setManagerNames(
          Object.fromEntries(
            rows.filter(row => row.name).map(row => [row.id, row.name as string])
          )
        )

        const counts: Record<number, number> = {}

        for (const row of rows) {
          if (row.department_id != null) counts[row.department_id] = (counts[row.department_id] ?? 0) + 1
        }

        setEmployeeCounts(counts)
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const departmentPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['departments', keyword.trim(), showArchived ? 'archived' : 'active', PAGE_SIZE, targetPage])

  const fetchDepartmentPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<DepartmentRecordType>> => {
    const query = buildMasterDataPageQuery({
      page: targetPage,
      pageSize: PAGE_SIZE,
      q: keyword,
      active: showArchived ? null : true
    })

    const res = await fetch(`${erpUrl}/api/config/departments?${query.toString()}`, {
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

    const items = (json?.data?.items ?? []) as DepartmentRecordType[]

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  const prefetchDepartmentPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = departmentPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchDepartmentPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++departmentListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = departmentPageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')
    setNotice('')

    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setDepartments(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchDepartmentPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchDepartmentPage(requestedPage, keyword),
        options.forceRefresh
      )

      if (requestSeq !== departmentListRequestSeqRef.current) return

      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setDepartments(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchDepartmentPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== departmentListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setDepartments([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === departmentListRequestSeqRef.current) {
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

  // VI: t.delete phòng ban = archive qua POST /api/config/departments/{id}/archive.
  // EN: "Deleting" a department = archive via POST /api/config/departments/{id}/archive.
  async function handleDelete() {
    if (!departmentToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/api/config/departments/${departmentToDelete.id}/archive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = departmentToDelete.name ?? `#${departmentToDelete.id}`

      setDepartmentToDelete(null)
      serverPageCache.invalidate()
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.departmentDeletedMessage(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteDepartmentFailed)
      setDepartmentToDelete(null)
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
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.department}</Typography>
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
            <Tooltip title={t.createDepartment} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createDepartment}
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
          label={t.searchByDepartmentPh}
          placeholder={t.departmentNameExample}
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControlLabel
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' }}}
          control={
            <Switch checked={showArchived} onChange={event => setShowArchived(event.target.checked)} size='small' />
          }
          label={t.showArchivedDepartment}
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

      {loading && departments.length === 0 ? (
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
                  {isColumnVisible('name') && <TableCell>{t.departmentName}</TableCell>}
                  {isColumnVisible('completeName') && <TableCell>{t.fullName}</TableCell>}
                  {isColumnVisible('parentDepartment') && <TableCell>{t.parentDepartment}</TableCell>}
                  {isColumnVisible('manager') && <TableCell>{t.manager}</TableCell>}
                  {isColumnVisible('company') && <TableCell>{t.company}</TableCell>}
                  {isColumnVisible('employees') && <TableCell>{t.employee}</TableCell>}
                  {isColumnVisible('color') && <TableCell>{t.color}</TableCell>}
                  {isColumnVisible('status') && <TableCell align='center'>{t.status}</TableCell>}
                  <TableCell align='center'>{t.actions}</TableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'name', label: t.departmentName },
                      { key: 'completeName', label: t.fullName },
                      { key: 'parentDepartment', label: t.parentDepartment },
                      { key: 'manager', label: t.manager },
                      { key: 'company', label: t.company },
                      { key: 'employees', label: t.employee },
                      { key: 'color', label: t.color },
                      { key: 'status', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                    popoverTextSx={listTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {departments.map((department, departmentIndex) => {
                  const colorIndex = Math.min(11, Math.max(0, Number(department.color ?? 0) || 0))

                  return (
                    <TableRow
                      key={department.id}
                      hover
                      onClick={() => openDetail(department.id)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(departmentIndex)}</TableCell>
                      {isColumnVisible('name') && (
                        <TableCell sx={{ fontWeight: 500 }}>{department.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('completeName') && (
                        <TableCell>{department.complete_name ?? department.name ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('parentDepartment') && (
                        <TableCell>
                          {department.parent_id != null
                            ? (departmentNames[department.parent_id] ?? t.parentDepartmentRefLabel(department.parent_id))
                            : '—'}
                        </TableCell>
                      )}
                      {isColumnVisible('manager') && (
                        <TableCell>
                          {department.manager_id != null
                            ? (managerNames[department.manager_id] ?? t.managerEmployeeRefLabel(department.manager_id))
                            : '—'}
                        </TableCell>
                      )}
                      {isColumnVisible('company') && (
                        <TableCell>
                          {department.company_id != null
                            ? (companyNames[department.company_id] ?? t.departmentCompanyRefLabel(department.company_id))
                            : '—'}
                        </TableCell>
                      )}
                      {isColumnVisible('employees') && (
                        <TableCell>{employeeCounts === null ? '…' : (employeeCounts[department.id] ?? 0)}</TableCell>
                      )}
                      {isColumnVisible('color') && (
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box
                              sx={{
                                width: 16,
                                height: 16,
                                borderRadius: '3px',
                                border: 1,
                                borderColor: 'divider',
                                bgcolor: DEPARTMENT_COLOR_SWATCHES[colorIndex]
                              }}
                            />
                            {colorIndex}
                          </Box>
                        </TableCell>
                      )}
                      {isColumnVisible('status') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          <ListStatusWordmark value={department.active} ariaLabelPrefix={t.departmentStatusLabel} />
                        </TableCell>
                      )}
                      <TableCell align='center' onClick={event => event.stopPropagation()}>
                        <Tooltip title={t.archiveDeleteDepartmentTitle} slotProps={listTooltipSlotProps}>
                          <IconButton
                            color='error'
                            size='small'
                            sx={rowDeleteButtonSx}
                            aria-label={t.deleteDepartmentLabel(department.name ?? department.id)}
                            onClick={() => setDepartmentToDelete(department)}
                          >
                            <i className='tabler-trash' />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                      <TableCell />
                    </TableRow>
                  )
                })}
                {departments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10 + 1} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noDepartmentsMatchSearch}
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

      <Dialog open={departmentToDelete !== null} onClose={() => !deleting && setDepartmentToDelete(null)} sx={listDialogSx}>
        <DialogTitle>{t.deleteDepartmentTitle}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteDepartmentPrefix}{' '}
            <strong>{departmentToDelete?.name ?? (departmentToDelete ? `#${departmentToDelete.id}` : '')}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.archiveDepartmentNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDepartmentToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteDepartmentTitle}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhongBanList
