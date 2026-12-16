'use client'

// Third-party Imports
import classnames from 'classnames'

// Type Imports
import type { ChildrenType } from '@core/types'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

// Util Imports
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'

// Component Imports
import HistoryPanelSplit from '@components/layout/shared/HistoryPanelSplit'

// Styled Component Imports
import StyledMain from '@layouts/styles/shared/StyledMain'

const LayoutContent = ({ children }: ChildrenType) => {
  // Hooks
  const { settings } = useSettings()

  // Vars
  const contentCompact = settings.contentWidth === 'compact'
  const contentWide = settings.contentWidth === 'wide'

  return (
    <StyledMain
      isContentCompact={contentCompact}
      className={classnames(verticalLayoutClasses.content, 'flex-auto', {
        [`${verticalLayoutClasses.contentCompact} is-full`]: contentCompact,
        [verticalLayoutClasses.contentWide]: contentWide
      })}
    >
      {/* VI: Bọc khung chung nội dung + panel lịch sử dùng chung cho các trang chức năng (trừ Báo cáo kế toán
          và Sản phẩm) — xem HistoryPanelSplit. */}
      {/* EN: Shared frame of content + history panel for the functional pages (except Accounting Reports and
          Product) — see HistoryPanelSplit. */}
      <HistoryPanelSplit>{children}</HistoryPanelSplit>
    </StyledMain>
  )
}

export default LayoutContent
