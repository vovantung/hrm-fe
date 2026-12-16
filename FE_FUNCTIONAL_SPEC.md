# TÀI LIỆU CHỨC NĂNG NGHIỆP VỤ FE — HRM Frontend

> **Mục đích:** Mô tả đầy đủ từng chức năng phía FE đã xây dựng — giao diện, cách thao tác, nghiệp vụ,
> luồng xử lý, các API gọi sang BE Java và cách FE xử lý kết quả — để bất kỳ ai làm việc với dự án
> (người dùng, dev, agent) đều hiểu được từng chức năng tương tác với BE và trình bày dữ liệu lên
> giao diện như thế nào.
>
> **Quan hệ với các tài liệu khác:**
> - `PROJECT_MEMORY.md` (cùng thư mục) — bộ nhớ quyết định & nhật ký (mục 13), chuẩn khung trang,
>   chuẩn phân trang, chuẩn hiển thị báo cáo. Tài liệu này **không lặp lại** các chuẩn đó mà tham chiếu.
> - `E:\Data\Project\erp\docs\ERP_API_REFERENCE.md` / `ERP_FUNCTIONS_AND_API.md` — tài liệu API phía BE.
> - Odoo `txu1` là nguồn chuẩn hành vi khi có nghi ngờ (đăng nhập qua RPC — đường dẫn file ở mục 9
>   của `PROJECT_MEMORY.md`, không ghi secret vào tài liệu).

**Cập nhật lần cuối:** 2026-12-15 (tạo lần đầu, mô tả toàn bộ 14 chức năng đã xây).

---

## Phần A — Khung tài liệu chuẩn cho mỗi chức năng

### A.1 Cấu trúc bắt buộc của một chương chức năng

Mỗi chức năng (mã `F-xx`) có một chương gồm đúng các mục sau, theo thứ tự này. Mục nào không áp dụng
ghi rõ “Không áp dụng — lý do” thay vì bỏ trống.

| # | Mục | Nội dung phải có |
|---|---|---|
| 1 | **Tổng quan** | Mục đích nghiệp vụ; phạm vi làm được; ngoài phạm vi (chưa làm); đối tượng người dùng; tiền đề (dữ liệu/API phải có sẵn). |
| 2 | **Điều hướng & điểm vào** | Menu chứa chức năng; URL các màn hình (danh sách/chi tiết/tạo mới); file route `page.tsx` và view chính; điều kiện truy cập/guard nếu có. |
| 3 | **Giao diện** | Sơ đồ bố cục dạng chữ (wireframe) của từng màn hình; mô tả từng vùng (header, thanh công cụ, bảng/form, tab, nút, dialog, phân trang); các trạng thái hiển thị (đang tải, rỗng, lỗi, chỉ đọc, disabled, spinner). |
| 4 | **Cách thao tác** | Từng tác vụ theo bước: xem/tải lại, tìm kiếm, lọc, phân trang, chọn nhiều, mở chi tiết, tạo, sửa, lưu, xoá/huỷ, các thao tác đặc thù (ghi sổ, trả lương, in…). Kèm điều kiện nút hiện/ẩn/disable. |
| 5 | **Nghiệp vụ & quy tắc** | Bảng quy tắc tách bạch **phía FE làm gì** vs **phía BE làm gì**: validation trước khi gửi, ràng buộc hiển thị, tính toán phía FE (tổng, định dạng tiền/ngày/giờ), quy tắc trạng thái (máy trạng thái nếu có). Mọi khác biệt so với Odoo phải ghi khai rõ tại đây. |
| 6 | **Sơ đồ xử lý** | Ít nhất một sơ đồ Mermaid (sequence hoặc flowchart) cho luồng chính FE ↔ BE; luồng phụ nêu dạng danh sách bước. |
| 7 | **API sử dụng** | Bảng: Method + path; tham số/payload chính; response shape (kèm dạng envelope: bọc `data` hay mảng trần, `PageResponse`…); FE xử lý kết quả ra sao (map vào state/bảng/form, cache, retry, phân trang) và xử lý lỗi thế nào (thông điệp hiện ở đâu, có dừng lặng không). |
| 8 | **Thành phần & file chính** | View, component dùng chung, hook/util, type/helper riêng của chức năng; các chuẩn dùng chung được tham chiếu (khung trang, phân trang server, OdooTabs…). |
| 9 | **Kiểm chứng nhanh** | Cách test tay tối thiểu để tự xác nhận chức năng chạy đúng (đối chiếu số liệu với API trực tiếp khi là báo cáo/bút toán); trạng thái kiểm chứng hiện tại. |
| 10 | **Giới hạn đã biết & khác biệt Odoo** | Những điểm chưa làm, ngoại lệ có chủ đích, điểm lệch Odoo đã chấp nhận kèm lý do. |

Quy tắc bổ sung:
- **Nhật ký thay đổi** không lặp trong từng chương: thay đổi nghiệp vụ ghi vào `PROJECT_MEMORY.md` mục 13,
  chương chức năng chỉ cần đúng hiện trạng; khi nghiệp vụ đổi, sửa chương tương ứng trong cùng lần làm.
- Số liệu sống (tổng bản ghi, id báo cáo…) không hardcode vào tài liệu — chỉ ghi cơ chế tra động.
- Mọi id báo cáo là động: luôn resolve theo tên/handler, không ghi số id cụ thể làm mốc thiết kế.

### A.2 Quy ước trình bày

- Sơ đồ dùng Mermaid (`sequenceDiagram` cho luồng gọi API, `stateDiagram-v2` cho máy trạng thái).
- Bảng API luôn nêu dạng envelope vì BE không nhất quán (xem `PROJECT_MEMORY.md` mục 7.3).
- Thuật ngữ: **STT** = số thứ tự hiển thị (không phải id thật); **archive** = BE đặt `active=false`
  thay vì xoá cứng; **wordmark** = khối/thanh trạng thái kiểu Odoo chỉ hiển thị trạng thái (thường là thanh
  3 đoạn mũi tên như phiếu lương/bút toán ở chi tiết; biến thể 1 khối chữ nhật bo góc 3px ôm sát text chỉ hiện
  trạng thái hiện tại dùng ở cột Trạng thái các trang danh sách đã áp chuẩn chung (Bút toán và các trang liệt kê ở B.4 mục 5) — xem B.4 mục 5).
- Ngày trong tài liệu ghi theo `dd/mm/yyyy`; tiền định dạng `vi-VN` không lẻ trừ khi nêu khác.

### A.3 Danh mục chức năng

| Mã | Chức năng | Menu gốc | URL chính | Chương |
|---|---|---|---|---|
| F-01 | Nhân viên (danh sách + chi tiết/tạo) | Nhân sự | `/hr/employees` | B.1 |
| F-02 | Chấm công (lưới tháng + hộp thoại ngày) | Nhân sự | `/hr/chamcong` | B.2 |
| F-03 | Phiếu lương (danh sách + chi tiết + tạo) | Nhân sự | `/hr/payslips` | B.3 |
| F-04 | Bút toán (journal entries) | Kế toán | `/accounting/entries` | B.4 |
| F-16 | Đối soát (đối soát tay dòng còn mở) | Kế toán | `/accounting/reconcile` | B.15 |
| F-17 | Yêu cầu báo giá (RFQ → đơn mua) | Mua hàng | `/demo/yeucaubaogia` | B.16 |
| F-18 | Báo giá (quotation → đơn bán) | Bán hàng | `/demo/baogia` | B.17 |
| F-19 | Phiếu nhập kho (receipts) | Kho | `/demo/receipts` | B.18 |
| F-20 | Giao hàng (deliveries) | Kho | `/demo/deliveries` | B.19 |
| F-21 | Chứng từ thanh toán (payments) | Kế toán | `/accounting/customer-payments` | B.20 |
| F-22 | Hoá đơn bán hàng (customer invoices) | Kế toán | `/accounting/customer-invoices` | B.21 |
| F-23 | Hoá đơn mua hàng (vendor bills) | Kế toán | `/accounting/vendor-bills` | B.22 |
| F-05 | Hệ thống tài khoản | Kế toán | `/accounting/taikhoan` | B.5 |
| F-06 | Hệ thống tiền tệ | Kế toán | `/accounting/tiente` | B.6 |
| F-07 | Sổ nhật ký | Kế toán | `/accounting` | B.7 |
| F-08 | Hệ thống thuế | Kế toán | `/accounting/thue` | B.8 |
| F-09 | Danh mục sản phẩm | Kho | `/demo/danhmuc` | B.9 |
| F-10 | Sản phẩm | Kho | `/demo/sanpham` | B.10 |
| F-11 | Bảng cân đối kế toán | Báo cáo kế toán | `/demo/baocaocandoi` | B.11 |
| F-12 | Bảng cân đối thử | Báo cáo kế toán | `/demo/bangcandoithu` | B.12 |
| F-13 | Sổ cái chung | Báo cáo kế toán | `/demo/socai` | B.13 |
| F-14 | Kết quả kinh doanh (B02) | Báo cáo kế toán | `/demo/ketquakinhdoanh` | B.14 |

URL thực tế có tiền tố ngôn ngữ: `/en/<nhóm>/<tên>` (cấu trúc `[lang]/(dashboard)/(private)/<nhóm>/<tên>`).
Từ 2026-12-16 nhóm Kế toán nằm ở `/accounting/*`, nhóm Nhân sự ở `/hr/*`; Kho/Mua hàng/Bán hàng/Báo cáo kế toán
giữ `/demo/*`. Các slug đã đổi tên tiếng Anh cùng ngày 2026-12-16: entries (bút toán), customer-payments (chứng từ
thanh toán), reconcile (đối soát), Sổ nhật ký lên thẳng gốc `/accounting` (không slug), receipts/deliveries (phiếu
nhập/giao, vẫn dưới `/demo`), employees/payslips. Redirect tạm thời 307 ở `next.config.ts` bao cả path `/demo/*`
gốc lẫn path trung gian `/accounting|hr/<slug cũ>` trỏ về path hiện tại. Thứ tự menu gốc: Kế toán → Báo cáo
kế toán → Nhân sự → Kho → Mua hàng → Bán hàng → Admin → User. Trong menu Kế toán các trang gom thành ba nhóm con
(2026-12-16): **Nghiệp vụ** (Bút toán/Chứng từ thanh toán/Đối soát), **Hoá đơn** (Hoá đơn bán hàng/Hoá đơn mua
hàng), **Cấu hình kế toán** (Sổ nhật ký/Hệ thống tài khoản/Hệ thống tiền tệ/Hệ thống thuế) — khoá từ điển
`txuKeToanNghiepVu`/`txuKeToanHoaDon`/`txuKeToanCauHinh`. Nền các cấp trong menu Kế toán xếp thang đậm nhạt
primary theo biến màu của theme — xanh dương — preset `primary-5` trong `primaryColorConfig.ts` đặt main `#205da6` (rule trong `globals.css`, class `txu-root-menu`/`txu-group-submenu` tại chỗ gọi trong
`VerticalMenu`/`HorizontalMenu`): hàng nhãn **menu gốc cấp 1 Kế toán đậm nhất** `rgb(var(--mui-palette-primary-mainChannel) / 0.45)`; hàng
nhãn ba nhóm con (submenu gần nhất menu gốc) **nhạt hơn menu gốc nhưng đậm hơn mục đang active**
`rgb(var(--mui-palette-primary-mainChannel) / 0.12)`; **mục con đang active trong menu Kế toán** đậm so với mặc định nhưng nhạt nhất trong ba cấp
`rgb(var(--mui-palette-primary-mainChannel) / 0.08)` (giữ đúng thứ tự này cả khi chính hàng nhãn gốc/nhóm đang active nhờ selector kèm
`ts-menu-button.ts-active`); chữ và các mục khác giữ mặc định của theme (active ở menu khác giữ nguyên gradient mặc định); các rule không đặt bo góc thêm — giữ bo góc mặc định của theme. Điểm khác biệt nữa là icon mở rộng/thu hẹp
dạng **tam giác đặc** (`caret-right-filled`, khác hẳn chevron rỗng của menu cha) thu nhỏ còn 0.85rem, màu giữ mặc
định — thuần CSS trong `globals.css` (ghi đè biến `--svg` của icon tabler trong phạm vi `.txu-group-submenu`, gắn
class tại chỗ gọi trong `VerticalMenu`/`HorizontalMenu`; giữ phép xoay của bản dọc: chỉ phải khi đóng, chỉ xuống
khi mở); các mục con bên trong và mọi submenu/menu khác giữ nguyên như cũ.

**Panel lịch sử bên phải dùng chung trên các trang chức năng (từ 2026-12-16):** mọi trang chức năng trong bảng
trên **trừ bốn trang Báo cáo kế toán (F-11…F-14)** đều có right panel "Lịch sử trên trang" cùng trình bày với
panel của trang Sản phẩm (F-10, giữ panel riêng trong view vì có sự kiện chi tiết của Sản phẩm): nội dung trang
trái + panel phải trong **một khung ngoài thống nhất** (wrapper ở tầng layout — `HistoryPanelSplit` bọc trong
cả `LayoutContent` dọc lẫn ngang — viền divider bo góc 2px tràn-clip, Card gốc của trang bỏ viền/bo góc/bóng
riêng qua rule `.txu-history-split` trong `globals.css` — cùng rule này giảm padding-top của Card gốc xuống
12px (bằng padding dọc của header panel) để hàng tiêu đề của trang hài hòa với hàng tiêu đề panel phải thay vì
cách mép trên 32px như sườn gốc; trang Sản phẩm gắn cùng class trên wrapper riêng nên cũng áp dụng), **đường
phân cách duy nhất là nét đứt dọc** trong vùng
kéo, con trỏ dạng kéo ngang (`ew-resize`) khi rê vào; kéo để chỉnh độ rộng 240–640px (mặc định 320px), nút X trên
header panel đóng hẳn, mở lại bằng nút `tabler-layout-sidebar-right` **ở góc phải trên cùng cửa sổ nội dung,
cùng hàng với tiêu đề trang và canh phải** (không đặt trên thanh tìm kiếm nữa) — danh sách: cuối hàng tiêu đề
trang; chi tiết master-data/tạo mới (Sổ nhật ký/Hệ thống tài khoản/Hệ thống tiền tệ/Hệ thống thuế/Nhân viên/Sản phẩm/Danh mục): cuối cụm nút bên phải header, sau nút Lưu (đổi 2026-12-16 theo yêu cầu người dùng — trước đó nút panel đứng đầu cụm cùng nút Lưu); chi tiết đơn/phiếu/bút toán:
sau wordmark trạng thái trên hàng trên cùng; phiếu lương chi tiết: sau wordmark; trang Chấm công: cuối cụm
điều khiển tháng trên hàng tiêu đề. Mọi nút đều **chỉ
điều khiển panel của trang đang mở** (ở trang Sản phẩm
điều khiển panel Sản phẩm, đồng bộ với nút riêng trong trang qua cùng store; ở trang chức năng khác điều khiển
panel của chính trang đó; các trang không có panel — báo cáo/ngoài danh mục — không có nút này). Panel dùng chung gắn ở tầng layout nên khi đóng panel khung chung vẫn nguyên quanh nội dung như cũ;
khi chuyển sang trang báo cáo/Sản phẩm/trang ngoài danh mục, wrapper tự gỡ và trang giữ nguyên trình bày cũ.
Nội dung lịch sử dùng chung (`src/utils/userHistory.ts`, `sessionStorage` tối đa 100 sự kiện cho toàn kho, khử
trùng 3 giây theo từng trang, không gọi API BE) **tách riêng theo từng trang chức năng**: mỗi sự kiện gắn khóa
trang phát sinh (`<nhóm>/<slug>`, riêng Sổ nhật ký là `accounting`), panel của một trang chỉ hiển thị sự kiện
của chính trang đó — tuyệt đối không lẫn lịch sử trang khác — và nút thùng rác trong panel chỉ xóa lịch sử của
trang đang mở; trạng thái mở + độ rộng cũng lưu riêng theo từng trang trong `localStorage`
(`txu-user-history-panel-v1` dạng map theo khóa trang), tách khỏi panel Sản phẩm. Hiện tự ghi **sự kiện mở
trang** mỗi lần chuyển trang chức năng (kể cả mở trang Sản phẩm, mang khóa `demo/sanpham` nên không hiện ở
panel trang khác) với nhãn trang theo danh mục F (trang tạo mới/chi tiết ghi rõ ở dòng chi tiết). Các sự kiện nghiệp vụ sâu hơn
(tìm kiếm/lưu/xóa/chuyển tab riêng từng trang) **chưa** tự động hóa ở panel dùng chung — chỉ trang Sản phẩm có
đầy đủ như mô tả ở B.10; muốn thêm sự kiện riêng cho trang nào thì gọi `logUserActivity` tại các điểm thao tác
của trang đó.

**Tiêu đề tab trình duyệt (từ 2026-12-16):** tab trình duyệt luôn hiển thị icon của app là
`/images/icons/erp.png` (file `public/images/icons/erp.png`, khai báo qua metadata `icons` ở `[lang]/layout.tsx`;
favicon.ico mặc định của template ở `src/app/favicon.ico` đã gỡ) kèm chuỗi `Txuq - <Tên trang chức năng hiện tại>` — đổi mỗi lần chuyển trang
qua effect trong `HistoryPanelSplit` dùng `getDocumentTitleLabel` (`src/utils/userHistory.ts`): tên trang lấy
theo danh mục F-01…F-23 gồm cả bốn trang Báo cáo kế toán, các trang con (chi tiết/tạo mới) vẫn lấy tên trang gốc;
rời khỏi danh mục chức năng thì tiêu đề trở về mặc định `Txuq`. Tên thương hiệu lấy từ `themeConfig.templateName`
(hiện là `Txuq` — casing thương hiệu đã đổi qua lại giữa `TXUQ`/`Txuq` theo yêu cầu người dùng cùng ngày 2026-12-16
(thử `Txuq`, hoàn `TXUQ`, nay chuyển `Txuq` lần nữa trên toàn bộ text hiển thị trong `src/`, gồm cả title/description
metadata tĩnh ở layout) nên đổi thương hiệu chỉ cần sửa config. Cùng icon `erp.png` còn hiện bên trái chữ `Txuq` ở đầu
menu trái (menu chính — `Logo` với `showIcon` tại `Navigation` dọc, `VerticalNavContent` (ngăn kéo) và `NavbarContent` (thanh top bar của layout ngang — từ 2026-12-16 layout ngang dùng cùng icon + hiệu ứng chữ của layout dọc theo yêu cầu người dùng, gồm cả chu trình cầu vồng 60 giây/hiệu ứng); các chỗ dùng
`Logo` khác như đăng nhập/front-page giữ nguyên chỉ chữ), khoảng cách icon–chữ bằng 0px và chữ `Txuq` ở biến thể
này được tô gradient cầu vồng theo **chu trình hiệu ứng thay đổi theo thời gian** (mỗi hiệu ứng giữ 60 giây rồi chuyển tiếp, hết vòng quay lại hiệu ứng đầu — hiện 6 hiệu ứng: cầu vồng trượt ngang 6s như trước, **hào quang lan tỏa từ trung tâm** kiểu hào quang trên đầu Phật (vòng sáng nở dần từ tâm), cực quang chảy chéo, xoáy conic xoay quanh tâm (góc đăng ký bằng `@property --txuq-angle` ở đầu `globals.css`), hoàng hôn dải sáng quét qua lại, neon đổi sắc `hue-rotate`; mọi hiệu ứng chỉ đổi nền gradient tô chữ bằng `background-clip:text` nên không xê dịch bố cục, tắt khi trình duyệt yêu cầu giảm chuyển động — lúc đó cũng không tự chuyển hiệu ứng) và **tô đậm**
(`font-weight: 900; font-style: italic` trong khối `rainbow` — file font hiện tại là bản Black Italic thiết kế sẵn, khai báo `@font-face`
đúng 900 italic và dùng đúng nét đó, không tổng hợp đậm thêm như các font regular trước đây vốn dùng 700 + `font-synthesis: weight`).
Khoảng cách từ dòng `Txuq` xuống mục menu đầu tiên bên dưới đã thu hẹp theo yêu cầu
người dùng 2026-12-16 rồi tăng thêm 4px ở lượt mới nhất: padding dưới của header menu dọc hiện 12px (`paddingBottom` `spacing(1.5)` trong
`navigationCustomStyles.ts`; chuỗi lượt đã qua 40 → 12 → 4 → 8 → 12px) và padding trên giảm
40px → 32px (`paddingTop` `spacing(5)` → `spacing(4)`; đã qua lượt trung gian 36px) để dòng Txuq sát mép trên hơn
từng lượt 4px, padding dưới gốc của `NavHeader` hiện 12px và padding trên gốc 7px cho ngăn kéo ngang;
dải bóng đổ khi cuộn menu trong `Navigation.tsx` cao 32px và điểm bắt đầu ở top 52px cho khớp header hiện tại.
Chữ `Txuq` ở biến thể này dùng font hiển thị **SFProText** bản Black Italic (file local `public/font/SFProText-BlackItalic.otf`,
khai báo `@font-face` ở đầu `src/app/globals.css`, áp dụng trong khối `rainbow` của `LogoText` tại
`src/components/layout/shared/Logo.tsx`) — font do người dùng chỉ định sau khi lần lượt thử và từ chối Orbitron,
Bungee, Cinzel (sang trọng cổ điển), Chakra Petch (góc cạnh công nghệ), Audiowide (Google Fonts), iCielLordish
(file local OTF), MRCH NewYork (file local TTF), iCielBCRostrum (file local OTF), LesFruits (file local TTF) và
WorkSans (file local OTF — thử ở lượt trước rồi hoàn lại SFProText ngay theo yêu cầu người dùng); các chỗ dùng `Logo` khác giữ font theme mặc định.

### A.4 Checklist khi thêm chức năng mới

1. Tạo chương `F-xx` theo đủ 10 mục ở A.1; thêm dòng vào bảng A.3.
2. Cập nhật `PROJECT_MEMORY.md`: mục 3.2 (danh sách trang), mục 13 (nhật ký), mục 12 nếu có file quan trọng mới.
3. Nếu chức năng có API BE mới/sửa: đồng bộ `E:\Data\Project\erp\docs` (`ERP_API_REFERENCE.md` VI+EN,
   `ERP_FUNCTIONS_AND_API.md`, `CHANGELOG.md`) và comment song ngữ VI/EN trong code BE.
4. Kiểm chứng tối thiểu trước bàn giao: ESLint các file đã sửa; `tsc` 0 lỗi mới ở file đã sửa;
   trang trả HTTP 200; thang phân trang chuẩn (mục 6 `PROJECT_MEMORY.md`) nếu là trang danh sách.

---

## Phần B — Mô tả từng chức năng

### B.1 F-01 — Nhân viên

**1. Tổng quan.** Quản lý hồ sơ nhân viên (mirror form `hr.employee` của Odoo): danh sách có tìm kiếm/
phân trang phía server, xem/sửa/tạo hồ sơ theo tab, xoá mềm bằng archive. Đây là **trang mẫu chuẩn**
mà các trang danh mục khác (F-05…F-10) copy theo. Tiền đề: BE có `/api/config/employees` và các
model danh mục cho dropdown.

**2. Điều hướng & điểm vào.** Menu Nhân sự → Nhân viên. URL: `/hr/employees` (danh sách),
`/hr/employees/[id]` (chi tiết), `/hr/employees/create` (tạo mới, dùng chung view chi tiết).
Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn).

