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
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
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
import { useUiText, useUiLocale } from '@/hooks/useUiText'

// Hook Imports
import { useServerPagination } from '@/hooks/useServerPagination'
import { useServerPageCache } from '@/hooks/useServerPageCache'

// Component Imports
import ServerPagination from '@/components/erp/ServerPagination'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// Util Imports (local)
import { fetchAllMasterDataRows } from '@/views/demo/nghiphep/timeOffUtils'
import { optionLabel, getPayrollClosingDateOptions } from './loaiNhanVienTypes'
import type { EmployeeCountRowType, EmployeeTypeRecordType, OptionRowType } from './loaiNhanVienTypes'

// VI: Số loại nhân viên hiển thị trên mỗi trang (20/trang như các trang danh mục khác); đồng thời là
//     limit gửi BE cho mỗi lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Employee types per page (20/page like the other master-data pages); also the per-call limit sent
//     to the BE, so each fetch transfers exactly 20 records no matter how long the list is.
const PAGE_SIZE = 20

// VI: Định dạng bảng danh sách sao chép từ trang Bút toán (ButToanList): một chuẩn font duy nhất
//     (system-sans kiểu Odoo, 0.85rem) cho ô bảng/ô nhập và các bề mặt gắn với bảng (Alert, Tooltip).
// EN: List-table format copied from the journal-entry page (ButToanList): a single font standard
//     (Odoo-style system-sans, 0.85rem) for table cells/inputs and the table-attached surfaces.
const LIST_TEXT_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const LIST_TEXT_FONT_SIZE = '0.85rem'
const listTextSx = { fontFamily: LIST_TEXT_FONT_FAMILY, fontSize: LIST_TEXT_FONT_SIZE }
const listTooltipSlotProps = { tooltip: { sx: listTextSx } }

