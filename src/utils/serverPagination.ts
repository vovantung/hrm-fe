// VI: Bộ xử lý phân trang phía server dùng chung toàn ứng dụng, khớp điều kiện phân trang của BE ERP:
//     endpoint danh sách GET /api/config/{model} nhận limit/offset (mặc định 50/0), BE kẹp limit cứng trong [1, 500]
//     (MasterDataConfigurationService.list: Math.min(Math.max(limit, 1), 500)), offset >= 0, sắp xếp theo id ổn định
//     và trả total = số bản ghi sau khi lọc q/active. FE chỉ xin đúng pageSize bản ghi mỗi lần gọi nên không tràn dữ liệu
//     với danh sách dài/dữ liệu lớn, kể cả khi tổng số bản ghi vượt xa 500 hay 100 như cách tải cũ.
// EN: Shared server-side pagination helpers for the whole app, matching the ERP BE list conditions:
//     GET /api/config/{model} takes limit/offset (defaults 50/0), the BE hard-clamps limit to [1, 500]
//     (MasterDataConfigurationService.list: Math.min(Math.max(limit, 1), 500)), offset >= 0, orders by id,
//     and returns total = filtered record count. The FE requests exactly pageSize records per call, so long/large
//     lists never overflow the browser, even beyond 500 or the old 100-record cap.

export const SERVER_PAGE_SIZE_MAX = 500
export const SERVER_PAGE_SIZE_DEFAULT = 10

export type ServerPageRangeType = {
  start: number
  end: number
  total: number
}

export type MasterDataPageQueryType = {
  page: number
  pageSize: number
  q?: string | null
  active?: boolean | null
}

function toSafeInteger(value: number): number {
  const result = Math.floor(value)

  return Number.isFinite(result) ? result : 0
}

// VI: Kẹp pageSize vào khoảng BE chấp nhận [1, 500]; giá trị không hợp lệ (NaN/âm/0) thì dùng fallback (mặc định 10).
// EN: Clamp pageSize into the BE-accepted range [1, 500]; invalid values (NaN/negative/0) fall back (default 10).
export function clampServerPageSize(pageSize: number, fallback: number = SERVER_PAGE_SIZE_DEFAULT): number {
  const fallbackSize = Math.min(
    Math.max(toSafeInteger(fallback) || SERVER_PAGE_SIZE_DEFAULT, 1),
    SERVER_PAGE_SIZE_MAX
  )

  const size = Math.floor(pageSize)

  if (!Number.isFinite(size) || size < 1) {
    return fallbackSize
  }

  return Math.min(size, SERVER_PAGE_SIZE_MAX)
}

// VI: Tổng số trang theo total BE trả về; total = 0 thì 0 trang (không có trang nào để hiển thị).
// EN: Page count from the BE total; total = 0 means 0 pages (nothing to display).
export function getServerTotalPages(totalItems: number, pageSize: number): number {
  const total = Math.max(0, toSafeInteger(totalItems))

  if (total === 0) {
    return 0
  }

  return Math.ceil(total / clampServerPageSize(pageSize))
}

// VI: Offset gửi BE cho một trang (trang 1-based theo quy ước UI): (page - 1) * pageSize.
// EN: Offset sent to the BE for a page (1-based UI convention): (page - 1) * pageSize.
export function getServerOffset(page: number, pageSize: number): number {
  const currentPage = Math.max(1, toSafeInteger(page))

  return (currentPage - 1) * clampServerPageSize(pageSize)
}

// VI: Đưa số trang về trang hợp lệ gần nhất: tối thiểu 1, tối đa totalPages khi đã biết total
//     (vd sau khi xóa bản ghi cuối của trang cuối, trang hiện tại không còn tồn tại và phải lùi về trang cuối hợp lệ).
// EN: Bring a page number to the nearest valid page: at least 1, at most totalPages once total is known
//     (e.g. after deleting the last row of the last page, the current page no longer exists and falls back to the last valid page).
export function clampServerPage(page: number, totalItems: number, pageSize: number): number {
  const totalPages = getServerTotalPages(totalItems, pageSize)

  if (totalPages === 0) {
    return 1
  }

  return Math.min(Math.max(1, toSafeInteger(page)), totalPages)
}