**3. Giao diện.**

```
┌ Card (khung cố định, trang không cuộn) ─────────────────┐
│ Header: tiêu đề "Danh sách nhân viên"                    │
│ Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Đã lưu trữ] │
│ Bảng (vùng cuộn dọc): STT | Họ tên | ... | Trạng thái | ⚙ │
│ Phân trang server (cố định cuối trang)                   │
└──────────────────────────────────────────────────────────┘
Chi tiết: header [← Quay lại][Họ tên #id] .......... [💾 Lưu]
          tabs: Công việc | Lương & Hợp đồng | Thông tin cá nhân | Chấm công & Nghỉ phép
          lưới form xs=12 sm=6 md=4 (1→2→3 cột), Họ tên md=8
```

Trạng thái: tải trang đầu hiện spinner bảng; chuyển trang giữ dữ liệu cũ làm mờ + `LinearProgress`
nhỏ; nút Tải lại/Tạo mới là IconButton 32×32 viền divider (Tải lại hiện spinner 20px khi đang tải,
nhãn đầy đủ ở tooltip + aria-label).

**4. Cách thao tác.** Gõ ô tìm kiếm (debounce) → lọc theo `q`; bật công tắc “Đã lưu trữ” → bỏ lọc
`active`; đổi trang/chọn pageSize → tải đúng trang; bấm nút Tải lại → bỏ cache tải tươi; bấm dòng →
chi tiết; nút Tạo mới (icon +) → form trống; ở chi tiết sửa các tab rồi bấm Lưu (icon đĩa mềm header,
spinner khi lưu); nút xoá ở danh sách → dialog xác nhận → archive, cache phân trang bị invalidate.

**5. Nghiệp vụ & quy tắc.**
- FE: chỉ giữ dữ liệu trang hiện tại; STT = offset + index + 1; id thật chỉ dùng điều hướng/thao tác.
  Form chi tiết **echo giữ nguyên** mọi field không sửa trước khi PUT (BE ghi đè toàn bộ DTO);
  datetime UTC của BE đổi về ngày VN khi hiển thị và ngược lại khi gửi.
- BE: `total` là count theo đúng điều kiện lọc (tính trước limit/offset); `limit` kẹp [1,500];
  xoá = archive (`active=false`), danh sách mặc định chỉ lấy `active=true`.
