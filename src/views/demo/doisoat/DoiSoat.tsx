'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import { useSearchParams } from 'next/navigation'

import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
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
import { useUiText } from '@/hooks/useUiText'

// Component Imports
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'

// VI: Một dòng còn mở từ BE (GET /api/payments/reconcile/open-items): dòng phải thu/phải trả đã ghi sổ còn
//     residual suy từ balance trừ partial đã tồn tại.
// EN: One open item from the BE (GET /api/payments/reconcile/open-items): a posted receivable/payable line
//     still carrying a residual derived from balance minus existing partials.
type OpenItemType = {
  lineId: number
  moveId?: number | null
  moveName?: string | null
  moveType?: string | null
  date?: string | null
  journalName?: string | null
  accountId?: number | null
  accountCode?: string | null
  accountName?: string | null
  partnerId?: number | null
  partnerName?: string | null
  debit?: number | string | null
  credit?: number | string | null
  amountResidual?: number | string | null
  dateMaturity?: string | null

  // VI: Cờ liên kết lương do BE suy ở open-items (2026-12-22): dòng thuộc bút toán lương có phiếu →
  //     payrollPayslipId; dòng của chứng từ thanh toán liên kết tới bút toán lương nào →
  //     linkedPayrollEntryId. Dùng để mở ngoại lệ đối tác cho cặp thanh toán lương ↔ phiếu lương.
  // EN: Payroll-link flags derived by the BE on open-items (2026-12-22): line on a payroll entry that
  //     has a payslip → payrollPayslipId; line of a payment linked to a payroll entry →
  //     linkedPayrollEntryId. They open the partner exception for payroll-payment ↔ payslip pairs.
  payrollPayslipId?: number | null
  linkedPayrollEntryId?: number | null
}

// VI: Định dạng tiền vi-VN tối đa 2 chữ số thập phân (BE trả BigDecimal dạng số).
// EN: Money formatting vi-VN with at most 2 decimals (the BE returns BigDecimal as numbers).
const formatMoney = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount)
    ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount)
    : '—'
}

// VI: Định dạng ngày yyyy-mm-dd của BE sang dd/mm/yyyy.
// EN: Formats the BE yyyy-mm-dd date to dd/mm/yyyy.
const formatDate = (value?: string | null) => {
  if (!value) return '—'

  const parts = value.slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : value
}

/**
 * VI: Màn hình Đối soát — liệt kê các dòng phải thu/phải trả còn mở và cho người dùng đối soát tay hai dòng
 *     (một Nợ, một Có, cùng tài khoản công nợ + đối tác) bằng thao tác chủ động duy nhất: bấm Đối soát →
 *     xác nhận → BE tạo partial = min(residual hai phía) (phía thanh toán vượt phía hoá đơn bị chặn cả ở FE
 *     lẫn BE) rồi đồng bộ trạng thái thanh toán cho cả hai chứng từ.
 *     Hệ thống không bao giờ tự đối soát khi ghi sổ/sửa bút toán — màn hình này là đường chủ động đó phía FE
 *     (tương ứng thao tác reconcile trên danh sách dòng của Odoo; luồng thanh toán/sao kê vẫn dùng các endpoint riêng).
 * EN: Reconciliation screen — lists open receivable/payable lines and lets the user manually reconcile two
 *     lines (one debit, one credit, same payable/receivable account + partner) through the single explicit
 *     action: press Reconcile → confirm → the BE creates a partial of min(both residuals) and syncs both
 *     documents' payment states. The system never reconciles silently on posting/editing — this screen is
 *     that explicit path on the FE (mirrors Odoo's reconcile action on journal items; payment/bank flows keep
 *     their own endpoints).
 */
