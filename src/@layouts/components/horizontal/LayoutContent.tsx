'use client'

// Third-party Imports
import classnames from 'classnames'

// Type Imports
import type { ChildrenType } from '@core/types'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

// Util Imports
import { horizontalLayoutClasses } from '@layouts/utils/layoutClasses'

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
      className={classnames(horizontalLayoutClasses.content, 'flex-auto', {
        [`${horizontalLayoutClasses.contentCompact} is-full`]: contentCompact,
        [horizontalLayoutClasses.contentWide]: contentWide
      })}
      style={{ padding: themeConfig.layoutPadding }}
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