- Ngoại lệ còn sót: tra tên phòng ban tải một lần `limit=100` dựng map id→tên (fallback “Phòng ban #id”).
- Font/cỡ: nhóm trang Nhân viên (danh sách + chi tiết/tạo và các tab trong chi tiết) dùng **0.85rem**
  system-sans (tăng một bậc so với chuẩn trang 0.8rem theo yêu cầu người dùng 2026-12-16, cùng đợt với trang
  Bút toán): danh sách — ô nhập/nhãn thanh công cụ và ô bảng; chi tiết — mọi field trong cả bốn tab (Công
  việc, Lương & Hợp đồng, Thông tin cá nhân, Chấm công & Nghỉ phép) ăn theo quy tắc ô nhập/nhãn của Card.
  Header (tiêu đề) giữ nguyên bậc tiêu đề của theme; tab bar/phân trang dùng chung đã về chuẩn 0.85rem system-sans
  tại component từ đợt chuẩn hóa toàn cục (xem B.4). Các trang
  danh mục F-05…F-10 copy sườn từ trang mẫu này có bản sao riêng: Danh mục (F-09) và Sản phẩm (F-10) đã áp
  0.85rem cùng đợt 2026-12-16 (xem B.9/B.10); F-05…F-08 đã áp 0.85rem cùng đợt chuẩn hóa toàn cục (trước vẫn 0.8rem).
- Cột Trạng thái ở danh sách dùng wordmark dùng chung `ListStatusWordmark` (cùng định dạng Bút toán B.4) hiện
  nguyên văn boolean `active` API trả (`true`/`false`) — không map nhãn và không suy diễn từ `active_employee` ở
  cột này; chip trạng thái ở chi tiết giữ nguyên.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (NhanVienList)
    participant BE as BE /api/config/employees
    FE->>BE: GET ?q=&active=true&limit=3&offset=0
    BE-->>FE: {items, total}
    FE->>BE: GET trang kề (±1) prefetch nền (cache LRU 20 trang, TTL 60s)
    FE->>BE: GET /api/config/employees/{id} (khi mở chi tiết)
    FE->>BE: PUT /api/config/employees/{id} (payload echo đủ field)
    FE->>BE: POST /api/config/employees/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số/payload chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/employees` | `q, active, limit=3, offset` | Envelope `{success,data:{items,total,model}}`; items là Map cột snake_case; áp dụng `applyFetchResult` chốt trang hợp lệ theo `total` mới |
| `GET /api/config/employees/{id}` | — | Bản ghi chi tiết để nạp form |
| `POST /api/config/employees` | DTO đầy đủ | Tạo mới → điều hướng chi tiết |
| `PUT /api/config/employees/{id}` | DTO đầy đủ (echo field cũ) | Ghi đè; lỗi hiện nguyên thông điệp BE |
| `POST /api/config/employees/{id}/archive` | Không body | Sau xoá: invalidate cache + tải lại (trang trống tự lùi về trang cuối hợp lệ) |
| `GET /api/config/{model}` (departments/jobs/…) | `limit` vừa đủ | Dropdown của form chi tiết |

**8. Thành phần & file chính.** `NhanVienList.tsx` (mẫu phân trang server), `NhanVienDetail.tsx`;
dùng chung `useServerPagination`, `useServerPageCache`, `ServerPagination`, `OdooTabs`
(4 tab, bundle chuẩn: `tabGap='2px'`, `strongTabColors`, `roundedTabCorners`, `tabHeight={38}`).

**9. Kiểm chứng nhanh.** Danh sách: tìm 1 tên → đúng kết quả + STT liên tục qua trang; xoá dòng
cuối của trang → tự lùi trang; chi tiết: sửa 1 field → Lưu → tải lại trang không mất field khác.

**10. Giới hạn.** Tra tên phòng ban trần `limit=100` (xem trên). Chưa có ảnh/avatar và các tab
nâng cao ngoài 4 tab hiện có.

---

### B.2 F-02 — Chấm công

**1. Tổng quan.** Xem chấm công dạng **lưới tháng** kiểu gantt monthly của Odoo: hàng là nhân viên,
cột là từng ngày trong tháng, ô hiện giờ làm thường + tăng ca, ngày nghỉ theo lịch được tô mờ.
Bấm ô ngày có chấm công mở hộp thoại nổi (`DraggableDialog`) xem/sửa/xoá từng ca trong ngày.
Tiền đề: BE có `attendances/search` dạng `PageResponse` và hai model lịch làm việc
(`resource-calendar-attendances`, `resource-calendar-leaves`).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Chấm công. URL `/hr/chamcong`. Ô ngày không có
chấm công không mở gì (chỉ hiển thị).

**3. Giao diện.**

```
Header: [◀ tháng ▶] [Tải lại icon]  Tháng 06/2026
┌ Bảng lưới tháng (bọc trái/phải/trên, cuộn ngang khi hẹp) ──────────────┐
│ Nhân viên (ghim trái) │ 01  02  ...              │ Tổng tháng           │
│ Tên nhân viên         │ 8 +1 ...                 │ ...                  │
│ Tổng tháng            │ tổng ngày   (ô hôm nay ở chân bảng không tô cam)│
└──────────────────────────────────────────────────────────────────────┘
Hộp thoại ngày (364px, kéo-thả): thanh tiêu đề gồm tên nhân viên + ngày đầy đủ; đầu nội dung chỉ còn hai thẻ
tổng giờ (thường/tăng ca) canh phải, cách mép trên ~16px và đường kẻ chân tab 6px;
  tabs theo loại công; hàng trạng thái của tab (nút icon trái — wordmark 30px phải);
  thẻ ca: Giờ vào/Giờ ra + Lưu/Xóa; một ca vừa khung, nhiều ca cuộn trong.
```

Màu ô: ngày nghỉ theo lịch nền primary alpha 0.10 (sáng)/0.22 (tối); hôm nay nền cam nhạt
`warning` alpha 0.18/0.28 ở header + thân bảng; tăng ca hiện đỏ `+x`. Hover chỉ từng ô ngày
(ngoại lệ có chủ đích so với hover theo dòng của các báo cáo). Tooltip ô: chữ trắng tường minh
trên nền tối — tổng ngày công thường/tăng ca dạng giờ–phút, thêm dòng “Ngày nghỉ theo lịch làm việc”
khi là ngày nghỉ.

**4. Cách thao tác.** Chọn tháng (nút trước/sau hoặc picker) → lưới tải lại; bấm nút Tải lại (icon
refresh 32px) → tải tươi; rê chuột ô ngày → tooltip chi tiết; bấm ô có chấm công → hộp thoại ngày:
chuyển tab loại công (Work/Tăng ca…) → wordmark + nút hành động đổi theo tab đó; sửa giờ vào/ra
(tổng giờ cập nhật ngay trên thẻ tóm tắt) → Lưu từng ca; bấm Xác nhận/Từ chối (icon tích/cấm 28px)
→ đổi trạng thái mọi ca thuộc tab; Xoá ca → xác nhận trong thẻ; đóng hộp thoại → lưới tải lại tháng.

**5. Nghiệp vụ & quy tắc.**
- FE tính ngày nghỉ **đúng như `AttendanceService.expectedHours` của BE**: tổng `duration_hours`
  theo thứ trong tuần trong dòng lịch tuần của nhân viên (rơi xuống mặc định Thứ Hai–Thứ Sáu 8h
  khi tổng = 0), trừ phần bị chắn bởi lễ chung (`resource_calendar_leaves`, `resource_id` null)
  giao với ngày đó = ngày nghỉ. Header cột của ngày nghỉ chung dùng màu `text.secondary` + nền
  header đậm hơn; nghỉ theo lịch riêng từng nhân viên chỉ thể hiện ở ô thân bảng.
- Ô ngày hiện giờ làm thường = Σ(worked − overtime) các ca trong ngày; tăng ca đỏ `+x`.
- Hộp thoại ngày: trạng thái của **loại công đang chọn** chỉ có Nháp/Đã xác nhận (wordmark 2 đoạn,
  cao 30px, mẫu phiếu lương). “Từ chối” chỉ hiện khi đã xác nhận và **gửi `draft`** (không tồn tại
  trạng thái refused trên wordmark). Chỉ một nút hành động tồn tại tại một thời điểm.
- Giờ hiển thị/nhập theo giờ VN (UTC+7), gửi BE đổi ngược về chuỗi UTC naive (BE lưu naive UTC);
  ca qua nửa đêm (giờ ra ≤ giờ vào) hiểu là ngày kế tiếp. Khi PUT luôn gửi lại `workEntryTypeId`,
  `state`, `validatedOvertimeHours` hiện có để không mất loại công/trạng thái/tăng ca đã duyệt.
- BE: `limit` kẹp tối đa 200/lần gọi nên FE lặp offset theo `totalCount` lấy đủ tháng;
  `state` NULL trong DB được coalesce thành `draft` khi đọc/lọc.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (BangChamCong)
    participant BE as BE
    FE->>BE: GET attendances/search?dateFrom..dateTo&limit=200&offset=0
    loop đến khi đủ totalCount
        FE->>BE: GET attendances/search?...&offset=200,400...
    end
    FE->>BE: GET /api/config/resource-calendar-attendances (lịch tuần)
    FE->>BE: GET /api/config/resource-calendar-leaves (lễ chung)
    FE->>FE: tính ngày nghỉ từng nhân viên/ngày ngay tại FE
    FE->>BE: PUT attendances/{id} (lưu ca / đổi trạng thái theo tab)
    FE->>BE: DELETE attendances/{id} (xoá ca, đã xác nhận)
    FE->>FE: tải lại lưới tháng sau khi lưu/xoá xong
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/attendances/search` | mọi tham số tuỳ chọn (`employeeId, dateFrom/dateTo, state, workEntryTypeId, ...`), `limit≤200` | `PageResponse{items,totalCount,...}` **không envelope**; lặp offset tới đủ `totalCount`; mỗi dòng kèm `employeeName, expectedHours, overtimeHours, state...` |
| `GET /api/config/resource-calendar-attendances` | `limit=500` (tải gần toàn bộ để tra theo `resource_calendar_id`) | Envelope `{data:{items}}`; dòng `dayofweek` 0=T2..6=CN + `duration_hours` |
| `GET /api/config/resource-calendar-leaves` | `limit=500` | Lễ chung `resource_id` null để tính ngày nghỉ toàn công ty |
| `PUT /hrm/hr/attendances/{id}` | Giờ UTC naive + field giữ nguyên như mục 5 | Lưu ca/đổi trạng thái cho mọi ca thuộc tab (tuần tự) |
| `DELETE /hrm/hr/attendances/{id}` | — | Xoá ca sau xác nhận |

**8. Thành phần & file chính.** `BangChamCong.tsx`, `AttendanceDayDialog.tsx`,
`attendanceUtils.ts` (đổi giờ VN↔UTC), `DraggableDialog.tsx` (cửa sổ kéo-thả dùng chung).

**9. Kiểm chứng nhanh.** Chọn tháng 06/2026: cuối tuần/lễ tô mờ đúng lịch `40 hours/week`;
mở ô 01/06/2026 của nhân viên có ca thường + tăng ca riêng, sửa rồi Lưu không đổi giờ —
sau tải lại ô và tổng không đổi, dòng tăng ca còn nguyên. Lưu ý BE cần khớp bản có
`expected_hours=0` cho ca tăng ca riêng, nếu không Lưu sẽ làm mất dòng tăng ca (xem mục 11.1 bộ nhớ).

**10. Giới hạn.** Chưa tạo/sửa chấm công ngay trên ô lưới (chỉ qua hộp thoại ngày có ca);
hai endpoint lịch mới cần BE đã restart mới trả 200, trước đó FE rơi xuống mặc định T2–T6.

---

### B.3 F-03 — Phiếu lương

**1. Tổng quan.** Quản lý phiếu lương: danh sách có chọn nhiều để **trả lương hàng loạt**;
chi tiết chỉ đọc theo mẫu form `hr.payslip` của Odoo (wordmark trạng thái, 4 tab bảng);
tạo phiếu mới. Tiền đề: BE có các endpoint đọc phiếu lương (`PayslipController` +
`PayslipQueryService` là phần BE xây riêng cho đợt này vì ERP gốc thiếu API đọc).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Phiếu lương. URL `/hr/payslips`,
`/hr/payslips/[id]`, `/hr/payslips/create`.

**3. Giao diện.**

```
Danh sách: header chỉ tiêu đề; toolbar [Tải lại][Tạo phiếu] [ô tìm kiếm] [lọc Trạng thái] [Trả lương (n)]
           bảng + checkbox chọn nhiều + dòng tổng chân bảng (phân trang client-side PaginationTXU)
Chi tiết (đọc):
  ┌ Dòng 1: [← 28px] Tên nhân viên #id ................. wordmark draft→validated→paid (28px, canh phải)
  │ Dòng 2 (cách 8px): "Payslip ... · Kỳ ..." (trái, dòng riêng dưới nút quay lại)
  │                    Thực nhận (h4) | Ngày công trả lương · giờ (phải, dưới wordmark, canh trái)
  │ Tabs: Ngày công | Tính lương | Nhập liệu | Thông tin khác
  │   - Ngày công/Tính lương/Nhập liệu: bảng 0.8rem, số canh phải, chip Có trả/Không trả
  │   - Thông tin khác: lưới 1→2→3 cột các ô chỉ đọc (xs=12 sm=6 md=4, spacing 4)
  └
```

Trạng thái lạ (không khớp 3 bước wordmark) hiện thêm chip trạng thái nguyên giá trị, cao 28px.

**4. Cách thao tác.** Danh sách: tìm theo `q`, lọc trạng thái, tick nhiều phiếu → nút “Trả lương (n)”
gửi hàng loạt (mở chọn sổ nhật ký tuyến? — payload gồm `journalId` tải từ `/api/config/journals`),
nút Tạo phiếu → màn hình tạo. Chi tiết: xem 4 tab; dòng mô tả chỉ hiện khi phiếu đã tải xong.
Tạo mới: nhập nhân viên/kỳ/dòng nhập liệu rồi gửi — mỗi dòng nhập liệu bắt buộc `inputTypeId` dạng số.

**5. Nghiệp vụ & quy tắc.**
- Danh sách vẫn phân trang **client-side** (`PaginationTXU` cắt mảng đã tải) — ngoại lệ duy nhất
  chưa chuyển sang sườn server vì chờ BE `search` có `total`+limit/offset (nay BE search đã có
  `offset/limit` + `PageResponse`; chuyển đổi là việc còn lại của đợt sau — ghi ở mục 10).
- Chi tiết là **chỉ đọc** (ERP chưa có API sửa/tính lại Compute/Validate) nên không có nút Lưu.
- `sumWorkedPaidDays` (hiển thị “Ngày công trả lương”) phía BE tính từ các dòng `is_paid=true`.
- Wordmark nhãn là giá trị `state` thô của BE (`draft/validated/paid`) theo đúng dữ liệu thật.
- Cột Trạng thái ở danh sách dùng wordmark dùng chung `ListStatusWordmark` (cùng định dạng Bút toán B.4) hiện
  giá trị `state` API trả đã ép chữ thường, không map nhãn qua `payslipStateMeta` (hàm meta đó chỉ còn dùng cho chip dự phòng
  ở chi tiết).

**6. Sơ đồ xử lý (trả lương hàng loạt).**

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant FE as FE (PhieuLuongList)
    participant BE as BE
    U->>FE: tick chọn n phiếu theo trạng thái cho phép
    FE->>BE: GET /api/config/journals (cấp sổ nhật ký chọn)
    U->>FE: xác nhận trả lương (kèm journalId, paymentDate)
    FE->>BE: POST /hrm/hr/payslips/pay {payslipIds, journalId, paymentDate, reference}
    BE-->>FE: payment move tổng + reconcile từng payable line
    FE->>FE: tải lại danh sách
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/payslips/search` | `q,state,employeeId,dateFrom,dateTo,sortBy,sortDir,offset,limit(≤200)` | Raw (không envelope) danh sách phiếu; FE **tải toàn bộ rồi tự phân trang client-side** |
| `GET /hrm/hr/payslips/{id}` | — | `{payslip, workedDays[], inputs[], lines[]}` cho 4 tab chi tiết |
| `POST /hrm/hr/payslips` | `employeeId, dateFrom, dateTo` (+ dòng nhập liệu có `inputTypeId` số) | Tạo phiếu; phiếu lẻ kết thúc `validated`, phiếu qua pay run giữ `draft` |
| `POST /hrm/hr/payslips/pay` | `{payslipIds, journalId, paymentDate, reference}` | Trả lương hàng loạt, sinh 1 payment move tổng |
| `GET /api/config/journals` | `limit=500` | Danh sách sổ nhật ký cho ô chọn khi trả lương |

**8. Thành phần & file chính.** `PhieuLuongList.tsx`, `PhieuLuongDetail.tsx`, `PhieuLuongCreate.tsx`,
`types.ts` (định dạng tiền/ngày/số, `payslipStateMeta`); dùng chung `PaginationTXU` (client),
`OdooTabs` (bundle chuẩn 38px).

**9. Kiểm chứng nhanh.** Danh sách tìm/lọc đúng; chọn phiếu → trả lương → trạng thái/chứng từ
cập nhật; chi tiết 4 tab khớp API (đối chiếu worked days với `GET /hrm/hr/payslips/{id}`).

**10. Giới hạn.** Chưa chuyển phân trang server (mục 5); `GET /api/config/payslip-input-types`
trả HTTP 500 có từ trước ở BE (bảng đã bị loại ở Odoo 20) — tạo phiếu có dòng nhập liệu có thể lộ
lỗi này; chi tiết chưa có nút sửa/tính lại vì BE chưa có API.

---

### B.4 F-04 — Bút toán (Journal Entries)

**1. Tổng quan.** Quản lý bút toán sổ nhật ký thủ công (`account.move`, `move_type='entry'`):
danh sách phân trang server có lọc; form chi tiết 2 tab với bảng dòng sửa tại chỗ và kiểm tra
cân bằng; vòng đời **Nháp → (Hủy → Xóa) / Ghi sổ ⇄ Đưa về nháp** theo quyết định nghiệp vụ của
người dùng (mục 10). Tiền đề: BE có bộ endpoint `/acc/journal-entries` đầy đủ vòng đời.

**2. Điều hướng & điểm vào.** Menu Kế toán → Bút toán (đứng đầu nhóm Kế toán). URL `/accounting/entries`,
`/accounting/entries/[id]`, `/accounting/entries/create` (dùng chung view chi tiết).

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Sổ nhật ký▾][Trạng thái▾][từ ngày–đến ngày]
           bảng: STT | Ngày | Số chứng từ | Sổ nhật ký | Đối tác | Tham chiếu | Tổng tiền | Trạng thái (wordmark 1 khối chữ nhật bo góc 3px ôm sát text, chỉ hiện trạng thái hiện tại) | thao tác (không có cột Thanh toán — xem mục 5)
Chi tiết:  [← 32px] Số chứng từ/#id .......... cột phải canh phải: wordmark trạng thái bút toán trên, hàng nút dưới; DẢI BĂNG CHÉO trạng thái thanh toán vắt góc dưới-bên phải layout (chỉ hoá đơn INV/BILL, xoay −45° cắt qua cả cạnh phải + cạnh dưới, băng rộng chữ in hoa thường 0.85rem; xám đậm = chưa thanh toán, cam đặc = một phần, xanh lá đặc = đã thanh toán)
           (cách hàng tab 0px) tabs: Thông tin chung | Chi tiết hoá đơn (chỉ hoá đơn INV/BILL) | Hạng mục bút toán
           - Thông tin chung: lưới 1→2→3 cột (sổ, ngày, đối tác, tham chiếu...)
           - Hạng mục: bảng dòng sửa tại chỗ + nút chọn cột (ô cuối header bảng) + dòng "Tổng cộng" chân bảng (+2px)
           - Dòng lỗi lưu (saveError) chữ đỏ ngay dưới header khi lưu bị chặn
           - Dòng cảnh báo gỡ đối soát (chỉ khi nháp có dòng gắn payment/đã đối soát): sửa số liệu nhạy cảm sẽ gỡ đối soát với hoá đơn liên quan
           - Khối hoá đơn (INV out_invoice / BILL in_invoice đối xứng nhau) ở Thông tin chung: số còn nợ (Còn phải thu với INV / Còn phải trả với BILL) + Đã thanh toán (chỉ đọc),
             bảng Thanh toán liên quan (chứng từ/ngày/sổ/số tiền/đã đối soát với hoá đơn này/trạng thái) và bảng Đơn liên quan (số đơn/ngày đặt hàng/đối tác/tổng tiền/trạng thái, bấm dòng mở chi tiết đơn)
```

Nút theo trạng thái (icon 36px viền divider + tooltip): nháp = Hủy (`tabler-ban`, dialog xác nhận)
+ Ghi sổ (khoá); đã ghi sổ = Đưa về nháp (mũi tên ngược); đã huỷ = Xóa (thùng rác) + Đưa về nháp.
Chế độ tạo mới: chỉ có nút Lưu (đĩa mềm) tới khi lưu xong thành nháp mới xuất hiện nút Ghi sổ.
Chứng từ không phải `entry` ở trạng thái nháp cũng hiện Ghi sổ (đăng thẳng không qua sửa dòng) và Hủy
(BE uỷ quyền `button_cancel` chuẩn qua `DocumentReversalService`); riêng sửa dòng hoá đơn vẫn thuộc
luồng hoá đơn nên form chỉ đọc. Ở danh sách, icon xoá chỉ hiện trên dòng **đã huỷ**.

**4. Cách thao tác.** Danh sách: lọc sổ/trạng thái/khoảng ngày, tìm theo số/tham chiếu/đối tác/sổ,
đổi trang; bấm dòng → chi tiết; mở bút toán đã huỷ → nút thùng rác → xác nhận xoá.
Chi tiết tạo mới: nhập thông tin chung + dòng, bấm Lưu → thành nháp (#id khi BE chưa cấp số, ô
“Số chứng từ” vẫn hiện `/`) → sửa tiếp → Ghi sổ. Chi tiết nháp có sẵn: sửa dòng → bấm khoá →
FE tự kiểm tra cân bằng → tự lưu (PUT) → ghi sổ luôn. Đã ghi sổ: bấm Đưa về nháp → xác nhận →
thành nháp sửa được. Nháp: Hủy → xác nhận → đã huỷ → Xóa (hoặc Đưa về nháp để hoàn huỷ).

**5. Nghiệp vụ & quy tắc.**
- FE validate mirror BE trước khi gửi: bắt buộc sổ + ngày, tối thiểu 2 dòng, mỗi dòng chọn tài
  khoản, không âm, đúng một phía dương, tổng Nợ = Tổng Có. Mọi điểm chặn/lỗi BE ghi lý do cụ thể
  vào `saveError` hiện dưới header (không dùng Alert ở trang chi tiết).
- Luồng Ghi sổ ở sửa nháp: `saveEntry()` (PUT) đạt mới POST `/post`. **Lưu nguyên trạng là no-op
  200 ở BE** (2026-12-15) — nhờ đó bút toán có dòng gắn payment/đã đối soát đưa về nháp vẫn ghi sổ
  lại được. Sửa nội dung thật trên bút toán thanh toán đã đối soát được phép như Odoo `line.write`:
  đổi tài khoản/số tiền/ngày của dòng đã đối soát (hoặc xoá dòng đó) thì BE gỡ đối soát của cả bút
  toán TRƯỚC khi ghi và tính lại hoá đơn liên quan (về chưa thanh toán/thanh toán một phần); chỉ sửa
  diễn giải/đối tác/ngày đến hạn thì đối soát giữ nguyên. Trang hiện dòng cảnh báo này ngay dưới
  header khi nháp có dòng gắn payment/đã đối soát (`paymentId`/`reconciled` trên DTO dòng).
- BE: `update` chỉ nháp + validate trước khi ghi, sửa từng dòng tại chỗ theo vị trí (giữ id dòng +
  `payment_id`, lỗi validate không mất dòng cũ); `post` kiểm lock-date + cấp số journal;
  `resetToDraft`/`cancel` đồng bộ `parent_state` trên dòng (`cancel` bút toán tay gỡ đối soát còn
  tồn tại trước khi huỷ, đúng `button_cancel`); `delete` chỉ đã huỷ và dòng còn gắn payment thì
  vẫn chặn xoá.
- Đưa về nháp áp cho **mọi loại chứng từ** (kể cả hoá đơn/bill) với rào duy nhất là trạng thái
  (posted/cancel) — đúng `button_draft` của Odoo đã đo live trên txu1 (nút Reset-to-Draft hiện cả trên
  hoá đơn đã trả tiền và bút toán gắn payment/đã đối soát; cổng G68): không chặn theo thanh toán hay
  đối soát, đối soát giữ nguyên sau khi về nháp (bảo vệ dòng nằm ở tầng sửa/xoá dòng). Chứng từ
  không phải `entry` luôn chỉ đọc ở trang này kèm dòng hướng dẫn ngay dưới header nói rõ đây là giới hạn tạm
  của FE/BE hiện tại (chưa có màn hình Hoá đơn + endpoint sửa hoá đơn có tính lại thuế) chứ không phải hành vi
  Odoo — Odoo cho sửa hoá đơn nháp trên form hoá đơn (`readonly="state != 'draft'"` trên cả hai nhóm dòng, đo
  live txu1 2026-12-15); nút Đưa-về-nháp vẫn hiện để thử và FE hiện nguyên thông báo
  BE ở dòng lỗi dưới header thay vì lặng. (Dòng mô tả giới hạn này dưới header đã bỏ theo yêu cầu 2026-12-16.)
- Cột hiển thị bảng dòng chọn được qua popover (bật/tắt theo phiên trang, **chưa persist**);
  ẩn cột chỉ ẩn hiển thị, dữ liệu vẫn gửi/cân bằng như thường.
- Cột Trạng thái ở danh sách dạng **wordmark 1 khối chữ nhật bo góc 3px ôm sát text chỉ hiện đúng một trạng
  thái hiện tại** của dòng (`ListStatusWordmark` dùng chung tại `src/components/erp/ListStatusWordmark.tsx` — định dạng sao chép từ wordmark cục bộ trước đây của trang này, nay Bút toán dùng chính component dùng chung: text trong khối là giá trị `state` API trả về từng dòng **đã ép chữ thường** — FE không map sang nhãn tiếng Việt, không fallback; biến đổi trình bày duy nhất là `toLowerCase` nên giá trị enum in hoa từ API (ví dụ `PURCHASE`, `DONE`) hiển thị thường (`purchase`, `done`) —
  không hiện cả ba đoạn như wordmark 3 đoạn ở chi tiết; nền primary pha loãng đậm nhất + chữ primary đậm 600
  giữ nguyên từ mẫu chi tiết, font chuẩn duy nhất của trang bút toán 0.85rem, cao 21px cho mật độ bảng (khoảng cách từ text tới lề trên giảm thêm 1px so với mức cao 22px trước đó, khoảng cách tới lề dưới giữ nguyên — đạt bằng `height: 21` kèm padding dưới `1px` nên vùng nội dung căn giữa còn 20px, text dịch lên đúng 1px khỏi mép trên còn padding dưới bù lại khoảng cách ở lề dưới), không min-width — bề ngang
  khối co theo nhãn từng dòng, đệm ngang text 7px mỗi bên (`px: '7px'`, giảm thêm 1px mỗi bên so với 8px trước đó theo yêu cầu
  người dùng)), thay chip viền dạng nút trước đây theo yêu cầu 2026-12-16 (chỉnh lại cùng
  ngày: từ bản 3 đoạn thu gọn sang 1 khối; bo góc 3px/min-width 88px → 4px ôm sát text, rồi nới đệm ngang và bo góc, bo góc 4px → 6px + đệm ngang 6px → 8px, giảm khoảng cách text tới lề trên/dưới mỗi phía 1px (cao 24px → 22px) + bo góc 6px → 5px, giảm riêng cách lề trên thêm 1px (cao 22px → 21px + padding dưới 1px, lề dưới giữ nguyên) + bo góc 5px → 4px, đệm ngang text giảm thêm 1px mỗi phía (8px → 7px) + bo góc 4px → 3px, bỏ chuyển đổi nhãn (text nguyên văn giá trị `state` API trả) rồi ép chữ thường (`toLowerCase`)) —
  wordmark chỉ hiển thị (`role=status`, không nhận click riêng), click cả dòng vẫn mở chi tiết. Giá trị `state` lạ/trống
  cũng hiển thị nguyên trạng như API trả (trống thì khối rỗng), không rơi về nhãn mặc định nào; phối màu nhất quán với wordmark header chi tiết (`JournalEntryStatusBar` 3 đoạn 28px ở chi tiết —
  hình thức 1 khối chỉ áp cho cột danh sách). Mọi khoảng cách đã chỉnh ở bullet này là từ text tới lề của **chính khối
  wordmark** (padding trong/`height`/`borderRadius` của khối); không thiết đặt khoảng cách nào giữa wordmark với lề
  của ô/dòng bảng — ô Trạng thái giữ đệm chuẩn của bảng và wordmark không có `margin`. Chuẩn này (định dạng +
  giá trị API ép chữ thường) đã áp cho cột Trạng thái ở **danh sách** Chứng từ thanh toán, Hoá đơn bán hàng/mua hàng (chỉ
  cột Trạng thái — cột Thanh toán giữ nhãn `paymentState` như cũ), Sổ nhật ký, Hệ thống tài khoản/tiền tệ/thuế, Nhân viên,
  Phiếu lương, Sản phẩm, Phiếu nhập kho/Giao hàng, Yêu cầu báo giá và Báo giá; các trang danh mục hiện boolean `active`
  nguyên văn (`true`/`false`), Nhân viên dùng `active` (không suy diễn từ `active_employee` ở cột này); wordmark/chip
  trạng thái ở chi tiết các trang đó giữ nguyên.
- **Hoá đơn INV (`out_invoice`) / BILL (`in_invoice`) đối xứng — trạng thái thanh toán, thanh toán liên quan, đơn
  liên quan** (mở BILL cùng đợt trên cùng cơ chế DTO; chi tiết mô hình phía BE xem `ERP_API_REFERENCE.md` mục
  “Trạng thái thanh toán hoá đơn”):
  - *Hiển thị*: **dải băng chéo trạng thái thanh toán ở góc dưới-bên phải layout chi tiết** (cả INV lẫn BILL):
    một dải băng rộng 256px xoay −45° **cắt qua cả hai cạnh
    layout** (cạnh phải + cạnh dưới) tại góc dưới-phải của Card (vùng chứa 210×210px overflow-hidden neo góc
    dưới-phải, tâm băng đẩy sát góc để nhãn dài nằm gọn trong đoạn nhìn thấy được), chữ trắng **in hoa**
    thường (500) 0.85rem như chuẩn duy nhất của trang, nền **đặc đậm** theo trạng thái — `not_paid` xám đậm / `partial` +
    `in_payment` cam đặc (warning) / `paid` xanh lá đặc (success) / `reversed` xám đậm; nhãn đầy đủ trạng
    thái hiện tại (Chưa thanh toán / Thanh toán một phần / Đã thanh toán / Đang thanh toán / Đã đảo chiều;
    chuẩn hoá hoa/thường vì BE lẫn enum name/value tuỳ đường đọc, FE in hoa khi hiển thị). Dải băng nằm ở
    lớp dưới nội dung (`z-index` 1, không nhận click) — cần tải cứng trang để Card nhận `position: relative`
    làm mốc neo góc.
    Danh sách không có cột Thanh toán (bỏ 2026-12-16 theo yêu cầu người dùng): `payment_state` chỉ có ý
    nghĩa với hoá đơn — một tập con các chứng từ — chứ không phải bút toán nào trên trang danh sách (bút toán
    tay, bút toán thanh toán, kết chuyển…) cũng có trạng thái này; trạng thái thanh toán của INV đọc trên dải
    băng ở chi tiết. BE vẫn trả `paymentState` trong DTO danh sách, FE bỏ qua ở danh sách.
    Ô “Trạng thái
    thanh toán” dạng text trong khối INV ở tab Thông tin chung đã bỏ (wordmark ở header thay thế — khối đó
    chỉ còn Còn phải thu + Đã thanh toán). “Đã thanh toán” ở chi tiết = tổng chứng từ − còn nợ. FE không tự
    suy trạng thái từ dòng — mọi số liệu đọc từ DTO BE.
  - *Nguồn số liệu*: BE suy `paymentState`/còn nợ trực tiếp từ dòng phải thu/phải trả + các partial reconcile
    **đã tồn tại** tại thời điểm đọc DTO (như field tính `_compute_payment_state` của Odoo), không tin cột
    `payment_state` đã lưu (cột này BE vẫn đồng bộ ở các đường ghi để phục vụ lọc ở API hoá đơn).
  - *Ranh giới đối soát (quan trọng)*: phép suy chỉ đọc đối soát đã có, **không bao giờ tự tạo đối soát** khi
    thấy bút toán đối ứng đủ điều kiện. INV chỉ về Đã thanh toán khi đối soát thật đã được thực hiện qua
    luồng thanh toán (đăng ký thanh toán), đối soát tay chủ động, hoặc đối soát sao kê. Có bút toán thanh
    toán đủ số tiền mà chưa đối soát ⇒ vẫn Chưa thanh toán với còn nợ trọn tổng.
  - *Kịch bản chuẩn như Odoo*: thanh toán đủ + đối soát ⇒ Đã thanh toán → đưa bút toán thanh toán về nháp
    (giữ đối soát) ⇒ vẫn Đã thanh toán → sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát
    và lưu ⇒ BE gỡ đối soát trước khi ghi, INV tụt xuống Thanh toán một phần/Chưa thanh toán theo đối soát
    còn lại → ghi sổ lại (kể cả đã trả giá trị cũ) ⇒ **không** tự về Đã thanh toán → chỉ khi đối soát tay lại
    (endpoint đối soát của BE) INV mới về Đã thanh toán. Chỉ sửa diễn giải/đối tác/ngày đáo hạn ⇒ đối soát
    giữ nguyên, INV không đổi.
  - *Cơ chế kích hoạt phía BE*: theo **sự kiện thay đổi đối soát** ở mọi loại bút toán, không riêng luồng
    thanh toán — mọi đường xoá partial (sửa/huỷ/xoá qua `removeMoveReconcile`) đều đồng bộ các hoá đơn đối
    tác gom từ chính partial bị xoá; post/reset/cancel đồng bộ chứng từ liên quan. Bút toán thường không có
    dòng đã đối soát/payment liên quan thì không hoá đơn nào bị ảnh hưởng (no-op).
  - *Tab “Chi tiết hoá đơn”*: tab thứ ba chỉ hiện với hoá đơn INV/BILL (mặc định mở khi xem hoá đơn), chỉ đọc, bản gọn theo
    yêu cầu người dùng (2026-12-15) — chỉ gồm bảng dòng hàng hoá (sản phẩm/số lượng/đơn vị/đơn giá/thuế/
    thành tiền chưa thuế) và khối tổng cộng góc phải ("Số tiền trước thuế:" / nhãn thuế suy từ dòng thuế
    thật trên hoá đơn — một tỷ lệ thì gắn tỷ lệ đó, vd "Thuế GTGT 10%:", nhiều tỷ lệ thì "Thuế GTGT:" /
    Tổng cộng/Đã thanh toán/Còn nợ — nhãn còn nợ là “Còn phải trả” với BILL + tổng tiền bằng chữ khi có). Không còn header hoá đơn (ngày hoá đơn/
    đáo hạn/điều kiện thanh toán/tiền tệ/công ty/nguồn gốc), bảng Thuế riêng, bảng Kỳ hạn thanh toán và
    dòng ghi chú chỉ đọc ở tab này. Dòng COGS không nằm ở tab này (ở tab Hạng mục như journal items của
    Odoo); sửa dòng hoá đơn vẫn thuộc F-15.
    Font/cỡ: **toàn bộ trang bút toán (danh sách + chi tiết) dùng một chuẩn font duy nhất** — họ system-sans kiểu
    Odoo (`JOURNAL_TEXT_FONT_FAMILY`) và một cỡ **0.85rem** (`JOURNAL_TEXT_FONT_SIZE`, hằng dùng chung trong
    `ButToanList.tsx`/`ButToanDetail.tsx`; chuẩn hóa 2026-12-16 theo yêu cầu người dùng, trước đó lẫn 0.8rem ở
    danh sách/wordmark/dải băng với mặc định theme 0.8125–0.9375rem ở các text còn lại): ô nhập/nhãn, ô bảng mọi
    tab (gồm `invoiceTableSx` dùng chung), wordmark trạng thái danh sách + chi tiết, dải băng thanh toán, tiêu đề
    mục/khối tổng cộng, các dòng trạng thái/cảnh báo/lỗi/dòng trống, nút Thêm dòng, hàng tab (mặc định mới của
    `OdooTabs` dùng chung — prop `tabFontSize`/`tabFontFamily` vẫn giữ để truyền đè khi cần), thanh phân trang danh sách
    (của `ServerPagination` dùng chung, đã về 0.85rem tại component), hộp thoại xác nhận Hủy/Xóa/Đưa-về-nháp (sx dùng
    chung `journalDialogSx` trên từng `Dialog`), popover chọn cột, tooltip mọi nút icon (`slotProps` dùng chung)
    và menu thả xuống của mọi select (`MenuProps` dùng chung). Ngoại lệ giữ nguyên có chủ đích: tiêu đề trang
    (`h5` bậc tiêu đề của theme) và panel lịch sử dùng chung toàn ứng dụng (cỡ riêng như các trang khác, ngoài
    phạm vi trang bút toán). Text trong tab không dịch chuyển khi rê chuột và text item không dịch chuyển khi xổ
    menu thả xuống/popover chọn cột (sửa 2026-12-16 theo phản hồi người dùng, nay áp toàn cục): component dùng
    chung `OdooTabs` neo `paddingBlockEnd` khi hover về `spacing(2)` như trạng thái thường (selector nhân đôi `.MuiTab-root`
    để thắng rule hover `spacing(1.5)` của theme `MuiTabs` vốn kéo text xuống ~2px) và chừa sẵn viền dưới 2px
    trong suốt ở mọi trạng thái để viền hover của theme không đổi hộp chứa text (trang bút toán không còn rule
    cục bộ riêng này); mọi menu/popover toàn ứng dụng tắt hiệu ứng Grow mặc định của MUI qua
    `defaultProps.transitionDuration: 0` của theme (`MuiMenu`/`MuiPopover` — trang bút toán vẫn khai báo tường
    minh trong `journalSelectMenuProps`/popover chọn cột) nên item không co giãn/dịch chuyển trong lúc mở ở mọi trang. Chuẩn này nay
    là chuẩn toàn ứng dụng theo đợt chuẩn hóa toàn cục cùng ngày (theme typography: mọi variant text về 0.85rem
    và họ font system-sans tại `theme/index.ts`; wordmark còn lại ở các trang chi tiết khác và F-05…F-08 đã đổi
    0.8rem → 0.85rem; xem `PROJECT_MEMORY.md` mục 13).
  - *Thanh toán liên quan*: CHỈ payment đang đối soát thật với hoá đơn (cột “Đã đối soát với hoá đơn này” =
    số đã đối soát với chính hoá đơn) — payment chỉ còn gắn liên kết đăng ký nhưng đã bị gỡ đối soát (vd sau
    khi sửa/ghi sổ lại bút toán thanh toán) không còn xuất hiện ở bảng này nữa, đúng smart button Payments
    của Odoo. Tên thanh toán hiển thị là **số bút toán của payment đó** (đúng `_compute_name` của Odoo:
    payment đã ghi sổ nhận tên từ bút toán; mã `PAY…` chỉ là mã tạm lúc nháp phía BE). Dòng thanh toán bấm mở được về chi tiết **Chứng từ thanh toán** (`/accounting/customer-payments/{paymentId}`, F-21) với icon mở ở cuối dòng. Cần đối soát tay lại
    thì dùng màn hình Đối soát (F-16). *Đơn liên quan*: **bảng** ngay dưới bảng Thanh toán liên quan trong cùng
    khối hoá đơn, cấu trúc giống bảng thanh toán (cột Số đơn bán/mua | Ngày đặt hàng | Khách hàng/Nhà cung cấp |
    Tổng tiền | Trạng thái | icon mở ở cuối dòng): đơn bán tra qua dòng hoá đơn (`sale_line_ids` phía Odoo, DTO
    `relatedOrders`), đơn mua tra qua `invoice_origin` (DTO `relatedPurchaseOrders`, gồm chuỗi nhiều tham chiếu
    cách nhau bởi dấu phẩy như trường origin của Odoo). Bấm cả dòng mở thẳng **chi tiết Báo giá**
    (`/demo/baogia/{orderId}`, F-18) hoặc **Yêu cầu báo giá** (`/demo/yeucaubaogia/{id}`, F-17); dòng thiếu id thì
    không bấm được. Không có đơn nào khớp thì hiện `invoiceOrigin` dạng chữ như trước (“Chưa có đơn liên quan.” khi
    trống cả origin). Các cột ngày đặt/đối tác/tổng tiền/trạng thái lấy từ `RelatedOrder{dateOrder, partnerName,
    amountTotal, state}` phía BE; bản BE cũ chưa restart thiếu các cột này thì FE hiện “—” thay vì lỗi.

**6. Sơ đồ xử lý.**

```mermaid
stateDiagram-v2
    [*] --> Nháp: Tạo mới + Lưu (POST)
    Nháp --> ĐãGhiSổ: Ghi sổ (PUT nếu sửa, rồi POST /post)
    ĐãGhiSổ --> Nháp: Đưa về nháp (POST /draft)
    Nháp --> ĐãHủy: Hủy (POST /cancel)
    ĐãHủy --> Nháp: Đưa về nháp (POST /draft)
    ĐãHủy --> [*]: Xóa (DELETE)
```

```mermaid
sequenceDiagram
    participant FE as FE (ButToanDetail)
    participant BE as BE JournalEntryService
    FE->>BE: PUT /acc/journal-entries/{id} (payload đang nhập)
    alt Nội dung không đổi
        BE-->>FE: 200 no-op (giữ nguyên đối soát)
    else Có thay đổi
        BE->>BE: validate; nếu đổi số liệu nhạy cảm trên dòng đã đối soát ⇒ gỡ đối soát trước khi ghi
        BE-->>FE: 200 bản nháp mới (hoá đơn liên quan đã tính lại) / 400 kèm lý do
    end
    FE->>BE: POST /acc/journal-entries/{id}/post
    BE-->>FE: 200 đã ghi sổ (+ số chứng từ)
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/journal-entries` | `q,journalId,state,dateFrom,dateTo,limit=20,offset` | Envelope `{data:{items,total}}`; tổng tiền lấy `amountTotal` (không đọc `paymentState` ở danh sách — cột Thanh toán đã bỏ, xem mục 5) |
| `GET /acc/journal-entries/{id}` | — | Chi tiết + `lines[]` (kèm `journalName`, đối tác, `balance`) nạp form; hoá đơn kèm `paymentState`/`amountTotal`/`amountResidual`/`invoiceOrigin`/`relatedPayments[]`/`relatedOrders[]` cho khối INV và các trường hoá đơn (`invoiceDate`, `invoiceDateDue`, `invoicePaymentTermId`, `amountUntaxed`, `amountTax`, `amountTotalWords`, `currencyName`, `companyName` + dòng `displayType`/`productName`/`quantity`/`uomName`/`priceUnit`/`priceSubtotal`/`taxNames`/`taxLineName`) cho tab Chi tiết hoá đơn |
| `POST /acc/journal-entries` | `{journalId,date,ref,partnerId,lines:[{accountId,debit,credit,name,partnerId,dateMaturity}]}` | Tạo nháp; giữ `savedEntryId`, nạp bản nháp lên form |
| `PUT /acc/journal-entries/{id}` | Như POST | Sửa nháp; nguyên trạng = no-op 200 (xem mục 5) |
| `POST /acc/journal-entries/{id}/post` | Không body | Ghi sổ: lock-date + cấp số |
| `POST /acc/journal-entries/{id}/draft` | Không body | Đưa về nháp (từ đã ghi sổ/huỷ) |
| `POST /acc/journal-entries/{id}/cancel` | Không body | Huỷ nháp → đã huỷ |
| `DELETE /acc/journal-entries/{id}` | Không body | Chỉ đã huỷ; nháp chưa huỷ bị chặn 400 |
| `GET /api/config/journals` / `accounts` / `partners` | `limit=500` | Ô chọn sổ/tài khoản/đối tác |

**8. Thành phần & file chính.** `ButToanList.tsx` (wordmark danh sách dùng chung `ListStatusWordmark` 21px ở cột
Trạng thái — component tại `src/components/erp/ListStatusWordmark.tsx`, dùng chung cho các trang danh sách đã áp chuẩn ở mục 5), `ButToanDetail.tsx` (wordmark 3 đoạn
`JournalEntryStatusBar` 28px, dialog xác nhận Hủy/Xóa/Đưa-về-nháp); dùng chung sườn phân trang server +
`OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** Vòng đời trên bản tạm: tạo nháp cân bằng → sửa → ghi sổ (có số MISC/…)
→ đưa về nháp → huỷ → xoá; DELETE khi nháp phải bị chặn 400 “cancel it first”. Trường hợp hồi quy:
bút toán có dòng payment (PCSH1/2026/00001) đưa về nháp → Ghi sổ lại phải đạt (sau restart BE bản
no-op). Lưu thiếu sổ phải hiện dòng đỏ “Chưa chọn sổ nhật ký.” chứ không lặng. INV/2026/00001–00002 và
BILL/2026/08/0001–0002 (đã trả tiền) bấm Đưa-về-nháp đưa về nháp được như Odoo (đối soát giữ nguyên);
bút toán tay đã đối soát (vd SLR, PCSH1) cũng đưa về nháp được; bút toán thanh toán đã đối soát ở nháp sửa
được như bút toán tay thường — đổi tài khoản/số tiền/ngày của dòng đã đối soát rồi lưu sẽ gỡ đối soát với
hoá đơn liên quan (đúng Odoo `line.write`), hoá đơn về chưa thanh toán/thanh toán một phần, rồi ghi sổ lại
như bút toán mới; chỉ sửa diễn giải/đối tác/ngày đến hạn thì đối soát giữ nguyên (trang hiện dòng cảnh báo
này khi bút toán nháp có dòng gắn payment/đã đối soát, dựa trên `paymentId`/`reconciled` BE trả ở DTO dòng).
Bút toán closing STJ/2026/12/00001 hiển thị tổng 55.000.000 trên danh sách (trước đây 0 do `amountTotal`
vật chất hoá ở BE; chi tiết luôn cộng đúng từ dòng). Danh sách: cột Trạng thái là wordmark 1 khối chữ nhật
bo góc 3px cao 21px ôm sát text (không min-width — khối co theo nhãn, đệm ngang text 7px mỗi bên, khoảng cách text tới lề trên đã giảm tổng 2px và tới lề dưới giảm 1px so với mức cao 24px ban đầu) chỉ hiện
đúng trạng thái hiện tại từng dòng bằng giá trị `state` API trả đã ép chữ thường (không map nhãn; kể cả khi API trả in hoa như `PURCHASE`/`DONE`), không còn chip viền dạng nút cũng không hiện cả
ba đoạn.
Danh sách không còn cột Thanh toán (bỏ 2026-12-16 — không
phải chứng từ nào cũng có trạng thái này; chỉ hoá đơn mới có, xem trên dải băng chi tiết). INV: mở
INV/2026/00001 hiện khối INV (còn nợ 0, bảng thanh toán có PCSH1 với số đã đối soát = tổng hoá đơn, đơn liên
quan theo số đơn bán) — cần BE đã restart bản đồng bộ `payment_state`. Chuỗi kiểm chứng tay riêng cho INV
(sau restart BE): mở PCSH1/2026/00001 → Đưa về nháp (INV/2026/00001 vẫn “Đã thanh toán”, đối soát giữ
nguyên) → sửa số tiền một dòng rồi Lưu (dòng cảnh báo gỡ đối soát phải hiện trước khi lưu) → mở lại
INV/2026/00001 phải tụt trạng thái + còn nợ tăng đúng phần gỡ → Ghi sổ lại PCSH1 về giá trị cũ → INV **vẫn
chưa** về “Đã thanh toán” (ghi sổ không tự đối soát) → đối soát tay lại qua endpoint thanh toán của BE →
INV về “Đã thanh toán”, bảng thanh toán liên quan có PCSH1 với số đã đối soát trọn tổng. Tab Chi tiết hoá
đơn của INV/2026/00001 (sau restart BE): bảng dòng hàng hoá có Laptop (25 × 14.000.000) và Ram
(47 × 4.800.000) với thuế tương ứng, khối tổng cộng khớp API ("Số tiền trước thuế:" 575.600.000 +
"Thuế GTGT:" 86.888.000 = Tổng cộng 662.488.000; hoá đơn một tỷ lệ như INV/2026/00002 hiện
"Thuế GTGT 10%:"). Tab không còn header hoá đơn/bảng Thuế/bảng Kỳ hạn thanh toán/dòng ghi chú chỉ đọc.
Bút toán thường không có tab này. Đối xứng phía BILL (sau restart BE): mở BILL/2026/08/0001 hiện dải băng
“ĐÃ THANH TOÁN”, khối hoá đơn “Còn phải trả 0 / Đã thanh toán 363.000.000”, bảng thanh toán liên quan có
PBNK1/2026/00001 đã đối soát trọn tổng và dòng “Laptop Dell Precision 7540 (30 × 11.000.000, thuế 10%)” ở tab
Chi tiết hoá đơn với tổng cộng khớp API (trước thuế 330.000.000 + Thuế GTGT 10% 33.000.000 = 363.000.000, còn
phải trả 0); đơn mua liên quan P00001 bấm mở chi tiết Yêu cầu báo giá. Góc dưới-bên phải chi tiết hoá đơn có thêm
dải băng chéo thanh toán xoay −45° cắt qua cạnh phải + cạnh dưới layout, nền đặc chữ trắng in hoa thường 0.85rem:
INV/2026/00001 dải xanh lá “ĐÃ THANH TOÁN”, INV/2026/00002 dải cam “THANH TOÁN MỘT PHẦN” đọc trọn vẹn không
bị khuất; chứng từ không phải entry không còn dòng mô tả giới hạn dưới header.

**10. Giới hạn & khác biệt Odoo.** Vòng đời xoá (phải huỷ trước) là quyết định của dự án, khác
`unlink` của Odoo ở chỗ nháp chưa huỷ không xoá trực tiếp được. Đưa-về-nháp theo đúng `button_draft` của Odoo (chỉ rào trạng thái, giữ nguyên đối soát — đo live
txu1 + cổng G68); huỷ hoá đơn qua endpoint journal đã mirror `button_cancel` (gỡ đối soát + cancel) qua `DocumentReversalService`; xoá chứng từ hoá đơn vẫn chặn ở endpoint journal (thuộc luồng hoá đơn riêng). Sửa dòng hoá đơn nháp hiện bị khoá ở trang Bút toán là giới hạn chủ quan (bảo vệ dữ liệu khi chưa có đường sửa
hoá đơn có tính lại thuế phía BE + màn hình Hoá đơn phía FE), trái với Odoo vẫn cho sửa khi draft; xử lý chuẩn
là xây chức năng Hoá đơn (F-15) — BE cần endpoint sửa hoá đơn draft có recompute thuế/tổng như Odoo, FE cần
trang Hoá đơn riêng thay vì sửa qua form journal. Chọn cột bảng dòng chưa lưu qua các
lần mở trang. DRILL/reversal ngoài phạm vi.

---

### B.5–B.10 — Nhóm danh mục master data (F-05…F-10)

Sáu chức năng này dùng **một sườn chung**: copy sườn `NhanVienList`/`NhanVienDetail`. Phần chung
mô tả một lần ở B.5; mỗi chức năng từ F-06 đến F-10 chỉ nêu phần riêng (trường, quy tắc, khác biệt).
Mẫu đầy đủ nhất là F-10 Sản phẩm (nhiều tab + thuế + tồn kho).

**Sườn chung.** Danh sách: server search `q`, phân trang server pageSize **20** (cache LRU 20 trang/
TTL 60s, prefetch ±1, keepPreviousData), cột STT, click dòng → chi tiết, xoá = archive có dialog
xác nhận + invalidate cache. Header danh sách chỉ tiêu đề; toolbar đúng thứ tự **[Tải lại + Tạo mới
32px icon] → [ô tìm kiếm] → [công tắc Đã lưu trữ]** (trừ Danh mục F-09 không có lưu trữ).
Chi tiết: nút Quay lại 32px viền divider; nút Lưu IconButton 36px đĩa mềm (tooltip + spinner);
lưới form thang 1→2→3 cột (`xs=12 sm=6 md=4`, spacing 4 ở nhân viên/danh mục, 3 ở sản phẩm — theo
trang mẫu tương ứng); ô rộng dùng `sm=6 md=8`. Đọc/ghi qua `/api/config/{model}` dùng chung
(envelope `{success,data:{items,total,model}}`, `limit` kẹp [1,500]). Font/cỡ: toàn nhóm dùng chuẩn font duy
nhất toàn ứng dụng 0.85rem system-sans (B.1/B.4) cho danh sách + chi tiết các tab — Danh mục/Sản phẩm áp từ
2026-12-16, F-05…F-08 đổi từ 0.8rem lên 0.85rem ở đợt chuẩn hóa toàn cục cùng ngày.
Riêng **bảng danh sách** của bốn trang cấu hình kế toán (F-05 Hệ thống tài khoản/F-06 Hệ thống tiền tệ/
F-07 Sổ nhật ký/F-08 Hệ thống thuế) áp đúng định dạng bảng của trang Bút toán (2026-12-16): các hằng
`LIST_TEXT_FONT_FAMILY`/`LIST_TEXT_FONT_SIZE` (= giá trị `JOURNAL_TEXT_*` của `ButToanList`) dùng cho ô bảng +
ô nhập/nhãn thanh công cụ, các sx `listTextSx`/`listTooltipSlotProps`/`listDialogSx` gắn cho Alert/Tooltip/dialog
xoá của trang danh sách như `journalTextSx`/`journalTooltipSlotProps`/`journalDialogSx` ở Bút toán, và ô Trạng
thái đặt `whiteSpace: 'nowrap'` như cột Trạng thái của Bút toán; các giá trị còn lại của bảng (`size='small'`,
màu chữ đậm nhất `#000000`/`#ffffff`, container cuộn + mờ/khoá click khi tải trang mới, hover, con trỏ, STT,
wordmark) giữ nguyên như sườn trên. Độ cao dòng: nút xoá trong dòng của bốn trang này thu gọn bằng
`rowDeleteButtonSx` (khối flex cao đúng 21px = wordmark Trạng thái, icon vẫn 20px) — nút `size='small'` mặc
định cao 30px (đệm dọc 5px + icon 20px) xuất hiện ở **mọi** dòng đội độ cao dòng lên 43px, trong khi dòng
trang Bút toán không có nút (chỉ dòng đã huỷ mới có) cao 34,5px; đã đo trực tiếp trên trình duyệt headless
(ẩn nút trong DOM thì dòng của cả bốn trang xuống đúng 34,5px, sau thu gọn đo lại cả năm trang đều 34,5px).
Dòng bút toán đã huỷ ở trang Bút toán vẫn giữ nút mặc định 30px như cũ. Phạm vi chỉ các file danh sách
(`*List.tsx`); trang chi tiết của bốn chức năng giữ nguyên.
Cột Trạng thái trên các trang danh mục trong nhóm này có cột Trạng thái (Tài khoản/Tiền tệ/Sổ nhật ký/Thuế/Sản phẩm)
dùng wordmark dùng chung `ListStatusWordmark` (cùng định dạng Bút toán B.4) hiện nguyên văn boolean `active` API
trả (`true`/`false`), không map nhãn Đang dùng/Đã lưu trữ như Chip trước đây; chip trạng thái ở chi tiết giữ nguyên.