// VI: Khoảng bản ghi đang hiển thị trong trang (để hiện "Hiển thị X–Y trong tổng Z"); total = 0 thì start = end = 0.
// EN: The record range shown on the page (for "Showing X–Y of Z"); total = 0 gives start = end = 0.
export function getServerVisibleRange(
  page: number,
  pageSize: number,
  totalItems: number
): ServerPageRangeType {
  const total = Math.max(0, toSafeInteger(totalItems))
  const size = clampServerPageSize(pageSize)
  const offset = getServerOffset(clampServerPage(page, totalItems, pageSize), pageSize)

  return {
    start: total === 0 ? 0 : offset + 1,
    end: Math.min(offset + size, total),
    total
  }
}

// VI: Số thứ tự (STT) của một dòng trong trang: liên tục qua các trang, vd 3/trang thì trang 2 là 4, 5, 6.
// EN: Row number (STT) within a page: continuous across pages, e.g. at 3/page page 2 is 4, 5, 6.
export function getServerRowNumber(page: number, pageSize: number, index: number): number {
  return getServerOffset(page, pageSize) + Math.max(0, toSafeInteger(index)) + 1
}

// VI: Dựng query limit/offset/q/active cho các endpoint danh mục GET /api/config/{model} của BE.
//     Các endpoint khác không dùng limit/offset/total của master data vẫn dùng được clampServerPageSize/
//     getServerOffset/getServerTotalPages/useServerPagination/ServerPagination — chỉ khác cách dựng query tại điểm gọi.
// EN: Build the limit/offset/q/active query for the BE master-data endpoints GET /api/config/{model}.
//     Other endpoints that do not use master-data limit/offset/total can still reuse clampServerPageSize/
//     getServerOffset/getServerTotalPages/useServerPagination/ServerPagination — only the query building differs at the call site.
export function buildMasterDataPageQuery(params: MasterDataPageQueryType): URLSearchParams {
  const query = new URLSearchParams({
    limit: String(clampServerPageSize(params.pageSize)),
    offset: String(getServerOffset(params.page, params.pageSize))
  })

  if (params.q?.trim()) {
    query.set('q', params.q.trim())
  }

  if (params.active != null) {
    query.set('active', String(params.active))
  }

  return query
}

// VI: Cache trang đã tải ở FE để chuyển trang mượt như dữ liệu giữ sẵn mà không tràn bộ nhớ:
//     - Chỉ giữ tối đa `maxEntries` trang kiểu LRU (trang ít dùng nhất bị loại trước) — vd 20 trang × 3 dòng = tối đa 60 bản ghi.
//     - Mỗi trang hết hạn sau TTL (mặc định 60 giây) thì lần vào lại sẽ tải tươi từ BE, chống hiển thị dữ liệu cũ lâu dài.
//     - runOnce khử trùng lặp: cùng một trang đang được tải (vd do prefetch) thì các lần gọi khác dùng chung một request.
//     - invalidate() được gọi sau thao tác làm thay đổi dữ liệu (xóa/sửa) để không bao giờ hiển thị trang cache cũ của trạng thái đã đổi.
// EN: FE cache of loaded pages for smooth paging like pre-held data without memory overflow:
//     - At most `maxEntries` pages are kept, LRU-evicted (least recently used first) — e.g. 20 pages × 3 rows = at most 60 records.
//     - Each page expires after the TTL (60s default); revisiting later refetches fresh data from the BE.
//     - runOnce deduplicates: concurrent loads of the same page (e.g. from prefetch) share a single request.
//     - invalidate() is called after data-changing operations (delete/edit) so a stale cached page is never shown post-change.

// VI: Thời gian sống mặc định của một trang cache trước khi phải tải tươi từ BE.
// EN: Default lifetime of a cached page before a fresh BE refetch is required.
export const SERVER_PAGE_CACHE_TTL_MS = 60_000

