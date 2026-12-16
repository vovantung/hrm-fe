// MUI Imports
import type { Theme } from '@mui/material/styles'

// Type Imports
import type { Settings } from '@core/contexts/settingsContext'
import type { SystemMode, Skin } from '@core/types'

// Theme Options Imports
import overrides from './overrides'
import colorSchemes from './colorSchemes'
import spacing from './spacing'
import shadows from './shadows'
import customShadows from './customShadows'
import typography from './typography'

// VI: Họ font duy nhất toàn ứng dụng: chuỗi system-sans kiểu Odoo (trước là Public Sans nạp qua next/font) —
//     khớp các trang chức năng vốn đã đặt tường minh chuỗi này cho ô nhập/bảng/wordmark, để cả các thành phần
//     chỉ ăn font theme cũng về cùng một họ, không còn lẫn hai họ font trên cùng một trang.
// EN: The app-wide single font family: the Odoo-style system-sans stack (previously Public Sans via next/font)
//     — matching the functional pages that already set this stack explicitly for inputs/tables/wordmarks, so
//     theme-only components use the same family too, with no two families mixed on one page.
const APP_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

const theme = (settings: Settings, mode: SystemMode, direction: Theme['direction']): Theme => {
  return {
    direction,
    components: overrides(settings.skin as Skin),
    colorSchemes: colorSchemes(settings.skin as Skin),
    ...spacing,
    shape: {
      borderRadius: 6,
      customBorderRadius: {
        xs: 2,
        sm: 4,
        md: 6,
        lg: 8,
        xl: 10
      }
    },
    shadows: shadows(mode),
    typography: typography(APP_FONT_FAMILY),
    customShadows: customShadows(mode),
    mainColorChannels: {
      light: '47 43 61',
      dark: '225 222 245',
      lightShadow: '47 43 61',
      darkShadow: '19 17 32'
    }
  } as Theme
}

export default theme
