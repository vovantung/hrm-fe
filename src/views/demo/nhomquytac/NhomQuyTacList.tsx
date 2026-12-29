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
import type { OptionRowType } from './nhomQuyTacTypes'

// VI: Số nhóm quy tắc lương hiển thị trên mỗi trang (20/trang như các trang danh mục khác); đồng thời là
//     limit gửi BE cho mỗi lần gọi nên mỗi lần chỉ tải đúng 20 bản ghi bất kể danh sách dài tới đâu.
// EN: Salary rule categories per page (20/page like the other master-data pages); also the per-call limit
//     sent to the BE, so each fetch transfers exactly 20 records no matter how long the list is.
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

// VI: Bản ghi nhóm quy tắc lương ERP trả về theo cột snake_case của bảng hr_salary_rule_category;
//     chỉ giữ các cột trang danh sách hiển thị (mirror list action 942: name, code, parent_id ẩn,
//     country_id, salary_rule_ids dạng thẻ, cờ premium).
// EN: Salary rule category records keep the hr_salary_rule_category columns in snake_case; only the
//     columns shown in the list are kept (mirroring action-942 list).
type CategoryRowType = {
  id: number
  name?: string | null
  code?: string | null
  parent_id?: number | null
  country_id?: number | null
  is_premium_pay?: boolean | null
  active?: boolean | null
}