export type ServerPageCacheEntryType<T> = {
  items: T[]
  total: number
}

export type ServerPageCacheType<T> = {
  get: (key: string, maxAgeMs?: number) => ServerPageCacheEntryType<T> | undefined
  set: (key: string, entry: ServerPageCacheEntryType<T>) => void
  runOnce: (
    key: string,
    fetcher: () => Promise<ServerPageCacheEntryType<T>>,
    force?: boolean
  ) => Promise<ServerPageCacheEntryType<T>>
  invalidate: (prefix?: string) => void
}

// VI: Khóa cache của một trang theo các phần cấu thành (endpoint/loại dữ liệu + bộ lọc + pageSize + số trang);
//     từng phần được encode để tránh va chạm khóa (vd từ khóa chứa ký tự ngăn cách).
// EN: Cache key of a page from its constituent parts (endpoint/data kind + filters + pageSize + page number);
//     each part is encoded to avoid key collisions (e.g. keywords containing separator characters).
export function buildServerPageCacheKey(parts: ReadonlyArray<string | number | boolean | null | undefined>): string {
  return parts.map(part => encodeURIComponent(part == null ? '' : String(part))).join('|')
}

export function createServerPageCache<T>(maxEntries: number = 20): ServerPageCacheType<T> {
  const limit = Math.max(1, Math.floor(maxEntries) || 20)
  const entries = new Map<string, { entry: ServerPageCacheEntryType<T>; cachedAt: number }>()
  const inflight = new Map<string, { token: number; promise: Promise<ServerPageCacheEntryType<T>> }>()

  let tokenSeq = 0
  let generation = 0

  const set = (key: string, entry: ServerPageCacheEntryType<T>) => {
    entries.delete(key)
    entries.set(key, { entry, cachedAt: Date.now() })

    while (entries.size > limit) {
      const oldestKey = entries.keys().next().value as string | undefined

      if (oldestKey === undefined) break
      entries.delete(oldestKey)
    }
  }

  const get = (key: string, maxAgeMs: number = SERVER_PAGE_CACHE_TTL_MS) => {
    const cached = entries.get(key)

    if (!cached) return undefined

    if (Date.now() - cached.cachedAt > maxAgeMs) {
      entries.delete(key)

      return undefined
    }

    // VI: Chạm lại trang vừa dùng để nó thành trang dùng gần đây nhất (LRU).
    // EN: Touch the just-used page so it becomes the most recently used (LRU).
    entries.delete(key)
    entries.set(key, cached)

    return cached.entry
  }

  const runOnce = (
    key: string,
    fetcher: () => Promise<ServerPageCacheEntryType<T>>,
    force: boolean = false
  ): Promise<ServerPageCacheEntryType<T>> => {
    if (!force) {
      const existing = inflight.get(key)

      if (existing) return existing.promise
    }

    const token = ++tokenSeq
    const startedGeneration = generation

    const promise = (async () => {
      try {
        const result = await fetcher()

        // VI: Chỉ ghi cache khi request này vẫn là request hiện hành của khóa và chưa bị invalidate trong lúc chờ mạng.
        // EN: Only cache when this request is still the current one for the key and has not been invalidated mid-flight.
        if (inflight.get(key)?.token === token) {
          inflight.delete(key)

          if (startedGeneration === generation) {
            set(key, result)
          }
        }

        return result
      } catch (error) {
        if (inflight.get(key)?.token === token) {
          inflight.delete(key)
        }

        throw error
      }
    })()

    inflight.set(key, { token, promise })

    return promise
  }

  const invalidate = (prefix?: string) => {
    generation++

    const matches = (key: string) => prefix == null || key.startsWith(prefix)

    for (const key of [...entries.keys()]) {
      if (matches(key)) entries.delete(key)
    }

    for (const key of [...inflight.keys()]) {
      if (matches(key)) inflight.delete(key)
    }
  }

  return { get, set, runOnce, invalidate }
}
