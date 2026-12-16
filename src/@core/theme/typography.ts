// MUI Imports
import type { Theme } from '@mui/material/styles'

// VI: Chuẩn font duy nhất toàn ứng dụng (áp từ chuẩn trang bút toán cho mọi trang): mọi variant text thường
//     (h6/subtitle1/subtitle2/body1/body2/button/caption) dùng chung một cỡ 0.85rem; các bậc tiêu đề h1–h5 và
//     overline giữ nguyên phân cấp của theme. Họ font do theme/index truyền vào (chuỗi system-sans kiểu Odoo).
// EN: The app-wide single font standard (rolled out from the journal page standard to every page): every
//     regular text variant (h6/subtitle1/subtitle2/body1/body2/button/caption) shares one 0.85rem size; the
//     h1–h5 heading ranks and overline keep the theme hierarchy. The family comes from theme/index (the
//     Odoo-style system-sans stack).
const typography = (fontFamily: string): Theme['typography'] =>
  ({
    fontFamily:
      typeof fontFamily === 'undefined' || fontFamily === ''
        ? [
            '"Public Sans"',
            'sans-serif',
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif',
            '"Apple Color Emoji"',
            '"Segoe UI Emoji"',
            '"Segoe UI Symbol"'
          ].join(',')
        : fontFamily,
    fontSize: 13.125,
    h1: {
      fontSize: '2.875rem',
      fontWeight: 500,
      lineHeight: 1.47826
    },
    h2: {
      fontSize: '2.375rem',
      fontWeight: 500,
      lineHeight: 1.47368421
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
      lineHeight: 1.5
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.58334
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 500,
      lineHeight: 1.5556
    },
    h6: {
      fontSize: '0.85rem',
      fontWeight: 500,
      lineHeight: 1.46667
    },
    subtitle1: {
      fontSize: '0.85rem',
      lineHeight: 1.46667
    },
    subtitle2: {
      fontSize: '0.85rem',
      fontWeight: 400,
      lineHeight: 1.53846154
    },
    body1: {
      fontSize: '0.85rem',
      lineHeight: 1.46667
    },
    body2: {
      fontSize: '0.85rem',
      lineHeight: 1.53846154
    },
    button: {
      fontSize: '0.85rem',
      lineHeight: 1.46667,
      textTransform: 'none'
    },
    caption: {
      fontSize: '0.85rem',
      lineHeight: 1.38462,
      letterSpacing: '0.4px'
    },
    overline: {
      fontSize: '0.75rem',
      lineHeight: 1.16667,
      letterSpacing: '0.8px'
    }
  }) as Theme['typography']

export default typography
