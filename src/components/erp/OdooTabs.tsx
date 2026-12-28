'use client'

// React Imports
import type { ReactNode } from 'react'
import { useState } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'

// VI: Họ font mặc định của nhãn tab: chuỗi system-sans kiểu Odoo — cùng chuẩn font duy nhất toàn ứng dụng
//     (trước đây mặc định 0.9375rem font theme khiến tab lệch cỡ với phần thân trang đã chuẩn hóa 0.85rem).
// EN: Default tab-label family: the Odoo-style system-sans stack — the app-wide single font standard (the
//     previous 0.9375rem theme-font default left tabs sized differently from the standardized 0.85rem body).
const ODOO_TAB_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

export type OdooTabItem = {

  // VI: Khóa tab (vd: 'work', 'payroll') — dùng để điều khiển tab đang chọn từ bên ngoài nếu cần.
  // EN: Tab key (e.g. 'work', 'payroll') — used to control the selected tab from outside when needed.
  value: string
  label: string

  // VI: Tên icon tabler (vd: 'tabler-briefcase'), hiển thị trước nhãn tab như icon trên notebook của Odoo.
  // EN: Tabler icon name (e.g. 'tabler-briefcase'), shown before the tab label like Odoo notebook icons.
  icon?: string
  disabled?: boolean
  content: ReactNode
}

type OdooTabsProps = {
  tabs: OdooTabItem[]

  // VI: Tab chọn ban đầu khi dùng kiểu uncontrolled; mặc định tab đầu tiên.
  // EN: Initially selected tab in uncontrolled mode; defaults to the first tab.
  defaultValue?: string

  // VI: Tab đang chọn khi dùng kiểu controlled (kèm onChange).
  // EN: Selected tab in controlled mode (together with onChange).
  value?: string
  onChange?: (value: string) => void

  // VI: Khoảng cách giữa các nút tab liên tiếp (vd '2px'); không truyền thì các tab dính sát nhau như trước.
  // EN: Gap between consecutive tab buttons (e.g. '2px'); when omitted the tabs stay flush against each other.
  tabGap?: string

  // VI: true thì nền các tab đậm hơn mặc định và nền tab active đậm hơn hẳn (sắc primary) so với các tab khác;
  //     không truyền/false giữ thang màu nhạt mặc định như trước.
  // EN: when true, tab backgrounds run darker than the default and the active tab's background is clearly
  //     darker (primary tint) than the other tabs; omitted/false keeps the pale default ladder.
  strongTabColors?: boolean

  // VI: true thì bo góc trên-trái 2px cho tab đầu và góc trên-phải 2px cho tab cuối (chỉ một tab duy nhất thì
  //     được bo cả hai góc trên), mọi góc còn lại vuông 0px; không truyền/false giữ nguyên như trước.
  // EN: when true, the first tab's top-left corner and the last tab's top-right corner are rounded 2px (a
  //     single tab gets both top corners), every other corner stays square 0px; omitted/false keeps previous.
  roundedTabCorners?: boolean

  // VI: Chiều cao tối thiểu (px) áp chung cho hàng tab lẫn từng nút tab; không truyền thì mặc định 44px như trước.
  // EN: Minimum height (px) applied to both the tab bar and each tab button; when omitted defaults to 44px.
  tabHeight?: number

  // VI: Phần tử gắn ở cuối hàng tab (vd wordmark trạng thái) — luôn nằm cùng hàng với các tab, canh phải theo đáy
  //     hàng tab và tự xuống dòng dưới khi cửa sổ hẹp; không truyền thì hàng tab giữ nguyên như trước.
  // EN: Element attached at the end of the tab bar (e.g. a status wordmark) — always on the tab bar row itself,
  //     right-aligned to its bottom and wrapping below on narrow windows; omitted keeps the plain tab bar.
  tabBarRight?: ReactNode

  // VI: Cỡ chữ và họ font của nhãn tab; không truyền thì dùng chuẩn font duy nhất toàn ứng dụng (0.85rem,
  //     chuỗi system-sans) — trang nào cần cỡ riêng vẫn truyền đè qua hai prop này như trước.
  // EN: Tab label font size and family; when omitted the app-wide single font standard applies (0.85rem,
  //     system-sans stack) — pages needing their own size still pass these two props to override as before.
  tabFontSize?: string
  tabFontFamily?: string
}

