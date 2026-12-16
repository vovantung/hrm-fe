'use client'

// React Imports
import { useRef } from 'react'

// Util Imports
import { createServerPageCache } from '@/utils/serverPagination'
import type { ServerPageCacheType } from '@/utils/serverPagination'

// VI: Hook giữ một ServerPageCache ổn định theo vòng đời component (không tạo lại mỗi lần render):
//     các trang danh sách server-paging dùng cặp useServerPagination + useServerPageCache này để chuyển trang
//     mượt (trang đã thăm/prefetch hiển thị ngay) mà vẫn giới hạn bộ nhớ theo số trang tối đa của cache.
// EN: Hook holding one ServerPageCache stable across the component lifetime (never recreated per render):
//     server-paged list pages use the useServerPagination + useServerPageCache pair for smooth page changes
//     (visited/prefetched pages render immediately) with memory bounded by the cache's max page count.
export function useServerPageCache<T>(maxEntries: number = 20) {
  const cacheRef = useRef<ServerPageCacheType<T> | null>(null)

  if (cacheRef.current === null) {
    cacheRef.current = createServerPageCache<T>(maxEntries)
  }

  return cacheRef.current
}

export default useServerPageCache
