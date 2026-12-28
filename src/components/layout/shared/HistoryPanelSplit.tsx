'use client'

// React Imports
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

// Next Imports
import { usePathname } from 'next/navigation'

// MUI Imports
import Box from '@mui/material/Box'

// Component Imports
import { UserHistoryPanel } from './UserHistoryPanel'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { getDocumentTitleLabel, getUserHistoryRouteInfo, logUserActivity } from '@/utils/userHistory'

// Config Imports
import themeConfig from '@configs/themeConfig'

// VI: Bọc nội dung các trang chức năng ERP (trừ bốn trang Báo cáo kế toán) thành một khung chung gồm nội dung
//     trang bên trái + panel lịch sử dùng chung bên phải (panel thuộc trang đang mở — lịch sử và trạng thái mở/
//     độ rộng tách riêng theo từng trang, xem userHistory.ts) — cùng trình bày với panel của trang Sản phẩm: cạnh
//     ngoài của hai phần dùng chung một khung (wrapper bo góc 2px tràn-clip — viền hay bóng của khung ngoài theo
//     skin của theme cha qua rule .txu-history-split trong globals.css: default có bóng như Card, bordered có
//     viền; Card gốc của trang bỏ viền/bo góc/bóng riêng qua cùng rule) nên nhìn tổng thể là một khối; đường
//     phân cách duy nhất giữa hai phần là nét đứt dọc trong panel, con trỏ hiện dạng kéo ngang khi rê vào; nút
//     ẩn/hiện panel đặt ngay trên trang nội dung ở góc phải hàng tiêu đề của từng trang.
//     Wrapper mang class contentHeightFixed để cơ chế khóa chiều cao 100dvh của layout (con trực tiếp của
//     <main>) vẫn kích hoạt khi Card gốc của trang đã thành con của wrapper. Trang Sản phẩm giữ khung riêng
//     trong view; bốn trang báo cáo và mọi trang ngoài danh mục chức năng giữ nguyên không bọc.
// EN: Wraps the ERP functional pages' content (except the four Accounting Report pages) into one shared frame of
//     page content on the left + the shared history panel on the right — the same presentation as the Product
//     pages' panel: both sides share one outer frame (the wrapper's 2px radius and clipped overflow — the outer
//     border-or-shadow follows the parent theme's skin via the .txu-history-split rules in globals.css: shadow
//     like a Card under default, a divider border under bordered; the page's root Card drops its own
//     border/radius/shadow via the same rules) so the whole reads as one block; the only divider between the two sides is the panel's dashed
//     vertical line, with the horizontal-drag cursor over it; the show/hide button sits right on the content
//     page at the top-right of each page's title row. The wrapper carries the
//     contentHeightFixed class
//     so the layout's 100dvh height lock (direct child of <main>) still triggers once the page's root Card sits
//     inside the wrapper. Product pages keep their in-view frame; the four report pages and every page outside
//     the functional catalog stay unwrapped.
const HistoryPanelSplit = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()

  // VI: Ghi sự kiện mở trang vào lịch sử của CHÍNH trang đó mỗi lần chuyển trang chức năng — từ 2026-12-25 việc
  //     ghi đã tắt toàn cục trong userHistory.ts (logUserActivity là no-op, ngừng ghi lịch sử ở tất cả các trang)
  //     nên lời gọi này không còn ghi gì; effect dưới đây chỉ giữ nhiệm vụ đặt tiêu đề tab trình duyệt.
  // EN: Log a page-open event into that page's OWN history on every functional-page navigation — since
  //     2026-12-25 recording is globally off in userHistory.ts (logUserActivity is a no-op, history recording
  //     stopped on every page), so this call writes nothing; the effect below now only sets the browser-tab title.
  // VI: Nhớ nhãn trang chức năng lần trước để rời khỏi danh mục thì đưa tiêu đề tab về mặc định ("Txuyen") thay vì
  //     giữ nguyên tên trang cũ; khi chưa từng ở trang chức năng thì giữ nguyên tiêu đề của trang hiện tại.
  // EN: Remember the previous functional page label so leaving the catalog restores the default tab title
  //     ("Txuyen") instead of keeping the old page name; before any functional page, the current title is untouched.
  const previousTitleLabelRef = useRef<string | null>(null)

  useEffect(() => {
    const routeInfo = getUserHistoryRouteInfo(pathname)

    if (routeInfo) {
      logUserActivity('view', `Mở trang ${routeInfo.label}`, routeInfo.detail, routeInfo.key)
    }

    // VI: Tiêu đề tab trình duyệt luôn là icon favicon của app + "<tên thương hiệu> - <tên trang chức năng hiện
    //     tại>" (kể cả bốn trang báo cáo); rời khỏi danh mục chức năng thì về lại tên thương hiệu mặc định.
    // EN: The browser-tab title is always the app's favicon icon + "<brand> - <current functional page name>"
    //     (including the four report pages); leaving the functional catalog restores the default brand title.
    const titleLabel = getDocumentTitleLabel(pathname)

    if (titleLabel) {
      document.title = `${themeConfig.templateName} - ${titleLabel}`
    } else if (previousTitleLabelRef.current) {
      document.title = themeConfig.templateName
    }

    previousTitleLabelRef.current = titleLabel
  }, [pathname])

  const routeInfo = getUserHistoryRouteInfo(pathname)

  if (!routeInfo?.showPanel) {
    return <>{children}</>
  }

  return (
    <Box
      className={`${commonLayoutClasses.contentHeightFixed} txu-history-split`}
      sx={{
        display: 'flex',
        width: '100%',
        height: '100%',
        minHeight: 0,
        minWidth: 0,
        borderRadius: '2px',
        overflow: 'hidden',
        bgcolor: 'background.paper'
      }}
    >
      {children}
      <UserHistoryPanel />
    </Box>
  )
}

export default HistoryPanelSplit