```mermaid
sequenceDiagram
    participant FE as FE (trang danh mục)
    participant BE as BE /api/config/{model}
    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)
    BE-->>FE: {items,total}
    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown
    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)
    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

#### B.5 F-05 — Hệ thống tài khoản

**1. Tổng quan.** Chart of accounts (`account_account`): xem/tìm tài khoản, tạo/sửa mã/tên/loại/
đối soát/trạng thái. **2. Điểm vào:** Kế toán → Hệ thống tài khoản; `/accounting/taikhoan`, `/[id]`, `/create`.
**3. Giao diện:** sườn chung; cột STT/Mã/Tên/Loại/Đối soát/Trạng thái; form một khối (không tab):
Mã + Tên bắt buộc, Loại (select đủ 20 loại Odoo 20 + legacy), Đối soát, Đang sử dụng, Hoãn (deferred).
**4. Thao tác:** sườn chung; sửa tài khoản đang dùng (vd `asset_non_current`) phải lưu được (trước
đây bị 400 vì danh sách loại hợp lệ thiếu — BE đã mở rộng).
**5. Nghiệp vụ:** FE echo `company_id`/`is_deferred` khi lưu; BE validate `accountType` theo
selection Odoo 20 + legacy; mã là khoá nghiệp vụ FE nhắc trùng là lỗi BE.
**7. API:** `GET /api/config/accounts?q=&active=&limit=20&offset=`, `GET /{id}`, `POST`, `PUT`,
`POST /{id}/archive`.
**8. File:** `TaiKhoanList.tsx`, `TaiKhoanDetail.tsx`, `accountTypes.ts` (nhãn loại dùng chung).
**9. Kiểm chứng:** tạo tài khoản tạm (mã ZZZ không dùng thật) → sửa → archive.
**10. Giới hạn:** không có cây thư mục tài khoản (danh sách phẳng như Odoo list view mặc định).

#### B.6 F-06 — Hệ thống tiền tệ

**1. Tổng quan.** Danh mục tiền tệ (`res.currency`): mã ISO/ký hiệu/tên/làm tròn. Bản ghi thật
hiện có chủ yếu VND/USD. **2. Điểm vào:** Kế toán → Hệ thống tiền tệ; `/accounting/tiente`.
**3. Giao diện:** sườn chung; cột STT/Mã ISO/Ký hiệu/Tên đầy đủ/Làm tròn/Số thập phân/Trạng thái;
form một khối: Mã ISO (≤3 ký tự, bắt buộc, trùng → BE lỗi), Ký hiệu (bắt buộc), Tên đầy đủ,
Làm tròn (>0; trống = 0.01), đơn vị/cents, mã ISO số, vị trí ký hiệu; **Số thập phân chỉ đọc**.
**5. Nghiệp vụ:** số thập phân do BE tự tính từ rounding — FE **không gửi** `decimalPlaces`
(gửi lệch trị sẽ bị BE từ chối); echo các field không có trên form.
**7. API:** `/api/config/currencies` CRUD + archive như sườn chung.
**9. Kiểm chứng:** tạo tiền tệ tạm ZZZ → sửa rounding 0.05 → BE tính lại `decimal_places=2` →
archive. **10. Giới hạn:** tỉ giá theo ngày nằm ở màn hình cấu hình khác của ERP, không nằm ở đây.

#### B.7 F-07 — Sổ nhật ký

**1. Tổng quan.** Danh mục sổ nhật ký (`account.journal`) dùng cho bút toán/thanh toán.
**2. Điểm vào:** Kế toán → Sổ nhật ký; `/accounting`.
**3. Giao diện:** sườn chung; cột STT/Mã/Tên/Loại/Tài khoản mặc định/Trạng thái; form: Tên + Mã
bắt buộc (mã không trùng), Loại (sale/purchase/cash/bank/credit/general), Tài khoản mặc định
(select từ danh mục tài khoản — có bổ sung tài khoản mặc định đã lưu trữ nếu thiếu trong options),
dãy số hoàn tiền/thanh toán, Đang sử dụng.
**5. Nghiệp vụ:** type `credit` (thẻ tín dụng) hợp lệ theo Odoo 20 (BE đã bổ sung); tài khoản treo
(suspense) không có trong DTO BE nên không sửa được từ form này (ghi chú ngay trên form nếu cần);
echo `company_id` và `invoice_reference_*` khi lưu.
**7. API:** `/api/config/journals` CRUD + archive; `GET /api/config/accounts?limit=500` cho ô mặc định.
**9. Kiểm chứng:** tạo sổ tạm ZZT đủ vòng tạo/sửa/archive. **10. Giới hạn:** như mục 5.

#### B.8 F-08 — Hệ thống thuế

**1. Tổng quan.** Danh mục thuế (`account.tax`): phân loại/giá trị/áp dụng/nhóm thuế/quốc gia/
tài khoản thuế. **2. Điểm vào:** Kế toán → Hệ thống thuế; `/accounting/thue`.
**3. Giao diện:** sườn chung; cột STT/Tên/Mô tả/Loại/Giá trị (% với percent/division, group để
trống)/Áp dụng/Nhóm thuế/Trạng thái; form: Tên bắt buộc, Loại (percent/fixed/division/group),
Giá trị, Áp dụng cho (sale/purchase/none), Nhóm thuế + Quốc gia (select từ endpoint mới),
Tài khoản thuế + Tài khoản chuyển tiếp cơ sở tiền mặt (select từ danh mục tài khoản), Số thứ tự,
Giá đã gồm thuế, Thời điểm phát sinh, Đang sử dụng.
**5. Nghiệp vụ:** thuế `group` được BE chấp nhận (trước đây PUT bị 400); khi lưu chỉ gửi
`taxAccountId` thì BE mới thay repartition lines — FE không gửi thì giữ nguyên phân bổ cũ;
mô tả và thuế con của thuế nhóm không có trong DTO nên không sửa được trên form (form có ghi chú
riêng cho thuế group), giá trị giữ nguyên ở DB khi sửa.
**7. API:** `/api/config/taxes` CRUD + archive; `GET /api/config/tax-groups`, `/countries`,
`/accounts` cho select.
**9. Kiểm chứng:** tạo thuế tạm đủ vòng tạo/sửa/archive; dữ liệu thật ~31 thuế đang dùng.
**10. Giới hạn:** repartition/tag nâng cao chưa có giao diện sửa riêng.

#### B.9 F-09 — Danh mục sản phẩm

**1. Tổng quan.** Danh mục (`product.category`): cây danh mục + cấu hình kế toán/định giá theo
danh mục. **Không có lưu trữ** vì bảng không có cột `active`. **2. Điểm vào:** Kho → Danh mục;
`/demo/danhmuc`. **3. Giao diện:** sườn danh sách bỏ công tắc lưu trữ; chi tiết **2 tab**
(Thông tin chung: Tên ô rộng `sm=6 md=8` + Danh mục cha; Kế toán: 6 ô tài khoản doanh thu/
chi phí/định giá tồn kho/sổ nhật ký kho/phương pháp giá vốn/định giá, đều `sm=6 md=4`), hàng tab
dùng bundle chuẩn. **4. Thao tác:** sườn chung; danh mục cha không được chọn chính nó; bấm dòng → chi tiết.
**5. Nghiệp vụ:** form một state chung cho cả 2 tab, nút Lưu ở header lưu đồng thời;
các field ngoài form (biến động tồn kho, tài khoản trung gian, company, packaging…) gửi lại nguyên
từ bản ghi gốc. Font/cỡ trang này **0.85rem** (danh sách: ô bảng + ô nhập/nhãn; chi tiết: mọi field hai tab
ăn theo quy tắc của Card) từ 2026-12-16. **7. API:** `/api/config/product-categories` GET/POST/PUT (+ `accounts`, `journals`
cho select). **9. Kiểm chứng:** đọc kỹ SQL insert/update của BE (không test ghi thật vì không có
đường xoá/lưu trữ để dọn bản tạm). **10. Giới hạn:** chưa có xoá danh mục ở FE lẫn BE.

#### B.10 F-10 — Sản phẩm

**1. Tổng quan.** Sản phẩm/vật tư (`product.product` trên `product.template`): thông tin chung
(giá, thuế, chi phí), tồn kho, kế toán. Đây là trang mẫu cho định dạng header/tab/lưới của toàn
dự án. **2. Điểm vào:** Kho → Sản phẩm; `/demo/sanpham`, `/[id]`, `/create`.
**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại][Tạo][tìm][Đã lưu trữ]; bảng STT/Tên/Mã/Loại/Danh mục/Giá bán/Giá vốn/Trạng thái
Chi tiết 3 tab (bundle chuẩn):
  Thông tin chung: Tên (md=8)+Mã vạch | Mã nội bộ/Loại/Danh mục | Đơn vị/Giá bán/Thuế bán |
                    Giá vốn/Thuế mua/cụm công tắc bán-mua | chuỗi thuế hiện tại | Số lượng hiện có (chỉ đọc, chế độ sửa)
  Tồn kho: Theo dõi tồn kho + Định giá theo lô | 4 ô số lượng chỉ đọc (hiện có/dự kiến/sắp nhập/sắp xuất)
  Kế toán: Tài khoản doanh thu/chi phí
Đầu: [← 32px] Tên sản phẩm (chỉ tên, không tiền tố) [chip trạng thái] .... [💾 36px]
```

