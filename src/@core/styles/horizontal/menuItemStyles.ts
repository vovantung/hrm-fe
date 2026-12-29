// MUI Imports
import type { Theme } from '@mui/material/styles'

// Type Imports
import type { MenuItemStyles } from '@menu/types'

// Util Imports
import { menuClasses } from '@menu/utils/menuClasses'

const menuItemStyles = (theme: Theme, iconClass: string): MenuItemStyles => ({
  root: ({ level, isSubmenu }) => ({
    ...(level === 0 && {
      borderRadius: 6
    }),

    // VI: Chỉ submenu lồng nhau (level > 0, trong panel thả xuống) không giữ màu nền tĩnh khi đang mở —
    //     chỉ hiện nền khi rê chuột (ở `button` bên dưới). Root menu (level 0) giữ nguyên nền selected khi
    //     mở như cũ, kể cả màu active ở rule dưới. Nền trong suốt tường minh (!important) để đè cả nền open
    //     mặc định của StyledSubMenu. Mục lá (MenuItem) giữ nguyên nền selected khi mở như cũ.
    // EN: Only nested submenus (level > 0, inside the dropdown) keep no static background while open —
    //     background on hover only (in `button` below). Root menus (level 0) keep their open selected
    //     background as before, including the active color in the rule below. The explicit transparent
    //     background (!important) also beats StyledSubMenu's default open background. Leaf items keep
    //     their open selected background as before.
    [`&.${menuClasses.open} > .${menuClasses.button}`]:
      isSubmenu && level > 0
        ? { backgroundColor: 'transparent !important' }
        : { backgroundColor: 'var(--mui-palette-action-selected) !important' },
    ...(level === 0
      ? {
          // VI: Màu active của root menu được giữ nguyên theo đính chính của người dùng — chỉ submenu
          //     lồng nhau bỏ nền tĩnh, root vẫn giữ gradient active (và chữ contrastText trên đó).
          // EN: The root menu's active color stays as before per the user's correction — only nested
          //     submenus drop their static background; roots keep the active gradient (and its text color).
          [`& .${menuClasses.button}.${menuClasses.active}`]: {
            color: 'var(--mui-palette-primary-contrastText) !important',
            background:
              theme.direction === 'ltr'
                ? `linear-gradient(270deg,
                  rgb(var(--mui-palette-primary-mainChannel) / 0.7) 0%,
                  var(--mui-palette-primary-main) 100%) !important`
                : `linear-gradient(270deg,
                  var(--mui-palette-primary-main) 100%,
                  rgb(var(--mui-palette-primary-mainChannel) / 0.7) 100%) !important`
          }
        }
      : isSubmenu
        ? {
            // VI: Submenu lồng nhau chứa trang hiện tại (đã mở rộng hay chưa) cũng bỏ nền tĩnh — chỉ hover.
            // EN: A nested submenu holding the current page (expanded or not) also drops its static
            //     background — hover only.
            [`& > .${menuClasses.button}.${menuClasses.active}`]: {
              backgroundColor: 'transparent !important'
            }
          }
        : {
            [`&:not([aria-expanded]) > .${menuClasses.button}.${menuClasses.active}`]: {
              backgroundColor: 'var(--mui-palette-primary-lightOpacity)',
              color: 'var(--mui-palette-primary-main)'
            },
            [`&[aria-expanded] > .${menuClasses.button}.${menuClasses.active}`]: {
              backgroundColor: 'var(--mui-palette-action-selected) !important'
            }
          }),
    [`&.${menuClasses.disabled} > .${menuClasses.button}`]: {
      color: 'var(--mui-palette-text-disabled)',
      '& *': {
        color: 'inherit'
      }
    }
  }),
  button: ({ level, isSubmenu }) => ({
    borderRadius: 'var(--border-radius)',
    paddingInline: theme.spacing(4),
    '&:not(:has(.MuiChip-root))': {
      paddingBlock: theme.spacing(2)
    },
    '&:has(.MuiChip-root)': {
      paddingBlock: theme.spacing(1.75)
    },

    // VI: Submenu lồng nhau (level > 0) chỉ giữ màu nền khi rê chuột (kể cả khi đang active/chứa trang
    //     hiện tại hay đang mở); root menu (level 0) và mục lá giữ nguyên hover/focus-visible/expanded như cũ.
    // EN: Nested submenus (level > 0) keep their background on hover only (even while active/holding the
    //     current page or open); root menus (level 0) and leaf items keep hover/focus-visible/expanded.
    ...(isSubmenu && level > 0
      ? {
          // VI: !important để nền hover thắng nền trong suốt tường minh của submenu đang mở/active ở `root`
          //     (cùng nằm trong StyledSubMenu, rule button đứng sau rule root khi bằng độ đặc hiệu).
          // EN: !important so the hover background beats the explicit transparent background of an open/active
          //     submenu in `root` (both live in StyledSubMenu, with the button rule after the root rule).
          '&:hover': {
            backgroundColor: 'var(--mui-palette-action-hover) !important'
          }
        }
      : {
          [`&:not(.${menuClasses.active}):hover, &:not(.${menuClasses.active}):focus-visible, &:not(.${menuClasses.active})[aria-expanded="true"]`]:
            {
              backgroundColor: 'var(--mui-palette-action-hover)'
            }
        })
  }),
  icon: ({ level }) => ({
    marginInlineEnd: theme.spacing(2),
    ...(level < 2 ? { fontSize: '1.375rem' } : { fontSize: '0.75rem', color: 'var(--mui-palette-text-secondary)' }),
    '& > i, & > svg': {
      fontSize: 'inherit'
    },
    [`& .${iconClass}`]: {
      fontSize: '0.75rem',
      color: 'var(--mui-palette-text-secondary)',
      ...(level === 1 && {
        marginInline: theme.spacing(1.25)
      }),
      [`.${menuClasses.active} &`]: {
        color: 'var(--mui-palette-primary-main)'
      }
    }
  }),
  prefix: {
    marginInlineEnd: theme.spacing(2)
  },
  suffix: {
    marginInlineStart: theme.spacing(2)
  },
  subMenuStyles: {
    zIndex: 'calc(var(--header-z-index) + 1)'
  },
  subMenuExpandIcon: {
    fontSize: '1.25rem',
    marginInlineStart: theme.spacing(2),
    '& i, & svg': {
      fontSize: 'inherit'
    }
  },
  subMenuContent: {
    borderRadius: 'var(--border-radius)',
    backgroundColor: 'var(--mui-palette-background-paper)',
    boxShadow: 'var(--mui-customShadows-lg)',
    '[data-skin="bordered"] &': {
      boxShadow: 'none',
      border: '1px solid var(--mui-palette-divider)'
    },
    '& > ul, & > div > ul': {
      padding: theme.spacing(2),
      '& > li:not(:last-child)': {
        marginBlockEnd: theme.spacing(0.5)
      }
    }
  }
})

export default menuItemStyles
