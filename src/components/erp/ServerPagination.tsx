'use client'

// MUI Imports
import Box from '@mui/material/Box'
import Pagination from '@mui/material/Pagination'
import Typography from '@mui/material/Typography'

// Util Imports
import { clampServerPage, getServerTotalPages, getServerVisibleRange } from '@/utils/serverPagination'

// Hook Imports
import { useUiLocale, useUiText } from '@/hooks/useUiText'

// VI: Họ font chuẩn duy nhất toàn ứng dụng cho thanh phân trang (khớp các bảng/trang danh sách 0.85rem).
// EN: The app-wide single font family for the pagination bar (matching the 0.85rem list tables/pages).
const PAGINATION_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

export type ServerPaginationProps = {

  // VI: Trang hiện tại (1-based) và tổng số bản ghi sau lọc do BE trả về — component chỉ tính số trang từ hai giá trị này,
  //     KHÔNG giữ dữ liệu và KHÔNG tự tải; việc tải trang mới là trách nhiệm của điểm gọi qua onPageChange.
  // EN: Current page (1-based) and the BE-returned filtered total — this component only derives the page count from them;
  //     it holds NO data and fetches NOTHING; loading the new page is the caller's job via onPageChange.
  page: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
  disabled?: boolean
  showRangeInfo?: boolean
}

// VI: Sườn phân trang server-driven dùng chung toàn ứng dụng (thay cho PaginationTXU cắt mảng client-side ở các trang cũ):
//     tổng số trang suy từ total của BE nên danh sách dài tới đâu vẫn chuyển trang đúng; chỉ có đúng một trang dữ liệu
//     trong trình duyệt tại mọi thời điểm nên không tràn bộ nhớ/DOM khi dữ liệu lớn.
//     Bố cục thanh phân trang theo mẫu phổ biến của các hệ thống danh sách (pager của Odoo, footer của MUI DataGrid):
//     nút điều khiển (gồm về trang đầu/cuối « » cho danh sách rất dài) đứng TRƯỚC làm phần tử chính bên trái,
//     dòng mô tả khoảng bản ghi đặt sau làm thông tin phụ.
// EN: Shared server-driven pagination skeleton for the whole app (replacing the client-side array-slicing PaginationTXU
//     on legacy pages): the page count derives from the BE total, so arbitrarily long lists page correctly;
//     exactly one page of data lives in the browser at any time, so memory/DOM never overflow with large data.
//     Pagination bar layout follows the common list-system pattern (Odoo pager, MUI DataGrid footer):
//     the controls (including first/last page buttons for very long lists) come FIRST as the primary element on the left,
//     and the visible-range description follows as secondary info.
const ServerPagination = ({
  page,
  totalItems,
  pageSize,
  onPageChange,
  disabled = false,
  showRangeInfo = true
}: ServerPaginationProps) => {
  const t = useUiText()
  const locale = useUiLocale()
  const totalPages = getServerTotalPages(totalItems, pageSize)

  // VI: Không có dữ liệu hoặc chỉ có một trang thì ẩn hẳn thanh phân trang (chuẩn các trang danh sách).
  // EN: Hide the pagination bar entirely when there is no data or only one page (the standard list-page behavior).
  if (totalPages <= 1) {
    return null
  }

  const currentPage = clampServerPage(page, totalItems, pageSize)
  const range = getServerVisibleRange(page, pageSize, totalItems)

  // VI: Số định dạng theo locale hiện tại (dấu phân cách nghìn khác nhau theo ngôn ngữ) thay cho 'vi-VN' cứng trước đây.
  // EN: Numbers format per current locale (thousands separators differ by language) instead of the former hardcoded 'vi-VN'.
  const formatNumber = (value: number) => new Intl.NumberFormat(locale).format(value)

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 3,
        flexWrap: 'wrap',

        // VI: Nút trang dùng chuẩn font duy nhất toàn ứng dụng (0.85rem, chuỗi system-sans) như dòng mô tả bên dưới.
        // EN: Page buttons use the app-wide single font standard (0.85rem, system-sans stack) like the range text below.
        '& .MuiPaginationItem-root': { fontFamily: PAGINATION_FONT_FAMILY, fontSize: '0.85rem' }
      }}
    >
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={(_, value) => onPageChange(value)}
        disabled={disabled}
        size='small'
        shape='rounded'
        color='primary'
        siblingCount={1}
        boundaryCount={2}
        showFirstButton
        showLastButton
      />
      {showRangeInfo && (
        <Typography
          variant='body2'
          sx={{
            color: 'text.secondary',

            // VI: Dòng mô tả dùng chuẩn font duy nhất toàn ứng dụng (0.85rem) như các bảng trong hệ thống.
            // EN: The description uses the app-wide single font standard (0.85rem) like the system tables.
            fontFamily: PAGINATION_FONT_FAMILY,
            fontSize: '0.85rem'
          }}
        >
          {t.showingRecords(formatNumber(range.start), formatNumber(range.end), formatNumber(range.total))}
        </Typography>
      )}
    </Box>
  )
}

export default ServerPagination
