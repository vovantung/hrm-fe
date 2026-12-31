// VI: Kiểu dữ liệu + nhãn dùng chung cho hai trang phiếu kho (Phiếu nhập kho incoming,
//     Giao hàng outgoing) — cả hai đều là stock.picking của Odoo, chỉ khác loại phiếu/đơn gốc.
// EN: Shared types + labels for the two picking pages (incoming receipts, outgoing deliveries)
//     — both are Odoo stock.picking records, differing only in picking type and origin order.
import type { UiLocale } from '@/utils/uiText'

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

  // VI: Số lượng dòng đang giữ chỗ ở kho nguồn (chỉ phiếu giao/chuyển nội bộ; null ở BE cũ và
  //     phiếu nhập luôn 0) — ô Đã thực hiện mặc định theo số này ở phiếu giao.
  // EN: Quantity this move currently reserves at the source location (deliveries/internal only;
  //     null from older BEs and always 0 on receipts) — the Done input defaults to it on deliveries.
  reservedQty?: number | string | null

  // VI: Phân bổ phần đã giữ chỗ theo từng lot/serial (chỉ sản phẩm có theo dõi ở phiếu giao/chuyển
  //     nội bộ; rỗng/null ở dòng không theo dõi, phiếu nhập và BE cũ) — FE điền sẵn ô lot/serial.
  // EN: The reserved part split per lot/serial (tracked products on deliveries/internal transfers
  //     only; empty/null on untracked moves, receipts and older BEs) — pre-fills the lot/serial input.
  reservedLots?: { lotId?: number | string | null; lotName?: string | null; quantity?: number | string | null }[] | null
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

// VI: Cấu hình theo loại phiếu: trang nhập (incoming, đơn gốc là đơn mua), trang giao
//     (outgoing, đơn gốc là đơn bán) và trang chuyển kho nội bộ (internal, không đơn gốc —
//     luồng kho hiện bằng kho nguồn → kho đích) dùng chung một sườn danh sách/chi tiết.
// EN: Per-picking-type config: the receipts page (incoming, origin is a purchase order), the
//     deliveries page (outgoing, origin is a sale order) and the internal transfers page
//     (internal, no origin order — the stock flow shows as source → destination) share one
//     list/detail skeleton.
export type PickingKind = 'incoming' | 'outgoing' | 'internal'

export type PickingKindConfigType = {
  slug: string
  listTitle: string
  partnerLabel: string
  originSlug: string
  originLabel: string
  pickingLabel: string
}

