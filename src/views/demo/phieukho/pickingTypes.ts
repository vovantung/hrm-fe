// VI: Kiểu dữ liệu + nhãn dùng chung cho hai trang phiếu kho (Phiếu nhập kho incoming,
//     Giao hàng outgoing) — cả hai đều là stock.picking của Odoo, chỉ khác loại phiếu/đơn gốc.
// EN: Shared types + labels for the two picking pages (incoming receipts, outgoing deliveries)
//     — both are Odoo stock.picking records, differing only in picking type and origin order.

// VI: Một dòng dịch chuyển trên phiếu (stock.move) như BE trả trong chi tiết phiếu kho:
//     số lượng yêu cầu (demand), đã thực hiện dự kiến (done), đơn vị, trạng thái dòng và
//     cách theo dõi lot/serial của sản phẩm (none/lot/serial).
// EN: One move line on the picking (stock.move) as returned by the BE picking detail: demand
//     quantity, planned done quantity, UoM, line state, and the product's lot/serial tracking.
export type PickingMoveType = {
  id?: number | null
  productId?: number | null
  productName?: string | null
  description?: string | null
  demandQty?: number | string | null
  doneQty?: number | string | null
  uomName?: string | null
  state?: string | null
  tracking?: string | null
  sourceLocationName?: string | null
  destinationLocationName?: string | null
}

// VI: Chi tiết một phiếu kho (GET /acc/stock-pickings/{id}) — header đầy đủ + các dòng move.
//     Danh sách (search) dùng cùng kiểu này nhưng moves=null (chỉ header).
// EN: One picking detail (GET /acc/stock-pickings/{id}) — full header + move lines.
//     Lists (search) reuse this type with moves=null (header only).
export type PickingDetailType = {
  id: number
  name?: string | null
  state?: string | null
  pickingType?: string | null
  pickingTypeId?: number | null
  partnerId?: number | null
  partnerName?: string | null
  sourceLocationId?: number | null
  sourceLocationName?: string | null
  destinationLocationId?: number | null
  destinationLocationName?: string | null
  scheduledDate?: string | null
  doneDate?: string | null
  purchaseOrderId?: number | null
  purchaseOrderName?: string | null
  saleOrderId?: number | null
  saleOrderName?: string | null
  origin?: string | null
  backorderOfId?: number | null
  backorderOfName?: string | null
  isReturn?: boolean | null
  moves?: PickingMoveType[] | null
}

// VI: Cấu hình theo loại phiếu: trang nhập (incoming, đơn gốc là đơn mua) và trang giao
//     (outgoing, đơn gốc là đơn bán) dùng chung một sườn danh sách/chi tiết.
// EN: Per-picking-type config: the receipts page (incoming, origin is a purchase order) and
//     the deliveries page (outgoing, origin is a sale order) share one list/detail skeleton.
export type PickingKind = 'incoming' | 'outgoing'

export const pickingKindConfig: Record<
  PickingKind,
  {
    slug: string
    listTitle: string
    partnerLabel: string
    originSlug: string
    originLabel: string
    pickingLabel: string
  }
> = {
  incoming: {
    slug: 'receipts',
    listTitle: 'Phiếu nhập kho',
    partnerLabel: 'Nhà cung cấp',
    originSlug: 'yeucaubaogia',
    originLabel: 'Đơn mua',
    pickingLabel: 'phiếu nhập kho'
  },
  outgoing: {
    slug: 'deliveries',
    listTitle: 'Giao hàng',
    partnerLabel: 'Khách hàng',
    originSlug: 'baogia',
    originLabel: 'Đơn bán',
    pickingLabel: 'phiếu giao hàng'
  }
}

// VI: Slug trang chi tiết theo loại phiếu (phiếu trả của phiếu nhập là phiếu giao và ngược lại);
//     chuyển kho nội bộ (internal) chưa có trang riêng nên trả null (chỉ hiển thị thông tin).
// EN: Detail-page slug per picking type (a receipt's return is a delivery and vice versa);
//     internal transfers have no page yet, hence null (information only).
export const pickingSlugForType = (pickingType?: string | null): string | null => {
  switch ((pickingType ?? '').toLowerCase()) {
    case 'incoming':
      return 'receipts'
    case 'outgoing':
      return 'deliveries'
    default:
      return null
  }
}

