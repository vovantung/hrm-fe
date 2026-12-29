// MUI Imports
import type { Theme } from '@mui/material/styles'

// Type Imports
import type { VerticalNavState } from '@menu/contexts/verticalNavContext'

// Util Imports
import { menuClasses, verticalNavClasses } from '@menu/utils/menuClasses'

const navigationCustomStyles = (verticalNavOptions: VerticalNavState, theme: Theme) => {
  // Vars
  const { collapsedWidth, isCollapsed, isHovered, transitionDuration } = verticalNavOptions

  const collapsedHovered = isCollapsed && isHovered
  const collapsedNotHovered = isCollapsed && !isHovered

  return {
    color: 'var(--mui-palette-text-primary)',
    zIndex: 'var(--drawer-z-index) !important',
    [`& .${verticalNavClasses.header}`]: {
      // VI: Padding trên giảm 40px → 32px (qua lượt trung gian 36px), padding dưới tăng 8px → 12px ở lượt mới
      //     nhất (thêm 4px khoảng cách từ dòng Txuyen xuống mục menu đầu tiên bên dưới).
      // EN: Top padding drops 40px → 32px (via an intermediate 36px); bottom padding rises 8px → 12px in the
      //     latest step (4px more room between the Txuyen brand row and the first menu item below).
      paddingTop: theme.spacing(4),
      paddingBottom: theme.spacing(1.5),
      paddingInline: theme.spacing(5.5, 4),

      // VI: Logo cách lề trái 12px (spacing(3)) bằng đúng paddingInline của menu gốc dọc (`.ts-menu-root` ở dưới)
      //     nên mép trái logo trùng mép trái hàng menu cấp 1 theo yêu cầu người dùng — đính chính mức 0px sát lề ở
      //     lượt trước; override collapsedNotHovered ở dưới vẫn đứng sau nên trạng thái thu gọn giữ nguyên cách căn
      //     giữa.
      // EN: The logo sits 12px (spacing(3)) from the left edge, exactly the vertical menu root's paddingInline
      //     (`.ts-menu-root` below), so the logo's left edge aligns with the level-1 menu rows' left edge per the
      //     user's request — correcting the previous flush 0px; the collapsedNotHovered override below still comes
      //     later, so the collapsed centering is unchanged.
      paddingInlineStart: theme.spacing(3),

      ...(collapsedNotHovered && {
        paddingInline: theme.spacing(((collapsedWidth as number) - 35) / 8),
        '& a': {
          transform: `translateX(-${22 - ((collapsedWidth as number) - 29) / 2}px)`
        }
      }),
      '& a': {
        transition: `transform ${transitionDuration}ms ease`
      }
    },
    [`& .${verticalNavClasses.container}`]: {
      transition: theme.transitions.create(['inline-size', 'inset-inline-start', 'box-shadow'], {
        duration: transitionDuration,
        easing: 'ease-in-out'
      }),
      borderColor: 'transparent',
      boxShadow: 'var(--mui-customShadows-sm)',
      '[data-skin="bordered"] &': {
        boxShadow: 'none',
        ...(collapsedHovered && {
          boxShadow: 'var(--mui-customShadows-sm)'
        }),
        borderColor: 'var(--mui-palette-divider)'
      }
    },
    [`& .${menuClasses.root}`]: {
      paddingBlock: theme.spacing(1),
      paddingInline: theme.spacing(3)
    },
    [`& .${verticalNavClasses.backdrop}`]: {
      backgroundColor: 'var(--backdrop-color)'
    }
  }
}

export default navigationCustomStyles