// VI: Cấu hình theo loại phiếu theo từng ngôn ngữ (slug/originSlug giữ nguyên ở mọi locale).
// EN: Per-locale picking-type config (slug/originSlug stay the same in every locale).
const PICKING_KIND_CONFIG_BY_LOCALE: Record<UiLocale, Record<PickingKind, PickingKindConfigType>> = {
  vi: {
    incoming: {
      slug: 'receipts',
      listTitle: 'Phiếu nhập kho',
      partnerLabel: 'Nhà cung cấp',
      originSlug: 'requests-for-quotation',
      originLabel: 'Đơn mua',
      pickingLabel: 'phiếu nhập kho'
    },
    outgoing: {
      slug: 'deliveries',
      listTitle: 'Giao hàng',
      partnerLabel: 'Khách hàng',
      originSlug: 'quotations',
      originLabel: 'Đơn bán',
      pickingLabel: 'phiếu giao hàng'
    },
    internal: {
      slug: 'internal-transfers',
      listTitle: 'Chuyển kho nội bộ',
      partnerLabel: 'Luồng kho',
      originSlug: 'internal-transfers',
      originLabel: 'Nguồn gốc',
      pickingLabel: 'phiếu chuyển kho nội bộ'
    }
  },
  en: {
    incoming: {
      slug: 'receipts',
      listTitle: 'Warehouse receipt',
      partnerLabel: 'Vendor',
      originSlug: 'requests-for-quotation',
      originLabel: 'Purchase Order',
      pickingLabel: 'warehouse receipt'
    },
    outgoing: {
      slug: 'deliveries',
      listTitle: 'Delivery',
      partnerLabel: 'Customer',
      originSlug: 'quotations',
      originLabel: 'Sales Order',
      pickingLabel: 'delivery slip'
    },
    internal: {
      slug: 'internal-transfers',
      listTitle: 'Internal warehouse transfer',
      partnerLabel: 'Warehouse flow',
      originSlug: 'internal-transfers',
      originLabel: 'Origin',
      pickingLabel: 'internal transfer slip'
    }
  },
  fr: {
    incoming: {
      slug: 'receipts',
      listTitle: 'Bon de réception d’entrepôt',
      partnerLabel: 'Fournisseur',
      originSlug: 'requests-for-quotation',
      originLabel: 'Commande d’achat',
      pickingLabel: 'bon de réception d’entrepôt'
    },
    outgoing: {
      slug: 'deliveries',
      listTitle: 'Livraison',
      partnerLabel: 'Client',
      originSlug: 'quotations',
      originLabel: 'Commande de vente',
      pickingLabel: 'bon de livraison'
    },
    internal: {
      slug: 'internal-transfers',
      listTitle: 'Transfert interne d’entrepôt',
      partnerLabel: 'Flux d’entrepôt',
      originSlug: 'internal-transfers',
      originLabel: 'Origine',
      pickingLabel: 'bon de transfert interne'
    }
  },
  ar: {
    incoming: {
      slug: 'receipts',
      listTitle: 'إيصال استلام المستودع',
      partnerLabel: 'المورد',
      originSlug: 'requests-for-quotation',
      originLabel: 'أمر الشراء',
      pickingLabel: 'إيصال استلام المستودع'
    },
    outgoing: {
      slug: 'deliveries',
      listTitle: 'التسليم',
      partnerLabel: 'العميل',
      originSlug: 'quotations',
      originLabel: 'أمر البيع',
      pickingLabel: 'إيصال التسليم'
    },
    internal: {
      slug: 'internal-transfers',
      listTitle: 'تحويل داخلي بين المستودعات',
      partnerLabel: 'تدفق المستودع',
      originSlug: 'internal-transfers',
      originLabel: 'المصدر',
      pickingLabel: 'إيصال تحويل داخلي'
    }
  }
}

export const getPickingKindConfig = (locale: UiLocale): Record<PickingKind, PickingKindConfigType> =>
  PICKING_KIND_CONFIG_BY_LOCALE[locale]

// VI: Slug trang chi tiết theo loại phiếu (phiếu trả của phiếu nhập là phiếu giao và ngược lại);
//     chuyển kho nội bộ có trang riêng /warehouse/internal-transfers từ 2026-12-26.
// EN: Detail-page slug per picking type (a receipt's return is a delivery and vice versa);
//     internal transfers have their own /warehouse/internal-transfers page since 2026-12-26.
export const pickingSlugForType = (pickingType?: string | null): string | null => {
  switch ((pickingType ?? '').toLowerCase()) {
    case 'incoming':
      return 'receipts'
    case 'outgoing':
      return 'deliveries'
    case 'internal':
      return 'internal-transfers'
    default:
      return null
  }
}

// VI: Nhãn trạng thái phiếu theo từ vựng selection của Odoo 20 (draft/waiting/confirmed/
//     assigned/done/cancel); BE trả tên enum (READY = assigned) nên chuẩn hoá hoa/thường.
// EN: Picking state labels from Odoo 20's selection vocabulary (draft/waiting/confirmed/
//     assigned/done/cancel); the BE returns enum names (READY = assigned), hence normalisation.
const PICKING_STATE_LABELS_BY_LOCALE: Record<UiLocale, Record<string, string>> = {
  vi: {
    draft: 'Nháp',
    waiting: 'Chờ xử lý',
    confirmed: 'Chờ xử lý',
    partially_available: 'Giữ một phần',
    assigned: 'Sẵn sàng',
    ready: 'Sẵn sàng',
    done: 'Hoàn thành',
    cancel: 'Đã hủy'
  },
  en: {
    draft: 'Draft',
    waiting: 'Pending',
    confirmed: 'Pending',
    partially_available: 'Partially available',
    assigned: 'Ready',
    ready: 'Ready',
    done: 'Done',
    cancel: 'Cancelled'
  },
  fr: {
    draft: 'Brouillon',
    waiting: 'En attente',
    confirmed: 'En attente',
    partially_available: 'Partiellement réservé',
    assigned: 'Prêt',
    ready: 'Prêt',
    done: 'Terminé',
    cancel: 'Annulé'
  },
  ar: {
    draft: 'مسودة',
    waiting: 'قيد الانتظار',
    confirmed: 'قيد الانتظار',
    partially_available: 'محجوز جزئيًا',
    assigned: 'جاهز',
    ready: 'جاهز',
    done: 'مكتمل',
    cancel: 'ملغي'
  }
}

