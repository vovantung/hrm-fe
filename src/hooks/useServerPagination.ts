'use client'

// React Imports
import { useState } from 'react'

// Util Imports
import {
  clampServerPage,
  clampServerPageSize,
  getServerOffset,
  getServerRowNumber,
  getServerTotalPages,
  getServerVisibleRange
} from '@/utils/serverPagination'

// VI: Hook phân trang phía server dùng chung: trang hiện tại chỉ là CHỈ SỐ trang (1-based), dữ liệu thật của trang
//     do trang chủ (component) tải từ BE theo limit/offset tương ứng rồi nạp total vào đây qua applyFetchResult.
//     Nhờ đó mỗi lần gọi chỉ tải đúng một trang bất kể tổng số bản ghi lớn tới đâu (không tràn dữ liệu ra trình duyệt).
// EN: Shared server-pagination hook: the current page is only a 1-based page INDEX; the page component itself loads
//     that page's records from the BE via limit/offset and feeds the returned total back through applyFetchResult.
//     Each call therefore transfers exactly one page no matter how large the total is (no data overflow into the browser).
export function useServerPagination(initialPageSize: number = 10) {
  const [page, setPageState] = useState<number>(1)
  const [pageSize, setPageSizeState] = useState<number>(() => clampServerPageSize(initialPageSize))
  const [totalItems, setTotalItemsState] = useState<number>(0)

  const totalPages = getServerTotalPages(totalItems, pageSize)
  const offset = getServerOffset(page, pageSize)
  const range = getServerVisibleRange(page, pageSize, totalItems)

  // VI: Đặt trang theo ý định (tối thiểu 1, không kẹp theo total vì total có thể chưa biết khi vừa đổi bộ lọc).
  //     Trang hợp lệ cuối cùng luôn được chốt ở applyFetchResult sau mỗi lần tải từ BE.
  // EN: Set the intended page (minimum 1, not clamped by total since total may be unknown right after a filter change).
  //     The final valid page is always settled in applyFetchResult after each BE fetch.
  const setPage = (nextPage: number) => {
    setPageState(Math.max(1, Math.floor(nextPage) || 1))
  }

  const resetPage = () => {
    setPageState(1)
  }

  const setPageSize = (nextPageSize: number) => {
    setPageSizeState(clampServerPageSize(nextPageSize, pageSize))
    setPageState(1)
  }

  const setTotalItems = (total: number) => {
    setTotalItemsState(Math.max(0, Math.floor(total) || 0))
  }

  // VI: Nạp total BE vừa trả về cho lần tải trang requestedPage; trả về trang hợp lệ đã chốt (có thể nhỏ hơn
  //     requestedPage khi trang đó không còn tồn tại, vd vừa xóa hết dòng của trang cuối). Khác requestedPage
  //     thì điểm gọi tải lại đúng trang đã chốt — như vậy không bao giờ dừng ở một trang trống vô nghĩa.
  // EN: Feed the total just returned by the BE for the requestedPage fetch; returns the settled valid page (possibly
  //     lower than requestedPage when that page no longer exists, e.g. the last page was just emptied by deletions).
  //     When it differs from requestedPage the caller refetches the settled page — never resting on a meaningless empty page.
  const applyFetchResult = (requestedPage: number, total: number): number => {
    const safeTotal = Math.max(0, Math.floor(total) || 0)

    setTotalItemsState(safeTotal)

    const correctedPage = clampServerPage(requestedPage, safeTotal, pageSize)

    setPageState(correctedPage)

    return correctedPage
  }

  const goToNextPage = () => {
    setPageState(clampServerPage(page + 1, totalItems, pageSize))
  }

  const goToPreviousPage = () => {
    setPageState(clampServerPage(page - 1, totalItems, pageSize))
  }

  // VI: STT của dòng thứ index (0-based) trong trang hiện tại — dùng cho cột STT thay cho id thật.
  // EN: STT of the index-th (0-based) row on the current page — for the STT column instead of the real id.
  const rowNumber = (index: number): number => getServerRowNumber(page, pageSize, index)

  return {
    page,
    pageSize,
    totalItems,
    totalPages,
    offset,
    range,
    setPage,
    resetPage,
    setPageSize,
    setTotalItems,
    applyFetchResult,
    goToNextPage,
    goToPreviousPage,
    rowNumber
  }
}

export default useServerPagination
