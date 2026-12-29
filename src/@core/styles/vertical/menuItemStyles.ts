// MUI Imports
import type { Theme } from '@mui/material/styles'

// Type Imports
import type { MenuItemStyles } from '@menu/types'
import type { VerticalNavState } from '@menu/contexts/verticalNavContext'

// Util Imports
import { menuClasses } from '@menu/utils/menuClasses'

const menuItemStyles = (verticalNavOptions: VerticalNavState, theme: Theme): MenuItemStyles => {
  // Vars
  const { isCollapsed, isHovered, isPopoutWhenCollapsed, transitionDuration } = verticalNavOptions

  const popoutCollapsed = isPopoutWhenCollapsed && isCollapsed
  const popoutExpanded = isPopoutWhenCollapsed && !isCollapsed
  const collapsedNotHovered = isCollapsed && !isHovered

  return {
    root: ({ level }) => ({
      ...(!isPopoutWhenCollapsed || popoutExpanded || (popoutCollapsed && level === 0)
        ? {
            // VI: Khoảng cách giữa các mục menu dọc giảm 3px theo yêu cầu người dùng (spacing 1.5 → 0.75,
            //     tức 6px → 3px với spacing theme 4px/đơn vị); chiều cao khung mỗi mục giữ nguyên.
            // EN: The gap between vertical menu items drops by 3px per the user's request (spacing
            //     1.5 → 0.75, i.e. 6px → 3px at the theme's 4px-per-unit spacing); each item frame's
            //     height is unchanged.
            marginBlockStart: theme.spacing(0.75)
          }
        : {
            marginBlockStart: 0
          }),

      // VI: Hoán đổi màu nền active toàn menu dọc theo yêu cầu người dùng: root submenu đang active (có mục con
      //     trùng URL hiện tại) mang gradient đậm + chữ tương phản như mục lá active trước đây; root chỉ mở
      //     bằng tay (chưa active) giữ nền nhạt lightOpacity như cũ — rule active đặt sau nên thắng khi cả mở lẫn
      //     active (đặc hiệu bằng nhau). Gradient của root đang active giảm khoảng 30% theo yêu cầu người dùng
      //     (nhân alpha 0.7: dải cũ 0.7–1.0 → 0.49–0.70, đầu đậm nhất không còn là primary-main đặc mà là
      //     rgb(primary-mainChannel / 0.7)); chữ tương phản giữ nguyên. Bóng đổ của root active đã bỏ theo yêu cầu
      //     tách submenu đầu tiên khỏi root (đo thật: gap hình học với submenu đầu tiên vẫn 3px như mọi hàng khác,
      //     nhưng bóng primary-sm lan ~8px xuống dưới lấp gap đó nên hai hàng trông dính nhau) — gradient vẫn là
      //     điểm phân biệt của root.
      // EN: Active backgrounds are swapped across the whole vertical menu per the user's request: the active submenu
      //     root (an ancestor of the current URL) takes the dark gradient + contrast text the active leaf used to
      //     have; a root that is merely expanded by hand (not active) keeps the pale lightOpacity as before —
      //     the active rule comes later so it wins when the root is both open and active (equal specificity). The
      //     active root's gradient is lightened by about 30% per the user's request (alphas ×0.7: the former
      //     0.7–1.0 range → 0.49–0.70, so its darkest stop is no longer solid primary-main but
      //     rgb(primary-mainChannel / 0.7)); contrast text unchanged. The active root's drop shadow is removed so
      //     the first submenu separates from the root (measured: the geometric gap to the first submenu is still
      //     3px like every other row, but the primary-sm shadow spills ~8px down over that gap so the rows look
      //     stuck together) — the gradient alone now distinguishes the root.
      [`&.${menuClasses.subMenuRoot}.${menuClasses.open} > .${menuClasses.button}`]: {
        backgroundColor: 'var(--mui-palette-primary-lightOpacity)'
      },
      [`&.${menuClasses.subMenuRoot} > .${menuClasses.button}.${menuClasses.active}`]: {
        color: 'var(--mui-palette-primary-contrastText)',
        background:
          theme.direction === 'ltr'
            ? `linear-gradient(270deg,
              rgb(var(--mui-palette-primary-mainChannel) / 0.49) 0%,
              rgb(var(--mui-palette-primary-mainChannel) / 0.7) 100%) !important`
            : `linear-gradient(270deg,
               rgb(var(--mui-palette-primary-mainChannel) / 0.7) 100%,
               rgb(var(--mui-palette-primary-mainChannel) / 0.49) 100%) !important`,
        [`& .${menuClasses.icon}`]: {
          color: 'inherit'
        }
      },
      [`&.${menuClasses.disabled} > .${menuClasses.button}`]: {
        color: 'var(--mui-palette-text-disabled)',
        '& *': {
          color: 'inherit'
        }
      },

      // VI: Nửa còn lại của phép hoán đổi ở trên: mục lá active lấy nền bậc giữa primary/0.855 trực tiếp (đậm thêm 50%
      //     so với mức /0.57 trước đó theo yêu cầu người dùng; không còn token theme ở mức này) + chữ/icon trắng sáng
      //     nhất #FFFFFF tường minh (theo yêu cầu người dùng; trước đó dùng primary-contrastText vốn đã là #FFF) —
      //     sau khi gradient của root đang active giảm khoảng 30% (dải 0.49–0.70 ở rule trên), nền trơn 0.855 của lá
      //     đậm hơn cả đầu đậm nhất của gradient root; điểm phân biệt còn lại là nền trơn của lá so với gradient
      //     của root (root không còn bóng đổ để gap tới submenu đầu tiên hiện rõ như các hàng khác); đậm hơn hẳn
      //     nền các mục khác (hover lighterOpacity 0.08, root mở bằng tay lightOpacity
      //     0.16); bỏ gradient/bóng cũ. Mức lá này giữ nguyên, không đổi theo lượt giảm nền root.
      // EN: The other half of the swap above: the active leaf item takes the primary/0.855 mid-tone background directly
      //     (50% darker than the previous /0.57 level per the user's request; no theme token exists at this level) +
      //     explicitly brightest white text/icon #FFFFFF (per the user's request; previously primary-contrastText,
      //     which was already #FFF) — after the active root's gradient was lightened by about 30% (0.49–0.70 range
      //     in the rule above), the leaf's solid 0.855 is darker than even the root gradient's darkest stop; the
      //     remaining distinction is the leaf's solid fill vs the root's gradient (the root no longer casts a
      //     shadow, so its gap to the first submenu reads like every other row); clearly darker than the
      //     other rows' backgrounds (lighterOpacity 0.08 hover, lightOpacity 0.16 hand-expanded root); the old
      //     gradient/shadow is dropped. This leaf level is unchanged by the root-lightening round.
      [`&:not(.${menuClasses.subMenuRoot}) > .${menuClasses.button}.${menuClasses.active}`]: {
        backgroundColor: 'rgb(var(--mui-palette-primary-mainChannel) / 0.855)',
        color: '#FFFFFF',
        [`& .${menuClasses.icon}`]: {
          color: 'inherit'
        }
      }
    }),
    button: ({ level, active }) => ({
      paddingBlock: '8px',
      paddingInline: '8px',

      // borderRadius: 'var(--border-radius)',
      borderRadius: 2,
      ...(!(isCollapsed && !isHovered) && {
        '&:has(.MuiChip-root)': {
          paddingBlock: theme.spacing(1.75)
        }
      }),

      ...((!isPopoutWhenCollapsed || popoutExpanded || (popoutCollapsed && level === 0)) && {
        // borderRadius: 'var(--mui-shape-borderRadius)',
        borderRadius: 2,
        transition: `padding-inline-start ${transitionDuration}ms ease-in-out`
      }),
      ...(!active && {
        '&:hover, &:focus-visible': {
          // backgroundColor: 'var(--mui-palette-action-hover)'
          backgroundColor: 'var(--mui-palette-primary-lighterOpacity)'
        },
        '&[aria-expanded="true"]': {
          backgroundColor: 'var(--mui-palette-action-selected)'
        }
      })
    }),
    icon: ({ level }) => ({
      transition: `margin-inline-end ${transitionDuration}ms ease-in-out`,
      ...(level === 0 && {
        fontSize: '1.375rem'
      }),
      ...(level > 0 && {
        // fontSize: '0.75rem',
        fontSize: '1rem',
        color: 'var(--mui-palette-text-secondary)'
      }),
      ...(level === 0 && {
        marginInlineEnd: theme.spacing(2)
      }),
      ...(level > 0 && {
        marginInlineEnd: theme.spacing(3.5)
      }),
      ...(level === 1 &&
        !popoutCollapsed && {
          marginInlineStart: theme.spacing(1.5)
        }),
      ...(level > 1 && {
        marginInlineStart: theme.spacing((popoutCollapsed ? 0 : 1.5) + 2.5 * (level - 1))
      }),
      ...(collapsedNotHovered && {
        marginInlineEnd: 0
      }),
      ...(popoutCollapsed &&
        level > 0 && {
          marginInlineEnd: theme.spacing(2)
        }),
      '& > i, & > svg': {
        fontSize: 'inherit'
      }
    }),
    prefix: {
      marginInlineEnd: theme.spacing(2)
    },
    label: ({ level }) => ({
      ...((!isPopoutWhenCollapsed || popoutExpanded || (popoutCollapsed && level === 0)) && {
        transition: `opacity ${transitionDuration}ms ease-in-out`,
        ...(collapsedNotHovered && {
          opacity: 0
        })
      })
    }),
    suffix: {
      marginInlineStart: theme.spacing(2)
    },
    subMenuExpandIcon: {
      fontSize: '1.25rem',
      marginInlineStart: theme.spacing(2),
      '& i, & svg': {
        fontSize: 'inherit'
      }
    },
    subMenuContent: ({ level }) => ({
      zIndex: 'calc(var(--drawer-z-index) + 1)',

      // borderRadius: 'var(--border-radius)',
      borderRadius: 2,
      backgroundColor: popoutCollapsed ? 'var(--mui-palette-background-paper)' : 'transparent',
      ...(popoutCollapsed && {
        '& > ul, & > div > ul': {
          [`& > li:not(:last-child), & > li > .${menuClasses.button}:not(:last-child)`]: {
            marginBlockEnd: `${theme.spacing(0.5)} !important`
          }
        },
        ...(level === 0 && {
          boxShadow: 'var(--mui-customShadows-sm)',
          '[data-skin="bordered"] ~ [data-floating-ui-portal] &': {
            boxShadow: 'none',
            border: '1px solid var(--mui-palette-divider)'
          },
          [`& .${menuClasses.button}`]: {
            paddingInline: theme.spacing(4)
          },
          padding: theme.spacing(2)
        })
      })
    })
  }
}

export default menuItemStyles
