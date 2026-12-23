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

**Cập nhật lần cuối:** 2026-12-19 (bổ sung F-25 Ngày nghỉ dạng danh sách/chi tiết, F-26 Phân bổ ngày nghỉ; F-24 lưới tháng đổi tên thành Tổng quan ngày nghỉ; bổ sung F-27 Loại thời gian/Time Types và F-28 Lịch làm việc/Working Schedules theo action 854/104 của Odoo txu1; bổ sung F-29 Cấu trúc lương/Payroll Structures và F-30 Quy tắc lương/Salary Rules theo action 939/944; bổ sung F-31 Loại cấu trúc lương theo action 941 và F-32 Nhóm quy tắc lương theo action 942; bổ sung F-33 Loại nhân viên theo action 565, F-34 Vị trí công việc theo action 567 và F-35 Phòng ban theo action 579/580; rà soát trang hướng dẫn người dùng `/demo/tailieu` phủ hết F-01…F-35 với liên kết giữa các chức năng (mục chuẩn bị trước/ảnh hưởng tới đâu/ví dụ minh họa + luồng F/G) và gỡ trang Báo cáo kiểm thử `/demo/bao-cao-kiem-thu` khỏi FE; chỉnh bố cục trang hướng dẫn (panel trái +30px thành 330px, cột nội dung +20px thành tối đa 1000px, bỏ nút In trang và nút Mở ứng dụng ERP trên header tài liệu, liên kết mở chức năng trong nội dung mở tab mới; đồng bộ ERP→Odoo (`sync-attendance`) có mirror phân bổ ngày nghỉ độc lập + mirror trạng thái đơn nghỉ, ERP duyệt đơn tôn trọng `allows_negative` và giờ chuẩn chấm công trừ nghỉ lịch cá nhân như Odoo; hoàn thiện khối Chi tiết kỹ thuật Phần A trên trang hướng dẫn người dùng cho F-01…F-35; chuẩn hoá vị trí nút panel lịch sử theo mẫu Bút toán (2026-12-19) — mọi hàng tiêu đề chứa nút đều căn trên (`flex-start`) để nút ghim ở góc phải trên cùng, đứng đúng một vị trí ở cả danh sách lẫn chi tiết/tạo mới; Ngày nghỉ/Phân bổ chuyển cụm phải thành cột wordmark + hàng nút hành động như Bút toán; chỉnh bề ngang trang tài liệu (2026-12-19): panel trái +20px thành 350px, cột nội dung −20px thành tối đa 980px (khối chung giữ nguyên 1330px), ô tìm kiếm trên header canh phải; phân loại ngày công ở đường đọc chấm công (2026-12-19 — `GET /hrm/hr/attendances/search` và chi tiết tự phân loại theo `hr.time.rule` như lúc validate ở dạng dry-run, không ghi DB: giờ thường/tăng ca theo loại công, giờ thiếu và giờ bị nghỉ lịch chặn; FE hiển thị theo phân loại này, chưa phân loại thì giữ công thức cũ; giờ thiếu (`dayMissingHours`) BE vẫn trả nhưng FE không còn hiển thị trên bảng chấm công/hộp thoại ngày của F-02 theo yêu cầu người dùng 2026-12-19; tooltip ô ở F-02/F-24 tắt hiệu ứng Grow qua theme (timeout 0) nên text không dịch chuyển khi hiện; endpoint `time-offs/search` của BE từ 2026-12-19 chỉ trả dòng nghỉ, loại dòng OT `working_time` do validate chấm công vật chất hoá vào `hr_leave`; hộp thoại ngày F-02 bỏ dòng “Phân loại BE: …” trong thẻ ca, cụm nút Lưu/Xóa lên 8px và cao 350px (giảm 14px từ 364px) nên một ca vừa khung hết thanh cuộn dọc; trang Chạy kiểm thử (F-36, menu Tài liệu) gọi endpoint `/acc/test-runs` của BE để chạy run core toàn bộ và từng bước extension N(x) từ giao diện, báo thành công/thất bại kèm đuôi log; **bỏ trang Loại cấu trúc lương (F-31) khỏi FE** — xóa route/view/menu khỏi FE, giữ nguyên dropdown dữ liệu loại cấu trúc ở trang Cấu trúc lương/Nhân viên (2026-12-19); rà soát trang tài liệu `/demo/tailieu` theo code FE+BE thực tế và bổ sung: phân loại ngày công F-02 ở lớp người dùng, tách dòng OT khỏi trang nghỉ, +13 thuật ngữ/+8 mục sự cố, nhóm phạm vi danh mục nền chỉ có dữ liệu + vận hành nội bộ/trang template, mã trạng thái thanh toán, mục “Cách hệ thống tính số” (2026-12-20); sơ đồ luồng xử lý trên trang tài liệu vẽ lại bằng MUI từ nguyên văn Mermaid (chip participant/method, khối lặp-rẽ nhánh, nguyên văn trong mục thu gọn — không thêm thư viện) (2026-12-20); chi tiết phiếu lương F-03 thêm tab Chứng từ liên quan mô tả quan hệ với chấm công đã sinh phiếu và bút toán lương gắn vào phiếu (2026-12-21), rồi chuyển khối bút toán thành bảng bút toán liên quan theo mẫu tab Thông tin chung của chi tiết INV; khối chấm công ở chi tiết phiếu trình bày dạng bảng một dòng tổng quan như bảng bút toán bên dưới (bỏ các đoạn mô tả thêm ở cả hai khối, chỉ giữ hai bảng chính), bấm dòng tới trang chấm công đã khóa đúng nhân viên/tháng của phiếu hiện tại (2026-12-21); chi tiết bút toán lương trên trang Bút toán thêm khối Phiếu lương liên quan + Chứng từ thanh toán của bút toán + Hạng mục đối chiếu theo mẫu khối INV của hoá đơn (2026-12-21); chi tiết chứng từ thanh toán (F-21) khối liên quan đổi nhãn/đích theo loại chứng từ — thanh toán lương hiện "Phiếu lương liên quan" mở chi tiết Phiếu lương thay vì bút toán lương, BE tách `relatedPayslips` khỏi `relatedInvoices` ở `PaymentService.getDetail` (2026-12-21); hạng mục đối chiếu của bút toán lương (F-04) bổ sung diễn giải + đối tác từng dòng và nhóm đối soát toàn phần sau đối chiếu Odoo txu3 entry 2488 ↔ ERP entry 16 (dữ liệu khớp, lệch trình bày), ghi nhận lệch dữ liệu partner dòng Có 3341/date_maturity thuộc cách sinh bút toán của BE (2026-12-21); đính chính cùng ngày: bảng đối chiếu chuyển từ gom theo cặp partial (2 dòng) sang theo từng dòng bút toán tham gia đối chiếu như nút stat `open_reconcile_view` của Odoo (3 dòng ở entry 16/2488), rồi tinh gọn bỏ hai cột “Đã đối soát”/“Nhóm đối soát toàn phần” cùng icon mở thân bảng, cột chọn-cột cố định 48px vừa nút header (2026-12-21); mở rộng bảng Thanh toán liên quan cho mọi bút toán có phần thanh toán như bảng Hạng mục đối soát (2026-12-21) — BE tính `relatedPayments` cho mọi loại chứng từ (payment đối tác đang đối soát thật + payment sở hữu dòng của chính bút toán thanh toán, mỗi partial đếm đúng một lần), FE hiện bảng “Thanh toán liên quan” dùng chung ngoài khối INV/BILL và khối phiếu lương khi có dòng, rỗng thì tự ẩn; chuẩn hoá cột “Chọn cột hiển thị” theo bảng Hạng mục đối soát cho **mọi bảng có nút chọn cột** (2026-12-21) — cột chọn-cột cố định 48px không resize/không chứa nội dung-mô tả ở thân cột (component dùng chung `ColumnVisibilityPickerCell` bề rộng 48px ở mọi bảng; các bảng Bút toán có colgroup kéo độ rộng phát cột chọn-cột theo px 48px + khóa `picker` trong `fixedColumnKeys` không tham gia bù bề rộng), bỏ cột icon mở 40px khỏi các bảng có nút chọn cột (11 bảng ở chi tiết Bút toán/Chứng từ thanh toán/Báo giá/Yêu cầu báo giá) và 2 bảng Chứng từ liên quan ở chi tiết Phiếu lương cùng mẫu INV (bấm cả dòng vẫn mở chứng từ đích như trước), các cột dữ liệu giữ nguyên kéo độ rộng qua `ResizableTableCell`/`useResizableColumnWidths` lưu localStorage — làm rõ cùng ngày theo góp ý người dùng: yêu cầu chỉ là sửa các vấn đề của nút/cột “Chọn cột hiển thị” (không cho resize cột này, cột này không mô tả/không chứa nội dung) áp dụng cho tất cả các bảng chưa có định dạng này, không phải bỏ resize của các cột dữ liệu khác (lượt thực hiện đầu đã làm quá phạm vi này và đã khôi phục phần resize dữ liệu)); đính chính hạng mục đối soát theo nhóm full-reconcile (2026-12-21) — BE mở rộng tập partial theo `full_reconcile_id` như miền của `open_reconcile_view` của Odoo (ERP 11 ↔ txu3 2483: hoá đơn trả bằng hai chứng từ thanh toán, xem từ một chứng từ thanh toán vẫn đủ 3 dòng cân bằng; trước đó chỉ lấy partial chạm trực tiếp nên 2 dòng lệch Nợ/Có, cùng lỗi ở các bút toán thanh toán lương 14/15/17 phía đối tác SLR); FE map thẳng danh sách BE trả nên không đổi logic, chỉ cập nhật comment bảng; đính chính tiếp cùng ngày: mở rộng thành bao đóng qua dòng chung + đường ghi đối soát tay/refund/chiết khấu gắn partial cũ vào cùng nhóm đóng (dữ liệu cũ hai partial thanh toán mang nhóm tách 4/8 cùng chạm dòng phải thu INV — xem B.4 mục 5); chặn đối soát vượt tiền ở đường đối soát tay/refund (2026-12-21) — residual phía thanh toán/phía refund lớn hơn phía hoá đơn thì FE khoá nút kèm lý do và BE từ chối không tạo partial (thanh toán thiếu vẫn đối soát một phần; cặp không xác định được phía hoá đơn giữ min() như `reconcile()` backend Odoo đã đo live trên txu3); đăng ký thanh toán giữ nguyên chặn ≤ residual lúc tạo; Thanh toán liên quan suy thêm theo tập bao đóng (2026-12-21) — payment anh em cùng trả một hoá đơn hiện ở trang của cả hai bút toán thanh toán (trước đây xem từ /entries/11 chỉ thấy chính nó sau khi sửa một bút toán thanh toán rồi đối soát tay lại), sửa dòng của một bút toán thanh toán chỉ gỡ partial của chính bút toán đó, partial của payment còn lại giữ nguyên; rà soát + sửa theo hành vi Odoo txu3 (2026-12-21) — bút toán tay chỉ sổ general như miền `suitable_journal_ids` của Odoo, sổ cash/bank chỉ qua chứng từ thanh toán mới thay thế bút toán đã xoá (BE `JournalEntryService.assertManualEntryJournalType` + FE lọc ô sổ/chặn lưu); `open-items` đổi LEFT JOIN đối tác nên dòng công nợ không đối tác từng dòng hiện trở lại ở màn Đối soát; thể hiện chứng từ thanh toán đã gỡ đối soát + xoá được (2026-12-21) — DTO payments kèm `reconciledAmount`/`unreconciled`/`deletable`, `DELETE /api/payments/{id}` có rào còn-đối-soát, FE cột Đối soát + nút Xoá ở F-21; đồng bộ state payment theo vòng đời bút toán thanh toán ở trang Bút toán + suy effective-state ở đường đọc (2026-12-21 — xem B.20 mục 5/10); thanh toán lương từ phiếu tại F-21 — trả một phần nhiều lần như hoá đơn, trạng thái thanh toán hiển thị tại phiếu lương thay vì bút toán (2026-12-21 — xem B.20 mục 5, B.3 mục 3/5); rà soát 33831 ở màn Đối soát đúng chuẩn như Odoo txu3 (xem B.15 mục 10); bổ sung vòng đời ngược phiếu lương F-03 — xác nhận/đưa về nháp/huỷ/xoá kèm bút toán lương và thanh toán liên quan, đợt trả hàng loạt ghi dòng liên kết thanh toán (2026-12-22 — xem B.3 mục 5); siết xoá phiếu lương chỉ từ đã huỷ + nút Xác nhận cho phiếu nháp cùng ngày theo góp ý người dùng; xác nhận lại phiếu đã trả trọn tự về Đã trả (suy từ đối soát) + ngoại lệ đối soát tay cặp thanh toán lương ↔ phiếu lương (2026-12-22 — B.3 mục 5, B.15 mục 5); nâng cấp INV/BILL ngang luồng phiếu lương (2026-12-22 — xem B.4 mục 5): INV/BILL đã ghi sổ đưa về nháp gỡ đối soát với chứng từ thanh toán liên quan (chứng từ thanh toán giữ nguyên, còn liên kết để đối soát lại khi ghi sổ lại — nút Đối soát lọc sẵn ứng viên `open-items?invoiceId=` hoặc nút Thanh toán tạo thanh toán mới `?invoiceId=` ở F-21, mirror hai nút trên phiếu lương; khác INV/BILL ở chỗ chính là bút toán nên không có đối tượng thứ hai như phiếu–SLR), hoá đơn/bill nháp sửa/thêm/xoá được dòng sản phẩm ngay ở tab Chi tiết hoá đơn (`PUT /api/invoices/{id}/lines` — BE tính lại thuế/tổng/dòng công nợ và tái sinh định giá kho COGS/152 khớp dòng; số lượng quant không đổi qua hoá đơn, chỉ qua phiếu nhập/xuất; sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho, ngoại lệ `invoiced_qty` dòng đơn bán liên kết theo delta); chuyển sinh COGS/pdiff của INV/BILL từ lúc sửa nháp sang lúc ghi sổ và xoá khi về nháp, COGS liên kết thiếu move đã định giá rơi xuống giá chuẩn (2026-12-22, đo live Odoo txu3 + mã nguồn 20.0 — quant không bao giờ đổi qua hoá đơn khi có Inventory, xem B.4 mục 5/9/10); khép kín định giá kho cả hai chế độ periodic + real_time (2026-12-23): INV tạo từ đơn bán và BILL tạo từ đơn mua không còn sinh COGS/pdiff ở nháp, refund sinh định giá đảo chiều lúc ghi sổ, fallback đơn giá vốn theo cost method FIFO/AVCO — Odoo 20 cũng không còn `stock_valuation_layer` (đã bỏ từ bản 19; định giá chạy từ giá trị `stock.move`, ERP replay từ cùng nguồn này nên không phải điểm thiếu) và ERP chưa mô hình hoá tài khoản định giá theo vị trí kho (dữ liệu hiện tại không khai báo nên không phát sinh số), xem B.4 mục 5/9/10; bổ sung cảnh báo chênh lệch lượng hoá đơn so với đơn gốc/phiếu nhập-xuất (BE `quantityWarnings` lúc đọc + tô cam ô đã lập hoá đơn vượt đã giao/đã nhận ở chi tiết đơn — tính năng ERP tự thêm, Odoo không có, không chặn ghi sổ) và ma trận tình huống mua/bán/kho/hoá đơn/thanh toán/closing theo cả hai chế độ kèm ví dụ số thật core mixed 2026-12-23 — xem B.4 mục 5/10 và C.4; ERP **chưa** đúng hoàn toàn Odoo ở closing (location reclassification theo vị trí kho + resolve tài khoản theo category cha là phần còn lại; fallback variation account đã bổ sung cùng ngày theo `_get_stock_valuation_account_vals` của Odoo 20, còn `stock_valuation_layer` thì Odoo 20 cũng không có nên không tính là thiếu — danh mục TODO ở `PROJECT_MEMORY.md` mục 13 lượt 2026-12-23).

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
| F-24 | Tổng quan ngày nghỉ (lưới tháng + hộp thoại ngày) | Nhân sự | `/hr/time-off` | B.23 |
| F-25 | Ngày nghỉ (danh sách + chi tiết/tạo) | Nhân sự | `/hr/leaves` | B.24 |
| F-26 | Phân bổ ngày nghỉ (danh sách + chi tiết/tạo) | Nhân sự | `/hr/leave-allocations` | B.25 |
| F-27 | Loại thời gian (Time Types, danh sách + chi tiết/tạo) | Nhân sự | `/hr/time-types` | B.26 |
| F-28 | Lịch làm việc (Working Schedules, danh sách + chi tiết/tạo) | Nhân sự | `/hr/working-schedules` | B.27 |
| F-29 | Cấu trúc lương (danh sách + chi tiết/tạo + tab quy tắc nhúng) | Nhân sự | `/hr/payroll-structures` | B.28 |
| F-30 | Quy tắc lương (danh sách + chi tiết/tạo) | Nhân sự | `/hr/salary-rules` | B.29 |
| F-32 | Nhóm quy tắc lương (danh sách + chi tiết/tạo) | Nhân sự | `/hr/salary-rule-categories` | B.31 |
| F-33 | Loại nhân viên (danh sách + chi tiết/tạo) | Nhân sự | `/hr/employee-types` | B.32 |
| F-34 | Vị trí công việc (danh sách + chi tiết/tạo) | Nhân sự | `/hr/job-positions` | B.33 |
| F-35 | Phòng ban (danh sách + chi tiết/tạo) | Nhân sự | `/hr/departments` | B.34 |
| F-36 | Chạy kiểm thử (run core toàn bộ + extension từng bước N(x)) | Tài liệu | `/demo/chaykiemthu` | B.35 |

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
sau wordmark trạng thái trên hàng trên cùng — các nút hành động/Lưu nằm ở hàng ngay dưới wordmark (Ngày nghỉ/Phân bổ cũng theo mẫu cột này từ 2026-12-19); phiếu lương chi tiết: sau wordmark; trang Chấm công: cuối cụm
điều khiển tháng trên hàng tiêu đề. Từ 2026-12-19 mọi hàng tiêu đề chứa nút này đều căn trên (`alignItems: 'flex-start'` — mẫu trang Bút toán, gồm cả cụm nút phải ở chi tiết master-data, nút sau nút Tạo ở trang Tạo phiếu lương và cụm nút Tạo mới ở trang Danh mục) nên nút luôn ghim ở góc phải trên cùng, đứng đúng một vị trí ở cả trang danh sách lẫn chi tiết/tạo mới khi chuyển qua lại. Mọi nút đều **chỉ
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
theo danh mục F-01…F-35 gồm cả bốn trang Báo cáo kế toán, các trang con (chi tiết/tạo mới) vẫn lấy tên trang gốc;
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
cột là từng ngày trong tháng, ô hiện giờ làm thường + tăng ca,
ngày nghỉ theo lịch được tô mờ. Bấm ô ngày có chấm công mở hộp thoại nổi (`DraggableDialog`)
xem/sửa/xoá từng ca trong ngày. Từ 2026-12-19 BE phân loại ngày công ngay ở endpoint đọc
(`attendances/search` + chi tiết) bằng bản dry-run của đường validate theo `hr.time.rule` — FE hiển
thị giờ thường/tăng ca theo loại công theo số BE trả, không tự suy phân loại nữa; giờ thiếu
(`dayMissingHours`) BE vẫn trả nhưng FE không hiển thị trên trang này theo yêu cầu người dùng.
Tiền đề: BE có `attendances/search` dạng `PageResponse` và hai model lịch làm việc
(`resource-calendar-attendances`, `resource-calendar-leaves`).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Chấm công. URL `/hr/chamcong`. Bấm ô ngày có chấm công
mở hộp thoại xem/cập nhật chấm công đó ở chế độ tương ứng (bổ sung 2026-12-21): ô có chấm công thì xem/sửa mọi ca trong ngày ở một danh sách duy nhất (không còn tabs theo loại công); ô ngày làm việc trống thì dùng luôn chính hộp thoại xem/cập nhật này để tạo ca mới — thân hộp thoại là một thẻ ca chưa lưu trong cùng khung thanh tiêu đề + thẻ tổng giờ, không gắn thêm khối tạo ca nào vào dưới các ca đã có (bám hành vi bấm ô trống/nút Mới trên gantt Odoo, xem mục 13 bộ nhớ); ngày nghỉ theo lịch không mở. Vào từ chi tiết phiếu lương (F-03, tab Chứng từ liên quan) với query `?employeeId=&month=&payslipId=`, trang chuyển sang chế độ lọc-theo-phiếu: khóa đúng nhân viên đó + đúng tháng của phiếu (nút chuyển tháng/ô chọn tháng disabled, chỉ tải ca của nhân viên đó, lưới chỉ còn hàng của nhân viên đó) và hiện banner ngữ cảnh phiếu (tên phiếu/nhân viên/kỳ đọc từ API phiếu) kèm nút quay lại phiếu — định dạng lưới tháng và hộp thoại ngày giữ nguyên như trang chấm công này.

**3. Giao diện.**

```
Header: [◀ tháng ▶] [Tải lại icon]  Tháng 06/2026
┌ Bảng lưới tháng (bọc trái/phải/trên, cuộn ngang khi hẹp) ──────────────┐
│ Nhân viên (ghim trái) │ 01  02  ...              │ Tổng tháng           │
│ Tên nhân viên         │ 8 +1 ...                 │ ...                  │
│ Tổng tháng            │ tổng ngày   (ô hôm nay ở chân bảng không tô cam)│
└──────────────────────────────────────────────────────────────────────┘
Hộp thoại ngày (kéo-thả; cao theo nội dung: ngày trống 314px, ngày có ca ~192px nền + hàng trạng thái + ~161px mỗi ca trong ngày, kẹp khung nhìn):
thanh tiêu đề gồm tên nhân viên + ngày đầy đủ; đầu nội dung hai thẻ
tổng giờ (thường/tăng ca) canh phải kèm thẻ “Nghỉ theo lịch” khi BE phân loại > 0, cách mép trên ~16px;
  hàng trạng thái của cả ngày (nút icon trái — wordmark 30px phải);
  thẻ ca: Giờ vào/Giờ ra + Nghỉ giữa ca (giờ) + Lưu/Xóa (cụm nút kéo lên 8px so với trước; dòng “Phân loại BE: …” của ca đã bỏ theo yêu cầu người dùng);
  ngày trống không có hàng trạng thái: thân hộp thoại là dòng gợi ý + một thẻ ca chưa lưu để tạo mới trong cùng khung trên (ngày đã có ca chỉ có các thẻ xem/sửa, không gắn thêm khối tạo ca) — hộp thoại không dùng Alert thông báo nào (lỗi hiện bằng window.alert của trình duyệt, thành công phản ánh qua wordmark/số liệu tại chỗ) để chiều cao form không đổi và không xuất hiện thanh cuộn dọc; một ca kèm trường Nghỉ giữa ca vừa khung, nhiều ca vượt khung nhìn mới cuộn trong. Dữ liệu ERP đã chuẩn hoá 2026-12-21 còn đúng một dòng chấm công mỗi nhân viên-ngày (17 ngày hai dòng được hợp nhất bằng API chấm công chính thức, tổng giờ từng ngày/tháng không đổi, đoạn OT vật chất hoá giữ nguyên) và đã đồng bộ sang Odoo bằng endpoint `/sync-payroll-inputs-to-odoo`.
```

Màu ô: ngày nghỉ theo lịch nền primary alpha 0.10 (sáng)/0.22 (tối); hôm nay nền cam nhạt
`warning` alpha 0.18/0.28 ở header + thân bảng; tăng ca hiện đỏ `+x`. Hover chỉ từng ô ngày
(ngoại lệ có chủ đích so với hover theo dòng của các báo cáo). Tooltip ô: chữ trắng tường minh
trên nền tối, hiệu ứng Grow của MUI đã tắt qua theme (`slotProps.transition` timeout 0 ở
`src/@core/theme/overrides/tooltip.ts`) nên tooltip hiện ngay ở kích thước cuối, text không co giãn/
dịch chuyển một nhịp rồi mới ổn định — tổng ngày công thường dạng giờ–phút, tăng ca theo TỪNG LOẠI CÔNG BE phân loại
khi có đoạn đã phân loại (vd “Làm thêm giờ: 1 giờ”), dòng “Nghỉ theo lịch” khi > 0,
thêm dòng “Ngày nghỉ theo lịch làm việc” khi là ngày nghỉ.

**4. Cách thao tác.** Chọn tháng (nút trước/sau hoặc picker) → lưới tải lại; bấm nút Tải lại (icon
refresh 32px) → tải tươi; rê chuột ô ngày → tooltip chi tiết; bấm ô có chấm công → hộp thoại ngày:
sửa giờ vào/ra và nghỉ giữa ca (giờ, như trường Break Duration trên form Odoo)
(tổng giờ cập nhật ngay trên thẻ tóm tắt) → Lưu từng ca; ô ngày làm việc trống dùng luôn hộp thoại này để tạo ca mới (một thẻ ca chưa lưu trong thân hộp thoại — Lưu bằng POST ở trạng thái Nháp, lưu xong hộp thoại chuyển sang xem/sửa ca vừa tạo; lỗi chồng giờ từ BE hiện nguyên văn bằng thông báo của trình duyệt (window.alert) như thông điệp chặn tạo trùng của Odoo — hộp thoại không dùng Alert nên chiều cao form không đổi); bấm Xác nhận/Từ chối (icon tích/cấm 28px)
→ đổi trạng thái mọi ca trong ngày; Xoá ca → xác nhận trong thẻ; đóng hộp thoại → lưới tải lại tháng.

**5. Nghiệp vụ & quy tắc.**
- FE tính ngày nghỉ **đúng như `AttendanceService.expectedHours` của BE**: tổng `duration_hours`
  theo thứ trong tuần trong dòng lịch tuần của nhân viên (rơi xuống mặc định Thứ Hai–Thứ Sáu 8h
  khi tổng = 0), trừ phần bị chắn bởi lễ chung (`resource_calendar_leaves`, `resource_id` null)
  giao với ngày đó = ngày nghỉ. Header cột của ngày nghỉ chung dùng màu `text.secondary` + nền
  header đậm hơn; nghỉ theo lịch riêng từng nhân viên chỉ thể hiện ở ô thân bảng.
- Ô ngày hiện giờ làm thường/tăng ca theo **phân loại phía BE** (`normalWorkHours`,
  `classifiedOvertimeHours` kèm `classificationSource` trên từng bản ghi): BE tự
  phân loại cả ngày công ở đường đọc bằng dry-run của đường validate theo `hr.time.rule`
  (precedence như payroll: ca gắn loại tăng ca tường minh → toàn bộ là tăng ca; ca thường ưu tiên
  đoạn OT đã vật chất hoá ở `hr_leave`/`resource_calendar_leaves` (`count_as='working_time'`); không
  có thì tính lại phần vượt giờ chuẩn đã điều chỉnh trừ tolerance theo rule khớp đầu tiên) — đường
  đọc **không ghi** `hr_leave`/`resource_calendar_leaves` và không lỗi khi rule không khớp/loại công
  của rule thiếu (`unclassified` → FE quay về Σ(worked − overtime) đã lưu như cũ). Giờ thiếu của
  ngày phía BE (`dayMissingHours` = giờ chuẩn đã điều chỉnh − giờ thường đã phân loại, không âm)
  vẫn được endpoint trả về nhưng FE không hiển thị trên lưới, tooltip hay hộp thoại ngày của trang
  này theo yêu cầu người dùng; giờ bị nghỉ lịch chặn hiện riêng (`blockedLeaveHours`). Rule cửa sổ giờ
  `day`/`exceed` (2026-12-19, hướng Hybrid sau khi đo live Odoo txu3: `schedule_day` cắt OT theo tổng
  thời lượng tích luỹ, không theo khung giờ) chạy thêm trên các phần ca đã tách — đoạn trong cửa sổ
  (vd ca đêm 22:00–06:00 theo `timing_start`/`timing_stop`, lọc theo loại đầu vào) trả trong
  `workSegments[]` với `kind="window"` kèm `ruleName`, **không** cộng vào tổng tăng ca của ngày;
  FE hiện riêng ở tooltip (“Night Work (22:00 - 24:00): …”). Dòng “Phân loại BE: …” trong thẻ ca đã bỏ theo yêu cầu người dùng 2026-12-19 (phân loại vẫn thể hiện ở thẻ tổng đầu hộp thoại; bỏ dòng này cũng là nguyên nhân chính giúp một ca vừa khung hết thanh cuộn dọc).
  Hộp thoại ngày không còn tabs theo loại công (bỏ theo yêu cầu người dùng 2026-12-21): mọi ca trong ngày
  hiện ở một danh sách duy nhất bất kể phân loại — phân loại của BE vẫn thể hiện ở thẻ tổng đầu hộp thoại
  (giờ thường/tăng ca tách riêng) và tooltip ô trên lưới; phần tăng ca của ca không có dòng phân loại riêng
  trong thẻ ca (đã bỏ từ 2026-12-19).
- Hộp thoại ngày: trạng thái của **cả ngày** chỉ có Nháp/Đã xác nhận (wordmark 2 đoạn,
  cao 30px, mẫu phiếu lương). “Từ chối” chỉ hiện khi đã xác nhận và **gửi `draft`** (không tồn tại
  trạng thái refused trên wordmark). Chỉ một nút hành động tồn tại tại một thời điểm.
- Giờ hiển thị/nhập theo giờ VN (UTC+7), gửi BE đổi ngược về chuỗi UTC naive (BE lưu naive UTC);
  ca qua nửa đêm (giờ ra ≤ giờ vào) hiểu là ngày kế tiếp. Khi PUT luôn gửi lại `workEntryTypeId`,
  `state`, `validatedOvertimeHours` hiện có để không mất loại công/trạng thái/tăng ca đã duyệt.
- BE: `limit` kẹp tối đa 200/lần gọi nên FE lặp offset theo `totalCount` lấy đủ tháng;
  `state` NULL trong DB được coalesce thành `draft` khi đọc/lọc. Giờ chuẩn kỳ vọng của từng
  nhân viên (`expected_hours` khi tạo/sửa chấm công và khi sinh ngày công phiếu lương) còn bị
  trừ bởi nghỉ lịch gắn riêng nhân viên (projection của đơn đã duyệt) ngoài lễ toàn công ty —
  bổ sung 2026-12-17 theo `resource.calendar.get_working_hours_of_date` của Odoo; tô mờ trên
  lưới phía FE vẫn theo thứ trong tuần + lễ chung như cũ.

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
    FE->>BE: PUT attendances/{id} (lưu ca / đổi trạng thái cả ngày)
    FE->>BE: DELETE attendances/{id} (xoá ca, đã xác nhận)
    FE->>FE: tải lại lưới tháng sau khi lưu/xoá xong
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/attendances/search` | mọi tham số tuỳ chọn (`employeeId, dateFrom/dateTo, state, workEntryTypeId, ...`), `limit≤200` | `PageResponse{items,totalCount,...}` **không envelope**; lặp offset tới đủ `totalCount`; mỗi dòng kèm `employeeName, expectedHours, overtimeHours, state...` và (từ 2026-12-19) phân loại ngày công dry-run theo `hr.time.rule`: `normalWorkHours, classifiedOvertimeHours, overtimeWorkEntryType{Id,Code,Name}, classificationSource, day{Worked,Scheduled,Expected,NormalWork,ClassifiedOvertime,Missing}Hours, blockedLeaveHours, workSegments[]` — bản BE cũ thiếu các trường này thì FE giữ công thức cũ; `dayMissingHours` (giờ thiếu của ngày) BE vẫn trả nhưng FE không hiển thị trên bảng chấm công |
| `GET /api/config/resource-calendar-attendances` | `limit=500` (tải gần toàn bộ để tra theo `resource_calendar_id`) | Envelope `{data:{items}}`; dòng `dayofweek` 0=T2..6=CN + `duration_hours` |
| `GET /api/config/resource-calendar-leaves` | `limit=500` | Lễ chung `resource_id` null để tính ngày nghỉ toàn công ty |
| `PUT /hrm/hr/attendances/{id}` | Giờ UTC naive + field giữ nguyên như mục 5 | Lưu ca/đổi trạng thái cho mọi ca trong ngày (tuần tự); lỗi hiện bằng `window.alert` (hộp thoại không dùng Alert) |
| `DELETE /hrm/hr/attendances/{id}` | — | Xoá ca sau xác nhận |

**8. Thành phần & file chính.** `BangChamCong.tsx`, `AttendanceDayDialog.tsx`,
`attendanceUtils.ts` (đổi giờ VN↔UTC), `DraggableDialog.tsx` (cửa sổ kéo-thả dùng chung).

**9. Kiểm chứng nhanh.** Chọn tháng 06/2026: cuối tuần/lễ tô mờ đúng lịch `40 hours/week`;
mở ô 01/06/2026 của nhân viên có ca thường + tăng ca riêng, sửa rồi Lưu không đổi giờ —
sau tải lại ô và tổng không đổi, dòng tăng ca còn nguyên. Lưu ý BE cần khớp bản có
`expected_hours=0` cho ca tăng ca riêng, nếu không Lưu sẽ làm mất dòng tăng ca (xem mục 11.1 bộ nhớ).

**10. Giới hạn.** Ô trống ngày làm việc dùng luôn hộp thoại xem/cập nhật ngày để tạo ca mới (một thẻ ca chưa lưu trong thân hộp thoại — 2026-12-21; ngày đã có ca không có khối tạo ca gắn kèm nên không thêm ca thứ hai từ hộp thoại này); hộp thoại vẫn giữ thiết kế FE (wordmark trạng thái cả ngày, không tabs theo loại công) thay vì form một bản ghi của Odoo — khác mẫu trình bày, không khác dữ liệu/luồng lưu;
hai endpoint lịch mới cần BE đã restart mới trả 200, trước đó FE rơi xuống mặc định T2–T6.
Phân loại ở đường đọc áp rule `schedule_day`/`exceed` + cửa sổ giờ `day`/`exceed`
(2026-12-19, hướng Hybrid theo đúng hành vi Odoo đã đo live); rule `less_than`,
`schedule_week`/`week` chưa áp và payroll chưa tách dòng premium theo cửa sổ giờ. Cần
**restart JVM BE** mới có phân loại live.

---

### B.3 F-03 — Phiếu lương

**1. Tổng quan.** Quản lý phiếu lương: danh sách có chọn nhiều để **trả lương hàng loạt**;
chi tiết chỉ đọc theo mẫu form `hr.payslip` của Odoo (wordmark trạng thái, 5 tab bảng) kèm
**vòng đời ngược ở header** (đưa về nháp/huỷ/xoá từ 2026-12-22 — xử lý cả bút toán lương và thanh
toán liên quan); tạo phiếu mới. Tiền đề: BE có các endpoint đọc phiếu lương (`PayslipController` +
`PayslipQueryService` là phần BE xây riêng cho đợt này vì ERP gốc thiếu API đọc) và vòng đời ngược
(`PayslipLifecycleService` + 3 endpoint mới — **cần khởi động lại JVM** mới có hiệu lực).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Phiếu lương. URL `/hr/payslips`,
`/hr/payslips/[id]`, `/hr/payslips/create`.

**3. Giao diện.**

```
Danh sách: header chỉ tiêu đề; toolbar [Tải lại][Tạo phiếu] [ô tìm kiếm] [lọc Trạng thái] [Trả lương (n)]
           bảng + checkbox chọn nhiều + dòng tổng chân bảng (phân trang client-side PaginationTXU)
Chi tiết (đọc):
  ┌ Dòng 1: [← 28px] Tên nhân viên #id ................. wordmark draft→validated→paid→cancel (28px, canh phải; cancel là đoạn thứ tư trong wordmark — trạng thái lưu DB — không còn chip riêng)
  │ Dòng 2 (cách 8px): "Payslip ... · Kỳ ..." (trái, dòng riêng dưới nút quay lại)
  │                    [✔ Xác nhận][💵 Thanh toán][🔗 Đối soát][↩ Đưa về nháp][🚫 Huỷ][🗑 Xoá] (IconButton 36px theo trạng thái, từ 2026-12-22; phiếu nháp hiện Xác nhận + Huỷ; Thanh toán/Đối soát chỉ ở phiếu đã xác nhận còn phải trả, Đối soát chỉ khi có cặp dòng ứng viên)
  │                    Thực nhận (h4) | Ngày công trả lương · giờ (phải, dưới wordmark, canh trái)
  │ Tabs: Ngày công | Tính lương | Nhập liệu | Chứng từ liên quan | Thông tin khác
  │   - Ngày công/Tính lương/Nhập liệu: bảng 0.8rem, số canh phải, chip Có trả/Không trả
  │   - Chứng từ liên quan: các bảng chính (không đoạn mô tả thêm) — khối "Chấm công của phiếu lương này"
  │     (**bảng một dòng tổng quan như bảng bút toán bên dưới** — Nhân viên | Kỳ chấm công | Số ca | Tổng giờ làm
  │     việc | Giờ thường | Tăng ca | bấm dòng tới trang chấm công đã khóa đúng nhân viên/tháng của
  │     phiếu hiện tại mang `employeeId/month/payslipId`); khối "Bút toán
  │     liên quan" (**bảng một dòng theo mẫu bảng Thanh toán liên quan ở tab Thông tin chung của chi tiết INV** —
  │     Số bút toán | Ngày bút toán | Sổ nhật ký | Nguồn gốc | Tổng tiền | Trạng thái | bấm dòng mở chi
  │     tiết bút toán; phiếu chưa có moveId thì diễn giải vì sao chưa có thay vì ô trống); khối "Thanh
  │     toán lương": dòng trạng thái thanh toán tại phiếu (Chưa trả/Trả một phần/Đã trả + Đã trả/Còn phải
  │     trả từ DTO) + nút Tạo chứng từ thanh toán lương khi còn phải trả (mở F-21 chọn sẵn phiếu này) +
  │     bảng "Chứng từ thanh toán lương" (số chứng từ/ngày/sổ/số tiền/đã đối soát với phiếu này/trạng thái,
  │     bấm dòng mở chi tiết Chứng từ thanh toán)
  │   - Thông tin khác: lưới 1→2→3 cột các ô chỉ đọc (xs=12 sm=6 md=4, spacing 4); ô Bút toán hiện tên thật
  │     `SLR/... (#id)`, ô Sổ nhật ký hiện tên sổ, thêm ô Ngày trả lương + 3 ô Trạng thái thanh toán/
  │     Đã trả lương/Còn phải trả lương (BE suy tại thời điểm đọc, thiếu dữ liệu hiện "—")
  └
```

Trạng thái lạ thật sự (ngoài draft/validated/paid/cancel) hiện thêm chip trạng thái nguyên giá trị, cao 28px.

**4. Cách thao tác.** Danh sách: tìm theo `q`, lọc trạng thái, tick nhiều phiếu → nút “Trả lương (n)”
gửi hàng loạt (mở chọn sổ nhật ký tuyến? — payload gồm `journalId` tải từ `/api/config/journals`),
nút Tạo phiếu → màn hình tạo. Chi tiết: xem 5 tab; dòng mô tả chỉ hiện khi phiếu đã tải xong. Tab Chứng từ
liên quan: xem hai bảng chính — tổng quan chấm công kỳ phiếu và bút toán lương; bấm dòng chấm công (hoặc icon
mở ở cuối dòng) → `/hr/chamcong?employeeId=&month=<tháng bắt đầu kỳ>&payslipId=` (trang chấm công khóa đúng
nhân viên/tháng của phiếu, banner ngữ cảnh phiếu + nút quay lại phiếu), bấm dòng bút toán liên quan →
chi tiết bút toán của phiếu.
Tạo mới: nhập nhân viên/kỳ/dòng nhập liệu rồi gửi — mỗi dòng nhập liệu bắt buộc `inputTypeId` dạng số
nguyên dương, FE chặn trước khi gửi (dòng đã chạm mà thiếu/sai `Input Type ID` báo lỗi tiếng Việt ngay
trên form, không gửi `inputTypeId=null` để BE trả 400 "Payslip input type is required").
Vòng đời ngược (2026-12-22, ở dòng 2 cạnh khối Thực nhận): nút **Xác nhận** (`tabler-check`) và **Huỷ**
(`tabler-ban`) hiện khi phiếu `draft`; **Đưa về nháp** (`tabler-arrow-back-up`) khi `validated`/`paid` — **không** khi `cancel` (từ 2026-12-22: `cancel` là trạng thái cuối chỉ còn Xoá, xem mục 5);
**Xoá** (`tabler-trash`) chỉ khi `cancel` (phải huỷ trước như vòng đời Bút toán) — bấm nút mở hộp xác nhận nêu rõ hậu quả lên bút toán lương và thanh toán liên quan
(xoá liệt kê cả số/tên chứng từ thanh toán bị xoá kèm đọc từ `relatedPayments`), xác nhận mới gọi API;
lỗi BE hiện nguyên văn trong hộp, thành công tải lại phiếu (xoá xong quay về danh sách).
Thanh toán/Đối soát (cùng hàng nút trên, không qua hộp xác nhận vòng đời): nút **Thanh toán** (`tabler-cash`, chỉ phiếu đã xác nhận còn phải trả) đưa thẳng sang form thanh toán của phiếu này ở F-21; nút **Đối soát** (`tabler-link`, chỉ khi có cặp dòng ứng viên theo `open-items?payslipId=`) đưa sang trang Đối soát đã gắn sẵn tên phiếu lên ô tìm kiếm và lọc đúng hai dòng ứng viên (xem mục 5).

**5. Nghiệp vụ & quy tắc.**
- Danh sách vẫn phân trang **client-side** (`PaginationTXU` cắt mảng đã tải) — ngoại lệ duy nhất
  chưa chuyển sang sườn server vì chờ BE `search` có `total`+limit/offset (nay BE search đã có
  `offset/limit` + `PageResponse`; chuyển đổi là việc còn lại của đợt sau — ghi ở mục 10).
- Chi tiết là **chỉ đọc** (ERP chưa có API sửa/tính lại Compute/Validate) nên không có nút Lưu; ngoại lệ
  là vòng đời ngược ở mục 5 dưới đây.
- `sumWorkedPaidDays` (hiển thị “Ngày công trả lương”) phía BE tính từ các dòng `is_paid=true`.
- Cột/ô “Cấu trúc lương” (danh sách + tab Thông tin khác ở chi tiết) hiện `structName`/`structId` BE trả về:
  ưu tiên cấu trúc của chính phiếu còn tồn tại; phiếu cũ trỏ tới cấu trúc đã bị xoá (vd `struct_id=3`) thì
  BE rơi xuống cấu trúc gắn **trực tiếp trên nhân viên** (`hr_employee.structure_id`) — hiện **không còn
  resolve qua loại cấu trúc** (`hr_payroll_structure_type.default_struct_id`) như trước. FE không tự resolve
  (không gọi danh mục loại cấu trúc ở trang phiếu lương). Bản BE trước đợt sửa outer join này trả HTTP 500
  cho cả danh sách/chi tiết khi gọi tới `getName()` trên proxy cấu trúc đã bị xoá; bản đã sửa (đã chạy live)
  trả 200 và phiếu cũ nhận `structName` của cấu trúc trực tiếp trên nhân viên.
- Wordmark nhãn là giá trị `state` thô của BE (`draft/validated/paid/cancel` — 4 đoạn gồm cả `cancel` lưu DB, biến thể cũ `cancelled` gộp vào đoạn `cancel`) theo đúng dữ liệu thật.
- Cột Trạng thái ở danh sách dùng wordmark dùng chung `ListStatusWordmark` (cùng định dạng Bút toán B.4) hiện
  giá trị `state` API trả đã ép chữ thường, không map nhãn qua `payslipStateMeta` (hàm meta đó chỉ còn dùng cho chip dự phòng
  ở chi tiết).
- Tab Chứng từ liên quan (bổ sung 2026-12-21) chỉ đọc từ API sẵn có, không sửa BE:
  FE tải chấm công của nhân viên trong kỳ phiếu qua `attendances/search` (lặp trang 200 tới đủ `totalCount`) và
  chi tiết bút toán qua `journal-entries/{moveId}` ngay trong lượt tải phiếu; lỗi từng nguồn phụ chỉ hiện Alert
  vàng trong tab (chưa tải được chấm công/bút toán), không chặn các tab còn lại. Giờ thường/tăng ca tính bằng
  `recordNormalHours`/`recordOvertimeHours` của F-02 (tôn trọng phân loại BE; chưa phân loại thì công thức cũ
  worked−overtime). Các dòng ngày công còn cộng giờ nghỉ đã duyệt/ngày lễ/giờ chuẩn lịch theo
  `PayslipWorkedDayService` nên tổng giờ hai tab có thể khác nhau — tab chỉ hiện tổng quan chấm công, FE không
  ép khớp số giữa hai tab. Bút toán lương mỗi phiếu tối đa một `move` do `PayslipAccountingService` sinh khi
  tính phiếu, `invoiceOrigin` của bút toán chính là tên phiếu; khi trả lương `PayrollPaymentService` tạo chứng
  từ thanh toán đối soát dòng phải trả trên bút toán đó — tab không tự suy chứng từ thanh toán.
- Trình bày bảng của tab Chứng từ liên quan (chỉnh theo yêu cầu người dùng 2026-12-21, mẫu là tab Thông tin
  chung của chi tiết INV ở `/accounting/entries/7`): khối chấm công là bảng một dòng tổng quan kỳ phiếu đúng
  mẫu bảng bút toán bên dưới (nhân viên/kỳ/số ca/tổng giờ làm việc/giờ thường/tăng ca,
  bấm dòng tới trang chấm công lọc-theo-phiếu mang `employeeId` + tháng bắt đầu kỳ + `payslipId` theo F-02
  mục 2) — các đoạn mô tả thêm (chuỗi sinh chứng từ đầu tab, đoạn giải thích cơ chế sinh bút toán/trả lương,
  dòng phân bổ OT, dòng chênh lệch nghỉ/lễ) đã bỏ theo yêu cầu người dùng 2026-12-21, chỉ giữ hai bảng chính
  và Alert khi nguồn phụ tải lỗi. Khối bút toán là bảng một dòng đúng cấu trúc bảng Thanh toán liên quan của INV (tiêu đề bảng riêng,
  số chứng từ đứng đầu, tổng tiền canh phải, trạng thái dùng nguyên giá trị API, bấm cả
  dòng mở chi tiết); tải chi tiết bút toán lỗi thì dòng vẫn dựng từ các trường trên phiếu (`#moveId`, ngày ghi
  sổ, `#journalId`, tên phiếu) kèm Alert vàng.
- **Trạng thái thanh toán tại phiếu + thanh toán lương nhiều lần** (bổ sung 2026-12-21 theo yêu cầu người dùng,
  chi tiết luồng tạo chứng từ ở B.20 mục 5): DTO summary (cả search lẫn chi tiết) kèm `amountPaid`/
  `amountRemaining`/`paymentStatus` (`not_paid`/`partial`/`paid`) do `PayslipQueryService` suy tại thời điểm
  đọc từ các partial còn sống trên dòng phải trả 334* của bút toán lương — đối soát nội bộ trong cùng bút toán
  lương (khấu trừ) không tính là đã trả bằng tiền; phiếu chưa có bút toán đã ghi sổ/dòng phải trả thì cả ba
  trường null. Khác hoá đơn (trạng thái thanh toán nằm trên bút toán INV/BILL dạng dải băng — B.4), trạng thái
  thanh toán lương hiển thị tại chính phiếu: cột **Thanh toán** ở danh sách (tách khỏi cột Trạng thái vòng đời
  phiếu — phiếu trả một phần hiện "Trả một phần" trong khi cột Trạng thái vẫn validated), 3 ô chỉ đọc ở tab
  Thông tin khác, và trong tab Chứng từ liên quan: dòng tổng hợp đã trả/còn phải trả + nút **Tạo chứng từ thanh
  toán lương** khi còn phải trả (mở `/accounting/customer-payments/create?payslipId={id}`, form tự chọn sẵn phiếu
  này ở chế độ thanh toán lương) + bảng **Chứng từ thanh toán lương** từ `relatedPayments` của chi tiết bút toán
  lương (mỗi chứng từ một dòng, bấm dòng mở F-21; chưa có thì dòng chữ “Chưa có chứng từ thanh toán lương nào đã
  đối soát với phiếu này.”). Trả lương hàng loạt cũ (`POST /payslips/pay`) giữ nguyên — luôn trả toàn bộ phần
  còn lại; luồng một-phiếu-nhiều-lần ở F-21 cho phép trả từng phần (tích lũy cùng các partial sẵn có).
  Wordmark vòng đời phiếu (draft/validated/paid/cancel) vẫn là `state` lưu: trả trọn qua F-21/đợt trả/đối soát ⇒ `paid` +
  `paidDate`; sửa/huỷ bút toán thanh toán ở trang Bút toán làm gỡ đối soát thì số đã trả/còn trả suy lại đúng
  ngay và `PayslipPaymentStateSynchronizer` đồng bộ ngay trong cùng transaction gỡ đối soát (phiếu đang
  `paid` mà còn phải trả tụt về `validated` + bỏ `paidDate`) — từ 2026-12-22, xem P0-1 ở mục 10; xoá chứng
  từ qua F-21 thì BE hoàn phiếu về validated khi còn phải trả; các nút vòng đời ngược ở bullet dưới đồng
  bộ state tại chỗ nên không để lệch đó.
- **Vòng đời ngược phiếu lương — đưa về nháp / huỷ / xoá** (bổ sung 2026-12-22 theo yêu cầu người dùng,
  rà soát Odoo txu3 + ERP trước khi xây): Odoo 20 chỉ có nút Set to Draft ở trạng thái `cancel`, Cancel bị
  chặn ở `validated` ("Cannot cancel a payslip that is done."), xoá chỉ ở `draft`/`cancel` và không tự xoá
  bút toán/thanh toán; ERP khác Odoo ở chỗ bút toán lương cũ sinh ra **đã ghi sổ** (kể cả phiếu nháp theo đợt — từ P1-1 2026-12-22 SLR mới sinh nháp như Odoo, chỉ ghi sổ khi Validate/tạo lẻ auto-validate; dữ liệu cũ giữ nguyên)
  nên cả ba thao tác đều kéo theo bút toán `move_id` (nạp qua DAO theo id — phiếu tham chiếu treo tới bút
  toán đã xoá bỏ qua bước bút toán thay vì 500). FE chỉ gate nút theo `state` BE trả (ép chữ thường,
  `done`/`verify` tính như `validated`), BE `PayslipLifecycleService` là nguồn chốt trong một transaction:
  - *Xác nhận* (`POST /{id}/validate`, bổ sung cùng ngày theo góp ý người dùng — phiếu nháp phải có nút
    xác nhận thay vì chỉ xoá): chỉ từ `draft` (đúng nút Validate/`action_payslip_done` của Odoo) → phiếu
    `validated`, bút toán lương bảo đảm đã ghi sổ (đang nháp/dangling thì ghi sổ/sinh mới qua
    `JournalEntryService.post`/`PayslipAccountingService.createAccountingMove`, giữ số chứng từ và đối soát
    còn sống). Validate không tự tính lại lương — muốn tính lại phiếu nháp thì dùng Compute riêng (nút calculator ở header chi tiết phiếu draft, P1-2: `POST /{id}/compute` sinh lại ngày công/dòng lương/SLR nháp mới, chỉ draft + SLR nháp chưa đối soát ngoài — xem mục 10). Phiếu **luôn** về `validated` + bỏ `paidDate` — từ 2026-12-22 (đảo quyết định cùng ngày, góp ý người dùng): `paid` phải do quá trình thanh toán/đối soát phát sinh, không do Xác nhận suy từ đối soát còn sống (kể cả khi còn sót đối soát ngoài đủ trọn — vd SLR được đưa về nháp ở trang Bút toán thay vì qua phiếu — `paymentStatus` suy vẫn đúng tiền đã đối soát và `paid` chỉ chốt khi bấm Đối soát/Thanh toán). Trả một phần cố ý
    KHÔNG thành state vòng đời (đúng Odoo: state chỉ draft/validated/paid/cancel) — phần đó đã có sẵn ở lớp
    `paymentStatus` suy (`not_paid`/`partial`/`paid`, cột Thanh toán + 3 ô chi tiết từ 2026-12-21), không cần
    thêm state `partial` mới.
  - *Đưa về nháp* (`POST /{id}/draft`): từ `validated`/`paid` (kể cả phiếu đã trả trọn — khác nút
    Odoo, theo yêu cầu người dùng) → phiếu `draft`, bỏ `paidDate` (không đụng cờ `paid` như
    `action_payslip_paid` của Odoo); đối soát với chứng từ thanh toán lương liên quan bị **gỡ** qua `DocumentReversalService.removeExternalReconcile` (chứng từ thanh toán giữ nguyên + backfill liên kết, đối soát nội bộ khấu trừ trong SLR giữ nguyên — quyết định 2026-12-22 thay quy tắc giữ nguyên đối soát trước đó: phiếu nháp còn sửa số bằng Compute/sửa dòng SLR nên đối soát cũ không còn đúng, và Xác nhận lại không được nhảy thẳng `paid`), rồi bút toán lương về nháp qua `JournalEntryService.resetToDraft` đúng
    `button_draft`. Đã `draft` thì chỉ bảo đảm bút toán
    cũng về nháp. **Phiếu `cancel` bị từ chối tường minh** (“Cannot reset a cancelled payslip to
    draft; a cancelled payslip can only be deleted” — kể cả biến thể cũ `cancelled`) từ 2026-12-22 theo
    quyết định người dùng: `cancel` là trạng thái cuối chỉ còn Xoá. Lý do đo live (ca Vo Van Tung
    12/2026, phiếu id 4): huỷ SLR đi qua `button_cancel` nên gỡ **mọi** partial còn sống — cả partial
    khấu trừ nội bộ trong SLR (BHXH 394.783) lẫn partial với chứng từ thanh toán lương (4.053.043);
    cho sống lại rồi Validate chỉ ghi sổ lại bút toán, không dựng lại được partial khấu trừ nội bộ
    (đối soát tay cấm hai dòng cùng chứng từ, chỉ đường tạo SLR mới dựng được) → residual thành gross
    4.447.826 đối mặt số net cũ 4.053.043 ở màn Đối soát. FE ẩn nút Đưa về nháp ở `cancel` và pay run
    (`confirm`/`reset` đợt qua JDBC) cũng loại phiếu `cancel` khỏi vòng đưa-về-nháp. Muốn sửa phiếu đã
    huỷ: Xoá hẳn (kèm thanh toán liên quan) rồi tạo lại. Phiếu 4 đã được phục hồi cùng ngày bằng chuỗi
    draft → Compute (số liệu khớp tuyệt đối) → Validate → huỷ bút toán của payment cũ đã gỡ đối soát →
    xoá payment cũ → đăng ký lại payment cùng số tiền/journal/ngày ⇒ `paid` đủ 4.053.043, còn phải trả 0.
    Lưu ý biên còn lại: chính bút toán SLR vẫn Đưa về nháp được ở trang Bút toán (F-04, đúng Odoo) — thao
    tác tay lên SLR đã huỷ ở đó có thể tạo lại cùng dạng lệch; không hồi sinh SLR của phiếu `cancel`.
  - *Huỷ* (`POST /{id}/cancel`): chỉ từ `draft` đúng guard Odoo (`validated` trả 400 "Cannot cancel a
    payslip that is done.", `paid` trả 400 kèm hướng dẫn đưa về nháp trước) → bút toán đi qua
    `button_draft` → `button_cancel` (gỡ mọi đối soát chạm bút toán — chứng từ thanh toán lương liên quan
    thành "đã gỡ đối soát" và xoá được ở F-21), phiếu sang `cancel`, giữ `move_id` vết kiểm toán.
  - *Xoá* (`DELETE /{id}`): chỉ từ `cancel` ("You can't delete a payslip that has not been cancelled yet;
    cancel it first." — siết lại cùng ngày theo góp ý người dùng, thống nhất quyết định vòng đời của dự án
    ở F-04 là phải huỷ trước mới xoá, chặt hơn `unlink` của Odoo vốn cho xoá cả `draft`) → xoá kèm chuỗi liên quan theo thứ tự lùi chuẩn trong một transaction: (1) gom chứng từ
    thanh toán gắn với bút toán lương — hợp nhất bảng liên kết `account_move__account_payment` (đường
    F-21 luôn ghi; đợt trả hàng loạt ghi từ bản sửa kèm đợt này ở `PayrollPaymentService.buildPayrollPayment`)
    và đối tác của partial còn sống (đợt trả cũ không có dòng liên kết) — chứng từ còn đối soát/linked với
    chứng từ KHÁC bị chặn kèm lý do, không xoá gì cả; (2) xoá từng chứng từ qua `unlinkPayment` (đúng thứ tự
    `account.payment.unlink` của Odoo); (3) xoá dòng con + phiếu (`unlinkPayslip`: input → worked days →
    lines (`slip_id`) → phiếu); (4) xoá bút toán lương qua `unlinkOrReverse("unlink")`. Sau xoá, DTO không
    còn phiếu; phiếu thuộc pay run thì tổng đợt được tính lại. Giới hạn nhận diện thanh toán đợt cũ: thanh
    toán đợt trả cũ (không dòng liên kết) chỉ tìm thấy qua partial khi còn đối soát — vì xoá nay chỉ từ
    `cancel` (đã gỡ đối soát ở bước huỷ) nên các chứng từ đợt cũ này sót lại ở F-21 dạng đã gỡ đối soát
    (huỷ bút toán thanh toán của chúng ở trang Bút toán để xoá được tại F-21 như chứng từ thường lệ);
    thanh toán từ bản sửa gắn liên kết (2026-12-22) tìm thấy qua bảng liên kết ở mọi trạng thái.
- **Hai đường từ phiếu đã xác nhận — Đối soát / Thanh toán** (chuẩn hiện hành 2026-12-22, thay cơ chế tự đối soát tại nút Thanh toán thử nghiệm cùng ngày đã gỡ bỏ; mô tả BE đầy đủ ở `ERP_API_REFERENCE.md` §6.3ter):
  - *Nút Đối soát* (`tabler-link`, header dòng 2 cạnh khối Thực nhận): chỉ hiện khi phiếu `validated`/`done`/`verify` còn phải trả **và** có cặp dòng ứng viên — FE kiểm bằng `GET /api/payments/reconcile/open-items?payslipId={id}` trong lượt tải phiếu (chế độ ứng viên ở BE: dòng phải trả 334* chiều Có còn mở của SLR + dòng Nợ 334* của payment cũ khớp nhất đủ điều kiện — đã ghi sổ, chưa có partial trên dòng Nợ, không vượt tổng còn phải trả, cùng tài khoản; khớp đúng còn phải trả thắng payment sớm nhất; xem B.15 mục 5). Bấm nút mở `/accounting/reconcile?payslipId={id}`: trang Đối soát tự gắn tên phiếu lên ô tìm kiếm và tải chế độ ứng viên (tối đa đúng cặp dòng phù hợp nhất), người dùng tích hai dòng → Đối soát → xác nhận như đối soát tay thường lệ (đóng trọn ⇒ phiếu `paid` + `paidDate`, một phần giữ `validated`); sửa ô tìm kiếm thì thoát chế độ theo phiếu. Không có ứng viên (không có payment cũ đã liên kết đủ điều kiện) thì nút ẩn — chỉ còn đường Thanh toán tạo chứng từ mới.
  - *Nút Thanh toán* (`tabler-cash`): chỉ hiện khi phiếu đã xác nhận còn phải trả; bấm là đưa thẳng sang form tạo chứng từ thanh toán của đúng phiếu này ở F-21 (`/accounting/customer-payments/create?payslipId={id}`, tự chọn sẵn phiếu ở chế độ thanh toán lương, số tiền điền sẵn bằng còn phải trả) — không qua hộp xác nhận vòng đời. Đăng ký và ghi sổ ở đó đối soát ngay trong cùng transaction (trả trọn ⇒ `paid`). Quy tắc vận hành: nếu nút Đối soát đang hiện, nên đối soát dùng payment cũ trước (hoặc xoá payment cũ đã gỡ đối soát ở F-21) rồi mới tạo payment mới, tránh tồn đọng dòng Nợ 334* của payment cũ chưa đối soát bên cạnh payment mới.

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

Luồng phụ — vòng đời ngược ở chi tiết phiếu (2026-12-22):

```mermaid
sequenceDiagram
    participant FE as FE (PhieuLuongDetail)
    participant BE as BE PayslipLifecycleService
    FE->>BE: POST /hrm/hr/payslips/{id}/validate (chỉ draft; bút toán bảo đảm đã ghi sổ)
    BE-->>FE: chi tiết phiếu vừa đổi → FE nạp lại form
    FE->>BE: POST /hrm/hr/payslips/{id}/draft (đưa về nháp; bút toán về nháp, giữ đối soát)
    BE-->>FE: chi tiết phiếu vừa đổi → FE nạp lại form
    FE->>BE: POST /hrm/hr/payslips/{id}/cancel (chỉ draft; bút toán huỷ + gỡ đối soát)
    BE-->>FE: chi tiết phiếu vừa đổi → FE nạp lại form
    FE->>BE: DELETE /hrm/hr/payslips/{id} (chỉ cancel; thanh toán liên quan → phiếu → bút toán)
    BE-->>FE: {payslipId, deleted, deletedPaymentIds} → FE về danh sách
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/payslips/search` | `q,state,employeeId,dateFrom,dateTo,sortBy,sortDir,offset,limit(≤200)` | Raw (không envelope) danh sách phiếu; FE **tải toàn bộ rồi tự phân trang client-side**; `structId/structName` theo fallback cấu trúc trực tiếp trên nhân viên ở mục 5; từ 2026-12-21 kèm `amountPaid`/`amountRemaining`/`paymentStatus` suy tại thời điểm đọc (cột Thanh toán + ô chọn phiếu ở F-21) |
| `GET /hrm/hr/payslips/{id}` | — | `{payslip, workedDays[], inputs[], lines[]}` cho các tab chi tiết (`payslip.structName` cùng fallback như search; `payslip.paidDate` cho ô Ngày trả lương + khối bút toán) |
| `GET /hrm/hr/attendances/search` | `employeeId,dateFrom,dateTo,limit=200,offset` (lặp tới đủ `totalCount`) | **Không envelope** `PageResponse`; dữ liệu phụ cho tab Chứng từ liên quan (tổng quan số ca/giờ thường-tăng ca đã phân loại theo kỳ của phiếu); lỗi chỉ báo Alert vàng trong tab. Cùng endpoint này phục vụ trang đích lọc-theo-phiếu (F-02) khi có `employeeId` |
| `GET /acc/journal-entries/{id}` | `id = payslip.moveId` | Envelope `{data}` chi tiết bút toán lương (tên/trạng thái/ngày/sổ/`invoiceOrigin`/tổng Nợ-Có/dòng) cho tab Chứng từ liên quan + tên thật ở ô Bút toán/Sổ nhật ký của tab Thông tin khác; nút mở sang `/accounting/entries/{moveId}` |
| `POST /hrm/hr/payslips` | `employeeId, dateFrom, dateTo` (+ dòng nhập liệu có `inputTypeId` số) | Tạo phiếu; phiếu lẻ kết thúc `validated`, phiếu qua pay run giữ `draft` |
| `POST /hrm/hr/payslips/{id}/validate` | Không body | **Không envelope** chi tiết phiếu vừa đổi (**luôn** `validated` — không suy thẳng `paid` từ đối soát còn sống, bút toán bảo đảm đã ghi sổ); chỉ `draft` (khác trả 400). Cần restart JVM BE bản có `PayslipLifecycleService` |
| `POST /hrm/hr/payslips/{id}/draft` | Không body | Như trên (đưa về nháp + gỡ đối soát với chứng từ thanh toán liên quan, giữ chứng từ; lỗi guard hiện nguyên văn trong hộp xác nhận) |
| `GET /api/payments/reconcile/open-items` | `payslipId, limit=200, offset=0` (chế độ ứng viên) | Envelope `{data: PageResponse}`; FE gọi trong lượt tải phiếu đã xác nhận còn phải trả để quyết định hiện nút Đối soát (có cả dòng Nợ + dòng Có còn mở) — xem B.15 mục 5 |
| `POST /hrm/hr/payslips/{id}/cancel` | Không body | Như trên (chỉ `draft`; `validated`/`paid` trả 400 kèm hướng dẫn) |
| `DELETE /hrm/hr/payslips/{id}` | Không body | Map trần `{payslipId, deleted, deletedPaymentIds, deletedPaymentCount, message}` (chỉ `cancel` mới xoá được — phải huỷ trước); thành công quay về danh sách |
| `POST /hrm/hr/payslips/pay` | `{payslipIds, journalId, paymentDate, reference}` | Trả lương hàng loạt: mỗi dòng phải trả 334* sinh một chứng từ thanh toán + bút toán riêng, đối soát từng dòng, phiếu trả trọn sang `paid`; từ 2026-12-22 chứng từ đợt trả cũng ghi dòng liên kết `account_move__account_payment` như đường F-21 |
| `GET /api/config/journals` | `limit=500` | Danh sách sổ nhật ký cho ô chọn khi trả lương |

**8. Thành phần & file chính.** `PhieuLuongList.tsx`, `PhieuLuongDetail.tsx` (gồm tab Chứng từ liên quan:
tải phụ chấm công kỳ phiếu + chi tiết bút toán `moveId` + ứng viên đối soát (`open-items?payslipId=`, chỉ khi đã xác nhận còn phải trả) trong `loadData`; header dòng 2 có cụm nút vòng đời
Xác nhận/Thanh toán (điều hướng F-21)/Đối soát (điều hướng F-16 đã lọc sẵn)/Đưa về nháp/Huỷ/Xoá theo trạng thái + hộp xác nhận dùng chung `runLifecycleAction` cho các nút vòng đời), `PhieuLuongCreate.tsx`,
`types.ts` (định dạng tiền/ngày/số, `payslipStateMeta`, `paidDate`); dùng chung `PaginationTXU` (client),
`OdooTabs` (bundle chuẩn 38px), `recordNormalHours`/`recordOvertimeHours` + `AttendanceRecordType` từ
`chamcong/attendanceUtils.ts` (F-02); trang đích của link chấm công là chính `BangChamCong` (F-02) ở chế độ
lọc-theo-phiếu qua query `employeeId/month/payslipId` (route `hr/chamcong/page.tsx` bọc `Suspense` cho
`useSearchParams`); banner ngữ cảnh của trang đích đọc thêm `GET /hrm/hr/payslips/{payslipId}`.

**9. Kiểm chứng nhanh.** Danh sách tìm/lọc đúng; chọn phiếu → trả lương → trạng thái/chứng từ
cập nhật; chi tiết các tab khớp API (đối chiếu worked days với `GET /hrm/hr/payslips/{id}`). Tab Chứng từ liên
quan đối chiếu live 2026-12-21: phiếu Vo Van Tung 06/2026 (id 2, đã trả) hiện 17 ca trong kỳ, giờ thường
128,27h + tăng ca 040.00 6,25h khớp hai dòng ngày công từ chấm công (phần chênh 16h là dòng nghỉ LEAVE105) và
bút toán `SLR/2026/06/00002` posted có `invoiceOrigin` đúng tên phiếu; ESLint sạch file đã sửa, `tsc` 0 lỗi mới,
`/en/hr/payslips/2` HTTP 200. Trình bày (2026-12-21): khối chấm công ở chi tiết phiếu là bảng một dòng tổng
quan (17 ca · 134,52h làm việc · 128,27h thường · 6,25h OT của phiếu #2; bấm dòng mở trang chấm công
lọc-theo-phiếu), không còn đoạn mô tả thêm ở cả hai khối; URL đích `/en/hr/chamcong?employeeId=4&month=2026-06&payslipId=2` trả HTTP 200 ở chế độ
lọc-theo-phiếu (chỉ hàng nhân viên của phiếu trong định dạng lưới tháng như F-02), bảng bút toán liên quan hiện
một dòng `SLR/2026/06/00002` mở ra `/accounting/entries/13`.
Vòng đời ngược đối chiếu live 2026-12-22 trên bản BE tạm cổng 18085 từ jar mới (đã tắt, JVM chính 8080 không
đụng): phiếu thử Simon 09/2026 (`validated`, bút toán `SLR/2026/09/00001`) — huỷ/xoá ở `validated` đều 400
đúng guard; trả một phần 250.000 qua F-21 (`partial`) → đưa về nháp (phiếu + bút toán về nháp) → huỷ (phiếu +
bút toán `cancel`) → về nháp → xoá kèm 1 chứng từ thanh toán liên quan, phiếu/bút toán/chứng từ đều không còn;
phiếu thử Vo 08/2026 trả trọn theo đợt (`paid`, chi tiết thanh toán có `relatedPayslips` nhờ dòng liên kết mới)
→ đưa về nháp → xoá kèm chứng từ đợt trả; phiếu thử thứ ba xoá bút toán SLR trước qua trang Bút toán (tham
chiếu treo như phiếu #4) → cả ba thao tác vòng đời vẫn 200. Guard trên phiếu thật #2 (`paid`): huỷ/xoá đều 400
nguyên thông điệp. `PayslipLifecycleServiceTest` 17/17 + `PayrollPaymentServiceTest` 4/4 + `PaymentServiceTest`
24/24 + `PayslipServiceTest` 8/8 + `JournalEntryServiceTest` 28/28 xanh; ESLint sạch `PhieuLuongDetail.tsx`,
`tsc` 0 lỗi mới, `/en/hr/payslips[/2|/create]` HTTP 200. Cần restart JVM BE chính 8080.
Đính chính cùng ngày theo góp ý "phiếu nháp phải hiện Huỷ + Xác nhận thay vì Xoá": thêm `POST /{id}/validate`
chỉ từ `draft` (bút toán bảo đảm đã ghi sổ, giữ số chứng từ/đối soát) và siết Xoá chỉ từ `cancel` (phải huỷ
trước như F-04) ở cả BE lẫn gate nút FE — `PayslipLifecycleServiceTest` 25/25 (thêm 7 ca validate + ca chặn xoá
nháp); live jar tạm 18086 (đã tắt): phiếu đợt Simon 11/2026 `draft` — xoá bị 400, xác nhận → `validated`,
trả một phần 200.000 → về nháp → xác nhận lại (bút toán đăng lại cùng số `SLR/2026/11/00001`, đối soát giữ
nguyên `partial` 200.000) → về nháp → huỷ (thanh toán thành đã-gỡ-đối-soát/xoá-được) → xoá kèm chứng từ; xác
nhận trên phiếu thật #2 (`paid`) bị 400. Phiếu thử cũ #4 (tham chiếu treo) không còn trong DB sau lượt thử này
(không do bản tạm 18086 xoá — SQL log chỉ có một lệnh xoá `hr_payslip` của phiếu thử).
Góp ý tiếp cùng ngày (phiếu đã trả về nháp rồi xác nhận lại phải tự về Đã trả; đối soát tay thanh toán lương
bị rào đối tác): validate nay suy trạng thái đích từ đối soát còn sống (trả đủ → `paid` + khôi phục
`paidDate` theo ngày thanh toán mới nhất; trả một phần → `validated` với `paymentStatus=partial` suy sẵn có —
không thêm state vòng đời `partial` mới như Odoo); màn Đối soát mở ngoại lệ đối tác cho cặp thanh toán lương
↔ phiếu lương có liên kết (`ReconciliationService.isPayrollLinkedPair` + cờ `payrollPayslipId`/
`linkedPayrollEntryId` trên open-items, FE gate mirror), đóng trọn thì lật phiếu `paid` ngay. Đối chiếu live
2026-12-22 trên bản tạm 18087 (đã tắt): tạo thanh toán lương nháp → ghi sổ tay (chưa đối soát, phiếu
`not_paid`) → open-items mang đúng cờ liên kết → đối soát tay qua rào (đối tác nhân viên ↔ dòng 334 không
đối tác) → phiếu `paid` + `paidDate`; về nháp → xác nhận lại tự về `paid`; huỷ → xoá kèm chứng từ.
`ReconciliationServiceTest` 9/9 + `PayslipLifecycleServiceTest` 27/27 xanh. Cần restart JVM BE chính 8080.
Đảo quyết định cùng ngày (góp ý tiếp): đưa về nháp gỡ đối soát thanh toán (giữ chứng từ), Xác nhận luôn về `validated`, thêm nút Đối soát (chỉ hiện khi `open-items?payslipId=` có cả hai dòng ứng viên — khớp đúng còn phải trả thắng payment sớm nhất) mở trang Đối soát đã gắn tên phiếu lên ô tìm kiếm, nút Thanh toán đưa thẳng sang form thanh toán của phiếu ở F-21 — `PayslipLifecycleServiceTest` 30/30 + `PaymentServiceTest` 25/25 + `ReconciliationServiceTest` 10/10 + `DocumentReversalServiceTest` 4/4 xanh; ESLint sạch `PhieuLuongDetail.tsx`/`DoiSoat.tsx`/route reconcile, `tsc` 0 lỗi mới ở các file này, `/en/hr/payslips/2` + `/en/accounting/reconcile?payslipId=2` + `/en/accounting/customer-payments/create?payslipId=2` đều HTTP 200. Cần restart JVM BE chính.

**10. Giới hạn.** Chưa chuyển phân trang server (mục 5); `GET /api/config/payslip-input-types`
trả HTTP 500 có từ trước ở BE (bảng đã bị loại ở Odoo 20) — tạo phiếu có dòng nhập liệu có thể lộ
lỗi này; chi tiết đã có nút Tính lại (Compute, P1-2 2026-12-22) cho phiếu draft nhưng chưa có sửa trực tiếp dòng lương/inputs trên form (sửa inputs là thao tác ngoài phạm vi compute). Tab Chứng từ liên quan chưa liên kết trực tiếp
tới chứng từ thanh toán của đợt trả: DTO phiếu không mang payment và `relatedPayments` của
`journal-entries` chỉ tính cho hoá đơn — quan hệ trả lương được diễn giải theo `state`/`paidDate` và dòng phải
trả trên bút toán lương ở tab này — chứng từ thanh toán cụ thể của bút toán xem tại khối bút toán phiếu lương
trên trang chi tiết Bút toán (B.4, cần restart JVM BE bản có `relatedPayslips`/`reconciledItems`).
Trang chấm công lọc-theo-phiếu khóa theo tháng bắt đầu của kỳ phiếu — phiếu trải hai tháng thì link hiện phần
tháng đầu; phần tháng sau xem ở trang chấm công thường (bỏ khóa bằng cách vào thẳng `/hr/chamcong`).
(Đã xử lý 2026-12-21: các chứng từ thanh toán của phiếu hiện trực tiếp ở tab Chứng từ liên quan + trạng thái
thanh toán suy tại thời điểm đọc như mục 5 — giới hạn “chưa liên kết chứng từ thanh toán” trước đây không còn.
Đã xử lý 2026-12-22 (P0-1): wordmark `paid` lệch khi đối soát bị gỡ qua trang Bút toán — nay
`DocumentReversalService.removeMoveReconcile` gọi `PayslipPaymentStateSynchronizer` đồng bộ phiếu của
chính bút toán vừa gỡ và các bút toán đối tác trong cùng transaction (còn phải trả mà đang `paid` ⇒
`validated` + bỏ `paidDate`; phiếu `draft`/`cancel` không đụng — Validate suy lại). Dữ liệu cũ lệch (gồm
đường SQL thô của cleanup admin bỏ qua synchronizer) sửa bằng job `POST /hrm/hr/payslips/repair-payment-states`
(quét phiếu validated/paid đồng bộ state + backfill dòng liên kết `account_move__account_payment` cho
thanh toán đợt trả cũ từ partial còn sống; idempotent). Kiểm chứng: `PayslipPaymentStateSynchronizerTest`
7/7 + các bộ liên quan tổng 110 xanh; live jar tạm 18088 — repair lần 1 `{scanned:3, changed:0,
linksBackfilled:2}` (2 thanh toán đợt cũ thiếu liên kết đã backfill), lần 2 toàn 0. Cần restart JVM BE.
Lộ trình các bước còn lại (P0-2 FK partner nhân viên, P1-1 SLR nháp chờ Validate + trả lương chỉ cho
phiếu validated, P1-2 Compute phiếu draft, P2 gom phép payable/residual + pay run qua lifecycle) ghi ở
`E:\Data\Project\erp\docs\ERP_PAYROLL_PAYMENT_CONSISTENCY_ROADMAP.md`.)
Sửa lỗi 2026-12-22: phiếu còn tham chiếu treo tới bút toán lương đã xoá (phiếu thử `move_id` trỏ dòng không còn)
từng làm search/chi tiết trả 500 vì phép suy thanh toán đọc state trên proxy `payslip.move` — nay BE nạp bút toán
qua DAO theo id và suy thất bại thì để null (trang vẫn đọc được, trạng thái thanh toán hiện “—” cho phiếu đó;
trả lương cho phiếu đó bị từ chối bằng lỗi nghiệp vụ thay vì 500).
Bổ sung 2026-12-22 (vòng đời ngược): nút Xác nhận đưa phiếu từ `draft` lên `validated` (kèm bảo đảm bút
toán đã ghi sổ); dòng lương giữ nguyên như đã tính khi tạo — muốn tính lại thì dùng Compute riêng cho
phiếu draft (P1-2 cùng ngày, nút calculator ở header; SLR đã posted/đã đối soát ngoài bị BE từ chối),
sửa số liệu đã ghi sổ đi qua trang Bút toán như phiếu đã huỷ ở F-04; thanh toán đợt trả cũ (trước bản gắn dòng
liên kết 2026-12-22) sót lại ở F-21 dạng đã gỡ đối soát sau khi phiếu huỷ/xoá vì chỉ còn tìm thấy qua partial
khi còn đối soát (mục 5). Xoá bút toán lương đặt lại số chứng từ cao nhất của
sổ (`findMaxSequenceNumber + 1` phía BE) nên phiếu sau có thể dùng lại số SLR đã xoá — chấp nhận như sổ thường.
Đảo quyết định 2026-12-22 (mục 5): Validate không còn suy `paid` từ đối soát còn sống và Đưa về nháp gỡ đối soát ngoài — hai đoạn kiểm chứng live ở mục 9 ghi chuỗi "xác nhận lại tự về paid / đối soát giữ nguyên partial" là hành vi **trước** lượt đảo này, chỉ còn giá trị nhật ký. Giới hạn còn lại của luồng hiện hành: (a) đưa chính SLR về nháp ở trang Bút toán (F-04, đúng `button_draft` của Odoo) vẫn giữ đối soát — đường chuẩn là đưa về nháp qua phiếu; (b) nút Đối soát chỉ xét payment **đã liên kết** với SLR (đợt cũ thiếu liên kết được backfill khi đưa về nháp qua partial sắp gỡ; payment chưa từng liên kết không vào ứng viên); (c) còn payment cũ đã ghi sổ chưa đối soát mà người dùng tạo payment mới qua nút Thanh toán/đợt trả thì dòng Nợ 334* của payment cũ tồn đọng chưa đối soát — quy tắc vận hành ở mục 5 (đối soát dùng payment cũ trước hoặc xoá nó ở F-21).

---

### B.4 F-04 — Bút toán (Journal Entries)

**1. Tổng quan.** Quản lý bút toán sổ nhật ký thủ công (`account.move`, `move_type='entry'`):
danh sách phân trang server có lọc; form chi tiết 2 tab với bảng dòng sửa tại chỗ và kiểm tra
cân bằng; vòng đời **Nháp → (Hủy → Xóa) / Ghi sổ ⇄ Đưa về nháp** theo quyết định nghiệp vụ của
người dùng (mục 10). Từ 2026-12-21 bút toán tay chỉ tạo/sửa ở sổ `general` như Odoo (miền `suitable_journal_ids`: sổ cash/bank nằm ngoài domain của ô Sổ nhật ký với `move_type='entry'` — đo live txu3 + mã nguồn `_get_valid_journal_types`); bút toán ở sổ tiền mặt/ngân hàng chỉ sinh từ chứng từ thanh toán (F-21) nên muốn thay thế một bút toán thanh toán đã bị xoá thì tạo **chứng từ thanh toán mới** từ hoá đơn còn nợ. Tiền đề: BE có bộ endpoint `/acc/journal-entries` đầy đủ vòng đời.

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
           - Khối bút toán phiếu lương ở Thông tin chung (chỉ bút toán có phiếu gắn `move_id`, nhận diện bằng `relatedPayslips` BE trả —
             không suy từ tên chứng từ): hai bảng trình bày dạng bảng đúng mẫu khối INV (colgroup kéo độ rộng các cột dữ liệu + cột chọn-cột cuối cố định 48px ở cuối hàng tiêu đề, cột đầu khóa, thân cột chọn-cột trống) gồm bảng Phiếu lương liên quan (phiếu/tên nhân viên/kỳ/thực nhận/
             trạng thái, bấm dòng mở chi tiết Phiếu lương) và bảng Chứng từ thanh toán của bút toán (payment đã đối soát thật với dòng
             phải trả của bút toán; rỗng hiện “Chưa có chứng từ thanh toán liên quan.”)
           - Bảng Thanh toán liên quan dùng chung ở Thông tin chung (mọi bút toán CÓ PHẦN THANH TOÁN ngoài khối hoá đơn và khối
             phiếu lương — bút toán thanh toán PCSH/PBNK tự nó, bút toán tay đã đối soát với payment, refund — bổ sung 2026-12-21
             theo yêu cầu người dùng, trình bày đúng mẫu bảng Thanh toán liên quan của INV/BILL: chứng từ thanh toán/ngày/sổ/số tiền/
             đã đối soát với bút toán này/trạng thái, bấm cả dòng mở Chứng từ thanh toán; chỉ hiện khi
             `relatedPayments` có dòng, bút toán không có thanh toán thì tự ẩn như Hạng mục đối soát)
           - Bảng Hạng mục đối soát dùng chung ở Thông tin chung (mọi bút toán CÓ ĐỐI SOÁT; **mỗi dòng bút toán tham gia đối chiếu
             một mục** — gồm dòng đối tác phía chứng từ thanh toán — mirror danh sách mở từ nút stat “Hạng mục đã đối chiếu”
             `open_reconcile_view` của Odoo: số chứng từ chứa dòng | tài khoản | diễn giải | đối tác | Nợ | Có, bấm dòng mở
             bút toán chứa dòng đó (không cột icon mở ở thân bảng; cột chọn-cột cuối rộng cố định 48px vừa nút trên header, hai cột
             “Đã đối soát”/“Nhóm đối soát toàn phần” đã bỏ theo yêu cầu người dùng 2026-12-21 — danh sách dòng của Odoo cũng không
             hiện hai thông tin này); đính chính 2026-12-21 theo đối chiếu txu3 entry 2488 ↔ ERP entry 16: Odoo hiện 3 dòng, bản
             theo cặp partial trước đó của ERP chỉ 2; đính chính mở rộng theo nhóm full-reconcile cùng ngày theo ERP 11 ↔
             txu3 2483 — mở rộng theo `full_reconcile_id` như miền `open_reconcile_view`, xem từ một chứng từ thanh toán
             trong nhóm vẫn hiện đủ mọi dòng của nhóm)
```

Nút theo trạng thái (icon 36px viền divider + tooltip): nháp = Hủy (`tabler-ban`, dialog xác nhận)
+ Ghi sổ (khoá); đã ghi sổ = Đưa về nháp (mũi tên ngược); đã huỷ = Xóa (thùng rác) + Đưa về nháp.
Chế độ tạo mới: chỉ có nút Lưu (đĩa mềm) tới khi lưu xong thành nháp mới xuất hiện nút Ghi sổ.
Chứng từ không phải `entry` ở trạng thái nháp cũng hiện Ghi sổ và Hủy
(BE uỷ quyền `button_cancel` chuẩn qua `DocumentReversalService`). Riêng INV/BILL (từ 2026-12-22, xem
mục 5): tab Chi tiết hoá đơn ở nháp là lưới sửa dòng hàng hoá (chọn sản phẩm, diễn giải/số lượng/đơn
giá/thuế, Thêm dòng/Xoá dòng) kèm nút Lưu dòng (đĩa mềm header) — Ghi sổ tự lưu dòng trước nếu có sửa
chưa lưu; header + tab Hạng mục bút toán vẫn chỉ đọc với hoá đơn. INV/BILL đã ghi sổ còn nợ hiện thêm
nút **Thanh toán** (`tabler-cash` → form tạo thanh toán chọn sẵn hoá đơn ở F-21) và nút **Đối soát**
(`tabler-link` → màn Đối soát lọc sẵn theo hoá đơn, chỉ khi BE có cặp ứng viên payment cũ đã liên kết
— mirror hai nút trên chi tiết phiếu lương F-03). Ở danh sách, icon xoá chỉ hiện trên dòng **đã huỷ**.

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
- **Rào loại sổ của bút toán tay (2026-12-21, mirror Odoo txu3)**: FE lọc ô Sổ nhật ký theo miền `suitable_journal_ids` — tạo/sửa bút toán tay chỉ liệt kê sổ `general`; bút toán thanh toán có sẵn (dòng gắn `paymentId`) chỉ liệt kê sổ bank/cash; sổ hiện tại của bản ghi luôn giữ trong danh sách để form không mất giá trị. `saveEntry` chặn sớm khi sót loại sổ sai (dòng lỗi dưới header). BE là nguồn chốt: `JournalEntryService.assertManualEntryJournalType` áp ở `create` + `update` (trước nhánh no-op) — bút toán tay ở sổ cash/bank/sale/purchase bị từ chối kèm thông điệp hướng tạo chứng từ thanh toán; ngoại lệ duy nhất là bút toán đã gắn payment/dòng sao kê (nhánh origin payment/statement line của `_get_valid_journal_types`) giữ sổ BANK/CASH khi sửa như `PaymentService.resolvePaymentJournal` đang áp. Bút toán tay cũ ở sổ tiền tạo trước rào này (vd `PBNK1/2026/00007` id 23) vẫn đọc được nhưng lưu/ghi sổ lại bị chặn tới khi đổi sang sổ general — đường chuẩn thay thế là huỷ → xoá nó rồi tạo chứng từ thanh toán mới (F-21).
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
  đối soát. **Ngoại lệ INV/BILL đã ghi sổ từ 2026-12-22** (mirror vòng đời ngược phiếu lương F-03 —
  quyết định nghiệp vụ của dự án, ở đây INV/BILL chính là bút toán nên không có đối tượng thứ hai như
  cặp phiếu–SLR): trước khi về nháp, đối soát với chứng từ NGOÀI hoá đơn (chứng từ thanh toán) bị **gỡ**
  qua `DocumentReversalService.removeExternalReconcile` ở `JournalEntryService.resetToDraft` — chứng từ
  thanh toán giữ nguyên trạng thái đã ghi sổ, chỉ mất partial (hiện đã-gỡ-đối-soát ở F-21, liên kết
  `account_move__account_payment` còn để đối soát lại), hoá đơn về nháp với `payment_state` suy
  `not_paid`/một phần theo đối soát còn lại. Ghi sổ lại chỉ đưa hoá đơn về đã ghi sổ (không tự về đã
  thanh toán); tiền cũ dùng lại qua nút **Đối soát** (chỉ hiện khi `open-items?invoiceId=` có cặp ứng
  viên — xem B.15) hoặc nút **Thanh toán** tạo chứng từ mới ở F-21. Bút toán tay/bút toán lương giữ
  nguyên hành vi giữ đối soát ở đường reset này (phiếu lương tự gỡ đối soát ngoài trước khi gọi tới;
  đường primitive huỷ/xoá nội bộ qua `DocumentReversalService.buttonDraft` không đổi). Chứng từ
  không phải `entry`: header + tab Hạng mục bút toán vẫn chỉ đọc ở trang này; riêng dòng hàng hoá
  của INV/BILL **nháp** sửa được ở tab Chi tiết hoá đơn từ 2026-12-22 (bullet hoá đơn dưới đây) —
  đúng tinh thần form hoá đơn Odoo (`readonly="state != 'draft'"`, đo live txu1 2026-12-15) cho nhóm
  dòng hàng hoá, còn nhóm dòng bút toán tổng hợp vẫn do BE sinh lại khi lưu dòng.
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
  - *Tab “Chi tiết hoá đơn”*: tab thứ ba chỉ hiện với hoá đơn INV/BILL (mặc định mở khi xem hoá đơn), bản gọn theo
    yêu cầu người dùng (2026-12-15) — chỉ gồm bảng dòng hàng hoá (sản phẩm/số lượng/đơn vị/đơn giá/thuế/
    thành tiền chưa thuế) và khối tổng cộng góc phải ("Số tiền trước thuế:" / nhãn thuế suy từ dòng thuế
    thật trên hoá đơn — một tỷ lệ thì gắn tỷ lệ đó, vd "Thuế GTGT 10%:", nhiều tỷ lệ thì "Thuế GTGT:" /
    Tổng cộng/Đã thanh toán/Còn nợ — nhãn còn nợ là “Còn phải trả” với BILL + tổng tiền bằng chữ khi có). Không còn header hoá đơn (ngày hoá đơn/
    đáo hạn/điều kiện thanh toán/tiền tệ/công ty/nguồn gốc), bảng Thuế riêng, bảng Kỳ hạn thanh toán và
    dòng ghi chú chỉ đọc ở tab này. Dòng COGS không nằm ở tab này (ở tab Hạng mục như journal items của
    Odoo). **Từ 2026-12-22 INV/BILL ở NHÁP sửa được dòng hàng hoá ngay tại tab này** (thay thế bản chỉ đọc
    khi nháp): lưới sửa tại chỗ chọn sản phẩm (tải `/api/config/products`), diễn giải, số lượng, đơn giá,
    thuế chọn nhiều lọc đúng chiều (INV thuế bán/BILL thuế mua từ `/api/config/taxes`), xoá dòng và nút
    Thêm dòng; tổng phía dưới là dự kiến tại FE, số chính thức do BE tính khi lưu. Nút **Lưu dòng** (đĩa
    mềm header, khóa khi chưa sửa) và nút **Ghi sổ** (tự lưu dòng trước nếu dirty) gọi
    `PUT /api/invoices/{id}/lines` với TOÀN BỘ tập dòng đang sửa (`lineId` sửa tại chỗ từ DTO dòng nay kèm
    `lineId/productId/taxIds`, thiếu = BE xoá, không id = BE thêm); FE validate tối thiểu (có sản phẩm với
    dòng thêm, lượng > 0, giá ≥ 0 nếu có nhập) và lỗi BE hiện nguyên văn ở dòng lỗi dưới header, thành công nạp lại chi
    tiết từ BE. **Tự điền theo sản phẩm như form Odoo** (bổ sung 2026-12-22 theo góp ý người dùng — trước
    đây chọn sản phẩm không tự tải giá/thuế): đổi/chọn sản phẩm đặt lại diễn giải; INV điền giá bán niêm
    yết (`list_price` từ item danh mục), BILL để trống giá (placeholder “Giá NCC/giá chuẩn khi lưu”); thuế
    tải từ `GET /api/config/products/{id}/taxes` theo chiều (bán cho INV/mua cho BILL), tải lỗi giữ
    `taxIds=null` để BE tự điền khi lưu. BE (`InvoiceLineEditService`, chỉ draft + không còn đối soát trên dòng kỳ hạn) tính lại giá
    chưa thuế/tổng từng dòng, tái sinh dòng thuế theo repartition, co giãn dòng kỳ hạn theo tổng mới, đồng
    bộ header/bằng chữ/cân bằng. **Định giá kho sinh lúc ghi sổ, không sinh ở nháp** (đảo quyết định cùng
    ngày theo hành vi Odoo đo live txu3 + mã nguồn 20.0 — xem mục 10): sửa dòng ở nháp xoá dòng COGS/pdiff
    cũ và không sinh mới (BILL ghi thẳng toàn giá chưa thuế); lúc ghi sổ (`JournalEntryService.post` và
    `AccountMovePostingService.postInvoice` đều qua `generateValuationLinesOnPost`) INV storable real_time
    sinh cặp COGS nhúng Nợ 632/Có 152 — liên kết đơn bán có move giao đã định giá thì theo tỷ lệ lượng hoá
    đơn trên tổng lượng giao đã xong, thiếu move định giá/không liên kết thì theo đơn giá vốn của sản phẩm
    theo thứ tự theo cost method (standard: giá chuẩn → bình quân → move gần nhất; average/avco: bình quân →
    move gần nhất → giá chuẩn; fifo: move gần nhất → giá chuẩn → bình quân × lượng dòng; suy không được giá
    vốn dương thì bỏ qua);
    BILL storable real_time sinh cặp dòng chênh lệch giá đưa 152 về giá chuẩn. **Tạo chứng từ từ đơn theo cùng
    hình dạng nháp** (khép kín 2026-12-23): INV tạo từ đơn bán không mang COGS ở nháp, BILL tạo từ đơn mua ghi
    toàn giá vào 152/chi phí không còn dòng chênh lệch 'product' ở nháp — số đã ghi sổ không đổi vì lúc ghi sổ
    luôn xoá/sinh lại sạch. **Refund sinh định giá đảo chiều lúc ghi sổ**: out_refund đảo cặp COGS (Nợ 152/Có
    632, ưu tiên đúng cặp COGS gốc qua `reversed_entry_id` theo tỷ lệ lượng), in_refund đảo cặp chênh lệch.
    Đưa về nháp xoá mọi dòng
    COGS/pdiff (mirror `button_draft`). Số lượng quant **không bao giờ** đổi qua hoá đơn (chỉ qua
    phiếu nhập/xuất — `stock_account` của Odoo override `_update_qty_available` thành no-op khi có
    Inventory) và sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho — ngoại lệ duy nhất `invoiced_qty`
    trên dòng đơn bán liên kết theo delta (xem `ERP_API_REFERENCE.md` §3.2c). Mọi category trong DB hiện
    tại đều `periodic` nên trên dữ liệu thật hoá đơn không sinh COGS/152 (đúng Odoo periodic).
    **Cảnh báo chênh lệch lượng hoá đơn (bổ sung 2026-12-23 theo yêu cầu người dùng — tính năng ERP tự
    thêm, Odoo không có):** chi tiết INV/BILL hiện các dòng cam ngay dưới header từ field `quantityWarnings`
    do BE suy lúc đọc (`InvoiceQuantityWarningService` — INV: luỹ kế đã lập hoá đơn trên dòng đơn bán so với
    đã giao và số đặt; BILL: luỹ kế trên dòng đơn mua so với đã nhận và số đặt, tra qua `invoice_origin`,
    mốc hiệu dụng bắt cả sửa tay BILL; refund/dòng tay không liên kết không cảnh báo). Cảnh báo thuần hiển
    thị: không chặn Lưu/Ghi sổ, không đổi tồn kho/định giá — đúng tinh thần "hoá đơn là chứng từ kế toán,
    phiếu kho là chứng từ vật lý" của Odoo, chỉ thêm tín hiệu để người dùng đi giao/nhập thêm qua phiếu kho.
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
    payment đã ghi sổ nhận tên từ bút toán; mã `PAY…` chỉ là mã tạm lúc nháp phía BE). Dòng thanh toán bấm mở được về chi tiết **Chứng từ thanh toán** (`/accounting/customer-payments/{paymentId}`, F-21). Cần đối soát tay lại
    thì dùng màn hình Đối soát (F-16). *Đơn liên quan*: **bảng** ngay dưới bảng Thanh toán liên quan trong cùng
    khối hoá đơn, cấu trúc giống bảng thanh toán (cột Số đơn bán/mua | Ngày đặt hàng | Khách hàng/Nhà cung cấp |
    Tổng tiền | Trạng thái): đơn bán tra qua dòng hoá đơn (`sale_line_ids` phía Odoo, DTO
    `relatedOrders`), đơn mua tra qua `invoice_origin` (DTO `relatedPurchaseOrders`, gồm chuỗi nhiều tham chiếu
    cách nhau bởi dấu phẩy như trường origin của Odoo). Bấm cả dòng mở thẳng **chi tiết Báo giá**
    (`/demo/baogia/{orderId}`, F-18) hoặc **Yêu cầu báo giá** (`/demo/yeucaubaogia/{id}`, F-17); dòng thiếu id thì
    không bấm được. Không có đơn nào khớp thì hiện `invoiceOrigin` dạng chữ như trước (“Chưa có đơn liên quan.” khi
    trống cả origin). Các cột ngày đặt/đối tác/tổng tiền/trạng thái lấy từ `RelatedOrder{dateOrder, partnerName,
    amountTotal, state}` phía BE; bản BE cũ chưa restart thiếu các cột này thì FE hiện “—” thay vì lỗi.
- **Bút toán phiếu lương trên tab Thông tin chung** (bổ sung 2026-12-21, đối xứng khối hoá đơn ở trên): bút toán
  lương được nhận diện bằng `relatedPayslips` BE trả (phiếu có `hr_payslip.move_id` = bút toán này) — cần restart
  JVM BE bản có trường mới, JVM cũ trả thiếu thì khối tự ẩn. Hai bảng của khối trình bày dạng bảng đúng mẫu khối INV
  (`invoiceTableSx` dùng chung, tiêu đề `subtitle2` đậm 0.85rem, **colgroup kéo độ rộng** lưu localStorage theo khóa
  cột riêng từng bảng cho các cột dữ liệu + **cột chọn-cột cuối cố định 48px** ở cuối hàng tiêu đề (cột đầu mỗi bảng khóa,
  thân cột chọn-cột trống khớp cột picker), bấm cả dòng): Phiếu lương
  liên quan mở thẳng chi tiết Phiếu lương (`/hr/payslips/{id}`); Chứng từ thanh toán của bút toán dùng lại
  `relatedPayments` (payment đang đối soát thật với dòng phải trả 334*) mở chi tiết Chứng từ thanh toán.
  Bút toán thường/hoá đơn không hiện khối phiếu lương này (bảng thanh toán của chúng xem hai ngữ cảnh trên/dưới).
- **Thanh toán liên quan cho mọi bút toán có phần thanh toán** (mở rộng 2026-12-21 theo yêu cầu người dùng,
  tương tự bảng Hạng mục đối soát dùng chung bên dưới): ngoài khối hoá đơn INV/BILL và khối phiếu lương ở trên,
  mọi bút toán còn lại có `relatedPayments` — bút toán thanh toán (PCSH/PBNK) liệt kê chính payment sở hữu các
  dòng của nó, bút toán tay/refund đã đối soát với payment liệt kê payment đối tác — đều hiện bảng **“Thanh toán
  liên quan”** đúng mẫu trình bày bảng thanh toán của INV/BILL (`invoiceTableSx`, tiêu đề `subtitle2` đậm 0.85rem,
  colgroup kéo-được các cột dữ liệu + cột chọn-cột cuối cố định 48px dùng chung bộ cột/bề rộng với bảng thanh toán của INV —
  ba ngữ cảnh không bao giờ cùng xuất hiện trên một chứng từ — cột đầu “Chứng từ thanh toán” khóa, thân cột chọn-cột trống,
  cột đã đối soát nhãn “Đã đối soát với bút toán này”, bấm cả dòng mở Chứng từ thanh toán). Chỉ hiện
  khi `relatedPayments` có dòng; bút toán không có phần thanh toán nào (MISC/STJ…) tự ẩn khối như Hạng mục đối
  soát. Phía BE, `JournalEntryService.relatedPaymentsOf` nay tính cho **mọi loại chứng từ**: (1) payment đối tác
  đang có partial thật với dòng phải thu/phải trả của bút toán này (phép cũ của hoá đơn/bút toán lương) cộng
  (2) payment sở hữu dòng của chính bút toán thanh toán (đối tác của dòng công nợ của nó là hoá đơn/bút toán
  lương nên phép (1) không gom được chính payment đó) — số đã đối soát cộng dồn theo payment và mỗi partial đếm
  đúng một lần kể cả khi thỏa cả hai phép. **Phép (3) theo tập bao đóng** (đính chính 2026-12-21 theo
  `/entries/11` chỉ hiện 1 thanh toán): mọi payment sở hữu bất kỳ dòng nào trong tập đối soát bao đóng của
  bút toán (cùng tập `reconciledPartialClosure` với bảng Hạng mục đối soát) đều là thanh toán liên quan — kể
  cả payment anh em cùng trả một hoá đơn, nên xem từ một bút toán thanh toán vẫn thấy payment còn lại (sau
  khi sửa một bút toán thanh toán làm gỡ partial của chính nó rồi đối soát tay lại, payment cũ không còn bị
  mất khỏi bảng; sửa bút toán chỉ gỡ partial chạm dòng của chính bút toán bị sửa, partial của payment còn
  lại và đối soát tay đóng kín gắn lại cùng nhóm như cũ).
- **Hạng mục đối soát dùng chung mọi bút toán có đối soát** (2026-12-21, mở rộng từ phạm vi bút toán lương theo
  yêu cầu người dùng — BE tính `reconciledItems` cho mọi loại chứng từ có partial chạm tới, FE chỉ hiện bảng khi có
  dòng) **và trình bày theo từng dòng tham gia đối chiếu** (2026-12-21, sau đối chiếu trực tiếp Odoo
  txu3 `account.move` 2488 ↔ ERP entry 16 — hai bút toán lương ngang hàng, và đính chính theo góp ý người dùng
  “ERP chỉ có hai dòng, Odoo là 3 dòng”): dữ liệu thật hai phía **khớp** (4 dòng 6421/33831/3341×2, hai partial
  nội bộ 334* + thanh toán, cùng số tiền từng dòng, cùng nhóm full-reconcile), lệch là **cách gom dòng của ERP**:
  nút stat “Hạng mục đã đối chiếu” (`open_reconcile_view`, action 259) của Odoo mở danh sách `account.move.line`
  gồm **mọi dòng của các nhóm full-reconcile mà dòng của bút toán thuộc vào** (ở entry 2488 các partial của
  nhóm đều chạm SLR nên trùng tập partial-chạm-trực-tiếp; ở entry 2483 thì không — xem đính chính mở rộng
  theo nhóm ở cuối bullet này) — ở entry 2488 là 3 dòng (hai dòng 3341 của chính nó +
  dòng 3341 phía bút toán thanh toán `PBNK1/2026/00006`), trong khi bảng ERP gom theo cặp partial nên chỉ 2 dòng
  và dòng nội bộ mập mờ `3341 | 3341`. BE `reconciledItems` nay trả **một mục cho mỗi dòng bút toán** trên cả hai
  phía của các partial chạm tới bút toán (gom theo id dòng; `reconciledAmount` = tổng các partial thuộc phạm vi
  bút toán này trên dòng đó — dòng lương gộp vẫn một mục dù bị hai partial cùng đóng; `fullReconcileIds` theo
  dòng) — **và mở rộng theo nhóm full-reconcile** (đính chính 2026-12-21 theo ERP 11 ↔ txu3 2483 ở
  `open_reconcile_view`: hoá đơn INV/2026/00002 5.280.000 trả bằng hai chứng từ thanh toán 2.640.000 cùng
  nhóm, xem từ một chứng từ thanh toán Odoo vẫn liệt kê đủ 3 dòng của nhóm và cân bằng, còn phép
  chỉ-lấy-partial-chạm-trực-tiếp cho 2 dòng lệch Nợ/Có; cùng lỗi ở các bút toán thanh toán lương 14/15/17
  phía đối tác SLR): trước khi phát sinh mục/dòng, BE đưa vào mọi partial cùng `full_reconcile_id` với các
  partial chạm bút toán (`AccountPartialReconcileDao.findByFullReconcile`), `reconciledAmount` tổng trên tập
  đã mở rộng (dòng phải thu được hai payment cùng đóng bằng trọn dòng); partial chưa thuộc nhóm đầy đủ nào
  giữ nguyên hai dòng của chính nó. **Bao đóng qua dòng chung + gắn partial cũ khi ghi** (đính chính tiếp
  2026-12-21): dữ liệu cũ có thể mang hai nhóm tách nhau cùng chạm một dòng đóng kín (đối soát tay lần hai
  trước đây sinh nhóm riêng cho partial mới — ERP 11 nhóm 8 tách khỏi nhóm 4 của PCSH), nên phép mở rộng
  lặp tới điểm cố định qua mọi nhóm của partial chạm mọi dòng đã trong tập; đồng thời các đường ghi đóng
  kín (`ReconciliationService.reconcileLines`/`reconcileMoveRefund`, `CashDiscountService`) nay gắn mọi
  partial cũ chạm các dòng liên quan vào cùng nhóm mới như `markFullyPaid` đã làm — không còn sinh nhóm tách. FE hiện bảng theo dòng: Số chứng từ chứa dòng | Tài khoản | Diễn giải |
  Đối tác | Nợ | Có, bấm dòng mở bút toán chứa dòng đó. Hai cột “Đã đối soát” (`reconciledAmount`) và “Nhóm đối soát
  toàn phần” (`fullReconcileIds`) **đã bỏ khỏi bảng** theo yêu cầu người dùng cùng ngày (BE vẫn trả hai trường —
  FE không khai báo/hiển thị; cột chọn-cột cuối cố định 48px vừa nút 32px trên header qua `fixedColumnKeys` +
  colgroup px riêng của bảng, thân bảng không còn icon mở). Hai lệch **dữ liệu** còn lại ghi nhận tại mục 10,
  không phải trình bày FE.
- **Cột “Chọn cột hiển thị” cố định 48px ở mọi bảng có nút chọn cột — chỉ bỏ resize/nội dung của riêng cột chọn-cột**
  (2026-12-21 theo yêu cầu người dùng, mở rộng từ chuẩn của bảng Hạng mục đối soát sang **mọi bảng có nút chọn cột chưa
  theo chuẩn này**; làm rõ cùng ngày theo góp ý người dùng: yêu cầu chỉ sửa các vấn đề của nút/cột “Chọn cột hiển thị” —
  không cho resize cột này, cột này không mô tả/không chứa nội dung — lượt thực hiện đầu đã bỏ resize mọi cột dữ liệu và
  gỡ hook dùng chung là quá phạm vi, đã khôi phục phần resize dữ liệu rồi áp dụng đúng phạm vi cột chọn-cột như sau):
  mọi bảng có `ColumnVisibilityPickerCell` kết thúc bằng cột chọn-cột **cố định 48px**: ở tầng dùng chung
  `ColumnVisibilityPickerCell` (`src/components/erp/ColumnVisibilityPicker.tsx`) bề rộng 48px ở mọi bảng (nút 32px + đệm
  trái ô 16px, `paddingRight: 0` canh phải sát mép bảng); riêng các bảng Bút toán có colgroup kéo độ rộng còn phát cột
  chọn-cột cuối theo px 48px thay vì tỷ lệ % và khóa `picker` trong `fixedColumnKeys` của `useResizableColumnWidths` để
  cột này không kéo trực tiếp được và không tham gia phần bù khi kéo các cột dữ liệu khác (cùng cơ chế bảng Hạng mục đối
  soát đã có); cột dữ liệu cuối cùng đứng ngay trước cột chọn-cột còn ẩn đường kéo ở mép phải (`hideResizeHandle` theo
  cột cuối cùng đang hiện của từng bảng) để không nắm được ranh giới của cột chọn-cột — cột đó vẫn tham gia phần bù
  bề rộng khi kéo các cột khác (áp đủ cho cả 6 bảng liên quan ở chi tiết Bút toán sau khi kiểm chứng kéo thử trên
  `/entries/11`: kéo mép sát cột chọn-cột của cả hai bảng không đổi bề rộng nào, kéo cột dữ liệu đầu vẫn resize được
  và cột chọn-cột giữ nguyên 48px). Thân cột chọn-cột ở mọi bảng toàn ô trống — không mô tả/icon/nội dung vì cột này chỉ để bật/tắt hiển thị
  cột: cột icon mở 40px (ô tiêu đề trắng + ô icon `external-link` ở thân bảng) đã bỏ khỏi 11 bảng có nút chọn cột
  (chi tiết Bút toán: Thanh toán liên quan INV, Đơn liên quan, Phiếu lương liên quan, Chứng từ thanh toán của bút toán
  lương, Thanh toán liên quan dùng chung; chi tiết Chứng từ thanh toán: Hoá đơn liên quan, Phiếu lương liên quan;
  chi tiết Báo giá: Hoá đơn bán hàng, Phiếu giao hàng; chi tiết Yêu cầu báo giá: Hoá đơn mua hàng, Phiếu nhập kho) —
  bấm cả dòng vẫn mở chứng từ đích như trước. **Các cột dữ liệu giữ nguyên toàn bộ chức năng resize** (`ResizableTableCell`
  kéo mép ô tiêu đề, bề rộng lưu localStorage theo khóa riêng từng bảng ở các bảng Bút toán; cột Thao tác/Xoá dòng là cột
  dữ liệu thật nên giữ nguyên cả icon xoá lẫn kéo độ rộng). Hai bảng Chứng từ liên quan ở chi tiết Phiếu lương (F-03) không
  có nút chọn cột nhưng cùng mẫu bảng INV nên cũng bỏ cột icon mở 40px cuối dòng cho đồng nhất (bấm cả dòng vẫn mở trang
  đích như trước); các nút icon mở ở ô nhập liệu ngoài bảng (Số bút toán ở chi tiết Chứng từ thanh toán, Đơn gốc/Phiếu gốc
  ở chi tiết Phiếu kho) giữ nguyên vì không phải cột chọn-cột.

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
| `GET /acc/journal-entries/{id}` | — | Chi tiết + `lines[]` (kèm `journalName`, đối tác, `balance`) nạp form; hoá đơn kèm `paymentState`/`amountTotal`/`amountResidual`/`invoiceOrigin`/`relatedPayments[]`/`relatedOrders[]` cho khối INV và các trường hoá đơn (`invoiceDate`, `invoiceDateDue`, `invoicePaymentTermId`, `amountUntaxed`, `amountTax`, `amountTotalWords`, `currencyName`, `companyName` + dòng `displayType`/`productName`/`quantity`/`uomName`/`priceUnit`/`priceSubtotal`/`taxNames`/`taxLineName`) cho tab Chi tiết hoá đơn; bút toán lương kèm `relatedPayslips[]`/`reconciledItems[]` (mỗi hạng mục là một dòng bút toán tham gia đối chiếu kèm số chứng từ chứa dòng, tài khoản, diễn giải, đối tác, Nợ/Có của dòng, tổng đã đối soát trên dòng trong phạm vi bút toán này và `fullReconcileIds` — đính chính 2026-12-21 theo `open_reconcile_view` của Odoo; FE không hiển thị hai trường tổng-đã-đối-soát/nhóm-toàn-phần thành cột theo yêu cầu người dùng) + `relatedPayments[]` cho khối bút toán phiếu lương; `relatedPayments[]` nay tính cho **mọi loại bút toán có phần thanh toán** (payment đối tác đang đối soát thật với dòng phải thu/phải trả + payment sở hữu dòng của chính bút toán thanh toán) cho bảng Thanh toán liên quan dùng chung ngoài khối hoá đơn/khối phiếu lương, và `reconciledItems[]` tính cho mọi bút toán có đối soát (cần restart JVM BE) |
| `POST /acc/journal-entries` | `{journalId,date,ref,partnerId,lines:[{accountId,debit,credit,name,partnerId,dateMaturity}]}` | Tạo nháp; giữ `savedEntryId`, nạp bản nháp lên form |
| `PUT /acc/journal-entries/{id}` | Như POST | Sửa nháp; nguyên trạng = no-op 200 (xem mục 5) |
| `PUT /api/invoices/{id}/lines` | `{lines:[{lineId?,productId?,accountId?,name?,quantity,priceUnit,taxIds}]}` — TOÀN BỘ tập dòng sản phẩm mong muốn (2026-12-22) | Chỉ INV/BILL (+refund) nháp; BE sửa tại chỗ theo `lineId`/xoá dòng thiếu/thêm dòng mới, tính lại thuế/tổng/dòng kỳ hạn + tái sinh định giá kho COGS-152 (xem mục 5 + `ERP_API_REFERENCE.md` §3.2c); FE chỉ dùng response xác nhận rồi nạp lại `GET /acc/journal-entries/{id}` (DTO dòng nay kèm `lineId/productId/taxIds`) |
| `POST /acc/journal-entries/{id}/post` | Không body | Ghi sổ: lock-date + cấp số; với INV/BILL đồng thời sinh dòng định giá kho COGS/pdiff (`generateValuationLinesOnPost`, mirror `_create_cogs_lines` của Odoo) |
| `POST /acc/journal-entries/{id}/draft` | Không body | Đưa về nháp (từ đã ghi sổ/huỷ) |
| `POST /acc/journal-entries/{id}/cancel` | Không body | Huỷ nháp → đã huỷ |
| `DELETE /acc/journal-entries/{id}` | Không body | Chỉ đã huỷ; nháp chưa huỷ bị chặn 400 |
| `GET /api/config/journals` / `accounts` / `partners` | `limit=500` | Ô chọn sổ/tài khoản/đối tác |

**8. Thành phần & file chính.** `ButToanList.tsx` (wordmark danh sách dùng chung `ListStatusWordmark` 21px ở cột
Trạng thái — component tại `src/components/erp/ListStatusWordmark.tsx`, dùng chung cho các trang danh sách đã áp chuẩn ở mục 5), `ButToanDetail.tsx` (wordmark 3 đoạn
`JournalEntryStatusBar` 28px, dialog xác nhận Hủy/Xóa/Đưa-về-nháp); dùng chung sườn phân trang server +
`OdooTabs` bundle chuẩn; cột chọn-cột dùng chung `ColumnVisibilityPickerCell` (ô tiêu đề cố định 48px ở mọi bảng) +
hook/cell resize cột `useResizableColumnWidths`/`ResizableTableCell` trong `src/components/erp/ColumnVisibilityPicker.tsx`.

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
bị khuất; chứng từ không phải entry không còn dòng mô tả giới hạn dưới header. Bút toán lương (2026-12-21, cần restart JVM BE):
mở bút toán `SLR/...` của phiếu đã trả hiện khối ba bảng ở tab Thông tin chung — Phiếu lương liên quan mở đúng
chi tiết phiếu, Chứng từ thanh toán của bút toán có payment đã đối soát dòng 334*, Hạng mục đối chiếu có cặp dòng
nội bộ 334* (khấu trừ triệt tiêu dòng lương gộp) và cặp với bút toán thanh toán; `JournalEntryServiceTest` xanh
(sau khi cập nhật constructor trong test), ESLint/tsc sạch ở file đã sửa. Ba bảng trình bày dạng bảng đúng mẫu INV
(colgroup kéo-được + nút chọn cột ở cuối header, cột đầu khóa, ô trống khớp cột picker — 2026-12-21 đợt sau, FE-only,
không đổi dữ liệu): `/entries/13` và `/7` đều HTTP 200 sau sửa, ESLint sạch, `tsc` 0 lỗi mới ở `ButToanDetail.tsx`
(4 lỗi có từ trước không đổi). Hạng mục đối chiếu bổ sung diễn giải/đối tác/nhóm toàn phần (2026-12-21): đối chiếu
live Odoo txu3 entry 2488 qua RPC ↔ ERP entry 16 (cùng phiếu lương tháng 7/2026) — dữ liệu khớp từng đồng (4 dòng,
2 partial, cùng số tiền), lệch chỉ ở trình bày; sau sửa, bản BE tạm cổng 18082 (đã tắt) trả `reconciledItems` kèm
diễn giải từng dòng (“Bảo hiểm xã hội”/“Lương chịu thuế”/“Payroll Payment”), đối tác và cùng một `fullReconcileId`
cho cả hai hạng mục; `/en/accounting/entries/16` HTTP 200, ESLint sạch, `tsc` 0 lỗi mới (4 lỗi có từ trước không
đổi), `JournalEntryServiceTest` 17/17 xanh. Cần restart JVM BE chính rồi tải cứng trang để thấy cột mới. Đính
chính cùng ngày theo góp ý “ERP chỉ hai dòng, Odoo ba dòng”: `open_reconcile_view` của txu3 2488 trả action 259
với miền dòng `[6223, 6226, 6228]` và `account.full.reconcile` 246 có đúng 3 `reconciled_line_ids` — bảng nay
gom theo từng dòng tham gia đối chiếu (BE trả 3 mục cho entry 16 trên bản tạm 18082: dòng BHXH, dòng lương gộp
với tổng đã đối soát trọn dòng, dòng “Payroll Payment” phía PBNK1 — cùng thứ tự chứng từ/dòng như Odoo). Tinh gọn
bảng cùng ngày theo yêu cầu người dùng: bỏ hai cột “Đã đối soát” và “Nhóm đối soát toàn phần” (BE vẫn trả hai
trường), bỏ icon mở ở thân bảng (bấm cả dòng vẫn mở chứng từ chứa dòng), cột chọn-cột cuối cố định 48px vừa nút
trên header — ESLint sạch, `tsc` 0 lỗi mới, `/entries/16` HTTP 200 sau sửa. Mở rộng Thanh toán liên quan cho mọi bút toán (2026-12-21): `JournalEntryServiceTest` 20/20 xanh (thêm `paymentEntryDetailListsItsOwnPaymentAsRelatedPayment` + `manualEntryDetailListsCounterpartPaymentAsRelatedPayment`); live trên bản BE tạm cổng 18083 từ jar mới (đã tắt): bút toán thanh toán `PCSH1/2026/00001`/`PCSH1/2026/00002`/`PBNK1/2026/00006` trả `relatedPayments` đúng chính payment sở hữu nó với số đã đối soát trọn, `MISC`/`STJ` trả rỗng (FE tự ẩn bảng), INV và SLR không đổi; FE ESLint sạch `ButToanDetail.tsx`, `tsc` 0 lỗi mới ở file đã sửa, `/entries/8|7|16|1` đều HTTP 200. Cần restart JVM BE chính rồi tải cứng trang bút toán thanh toán để thấy bảng mới. Chuẩn hoá cột chọn-cột theo bảng Hạng mục đối soát cho mọi bảng có nút chọn cột (2026-12-21, làm rõ phạm vi theo góp ý người dùng — chỉ sửa nút/cột “Chọn cột hiển thị”: không resize cột này, cột này không mô tả/không chứa nội dung; khôi phục resize mọi cột dữ liệu đã bỏ quá tay ở lượt ngay trước): `ColumnVisibilityPickerCell` dùng chung bề rộng 48px ở mọi bảng, 11 bảng có nút chọn cột bỏ cột icon mở 40px (chi tiết Bút toán/Chứng từ thanh toán/Báo giá/Yêu cầu báo giá) cộng 2 bảng Chứng từ liên quan ở chi tiết Phiếu lương cùng mẫu INV, các bảng Bút toán phát cột chọn-cột cuối theo px 48px qua colgroup riêng với `picker` khóa trong `fixedColumnKeys` trong khi các cột dữ liệu vẫn còn `ResizableTableCell`/`startColumnResize`; ESLint sạch 7 file đã sửa, `tsc` 0 lỗi mới ở các file này (1 lỗi cũ `ColumnVisibilityPicker.tsx` về `sx` của Popover không đổi), `/entries`, `/entries/7|8|16|1`, `/accounting/customer-payments/1`, `/demo/baogia/1`, `/demo/yeucaubaogia/1`, `/hr/employees`, `/hr/payslips/2` đều HTTP 200 (kéo một cột dữ liệu không còn làm đổi bề rộng cột chọn-cột — kiểm chứng tay bằng cách kéo mép một ô tiêu đề dữ liệu). Đính chính mở rộng theo nhóm full-reconcile (2026-12-21, ERP 11 ↔ txu3 2483): `JournalEntryServiceTest` 21/21 xanh (thêm `paymentEntryDetailReconciledItemsExpandToWholeFullReconcileGroup`); live trên JVM chính 8080 đã thay bằng `erp.jar` mới (từ `main-app`; muốn chạy lại bằng IntelliJ thì dừng tiến trình jar trước): quét toàn bộ 18 bút toán — cả 15 bút toán có đối soát cân bằng trong bảng Hạng mục đối soát (trước sửa 10/11/14/15/17 lệch), entry 11 hiện đủ 3 dòng INV 5.280.000 + hai payment 2.640.000, SLR 13 không đổi; `/en/accounting/entries/11|13|15` HTTP 200. Đính chính bao đóng + gắn partial cũ (2026-12-21): `JournalEntryServiceTest` 22/22 + `ReconciliationServiceTest` 3/3 + `CashDiscountServiceTest` 2/2 xanh; live JVM 8080 jar mới — ERP 9/10/11 cùng hiện 3 dòng cân bằng dù hai partial mang nhóm tách 4/8 (dòng INV `fullReconcileIds=[8,4]`), quét 18 bút toán không còn bảng nào lệch. Thanh toán liên quan theo tập bao đóng (2026-12-21): `JournalEntryServiceTest` 23/23 (thêm `paymentEntryDetailRelatedPaymentsIncludeSiblingPaymentFromSameSet`); live JVM 8080 jar mới — entries/11 và entries/10 đều hiện đủ 2 payment (chính nó + anh em, mỗi payment đã đối soát 2.640.000), INV 9 vẫn 2, SLR 13 vẫn 1; `/en/accounting/entries/11|10|9` HTTP 200. Rào loại sổ + LEFT JOIN open-items (2026-12-21): `JournalEntryServiceTest` 25/25 (thêm `manualEntryInCashJournalIsRefused` + `manualEntryUpdateSwitchingToBankJournalIsRefused`; ca sửa bút toán thanh toán ở sổ cash giữ xanh) + `ReconciliationServiceTest` 6/6; live bản tạm 18084 từ jar mới (đã tắt): tạo bút toán tay ở sổ Ngân hàng trả 400 đúng thông điệp general-journal, tạo+ghi sổ bút toán tay sổ MISC hiện trong open-items `q=1311` kèm dòng Có 1311 partner NULL của `PBNK1/2026/00007` cũ (tổng 4) rồi xoá bản tạm về 3, tạo nháp chứng từ thanh toán + huỷ đạt; FE ESLint sạch `ButToanDetail.tsx`, `tsc` không lỗi ở file này. Cần restart JVM chính từ IntelliJ (8080) để rào có hiệu lực.

**10. Giới hạn & khác biệt Odoo.** Vòng đời xoá (phải huỷ trước) là quyết định của dự án, khác
`unlink` của Odoo ở chỗ nháp chưa huỷ không xoá trực tiếp được. Đưa-về-nháp theo `button_draft` của Odoo (chỉ rào trạng thái — đo live
txu1 + cổng G68) nhưng **riêng INV/BILL đã ghi sổ gỡ đối soát thanh toán trước khi về nháp từ 2026-12-22** (mirror phiếu lương, lệch Odoo có chủ đích — xem mục 5); huỷ hoá đơn qua endpoint journal đã mirror `button_cancel` (gỡ đối soát + cancel) qua `DocumentReversalService`; xoá chứng từ hoá đơn vẫn chặn ở endpoint journal (thuộc luồng hoá đơn riêng). Đã xử lý 2026-12-22: sửa/thêm/xoá dòng sản phẩm hoá đơn nháp ngay tại tab Chi tiết hoá đơn (`PUT /api/invoices/{id}/lines` có tính lại thuế/tổng/COGS-152 phía BE — giới hạn “sửa dòng hoá đơn thuộc F-15/chưa có đường sửa” trước đây không còn). Giới hạn còn lại của đường sửa dòng: header hoá đơn (đối tác/ngày/sổ/điều kiện thanh toán) và tab Hạng mục bút toán vẫn chỉ đọc với INV/BILL (chỉ dòng hàng hoá sửa được); sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho (đúng lựa chọn đã chốt với người dùng theo hành vi Odoo thử tay) — ngoại lệ `invoiced_qty` dòng đơn bán liên kết theo delta, phía mua không có liên kết dòng bill ↔ dòng PO nên `invoiced_qty` PO không tự điều chỉnh khi sửa BILL; dòng thêm tay storable sinh COGS theo giá chuẩn của sản phẩm **lúc ghi sổ** (không sinh ở nháp; về nháp xoá COGS) nhưng số lượng quant không đổi qua hoá đơn (giao/nhận vật lý vẫn qua phiếu kho). Đính chính cùng ngày theo đo live Odoo txu3 (probe `probe_invoice_stock_v2/v3/v4_20261222.js`): quant/stock move không đổi ở mọi ca thêm/bớt dòng (kể cả INV liên kết đã giao sửa lượng 2→3: `qty_delivered` giữ 2, `qty_invoiced` 2→3), COGS chỉ sinh lúc post ở real_time, BILL real_time ghi toàn giá vào 152 từ nháp và cặp chênh lệch chỉ sinh lúc post khi có tài khoản pdiff — ERP đã chuyển theo đúng ba điểm này (xem mục 5); kiểm chứng live jar tạm 18093 trên INV/2026/00002: category tạm real_time → post sinh COGS 22.000.000, về nháp COGS biến mất, periodic → post không COGS, đối soát lại về `paid` nguyên trạng. Kiểm chứng đợt đầu: `InvoiceLineEditServiceTest` 7/7 mới + `JournalEntryServiceTest` thêm 2 ca reset INV/entry (chạy kèm `InvoiceTaxEditServiceTest`/`ReconciliationServiceTest` xanh), FE ESLint sạch 3 file đã sửa, `tsc` 0 lỗi mới ở các file này — **cần restart JVM BE chính** rồi thử tay vòng đời INV/BILL: đã trả → Đưa về nháp (đối soát gỡ, thanh toán giữ) → thêm dòng → Ghi sổ (tổng/COGS-152 tính lại lúc ghi sổ, chưa tự về đã thanh toán) → Đối soát với payment cũ hoặc Thanh toán mới. Khép kín thêm 2026-12-23 (xem mục 5): INV tạo từ đơn bán và BILL tạo từ đơn mua không còn sinh COGS/pdiff ở nháp, refund sinh định giá đảo chiều lúc ghi sổ, fallback đơn giá vốn theo cost method FIFO/AVCO — kiểm chứng `InvoiceLineEditServiceTest` 16/16 + `PurchaseOrderServiceTest` 26/26 + `InvoiceServiceTest` 5/5 + `JournalEntryServiceTest` 30/30 và **2 run chuẩn `all_runs.js` PASS trọn (exit 0, 0 bước hỏng; ext `allMatch` 2026-12-23T04:41:18Z, core `allMatch` 05:08:08Z, cùng BE jar mới cổng 8080)** — **đã restart BE chính bằng jar mới ở cổng 8080** (muốn quay lại chạy từ IntelliJ thì dừng tiến trình jar trước). **Closing chưa đúng hoàn toàn Odoo** (rà soát 2026-12-23, chi tiết C.4): ERP đã có `POST /acc/inventory-valuation/closing` mirror thuật toán chốt kỳ của Odoo (nhóm theo tài khoản định giá, 2 dòng/Nợ 152–Có 632 cho phần chênh lệch, chặn chốt trước bút toán chốt đã ghi sổ sau đó) và đã chạy khớp Odoo trong core mixed — trong lượt rà soát đầu cùng ngày còn ghi thiếu fallback variation — **đã bổ sung ngay theo góp ý người dùng**: tài khoản định giá chưa khai variation thì closing rơi xuống tài khoản chi phí mặc định của công ty, đúng `_get_stock_valuation_account_vals` của Odoo 20 (chỉ đường closing; `InventoryValuationClosingServiceTest` 4/4 gồm ca fallback này). Còn thiếu: bút toán location reclassification cho vị trí kho tự khai `valuation_account_id`. Riêng `stock_valuation_layer`: Odoo 20 **cũng không có** model này (cây mã nguồn 20.0 `addons/stock_account/models/` không có file nào về valuation layer; định giá chạy từ `stock.move.value` qua `_run_fifo/_run_avco/_run_standard` và `product.value` cho move COGS) — ERP replay từ `stock_move` đã done là cùng cấu trúc, không tính là thiếu sót (đã khớp ghi nhận ở `ERP_API_REFERENCE.md` mục probing). Cảnh báo lượng hoá đơn (mục 5) là phần ERP tự thêm ngoài Odoo, phía mua chỉ ở mức dòng PO vì chưa có liên kết dòng bill ↔ dòng PO; phiếu nhập/giao thủ công cho hàng ngoài đơn chưa có đường FE. Chọn cột bảng dòng chưa lưu qua các
lần mở trang. DRILL/reversal ngoài phạm vi. Lệch dữ liệu thật so với Odoo txu3 (ghi nhận 2026-12-21 khi đối
chiếu entry 2488 ↔ ERP 16, thuộc cách BE sinh bút toán lương chứ không phải trình bày FE): dòng Có 3341 lương
gộp ở ERP không có đối tác (`partner_id` trống) trong khi txu3 gán đối tác nhân viên — BE ERP chủ đích không tự
gán partner nhân viên lên 334* theo hành vi Odoo 19.4 (`PayslipAccountingService.resolvePartner` chỉ lấy partner
cấu hình trên salary rule; txu3 không rule nào có `partner_id` mà Odoo 20 vẫn tự gán lên dòng lương gộp). Các
dòng ERP cũng mang `date_maturity` = ngày bút toán trong khi dòng lương trên txu3 để trống. Đổi hai điểm này là
quyết định nghiệp vụ riêng (ảnh hưởng sổ cái đối tác và dữ liệu đã sinh), chưa thực hiện trong lượt sửa trình
bày hạng mục đối chiếu này.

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

**2. Điều hướng & điểm vào.** Menu Kế toán → Đối soát. URL `/accounting/reconcile`; vào thêm từ nút Đối soát trên chi tiết phiếu lương (F-03) với `?payslipId={id}` — chế độ ứng viên lọc sẵn theo phiếu đó (mục 4/5); và từ nút Đối soát trên chi tiết INV/BILL (F-04/F-22/F-23) với `?invoiceId={id}` từ 2026-12-22 — chế độ ứng viên lọc sẵn theo hoá đơn đó (dòng kỳ hạn còn mở + dòng công nợ của payment cũ đã liên kết khớp nhất; mục 5). Route file chỉ render trực tiếp
view (con trực tiếp của `<main>`, khung trang chuẩn như các trang danh sách; bọc `Suspense` cho `useSearchParams`).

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
  từ; phía thanh toán — dòng không thuộc hoá đơn/bill/refund theo `moveType` — không được vượt còn nợ của
  phía hoá đơn, báo lý do ngay trên dòng trạng thái chọn cặp); mọi kiểm tra đều được BE kiểm lại trước khi tạo partial (cùng điều kiện + cả hai dòng thuộc chứng từ đã
  ghi sổ). Số tiền đối soát luôn do BE tính = min(residual hai phía) khi hợp lệ — FE chỉ preview cùng công thức.
- **Ngoại lệ đối tác cho cặp thanh toán lương ↔ phiếu lương** (bổ sung 2026-12-22 theo góp ý người dùng):
  dòng phải trả 334* trên bút toán lương ERP thường không mang đối tác từng dòng trong khi dòng Nợ của chứng
  từ thanh toán lương (ghi sổ tay từ nháp ở F-21, chưa đối soát) mang đối tác nhân viên — rào cùng-đối-tác
  tường minh chặn nhầm cặp đã liên kết nghiệp vụ. BE `ReconciliationService.reconcileLines` nay qua rào khi
  đúng cặp có liên kết thật (`isPayrollLinkedPair`: một phía là dòng của payment liên kết đúng bút toán lương
  qua `account_move__account_payment`, phía còn lại là bút toán có phiếu gắn `move_id`), mọi lệch đối tác
  khác vẫn chặn nguyên văn; đóng trọn phần phải trả thì phiếu (đang `validated`) lật `paid` + `paidDate` =
  ngày thanh toán tại chỗ (mirror `reconcilePayslipPayment`), trả một phần giữ `validated`. Open-items kèm
  `payrollPayslipId` (dòng thuộc SLR có phiếu) + `linkedPayrollEntryId` (dòng của payment liên kết tới SLR
  nào) để FE gate đúng ngoại lệ này trước khi gọi. Chặn vượt tiền phía thanh toán giữ nguyên (cặp lương cả
  hai đều `entry` nên rơi vào nhánh min() như cũ).
- **Chế độ ứng viên theo hoá đơn INV/BILL** (bổ sung 2026-12-22, mirror chế độ phiếu lương ở trên): với
  `?invoiceId={id}`, BE `searchInvoiceReconcileCandidates` trả các dòng `payment_term` còn mở của hoá đơn
  đã ghi sổ + dòng công nợ phía thanh toán của payment cũ KHỚP NHẤT đã liên kết với hoá đơn qua
  `account_move__account_payment` (đã ghi sổ cùng bút toán của nó, dòng chưa có partial, không vượt tổng
  còn nợ; khớp đúng tổng còn nợ thắng payment sớm nhất) — điển hình payment bị gỡ đối soát khi hoá đơn đưa
  về nháp rồi ghi sổ lại (B.4 mục 5). FE hiện nút Đối soát trên chi tiết hoá đơn chỉ khi chế độ này có cả
  hai dòng; bấm nút mở `/accounting/reconcile?invoiceId={id}` (trang tự gắn tên hoá đơn lên ô tìm kiếm,
  sửa ô tìm kiếm thì thoát chế độ theo hoá đơn như chế độ phiếu). Đối soát cặp này dùng đúng đường
  `reconcile/lines` thường lệ (cùng tài khoản + đối tác thật trên hai dòng hoá đơn đều mang đủ, không cần
  ngoại lệ đối tác).
- BE: residual hiển thị suy từ balance − partial đã tồn tại (không tin cột lưu); đối soát tạo partial mới,
  đóng kín cả hai phía thì gắn cùng nhóm full reconcile **kèm mọi partial cũ chạm hai dòng vào cùng nhóm đó** (đính chính 2026-12-21 — trước đây chỉ gắn partial mới nên đối soát tay lần hai sinh nhóm tách, xem B.4 mục 5), **và từ chối khi residual phía thanh toán lớn hơn phía hoá đơn** (chặn tiền vượt 2026-12-21 — `assertPaymentSideDoesNotExceedInvoiceSide`: xác định phía hoá đơn theo loại chứng từ của dòng; thanh toán thiếu vẫn partial; cặp cả hai phía cùng loại hoá đơn hoặc đều không phải hoá đơn giữ min() như `reconcile()` backend Odoo đã đo live trên txu3 tạo partial min cho cặp dư 1 đồng — ERP chặt hơn ở màn đối soát tay theo quyết định người dùng cùng ngày; `reconcileMoveRefund` áp cùng chặn với phía refund), rồi đồng bộ trạng thái thanh toán cho cả hai chứng
  từ. Hai dòng cùng một chứng từ bị từ chối ở bước này (Odoo cho reconcile trong cùng bút toán — giới hạn mục 10). Danh sách open-items dùng LEFT JOIN tường minh cho đối tác/chứng từ/tài khoản (2026-12-21): join ngầm theo đường dẫn đối tác trước đây thành INNER JOIN trong SQL và lặng lẽ loại mọi dòng không có đối tác từng dòng khỏi bảng (bút toán tay mới có dòng Có 1311 chưa gán đối tác vì thế “không thấy” ở màn này); nay các dòng đó vẫn liệt kê với đối tác trống, nhưng vẫn không đối soát được với dòng có đối tác tới khi gán đối tác cho dòng — muốn có bút toán sổ tiền để đối soát thì tạo **chứng từ thanh toán mới** (F-21, dòng công nợ luôn mang đối tác từ hoá đơn gốc), không tạo bút toán tay ở sổ cash/bank (BE/FE từ chối từ 2026-12-21 như Odoo — xem B.4 mục 5).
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

**9. Kiểm chứng nhanh.** Sau restart BE: chọn một hoá đơn còn nợ và một bút toán thanh toán còn nợ nhỏ hơn
hoặc bằng (thanh toán thiếu vẫn hợp lệ) cùng đối tác/tài khoản → preview hiện số nhỏ hơn → Đối soát → xác
nhận → hoá đơn giảm đúng phần đối soát (còn nợ phần chênh nếu thanh toán thiếu). Chọn cặp phía thanh toán
vượt phía hoá đơn (vd hoá đơn còn 500.000, thanh toán còn 501.000) → nút Đối soát khoá kèm lý do vượt tiền
ngay trên dòng trạng thái, gọi thẳng `POST /reconcile/lines` cũng bị BE từ chối (400, không tạo partial).
Chọn hai dòng khác đối tác phải bị chặn kèm lý do; tích 1 dòng nút Đối soát vẫn khoá. Unit test:
`ReconciliationServiceTest` 6/6 (gồm 3 ca chặn vượt tiền khách/nhà cung cấp/refund). Bổ sung cùng ngày (2026-12-21): open-items liệt kê cả dòng không đối tác (LEFT JOIN — live bản tạm 18084: `q=1311` gồm `PBNK1/2026/00007` partner NULL bên cạnh INV/entry 11) và dòng đó vẫn bị chặn đối soát lệch đối tác như cũ; tạo bút toán tay ở sổ Ngân hàng qua API bị 400 (xem B.4 mục 9) — cần restart JVM chính để có hiệu lực.

**10. Giới hạn.** Tải tối đa 200 dòng còn mở/lần (phân trang trong bộ nhớ phía BE); chưa đối soát hai dòng
trong cùng một chứng từ; chưa có gợi ý khớp tự động hay luồng sao kê trên màn hình này (dùng các endpoint
sao kê hiện có); thuế cơ sở tiền mặt của đối soát tay qua màn hình này chưa phát sinh (đường thanh toán giữ
nguyên qua endpoint đăng ký thanh toán). Ghi nhận 2026-12-21 theo rà soát của người dùng về các dòng 33831 hiện ở
màn này: **đúng chuẩn như Odoo txu3, không phải lỗi hiển thị** — tài khoản 33831 (BHXH ngắn hạn) là
`liability_payable` + `reconcile=true` ở cả hai hệ, và txu3 có đúng 3 dòng Có 33831 từ các bút toán lương SLR
(06/2026: 1.063.636 + 4.105.000; 07/2026: 1.356.522) với `partner_id` trống, chưa đối soát — giống hệt dữ liệu ERP
đang hiện (BHXH phải trả đã trích lập trong lương, chờ nộp cơ quan bảo hiểm nên chưa có dòng đối ứng). Partner trống
ở các dòng này là dữ liệu gốc của cả Odoo lẫn ERP (không phải lệch riêng của ERP như dòng lương gộp 3341 ở B.4 mục
10); muốn đối soát chúng cần bút toán nộp BHXH phía Nợ 33831 cùng đối tác (FE/BE hiện tại cho qua khi cả hai cùng
trống) — chưa có luồng thanh toán BHXH riêng trên F-21.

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
- **Cảnh báo lượng ở dòng đơn** (bổ sung 2026-12-23): ô “Đã lập hoá đơn” tô cam đậm + tooltip khi vượt ô
  “Đã nhận” của cùng dòng (FE so trực tiếp hai số BE trả) — tín hiệu ERP tự thêm ngoài Odoo; nhập thêm qua
  phiếu nhập kho (B.18) mới tăng tồn, hoá đơn mua không tự nhập kho (C.4).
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
- **Cảnh báo lượng ở dòng đơn** (bổ sung 2026-12-23): ô “Đã lập hoá đơn” tô cam đậm + tooltip khi vượt ô
  “Đã giao” của cùng dòng (FE so trực tiếp hai số BE trả, không gọi thêm API) — tín hiệu ERP tự thêm ngoài
  Odoo (Odoo chỉ hiện số), không khóa thao tác nào; xử lý đúng là giao thêm qua phiếu giao hàng/backorder (B.19), hoá đơn không tự trừ tồn (C.4).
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
soát) với thanh toán hoá đơn mua/bán hàng, hoặc **phiếu lương liên quan** với thanh toán lương (BE tách riêng
`relatedPayslips` — phiếu lương và bút toán lương là hai chứng từ khác nhau, bấm dòng mở chi tiết Phiếu lương),
và **bút toán thanh toán** gắn kèm (số bút toán bấm mở trang Bút toán); tạo chứng từ từ một hoá đơn đã ghi sổ
còn nợ với hai đường **Lưu nháp** và **Đăng ký + ghi sổ + đối soát một bước** (mirror wizard Register Payment của
Odoo); chi tiết nháp có nút **Ghi sổ** (sinh bút toán thanh toán) và **Hủy**. Tiền đề: BE có bộ endpoint
`/api/payments` (search/detail/create/register/post/cancel) — DTO chi tiết + lọc loại thanh toán bổ sung ở đợt này
(cần restart JVM mới có hiệu lực). Chứng từ lương và các payment sinh từ sao kê vẫn hiển thị trong danh sách như dữ
liệu `account.payment` bình thường. Từ 2026-12-21 trang thể hiện rõ chứng từ đã bị gỡ đối soát (cột Đối soát ở
danh sách + banner ở chi tiết) và cho xoá hẳn các chứng từ đó (kèm bút toán gắn kèm) khi không còn partial sống.
Trạng thái chứng từ đồng bộ theo vòng đời bút toán thanh toán khi thao tác ở trang Bút toán (đưa-về-nháp ⇒ Nháp,
huỷ ⇒ Đã huỷ, ghi sổ lại ⇒ Đã ghi sổ — mục 5). Từ 2026-12-21 form tạo mới còn chọn đích là **phiếu lương** đã xác
nhận còn phải trả để thanh toán lương một phần nhiều lần như hoá đơn (endpoint `/api/payments/payslip[/register]`);
trạng thái thanh toán của phiếu (đã trả/còn phải trả/Chưa trả–Một phần–Đã trả) hiển thị tại trang Phiếu lương (B.3)
chứ không phải dải băng trên bút toán như hoá đơn INV/BILL.

**2. Điều hướng & điểm vào.** Menu Kế toán → Chứng từ thanh toán (ngay sau Bút toán). URL `/accounting/customer-payments`,
`/accounting/customer-payments/[id]`, `/accounting/customer-payments/create` (dùng chung view chi tiết); vào thêm từ dòng thanh toán
ở bảng Thanh toán liên quan trên chi tiết INV/BILL (B.4).

**3. Giao diện.**

```
Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Loại thanh toán▾][Trạng thái▾][từ ngày–đến ngày thanh toán]
           bảng: STT | Số chứng từ | Ngày thanh toán | Đối tác | Loại thanh toán (Thu tiền/Chi tiền) | Sổ nhật ký | Số tiền | Trạng thái (wordmark 1 khối) | Đối soát (Đã đối soát/Đã gỡ đối soát/Chưa đối soát) | Thao tác (nút xoá khi `deletable`)
Chi tiết:  [← 32px] Số chứng từ .......... cột phải canh phải: wordmark 3 đoạn trên (Nháp→Đã ghi sổ→Đã hủy), hàng nút hành động dưới
           tabs: Thông tin chung | Thông tin khác
           - Thông tin chung: lưới header (Hoá đơn*/Phiếu lương* khi tạo mới — chọn đích bằng hai nút
             Thanh toán hoá đơn/Thanh toán lương ở đầu tab, Đối tác chỉ đọc suy từ chứng từ đích, Loại thanh toán chỉ đọc,
             Sổ nhật ký* (tạo mới)/chỉ đọc, Ngày thanh toán, Số tiền, Số bút toán + nút mở (chỉ chi tiết))
             + khối liên quan đổi theo loại chứng từ: thanh toán hoá đơn mua/bán hàng hiện bảng Hoá đơn liên quan
               (Số hoá đơn | Loại chứng từ | Ngày hoá đơn | Trạng thái | Thanh toán | Tổng tiền | Đã đối soát với
               chứng từ này | Còn nợ; bấm dòng mở trang Bút toán của hoá đơn — INV/BILL chính là chi
               tiết bút toán); thanh toán lương hiện bảng Phiếu lương liên quan (Số phiếu lương | Nhân viên |
               Kỳ lương | Thực nhận | Đã đối soát với chứng từ này | Trạng thái; bấm dòng mở chi tiết
               Phiếu lương — không mở bút toán lương đối tác)
             + khối Bút toán thanh toán: số bút toán bấm mở được + trạng thái bút toán (hoặc ghi chú chưa có bút toán khi nháp)
           - Thông tin khác: Loại đối tác | Tiền tệ | Trạng thái chứng từ (chỉ đọc) + Ghi chú (chỉ đọc)
           - Dòng lỗi đỏ + thông báo thành công ngay dưới header
           - Banner cảnh báo cam khi chứng từ đã bị gỡ đối soát (`unreconciled`: đã ghi sổ + có hoá đơn đăng ký
             nhưng đã đối soát hiện tại = 0, kèm câu bút toán đã huỷ nếu `journalEntryState='cancel'`)
           - Dialog xác nhận Hủy chứng từ / Xoá chứng từ (xoá chỉ hiện theo cờ `deletable`)
```

Nút theo trạng thái (icon 36px viền divider + tooltip): Tạo mới = Lưu nháp (`tabler-device-floppy`) + Đăng ký và ghi
sổ (`tabler-check`); chi tiết nháp = Ghi sổ (`tabler-check`) + Hủy (`tabler-ban`, dialog). Form tạo mới có hai nút
chips chọn đích ở đầu tab Thông tin chung — **Thanh toán hoá đơn** (mặc định) / **Thanh toán lương**: đổi loại giữ
nguyên sổ/ngày/số tiền đã nhập, chỉ đổi ô chọn đích (Hoá đơn ↔ Phiếu lương) và nguồn suy Đối tác/Loại thanh toán;
vào từ chi tiết phiếu lương với `?payslipId=` (nút Tạo chứng từ thanh toán lương ở B.3) thì tự chuyển sang Thanh
toán lương và chọn sẵn phiếu đó. Nút Xoá (`tabler-trash`,
dialog) chỉ hiện khi DTO `deletable` — nháp/đã huỷ hoặc không còn đối soát sống, kể cả chi tiết đã ghi sổ đã bị gỡ
đối soát. Số chứng từ đã ghi sổ là
tên bút toán thanh toán (đúng `_compute_name` của Odoo); nháp hiện mã PAY… tạm của BE.

**4. Cách thao tác.** Danh sách: tìm theo số chứng từ/đối tác/ghi chú, lọc loại thanh toán (Tất cả/Chi tiền/Thu tiền),
trạng thái, khoảng ngày thanh toán, đổi trang; bấm dòng → chi tiết; nút Tạo mới → form trống. Tạo mới: chọn hoá đơn đã
ghi sổ còn nợ (đối tác/loại thanh toán tự suy, số tiền điền sẵn bằng số còn nợ — sửa xuống nếu trả một phần;
vào từ nút Thanh toán trên chi tiết INV/BILL với `?invoiceId={id}` từ 2026-12-22 thì tự chọn sẵn hoá đơn đó
cùng cơ chế một lần như `?payslipId=`), chọn sổ
ngân hàng/tiền mặt, ngày thanh toán → Lưu nháp (mở chi tiết nháp) hoặc Đăng ký và ghi sổ (hoá đơn về Đã thanh toán tiệm cận).
Chế độ **Thanh toán lương**: chọn phiếu đã xác nhận còn phải trả (Đối tác hiện tên nhân viên, Loại thanh toán cố định
Chi tiền, số tiền điền sẵn bằng **phần còn phải trả** của phiếu) → cùng hai nút Lưu nháp/Đăng ký và ghi sổ; đăng ký một
bước đối soát với dòng phải trả 334* của phiếu — trả trọn phần còn lại thì phiếu chuyển Đã trả (`paidDate`), trả một
phần thì phiếu giữ nguyên trạng thái và chọn lại được ở lần trả tiếp theo (tiến độ xem tại trang Phiếu lương, B.3).
Chi tiết nháp:
Ghi sổ để sinh bút toán thanh toán, hoặc Hủy qua dialog. Mọi dòng hoá đơn/bút toán liên quan bấm mở trang Bút toán;
dòng phiếu lương liên quan (thanh toán lương) bấm mở chi tiết Phiếu lương tương ứng. Xoá: nút thùng rác trên dòng
(danh sách) hoặc ở header chi tiết chỉ hiện khi BE cho xoá (`deletable`) — xác nhận ở dialog rồi danh sách tải lại
(chi tiết quay về danh sách); chứng từ còn đối soát thật không có nút xoá và BE từ chối nếu gọi trực tiếp.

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
- **Thể hiện + xoá chứng từ đã gỡ đối soát** (2026-12-21 theo yêu cầu người dùng): DTO danh sách/chi tiết kèm
  `reconciledAmount` (tổng partial còn sống suy tại thời điểm đọc, bỏ đối soát nội bộ), `unreconciled` (đã ghi sổ +
  có hoá đơn đăng ký nhưng đã đối soát hiện tại = 0) và `deletable`. Danh sách thêm cột **Đối soát** (Đã đối soát
  xanh lá / Đã gỡ đối soát cam / Chưa đối soát / “—” cho nháp-đã huỷ hoặc BE cũ chưa trả trường) qua bộ chọn cột +
  cột **Thao tác** luôn hiện với nút xoá thu gọn 21px chỉ khi `deletable` (dialog xác nhận, invalidate cache trang).
  Chi tiết hiện banner cảnh báo khi `unreconciled` (kèm câu bút toán đã huỷ nếu `journalEntryState='cancel'`) + nút
  Xoá ở header theo `deletable`. `DELETE /api/payments/{id}` (`PaymentService.deletePayment`) chỉ cho xoá khi không
  còn partial sống — còn đối soát thật bị từ chối kèm số tiền (phải gỡ đối soát trước qua trang Bút toán như Odoo);
  xoá gồm bút toán thanh toán gắn kèm + liên kết hoá đơn qua `DocumentReversalService.unlinkPayment` (đúng thứ tự
  button_draft → unlink của Odoo). Ca thật: PBNK1/2026/00003 (payment 5 — bút toán 11 bị sửa lệch 1 rồi huỷ, hoá đơn
  đã trả bằng payment mới) hiện cờ đã-gỡ-đối-soát/xoá-được đúng nghĩa và đã không còn trong dữ liệu cùng bút toán 11
  và liên kết của nó trong lúc kiểm chứng live.
- **Đồng bộ trạng thái theo vòng đời bút toán thanh toán** (2026-12-21 — xử lý lệch ghi nhận ở mục 10 trước đây;
  đối chiếu mã nguồn Odoo 20 `account_payment.py`: `_compute_state` chỉ lật `paid`↔`reconciled` theo residual, còn
  `draft`/`canceled` đi theo các action của chính payment kéo bút toán theo chiều tương ứng): BE đồng bộ state lưu
  của các payment gắn trên dòng bút toán tại ba ranh giới ở trang Bút toán (`JournalEntryService.syncLinkedPaymentStates`
  mới — đưa-về-nháp ⇒ `DRAFT`, huỷ ⇒ `CANCEL`; ghi sổ lại trong `syncCounterpartInvoicesAfterPosting` ⇒ `POSTED`,
  payment đã `CANCEL` tường minh không tự hồi sinh). Lưới an toàn ở đường đọc: DTO danh sách/chi tiết suy trạng thái
  hiệu lực (`PaymentService.effectiveStateOf` + bản sao cùng phép trong `SalesWorkflowResponseMapper`) — state lưu là
  nguồn chính, bút toán gắn kèm đã huỷ/nháp/đã ghi sổ qua đường khác (vd `DocumentReversalService`) thắng state lưu cũ,
  riêng payment đã `CANCEL` tường minh luôn thắng. FE không đổi logic (map thẳng `state` API trả; banner/cột Đối soát
  vẫn theo cờ `unreconciled`). Lưu ý ca sửa số tiền bút toán thanh toán (gỡ đối soát, bút toán ghi sổ lại): payment đúng
  là vẫn Đã ghi sổ — phân biệt bằng cột Đối soát/banner chứ không phải trạng thái.
- **Thanh toán lương từ phiếu + trạng thái thanh toán tại phiếu** (2026-12-21 theo yêu cầu người dùng — xây
  chức năng thanh toán lương nhiều lần cho nhân viên tương tự thanh toán hoá đơn, khác biệt cốt lõi là trạng
  thái thanh toán hiển thị ở **phiếu lương** chứ không phải trên bút toán như INV/BILL):
  - *BE*: endpoint mới `POST /api/payments/payslip` (nháp) + `/payslip/register` (một bước) cùng payload
    `{payslipId, amount, journalId, paymentDate}` (`CreatePaymentRequest.payslipId`). `PaymentService.createPayslipPayment`:
    phiếu phải có bút toán lương **đã ghi sổ**, số tiền ≤ tổng còn phải trả suy tại thời điểm đọc trên các dòng
    334* chiều Có của bút toán lương (cùng định nghĩa dòng phải trả với `PayrollPaymentService`, residual suy
    balance − partials như `derivedResidual`); đối tác = đối tác trên dòng phải trả, thiếu thì tra đúng một
    partner theo tên nhân viên (fail-closed, không tự tạo master — cùng quy tắc `resolveEmployeePartner`);
    payment outbound/supplier, memo = tên phiếu, gắn với **bút toán lương** qua cùng liên kết
    `account_move__account_payment` như hoá đơn nên chi tiết tách phiếu sang `relatedPayslips` và cờ
    đã-gỡ/xoá-được áp dụng nguyên vẹn (kể cả bản nháp). Ghi sổ (`postPayslipPayment` trong `postPayment`):
    Nợ từng tài khoản 334* theo phân bổ số tiền điền lần lượt các dòng phải trả còn nợ, Có tài khoản thanh
    toán của sổ bank/cash, nhãn “Payroll Payment”; số tiền vượt phần còn trả tại thời điểm ghi sổ bị từ chối.
    Đăng ký một bước đối soát trực tiếp (`reconcilePayslipPayment`, mirror `PayrollPaymentService.reconcile`):
    partial giữa dòng Nợ 334* của bút toán thanh toán và dòng phải trả cùng tài khoản — đối soát tay qua
    `ReconciliationService` trước đây không dùng được vì dòng 334 của phiếu thường không có đối tác trong khi dòng
    thanh toán mang đối tác nhân viên (từ 2026-12-22 đã có ngoại lệ cho cặp có liên kết — B.15 mục 5); dòng phải trả đóng kín thì gắn cùng nhóm full-reconcile kèm mọi partial
    cũ chạm dòng đó. Trả trọn phần còn phải trả ⇒ phiếu `paid` + `paid_date` = ngày thanh toán (mirror
    `action_payslip_paid` của Odoo); trả một phần giữ nguyên trạng thái phiếu. Xoá chứng từ đã trả trọn
    (`DELETE`, qua `unlinkPayment`) thì phiếu tính lại: còn phải trả ⇒ về `validated`, bỏ `paidDate`. Ghi sổ
    nháp thủ công (nút Ghi sổ chi tiết) không tự đối soát — như hoá đơn, đối soát lại qua màn Đối soát (F-16)
    được qua rào cùng-đối-tác nhờ liên kết thanh toán ↔ phiếu (ngoại lệ từ 2026-12-22 — B.15 mục 5) và đóng
    trọn thì phiếu lật `paid` ngay tại màn Đối soát.
  - *FE tạo mới*: hai nút chọn đích Thanh toán hoá đơn/Thanh toán lương ở đầu tab Thông tin chung; ô chọn
    phiếu nạp từ `GET /hrm/hr/payslips/search?state=validated` (lặp trang 200) lọc `amountRemaining > 0`,
    nhãn kèm “Còn phải trả …”, số tiền điền sẵn bằng còn phải trả; Đối tác hiện tên nhân viên, Loại thanh
    toán cố định Chi tiền; validate vượt còn phải trả ngay trên form (BE kiểm lại). Vào từ chi tiết phiếu
    (B.3) với `?payslipId=` tự chọn sẵn. Bảng Phiếu lương liên quan ở form tạo hiện dòng tạm từ phiếu đã chọn
    như hoá đơn.
  - *Hiển thị tại phiếu lương* (B.3): DTO summary phiếu kèm `amountPaid`/`amountRemaining`/`paymentStatus`
    (`not_paid`/`partial`/`paid`) `PayslipQueryService` suy tại thời điểm đọc — danh sách thêm cột **Thanh toán**;
    chi tiết tab Thông tin khác thêm 3 ô chỉ đọc; tab Chứng từ liên quan thêm dòng tổng hợp trạng thái thanh
    toán + nút **Tạo chứng từ thanh toán lương** (khi còn phải trả, mở form tạo ở đây chọn sẵn phiếu) + bảng
    **Chứng từ thanh toán lương** từ `relatedPayments` của chi tiết bút toán lương (bấm dòng mở F-21).
- **Khối liên quan đổi theo loại chứng từ** (bổ sung 2026-12-21 theo yêu cầu người dùng): chứng từ đối tác đã đối soát
  mà là **bút toán lương** (có phiếu lương gắn `hr_payslip.move_id`) thì BE tách sang `relatedPayslips` (kèm
  `reconciledAmount` với chứng từ này, fetch join nhân viên như khối phiếu lương của B.4) thay vì liệt kê trong
  `relatedInvoices`, và FE hiện tiêu đề **"Phiếu lương liên quan"** với bảng phiếu (số phiếu/nhân viên/kỳ/thực nhận/
  đã đối soát/trạng thái nguyên văn), bấm dòng mở `/hr/payslips/{id}` — phiếu lương và bút toán lương là hai chứng từ
  khác nhau nên không mở trang Bút toán của bút toán lương đối tác như với INV/BILL. Thanh toán hoá đơn giữ nguyên
  bảng **"Hoá đơn liên quan"** mở trang Bút toán; trường hợp vừa có phiếu vừa có hoá đơn (đối soát hỗn hợp) hiện cả
  hai khối. Nhận diện hoàn toàn từ dữ liệu BE trả (`relatedPayslips` có dòng hay không, cùng phép với `isPayrollEntry`
  ở B.4), FE không suy theo tên chứng từ/memo. DTO thiếu `relatedPayslips` (BE cũ chưa restart) hiện cảnh báo tải
  lại như khi thiếu `relatedInvoices`.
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
| `GET /api/payments/search` | `q,state,paymentType,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset` | Envelope `{data:PageResponse{items,totalCount}}` cho sườn phân trang server; items kèm `reconciledAmount`/`unreconciled`/`deletable` suy tại thời điểm đọc (2026-12-21) |
| `GET /api/payments/{id}` | — | `PaymentDetailResponse` nạp lưới header + `relatedInvoices[]` (thanh toán hoá đơn) + `relatedPayslips[]` (thanh toán lương, bổ sung 2026-12-21) + `journalEntryId/Name/State`; thiếu `relatedInvoices`/`relatedPayslips` = BE cũ → gợi ý restart |
| `POST /api/payments` | `{invoiceId,amount,journalId,paymentDate}` | Tạo nháp → chuyển sang `/[id]` |
| `POST /api/payments/register` | Như create | Tạo + ghi sổ + đối soát một bước → chuyển sang `/[id]` |
| `POST /api/payments/payslip` | `{payslipId,amount,journalId,paymentDate}` | Tạo nháp thanh toán lương (BE gắn bút toán lương, chặn vượt còn phải trả) → chuyển sang `/[id]` |
| `POST /api/payments/payslip/register` | Như trên | Đăng ký thanh toán lương một bước: ghi sổ + đối soát dòng 334*, trả trọn thì phiếu `paid` |
| `GET /hrm/hr/payslips/search` | `state=validated,limit=200,offset` (lặp trang) | Nạp ô chọn phiếu lương còn phải trả cho form tạo (lọc `amountRemaining>0` phía FE); PageResponse trần không envelope |
| `POST /api/payments/{id}/post` | Không body | Ghi sổ (sinh bút toán) → tải lại chi tiết |
| `POST /api/payments/{id}/cancel` | Không body | Hủy nháp; BE trả DTO chi tiết đã hủy dùng luôn |
| `DELETE /api/payments/{id}` | Không body | Xoá hẳn (2026-12-21): chỉ khi không còn partial sống (nháp/đã huỷ/đã gỡ đối soát) — còn đối soát thật bị 400 kèm số tiền; xoá gồm bút toán gắn kèm + liên kết qua `unlinkPayment` |
| `GET /acc/journal-entries` | `state=posted,moveType=in_invoice|out_invoice,limit=200,offset` (lặp trang) | Nạp ô chọn hoá đơn còn nợ cho form tạo mới |
| `GET /api/config/journals` | `limit=500` | Nạp ô chọn sổ (lọc bank/cash phía FE) |

**8. Thành phần & file chính.** `ChungTuThanhToanList.tsx`, `ChungTuThanhToanDetail.tsx` (wordmark
`PaymentStatusBar` 3 đoạn, dialog Hủy), `paymentTypes.ts` không tách (kiểu+nhãn khai ngay trong hai file như các
trang đơn); route `accounting/customer-payments/**`; menu Kế toán ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá
dictionary `txuChungTuThanhToan`); liên kết ngược từ bảng Thanh toán liên quan của `ButToanDetail` (B.4).

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện chứng từ thật (PBNK1… đã ghi sổ, lọc Chi tiền ra đúng các
chứng từ trả nhà cung cấp); mở PBNK1/2026/00001 thấy bảng Hoá đơn liên quan có BILL/2026/08/0001 đã đối soát trọn
363.000.000 và khối Bút toán thanh toán bấm mở được; mở một chứng từ thanh toán lương (memo `PAYROLL-…`) thấy khối
**Phiếu lương liên quan** thay vì Hoá đơn liên quan, bấm dòng mở đúng chi tiết phiếu của đợt trả (đối chiếu live
2026-12-21 trên BE đã nạp code mới: phiếu đã trả hiện đủ nhân viên/kỳ/thực nhận với số đã đối soát trọn số thanh
toán, `relatedInvoices` rỗng); tạo mới từ một hoá đơn còn nợ (chọn hoá đơn → số tiền điền bằng
còn nợ) → Đăng ký và ghi sổ → hoá đơn về Đã thanh toán, chứng từ mới hiện đúng số tiền/bút toán; tạo nháp khác → Hủy
qua dialog → trạng thái Đã hủy. Bổ sung 2026-12-21 (đã-gỡ-đối-soát + xoá): `PaymentServiceTest` 17/17 (thêm 4 ca:
chi tiết cờ đã-gỡ/xoá-được, xoá payment đã gỡ và nháp qua `unlinkPayment`, từ chối khi còn đối soát) cùng
`JournalEntryServiceTest` 25/25 + `ReconciliationServiceTest` 6/6; live trên JVM chính 8080 bản IntelliJ mới —
search trả đủ 3 trường (8 payment còn lại đều đã đối soát trọn, `deletable=false`), DELETE payment còn đối soát bị
400 đúng thông điệp; hai chứng từ xoá-được lúc rà soát (payment 5 đã gỡ đối soát, payment 9 đã huỷ của lượt
kiểm chứng trước) không còn trong dữ liệu cùng bút toán 11/liên kết của chúng. FE ESLint sạch 2 file, `tsc` không lỗi
ở 2 file này, `/en/accounting/customer-payments` + chi tiết HTTP 200. Bổ sung 2026-12-21 (đồng bộ state): `JournalEntryServiceTest`
28/28 (thêm 3 ca đưa-về-nháp/huỷ/ghi-sổ-lại đồng bộ payment), `PaymentServiceTest` 18/18 (thêm ca bút toán đã huỷ qua đường
khác ⇒ DTO báo `CANCEL`), `ReconciliationServiceTest` 6/6; live trên jar tạm cổng 18084 (đã tắt, không đụng JVM 8080) —
chu trình payment 6/bút toán 14: đưa bút toán về nháp ⇒ payment `DRAFT` (tìm thấy qua `search?state=DRAFT`, `deletable=true`),
ghi sổ lại ⇒ `POSTED`, tên PBNK1/2026/00004 và số đã đối soát 10.072.728 giữ nguyên (khôi phục nguyên trạng). Cần restart
JVM chính 8080 để bản này có hiệu lực trên FE đang chạy. Bổ sung 2026-12-21 (thanh toán lương từ phiếu):
`PaymentServiceTest` 24/24 (thêm 6 ca: nháp từ phiếu, chặn vượt còn phải trả, chặn phiếu đã trả trọn,
trả một phần giữ validated, trả trọn ⇒ paid + full-reconcile, xoá hoàn phiếu về validated) cùng
`JournalEntryServiceTest` 28/28 + `ReconciliationServiceTest` 6/6 + `PayslipServiceTest` 8/8; live trên jar tạm
cổng 18084 (đã tắt) với phiếu thử 4 (Simon Jones 08/2026, còn phải trả 500.000): đăng ký 500.001 bị 400;
trả 200.000 ⇒ `amountPaid` 200.000/còn 300.000/`partial`, phiếu vẫn validated; trả nốt 300.000 ⇒ phiếu `paid`,
`paidDate` = ngày thanh toán, DTO phiếu trả đủ 3 trường mới; tạo nháp 100.000 ⇒ chi tiết hiện Phiếu lương liên
quan (đã đối soát 0), ghi sổ nháp ⇒ cờ đã-gỡ/xoá-được đúng nghĩa, phiếu không đổi; xoá các chứng từ thử theo
chuỗi đưa-về-nháp → huỷ bút toán → DELETE hoàn phiếu về validated/chưa trả trọn (phiếu thử 4 còn lại ở trạng thái
validated chưa trả để thử tiếp trên UI — xoá tay nếu không cần). FE ESLint sạch 4 file, `tsc` 0 lỗi mới,
`/en/accounting/customer-payments[/create]` + `/en/hr/payslips[/4]` HTTP 200. Cần restart JVM chính 8080.

**10. Giới hạn & khác biệt Odoo.** Một trang gộp cả thu tiền khách hàng lẫn chi tiền nhà cung cấp (Odoo tách hai menu
Vendor/Customer Payments — lọc Loại thanh toán ở trang này tương đương); tạo chứng từ luôn gắn đúng **một** chứng từ đích
(hoá đơn hoặc phiếu lương) chứ chưa phân bổ nhiều hoá đơn/phiếu/một phần theo dòng như form payment Odoo 20, chưa có payment
method line/phí chiết khấu/dòng write-off trên giao diện này (các đường sao kê/khác tiền tệ của BE giữ endpoint riêng);
sửa dòng chứng từ sau ghi sổ đi qua trang Bút toán (B.15/F-15 chưa làm màn hình hoá đơn riêng) — trang này chỉ đọc
sau khi đã ra khỏi nháp; ghi chú chứng từ do BE tự điền bằng số hoá đơn khi tạo (API tạo không nhận memo). Xoá qua
trang này chỉ áp khi không còn đối soát sống (`deletable`) — chứng từ còn đối soát muốn xoá vẫn phải gỡ đối soát trước
qua trang Bút toán như Odoo; trạng thái lưu của payment nay đồng bộ theo vòng đời bút toán ở F-04 và DTO suy thêm
trạng thái hiệu lực ở đường đọc (mục 5) — khác biệt còn lại với Odoo: `_compute_state` của Odoo tách `paid`/`reconciled`
theo residual, ERP gộp cả hai thành Đã ghi sổ nên phép suy chỉ phủ nháp/đã ghi sổ/đã huỷ (ca sửa bút toán thanh toán làm
gỡ đối soát nhưng bút toán vẫn đã ghi sổ thì payment vẫn Đã ghi sổ — phân biệt bằng cột Đối soát/banner như trên).

### B.21 F-22 — Hoá đơn bán hàng (Kế toán)

**1. Tổng quan.** Danh sách hoá đơn bán hàng (`account.move` loại `out_invoice` — trang customer-invoices của Odoo)
để tiện theo dõi riêng khỏi trang Bút toán tổng hợp (F-04): cùng nguồn dữ liệu journal entries, lọc sẵn
`moveType=out_invoice` phía BE. Chi tiết hoá đơn là **đúng trang chi tiết Bút toán** của chứng từ INV đó (dùng lại
nguyên component `ButToanDetail`: khối hoá đơn còn phải thu/đã thanh toán, bảng Thanh toán liên quan + Đơn liên
quan dạng bảng, tab Chi tiết hoá đơn, dải băng thanh toán — xem B.4 mục 3/5). Không có nút Tạo mới: hoá đơn sinh từ
đơn bán đã xác nhận (F-18); hoá đơn nháp sửa/thêm/xoá được dòng sản phẩm ngay ở tab Chi tiết hoá đơn từ 2026-12-22 (xem B.4 mục 5). Hoàn trả bán hàng (`out_refund`) không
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
trang; bấm dòng → chi tiết INV ở path này. Trong chi tiết mọi thao tác như B.4 (gồm cả Đưa về nháp/Ghi sổ/Hủy;
tab Hạng mục bút toán chỉ đọc, còn dòng hàng hoá ở tab Chi tiết hoá đơn sửa được khi nháp từ 2026-12-22;
hoá đơn đã ghi sổ còn nợ hiện nút Thanh toán/Đối soát như B.4).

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
đơn bán đã xác nhận — sửa dòng hoá đơn nháp đã có từ 2026-12-22 ở tab Chi tiết hoá đơn, xem B.4 mục 5); danh sách chưa lọc theo trạng thái thanh toán phía BE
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

### B.23 F-24 — Tổng quan ngày nghỉ (Time Off)

**1. Tổng quan.** Xem/tạo/sửa/duyệt đơn nghỉ (`hr.leave` của Odoo) trên **lưới tháng** cùng định dạng
trang Chấm công (F-02): hàng nhân viên, cột từng ngày, ô ngày hiện nhãn ngắn của đơn nghỉ phủ ngày đó
(mã loại + phân đoạn cả ngày/buổi sáng/buổi chiều/theo giờ) với nền theo trạng thái duyệt; bấm ô ngày
(kể cả ô trống) mở hộp thoại kéo-thả của ngày để xem các đơn, tạo/sửa đơn và duyệt/từ chối/huỷ/đưa về
chờ duyệt/xoá. Từ 2026-12-17 trang này đổi tên thành **Tổng quan ngày nghỉ** (giữ nguyên URL `/hr/time-off`
và khoá panel lịch sử `hr/time-off`) để nhường tên "Ngày nghỉ" cho trang danh sách/chi tiết mới F-25 chạy
song song cùng dữ liệu đơn nghỉ. Đối chiếu Odoo txu1 qua RPC: model `hr.leave` (state `confirm/validate1/validate/refuse/
cancel` — **không có `draft`**, đơn mới vào thẳng `confirm`), loại nghỉ nằm trên `hr.work.entry.type`
(không còn `hr.leave.type` ở Odoo 20) với `leave_validation_type`/`allocation_validation_type`/
`request_unit`/`requires_allocation`, action quản lý "All Time Off" (list + gantt tháng theo nhân viên).
Tiền đề: BE có `/hrm/hr/time-offs` (search mới 2026-12-17 — **cần khởi động lại JVM** mới có hiệu lực;
bản cũ chưa restart thì trang hiện lỗi rõ ràng kèm gợi ý restart, lưới vẫn vẽ khung ngày nghỉ theo lịch).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Tổng quan ngày nghỉ (sau trang Ngày nghỉ F-25). URL `/hr/time-off`. Route file chỉ
render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn); panel lịch sử dùng chung có nút
bật/tắt cuối cụm điều khiển tháng như các trang Nhân sự khác (khoá `hr/time-off`).

**3. Giao diện.**

```
Header: [◀ tháng ▶] [Tải lại icon]  Tổng quan ngày nghỉ
┌ Bảng lưới tháng (bọc trái/phải/trên, cuộn ngang khi hẹp) ──────────────┐
│ Nhân viên (ghim trái) │ 01  02  ...              │ Tổng               │
│ Tên nhân viên         │ 105 ...                  │ ...                │
│ Tổng tháng            │ số đơn đã duyệt/ngày     │ ...                │
└──────────────────────────────────────────────────────────────────────┘
Hộp thoại ngày (560px, kéo-thả): thẻ tổng (đơn trong ngày / ngày đã duyệt hôm nay);
  thẻ từng đơn (loại, khoảng ngày, thời lượng, wordmark trạng thái 30px + hàng nút hành động);
  form tạo/sửa (loại nghỉ, lý do, từ/đến ngày, thời lượng, số dư còn lại khi loại yêu cầu cấp phát)
```

Màu ô theo trạng thái của đơn chính trong ngày (đã sắp xếp validate > validate1 > confirm > refuse >
cancel): đã duyệt xanh lá đậm, duyệt bước 1 cam, chờ duyệt xanh dương nhạt, từ chối đỏ nhạt (chữ gạch
ngang), đã huỷ xám nhạt (gạch ngang) — cùng tinh thần decoration của gantt/list Odoo (`state` badge:
warning với confirm/validate1, success với validate, danger với refuse). Ngày nghỉ theo lịch làm việc
vẫn tô primary mờ + hôm nay cam nhạt như F-02, nhưng nền trạng thái đơn đặt sau cùng để đơn luôn nhìn
thấy. Ô có nhiều đơn hiện đơn chính + dòng `+n`; phân đoạn nửa ngày hiện `½S`/`½C`, theo giờ hiện số giờ.

**4. Cách thao tác.** Chọn tháng (nút trước/sau hoặc picker) hoặc Tải lại → lưới tải lại; rê chuột ô có
đơn → tooltip liệt kê từng đơn (loại, số ngày, phân đoạn, trạng thái chữ thường; Grow tắt qua theme như F-02 nên text không dịch chuyển khi hiện). Bấm bất kỳ ô ngày nào
→ hộp thoại ngày: xem các đơn phủ ngày; **Tạo đơn nghỉ** → chọn loại (chỉ loại nghỉ còn chọn được),
lý do tuỳ chọn, từ/đến ngày, thời lượng theo `request_unit` của loại (cả ngày/sáng/chiều với loại nửa
ngày, theo giờ với loại giờ) → Tạo đơn. Trên thẻ đơn: **Duyệt** (`both` ở confirm thành “Duyệt bước 1”,
ở validate1 là bước cuối), **Đưa về chờ duyệt** (validate1/validate/refuse), **Từ chối** (confirm/
validate1), **Huỷ đơn** (confirm/validate1/validate), **Sửa** (confirm/validate1/cancel — lưu sửa đưa
đơn về chờ duyệt như hành vi `update` của BE), **Xoá** (không phải validate; xác nhận tại thẻ). Mọi
thao tác thành công tải lại tháng; lỗi BE hiện nguyên văn ở Alert/form trong hộp thoại.

**5. Nghiệp vụ & quy tắc.**
- FE: chỉ giữ dữ liệu tháng đang xem; ô ngày chứa mọi đơn chồng lấp ngày đó (BE lọc chồng khoảng ở
  `search`); nhãn ô rút mã loại bỏ tiền tố `LEAVE`; phân đoạn nửa ngày suy từ cặp period như BE
  (`am→am`/`pm→pm` một ngày là nửa ngày; đơn vị giờ lấy giờ chồng lấp từ `date_from/date_to`); tổng
  cột Tổng của nhân viên là tổng ngày **đã duyệt** theo phân đoạn từng ngày (cả ngày = 1, nửa ngày =
  nửa giờ chuẩn ngày đó/8), chân bảng là số đơn đã duyệt phủ từng ngày. Endpoint `search` phía BE
  chỉ trả dòng nghỉ thật: các dòng OT do validate chấm công vật chất hoá vào `hr_leave`
  (`count_as='working_time'` — nơi ở tạm để payroll tính tăng ca, hiển thị đúng chỗ ở bảng Chấm công
  F-02) bị loại khỏi cả `totalCount` lẫn items từ 2026-12-19, nên lưới này không còn lẫn OT.
- BE (`TimeOffService`): tạo → `confirm` và tính giờ/ngày theo lịch nhân viên (nửa ngày = nửa giờ chuẩn
  đã điều chỉnh, theo giờ phải khai tường minh không vượt giờ chuẩn khoảng); **update chỉ khi chưa
  validate/refuse** và luôn dựng lại ở `confirm`; duyệt kiểm soát số dư nếu loại yêu cầu cấp phát
  (`allocated − taken ≥ requested`; loại bật `allows_negative` được âm tới `-max_allowed_negative` nhưng vẫn phải có phân bổ đã duyệt tồn tại — đúng nhánh `_check_validity` của Odoo, bổ sung 2026-12-17), loại `both` duyệt 2 bậc (`validate1` chưa trừ số dư/chưa sinh
  dòng lịch), duyệt xong sinh `resource_calendar_leaves`; refuse/cancel/back-to-approval gỡ dòng đó;
  xoá chỉ khi chưa validate (validate phải refuse/cancel/back trước). Chỉ đơn `validate` được payroll
  đọc sinh dòng nghỉ trên phiếu lương.
- Khác biệt Odoo đã khai: form Odoo chỉ cho sửa ngày khi `confirm` (list readonly cả `validate1`), BE
  cho sửa cả `validate1`/`cancel` — FE hiển thị theo quy tắc BE đang chạy (có ghi chú tại thẻ đơn
  `validate1`); nút “New Group Time Off” (tạo cho nhiều nhân viên) của Odoo không có ở trang này;
  cấp phát hạn mức (`hr.leave.allocation`) có endpoint BE nhưng màn hình quản lý cấp phát riêng chưa
  xây (trang này chỉ hiện số dư còn lại khi tạo/sửa đơn qua `/balances`).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (BangNghiPhep)
    participant BE as BE
    FE->>BE: GET /hrm/hr/time-offs/search?dateFrom..dateTo&limit=200&offset=0
    loop đến khi đủ totalCount
        FE->>BE: GET /hrm/hr/time-offs/search?...&offset=200,400...
    end
    FE->>BE: GET employees + work-entry-types + lịch làm việc/ngày nghỉ lịch (danh mục chung)
    FE->>FE: gom đơn theo nhân viên × ngày, tô mờ ngày nghỉ theo lịch như F-02
    FE->>BE: POST /hrm/hr/time-offs (tạo) | PUT /{id} (sửa) | POST /{id}/approve|refuse|cancel|back-to-approval | DELETE /{id}
    FE->>FE: tải lại lưới tháng sau khi thao tác xong
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/time-offs/search` | `q,employeeId,departmentId,dateFrom,dateTo` (chồng lấp theo request dates), `state,workEntryTypeId,sortBy,sortDir,offset,limit(≤200)` | `PageResponse{items,totalCount,...}` **không envelope**; lặp offset tới đủ `totalCount`; mỗi dòng kèm `employeeName,departmentName,workEntryTypeName/Code`; từ 2026-12-19 chỉ trả dòng nghỉ (loại dòng OT `count_as='working_time'` vật chất hoá) |
| `GET /hrm/hr/time-offs/{id}` | — | Chi tiết đơn (mapper dùng chung với search) |
| `POST /hrm/hr/time-offs` | `{employeeId,workEntryTypeId,name?,requestDateFrom/To,requestDateFromPeriod/ToPeriod,requestDuration(dữ liệu day/half_day/hour),numberOfHours?}` | Tạo đơn `confirm` → tải lại tháng |
| `PUT /hrm/hr/time-offs/{id}` | Như create | Sửa đơn chưa validate/refuse; đơn dựng lại ở `confirm` |
| `POST /hrm/hr/time-offs/{id}/approve` · `/refuse` · `/cancel` · `/back-to-approval` | Không body | Duyệt (2 bậc với loại `both`)/từ chối/huỷ/đưa về chờ duyệt; lỗi số dư và rào trạng thái hiện nguyên văn |
| `DELETE /hrm/hr/time-offs/{id}` | — | Xoá đơn chưa validate |
| `GET /hrm/hr/time-offs/balances` | `employeeId,workEntryTypeId,asOfDate?` | Số dư còn lại hiển thị trong form khi loại yêu cầu cấp phát |
| `GET /api/config/{employees,work-entry-types,resource-calendar-attendances,resource-calendar-leaves}` | `limit=500` lặp trang | Hàng lưới, loại nghỉ cho form, tô mờ ngày nghỉ theo lịch như F-02 |

**8. Thành phần & file chính.** `src/views/demo/nghiphep/BangNghiPhep.tsx`, `LeaveDayDialog.tsx`
(wordmark `LeaveStateWordmark` 30px + form tạo/sửa dùng chung một hộp thoại), `timeOffUtils.ts` (kiểu dữ
liệu, `getMonthDays`/`getAdjustedStandardHours` theo mẫu F-02, phân đoạn trong ngày); route
`hr/time-off/page.tsx`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá `txuTongQuanNghiPhep` từ 2026-12-17);
dùng chung `DraggableDialog`, khung trang chuẩn và panel lịch sử dùng chung (`hr/time-off`).

**9. Kiểm chứng nhanh.** Sau restart JVM BE: chọn tháng có đơn đã duyệt (vd 06/2026 trên txu1 đối chiếu
thủ công số lượng với API `search`) — ô hiện mã loại + nền trạng thái; bấm ô trống ngày làm việc → Tạo
đơn nghỉ cả ngày cho nhân viên đó → đơn `confirm` hiện trên lưới; Duyệt → nền chuyển đã duyệt; sửa
ngày của đơn `validate1` (loại `both`) thấy ghi chú đưa về chờ duyệt. Trước restart: trang hiện Alert
lỗi kèm gợi ý restart thay vì vỡ hình. ESLint sạch file mới, `tsc` 0 lỗi mới, HTTP 200 ở `/en/hr/time-off`.

**10. Giới hạn & khác biệt Odoo.** Chưa có: tạo đơn cho nhiều nhân viên cùng lúc (wizard
`hr.leave.generate.multi.wizard` của Odoo), màn hình quản lý kế hoạch tích lũy/cộng dồn
(`hr.leave.accrual.plan`/`level` — trang Phân bổ ngày nghỉ F-26 đã có từ 2026-12-17 để quản lý hạn mức
gốc và chọn kế hoạch khi tạo phân bổ; trang này vẫn chỉ đọc số dư qua `/balances`),
file đính kèm chứng từ cho loại nghỉ yêu cầu giấy tờ, calendar/gantt góc nhìn năm của Odoo. Form Odoo
khoá sửa ngày từ `validate1` còn BE cho sửa (ghi chú ở mục 5). Endpoint mới cần khởi động lại JVM BE.

### B.24 F-25 — Ngày nghỉ (Time Off, danh sách + chi tiết)

**1. Tổng quan.** Quản lý đơn nghỉ (`hr.leave`) dạng **danh sách phân trang server + form chi tiết/tạo mới**
theo định dạng chuẩn trang Nhân viên (F-01), mirror UI duyệt đơn của Odoo tại `time-off-approval`
(action 907 "Tất cả đơn nghỉ phép": list có nút Phê duyệt/Từ chối theo dòng + nút Phê duyệt/Từ chối hàng
loạt trên header list, form manager với nút Approve/Validate/Back to Approval/Refuse/Cancel theo các cờ
`can_*` và statusbar trạng thái). Chạy song song với lưới tháng Tổng quan ngày nghỉ (F-24) trên cùng
endpoint/BE như nhau — F-24 hợp xem theo tháng + thao tác nhanh theo ô ngày, F-25 hợp xem/tìm/duyệt
theo từng đơn. Tiền đề: BE có `/hrm/hr/time-offs/search` + `GET /{id}` + CRUD/trạng thái như F-24 và
danh mục `employees`/`work-entry-types`/`departments` qua `/api/config/*`.

**2. Điều hướng & điểm vào.** Menu Nhân sự → Ngày nghỉ (sau Chấm công, trước Tổng quan ngày nghỉ).
URL `/hr/leaves` (danh sách), `/hr/leaves/[id]` (chi tiết), `/hr/leaves/create` (tạo mới, dùng chung
view chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn);
panel lịch sử dùng chung theo khoá `hr/leaves` (`userHistory.ts`).

**3. Giao diện.**

```
Danh sách: header tiêu đề "Ngày nghỉ" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [Trạng thái▾] [Loại nghỉ▾]
  Bảng: STT | Nhân viên | Loại nghỉ | Từ ngày | Đến ngày | Thời lượng | Trạng thái (wordmark 1 khối) |
        thao tác (icon duyệt/từ chối nhanh trên dòng đang chờ, thu gọn cao 21px như nút xoá TaiKhoanList)
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Tên nhân viên #id] [chip trạng thái] ..... cụm phải dạng cột:
          hàng trên [wordmark 30px][nút panel lịch sử]; hàng dưới [icon hành động 36px theo trạng thái][💾 Lưu 36px]
          (mẫu cột như trang Bút toán từ 2026-12-19 — nút panel ghim góc phải trên cùng như trang danh sách)
  Form 1 khối không tab (mẫu TaiKhoanDetail) lưới xs=12 sm=6 md=4 spacing 4:
    Nhân viên* | Loại nghỉ* | Phòng ban (chỉ đọc) | Mô tả (md=8) | Kiểu duyệt (chỉ đọc) |
    Từ ngày* | Đến ngày* | Thời lượng theo request_unit của loại | Số giờ nghỉ* (chỉ loại giờ) |
    dòng số dư còn lại khi loại yêu cầu cấp phát | Thời lượng đã tính + Người duyệt lần đầu/hai (chỉ đọc, sửa)
```

Trạng thái: tải đầu hiện spinner bảng; chuyển trang/lọc giữ bảng cũ mờ + `LinearProgress` nhỏ; chi tiết
đang tải hiện spinner trong khung Card; form chỉ-đọc (validate1/validate/refuse) khoá mọi ô nhập kèm dòng
hướng dẫn dưới header; nút Lưu chỉ hiện khi tạo mới hoặc đơn sửa được (`confirm`/`cancel`).

**4. Cách thao tác.** Danh sách: gõ tìm kiếm (debounce 400ms theo nhân viên/mô tả/mã loại phía BE), lọc
trạng thái/loại nghỉ, đổi trang/chọn trang kề prefetch; bấm icon ✔ trên dòng chờ duyệt → duyệt (loại
`both` ở `confirm` nhãn "Duyệt bước 1"), icon ✖ → từ chối (không hỏi lại, lỗi BE hiện ở Alert);
bấm dòng → chi tiết. Chi tiết: sửa form → Lưu icon đĩa mềm (spinner khi lưu; tạo mới xong chuyển thẳng
chi tiết bản vừa tạo, sửa xong đồng bộ lại form vì BE dựng đơn về `confirm`); nút ✔ Duyệt/`✖` Từ chối/
🚫 Huỷ/↩ Đưa về chờ duyệt hiện đúng trạng thái như cách gác nút của `LeaveDayDialog` (F-24);
🗑 Xoá (chỉ khi chưa `validate`) qua dialog xác nhận trên trang rồi về danh sách.

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn `useServerPagination` + `useServerPageCache` LRU 20/TTL 60s,
  prefetch ±1, STT = offset + index + 1) với khoá cache gồm cả bộ lọc; wordmark cột Trạng thái dùng
  `ListStatusWordmark` hiện nguyên văn `state` API trả ép chữ thường. Form chi tiết dùng lại logic của
  `LeaveDayDialog` (lựa chọn thời lượng theo `request_unit`, payload tạo/sửa, số dư qua `/balances` chỉ
  khi loại `requires_allocation`, wordmark `LeaveStateWordmark` xuất dùng chung từ cùng file đó).
- BE: `search` lọc chồng lấp khoảng ngày + `total` đúng điều kiện lọc (và chỉ trả dòng nghỉ, loại dòng OT `count_as='working_time'` vật chất hoá như F-24), `limit` kẹp ≤200; sửa đơn dựng lại
  ở `confirm` (chỉ chặn `validate`/`refuse`); duyệt kiểm số dư khi loại yêu cầu cấp phát, loại `both`
  duyệt 2 bậc; chỉ đơn `validate` vào payroll. Lỗi BE hiện nguyên văn ở Alert dưới header chi tiết/danh sách.
- Khác biệt Odoo đã khai: form Odoo khoá mọi sửa từ `validate1` — trang này cho sửa `cancel` như BE/F-24
  nhưng giữ `validate1` chỉ-đọc như form; không có nút duyệt/từ chối hàng loạt nhiều dòng, không có
  calendar/gantt/kanban/activity và đính kèm chứng từ như Odoo; approver (`first/second_approver`) thường
  trống vì endpoint BE chưa có ngữ cảnh người dùng đăng nhập (hiển "—" khi chưa có).
- Font/cỡ 0.85rem system-sans toàn trang như chuẩn Nhân viên (ô nhập/nhãn của Card + ô bảng).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (NghiPhepList/Detail)
    participant BE as BE
    FE->>BE: GET /hrm/hr/time-offs/search?q=&state=&workEntryTypeId=&sortBy=requestDateFrom&sortDir=desc&limit=20&offset=
    BE-->>FE: PageResponse trần {items,totalCount}
    FE->>BE: POST /hrm/hr/time-offs/{id}/approve|refuse (thao tác nhanh trên dòng)
    FE->>BE: GET /hrm/hr/time-offs/{id} + GET /balances (số dư khi loại yêu cầu cấp phát)
    FE->>BE: POST|PUT /hrm/hr/time-offs (lưu) · POST .../cancel|back-to-approval · DELETE /{id}
    FE->>FE: đồng bộ form từ DTO vừa lưu / invalidate cache danh sách
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/time-offs/search` | `q,state,workEntryTypeId,sortBy=requestDateFrom,sortDir=desc,offset,limit=20` | **Không envelope** `PageResponse{items,totalCount}`; map `totalCount` vào sườn phân trang server |
| `GET /hrm/hr/time-offs/{id}` | — | DTO chi tiết (nay kèm `departmentId`, `first/secondApproverId/Name`) nạp form |
| `POST /hrm/hr/time-offs` · `PUT /{id}` | `{employeeId,workEntryTypeId,name?,requestDateFrom/To,requestDateFromPeriod/ToPeriod,requestDuration(day/half_day/hour),numberOfHours?}` | Tạo → chuyển chi tiết; sửa → đồng bộ DTO mới (BE dựng lại ở `confirm`) |
| `POST /{id}/approve` · `/refuse` · `/cancel` · `/back-to-approval` | Không body | Thao tác nhanh ở danh sách + nút ở chi tiết; lỗi hiện nguyên văn |
| `DELETE /hrm/hr/time-offs/{id}` | — | Xoá sau dialog; thành công quay về danh sách |
| `GET /hrm/hr/time-offs/balances` | `employeeId,workEntryTypeId,asOfDate` | Dòng số dư còn lại trong form khi loại `requires_allocation` |
| `GET /api/config/{employees,work-entry-types,departments}` | `limit=500` lặp trang | Ô chọn nhân viên/loại nghỉ đã lọc theo mẫu dialog; tên phòng ban chỉ đọc |

**8. Thành phần & file chính.** `src/views/demo/nghiphep/NghiPhepList.tsx`, `NghiPhepDetail.tsx`
(wordmark + `durationOptionsFor` export dùng chung từ `LeaveDayDialog.tsx`, helper lọc loại công trong
`timeOffUtils.ts`); route `hr/leaves/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`
(khoá `txuNghiPhep`, icon `tabler-calendar-off` chuyển từ F-24 sang); dùng chung sườn phân trang server
+ `ListStatusWordmark`.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template `src/views/apps/**`
có từ trước); `/en/hr/leaves`, `/create`, `/[id]`, `/en/hr/time-off` đều HTTP 200 trên dev server;
endpoint đọc đã kiểm chứng live trên bản BE tạm cổng 18080 (`search` kèm `departmentId`/approver).
Chưa kiểm chứng ghi/duyệt trên trình duyệt cho tới khi restart JVM BE bản mới (JVM đang chạy trả 500 ở
search phân bổ, còn search đơn nghỉ đã sống từ đợt 2026-12-17).

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa có duyệt hàng loạt, xem dạng kanban/gantt/calendar,
tạo đơn cho nhiều nhân viên, chứng từ đính kèm; sửa `validate1` bị khoá ở trang này (Odoo cũng khoá —
điểm BE cho sửa rộng hơn chỉ thể hiện ở lưới F-24). Kỳ nghỉ theo lịch vẫn hiển thị ở F-24/F-02, không lặp ở đây.

### B.25 F-26 — Phân bổ ngày nghỉ (Allocations)

**1. Tổng quan.** Quản lý phân bổ (cấp hạn mức) ngày nghỉ (`hr.leave.allocation`) mirror action
**913 "Phân bổ"** của Odoo txu1 đã đo live qua RPC + mã nguồn Odoo 20: danh sách có lọc với nút
Phê duyệt/Xác thực và Từ chối trên dòng, form gồm tiêu đề, hiệu lực từ/đến ngày, loại công yêu cầu
phân bổ, số lượng theo ngày hoặc giờ theo đơn vị của loại, kế hoạch tích lũy tuỳ chọn, lý do và
số dư đã cấp/đã dùng/còn lại; vòng đời **confirm (Chờ duyệt) → validate1 (chỉ loại `both`) → validate
(Đã duyệt) / refuse (Đã từ chối)**; chỉ phân bổ `validate` mới vào quỹ số dư để đơn nghỉ tiêu dùng qua
`/balances` và rào duyệt đơn nghỉ. Tiền đề: BE có `/hrm/hr/time-offs/allocations*` (search/update/approve
hai bậc bổ sung đợt này — **cần khởi động lại JVM** mới có hiệu lực) và danh sách kế hoạch tích lũy
chỉ-đọc qua `/api/config/hr-leave-accrual-plans`.

**2. Điều hướng & điểm vào.** Menu Nhân sự → Phân bổ ngày nghỉ (sau Tổng quan ngày nghỉ).
URL `/hr/leave-allocations`, `/hr/leave-allocations/[id]`, `/hr/leave-allocations/create` (dùng chung
view chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn);
panel lịch sử dùng chung theo khoá `hr/leave-allocations`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Phân bổ ngày nghỉ" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [Trạng thái▾] [Loại phân bổ▾]
  Bảng: STT | Nhân viên | Phòng ban | Loại phân bổ | Tiêu đề | Hiệu lực từ | Hiệu lực đến (trống =
        "Không giới hạn") | Số lượng phân bổ | Còn lại | Trạng thái (wordmark) | thao tác nhanh
Chi tiết: header [← 32px][Nhân viên #id] [chip trạng thái] ..... cụm phải dạng cột:
          hàng trên [wordmark 30px][nút panel lịch sử];
          hàng dưới [✔ Phê duyệt/Xác thực][✖ Từ chối][🗑 Xoá khi confirm/refuse][💾 Lưu khi sửa được]
          (mẫu cột như trang Bút toán từ 2026-12-19 — nút panel ghim góc phải trên cùng như trang danh sách)
  Form 1 khối lưới xs=12 sm=6 md=4 spacing 4: Tiêu đề (md=8) | Kiểu duyệt (chỉ đọc) | Nhân viên* |
    Phòng ban | Loại phân bổ* | Ngày bắt đầu hiệu lực* | Ngày hết hiệu lực | Số lượng phân bổ* (ngày/giờ
    theo loại) | Kế hoạch tích lũy | khối chỉ-đọc khi sửa: Đã cấp tối đa/Đã dùng/Còn lại/2 approver |
    Lý do (notes, nhiều dòng, trọn hàng)
```

Trạng thái: như F-25 (spinner tải đầu, bảng mờ khi chuyển trang, dialog xác nhận Xoá); ngày hết hiệu lực
trống hiện chữ "Không giới hạn" ở danh sách và nhãn ô nhập ghi rõ trống = không giới hạn ở chi tiết.

**4. Cách thao tác.** Danh sách: tìm theo nhân viên/tiêu đề/mã loại (debounce 400ms), lọc trạng thái/
loại phân bổ, đổi trang; icon ✔ trên dòng chạy đúng nhánh `can_*` đang mở (nhãn "Phê duyệt" khi duyệt
bước 1 loại `both`, "Xác thực" khi xác thực thẳng) và ✖ Từ chối chạy ngay, lỗi BE hiện ở Alert.
Chi tiết tạo mới: chọn nhân viên (phòng ban tự điền theo nhân viên), loại phân bổ (chỉ loại
`requires_allocation` còn chọn được trong Time Off), hiệu lực, số lượng theo đơn vị của loại, kế hoạch
tích lũy thuộc cùng loại (tuỳ chọn), lý do → Lưu → chuyển chi tiết; loại `no_validation` tự sang
Đã duyệt ngay. Chi tiết đang chờ: sửa các trường còn mở theo trạng thái → Lưu; ✔/✖ chuyển trạng thái;
🗑 Xoá chỉ ở `confirm`/`refuse` qua dialog.

**5. Nghiệp vụ & quy tắc.**
- FE: lọc loại phân bổ theo domain của field `work_entry_type_id` trên form Odoo
  (`requires_allocation=true` + `time_off_selectable=true`, khử trùng mã+tên); kế hoạch tích lũy chỉ
  hiện các kế hoạch cùng loại công đang chọn; số lượng hiển thị theo `typeRequestUnit` (giờ/ngày),
  số còn lại của phân bổ theo giờ quy đổi ngược từ số dư theo ngày BE lưu theo tỉ lệ giờ/ngày của
  chính phân bổ; khoá từng ô nhập theo readonly của form Odoo theo trạng thái (loại công khoá từ
  `validate1`, ngày hết hiệu lực khoá từ `validate1`, lý do chỉ sửa khi `confirm`, nhân viên/loại
  khoá khi `refuse`/`validate`).
- BE (`TimeOffService`): tạo ở `confirm` (riêng `no_validation` tự duyệt thẳng như `create()` của Odoo);
  phòng ban mặc định theo nhân viên; kế hoạch phải cùng loại công với phân bổ (ràng buộc
  `_check_accrual_plan_work_entry_type`); loại giờ nhận `numberOfHours` suy ngày = giờ / giờ chuẩn
  mỗi ngày, loại ngày suy giờ = ngày × giờ chuẩn; `validation_type`/`type_request_unit` kế thừa
  loại công. Duyệt: `both` đi `confirm`/`refuse` → `validate1` → `validate` (+ tính lại số dư),
  loại khác `confirm` → `validate`; đã `validate` bị chặn, `refuse` loại không-`both` không duyệt lại
  được. Từ chối chỉ từ confirm/validate1/validate. Sửa chỉ khi confirm/validate1. Xoá chỉ khi
  confirm/refuse và chưa có ngày nghỉ đã duyệt trong hạn. `allocationType`/`numberOfHoursDisplay`
  legacy bị bỏ qua vì txu3 không có cột tương ứng (đã kiểm chứng information_schema).
- Cờ `canApprove/canValidate/canRefuse` BE suy theo trạng thái + kiểu duyệt (ERP không có vai trò
  người dùng như officer/manager của Odoo nên `both` luôn duyệt 2 bước kể cả khi người bấm là
  quản lý trực tiếp của nhân viên — khác biệt đã khai); approver không ghi vì endpoint chưa có
  ngữ cảnh người dùng đăng nhập. Duyệt đơn nghỉ nay tôn trọng `allows_negative`/`max_allowed_negative` như Odoo (bổ sung 2026-12-17: vẫn bắt buộc có phân bổ đã duyệt, số dư sau đơn không thấp hơn Âm tối đa); tạo một phân bổ với số lượng âm trên giao diện này vẫn chưa hỗ trợ.
- Font/cỡ 0.85rem system-sans toàn trang như chuẩn Nhân viên.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (PhanBoList/Detail)
    participant BE as BE
    FE->>BE: GET /hrm/hr/time-offs/allocations/search?q=&state=&workEntryTypeId=&sortBy=dateFrom&sortDir=desc&limit=20&offset=
    BE-->>FE: PageResponse trần {items,totalCount} (kèm can_*)
    FE->>BE: POST /hrm/hr/time-offs/allocations/{id}/approve|refuse (thao tác nhanh)
    FE->>BE: GET /api/config/hr-leave-accrual-plans (ô chọn kế hoạch)
    FE->>BE: POST|PUT /hrm/hr/time-offs/allocations (lưu, sửa chỉ khi chờ duyệt)
    FE->>BE: DELETE /hrm/hr/time-offs/allocations/{id} (chỉ confirm/refuse)
    FE->>FE: tải lại trang hiện tại / đồng bộ form từ DTO vừa lưu
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /hrm/hr/time-offs/allocations/search` | `q,employeeId,departmentId,workEntryTypeId,accrualPlanId,dateFrom/dateTo` (chồng lấp hiệu lực), `state,sortBy,sortDir,offset,limit=20` | **Không envelope** `PageResponse`; item kèm tên hiển thị, `notes`, `numberOfDaysDisplay`, approver, `canApprove/canValidate/canRefuse` |
| `GET /hrm/hr/time-offs/allocations/{id}` | — | DTO chi tiết dùng chung mapper với search |
| `POST /hrm/hr/time-offs/allocations` | `{employeeId,workEntryTypeId,accrualPlanId?,departmentId?,name?,dateFrom,dateTo?,numberOfDays?/numberOfHours?,notes?}` | Tạo `confirm` (loại `no_validation` tự `validate`) → chuyển chi tiết |
| `PUT /hrm/hr/time-offs/allocations/{id}` | Như create | Chỉ `confirm`/`validate1`; lỗi hiện nguyên văn |
| `POST /allocations/{id}/approve` · `/refuse` | Không body | Duyệt một/hai bậc theo `can_*`; từ chối đúng ba trạng thái nguồn |
| `DELETE /hrm/hr/time-offs/allocations/{id}` | — | Chỉ `confirm`/`refuse` + chưa có ngày nghỉ đã duyệt trong hạn |
| `GET /api/config/hr-leave-accrual-plans` | `limit=500` lặp trang | Ô chọn kế hoạch tích lũy (lọc cùng loại công phía FE, BE ràng lại) |
| `GET /api/config/{employees,work-entry-types,departments}` | `limit=500` lặp trang | Ô chọn nhân viên/loại phân bổ/phòng ban |

**8. Thành phần & file chính.** `src/views/demo/nghiphep/PhanBoList.tsx`, `PhanBoDetail.tsx`
(wordmark `AllocationStateWordmark` cục bộ 30px), `timeOffUtils.ts` (`TimeOffAllocationRecordType`,
`filterAllocationTypes`, `formatAllocationQty/formatAllocationRemaining`, nhãn trạng thái/kiểu duyệt);
route `hr/leave-allocations/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`
(khoá `txuPhanBoNghiPhep`); BE `TimeOffController`/`TimeOffService` (search/update/approve hai bậc)
và whitelist `hr-leave-accrual-plans` trong `MasterDataConfigurationService.resolveTable`.

**9. Kiểm chứng nhanh.** Test BE `TimeOffServiceTest` 17/17 xanh (6 ca mới: phân bổ theo giờ suy ngày,
`both` bước 1, chặn duyệt lại refused, chặn từ chối lần hai, chặn sửa `validate`, chặn xoá `validate1`,
search phân trang). Đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt): search/detail phân bổ id
hiện tại trả 200 kèm tên nhân viên/phòng ban và cờ `can_*` đúng trạng thái `validate`, danh sách kế
hoạch trả 200 rỗng (txu3 chưa có kế hoạch nào). ESLint sạch file FE mới/sửa; `tsc` 0 lỗi mới; cả ba
route `/en/hr/leave-allocations[/create|/1]` HTTP 200. Cần restart JVM BE chính rồi thử vòng đời
tạo nháp → duyệt (loại `both` thấy bước 1) → đối chiếu `/balances` tăng đúng số cấp.

**10. Giới hạn & khác biệt Odoo.** Chưa có: màn hình quản lý bản thân kế hoạch tích lũy/carryover
(`hr.leave.accrual.plan`/`level`, cộng dồn tự động theo lịch — BE chỉ có endpoint chạy accrual thủ công
`/accruals/run` từ trước, chưa nối nút trên trang này), tạo phân bổ âm trên giao diện (duyệt đơn vượt số dư tới Âm tối đa đã được BE tôn trọng như Odoo từ 2026-12-17),
ghi approver theo người đăng nhập, phân biệt vai trò officer/manager khi duyệt, kanban/activity của
action 913. Số dư hiển thị `virtualRemainingLeaves` của BE tính theo ngày nên phân bổ theo giờ quy
đổi qua tỉ lệ giờ/ngày khi hiển thị.

### B.26 F-27 — Loại thời gian (Time Types)

**1. Tổng quan.** Quản lý loại thời gian/loại công (`hr.work.entry.type` của Odoo) dạng danh sách phân
trang server + form chi tiết/tạo theo sườn Nhân viên, mirror action **854 "Time Types"** của Odoo txu1
(list/kanban/form đã đọc live qua RPC: fields_get + arch list/form/kanban + dữ liệu mẫu). Đây là danh mục
nền cho chấm công, nghỉ phép, phân bổ và phiếu lương (cột `work_entry_type_id` ở khắp các trang Nhân sự).
Tiền đề: BE có `/api/config/work-entry-types` CRUD + archive và DTO mở rộng theo selection Odoo 20
(đợt này — **cần khởi động lại JVM** mới có hiệu lực; JVM cũ còn từ chối các giá trị thật như
`count_as=working_time` và ghi cột không tồn tại `overtime_deductible`).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Loại thời gian (sau Phân bổ ngày nghỉ). URL
`/hr/time-types`, `/hr/time-types/[id]`, `/hr/time-types/create` (dùng chung view chi tiết). Route file chỉ
render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn); panel lịch sử dùng chung theo khoá
`hr/time-types`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Loại thời gian" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]
  Bảng: STT | Tên loại thời gian (tên + (display_code)) | Mã | Mô tả | Tính là | Đơn vị |
        Kiểu thời lượng | Trạng thái (wordmark 1 khối) | thao tác (archive)
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Tên loại thời gian] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]
  Tabs (OdooTabs bundle chuẩn): Thông tin chung | Tính lương | Ngày nghỉ (chỉ khi đang bật
    "Chọn được khi tạo đơn nghỉ" — đúng page invisible của form Odoo)
  - Thông tin chung: Tên (md=8)* | Mã* | Tính là (working_time/absence) | Đơn vị (day/hour) |
    Kiểu thời lượng (day/half_day/hour) | Quốc gia | Mã hiển thị (tối đa 3 ký tự) | Màu hiển thị |
    Thứ tự | 2 công tắc availability (Lịch làm việc/Ngày nghỉ) | Đang sử dụng | khối chỉ đọc khi sửa:
    Số phân bổ/Ngày nghỉ của nhóm/Tối đa/Đã nhận/Còn lại/Là giờ tăng ca
  - Tính lương: Tỷ lệ trả lương (%) (số lưu phân số amount_rate) | Hiển thị giờ trên phiếu lương |
    Làm tròn ngày (HALF-UP/UP/DOWN) | Nhóm quy tắc lương + Nhóm lương tuỳ chọn (chọn nhiều) |
    Mã xuất dữ liệu | Mô tả (nhiều dòng)
  - Ngày nghỉ: Phê duyệt đơn nghỉ | Yêu cầu phân bổ + Cho phép nhân viên yêu cầu + Phê duyệt phân bổ
    (chỉ hiện khi hai cờ đầu bật) | Cho phép âm + Âm tối đa | Tính ngày theo | Bao gồm ngày lễ |
    Ẩn trên bảng điều khiển | Yêu cầu chứng từ hỗ trợ | Được tính khi cộng dồn | Xin nghỉ chồng lên |
    Hiện trên Lịch
```

Trạng thái: như các trang danh mục (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang, dialog
xác nhận lưu trữ). Cột Trạng thái danh sách dùng `ListStatusWordmark` hiện nguyên văn boolean `active`.

**4. Cách thao tác.** Danh sách: tìm theo tên/mã (BE tìm trên display_name/name/code), bật toggle đã lưu
trữ, đổi trang; bấm nút Tạo mới hoặc bấm dòng. Chi tiết: sửa các tab → Lưu icon đĩa mềm ở header
(spinner khi lưu; tạo xong chuyển thẳng chi tiết bản vừa tạo). Tab Ngày nghỉ tự xuất hiện/tắt theo công
tắc "Chọn được khi tạo đơn nghỉ" ở tab đầu (giữ nguyên các giá trị đã nhập khi tắt). Ô Hiển thị giờ trên
phiếu lương và Làm tròn bị khoá khi Kiểu thời lượng = Theo giờ (đúng invisible của form Odoo); ô Âm tối
đa khoá khi chưa bật Cho phép âm; ô Được tính khi cộng dồn khoá khi Tính là = Vắng mặt… (ngược lại: form
Odoo readonly khi `count_as != 'absence'`).

**5. Nghiệp vụ & quy tắc.**
- FE: chỉ giữ trang hiện tại (sườn `useServerPagination` + cache LRU 20/TTL 60s, prefetch ±1, STT =
  offset + index + 1); nhãn lựa chọn theo selection tiếng Việt Odoo đo live, giá trị gửi BE luôn là mã
  selection nguyên văn. Tỷ lệ trả lương nhập theo % và gửi dạng phân số (`amount_rate` 1 = 100% như
  widget percentage của Odoo; dữ liệu thật txu3 chỉ có 0/1).
- BE (`saveWorkEntryType`, mở rộng đợt này): validation theo đúng selection Odoo 20
  (`count_as` working_time/absence, `unit_of_measure` day/hour, `round_days_type` HALF-UP/UP/DOWN,
  `leave_validation_type`/`allocation_validation_type` no_validation/hr/manager/both, `count_days_as`
  working/calendar) và **chuẩn hoá giá trị legacy** của DTO cũ (work→working_time, leave→absence,
  days→day, hours→hour, half→HALF-UP, day→DOWN; amountRate phần trăm >2 → chia 100) để payload cũ không
  vỡ. Ghi đủ các cột form có thật trong schema txu3 (đã kiểm chứng information_schema); không còn ghi
  `overtime_deductible` (cột không tồn tại — trước đây PUT lỗi SQL). `unpaid`/`is_extra_hours` không có
  trên form Odoo nên FE echo từ bản ghi gốc khi lưu (is_extra_hours là trường readonly/computed phía
  Odoo). Nhóm lương chỉ thay khi payload gửi kèm (null/giữ nguyên, []/xoá hết — như thuế Sản phẩm).
- Khác biệt Odoo đã khai: không có dạng kanban của action 854 (chỉ list + form như các trang danh mục
  khác); nút stat Phân bổ/Ngày nghỉ của form Odoo thể hiện bằng các ô chỉ đọc ở tab Thông tin chung;
  cảnh báo "Modified By User" + nút Reset (`action_reset_rule` của hr_payroll) không có ở FE/BE.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (LoaiThoiGianList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/work-entry-types?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/work-entry-types/{id} + GET .../{id}/categories (mở chi tiết)
    FE->>BE: GET /api/config/{countries,salary-rule-categories}
    FE->>BE: POST|PUT /api/config/work-entry-types (echo unpaid/is_extra_hours)
    FE->>BE: POST /api/config/work-entry-types/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/work-entry-types` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/work-entry-types/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form (kèm allocation_count/max_leaves…) |
| `GET /api/config/work-entry-types/{id}/categories` | — | `{categoryIds, optionalCategoryIds}` (mới đợt này, mirror thuế Sản phẩm); FE chỉ gửi kèm khi đã đọc được |
| `POST` · `PUT /api/config/work-entry-types[/{id}]` | DTO theo `WorkEntryTypeConfigRequest` (selection Odoo, `amountRate` phân số, `categoryIds?/optionalCategoryIds?`) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `POST /api/config/work-entry-types/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{countries,salary-rule-categories}` | `limit=500` lặp trang | Ô chọn quốc gia/nhóm lương (nguồn phụ, lỗi không chặn form) |

**8. Thành phần & file chính.** `src/views/demo/loaithoigian/LoaiThoiGianList.tsx`,
`LoaiThoiGianDetail.tsx`, `loaiThoiGianTypes.ts` (kiểu bản ghi + nhãn selection + chuẩn hoá legacy phía
FE); route `hr/time-types/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
(khoá `txuLoaiThoiGian`); dùng chung sườn phân trang server + `ListStatusWordmark` + `OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template `src/views/apps/**` có từ
trước); sáu route HTTP 200 trên dev server. API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt):
tạo loại tạm đủ trường → đọc lại đúng selection/cờ/nhóm lương → sửa đổi tên + hoán đổi nhóm lương → payload
legacy (work/hours/half/amountRate=100) chuẩn hoá thành working_time/hour/HALF-UP/1 → archive. Cần restart
JVM BE chính rồi thử vòng đời trên trình duyệt (tạo tạm → sửa → lưu trữ).

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa có kanban, nút stat nhảy sang danh sách phân bổ/đơn nghỉ
theo loại, `action_reset_rule` của hr_payroll, và hai subtype thông báo (`leave/allocation_notif_subtype_id`
không có trên form Odoo lẫn DTO BE). Sửa mã (`code`) của loại đang dùng vẫn được phép như Odoo nhưng ảnh
hưởng quy tắc lương tham chiếu theo mã — giữ hành vi Odoo, ghi chú ngay trên ô nhập.

### B.27 F-28 — Lịch làm việc (Working Schedules)

**1. Tổng quan.** Quản lý lịch làm việc (`resource.calendar` của Odoo) dạng danh sách phân trang server +
form chi tiết/tạo theo sườn Nhân viên, mirror action **104 "Lịch làm việc"** của Odoo txu1 (list/form đã
đọc live qua RPC: fields_get + arch + dữ liệu mẫu; schema txu3 đối chiếu bằng information_schema). Lịch là
nguồn giờ chuẩn/ngày cho chấm công, nghỉ phép và phiếu lương. Tiền đề: BE có
`/api/config/resource-calendars` CRUD + archive, dòng attendance qua `/api/config/resource-calendar-attendances`
và DTO mở rộng đợt này (**cần khởi động lại JVM** mới có hiệu lực; bản cũ không ghi được
`calendar_type`/dòng duration-based và lỗi SQL ở cột `two_weeks_calendar` không tồn tại).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Lịch làm việc (sau Loại thời gian). URL
`/hr/working-schedules`, `/hr/working-schedules/[id]`, `/hr/working-schedules/create` (dùng chung view chi
tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn); panel lịch sử
dùng chung theo khoá `hr/working-schedules`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Lịch làm việc" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]
  Bảng: STT | Tên lịch | Loại lịch | Giờ/tuần | Giờ/ngày | Ngày/tuần | Xem trước tuần (tổng giờ theo thứ) |
        Công ty | Trạng thái (wordmark) | thao tác (archive)
Chi tiết: header [← Quay lại 32px][Tên lịch] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]
  Tabs: Thông tin chung | Giờ làm việc
  - Thông tin chung: Tên (md=8)* | Công ty (trống = mọi công ty) | Loại lịch (fixed/variable/undefined) |
    Giờ/tuần + Giờ/ngày + Ngày/tuần (fixed: readonly tự tính từ dòng) | Giờ toàn thời gian bắt buộc |
    Lịch tham chiếu | Kế hoạch tích lũy | Đang sử dụng | khối chỉ đọc khi sửa: số nhân viên dùng lịch/
    tài nguyên công việc/ngày lễ liên quan (đúng các stat button của form Odoo)
  - Giờ làm việc: bảng dòng attendance sửa tại chỗ (Ngày [variable] hoặc Thứ [fixed] | Theo thời lượng |
    Giờ từ | Giờ đến | Số giờ | Buổi | Loại thời gian | xoá) + nút Thêm dòng + dòng tổng
    (tổng giờ × số ngày × giờ/ngày trung bình); dòng theo thời lượng khai Số giờ + Buổi thay giờ từ/đến
```

Trạng thái: như F-27. Cột Trạng thái danh sách dùng `ListStatusWordmark` hiện nguyên văn boolean `active`;
cột Xem trước tuần tương ứng widget Preview của list Odoo, tính từ các dòng attendance đã tải.

**4. Cách thao tác.** Danh sách: tìm theo tên, bật toggle đã lưu trữ, đổi trang; bấm dòng/nút Tạo mới.
Chi tiết: sửa thông tin chung + các dòng ở tab Giờ làm việc (thêm/xoá dòng, bật công tắc Theo thời lượng
cho dòng cả ngày, gắn Loại thời gian từng dòng) → Lưu icon đĩa mềm (tạo xong chuyển chi tiết). Đổi Loại
lịch sang Theo ngày cụ thể thì cột đầu bảng dòng đổi từ Thứ sang Ngày (dòng cũ giữ nguyên thứ đã chọn
nhưng khi lưu phải có ngày — FE báo lỗi theo từng dòng). Lịch cố định khoá ba ô Giờ/tuần, Giờ/ngày,
Ngày/tuần và tự tính từ các dòng như form Odoo.

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn phân trang server chuẩn); cột Xem trước tuần và tên công ty
  tải nền một lần từ danh mục dùng chung (lỗi nguồn phụ chỉ hiện "—", không chặn danh sách). Chi tiết tải
  dòng attendance của lịch bằng cách lọc `calendar_id` từ danh mục attendance (endpoint danh sách không
  lọc theo lịch) và **luôn gửi kèm toàn bộ dòng khi lưu** vì BE thay thế toàn bộ — nếu tải dòng lỗi,
  trang cảnh báo rõ trước khi lưu thay vì lặng.
- BE (`saveResourceCalendar`/`replaceCalendarAttendances`, mở rộng đợt này): ghi `calendar_type`,
  `reference_calendar_id`, `leave_accrual_plan_id`, `days_per_week`; `country_id` suy từ công ty như
  trường related của Odoo; không còn ghi `two_weeks_calendar` (cột không có trong schema clone). Dòng
  attendance hỗ trợ cả hai dạng thật: theo giờ (`hourTo > hourFrom`, duration suy, `day_period`
  morning/afternoon theo giờ bắt đầu) và **theo thời lượng** (`duration_based=true`, chỉ duration +
  day_period, giờ lưu 0 — đúng dữ liệu thật của lịch 40h/tuần trong txu1/txu3; trước đây hàm thay dòng
  chỉ nhận dạng theo giờ nên lưu lại lịch cũ bị lỗi). Lịch `variable` bắt buộc `date` từng dòng và nhận
  thuộc tính lặp lại. Mọi dòng ghi kèm `calendar_type` của lịch cha.
- Khác biệt Odoo đã khai: widget lịch biến thiên của Odoo (lưới ngày kiểu calendar) được thay bằng cùng
  một bảng dòng có cột Ngày; nút stat Ngày lễ/Nhân viên/Tài nguyên của form Odoo thể hiện bằng ô chỉ đọc;
  `work_time_rate` không có trên form này (Odoo chỉ hiện với quyền kỹ thuật) và kế hoạch tích lũy luôn
  hiện thay vì chỉ khi rate < 1 (form Odoo).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (LichLamViecList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/resource-calendars?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}}
    FE->>BE: GET /api/config/resource-calendar-attendances (lọc calendar_id cho cột Xem trước/dòng chi tiết)
    FE->>BE: GET /api/config/resource-calendars/{id} + GET /api/config/{companies,work-entry-types,hr-leave-accrual-plans}
    FE->>BE: POST|PUT /api/config/resource-calendars (kèm attendances thay toàn bộ)
    FE->>BE: POST /api/config/resource-calendars/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/resource-calendars` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}` |
| `GET /api/config/resource-calendars/{id}` | — | Bản ghi đầy đủ để nạp form (kèm employees_count… và `country_id` đã suy) |
| `GET /api/config/resource-calendar-attendances` | `limit=500` lặp trang | Lọc `calendar_id` phía FE cho cột Xem trước (danh sách) và bảng dòng (chi tiết) |
| `POST` · `PUT /api/config/resource-calendars[/{id}]` | `{name,companyId?,calendarType,referenceCalendarId?,leaveAccrualPlanId?,hoursPerDay,hoursPerWeek,daysPerWeek,fullTimeRequiredHours,fulltime?,active,attendances:[{dayOfWeek?/date?,hourFrom,hourTo,durationHours,durationBased,dayPeriod,workEntryTypeId?,sequence,recurrency…}]}` | Tạo → chuyển chi tiết; sửa → form giữ nguyên (BE đã thay dòng); lỗi dòng (vd duration=0) hiện nguyên văn |
| `POST /api/config/resource-calendars/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{companies,work-entry-types,hr-leave-accrual-plans}` | `limit=500` lặp trang | Ô chọn công ty/loại thời gian cho dòng/kế hoạch tích lũy (`companies` mới vào whitelist đợt này, chỉ đọc) |

**8. Thành phần & file chính.** `src/views/demo/lichlamviec/LichLamViecList.tsx`,
`LichLamViecDetail.tsx`, `lichLamViecTypes.ts` (kiểu bản ghi/dòng nháp, đổi giờ thập phân ⇄ HH:MM suy từ
widget float_time của Odoo, tổng giờ theo dòng); route `hr/working-schedules/**`; menu Nhân sự (khoá
`txuLichLamViec`); dùng chung sườn phân trang server + `ListStatusWordmark` + `OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới; sáu route HTTP 200. API đã kiểm chứng
live trên bản BE tạm cổng 18080 (đã tắt): tạo lịch tạm 5 dòng duration-based full_day 8h + 1 dòng theo giờ
8–12 gắn loại thời gian tạm → đọc lại đúng dạng dòng/`calendar_type`/`country_id` suy từ công ty → sửa
thay toàn bộ dòng còn 1 dòng 9h → dòng duration=0 bị từ chối và bản ghi dở dang được rollback → archive
cả lịch lẫn loại tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt, gồm mở lịch
`40 hours/week` có sẵn và Lưu không sửa gì (điểm hồi quy chính của đợt này).

**10. Giới hạn & khác biệt Odoo.** Như mục 5. Chưa có: sửa ngày lễ chung của lịch (`resource_calendar_leaves`
theo lịch — đang quản lý ở các luồng chấm công/nghỉ phép), nhân bản lịch cho một nhân viên như form Odoo,
góc nhìn lịch tháng của các dòng `variable`. Sửa một lịch đang được nhân viên dùng vẫn được phép như Odoo
và ảnh hưởng giờ chuẩn từ kỳ hiện tại trở đi theo đường tính lương/chấm công của BE.

### B.28 F-29 — Cấu trúc lương (Pay Structures)

**1. Tổng quan.** Quản lý cấu trúc lương (`hr.payroll.structure`) dạng danh sách phân trang server + form
chi tiết/tạo theo sườn Nhân viên, mirror action **939 "Pay Structures"** của Odoo txu1 (list/form đã đọc
live qua RPC: fields_get 24 trường + arch list 2686/form 2688/inherit 2812 + bản ghi mẫu id 2/3; schema
txu3 đối chiếu bằng `information_schema`). Cấu trúc lương là tập quy tắc tính lương áp dụng cho nhân viên
theo loại cấu trúc/quốc gia/loại nhân viên — nguồn sinh dòng phiếu lương. Tiền đề: BE có
`/api/config/payroll-structures` CRUD + archive, quan hệ qua `GET /{id}/rules` và DTO mở rộng đợt này
(**cần khởi động lại JVM** mới có hiệu lực; JVM cũ trả 500 ở endpoint relations và — cùng bản cũ — ghi vào
hai bảng quan hệ legacy không tồn tại trong txu3 gây lỗi SQL khi lưu kèm `workEntryTypeIds`/`inputTypeIds`).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Cấu trúc lương (sau Lịch làm việc, trước Quy tắc lương). URL
`/hr/payroll-structures`, `/hr/payroll-structures/[id]`, `/hr/payroll-structures/create` (dùng chung view
chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn); panel
lịch sử dùng chung theo khoá `hr/payroll-structures`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Cấu trúc lương" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]
  Bảng: STT | Tên cấu trúc lương | Mã | Loại cấu trúc | Quốc gia | Sổ nhật ký lương |
        Trạng thái (wordmark 1 khối) | thao tác (archive)
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Tên cấu trúc] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]
  Tabs (OdooTabs bundle chuẩn): Thông tin chung | Quy tắc lương
  - Thông tin chung: Tên (md=8)* | Mã cấu trúc | Loại cấu trúc* | Sổ nhật ký lương* | Quốc gia |
    Mẫu phiếu lương (report) | Tên phiếu lương | Trình tự | Kỳ trả lương (chỉ đọc "Hàng tháng") |
    Loại nhân viên áp dụng (chọn nhiều) | Sử dụng chi tiết ngày công | Tính toán YTD |
    Ẩn lương cơ bản trên PDF | Đang sử dụng | Định nghĩa thuộc tính lương (chỉ đọc, trọn hàng)
  - Quy tắc lương (chỉ sửa khi đã lưu — đúng readonly="not id" của Odoo): ô chọn quy tắc có sẵn +
    [Gắn vào cấu trúc] [Thêm quy tắc mới]; bảng thuần chữ (không ô nhập): Tên quy tắc | Mã |
    Nhóm lương | Trình tự | Đối tác | Tài khoản Nợ | Tài khoản Có | Tag Nợ | Tag Có |
    (gỡ khỏi cấu trúc); bấm một dòng mở hộp thoại sửa quy tắc thiết kế như trang chi tiết Quy tắc lương
    (khối chính + tab Chung/Tuỳ chọn đầu vào/Hiển thị/Kế toán), Thêm quy tắc mới mở cùng hộp thoại chế độ tạo mới
```

Trạng thái: như F-27 (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang, dialog xác nhận lưu
trữ). Ở chế độ tạo mới, tab Quy tắc lương hiện Alert thông tin "lưu trước rồi mới gắn được" và bảng trống
không bấm mở được. Hộp thoại sửa quy tắc kéo được bằng thanh tiêu đề và kéo giãn bằng 8 cạnh/góc
(component dùng chung `DraggableDialog` với cờ `resizable` — các hộp thoại chấm công/ngày nghỉ giữ
nguyên không kéo giãn), mỗi lần mở tự về giữa màn hình và kích thước mặc định 1200×840; hộp hiện
`LinearProgress` khi đang đọc relations và Alert cảnh báo
khi đọc lỗi (ô nhóm/tag khoá, quan hệ cũ giữ nguyên khi lưu); nút **Huỷ** trong hộp bỏ thay đổi, nút
**Áp dụng thay đổi** chỉ áp vào dòng trong bảng (ghi thật khi bấm Lưu cấu trúc lương ở header).
Cột Trạng thái danh sách dùng `ListStatusWordmark` hiện nguyên văn boolean `active`.

**4. Cách thao tác.** Danh sách: tìm theo tên/mã, bật toggle đã lưu trữ, đổi trang; bấm nút Tạo mới
hoặc bấm dòng. Chi tiết: sửa tab Thông tin chung rồi Lưu icon đĩa mềm ở header (spinner khi lưu; tạo
xong chuyển thẳng chi tiết bản vừa tạo). Tab Quy tắc lương: bảng chỉ hiển thị chữ; chọn quy tắc có sẵn →
**Gắn vào cấu trúc** (dòng mới hiện dạng chữ ngay, relations nạp nền vào form của dòng); **Thêm quy tắc
mới** mở hộp thoại tạo; **bấm một dòng** mở hộp thoại sửa quy tắc thiết kế như trang chi tiết Quy tắc
lương (khối chính + 4 tab, validate như trang chi tiết gồm required động của `input_section` — trừ khi
danh mục phần trống như txu3 hiện nay, xem ngoại lệ ở F-30 mục 5 — ô cấu trúc
chỉ đọc, tag khoá khi chưa có tài khoản phía đó — mirror `invisible="not account_debit/credit"`); **Áp
dụng thay đổi** trong hộp chỉ áp vào dòng và đánh dấu đã chạm để lần Lưu cấu trúc gửi kèm DTO sửa,
**Huỷ** bỏ thay đổi; icon thùng rác = gỡ khỏi cấu trúc này (không xoá bản ghi). Trong hộp thoại: nắm và
giữ thanh tiêu đề để kéo di chuyển cửa sổ tới vị trí khác, nắm các cạnh/góc để kéo giãn/phóng nhỏ
(kích thước kẹp trong khung nhìn, tối thiểu 320×240; mở lại hộp tự về giữa màn hình và cỡ mặc định).
Khi chưa tải được quan hệ hiện tại, nút gắn/gỡ và bấm dòng khoá kèm Alert cảnh báo và khi lưu giữ nguyên tập liên kết đã có.

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn `useServerPagination` + cache LRU 20/TTL 60s, prefetch ±1,
  STT = offset + index + 1); nhãn lựa chọn theo selection tiếng Việt Odoo đo live, giá trị gửi BE luôn là
  mã/id nguyên văn. `schedulePay` luôn gửi `monthly` (field readonly phía Odoo). Sửa quy tắc diễn ra
  trong hộp thoại `QuyTacLuongDialog` (form đầy đủ như trang chi tiết Quy tắc lương): nút Áp dụng chỉ ghi
  vào `form` của dòng (đánh dấu đã chạm cho rule có sẵn), DTO đầy đủ dựng từ form đó khi lưu cấu trúc;
  group/tag chỉ gửi kèm khi relations đã đọc được (hộp thoại tự đọc relations khi mở nếu dòng chưa nạp,
  đọc lỗi thì khoá ô nhóm/tag — chưa đọc được mà gửi `[]` sẽ xoá nhầm quan hệ cũ, BE hiểu null = giữ nguyên).
  `version_properties_definition` chỉ hiển thị để đối chiếu;
  khi lưu FE echo lại giá trị đã đọc và BE giữ nguyên trong DB khi payload không gửi.
- BE (`savePayrollStructure`, mở rộng đợt này): `name` + `typeId` hợp lệ bắt buộc; `journalId` bắt buộc
  phía form (BE giữ optional cho payload cũ — bản ghi thật luôn có sổ lương 18); `schedulePay` chỉ
  `monthly`; `report_id` **không kiểm tồn tại** vì dữ liệu clone còn tham chiếu treo (986 không có trong
  `ir_actions_report` của txu3) — ghi nguyên giá trị FE gửi/echo. `employeeTypeIds` thay toàn bộ liên kết
  khi gửi kèm (null = giữ nguyên). Rule lồng nhau đã có giữ các cấu trúc khác của nó rồi thêm cấu trúc
  này (m2m đa cấu trúc như Odoo — trước đây bị ghi đè thành chỉ cấu trúc đang sửa); `ruleIds` khi gửi kèm
  đặt tập liên kết cuối = `ruleIds` ∪ rule đã lưu từ `rules`. Hai khóa legacy `workEntryTypeIds`/
  `inputTypeIds` bị **bỏ qua tường minh**: model Odoo 20 không có hai field này (đo live fields_get txu1)
  và schema txu3 không có hai bảng quan hệ tương ứng — đã kiểm chứng live là mọi lần lưu kèm chúng đều
  lỗi SQL 500 trước khi sửa.
- Khác biệt Odoo đã khai: list của action 939 có `sequence` dạng handle kéo-thả, cột `type_id` ẩn và
  nhóm mặc định theo loại, cột `rule_ids` dạng thẻ — trang này phẳng theo chuẩn site (STT, hiện thêm
  mã/loại/sổ nhật ký, wordmark `active`) và sửa sequence bằng ô số trong form; list nhúng của Odoo cho
  sửa inline ngay trên dòng và tạo mới bằng popup form đầy đủ — trang này gom mọi sửa vào hộp thoại
  (`QuyTacLuongDialog`, bảng thuần chữ theo yêu cầu người dùng 2026-12-17) với mô hình staged như popup
  của Odoo: áp dụng trong hộp chỉ vào dòng, ghi thật khi lưu cấu trúc; ô Cấu trúc lương trong hộp chỉ
  đọc (gắn/gỡ quản lý bằng bảng) thay vì chọn nhiều như trang Quy tắc lương độc lập.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (CauTrucLuongList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/payroll-structures?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/payroll-structures/{id} + GET .../{id}/rules (mở chi tiết)
    FE->>BE: GET /api/config/{payroll-structure-types,journals,countries,reports,employee-types,salary-rules,...}
    FE->>BE: POST|PUT /api/config/payroll-structures (kèm ruleIds/employeeTypeIds/rules[])
    FE->>BE: POST /api/config/payroll-structures/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/payroll-structures` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/payroll-structures/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form |
| `GET /api/config/payroll-structures/{id}/rules` | — | `{ruleIds (theo sequence), employeeTypeIds, workEntryTypeIds:[], inputTypeIds:[]}` (mới đợt này; hai khóa legacy luôn `[]`) |
| `POST` · `PUT /api/config/payroll-structures[/{id}]` | DTO theo `PayrollStructureConfigRequest` (`{name,code,typeId,journalId,countryId,schedulePay:'monthly',useWorkedDayLines,ytdComputation,hideBasicOnPdf,reportId,payslipName,note,active,sequence,versionPropertiesDefinition,employeeTypeIds?,ruleIds?,workEntryTypeIds?/inputTypeIds? (legacy, BE bỏ qua),rules?}`) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `POST /api/config/payroll-structures/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{payroll-structure-types,journals,countries,reports,employee-types,salary-rules,partners,accounts,account-tags,salary-rule-categories}` | `limit=500` lặp trang | Ô chọn của form/bảng dòng (tag lọc `applicability='taxes'` phía FE như domain của Odoo; nguồn phụ, lỗi không chặn form) |
| `GET /api/config/salary-rules/{id}/relations` | — | Nạp nhóm/tag/cấu trúc vào form của dòng cho bảng chữ và hộp thoại sửa (kể cả đọc lại khi mở hộp nếu chưa nạp); chỉ gửi kèm quan hệ khi đã đọc được |

**8. Thành phần & file chính.** `src/views/demo/cautrucluong/CauTrucLuongList.tsx`,
`CauTrucLuongDetail.tsx`, `cauTrucLuongTypes.ts` (kiểu bản ghi + quan hệ + format số),
`src/views/demo/quytacluong/QuyTacLuongDialog.tsx` (hộp thoại sửa/thêm quy tắc thiết kế như trang chi
tiết Quy tắc lương, dùng `DraggableDialog` dùng chung ở chế độ `resizable` — kéo bằng thanh tiêu đề,
kéo giãn cạnh/góc; `SalaryRuleFormState`/`salaryRuleFormFromRecord` dùng chung từ `quyTacLuongTypes.ts`); route
`hr/payroll-structures/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
(khoá `txuCauTrucLuong`); dùng chung sườn phân trang server + `ListStatusWordmark` + `OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template `src/views/apps/**`
có từ trước); sáu route HTTP 200 trên dev server. BE `MasterDataConfigurationControllerTest` 31/31 xanh.
API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt, 24/24 assertion cùng F-30): đọc relations cấu
trúc thật có 6 quy tắc → tạo cấu trúc tạm kèm rule lồng đủ tài khoản/category/tag Nợ → relations hai
chiều đúng → sửa rule lồng + gỡ một rule độc lập (bản ghi còn tồn tại) → chặn payload sai (400) →
archive bản tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (tạo tạm → gắn quy tắc có
sẵn → sửa dòng → gỡ → lưu cấu trúc gốc `40 hours/week` tương đương không sửa gì). Lượt đổi tab sang
bảng chữ + hộp thoại (2026-12-17): ESLint sạch file mới/sửa, `tsc` 0 lỗi mới, các route HTTP 200; chưa
kiểm chứng thao tác hộp thoại trên trình duyệt cho tới restart JVM BE chính (bấm dòng → sửa trong hộp →
Áp dụng → Lưu cấu trúc; trên JVM cũ hộp thoại báo đọc relations lỗi và khoá nhóm/tag như thiết kế). Kéo
di chuyển bằng thanh tiêu đề và kéo giãn bằng cạnh/góc của hộp thoại cần thử tay trên trình duyệt (chưa
có kiểm tra thị giác tự động trong môi trường này).

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa có nhóm mặc định theo loại và handle kéo-thả
sequence ở danh sách; sửa quy tắc gom toàn bộ vào hộp thoại (bảng không sửa inline như list nhúng
của Odoo — theo yêu cầu người dùng); widget properties
(`version_properties_definition`) chỉ đọc; lưới form trong hộp thoại dùng breakpoint theo bề rộng cửa sổ
trình duyệt (không theo bề rộng hộp) nên thu hộp xuống rất hẹp sẽ chật cột; `report_id` treo 986 của dữ liệu clone hiển thị fallback
"Mục #986" trong ô chọn mẫu phiếu lương. Sửa một cấu trúc đang được nhân viên dùng vẫn được phép như
Odoo và ảnh hưởng phiếu lương sinh từ kỳ hiện tại trở đi theo đường tính lương của BE.

---

### B.29 F-30 — Quy tắc lương (Salary Rules)

**1. Tổng quan.** Quản lý quy tắc lương (`hr.salary.rule`) dạng danh sách phân trang server + form
chi tiết/tạo theo sườn Nhân viên, mirror action **944 "Quy tắc lương"** của Odoo txu1 (list/form đã đọc
live qua RPC: fields_get 61 trường + arch list 2698/form 2700/inherit 2810 (trang Kế toán) + search
2701 + dữ liệu mẫu 78 quy tắc; schema txu3 đối chiếu bằng `information_schema` — bảng clone còn thừa
một số cột `input_*` của đời Odoo khác, FE/BE không đụng tới). Quy tắc là công thức/điều kiện sinh một
dòng thu nhập/khấu trừ trên phiếu lương, thuộc ít nhất một cấu trúc lương (field `struct_ids` bắt buộc
phía Odoo). Tiền đề: BE có `/api/config/salary-rules` CRUD + archive, quan hệ qua
`GET /{id}/relations` và DTO mở rộng đợt này (**cần khởi động lại JVM** mới có hiệu lực).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Quy tắc lương (sau Cấu trúc lương). URL `/hr/salary-rules`,
`/hr/salary-rules/[id]`, `/hr/salary-rules/create` (dùng chung view chi tiết); tab Quy tắc lương của trang
Cấu trúc lương (F-29) mở hộp thoại sửa tại chỗ cùng thiết kế form này thay vì nhảy sang trang độc lập.
Route file chỉ render trực
tiếp view (con trực tiếp của `<main>`, khung trang chuẩn); panel lịch sử theo khoá `hr/salary-rules`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Quy tắc lương" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]
  Bảng: STT | Tên quy tắc lương | Mã | Cấu trúc lương | Nhóm lương | Đối tác | Quốc gia |
        Trạng thái (wordmark 1 khối) | thao tác (archive)
Chi tiết: banner cảnh báo/thông tin (modified_by_user/created_by_user) ngay dưới header khi có cờ
  header [← Quay lại 32px][Tên quy tắc] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]
  Khối chính trên notebook (đúng main_details của Odoo): Tên (md=8)* | Mã* | Nhóm lương (chọn nhiều) |
    Cấu trúc lương (chọn nhiều) | Nhận đầu vào: Nhân viên | Nhận đầu vào: Phiếu lương |
    Quốc gia | Trình tự | Tính vào chi phí người sử dụng lao động | Đang sử dụng
  Tabs (OdooTabs bundle chuẩn): Chung | Tuỳ chọn đầu vào (chỉ khi một trong hai cờ nhận đầu vào bật) |
    Hiển thị | Kế toán
  - Chung: Điều kiện (Dựa trên radio; domain/Python hiện theo lựa chọn, kèm ghi chú biến/đầu ra mẫu)
    + Tính toán (Cách tính radio; cơ sở %/phần %/giá trị cố định/số lượng hiện theo cách tính;
    Python hiện khi chọn mã Python) + Đối tác (khoản phải đóng của công ty)
  - Tuỳ chọn đầu vào: Tên đầu vào | Phần (section) | Chọn mặc định | Giá trị mặc định |
    Hậu tố đầu vào | Hướng dẫn người dùng nhập | Đang dùng trong định nghĩa? (chỉ đọc)
  - Hiển thị: Hiển thị trên phiếu lương (radio) | Hiện trong thông tin bổ sung trên PDF |
    Chỉ là tiêu đề | Màu sắc | In đậm/In nghiêng/Gạch chân/Thụt đầu dòng/Để trống phía trên |
    Ẩn số tiền | Tên hiển thị bổ sung + Mẫu giải thích
  - Kế toán: Tài khoản ghi Nợ/Có | Tag thuế GTGT dòng Nợ/Có (khoá khi chưa có tài khoản phía đó) |
    Tách dòng theo tên | Loại trừ khỏi số thực nhận | Đặt nhân viên trên dòng bút toán |
    Vòng tính (Round of Computation) | Phân bổ phân tích (chỉ đọc JSON)
```

Trạng thái: như F-27/F-29 (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang, dialog xác
nhận lưu trữ). Các ô quan hệ (cấu trúc/nhóm/tag) khoá kèm ghi chú khi chưa tải được relations — khi lưu
FE báo rõ thay vì lặng. Cột Trạng thái danh sách dùng `ListStatusWordmark` hiện nguyên văn `active`.

**4. Cách thao tác.** Danh sách: tìm theo tên/mã, bật toggle đã lưu trữ, đổi trang; hai cột Cấu trúc
lương/Nhóm lương lấy từ `GET /salary-rules/{id}/relations` của từng dòng trên trang hiện tại (thiếu thì
hiện "—"/fallback `#id`). Chi tiết: sửa khối chính + các tab rồi Lưu icon đĩa mềm ở header (spinner khi
lưu; tạo xong chuyển thẳng chi tiết bản vừa tạo). Tab **Tuỳ chọn đầu vào** tự xuất hiện/tắt theo hai
công tắc nhận đầu vào ở khối chính (giữ nguyên giá trị đã nhập khi tắt); ô Giá trị mặc định khoá khi
chưa bật Chọn mặc định; ô Đặt nhân viên trên dòng bút toán khoá khi `batch_payroll_move_lines` bật
(đúng `invisible` của arch Odoo); khi quy tắc đã dùng trong định nghĩa (`input_used_in_definition`)
khối chính khoá ô Cấu trúc lương và tab Chung khoá ô Dựa trên (đúng readonly của Odoo).

**5. Nghiệp vụ & quy tắc.**
- FE validate mirror arch Odoo trước khi gửi: bắt buộc tên/mã; phải thuộc ít nhất một cấu trúc lương;
  điều kiện Python bắt buộc khi `conditionSelect=python`; cơ sở tính % bắt buộc khi
  `amountSelect=percentage` trừ điều kiện `property_input`; mã Python tính lương bắt buộc khi
  `amountSelect=code`; số lượng bắt buộc khi không phải `code`/`property_input`; phần đầu vào bắt buộc
  khi nhận đầu vào từ nhân viên, hoặc nhận từ phiếu lương với điều kiện `property_input` (required động
  trên form Odoo) — **ngoại lệ khi danh mục phần trống**: txu3 hiện có 0 bản ghi
  `hr_salary_rule_section` (đã đo live qua API `total=0`) nên không có gì để chọn và ràng buộc bắt buộc
  khiến mọi quy tắc bật cờ đầu vào đều không lưu được; trường hợp này cho lưu với phần để trống (BE
  không kiểm tồn tại section và chịu tham chiếu trống/treo — đã kiểm chứng live trên bản BE tạm: rule
  bật cả hai cờ đầu vào với `inputSectionId=null` lưu đạt), kèm ghi chú dưới ô Phần. Khi hệ thống có
  phần trở lại thì ràng buộc bắt buộc tự áp dụng. Giá trị legacy `condition=range` chuẩn hoá thành
  `domain` khi nạp form. Mọi lỗi BE hiện nguyên văn ở Alert dưới header.
- BE (`saveSalaryRule`, mở rộng đợt này): validation theo selection Odoo 20
  (`condition_select` none/property_input/domain/python + chuẩn hoá `range`→`domain`;
  `amount_select` percentage/property_input/fix/code; `appears_on_payslip` always/never/non_zero) và
  tồn tại của cấu trúc/tài khoản/đối tác/quốc gia/category/tag trước khi ghi; ghi đủ trường form có thật
  trong schema txu3. Quan hệ m2m category/tag chỉ thay khi payload gửi kèm (null = giữ nguyên,
  `[]` = xoá hết); `structureIds` bắt buộc ≥1 và thay toàn bộ tập cấu trúc của rule. `input_section`
  không kiểm tồn tại (clone còn tham chiếu treo section 1); `analytic_distribution` không thuộc SQL ghi
  nên bản ghi cũ giữ nguyên phân bổ phân tích (trang chỉ hiển thị JSON đối chiếu); các cột `input_*`
  thừa của schema clone không bị đụng tới.
- Khác biệt Odoo đã khai: banner `modified_by_user` của Odoo có nút **Reset** (`action_reset_rule`)
  khôi phục định nghĩa chuẩn theo mã — trang này chỉ hiện cảnh báo vì BE không có catalogue định nghĩa
  chuẩn (tại thời điểm đo live, txu1 không có quy tắc nào `modified_by_user=true`); list Odoo có
  decoration cho quy tắc đã tuỳ biến, cột tài khoản/tag dạng optional và search filter Inputs/
  Non-inputs/Customized + nhóm theo category/cấu trúc/quốc gia — trang này theo chuẩn site (BE generic
  list chỉ hỗ trợ `q`/`active`); ô domain/Python là TextField nhiều dòng thay widget domain/code của
  Odoo (chuỗi lưu nguyên vẹn); `hide_amount`/`explanation_template`/`round_of_computation` có trên model
  nhưng không hiện trên form txu1 — FE hiện ở tab Hiển thị/Kế toán để sửa được thay vì mất trường.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (QuyTacLuongList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/salary-rules?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/salary-rules/{id} + GET .../{id}/relations (mở chi tiết)
    FE->>BE: GET /api/config/{payroll-structures,salary-rule-categories,partners,countries,accounts,account-tags,salary-rule-sections}
    FE->>BE: POST|PUT /api/config/salary-rules (kèm structureIds + quan hệ đã đọc)
    FE->>BE: POST /api/config/salary-rules/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/salary-rules` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/salary-rules/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form (kèm cờ `modified_by_user`/`created_by_user`/`batch_payroll_move_lines`) |
| `GET /api/config/salary-rules/{id}/relations` | — | `{structureIds, categoryIds, debitTagIds, creditTagIds}` (mới đợt này); FE chỉ gửi kèm quan hệ khi đã đọc được |
| `POST` · `PUT /api/config/salary-rules[/{id}]` | DTO theo `SalaryRuleConfigRequest` (selection Odoo 20, đủ trường điều kiện/tính toán/input/hiển thị/kế toán, `structureIds` bắt buộc ≥1) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `POST /api/config/salary-rules/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{payroll-structures,salary-rule-categories,partners,countries,accounts,account-tags,salary-rule-sections}` | `limit=500` lặp trang | Ô chọn của form (tag lọc `applicability='taxes'` phía FE; nguồn phụ, lỗi không chặn form) |

**8. Thành phần & file chính.** `src/views/demo/quytacluong/QuyTacLuongList.tsx`,
`QuyTacLuongDetail.tsx`, `quyTacLuongTypes.ts` (kiểu bản ghi + nhãn selection Odoo + chuẩn hoá legacy);
route `hr/salary-rules/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
(khoá `txuQuyTacLuong`); dùng chung sườn phân trang server + `ListStatusWordmark` + `OdooTabs` bundle chuẩn.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template `src/views/apps/**`
có từ trước); sáu route HTTP 200 trên dev server. BE `MasterDataConfigurationControllerTest` 31/31 xanh.
API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt, 24/24 assertion cùng F-29): tạo rule độc lập
với `conditionSelect=range` legacy → lưu thành `domain`; gắn rule vào hai cấu trúc cùng lúc (đúng m2m
đa cấu trúc của Odoo) rồi khôi phục; xoá sạch category/tag bằng `[]`; chặn rule không cấu trúc (400);
archive bản tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (mở một quy tắc thật của
cấu trúc `Cấu trúc lương 01` txu3 → Lưu không sửa gì phải đạt và không mất quan hệ).

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa có nút Reset khôi phục định nghĩa chuẩn; chưa có
decoration/filter nâng cao ở danh sách; chưa sửa được `analytic_distribution` từ trang này (widget phân
bổ phân tích chỉ hiện với quyền analytic của Odoo — BE giữ nguyên giá trị DB); ô domain không có trình
soạn domain trực quan. Sửa mã (`code`) của quy tắc đang dùng vẫn được phép như Odoo nhưng ảnh hưởng
các quy tắc khác tham chiếu theo mã (vd `amount_percentage_base`) — giữ hành vi Odoo.

### B.31 F-32 — Nhóm quy tắc lương (Salary Rule Categories)

**1. Tổng quan.** Quản lý nhóm quy tắc lương (`hr.salary.rule.category`) dạng danh sách phân trang server
+ form chi tiết/tạo một khối theo sườn Nhân viên, mirror action **942 "Nhóm quy tắc Lương"** của Odoo
txu1 (list/form/search đã đọc live qua RPC: fields_get 21 trường + arch list 2693/premium list
2695/form 2692/premium form inherit 2696/search 2694 + 16 nhóm mẫu; schema txu3 đối chiếu bằng
`information_schema`). Nhóm quy tắc gom các quy tắc lương để cộng dồn theo nhóm khi tính phiếu lương
(tổng của nhóm được cộng tiếp vào nhóm cha), gồm cả các nhóm Premium Pay hợp pháp với số tiền premium
theo giờ/ngày/phần trăm giờ cho nhóm con. Tiền đề: BE có `/api/config/salary-rule-categories` CRUD +
archive, quan hệ qua `GET /{id}/relations` và DTO mở rộng đợt này (**cần khởi động lại JVM** mới có
hiệu lực; bản cũ không ghi được các trường premium/`active`/Optional on).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Nhóm quy tắc lương (sau Loại cấu trúc lương). URL
`/hr/salary-rule-categories`, `/hr/salary-rule-categories/[id]`, `/hr/salary-rule-categories/create`
(dùng chung view chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang
chuẩn); panel lịch sử dùng chung theo khoá `hr/salary-rule-categories`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Nhóm quy tắc lương" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]
  Bảng: STT | Tên nhóm quy tắc | Mã | Danh mục cha | Quốc gia | Số quy tắc | Premium Pay |
        Trạng thái (wordmark 1 khối) | thao tác (archive)
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Tên nhóm] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]
  Form 1 khối không tab (mẫu cấu trúc lương) lưới xs=12 sm=6 md=4 spacing 4:
    Tên nhóm quy tắc (md=8)* | Mã* | Danh mục cha (nhóm gốc khi trống) | Quốc gia |
    Mô tả (note, nhiều dòng, trọn hàng) | Optional on — loại thời gian tuỳ chọn (chọn nhiều) |
    Premium Pay (công tắc nhóm premium hợp pháp) | Đang sử dụng |
    khối Premium Pay (chỉ hiện khi cha đang chọn là Premium Pay): Số tiền premium/giờ |
    Số tiền premium/ngày | % lương giờ |
    khối chỉ đọc khi sửa: Số quy tắc thuộc nhóm + Danh mục con
```

Trạng thái: như F-31 (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang, dialog xác nhận lưu
trữ). Ô Optional on khoá kèm ghi chú khi chưa tải được quan hệ hiện tại. Cột Trạng thái danh sách dùng
`ListStatusWordmark` hiện nguyên văn boolean `active`; cột Số quy tắc đếm nền từ relations của toàn bộ
quy tắc (chưa đếm xong hiện "…", lỗi nguồn phụ hiện "—").

**4. Cách thao tác.** Danh sách: tìm theo tên/mã, bật toggle đã lưu trữ, đổi trang; bấm nút Tạo mới hoặc
bấm dòng. Chi tiết: sửa form → Lưu icon đĩa mềm ở header (spinner khi lưu; tạo xong chuyển thẳng chi
tiết bản vừa tạo). Ô Danh mục cha loại trừ chính nó và các nhóm con cháu của nó, chỉ hiện nhóm có quốc
gia trống hoặc bằng quốc gia đã chọn (đúng domain của Odoo); khối số tiền premium chỉ xuất hiện khi
nhóm cha đang chọn là Premium Pay — đúng `invisible="not parent_is_premium_pay"` của arch (riêng form
premium của Odoo còn bắt buộc cha và Optional on, trang này là form thường của action 942).

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn `useServerPagination` + cache LRU 20/TTL 60s, prefetch ±1,
  STT = offset + index + 1); số quy tắc thuộc nhóm đếm tại FE từ `GET /salary-rules/{id}/relations` của
  toàn bộ quy tắc như trang Quy tắc lương (nguồn phụ một lần, lỗi chỉ hiện "—"). `parent_is_premium_pay`
  là trường readonly/computed phía Odoo nên FE suy từ cờ `is_premium_pay` của nhóm cha đang chọn trong
  danh mục; khối premium ẩn vẫn giữ nguyên các giá trị đã nhập khi đổi cha. `optionalOnWorkEntryTypeIds`
  chỉ gửi khi đã đọc được quan hệ hiện tại (chưa đọc được mà gửi `[]` sẽ xoá nhầm — BE hiểu null = giữ
  nguyên).
- BE (`saveSalaryRuleCategory`, mở rộng đợt này): `name`/`code` bắt buộc; cha không được là chính nó và
  phải đúng domain quốc gia của Odoo (quốc gia trống hoặc bằng quốc gia của nhóm); ghi đủ
  `isPremiumPay` + ba số tiền premium (không âm) + `active`, cập nhật thiếu các trường này thì giữ
  nguyên DB; `optionalOnWorkEntryTypeIds` thay toàn bộ bảng quan hệ
  `hr_salary_rule_category_hr_work_entry_type_rel` khi gửi kèm (null = giữ nguyên, `[]` = xoá hết, id lạ
  bị chặn trước khi ghi). `premium_currency_id` không có cột trong schema txu3 (trường readonly related
  phía Odoo) nên không ghi; `parent_is_premium_pay`/`salary_rule_ids` readonly nên FE suy/đếm từ quan hệ.
- Khác biệt Odoo đã khai: action 942 có hai góc nhìn list/form (thường và Premium Pays với parent_id
  bắt buộc + domain premium) — trang này chỉ dùng form thường, khối premium hiện theo cha như arch;
  nút mở danh sách quy tắc của nhóm trên list Odoo thể hiện bằng cột Số quy tắc dạng đếm (bấm dòng vào
  chi tiết nhóm) thay vì nút nhảy trang; cây nhóm hiển thị phẳng theo chuẩn site (không thụt cấp
  tree-view như Odoo nâng cao).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (NhomQuyTacList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/salary-rule-categories?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/salary-rule-categories/{id} + GET .../{id}/relations (mở chi tiết)
    FE->>BE: GET /api/config/{salary-rule-categories,countries,work-entry-types}
    FE->>BE: GET /api/config/salary-rules + GET /salary-rules/{id}/relations (đếm số quy tắc/nhóm)
    FE->>BE: POST|PUT /api/config/salary-rule-categories (kèm optionalOnWorkEntryTypeIds khi đã đọc)
    FE->>BE: POST /api/config/salary-rule-categories/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/salary-rule-categories` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/salary-rule-categories/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form (kèm `parent_is_premium_pay` vật chất hoá) |
| `GET /api/config/salary-rule-categories/{id}/relations` | — | `{optionalOnWorkEntryTypeIds}` (mới đợt này) nạp ô Optional on |
| `POST` · `PUT /api/config/salary-rule-categories[/{id}]` | DTO theo `SalaryRuleCategoryConfigRequest` (`{name,code,parentId?,countryId?,note?,isPremiumPay,premiumAmountPerHour?,premiumAmountPerDay?,premiumPercentageHourlyRate?,active,optionalOnWorkEntryTypeIds?}`) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `POST /api/config/salary-rule-categories/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{salary-rule-categories,countries,work-entry-types,salary-rules}` | `limit=500` lặp trang (+ relations từng quy tắc) | Ô chọn của form và cột đếm số quy tắc (nguồn phụ) |

**8. Thành phần & file chính.** `src/views/demo/nhomquytac/NhomQuyTacList.tsx`,
`NhomQuyTacDetail.tsx`, `nhomQuyTacTypes.ts` (kiểu bản ghi + format số); route
`hr/salary-rule-categories/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
(khoá `txuNhomQuyTacLuong`); dùng chung sườn phân trang server + `ListStatusWordmark`.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa (đã `--fix` padding-line); `tsc` 0 lỗi mới (3 lỗi
template `src/views/apps/**` có từ trước); sáu route HTTP 200 trên dev server. BE
`MasterDataConfigurationControllerTest` 32/32 xanh (thêm ca route relations nhóm). API đã kiểm chứng
live trên bản BE tạm cổng 18080 (đã tắt, 15/15 assertion cùng F-31): tạo nhóm premium cha kèm Optional
on → relations đọc lại đúng → tạo nhóm con premium cùng quốc gia → chặn lệch domain quốc gia (400) và
cha là chính nó (400) → archive bản tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt
(tạo nhóm tạm → chọn cha premium để khối số tiền hiện → lưu → lưu trữ).

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa có góc nhìn Premium Pays riêng (parent_id/Optional
on bắt buộc theo form inherit của Odoo), chưa có nút nhảy xem quy tắc của nhóm, chưa thụt cấp cây ở
danh sách, `premium_currency_id` không sửa được (readonly và không có cột trong txu3). Đổi mã (`code`)
của nhóm đang dùng vẫn được phép như Odoo nhưng ảnh hưởng quy tắc tham chiếu theo mã nhóm.

---

### B.32 F-33 — Loại nhân viên (Employee Types)

**1. Tổng quan.** Quản lý loại nhân viên (`hr.employee.type`) dạng danh sách phân trang server + form
chi tiết/tạo một khối theo sườn Nhân viên, mirror action **565** của Odoo txu1 (list/form/inherit
payroll đã đọc qua RPC; schema txu3 đối chiếu bằng `information_schema`). Bảng `hr_employee_type`
**không có cột `active`** nên — như Odoo — không có trạng thái/lưu trữ: danh sách không cột Trạng
thái/thao tác, chi tiết không công tắc Đang sử dụng. Tiền đề: BE có
`/api/config/employee-types` CRUD (DTO mới đợt này) và whitelist `employee-types` đã có từ trước
cho form cấu trúc lương.

**2. Điều hướng & điểm vào.** Menu Nhân sự → Loại nhân viên (sau Nhóm quy tắc lương, trước Vị trí
công việc). URL `/hr/employee-types`, `/hr/employee-types/[id]`, `/hr/employee-types/create`
(dùng chung view chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`,
khung trang chuẩn); panel lịch sử dùng chung theo khoá `hr/employee-types`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Loại nhân viên" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....]   (không toggle đã lưu trữ)
  Bảng: STT | Tên loại nhân viên | Mã | Quốc gia | Nhân viên | Ngày chốt lương | Auto Post |
        Công ty
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Chi tiết loại nhân viên <tên>] ..... [💾 Lưu 36px][nút panel]
  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 spacing 4:
    Tên loại nhân viên (md=8)* | Mã | Quốc gia | Công ty | Ngày chốt lương (Closing Date) |
    Auto Post (tự động tạo & xác thực phiếu lương khi chốt) | Trình tự (sequence) |
    khối chỉ đọc khi sửa: Số nhân viên thuộc loại + Nhân viên thuộc loại (stat button
    View Employees của Odoo) | Mã quốc gia
```

Trạng thái: như F-31 (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang). Không có
cột/trạng thái `active` ở cả hai màn hình.

**4. Cách thao tác.** Danh sách: tìm theo tên/mã (debounce 400ms), đổi trang/prefetch trang kề;
bấm nút Tạo mới hoặc bấm dòng. Chi tiết: sửa form → Lưu icon đĩa mềm ở header (spinner khi lưu;
tạo xong chuyển thẳng chi tiết bản vừa tạo). Không có nút xoá/lưu trữ ở trang này.

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn `useServerPagination` + cache LRU 20/TTL 60s,
  prefetch ±1, STT = offset + index + 1); sort lại trong trang hiện tại theo `sequence` rồi `id`
  như handle kéo-thả của list Odoo (giới hạn đã khai: chỉ trong trang tải về). Số nhân viên đếm
  tại FE từ employees theo `employee_type_id` (thay cột vật chất hoá `employees_count` có thể
  đóng băng ở DB clone); mã quốc gia chỉ đọc suy từ quốc gia đang chọn.
- BE (`saveEmployeeType`, mới đợt này): `name` bắt buộc; `countryId`/`companyId` tuỳ chọn phải
  tồn tại; `payrollClosingDate` chỉ nhận đúng 19 giá trị selection Odoo 20 (`22`–`31` của tháng
  lương, `1`–`9` của tháng sau) nếu gửi; `country_code` suy từ `res_country.code` như trường
  related của Odoo; cập nhật thiếu `sequence` thì giữ nguyên DB. Bảng không có `active` nên
  endpoint archive dùng chung bị BE từ chối tường minh — FE không gọi.
- Khác biệt Odoo đã khai: `code` ẩn ở list/form Odoo nhưng trang này hiện ô Mã để sửa được; nút
  stat View Employees thể hiện bằng khối chỉ đọc số/tên nhân viên thay vì nhảy sang danh sách
  nhân viên lọc sẵn; chưa có đường xoá bản ghi ở FE lẫn BE của endpoint này.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (LoaiNhanVienList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/employee-types?q=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/employee-types/{id} (mở chi tiết)
    FE->>BE: GET /api/config/{countries,companies,employees}
    FE->>BE: POST|PUT /api/config/employee-types
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/employee-types` | `q,limit=20,offset` (không tham số `active`) | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/employee-types/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form (kèm `country_code`, `employees_count` vật chất hoá) |
| `POST` · `PUT /api/config/employee-types[/{id}]` | DTO theo `EmployeeTypeConfigRequest` (`{name,code,countryId?,companyId?,sequence,payrollClosingDate?,payrollAutoPost}`) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `GET /api/config/{countries,companies,employees}` | `limit=500` lặp trang | Ô chọn của form và cột đếm số nhân viên (nguồn phụ) |

**8. Thành phần & file chính.** `src/views/demo/loainhanvien/LoaiNhanVienList.tsx`,
`LoaiNhanVienDetail.tsx`, `loaiNhanVienTypes.ts` (kiểu bản ghi + `PAYROLL_CLOSING_DATE_OPTIONS` +
`optionLabel`); route `hr/employee-types/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/
`verticalMenuData.tsx` (khoá `txuLoaiNhanVien`); dùng chung sườn phân trang server (không
`ListStatusWordmark` vì không có trạng thái).

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template
`src/views/apps/**` có từ trước); ba route HTTP 200 trên dev server. API đã kiểm chứng live trên
JVM chính cổng 8080 (đã chạy code mới): PUT bản ghi id 1 đặt `payrollClosingDate='25'` đọc lại
đúng rồi trả về trống như nguyên trạng; PUT `'99'` bị chặn 400 `Invalid payroll closing date: 99`.
Dữ liệu thật txu3: 8 loại nhân viên, `payroll_closing_date` đều trống. Chưa kiểm chứng thao tác
ghi trên trình duyệt.

**10. Giới hạn & khác biệt Odoo.** Như mục 5: không có xoá/lưu trữ (bảng không có `active`),
nút stat chưa nhảy trang, handle kéo-thả `sequence` chỉ thể hiện bằng sort trong trang tải về và
ô số trong form. `payroll_closing_date='31'` hiện nhãn "Last day of the pay month" đúng chuỗi
selection gốc của Odoo.

---

### B.33 F-34 — Vị trí công việc (Job Positions)

**1. Tổng quan.** Quản lý vị trí công việc (`hr.job`) dạng danh sách phân trang server + form
chi tiết/tạo một khối theo sườn Nhân viên, mirror action **567** của Odoo txu1 (list/form/inherit
hr.skills/search/kanban đã đọc qua RPC; schema txu3 đối chiếu bằng `information_schema`). Vị trí
gắn nhân viên/phiếu lương qua `job_id`. Tiền đề: BE có `/api/config/jobs` CRUD + archive, DTO mở
rộng đợt này (`description`, giữ nguyên cột tính khi cập nhật thiếu) và whitelist chỉ đọc mới
`job-skills → hr_job_skill`, `skills → hr_skill`.

**2. Điều hướng & điểm vào.** Menu Nhân sự → Vị trí công việc (sau Loại nhân viên, trước Phòng
ban). URL `/hr/job-positions`, `/hr/job-positions/[id]`, `/hr/job-positions/create` (dùng chung
view chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang
chuẩn); panel lịch sử dùng chung theo khoá `hr/job-positions`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Vị trí công việc" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]
  Bảng: STT | Tên vị trí công việc | Phòng ban | Kiểu nhân viên | Số nhân viên hiện tại |
        Mục tiêu tuyển | Tổng dự kiến | Trạng thái (wordmark 1 khối) | thao tác (archive)
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Tên vị trí] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]
  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 spacing 4:
    Tên vị trí công việc (md=8)* | Công ty* | Phòng ban | Kiểu nhân viên |
    Chuyên viên tuyển dụng | Mục tiêu tuyển (nhân viên) | Trình tự (sequence) | Đang sử dụng |
    Mô tả công việc (trọn hàng, nhiều dòng; giữ nguyên văn HTML) | Yêu cầu (trọn hàng, nhiều dòng) |
    khối chỉ đọc khi sửa: Số nhân viên hiện tại + Nhân viên thuộc vị trí | Tổng số dự kiến |
    Mã quốc gia công ty | Kỹ năng mong đợi
```

Trạng thái: như F-27 (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang, dialog xác
nhận lưu trữ). Cột Trạng thái danh sách dùng `ListStatusWordmark` hiện nguyên văn boolean `active`.

**4. Cách thao tác.** Danh sách: tìm theo tên, bật toggle đã lưu trữ, đổi trang; bấm nút Tạo mới
hoặc bấm dòng; thùng rác ở dòng → dialog xác nhận lưu trữ. Chi tiết: sửa form → Lưu icon đĩa mềm
ở header (spinner khi lưu; tạo xong chuyển thẳng chi tiết bản vừa tạo; lúc tạo mới công ty tự rơi
xuống công ty đầu tiên trong danh mục). Ô Phòng ban/Chuyên viên tuyển dụng lọc theo công ty đang
chọn (cùng công ty hoặc không gắn công ty).

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn `useServerPagination` + cache LRU 20/TTL 60s,
  prefetch ±1, STT = offset + index + 1); sort lại trong trang theo `sequence` rồi `id` như
  handle của list Odoo (giới hạn đã khai). Số hiện tại đếm tại FE từ employees theo `job_id`;
  Tổng dự kiến = hiện tại + mục tiêu tuyển tính tại FE ở cả danh sách lẫn chi tiết — không đọc
  cột `expected_employees` vật chất hoá (BE giữ nguyên cột này khi cập nhật không gửi, nên cột DB
  có thể lệch phép tính FE sau khi đổi mục tiêu tuyển; đã đo live: đổi mục tiêu 2 → 3, cột DB giữ
  2 còn FE hiện 3). Kỹ năng mong đợi đọc từ `job-skills` + `skills` dạng chỉ đọc.
- BE (`saveJob`, mở rộng đợt này): `name` bắt buộc; `companyId` thiếu thì rơi xuống công ty đầu
  tiên nhưng phải là bản ghi hợp lệ; phòng ban phải cùng công ty hoặc không gắn công ty; chuyên
  viên tuyển dụng validate qua `hr_employee` (không phải `res.users`); `company_country_code`
  suy từ quốc gia của công ty (thiếu quốc gia/mã thì lỗi rõ ràng); `expected_employees`/
  `no_of_employee` là trường readonly compute của Odoo — tạo mới suy từ mục tiêu tuyển, cập nhật
  không gửi thì giữ nguyên DB; `description`/`requirements` trống thành `null`.
- Khác biệt Odoo đã khai: domain chuyên viên tuyển dụng bỏ phần "có tài khoản nội bộ"
  (`user_id` trên nhân viên txu3 hiện trống — giữ lại điều kiện này sẽ làm trống ô chọn); mô tả
  công việc giữ nguyên văn HTML trong ô nhiều dòng (chưa có rich-text editor); widget kỹ năng
  của inherit hr.skills chỉ đọc, chưa sửa dòng `hr.job.skill` trên trang này.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (ViTriList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/jobs?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/jobs/{id} (mở chi tiết)
    FE->>BE: GET /api/config/{companies,departments,employee-types,employees,job-skills,skills}
    FE->>BE: POST|PUT /api/config/jobs
    FE->>BE: POST /api/config/jobs/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/jobs` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/jobs/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form (kèm `company_country_code`) |
| `POST` · `PUT /api/config/jobs[/{id}]` | DTO theo `JobConfigRequest` (`{name,companyId,departmentId?,employeeTypeId?,recruiterId?,noOfRecruitment?,sequence,active,description?,requirements?}`) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `POST /api/config/jobs/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{companies,departments,employee-types,employees,job-skills,skills}` | `limit=500` lặp trang | Ô chọn của form, cột đếm số nhân viên và khối kỹ năng mong đợi chỉ đọc (nguồn phụ) |

**8. Thành phần & file chính.** `src/views/demo/vitri/ViTriList.tsx`, `ViTriDetail.tsx`,
`viTriTypes.ts`; route `hr/job-positions/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/
`verticalMenuData.tsx` (khoá `txuViTriCongViec`); dùng chung sườn phân trang server +
`ListStatusWordmark`.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template
`src/views/apps/**` có từ trước); ba route HTTP 200 trên dev server. API đã kiểm chứng live trên
JVM chính cổng 8080 (đã chạy code mới): tạo vị trí tạm kèm `description` HTML + mục tiêu tuyển 2 +
`sequence` 99 → đọc lại đúng mô tả/`company_country_code=VN`/`expected_employees=2` → PUT đổi mô
tả và mục tiêu thành 3 đạt (cột `expected_employees` DB giữ 2 đúng thiết kế mục 5) → archive bản
tạm. Chưa kiểm chứng thao tác ghi trên trình duyệt.

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa sửa dòng kỹ năng mong đợi, chưa có rich-text
cho mô tả công việc, nút stat nhân viên của form Odoo thể hiện bằng khối chỉ đọc thay vì nhảy
trang, handle kéo-thả `sequence` chỉ sort trong trang tải về. Xoá cứng chỉ có ở endpoint residue
(`DELETE /api/config/jobs/{id}` phía BE khi không còn tham chiếu) — trang này chỉ lưu trữ như
các danh mục khác.

---

### B.34 F-35 — Phòng ban (Departments)

**1. Tổng quan.** Quản lý phòng ban (`hr.department`) dạng danh sách phân trang server + form
chi tiết/tạo một khối theo sườn Nhân viên, mirror actions **579/580** của Odoo txu1 (list/form/
kanban/search/hierarchy đã đọc qua RPC; schema txu3 đối chiếu bằng `information_schema`).
Phòng ban là cây tổ chức (`parent_id`/`complete_name`), nguồn hiển thị khắp các trang Nhân sự.
Tiền đề: BE có `/api/config/departments` CRUD + archive và DTO mở rộng đợt này (`color`/`note`,
tính lại cây sau mỗi lưu).

**2. Điều hướng & điểm vào.** Menu Nhân sự → Phòng ban (sau Vị trí công việc, trước Phiếu
lương). URL `/hr/departments`, `/hr/departments/[id]`, `/hr/departments/create` (dùng chung view
chi tiết). Route file chỉ render trực tiếp view (con trực tiếp của `<main>`, khung trang chuẩn);
panel lịch sử dùng chung theo khoá `hr/departments`.

**3. Giao diện.**

```
Danh sách: header tiêu đề "Phòng ban" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị phòng ban đã lưu trữ]
  Bảng: STT | Tên phòng ban | Tên đầy đủ | Phòng ban cấp trên | Quản lý | Công ty | Nhân viên |
        Màu (ô màu + chỉ số 0–11) | Trạng thái (wordmark 1 khối) | thao tác (archive)
  Phân trang server 20/trang cố định cuối trang
Chi tiết: header [← Quay lại 32px][Tên/Nếu tạo mới: "Tạo mới phòng ban"] [chip trạng thái] .....
          [💾 Lưu 36px][nút panel]
  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 spacing 4:
    Tên phòng ban (md=8)* | Quản lý | Phòng ban cấp trên | Công ty (trống = hiển thị với tất cả
    công ty) | Màu sắc (0–11) | Đang sử dụng |
    khối chỉ đọc khi sửa: Tên đầy đủ | Số nhân viên + Thành viên | Phòng ban cấp dưới |
    Số kế hoạch
```

Trạng thái: như F-27 (spinner tải đầu, bảng mờ + `LinearProgress` khi chuyển trang, dialog xác
nhận lưu trữ). Cột Trạng thái danh sách dùng `ListStatusWordmark` hiện nguyên văn boolean `active`;
cột Nhân viên hiện "…" khi chưa tải xong nguồn phụ.

**4. Cách thao tác.** Danh sách: tìm theo tên, bật toggle đã lưu trữ, đổi trang; bấm nút Tạo mới
hoặc bấm dòng; thùng rác ở dòng → dialog xác nhận lưu trữ. Chi tiết: sửa form → Lưu icon đĩa mềm
ở header (spinner khi lưu; tạo xong chuyển thẳng chi tiết bản vừa tạo). Ô Phòng ban cấp trên loại
trừ chính phòng ban đang sửa và toàn bộ cây con của nó, chỉ hiện phòng ban không gắn công ty hoặc
cùng công ty đã chọn; ô Quản lý lọc cùng domain công ty. Tên đầy đủ chỉ đọc suy từ chuỗi cha
đang chọn nên đổi tên/di chuyển hiện ngay trên form trước khi lưu.

**5. Nghiệp vụ & quy tắc.**
- FE: danh sách chỉ giữ trang hiện tại (sườn `useServerPagination` + cache LRU 20/TTL 60s,
  prefetch ±1, STT = offset + index + 1); một lượt tải employees dùng cho cả cột Quản lý lẫn cột
  đếm nhân viên theo `department_id` (thay cột `total_employee` vật chất hoá).
- BE (`saveDepartment`, mở rộng đợt này): `name` bắt buộc; `parentId`/`managerId`/`companyId`
  tuỳ chọn phải tồn tại; `color` chỉ nhận 0–11; chặn phòng ban tự làm cha và cha nằm trong cây
  con cháu của chính nó (đo vòng lặp trên `parent_id`); cha phải không gắn công ty hoặc cùng công
  ty; `companyId` trống rơi xuống công ty đầu tiên (cả khi tạo lẫn khi cập nhật bản ghi chưa có
  công ty); cập nhật thiếu `color`/`note`/`active` thì giữ nguyên DB — FE không gửi `note` nên
  ghi chú cũ được giữ nguyên và không sửa được từ form này. Sau mỗi lần lưu, BE tính lại
  `complete_name`/`parent_path`/`master_department_id` cho toàn cây để đổi tên/di chuyển cập
  nhật cả con cháu.
- Khác biệt Odoo đã khai: không có dạng kanban/hierarchy của action 579 (danh sách phẳng theo
  chuẩn site, không thụt cấp); các nút stat của form Odoo (nhân viên, phòng ban cấp dưới, kế
  hoạch) thể hiện bằng khối chỉ đọc thay vì nhảy trang lọc sẵn.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (PhongBanList/Detail)
    participant BE as BE
    FE->>BE: GET /api/config/departments?q=&active=&limit=20&offset=
    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)
    FE->>BE: GET /api/config/departments/{id} (mở chi tiết)
    FE->>BE: GET /api/config/{departments,companies,employees}
    FE->>BE: POST|PUT /api/config/departments (BE tính lại cây complete_name)
    FE->>BE: POST /api/config/departments/{id}/archive (khi xoá)
    FE->>FE: invalidate cache → tải lại trang hiện tại
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /api/config/departments` | `q,active,limit=20,offset` | Envelope `{data:{items,total,model}}`; STT theo offset |
| `GET /api/config/departments/{id}` | — | Bản ghi đầy đủ theo cột bảng để nạp form (kèm `complete_name`, `plans_count`) |
| `POST` · `PUT /api/config/departments[/{id}]` | DTO theo `DepartmentConfigRequest` (`{name,parentId?,managerId?,companyId?,color,active}`; `note` không gửi) | Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header |
| `POST /api/config/departments/{id}/archive` | Không body | Lưu trữ mềm; invalidate cache + tải lại |
| `GET /api/config/{departments,companies,employees}` | `limit=500` lặp trang | Ô chọn của form, tên cha/quản lý/công ty ở danh sách và cột đếm nhân viên (nguồn phụ) |

**8. Thành phần & file chính.** `src/views/demo/phongban/PhongBanList.tsx`,
`PhongBanDetail.tsx`, `phongBanTypes.ts` (kiểu bản ghi + `DEPARTMENT_COLOR_OPTIONS`); route
`hr/departments/**`; menu Nhân sự ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
(khoá `txuPhongBan`); dùng chung sườn phân trang server + `ListStatusWordmark`.

**9. Kiểm chứng nhanh.** ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template
`src/views/apps/**` có từ trước); ba route HTTP 200 trên dev server. API đã kiểm chứng live trên
JVM chính cổng 8080 (đã chạy code mới): tạo phòng ban tạm `color=5, companyId=1` → đọc lại
`color=5` và `complete_name` đúng → PUT `color=99` bị chặn 400 "Department color must be between
0 and 11" → PUT tự làm cha bị chặn 400 → archive bản tạm. Chưa kiểm chứng thao tác ghi trên
trình duyệt.

**10. Giới hạn & khác biệt Odoo.** Như mục 5: chưa có kanban/hierarchy của action 579, chưa thụt
cấp cây ở danh sách, chưa sửa `note` trên form (BE giữ nguyên khi cập nhật), các nút stat chưa
nhảy sang danh sách nhân viên/phòng ban con/kế hoạch. Xoá cứng chỉ có ở endpoint residue
(`DELETE /api/config/departments/{id}` phía BE khi không còn phòng ban con/vị trí/nhân viên) —
trang này chỉ lưu trữ như các danh mục khác.

---

### B.35 F-36 — Chạy kiểm thử (Test Runs)

**1. Tổng quan.** Trang vận hành kiểm thử song song ERP↔Odoo từ giao diện, nằm trong menu gốc
**Tài liệu** cạnh trang Hướng dẫn sử dụng: người dùng bấm chạy và xem ngay kết quả
thành công/thất bại trên UI thay vì phải gọi dòng lệnh `tmp-run/all_runs.js` (chạy cả hai chân
core + extension trong một lần gọi, mất hàng chục phút). Hai phần thao tác tách riêng: **Run core**
chạy toàn bộ harness core bằng một nút; **Run extension** chạy từng bước N(x) riêng lẻ theo khóa
bước do BE tra từ chính harness. Mục đích chính: từ trang hướng dẫn người dùng có thể chạy nhanh
một bước kiểm chứng rồi đối chiếu số liệu trên các trang nghiệp vụ của FE. Tiền đề: BE có các
endpoint `/acc/test-runs*` (đợt này — **cần khởi động lại JVM** mới có hiệu lực), máy chạy BE có
`node` và repo ERP tại gốc cấu hình `erp.test-runs.workdir` (trống = tự tìm), Odoo txu3 truy cập
được từ harness như khi chạy dòng lệnh.

**2. Điều hướng & điểm vào.** Menu Tài liệu → Chạy kiểm thử (ngay dưới Hướng dẫn sử dụng; mục
này mở trong dashboard như các trang chức năng khác, không mở tab mới như trang hướng dẫn vốn ở
blank-layout). URL `/demo/chaykiemthu`. Route file chỉ render trực tiếp view (con trực tiếp của
`<main>`, khung trang chuẩn); panel lịch sử dùng chung theo khoá `demo/chaykiemthu`.

**3. Giao diện.**

```
Header: Chạy kiểm thử + nút panel lịch sử góc phải trên
Dòng mô tả ngắn (chạy một run một lúc; kết quả tự cập nhật; đối chiếu số liệu ở các trang nghiệp vụ)
Alert lỗi khởi động/poll (khi BE chưa có endpoint hoặc mất kết nối) ngay dưới mô tả
Phần 1 — Run core: tiêu đề + mô tả + [▶ Chạy run core] (+ dòng "đang chạy… (thời lượng)" khi RUNNING)
  Kết quả: Alert theo trạng thái (đang chạy info / thành công xanh / thất bại đỏ) gồm chip trạng thái,
    dòng kết luận, bắt đầu/kết thúc/thời lượng, cổng đạt hay chưa + exit + file log đầy đủ;
    dưới Alert là đuôi log cuộn (tối đa 300 dòng BE trả)
Phần 2 — Run extension: tiêu đề + mô tả + ô tìm bước + đếm "x/tổng bước" + nút tải lại danh mục (icon làm mới cạnh số đếm, BE tra runtime từ harness nên sửa harness là tự có danh mục mới)
  Bảng cuộn: Bước (N(x)) | Mã bước (khóa registry) | Mô tả | Kết quả lần cuối (chip) | nút ▶ chạy từng bước
  Dưới bảng: chi tiết lần chạy bước vừa chạy nhất (cùng khối kết quả như phần core)
```

Trạng thái: tải danh mục hiện `LinearProgress`; tải lỗi hiện Alert đỏ kèm gợi ý restart JVM BE;
mọi nút chạy khóa khi đang có một run (FE tự khóa theo trạng thái poll, BE cũng chối run thứ hai);
bước đang chạy hiện spinner trong nút và chip “Đang chạy…” trên hàng của bước đó.

**4. Cách thao tác.** Mở trang → danh mục bước tải từ BE. Phần 1: bấm **Chạy run core** → nút khóa,
khối kết quả hiện “Đang chạy…” rồi tự cập nhật mỗi 3 giây tới khi kết thúc (thành công xanh kèm cổng
đạt + thời lượng + đuôi log, hoặc thất bại đỏ kèm lý do cổng/exit/timeout). Phần 2: gõ ô tìm để lọc
bước theo N(x)/khóa/mô tả; bấm nút ▶ ở hàng một bước → chỉ bước đó chạy (BE gọi harness với
`--steps=<khóa>`), chip kết quả trên hàng đổi theo tiến độ, chi tiết log hiện dưới bảng. Đang có một
run thì mọi nút chạy còn lại đều khóa tới khi FE poll thấy run kết thúc.

**5. Nghiệp vụ & quy tắc.**
- FE: chỉ giữ kết quả các lần chạy trong phiên trình duyệt hiện tại (run core mới nhất + kết quả
  lần cuối theo từng bước); tự poll `GET /acc/test-runs/{runId}` mỗi 3 giây khi đang chạy, dừng khi
  trạng thái rời `RUNNING`; không tự suy kết quả — mọi kết luận đọc từ DTO BE (`status`, `gateFound`,
  `exitCode`, `message`, `tail`). Poll lỗi liên tiếp không khóa trang vô hạn (rà soát 2026-12-23 bám
  BE): BE trả 400 “Không tìm thấy runId” (lịch sử run chỉ trong bộ nhớ BE, restart JVM giữa chừng là
  mất) thì FE dừng poll, hiện lý do và mở khóa nút chạy ngay; các lỗi poll khác dừng sau 10 lần liên
  tiếp kèm hướng dẫn tải cứng trang. Danh mục bước tải lại được bằng nút làm mới cạnh số đếm (BE cache
  theo mtime của harness) thay vì phải rời trang.
- BE (`TestRunService`): chạy tiến trình node ở chế độ nền (`node -r ./tmp-run/fs_write_retry.js
  <harness>`, cùng tiền lệ `OdooParallelPrepService`), chỉ một run tại một thời điểm (run thứ hai
  bị chối 400 kèm tên run đang chạy), đọc output đồng thời và ghi file log
  `target/test-runs/<runId>.log` tại gốc repo ERP. Chuẩn đạt sao y orchestrator `all_runs.js`:
  SUCCESS chỉ khi exit 0 + log không rỗng + chuỗi cổng xuất hiện trong output (`ALL MATCH: true`
  cho core, `CHAIN ALL MATCH (every snapshot): true` cho extension); cổng im lặng = FAIL (quy tắc
  90/91 của orchestrator). Timeout: core 120 phút, một bước 60 phút thì dừng tiến trình và báo FAILED.
  `ERP_BASE` của tiến trình con trỏ về đúng cổng BE đang chạy khi môi trường chưa đặt. Lịch sử run
  chỉ sống trong bộ nhớ tiến trình BE (restart JVM là mất danh sách run cũ; file log vẫn còn trên đĩa).
- Danh mục bước extension tra tại runtime từ chính `ext_chain_harness.js` (khóa trong registry
  `steps` theo thứ tự khai báo + nhãn N(x)/mô tả ở docblock, nhãn dự phòng từ mốc `snap('N..')`
  đầu tiên trong thân bước; cache theo thời điểm sửa file) — thêm/bớt bước ở harness là FE tự có
  danh mục mới, không sửa code BE/FE. Khóa bước lạ bị BE chối 400.
- Khác biệt so với `all_runs.js` đã khai: các endpoint này chỉ chạy đúng chân core / đúng bước
  extension được chọn (harness tự prepare nền của bước như khi chạy lẻ bằng dòng lệnh), KHÔNG chạy
  preflight P1..Pn, các auditor A1..A29 hay finalize tài liệu như orchestrator trọn vẹn — kết quả ở
  đây là bằng chứng của riêng lần chạy lẻ đó (artifact lẻ của harness), không phải bằng chứng chu
  kỳ 2-run. Chạy lẻ vẫn tôn trọng kỷ luật artifact của harness (file `ext_chain_<mode>_single_<khóa>_live.json`).

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (ChayKiemThu)
    participant BE as BE TestRunService
    participant Node as Node harness (tmp-run)
    FE->>BE: GET /acc/test-runs/extension-steps
    BE-->>FE: [{id, nLabel, title}] (tra từ ext_chain_harness.js)
    FE->>BE: POST /acc/test-runs/core (hoặc /extensions/steps/{key})
    BE-->>FE: 200 TestRunJobResponse RUNNING + runId
    BE->>Node: spawn node -r fs_write_retry.js <harness> [--steps=key] (nền, ERP_BASE=cổng BE)
    loop poll mỗi 3 giây tới khi kết thúc
        FE->>BE: GET /acc/test-runs/{runId}
        BE-->>FE: status/exit/gate/message/tail mới nhất
    end
    Node-->>BE: stdout đồng thời -> file log + đuôi 300 dòng
    BE-->>BE: chốt SUCCESS/FAILED theo chuẩn cổng all_runs.js
```

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/test-runs/extension-steps` | — | Mảng thô `[{id, nLabel, title}]` (không envelope); nạp bảng bước phần extension |
| `POST /acc/test-runs/core` | Không body | `TestRunJobResponse` thô trạng thái `RUNNING` kèm `runId`; lỗi (bận/thiếu harness) dạng `{success:false,message}` hiện nguyên ở Alert |
| `POST /acc/test-runs/extensions/steps/{stepKey}` | `stepKey` = khóa bước trong registry (vd `quotation_sent`) | Như trên với `kind=EXTENSION_STEP` |
| `GET /acc/test-runs/{runId}` | `runId` từ POST khởi động | `TestRunJobResponse` thô: `status` RUNNING/SUCCESS/FAILED, `durationMs`, `exitCode`, `gateText/gateFound`, `message`, `tail` (≤300 dòng), `logFile`; FE poll 3 giây tới khi rời RUNNING |

**8. Thành phần & file chính.** `src/views/demo/chaykiemthu/ChayKiemThu.tsx`; route
`demo/chaykiemthu/page.tsx`; menu Tài liệu ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá từ
điển `txuChayKiemThu`); nhãn trang/panel trong `userHistory.ts` (`demo/chaykiemthu`); dùng chung
khung trang chuẩn. Phía BE: `TestRunController`, `TestRunService`, DTO `TestRunJobResponse`/
`ExtensionStepResponse`, cấu hình `erp.test-runs.workdir`/`erp.test-runs.node` trong
`application.properties`.

**9. Kiểm chứng nhanh.** BE `TestRunServiceTest` 6/6 xanh (danh mục tra từ harness giả + chạy node
thật: bước đạt cổng, bước exit 1, khóa lạ bị chối, chặn run trùng, core đạt). Đã kiểm chứng live
trên bản BE tạm cổng 18081 (đã tắt): danh mục đủ 62 bước đúng thứ tự (N22/N23 suy đúng nhãn từ
`snap`); bước N41 `quotation_sent` chạy thật qua endpoint SUCCESS ~50 giây (cổng đạt, L1/L2/L3 true,
artifact lẻ được ghi); POST core khởi động RUNNING và POST bước thứ hai bị chối 400 đúng cơ chế
một-run; khóa lạ bị chối 400. FE ESLint sạch file mới/sửa; `tsc` 0 lỗi mới (3 lỗi template cũ);
`/en/demo/chaykiemthu` HTTP 200. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (chạy
một bước nhẹ như N41 → thấy Thành công; chạy lại khi đang chạy phải bị khóa/chối).

**10. Giới hạn & khác biệt Odoo.** Đây là trang vận hành kiểm thử nội bộ (không thuộc nghiệp vụ
Odoo): không có nút hủy run đang chạy (muốn dừng thì dừng tiến trình node/JVM — run sau sẽ tự
prepare lại nền), không lưu lịch sử run qua các lần restart JVM (chỉ còn file log trên đĩa), một
run tại một thời điểm cho toàn hệ thống, và không thay thế orchestrator `all_runs.js` khi cần bằng
chứng chu kỳ trọn vẹn (preflight + audits + finalize tài liệu). Chạy core toàn bộ có thể mất hàng
chục phút như một chân trong all_runs. Danh mục bước phụ thuộc định dạng khai báo trong harness
(`async '<khóa>'(` trong registry `steps` + docblock `N(x) <khóa> ->` hoặc mốc `snap('N..')`) — đổi
định dạng khai báo ở harness thì BE tra danh mục có thể thiếu nhãn (vẫn chạy được theo khóa bước).

---

## Phần C — Phụ lục

### C.1 Ma trận API BE ↔ chức năng FE

| Endpoint BE | Chức năng FE dùng |
|---|---|
| `GET/POST/PUT /api/config/{model}`, `POST …/{id}/archive` | F-01, F-05…F-10 (và dropdown của F-02/F-03/F-04) |
| `GET /api/config/products/{id}/taxes`, `DELETE /api/config/products/{id}` | F-10 (GET taxes dùng ở FE; DELETE mới có phía BE, FE chưa dùng) |
| `GET /hrm/hr/attendances/search` + CRUD attendance | F-02 |
| `GET/POST/PUT/DELETE /hrm/hr/time-offs` (+`/search`,`/approve`,`/refuse`,`/cancel`,`/back-to-approval`), `GET /hrm/hr/time-offs/balances` | F-24 (lưới Tổng quan), F-25 (danh sách/chi tiết Ngày nghỉ) |
| `GET /acc/test-runs/extension-steps`, `POST /acc/test-runs/core`, `POST /acc/test-runs/extensions/steps/{stepKey}`, `GET /acc/test-runs/{runId}` | F-36 (trang Chạy kiểm thử: run core toàn bộ + extension từng bước N(x), poll trạng thái/log) |
| `GET/POST/PUT/DELETE /hrm/hr/time-offs/allocations` (+`/search`,`/approve`,`/refuse` hai bậc loại `both`) | F-26 |
| `GET/POST/PUT /api/config/work-entry-types`, `POST …/{id}/archive`, `GET …/{id}/categories` | F-27 (danh sách/chi tiết Loại thời gian; categories đọc/ghi nhóm lương) |
| `GET/POST/PUT /api/config/employee-types` (không archive — bảng không có `active`) | F-33 (Loại nhân viên; `country_code` suy từ `res_country`, `payrollClosingDate` đúng selection 22–31/1–9 của Odoo 20) |
| `GET/POST/PUT /api/config/jobs`, `POST …/{id}/archive`; `GET /api/config/{job-skills,skills}` (chỉ đọc) | F-34 (Vị trí công việc; `description` mở rộng đợt này, `company_country_code` suy từ công ty, kỹ năng mong đợi chỉ đọc) |
| `GET/POST/PUT /api/config/departments`, `POST …/{id}/archive` | F-35 (Phòng ban; `color`/`note` mở rộng đợt này, BE tính lại `complete_name`/`parent_path`/`master_department_id` toàn cây sau mỗi lần lưu) |
| `GET/POST/PUT /api/config/resource-calendars`, `POST …/{id}/archive`, `GET /api/config/resource-calendar-attendances` (lọc `calendar_id` phía FE), `GET /api/config/companies` | F-28 (Lịch làm việc; companies chỉ đọc vào whitelist đợt này) |
| `GET/POST/PUT /api/config/payroll-structures`, `POST …/{id}/archive`, `GET …/{id}/rules` | F-29 (Cấu trúc lương; relations gồm `ruleIds`/`employeeTypeIds`, hai khóa legacy `workEntryTypeIds`/`inputTypeIds` luôn `[]` — BE bỏ qua tường minh) |
| `GET/POST/PUT /api/config/salary-rules`, `POST …/{id}/archive`, `GET …/{id}/relations` | F-30 (Quy tắc lương; relations gồm `structureIds`/`categoryIds`/`debitTagIds`/`creditTagIds`) |
| `GET/POST/PUT /api/config/salary-rule-categories`, `POST …/{id}/archive`, `GET …/{id}/relations` | F-32 (Nhóm quy tắc lương; relations gồm `optionalOnWorkEntryTypeIds` — endpoint đọc mới đợt này) |
| `GET /api/config/hr-leave-accrual-plans` (chỉ đọc qua danh sách chung) | F-26 (ô chọn kế hoạch tích lũy) |
| `GET /hrm/hr/payslips/search`, `GET /hrm/hr/payslips/{id}`, `POST …/pay` | F-03 |
| `POST /hrm/hr/payslips/{id}/validate`, `POST /hrm/hr/payslips/{id}/draft`, `POST /hrm/hr/payslips/{id}/cancel`, `DELETE /hrm/hr/payslips/{id}` | F-03 (vòng đời: xác nhận/đưa về nháp/huỷ/xoá phiếu kèm bút toán lương và thanh toán liên quan — `PayslipLifecycleService`, cần restart JVM) |
| `POST /hrm/hr/payslips/repair-payment-states` | F-03 (job vận hành P0-1: đồng bộ state đã trả của phiếu từ partial còn sống + backfill liên kết thanh toán đợt cũ — `PayslipPaymentStateSynchronizer`, không có nút FE, gọi tay qua API sau nâng cấp/cleanup) |
| `POST /hrm/hr/payslips/{id}/compute` | F-03 (P1-2: tính lại phiếu draft — sinh lại ngày công/dòng lương/SLR nháp mới, nút calculator ở chi tiết phiếu draft; chỉ draft + SLR nháp chưa đối soát ngoài) |
| `GET/POST/PUT/DELETE /acc/journal-entries` (+`/post`,`/draft`,`/cancel`) | F-04 |
| `GET /acc/journal-entries` (lọc `moveType=out_invoice`/`in_invoice`) + `GET /acc/journal-entries/{id}` | F-22, F-23 (danh sách lọc sẵn một loại; chi tiết dùng lại trang chi tiết Bút toán của F-04) |
| `GET /api/payments/reconcile/open-items` (+`payslipId` chế độ ứng viên phiếu lương, +`invoiceId` chế độ ứng viên INV/BILL từ 2026-12-22), `POST /api/payments/reconcile/lines` | F-16 (cũng dùng bởi nút Đối soát ở F-03/F-04) |
| `PUT /api/invoices/{id}/lines` | F-04/F-22/F-23 (sửa/thêm/xoá dòng sản phẩm hoá đơn nháp ở tab Chi tiết hoá đơn — tính lại thuế/tổng/dòng kỳ hạn; định giá kho COGS-152/pdiff sinh lúc ghi sổ qua `generateValuationLinesOnPost` ở cả `JournalEntryService.post` và `AccountMovePostingService.postInvoice`, xoá khi về nháp, `InvoiceLineEditService`, cần restart JVM) |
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
- Hộp thoại kéo-thả dùng chung `DraggableDialog` (`src/components/erp/DraggableDialog.tsx`): kéo bằng thanh tiêu đề, kẹp khung nhìn, tự về giữa mỗi lần mở; cờ `resizable` (mặc định tắt) thêm 8 núm cạnh/góc kéo giãn (tối thiểu 320×240, kẹp khung nhìn) — hiện dùng cho hộp thoại sửa quy tắc lương F-29 (các hộp thoại chấm công/ngày nghỉ giữ nguyên không kéo giãn).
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
  trang tài liệu Odoo Documentation (header tài liệu riêng không nút In trang/nút Mở ứng dụng ERP từ 2026-12-17, ô tìm kiếm trên header canh phải từ 2026-12-19, khối chung bề ngang 1330px gồm sidebar mục lục 350px + cột nội dung tối đa 980px, liên kết “Mở <chức năng>” trong từng mục hướng dẫn mở tab mới, breadcrumb + previous/next,
  tiêu đề có ¶ permalink, hộp Note, mục Xem thêm); view `src/views/demo/tailieu/TaiLieu.tsx`, nội dung dữ
  liệu `src/views/demo/tailieu/docsData.ts` + khối “Chi tiết kỹ thuật” theo Phần A trong
  `src/views/demo/tailieu/docsTechData.ts` (mục 2 điều hướng/màn hình URL, mục 3 wireframe giao diện, mục 6 sơ đồ
  Mermaid dạng văn bản, mục 7 bảng API, mục 8 thành phần/file chính, mục 9 kiểm chứng nhanh cho từng F-01…F-35,
  trích từ chính tài liệu này) — bản dành cho người dùng cuối: tổng quan hệ thống, bắt đầu nhanh,
  quy ước chung, 7 luồng nghiệp vụ đầu-cuối (A–G gồm chuẩn bị dữ liệu nền nhân sự/tính lương và chuỗi phân bổ → đơn nghỉ → chấm công/phiếu lương) và hướng dẫn thao tác UI từng chức năng F-01…F-35 (mỗi chức năng có mục “Cần chuẩn bị trước”, vòng đời/nút theo trạng thái khi áp dụng, “Làm xong sẽ thấy gì”, “Chức năng này ảnh hưởng tới đâu”, “Ví dụ minh họa” tình huống đi xuyên các chức năng liên quan và “Tình huống thường gặp”) kèm mục phạm vi BE-chưa-có-giao-diện, thuật ngữ, xử lý sự cố, FAQ. Tài liệu này (FE_FUNCTIONAL_SPEC)
  vẫn là đặc tả kỹ thuật chuẩn cho dev/agent.
- BE: `E:\Data\Project\erp\docs\ERP_API_REFERENCE.md` (VI) + `docs\EN\ERP_API_REFERENCE.md` (EN),
  `ERP_FUNCTIONS_AND_API.md`, `CHANGELOG.md`.
- Odoo txu1 (tham chiếu hành vi): đăng nhập RPC qua file trong `E:\Data\Project\erp\tmp-run\`
  (chỉ ghi đường dẫn — xem mục 9 `PROJECT_MEMORY.md`).

### C.4 Ma trận tình huống mua/bán/kho/hoá đơn/thanh toán theo `periodic`/`real_time` + Closing (bổ sung 2026-12-23)

Mục này trả lời ba câu hỏi nghiệp vụ bằng chứng từ số liệu thật của chu kỳ core mixed 2026-12-23 (`core_run_live.json` runAt `2026-12-23T05:08:08Z`, `allMatch=true`): (1) ERP đã đúng hoàn toàn Odoo ở cả hai chế độ chưa; (2) closing thực tế làm gì; (3) mỗi tình huống thay đổi số liệu thế nào trên mạch chứng từ vật lý → chứng từ kế toán.

**C.4.1 Nguyên tắc chung của cả hai hệ (đã đo live Odoo txu3 + mã nguồn 20.0).**
- Chứng từ **vật lý** (phiếu nhập `stock.picking` incoming, phiếu giao outgoing, phiếu trả) là đường duy nhất đổi `stock_quant` (số lượng tồn) và `qty_received`/`qty_delivered` trên dòng đơn. Validate phiếu một phần sinh backorder cho phần còn lại.
- Chứng từ **kế toán** (INV/BILL) không bao giờ đổi quant/stock move khi có Inventory (`stock_account` override `_update_qty_available` thành no-op): tạo/sửa/thêm/xoá dòng hoá đơn chỉ đổi tổng, thuế, công nợ, `qty_invoiced` phía đơn bán (theo delta) và — ở `real_time` — giá trị 152/COGS **lúc ghi sổ**. Phía mua ERP chưa có liên kết dòng bill ↔ dòng PO nên `qty_invoiced` PO chỉ chạy khi tạo bill từ đơn, không chạy khi sửa tay BILL.
- Chế độ định giá nằm ở **danh mục sản phẩm** (`product_category.property_valuation`), resolve: category hiện tại → mặc định công ty (`res.company.inventory_valuation`) → `periodic`. Cost method tương tự (`property_cost_method` → `res.company.cost_method` → `standard`; FIFO/AVCO chạy từ giá trị `stock_move` — Odoo 20 cũng không còn `stock_valuation_layer` (bỏ từ bản 19), ERP replay từ cùng nguồn `stock_move` đã done nên đây không phải điểm thiếu).

**C.4.2 Chuỗi mua (PO → nhập kho → BILL → thanh toán).**

| Bước | `periodic` | `real_time` |
|---|---|---|
| Xác nhận PO | Sinh phiếu nhập chờ; chưa bút toán | Giống periodic |
| Validate phiếu nhập (một phần/toàn bộ) | Quant +, `qty_received` +; **không bút toán** | Giống periodic — Odoo 19.4/20 không sinh STJ ở receipt |
| Tạo BILL từ PO (nháp) | Dòng sản phẩm ghi **chi phí 632** toàn giá chưa thuế | Dòng sản phẩm ghi **Nợ 152** toàn giá hoá đơn ngay ở nháp; chưa có dòng chênh lệch |
| Ghi sổ BILL | Nợ 632 / Nợ 1331 / Có 3311; không 152 | Nợ 152 / Nợ 1331 / Có 3311; nếu bật Anglo-Saxon + có tài khoản pdiff + cost standard thì sinh cặp chênh lệch đưa 152 về giá chuẩn |
| Sửa dòng BILL nháp (thêm/sửa lượng) | Chỉ đổi chứng từ; quant và phiếu nhập đứng yên | Giống periodic, 152 theo giá dòng lúc ghi sổ |
| Thanh toán BILL | Nợ 3311 / Có 111-112 + đối soát → `paid` | Giống periodic |
| Cuối kỳ | Closing đưa phần tồn thật của nhánh periodic vào 152 (xem C.4.5) | 152 đã đúng từ bill/COGS nên closing thường triệt tiêu |

Ví dụ thật (core mixed): Laptop (`periodic`, giá chuẩn 11.000.000): PO 30 × 11.000.000 → nhập 30 (quant 30, chưa bút toán) → BILL 330.000.000 + thuế 10% 33.000.000 ghi **Nợ 632 330.000.000 / Nợ 1331 33.000.000 / Có 3311 363.000.000**, `152` không có dòng nào; thanh toán PBNK1 363.000.000 đối soát trọn → `paid`. Ram (`real_time`, giá chuẩn 3.800.000): PO 50 × 3.800.000 → nhập 50 → BILL 190.000.000 + thuế 19.000.000 ghi **Nợ 152 190.000.000 / Nợ 1331 19.000.000 / Có 3311 209.000.000**. Cả hai nhánh ERP ↔ Odoo khớp từng dòng (`mixedValuationClosing.purchase.*.behavior.ok=true`).

**C.4.3 Chuỗi bán (SO → giao kho → INV → thu tiền).**

| Bước | `periodic` | `real_time` |
|---|---|---|
| Xác nhận SO | Sinh phiếu giao chờ | Giống periodic |
| Validate phiếu giao | Quant −, `qty_delivered` +; thiếu tồn → lỗi, không giao vượt tồn thủ công ở ERP/Odoo cùng đường phiếu này | Giống periodic; không sinh STJ riêng |
| Tạo INV từ SO (nháp) | Chỉ doanh thu/thuế/công nợ; không COGS ở nháp (khép kín 2026-12-23) | Vẫn không COGS ở nháp — COGS chỉ sinh **lúc ghi sổ** |
| Ghi sổ INV | Nợ 1311 / Có 511 + thuế 33311; không 632/152 | Thêm cặp COGS nhúng **Nợ 632 / Có 152**: liên kết đơn có move giao đã định giá → trị move × (lượng hoá đơn/lượng đã giao); thiếu move/không liên kết → đơn giá vốn theo cost method (standard: chuẩn→bình quân→move gần nhất; AVCO: bình quân→move→chuẩn; FIFO: move gần nhất→chuẩn→bình quân) |
| Sửa INV nháp thêm dòng/vượt đã giao | Tổng/công nợ đổi, `qty_invoiced` đơn bán chạy delta, `qty_delivered` + quant đứng yên; không 152/COGS | COGS lúc ghi sổ tính trên lượng hoá đơn (kể cả phần vượt đã giao) theo fallback trên |
| Thu tiền INV | Nợ 111-112 / Có 1311 + đối soát | Giống periodic |
| Đưa INV/BILL về nháp | Gỡ đối soát thanh toán (giữ chứng từ), xoá COGS/pdiff | Giống periodic |

Ví dụ thật (core mixed): bán Laptop 25 × 14.000.000 + Ram 47 × 4.800.000 (SO S00001/S00756, đã giao đủ): INV chưa thuế 575.600.000 + thuế 86.888.000 = **662.488.000**; sau INV số dư 152 còn **62.600.000** = Laptop tồn 5 × 11.000.000 (55.000.000, nhánh periodic chưa vào sổ trước closing) + Ram tồn 2 × 3.800.000 (7.600.000, đã vào 152 qua BILL/COGS real_time). Lương/phụ trong core không đổi kết luận kho.

**C.4.4 Các tình huống lệch lượng và cảnh báo (bổ sung 2026-12-23).**
Cảnh báo của ERP (ngoài Odoo) xuất hiện khi **luỹ kế đã lập hoá đơn > đã giao/đã nhận** hoặc **> số đặt**: dòng cam dưới header INV/BILL (`quantityWarnings` BE tính lúc đọc) và ô “Đã lập hoá đơn” tô cam ở chi tiết đơn bán/mua. Không cảnh báo này không có nghĩa hoá đơn sai — các ca hợp lệ gồm: lập hoá đơn theo đơn đặt trước khi giao (chính sách `order`), đặt cọc (dòng down-payment bị loại khỏi phép so), dịch vụ theo dõi tay, và ca sửa tay vượt đã giao đã đo trên Odoo (giao 2, hoá đơn 3: Odoo cho ghi sổ, COGS real_time tính trên 3). Xử lý vận hành chuẩn: phần vượt thì giao/nhập thêm qua phiếu kho (thiếu tồn đi backorder) — phiếu nhập/giao **thủ công** cho hàng ngoài đơn hiện chưa có ở ERP (phiếu chỉ sinh từ đơn) nên phải sửa đơn/phiếu gốc tương ứng; không để hoá đơn tự cộng/trừ tồn vì sẽ tính trùng với phiếu kho.

**C.4.5 Closing (chốt định giá tồn kho cuối kỳ) — cả hai hệ đều có, làm gì và làm bằng cách nào.**
Closing là bước **kế toán cuối kỳ** (không phải khoá sổ dữ liệu): tại ngày chốt, so **giá trị tồn kho vận hành** (tồn thật tại ngày × giá vốn theo cost method) với **số dư đã ghi sổ** trên tài khoản định giá (152); phần chênh lệch sinh bút toán STJ 2 dòng cho mỗi tài khoản định giá: Nợ 152 / Có tài khoản biến động tồn kho (632) khi tồn thật lớn hơn sổ sách (và ngược dấu khi nhỏ hơn). Nhờ closing, nhánh `periodic` hội tụ đúng bằng `real_time` trên Bảng cân đối/Cân đối thử sau chốt kỳ. Chặn chốt tại ngày trước bút toán chốt đã ghi sổ sau ngày đó (tránh chèn ngược). Dữ liệu thật core mixed: giá trị kho cuối kỳ 62.600.000, sổ sách 152 trước chốt 7.600.000 (chỉ nhánh Ram real_time) → chênh **55.000.000** → bút toán chốt `STJ/2026/12/00001` (ERP) ↔ `STJ/2026/12/0001` (Odoo) cùng 2 dòng Nợ 152 55.000.000 / Có 632 55.000.000 ngày 31/12/2026, `tbAfterClosing` ALL MATCH (152 = 62.600.000, 632 = 457.400.000 cả hai hệ).
- **Trên Odoo:** chạy hàm của công ty `res.company.action_close_stock_valuation(at_date, auto_post)` — từ giao diện Cài đặt/Kế toán (chốt tồn kho) hoặc cron `_cron_post_stock_valuation` (công ty đặt kỳ ngày/tháng, chỉ khi `inventory_valuation != real_time`); sinh `account.move` đánh dấu `inventory_closing=True` ở sổ kho (`account_stock_journal_id`), thường ở nháp rồi ghi sổ (cron thì tự ghi). Thiếu sổ kho/tài khoản định giá mặc định của công ty thì báo lỗi cấu hình.
- **Trên ERP:** gọi `POST /acc/inventory-valuation/closing` với `{asOfDate, companyId?, dryRun:false, reference?}` (đường `StockPickingController` → `InventoryValuationClosingService.generateClosing`): chạy `dryRun:true` trước để xem `accountLines/inventoryValue/accountingValue/balance` từng tài khoản, rồi chạy thật; bút toán sinh ra đã ở trạng thái posted (đánh dấu `inventory_closing`) — khác Odoo ở điểm ERP không có bước nháp-và-ghi-sổ-riêng cho bút toán chốt, và ERP hiện không lọc theo chế độ như cron Odoo: với `real_time` phần chênh thường bằng 0 nên tự triệt tiêu về số học.
- **Đã khớp:** thuật toán nhóm theo tài khoản định giá + 2 dòng/tài khoản + chặn chốt ngược + journal/tài khoản cấu hình fail-closed; số liệu core mixed khớp tuyệt đối cả hai chế độ trước/sau chốt.
- **Đã khớp ở lượt bổ sung 2026-12-23 (theo góp ý người dùng):** fallback variation — tài khoản định giá thiếu `account_stock_variation_id` thì closing dùng tài khoản chi phí mặc định của công ty (`res.company.expense_account_id`), đúng hai dòng fallback của `_get_stock_valuation_account_vals` trong Odoo 20; chỉ khi cả hai đều trống tài khoản mới bị bỏ qua. `InventoryValuationClosingServiceTest` 4/4 (thêm ca `generateClosing_missingVariationFallsBackToCompanyExpenseAccount`).
- **Không phải điểm thiếu — `stock_valuation_layer`:** Odoo **hiện tại (20.0) cũng không có** model/bảng này (đã bị loại từ bản 19; cây `addons/stock_account/models/` chỉ còn `product.py`/`product_value.py`/`stock_move.py`… định giá từ `stock.move.value` qua `_run_fifo/_run_avco/_run_standard`). ERP tính giá trị vận hành trên `stock_move`/`stock_quant` và replay khi closing là cùng cấu trúc với Odoo 20 — không nên ghi là ERP thiếu. (Các bản Odoo ≤18 từng có `stock.valuation.layer` — cây mã nguồn 17.0/18.0 còn file này, 19.0/20.0 đã bỏ.)
- **Chưa khớp hoàn toàn (còn lại — xem `PROJECT_MEMORY.md` mục 13 lượt 2026-12-23):** (1) bút toán location reclassification cho vị trí kho tự khai tài khoản định giá riêng (`stock_location.valuation_account_id`) chưa mô hình hoá — dữ liệu hiện tại không khai báo nên không phát sinh số; (2) resolve tài khoản giá trị chỉ đọc category hiện tại → công ty, chưa đi lên category cha như `_get_category_account` của Odoo 20.

**C.4.6 Bước test tay cho từng tình huống (đối chiếu API trực tiếp, không cần chạy lại harness).**
BE phải là bản có `quantityWarnings` (restart jar/IntelliJ sau đợt này). Chuẩn bị: 1 sản phẩm storable giá chuẩn 10.000.000 thuộc category `periodic`, 1 sản phẩm tương tự thuộc category `real_time`; mỗi ca ghi lại quant + số dư 152/632 qua `GET /acc/trial-balance?dateFrom=...&dateTo=...` trước/sau từng bước.
1. **Mua periodic:** PO 10 → nhập đủ (validate phiếu nhập; quant +10, 152 không đổi) → tạo BILL, ghi sổ (dòng Nợ 632 = 100.000.000, 152 = 0) → thanh toán đủ (`paid`).
2. **Mua real_time:** lặp với sản phẩm real_time — BILL nháp đã thấy Nợ 152 100.000.000; ghi sổ giữ nguyên; quant chỉ đổi ở bước nhập.
3. **Bán periodic:** SO 4 → giao 4 (quant −4) → INV ghi sổ (511/33311/1311, không 632/152) → thu tiền đủ (`paid`).
4. **Bán real_time:** lặp với sản phẩm real_time — INV nháp không COGS; ghi sổ có Nợ 632/Có 152 = 40.000.000.
5. **Vượt lượng:** trên đơn đã giao 2, sửa INV nháp thành 3 → chi tiết INV hiện dòng cam “đã lập hoá đơn 3, mới giao 2 (vượt 1)”, ô “Đã lập hoá đơn” ở đơn bán tô cam; Ghi sổ vẫn qua; quant không đổi; at real_time COGS tính trên 3.
6. **Closing:** với dữ liệu ca 1+3 còn tồn, chạy closing `dryRun:true` xem chênh từng tài khoản → chạy thật → 152 bằng giá trị kho thật, Bảng cân đối khớp trước/sau ở cả ERP lẫn Odoo tham chiếu; chạy lại closing cùng ngày cho kết quả triệt tiêu (không sinh bút toán trùng).

**C.4.7 Ví dụ một mạch đầy đủ hai sản phẩm — số kế toán ở từng bước (core mixed, ERP = Odoo ở mọi mốc).**
Sản phẩm A: **Laptop Dell Precision 7540**, category `periodic`, giá chuẩn 11.000.000. Sản phẩm B: **Ram DDR4 32Gb 3200**, category `real_time`, giá chuẩn 3.800.000. Cả hai cùng dùng tài khoản định giá 152 và tài khoản biến động/chi phí 632 trong dữ liệu mẫu (chênh closing gom theo tài khoản định giá). Số dư dưới đây là số dư Nợ của từng tài khoản tại mốc đó, trích từ các snapshot `tb*` trong `core_run_live.json` của chu kỳ core mixed 2026-12-23 (mọi mốc ERP khớp Odoo, `stepMatched=true`); số âm trong artifact gốc nghĩa là số dư Có — ở đây ghi theo hướng Nợ/Có của phát sinh để đọc dễ.

| # | Bước (chứng từ) | Laptop A — `periodic` | Ram B — `real_time` | Số dư 152 sau bước | Số dư 632 sau bước |
|---|---|---|---|---|---|
| 0 | Nền (vốn đầu kỳ đã có ở 1121) | — | — | 0 | 0 |
| 1 | PO A: 30 × 11.000.000, xác nhận | Sinh phiếu nhập chờ; chưa bút toán | — | 0 | 0 |
| 2 | Nhập kho A đủ 30, validate | Quant 30; `qty_received` 30; **không bút toán** | — | 0 | 0 |
| 3 | BILL A ghi sổ: 330.000.000 + thuế 10% 33.000.000 | **Nợ 632 330.000.000 / Nợ 1331 33.000.000 / Có 3311 363.000.000** | — | 0 | 330.000.000 |
| 4 | Thanh toán BILL A (PBNK1) | Nợ 3311 363.000.000 / Có ngân hàng — BILL `paid` | — | 0 | 330.000.000 |
| 5 | PO B: 50 × 3.800.000, xác nhận + nhập đủ 50, validate | — | Quant 50; không bút toán ở phiếu nhập | 0 | 330.000.000 |
| 6 | BILL B ghi sổ: 190.000.000 + thuế 19.000.000 | — | **Nợ 152 190.000.000 / Nợ 1331 19.000.000 / Có 3311 209.000.000** | 190.000.000 | 330.000.000 |
| 7 | Thanh toán BILL B (PBNK1) | — | Nợ 3311 209.000.000 / Có ngân hàng — BILL `paid` | 190.000.000 | 330.000.000 |
| 8 | SO bán: A 25 × 14.000.000 + B 47 × 4.800.000, xác nhận | Sinh phiếu giao | Sinh phiếu giao | 190.000.000 | 330.000.000 |
| 9 | Giao đủ, validate phiếu giao | Quant A 30→5, `qty_delivered` 25; không bút toán | Quant B 50→3, `qty_delivered` 47; không bút toán | 190.000.000 | 330.000.000 |
| 10 | INV ghi sổ (ERP id 7): doanh thu 575.600.000 + thuế 86.888.000 = 662.488.000 | **Không COGS** (periodic) | **COGS nhúng Nợ 632 178.600.000 / Có 152 178.600.000** (= 47 × giá chuẩn 3.800.000) | 11.400.000 (= 3 × 3.800.000) | 508.600.000 |
| 11 | Thu tiền INV đủ | Nợ ngân hàng 662.488.000 / Có 1311 — INV `paid` | (cùng chứng từ) | 11.400.000 | 508.600.000 |
| 12 | Bán phụ: giao + INV thêm 1 Ram (INV/2026/00002, tổng 5.280.000), thu đủ 2 đợt 2.640.000 | — | Quant B 3→2; COGS thêm Nợ 632/Có 152 3.800.000 | 7.600.000 (= 2 × 3.800.000) | 512.400.000 |
| 13 | **Closing 31/12/2026** (`tbAfterClosing`) | Giá trị kho thật của A còn thiếu trên sổ: 5 × 11.000.000 = 55.000.000 | B đã đúng trên sổ (7.600.000) | **62.600.000** | **457.400.000** |

Ở bước 13, giá trị kho vận hành cuối kỳ = 55.000.000 + 7.600.000 = **62.600.000**; số dư sổ sách 152 trước chốt chỉ có phần B = **7.600.000** → chênh **55.000.000** → bút toán chốt (ERP `STJ/2026/12/00001`, Odoo `STJ/2026/12/0001`, cùng ngày 31/12/2026, cùng 2 dòng): **Nợ 152 55.000.000 / Có 632 55.000.000** (`Closing: Stock Variation Global for company [TXU]`). Sau chốt: 152 = 62.600.000 khớp tồn thật của cả hai sản phẩm; 632 giảm từ 512.400.000 xuống 457.400.000 vì 330.000.000 chi phí mua A ở bước 3 được chuyển thành giá vốn/tồn kho đúng bản chất (phần đã bán ở A trong kỳ này không có COGS periodic riêng — closing chỉ chốt chênh lệch tồn cuối kỳ theo đúng thuật toán Odoo, không phân bổ lại từng lần bán). Bảng cân đối sau chốt (`tbFinal` trùng `tbAfterClosing`) khớp ERP ↔ Odoo trên từng mã. Chạy closing lại cùng ngày: chênh = 0 → không sinh bút toán (trạng thái `balanced` ở tầng tài khoản).
