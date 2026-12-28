// React Imports
import React from 'react'

// MUI Imports
import type { Theme } from '@mui/material/styles'

const alerts: Theme['components'] = {
  MuiAlert: {
    defaultProps: {
      iconMapping: {
        error: <i className='tabler-alert-circle' />,
        warning: <i className='tabler-alert-triangle' />,
        info: <i className='tabler-info-circle' />,
        success: <i className='tabler-circle-check' />
      }
    },
    styleOverrides: {
      root: ({ theme }) => ({
        // VI: Mọi thông báo Alert (info/warning/error/success…) ngắn đi 8px chiều cao so với chuẩn cũ — đệm dọc
        //     giảm 4px mỗi phía (spacing(3) → spacing(2.5), tức 24px → 20px trên và dưới) — và bề ngang chỉ vừa
        //     nội dung (icon + text + nút đóng) thay vì rộng 100% khung chứa; nội dung dài hơn khung thì vẫn co
        //     lại theo khung (maxWidth 100%) và text tự xuống dòng.
        // EN: Every Alert notification (info/warning/error/success…) is 8px shorter than the previous standard —
        //     vertical padding drops 4px per side (spacing(3) → spacing(2.5), i.e. 24px → 20px top and bottom) —
        //     and its width fits its content (icon + text + close action) instead of spanning 100% of the
        //     container; content longer than the container still caps at the container (maxWidth 100%) and wraps.
        padding: theme.spacing(2.5, 4),
        width: 'fit-content',
        maxWidth: '100%',
        gap: theme.spacing(4),
        ...theme.typography.body1,
        '&:not(:has(.MuiAlertTitle-root))': {
          '& .MuiAlert-icon + .MuiAlert-message': {
            alignSelf: 'center'
          }
        },
        variants: [
          {
            props: { variant: 'standard', severity: 'error' },
            style: {
              // VI: Chữ thông báo dùng màu severity đậm nhất (token dark ở nền sáng, main ở nền tối) thay cho màu
              //     vars Alert mặc định của MUI — đậm về màu sắc chứ không đổi độ đậm/mỏng của nét chữ.
              // EN: Alert text uses the deepest severity color (dark token in light mode, main in dark) instead of
              //     MUI's default Alert vars color — deeper in color, with no change to font weight.
              color:
                theme.palette.mode === 'light' ? 'var(--mui-palette-error-dark)' : 'var(--mui-palette-error-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-error-main)',
                color: 'var(--mui-palette-error-contrastText)'
              }
            }
          },
          {
            props: { variant: 'standard', severity: 'warning' },
            style: {
              color:
                theme.palette.mode === 'light' ? 'var(--mui-palette-warning-dark)' : 'var(--mui-palette-warning-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-warning-main)',
                color: 'var(--mui-palette-warning-contrastText)'
              }
            }
          },
          {
            props: { variant: 'standard', severity: 'info' },
            style: {
              color: theme.palette.mode === 'light' ? 'var(--mui-palette-info-dark)' : 'var(--mui-palette-info-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-info-main)',
                color: 'var(--mui-palette-info-contrastText)'
              }
            }
          },
          {
            props: { variant: 'standard', severity: 'success' },
            style: {
              color:
                theme.palette.mode === 'light'
                  ? 'var(--mui-palette-success-dark)'
                  : 'var(--mui-palette-success-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-success-main)',
                color: 'var(--mui-palette-success-contrastText)'
              }
            }
          },
          {
            props: { variant: 'outlined', severity: 'error' },
            style: {
              color:
                theme.palette.mode === 'light' ? 'var(--mui-palette-error-dark)' : 'var(--mui-palette-error-main)',
              borderColor: 'var(--mui-palette-error-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-error-lightOpacity)',
                color: 'var(--mui-palette-error-main)'
              }
            }
          },
          {
            props: { variant: 'outlined', severity: 'warning' },
            style: {
              color:
                theme.palette.mode === 'light' ? 'var(--mui-palette-warning-dark)' : 'var(--mui-palette-warning-main)',
              borderColor: 'var(--mui-palette-warning-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-warning-lightOpacity)',
                color: 'var(--mui-palette-warning-main)'
              }
            }
          },
          {
            props: { variant: 'outlined', severity: 'info' },
            style: {
              color: theme.palette.mode === 'light' ? 'var(--mui-palette-info-dark)' : 'var(--mui-palette-info-main)',
              borderColor: 'var(--mui-palette-info-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-info-lightOpacity)',
                color: 'var(--mui-palette-info-main)'
              }
            }
          },
          {
            props: { variant: 'outlined', severity: 'success' },
            style: {
              color:
                theme.palette.mode === 'light'
                  ? 'var(--mui-palette-success-dark)'
                  : 'var(--mui-palette-success-main)',
              borderColor: 'var(--mui-palette-success-main)',
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-success-lightOpacity)',
                color: 'var(--mui-palette-success-main)'
              }
            }
          },
          {
            props: { variant: 'filled', severity: 'error' },
            style: {
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-common-white)',
                color: 'var(--mui-palette-error-main)',
                boxShadow: 'var(--mui-customShadows-xs)'
              }
            }
          },
          {
            props: { variant: 'filled', severity: 'warning' },
            style: {
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-common-white)',
                color: 'var(--mui-palette-warning-main)',
                boxShadow: 'var(--mui-customShadows-xs)'
              }
            }
          },
          {
            props: { variant: 'filled', severity: 'info' },
            style: {
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-common-white)',
                color: 'var(--mui-palette-info-main)',
                boxShadow: 'var(--mui-customShadows-xs)'
              }
            }
          },
          {
            props: { variant: 'filled', severity: 'success' },
            style: {
              '& .MuiAlert-icon': {
                backgroundColor: 'var(--mui-palette-common-white)',
                color: 'var(--mui-palette-success-main)',
                boxShadow: 'var(--mui-customShadows-xs)'
              }
            }
          }
        ]
      }),
      icon: {
        // VI: Khối icon thông báo nhỏ đi 6px (30px → 24px cả hai chiều); glyph bên trong giữ cỡ chữ thừa hưởng.
        // EN: The notification icon box shrinks by 6px (30px → 24px on both axes); the glyph inside keeps its
        //     inherited font size.
        padding: 0,
        margin: 0,
        minInlineSize: 24,
        blockSize: 24,
        borderRadius: 'var(--mui-shape-borderRadius)',
        alignItems: 'center',
        justifyContent: 'center',
        '& i, & svg': {
          fontSize: 'inherit'
        }
      },
      message: {
        padding: 0
      },
      action: {
        padding: 0,
        marginRight: 0
      }
    }
  },
  MuiAlertTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontSize: theme.typography.h5.fontSize,
        lineHeight: 1.33333,
        marginTop: 0,
        marginBottom: theme.spacing(1),
        color: 'inherit'
      })
    }
  }
}

export default alerts