// VI: Danh sách loại nhân viên từ ERP Java (GET /api/config/employee-types) theo sườn phân trang
//     server-driven dùng chung (useServerPagination + ServerPagination). Bảng hr_employee_type không có
//     cột active nên không có toggle đã lưu trữ/nút lưu trữ như Odoo (list action 565 chỉ có sequence
//     handle, tên, quốc gia, số nhân viên, công ty ẩn tuỳ chọn).
// EN: Employee type list from the Java ERP on the shared server-driven pagination skeleton. The
//     hr_employee_type table has no active column, so — as in Odoo (action-565 list: sequence handle,
//     name, country, employee count, optional company) — there is no archived toggle/archive button.
const LoaiNhanVienList = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột danh sách chỉ ẩn hiển thị, dữ liệu state nguyên và không lưu localStorage.
  // EN: Column show/hide only hides display; state data stays intact and nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  const [employeeTypes, setEmployeeTypes] = useState<EmployeeTypeRecordType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)
  const serverPageCache = useServerPageCache<EmployeeTypeRecordType>(20)
  const employeeTypeListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')

  // VI: Tên quốc gia/công ty theo id + số nhân viên thuộc từng loại cho các cột hiển thị — nguồn phụ tải
  //     một lần nền; số nhân viên đếm tại FE từ employees (đúng stat button/nút View Employees của Odoo,
  //     thay cột vật chất hoá employees_count có thể đóng băng ở DB clone), lỗi chỉ hiện fallback.
  // EN: Country/company names by id + per-type employee counts for display columns — one-shot auxiliary
  //     loads; counts are computed FE-side from employees (Odoo's stat/View-Employees semantics, instead
  //     of the possibly frozen materialised employees_count column), failures only show fallbacks.
  const [countryNames, setCountryNames] = useState<Record<number, string>>({})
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

    loadNames('countries', setCountryNames)
    loadNames('companies', setCompanyNames)
    fetchAllMasterDataRows<EmployeeCountRowType>(erpUrl, 'employees')
      .then(rows => {
        if (cancelled) return

        const counts: Record<number, number> = {}

        for (const row of rows) {
          if (row.employee_type_id != null) counts[row.employee_type_id] = (counts[row.employee_type_id] ?? 0) + 1
        }

        setEmployeeCounts(counts)
      })
      .catch(() => undefined)

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const employeeTypePageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['employee-types', keyword.trim(), PAGE_SIZE, targetPage])

  const fetchEmployeeTypePage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<EmployeeTypeRecordType>> => {
    const query = buildMasterDataPageQuery({ page: targetPage, pageSize: PAGE_SIZE, q: keyword })

    const res = await fetch(`${erpUrl}/api/config/employee-types?${query.toString()}`, {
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

    const items = (json?.data?.items ?? []) as EmployeeTypeRecordType[]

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

  const prefetchEmployeeTypePages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = employeeTypePageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchEmployeeTypePage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++employeeTypeListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = employeeTypePageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')

    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setEmployeeTypes(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchEmployeeTypePages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchEmployeeTypePage(requestedPage, keyword),
        options.forceRefresh
      )

      if (requestSeq !== employeeTypeListRequestSeqRef.current) return

      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setEmployeeTypes(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchEmployeeTypePages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== employeeTypeListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setEmployeeTypes([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === employeeTypeListRequestSeqRef.current) {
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
  }, [searchText])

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
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.employeeTypeLabel2}</Typography>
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
            <Tooltip title={t.createEmployeeType} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createEmployeeType}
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
          label={t.searchByEmployeeTypePh}
          placeholder={t.employeeExample}
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
      </Box>

      {error && (
        <Alert severity='error' sx={{ mb: 3, ...listTextSx }}>
          {error}
        </Alert>
      )}

      {loading && employeeTypes.length === 0 ? (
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
                  {isColumnVisible('name') && <TableCell>{t.employeeTypeName}</TableCell>}
                  {isColumnVisible('code') && <TableCell>{t.code}</TableCell>}
                  {isColumnVisible('country') && <TableCell>{t.country}</TableCell>}
                  {isColumnVisible('employees') && <TableCell>{t.employee}</TableCell>}
                  {isColumnVisible('payrollClosingDate') && <TableCell>{t.payrollClosingDate}</TableCell>}
                  {isColumnVisible('autoPost') && <TableCell>Auto Post</TableCell>}
                  {isColumnVisible('company') && <TableCell>{t.company}</TableCell>}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'name', label: t.employeeTypeName },
                      { key: 'code', label: t.code },
                      { key: 'country', label: t.country },
                      { key: 'employees', label: t.employee },
                      { key: 'payrollClosingDate', label: t.payrollClosingDate },
                      { key: 'autoPost', label: 'Auto Post' },
                      { key: 'company', label: t.company }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                    popoverTextSx={listTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {employeeTypes.map((employeeType, employeeTypeIndex) => (
                  <TableRow
                    key={employeeType.id}
                    hover
                    onClick={() => openDetail(employeeType.id)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(employeeTypeIndex)}</TableCell>
                    {isColumnVisible('name') && (
                      <TableCell sx={{ fontWeight: 500 }}>{employeeType.name ?? '—'}</TableCell>
                    )}
                    {isColumnVisible('code') && <TableCell>{employeeType.code ?? '—'}</TableCell>}
                    {isColumnVisible('country') && (
                      <TableCell>
                        {employeeType.country_id != null
                          ? (countryNames[employeeType.country_id] ?? t.employeeTypeCountryIdLabel(employeeType.country_id))
                          : '—'}
                      </TableCell>
                    )}
                    {isColumnVisible('employees') && (
                      <TableCell>{employeeCounts === null ? '…' : (employeeCounts[employeeType.id] ?? 0)}</TableCell>
                    )}
                    {isColumnVisible('payrollClosingDate') && (
                      <TableCell>
                        {optionLabel(getPayrollClosingDateOptions(locale), employeeType.payroll_closing_date)}
                      </TableCell>
                    )}
                    {isColumnVisible('autoPost') && (
                      <TableCell>{employeeType.payroll_auto_post ? t.credit : t.no}</TableCell>
                    )}
                    {isColumnVisible('company') && (
                      <TableCell>
                        {employeeType.company_id != null
                          ? (companyNames[employeeType.company_id] ?? t.employeeTypeCompanyIdLabel(employeeType.company_id))
                          : '—'}
                      </TableCell>
                    )}
                    <TableCell />
                  </TableRow>
                ))}
                {employeeTypes.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8 + 1} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noMatchingEmployeeTypes}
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

export default LoaiNhanVienList
