'use client'

// React Imports
import { useEffect } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import { useColorScheme, useTheme } from '@mui/material/styles'

// Type Imports
import type { getDictionary } from '@/utils/getDictionary'
import type { Mode } from '@core/types'
import type { Locale } from '@configs/i18n'

// Component Imports
import VerticalNav, { NavHeader, NavCollapseIcons } from '@menu/vertical-menu'
import VerticalMenu from './VerticalMenu'
import Logo from '@components/layout/shared/Logo'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { useSettings } from '@core/hooks/useSettings'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

// Style Imports
import navigationCustomStyles from '@core/styles/vertical/navigationCustomStyles'

type Props = {
  dictionary: Awaited<ReturnType<typeof getDictionary>>
  mode: Mode
}

// VI: Đã bỏ hẳn dải bóng đổ dưới header menu (trước đây là StyledBoxForShadow hiện khi scrollTop > 0):
//     video người dùng quay lại (2026-12-29 18:05) cho thấy dải sáng phủ kín bề ngang ngay trên mục menu
//     đầu tiên mỗi khi menu cuộn dù chỉ 4px — và bật/tắt đúng theo offset cuộn đó qua 3 chu kỳ, nên nguyên
//     nhân là dải bóng chứ không phải hiệu ứng chữ logo (gradient logo bị background-clip:text giới hạn
//     trong nét chữ, không vẽ ra ngoài được). Ẩn theo hướng cuộn (lượt trước) vẫn làm dải hiện lại ngay
//     ở mỗi lần cuộn xuống nhỏ, nên nay bỏ hẳn phần tử này lẫn logic scrollMenu đi kèm.
// EN: The shadow band under the menu header (formerly StyledBoxForShadow, shown when scrollTop > 0) is
//     removed entirely: the user's screen recording (2026-12-29 18:05) shows the bright strip masking the
//     top of the first menu item on every scroll — even a 4px one — toggling in lockstep with the scroll
//     offset across 3 cycles, so the band (not the logo text effect, whose gradient is confined to the
//     glyphs by background-clip:text) was the cause. Hiding it by scroll direction (previous pass) still
//     flashed it back on every small downward scroll, so the element and its scrollMenu plumbing are gone.
const Navigation = (props: Props) => {
  // Props
  const { dictionary, mode } = props

  // Hooks
  const verticalNavOptions = useVerticalNav()
  const { updateSettings, settings } = useSettings()
  const { lang: locale } = useParams()
  const { mode: muiMode, systemMode: muiSystemMode } = useColorScheme()
  const theme = useTheme()

  // Vars
  const { isCollapsed, isHovered, collapseVerticalNav } = verticalNavOptions
  const isSemiDark = settings.semiDark

  const currentMode = muiMode === 'system' ? muiSystemMode : muiMode || mode

  const isDark = currentMode === 'dark'

  useEffect(() => {
    if (settings.layout === 'collapsed') {
      collapseVerticalNav(true)
    } else {
      collapseVerticalNav(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.layout])

  return (
    // eslint-disable-next-line lines-around-comment
    // Sidebar Vertical Menu
    <VerticalNav
      customStyles={navigationCustomStyles(verticalNavOptions, theme)}
      collapsedWidth={71}
      backgroundColor='var(--mui-palette-background-paper)'
      // eslint-disable-next-line lines-around-comment
      // The following condition adds the data-dark attribute to the VerticalNav component
      // when semiDark is enabled and the mode or systemMode is light
      {...(isSemiDark &&
        !isDark && {
          'data-dark': ''
        })}
    >
      {/* Nav Header including Logo & nav toggle icons  */}
      <NavHeader>
        <Link href={getLocalizedUrl('/', locale as Locale)}>
          <Logo showIcon />
        </Link>
        {!(isCollapsed && !isHovered) && (
          <NavCollapseIcons
            lockedIcon={<i className='tabler-pin-filled text-xl' />}
            unlockedIcon={<i className='tabler-pin text-xl' />}
            closeIcon={<i className='tabler-x text-xl' />}
            onClick={() => updateSettings({ layout: !isCollapsed ? 'collapsed' : 'vertical' })}
          />
        )}
      </NavHeader>
      <VerticalMenu dictionary={dictionary} />
    </VerticalNav>
  )
}

export default Navigation
