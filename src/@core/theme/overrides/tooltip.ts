// MUI Imports
import type { Theme } from '@mui/material/styles'

const tooltip: Theme['components'] = {
  MuiTooltip: {
    defaultProps: {
      // VI: Tắt hiệu ứng Grow mặc định của tooltip ở mọi nơi (timeout 0 — Tooltip MUI 6 không có prop
      //     transitionDuration như Menu/Popover): tooltip hiện ngay ở kích thước cuối, text bên trong
      //     không co giãn/dịch chuyển một nhịp rồi mới ổn định như trước (đặc biệt rõ ở tooltip ô
      //     nhiều dòng của bảng Chấm công/Tổng quan ngày nghỉ).
      // EN: The default Grow transition is off everywhere (timeout 0 — MUI 6 Tooltip has no
      //     transitionDuration prop like Menu/Popover): tooltips appear instantly at final size with
      //     no text scaling/shifting once before settling (most visible in the multi-line cell
      //     tooltips of the attendance/time-off grids).
      slotProps: {
        transition: { timeout: 0 }
      }
    },
    styleOverrides: {
      tooltip: ({ theme }) => ({
        borderRadius: 'var(--mui-shape-customBorderRadius-sm)',
        fontSize: theme.typography.subtitle2.fontSize,
        lineHeight: 1.539,
        color: 'var(--mui-palette-customColors-tooltipText)',
        paddingInline: theme.spacing(3),
        paddingBlock: 5
      }),
      popper: {
        '&[data-popper-placement*="bottom"] .MuiTooltip-tooltip': {
          marginTop: '6px !important'
        },
        '&[data-popper-placement*="top"] .MuiTooltip-tooltip': {
          marginBottom: '6px !important'
        },
        '&[data-popper-placement*="left"] .MuiTooltip-tooltip': {
          marginRight: '6px !important'
        },
        '&[data-popper-placement*="right"] .MuiTooltip-tooltip': {
          marginLeft: '6px !important'
        }
      }
    }
  }
}

export default tooltip