**4. Thao tác.** Sườn chung; ở tab Thông tin chung chọn thuế bán/mua (nhiều lựa chọn) — chỉ khi đã
đọc được danh sách thuế hiện tại FE mới gửi kèm khi lưu (tránh xoá nhầm thuế cũ khi trang mở trước
lúc BE có endpoint thuế; FE tự thử đọc lại mỗi 5 giây tới khi thành công). Xoá ở danh sách = archive
cả variant lẫn template.
**5. Nghiệp vụ.**
- FE: title chỉ còn tên sản phẩm (fallback “Chi tiết sản phẩm” khi chưa tải); echo `company_id`,
  `avg_cost` khi lưu (avg_cost trống sẽ bị BE ghi thành giá vốn); chỉ gửi `customerTaxIds`/
  `supplierTaxIds` khi `taxesLoaded`.
- BE: đọc sản phẩm phủ field template lên variant (ngữ nghĩa related Odoo — form sửa trên template)
  và tính lại tồn kho từ `stock_quant`/`stock_move` (field tính của Odoo; cột `qty_*` vật chất hoá
  trong DB clone đóng băng ở 0). Ghi thuế: null/vắng = giữ nguyên, `[]` = xoá hết, validate id tồn tại
  trước khi ghi vào `product_taxes_rel`/`product_supplier_taxes_rel` theo template.
- Font/cỡ trang này **0.85rem** system-sans (danh sách: ô bảng + ô nhập/nhãn thanh công cụ; chi tiết: mọi
  field trong cả ba tab Thông tin chung/Tồn kho/Kế toán ăn theo quy tắc ô nhập của Card) từ 2026-12-16, cùng
  đợt với Nhân viên/Bút toán/Danh mục; header (tiêu đề/tab bar/nút bấm) giữ nguyên.
- **Panel lịch sử bên phải (từ 2026-12-16):** cả danh sách và chi tiết/tạo đều có right panel "Lịch sử trên
  trang" (`ProductHistoryPanel`) hiển thị hoạt động của người dùng trong phiên hiện tại (mở danh sách, tìm kiếm,
  lọc đã lưu trữ, mở/xem sản phẩm, lưu trữ sản phẩm, mở form tạo, tạo/lưu thành công, lưu thất bại, chuyển tab)
  — nguồn client-side `sessionStorage` (tối đa 100 sự kiện, khử trùng lặp trong 3 giây), không gọi API BE. Panel
  chia layout chính thành hai phần trong cùng một hàng flex: trái là nội dung trang (Card flexGrow), phải là panel lịch sử (độ rộng cố định theo state, kẹp 240–640px), hai phần luôn cộng lại bằng 100% bề ngang — phần này rộng thêm thì phần kia hẹp lại; mở rộng/thu hẹp bằng cách kéo đường viền dọc chung — kéo sang trái panel rộng thêm (nội dung hẹp lại), sang phải panel hẹp lại (nội dung rộng thêm) (240–640px, nhớ độ rộng + trạng thái mở qua
  `localStorage`), đóng hẳn bằng nút X trên header panel và mở lại bằng nút `tabler-layout-sidebar-right` ở
  góc phải trên cùng hàng tiêu đề trang; có nút xóa toàn bộ lịch sử trong panel. Cạnh ngoài của cả hai phần dùng chung một khung (wrapper viền divider bo góc 2px tràn-clip, Card và panel bỏ viền/bo góc/bóng riêng) nên nhìn tổng thể là một khối; đường phân cách duy nhất giữa hai phần là nét đứt dọc, con trỏ hiện dạng kéo ngang (`ew-resize`) khi rê vào. Hàng tiêu đề của trang cũng được kéo lên hài hòa với hàng tiêu đề panel (padding-top của Card giảm
  xuống 12px qua rule `.txu-history-split` — xem A.3).
  (Từ 2026-12-16 trình bày này áp dụng cho **mọi trang chức năng trừ nhóm Báo cáo kế toán** bằng panel dùng chung
  gắn ở tầng layout, nút bật/tắt ở góc phải hàng tiêu đề trang như trang Sản phẩm — xem
  ghi chú ở A.3; mỗi trang chức năng có lịch sử và trạng thái panel riêng, không lẫn nhau; trang Sản phẩm giữ
  panel và các sự kiện chi tiết riêng như mô tả ở đây.)
**7. API.**

| Method + path | Ghi chú FE |
|---|---|
| `GET /api/config/products` / `GET /{id}` | Kèm lớp phủ template + tồn kho tính lại (mục 5) |
| `POST /api/config/products`, `PUT /{id}` | Payload gồm `customerTaxIds`/`supplierTaxIds` **chỉ khi đã đọc được thuế hiện tại** |
| `GET /api/config/products/{id}/taxes` | `{customerTaxIds, supplierTaxIds}` theo template; FE retry mỗi 5s tới khi đọc được |
| `POST /api/config/products/{id}/archive` | Xoá mềm cả template (đường xoá FE đang dùng) |
| `DELETE /api/config/products/{id}` (BE) | Xoá cứng fail-closed khi còn tham chiếu — **FE hiện chưa dùng** (vẫn archive) |
| `GET /api/config/{product-categories,uoms,accounts}` | Select danh mục/đơn vị/tài khoản |

**8. File:** `SanPhamList.tsx`, `SanPhamDetail.tsx`, `productTypes.ts`, `productHistory.ts` + `ProductHistoryPanel.tsx` (panel lịch sử bên phải dùng chung).
**9. Kiểm chứng:** vòng đời bản tạm tạo→đọc→sửa→archive; thuế Laptop/RAM trả [30]/[5] sau restart
BE; tồn kho kỳ vọng Laptop 5 / RAM 0 theo `stock_quant` nội bộ (cần restart BE bản lớp phủ).
**10. Giới hạn:** field ngoài DTO BE (đơn vị mua, chính sách hoá đơn, mô tả bán/mua) không đưa vào
form; quy đổi đơn vị tồn kho chưa làm (giả định theo đơn vị sản phẩm).

---

### B.11 F-11 — Bảng cân đối kế toán

**1. Tổng quan.** Báo cáo cân đối kế toán dạng bảng + Print A4, **trang gốc tham chiếu** cho mọi
báo cáo (sườn khung mục 4, chuẩn hiển thị mục 5 của `PROJECT_MEMORY.md`). **2. Điểm vào:**
Báo cáo kế toán → Bảng cân đối; `/demo/baocaocandoi`.
**3. Giao diện.** Hàng tiêu đề 3 vùng (tiêu đề trái — điều khiển giữa: ngày tính, ẩn dòng 0,
so sánh kỳ trước… — nút In phải); bảng cây tài khoản 0.85rem Odoo (tăng một bậc từ mức 0.8rem gốc của txu1
theo yêu cầu người dùng 2026-12-16, áp cả dạng bảng lẫn tờ Print), màu chữ đậm nhất, hover chuẩn;
dòng cấp 0 đậm + nền nhạt (có hàng cách 22px khi không phải dòng đầu); dạng Print: tờ preview rộng
230mm (giảm từ 250mm theo yêu cầu 2026-12-16), lề trong trên/dưới 40px trái/phải 35px, nét chấm mờ giữa
các dòng, `@media print` ép về
100% bề ngang A4 khi in thật.
**4. Thao tác.** Chọn ngày tính → tải báo cáo; mở/thu gọn nhóm (icon xổ 1rem, dòng con thụt 72px);
bật ẩn dòng 0; bật so sánh kỳ trước (tải thêm báo cáo tại ngày lùi 1 năm, ghép theo id dòng);
bấm dòng tài khoản mã số ≥3 chữ số → drill-down chi tiết bút toán; chuyển dạng Print để xem/in.
**5. Nghiệp vụ.** `reportId` luôn **resolve động** (không hardcode — thay đổi sau mỗi import DB):
bản quốc tế theo handler `account.balance.sheet.report.handler`; bản VN cùng tên là con của root
nên resolve theo tên kèm `rootReportId` vừa resolve được. Drill-down chỉ với mã tài khoản số
≥3 ký tự. Số liệu báo cáo đối chiếu số học trực tiếp với API (không suy diễn).
**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (BaoCaoCanDoi)
    participant BE as BE
    FE->>BE: GET /acc/report/resolve?name=&rootReportId=
    FE->>BE: GET/POST /acc/report?reportId=&asOfDate=
    BE-->>FE: mảng cây trần (không envelope)
    FE->>FE: render cây + (tuỳ chọn) tải kỳ trước để so sánh theo id dòng
    FE->>BE: GET /acc/reports/drill-down?reportId=&accountCodePrefix=&dateFrom=&dateTo=
```

**7. API.** `GET /acc/report/resolve` (động), `GET/POST /acc/report` (mảng cây trần; alias
`/acc/balance-sheet`), `GET /acc/reports/drill-down`. FE phân biệt envelope theo endpoint
(báo cáo trả mảng trần — không bọc `success`).
**8. File.** `BaoCaoCanDoi.tsx` (mẫu sườn Card/báo cáo), `globals.css` (`@page`, `.balance-sheet-print-area`).
**9. Kiểm chứng:** đối chiếu tổng từng dòng với API; mở rộng/thu gọn + drill-down đúng tập bút toán.
**10. Giới hạn:** hàm lấy dòng phía Odoo là private không gọi RPC được — trình bày suy từ ngữ nghĩa
dữ liệu ERP + arch/list-view Odoo + đối chiếu số học.

### B.12 F-12 — Bảng cân đối thử

**1. Tổng quan.** Trial balance: FE tự nhóm các dòng phẳng của BE theo tiền tố mã tài khoản thành
cây mở/thu gọn. **2. Điểm vào:** Báo cáo kế toán → Bảng cân đối thử; `/demo/bangcandoithu`.
**3. Giao diện.** Sườn báo cáo chung; cỡ chữ ô bảng (gồm cả `Typography` mã/tên tài khoản bọc trong ô và tờ
Print) **0.85rem** system-sans (tăng một bậc từ chuẩn báo cáo 0.8rem theo yêu cầu 2026-12-16, cùng đợt bốn báo
cáo); chip cân bằng (tổng Nợ = tổng Có) tính từ số liệu API;
một cột số dư cuối kỳ **có dấu** duy nhất; hai cột SDĐK tự co còn 4% khi toàn bộ = 0.
**4. Thao tác.** Chọn khoảng ngày → tải; mở/thu gọn nhóm (cha thu gọn hiện tổng nhóm ngay trên
hàng cha; mở ra thì hàng cha để trống tổng và có dòng “Tổng” riêng dưới các con); số dư cuối kỳ
âm hiển thị đỏ đậm.
**5. Nghiệp vụ.** Nhóm theo tiền tố mã tài khoản ở FE (BE trả phẳng); cân bằng kiểm chứng cả hai vế.
**7. API.** `GET /acc/trial-balance?dateFrom=&dateTo=` (mảng trần).
**8. File.** `BangCanDoiThu.tsx`. **9. Kiểm chứng:** chip cân bằng xanh khi Nợ=Có; đối chiếu tổng nhóm với API.
**10. Giới hạn:** cây nhóm theo tiền tố cố định, không đổi được cấp nhóm như Odoo nâng cao.

### B.13 F-13 — Sổ cái chung

**1. Tổng quan.** General ledger: BE nhóm sẵn theo tài khoản, FE mở/thu gọn và tách số dư chạy
thành cột Nợ/Có theo dấu. **2. Điểm vào:** Báo cáo kế toán → Sổ cái; `/demo/socai`.
**3. Giao diện.** Sườn báo cáo chung (tờ Print rộng 310mm); cỡ chữ ô bảng (gồm cả `Typography` mã/tên tài
khoản trong ô) và tờ Print **0.85rem** system-sans (tăng một bậc từ chuẩn báo cáo 0.8rem theo yêu cầu
2026-12-16, cùng đợt bốn báo cáo); hàng cha thu gọn hiện tổng, mở ra để
trống; dòng con thụt 72px; dòng “Tổng sổ cái chung” ở chân bảng (không có dòng tổng theo tài khoản).
**4. Thao tác.** Chọn khoảng ngày → tải; mở/thu từng tài khoản.
**5. Nghiệp vụ.** Chỉ gồm bút toán **đã ghi sổ** nên thưa hơn trial-balance — khác biệt đã đối chiếu.
**7. API.** `GET /acc/general-ledger?dateFrom=&dateTo=` (mảng trần theo tài khoản).
**8. File.** `SoCai.tsx`. **9. Kiểm chứng:** tổng chân bảng khớp API; số dư chạy đúng từng dòng con.
**10. Giới hạn:** chưa drill từ sổ cái xuống chứng từ gốc.

### B.14 F-14 — Kết quả kinh doanh (B02)

**1. Tổng quan.** Báo cáo kết quả hoạt động kinh doanh VN mẫu B02, dựng bằng cách copy trang
Bảng cân đối (F-11) và chỉ đổi cách resolve + cây dữ liệu. **2. Điểm vào:** Báo cáo kế toán →
Kết quả kinh doanh; `/demo/ketquakinhdoanh`.
**3–4. Giao diện/thao tác:** dùng chung toàn bộ sườn F-11 (khung, Print A4, mở/thu gọn, hover, cỡ chữ ô
bảng/tờ Print 0.85rem).
**5. Nghiệp vụ.** Resolve theo tên duy nhất `Báo cáo kết quả hoạt động kinh doanh` (≈35 tại thời
điểm ghi — luôn tra động). Cây B02: 13 dòng gốc/19 nút. Drill-down chỉ với mã tài khoản số
≥3 ký tự — mã số biểu mẫu 01–60 không bao giờ drill.
**7. API.** Như F-11 (`resolve` theo tên duy nhất).
**8. File.** `KetQuaKinhDoanh.tsx`. **9. Kiểm chứng:** đối chiếu số học từng chỉ tiêu với API như F-11.
**10. Giới hạn:** dùng chung giới hạn của F-11.

---

### B.15 F-16 — Đối soát

**1. Tổng quan.** Màn hình đối soát tay: liệt kê các dòng phải thu/phải trả còn mở trên chứng từ đã ghi sổ và
cho người dùng chủ động chọn hai dòng đối ứng (một Nợ, một Có cùng tài khoản công nợ + đối tác, khác chứng
từ) để tạo đối soát — đúng bản chất thao tác `reconcile()` chủ động của Odoo (đối soát chỉ sinh từ hành động
này, luồng thanh toán và đối soát sao kê; hệ thống không bao giờ tự đối soát khi ghi sổ/sửa bút toán). Tiền đề:
BE Runtime có hai endpoint đối soát mới trong `PaymentController`/`ReconciliationService` (cần restart JVM).

**2. Điều hướng & điểm vào.** Menu Kế toán → Đối soát. URL `/accounting/reconcile`. Route file chỉ render trực tiếp
view (con trực tiếp của `<main>`, khung trang chuẩn như các trang danh sách).

**3. Giao diện.**

```
Header: Đối soát
Toolbar: [Tải lại 32px] [ô tìm kiếm....] [Đối soát]
Dòng trạng thái chọn cặp: hướng dẫn / lý do không hợp lệ / số đối soát dự kiến
Bảng (vùng cuộn dọc): ☐ | Ngày | Chứng từ | Đối tác | Tài khoản | Nợ | Có | Còn nợ | Đáo hạn
Dialog xác nhận đối soát (số tiền + hai chứng từ)
```

Trạng thái: tải đầu hiện spinner bảng; lỗi tải/đối soát hiện Alert đỏ (theo sườn trang danh sách), thành công
hiện Alert xanh kèm số tiền và hai chứng từ. Nút Đối soát chỉ bật khi cặp hợp lệ.

**4. Cách thao tác.** Gõ ô tìm kiếm (debounce 400ms) → lọc theo số chứng từ/đối tác/mã tài khoản phía BE;
tích hai dòng còn mở → dòng trạng thái báo hợp lệ/không hợp lệ kèm lý do và số đối soát dự kiến
(= min hai phần còn nợ) → bấm Đối soát → xác nhận ở dialog → danh sách tải lại, hai dòng đã đối soát biến mất
hoặc giảm còn nợ. Tải tối đa 200 dòng/lần (dòng tổng báo rõ khi bị cắt — thu hẹp bằng tìm kiếm).

**5. Nghiệp vụ & quy tắc.**
- FE chỉ kiểm tra mở đầu cho UX (đúng 2 dòng, một Nợ/một Có, cùng tài khoản công nợ, cùng đối tác, khác chứng
  từ); mọi kiểm tra đều được BE kiểm lại trước khi tạo partial (cùng điều kiện + cả hai dòng thuộc chứng từ đã
  ghi sổ). Số tiền đối soát luôn do BE tính = min(residual hai phía) — FE chỉ preview cùng công thức.
- BE: residual hiển thị suy từ balance − partial đã tồn tại (không tin cột lưu); đối soát tạo partial mới,
  đóng kín cả hai phía thì gắn cùng nhóm full reconcile, rồi đồng bộ trạng thái thanh toán cho cả hai chứng
  từ. Hai dòng cùng một chứng từ bị từ chối ở bước này (Odoo cho reconcile trong cùng bút toán — giới hạn mục 10).
- Khác biệt có chủ đích so với `/odoo/reconcile` (kanban đối soát sao kê của enterprise): màn hình này là
  đối soát tay theo dòng còn mở (core `reconcile()` của Odoo), không gồm import sao kê/gợi ý khớp tự động của
  kanban sao kê; các luồng sao kê hiện có của BE giữ nguyên endpoint riêng.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (DoiSoat)
    participant BE as BE ReconciliationService
    FE->>BE: GET /api/payments/reconcile/open-items?q=&limit=200&offset=0
    BE-->>FE: PageResponse items (dòng còn mở + residual suy từ partial)
    U->>FE: tích 2 dòng đối ứng → Đối soát → xác nhận
    FE->>BE: POST /api/payments/reconcile/lines {debitLineId, creditLineId}
    BE->>BE: validate + tạo partial = min(residual) (+ full nếu đóng kín) + đồng bộ trạng thái 2 chứng từ
    BE-->>FE: 200 → tải lại danh sách
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/payments/reconcile/open-items` | `accountId, partnerId, q, offset, limit≤200` | Envelope `{data: PageResponse}`; items là dòng còn mở kèm residual suy từ partial |
| `POST /api/payments/reconcile/lines` | `{debitLineId, creditLineId}` | Tạo đối soát tay; lỗi BE (khác tài khoản/đối tác, cùng chứng từ, hết còn nợ…) hiện nguyên thông điệp |

