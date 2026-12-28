// Third-party Imports
import styled from '@emotion/styled'

// Type Imports
import type { ChildrenType } from '../../types'
import type { VerticalNavContextProps } from '../../contexts/verticalNavContext'

// Hook Imports
import useVerticalNav from '../../hooks/useVerticalNav'

// Util Imports
import { verticalNavClasses } from '../../utils/menuClasses'

type StyledNavHeaderProps = {
  isHovered?: VerticalNavContextProps['isHovered']
  isCollapsed?: VerticalNavContextProps['isCollapsed']
  collapsedWidth?: VerticalNavContextProps['collapsedWidth']
  transitionDuration?: VerticalNavContextProps['transitionDuration']
}

const StyledNavHeader = styled.div<StyledNavHeaderProps>`
  padding: 15px;
  /* VI: Padding trên giảm 15px → 7px (qua lượt trung gian 11px, lượt mới nhất giảm thêm 4px) để dòng thương
     hiệu Txuyen sát mép trên hơn ở ngăn kéo ngang (bản dọc đã bị navigationCustomStyles ghi đè padding nên
     không ảnh hưởng).
     EN: Top padding drops 15px → 7px (via an intermediate 11px, latest step taking a further 4px) so the
     Txuyen brand row sits closer to the top edge in the horizontal drawer (the vertical layout overrides
     padding via navigationCustomStyles). */
  padding-top: 7px;
  /* VI: Padding dưới giảm 15px → 12px (qua các lượt trung gian 8px rồi 4px rồi tăng lại 8px, lượt mới nhất
     tăng thêm 4px khoảng cách xuống menu bên dưới) ở ngăn kéo ngang (bản dọc đã bị navigationCustomStyles
     ghi đè padding nên không ảnh hưởng).
     EN: Bottom padding drops 15px → 12px (via intermediate 8px, then 4px, back to 8px, latest step adding a
     further 4px above the menu below) in the horizontal drawer (the vertical layout overrides padding via
     navigationCustomStyles). */
  padding-bottom: 12px;
  padding-inline-start: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: ${({ transitionDuration }) => `padding-inline ${transitionDuration}ms ease-in-out`};

  ${({ isHovered, isCollapsed, collapsedWidth }) =>
    isCollapsed && !isHovered && `padding-inline: calc((${collapsedWidth}px - 1px - 22px) / 2);`}
`

const NavHeader = ({ children }: ChildrenType) => {
  // Hooks
  const { isHovered, isCollapsed, collapsedWidth, transitionDuration } = useVerticalNav()

  return (
    <StyledNavHeader
      className={verticalNavClasses.header}
      isHovered={isHovered}
      isCollapsed={isCollapsed}
      collapsedWidth={collapsedWidth}
      transitionDuration={transitionDuration}
    >
      {children}
    </StyledNavHeader>
  )
}

export default NavHeader
