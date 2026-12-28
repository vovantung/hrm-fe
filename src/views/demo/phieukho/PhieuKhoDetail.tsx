'use client'

// React Imports
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

// Next Imports
import { usePathname, useRouter } from 'next/navigation'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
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
import { alpha, useTheme } from '@mui/material/styles'
import type { Theme } from '@mui/material/styles'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import { useUiText } from '@/hooks/useUiText'

// Component Imports
import OdooTabs from '@/components/erp/OdooTabs'
import { ColumnVisibilityPickerCell, useColumnVisibility } from '@/components/erp/ColumnVisibilityPicker'
import {
  formatDateTime,
  formatQty,
  pickingKindConfig,
  pickingMoveStateLabel,
  pickingSlugForType,
  pickingStateLabel,
  pickingStateStepIndex,
  pickingTypeLabel
} from '@/views/demo/phieukho/pickingTypes'
import type { PickingDetailType, PickingKind, PickingMoveType } from '@/views/demo/phieukho/pickingTypes'

// VI: Dòng phiếu đang xử lý trong form — số lượng thực hiện giữ dạng chuỗi như ô nhập; lotText là
//     lot/serial nhập cho dòng có theo dõi (serial: nhiều số cách nhau bởi dấu phẩy/khoảng trắng/xuống dòng).
// EN: A picking move being processed in the form — the done quantity kept as text like the input;
//     lotText is the lot/serial entered for tracked lines (serials: several numbers separated by
//     commas/whitespace/newlines).
type EditableMoveType = {
  moveId: number | null
  productName: string
  description: string
  demandQty: string
  doneQtyInput: string
  doneQtyRecorded: number

  // VI: Số lượng đang giữ chỗ ở kho nguồn (BE trả reservedQty; phiếu nhập/BE cũ = 0/null) — ô Đã
  //     thực hiện của phiếu giao mặc định theo số này thay vì toàn bộ nhu cầu.
  // EN: Quantity currently reserved at the source location (BE reservedQty; receipts/legacy BE = 0)
  //     — the Done input on deliveries defaults to it instead of full demand.
  reservedQty: number

  // VI: Phân bổ phần đã giữ chỗ theo từng lot/serial (BE reservedLots) — dùng để điền sẵn lotText và
  //     chia số lượng thực hiện theo từng lot khi xác nhận.
  // EN: The reserved part split per lot/serial (BE reservedLots) — pre-fills lotText and splits the
  //     done quantity per lot on validate.
  reservedLots: { lotId: number | null; lotName: string; quantity: number }[]
  uomName: string
  tracking: string
  state: string | null
  lotText: string
}

// VI: Wordmark trạng thái phiếu theo mẫu báo giá/bút toán: các đoạn mũi tên khít nhau, đoạn hiện tại nền
//     primary pha loãng đậm nhất + chữ primary đậm 600, đoạn đã qua nhạt hơn, đoạn sắp tới mờ nhất — bo góc
//     ngoài 2px qua clip-path, font Odoo 0.85rem trong đoạn (header giữ chuẩn cũ như wordmark các trang khác).
// EN: Picking status wordmark following the quotation/journal mẫu: tight arrow segments, active segment
//     strongest light primary tint + primary 600 text, past paler, upcoming most muted — 2px outer corners via
//     clip-path, Odoo 0.85rem in-segment font (the header keeps the established wordmark size).
const PickingStatusBar = ({ state, pickingLabel }: { state?: string | null; pickingLabel: string }) => {
  const t = useUiText()

  const steps = [
    { key: 'draft', label: t.draft },
    { key: 'waiting', label: t.pendingProcessing },
    { key: 'assigned', label: t.readyStatus },
    { key: 'done', label: t.completed },
    { key: 'cancel', label: t.cancelled }
  ]

  const theme = useTheme()
  const activeIndex = pickingStateStepIndex(state)
  const isLight = theme.palette.mode === 'light'

  // VI: Góc ngoài cắt 2px trong polygon để tạo cảm giác bo tròn 2px (clip-path ghi đè border-radius thông thường):
  //     đoạn đầu bo trái + mũi tên phải, các đoạn giữa hõm trái + mũi tên phải, đoạn cuối hõm trái + bo phải.
  // EN: Outer corners are cut by 2px in the polygons to mimic a 2px radius (clip-path overrides border-radius):
  //     first segment rounds left + points right, middle segments notch left + point right, last notches left + rounds right.
  const clipPaths = [
    'polygon(2px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)',
    'polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%)',
    'polygon(0 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 8px 50%)'
  ]

  return (
    <Box sx={{ display: 'flex', userSelect: 'none' }} role='status' aria-label={`${t.status}: ${pickingLabel}`}>
      {steps.map((step, index) => {
        const isActive = index === activeIndex
        const isPast = activeIndex >= 0 && index < activeIndex
        const clipPath = index === 0 ? clipPaths[0] : index === steps.length - 1 ? clipPaths[2] : clipPaths[1]

        return (
          <Box
            key={step.key}
            sx={{
              // VI: Khoảng trống NHÌN THẤY giữa hai đoạn = độ sâu hõm mũi tên (8px) + độ chồng lấn (-6px) = 2px.
              // EN: The VISIBLE gap between segments = arrow notch depth (8px) + overlap (-6px) = 2px.
              ml: index === 0 ? 0 : '-6px',
              minWidth: { xs: 84, sm: 96 },
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
              px: 1.5,
              pl: index === 0 ? 1.5 : 2.5,
              clipPath,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
              fontSize: '0.85rem',
              fontWeight: isActive ? 600 : 500,
              color: isActive
                ? isLight
                  ? theme.palette.primary.main
                  : theme.palette.primary.light
                : isPast
                  ? 'text.primary'
                  : 'text.secondary',
              backgroundColor: isActive
                ? alpha(theme.palette.primary.main, isLight ? 0.16 : 0.28)
                : isPast
                  ? alpha(theme.palette.primary.main, isLight ? 0.08 : 0.14)
                  : isLight
                    ? 'action.hover'
                    : 'transparent'
            }}
          >
            {step.label}
          </Box>
        )
      })}
    </Box>
  )
}