**8. Thành phần & file chính.** `DoiSoat.tsx`; menu Kế toán ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`
(khoá dictionary `txuDoiSoat`); route `accounting/reconcile/page.tsx`.

**9. Kiểm chứng nhanh.** Sau restart BE: mở INV/2026/00002 (còn mở 2.640.000) và PBNK1/2026/00003 (còn mở
26.400.001) cùng hiện trong bảng → tích đúng hai dòng đó → preview hiện 2.640.000 → Đối soát → xác nhận →
INV/2026/00002 về “Đã thanh toán”, dòng PBNK1 còn mở 23.760.001. Chọn hai dòng khác đối tác phải bị chặn kèm
lý do; tích 1 dòng nút Đối soát vẫn khoá.

**10. Giới hạn.** Tải tối đa 200 dòng còn mở/lần (phân trang trong bộ nhớ phía BE); chưa đối soát hai dòng
trong cùng một chứng từ; chưa có gợi ý khớp tự động hay luồng sao kê trên màn hình này (dùng các endpoint
sao kê hiện có); thuế cơ sở tiền mặt của đối soát tay qua màn hình này chưa phát sinh (đường thanh toán giữ
nguyên qua endpoint đăng ký thanh toán).

---

### B.16 F-17 — Yêu cầu báo giá (Mua hàng)

**1. Tổng quan.** Quản lý yêu cầu báo giá/đơn mua (`purchase.order` của Odoo): danh sách phân trang server
có lọc; form chi tiết 2 tab với bảng dòng sửa tại chỗ khi nháp/đã gửi và tính lại thuế/tổng ở BE; vòng đời
**RFQ (nháp) → Đã gửi → (Cần phê duyệt) → Đơn mua hàng → Đã hủy/Đặt lại nháp** mirror nút bấm form Odoo txu1.
Tạo hoá đơn mua (vendor bill) từ đơn đã xác nhận qua nút trên form. Tiền đề: BE có bộ endpoint
`/acc/purchase-orders` (search/detail/create/update/send/request-approval/approve/confirm/cancel/draft/delete/
create-bill) — các endpoint sửa/huỷ/đặt-lại/xoá + DTO dòng bổ sung ở đợt này (cần restart JVM mới có hiệu lực).

**2. Điều hướng & điểm vào.** Menu Mua hàng → Yêu cầu báo giá (nhóm menu gốc mới cạnh Nhân sự/Kế toán/Kho).
URL `/demo/yeucaubaogia`, `/demo/yeucaubaogia/[id]`, `/demo/yeucaubaogia/create` (dùng chung view chi tiết).

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Trạng thái▾][từ ngày–đến ngày]
           bảng: STT | Số chứng từ | Ngày đặt hàng | Nhà cung cấp | Tổng tiền | Trạng thái (wordmark 1 khối) | thao tác (xoá chỉ dòng đã hủy)
Chi tiết:  [← 32px] Số RFQ .......... cột phải canh phải: wordmark 5 đoạn trên (RFQ→Đã gửi→Cần phê duyệt→Đã xác nhận→Đã hủy), hàng nút hành động dưới
           tabs: Sản phẩm | Thông tin khác
           - Sản phẩm: lưới header (Nhà cung cấp*, Ngày đặt hàng, Tiền tệ chỉ đọc) + bảng dòng sửa tại chỗ
             (Sản phẩm | Ngày giao dự kiến | Số lượng | Đơn vị | Đã nhận | Đã lập hoá đơn | Đơn giá | Thuế | Thành tiền | xoá dòng)
             + nút Thêm dòng + khối tổng cộng góc phải (Trước thuế/Thuế/Tổng cộng)
           - Thông tin khác: Ngày phê duyệt | Trạng thái hoá đơn | Trạng thái nhận hàng (chỉ đọc)
           - Chứng từ liên quan (chỉ khi xem đơn đã lưu): bảng Hoá đơn mua hàng (bấm dòng mở trang Bút toán)
             + bảng Phiếu nhập kho (bấm dòng mở chi tiết phiếu kho đúng loại — B.18/B.19)
           - Dòng lỗi/lưu + thông báo thành công ngay dưới header
           - Dialog xác nhận Hủy/Xóa
```

Nút theo trạng thái (icon 36px viền divider + tooltip): Lưu (đĩa mềm, chỉ khi sửa được = tạo mới/nháp/đã gửi);
Gửi RFQ (`tabler-send`, nháp); Yêu cầu phê duyệt (`tabler-clock`, nháp/đã gửi); Phê duyệt (`tabler-user-check`,
cần phê duyệt); Xác nhận đơn hàng (`tabler-check`, nháp/đã gửi); Tạo hoá đơn mua (`tabler-file-invoice`, đã xác
nhận và còn chờ hoá đơn — mở thẳng chứng từ ở trang Bút toán); Hủy (`tabler-ban`, dialog xác nhận);
Đặt lại nháp (`tabler-arrow-back-up`, chỉ đã hủy); Xóa (`tabler-trash`, dialog, chỉ đã hủy). Trạng thái lạ
không khớp wordmark hiện chip dự phòng 28px.

**4. Cách thao tác.** Danh sách: tìm theo số/nhà cung cấp, lọc trạng thái/khoảng ngày đặt, đổi trang; bấm dòng
→ chi tiết; bấm thùng rác (chỉ dòng đã hủy) → xác nhận xoá. Tạo mới: nhập nhà cung cấp + dòng (sản phẩm, ngày
giao dự kiến, số lượng, đơn giá tùy chọn — trống thì BE lấy giá NCC/giá chuẩn, thuế mua) → Lưu → chuyển sang
chi tiết bản nháp vừa tạo. Chi tiết nháp/đã gửi: sửa header/dòng tại chỗ → Lưu (BE tính lại thuế qua fiscal
position + tổng). Đã gửi: Gửi lại/Xác nhận/Yêu cầu phê duyệt; Cần phê duyệt: Phê duyệt (tạo phiếu nhập chờ ở
kho như Odoo); Đã xác nhận: Tạo hoá đơn mua khi còn chờ hoá đơn. Đã hủy: Đặt lại nháp hoặc Xóa hẳn.

**5. Nghiệp vụ & quy tắc.**
- FE validate trước khi gửi: bắt buộc nhà cung cấp, tối thiểu 1 dòng sản phẩm, mỗi dòng chọn sản phẩm và số
  lượng > 0. Đơn giá trống được phép (BE resolve giá NCC → giá chuẩn, tuyệt đối không dùng giá bán); thuế chỉ
  chấp nhận thuế mua (`type_tax_use=purchase` — FE lọc sẵn, BE kiểm lại). Mọi lỗi BE hiện nguyên văn ở dòng lỗi
  đỏ dưới header; không tự suy tổng — số trước thuế khi sửa là dự kiến (SL×ĐG), thuế/tổng BE tính khi lưu.
- BE: `update` chỉ `draft`/`sent` (dòng dựng lại giữ trạng thái đơn); `cancel` chỉ từ
  draft/sent/to approve/purchase; `draft` (đưa-về-nháp) chỉ từ cancel; `delete` chỉ đã hủy, dọn quan hệ thuế
  từng dòng trước, đơn còn phiếu nhập kho bị chặn xóa. Thuế từng dòng map qua fiscal position của nhà cung cấp
  cả khi tạo lẫn sửa (giống create). Tạo hoá đơn mua chỉ từ đơn đã xác nhận (BE bill theo phần đã nhận chưa bill).
- Wordmark 5 đoạn mirror vòng đời Odoo (`done` cũ của BE gộp vào đoạn Đã xác nhận); cột Trạng thái danh sách dùng
  wordmark dùng chung `ListStatusWordmark` (1 khối bo góc 3px cao 21px ôm sát text — cùng định dạng danh sách
  Bút toán) hiện giá trị `state` API trả đã ép chữ thường, không map nhãn.
- Chứng từ liên quan dạng hoá đơn chính là **chi tiết bút toán** của hai loại INV/BILL (`account.move`
  out_invoice/in_invoice dùng chung trang chi tiết Bút toán `/accounting/entries/{id}`): bấm dòng hoá đơn ở tab
  Chứng từ liên quan mở thẳng trang đó (với INV gồm cả tab Chi tiết hoá đơn + dải băng thanh toán như B.4);
  phiếu nhập kho mới ở mức hiển thị thông tin vì chưa có trang phiếu kho FE.
- Font/cỡ toàn trang **0.85rem** system-sans như các trang đã áp đợt này (ô nhập/nhãn, ô bảng, wordmark danh sách);
  header/wordmark chi tiết/tab bar giữ chuẩn các trang chi tiết khác.
