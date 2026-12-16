// MUI Imports
import type { Theme } from '@mui/material/styles'

// Type Imports
import type { Skin } from '@core/types'

const popover = (skin: Skin): Theme['components'] => ({
  MuiPopover: {
    defaultProps: {
      // VI: Tắt hiệu ứng Grow mặc định của popover ở mọi nơi: nội dung hiện ngay, text không co giãn/dịch
      //     chuyển trong lúc mở (áp chuẩn từ trang bút toán cho toàn ứng dụng).
      // EN: The default Grow transition is off everywhere: content appears instantly with no text
      //     scaling/shifting while opening (rolled out app-wide from the journal page standard).
      transitionDuration: 0
    },
    styleOverrides: {
      paper: {
        ...(skin === 'bordered'
          ? { boxShadow: 'none', border: '1px solid var(--mui-palette-divider)' }
          : {
              boxShadow: 'var(--mui-customShadows-sm)'
            })
      }
    }
  }
})

export default popover