// VI: Trường chỉ đọc dạng ô nhập bị vô hiệu (như ReadOnlyField của trang nhân viên/báo giá) nhưng giữ màu chữ
//     gần như trường thường để dễ đọc giá trị đã lưu.
// EN: Read-only field shaped like a disabled input (like the employee/quotation ReadOnlyField) while keeping
//     near-normal text color so stored values stay readable.
const ReadOnlyField = ({ label, value }: { label: string; value?: ReactNode }) => (
  <TextField
    fullWidth
    size='small'
    label={label}
    value={value ?? '—'}
    disabled
    InputLabelProps={{ shrink: true }}
    InputProps={{ readOnly: true }}
  />
)

// VI: Chi tiết phiếu nhập kho/giao hàng/chuyển nội bộ (mirror form stock.picking của Odoo) theo sườn trang chi tiết báo giá:
//     header quay lại + số phiếu bên trái; cột phải gồm wordmark trạng thái ở trên và hàng nút hành động theo
//     trạng thái ngay bên dưới (Xác nhận phiếu/Hủy phiếu/Trả hàng); tab Chứng từ gồm lưới header (đối tác,
//     đơn gốc, kho nguồn/đích, ngày dự kiến/ngày hoàn thành) và bảng dòng sửa số lượng thực hiện (+lot/serial
//     cho sản phẩm có theo dõi) khi phiếu còn mở; tab Thông tin khác gồm các trường đọc và liên kết đơn gốc/
//     phiếu gốc. Phiếu kho sinh từ đơn đã xác nhận hoặc tạo tay từ trang danh sách nên trang này
//     không có chế độ tạo mới/sửa header (tạo là việc của hộp thoại ở trang danh sách).
// EN: Receipt/delivery/internal-transfer detail (mirrors Odoo's stock.picking form) on the quotation-detail skeleton: back button +
//     picking number on the left; right column with the status wordmark on top and the state-driven action row directly
//     below (Validate/Cancel/Return); the Document tab holds the header grid (partner, origin order, source/destination,
//     scheduled/done dates) and the moves table with editable done quantities (+lot/serial for tracked products) while
//     the picking is open; the Other Information tab holds read-only fields and origin/original-picking links. Pickings
//     are born from confirmed orders or created by hand from the list page, so this page has no create/header-edit mode
//     (creation lives in the list page's dialog).
const PhieuKhoDetail = ({ pickingId, kind }: { pickingId: string; kind: PickingKind }) => {
  const t = useUiText()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const router = useRouter()
  const pathname = usePathname()

  const pickingNumericId = pickingId ? Number(pickingId) : null

  const [record, setRecord] = useState<PickingDetailType | null>(null)

  // VI: Cờ chẩn đoán khi DTO chi tiết không kèm moves[] (BE đang chạy bản cũ chưa restart) — hiện thông báo
  //     rõ trong bảng dòng thay vì để bảng trống khó hiểu.
  // EN: Diagnostic flag when the detail DTO carries no moves[] (the BE is still running the pre-restart
  //     build) — shows a clear notice in the moves table instead of a silently empty table.
  const [movesMissing, setMovesMissing] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [acting, setActing] = useState<boolean>(false)
  const [saveError, setSaveError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')

  const [moves, setMoves] = useState<EditableMoveType[]>([])
  const [dialogAction, setDialogAction] = useState<'validate' | 'cancel' | 'return' | null>(null)
  const [createBackorder, setCreateBackorder] = useState<boolean>(true)
  const [returnValidateNow, setReturnValidateNow] = useState<boolean>(false)
  const [returnQtys, setReturnQtys] = useState<Record<string, string>>({})

  // VI: Cột hiển thị riêng cho bảng dòng phiếu và bảng dòng trong hộp thoại Trả hàng (Sản phẩm luôn hiện ở cả hai
  //     bảng). Ẩn cột chỉ ẩn ô — số đã thực hiện/lot trong state vẫn nguyên vẹn khi xác nhận/trả hàng.
  // EN: Per-table visible columns for the move-lines table and the return dialog's lines table (Product always
  //     shown in both). Hiding a column only hides its cells — done/lot values in state stay intact on validate/return.
  const { isColumnVisible: isMoveColumnVisible, toggleColumnVisible: toggleMoveColumnVisible } = useColumnVisibility()
  const { isColumnVisible: isReturnColumnVisible, toggleColumnVisible: toggleReturnColumnVisible } = useColumnVisibility()

  const normalizedState = (record?.state ?? '').toLowerCase()
  const isReturn = Boolean(record?.isReturn)

  // VI: Phiếu còn mở (xác nhận/hủy/kiểm tra giữ chỗ được) khi chưa done và chưa cancel — validatePickingState
  //     của BE nhận DRAFT/CONFIRMED/ASSIGNED/READY cho thao tác ghi tồn.
  // EN: The picking is still open (validatable/cancellable/reservable) when neither done nor cancelled — the
  //     BE's validatePickingState accepts DRAFT/CONFIRMED/ASSIGNED/READY for stock-writing operations.
  const actionable =
    normalizedState === 'draft' ||
    normalizedState === 'waiting' ||
    normalizedState === 'confirmed' ||
    normalizedState === 'assigned' ||
    normalizedState === 'ready'

  const showValidate = actionable
  const showCancel = actionable


  // VI: Phiếu chuyển nội bộ DONE không có nút Trả hàng (BE createReturn chỉ nhận incoming/outgoing
  //     — muốn đảo chuyển kho thì tạo phiếu chuyển ngược chiều mới).
  // EN: DONE internal transfers get no Return button (BE createReturn only accepts incoming/
  //     outgoing — reverse a transfer by creating an opposite-direction internal transfer).
  const showReturn =
    normalizedState === 'done' && !isReturn && (record?.pickingType ?? '').toLowerCase() !== 'internal'

  // VI: Nhãn loại phiếu từ bản ghi (phiếu trả mở từ trang đối nghịch vẫn đúng loại của chính nó); chưa tải xong
  //     thì dùng nhãn của trang đang đứng (kind).
  // EN: The picking-type label from the record (a return opened from the opposite page still carries its own type);
  //     before loading, fall back to the current page's kind label.
  const currentKind: PickingKind =
    (record?.pickingType ?? '').toLowerCase() === 'incoming' ||
    (record?.pickingType ?? '').toLowerCase() === 'outgoing' ||
    (record?.pickingType ?? '').toLowerCase() === 'internal'
      ? ((record?.pickingType ?? '').toLowerCase() as PickingKind)
      : kind

  const currentConfig = pickingKindConfig[currentKind]

  // VI: Đổ một phiếu đã tải (hoặc vừa xử lý xong) vào form state đang sửa: số lượng thực hiện mặc định là
  //     số lượng đã ghi nhận, rồi tới số đã giữ chỗ ở phiếu giao (đúng như Odoo điền sẵn Done theo move-line
  //     đã reserve), cuối cùng mới là số lượng yêu cầu cho phiếu nhập/BE cũ chưa trả reservedQty.
  // EN: Pour a loaded (or just-acted-on) picking into the editable form state: the done quantity defaults to
  //     the recorded quantity first, then to the reserved quantity on deliveries (exactly like Odoo pre-fills
  //     Done from the reserved move lines), and only then to demand for receipts/legacy BEs without reservedQty.
  const applyRecord = (data: PickingDetailType) => {
    setRecord(data)
    setMovesMissing(!Array.isArray(data.moves))
    setMoves(
      (data.moves ?? []).map(move => ({
        moveId: move.id ?? null,
        productName: move.productName ?? '',
        description: move.description ?? '',
        demandQty: move.demandQty != null ? String(move.demandQty) : '',

        // VI: Phiếu giao/chuyển nội bộ + BE có trả reservedQty: mặc định giao đúng phần đã giữ chỗ
        //     (kể cả 0 khi chưa giữ được hàng nào) cho MỌI sản phẩm gồm lot/serial — như Odoo điền sẵn
        //     Done theo move-line đã reserve; phiếu nhập và BE cũ (reservedQty null) giữ mặc định nhu cầu.
        // EN: Deliveries/internal transfers + a reservedQty from the BE: default to exactly the
        //     reserved part (including 0 when nothing could be reserved yet) for ALL products including
        //     lot/serial — like Odoo pre-filling Done from the reserved move lines; receipts and older
        //     BEs (reservedQty null) keep the demand default.
        doneQtyInput:
          move.doneQty != null && Number(move.doneQty) > 0
            ? String(move.doneQty)
            : ((data.pickingType ?? '').toLowerCase() === 'outgoing' ||
                (data.pickingType ?? '').toLowerCase() === 'internal') &&
                move.reservedQty != null
              ? String(Number(move.reservedQty))
              : move.demandQty != null
                ? String(move.demandQty)
                : '',
        doneQtyRecorded: Number(move.doneQty ?? 0),
        reservedQty: Number(move.reservedQty ?? 0),
        reservedLots: (move.reservedLots ?? [])
          .filter(lot => lot.lotName)
          .map(lot => ({
            lotId: lot.lotId != null ? Number(lot.lotId) : null,
            lotName: String(lot.lotName),
            quantity: Number(lot.quantity ?? 0)
          })),
        uomName: move.uomName ?? '',
        tracking: (move.tracking ?? 'none').toLowerCase(),
        state: move.state ?? null,

        // VI: Điền sẵn các lot/serial đã giữ chỗ (giao/chuyển nội bộ) để người dùng xác nhận ngay mà
        //     không phải gõ lại; phiếu nhập vẫn để trống như cũ.
        // EN: Pre-fill the reserved lots/serials (deliveries/internal transfers) so confirming needs
        //     no re-typing; receipts stay blank as before.
        lotText: (move.reservedLots ?? []).filter(lot => lot.lotName).map(lot => String(lot.lotName)).join(', ')
      }))
    )
  }

  const loadDetail = async (id: number) => {
    const res = await fetch(`${erpUrl}/acc/stock-pickings/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })

    const json = await res.json().catch(() => null)

    if (!res.ok || json?.success === false) {
      throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}`)
    }

    applyRecord(json.data as PickingDetailType)
  }

  useEffect(() => {
    if (pickingNumericId == null || Number.isNaN(pickingNumericId)) return

    let cancelled = false

    void (async () => {
      setLoading(true)

      try {
        const res = await fetch(`${erpUrl}/acc/stock-pickings/${pickingNumericId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })

        const json = await res.json().catch(() => null)

        if (cancelled) return

        if (!res.ok || json?.success === false) {
          throw new Error(json?.message || `ERP API trả về HTTP ${res.status} tại ${erpUrl}. Kiểm tra ERP Java đã chạy tại ${erpUrl} chưa.`)
        }

        applyRecord(json.data as PickingDetailType)
      } catch (exception) {
        if (!cancelled) {
          setSaveError(exception instanceof Error ? exception.message: t.pickingLoadFailed)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, pickingId])

  const goBackToList = () => {
    router.push(pathname.replace(/\/[^/]+$/, ''))
  }

  // VI: Mở một phiếu kho khác (phiếu gốc của return/backorder) ở trang chi tiết đúng loại phiếu của nó.
  // EN: Opens another picking (a return's/backorder's original) on the detail page of its own picking type.
  const openPicking = (targetId: number, targetType?: string | null) => {
    const slug = pickingSlugForType(targetType)

    if (!slug) return

    router.push(pathname.replace(/\/(receipts|deliveries|internal-transfers)\/[^/]+$/, `/${slug}/${targetId}`))
  }

  // VI: Mở đơn gốc (đơn mua với phiếu nhập, đơn bán với phiếu giao) ở trang chi tiết của đơn đó.
  // EN: Opens the origin order (purchase order for receipts, sale order for deliveries) on its detail page.
  const openOriginOrder = () => {
    if (record?.purchaseOrderId != null) {
      router.push(pathname.replace(/\/(receipts|deliveries|internal-transfers)\/[^/]+$/, `/yeucaubaogia/${record.purchaseOrderId}`))
    } else if (record?.saleOrderId != null) {
      router.push(pathname.replace(/\/(receipts|deliveries|internal-transfers)\/[^/]+$/, `/baogia/${record.saleOrderId}`))
    }
  }

  // VI: Loại phiếu của phiếu gốc: return thì ngược loại hiện tại, backorder thì cùng loại hiện tại.
  // EN: The original picking's type: opposite of the current type for returns, same type for backorders.
  const backorderOfType = (() => {
    const type = (record?.pickingType ?? '').toLowerCase()

    if (!isReturn) return type || null

    return type === 'incoming' ? 'outgoing' : type === 'outgoing' ? 'incoming' : null
  })()

  const updateMove = (index: number, patch: Partial<EditableMoveType>) => {
    setMoves(prev => prev.map((move, moveIndex) => (moveIndex === index ? { ...move, ...patch } : move)))
  }

  // VI: Lot/serial của một dòng đã nhập (mỗi token một dòng lot phía BE; serial mỗi số 1 chiếc).
  // EN: The entered lots/serials of one line (one token per BE lot line; serials are one unit each).
  const parseLotTokens = (text: string) =>
    text
      .split(/[\s,;]+/)
      .map(token => token.trim())
      .filter(Boolean)

  // VI: Dòng lot/serial gửi kèm validate cho một dòng có theo dõi: serial mỗi số 1 chiếc (cắt đúng
  //     số lượng thực hiện khi giảm); lot chia số lượng thực hiện lần lượt theo phần đã giữ của từng
  //     lot trong reservedLots (token không có trong phần đã giữ nhận toàn bộ phần còn lại như trước).
  // EN: The lot/serial lines sent with validate for a tracked move: serials one unit each (cut to
  //     exactly the done quantity when reduced); lots split the done quantity across the reserved
  //     parts in reservedLots in order (a token outside the reservation takes the whole remainder).
  const lotLinesForMove = (move: EditableMoveType, done: number) => {
    const tokens = parseLotTokens(move.lotText)

    if (move.tracking === 'none' || tokens.length === 0) return []

    const reservedFor = (token: string) => move.reservedLots.find(lot => lot.lotName === token)

    if (move.tracking === 'serial') {
      return tokens.slice(0, Math.max(0, Math.floor(done))).map(token => {
        const reserved = reservedFor(token)

        return {
          ...(reserved?.lotId != null ? { lotId: reserved.lotId } : {}),
          lotName: token,
          quantity: 1
        }
      })
    }

    let remaining = done

    const lines = tokens
      .map(token => {
        const reserved = reservedFor(token)
        const quantity = reserved ? Math.min(reserved.quantity, Math.max(0, remaining)) : Math.max(0, remaining)

        remaining -= quantity

        return {
          ...(reserved?.lotId != null ? { lotId: reserved.lotId } : {}),
          lotName: token,
          quantity
        }
      })
      .filter(line => line.quantity > 0)

    if (remaining > 0 && lines.length > 0) {
      lines[lines.length - 1] = { ...lines[lines.length - 1], quantity: lines[lines.length - 1].quantity + remaining }
    }

    return lines
  }

  // VI: Kiểm tra số lượng thực hiện + lot trước khi gọi validate (BE vẫn kiểm tra lại và là chốt chặn cuối).
  // EN: Validates done quantities + lots before calling validate (the BE re-checks and stays the final gate).
  const validateForValidate = (): string | null => {
    for (const move of moves) {
      const done = Number(move.doneQtyInput)
      const demand = Number(move.demandQty)

      if (!Number.isFinite(done) || done < 0) return `Số lượng thực hiện của “${move.productName || 'một dòng'}” không hợp lệ.`

      if (Number.isFinite(demand) && done > demand) {
        return `Số lượng thực hiện của “${move.productName || 'một dòng'}” không được vượt quá số lượng yêu cầu.`
      }

      if (actionable && move.tracking !== 'none' && done > 0 && parseLotTokens(move.lotText).length === 0) {
        return `Sản phẩm “${move.productName}” theo dõi ${move.tracking === 'serial' ? 'serial' : 'lot'} — hãy nhập ${move.tracking === 'serial' ? 'số serial' : 'số lot'} cho dòng này.`
      }
    }

    return null
  }

  // VI: Có dòng nào thực hiện ít hơn yêu cầu hay không (kể cả để 0) — khi đó dialog xác nhận hỏi tạo backorder.
  // EN: Whether any line completes below demand (including zero) — then the confirm dialog asks about a backorder.
  const hasPartialQuantities = moves.some(move => {
    const done = Number(move.doneQtyInput)
    const demand = Number(move.demandQty)

    return Number.isFinite(done) && Number.isFinite(demand) && done < demand
  })

  const hasTrackedMoves = moves.some(move => move.tracking !== 'none')

  // VI: Xác nhận phiếu: gửi số lượng thực hiện từng dòng (kèm lot/serial nếu có) và cờ tạo backorder;
  //     BE ghi tồn kho/định giá và trả kết quả gồm phiếu backorder nếu có phần còn lại.
  // EN: Validates the picking: sends per-line done quantities (with lots/serials when present) and the backorder
  //     flag; the BE writes stock/valuation and returns the outcome including any backorder picking.
  const handleValidate = async () => {
    if (pickingNumericId == null) return

    const validationError = validateForValidate()

    if (validationError) {
      setSaveError(validationError)
      setDialogAction(null)

      return
    }

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/stock-pickings/${pickingNumericId}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          createBackorder,
          lines: moves.map(move => {
            const done = Number(move.doneQtyInput) || 0

            return {
              moveId: move.moveId,
              quantity: done,
              lotLines: lotLinesForMove(move, done)
            }
          })
        })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setDialogAction(null)
      await loadDetail(pickingNumericId)

      const backorderName = json?.data?.backorderName as string | undefined

      setSuccess(
        backorderName
          ? `Đã xác nhận phiếu. Đã tạo phiếu backorder ${backorderName} cho phần còn lại.`
          : 'Đã xác nhận phiếu.'
      )
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.confirmPayslipFailed)
      setDialogAction(null)
    } finally {
      setActing(false)
    }
  }

  // VI: Hủy phiếu còn mở sau khi xác nhận ở dialog; thành công thì tải lại phiếu ở trạng thái Đã hủy.
  // EN: Cancels the open picking after dialog confirmation; on success reloads it in the Cancelled state.
  const handleCancel = async () => {
    if (pickingNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/stock-pickings/${pickingNumericId}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      setDialogAction(null)
      await loadDetail(pickingNumericId)
      setSuccess('Đã hủy phiếu.')
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.cancelPayslipFailed)
      setDialogAction(null)
    } finally {
      setActing(false)
    }
  }

  // VI: Kiểm tra giữ chỗ (Check Availability của Odoo): BE giữ thêm từ tồn tự do hiện có cho các dòng
  //     còn thiếu rồi trả phiếu mới; FE tải lại phiếu và báo rõ còn thiếu những dòng nào.
  // EN: Check Availability: the BE tops up reservations from currently free stock and returns the fresh
  //     picking; the FE reloads it and reports exactly which lines are still short.
  const handleReserve = async () => {
    if (pickingNumericId == null) return

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/stock-pickings/${pickingNumericId}/reserve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      await loadDetail(pickingNumericId)

      const stillShort = ((json?.data?.moves ?? []) as PickingMoveType[])
        .filter(move => {
          const demand = Number(move.demandQty ?? 0)
          const reserved = Number(move.reservedQty ?? 0)

          return demand > 0 && reserved < demand
        })
        .map(move => `${move.productName || 'một dòng'} giữ ${formatQty(move.reservedQty ?? 0)}/${formatQty(move.demandQty ?? 0)}`)

      setSuccess(
        stillShort.length > 0
          ? `Đã kiểm tra giữ chỗ — vẫn chưa đủ hàng: ${stillShort.join('; ')}.`
          : 'Đã kiểm tra giữ chỗ — phiếu đã giữ đủ hàng.'
      )
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.checkReservedFailed)
    } finally {
      setActing(false)
    }
  }

  // VI: Mở dialog trả hàng với số lượng trả mặc định bằng số đã thực hiện trên từng dòng gốc.
  // EN: Opens the return dialog with return quantities defaulting to each original line's done quantity.
  const openReturnDialog = () => {
    const initial: Record<string, string> = {}

    ;(record?.moves ?? []).forEach(move => {
      if (move.id != null) initial[String(move.id)] = move.doneQty != null ? String(move.doneQty) : ''
    })
    setReturnQtys(initial)
    setReturnValidateNow(false)
    setDialogAction('return')
  }

  // VI: Tạo phiếu trả hàng (loại phiếu ngược lại) với số lượng trả từng dòng; chọn validate luôn thì BE xác
  //     nhận ngay phiếu trả. Thành công thì mở thẳng phiếu trả vừa tạo ở trang đúng loại của nó.
  // EN: Creates the return picking (opposite type) with per-line return quantities; validating immediately makes the BE
  //     confirm it right away. On success the new return picking opens directly on its own type's page.
  const handleReturn = async () => {
    if (pickingNumericId == null) return

    const returnLines = (record?.moves ?? [])
      .filter(move => move.id != null)
      .map(move => ({
        moveId: move.id as number,
        quantity: Number(returnQtys[String(move.id)]) || 0,
        doneQty: Number(move.doneQty ?? 0),
        productName: move.productName ?? ''
      }))

    for (const line of returnLines) {
      if (line.quantity < 0 || line.quantity > line.doneQty) {
        setSaveError(`Số lượng trả của “${line.productName || 'một dòng'}” phải từ 0 đến ${formatQty(line.doneQty)}.`)
        setDialogAction(null)

        return
      }
    }

    if (!returnLines.some(line => line.quantity > 0)) {
      setSaveError('Phiếu trả hàng cần ít nhất một dòng có số lượng trả lớn hơn 0.')
      setDialogAction(null)

      return
    }

    setActing(true)
    setSaveError('')
    setSuccess('')

    try {
      const res = await fetch(`${erpUrl}/acc/stock-pickings/${pickingNumericId}/return`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          validate: returnValidateNow,
          lines: returnLines.map(line => ({ moveId: line.moveId, quantity: line.quantity }))
        })
      })

      const json = await res.json().catch(() => null)

      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `ERP API trả về HTTP ${res.status}`)
      }

      const newPickingId = json?.data?.id as number | undefined
      const newPickingType = (json?.data?.pickingType as string | undefined) ?? null

      setDialogAction(null)

      if (newPickingId != null) {
        const slug = pickingSlugForType(newPickingType) ?? pickingSlugForType(backorderOfType === 'incoming' ? 'outgoing' : 'incoming')

        if (slug) {
          router.push(pathname.replace(/\/(receipts|deliveries|internal-transfers)\/[^/]+$/, `/${slug}/${newPickingId}`))

          return
        }
      }

      await loadDetail(pickingNumericId)
      setSuccess('Đã tạo phiếu trả hàng.')
    } catch (exception) {
      setSaveError(exception instanceof Error ? exception.message: t.createReturnPickingFailed)
      setDialogAction(null)
    } finally {
      setActing(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    )
  }

  // VI: Ô bảng dùng font Odoo (system-sans, 0.85rem) và màu chữ đậm nhất như các trang hệ thống mới.
  // EN: Table cells use the Odoo font (system-sans, 0.85rem) and the strongest text color like the newer system pages.
  const linesTableSx = (theme: Theme) => ({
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
      fontSize: '0.85rem',
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
      color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
      py: 0.75
    }
  })

  const originOrderName = record?.purchaseOrderName ?? record?.saleOrderName ?? record?.origin ?? null
  const hasOriginOrder = record?.purchaseOrderId != null || record?.saleOrderId != null

  // VI: Cột Giữ chỗ chỉ có ý nghĩa ở phiếu giao (phiếu nhập không giữ chỗ ở kho nguồn); mọi dòng
  //     (gồm lot/serial) còn thiếu giữ chỗ so với nhu cầu là “Không có hàng” như Odoo.
  // EN: The Reserved column only applies to deliveries (receipts reserve nothing at the source);
  //     every line (including lot/serial) reserving less than demand is the “out of stock” case, as in Odoo.
  const showReservedColumn = currentKind === 'outgoing' || currentKind === 'internal'

  const reservationShortages = actionable && showReservedColumn
    ? moves.filter(move => Number(move.demandQty) > Number(move.reservedQty))
    : []

  const documentTabContent = (
    <Box>
      <Grid container spacing={4}>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField
            label={currentConfig.partnerLabel}
            value={
              currentKind === 'internal'
                ? `${record?.sourceLocationName ?? '—'} → ${record?.destinationLocationName ?? '—'}`
                : (record?.partnerName ?? '—')
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
            <Box sx={{ flexGrow: 1 }}>
              <ReadOnlyField
                label={record?.purchaseOrderId != null ? 'Đơn mua' : record?.saleOrderId != null ? 'Đơn bán' : t.originWord}
                value={originOrderName ?? '—'}
              />
            </Box>
            {hasOriginOrder && (
              <Tooltip title={`Mở chi tiết ${record?.purchaseOrderId != null ? 'đơn mua' : 'đơn bán'}`}>
                <IconButton
                  size='small'
                  aria-label={`Mở chi tiết ${record?.purchaseOrderId != null ? 'đơn mua' : 'đơn bán'}`}
                  onClick={openOriginOrder}
                  sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, mt: 0.5 }}
                >
                  <i className='tabler-external-link' />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField label={t.sourceWarehouse} value={record?.sourceLocationName ?? '—'} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField label={t.destinationWarehouse} value={record?.destinationLocationName ?? '—'} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField label={t.scheduledDate} value={formatDateTime(record?.scheduledDate)} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ReadOnlyField label={t.completionDate} value={formatDateTime(record?.doneDate)} />
        </Grid>
        {record?.backorderOfId != null && (
          <Grid item xs={12} sm={6} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <Box sx={{ flexGrow: 1 }}>
                <ReadOnlyField label={isReturn ? 'Phiếu gốc (được trả)' : 'Phiếu gốc (backorder)'} value={record.backorderOfName ?? '—'} />
              </Box>
              {pickingSlugForType(backorderOfType) && (
                <Tooltip title={t.openOriginDocument}>
                  <IconButton
                    size='small'
                    aria-label={t.openOriginDocument}
                    onClick={() => openPicking(record.backorderOfId as number, backorderOfType)}
                    sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, mt: 0.5 }}
                  >
                    <i className='tabler-external-link' />
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Grid>
        )}
      </Grid>

      {actionable && hasTrackedMoves && (
        <Alert severity='info' sx={{ mt: 3 }}>
          Một số sản phẩm theo dõi lot/serial: ô Lot/Serial đã điền sẵn các lot/serial đã giữ chỗ ở phiếu giao/chuyển nội bộ
          — sửa khi cần đổi lot giao, hoặc nhập số lot/các số serial cách nhau bởi dấu phẩy/khoảng trắng ở phiếu nhập.
        </Alert>
      )}

      {reservationShortages.length > 0 && (
        <Alert severity='warning' sx={{ mt: 3 }}>
          Không có hàng: chưa giữ đủ cho{' '}
          {reservationShortages
            .map(move => `${move.productName || 'một dòng'} (giữ ${formatQty(move.reservedQty)}/${formatQty(move.demandQty)})`)
            .join('; ')}
          . Hàng về kho sẽ được giữ thêm khi bấm Kiểm tra giữ chỗ; xác nhận phiếu sẽ giao phần đã giữ và tạo backorder phần còn lại
          nếu chọn tạo backorder.
        </Alert>
      )}

      <TableContainer sx={{ overflowX: 'auto', mt: 3 }}>
        <Table size='small' sx={linesTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ minWidth: 220 }}>{t.product}</TableCell>
              {isMoveColumnVisible('description') && <TableCell sx={{ minWidth: 180 }}>{t.description}</TableCell>}
              {isMoveColumnVisible('demandQty') && <TableCell align='right'>{t.requestedQty}</TableCell>}
              {showReservedColumn && isMoveColumnVisible('reservedQty') && <TableCell align='right'>{t.reservedQty}</TableCell>}
              {isMoveColumnVisible('doneQty') && <TableCell align='right'>{t.doneQty}</TableCell>}
              {isMoveColumnVisible('uom') && <TableCell>{t.unit}</TableCell>}
              {isMoveColumnVisible('lotSerial') && <TableCell sx={{ minWidth: 180 }}>Lot/Serial</TableCell>}
              {isMoveColumnVisible('state') && <TableCell align='center'>{t.status}</TableCell>}
              {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (Sản phẩm khóa — luôn tick trong popover).
                  EN: Column-picker button in the last header cell (Product locked — always ticked in the popover). */}
              <ColumnVisibilityPickerCell
                lockedOptions={[{ key: 'product', label: t.product }]}
                options={[
                  { key: 'description', label: t.description },
                  { key: 'demandQty', label: t.requestedQty },
                  ...(showReservedColumn ? [{ key: 'reservedQty', label: t.reservedQty }] : []),
                  { key: 'doneQty', label: t.doneQty },
                  { key: 'uom', label: t.unit },
                  { key: 'lotSerial', label: 'Lot/Serial' },
                  { key: 'state', label: t.status }
                ]}
                isColumnVisible={isMoveColumnVisible}
                onToggleColumnVisible={toggleMoveColumnVisible}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {moves.map((move, moveIndex) => (
              <TableRow key={move.moveId ?? moveIndex}>
                <TableCell>
                  {move.productName || '—'}
                  {move.tracking !== 'none' && (
                    <Chip
                      size='small'
                      label={move.tracking === 'serial' ? 'Serial' : 'Lot'}
                      variant='outlined'
                      sx={{ ml: 1, height: 20 }}
                    />
                  )}
                </TableCell>
                {isMoveColumnVisible('description') && <TableCell>{move.description || '—'}</TableCell>}
                {isMoveColumnVisible('demandQty') && (
                  <TableCell align='right'>{formatQty(move.demandQty)}</TableCell>
                )}
                {showReservedColumn && isMoveColumnVisible('reservedQty') && (
                  <TableCell
                    align='right'
                    sx={{
                      color:
                        actionable && Number(move.reservedQty) < Number(move.demandQty) ? 'warning.main' : undefined,
                      fontWeight: actionable && Number(move.reservedQty) < Number(move.demandQty) ? 600 : undefined
                    }}
                  >
                    {formatQty(move.reservedQty)}
                  </TableCell>
                )}
                {isMoveColumnVisible('doneQty') && (
                  <TableCell align='right'>
                    {actionable ? (
                      <TextField
                        size='small'
                        value={move.doneQtyInput}
                        disabled={acting}
                        inputProps={{ inputMode: 'decimal' }}
                        onChange={event => updateMove(moveIndex, { doneQtyInput: event.target.value })}
                      />
                    ) : (
                      formatQty(move.doneQtyRecorded)
                    )}
                  </TableCell>
                )}
                {isMoveColumnVisible('uom') && <TableCell>{move.uomName || '—'}</TableCell>}
                {isMoveColumnVisible('lotSerial') && (
                  <TableCell>
                    {actionable && move.tracking !== 'none' ? (
                      <TextField
                        fullWidth
                        size='small'
                        value={move.lotText}
                        disabled={acting}
                        placeholder={move.tracking === 'serial' ? 'SN-001, SN-002…' : 'Nhập số lot…'}
                        onChange={event => updateMove(moveIndex, { lotText: event.target.value })}
                      />
                    ) : (
                      '—'
                    )}
                  </TableCell>
                )}
                {isMoveColumnVisible('state') && <TableCell align='center'>{pickingMoveStateLabel(move.state)}</TableCell>}
                {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                <TableCell />
              </TableRow>
            ))}
            {moves.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={
                    1 +
                    (isMoveColumnVisible('description') ? 1 : 0) +
                    (isMoveColumnVisible('demandQty') ? 1 : 0) +
                    (showReservedColumn && isMoveColumnVisible('reservedQty') ? 1 : 0) +
                    (isMoveColumnVisible('doneQty') ? 1 : 0) +
                    (isMoveColumnVisible('uom') ? 1 : 0) +
                    (isMoveColumnVisible('lotSerial') ? 1 : 0) +
                    (isMoveColumnVisible('state') ? 1 : 0) +
                    1
                  }
                  align='center'
                  sx={{ py: 4, color: 'text.secondary' }}
                >
                  {movesMissing
                    ? 'Không tải được dòng hàng từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.'
                    : 'Phiếu chưa có dòng dịch chuyển nào.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {actionable && (
        <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', mt: 1.5 }}>
          Số lượng thực hiện để trống/0 nghĩa là dòng đó chưa xử lý ở lần xác nhận này; phần còn lại sẽ nằm trên phiếu backorder
          nếu chọn tạo backorder ở hộp xác nhận.
          {showReservedColumn &&
            ' Ở phiếu giao, số đã thực hiện mặc định bằng số đã giữ chỗ ở kho nguồn — sửa lên quá phần giữ được sẽ bị ERP chặn vì vượt tồn khả dụng.'}
        </Typography>
      )}
    </Box>
  )

  const otherTabContent = (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label='Loại phiếu' value={pickingTypeLabel(record?.pickingType)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label={t.status} value={pickingStateLabel(record?.state)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label={isReturn ? 'Phiếu trả của phiếu gốc' : 'Phiếu thường / backorder'} value={isReturn ? 'Phiếu trả hàng' : record?.backorderOfId != null ? 'Phiếu backorder' : t.originDocument} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label={t.scheduledDate} value={formatDateTime(record?.scheduledDate)} />
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <ReadOnlyField label={t.completionDate} value={formatDateTime(record?.doneDate)} />
      </Grid>
      <Grid item xs={12}>
        <Typography variant='body2' sx={{ color: 'text.secondary' }}>
          Phiếu kho sinh tự động từ đơn mua/đơn bán đã xác nhận: nhập hàng làm tăng tồn kho và số lượng đã nhận trên đơn mua; giao
          hàng làm giảm tồn kho và tăng số lượng đã giao trên đơn bán. Phiếu đã hoàn thành muốn sửa sai thì tạo phiếu trả hàng chứ
          không sửa trực tiếp.
        </Typography>
      </Grid>
    </Grid>
  )

  const actionButton = (tooltip: string, icon: ReactNode, onClick: () => void, disabled: boolean = acting) => (
    <Tooltip title={tooltip}>
      <span>
        <IconButton
          size='small'
          onClick={onClick}
          disabled={disabled}
          aria-label={tooltip}
          sx={{ border: 1, borderColor: 'divider', width: 36, height: 36, p: 0 }}
        >
          {icon}
        </IconButton>
      </span>
    </Tooltip>
  )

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
        //     Trang cao cố định như các trang báo cáo (sườn Card của các trang báo cáo đang hiển thị chuẩn) —
        //     header cố định, phần tab bên dưới cuộn trong vùng riêng, trang chính không cuộn.
        // EN: Inputs and labels use the Odoo font/size (system-sans, 0.85rem) like the newer system pages.
        //     Fixed-height page like the report pages (the Card skeleton of the correctly displaying report
        //     pages) — the header stays fixed, the tabs below scroll in their own area; the page itself does not scroll.
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      {/* VI: Hàng tiêu đề: nút quay lại + số phiếu bên trái; cột phải canh phải gồm wordmark trạng thái ở trên
          và hàng nút hành động theo trạng thái ngay bên dưới (như trang chi tiết báo giá/bút toán).
          EN: Heading row: back button + picking number on the left; right-aligned column with the status
          wordmark on top and the state-driven action-button row directly below it (like the quotation/journal details). */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 3,
          flexWrap: 'wrap'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Tooltip title={t.backToList}>
            <IconButton
              size='small'
              onClick={goBackToList}
              aria-label={t.backToList}
              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
            >
              <i className='tabler-arrow-left' />
            </IconButton>
          </Tooltip>
          <Typography variant='h5' sx={{ fontWeight: 600 }}>
            {record?.name ?? `${currentConfig.listTitle} #${pickingId}`}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {record &&
              (pickingStateStepIndex(record.state) >= 0 ? (
                <PickingStatusBar state={record.state} pickingLabel={currentConfig.pickingLabel} />
              ) : (
                <Chip size='small' label={record.state ?? '—'} variant='outlined' sx={{ height: 28 }} />
              ))}
            {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng wordmark với tiêu đề trang. */}
            {/* EN: Toggle for this page's own right history panel at the top-right, on the wordmark row with the page title. */}
            <UserHistoryToggleButton />
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {showValidate && actionButton('Xác nhận phiếu', <i className='tabler-check' />, () => setDialogAction('validate'))}
            {actionable &&
              (currentKind === 'outgoing' || currentKind === 'internal') &&
              actionButton('Kiểm tra giữ chỗ', <i className='tabler-refresh' />, handleReserve)}
            {showCancel && actionButton('Hủy phiếu', <i className='tabler-ban' />, () => setDialogAction('cancel'))}
            {showReturn && actionButton('Trả hàng', <i className='tabler-arrow-back-up' />, openReturnDialog)}
            {acting && <CircularProgress size={36} />}
          </Box>
        </Box>
      </Box>

      {saveError && (
        <Typography variant='body2' sx={{ color: 'error.main', mt: 2 }}>
          {saveError}
        </Typography>
      )}
      {success && (
        <Alert severity='success' sx={{ mt: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      {/* VI: Vùng cuộn nội bộ như sườn trang báo cáo (header cố định ở trên, phần tab cuộn bên trong khung cố định).
          EN: Internal scroll area like the report-page skeleton (fixed header above, tabs scroll inside the fixed frame). */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, minWidth: 0, mt: 4 }}>
          {/* VI: Hàng tab dùng trọn bộ định dạng như trang chi tiết sản phẩm: các nút cách nhau 2px, thang nền
              primary đậm dần tới tab active đậm nhất, bo góc trên ngoài của tab đầu/cuối 2px, chiều cao 38px. */}
          {/* EN: Tab bar uses the full product-detail formatting: 2px gap between buttons, primary background
              ladder darkening to the active tab, 2px outer top corners, 38px height. */}
          <OdooTabs
            tabGap='2px'
            strongTabColors
            roundedTabCorners
            tabHeight={38}
            defaultValue='document'
            tabs={[
              { value: 'document', label: t.document, icon: 'tabler-list-details', content: documentTabContent },
              { value: 'other', label: t.otherInfo, icon: 'tabler-info-circle', content: otherTabContent }
            ]}
          />
        </Box>
      </Box>

      <Dialog open={dialogAction === 'validate'} onClose={() => !acting && setDialogAction(null)}>
        <DialogTitle>{t.confirmDocument}</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn xác nhận {currentConfig.pickingLabel} <strong>{record?.name ?? ''}</strong>? Tồn kho sẽ được cập nhật
            theo số lượng đã thực hiện trên từng dòng.
          </Typography>
          {hasPartialQuantities && (
            <FormControlLabel
              sx={{ mt: 2 }}
              control={<Switch checked={createBackorder} disabled={acting} onChange={event => setCreateBackorder(event.target.checked)} />}
              label={t.createBackorderFailed}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDialogAction(null)} disabled={acting}>{t.no}</Button>
          <Button variant='contained' disabled={acting} onClick={handleValidate}>
            {acting ? 'Đang xử lý…' : t.confirmDocument}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={dialogAction === 'cancel'} onClose={() => !acting && setDialogAction(null)}>
        <DialogTitle>{t.cancelDocumentBtn}</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc muốn hủy {currentConfig.pickingLabel} <strong>{record?.name ?? ''}</strong>? Phiếu đã hủy không xác nhận được
            nữa; tồn kho không thay đổi.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDialogAction(null)} disabled={acting}>{t.no}</Button>
          <Button variant='contained' color='error' disabled={acting} onClick={handleCancel}>
            {acting ? 'Đang xử lý…' : t.cancelDocumentBtn}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={dialogAction === 'return'} onClose={() => !acting && setDialogAction(null)} maxWidth='md' fullWidth>
        <DialogTitle>{t.returnGoodsWord}</DialogTitle>
        <DialogContent>
          <Typography variant='body2' sx={{ mb: 2 }}>
            Tạo phiếu trả cho {currentConfig.pickingLabel} <strong>{record?.name ?? ''}</strong> — số lượng trả không được vượt quá số
            đã thực hiện trên từng dòng gốc.
          </Typography>
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size='small' sx={linesTableSx}>
              <TableHead>
                <TableRow>
                  <TableCell>{t.product}</TableCell>
                  {isReturnColumnVisible('doneQty') && <TableCell align='right'>{t.doneQty}</TableCell>}
                  {isReturnColumnVisible('returnQty') && <TableCell align='right'>{t.returnQty}</TableCell>}
                  {/* VI: Nút chọn cột hiển thị ở ô cuối hàng tiêu đề (Sản phẩm khóa — luôn tick trong popover).
                      EN: Column-picker button in the last header cell (Product locked — always ticked in the popover). */}
                  <ColumnVisibilityPickerCell
                    lockedOptions={[{ key: 'product', label: t.product }]}
                    options={[
                      { key: 'doneQty', label: t.doneQty },
                      { key: 'returnQty', label: t.returnQty }
                    ]}
                    isColumnVisible={isReturnColumnVisible}
                    onToggleColumnVisible={toggleReturnColumnVisible}
                  />
                </TableRow>
              </TableHead>
              <TableBody>
                {(record?.moves ?? []).map((move: PickingMoveType) => (
                  <TableRow key={move.id ?? `${move.productId ?? ''}-${move.productName ?? ''}`}>
                    <TableCell>{move.productName ?? '—'}</TableCell>
                    {isReturnColumnVisible('doneQty') && (
                      <TableCell align='right'>{formatQty(move.doneQty)}</TableCell>
                    )}
                    {isReturnColumnVisible('returnQty') && (
                      <TableCell align='right'>
                        <TextField
                          size='small'
                          disabled={acting}
                          inputProps={{ inputMode: 'decimal' }}
                          value={move.id != null ? (returnQtys[String(move.id)] ?? '') : ''}
                          onChange={event =>
                            move.id != null && setReturnQtys(prev => ({ ...prev, [String(move.id)]: event.target.value }))
                          }
                        />
                      </TableCell>
                    )}
                    {/* VI: Ô trống khớp cột nút chọn cột trên hàng tiêu đề. EN: Empty cell matching the header row's column-picker cell. */}
                    <TableCell />
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <FormControlLabel
            sx={{ mt: 2 }}
            control={<Switch checked={returnValidateNow} disabled={acting} onChange={event => setReturnValidateNow(event.target.checked)} />}
            label='Xác nhận luôn phiếu trả hàng'
          />
        </DialogContent>
        <DialogActions>
          <Button variant='outlined' onClick={() => setDialogAction(null)} disabled={acting}>{t.cancel}</Button>
          <Button variant='contained' disabled={acting} onClick={handleReturn}>
            {acting ? 'Đang xử lý…' : 'Tạo phiếu trả hàng'}
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PhieuKhoDetail