- Khác biệt Odoo có ghi rõ ở mục 10 (trạng thái "Cần phê duyệt" bị khóa toàn form ở trang này trong khi Odoo vẫn
  cho sửa số lượng/giá; các trường chưa có trong entity BE bị lược).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (YeuCauBaoGiaDetail)
    participant BE as BE PurchaseOrderService
    FE->>BE: POST /acc/purchase-orders/create {partnerId,dateOrder,lines[]}
    BE-->>FE: 200 DTO kèm lines[] (tổng đã tính thuế)
    FE->>BE: PUT /acc/purchase-orders/{id} (chỉ draft/sent)
    FE->>BE: POST /acc/purchase-orders/{id}/send|confirm|request-approval|approve
    BE-->>FE: 200 → FE tải lại chi tiết (wordmark chuyển đoạn)
    FE->>BE: POST /acc/purchase-orders/{id}/create-bill
    BE-->>FE: 200 vendor bill → FE mở trang Bút toán của bill vừa tạo
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/purchase-orders/search` | `q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset` | Envelope `{data:PageResponse{items,totalCount}}` cho sườn phân trang server (cache trang/prefetch/STT) |
| `GET /acc/purchase-orders/{id}` | — | DTO header đầy đủ + `lines[]` nạp form + `vendorBills[]`/`receipts[]` cho tab Chứng từ liên quan |
| `POST /acc/purchase-orders/create` | `{partnerId,dateOrder,lines:[{productId,quantity,priceUnit?,taxIds,datePlanned?,analyticDistribution?}]}` | Tạo RFQ nháp → chuyển sang `/[id]` |
| `PUT /acc/purchase-orders/{id}` | Như create | Sửa nháp/đã gửi; BE tính lại thuế/tổng |
| `POST /acc/purchase-orders/{id}/send` · `/confirm` · `/request-approval` · `/approve` · `/cancel` · `/draft` | Không body | Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header |
| `POST /acc/purchase-orders/{id}/create-bill` | `{}` (tùy chọn request bill) | Trả bill → mở `/accounting/entries/{billId}` |
| `DELETE /acc/purchase-orders/{id}` | — | Chỉ đã hủy; xoá xong mất cache + tải lại trang hiện tại |
| `GET /api/config/{partners,products,taxes}` | `limit=500` | Dropdown nhà cung cấp/sản phẩm/thuế (thuế lọc mua hàng) |

**8. Thành phần & file chính.** `YeuCauBaoGiaList.tsx`, `YeuCauBaoGiaDetail.tsx` (wordmark
`PurchaseOrderStatusBar` 5 đoạn, dialog Hủy/Xóa); route `demo/yeucaubaogia/**`; menu Mua hàng ở
`VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá dictionary `txuMuaHang`/`txuYeuCauBaoGia`); dùng chung sườn phân
trang server + `OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện đủ đơn thật (số P…, nhà cung cấp, wordmark đúng trạng
thái); tạo RFQ tạm (1 dòng sản phẩm, số lượng/giá/thuế mua) → Lưu thấy tổng khớp API → Gửi RFQ → Xác nhận
(đơn chuyển Đã xác nhận, wordmark đoạn 4) → Đặt lại không hiện ở trạng thái này → Hủy (dialog) → Đặt lại nháp →
sửa số lượng → Lưu (tổng tính lại) → Hủy → Xóa hẳn → danh sách mất dòng. Sửa đơn đã xác nhận phải bị chặn
(nút Lưu ẩn + BE 400 nếu gọi thẳng).

**10. Giới hạn & khác biệt Odoo.** Trạng thái "Cần phê duyệt" khóa toàn bộ form ở trang này (Odoo vẫn cho sửa
số lượng/đơn giá, chỉ khóa đổi sản phẩm) — khóa an toàn khi chưa có đường sửa từng phần. Chưa có: khóa đơn
(lock), giảm giá trên dòng (`discount` chưa có trong entity BE), tham chiếu nhà cung cấp/ngày giao kỳ vọng cấp
đơn/điều kiện thanh toán/vị trí giao hàng/người mua hàng (chưa map trong entity BE), nhận hàng tại chỗ (đi qua
phiếu nhập kho khi được xây), nút In/Nhận hàng của form Odoo; phiếu nhập ở tab Chứng từ liên quan mới ở mức hiển
thông tin (chưa có trang phiếu kho để bấm vào). Huỷ đơn đã xác nhận không hủy
kèm phiếu nhập đã tạo (đồng nhất `DocumentReversalService.cancelPurchaseOrder` hiện có).

---

### B.17 F-18 — Báo giá (Bán hàng)

**1. Tổng quan.** Quản lý báo giá/đơn bán (`sale.order` của Odoo): danh sách phân trang server có lọc; form chi
tiết 2 tab với bảng dòng sửa tại chỗ khi nháp/đã gửi và tính lại thuế/tổng ở BE (dòng section/note và dòng tùy
chọn giữ nguyên không sửa); vòng đời **Báo giá (nháp) → Đã gửi → Đơn bán hàng → Đã hủy/Đặt lại báo giá** mirror
nút bấm form Odoo txu1. Tạo hoá đơn bán hàng từ đơn đã xác nhận qua nút trên form. Tiền đề: BE có bộ endpoint
`/acc/sale-orders` (search/detail/create/update/send/confirm/cancel/draft/delete/create-invoice) — các endpoint
sửa/huỷ/đặt-lại/xoá + DTO dòng bổ sung ở đợt này (cần restart JVM mới có hiệu lực).

**2. Điều hướng & điểm vào.** Menu Bán hàng → Báo giá (nhóm menu gốc mới cạnh Nhân sự/Kế toán/Mua hàng).
URL `/demo/baogia`, `/demo/baogia/[id]`, `/demo/baogia/create` (dùng chung view chi tiết).

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Trạng thái▾][từ ngày–đến ngày]
           bảng: STT | Số báo giá | Ngày đặt hàng | Khách hàng | Hiệu lực đến | Tổng tiền | Trạng thái (wordmark 1 khối) | thao tác (xoá chỉ dòng nháp/đã hủy)
Chi tiết:  [← 32px] Số báo giá .......... cột phải canh phải: wordmark 4 đoạn trên (Báo giá→Đã gửi→Đơn bán hàng→Đã hủy), hàng nút hành động dưới
           tabs: Chi tiết đơn hàng | Thông tin khác
           - Chi tiết đơn hàng: lưới header (Khách hàng*, Ngày đặt hàng, Hiệu lực đến — ẩn khi đã thành đơn bán, Tiền tệ chỉ đọc)
             + bảng dòng (Sản phẩm | Mô tả | Số lượng | Đơn vị | Đã giao | Đã lập hoá đơn | Đơn giá | Thuế | Thành tiền | xoá dòng;
             dòng section/note hiện 1 hàng chữ, dòng tùy chọn gắn chip "Tùy chọn" không sửa)
             + nút Thêm dòng + khối tổng cộng góc phải (Số tiền trước thuế:/Thuế GTGT:/Tổng cộng)
           - Thông tin khác: công tắc Yêu cầu thanh toán/Yêu cầu chữ ký, Ghi chú (nhiều dòng),
             Trạng thái hoá đơn/Trạng thái giao hàng (chỉ đọc)
           - Chứng từ liên quan (chỉ khi xem báo giá đã lưu): bảng Hoá đơn bán hàng (bấm dòng mở trang Bút toán)
             + bảng Phiếu giao hàng (bấm dòng mở chi tiết phiếu kho đúng loại — B.18/B.19)
           - Dòng lỗi/lưu + thông báo thành công ngay dưới header; dialog xác nhận Hủy/Xóa
```

Nút theo trạng thái (icon 36px viền divider + tooltip): Lưu (chỉ khi sửa được = tạo mới/nháp/đã gửi);
Gửi (`tabler-send`, nháp); Xác nhận (`tabler-check`, nháp/đã gửi); Tạo hoá đơn bán hàng (`tabler-file-invoice`,
đã xác nhận và còn chờ hoá đơn — mở thẳng hoá đơn ở trang Bút toán); Hủy (`tabler-ban`, dialog);
Đặt lại báo giá (`tabler-arrow-back-up`, chỉ đã hủy); Xóa (`tabler-trash`, dialog, chỉ nháp/đã hủy).

**4. Cách thao tác.** Danh sách: tìm theo số/khách hàng, lọc trạng thái/khoảng ngày đặt, đổi trang; bấm dòng →
chi tiết; bấm thùng rác (chỉ báo giá nháp/đã hủy) → xác nhận xoá. Tạo mới: nhập khách hàng + dòng (sản phẩm,
mô tả, số lượng, đơn giá tùy chọn — trống thì BE resolve qua bảng giá/giá niêm yết, thuế bán) → Lưu → chuyển
sang chi tiết của báo giá vừa tạo. Chi tiết nháp/đã gửi: sửa header/dòng + yêu cầu thanh toán/chữ ký/ghi chú →
Lưu (BE tính lại thuế/tổng). Đã gửi: Gửi lại/Xác nhận. Đã xác nhận: Tạo hoá đơn khi còn chờ hoá đơn.
Đã hủy: Đặt lại báo giá hoặc Xóa hẳn.

**5. Nghiệp vụ & quy tắc.**
- FE validate trước khi gửi: bắt buộc khách hàng, tối thiểu 1 dòng sản phẩm thường (không tính section/note/tùy
  chọn), mỗi dòng đó chọn sản phẩm và số lượng > 0. Đơn giá trống được phép (BE resolve bảng giá → giá niêm yết);
  thuế chỉ chấp nhận thuế bán (`type_tax_use=sale` — FE lọc sẵn, BE kiểm lại). Dòng section/note giữ nguyên dạng
  hiển thị khi lưu; dòng tùy chọn không sửa được trên form này (giữ nguyên giá trị đã tải). Mọi lỗi BE hiện
  nguyên văn ở dòng lỗi đỏ dưới header.
- BE: `update` chỉ `draft`/`sent` (không áp template; dòng dựng lại giữ trạng thái đơn, tổng chỉ cộng dòng sản
  phẩm thường như khi tạo); `cancel` chỉ từ draft/sent/sale; `draft` chỉ từ cancel (đặt lại `invoice_status=no`);
  `delete` chỉ nháp/đã hủy (dọn quan hệ hoá đơn/thuế + tách liên kết stock move trước), đơn còn phiếu giao hàng
  bị chặn xóa.
- Wordmark 4 đoạn mirror vòng đời Odoo (`done` cũ của BE gộp vào đoạn Đơn bán hàng); cột Trạng thái danh sách dùng
  wordmark dùng chung `ListStatusWordmark` (1 khối bo góc 3px cao 21px ôm sát text — cùng định dạng danh sách
  Bút toán) hiện giá trị `state` API trả đã ép chữ thường, không map nhãn.
- Chứng từ liên quan dạng hoá đơn chính là **chi tiết bút toán** của hai loại INV/BILL (`account.move`
  out_invoice/in_invoice dùng chung trang chi tiết Bút toán `/accounting/entries/{id}`): bấm dòng hoá đơn ở tab
  Chứng từ liên quan mở thẳng trang đó (với INV gồm cả tab Chi tiết hoá đơn + dải băng thanh toán như B.4);
  phiếu giao hàng/nhập kho liên quan bấm mở chi tiết phiếu kho ở trang đúng loại phiếu (`pickingType` trong DTO:
  outgoing → Giao hàng B.19, incoming → Phiếu nhập kho B.18; chuyển nội bộ chưa có trang nên chỉ hiển thị).
- Font/cỡ toàn trang **0.85rem** system-sans như các trang đã áp đợt này; header/wordmark chi tiết/tab bar giữ
  chuẩn các trang chi tiết khác.
- Khác biệt Odoo có ghi rõ ở mục 10.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (BaoGiaDetail)
    participant BE as BE SaleOrderService
    FE->>BE: POST /acc/sale-orders/create {partnerId,orderDate,validityDate,lines[]}
    BE-->>FE: 200 DTO kèm lines[] (tổng đã tính thuế)
    FE->>BE: PUT /acc/sale-orders/{id} (chỉ draft/sent)
    FE->>BE: POST /acc/sale-orders/{id}/send|confirm
    BE-->>FE: 200 → FE tải lại chi tiết (wordmark chuyển đoạn)
    FE->>BE: POST /acc/sale-orders/{id}/create-invoice
    BE-->>FE: 200 invoice → FE mở trang Bút toán của hoá đơn vừa tạo
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/sale-orders/search` | `q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset` | Envelope `{data:PageResponse{items,totalCount}}` cho sườn phân trang server |
| `GET /acc/sale-orders/{id}` | — | DTO header đầy đủ + `lines[]` nạp form + `customerInvoices[]`/`deliveries[]` cho tab Chứng từ liên quan |
| `POST /acc/sale-orders/create` | `{partnerId,orderDate,validityDate,note,requirePayment,requireSignature,...,lines:[{productId,name?,quantity,priceUnit?,taxIds,displayType?,optional?,sequence?}]}` | Tạo báo giá nháp → chuyển sang `/[id]` |
| `PUT /acc/sale-orders/{id}` | Như create (không áp template) | Sửa nháp/đã gửi; BE tính lại thuế/tổng |
| `POST /acc/sale-orders/{id}/send` · `/confirm` · `/cancel` · `/draft` | Không body | Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header |
| `POST /acc/sale-orders/{id}/create-invoice` | `{}` (tùy chọn request hoá đơn) | Trả invoice → mở `/accounting/entries/{invoiceId}` |
| `DELETE /acc/sale-orders/{id}` | — | Chỉ nháp/đã hủy; xoá xong mất cache + tải lại trang hiện tại |
| `GET /api/config/{partners,products,taxes}` | `limit=500` | Dropdown khách hàng/sản phẩm/thuế (thuế lọc bán hàng) |

**8. Thành phần & file chính.** `BaoGiaList.tsx`, `BaoGiaDetail.tsx` (wordmark `SaleOrderStatusBar` 4 đoạn,
dialog Hủy/Xóa); route `demo/baogia/**`; menu Bán hàng ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá
dictionary `txuBanHang`/`txuBaoGia`); dùng chung sườn phân trang server + `OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện đủ đơn thật (số S…, khách hàng, wordmark đúng trạng
thái); tạo báo giá tạm (1 dòng sản phẩm + thuế bán) → Lưu thấy tổng khớp API → Gửi → Xác nhận (wordmark đoạn
Đơn bán hàng) → Tạo hoá đơn mở ra trang Bút toán thấy hoá đơn nháp đúng tổng → về lại báo giá: Hủy → Đặt lại
báo giá → sửa số lượng → Lưu (tổng tính lại) → Hủy → Xóa hẳn → danh sách mất dòng.

**10. Giới hạn & khác biệt Odoo.** Chưa có trên form này: chọn bảng giá (BE chỉ resolve giá theo pricelistId
khi tạo/sửa qua API, chưa lưu pricelist lên đơn — form không hiện ô bảng giá), đội bán hàng (BE chưa có catalog
`crm_team`; `teamId` đã tải được gửi lại nguyên vẹn khi lưu để không mất dữ liệu), người bán hàng/điều kiện
thanh toán/tham chiếu khách hàng/trạng thái upsell (chưa map trong entity BE), giảm giá trên dòng, thời gian
giao khách hứa (`customerLead` chưa giữ qua đường sửa — dựng lại dòng đặt về mặc định của BE), giao hàng/ký
tên trực tuyến của Odoo. Huỷ đơn đã xác nhận không hủy kèm phiếu giao đã tạo (đồng nhất `DocumentReversalService`
hiện có). Sửa dòng hoá đơn liên quan vẫn thuộc F-15.

### B.18 F-19 — Phiếu nhập kho (Kho)

**1. Tổng quan.** Xử lý phiếu nhập kho (`stock.picking` loại `incoming` của Odoo, số WH/IN/…): danh sách phân
trang server lọc `pickingType=incoming`; form chi tiết 2 tab với bảng dòng sửa **số lượng thực hiện** (+ lot/serial
cho sản phẩm có theo dõi) khi phiếu còn mở, nút **Xác nhận phiếu** (ghi tồn kho + tăng đã nhận trên đơn mua, tạo
backorder khi nhận một phần), **Hủy phiếu** (chưa hoàn thành), **Trả hàng** (tạo phiếu giao trả ngược từ phiếu đã
hoàn thành). Phiếu chỉ sinh tự động khi xác nhận đơn mua (F-17) nên không có tạo mới/sửa header. Hai trang F-19/F-20
dùng chung sườn tham số hoá theo loại phiếu (`src/views/demo/phieukho/`).

**2. Điều hướng & điểm vào.** Menu Kho → Phiếu nhập kho (cạnh Danh mục/Sản phẩm). URL `/demo/receipts`,
`/demo/receipts/[id]`; vào thêm từ dòng phiếu ở tab Chứng từ liên quan của Yêu cầu báo giá (F-17) và từ khối
“Đơn mua liên quan” của chi tiết BILL (B.4).

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại] [tìm theo số phiếu/nhà cung cấp] [Trạng thái▾][từ ngày dự kiến–đến ngày]
           bảng: STT | Số phiếu | Nhà cung cấp | Ngày dự kiến | Ngày hoàn thành | Đơn mua (bấm mở chi tiết đơn) | Trạng thái (wordmark 1 khối)
Chi tiết:  [← 32px] Số phiếu .......... cột phải canh phải: wordmark 5 đoạn trên (Nháp→Chờ xử lý→Sẵn sàng→Hoàn thành→Đã hủy), hàng nút hành động dưới
           tabs: Chứng từ | Thông tin khác
           - Chứng từ: lưới header (Nhà cung cấp, Đơn mua + nút mở chi tiết đơn, Kho nguồn, Kho đích,
             Ngày dự kiến, Ngày hoàn thành, Phiếu gốc khi là return/backorder) + bảng dòng
             (Sản phẩm [chip Lot/Serial nếu theo dõi] | Mô tả | Số lượng yêu cầu | Đã thực hiện (sửa khi phiếu mở)
             | Đơn vị | Lot/Serial (nhập khi theo dõi) | Trạng thái dòng) + gợi ý backorder dưới bảng
           - Thông tin khác: Loại phiếu/Trạng thái/đặc tính phiếu (thường/backorder/trả hàng)/ngày (chỉ đọc) + ghi chú nghiệp vụ
           - Dòng lỗi đỏ + thông báo thành công ngay dưới header; dialog Xác nhận phiếu (gồm công tắc tạo backorder
             khi có dòng làm một phần) / Hủy phiếu / Trả hàng (bảng số lượng trả từng dòng + công tắc xác nhận luôn)
```

Nút theo trạng thái (icon 36px viền divider + tooltip): Xác nhận phiếu (`tabler-check`, phiếu còn mở); Hủy phiếu
(`tabler-ban`, dialog, phiếu còn mở); Trả hàng (`tabler-arrow-back-up`, dialog, chỉ phiếu DONE không phải phiếu trả).

**4. Cách thao tác.** Danh sách: tìm theo số phiếu/nhà cung cấp, lọc trạng thái/khoảng ngày dự kiến, đổi trang;
bấm dòng → chi tiết; bấm số Đơn mua → chi tiết đơn mua (F-17). Chi tiết phiếu mở: sửa **Đã thực hiện** từng dòng
(mặc định = yêu cầu), nhập lot/serial cho dòng theo dõi → Xác nhận phiếu → (thông báo backorder nếu tạo) → phiếu
chuyển **Hoàn thành**. Hủy phiếu qua dialog. Phiếu **Hoàn thành**: Trả hàng → nhập số lượng trả từng dòng (≤ đã
nhập) → Tạo phiếu trả hàng (mở luôn phiếu giao trả vừa tạo ở F-20, hoặc xác nhận luôn nếu bật công tắc).

**5. Nghiệp vụ & quy tắc.**

- FE validate trước khi gửi: số lượng thực hiện ≥ 0 và ≤ yêu cầu; dòng theo dõi lot/serial có thực hiện > 0 phải
  nhập lot (serial: mỗi số một dòng BE tự đặt lượng 1). Trả hàng: mỗi dòng 0…đã thực hiện, tối thiểu một dòng > 0.
  Lỗi BE hiện nguyên văn ở dòng lỗi đỏ dưới header.
- BE: validate ghi tồn kho đích + trừ kho nguồn (như Odoo), cập nhật `qty_received` trên dòng đơn mua và trạng
  thái nhận hàng của đơn; làm một phần → backorder (phần còn lại) khi `createBackorder=true`. Hủy chỉ khi chưa
  DONE/đã hủy; phiếu đã hoàn thành sửa sai bằng **phiếu trả hàng** chứ không sửa trực tiếp.
- Wordmark 5 đoạn mirror vòng đời `stock.picking` của Odoo (`confirmed` và `assigned`/`ready` cùng ở đoạn Sẵn
  sàng); cột Trạng thái danh sách dùng wordmark dùng chung `ListStatusWordmark` (cùng định dạng danh sách Bút
  toán) hiện giá trị `state` API trả đã ép chữ thường, không map nhãn.
- Nguồn gốc: khối Đơn mua ở chi tiết và cột Đơn mua ở danh sách bấm mở chi tiết Yêu cầu báo giá (F-17); phiếu gốc
  (return/backorder) bấm mở phiếu đó theo đúng loại phiếu của nó.
- Font/cỡ toàn trang **0.85rem** system-sans; header/wordmark/tab bar giữ chuẩn các trang chi tiết khác.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (PhieuKhoDetail/nguồn nhập)
    participant BE as BE StockPickingService
    FE->>BE: GET /acc/stock-pickings/search?pickingType=incoming&limit=20&offset
    BE-->>FE: 200 PageResponse (header, moves=null)
    FE->>BE: GET /acc/stock-pickings/{id}
    BE-->>FE: 200 DTO đầy đủ + moves[]
    FE->>BE: POST /acc/stock-pickings/{id}/validate {createBackorder, lines[{moveId,quantity,lotLines[]}]}
    BE-->>FE: 200 {state:DONE, backorderCreated?, backorderName?} → tải lại chi tiết
    FE->>BE: POST /acc/stock-pickings/{id}/cancel | /return {validate, lines[{moveId,quantity}]}
    BE-->>FE: 200 DTO (đã hủy / phiếu trả mới → mở thẳng phiếu trả)
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/stock-pickings/search` | `pickingType=incoming,q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset` | Envelope `{data:PageResponse{items,totalCount}}` cho sườn phân trang server |
| `GET /acc/stock-pickings/{id}` | — | DTO header + `moves[]` (+ `tracking`) nạp bảng dòng; `moves` thiếu = BE cũ → gợi ý restart |
| `POST /acc/stock-pickings/{id}/validate` | `{createBackorder, lines:[{moveId,quantity,lotLines:[{lotName,quantity}]}]}` | `{pickingName,state,backorderCreated,backorderName}` → tải lại chi tiết |
| `POST /acc/stock-pickings/{id}/cancel` | Không body | DTO đã hủy → tải lại chi tiết |
| `POST /acc/stock-pickings/{id}/return` | `{validate, lines:[{moveId,quantity}]}` | DTO phiếu trả mới → mở `/demo/deliveries/{id}` |

**8. Thành phần & file chính.** `src/views/demo/phieukho/PhieuKhoList.tsx` + `PhieuKhoDetail.tsx` (tham số hoá
`kind='incoming'`; wordmark `PickingStatusBar` 5 đoạn, dialog Xác nhận/Hủy/Trả hàng), `pickingTypes.ts` (kiểu +
nhãn dùng chung F-19/F-20); route `demo/receipts/**`; menu Kho ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`
(khoá dictionary `txuPhieuNhapKho`).

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện phiếu nhập thật (WH/IN/…, nhà cung cấp, đơn mua bấm được);
mở phiếu nháp/chờ (tạo từ một đơn mua xác nhận mới) → sửa một dòng xuống một phần → Xác nhận với backorder → phiếu
gốc Hoàn thành, đơn mua hiện đã nhận một phần, có phiếu backorder; mở phiếu đã hoàn thành → Trả hàng một phần →
mở phiếu giao trả; hủy một phiếu backorder nháp → trạng thái Đã hủy.

**10. Giới hạn & khác biệt Odoo.** Chưa có: sửa ngày dự kiến/đối tác/kho trên form (phiếu sinh từ đơn nên khoá như
Odoo với phiếu đã có đơn gốc), đặt giữ chỗ thủ công (Reserve), đóng gói kiện/package chi tiết từng thao tác,
nhãn in phiếu, lên lịch/ngày giờ chi tiết từng dòng move-line (lot/serial hiển thị theo đầu vào của lần xác nhận
hiện tại; BE chưa trả lịch sử move-line đã ghi), chuyển kho nội bộ (internal) chưa có trang. Phiếu trả của phiếu
nhập nằm ở F-20 (loại outgoing) — đúng bản chất loại phiếu ngược lại của Odoo.

### B.19 F-20 — Giao hàng (Kho)

**1. Tổng quan.** Xử lý phiếu giao hàng (`stock.picking` loại `outgoing`, số WH/OUT/…) — cùng sườn với F-19, khác
loại phiếu và đơn gốc: danh sách lọc `pickingType=outgoing`; chi tiết sửa **số lượng đã giao thực tế** (+ lot/serial)
trước khi xác nhận, **Xác nhận phiếu** trừ tồn kho nội bộ và tăng đã giao trên đơn bán (giao một phần tạo backorder),
**Hủy phiếu** giải phóng giữ chỗ khi có, **Trả hàng** tạo phiếu nhập trả ngược từ phiếu đã giao. Phiếu chỉ sinh tự
động khi xác nhận đơn bán (F-18) nên không có tạo mới/sửa header.

**2. Điều hướng & điểm vào.** Menu Kho → Giao hàng. URL `/demo/deliveries`, `/demo/deliveries/[id]`; vào thêm từ dòng
phiếu ở tab Chứng từ liên quan của Báo giá (F-18).

**3. Giao diện.** Như B.18 mục 3 với nhãn theo giao hàng: danh sách cột Khách hàng | Ngày dự kiến | Ngày hoàn thành |
Đơn bán (bấm mở chi tiết Báo giá F-18); chi tiết lưới header (Khách hàng, Đơn bán + nút mở, kho nguồn/đích, ngày);
bảng dòng cột **Đã giao** thay “Đã thực hiện” theo ngữ cảnh chung của sườn (nhãn cột giữ “Đã thực hiện”); cùng ba
dialog Xác nhận/Hủy/Trả hàng.

**4. Cách thao tác.** Như B.18 mục 4 trên phiếu giao: sửa số đã giao từng dòng (mặc định = yêu cầu; thiếu tồn kho
thì BE chặn với lỗi rõ ràng), nhập lot/serial nếu theo dõi → Xác nhận → đơn bán hiện đã giao một phần/toàn bộ;
phiếu đã giao → Trả hàng tạo phiếu nhập trả (mở thẳng ở F-19).

**5. Nghiệp vụ & quy tắc.** Như B.18 mục 5, điểm riêng của giao hàng: validate trừ `stock_quant` kho nguồn (thiếu
tồn → lỗi `Insufficient on-hand stock…` hiện nguyên văn), không tự tạo hoá đơn bán (hoá đơn tạo từ đơn bán ở F-18);
hủy phiếu mở giải phóng `reserved_quantity` ở kho nguồn nếu có quant. Wordmark/cột trạng thái/font như B.18.

**6. Sơ đồ xử lý.** Như B.18 mục 6 với `pickingType=outgoing`; phiếu trả mở sang `/demo/receipts/{id}`.

**7. API sử dụng.** Như B.18 mục 7 với `pickingType=outgoing` ở search; validate/cancel/return cùng endpoint theo
`{id}`; phiếu trả trả về mở ở F-19.

**8. Thành phần & file chính.** Cùng `src/views/demo/phieukho/` với `kind='outgoing'`; route `demo/deliveries/**`;
menu Kho (khoá dictionary `txuGiaoHang`).

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện WH/OUT/… thật; tạo đơn bán mới → Xác nhận → phiếu giao
nháp xuất hiện; giao một phần (đủ tồn) → Xác nhận → đơn bán hiện đã giao một phần + có backorder; giao nốt trên
backorder → đơn bán đã giao hết; trả một phần từ phiếu đã giao → phiếu nhập trả về kho.

**10. Giới hạn & khác biệt Odoo.** Như B.18 mục 10; thêm: chưa có chọn đơn vị giao/phương thức vận chuyển, ký nhận
giao hàng, phí vận chuyển — các trường này chưa có trong entity BE. Chuyển kho nội bộ (internal) và phiếu trả của
phiếu nhập (ở F-19) dùng chung sườn này khi mở trực tiếp theo đúng loại phiếu của chúng.

### B.20 F-21 — Chứng từ thanh toán (Kế toán)

**1. Tổng quan.** Quản lý chứng từ thanh toán (`account.payment` của Odoo — trang vendor-payments tham chiếu):
danh sách phân trang server gộp chi tiền nhà cung cấp (outbound) và thu tiền khách hàng (inbound) với bộ lọc loại
thanh toán; form chi tiết 2 tab hiển thị thông tin liên quan gồm **hoá đơn liên quan** (bảng: đăng ký và/hoặc đã đối
soát) và **bút toán thanh toán** gắn kèm (số bút toán bấm mở trang Bút toán); tạo chứng từ từ một hoá đơn đã ghi sổ
còn nợ với hai đường **Lưu nháp** và **Đăng ký + ghi sổ + đối soát một bước** (mirror wizard Register Payment của
Odoo); chi tiết nháp có nút **Ghi sổ** (sinh bút toán thanh toán) và **Hủy**. Tiền đề: BE có bộ endpoint
`/api/payments` (search/detail/create/register/post/cancel) — DTO chi tiết + lọc loại thanh toán bổ sung ở đợt này
(cần restart JVM mới có hiệu lực). Chứng từ lương và các payment sinh từ sao kê vẫn hiển thị trong danh sách như dữ
liệu `account.payment` bình thường.

**2. Điều hướng & điểm vào.** Menu Kế toán → Chứng từ thanh toán (ngay sau Bút toán). URL `/accounting/customer-payments`,
`/accounting/customer-payments/[id]`, `/accounting/customer-payments/create` (dùng chung view chi tiết); vào thêm từ dòng thanh toán
ở bảng Thanh toán liên quan trên chi tiết INV/BILL (B.4).

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Loại thanh toán▾][Trạng thái▾][từ ngày–đến ngày thanh toán]
           bảng: STT | Số chứng từ | Ngày thanh toán | Đối tác | Loại thanh toán (Thu tiền/Chi tiền) | Sổ nhật ký | Số tiền | Trạng thái (wordmark 1 khối)
Chi tiết:  [← 32px] Số chứng từ .......... cột phải canh phải: wordmark 3 đoạn trên (Nháp→Đã ghi sổ→Đã hủy), hàng nút hành động dưới
           tabs: Thông tin chung | Thông tin khác
           - Thông tin chung: lưới header (Hoá đơn* khi tạo mới, Đối tác chỉ đọc suy từ hoá đơn, Loại thanh toán chỉ đọc,
             Sổ nhật ký* (tạo mới)/chỉ đọc, Ngày thanh toán, Số tiền, Số bút toán + nút mở (chỉ chi tiết))
             + bảng Hoá đơn liên quan (Số hoá đơn | Loại chứng từ | Ngày hoá đơn | Trạng thái | Thanh toán |
               Tổng tiền | Đã đối soát với chứng từ này | Còn nợ | icon mở; bấm dòng mở trang Bút toán của hoá đơn)
             + khối Bút toán thanh toán: số bút toán bấm mở được + trạng thái bút toán (hoặc ghi chú chưa có bút toán khi nháp)
           - Thông tin khác: Loại đối tác | Tiền tệ | Trạng thái chứng từ (chỉ đọc) + Ghi chú (chỉ đọc)
           - Dòng lỗi đỏ + thông báo thành công ngay dưới header
           - Dialog xác nhận Hủy chứng từ
```

Nút theo trạng thái (icon 36px viền divider + tooltip): Tạo mới = Lưu nháp (`tabler-device-floppy`) + Đăng ký và ghi
sổ (`tabler-check`); chi tiết nháp = Ghi sổ (`tabler-check`) + Hủy (`tabler-ban`, dialog). Số chứng từ đã ghi sổ là
tên bút toán thanh toán (đúng `_compute_name` của Odoo); nháp hiện mã PAY… tạm của BE.

**4. Cách thao tác.** Danh sách: tìm theo số chứng từ/đối tác/ghi chú, lọc loại thanh toán (Tất cả/Chi tiền/Thu tiền),
trạng thái, khoảng ngày thanh toán, đổi trang; bấm dòng → chi tiết; nút Tạo mới → form trống. Tạo mới: chọn hoá đơn đã
ghi sổ còn nợ (đối tác/loại thanh toán tự suy, số tiền điền sẵn bằng số còn nợ — sửa xuống nếu trả một phần), chọn sổ
ngân hàng/tiền mặt, ngày thanh toán → Lưu nháp (mở chi tiết nháp) hoặc Đăng ký và ghi sổ (hoá đơn về Đã thanh toán tiệm cận). Chi tiết nháp:
Ghi sổ để sinh bút toán thanh toán, hoặc Hủy qua dialog. Mọi dòng hoá đơn/bút toán liên quan bấm mở trang Bút toán.

**5. Nghiệp vụ & quy tắc.**

- FE validate trước khi gửi (tạo mới): bắt buộc hoá đơn + sổ nhật ký, số tiền > 0 và ≤ số còn nợ hiển thị của hoá đơn
  đã chọn; lỗi BE hiện nguyên văn ở dòng lỗi đỏ dưới header. Loại thanh toán/đối tác **không** nhập tay: BE ép từ hoá
  đơn gốc để dòng công nợ trên bút toán thanh toán đối trừ được (tài khoản 131/331 + đối tác khớp hoá đơn).
- BE: tạo chỉ từ hoá đơn **đã ghi sổ**, số tiền ≤ residual đã lưu của hoá đơn, sổ phải là BANK/CASH; ghi sổ sinh bút
  toán entry cân bằng (tiền mặt/ngân hàng ↔ công nợ theo chiều thu/chi) và cấp tên bút toán làm số chứng từ; đăng ký
  một bước post + reconcile luôn trong cùng giao dịch. Hủy chỉ từ nháp; đã ghi sổ muốn sửa/huỷ phải đưa bút toán thanh
  toán về nháp ở trang Bút toán (B.4) trước (giữ nguyên đối soát cho đến khi sửa số liệu nhạy cảm).
- Bảng Hoá đơn liên quan hợp nhất hai nguồn như Odoo (`invoice_ids` + đã đối soát qua partial): payment nháp mới đăng
  ký hiện hoá đơn với "Đã đối soát" = 0; hoá đơn đã gỡ đối soát khỏi payment này vẫn hiện nếu còn đăng ký liên kết
  (khác bảng Thanh toán liên quan ở chiều hoá đơn — B.4 — vốn chỉ hiện payment đang đối soát thật). Trạng thái/còn nợ
  của hoá đơn suy tại thời điểm đọc như DTO bút toán.
- Wordmark 3 đoạn ở chi tiết giữ nguyên; cột Trạng thái danh sách dùng wordmark dùng chung `ListStatusWordmark`
  (cùng định dạng danh sách Bút toán) hiện giá trị `state` API trả đã ép chữ thường, không map nhãn.
- Font/cỡ toàn trang **0.85rem** system-sans; header/wordmark/tab bar giữ chuẩn các trang chi tiết khác.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (ChungTuThanhToanDetail)
    participant BE as BE PaymentService
    FE->>BE: GET /acc/journal-entries?state=posted&moveType=in_invoice|out_invoice (ô chọn hoá đơn còn nợ)
    FE->>BE: POST /api/payments {invoiceId,amount,journalId,paymentDate} (Lưu nháp)
    alt Đăng ký một bước
        FE->>BE: POST /api/payments/register (tạo + post + reconcile)
    end
    BE-->>FE: 200 PaymentResponse → mở chi tiết chứng từ vừa tạo
    FE->>BE: GET /api/payments/{id}
    BE-->>FE: 200 PaymentDetailResponse (kèm relatedInvoices + journalEntry)
    opt Chứng từ nháp
        FE->>BE: POST /api/payments/{id}/post | /cancel
        BE-->>FE: 200 → tải lại chi tiết
    end
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/payments/search` | `q,state,paymentType,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset` | Envelope `{data:PageResponse{items,totalCount}}` cho sườn phân trang server |
| `GET /api/payments/{id}` | — | `PaymentDetailResponse` nạp lưới header + `relatedInvoices[]` + `journalEntryId/Name/State`; thiếu `relatedInvoices` = BE cũ → gợi ý restart |
| `POST /api/payments` | `{invoiceId,amount,journalId,paymentDate}` | Tạo nháp → chuyển sang `/[id]` |
| `POST /api/payments/register` | Như create | Tạo + ghi sổ + đối soát một bước → chuyển sang `/[id]` |
| `POST /api/payments/{id}/post` | Không body | Ghi sổ (sinh bút toán) → tải lại chi tiết |
| `POST /api/payments/{id}/cancel` | Không body | Hủy nháp; BE trả DTO chi tiết đã hủy dùng luôn |
| `GET /acc/journal-entries` | `state=posted,moveType=in_invoice|out_invoice,limit=200,offset` (lặp trang) | Nạp ô chọn hoá đơn còn nợ cho form tạo mới |
| `GET /api/config/journals` | `limit=500` | Nạp ô chọn sổ (lọc bank/cash phía FE) |

**8. Thành phần & file chính.** `ChungTuThanhToanList.tsx`, `ChungTuThanhToanDetail.tsx` (wordmark
`PaymentStatusBar` 3 đoạn, dialog Hủy), `paymentTypes.ts` không tách (kiểu+nhãn khai ngay trong hai file như các
trang đơn); route `accounting/customer-payments/**`; menu Kế toán ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá
dictionary `txuChungTuThanhToan`); liên kết ngược từ bảng Thanh toán liên quan của `ButToanDetail` (B.4).

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện chứng từ thật (PBNK1… đã ghi sổ, lọc Chi tiền ra đúng các
chứng từ trả nhà cung cấp); mở PBNK1/2026/00001 thấy bảng Hoá đơn liên quan có BILL/2026/08/0001 đã đối soát trọn
363.000.000 và khối Bút toán thanh toán bấm mở được; tạo mới từ một hoá đơn còn nợ (chọn hoá đơn → số tiền điền bằng
còn nợ) → Đăng ký và ghi sổ → hoá đơn về Đã thanh toán, chứng từ mới hiện đúng số tiền/bút toán; tạo nháp khác → Hủy
qua dialog → trạng thái Đã hủy.

**10. Giới hạn & khác biệt Odoo.** Một trang gộp cả thu tiền khách hàng lẫn chi tiền nhà cung cấp (Odoo tách hai menu
Vendor/Customer Payments — lọc Loại thanh toán ở trang này tương đương); tạo chứng từ luôn gắn đúng **một** hoá đơn
(wizard BE hiện tại) chứ chưa phân bổ nhiều hoá đơn/một phần theo dòng như form payment Odoo 20, chưa có payment
method line/phí chiết khấu/dòng write-off trên giao diện này (các đường sao kê/khác tiền tệ của BE giữ endpoint riêng);
sửa dòng chứng từ sau ghi sổ đi qua trang Bút toán (B.15/F-15 chưa làm màn hình hoá đơn riêng) — trang này chỉ đọc
sau khi đã ra khỏi nháp; ghi chú chứng từ do BE tự điền bằng số hoá đơn khi tạo (API tạo không nhận memo).

### B.21 F-22 — Hoá đơn bán hàng (Kế toán)

**1. Tổng quan.** Danh sách hoá đơn bán hàng (`account.move` loại `out_invoice` — trang customer-invoices của Odoo)
để tiện theo dõi riêng khỏi trang Bút toán tổng hợp (F-04): cùng nguồn dữ liệu journal entries, lọc sẵn
`moveType=out_invoice` phía BE. Chi tiết hoá đơn là **đúng trang chi tiết Bút toán** của chứng từ INV đó (dùng lại
nguyên component `ButToanDetail`: khối hoá đơn còn phải thu/đã thanh toán, bảng Thanh toán liên quan + Đơn liên
quan dạng bảng, tab Chi tiết hoá đơn, dải băng thanh toán — xem B.4 mục 3/5). Không có nút Tạo mới: hoá đơn sinh từ
đơn bán đã xác nhận (F-18); sửa dòng hoá đơn nháp thuộc F-15 chưa xây dựng. Hoàn trả bán hàng (`out_refund`) không
nằm ở trang này (Odoo tách danh sách refund riêng).

**2. Điều hướng & điểm vào.** Menu Kế toán → Hoá đơn bán hàng (ngay sau Chứng từ thanh toán). URL
`/accounting/customer-invoices`, `/accounting/customer-invoices/[id]` (chi tiết dùng lại route component của
`/accounting/entries/[id]`). Nút quay lại ở chi tiết về đúng danh sách này theo path hiện tại.

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại] [tìm theo số hoá đơn/khách hàng] [Trạng thái▾][từ ngày–đến ngày]
           bảng: STT | Số hoá đơn | Ngày hoá đơn | Khách hàng | Tổng tiền | Còn phải thu | Thanh toán | Trạng thái (wordmark 1 khối)
Chi tiết:  dùng ĐÚNG chi tiết Bút toán của INV (B.4 mục 3): wordmark trạng thái + dải băng thanh toán;
           tabs Thông tin chung (gồm khối hoá đơn + bảng Thanh toán liên quan + bảng Đơn liên quan) |
           Chi tiết hoá đơn | Hạng mục bút toán — bấm nút quay lại về danh sách Hoá đơn bán hàng
```

**4. Cách thao tác.** Danh sách: tìm theo số hoá đơn/tham chiếu/khách hàng/sổ, lọc trạng thái/khoảng ngày, đổi
trang; bấm dòng → chi tiết INV ở path này. Trong chi tiết mọi thao tác như B.4 (gồm cả Đưa về nháp/Ghi sổ/Hủy —
dòng hoá đơn luôn chỉ đọc như ở trang Bút toán).

**5. Nghiệp vụ & quy tắc.** Như B.4 mục 5 cho INV; điểm riêng của trang này: danh sách lọc sẵn `moveType=out_invoice`
ở BE (phân trang/count đúng tập hoá đơn bán), cột Còn phải thu/Thanh toán đọc từ `amountResidual`/`paymentState`
suy tại thời điểm đọc của DTO summary như B.4; số hoá đơn nháp hiện "/" hiển thị “(Chứng từ nháp)” như các bảng hoá
đơn liên quan khác. Font/cỡ 0.85rem như các trang danh sách khác; chi tiết theo chuẩn B.4. Cột Trạng thái dùng wordmark
dùng chung `ListStatusWordmark` hiện giá trị `state` đã ép chữ thường như B.4 (cột Thanh toán giữ nhãn `paymentState` như cũ).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (HoaDonList kind=customer)
    participant BE as BE JournalEntryService
    FE->>BE: GET /acc/journal-entries?moveType=out_invoice&limit=20&offset=0
    BE-->>FE: 200 {data:{items,total}}
    FE->>BE: GET /acc/journal-entries/{id} (mở chi tiết — cùng DTO với trang Bút toán)
    BE-->>FE: 200 DTO chi tiết hoá đơn (dynamic)
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/journal-entries` | `moveType=out_invoice,q,state,dateFrom,dateTo,limit=20,offset` | Envelope `{data:{items,total}}` cho sườn phân trang server |
| `GET /acc/journal-entries/{id}` | — | Chi tiết dùng chung với F-04 (component `ButToanDetail`) |

**8. Thành phần & file chính.** `src/views/demo/hoadon/HoaDonList.tsx` (tham số hoá `kind='customer'`, dùng chung
với F-23); route `accounting/customer-invoices/**` (chi tiết render `ButToanDetail`); menu Kế toán ở
`VerticalMenu.tsx`/`HorizontalMenu.tsx` + `verticalMenuData.tsx` (khoá dictionary `txuHoaDonBanHang`).

**9. Kiểm chứng nhanh.** Danh sách hiện đủ INV thật (INV/2026/00001–00002…, tổng tiền/còn phải thu/trạng thái thanh
toán khớp API); bấm dòng → chi tiết INV giống hệt mở từ trang Bút toán (khối hoá đơn, bảng thanh toán/đơn liên
quan, tab Chi tiết hoá đơn, dải băng) trừ nút quay lại về danh sách này; trong chi tiết bấm đơn bán liên quan vẫn mở
chi tiết Báo giá (F-18) đúng.

**10. Giới hạn & khác biệt Odoo.** Chưa có nút Tạo mới hoá đơn tay (Odoo cho tạo từ trang này; ở ERP hoá đơn sinh từ
đơn bán đã xác nhận — đường sửa/tạo hoá đơn nháp thuộc F-15); danh sách chưa lọc theo trạng thái thanh toán phía BE
(endpoint journal search chưa có tham số này — cột Thanh toán chỉ hiển thị); ngày hoá đơn ở danh sách là ngày bút toán
(summary DTO chưa có `invoice_date` riêng — thường trùng ngày hoá đơn); refund bán hàng chưa có trang riêng.

### B.22 F-23 — Hoá đơn mua hàng (Kế toán)

**1. Tổng quan.** Đối xứng B.21 phía mua: danh sách hoá đơn mua hàng (`account.move` loại `in_invoice` — trang
vendor-bills của Odoo) lọc sẵn `moveType=in_invoice`; chi tiết là **đúng trang chi tiết Bút toán** của chứng từ BILL
(B.4: khối còn phải trả/đã thanh toán, bảng Thanh toán liên quan + Đơn mua liên quan dạng bảng, tab Chi tiết hoá
đơn, dải băng thanh toán). Không có nút Tạo mới (bill sinh từ đơn mua đã xác nhận F-17); `in_refund` không nằm ở trang
này.

**2. Điều hướng & điểm vào.** Menu Kế toán → Hoá đơn mua hàng (ngay sau Hoá đơn bán hàng). URL
`/accounting/vendor-bills`, `/accounting/vendor-bills/[id]` (chi tiết dùng lại component của
`/accounting/entries/[id]`; nút quay lại về danh sách này).

**3. Giao diện.** Như B.21 mục 3 với nhãn phía mua: danh sách cột Nhà cung cấp | Tổng tiền | **Còn phải trả** |
Thanh toán | Trạng thái; chi tiết dùng lại nguyên B.4 cho BILL.

**4. Cách thao tác.** Như B.21 mục 4 trên BILL (tìm theo số hoá đơn/nhà cung cấp…); trong chi tiết bấm đơn mua liên
quan mở Yêu cầu báo giá (F-17).

**5. Nghiệp vụ & quy tắc.** Như B.21 mục 5 và B.4 mục 5 cho BILL (nhãn còn nợ là Còn phải trả; residual/trạng thái
thanh toán suy từ dòng phải trả + partial). Font/cỡ như B.21.

**6. Sơ đồ xử lý.** Như B.21 mục 6 với `moveType=in_invoice`.

**7. API sử dụng.** Như B.21 mục 7 với `moveType=in_invoice`; chi tiết dùng chung `GET /acc/journal-entries/{id}`.

**8. Thành phần & file chính.** Cùng `src/views/demo/hoadon/HoaDonList.tsx` (`kind='vendor'`); route
`accounting/vendor-bills/**`; menu Kế toán (khoá dictionary `txuHoaDonMuaHang`).

**9. Kiểm chứng nhanh.** Danh sách hiện đủ BILL thật (BILL/2026/08/0001–0002…, còn phải trả/trạng thái thanh toán
khớp API); bấm dòng → chi tiết BILL giống hệt mở từ trang Bút toán trừ nút quay lại; đơn mua liên quan P00001 trong
chi tiết bấm mở Yêu cầu báo giá đúng.

**10. Giới hạn & khác biệt Odoo.** Như B.21 mục 10 phía mua (chưa tạo bill tay từ trang này — bill sinh từ đơn mua đã
xác nhận; chưa lọc theo trạng thái thanh toán phía BE; refund mua chưa có trang riêng).

---

## Phần C — Phụ lục

### C.1 Ma trận API BE ↔ chức năng FE

| Endpoint BE | Chức năng FE dùng |
|---|---|
| `GET/POST/PUT /api/config/{model}`, `POST …/{id}/archive` | F-01, F-05…F-10 (và dropdown của F-02/F-03/F-04) |
| `GET /api/config/products/{id}/taxes`, `DELETE /api/config/products/{id}` | F-10 (GET taxes dùng ở FE; DELETE mới có phía BE, FE chưa dùng) |
| `GET /hrm/hr/attendances/search` + CRUD attendance | F-02 |
| `GET /hrm/hr/payslips/search`, `GET /hrm/hr/payslips/{id}`, `POST …/pay` | F-03 |
| `GET/POST/PUT/DELETE /acc/journal-entries` (+`/post`,`/draft`,`/cancel`) | F-04 |
| `GET /acc/journal-entries` (lọc `moveType=out_invoice`/`in_invoice`) + `GET /acc/journal-entries/{id}` | F-22, F-23 (danh sách lọc sẵn một loại; chi tiết dùng lại trang chi tiết Bút toán của F-04) |
| `GET /api/payments/reconcile/open-items`, `POST /api/payments/reconcile/lines` | F-16 |
| `GET/POST/PUT/DELETE /acc/purchase-orders` (+`/search`,`/send`,`/confirm`,`/request-approval`,`/approve`,`/cancel`,`/draft`,`/create-bill`) | F-17 |
| `GET/POST/PUT/DELETE /acc/sale-orders` (+`/search`,`/send`,`/confirm`,`/cancel`,`/draft`,`/create-invoice`) | F-18 |
| `GET /acc/stock-pickings/search` (+`pickingType`), `GET /acc/stock-pickings/{id}`, `POST …/{id}/validate`, `POST …/{id}/cancel`, `POST …/{id}/return` | F-19, F-20 (liên kết từ tab Chứng từ liên quan của F-17/F-18) |
| `GET /api/payments/search` (+`paymentType`), `GET /api/payments/{id}`, `POST /api/payments`, `POST /api/payments/register`, `POST …/{id}/post`, `POST …/{id}/cancel` | F-21 (liên kết ngược từ bảng Thanh toán liên quan của F-04) |
| `GET /acc/report/resolve`, `GET/POST /acc/report`, `/acc/balance-sheet` | F-11, F-14 |
| `GET /acc/trial-balance` | F-12 |
| `GET /acc/general-ledger` | F-13 |
| `GET /acc/reports/drill-down` | F-11, F-14 |

### C.2 Quy ước dùng chung (tham chiếu nhanh)

- Khung trang chuẩn (`contentHeightFixed`, Card flex-column, vùng cuộn nội bộ): mục 4 `PROJECT_MEMORY.md`.
- Phân trang server chuẩn (cache/prefetch/STT/invalidate): mục 6 `PROJECT_MEMORY.md`.
- Chuẩn hiển thị báo cáo (font/cỡ/màu/hover/Print): mục 5 `PROJECT_MEMORY.md`.
- Thang lưới cột form: `<600px` 1 cột (`xs=12`), `600–899px` 2 cột (`sm=6`), `≥900px` 3 cột
  (`md=4`); ô rộng chính `sm=6 md=8`; dòng trọn hàng `xs=12` (ngoại lệ có ghi chú tại chỗ).
- Bộ định dạng tab chuẩn: `tabGap='2px'`, `strongTabColors`, `roundedTabCorners`, `tabHeight={38}`.
- Nút header chuẩn: Quay lại 32×32 viền divider (riêng chi tiết phiếu lương 28px cân wordmark);
  Lưu/Ghi sổ dạng IconButton viền divider 36px (riêng phiếu lương không có nút Lưu vì chỉ đọc).
- Envelope không nhất quán: luôn kiểm `json?.success === false`, chấp nhận cả `data` lẫn mảng trần.
- Cột Trạng thái các trang danh sách đã áp chuẩn: wordmark dùng chung `ListStatusWordmark`
  (`src/components/erp/ListStatusWordmark.tsx` — 1 khối bo góc 3px cao 21px + padding dưới 1px, đệm ngang 7px,
  text là giá trị API trả đã ép chữ thường (không in hoa): `state` dạng chuỗi hoặc `active` `true`/`false` ở trang danh mục; xem B.4 mục 5).

### C.3 Tài liệu liên quan

- `PROJECT_MEMORY.md` — chuẩn khung/phân trang/hiển thị, nhật ký quyết định (mục 13), tồn đọng (mục 11).
- Trang tài liệu hướng dẫn sử dụng tại `/demo/tailieu` (menu Tài liệu → Hướng dẫn sử dụng) — nằm trong
  `(blank-layout-pages)` (BlankLayout trống, không dùng layout dashboard chung), trình bày theo cấu trúc
  trang tài liệu Odoo Documentation (header tài liệu riêng, sidebar cây mục lục, breadcrumb + previous/next,
  tiêu đề có ¶ permalink, hộp Note, mục Xem thêm); view `src/views/demo/tailieu/TaiLieu.tsx`, nội dung dữ
  liệu `src/views/demo/tailieu/docsData.ts` — bản dành cho người dùng cuối: tổng quan hệ thống, bắt đầu nhanh,
  quy ước chung, 4 luồng nghiệp vụ đầu-cuối và hướng dẫn thao tác UI từng chức năng F-01…F-23 kèm mục phạm vi
  BE-chưa-có-giao-diện, thuật ngữ, xử lý sự cố, FAQ. Tài liệu này (FE_FUNCTIONAL_SPEC) vẫn là đặc tả kỹ thuật
  chuẩn cho dev/agent.
- BE: `E:\Data\Project\erp\docs\ERP_API_REFERENCE.md` (VI) + `docs\EN\ERP_API_REFERENCE.md` (EN),
  `ERP_FUNCTIONS_AND_API.md`, `CHANGELOG.md`.
- Odoo txu1 (tham chiếu hành vi): đăng nhập RPC qua file trong `E:\Data\Project\erp\tmp-run\`
  (chỉ ghi đường dẫn — xem mục 9 `PROJECT_MEMORY.md`).