// VI: Bộ tab kiểu notebook của Odoo dùng chung cho toàn dự án ERP (nhân viên, đối tác, sản phẩm…):
//     thanh tab nằm trên, mỗi tab là một trang nội dung; toàn bộ các trang dùng chung một form cha
//     nên nút Lưu ở header sẽ lưu được mọi tab cùng lúc.
// EN: Shared Odoo-style notebook tabs for the whole ERP project (employees, partners, products…):
//     a tab bar on top, each tab is a content page; all pages share one parent form, so the
//     header Save button persists every tab in a single save.
const OdooTabs = ({
  tabs,
  defaultValue,
  value,
  onChange,
  tabGap,
  strongTabColors,
  roundedTabCorners,
  tabHeight,
  tabBarRight,
  tabFontSize,
  tabFontFamily
}: OdooTabsProps) => {
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? tabs[0]?.value ?? '')
  const activeValue = value ?? internalValue

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue)
    }

    onChange?.(newValue)
  }

  const activeTab = tabs.find(tab => tab.value === activeValue) ?? tabs[0]

  const tabsElement = (
      <Tabs
        value={activeValue}
        onChange={handleChange}
        variant='scrollable'
        scrollButtons='auto'
        sx={theme => {
          const isLight = theme.palette.mode === 'light'

          // VI: Màu chữ phải đi theo theme chứ không đặt cứng: token action.* tự đổi theo mode
          //     (light = lớp phủ đen, dark = lớp phủ trắng), nên chữ đi kèm cũng phải đổi theo —
          //     hover dùng text.primary, tab đang chọn dùng primary.main ở light và primary.light ở dark
          //     + đậm chữ (600) để luôn đủ tương phản trên cả hai theme.
          // EN: Text colors must follow the theme instead of being fixed: action.* tokens already switch
          //     by mode (black overlay in light, white overlay in dark), so the paired text colors must
          //     switch too — hover uses text.primary, the selected tab uses primary.main in light and
          //     primary.light in dark, semibold, keeping contrast on both themes.
          const selectedColor = isLight ? theme.palette.primary.main : theme.palette.primary.light

          // VI: Thang nền khi strongTabColors dùng CÙNG một sắc primary tăng dần theo alpha: tab thường phủ
          //     primary nhạt thấy rõ màu (thang xám alpha thấp trước đây quá nhạt nên trông như không có nền),
          //     rê chuột đậm lên một bậc nhưng vẫn nhạt hơn tab active, active đậm hơn hẳn. Cùng họ màu giúp
          //     thứ tự đậm/nhạt đúng ở cả hai theme. Không bật thì giữ nguyên thang cũ.
          // EN: Background ladder under strongTabColors uses ONE primary hue at rising alpha: inactive tabs get
          //     a clearly visible pale primary tint (the previous low-alpha grey read as no background at all),
          //     hover goes one step darker yet stays lighter than the active tab, and the active tab is darkest
          //     by a wide margin. One hue keeps the darkness ordering correct in both modes. Off keeps the old ladder.
          const tabBackgroundColor = strongTabColors
            ? alpha(theme.palette.primary.main, isLight ? 0.12 : 0.2)
            : isLight
              ? theme.palette.action.hover
              : 'transparent'

          const tabHoverBackgroundColor = strongTabColors
            ? alpha(theme.palette.primary.main, isLight ? 0.22 : 0.3)
            : 'action.selected'

          const selectedBackgroundColor = strongTabColors
            ? alpha(theme.palette.primary.main, isLight ? 0.38 : 0.45)
            : 'action.focus'

          const selectedHoverBackgroundColor = strongTabColors
            ? alpha(theme.palette.primary.main, isLight ? 0.46 : 0.52)
            : 'action.focus'

          // VI: Chiều cao dùng chung cho cả hàng tab và nút tab để hai chỗ luôn khớp nhau khi giảm chiều cao.
          // EN: One height shared by the tab bar and the tab buttons so the two always match when reduced.
          const resolvedTabHeight = tabHeight ?? 44

          return {
            borderBottom: 1,
            borderColor: 'divider',
            minHeight: resolvedTabHeight,
            ...(tabGap ? { '& .MuiTabs-flexContainer': { gap: tabGap } } : {}),
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              fontSize: tabFontSize ?? '0.85rem',
              fontFamily: tabFontFamily ?? ODOO_TAB_FONT_FAMILY,

              // VI: Chừa sẵn viền dưới 2px trong suốt ở mọi trạng thái để viền dưới của theme khi hover
              //     (2px) không làm thay đổi hộp chứa text — xem rule neo padding ngay dưới.
              // EN: Reserve a transparent 2px bottom border in every state so the theme's 2px hover bottom
              //     border never changes the text box — see the padding pin right below.
              borderBottom: '2px solid transparent',
              minHeight: resolvedTabHeight,
              px: 3,
              color: 'text.secondary',
              backgroundColor: tabBackgroundColor,

              // VI: Khi bo góc ngoài, chốt cả bốn góc của mọi nút tab về 0px trong chính block này (cấu trúc
              //     như hộp thoại chấm công) — các rule đầu/cuối ngay dưới sẽ nâng riêng góc cần bo lên 2px.
              // EN: With outer corners on, pin every tab corner to 0px inside this very block (the attendance
              //     dialog's structure) — the first/last rules below raise only the corners that need rounding.
              ...(roundedTabCorners
                ? {
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0
                  }
                : {}),
              transition: 'background-color 0.2s ease, color 0.2s ease',
              '&:hover': {
                backgroundColor: tabHoverBackgroundColor,
                color: 'text.primary'
              }
            },

            // VI: Neo padding dưới khi hover đúng bằng trạng thái thường (spacing(2)): rule hover của theme
            //     MuiTabs đặt paddingBlockEnd spacing(1.5) khiến text tab tụt ~2px khi rê chuột (đã gặp và
            //     sửa lần đầu tại trang chi tiết bút toán, nay áp luôn tại component dùng chung cho mọi trang).
            //     Selector nhân đôi .MuiTab-root để thắng rule của theme không phụ thuộc thứ tự stylesheet;
            //     hover vẫn đổi màu nền/chữ/viền như cũ.
            // EN: Pin the hover bottom padding to the resting value (spacing(2)): the theme MuiTabs hover
            //     rule sets paddingBlockEnd spacing(1.5), shifting tab text down ~2px on hover (first fixed
            //     on the journal detail page, now applied here in the shared component for every page). The
            //     doubled .MuiTab-root selector beats the theme rule regardless of stylesheet order; hover
            //     still changes background/text/border colors as before.
            '& .MuiTab-root.MuiTab-root:hover': {
              paddingBlockEnd: theme.spacing(2)
            },

            // VI: Bo góc ngoài phía trên 2px bằng chuỗi '2px' (số nguyên sẽ bị MUI nhân với shape.borderRadius).
            //     Chọn tab đầu/cuối bằng cả :first-of-type/:last-of-type lẫn vị trí con trực tiếp đầu/cuối trong
            //     flexContainer (nơi chỉ chứa các nút tab) để chắc chắn khớp đúng phần tử; tab duy nhất thỏa cả
            //     hai cặp selector nên được bo cả hai góc trên.
            // EN: Outer top corners rounded 2px via the string '2px' (a bare number would be multiplied by
            //     shape.borderRadius). First/last tabs matched by both :first-of-type/:last-of-type and by
            //     direct-child position in the flexContainer (which holds only tab buttons) so the match is
            //     certain; a single tab satisfies both pairs and rounds both top corners.
            ...(roundedTabCorners
              ? {
                  '& .MuiTab-root:first-of-type, & .MuiTabs-flexContainer > .MuiTab-root:first-child': {
                    borderTopLeftRadius: '2px'
                  },
                  '& .MuiTab-root:last-of-type, & .MuiTabs-flexContainer > .MuiTab-root:last-child': {
                    borderTopRightRadius: '2px'
                  }
                }
              : {}),
            '& .MuiTab-root.Mui-selected': {
              color: selectedColor,
              backgroundColor: selectedBackgroundColor,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: selectedHoverBackgroundColor,
                color: selectedColor
              }
            },
            '& .MuiTabs-indicator': {
              height: 2
            }
          }
        }}
      >
        {tabs.map(tab => (
          <Tab
            key={tab.value}
            value={tab.value}
            disabled={tab.disabled}
            label={tab.label}
            icon={tab.icon ? <i className={tab.icon} /> : undefined}
            iconPosition='start'
          />
        ))}
      </Tabs>
  )

  // VI: Hàng tab đứng yên, chỉ thân tab cuộn: gốc là cột flex giãn đầy phần còn lại của khung cố định
  //     (flex: 1 + height: 100% để các trang còn bọc vùng cuộn chung quanh vẫn bounded đúng chiều cao khung),
  //     hàng tab flexShrink: 0 không trượt theo cuộn, thân tab flex: 1 + minHeight: 0 + overflowY/X auto tự cuộn.
  // EN: The tab bar stays put, only the tab body scrolls: the root is a flex column filling the fixed frame's
  //     remaining space (flex: 1 + height: 100% so pages still wrapping a shared scroll area stay frame-bounded),
  //     the tab bar never shrinks/scrolls away; the body scrolls itself (flex: 1, minHeight: 0, overflow auto).
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', minHeight: 0, minWidth: 0 }}>
      {tabBarRight ? (

        // VI: Hàng tab + phần gắn cuối hàng cùng một hàng flex: tab co/cuộn ngang nội bộ nhường chỗ, phần gắn không
        //     co và giữ canh phải; cửa sổ hẹp thì phần gắn xuống dòng dưới vẫn canh phải.
        // EN: Tab bar + end attachment share one flex row: tabs shrink/scroll internally to make room, the attachment
        //     never shrinks and stays right-aligned; on narrow windows it wraps below, still right-aligned.
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, flexWrap: 'wrap', flexShrink: 0 }}>
          <Box sx={{ flex: 1, minWidth: 0, overflowX: 'auto' }}>{tabsElement}</Box>
          <Box sx={{ ml: 'auto', flexShrink: 0 }}>{tabBarRight}</Box>
        </Box>
      ) : (
        <Box sx={{ flexShrink: 0 }}>{tabsElement}</Box>
      )}
      <Box sx={{ pt: 4, flex: 1, minHeight: 0, minWidth: 0, overflowY: 'auto', overflowX: 'auto' }}>{activeTab?.content}</Box>
    </Box>
  )
}

export default OdooTabs