const DoiSoat = () => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  // VI: Ẩn/hiện cột chỉ ẩn hiển thị — dữ liệu state nguyên vẹn, không persist (không lưu lựa chọn).
  // EN: Column show/hide only hides display — state data stays intact, nothing is persisted.
  const { isColumnVisible, toggleColumnVisible } = useColumnVisibility()

  const [items, setItems] = useState<OpenItemType[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [searchText, setSearchText] = useState('')
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [acting, setActing] = useState(false)

  // VI: Vào trực tiếp bằng ?payslipId= (nút Đối soát ở header chi tiết phiếu đã gỡ từ 2026-12-27 — phần
  //     gắn tiền cũ chuyển xuống khối "Dư có chưa phân bổ" trên chính trang phiếu; đường trực tiếp vẫn
  //     hoạt động): tự gắn điều kiện lọc của phiếu đó lên ô tìm kiếm (hiện tên phiếu trên textbox) và
  //     tải chế độ ứng viên ở BE (open-items?payslipId= chỉ trả dòng phải trả của SLR + dòng Nợ của
  //     payment cũ khớp nhất đủ điều kiện — hai dòng phù hợp nhất). Người dùng sửa ô tìm kiếm thì thoát
  //     chế độ theo phiếu và tìm theo chữ đã gõ như thường lệ.
  // EN: Entered directly via ?payslipId= (the Reconcile button in the payslip-detail header was removed
  //     on 2026-12-27 — re-attaching old money moved to the "Unallocated credit" block on the payslip
  //     page itself; the direct route still works): this slip's filter is preset on the search box
  //     (its name shows on the textbox) and the BE candidate mode loads (open-items?payslipId= returns
  //     only the SLR payable line + the first eligible old payment's debit line — the two best-matching
  //     lines). Editing the search box exits slip mode back to normal text search.
  const searchParams = useSearchParams()
  const payslipIdParam = searchParams.get('payslipId')

  const payslipContextId =
    payslipIdParam && /^\d+$/.test(payslipIdParam) ? Number(payslipIdParam) : null

  const [payslipContextCleared, setPayslipContextCleared] = useState(false)
  const activePayslipId = payslipContextCleared ? null : payslipContextId

  // VI: Vào từ nút Đối soát trên chi tiết INV/BILL (?invoiceId=): mirror chế độ phiếu lương ở trên —
  //     BE trả chế độ ứng viên của hoá đơn đó (dòng kỳ hạn còn mở + dòng công nợ của payment cũ đã
  //     liên kết khớp nhất, điển hình payment bị gỡ đối soát khi hoá đơn đưa về nháp rồi ghi sổ lại).
  // EN: Entered from the Reconcile button on an INV/BILL detail (?invoiceId=): mirrors the payslip
  //     mode above — the BE returns that invoice's candidate mode (open payment-term lines + the
  //     best-matching linked old payment's receivable/payable lines, typically a payment unreconciled
  //     when the invoice was reset to draft and re-posted).
  const invoiceIdParam = searchParams.get('invoiceId')

  const invoiceContextId =
    invoiceIdParam && /^\d+$/.test(invoiceIdParam) ? Number(invoiceIdParam) : null

  const [invoiceContextCleared, setInvoiceContextCleared] = useState(false)
  const activeInvoiceId = invoiceContextCleared ? null : invoiceContextId

  useEffect(() => {
    if (!invoiceContextId) return

    let cancelled = false

    ;(async () => {
      let label = `Hoá đơn #${invoiceContextId}`

      try {
        const res = await fetch(`${erpUrl}/acc/journal-entries/${invoiceContextId}`, { method: 'GET' })

        if (res.ok) {
          const json = await res.json().catch(() => null)
          const moveName = json?.data?.name

          if (moveName) label = String(moveName)
        }
      } catch {
        // VI: Không đọc được tên hoá đơn thì textbox hiện mã hoá đơn thay thế — lọc theo invoiceId vẫn chạy.
        // EN: If the invoice name cannot load the textbox shows its id instead — the invoiceId filter still runs.
      }

      if (!cancelled) setSearchText(label)
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoiceContextId])

  useEffect(() => {
    if (!payslipContextId) return

    let cancelled = false

    ;(async () => {
      let label = `Phiếu lương #${payslipContextId}`

      try {
        const res = await fetch(`${erpUrl}/hrm/hr/payslips/${payslipContextId}`, { method: 'GET' })

        if (res.ok) {
          const json = await res.json().catch(() => null)
          const payslipName = json?.payslip?.name ?? json?.data?.payslip?.name

          if (payslipName) label = String(payslipName)
        }
      } catch {
        // VI: Không đọc được tên phiếu thì textbox hiện mã phiếu thay thế — lọc theo payslipId vẫn chạy.
        // EN: If the slip name cannot load the textbox shows its id instead — the payslipId filter still runs.
      }

      if (!cancelled) setSearchText(label)
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payslipContextId])

  const loadData = async (query: string) => {
    setLoading(true)

    try {
      const params = new URLSearchParams({ limit: '200', offset: '0' })

      if (activePayslipId != null) params.set('payslipId', String(activePayslipId))
      else if (activeInvoiceId != null) params.set('invoiceId', String(activeInvoiceId))
      else if (query.trim()) params.set('q', query.trim())

      const res = await fetch(`${erpUrl}/api/payments/reconcile/open-items?${params.toString()}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
      }

      const data = json?.data ?? {}

      setItems((data.items ?? []) as OpenItemType[])
      setTotalCount(Number(data.totalCount ?? 0))
      setError('')
    } catch (exception) {
      setItems([])
      setTotalCount(0)
      setError(exception instanceof Error ? exception.message: t.erpDataLoadFailed)
    } finally {
      setLoading(false)
    }
  }

  // VI: Tìm kiếm theo số chứng từ/đối tác/mã tài khoản ở BE (debounce 400ms như các trang danh sách).
  // EN: BE-side search by document number/partner/account code (400ms debounce like the list pages).
  useEffect(() => {
    const timer = setTimeout(() => loadData(searchText), 400)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText, activePayslipId, activeInvoiceId])

  const toggleSelected = (lineId: number) => {
    setSelectedIds(prev => (prev.includes(lineId) ? prev.filter(id => id !== lineId) : [...prev, lineId]))
  }

  const selectedItems = items.filter(item => selectedIds.includes(item.lineId))

  // VI: Kiểm tra cặp dòng được chọn ngay phía FE (BE kiểm lại toàn bộ khi gọi): đúng 2 dòng, một bên Nợ một
  //     bên Có, cùng tài khoản công nợ, cùng đối tác, khác chứng từ; phía thanh toán (dòng không thuộc
  //     hoá đơn/bill/refund) không được vượt còn nợ của phía hoá đơn (đối soát tay chặn số tiền vượt —
  //     quyết định 2026-12-21, BE kiểm lại ở assertPaymentSideDoesNotExceedInvoiceSide). Số đối soát
  //     preview = min(còn nợ hai phía) khi hợp lệ. Ngoại lệ đối tác (2026-12-22): cặp thanh toán lương ↔
  //     phiếu lương đã liên kết (một phía payrollPayslipId, phía còn lại linkedPayrollEntryId chính xác
  //     vào chứng từ đó) được qua rào vì dòng 334* của phiếu thường không mang đối tác từng dòng.
  // EN: Pair validation right on the FE (the BE re-checks everything): exactly 2 lines, one debit side, same
  //     payable/receivable account, same partner, different documents; the payment side (the line not on an
  //     invoice/bill/refund) must not exceed the invoice side's residual (manual reconciliation blocks
  //     over-amounts — 2026-12-21 decision, re-checked by the BE). Preview amount = min(both residuals) when valid.
  //     Partner exception (2026-12-22): a linked payroll-payment ↔ payslip pair (one side carries
  //     payrollPayslipId, the other side's linkedPayrollEntryId points exactly at that entry) passes,
  //     because payslip 334* lines usually carry no line partner.
  const pairDebit = selectedItems.find(item => Number(item.debit ?? 0) > Number(item.credit ?? 0))
  const pairCredit = selectedItems.find(item => Number(item.credit ?? 0) > Number(item.debit ?? 0))

  const invoiceMoveTypes = ['out_invoice', 'in_invoice', 'out_refund', 'in_refund']
  const debitIsInvoiceSide = pairDebit != null && invoiceMoveTypes.includes(pairDebit.moveType ?? '')
  const creditIsInvoiceSide = pairCredit != null && invoiceMoveTypes.includes(pairCredit.moveType ?? '')

  const invoiceSideResidual =
    pairDebit != null && pairCredit != null && debitIsInvoiceSide !== creditIsInvoiceSide
      ? Number((debitIsInvoiceSide ? pairDebit : pairCredit).amountResidual ?? 0)
      : null

  const paymentSideResidual =
    pairDebit != null && pairCredit != null && debitIsInvoiceSide !== creditIsInvoiceSide
      ? Number((debitIsInvoiceSide ? pairCredit : pairDebit).amountResidual ?? 0)
      : null

  let pairError = ''

  if (selectedItems.length === 2) {
    if (!pairDebit || !pairCredit || pairDebit.lineId === pairCredit.lineId) {
      pairError = 'Cần chọn đúng một dòng Nợ và một dòng Có.'
    } else if (pairDebit.accountId !== pairCredit.accountId) {
      pairError = 'Hai dòng phải cùng tài khoản công nợ.'
    } else if (
      (pairDebit.partnerId ?? null) !== (pairCredit.partnerId ?? null) &&
      !(
        (pairCredit.payrollPayslipId != null &&
          pairDebit.linkedPayrollEntryId != null &&
          pairDebit.linkedPayrollEntryId === pairCredit.moveId) ||
        (pairDebit.payrollPayslipId != null &&
          pairCredit.linkedPayrollEntryId != null &&
          pairCredit.linkedPayrollEntryId === pairDebit.moveId)
      )
    ) {
      pairError = 'Hai dòng phải cùng đối tác.'
    } else if (pairDebit.moveId != null && pairDebit.moveId === pairCredit.moveId) {
      pairError = 'Không đối soát hai dòng trong cùng một chứng từ tại màn hình này.'
    } else if (
      invoiceSideResidual != null &&
      paymentSideResidual != null &&
      paymentSideResidual > invoiceSideResidual
    ) {
      pairError = `Số còn nợ phía thanh toán (${formatMoney(paymentSideResidual)}) vượt số còn nợ phía hoá đơn (${formatMoney(invoiceSideResidual)}) — không thể đối soát phần vượt tiền.`
    }
  }

  const canReconcile = selectedItems.length === 2 && !pairError && pairDebit != null && pairCredit != null

  const previewAmount =
    pairDebit != null && pairCredit != null
      ? Math.min(Number(pairDebit.amountResidual ?? 0), Number(pairCredit.amountResidual ?? 0))
      : 0

  // VI: Đối soát tay chủ động: POST /api/payments/reconcile/lines {debitLineId, creditLineId} — BE tạo partial
  //     = min(residual hai phía) (phía thanh toán vượt phía hoá đơn thì BE từ chối — kiểm lại ở BE), đóng kín
  //     thì gắn full reconcile, rồi đồng bộ trạng thái thanh toán cả hai chứng từ.
  // EN: Manual reconciliation: POST /api/payments/reconcile/lines {debitLineId, creditLineId} — the BE creates
  //     a partial of min(both residuals) (a payment-side excess over the invoice side is refused by the BE —
  //     re-checked there), joins a full-reconcile group when both settle, then syncs both documents' payment
  //     states.
  async function handleReconcile() {
    if (!canReconcile || !pairDebit || !pairCredit) return

    setActing(true)
    setError('')
    setNotice('')

    try {
      const res = await fetch(`${erpUrl}/api/payments/reconcile/lines`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ debitLineId: pairDebit.lineId, creditLineId: pairCredit.lineId })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setConfirmOpen(false)
      setSelectedIds([])
      setNotice(
        `Đã đối soát ${formatMoney(previewAmount)} giữa ${pairDebit.moveName ?? '—'} và ${pairCredit.moveName ?? '—'}.`
      )
      await loadData(searchText)
    } catch (exception) {
      setConfirmOpen(false)
      setError(exception instanceof Error ? exception.message: t.reconciliationFailed)
    } finally {
      setActing(false)
    }
  }

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 6,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0,
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.reconciliation}</Typography>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <UserHistoryToggleButton />
      </Box>

      <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: 4, mb: 3, flexWrap: 'wrap' }}>
        <Tooltip title={t.reload}>
          <span>
            <IconButton
              size='small'
              onClick={() => loadData(searchText)}
              disabled={loading}
              aria-label={t.reload}
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              {loading ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-refresh' />}
            </IconButton>
          </span>
        </Tooltip>
        <TextField
          size='small'
          sx={{ minWidth: 320, flexGrow: 1, maxWidth: 480 }}
          label={t.searchByDocPartnerAccountPh}
          placeholder='VD: INV/2026…, PBNK1…, 1311…'
          value={searchText}
          onChange={event => {
            setSearchText(event.target.value)

            // VI: Sửa ô lọc thì thoát chế độ theo phiếu/hoá đơn (tìm theo chữ đã gõ như thường lệ).
            // EN: Editing the filter box exits payslip/invoice mode (search by the typed text as usual).
            if (activePayslipId != null) setPayslipContextCleared(true)
            if (activeInvoiceId != null) setInvoiceContextCleared(true)
          }}
        />
        <Button
          variant='contained'
          size='small'
          disabled={!canReconcile || acting}
          onClick={() => setConfirmOpen(true)}
          startIcon={acting ? <CircularProgress size={16} color='inherit' /> : <i className='tabler-link' />}
          sx={{ height: 32 }}
        >{t.reconciliation}</Button>
      </Box>

      {/* VI: Trạng thái chọn cặp dòng: hướng dẫn khi chưa đủ 2, lý do cụ thể khi cặp không hợp lệ, số đối soát
          preview khi hợp lệ — FE chỉ hiển thị/kiểm tra mở đầu, BE kiểm lại toàn bộ trước khi tạo partial.
          EN: Pair-selection status: guidance when fewer than 2, the concrete reason when invalid, the preview
          amount when valid — FE-level checks only; the BE re-validates everything before creating a partial. */}
      {selectedItems.length === 1 && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mb: 2 }}>
          Đã chọn 1 dòng — chọn thêm một dòng đối ứng (một bên Nợ, một bên Có cùng tài khoản công nợ và đối
          tác).
        </Typography>
      )}
      {selectedItems.length > 2 && (
        <Typography variant='body2' sx={{ color: 'error.main', mb: 2 }}>{t.selectExactlyTwoLines}</Typography>
      )}
      {pairError && (
        <Typography variant='body2' sx={{ color: 'error.main', mb: 2 }}>
          {pairError}
        </Typography>
      )}
      {canReconcile && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mb: 2 }}>{t.expectedReconcileAmount}<strong>{formatMoney(previewAmount)}</strong> (min của hai phần còn nợ).
        </Typography>
      )}

      {error && (
        <Alert severity='error' sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {notice && (
        <Alert severity='success' sx={{ mb: 3 }} onClose={() => setNotice('')}>
          {notice}
        </Alert>
      )}

      {loading && items.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ height: 4, mb: 2 }}>{loading && <LinearProgress sx={{ height: 4 }} />}</Box>
          <TableContainer sx={{ flex: 1, minHeight: 0, minWidth: 0 }}>
            <Table
              size='small'
              stickyHeader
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
                }
              })}
            >
              <TableHead>
                <TableRow>
                  <TableCell padding='checkbox' />
                  {isColumnVisible('date') && <TableCell>{t.date}</TableCell>}
                  {isColumnVisible('move') && <TableCell>{t.document}</TableCell>}
                  {isColumnVisible('partner') && <TableCell>{t.partner}</TableCell>}
                  {isColumnVisible('account') && <TableCell>{t.account}</TableCell>}
                  {isColumnVisible('debit') && <TableCell align='right'>{t.debit}</TableCell>}
                  {isColumnVisible('credit') && <TableCell align='right'>{t.credit}</TableCell>}
                  {isColumnVisible('amountResidual') && <TableCell align='right'>{t.outstanding}</TableCell>}
                  {isColumnVisible('dateMaturity') && <TableCell>{t.dueShort}</TableCell>}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'select', label: 'Chọn dòng' }]}
                    options={[
                      { key: 'date', label: t.date },
                      { key: 'move', label: t.document },
                      { key: 'partner', label: t.partner },
                      { key: 'account', label: t.account },
                      { key: 'debit', label: t.debit },
                      { key: 'credit', label: t.credit },
                      { key: 'amountResidual', label: t.outstanding },
                      { key: 'dateMaturity', label: t.dueShort }
                    ]}
                    isColumnVisible={isColumnVisible}
                    onToggleColumnVisible={toggleColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map(item => {
                  const isSelected = selectedIds.includes(item.lineId)

                  return (
                    <TableRow
                      key={item.lineId}
                      hover
                      selected={isSelected}
                      onClick={() => toggleSelected(item.lineId)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell padding='checkbox' onClick={event => event.stopPropagation()}>
                        <Checkbox
                          size='small'
                          checked={isSelected}
                          onChange={() => toggleSelected(item.lineId)}
                          inputProps={{ 'aria-label': `Chọn dòng chứng từ ${item.moveName ?? item.lineId}` }}
                        />
                      </TableCell>
                      {isColumnVisible('date') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(item.date)}</TableCell>
                      )}
                      {isColumnVisible('move') && (
                        <TableCell sx={{ fontWeight: 500 }}>{item.moveName ?? '—'}</TableCell>
                      )}
                      {isColumnVisible('partner') && <TableCell>{item.partnerName ?? '—'}</TableCell>}
                      {isColumnVisible('account') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {[item.accountCode, item.accountName].filter(Boolean).join(' — ') || '—'}
                        </TableCell>
                      )}
                      {isColumnVisible('debit') && (
                        <TableCell align='right'>{formatMoney(item.debit)}</TableCell>
                      )}
                      {isColumnVisible('credit') && (
                        <TableCell align='right'>{formatMoney(item.credit)}</TableCell>
                      )}
                      {isColumnVisible('amountResidual') && (
                        <TableCell align='right' sx={{ fontWeight: 500 }}>
                          {formatMoney(item.amountResidual)}
                        </TableCell>
                      )}
                      {isColumnVisible('dateMaturity') && (
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(item.dateMaturity)}</TableCell>
                      )}
                      <TableCell />
                    </TableRow>
                  )
                })}
                {items.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : 'Không còn dòng phải thu/phải trả nào đang mở.'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
            Tổng số dòng còn mở: {totalCount}
            {totalCount > items.length ? ` (hiển thị ${items.length} dòng đầu — thu hẹp bằng ô tìm kiếm)` : ''}
          </Typography>
        </>
      )}

      {/* VI: Xác nhận đối soát tay trước khi gọi BE tạo partial.
          EN: Confirmation before asking the BE to create the partial. */}
      <Dialog open={confirmOpen} onClose={() => !acting && setConfirmOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle>{t.confirmReconcile}</DialogTitle>
        <DialogContent>
          <Typography variant='body2'>{t.reconciliation}<strong>{formatMoney(previewAmount)}</strong> giữa{' '}
            <strong>{pairDebit?.moveName ?? '—'}</strong> và <strong>{pairCredit?.moveName ?? '—'}</strong>?
          </Typography>
          <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
            Đối soát được tạo từ thao tác này; trạng thái thanh toán của các hoá đơn liên quan sẽ được tính lại
            theo phần còn nợ sau đối soát.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setConfirmOpen(false)} disabled={acting}>{t.cancel}</Button>
          <Button variant='contained' onClick={handleReconcile} disabled={acting}>
            {acting ? 'Đang đối soát…' : t.reconciliation}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default DoiSoat