export const pickingStateLabel = (locale: UiLocale, value?: string | null) => {
  const key = (value ?? '').toLowerCase()

  return PICKING_STATE_LABELS_BY_LOCALE[locale][key] ?? value ?? '—'
}

// VI: Nhãn trạng thái dòng move (cùng từ vựng với trạng thái phiếu).
// EN: Move-line state labels (same vocabulary as picking states).
export const pickingMoveStateLabel = (locale: UiLocale, value?: string | null) => pickingStateLabel(locale, value)

// VI: Nhãn loại phiếu theo mã picking_type_code của Odoo.
// EN: Picking-type labels by Odoo's picking_type_code.
export const pickingTypeLabel = (locale: UiLocale, value?: string | null) => {
  const config = PICKING_KIND_CONFIG_BY_LOCALE[locale]

  switch ((value ?? '').toLowerCase()) {
    case 'incoming':
      return config.incoming.listTitle
    case 'outgoing':
      return config.outgoing.listTitle
    case 'internal':
      return config.internal.listTitle
    default:
      return value ?? '—'
  }
}

// VI: Ánh xạ trạng thái phiếu sang chỉ số bước trên wordmark (Nháp → Chờ xử lý → Sẵn sàng →
//     Hoàn thành → Đã hủy; confirmed = chờ giữ chỗ/hàng nên cùng bước Chờ xử lý với waiting,
//     assigned/ready = đã giữ được hàng ở bước Sẵn sàng). Trạng thái lạ trả -1:
//     không đoạn nào sáng, header hiện chip trạng thái thay thế (như các trang chi tiết khác).
// EN: Map the picking state to a wordmark step index (Draft → Waiting → Ready → Done →
//     Cancelled; confirmed = waiting for reservation/stock, so it shares the Waiting step with
//     waiting, while assigned/ready = stock reserved sits at Ready). Unknown states return -1:
//     no segment lit and the header falls back to a state chip (like the other details).
export function pickingStateStepIndex(state?: string | null): number {
  switch ((state ?? '').toLowerCase()) {
    case 'draft':
      return 0
    case 'waiting':
    case 'confirmed':
      return 1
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

// VI: Định dạng ngày ISO của BE theo locale (ngày dạng số: dd/mm/yyyy ở vi, định dạng tương ứng ở en/fr/ar).
// EN: Formats the BE ISO date by locale (numeric date: dd/mm/yyyy in vi, the matching pattern in en/fr/ar).
export const formatDate = (locale: UiLocale, value?: string | null) => {
  if (!value) return '—'

  const parts = String(value).slice(0, 10).split('-')

  if (parts.length !== 3) return String(value)

  const [year, month, day] = parts.map(Number)

  if (!year || !month || !day) return String(value)

  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

// VI: Định dạng datetime ISO của BE theo locale + giờ hh:mm để hiện ngày dự kiến/ngày hoàn thành.
// EN: Formats the BE ISO datetime by locale + hh:mm time for scheduled/done dates.
export const formatDateTime = (locale: UiLocale, value?: string | null) => {
  if (!value) return '—'

  const datePart = formatDate(locale, value)
  const timePart = String(value).slice(11, 16)

  return /^\d{2}:\d{2}$/.test(timePart) ? `${datePart} ${timePart}` : datePart
}

// VI: Định dạng số lượng theo locale không lẻ phần thập phân thừa (BE trả BigDecimal dạng số).
// EN: Formats quantities by locale without trailing decimals (the BE returns BigDecimal as numbers).
export const formatQty = (locale: UiLocale, value?: number | string | null) => {
  if (value == null || value === '') return '—'

  const amount = Number(value)

  return Number.isFinite(amount)
    ? new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : locale, { maximumFractionDigits: 2 }).format(amount)
    : '—'
}
