'use client'

// MUI Imports
import Box from '@mui/material/Box'
import { alpha, useTheme } from '@mui/material/styles'

export type ListStatusWordmarkProps = {

  // VI: Giá trị trạng thái như API trả về (ví dụ state dạng chuỗi draft/posted…, hoặc boolean active
  //     true/false của các trang danh mục) — component hiển thị giá trị đó với DUY NHẤT một biến đổi trình bày:
  //     ép chữ thường (toLowerCase) để trạng thái luôn dùng chữ in thường, không in hoa (giá trị enum API trả
  //     in hoa như PURCHASE/DONE sẽ hiện purchase/done); ngoài ra không map sang nhãn tiếng Việt, không
  //     fallback khi lạ/trống (null/undefined thì khối rỗng). Chuỗi hiển thị nguyên chuỗi đã ép thường;
  //     boolean hiển thị thành chữ true/false (JSX text không render được boolean).
  // EN: The status value as returned by the API (e.g. a string state draft/posted…, or the boolean
  //     active true/false of the master-data pages) — this component displays that value with exactly one
  //     presentation transform: forced lowercase (toLowerCase) so statuses always use lowercase letters, never
  //     uppercase (uppercase enum values from the API such as PURCHASE/DONE display as purchase/done); beyond
  //     that there is no mapping to Vietnamese labels and no fallback for unknown/empty values (null/undefined
  //     renders an empty block). Strings display as-is after lowercasing; booleans display as the text
  //     true/false (JSX text cannot render booleans).
  value?: string | number | boolean | null

  // VI: Tiền tố nhãn trợ năng, ví dụ 'Trạng thái bút toán' — aria-label sẽ là "<prefix>: <giá trị nguyên văn>".
  // EN: Accessibility label prefix, e.g. 'Trạng thái bút toán' — the aria-label becomes "<prefix>: <raw value>".
  ariaLabelPrefix: string
}

// VI: Họ font chuẩn duy nhất toàn ứng dụng cho wordmark trạng thái danh sách (chuỗi system-sans kiểu Odoo, khớp
//     chuẩn 0.85rem của các trang danh sách).
// EN: The app-wide single font family for list status wordmarks (the Odoo-style system-sans stack, matching
//     the 0.85rem list-page standard).
const LIST_STATUS_WORDMARK_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

// VI: Wordmark trạng thái ở cột Trạng thái của các trang danh sách — MỘT khối chữ nhật bo góc 3px ôm sát text,
//     chỉ hiện đúng trạng thái hiện tại của dòng bằng giá trị API trả về đã ép chữ thường (xem ListStatusWordmarkProps).
//     Định dạng sao chép từ cột Trạng thái danh sách Bút toán (F-04) và dùng chung cho các trang danh sách đã áp
//     chuẩn này: nền primary pha loãng đậm nhất (0.16 sáng / 0.28 tối) + chữ primary đậm 600, font chuẩn toàn
//     ứng dụng 0.85rem, cao 21px với padding dưới '1px' (khoảng cách text tới lề trên nhỏ hơn lề dưới 1px),
//     đệm ngang text 7px mỗi bên, không bề ngang tối thiểu nên khối co theo độ dài giá trị. Phạm vi mọi số đo:
//     khoảng cách từ TEXT tới lề của CHÍNH khối wordmark (padding trong/height/radius của khối). Cột Trạng thái
//     được canh giữa trên mọi bảng (theo yêu cầu người dùng): khối wordmark tự canh giữa trong ô bằng
//     `display: flex` + bề ngang ôm nội dung + margin hai bên tự động, nên mọi ô thân bảng dùng chung component
//     này đều ở giữa cột bất kể ô bảng khai align hay không (ô tiêu đề "Trạng thái" canh giữa bằng align='center').
//     Chỉ hiển thị (role=status, không nhận click riêng) — click cả dòng vẫn mở chi tiết như cũ.
// EN: The Status-column wordmark of the list pages — a SINGLE rectangular block with 3px corners hugging its
//     text, showing only the row's current state as the API-returned value lowercased (see
//     ListStatusWordmarkProps). The format is copied from the journal-entry list's Status column (F-04) and
//     shared by the list pages that adopted this standard: strongest light primary tint background
//     (0.16 light / 0.28 dark) + semibold (600) primary text, the app-wide 0.85rem standard font, 21px tall
//     with '1px' bottom padding (text sits 1px closer to the top edge than to the bottom edge), 7px horizontal
//     padding per side, and no minimum width so the block follows the value's length. Scope of every
//     measurement: the distance from the TEXT to the edges of the wordmark block ITSELF (the block's internal
//     padding/height/radius). The Status column is center-aligned on every table (per user request): the
//     wordmark block centers itself inside the cell via `display: flex` + fit-content width + auto side
//     margins, so every body cell using this shared component sits mid-column regardless of the cell's align
//     (the "Trạng thái" header cells center via align='center'). Display-only (role=status, no own click
//     target) — whole-row clicks still open the detail exactly as before.
const ListStatusWordmark = ({ value, ariaLabelPrefix }: ListStatusWordmarkProps) => {
  const theme = useTheme()
  const isLight = theme.palette.mode === 'light'
  const text = value == null ? '' : String(value).toLowerCase()

  return (
    <Box
      role='status'
      aria-label={`${ariaLabelPrefix}: ${text}`}
      sx={{
        display: 'flex',
        width: 'fit-content',
        mx: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        height: 21,
        pb: '1px',
        px: '7px',
        borderRadius: '3px',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        fontFamily: LIST_STATUS_WORDMARK_FONT_FAMILY,
        fontSize: '0.85rem',
        fontWeight: 600,
        color: isLight ? theme.palette.primary.main : theme.palette.primary.light,
        backgroundColor: alpha(theme.palette.primary.main, isLight ? 0.16 : 0.28)
      }}
    >
      {text}
    </Box>
  )
}

export default ListStatusWordmark