// VI: Danh sách nhóm quy tắc lương từ ERP Java (GET /api/config/salary-rule-categories) theo sườn phân
//     trang server-driven dùng chung (useServerPagination + ServerPagination).
// EN: Salary rule category list from the Java ERP on the shared server-driven pagination skeleton.
const NhomQuyTacList = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  // VI: Ẩn/hiện cột danh sách chỉ ẩn hiển thị, dữ liệu state nguyên và không lưu localStorage.
  // EN: Column show/hide only hides display; state data stays intact and nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  const [categories, setCategories] = useState<CategoryRowType[]>([])
  const pagination = useServerPagination(PAGE_SIZE)
  const serverPageCache = useServerPageCache<CategoryRowType>(20)
  const categoryListRequestSeqRef = useRef(0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [notice, setNotice] = useState<string>('')
  const [searchText, setSearchText] = useState<string>('')
  const [showArchived, setShowArchived] = useState<boolean>(false)
  const [categoryToDelete, setCategoryToDelete] = useState<CategoryRowType | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  // VI: Tên nhóm cha/quốc gia theo id cho các cột hiển thị và số quy tắc thuộc từng nhóm (đếm từ relations
  //     của toàn bộ quy tắc qua GET /salary-rules/{id}/relations như trang Quy tắc lương) — nguồn phụ tải
  //     nền; lỗi chỉ làm cột hiện fallback, không hỏng danh sách chính.
  // EN: Parent-category/country names by id and per-category rule counts (counted from every rule's
  //     relations like the Salary Rules page) — auxiliary background loads.
  const [categoryNames, setCategoryNames] = useState<Record<number, string>>({})
  const [countryNames, setCountryNames] = useState<Record<number, string>>({})
  const [ruleCountsByCategory, setRuleCountsByCategory] = useState<Record<number, number> | null>(null)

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

    loadNames('salary-rule-categories', setCategoryNames)
    loadNames('countries', setCountryNames)

    // VI: Đếm quy tắc thuộc từng nhóm từ relations của mọi quy tắc (một lần nền; lỗi thì cột hiện '—').
    // EN: Count rules per category from every rule's relations (one background pass; failures show '—').
    void (async () => {
      try {
        const rules = await fetchAllMasterDataRows<{ id: number }>(erpUrl, 'salary-rules')

        const entries = await Promise.all(
          rules.map(async rule => {
            try {
              const res = await fetch(`${erpUrl}/api/config/salary-rules/${rule.id}/relations`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
              })

              const json = await res.json().catch(() => null)

              if (!res.ok || json?.success === false) return null

              return (json?.data?.categoryIds ?? []) as number[]
            } catch {
              return null
            }
          })
        )

        if (cancelled || entries.some(entry => entry === null)) return

        const counts: Record<number, number> = {}

        for (const categoryIds of entries.filter(Boolean) as number[][]) {
          for (const categoryId of categoryIds) {
            counts[categoryId] = (counts[categoryId] ?? 0) + 1
          }
        }

        setRuleCountsByCategory(counts)
      } catch {
        // VI: Bỏ qua — cột Số quy tắc hiện '—'.
        // EN: Ignore — the rule-count column shows '—'.
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const categoryPageCacheKey = (targetPage: number, keyword: string) =>
    buildServerPageCacheKey(['rule-categories', keyword.trim(), showArchived ? 'archived' : 'active', PAGE_SIZE, targetPage])

  const fetchCategoryPage = async (
    targetPage: number,
    keyword: string
  ): Promise<ServerPageCacheEntryType<CategoryRowType>> => {
    const query = buildMasterDataPageQuery({
      page: targetPage,
      pageSize: PAGE_SIZE,
      q: keyword,
      active: showArchived ? null : true
    })

    const res = await fetch(`${erpUrl}/api/config/salary-rule-categories?${query.toString()}`, {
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

    const items = (json?.data?.items ?? []) as CategoryRowType[]

    return { items, total: Number(json?.data?.total ?? items.length) }
  }

  const prefetchCategoryPages = (centerPage: number, total: number, keyword: string) => {
    const totalPages = getServerTotalPages(total, PAGE_SIZE)

    for (const targetPage of [centerPage - 1, centerPage + 1]) {
      if (targetPage < 1 || targetPage > totalPages) continue

      const cacheKey = categoryPageCacheKey(targetPage, keyword)

      if (serverPageCache.get(cacheKey)) continue

      void serverPageCache
        .runOnce(cacheKey, () => fetchCategoryPage(targetPage, keyword))
        .catch(() => undefined)
    }
  }

  async function loadData(
    pageToLoad: number = pagination.page,
    keyword: string = searchText,
    options: { forceRefresh?: boolean } = {}
  ) {
    const requestSeq = ++categoryListRequestSeqRef.current
    const requestedPage = Math.max(1, Math.floor(pageToLoad) || 1)
    const cacheKey = categoryPageCacheKey(requestedPage, keyword)

    pagination.setPage(requestedPage)
    setError('')
    setNotice('')

    if (!options.forceRefresh) {
      const cachedPage = serverPageCache.get(cacheKey)

      if (cachedPage) {
        const correctedPage = pagination.applyFetchResult(requestedPage, cachedPage.total)

        setCategories(cachedPage.items)
        setLoading(false)

        if (correctedPage !== requestedPage) {
          void loadData(correctedPage, keyword)

          return
        }

        prefetchCategoryPages(correctedPage, cachedPage.total, keyword)

        return
      }
    }

    setLoading(true)

    try {
      const { items, total } = await serverPageCache.runOnce(
        cacheKey,
        () => fetchCategoryPage(requestedPage, keyword),
        options.forceRefresh
      )

      if (requestSeq !== categoryListRequestSeqRef.current) return

      const correctedPage = pagination.applyFetchResult(requestedPage, total)

      setCategories(items)

      if (correctedPage !== requestedPage) {
        await loadData(correctedPage, keyword)

        return
      }

      prefetchCategoryPages(correctedPage, total, keyword)
    } catch (exception) {
      if (requestSeq !== categoryListRequestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningCheck(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
      setCategories([])
      pagination.setTotalItems(0)
    } finally {
      if (requestSeq === categoryListRequestSeqRef.current) {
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

  // VI: t.delete nhóm quy tắc = archive qua POST /api/config/salary-rule-categories/{id}/archive.
  // EN: "Deleting" a category = archive via POST /api/config/salary-rule-categories/{id}/archive.
  async function handleDelete() {
    if (!categoryToDelete) return

    setDeleting(true)
    setError('')

    try {
      const res = await fetch(`${erpUrl}/api/config/salary-rule-categories/${categoryToDelete.id}/archive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || t.erpApiHttpError(res.status))
      }

      const deletedName = categoryToDelete.name ?? `#${categoryToDelete.id}`

      setCategoryToDelete(null)
      serverPageCache.invalidate()
      await loadData(pagination.page, searchText, { forceRefresh: true })
      setNotice(t.salaryRuleGroupDeletedArchivedMessage(deletedName))
    } catch (exception) {
      setError(exception instanceof Error ? exception.message: t.deleteRuleCategoryFailed)
      setCategoryToDelete(null)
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
          <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.salaryRuleCategoryFull}</Typography>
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
            <Tooltip title={t.createRuleCategory} slotProps={listTooltipSlotProps}>
              <IconButton
                size='small'
                onClick={() => router.push(`${pathname}/create`)}
                aria-label={t.createRuleCategory}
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
          label={t.searchByRuleGroupPh}
          placeholder={t.salaryRuleGroupExamplePlaceholder}
          value={searchText}
          onChange={event => setSearchText(event.target.value)}
        />
        <FormControlLabel
          sx={{ width: '100%', flexBasis: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 8px)', lg: 'calc(25% - 9px)', xl: 'calc(20% - 9.6px)' }}}
          control={
            <Switch checked={showArchived} onChange={event => setShowArchived(event.target.checked)} size='small' />
          }
          label={t.showArchivedRuleCategory}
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

      {loading && categories.length === 0 ? (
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
                  {isColumnVisible('name') && <TableCell>{t.ruleCategoryName}</TableCell>}
                  {isColumnVisible('code') && <TableCell>{t.code}</TableCell>}
                  {isColumnVisible('parentCategory') && <TableCell>{t.parentCategory}</TableCell>}
                  {isColumnVisible('country') && <TableCell>{t.country}</TableCell>}
                  {isColumnVisible('ruleCount') && <TableCell>{t.ruleCount}</TableCell>}
                  {isColumnVisible('premiumPay') && <TableCell>Premium Pay</TableCell>}
                  {isColumnVisible('status') && <TableCell align='center'>{t.status}</TableCell>}
                  <TableCell align='center'>{t.actions}</TableCell>
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'stt', label: 'STT' }]}
                    options={[
                      { key: 'name', label: t.ruleCategoryName },
                      { key: 'code', label: t.code },
                      { key: 'parentCategory', label: t.parentCategory },
                      { key: 'country', label: t.country },
                      { key: 'ruleCount', label: t.ruleCount },
                      { key: 'premiumPay', label: 'Premium Pay' },
                      { key: 'status', label: t.status }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                    popoverTextSx={listTextSx}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.map((category, categoryIndex) => (
                  <TableRow
                    key={category.id}
                    hover
                    onClick={() => openDetail(category.id)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell align='center' sx={{ width: 52 }}>{pagination.rowNumber(categoryIndex)}</TableCell>
                    {isColumnVisible('name') && (
                      <TableCell sx={{ fontWeight: 500 }}>{category.name ?? '—'}</TableCell>
                    )}
                    {isColumnVisible('code') && <TableCell>{category.code ?? '—'}</TableCell>}
                    {isColumnVisible('parentCategory') && (
                      <TableCell>
                        {category.parent_id != null
                          ? (categoryNames[category.parent_id] ?? t.parentGroupHashLabel(category.parent_id))
                          : '—'}
                      </TableCell>
                    )}
                    {isColumnVisible('country') && (
                      <TableCell>
                        {category.country_id != null
                          ? (countryNames[category.country_id] ?? t.countryHashLabel(category.country_id))
                          : '—'}
                      </TableCell>
                    )}
                    {isColumnVisible('ruleCount') && (
                      <TableCell>
                        {ruleCountsByCategory === null ? '…' : (ruleCountsByCategory[category.id] ?? 0)}
                      </TableCell>
                    )}
                    {isColumnVisible('premiumPay') && (
                      <TableCell>{category.is_premium_pay ? t.credit : '—'}</TableCell>
                    )}
                    {isColumnVisible('status') && (
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        <ListStatusWordmark
                          value={category.active}
                          ariaLabelPrefix={t.salaryRuleGroupStatusLabel}
                        />
                      </TableCell>
                    )}
                    <TableCell align='center' onClick={event => event.stopPropagation()}>
                      <Tooltip title={t.archiveDeleteRuleCategoryTitle} slotProps={listTooltipSlotProps}>
                        <IconButton
                          color='error'
                          size='small'
                          sx={rowDeleteButtonSx}
                          aria-label={t.deleteSalaryRuleGroupLabel(category.name ?? category.id)}
                          onClick={() => setCategoryToDelete(category)}
                        >
                          <i className='tabler-trash' />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                    <TableCell />
                  </TableRow>
                ))}
                {categories.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9 + 1} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noSalaryRuleGroupsMatchSearchMessage}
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
        open={categoryToDelete !== null}
        onClose={() => !deleting && setCategoryToDelete(null)}
        sx={listDialogSx}
      >
        <DialogTitle>{t.deleteRuleCategoryTitle}</DialogTitle>
        <DialogContent>
          <Typography>
            {t.deleteSalaryRuleGroupPrefix}{' '}
            <strong>
              {categoryToDelete?.code ?? ''} — {categoryToDelete?.name ?? (categoryToDelete ? `#${categoryToDelete.id}` : '')}
            </strong>
            ?
          </Typography>
          <Typography variant='body2' sx={{ mt: 2, color: 'text.secondary' }}>
            {t.archiveSalaryRuleGroupNote}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setCategoryToDelete(null)} disabled={deleting}>{t.cancel}</Button>
          <Button variant='contained' color='error' onClick={handleDelete} disabled={deleting}>
            {deleting ? t.deletingLabel : t.deleteRuleCategoryTitle}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default NhomQuyTacList