// VI: Nhãn trạng thái phiếu theo từ vựng selection của Odoo 20 (draft/waiting/confirmed/
//     assigned/done/cancel); BE trả tên enum (READY = assigned) nên chuẩn hoá hoa/thường.
// EN: Picking state labels from Odoo 20's selection vocabulary (draft/waiting/confirmed/
//     assigned/done/cancel); the BE returns enum names (READY = assigned), hence normalisation.
export const pickingStateLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'draft':
      return 'Nháp'
    case 'waiting':
      return 'Chờ xử lý'
    case 'confirmed':
      return 'Đã xác nhận'
    case 'assigned':
    case 'ready':
      return 'Sẵn sàng'
    case 'done':
      return 'Hoàn thành'
    case 'cancel':
      return 'Đã hủy'
    default:
      return value ?? '—'
  }
}

// VI: Nhãn trạng thái dòng move (cùng từ vựng với trạng thái phiếu).
// EN: Move-line state labels (same vocabulary as picking states).
export const pickingMoveStateLabel = (value?: string | null) => pickingStateLabel(value)

// VI: Nhãn loại phiếu theo mã picking_type_code của Odoo.
// EN: Picking-type labels by Odoo's picking_type_code.
export const pickingTypeLabel = (value?: string | null) => {
  switch ((value ?? '').toLowerCase()) {
    case 'incoming':
      return 'Phiếu nhập kho'
    case 'outgoing':
      return 'Giao hàng'
    case 'internal':
      return 'Chuyển kho nội bộ'
    default:
      return value ?? '—'
  }
}

// VI: Ánh xạ trạng thái phiếu sang chỉ số bước trên wordmark (Nháp → Chờ xử lý → Sẵn sàng →
//     Hoàn thành → Đã hủy; confirmed/assigned/ready cùng ở bước Sẵn sàng). Trạng thái lạ trả -1:
//     không đoạn nào sáng, header hiện chip trạng thái thay thế (như các trang chi tiết khác).
// EN: Map the picking state to a wordmark step index (Draft → Waiting → Ready → Done →
//     Cancelled; confirmed/assigned/ready share the Ready step). Unknown states return -1:
//     no segment lit and the header falls back to a state chip (like the other details).
export function pickingStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'waiting':
      return 1
    case 'confirmed':
    case 'assigned':
    case 'ready':
      return 2
    case 'done':
      return 3
    case 'cancel':
      return 4
    default:
      return -1
  }
}

export const PICKING_STATUS_STEPS = [
  { key: 'draft', label: 'Nháp' },
  { key: 'waiting', label: 'Chờ xử lý' },
  { key: 'assigned', label: 'Sẵn sàng' },
  { key: 'done', label: 'Hoàn thành' },
  { key: 'cancel', label: 'Đã hủy' }
]

// VI: Định dạng ngày ISO của BE sang dd/mm/yyyy (BE trả LocalDateTime dạng ISO cho các mốc ngày phiếu).
// EN: Formats the BE ISO date to dd/mm/yyyy (the BE returns LocalDateTime ISO values for picking dates).
export const formatDate = (value?: string | null) => {
  if (!value) return '—'

  const parts = String(value).slice(0, 10).split('-')

  return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : String(value)
}

// VI: Định dạng datetime ISO của BE sang dd/mm/yyyy hh:mm để hiện ngày dự kiến/ngày hoàn thành.
// EN: Formats the BE ISO datetime to dd/mm/yyyy hh:mm for scheduled/done dates.
export const formatDateTime = (value?: string | null) => {
  if (!value) return '—'

  const datePart = formatDate(value)
  const timePart = String(value).slice(11, 16)

  return /^\d{2}:\d{2}$/.test(timePart) ? `${datePart} ${timePart}` : datePart
}

// VI: Định dạng số lượng vi-VN không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats quantities in vi-VN without trailing decimals (the BE returns BigDecimal as numbers).
export const formatQty = (value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount) ? new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 }).format(amount) : '—'
}
