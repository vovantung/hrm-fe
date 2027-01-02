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

**Cập nhật lần cuối:** 2026-12-31 (trang tài liệu người dùng: bỏ toàn bộ ký hiệu F-xx khỏi nội dung hiển thị trong `docsData.ts` — 52 dòng chứa dạng (F-21)/(F-11 đến F-14)/(qua F-04)/tại F-21… nay chỉ còn tên chức năng hoặc bỏ hẳn ngoặc ký hiệu (đoạn Bút toán thanh toán PCSH/PBNK ở mục Bút toán thành “Sinh từ Chứng từ thanh toán nên…”), cộng các ký hiệu kỹ thuật tương tự trên các dòng còn lại (tên component QuyTacLuongDialog, đường dẫn POST /…, tên tham số invoiceId/payslipId/employeeId/month, từ dryRun) — tổng 67 dòng thay đổi; giữ nguyên trường cấu trúc `code:`/`related:`/`codes:` vì renderer dùng cho điều hướng/tìm kiếm nội bộ chứ không hiện ở thân bài; trước đó tối ưu toàn đoạn ý 2–3 mở đầu F-04 trong `docsData.ts` cho chuẩn/sâu/mạch lạc — ý 2 nay đi theo mạch nguyên nhân (khi số trên báo cáo chưa đúng phải truy vết chứng từ đã ghi sổ gây lệch; sai thuần ở việc lập bút toán thì đưa về nháp sửa tại trang này rồi ghi sổ lại, xoá hẳn phải huỷ trước; sai bắt nguồn từ nghiệp vụ nguồn thì trở về nguồn để hệ thống tính/sinh lại; chứng từ hệ thống sinh có nội dung hạch toán do nguồn quyết định nên tại trang này thường chỉ xem, trừ một số ít thông tin được phép sửa), ý 3 bỏ mệnh đề “do đó chủ yếu là xem” làm thiếu việc tạo/sửa bút toán tay, đổi “mỗi chứng từ gồm ba nhóm” thành “trang chi tiết trình bày ba nhóm” với tab Chi tiết hoá đơn riêng của hoá đơn; trước đó làm rõ cụm “chứng từ hệ thống sinh chỉ sửa hạn chế tại đây” ở ý 2 đoạn mở đầu F-04 trong `docsData.ts` thành “chứng từ do hệ thống tự sinh từ nghiệp vụ nguồn thường chỉ xem tại đây, hoặc chỉ sửa được một số ít thông tin được phép — phần nào sửa được theo từng loại xem ở các mục bên dưới” vì cụm cũ là thuật ngữ nội bộ và không nói rõ hạn chế ở phần nào; trước đó cắt phần lặp ở ý 3 đoạn mở đầu F-04 trong `docsData.ts` cho mạch lạc với ý 2 vừa tối ưu — bỏ ba mệnh đề quyền sửa theo loại (bút toán tay sửa dòng hạch toán trực tiếp khi nháp, hoá đơn/bill nháp sửa dòng hàng hoá trong giới hạn, nội dung hạch toán của chứng từ hệ thống sinh do nguồn quyết định) vì đã nêu ở ý 1/ý 2 và chi tiết ở các mục bên dưới, ý 3 chỉ còn phạm vi thao tác chủ yếu của trang (xem, truy vết chứng từ liên quan, xử lý vòng đời), ba nhóm tab của mỗi chứng từ và trỏ cụ thể xuống mục “Các trường quan trọng, sửa được hay chỉ xem”; trước đó tối ưu đoạn mở đầu F-04 trong `docsData.ts` cho ngắn gọn xúc tích vì đây là mô tả tổng quan — câu xử lý sai số liệu ở ý 2 rút từ bản phân định ba tầng dài thành một nguyên tắc (số liệu sai không sửa trên báo cáo; sai thuần bút toán sửa ngay tại trang này khi nháp, xoá hẳn qua Đã huỷ trước; sai từ nghiệp vụ nguồn thì trở về nguồn sửa rồi tính/sinh lại; chứng từ hệ thống sinh chỉ sửa hạn chế tại đây) kèm trỏ điều kiện sửa cụ thể theo từng loại xuống các mục bên dưới, và bỏ mệnh đề hướng sửa lặp ở ý 3 liền sau (chỉ giữ nguyên tắc nội dung hạch toán do nguồn quyết định); trước đó viết lại câu xử lý số liệu báo cáo chưa đúng ở đoạn mở đầu F-04 trong `docsData.ts` — đoạn cũ mặc định mọi sai lệch đều đưa chứng từ về nháp sửa tại trang Bút toán là chưa chuẩn vì trừ bút toán tay mọi bút toán đều sinh từ nghiệp vụ nguồn; nay phân định rõ: báo cáo không sửa trực tiếp, truy vết chứng từ đã ghi sổ gây lệch rồi phân định sai thuần ở chính bút toán thì sửa ngay tại trang này khi nháp (xoá hẳn qua Đã huỷ), chứng từ hệ thống sinh vẫn sửa được hạn chế tại đây khi nháp (riêng INV/BILL chỉ dòng hàng hoá ở tab Chi tiết hoá đơn, đầu chứng từ và tab Hạng mục chỉ xem; sửa tài khoản/số tiền/ngày trên dòng đã đối soát sẽ gỡ đối soát nên phải đối soát/thanh toán lại sau ghi sổ), còn sai lệch bắt nguồn từ nghiệp vụ nguồn (đơn bán/mua về số lượng/giá/thuế, phiếu lương/chấm công, chứng từ thu/chi tiền, hoàn trả hàng/tiền, chốt định giá tồn kho) thì phải trở về nguồn sửa trước rồi để hệ thống tính/sinh lại chứng từ đúng thay vì chỉ vá số trên bút toán (chỉ che triệu chứng, nguồn lệch vẫn còn) — kèm đồng bộ mệnh đề tương đối tuyệt đối ở ý liền sau trong cùng đoạn mở đầu; trước đó bỏ cụm “kiểm tra cân bằng Nợ = Có” khỏi F-04 trong `docsData.ts` (mục đích, mô tả nút Ghi sổ, trường tab Hạng mục và trang chi tiết) vì hệ thống dùng cơ chế bút toán kép, không thể ghi sổ bút toán không cân bằng Nợ/Có; thêm liên kết bấm được tới hai bài “Hoá đơn bán hàng”/“Hoá đơn mua hàng” ngay sau mệnh đề mô tả INV/BILL ở đoạn mở đầu F-04 trong `docsData.ts` (renderer `TaiLieuNguoiDung.tsx` đọc cú pháp `[nhãn](#anchor)` trong `deepIntro`, đích ở trang lớn khác tự chuyển trang rồi cuộn tới neo); trước đó rút câu trỏ mục ở ý cuối đoạn mở đầu F-04 trong `docsData.ts` thành “Ý nghĩa, cách đọc và điều kiện sửa từng nhóm được nêu cụ thể ở mục “Các trường quan trọng, sửa được hay chỉ xem” của tài liệu này.” — bỏ “phía dưới” và vế trỏ mục “Vòng đời”; trước đó sửa mô tả bút toán tay ở đoạn mở đầu F-04 trong `docsData.ts` từ “chỉ bút toán tay ở sổ Chung được tạo trực tiếp tại đây” thành tạo trực tiếp trên các sổ ngoài bốn loại Ngân hàng, Tiền mặt, Bán hàng và Mua hàng (đồng bộ các câu tương tự trong cùng bài F-04 và ở F-07) vì thực tế bút toán tay cho nhiều loại sổ, chỉ không tạo tay cho bốn loại đó; trước đó thay “bốn báo cáo cuối kỳ” thành “các báo cáo cuối kỳ” ở đoạn mở đầu F-04 trong `docsData.ts` (kèm “căn cứ duy nhất của bốn báo cáo kế toán” → “các báo cáo kế toán” ở mô tả nút Ghi sổ cùng bài) vì sau này có thể xây dựng thêm nhiều báo cáo khác; trước đó bỏ câu “Hai trang Hoá đơn bán/mua không phải hai danh sách riêng mà chỉ là cách lọc sẵn cùng danh sách này theo loại hoá đơn” khó hiểu ở đoạn mở đầu F-04 trong `docsData.ts`, thay bằng đặc điểm thật của INV/BILL — chứa dòng hàng hoá và được trình bày trên trang chi tiết như một hoá đơn mua/bán trọn vẹn (hàng hoá, thuế và tình hình thanh toán ở các tab/khối riêng của hoá đơn) — đồng bộ luôn câu tương tự ở mục “ảnh hưởng tới đâu” của cùng bài; trước đó sắp xếp lại đoạn mở đầu mục Bút toán (F-04) trong `docsData.ts` theo mạch các loại chứng từ trước, điểm chung sau — đoạn mở đầu nay 3 ý: (1) các loại chứng từ và nguồn gốc nghiệp vụ của từng loại (chỉ bút toán tay tạo trực tiếp tại đây; các loại còn lại hệ thống sinh từ bán/mua, hoàn trả, thu/chi tiền, phiếu lương, chốt định giá cuối kỳ; hai trang Hoá đơn là lọc sẵn cùng danh sách), (2) điểm chung nguyên tắc bút toán kép (tổng Nợ = tổng Có) là cơ sở duy nhất của bốn báo cáo cuối kỳ, (3) ba nhóm tab nêu tên rồi trỏ xuống mục chính; trước đó tối ưu mục “Vòng đời” của Bút toán (F-04) trong `docsData.ts` cho ngắn gọn xúc tích — từ 8 mục dài xuống 7 mục ngắn: đường chung Nháp → Đã ghi sổ/Huỷ nêu một lần, INV/BILL gộp một mục đối xứng, mỗi loại chỉ còn 1–2 câu nêu điểm khác khi sửa sai (hoá đơn đưa về nháp gỡ đối soát và gắn lại tiền cũ qua khối dư/nút Thanh toán, ghi sổ lại không tự về đã thanh toán; chứng từ hoàn đã huỷ không về nháp được; SLR nên sửa qua phiếu; STJ không sửa tay), bỏ các giải thích dài đã có ở nơi khác trong bài; trước đó rút gọn đoạn mở đầu F-04 xuống 4 ý ngắn (điểm chung bút toán kép là nền tảng báo cáo; các loại đến từ nghiệp vụ nào; ba nhóm tab chỉ nêu tên) và chuyển phần đọc từng tab xuống mục trường chính — xem C.3; trước đó bỏ đề mục h3 “Giới thiệu chức năng” ở đầu mọi bài chức năng gồm Bút toán và các mục tương tự — giữ nguyên đoạn mô tả purpose + deepIntro đọc liền ngay dưới tiêu đề chức năng, neo vô hình `…-gioi-thieu-chuc-nang` bọc đoạn này chỉ để mục con cùng tên ở panel phải bấm vào cuộn đúng đầu đoạn mô tả và scrollspy nổi bật theo vị trí cuộn; trước đó mục “Vòng đời” của Bút toán (F-04) nay là mục h3 ngang hàng các mục khác (permalink + panel phải), diễn giải riêng theo từng loại chứng từ — bút toán tay, bút toán thanh toán PCSH/PBNK, INV/BILL, chứng từ hoàn RINV/RBILL, bút toán lương SLR, bút toán chốt tồn STJ — qua trường `lifecycleDetails` mới (đủ 16 chức năng có vòng đời); đoạn mở đầu thành h3 “Giới thiệu chức năng” cộng `deepIntro` sâu đủ 35 chức năng (vị trí hệ thống, đầu vào/đầu ra, ảnh hưởng liên chức năng, ranh giới/bất biến) và bổ `impacts` cho 13 chức năng thiếu nay đủ 35/35; thêm h3 “Các trang chi tiết và trang con liên quan” qua trường `detailPages` mới đủ 35/35, rà theo route/view thật (chi tiết/tạo mới dùng chung view, hộp thoại ngày F-02/F-24, hộp thoại sửa quy tắc `QuyTacLuongDialog` ở F-29, lối vào invoiceId/payslipId ở F-21, chế độ ứng viên F-16, drill-down/Print F-11…F-14…) — xem C.3; trước đó trang tài liệu kỹ thuật: bỏ mục “Nút bấm theo trạng thái” khỏi mọi bài mô tả trang nghiệp vụ — gỡ khối bảng nút trong `TaiLieuKyThuat.tsx` + mục con ở panel phải + từ khoá tìm kiếm `actions`, xoá 35 khối dữ liệu `actions` và trường `actions` trong kiểu `DocFunction` của `docsData.ts` bản kỹ thuật; trang tài liệu người dùng giữ nguyên mục này với bảng `# / Icon / Nút bấm và tác dụng`; trước đó trang tài liệu người dùng: bỏ mục “Chi tiết kỹ thuật” khỏi mọi bài mô tả trang nghiệp vụ — gỡ `renderTechSection` + sơ đồ xử lý Mermaid + mục con ở panel phải + từ khoá tìm kiếm khối kỹ thuật trong `TaiLieuNguoiDung.tsx`, xoá bản sao `docsTechData.ts` mồ côi của thư mục user-documentation; trang tài liệu kỹ thuật `/technical-documentation` giữ nguyên không đổi (bản sao dữ liệu riêng); trước đó áp cách trình bày bảng “Nút bấm theo trạng thái” của Bút toán (# cố định 44px canh giữa / Icon cố định 56px canh giữa hiện nút thật / Nút bấm và tác dụng, phân cách đứt mịn 1px giữa các cột) cho mọi trang nghiệp vụ khác — 34 trang viết lại theo từng nút tương đương với icon thật đã tra trong code từng trang nghiệp vụ (bỏ nút thông dụng dùng chung như ô lọc/phân trang/tab/chọn cột/bấm dòng/panel lịch sử, nút tương đương chỉ mô tả một lần, nút chữ hộp thoại gộp vào icon tương đương); riêng Bút toán giữ nguyên 9 dòng sau các lượt trước; trước đó mục Bút toán: cột Icon canh giữa, và bỏ 3 nút thông dụng ở các vị trí 3/4/7 cũ (Chọn cột hiển thị, bấm dòng để mở, panel lịch sử — sẽ nêu ở mô tả chung khác) khỏi bảng “Nút bấm theo trạng thái”, bảng 12 dòng xuống 9 dòng; trước đó cột “Hình dạng nút” đổi tên thành “Icon” và thu hẹp vừa nút icon 32px — cột `#` cố định 44px canh giữa vừa số 1–99, cột Icon cố định 56px, cột “Nút bấm và tác dụng” giãn phần còn lại — cộng thêm đường phân cách đứt mịn 1px dashed màu divider giữa các cột; trước đó bỏ các nút thông thường ô lọc/phân trang/tab ở vị trí 3/7/18 cũ, chuyển các nút chữ hộp thoại/Thêm dòng về icon chuẩn của nút tương đương và chỉ mô tả một lần cho mỗi nút tương đương ở các trang — bảng “Nút bấm theo trạng thái” 24 dòng gộp xuống 12 dòng; xem `PROJECT_MEMORY.md` mục 13 lượt mới nhất; trước đó bảng “Nút bấm theo trạng thái” bỏ cột “Trang / trạng thái”, thêm cột “#” đánh số thứ tự, cột “Hình dạng nút” chuyển lên vị trí thứ 2 sau cột # và hiện chính nút như trên trang nghiệp vụ thay mô tả bằng lời; xem `PROJECT_MEMORY.md` mục 13 lượt mới nhất; trước đó sơ đồ luồng mua/bán trên trang tài liệu: bước 3A của cả hai luồng nay nêu đủ cả hai chiều phiếu kho — phía mua có phiếu nhập kho và phiếu giao trả nhà cung cấp, phía bán có phiếu giao kho và phiếu nhập trả từ khách hàng, sinh lại đúng chiều khi sửa lượng trên đơn rồi xác nhận lại theo chênh giữa số đặt mới với lượng đã giao/đã nhận thật như mô tả ở bước 2 (thiếu → phiếu chiều thường bổ sung, xuống dưới đã giao/đã nhận → phiếu trả nháp chiều ngược) — đồng bộ ở Tổng quan, sơ đồ chi tiết Luồng A/B và câu ý nghĩa phiếu ở bước 3 hai luồng; các viên mô tả phụ trong mỗi bước và badge số đổi từ khung oval bo tròn (999px) sang khung chữ nhật bo góc 4px ở cả hai renderer sơ đồ (`BranchFlowDiagram` + `BusinessDiagram`); xem `PROJECT_MEMORY.md` mục 13 lượt mới nhất; trước đó thêm bước ý nghĩa phiếu kho 3A.2 “Xác nhận phiếu — hàng vào/ra kho” (chứng từ ghi nhận hàng thực giao/nhập — xác nhận phiếu thì tồn kho và số đã giao/đã nhận đổi theo số thực; quản lý kho vật lý, không ghi doanh thu/chi phí/phải trả) ngay sau 3A.1 trước chấm cuối trục kho ở Tổng quan + Luồng A/B, và bỏ lối dẫn “ghi sổ chưa đối soát → màn Đối soát” — nút Thanh toán trên hoá đơn/phiếu lương đã tạo chứng từ, phân bổ và đối soát ngay trong cùng giao dịch (Đăng ký và ghi sổ một bước); khoản bị gỡ đối soát khi đưa hoá đơn/phiếu về nháp gắn lại tại khối “Dư có/Dư nợ chưa phân bổ” bằng nút Thêm là đủ, màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác (không khuyến khích dùng thay, phải kiểm tra chính xác khoản định gắn) — đồng bộ ở nhánh nút thu/trả tiền, bước 6 Luồng A/B, Luồng H, FAQ/thuật ngữ và các mục F-04/F-21 liên quan; xem `PROJECT_MEMORY.md` mục 13 lượt mới nhất; trước đó sơ đồ luồng mua/bán ở mục Tổng quan + chi tiết Luồng A/B trên trang tài liệu: phiếu nhập/giao (trục vật lý, nhãn 3A) kết thúc ở tồn kho bằng chấm cuối trục đậm, thu/trả tiền (4) chỉ đi từ hoá đơn đã ghi sổ (3B) — thêm `continueTrack: 1` cho sơ đồ Luồng A/B vốn thiếu khai báo này nên đang hội tụ cả trục kho vào nút thanh toán, đánh số nút theo giai đoạn/trục (`3A ∥ 3B`) thay số tuần tự xuyên trục gây hiểu nhầm kho→hoá đơn→trả tiền, tiêu đề Luồng A/B đổi sang dùng ∥, bản mobile xếp dọc chuyển connector rẽ nhánh bằng CSS theo breakpoint; xem `PROJECT_MEMORY.md` mục 13 lượt mới nhất; trước đó giảm độ cao thanh head bar trên hai trang tài liệu thêm 16px ở chế độ di động xs <600px — hàng header 64px → 48px ở xs trong `TaiLieu.tsx` + `TaiLieuKienTruc.tsx`, tổng header xs 107.5px → 91.5px, các mốc top của hàng menu ngang/scrollMarginTop/scrollspy ở xs giảm theo 16px, từ sm giữ nguyên 64px; trước đó giảm chiều cao hàng menu ngang trên hai trang tài liệu thêm 10px — nền 62px → 52px, nút chip 38px → 34px ở `TaiLieu.tsx` + `TaiLieuKienTruc.tsx` (hàng chip thay panel dọc dưới lg, không phải header 64px; các mốc top sticky và scrollMargin suy ra từ header giữ nguyên); trước đó nữa bỏ bóng đổ của root menu đang active ở menu dọc để submenu đầu tiên tách khỏi root như các hàng khác — đo CDP gap hình học đều 3px, bóng primary-sm lan ~8px lấp gap; khoảng cách icon–chữ logo thành 5px ở cả menu dọc/ngang qua biến thể `showIcon` dùng chung trong `Logo.tsx`, xem A.3; trước đó giảm nền các root menu đang active ở menu dọc khoảng 30% — gradient primary 0.7–1.0 → 0.49–0.70 ở `menuItemStyles.ts` dọc, lá active giữ nguyên nền trơn /0.855, xem A.3; trước đó nữa bỏ hẳn dải bóng che đầu menu dọc — video 2026-12-29 xác định nguyên nhân là dải bóng theo `scrollTop` chứ không phải hiệu ứng chữ logo; hoán đổi màu nền active toàn menu dọc và logo đầu menu dọc cách lề trái 12px bằng paddingInline của menu gốc; menu ngang chỉ submenu lồng nhau bỏ nền tĩnh giữ nền khi rê chuột, màu nền/active của root menu giữ nguyên, xem A.3; trước đó 2026-12-28 làm sâu trang “Tổng quan hệ thống” trong `/demo/tailieu` từ rà soát toàn bộ menu thật ở cả menu dọc/ngang, `docsData.ts` (MODULE_GROUPS/SYSTEM_MAP/các luồng/phạm vi) và code guard/lịch sử: thêm mục từng phân hệ Kế toán/Nhân sự/Bảng lương/Kho/Mua–Bán/Tài liệu–kiểm thử với đầu vào–đầu ra–liên kết chứng từ, mục cách hệ thống tính số và giữ nhất quán (thuế/tổng, lưới hoá đơn gia đình, tồn kho/giữ chỗ, công nợ/đối soát/residual, định giá periodic/real_time/closing, ngày công/lương), vòng đời và sửa sai theo họ chứng từ, phạm vi chưa có trên giao diện, ai dùng/quyền truy cập/ngôn ngữ, chuẩn bị nền theo phân hệ; các luồng A–L nay hiện thêm dòng tóm tắt ngay trong Tổng quan; sửa ghi chú “Bảng lương thuộc menu Nhân sự” thành menu gốc Bảng lương đúng code thật và đồng bộ cột Menu gốc ở bảng A.3 + mục 2/8 các chương F-02/F-03/F-24…F-30/F-32 của tài liệu này theo code (trước đây còn ghi Nhân sự); bỏ trang tài liệu cũ một trang dài, chuyển bản tài liệu mới nhiều trang lớn thành trang chính thức tại `/demo/tailieu` — xoá route/thư mục/view `tailieumoi`, mục menu “Tài liệu mới”, khoá `txuTaiLieuMoi` cả bốn file từ điển về 156 khoá chẵn và nhãn tab `demo/tailieumoi`, component đổi tên `TaiLieuMoi` → `TaiLieu`; xem C.3; ghi **nguyên tắc làm việc đa ngôn ngữ cho agent/dev** thành mục riêng trong C.2 (bốn locale, ba tầng chuỗi, phạm vi chỉ dịch text FE tự sinh và các ngữ cảnh thay được phép, cách đặt hook `useUiText`, quy tắc đặt/tái sử dụng khoá, checklist trang mới, phần còn tiếng Việt và cách thêm ngôn ngữ) + thêm mục kiểm tra đa ngôn ngữ vào checklist A.4; lượt hai đa ngôn ngữ: xử lý toàn bộ nút còn lại, nút cùng nhãn dùng chung một khoá và nhan đề/thông báo cố định trên 59 trang nghiệp vụ — module mới `src/utils/uiTextPages.ts` (658 khoá đủ en/vi/fr/ar: nhãn cột trùng lặp như Trạng thái/Tài khoản/Nợ–Có/Tổng tiền…, nút theo trang như Đưa về nháp/Ghi sổ/Thanh toán phiếu lương…, tab, nhan đề mục, tooltip, placeholder tìm kiếm và thông báo ngắn gồm các họ lặp theo trang Lưu/Xoá…thất bại, Hiển thị…đã lưu trữ, Xóa (lưu trữ)…, Không tải được…), hook `useUiText` gộp thêm `pageText` nên trang đọc một biến `t` cho cả chuỗi dùng chung lẫn chuỗi trang; nhãn các đoạn wordmark trạng thái (báo giá/bút toán/chứng từ thanh toán/đơn mua/chấm công/phiếu kho) chuyển vào trong component bằng `t.*` thay hằng số module; dữ liệu DB/BE không dịch, các map nhãn trong `types.ts` và đoạn chữ ghép dài vẫn tiếng Việt (lượt sau); lượt đầu xử lý đa ngôn ngữ en/vi/fr/ar cho các thành phần chính: thêm locale `vi` end-to-end (configs/i18n, file từ điển mới `vi.json` đủ 156 khoá navigation, bộ nạp `getDictionary`, nút chọn ngôn ngữ thêm Vietnamese và bật lại Arabic — defaultLocale giữ nguyên `en`); dịch đủ 55 khoá menu ERP `txu*` sang en/fr/ar (trước đây để tiếng Việt ở cả ba file); thêm module chuỗi cố định dùng chung `src/utils/uiText.ts` + hook `useUiText`/`useUiLocale` và áp vào các component chính — bộ chọn cột hiển thị (ColumnVisibilityPicker), thanh phân trang server (ServerPagination gồm định dạng số theo locale), panel lịch sử dùng chung + panel Sản phẩm (UserHistoryPanel/ProductHistoryPanel gồm thời gian sự kiện theo locale) và nút đóng hộp thoại kéo-thả (DraggableDialog); các trang nghiệp vụ vẫn còn text tiếng Việt cứng ở thân trang (nhãn ô nhập/cột bảng/nút riêng theo trang) — chuyển đổi theo từng trang ở các lượt sau, dữ liệu từ DB không dịch; icon thông báo Alert nhỏ đi 6px — khối `MuiAlert-icon` 30px → 24px cả hai chiều tại theme dùng chung — và chữ Alert biến thể standard/outlined dùng màu severity đậm nhất của theme (token `dark` ở nền sáng, `main` ở nền tối qua CSS var theo severity) thay màu vars Alert mặc định của MUI, đậm về màu chứ không đổi độ đậm/mỏng nét chữ; biến thể filled giữ nguyên chữ trắng tương phản; thu gọn mọi thông báo Alert toàn ứng dụng tại theme dùng chung `src/@core/theme/overrides/alert.tsx`: đệm dọc giảm 4px mỗi phía (`spacing(3,4)` → `spacing(2.5,4)`) nên mọi Alert info/warning/error/success thấp hơn đúng 8px, bề ngang `fit-content` vừa icon+text+nút đóng (`maxWidth: '100%'`) thay vì rộng 100% khung chứa; gỡ các đặt cứng `width: '100%'` còn sót ở 18 Alert trong Snackbar của trang template admin/user (giữ nguyên trần `maxWidth: 600px` nơi có); sửa định dạng bảng tab “Quy tắc lương” ở chi tiết Cấu trúc lương (F-29) về đúng định dạng trang Quy tắc lương (QuyTacLuongList): thêm cột STT đầu bảng (khoá chọn cột, cột Tên quy tắc lương chuyển thành ẩn/hiện được), font ô system-sans 0.85rem màu đậm nhất (đen sáng/trắng tối), bỏ khung viền ngoài + stickyHeader của bảng, nút gỡ cao đúng 21px với Tooltip/popover chọn cột dùng chuẩn font bảng, hàng trống py đúng chuẩn danh sách — giữ nguyên tập cột nghiệp vụ của tab (Mã/Nhóm/Trình tự/Đối tác/Tài khoản Nợ-Có/Tag Nợ-Có) và mọi hành vi gắn/gỡ/sửa; đổi tên menu gốc “Báo cáo kế toán” thành **“Báo cáo”** và chuyển bốn trang báo cáo F-11…F-14 vào làm **nhóm con thứ tư trong Kế toán** (sau Nghiệp vụ/Hoá đơn/Cấu hình kế toán) ở cả menu dọc, menu ngang và dữ liệu menu — khoá từ điển `txuBaoCaoKeToan` giữ nguyên key, giá trị đổi thành “Báo cáo” ở cả ba file từ điển; URL `/demo/*` không đổi; cập nhật đường dẫn menu trong A.3/B.11–B.14 của tài liệu này và trang tài liệu người dùng (`menuPath` F-11…F-14 thành Kế toán → Báo cáo → …, nhóm mục lục “Kế toán — Báo cáo”); mở rộng sâu trang tài liệu người dùng `/demo/tailieu` về cơ chế thanh toán lương/hoá đơn — `docsData.ts`: F-21 thêm bước trả một phần nhiều lần cho phiếu + ba quy tắc gốc (còn nợ/residual suy từ đối soát còn sống, Đã ghi sổ ≠ Đã đối soát với cột Đối soát bốn nhãn gồm Đối soát một phần, thanh toán thừa hai tình huống form-chặn vs khối-dư-áp-min) + ví dụ gộp/trả dần/trả thừa chảy kỳ sau; F-03 thêm bước trả từng phần + gắn tiền cũ tại khối dư (đã gỡ nút Đối soát header), quy tắc đọc ba lớp trạng thái và nhiều dòng 334* trong một phiếu; F-22/F-23 thêm quy tắc nhiều-nhiều + tiền thừa chảy tiếp và ví dụ gộp bằng số; F-16 thêm quy tắc chọn đường khối Thêm trên trang đích vs màn Đối soát tay; Luồng C thêm bước 6 ba cách đưa tiền vào phiếu + sơ đồ từng phần/dùng tiền cũ; Luồng H thêm bước 7 vì sao hoá đơn nhiều-nhiều còn phiếu lương một-nhiều kèm ý nghĩa từng chiều; thuật ngữ mở rộng Còn nợ/Đối soát/Đã gỡ đối soát và thêm Phần dư chưa phân bổ/Thanh toán gộp/Bút toán lương SLR/Đối soát một phần; FAQ thêm ba câu (vì sao khác nhau, trả thừa xử lý sao, Đã duyệt+Trả một phần không phải lỗi) — không đổi code nghiệp vụ; bổ sung **ma trận thanh toán phiếu lương ↔ hoá đơn** ở B.3 mục 5 + B.20 mục 5/9/10 — nhiều payment trả một phiếu lương là chuẩn Odoo đo live txu3 2026-12-27 (SLR tạm 3.000.000 trả 1.000.000 + 2.000.000 đóng trọn, trả thừa bị chặn; wizard trên hai SLR cùng nhân viên vẫn tách hai payment và không gọi được từ `hr.payslip`) nên hướng ERP hiện hành đã chuẩn; khác hoá đơn ở chỗ một payment chưa gộp nhiều phiếu lương trong một lần tạo (đợt trả hàng loạt tách chứng từ theo từng dòng phải trả 334*, payment thừa chảy sang phiếu sau cùng nhân viên qua khối dư) trong khi hoá đơn gộp được nhiều hoá đơn bằng `allocations` và cũng trả được từng phần nhiều lần — kèm lý do gốc: đối tác hoá đơn là pháp nhân thường trả bằng một lệnh tiền gộp còn lương là tiền cho thể nhân vào tài khoản riêng theo từng kỳ/phiếu, và SLR có nhiều dòng Có 334* với đích khác nhau thay vì một dòng kỳ hạn như hoá đơn; sửa (b)/(c) mục 10 B.3 theo khối “Dư có chưa phân bổ” từ 2026-12-27; rà soát đồng bộ trang tài liệu trong ứng dụng (`docsData.ts` F-03/F-21/F-22/F-23, Luồng H, FAQ: bỏ nút Đối soát ở header phiếu đã gỡ, sửa mô tả khối dư hoá đơn theo widget Odoo, gỡ “phân bổ một chứng từ cho nhiều hoá đơn” khỏi danh sách chưa làm; `docsTechData.ts` F-03 thêm hai endpoint payslip-payments/payslip-payment); menu “Bảng lương” nay hiện icon `tabler-cash-banknote` — icon cũ khai ở cả ba định nghĩa menu là `tabler-cash-bank`, không có glyph trong font icon sinh tự động nên trống; sửa luôn các chỗ cùng class hỏng ở mục Chứng từ thanh toán và trang tài liệu, xem `PROJECT_MEMORY.md` mục 13 lượt mới nhất; trang chi tiết có tab nay chỉ cuộn thân tab, hàng tab đứng yên: `OdooTabs` dùng chung tự cuộn vùng nội dung (`flex:1, minHeight:0, overflow` ở thân tab, hàng tab `flexShrink:0`) và 13 view chi tiết có tab đổi wrapper chứa tab từ vùng cuộn chung sang flex-column `overflow:'hidden'` — áp dụng từ trang hoá đơn/Bút toán ra mọi trang tương tự (Chứng từ thanh toán, Báo giá, Yêu cầu báo giá, Phiếu kho, Phiếu lương, Nhân viên, Sản phẩm, Danh mục, Loại thời gian, Lịch làm việc, Cấu trúc lương, Quy tắc lương); trang không tab giữ nguyên form cuộn trong khung. Layout chính theo theme cha: khung lớn quanh các trang có panel lịch sử (`HistoryPanelSplit` + 3 wrapper riêng ở Sản phẩm) trước đây đặt cứng dạng bordered (viền divider + bóc bóng Card trong ở mọi skin) — nay khung ngoài theo `[data-skin]` của theme cha qua `globals.css` (default: bóng `customShadows-md` như Card mặc định, không viền; bordered: viền divider, không bóng), phần ép skin về `themeConfig` ở lượt trước đã hoàn lại vì nguyên nhân thật nằm ở khung panel (đính chính 2026-12-27 cùng ngày; CDP đo thật: theme cha default → wrapper có bóng Card, viền 0px); xem A.3 + `PROJECT_MEMORY.md` mục 13 lượt đính chính đầu mục; ba payment PBNK1/2026/00007, /00008, /00012 hết bị hiện “Chưa đối soát” + chặn xoá oan: hoá đơn đã đăng ký của chúng đã bị xoá thành liên kết mồ côi trong bảng `account_move__account_payment` mà tập thực thể `payment.invoices` không thấy — BE nay đếm liên kết trực tiếp từ bảng ở cờ đã-gỡ-đối-soát/xoá-được nên cả ba về đúng nhóm “Đã gỡ đối soát” + xoá được như các payment anh em; payment tạm ứng thật sự không liên kết dòng nào (hiện không có trong DB) vẫn không xoá trực tiếp được có chủ đích, xem B.20 mục 5/9/10; cột Đối soát trên trang Chứng từ thanh toán thêm nhãn “Đối soát một phần” theo `is_reconciled` của Odoo đo live txu3 — state payment ở Odoo luôn `paid` khi còn residual dòng đối ứng, “đã đối soát” chỉ đúng khi residual = 0; BE trả thêm `amountResidual` suy trên dòng công nợ đối ứng và chi tiết payment hiện dòng thông tin phần dư còn áp tiếp được; ca thật PBNK1/2026/00016 đối soát 58.300.000/63.700.000 còn dư 5.400.000 nay hiện “Đối soát một phần” cam thay vì “Đã đối soát”, xem B.20 mục 3/5/7/9/10; khối dư chưa phân bổ ngay dưới khối tổng cộng ở tab Chi tiết hoá đơn thay nút Đối soát ở header hoá đơn nay bám widget outstanding credits/debits của Odoo đo live txu3 — liệt kê MỌI payment đã ghi sổ cùng tài khoản dòng kỳ hạn + cùng họ commercial partner, trái dấu, còn residual suy (không cần liên kết với hoá đơn này; thanh toán thừa hiện đủ số dư và bấm Thêm áp min(nợ hoá đơn, dư thanh toán); payment đã partial với chính hoá đơn hiện phần còn lại; thứ tự ngày dòng giảm dần; tiêu đề BILL là “Dư nợ chưa phân bổ”) thay cơ chế cũ cùng ngày chỉ payment đã liên kết ≤ còn nợ — lệch Odoo còn lại có chủ đích: chỉ liệt kê chứng từ thanh toán (widget Odoo gồm cả bút toán tay/dòng chứng từ hoàn) và chỉ ở hoá đơn đã ghi sổ (Odoo còn hiện ở hoá đơn nháp), xem B.4 mục 3/5/7/9/10; hoá đơn đóng trọn bằng khối này thì thông báo kết quả vẫn hiện, xem B.4 mục 3/5/7/9; cột Nợ/Có của bảng “Hạng mục đối soát” nay theo phạm vi hiển thị — mỗi thanh toán hiện đúng số đã đối soát riêng với chứng từ đang xem thay vì tổng gross của dòng: INV/2026/00007 thấy dòng `PBNK1/2026/00016` Có 5.400.000 và chính nó Nợ 5.400.000 đã đối soát, xem từ bút toán thanh toán gộp thấy từng hoá đơn đúng phần phân bổ 58.300.000/5.400.000; nhóm đã đối soát trọn vẹn không đổi, tổng Nợ luôn bằng tổng Có trong phạm vi — xem B.4 mục 5/9; sửa phạm vi bảng “Hạng mục đối soát” trên hoá đơn trả một phần trong payment gộp — INV/2026/00007 trả 5.400.000 trong `PBNK1/2026/00016` trước đây hiện cả dòng INV/2026/00005 58.300.000 do bao đóng lan qua dòng công nợ tổng của payment và `relatedPayments` cộng 63.700.000 thay vì 5.400.000; nay bao đóng không lan qua dòng thuộc sở hữu của chứng từ thanh toán nên từ hoá đơn chỉ hiện chính hoá đơn + mọi thanh toán đã trả cho nó, xem từ bút toán thanh toán gộp vẫn đủ mọi hoá đơn đã trả và ca ERP 11/SLR giữ nguyên — xem B.4 mục 5/9; đóng nốt ca lệch vị trí phân bổ payment 32 `PBNK1/2026/00016` — 10.400.000 định trả một phần cho INV/2026/00007 lại vào INV/2026/00006: FE cố định hàng phân bổ theo thứ tự menu ô chọn hoá đơn + tên hoá đơn ngay trên nhãn ô nhập thay thứ tự tick (tái hiện trình duyệt tự động cho thấy payload luôn đúng theo hàng đã sửa, hàng theo tick [INV/00006, INV/00005, INV/00007] với hai hoá đơn giống hệt ngoài số khiến người dùng gõ nhầm hàng đầu), BE chặn đường đối soát không kèm số tiền (`POST /{paymentId}/reconcile/{invoiceId}`) trên chứng từ gộp và đường đăng ký một hoá đơn cũng áp đúng số tiền chỉ định; payment 32 sai đã gỡ đối soát + xoá, ba hoá đơn khôi phục đủ `not_paid`, smoke cổng tạm PASS — xem B.20 mục 3/4/5/9; sửa lỗi phân bổ chứng từ thanh toán gộp — đăng ký gộp nay đối soát đúng số tiền phân bổ từng hoá đơn qua overload có số tiền chỉ định của `ReconciliationService.reconcile`, thay vòng lặp min tuần tự khiến hoá đơn phân bổ một phần xử lý trước nuốt tiền của hoá đơn sau; ca thật INV/2026/00005 + INV/2026/00007 trả 10.400.000 trên còn nợ 15.400.000 thành trả đủ và dội 5.000.000 sang hoá đơn kia, chứng từ sai `PBNK1/2026/00016`/payment 31 cần gỡ đối soát qua bút toán thanh toán rồi xoá tạo lại sau restart BE — xem B.20 mục 5/9; bổ sung chương **B.36 F-37 — Chuyển kho nội bộ** đầy đủ theo A.1 + mục A.3/C.1 tương ứng, đối chiếu code FE `phieukho/` và BE `StockPickingService.createInternalTransfer`/`validateInternalTransfer`: ý nghĩa đổi vị trí trong kho (không đối tác/đơn/hoá đơn), tạo phiếu giữ chỗ ngay tại kho nguồn, validate trừ nguồn/cộng đích tại đúng vị trí kho mà không sinh bút toán định giá, không nút Trả hàng (đảo chiều bằng phiếu ngược), tranh giữ chỗ với phiếu giao, putaway khi nhập vs chuyển tay sau nhập, phân loại lại theo kho ở closing; đồng bộ trang tài liệu người dùng thêm **Luồng L** (các chỗ đã trỏ tới Luồng L trước đây chưa có mục) + khối kỹ thuật `F-37` trong `docsTechData.ts`; đính chính hai câu cũ: phiếu chuyển nội bộ ở tab Chứng từ liên quan của đơn nay mở đúng trang `/demo/internal-transfers` (không còn “chưa có trang”), và `POST /acc/stock-pickings/reserve-open` **có** dùng từ FE (nút Kiểm tra giữ chỗ tất cả ở danh sách Giao hàng/Chuyển kho nội bộ) — xem B.36, B.17 mục 5, B.19 mục 7, C.1; tạo kho nội bộ thứ hai `WH / Stock / N12 Putaway Bin` trong ERP khớp Odoo txu3 + smoke chuyển kho nội bộ PASS — trước đây ERP chỉ có một kho nội bộ nên trang Chuyển kho nội bộ chưa dùng được trên dữ liệu thật; phía Odoo còn thiếu Operation Type internal đang hoạt động do người dùng tạo/kích hoạt — xem B.18 mục 10; rà soát trang tài liệu người dùng Luồng K + C.4.9: bổ sung mục cập nhật đơn sau đưa về báo giá (thêm/tăng/giảm/xoá dòng), ưu điểm phép tính lại phiếu nhập/xuất, giữ chỗ bằng ví dụ tranh tồn Dell 5 thật (giữ 3 + 2/5), và hai đường khép lệch với gia đình hoá đơn sau xác nhận lại (chứng từ ròng bổ sung trên hoá đơn cũ, hoặc huỷ/xoá hoá đơn cũ lập gia đình mới) kèm ví dụ số; gom các đoạn trùng lặp về xoá dòng/sửa lượng thành một chỗ ở Luồng K mục Cập nhật đơn + Công thức tính lại phiếu, đính chính các mô tả cũ còn sót (đơn đã xác nhận “không sửa được dòng”, sửa hoá đơn “tự kéo số đặt theo”); xoá hẳn dòng tính lại phiếu nhập/xuất mở của dòng ngay trong lần lưu và chặn khi phiếu còn lượng thực nhập chưa xác nhận — ca thật S00001 dòng HP đã xoá sạch hoá đơn nhưng phiếu mở vẫn còn nguyên tới lần xác nhận lại: `update()` bán/mua nay huỷ move mở của dòng vừa xoá/về 0 (nhả giữ chỗ, huỷ phiếu hết dòng, ngắt liên kết dòng set-null) và chặn xoá hẳn khi move còn thực nhập, FE mirror bằng `lineHasDirtyOpenPicking` qua `moves` tóm tắt của phiếu liên quan — xem B.16/B.17 mục 5; xoá hẳn dòng đã sạch chứng từ liên kết — ca thật S00001 dòng HP đã xoá hết hoá đơn/phiếu liên quan nhưng số lưu cũ vẫn chặn xoá: cổng lịch sử nay tính từ chứng từ thật còn liên kết, dòng sạch xoá hẳn được như Odoo txu3; bỏ hẳn dòng có lịch sử bằng lượng 0 + sửa phiếu DRAFT rỗng sau xác nhận lại — ca thật S00001 dòng HP đã lập hoá đơn 2/chưa giao: dòng đã lưu đặt được lượng 0 ở cả hai phía bán/mua (FE nút xoá đặt về 0 thay vì xoá hẳn, BE chặn xoá hẳn kèm hướng dẫn về 0), xác nhận lại không còn phiếu rỗng do fallback `createDelivery`/`createReceipt` sau huỷ-tính-lại — xem B.16/B.17 mục 5, C.4.9 đường 1; sửa hồi quy huỷ-tính-lại phiếu ĐÃ GIỮ CHỖ — ca thật S00001/WH/OUT/00039: tăng HP 2→3 trước đây sinh thêm phiếu bổ sung demand 1 và giữ nguyên phiếu cũ demand 2 vì predicate “phiếu sạch” coi dòng giữ chỗ bền trên `stock_move_line` là lượng thực nhập; nay `hasActualMoveLines` bỏ qua dòng giữ chỗ (`qty_done=0`) ở cả huỷ-tính-lại lẫn gộp phiếu + hydrate trước khi nhả khi huỷ — phiếu đã giữ chỗ vẫn huỷ-tính-lại/gộp như phiếu chưa giữ, xem B.19 mục 5; restart BE bản sửa rồi đưa S00001 về báo giá → Xác nhận lại một lần sẽ tự huỷ `WH/OUT/00039` + `WH/OUT/00040` và sinh đúng một phiếu giao HP 3 + Dell 3; đóng hai hạn chế thật còn lại sau probe live txu3: **giữ chỗ theo lot/serial** — phiếu giao/chuyển nội bộ giữ theo từng quant-lot FIFO ngay khi sinh phiếu (probe: cần 6/tồn lot 5 → phiếu `assigned`, quant lot `reserved_quantity=5` sau xác nhận đơn), DTO thêm `reservedLots` từng dòng, FE điền sẵn lot/serial + số đã giao theo phần đã giữ và gửi đúng phân bổ theo lot khi xác nhận, validate chỉ giao trong tồn tự do của lot + phần giữ của chính dòng (xem B.19 mục 4/5/7/9, B.18 mục 10); và **location reclassification ở closing** — kho có `valuation_account_id` riêng được phân loại lại trong cùng bút toán chốt theo `_get_location_valuation_vals` của Odoo 20 (chỉ move `periodic` từ closing trước; IN cộng/OUT trừ giá trị có dấu theo `is_out`/`is_in`; số dư toàn cục trừ `extra_balance` để không đếm trùng; probe txu3: vào kho valued riêng −3000/ra +1000 → cặp −4000 — xem B.4 mục 10, C.4.5; cần restart JVM BE chính 8080); chứng từ thanh toán GỘP nhiều hoá đơn qua `allocations` trên `POST /api/payments[/register]` — một chứng từ, một dòng tiền tổng, một dòng công nợ tổng, một partial cho từng hoá đơn theo dòng phân bổ, đúng hình dạng `invoice_ids` + wizard Register Payment của Odoo đo live txu3 2026-12-26; FE form tạo chọn nhiều hoá đơn + dòng phân bổ từng hoá đơn, BE `PaymentService.createGroupedPayment`/`registerAndPostGroupedPayment` kiểm cùng đối tác/chiều/tiền tệ/công ty và chặn từng phân bổ ≤ còn nợ — xem B.20 mục 1/3/4/5/7/10; đồng thời đính chính hai ghi nhận cũ: Odoo 20 KHÔNG leo category cha khi resolve tài khoản định giá (category hiện tại → công ty, code ERP đã đúng — xem B.4 mục 10/C.4.5), và location reclassification ở closing + giữ chỗ theo lot/serial vẫn là hạn chế thật cần probe live đo thuật toán trước khi làm; lượt trước trong ngày: phiếu kho THỦ CÔNG ngoài đơn + trang Chuyển kho nội bộ dùng chung sườn phiếu kho — xem B.18/B.19; lượt trước trong ngày: bổ sung mô tả LUỒNG CHÍNH từ gốc đơn hàng trên trang tài liệu người dùng + rà soát sửa nội dung lạc hậu luồng bán/mua/kho/kế toán (nút Hoàn trả/cảnh báo chữ trên hoá đơn đã gỡ khỏi FE, “chưa có trang phiếu kho”, “vẫn thuộc F-15”, thêm dòng/sửa thuế tự do trên hoá đơn) và định vị sửa hoá đơn nháp là tính năng phụ bị giới hạn có chủ đích — xem C.4.9 mục “Định vị hai luồng” + B.4 mục 3/5, B.16/B.17 mục 10, C.4.1–C.4.4/C.4.6; lượt trước trong ngày: khoá sửa thuế dòng đã có + khoá thêm dòng sản phẩm mới trên hoá đơn nháp qua HTTP sau khi đo live Odoo txu3 — probe `probe_odoo_inv_tax_newline_20261226.py`: Odoo cho xoá/đổi thuế và thêm dòng mới trên hoá đơn nháp từ đơn nhưng đơn vẫn `invoiced`, wizard Tạo hoá đơn báo hết hàng để lập nên lệch tiền không có đường bù; ERP khoá tại nguồn ở cả `InvoiceLineEditService`/`InvoiceTaxEditService` + FE disabled ô thuế dòng đã lưu/nút Thêm dòng, sửa lượng/đơn giá vẫn tự do và khép ở trang đơn như trước, đường nội bộ thêm đơn hàng đi qua cờ `internalCall` `@JsonIgnore` — xem B.4 mục 5 bullet “Hai khoá sửa dòng hoá đơn” + mục 7/9/10, C.4.8/C.4.9 đường (2)/C.4.10 mục (9); phần thuế/mặt hàng mới của quyết định giữ parity ở lượt ngay dưới bị supersede, phần sửa giá vẫn giữ nguyên; lượt trước trong ngày: làm rõ vì sao cho sửa dòng hoá đơn nháp tự do vẫn an toàn không phá dữ liệu + quyết định giữ parity Odoo 20.1 txu3 ở hai biên lệch tiền do sửa giá/thuế và mặt hàng mới chưa có trên đơn — xem B.4 mục 5 bullet “Vì sao sửa dòng hoá đơn tự do vẫn an toàn”; lượt trước đó cùng ngày: gỡ cơ chế sửa dòng hoá đơn tự áp delta vào đơn + tính lại phiếu theo góp ý người dùng — Lưu dòng trên hoá đơn nháp giờ chỉ đổi chính hoá đơn, số lượng ĐÃ ĐẶT trên đơn và phiếu nhập/xuất không đổi theo hoá đơn; lệch đơn↔hoá đơn hiện trên trang đơn (lưới có dấu so với tổng đặt) và khép lại ở đó bằng nút Tạo hoá đơn sinh chứng từ ròng theo số dư chính sách, bộ đếm đã lập hoá đơn lưu vẫn đồng bộ theo lưới thật như trường tính `qty_invoiced` của Odoo — xem B.4 mục 5 lượt gỡ 2026-12-26, C.4.9 đường (2), C.4.10 mục (9); lượt trước đó trong ngày: sửa hoá đơn nháp đi trọn mạch như sửa đơn + các điểm chưa hoàn còn lại theo góp ý người dùng — Lưu dòng trên hoá đơn nháp tính delta từng dòng sản phẩm của hoá đơn vừa sửa (sau − trước), áp đúng delta vào dòng hàng tổng hợp trên ĐƠN HÀNG liên kết trong gia đình (tăng dòng cũ nhất/giảm dòng mới nhất sàn 0/mặt hàng mới thêm dòng trên đơn gốc chép giá+thuế từ hoá đơn; phía mua qty_invoiced PO chạy theo delta, phía bán dòng thêm tay mới cộng invoiced ở hook; số lưu tự lành từ lưới thật mỗi lần lưu), rồi chạy lại chuỗi năm bước tính lại phiếu của đơn bị đụng (huỷ-tính-lại phiếu mở sạch → phiếu trả phần vượt → cắt chờ thừa → phiếu bổ sung phần chưa bao phủ → gộp/cấn trừ) trong MỘT transaction bao trọn endpoint PUT lines — không còn trạng thái hoá đơn đã đổi mà phiếu đứng yên; tự giữ chỗ lại cho mọi phiếu mở sau validate phiếu nhập/nội bộ/phiếu nhập trả và sau huỷ phiếu (nút Kiểm tra giữ chỗ tất cả trên danh sách Giao hàng gọi reserve-open); khoá bi quan quant ở mọi đường giữ/nhả/giao/nhập/trả; DTO dòng đơn thêm `qtyToInvoice` (số dư theo mốc chính sách) và nút Tạo hoá đơn khóa kèm lý do tooltip khi xem trước bằng 0 thay vì chờ bấm mới báo hết lượng — xem B.4 mục 5 lượt sửa hoá đơn, B.16/B.17 mục 5, B.19 mục 5, C.4.9 đường (2b), C.4.10 mục (2)/(3)/(9); trang tài liệu `/demo/tailieu` Luồng K bổ sung mục Công thức tính lại phiếu nhập/xuất theo lượng trước/sau + đã giao và viết lại Tình huống 9 theo cơ chế mới; lượt trước: đính chính rà soát live/code nghiệp vụ bán hàng sau góp ý người dùng — tách bạch hai trục: cam/nút Tạo hoá đơn chỉ so lưới hoá đơn ròng với tổng đặt của gia đình, Đã giao là trục phiếu kho độc lập không tham gia (live S00001 dòng HP đặt 2/giao 0/ròng 2 không cam; Dell đặt 32/giao 25/ròng 26 cam vì 26≠32), số tiền lập khi bấm mới theo mốc chính sách từng sản phẩm và có thể báo hết lượng dù nút đang hiện; sửa các mô tả suy luận lẫn hai trục và mô tả giao diện hoá đơn đã gỡ (dòng chữ cảnh báo/nút Thêm đơn hàng/nút Hoàn trả trên hoá đơn, tab Chi tiết hoá đơn nay sửa được khi nháp) ở Luồng K/B/J/F-18/F-20/F-04/F-22/F-23/thuật ngữ trong `docsData.ts` và C.4.10; lượt trước: bổ sung **Luồng K toàn cảnh tình huống bán hàng trên trang tài liệu người dùng** (`docsData.ts` sau Luồng J — T1–T13 theo độ khó tăng dần: đường thẳng báo giá→đơn bán→phiếu giao→hoá đơn đầu tiên→thu tiền, lặp giao/hoá đơn từng đợt, gia đình hoá đơn và cổng nút theo lưới có dấu, sửa lượng trên đơn/hoá đơn liên tiếp, huỷ/xoá hoá đơn và phiếu liên quan, trả hàng hoàn tiền, tranh tồn/giữ chỗ, đọc thông báo lỗi; chỉ mục kỹ thuật ở C.4.10; đồng thời súc tích hoá và sửa lệch cơ chế ở Luồng B bước 3/4/8, F-18, F-20 trong `docsData.ts` + khối kỹ thuật F-20 trong `docsTechData.ts`); lượt trước: bổ sung **giữ chỗ phiếu giao/chuyển nội bộ** theo chuẩn Odoo txu3 đo live — phiếu sinh ra tự giữ phần tồn tự do hiện có (giữ một phần vẫn phiếu `assigned`, dòng `partially_available`, ô Đã thực hiện mặc định theo số đã giữ, cột Giữ chỗ + cảnh báo Không có hàng + nút Kiểm tra giữ chỗ ở F-20; tồn kho không tự xuống âm khi gõ tay quá phần giữ là lệch Odoo có chủ đích; phiếu nhập chỉ chuyển `confirmed`, không giữ chỗ — xem B.18/B.19 mục 5; ca S00001/`WH/OUT/00031` cần restart BE chính rồi bấm Kiểm tra giữ chỗ để áp giữ chỗ cho phiếu cũ) và **panel lịch sử mặc định đóng ở mọi trang + ngừng ghi lịch sử toàn hệ thống** (`HISTORY_RECORDING_ENABLED=false` ở cả hai store, nút mở tay vẫn hoạt động, trạng thái đã lưu do bấm tay trước đây vẫn được tôn trọng — xem A.3); lượt trước: làm rõ thông điệp hết lượng khi Tạo hoá đơn: ca S00001 tái hiện đúng — nút hiện theo lưới FE mới (29) trong khi BE 8080 cũ chưa restart tính lưới cũ (27) nên báo `There is no quantity to invoice`; thông điệp ở cả hai phía bán/mua nay nêu rõ trường hợp BE cũ cần rebuild/restart và trường hợp sản phẩm mốc giao/nhận đã khớp nhưng còn lệch số đặt — dữ liệu không đổi khi báo lỗi (rollback); vẫn cần restart BE chính rồi huỷ/xoá chứng từ id 76 và tạo lại đúng +1; lượt trước: xoá hoá đơn cũ rồi tạo lại trên S00001 sinh thừa +3 Laptop thay vì +1 — nguyên nhân gốc là BE 8080 đang chạy bản cũ chưa nạp quy tắc dấu mới (tiến trình IntelliJ từ 16:05, lớp đã biên dịch lúc 17:17 chưa được nạp lại) cộng thêm số lưu `qty_invoiced` không tự sửa sau huỷ/xoá; đã sửa triệt để: huỷ/xoá INV/BILL/RINV/RBILL qua endpoint journal sửa lại số lưu từ lưới thật trong cùng transaction hai phía bán/mua (`JournalEntryService` → `repair*ForOrders`), kiểm chứng bằng test bản sao đúng ca xoá-rồi-tạo-lại và jar mới cổng phụ (Laptop S00001 nay `invoicedQty=29` vượt đặt 2 đúng lưới thật 25+1+3 thay vì 27 im lặng của bản cũ) — cần restart BE chính từ IntelliJ rồi huỷ/xoá chứng từ sinh sai id 76 (INV/2026/00003 +3) và Tạo hoá đơn lại sẽ đúng +1; xem B.4 mục 5; lượt trước: đính chính dấu tổng hợp hoá đơn hỗn hợp INV/RINV ca S00001 theo góp ý người dùng: quy tắc chuẩn thống nhất INV/BILL cộng lượng như lưu, RINV/RBILL phủ định lượng ĐÃ LƯU (không còn trừ trị tuyệt đối) ở lưới ô “Đã lập hoá đơn” trang đơn, cảnh báo lượng BE và sửa `qty_invoiced` từ lưới chứng từ thật — chứng từ hoàn ròng hỗn hợp lưu dòng âm sẵn (RINV/2026/12/0003 Laptop −1/Ram 4) nay đóng góp +1/−4 đúng chiều cân bằng nên S00001 hiện “25 + 1 + 1 = 27” / “47 + (-1) + (-2) + (-4) = 40” khớp số đặt 27/40, không cam; xem B.4 mục 5, B.16/B.17 mục 5 và C.4.9; lượt trước: bổ sung F-25 Ngày nghỉ dạng danh sách/chi tiết, F-26 Phân bổ ngày nghỉ; F-24 lưới tháng đổi tên thành Tổng quan ngày nghỉ; bổ sung F-27 Loại thời gian/Time Types và F-28 Lịch làm việc/Working Schedules theo action 854/104 của Odoo txu1; bổ sung F-29 Cấu trúc lương/Payroll Structures và F-30 Quy tắc lương/Salary Rules theo action 939/944; bổ sung F-31 Loại cấu trúc lương theo action 941 và F-32 Nhóm quy tắc lương theo action 942; bổ sung F-33 Loại nhân viên theo action 565, F-34 Vị trí công việc theo action 567 và F-35 Phòng ban theo action 579/580; rà soát trang hướng dẫn người dùng `/demo/tailieu` phủ hết F-01…F-35 với liên kết giữa các chức năng (mục chuẩn bị trước/ảnh hưởng tới đâu/ví dụ minh họa + luồng F/G) và gỡ trang Báo cáo kiểm thử `/demo/bao-cao-kiem-thu` khỏi FE; chỉnh bố cục trang hướng dẫn (panel trái +30px thành 330px, cột nội dung +20px thành tối đa 1000px, bỏ nút In trang và nút Mở ứng dụng ERP trên header tài liệu, liên kết mở chức năng trong nội dung mở tab mới; đồng bộ ERP→Odoo (`sync-attendance`) có mirror phân bổ ngày nghỉ độc lập + mirror trạng thái đơn nghỉ, ERP duyệt đơn tôn trọng `allows_negative` và giờ chuẩn chấm công trừ nghỉ lịch cá nhân như Odoo; hoàn thiện khối Chi tiết kỹ thuật Phần A trên trang hướng dẫn người dùng cho F-01…F-35; chuẩn hoá vị trí nút panel lịch sử theo mẫu Bút toán (2026-12-19) — mọi hàng tiêu đề chứa nút đều căn trên (`flex-start`) để nút ghim ở góc phải trên cùng, đứng đúng một vị trí ở cả danh sách lẫn chi tiết/tạo mới; Ngày nghỉ/Phân bổ chuyển cụm phải thành cột wordmark + hàng nút hành động như Bút toán; chỉnh bề ngang trang tài liệu (2026-12-19): panel trái +20px thành 350px, cột nội dung −20px thành tối đa 980px (khối chung giữ nguyên 1330px), ô tìm kiếm trên header canh phải; phân loại ngày công ở đường đọc chấm công (2026-12-19 — `GET /hrm/hr/attendances/search` và chi tiết tự phân loại theo `hr.time.rule` như lúc validate ở dạng dry-run, không ghi DB: giờ thường/tăng ca theo loại công, giờ thiếu và giờ bị nghỉ lịch chặn; FE hiển thị theo phân loại này, chưa phân loại thì giữ công thức cũ; giờ thiếu (`dayMissingHours`) BE vẫn trả nhưng FE không còn hiển thị trên bảng chấm công/hộp thoại ngày của F-02 theo yêu cầu người dùng 2026-12-19; tooltip ô ở F-02/F-24 tắt hiệu ứng Grow qua theme (timeout 0) nên text không dịch chuyển khi hiện; endpoint `time-offs/search` của BE từ 2026-12-19 chỉ trả dòng nghỉ, loại dòng OT `working_time` do validate chấm công vật chất hoá vào `hr_leave`; hộp thoại ngày F-02 bỏ dòng “Phân loại BE: …” trong thẻ ca, cụm nút Lưu/Xóa lên 8px và cao 350px (giảm 14px từ 364px) nên một ca vừa khung hết thanh cuộn dọc; trang Chạy kiểm thử (F-36, menu Tài liệu) gọi endpoint `/acc/test-runs` của BE để chạy run core toàn bộ và từng bước extension N(x) từ giao diện, báo thành công/thất bại kèm đuôi log; **bỏ trang Loại cấu trúc lương (F-31) khỏi FE** — xóa route/view/menu khỏi FE, giữ nguyên dropdown dữ liệu loại cấu trúc ở trang Cấu trúc lương/Nhân viên (2026-12-19); rà soát trang tài liệu `/demo/tailieu` theo code FE+BE thực tế và bổ sung: phân loại ngày công F-02 ở lớp người dùng, tách dòng OT khỏi trang nghỉ, +13 thuật ngữ/+8 mục sự cố, nhóm phạm vi danh mục nền chỉ có dữ liệu + vận hành nội bộ/trang template, mã trạng thái thanh toán, mục “Cách hệ thống tính số” (2026-12-20); sơ đồ luồng xử lý trên trang tài liệu vẽ lại bằng MUI từ nguyên văn Mermaid (chip participant/method, khối lặp-rẽ nhánh, nguyên văn trong mục thu gọn — không thêm thư viện) (2026-12-20); chi tiết phiếu lương F-03 thêm tab Chứng từ liên quan mô tả quan hệ với chấm công đã sinh phiếu và bút toán lương gắn vào phiếu (2026-12-21), rồi chuyển khối bút toán thành bảng bút toán liên quan theo mẫu tab Thông tin chung của chi tiết INV; khối chấm công ở chi tiết phiếu trình bày dạng bảng một dòng tổng quan như bảng bút toán bên dưới (bỏ các đoạn mô tả thêm ở cả hai khối, chỉ giữ hai bảng chính), bấm dòng tới trang chấm công đã khóa đúng nhân viên/tháng của phiếu hiện tại (2026-12-21); chi tiết bút toán lương trên trang Bút toán thêm khối Phiếu lương liên quan + Chứng từ thanh toán của bút toán + Hạng mục đối chiếu theo mẫu khối INV của hoá đơn (2026-12-21); chi tiết chứng từ thanh toán (F-21) khối liên quan đổi nhãn/đích theo loại chứng từ — thanh toán lương hiện "Phiếu lương liên quan" mở chi tiết Phiếu lương thay vì bút toán lương, BE tách `relatedPayslips` khỏi `relatedInvoices` ở `PaymentService.getDetail` (2026-12-21); hạng mục đối chiếu của bút toán lương (F-04) bổ sung diễn giải + đối tác từng dòng và nhóm đối soát toàn phần sau đối chiếu Odoo txu3 entry 2488 ↔ ERP entry 16 (dữ liệu khớp, lệch trình bày), ghi nhận lệch dữ liệu partner dòng Có 3341/date_maturity thuộc cách sinh bút toán của BE (2026-12-21); đính chính cùng ngày: bảng đối chiếu chuyển từ gom theo cặp partial (2 dòng) sang theo từng dòng bút toán tham gia đối chiếu như nút stat `open_reconcile_view` của Odoo (3 dòng ở entry 16/2488), rồi tinh gọn bỏ hai cột “Đã đối soát”/“Nhóm đối soát toàn phần” cùng icon mở thân bảng, cột chọn-cột cố định 48px vừa nút header (2026-12-21); mở rộng bảng Thanh toán liên quan cho mọi bút toán có phần thanh toán như bảng Hạng mục đối soát (2026-12-21) — BE tính `relatedPayments` cho mọi loại chứng từ (payment đối tác đang đối soát thật + payment sở hữu dòng của chính bút toán thanh toán, mỗi partial đếm đúng một lần), FE hiện bảng “Thanh toán liên quan” dùng chung ngoài khối INV/BILL và khối phiếu lương khi có dòng, rỗng thì tự ẩn; chuẩn hoá cột “Chọn cột hiển thị” theo bảng Hạng mục đối soát cho **mọi bảng có nút chọn cột** (2026-12-21) — cột chọn-cột cố định 48px không resize/không chứa nội dung-mô tả ở thân cột (component dùng chung `ColumnVisibilityPickerCell` bề rộng 48px ở mọi bảng; các bảng Bút toán có colgroup kéo độ rộng phát cột chọn-cột theo px 48px + khóa `picker` trong `fixedColumnKeys` không tham gia bù bề rộng), bỏ cột icon mở 40px khỏi các bảng có nút chọn cột (11 bảng ở chi tiết Bút toán/Chứng từ thanh toán/Báo giá/Yêu cầu báo giá) và 2 bảng Chứng từ liên quan ở chi tiết Phiếu lương cùng mẫu INV (bấm cả dòng vẫn mở chứng từ đích như trước), các cột dữ liệu giữ nguyên kéo độ rộng qua `ResizableTableCell`/`useResizableColumnWidths` lưu localStorage — làm rõ cùng ngày theo góp ý người dùng: yêu cầu chỉ là sửa các vấn đề của nút/cột “Chọn cột hiển thị” (không cho resize cột này, cột này không mô tả/không chứa nội dung) áp dụng cho tất cả các bảng chưa có định dạng này, không phải bỏ resize của các cột dữ liệu khác (lượt thực hiện đầu đã làm quá phạm vi này và đã khôi phục phần resize dữ liệu)); đính chính hạng mục đối soát theo nhóm full-reconcile (2026-12-21) — BE mở rộng tập partial theo `full_reconcile_id` như miền của `open_reconcile_view` của Odoo (ERP 11 ↔ txu3 2483: hoá đơn trả bằng hai chứng từ thanh toán, xem từ một chứng từ thanh toán vẫn đủ 3 dòng cân bằng; trước đó chỉ lấy partial chạm trực tiếp nên 2 dòng lệch Nợ/Có, cùng lỗi ở các bút toán thanh toán lương 14/15/17 phía đối tác SLR); FE map thẳng danh sách BE trả nên không đổi logic, chỉ cập nhật comment bảng; đính chính tiếp cùng ngày: mở rộng thành bao đóng qua dòng chung + đường ghi đối soát tay/refund/chiết khấu gắn partial cũ vào cùng nhóm đóng (dữ liệu cũ hai partial thanh toán mang nhóm tách 4/8 cùng chạm dòng phải thu INV — xem B.4 mục 5); chặn đối soát vượt tiền ở đường đối soát tay/refund (2026-12-21) — residual phía thanh toán/phía refund lớn hơn phía hoá đơn thì FE khoá nút kèm lý do và BE từ chối không tạo partial (thanh toán thiếu vẫn đối soát một phần; cặp không xác định được phía hoá đơn giữ min() như `reconcile()` backend Odoo đã đo live trên txu3); đăng ký thanh toán giữ nguyên chặn ≤ residual lúc tạo; Thanh toán liên quan suy thêm theo tập bao đóng (2026-12-21) — payment anh em cùng trả một hoá đơn hiện ở trang của cả hai bút toán thanh toán (trước đây xem từ /entries/11 chỉ thấy chính nó sau khi sửa một bút toán thanh toán rồi đối soát tay lại), sửa dòng của một bút toán thanh toán chỉ gỡ partial của chính bút toán đó, partial của payment còn lại giữ nguyên; rà soát + sửa theo hành vi Odoo txu3 (2026-12-21) — bút toán tay chỉ sổ general như miền `suitable_journal_ids` của Odoo, sổ cash/bank chỉ qua chứng từ thanh toán mới thay thế bút toán đã xoá (BE `JournalEntryService.assertManualEntryJournalType` + FE lọc ô sổ/chặn lưu); `open-items` đổi LEFT JOIN đối tác nên dòng công nợ không đối tác từng dòng hiện trở lại ở màn Đối soát; thể hiện chứng từ thanh toán đã gỡ đối soát + xoá được (2026-12-21) — DTO payments kèm `reconciledAmount`/`unreconciled`/`deletable`, `DELETE /api/payments/{id}` có rào còn-đối-soát, FE cột Đối soát + nút Xoá ở F-21; đồng bộ state payment theo vòng đời bút toán thanh toán ở trang Bút toán + suy effective-state ở đường đọc (2026-12-21 — xem B.20 mục 5/10); thanh toán lương từ phiếu tại F-21 — trả một phần nhiều lần như hoá đơn, trạng thái thanh toán hiển thị tại phiếu lương thay vì bút toán (2026-12-21 — xem B.20 mục 5, B.3 mục 3/5); rà soát 33831 ở màn Đối soát đúng chuẩn như Odoo txu3 (xem B.15 mục 10); bổ sung vòng đời ngược phiếu lương F-03 — xác nhận/đưa về nháp/huỷ/xoá kèm bút toán lương và thanh toán liên quan, đợt trả hàng loạt ghi dòng liên kết thanh toán (2026-12-22 — xem B.3 mục 5); siết xoá phiếu lương chỉ từ đã huỷ + nút Xác nhận cho phiếu nháp cùng ngày theo góp ý người dùng; xác nhận lại phiếu đã trả trọn tự về Đã trả (suy từ đối soát) + ngoại lệ đối soát tay cặp thanh toán lương ↔ phiếu lương (2026-12-22 — B.3 mục 5, B.15 mục 5); nâng cấp INV/BILL ngang luồng phiếu lương (2026-12-22 — xem B.4 mục 5): INV/BILL đã ghi sổ đưa về nháp gỡ đối soát với chứng từ thanh toán liên quan (chứng từ thanh toán giữ nguyên, còn liên kết để đối soát lại khi ghi sổ lại — nút Đối soát lọc sẵn ứng viên `open-items?invoiceId=` hoặc nút Thanh toán tạo thanh toán mới `?invoiceId=` ở F-21, mirror hai nút trên phiếu lương; khác INV/BILL ở chỗ chính là bút toán nên không có đối tượng thứ hai như phiếu–SLR), hoá đơn/bill nháp sửa/thêm/xoá được dòng sản phẩm ngay ở tab Chi tiết hoá đơn (`PUT /api/invoices/{id}/lines` — BE tính lại thuế/tổng/dòng công nợ và tái sinh định giá kho COGS/152 khớp dòng; số lượng quant không đổi qua hoá đơn, chỉ qua phiếu nhập/xuất; sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho, ngoại lệ `invoiced_qty` dòng đơn bán liên kết theo delta); chuyển sinh COGS/pdiff của INV/BILL từ lúc sửa nháp sang lúc ghi sổ và xoá khi về nháp, COGS liên kết thiếu move đã định giá rơi xuống giá chuẩn (2026-12-22, đo live Odoo txu3 + mã nguồn 20.0 — quant không bao giờ đổi qua hoá đơn khi có Inventory, xem B.4 mục 5/9/10); khép kín định giá kho cả hai chế độ periodic + real_time (2026-12-23): INV tạo từ đơn bán và BILL tạo từ đơn mua không còn sinh COGS/pdiff ở nháp, refund sinh định giá đảo chiều lúc ghi sổ, fallback đơn giá vốn theo cost method FIFO/AVCO — Odoo 20 cũng không còn `stock_valuation_layer` (đã bỏ từ bản 19; định giá chạy từ giá trị `stock.move`, ERP replay từ cùng nguồn này nên không phải điểm thiếu) và ERP chưa mô hình hoá tài khoản định giá theo vị trí kho (dữ liệu hiện tại không khai báo nên không phát sinh số), xem B.4 mục 5/9/10; bổ sung cảnh báo chênh lệch lượng hoá đơn so với đơn gốc/phiếu nhập-xuất, báo cả chiều vượt lẫn chiều thiếu khi giảm lượng kèm nút xử lý trên từng dòng cảnh báo — vượt số đặt tạo đơn bổ sung đã xác nhận kèm phiếu giao/nhập, chiều thiếu từ 2026-12-23 thuần thông tin tiến độ theo ý định, không kèm nút RINV ép tổng về số đặt như nút Create Invoice trên đơn của Odoo — đã đo trực tiếp txu3 ngày 2026-12-23: tăng lượng hoá đơn thì nút đó sinh RINV phần vượt, giảm lượng thì sinh hoá đơn bổ sung phần thiếu; ERP giữ cảnh báo để chống bỏ sót nhưng xử lý theo ý định theo cách “mở” hai nhánh khi hoá đơn tăng — lấy hoá đơn làm gốc của nhu cầu: tăng có chủ đích thì chính người dùng bấm nút trên dòng cảnh báo ở trang hoá đơn để chủ động tạo đơn/phiếu đối ứng giao/nhập phần tăng (tăng vượt tổng số đặt: tạo đơn bổ sung kèm phiếu giao/nhập; tăng trong tổng đặt: giao/nhập thêm qua phiếu chờ/backorder của đơn đã có đối ứng — trang hoá đơn từ 2026-12-24 dừng cảnh báo vượt đã giao/đã nhận khi tổng số đặt của các đơn gắn kèm đã đủ lượng hoá đơn dù chưa giao/nhập, vì việc giao đã gắn với đơn đó), tăng vô lý/nhầm lẫn thì hệ thống chỉ cảnh báo để người dùng sửa lượng hoá đơn nháp về đúng số liệu ban đầu, không tự sinh chứng từ nào đi vòng về số cũ như nút Create Invoice của Odoo (đã đo trực tiếp: tăng sinh RINV, giảm sinh hoá đơn bổ sung, tổng luôn quay về số đặt mà không phát sinh nghĩa vụ giao phần tăng); giảm giữ hàng: lập hoá đơn phần còn lại khi cần ở trang đơn; giảm trả hàng: phiếu trả + hoàn tiền trên hoá đơn gốc đã ghi sổ nếu phần trả đã lập hoá đơn) (BE `quantityWarnings` lúc đọc + tô cam ô đã lập hoá đơn vượt đã giao/đã nhận ở chi tiết đơn — tính năng ERP tự thêm, Odoo không có, không chặn ghi sổ; mặt hàng mới thêm tay vào hoá đơn đã neo đơn gốc cũng tính vượt số đặt (đặt=0) từ 2026-12-24) và ma trận tình huống mua/bán/kho/hoá đơn/thanh toán/closing theo cả hai chế độ kèm ví dụ số thật core mixed 2026-12-23 — xem B.4 mục 5/10 và C.4 (C.4.8 mô tả sâu luồng bán hàng–kho–kế toán khi hoá đơn tăng: vấn đề, tình huống, vì sao cách ép tổng của Odoo vô lý và cách ERP xử lý “mở” hai nhánh); ERP **chưa** đúng hoàn toàn Odoo ở closing (location reclassification theo vị trí kho + resolve tài khoản theo category cha là phần còn lại; fallback variation account đã bổ sung cùng ngày theo `_get_stock_valuation_account_vals` của Odoo 20, còn `stock_valuation_layer` thì Odoo 20 cũng không có nên không tính là thiếu — danh mục TODO ở `PROJECT_MEMORY.md` mục 13 lượt 2026-12-23); đính chính cùng ngày theo góp ý người dùng: cảnh báo lệch lượng gom theo TỔNG các đơn gắn kèm hoá đơn theo từng sản phẩm (đơn gốc + đơn bổ sung qua liên kết dòng/token/ghi chú) nên tổng đã khớp thì hết dòng tạo đơn bổ sung và không tạo trùng, đồng thời đơn bổ sung gắn thật vào hoá đơn (liên kết dòng phía bán + chuyển `qty_invoiced` hai chiều bán/mua + trạng thái hoá đơn hai đơn + liên kết hai chiều đơn↔hoá đơn) — xem B.4 mục 5/9; bổ sung lượt mới cùng ngày theo góp ý người dùng về chiều GIẢM qua đưa về báo giá: sửa lượng trên báo giá cho giảm xuống dưới đã giao/đã nhận, xác nhận lại sinh phiếu nhập/giao trả NHÁP phần vượt vật lý (phân bổ theo phiếu gốc DONE, trừ phiếu trả đang chờ) và cắt lượng chờ thừa trên phiếu giao/nhập chưa hoàn thành; phiếu bổ sung chiều tăng tính trên lượng dự kiến sau phiếu trả đang chờ — xem B.4 mục 5; bổ sung lượt mới cùng ngày theo góp ý người dùng về gộp + cấn trừ phiếu nhập/xuất chưa giao/nhập: xác nhận lại đơn sau sửa lượng tự gộp các phiếu mở cùng đơn/chiều/đối tác/kho về ít phiếu nhất rồi **cấn trừ ròng IN↔OUT theo từng sản phẩm** giữa phiếu thường và phiếu trả cùng địa chỉ (vd. S00001 Laptop ra 6 − vào 5 = ra 1; nhiều sản phẩm cấn trừ riêng từng loại, chiều thắng thế giữ lượng ròng, chiều ngược lại hủy — bỏ qua phiếu đã có lượng thực nhập/lot-line/move DONE), kèm sửa `update()` bán/mua giữ thực thể dòng theo id kể cả khi chưa có lịch sử giao/nhập để phiếu bổ sung/cắt lượng/gộp không tính sai thành lượng toàn đơn — xem B.4 mục 5; bổ sung 2026-12-24 lượt hoàn hàng phần vượt khi hoá đơn đã ghi sổ đã sửa xuống dưới lượng đã giao/đã nhận: dòng cảnh báo `BELOW_*` hiện nút **Hoàn hàng phần vượt (lượng chênh)** điền sẵn đúng `shortageQty` (vd. hoá đơn 20/đã giao 25 → điền 5) → `POST /api/invoices/{id}/return-excess` chỉ sinh phiếu trả kho đã xác nhận đưa phần vượt về kho (không chứng từ hoàn trùng vì hoá đơn đã phản ánh đúng số còn mua) kèm nút mở đơn gốc sửa khớp hoá đơn (đưa về báo giá, sửa lượng, xác nhận lại — sinh lại đúng phần chưa giao) và thanh toán/đối soát lại cho hoá đơn đã sửa — xem B.4 mục 5; bổ sung 2026-12-25 lượt bỏ khối cảnh báo chữ + nút điều hướng khỏi trang hoá đơn (thay bằng tô cam dòng của đơn bị lệch trong bảng Đơn liên quan ở tab Thông tin chung), gỡ toàn bộ giao diện hoàn hàng khỏi trang hoá đơn (BE giữ nguyên cho trang khác sau này), và huỷ toàn bộ phiếu mở chưa xác nhận rồi tính lại phiếu mới (kể cả lật chiều IN↔OUT) khi xác nhận lại đơn sau sửa lượng — xem B.4 mục 5; bổ sung 2026-12-25 nút **Tạo hoá đơn** trên trang đơn sinh đúng **một** chứng từ ròng theo số dư đơn↔hoá đơn (đo live Odoo txu3 20.1: vừa tăng vừa giảm vẫn chỉ một chứng từ với dòng lượng có dấu — tổng dương kể cả 0 là INV/BILL, tổng âm đổi thành RINV/RBILL, không sinh INV+RINV cùng lúc; số dư tính theo chính sách hoá đơn của sản phẩm, trạng thái hoá đơn hiệu lực suy lúc đọc như trường tính của Odoo) — xem B.4 mục 5, B.16/B.17 mục 5; đính chính 2026-12-25 lượt mới theo góp ý người dùng: lệch lượng đơn↔hoá đơn tính trên **tổng hợp có dấu của mọi hoá đơn liên quan đơn** theo từng sản phẩm (INV/BILL cộng, RINV/RBILL trừ, chứng từ đã huỷ không tính — BE cộng từ chứng từ thật thay vì `qty_invoiced` lưu vốn lệch sau khi chứng từ hoàn bị huỷ/xoá; ca thật INV/2026/00001 hoá đơn thật 25 trên đơn đặt 24 nhưng số lưu 24 nên trước đây im lặng sai, nay phát `INVOICED_EXCEEDS_ORDERED` để dòng đơn ở bảng Đơn liên quan tô cam; INV 25 + RINV 1 = lưới 24 khớp đặt 24 thì không cam) và ô Đã lập hoá đơn ở trang đơn hiện dạng `x + y = z` (x tổng INV/BILL, y tổng RINV/RBILL âm, z ròng) tô cam khi z lệch tổng số đặt gia đình — xem B.4 mục 5, B.16/B.17 mục 5; đính chính tiếp cùng ngày: nút Tạo hoá đơn trên trang đơn còn hiện theo **lưới có dấu gia đình** (z ≠ tổng đặt) kể cả khi `invoiceStatus` hiệu lực theo số lưu đã về `invoiced` (số lưu khớp giả sau khi chứng từ hoàn bị huỷ/xoá), và BE khi bấm sửa lại `qty_invoiced` từ chứng từ thật trước khi tính số dư để sinh đúng chứng từ cân bằng — xem B.4 mục 5, B.16/B.17 mục 5; đính chính tiếp cùng ngày: RINV/RBILL sinh từ chính đơn để cân bằng lưới **hiện trở lại trong mục hoá đơn của tab Chứng từ liên quan** trên trang đơn (bỏ lọc refund khỏi bảng hoá đơn liên quan ở lượt cộng lưới — trước đây RINV cân bằng bị ẩn khỏi tab này) — xem B.16/B.17 mục 5; đính chính tiếp 2026-12-25 theo góp ý người dùng (ca hỗn hợp lệch số lưu trên S00001): BE sửa lại `qty_invoiced` từ lưới chứng từ thật ở **mọi** lần bấm Tạo hoá đơn trước khi tính số dư (trước đây chỉ khi mọi số dư theo số lưu đều bằng 0 nên ca một dòng đã có số dư còn dòng kia số lưu lệch sinh thừa +1 — S00001 thật +2 Laptop thay vì +1), phân bổ lưới theo gia đình đơn rồi chỉ ghi lên đơn đang bấm — xem B.4 mục 5; bổ sung 2026-12-25 xoá INV/BILL đã huỷ qua endpoint journal (ca hoá đơn hỗn hợp cân bằng id 69 đã huỷ: danh sách bút toán hiện nút Xoá nhưng BE chặn “Only journal entries…”, trang chi tiết chỉ hiện Đưa về nháp — nay INV/BILL đã huỷ đi qua `unlinkOrReverse("unlink")` như refund sau rào dòng payment/đối soát, FE mở cổng nút Xoá ở chi tiết cho INV/BILL đã huỷ; cần restart JVM BE) — xem B.4 mục 5/10; đính chính tiếp 2026-12-25 theo góp ý người dùng (ca S00001): ô Đã lập hoá đơn ở trang đơn nay hiện phép cộng THEO TỪNG HOÁ ĐƠN thuộc đơn/gia đình (Laptop “25 + 1 = 26” từ INV/2026/00001 + INV/2026/00003, Ram “47 + (-1) = 46” — contribution có dấu của từng chứng từ sắp theo mã chứng từ, âm đóng ngoặc) thay vì gom theo loại INV/RINV (`26 + 0 = 26`), và khi lưới gia đình đã tải chính lưới đó (net z so tổng đặt gia đình) quyết định cả màu cam của ô lẫn nút Tạo hoá đơn, các cổng theo số lưu của riêng đơn chỉ còn dùng trước khi lưới tải xong — xem B.4 mục 5, B.16/B.17 mục 5; bổ sung chuyên đề sâu C.4.9 về cập nhật số lượng trên đơn (đưa về báo giá → sửa lượng thoải mái nhiều lần → xác nhận lại tự huỷ-tính-lại phiếu mở/sinh phiếu bổ sung/cắt lượng chờ/sinh phiếu trả nháp phần vượt/cấn trừ ròng IN↔OUT, nút Tạo hoá đơn sinh một chứng từ ròng INV/BILL hoặc RINV/RBILL theo dấu tổng kể cả ca hỗn hợp và tổng bằng 0) kèm bảng tình huống T1–T12 bằng số thật, sơ đồ flowchart và ảnh chụp thật trang đơn S00001 — xem C.4.9.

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
| F-02 | Chấm công (lưới tháng + hộp thoại ngày) | Bảng lương | `/hr/chamcong` | B.2 |
| F-03 | Phiếu lương (danh sách + chi tiết + tạo) | Bảng lương | `/hr/payslips` | B.3 |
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
| F-11 | Bảng cân đối kế toán | Kế toán → Báo cáo | `/demo/baocaocandoi` | B.11 |
| F-12 | Bảng cân đối thử | Kế toán → Báo cáo | `/demo/bangcandoithu` | B.12 |
| F-13 | Sổ cái chung | Kế toán → Báo cáo | `/demo/socai` | B.13 |
| F-14 | Kết quả kinh doanh (B02) | Kế toán → Báo cáo | `/demo/ketquakinhdoanh` | B.14 |
| F-24 | Tổng quan ngày nghỉ (lưới tháng + hộp thoại ngày) | Bảng lương | `/hr/time-off` | B.23 |
| F-25 | Ngày nghỉ (danh sách + chi tiết/tạo) | Bảng lương | `/hr/leaves` | B.24 |
| F-26 | Phân bổ ngày nghỉ (danh sách + chi tiết/tạo) | Bảng lương | `/hr/leave-allocations` | B.25 |
| F-27 | Loại thời gian (Time Types, danh sách + chi tiết/tạo) | Bảng lương → Cấu hình bảng lương | `/hr/time-types` | B.26 |
| F-28 | Lịch làm việc (Working Schedules, danh sách + chi tiết/tạo) | Bảng lương → Cấu hình bảng lương | `/hr/working-schedules` | B.27 |
| F-29 | Cấu trúc lương (danh sách + chi tiết/tạo + tab quy tắc nhúng) | Bảng lương → Cấu hình bảng lương | `/hr/payroll-structures` | B.28 |
| F-30 | Quy tắc lương (danh sách + chi tiết/tạo) | Bảng lương → Cấu hình bảng lương | `/hr/salary-rules` | B.29 |
| F-32 | Nhóm quy tắc lương (danh sách + chi tiết/tạo) | Bảng lương → Cấu hình bảng lương | `/hr/salary-rule-categories` | B.31 |
| F-33 | Loại nhân viên (danh sách + chi tiết/tạo) | Nhân sự | `/hr/employee-types` | B.32 |
| F-34 | Vị trí công việc (danh sách + chi tiết/tạo) | Nhân sự | `/hr/job-positions` | B.33 |
| F-35 | Phòng ban (danh sách + chi tiết/tạo) | Nhân sự | `/hr/departments` | B.34 |
| F-36 | Chạy kiểm thử (run core toàn bộ + extension từng bước N(x)) | Tài liệu | `/demo/chaykiemthu` | B.35 |
| F-37 | Chuyển kho nội bộ (internal transfers, cùng sườn phiếu kho F-19/F-20) | Kho | `/demo/internal-transfers` | B.36 |

URL thực tế có tiền tố ngôn ngữ: `/en/<nhóm>/<tên>` (cấu trúc `[lang]/(dashboard)/(private)/<nhóm>/<tên>`).
Từ 2026-12-16 nhóm Kế toán nằm ở `/accounting/*`, nhóm Nhân sự ở `/hr/*`; Kho/Mua hàng/Bán hàng và nhóm Báo cáo
trong Kế toán giữ `/demo/*`. Các slug đã đổi tên tiếng Anh cùng ngày 2026-12-16: entries (bút toán), customer-payments (chứng từ
thanh toán), reconcile (đối soát), Sổ nhật ký lên thẳng gốc `/accounting` (không slug), receipts/deliveries (phiếu
nhập/giao, vẫn dưới `/demo`), employees/payslips. Redirect tạm thời 307 ở `next.config.ts` bao cả path `/demo/*`
gốc lẫn path trung gian `/accounting|hr/<slug cũ>` trỏ về path hiện tại. Thứ tự menu gốc: Kế toán → Nhân sự → Bảng lương →
Kho → Mua hàng → Bán hàng → Admin → User → Tài liệu (menu gốc “Báo cáo kế toán” đứng thứ hai trước đây đã đổi tên thành
“Báo cáo” và chuyển vào làm nhóm con trong Kế toán từ 2026-12-28, URL `/demo/*` không đổi). Trong menu Kế toán các trang gom thành bốn nhóm con
(ba nhóm đầu từ 2026-12-16, nhóm Báo cáo vào trong từ 2026-12-28): **Nghiệp vụ** (Bút toán/Chứng từ thanh toán/Đối soát), **Hoá đơn** (Hoá đơn bán hàng/Hoá đơn mua
hàng), **Cấu hình kế toán** (Sổ nhật ký/Hệ thống tài khoản/Hệ thống tiền tệ/Hệ thống thuế), **Báo cáo** (Báo cáo cân đối/Bảng cân đối thử/Sổ cái/Kết quả kinh doanh — khoá từ điển
`txuBaoCaoKeToan` giữ nguyên key, giá trị đổi thành “Báo cáo”) — các khoá từ điển còn lại
`txuKeToanNghiepVu`/`txuKeToanHoaDon`/`txuKeToanCauHinh`. Nền các cấp trong menu Kế toán xếp thang đậm nhạt
primary theo biến màu của theme — xanh dương — preset `primary-5` trong `primaryColorConfig.ts` đặt main `#205da6` (rule trong `globals.css`, class `txu-root-menu`/`txu-group-submenu` tại chỗ gọi trong
`VerticalMenu`/`HorizontalMenu`): hàng nhãn **menu gốc cấp 1 Kế toán đậm nhất** `rgb(var(--mui-palette-primary-mainChannel) / 0.45)`; hàng
nhãn bốn nhóm con (submenu gần nhất menu gốc) **nhạt hơn menu gốc nhưng đậm hơn mục đang active**
`rgb(var(--mui-palette-primary-mainChannel) / 0.12)`; **mục con đang active trong menu Kế toán** đậm so với mặc định ở menu ngang
`rgb(var(--mui-palette-primary-mainChannel) / 0.08)` (giữ đúng thứ tự này cả khi chính hàng nhãn gốc/nhóm đang active nhờ selector kèm
`ts-menu-button.ts-active`); chữ và các mục khác giữ mặc định của theme; các rule không đặt bo góc thêm — giữ bo góc mặc định của theme. **Hoán đổi màu nền active toàn menu dọc (từ 2026-12-29 theo người dùng):** ở `@core/styles/vertical/menuItemStyles.ts`, root submenu đang active lấy gradient primary dải `0.49–0.70` (giảm khoảng 30% từ dải cũ `0.7–1.0` theo người dùng 2026-12-29 — nhân alpha 0.7) + chữ tương phản như mục lá active trước đây nhưng **không bóng đổ** (bóng `primary-sm` cũ lan ~8px xuống dưới lấp gap 3px tới submenu đầu tiên nên root trông dính với submenu đó — đã bỏ theo yêu cầu người dùng 2026-12-29, gap hình học vẫn đều 3px như mọi hàng khác như đo CDP), còn mục lá active lấy nền trơn `primary/0.855` trực tiếp (đậm thêm 50% so với mức `/0.57` trước đó theo người dùng) + chữ/icon trắng sáng nhất `#FFFFFF` — đậm hơn cả đầu đậm nhất của gradient root sau khi giảm (phân biệt bằng nền trơn của lá so với gradient của root) và đậm hơn nền các mục khác (hover `/0.08`, root mở bằng tay `/0.16`, nhóm Kế toán `/0.12`); root chỉ mở bằng tay chưa active giữ nền nhạt như cũ; hệ quả riêng trong thang Kế toán ở menu dọc: gốc đang active hiện gradient của theme (thang tĩnh `/0.45` chỉ còn ở trạng thái chưa active/không mở) và mục con đang active lấy `/0.855` nền trơn như trên (rule scoped `.ts-vertical-nav-root` trong `globals.css`; menu ngang giữ `/0.08` như cũ); menu ngang giữ nguyên như đoạn dưới. **Riêng menu ngang (từ 2026-12-29):** chỉ submenu lồng nhau (level > 0 trong panel thả xuống) bỏ màu nền tĩnh ở mọi trạng thái mở/active/expanded (các nhóm Kế toán mang thêm class `txu-horizontal-submenu` chỉ gắn ở `HorizontalMenu` để ghi đè rule nền nhóm ở trên trong `globals.css`; các submenu lồng còn lại theo rule `isSubmenu && level > 0` trong `@core/styles/horizontal/menuItemStyles.ts`), chỉ giữ nền `action-hover` khi rê chuột; **root menu (level 0) giữ nguyên màu nền tĩnh/active như cũ** (gốc Kế toán giữ nền `/0.45` và gradient active của theme ở menu ngang — đính chính 2026-12-29 theo người dùng); mục lá giữ nguyên nền active/hover như cũ; thang nền trên giữ nguyên cho menu dọc. Điểm khác biệt nữa là icon mở rộng/thu hẹp
dạng **tam giác đặc** (`caret-right-filled`, khác hẳn chevron rỗng của menu cha) thu nhỏ còn 0.85rem, màu giữ mặc
định — thuần CSS trong `globals.css` (ghi đè biến `--svg` của icon tabler trong phạm vi `.txu-group-submenu`, gắn
class tại chỗ gọi trong `VerticalMenu`/`HorizontalMenu`; giữ phép xoay của bản dọc: chỉ phải khi đóng, chỉ xuống
khi mở); các mục con bên trong và mọi submenu/menu khác giữ nguyên như cũ.

**Panel lịch sử bên phải dùng chung trên các trang chức năng (từ 2026-12-16):** mọi trang chức năng trong bảng
trên **trừ bốn trang Báo cáo (F-11…F-14, ở Kế toán → Báo cáo)** đều có right panel "Lịch sử trên trang" cùng trình bày với
panel của trang Sản phẩm (F-10, giữ panel riêng trong view vì có sự kiện chi tiết của Sản phẩm): nội dung trang
trái + panel phải trong **một khung ngoài thống nhất** (wrapper ở tầng layout — `HistoryPanelSplit` bọc trong
cả `LayoutContent` dọc lẫn ngang — bo góc 2px tràn-clip với khung ngoài theo skin của theme cha qua rule
`.txu-history-split` trong `globals.css` (theme cha `default` → bóng `customShadows-md` như Card mặc định, không
viền; `bordered` → viền divider, không bóng — đính chính 2026-12-27: trước đây wrapper đặt cứng viền divider ở
mọi skin nên cả khối lớn luôn hiện bordered), Card gốc của trang bỏ viền/bo góc/bóng riêng qua cùng rule — cùng
rule này giảm padding-top của Card gốc xuống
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
(`txu-user-history-panel-v1` dạng map theo khóa trang), tách khỏi panel Sản phẩm. **Từ 2026-12-26 panel
mặc định ĐÓNG ở mọi trang** (mọi điểm khởi tạo thiếu trạng thái đã lưu trong `userHistory.ts`,
`productHistory.ts`, `UserHistoryPanel.tsx`, `ProductHistoryPanel.tsx` đều trả `open: false` — lần đầu
vào một trang panel đóng sẵn; trạng thái MỞ do người dùng bấm tay ở các lần thăm trước vẫn được tôn
trọng qua `localStorage` như cũ, nút bật/tắt ở hàng tiêu đề vẫn mở/đóng bình thường) và **ngừng ghi
lịch sử ở mọi trang** (`HISTORY_RECORDING_ENABLED = false` trong cả `src/utils/userHistory.ts` lẫn
`src/views/demo/sanpham/productHistory.ts` — `logUserActivity`/`logProductActivity` là no-op toàn cục
nhưng giữ nguyên chữ ký nên không điểm gọi nào phải sửa; các sự kiện mở trang/lưu/xóa đã tồn tại trong
`sessionStorage` chỉ còn hiển thị khi panel được mở tay chứ không phát sinh thêm). Trước đợt này panel
tự ghi **sự kiện mở trang** mỗi lần chuyển trang chức năng (kể cả mở trang Sản phẩm, mang khóa
`demo/sanpham` nên không hiện ở panel trang khác) với nhãn trang theo danh mục F (trang tạo mới/chi
tiết ghi rõ ở dòng chi tiết) — cơ chế ghi vẫn còn trong code nhưng bị tắt bởi cờ trên. Các sự kiện nghiệp vụ sâu hơn
(tìm kiếm/lưu/xóa/chuyển tab riêng từng trang) **chưa** tự động hóa ở panel dùng chung — chỉ trang Sản phẩm có
đầy đủ như mô tả ở B.10; muốn thêm sự kiện riêng cho trang nào thì gọi `logUserActivity` tại các điểm thao tác
của trang đó.

**Tiêu đề tab trình duyệt (từ 2026-12-16):** tab trình duyệt luôn hiển thị icon của app là
`/images/icons/erp.png` (file `public/images/icons/erp.png`, khai báo qua metadata `icons` ở `[lang]/layout.tsx`;
favicon.ico mặc định của template ở `src/app/favicon.ico` đã gỡ) kèm chuỗi `Txuq - <Tên trang chức năng hiện tại>` — đổi mỗi lần chuyển trang
qua effect trong `HistoryPanelSplit` dùng `getDocumentTitleLabel` (`src/utils/userHistory.ts`): tên trang lấy
theo danh mục F-01…F-35 gồm cả bốn trang Báo cáo, các trang con (chi tiết/tạo mới) vẫn lấy tên trang gốc;
rời khỏi danh mục chức năng thì tiêu đề trở về mặc định `Txuq`. Tên thương hiệu lấy từ `themeConfig.templateName`
(hiện là `Txuq` — casing thương hiệu đã đổi qua lại giữa `TXUQ`/`Txuq` theo yêu cầu người dùng cùng ngày 2026-12-16
(thử `Txuq`, hoàn `TXUQ`, nay chuyển `Txuq` lần nữa trên toàn bộ text hiển thị trong `src/`, gồm cả title/description
metadata tĩnh ở layout) nên đổi thương hiệu chỉ cần sửa config. Cùng icon `erp.png` còn hiện bên trái chữ `Txuq` ở đầu
menu trái (menu chính — `Logo` với `showIcon` tại `Navigation` dọc, `VerticalNavContent` (ngăn kéo) và `NavbarContent` (thanh top bar của layout ngang — từ 2026-12-16 layout ngang dùng cùng icon + hiệu ứng chữ của layout dọc theo yêu cầu người dùng, gồm cả chu trình cầu vồng 60 giây/hiệu ứng); các chỗ dùng
`Logo` khác như đăng nhập/front-page giữ nguyên chỉ chữ), khoảng cách icon–chữ bằng 5px (tăng từ 0px theo yêu cầu người dùng 2026-12-29 — áp cho biến thể `showIcon` ở cả menu dọc lẫn ngang qua cùng component `Logo` trong `Logo.tsx`, giữ 0px khi chữ đang ẩn ở trạng thái thu gọn và ở các chỗ dùng `Logo` không icon) và chữ `Txuq` ở biến thể
này được tô gradient cầu vồng theo **chu trình hiệu ứng thay đổi theo thời gian** (mỗi hiệu ứng giữ 60 giây rồi chuyển tiếp, hết vòng quay lại hiệu ứng đầu — hiện 6 hiệu ứng: cầu vồng trượt ngang 6s như trước, **hào quang lan tỏa từ trung tâm** kiểu hào quang trên đầu Phật (vòng sáng nở dần từ tâm), cực quang chảy chéo, xoáy conic xoay quanh tâm (góc đăng ký bằng `@property --txuq-angle` ở đầu `globals.css`), hoàng hôn dải sáng quét qua lại, neon đổi sắc `hue-rotate`; mọi hiệu ứng chỉ đổi nền gradient tô chữ bằng `background-clip:text` nên không xê dịch bố cục, tắt khi trình duyệt yêu cầu giảm chuyển động — lúc đó cũng không tự chuyển hiệu ứng) và **tô đậm**
(`font-weight: 900; font-style: italic` trong khối `rainbow` — file font hiện tại là bản Black Italic thiết kế sẵn, khai báo `@font-face`
đúng 900 italic và dùng đúng nét đó, không tổng hợp đậm thêm như các font regular trước đây vốn dùng 700 + `font-synthesis: weight`).
Khoảng cách từ dòng `Txuq` xuống mục menu đầu tiên bên dưới đã thu hẹp theo yêu cầu
người dùng 2026-12-16 rồi tăng thêm 4px ở lượt mới nhất: padding dưới của header menu dọc hiện 12px (`paddingBottom` `spacing(1.5)` trong
`navigationCustomStyles.ts`; chuỗi lượt đã qua 40 → 12 → 4 → 8 → 12px) và padding trên giảm
40px → 32px (`paddingTop` `spacing(5)` → `spacing(4)`; đã qua lượt trung gian 36px) để dòng Txuq sát mép trên hơn
từng lượt 4px, padding dưới gốc của `NavHeader` hiện 12px và padding trên gốc 7px cho ngăn kéo ngang;
dải bóng đổ khi cuộn menu trong `Navigation.tsx` (trước đây cao 32px, bắt đầu ở top 52px) đã bỏ hẳn từ 2026-12-29 theo video người dùng quay lại: dải sáng bật/tắt đúng theo offset cuộn qua 3 chu kỳ (dù chỉ cuộn 4px) và phủ kín bề ngang nên nguyên nhân là dải bóng theo `scrollTop`, không phải hiệu ứng chữ logo (gradient của logo dùng `background-clip:text`, chỉ tô trong nét chữ); đã bỏ cả phần tử dải bóng lẫn plumbing `scrollMenu` ở cả `Navigation.tsx` và drawer dọc `VerticalNavContent` của layout ngang (ẩn theo hướng cuộn ở lượt trước không đủ vì dải lại hiện ngay mỗi lần cuộn xuống nhỏ). Logo đầu menu dọc cách lề trái 12px (`paddingInlineStart: theme.spacing(3)` của header trong `navigationCustomStyles.ts` — bằng đúng `paddingInline` của menu gốc dọc `.ts-menu-root` nên mép trái logo trùng mép trái hàng menu cấp 1; đính chính mức 0px sát lề của lượt 2026-12-29 trước đó theo người dùng; trạng thái collapsed vẫn căn giữa nhờ override riêng đứng sau).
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
5. Đa ngôn ngữ: mọi text cố định mới (nút, tooltip, tab, nhan đề, nhãn ô/cột, placeholder, thông báo, trạng thái rỗng) đi qua `t.*` theo nguyên tắc ở C.2 (khoá mới thêm đủ bốn locale/file, cùng nhãn dùng chung một khoá, không dịch dữ liệu DB/BE); kiểm tra tính chẵn khoá giữa bốn file từ điển và không còn chuỗi tiếng Việt cứng mới trong view.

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
          lưới form xs=12 sm=6 md=4 lg=3 xl=2.4 (1→2→3→4→5 cột), Họ tên md=8/lg=6/xl=4.8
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Chấm công. URL `/hr/chamcong`. Bấm ô ngày có chấm công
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Phiếu lương. URL `/hr/payslips`,
`/hr/payslips/[id]`, `/hr/payslips/create`.

**3. Giao diện.**

```
Danh sách: header chỉ tiêu đề; toolbar [Tải lại][Tạo phiếu] [ô tìm kiếm] [lọc Trạng thái] [Trả lương (n)]
           bảng + checkbox chọn nhiều + dòng tổng chân bảng (phân trang client-side PaginationTXU)
Chi tiết (đọc):
  ┌ Dòng 1: [← 28px] "Payslip ... · Kỳ ..." (nhan đề h5 — đưa dòng mô tả cũ lên làm nhan đề, bỏ nhan đề tên nhân viên #id cũ 2026-12-23) ................. wordmark draft→validated→paid→cancel (28px, canh phải; cancel là đoạn thứ tư trong wordmark — trạng thái lưu DB — không còn chip riêng)
  │ Dòng 2 (cách 8px): cột trái canh trái dưới nhan đề: Thực nhận (h4) | Ngày công trả lương · giờ (cùng hàng, canh trái); khối nút vòng đời [✔ Xác nhận][💵 Thanh toán][↩ Đưa về nháp][🚫 Huỷ][🗑 Xoá] (IconButton 36px theo trạng thái, từ 2026-12-22; phiếu nháp hiện Xác nhận + Huỷ; Thanh toán chỉ ở phiếu đã xác nhận còn phải trả; nút Đối soát ở header đã gỡ từ 2026-12-27 — khối “Dư có chưa phân bổ” ở cuối tab Chứng từ liên quan xử lý phần gắn tiền cũ) canh phải dưới wordmark ở ô phải cùng dòng
  │                    Dòng trạng thái thanh toán (ngay dưới khối Thực nhận/Ngày công trong cột trái, canh trái dưới nhan đề Payslip; rút gọn 2026-12-23 — bỏ tiêu đề "Thanh toán lương" riêng và nút tạo chứng từ trùng nút Thanh toán ở khối nút phải): đúng một dòng "Trạng thái thanh toán:" + một trong ba dạng câu — "Đã thanh toán đủ {số xanh lá}" / "Đã thanh toán {số xanh lá}, còn lại {số cam}" khi trả một phần / "Chưa thanh toán" (cam) — sửa câu chữ 2026-12-23 để hết trùng lặp nhãn "Đã trả · Đã trả …"
  │ Tabs: Ngày công | Tính lương | Nhập liệu | Chứng từ liên quan | Thông tin khác
  │   - Ngày công/Tính lương/Nhập liệu: bảng 0.8rem, số canh phải, chip Có trả/Không trả
  │   - Chứng từ liên quan: các bảng chính (không đoạn mô tả thêm) — khối "Chấm công của phiếu lương này"
  │     (**bảng một dòng tổng quan như bảng bút toán bên dưới** — Nhân viên | Kỳ chấm công | Số ca | Tổng giờ làm
  │     việc | Giờ thường | Tăng ca | bấm dòng tới trang chấm công đã khóa đúng nhân viên/tháng của
  │     phiếu hiện tại mang `employeeId/month/payslipId`); khối "Bút toán
  │     liên quan" (**bảng một dòng theo mẫu bảng Thanh toán liên quan ở tab Thông tin chung của chi tiết INV** —
  │     Số bút toán | Ngày bút toán | Sổ nhật ký | Nguồn gốc | Tổng tiền | Trạng thái | bấm dòng mở chi
  │     tiết bút toán; phiếu chưa có moveId thì diễn giải vì sao chưa có thay vì ô trống); bảng "Chứng từ
  │     thanh toán lương" (số chứng từ/ngày/sổ/số tiền/đã đối soát với phiếu này/trạng thái, bấm dòng mở
  │     chi tiết Chứng từ thanh toán — dòng trạng thái thanh toán nằm ở header dưới nhan đề Payslip từ
  │     2026-12-23 (một dòng duy nhất, không tiêu đề/nút riêng), không còn trong tab); khối “Dư có
  │     chưa phân bổ” ở cuối-góc phải tab (chỉ hiện khi phiếu còn phải trả và có ứng viên — xem mục 5)
  │   - Thông tin khác: lưới 1→2→3→4→5 cột các ô chỉ đọc (xs=12 sm=6 md=4 lg=3 xl=2.4, spacing 4); ô Bút toán hiện tên thật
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
Vòng đời ngược (2026-12-22, nút canh phải dưới wordmark ở dòng 2): nút **Xác nhận** (`tabler-check`) và **Huỷ**
(`tabler-ban`) hiện khi phiếu `draft`; **Đưa về nháp** (`tabler-arrow-back-up`) khi `validated`/`paid` — **không** khi `cancel` (từ 2026-12-22: `cancel` là trạng thái cuối chỉ còn Xoá, xem mục 5);
**Xoá** (`tabler-trash`) chỉ khi `cancel` (phải huỷ trước như vòng đời Bút toán) — bấm nút mở hộp xác nhận nêu rõ hậu quả lên bút toán lương và thanh toán liên quan
(xoá liệt kê cả số/tên chứng từ thanh toán bị xoá kèm đọc từ `relatedPayments`), xác nhận mới gọi API;
lỗi BE hiện nguyên văn trong hộp, thành công tải lại phiếu (xoá xong quay về danh sách).
Thanh toán (cùng hàng nút trên, không qua hộp xác nhận vòng đời): nút **Thanh toán** (`tabler-cash`, chỉ phiếu đã xác nhận còn phải trả) đưa thẳng sang form thanh toán của phiếu này ở F-21. Nút **Đối soát** ở header đã gỡ từ 2026-12-27 theo yêu cầu người dùng — phần gắn tiền cũ xử lý tại chỗ ở khối **“Dư có chưa phân bổ”** cuối-góc phải tab Chứng từ liên quan (nút Thêm từng hàng, kèm Alert info ngay đầu trang khi đang có ứng viên dùng được; phiếu đóng trọn hoặc hết ứng viên thì khối, Alert đầu trang và mọi thông báo trong khối tự ẩn cùng nhau — xem mục 5; đường trực tiếp `/accounting/reconcile?payslipId=` ở F-16 vẫn hoạt động cho các cặp dòng khác).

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
  Thông tin khác, và ở header (cột canh trái ngay dưới nhan đề Payslip, dưới khối Thực nhận/Ngày công —
  chuyển từ tab Chứng từ liên quan lên header 2026-12-23, tab chỉ còn bảng chứng từ): đúng một dòng
  “Trạng thái thanh toán:” + ba dạng câu (sửa 2026-12-23 cho hết trùng lặp “Đã trả · Đã trả …”) — “Đã thanh
  toán đủ {số}” (số xanh lá đậm `success.main`), “Đã thanh toán {số xanh lá}, còn lại {số cam `warning.main`}”
  khi trả một phần, “Chưa thanh toán” (cam đậm, rút gọn 2026-12-23 — không còn tiêu đề “Thanh toán lương”
  riêng hay nút tạo chứng từ trùng nút Thanh toán ở khối nút phải dưới wordmark, tạo chứng từ đi qua nút đó
  mở `/accounting/customer-payments/create?payslipId={id}` chọn sẵn phiếu này) + bảng **Chứng từ thanh toán
  lương** từ `relatedPayments` của chi tiết bút toán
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
    còn sống). Validate không tự tính lại lương — muốn tính lại phiếu nháp thì dùng Compute riêng (nút calculator ở header chi tiết phiếu draft, P1-2: `POST /{id}/compute` sinh lại ngày công/dòng lương/SLR nháp mới và chuyển liên kết payment của SLR cũ sang SLR mới — sửa 2026-12-23, xem ghi chú (b) mục 9, chỉ draft + SLR nháp chưa đối soát ngoài — xem mục 10). Phiếu **luôn** về `validated` + bỏ `paidDate` — từ 2026-12-22 (đảo quyết định cùng ngày, góp ý người dùng): `paid` phải do quá trình thanh toán/đối soát phát sinh, không do Xác nhận suy từ đối soát còn sống (kể cả khi còn sót đối soát ngoài đủ trọn — vd SLR được đưa về nháp ở trang Bút toán thay vì qua phiếu — `paymentStatus` suy vẫn đúng tiền đã đối soát và `paid` chỉ chốt khi bấm Đối soát/Thanh toán). Trả một phần cố ý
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
- **Hai đường từ phiếu đã xác nhận — Thanh toán / khối “Dư có chưa phân bổ”** (chuẩn hiện hành từ 2026-12-27; nút **Đối soát** ở header đã gỡ theo yêu cầu người dùng — trước đó nút này, chỉ hiện khi `open-items?payslipId=` có cả hai dòng ứng viên, mở F-16 đã lọc sẵn đúng cặp dòng: đường trực tiếp `/accounting/reconcile?payslipId={id}` vẫn hoạt động như vậy cho các cặp dòng khác, xem B.15 mục 5; mô tả BE đầy đủ ở `ERP_API_REFERENCE.md` §6.3ter):
  - *Khối “Dư có chưa phân bổ”* (cuối-góc phải tab Chứng từ liên quan, bản sao khối cùng tên ở tab Chi tiết hoá đơn tính cho phiếu lương): chỉ hiện khi phiếu `validated`/`done`/`verify` còn phải trả (`amountRemaining > 0`) **và** đang có ứng viên — FE tải `GET /api/payments/reconcile/payslip-payments?payslipId={id}` trong lượt tải phiếu (nguồn phụ — lỗi chỉ ẩn khối) và kèm Alert info ngay đầu trang (“Bạn có dư có chưa phân bổ được kê dưới đây cho nhân viên này.”, ngoài vùng tab nên thấy ở mọi tab, cùng điều kiện hiện khối). Ứng viên ở BE: `account.payment` đã ghi sổ (payment + bút toán đều posted) có dòng Nợ trên tài khoản 334* trùng tài khoản dòng Có phải trả còn mở của SLR, cùng công ty, residual suy (balance − partial) > 0, và khớp đối tác qua một trong ba đường — payment đã liên kết với SLR, cùng họ commercial partner với dòng phải trả cùng tài khoản, hoặc chính đối tác của nhân viên (tên duy nhất); mỗi hàng hiện số chứng từ (bấm mở F-21) / ngày / số sẽ áp `min(dư thanh toán, còn phải trả theo từng tài khoản 334*)` do BE suy. Nút **Thêm** từng hàng gọi `POST /api/payments/reconcile/payslip-payment {payslipId, paymentId}` (BE tự tính số áp theo từng tài khoản tại thời điểm gọi — thanh toán thừa áp một phần, phần thừa ở lại cho phiếu sau của cùng nhân viên; đóng trọn ⇒ phiếu `paid` + `paidDate`, gắn kèm full-reconcile với các partial sẵn có); tải lại phiếu + danh sách dư theo số còn phải trả mới, thông báo kết quả/lỗi hiện ngay trong khối **chỉ khi phiếu vẫn còn cần đối soát** — phiếu vừa đóng trọn (hoặc hết ứng viên) thì khối, Alert đầu trang và mọi thông báo trong khối tự ẩn cùng nhau, khối không còn giữ mình sống chỉ để hiện thông báo. Không có ứng viên thì không có khối — chỉ còn đường Thanh toán tạo chứng từ mới.
  - *Nút Thanh toán* (`tabler-cash`): chỉ hiện khi phiếu đã xác nhận còn phải trả; bấm là đưa thẳng sang form tạo chứng từ thanh toán của đúng phiếu này ở F-21 (`/accounting/customer-payments/create?payslipId={id}`, tự chọn sẵn phiếu ở chế độ thanh toán lương, số tiền điền sẵn bằng còn phải trả) — không qua hộp xác nhận vòng đời. Đăng ký và ghi sổ ở đó đối soát ngay trong cùng transaction (trả trọn ⇒ `paid`). Quy tắc vận hành: nếu khối “Dư có chưa phân bổ” đang hiện, nên bấm Thêm dùng payment cũ trước (hoặc xoá payment cũ đã gỡ đối soát ở F-21) rồi mới tạo payment mới, tránh tồn đọng dòng Nợ 334* của payment cũ chưa đối soát bên cạnh payment mới.
- **Ma trận thanh toán — phiếu lương vs hoá đơn: vì sao một chiều đối xứng, một chiều không** (rà soát + đối chiếu Odoo txu3 live 2026-12-27; chiều "nhiều payment → một phiếu lương" đã đo trực tiếp bằng wizard chuẩn trên dữ liệu tạm — SLR 3.000.000 của Vo Van Tung trả 1.000.000 trước: một partial trên dòng Có 3341, residual còn −2.000.000, dòng chưa `reconciled`, phiếu vẫn `validated`; trả tiếp 2.000.000: đóng trọn, residual = 0, `reconciled=True` với hai partial sống từ hai payment khác nhau trên cùng một dòng phải trả; gọi wizard lần ba 500.000 trên phiếu đã đóng trọn bị chặn ngay “Không còn khoản nào cần thanh toán cho các hạng mục bút toán đã chọn…” — dữ liệu tạm đã dọn sạch, xem B.20 mục 9):
  | Chiều thanh toán | Hoá đơn INV/BILL | Phiếu lương (bút toán SLR, dòng Có 334*) |
  |---|---|---|
  | Một chứng từ trả **nhiều** chứng từ đích trong một lần tạo | **Có** — `allocations`: một payment, một dòng tiền tổng, một dòng công nợ tổng, một partial cho từng hoá đơn (bắt buộc cùng đối tác/chiều/tiền tệ/công ty — B.20 mục 5) | **Không có đường tạo gộp** — mỗi chứng từ thanh toán lương gắn đúng **một** phiếu (`createPayslipPayment(payslipId, …)` một `payslipId` đơn; đường gộp hoá đơn từ chối tường minh bút toán lương: “Payroll entries cannot be paid through grouped invoice allocations”). Trả hàng loạt nhiều phiếu qua `POST /payslips/pay` vẫn sinh **một payment riêng cho mỗi dòng phải trả 334*** (`PayrollPaymentService.payPayslips` — không gộp tiền các nhân viên vào một chứng từ) |
  | Một chứng từ đích trả bằng **nhiều** chứng từ (trả một phần nhiều lần) | **Có** — residual hoá đơn giảm dần theo từng payment; hoá đơn về `paid` khi residual = 0 | **Có, đúng chuẩn Odoo như hoá đơn** — trả từng phần qua F-21 (`/payslip/register` từng lần), bấm Thêm từng payment cũ trong khối “Dư có chưa phân bổ”, hoặc đối soát tay ở F-16; residual trên dòng Có 334* tích lũy qua các partial, phiếu chỉ lật `paid` + `paidDate` khi **mọi** dòng phải trả còn mở đều đóng (một payment lương ở F-21 có thể Nợ nhiều tài khoản 334* của **cùng một** phiếu — `postPayslipPayment` điền lần lượt từng dòng phải trả còn nợ — khác với gộp nhiều phiếu) |
  | Một payment **thừa** chảy qua nhiều đích theo thời gian | **Có** — phần thừa ở lại dòng công nợ của payment, hiện ở khối dư của hoá đơn sau cùng khách (“Dư có/Dư nợ chưa phân bổ”, B.4 mục 5) | **Có, trong phạm vi một nhân viên** — phần thừa ở lại dòng Nợ 334* của payment và hiện ở khối “Dư có chưa phân bổ” của phiếu sau cùng nhân viên (cùng tài khoản 334*, cùng họ commercial partner/đối tác nhân viên) để bấm Thêm áp tiếp; không chảy sang nhân viên khác |
  - *Vì sao khác nhau — ba lý do gốc:* (1) **Đối tác và người nhận tiền:** hoá đơn là nghĩa vụ với một **pháp nhân** (khách/nhà cung cấp) — nhiều hoá đơn cùng một đối tác thường đúng một lần chuyển tiền thực tế ngoài đời (một lệnh thu/chi ngân hàng gộp theo sao kê), nên gộp là khớp thực tế dòng tiền. Phiếu lương là nghĩa vụ với một **thể nhân** — mỗi nhân viên nhận tiền vào tài khoản riêng; gộp nhiều nhân viên (hay nhiều kỳ) vào một chứng từ sẽ trộn nghĩa vụ của nhiều người nhận/mốc kỳ, sai bản chất lệnh trả lương và phá truy vết “ai đã nhận bao nhiêu của kỳ nào”. Ngay cả cùng một nhân viên hai kỳ vẫn là hai kỳ nghĩa vụ riêng — hệ thống giữ tách bạch theo phiếu, tiền thừa chỉ chảy sang kỳ sau qua residual chứ không gộp ngay từ đầu. (2) **Cấu trúc dòng phải trả:** hoá đơn chỉ có **một** dòng kỳ hạn công nợ (Có 1311 với INV / Nợ 3311 phía BILL ở chiều đối ứng) nên gộp chỉ là gom các dòng kỳ hạn cùng tài khoản + cùng đối tác. Một SLR có thể có **nhiều** dòng Có 334* (3341 thực nhận trả nhân viên, cộng các dòng phải trả quỹ/khấu trừ khác tuỳ cấu trúc) với đối tác đích khác nhau — payment lương phải ghi Nợ đúng tài khoản của dòng nó trả; đường gộp nhiều phiếu sẽ phải phân bổ đồng thời qua nhiều tài khoản 334* × nhiều kỳ × nhiều nhân viên, ERP chọn không làm ở tầng tạo chứng từ. (3) **Chuẩn Odoo:** phía hoá đơn, wizard Register Payment trên nhiều hoá đơn đã chọn sinh đúng **một** payment (`invoice_ids` nhiều). Phía phiếu lương, wizard **không gọi được từ `hr.payslip`** (ctx `active_model='hr.payslip'` bị từ chối: “Công cụ ghi nhận thanh toán chỉ nên được gọi trên bản ghi account.move hoặc account.move.line.” — đo live txu3) và khi chọn **hai SLR cùng nhân viên**, wizard vẫn tách thành **hai payment** (mỗi SLR một payment, mỗi payment một partial với SLR của nó — probe txu3 cùng ngày, đã dọn sạch); trả tay bằng payment tự tạo gắn cả hai SLR cũng không tự sinh partial (dòng đối ứng rơi về 3311, sai tài khoản đích 3341). Tức “một payment trả nhiều phiếu lương” **không phải luồng chuẩn Odoo** — ERP không đi đường này là đúng chuẩn; ngược lại chiều “nhiều payment trả một phiếu” là chuẩn ở cả Odoo (đo trực tiếp ở trên) lẫn ERP hiện hành.
  - *Ý nghĩa nghiệp vụ của từng chiều:* chiều **nhiều payment → một phiếu** đáp ứng thực tế trả lương từng phần (tạm ứng lương/trả đợt, trả sót rồi trả nốt, dùng lại payment cũ đã gỡ đối soát sau khi sửa phiếu, áp tiền thừa kỳ trước) — nguồn sự thật duy nhất là residual suy (`balance − partial`) trên dòng Có 334*, dùng chung cơ chế với hoá đơn, nên tiến độ “đã trả/còn trả” luôn khớp chứng từ kế toán thay vì cờ đặt tay. Chiều **một payment → nhiều hoá đơn** đáp ứng thực tế dòng tiền thương mại một lệnh ngân hàng trả nhiều hoá đơn cùng đối tác (và khoản khách trả trước được phân bổ dần vào nhiều hoá đơn) — partial theo đúng dòng phân bổ giữ truy vết từng hoá đơn. Sự bất đối xứng này không phải thiếu tính năng: phía phiếu lương, “nhiều phiếu trong một lần thao tác” đã có ở dạng hàng loạt (`POST /payslips/pay`) nhưng cố ý tách chứng từ theo từng dòng phải trả/phiếu để mỗi nhân viên/kỳ có chứng từ tiền riêng kiểm chứng được.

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
| `GET /api/payments/reconcile/open-items` | `payslipId, limit=200, offset=0` (chế độ ứng viên) | Envelope `{data: PageResponse}`; FE trang phiếu không còn gọi endpoint này từ 2026-12-27 (nút Đối soát ở header đã gỡ) — chỉ còn đường trực tiếp `?payslipId=` ở F-16 dùng chế độ ứng viên — xem B.15 mục 5 |
| `GET /api/payments/reconcile/payslip-payments` | `payslipId` | Envelope `{data: PayslipReconcilePaymentCandidateResponse[]}` — dư chưa phân bổ tính cho phiếu lương: mọi payment đã ghi sổ có dòng Nợ 334* cùng tài khoản dòng phải trả còn mở của SLR (+ cùng công ty, khớp đối tác qua liên kết SLR / họ commercial partner / đối tác của nhân viên), residual suy > 0; mỗi mục kèm `paymentId/paymentName/paymentDate/journalName/amount/amountResidual/amountToApply` với `amountToApply` = Σ theo từng tài khoản 334* `min(residual thanh toán, residual phải trả)`. Nguồn cho khối “Dư có chưa phân bổ” cuối-góc phải tab Chứng từ liên quan (từ 2026-12-27; chỉ tải khi phiếu đã xác nhận còn phải trả, lỗi chỉ ẩn khối) |
| `POST /api/payments/reconcile/payslip-payment` | `{payslipId, paymentId}` | Nút Thêm trong khối: tạo partial theo từng cặp dòng chạm nhau trên cùng tài khoản 334* với số áp tính tại thời điểm gọi (thanh toán thừa áp một phần); đóng trọn phần phải trả ⇒ gắn full-reconcile với partial sẵn có và phiếu về `paid` + `paidDate`; kết quả `{appliedAmount}` để FE báo ngay trong khối (chỉ khi phiếu vẫn còn phải trả và còn ứng viên) |
| `POST /hrm/hr/payslips/{id}/cancel` | Không body | Như trên (chỉ `draft`; `validated`/`paid` trả 400 kèm hướng dẫn) |
| `DELETE /hrm/hr/payslips/{id}` | Không body | Map trần `{payslipId, deleted, deletedPaymentIds, deletedPaymentCount, message}` (chỉ `cancel` mới xoá được — phải huỷ trước); thành công quay về danh sách |
| `POST /hrm/hr/payslips/pay` | `{payslipIds, journalId, paymentDate, reference}` | Trả lương hàng loạt: mỗi dòng phải trả 334* sinh một chứng từ thanh toán + bút toán riêng, đối soát từng dòng, phiếu trả trọn sang `paid`; từ 2026-12-22 chứng từ đợt trả cũng ghi dòng liên kết `account_move__account_payment` như đường F-21 |
| `GET /api/config/journals` | `limit=500` | Danh sách sổ nhật ký cho ô chọn khi trả lương |

**8. Thành phần & file chính.** `PhieuLuongList.tsx`, `PhieuLuongDetail.tsx` (gồm tab Chứng từ liên quan:
tải phụ chấm công kỳ phiếu + chi tiết bút toán `moveId` + dư chưa phân bổ (`payslip-payments?payslipId=`, chỉ khi đã xác nhận còn phải trả) trong `loadData`; khối “Dư có chưa phân bổ” cuối-góc phải tab kèm nút Thêm từng hàng + thông báo trong khối chỉ khi phiếu còn cần đối soát; header dòng 2 có cụm nút vòng đời
Xác nhận/Thanh toán (điều hướng F-21)/Đưa về nháp/Huỷ/Xoá theo trạng thái + hộp xác nhận dùng chung `runLifecycleAction` cho các nút vòng đời), `PhieuLuongCreate.tsx`,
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
Đảo quyết định 2026-12-22 (mục 5): Validate không còn suy `paid` từ đối soát còn sống và Đưa về nháp gỡ đối soát ngoài — hai đoạn kiểm chứng live ở mục 9 ghi chuỗi "xác nhận lại tự về paid / đối soát giữ nguyên partial" là hành vi **trước** lượt đảo này, chỉ còn giá trị nhật ký. Giới hạn còn lại của luồng hiện hành: (a) đưa chính SLR về nháp ở trang Bút toán (F-04, đúng `button_draft` của Odoo) vẫn giữ đối soát — đường chuẩn là đưa về nháp qua phiếu; (b) từ 2026-12-27 đường gắn tiền cũ tại trang phiếu là khối “Dư có chưa phân bổ” (mục 5) — xét mọi payment đã ghi sổ còn dư trên tài khoản 334* còn mở của SLR và khớp đối tác của nhân viên (liên kết SLR / họ commercial partner / đối tác của nhân viên), không cần payment đã liên kết với SLR (đợt cũ thiếu liên kết vẫn hiện qua các đường khớp đối tác; trước lượt này khối/nút Đối soát cũ chỉ xét payment đã liên kết nên ca payment chưa từng liên kết bị bỏ sót); đường trực tiếp `/accounting/reconcile?payslipId=` ở F-16 giữ nguyên cho các cặp dòng khác; khi Compute/Validate thay SLR bằng bút toán mới, BE chuyển các liên kết payment của SLR cũ sang SLR mới (sửa 2026-12-23 sau ca đo live phiếu Vo Van Tung 12/2026: thiếu bước này payment cũ thành mồ côi trỏ bút toán đã xoá, nút Đối soát biến mất dù payment ≤ còn phải trả — bản sửa đầu còn lỗi `ClassCastException Integer→Long` ở DAO đọc id liên kết làm Compute trả 500 khi phiếu có payment liên kết, đã sửa quy đổi `Number→Long` cùng ngày và kiểm chứng live bản tạm cổng 18089: Compute phiếu #4 trả 200 theo chấm công mới, liên kết payment #9/#10 chuyển sang SLR mới #31); (c) còn payment cũ đã ghi sổ chưa đối soát mà người dùng tạo payment mới qua nút Thanh toán/đợt trả thì dòng Nợ 334* của payment cũ tồn đọng chưa đối soát — quy tắc vận hành ở mục 5 (dùng khối “Dư có chưa phân bổ” bấm Thêm payment cũ trước — khối sẽ liệt kê chính payment đó — hoặc xoá nó ở F-21); riêng chiều “một payment gộp nhiều phiếu lương” không có đường tạo ở cả ERP lẫn Odoo chuẩn (ma trận ở mục 5) — muốn trả nhiều phiếu cùng lúc thì dùng đợt trả hàng loạt (mỗi dòng phải trả một chứng từ riêng) hoặc trả từng phiếu qua F-21.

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
           - Thông tin chung: lưới 1→2→3→4→5 cột (sổ, ngày, đối tác, tham chiếu...)
           - Hạng mục: bảng dòng sửa tại chỗ + nút chọn cột (ô cuối header bảng) + dòng "Tổng cộng" chân bảng (+2px)
           - Dòng lỗi lưu (saveError) chữ đỏ ngay dưới header khi lưu bị chặn
           - Dòng cảnh báo gỡ đối soát (chỉ khi nháp có dòng gắn payment/đã đối soát): sửa số liệu nhạy cảm sẽ gỡ đối soát với hoá đơn liên quan
           - Khối hoá đơn (INV out_invoice / BILL in_invoice đối xứng nhau) ở Thông tin chung: số còn nợ (Còn phải thu với INV / Còn phải trả với BILL) + Đã thanh toán (chỉ đọc),
             bảng Thanh toán liên quan (chứng từ/ngày/sổ/số tiền/đã đối soát với hoá đơn này/trạng thái), bảng Đơn liên quan (số đơn/ngày đặt hàng/đối tác/tổng tiền/trạng thái, bấm dòng mở chi tiết đơn) và khối Thông tin hoàn trả sau một dấu ngắt (Divider) phân cách với các thông tin trên, gồm 03 phần: Bút toán hoàn trả tiền, Bút toán hoàn trả hàng hoá kèm mã tài khoản (511/33311/1311 phía bán), Phiếu nhập/giao kho trả hàng (chỉ hiện khi có dòng — xem mục 5)
           - Khối Hoá đơn gốc ở Thông tin chung (chỉ chứng từ hoàn out_refund/in_refund có `reversedEntry`): một dòng cùng mẫu bảng Chứng từ hoàn liên quan, bấm dòng mở chi tiết hoá đơn gốc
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
(BE uỷ quyền `button_cancel` chuẩn qua `DocumentReversalService`). Riêng INV/BILL (nâng lại từ
2026-12-24 lượt mới theo yêu cầu người dùng, xem mục 5): tab Chi tiết hoá đơn của hoá đơn **nháp sửa được
dòng hàng hoá tại chỗ** (lưới sửa tại chỗ đợt 2026-12-22 được phục hồi — chọn sản phẩm/diễn giải/số
lượng/đơn giá, Thêm dòng/Xoá dòng; từ 2026-12-26 thuế của dòng đã lưu bị khóa và hoá đơn đã có dòng đã lưu không thêm được dòng mới (nút Thêm dòng disabled — xem mục 5); nút **Lưu dòng** đĩa mềm ở header chỉ hiện khi đang sửa và khóa
khi chưa dirty; Ghi sổ tự lưu dòng trước khi dirty); hoá đơn đã ghi sổ/huỷ tab chỉ đọc; header + tab
Hạng mục bút toán vẫn chỉ đọc với hoá đơn. Lượng hoá đơn lệch gia đình đơn hiện bằng dòng của đơn bị lệch trong bảng Đơn liên quan (tab Thông tin chung) tô cam cả hàng, bấm dòng mở đơn gốc để đưa về báo giá sửa lượng (khối cảnh báo chữ/nút điều hướng trên hoá đơn đã bỏ từ 2026-12-25 — xem mục 5). INV/BILL đã ghi sổ còn nợ hiện thêm
nút **Thanh toán** (`tabler-cash` → form tạo thanh toán chọn sẵn hoá đơn ở F-21) — nút Đối soát ở header
đã gỡ từ 2026-12-27 theo yêu cầu người dùng, chức năng chuyển xuống khối “Dư có chưa phân bổ”
liệt kê từng thanh toán kèm nút Thêm ngay dưới khối tổng cộng ở tab Chi tiết hoá đơn (xem bullet hoá đơn
ở mục 5); giao diện hoá đơn hiện không còn nút Hoàn trả ở header (đã gỡ tạm từ 2026-12-25; BE giữ nguyên các endpoint hoàn trả cho đường API/nội bộ — trả hàng đi qua phiếu trả kho ở F-19/F-20 với kho xác nhận, và chứng từ hoàn tường minh trên hoá đơn gốc đã ghi sổ qua đường reversal phía BE khi phần trả đã lập hoá đơn). Ở danh sách, icon xoá chỉ hiện trên dòng **đã huỷ**.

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
  vẫn chặn xoá. **Đính chính 2026-12-25 theo người dùng báo**: hoá đơn hỗn hợp cân bằng đã huỷ (ca thật id 69,
  `out_invoice`/`cancel`) hiện nút Xoá ở danh sách bút toán nhưng xoá báo `Only journal entries
  (move_type='entry') are handled here: 69`, còn trang chi tiết chỉ hiện Đưa về nháp — nay INV/BILL đã huỷ
  xoá được qua cùng endpoint: `JournalEntryService.delete` đưa INV/BILL/RINV/RBILL đã huỷ qua
  `DocumentReversalService.unlinkOrReverse("unlink")` (button_draft → unlink chuẩn, dọn quan hệ
  thuế/tag/liên kết dòng đơn bán/product_value) sau cùng rào dòng còn gắn payment/full-reconcile; chưa huỷ
  vẫn bị chặn “cancel it first”. FE chi tiết mở cổng nút Xoá cho INV/BILL đã huỷ (`cancel && (isManualEntry
  || isInvoice)`, gồm cả refund) nên cả danh sách lẫn chi tiết cùng xoá được; INV/BILL đã huỷ vẫn giữ cả
  nút Đưa về nháp như bút toán tay (refund đã huỷ giữ quy tắc chỉ Xoá như trước). **Đính chính tiếp về sửa số lưu (2026-12-25, ca S00001 xoá INV bổ sung rồi tạo lại sinh thừa +3 dưới bản BE cũ chưa nạp quy tắc dấu mới)**: huỷ/xoá INV/BILL/RINV/RBILL qua endpoint journal nay cũng sửa lại `qty_invoiced` lưu trên các đơn bị ảnh hưởng **ngay trong cùng transaction** — `JournalEntryService.cancel`/`delete` chụp id đơn (liên kết dòng phía bán + token `invoice_origin` hai phía) trước khi chứng từ rời lưới rồi gọi phép repair từ lưới chứng từ thật còn lại (`InvoiceService.repairSaleInvoicedQtyForOrders` / mirror mua) — trước đây huỷ/xoá không đụng số lưu nên số lưu lệch cho tới lần Tạo hoá đơn kế tiếp tự sửa ở nút bấm; chuyển nháp ⇄ ghi sổ không đổi số lưu (chứng từ vẫn trong lưới) nên không sửa ở hai chiều đó.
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
  thanh toán); tiền cũ dùng lại qua khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút **Thêm**
  từng thanh toán đã liên kết ≤ còn nợ — bổ sung 2026-12-27, xem bullet khối ở mục này) hoặc nút **Thanh toán**
  tạo chứng từ mới ở F-21. Bút toán tay/bút toán lương giữ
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
    Tổng cộng/Đã thanh toán/Còn nợ — nhãn còn nợ là “Còn phải trả” với BILL + tổng tiền bằng chữ khi có). **Từ 2026-12-27, ngay dưới khối tổng cộng này ở tab Chi tiết hoá đơn hiện khối dư chưa phân bổ** (thay nút Đối soát ở header — xem bullet khối này ở mục 5; tiêu đề “Dư có chưa phân bổ” với INV, “Dư nợ chưa phân bổ” với BILL như Odoo): từng thanh toán đã ghi sổ cùng tài khoản dòng kỳ hạn + cùng họ commercial partner và còn dư (chứng từ thanh toán bấm mở chi tiết F-21 / ngày / số sẽ đối soát) kèm nút **Thêm** từng hàng; chỉ hiện khi đang có ứng viên, thông báo kết quả/lỗi của lần Thêm hiện ngay trong khối (kể cả sau khi hoá đơn vừa đóng trọn và danh sách tự ẩn)). Không còn header hoá đơn (ngày hoá đơn/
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
    tiết từ BE. Từ 2026-12-26 ô thuế của dòng đã lưu bị disabled và nút Thêm dòng disabled khi hoá đơn đã có dòng đã lưu (đồng bộ hai khoá BE ở bullet “Hai khoá sửa dòng hoá đơn” trong mục này); hoá đơn chưa có dòng đã lưu vẫn thêm được dòng đầu, hàng mới muốn vào hoá đơn phải thêm trên đơn gốc rồi xác nhận lại hoặc lập hoá đơn mới từ đơn. **Tự điền theo sản phẩm như form Odoo** (bổ sung 2026-12-22 theo góp ý người dùng — trước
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
    đã giao và số đặt; BILL: luỹ kế trên dòng đơn mua so với đã nhận và số đặt, tra qua `invoice_origin`).
    **Phép so gom theo TỔNG trên mọi đơn gắn kèm hoá đơn theo từng sản phẩm** (đính chính 2026-12-23 theo
    góp ý người dùng — trước đây chỉ so với đơn gốc nên đơn bổ sung đã gắn vẫn bị báo vượt tiếp và bấm tạo
    lại sinh đơn trùng): INV cộng dòng đơn gốc qua `sale_order_line_invoice_rel` với dòng của đơn bổ sung
    gắn qua token `invoice_origin` đã bóc hậu tố " (đơn bổ sung)"/ghi chú dẫn xuất; BILL cộng dòng PO của
    đơn gốc + đơn bổ sung qua token đã bóc hậu tố, mốc luỹ kế cộng từ các BILL nhắc tới bất kỳ đơn gắn kèm
    nào (mỗi BILL tính một lần). Tổng các đơn đã khớp lượng hoá đơn thì hết cảnh báo vượt số đặt (dòng
    nút tạo đơn bổ sung cũng hết), `orderId/orderName` của cảnh báo giữ đơn gốc còn các số lượng là tổng.
    **Báo cả hai chiều từ 2026-12-23 theo góp ý người dùng** (trước đây chỉ báo chiều vượt khi tăng lượng):
    vượt đã giao/đã nhận hoặc vượt số đặt (`INVOICED_EXCEEDS_*`, kèm `excessQty`) lẫn thiếu so với phần đã
    giao/đã nhận khi giảm lượng dòng hoá đơn (`INVOICED_BELOW_DELIVERED`/`INVOICED_BELOW_RECEIVED`, kèm
    `shortageQty`). Mốc luỹ kế BILL cộng lượng hiện tại trên các BILL cùng đơn nên bắt cả sửa tay BILL
    tăng/giảm (đường sửa dòng không cập nhật `qty_invoiced` phía PO); refund không cảnh
    báo; dòng tay không liên kết trên hoá đơn chưa có dòng liên kết nào cũng không cảnh báo, nhưng trên hoá đơn
    đã neo vào đơn gốc thì lượng thêm tay — kể cả **mặt hàng mới chưa có trên đơn** (số đặt của sản phẩm đó
    trên mọi đơn gắn kèm = 0) — tính vào lượng đã lập hoá đơn hiệu dụng từ 2026-12-24 (ca thật
    INV/2026/00002 thêm Laptop trên đơn Ram S00002 trước đây `quantityWarnings=[]` vì dòng thêm không liên
    kết bị bỏ qua; nay phát sinh vượt đã giao + vượt số đặt đúng lượng thêm và đi cùng đường tạo đơn bổ sung
    đối ứng như vượt số lượng). Cảnh báo thuần hiển thị: không chặn Lưu/Ghi sổ, không đổi tồn kho/định giá — đúng tinh thần
    "hoá đơn là chứng từ kế toán,
    phiếu kho là chứng từ vật lý" của Odoo, chỉ thêm tín hiệu để người dùng đi giao/nhập thêm qua phiếu kho.
    **Nút xử lý đi kèm từng dòng cảnh báo (bổ sung 2026-12-23 theo góp ý người dùng, đối chiếu Odoo txu3
    form view + `fields_get`):** dòng vượt số đặt (`INVOICED_EXCEEDS_ORDERED`) kèm nút **“Tạo đơn bán/mua bổ
    sung”** → `POST /api/invoices/{id}/supplementary-order` (`InvoiceExcessOrderService` tính lại cảnh báo
    lúc gọi; không còn vượt/thiếu đối tác/chứng từ không phải INV/BILL thì bị từ chối kèm lý do): tạo đơn
    chỉ gồm đúng phần vượt từng sản phẩm (đơn giá + thuế chép từ dòng hoá đơn), xác nhận luôn nên phiếu
    giao/nhập sinh kèm, thành công mở thẳng đơn mới. Dòng vượt đã giao/đã nhận
    `INVOICED_EXCEEDS_DELIVERED`/`INVOICED_EXCEEDS_RECEIVED` — từ 2026-12-24 trang hoá đơn **dừng hiển thị** dòng này khi tổng đã lập hoá đơn không vượt tổng số đặt của gia đình (trong tổng đặt, hoặc đơn đối ứng/bổ sung đã gánh đủ phần vượt nhưng chưa giao/nhập): việc giao/nhập đã gắn với đơn và phiếu kho chờ của đơn đó nên không lo đơn không được giao/nhập đúng, còn giữ cảnh báo chỉ dễ khiến người dùng tạo thêm đơn đối ứng thừa rất khó quản lý. Nút mở đơn qua `openOrderId/openOrderName` BE chọn (đơn đầu tiên trong gia đình còn phần đã lập hoá đơn chưa giao/nhập) chỉ còn là đường phòng thủ cho trường hợp tổng đã lập vượt tổng đặt mà BE không gửi dòng vượt-số-đặt cùng sản phẩm (trước đó dòng này hiện chữ + nút mở đơn; cùng sản phẩm có cả dòng vượt đã giao/đã nhận lẫn vượt số đặt thì FE ẩn dòng vượt đã giao/đã nhận, mỗi sản phẩm chỉ một dòng cảnh báo trên hoá đơn — dòng vượt số đặt mang nút tạo đơn bổ sung ngay trên cùng dòng). **Đơn bổ sung gắn thật vào hoá đơn** (đính chính
    2026-12-23 theo góp ý người dùng — trước đây chỉ nối token `invoice_origin` để hiện ở bảng Đơn liên
    quan): phía bán dòng hoá đơn liên kết thêm tới dòng đơn bổ sung và phần vượt chuyển từ `qty_invoiced`
    dòng đơn gốc sang dòng đơn bổ sung (sàn 0/trần số đặt dòng gốc; sửa dòng hoá đơn sau đó phân bổ delta
    tăng cho đơn gốc trước/giảm cho đơn bổ sung trước); phía mua phần vượt chuyển qua `qty_invoiced` dòng
    PO theo mốc hiệu dụng của cảnh báo; trạng thái hoá đơn của cả hai đơn tính lại; chiều ngược
    đơn→hoá đơn ở chi tiết Báo giá/Yêu cầu báo giá tra theo token đã bóc hậu tố (phía bán thêm đường ghi
    chú dẫn xuất cho đơn bổ sung cũ). Nhờ phép cảnh báo gom tổng ở đoạn trên, tạo xong thì dòng vượt số
    đặt tự hết khi tổng đã khớp và gọi lại endpoint bị từ chối không tạo đơn trùng — Odoo không có nút này trên hoá đơn (phần vượt ở Odoo
    phát sinh do giao/nhập thừa và được hoá đơn hoá qua trạng thái `upselling`/`has_overages` của đơn bán),
    đây là đường khép kín riêng của ERP cho ca sửa tay lượng hoá đơn. Dòng thiếu (`INVOICED_BELOW_*`) ban đầu
    **không kèm nút sinh chứng từ nào** (đổi 2026-12-23 theo quyết định không sao chép vòng ép tổng của Odoo —
    xem đoạn đối chiếu ngay dưới): hàng còn giữ thì dòng cam chiều thiếu thuần thông tin tiến độ để chống bỏ sót
    phần đã giao/đã nhận chưa lập hoá đơn. **Bổ sung 2026-12-24 theo góp ý người dùng**: khi hoá đơn đã ghi sổ
    có lượng nhỏ hơn lượng đã giao/đã nhận (đã sửa dòng xuống dưới phần đã giao/đã nhận, vd. hoá đơn 20 nhưng đã
    giao 25), dòng `BELOW_*` kèm nút **Hoàn hàng phần vượt (lượng chênh)** điền sẵn đúng `shortageQty` (vd. 5 —
    hiện ngay trên nhãn nút) mở hộp thoại hoàn chỉ phần vượt → `POST /api/invoices/{id}/return-excess`: BE tính
    lại phần vượt tại thời điểm gọi (vật lý còn lại trên phiếu DONE gốc − lượng hoá đơn ròng theo sản phẩm) và
    chỉ sinh phiếu trả kho **đã xác nhận** đưa phần vượt về kho — không sinh chứng từ hoàn/chứng từ tiền vì hoá
    đơn đã phản ánh đúng số lượng còn mua (sinh nữa là trừ trùng lần hai, đúng cấm kỵ ở đoạn đối chiếu dưới);
    kèm nút mở đơn gốc để đưa về báo giá sửa lượng khớp hoá đơn rồi xác nhận lại (sinh lại đúng phần chưa
    giao) ngay trên cùng dòng. Sau hoàn hàng, tiền thu thừa nếu có (hoá đơn đã thanh toán trước khi sửa dòng gỡ
    đối soát) xử lý qua đối soát/thanh toán lại cho hoá đơn đã sửa bằng các nút sẵn có. Nút chỉ hiện ở hoá đơn
    đã ghi sổ, khi cảnh báo có `productId` và `shortageQty > 0` (BE vẫn chặn hoá đơn nháp/quá phần vượt). **Supersede 2026-12-25 theo góp ý người dùng (lượt mới nhất — thay toàn bộ cách hiện cảnh báo/nút ở đoạn trên)**: trang hoá đơn **bỏ hẳn khối cảnh báo chữ + nút điều hướng** ở cả hai chiều (vượt/thiếu) — thay vào đó **dòng của đơn bị lệch trong bảng Đơn liên quan (tab Thông tin chung) hiện chữ cam cả hàng** (màu text `warning.main` toàn hàng + tên đơn đậm — màu chữ chứ không tô nền hàng, sửa 2026-12-25 theo góp ý người dùng; đơn lệch = đơn có cảnh báo BE neo vào qua `orderId`/`openOrderId`), bấm dòng vẫn mở chi tiết đơn như thường để đưa về báo giá sửa lượng rồi xác nhận lại. **Giao diện hoàn hàng tạm gỡ khỏi trang hoá đơn** (nút Hoàn trả ở header + hộp thoại Hoàn trả + hộp thoại Hoàn hàng phần vượt đã bỏ khỏi FE trang này; BE giữ nguyên endpoint/service cho một trang khác sau này). BE vẫn tính `quantityWarnings` như cũ — FE chỉ dùng để tô cam dòng đơn, không hiện chữ cảnh báo nào. **Tinh chỉnh 2026-12-25 theo góp ý người dùng**: chỉ lệch **số đặt** mới tô cam (BE thêm mã `INVOICED_BELOW_ORDERED` cho chiều đặt lớn hơn hoá đơn bên cạnh `INVOICED_EXCEEDS_ORDERED` chiều ngược lại; lệch với đã giao/đã nhận không còn tô cam vì đó là tiến độ giao/nhập bình thường khi đơn↔hoá đơn vẫn khớp), và ô “Đã lập hoá đơn” trên **trang đơn** cũng cam khi lệch số đặt ở cả hai chiều (trước chỉ cam chiều vượt đặt nên đặt > hoá đơn không thấy cảnh báo). **Đính chính tiếp 2026-12-25 theo góp ý người dùng (lệch tính trên tổng hợp có dấu của mọi hoá đơn liên quan — thay mốc `qty_invoiced` lưu)**: phép lệch nay so trên lưới ròng cộng từ **chứng từ thật** trên mọi hoá đơn liên quan đơn theo từng sản phẩm, có dấu theo tính chất loại chứng từ (INV/BILL cộng lượng như lưu, RINV/RBILL phủ định lượng ĐÃ LƯU — đính chính dấu 2026-12-25 ca S00001: chứng từ hoàn ròng hỗn hợp lưu dòng âm sẵn nên phủ định cho contribution đúng chiều cân bằng, vd. RINV/2026/12/0003 lưu Laptop −1 đóng góp (+1) chứ không (−1) như quy tắc trừ trị tuyệt đối cũ; chứng từ đã huỷ không tính; phát hiện qua `invoice_origin` nhắc tên đơn trong gia đình + liên kết dòng đơn↔dòng hoá đơn + bao đóng `reversed_entry_id` hai chiều) — vd. INV 25 + RINV 1 cho lưới 24 khớp đặt 24 thì không cam, INV 25 không có RINV thì lưới 25 lệch đặt 24 → `INVOICED_EXCEEDS_ORDERED` tô cam dòng đơn; ca thật INV/2026/00001 (hoá đơn thật 25/đặt 24 nhưng `qty_invoiced` lưu 24 do RINV đã xoá không cộng lại) trước đây im lặng sai nay báo đúng. Trang của chính refund vẫn không phát cảnh báo (refund chỉ tham gia lưới khi xem hoá đơn gốc).
    **Đối chiếu hành vi ép tổng của Odoo (đo trực tiếp trên txu3 SaaS 20.1 ngày 2026-12-23 bằng RPC, probe
    `E:\Data\Project\erp\tmp-run\probe_odoo_inv_qty_20261223.py`, dữ liệu tạm đã dọn sạch sau thử):** đơn 2 cái
    lập hoá đơn nháp 2 rồi sửa tay lượng trên hoá đơn lên 3 → dòng đơn `qty_to_invoice=-1`, trạng thái đơn vẫn
    `to invoice` nên nút **Create Invoice** trên đơn hiện; bấm nút đó hệ thống sinh **chứng từ hoàn
    (`out_refund`/RINV) 1 cái** (wizard gọi `_create_invoices(final=True)`, move tổng âm bị đổi thành refund)
    để tổng ròng quay về 2. Ngược lại sửa hoá đơn xuống 1 → cùng nút sinh **hoá đơn bổ sung 1 cái**, tổng quay
    về 2. Tức Odoo cho sửa lượng hoá đơn nháp nhưng dùng số dư có dấu so với đơn để ép mọi lần sửa trở về đúng
    tổng ban đầu bằng chứng từ đối ứng.
    **Vì sao cách ép đó vô lý trong đời thực:** cùng một lần sửa lượng mang ý định nghiệp vụ thật khác nhau mà
    số dư không phân biệt được — tăng lượng vì khách mua thêm và đã trả thêm tiền thì việc cần làm là tạo
    đơn/phiếu giao phần tăng, không phải RINV hoàn lại tiền phần khách vừa mua; giảm lượng vì khách trả bớt
    hàng thì việc cần làm là nhận lại hàng + hoàn tiền phần đã lập hoá đơn thừa, không phải lập hoá đơn mới
    buộc khách trả phần vừa bớt; giảm lượng vì lập hoá đơn từng phần theo tiến độ thì phần đã giao chưa lập
    hoá đơn chỉ là chênh lệch thời điểm bình thường. Ép khôi phục tổng cũ khiến quyền sửa hoá đơn nháp thành
    hình thức: sửa được nhưng làm theo gợi ý của hệ thống là quay lại đúng trạng thái người dùng vừa bỏ, lại
    sinh thêm chứng từ thừa gây nhiễu đối soát/công nợ. Nói gọn: Odoo hứa cho sửa hoá đơn để đáp ứng nhu cầu thật, nhưng ngay sau đó phía đơn lại cho phép tạo chứng từ kế toán đi lấp lỗ trống đã sửa — đi một vòng quay về đúng số cũ, tạo thêm một đống chứng từ rác đối ứng, trong khi nhu cầu thật (mua thêm hàng bằng hoá đơn sẵn có) vẫn chưa được phục vụ vì không có đơn/phiếu nào giao thêm phần tăng. Đã cho cập nhật hoá đơn thì hệ thống phải thể hiện đúng nhu cầu phát sinh từ lần cập nhật đó, chứ không phủ định nó.
    **Cách ERP xử lý theo ý định (khác Odoo có chủ đích; bán/mua đối xứng — dưới đây viết theo bán, mua đổi
    giao↔nhận, đơn bán↔đơn mua, chứng từ hoàn mua tương ứng):** với hoá đơn tăng, ERP lấy hoá đơn làm gốc của nhu cầu thật có thể phát sinh (khách mua thêm qua hoá đơn sẵn có): sửa tăng lượng hoá đơn nháp không bị hệ thống tự phủ định, nó phát sinh yêu cầu lập thêm đơn/phiếu kho để giao/nhập phần tăng — nhưng chứng từ đối ứng chỉ sinh khi người dùng chủ động xác nhận bằng nút trên dòng cảnh báo; ngược lại tăng vô lý/nhầm thì hệ thống chỉ cảnh báo để người dùng sửa lại hoá đơn (cách “mở” hai nhánh, chi tiết ở (1)/(2) và nhánh còn lại ngay dưới (2)). (1) *Tăng có chủ đích trong tổng số đặt nhưng vượt đã giao (nhánh “mở” của hoá đơn tăng):* lấy lượng hoá đơn mới làm gốc của nhu cầu mua thêm rồi mới đi giao nốt phần tăng — trang hoá đơn từ 2026-12-24 **không còn hiện cảnh báo vượt đã giao** trong trường hợp đã có đơn đối ứng đủ lượng hoá đơn (tổng đã lập không vượt tổng đặt) mà chưa giao — việc giao đã gắn với đơn và phiếu chờ/backorder của đơn đó (`openOrderId` BE chọn vẫn là đích mở phòng thủ ở các đường khác); chỉ khi tổng đã lập vượt tổng đặt thì dòng vượt số đặt mang nút tạo đơn bổ sung mới xuất hiện (phía trang đơn ô “Đã lập hoá đơn” hiện tổng lượng hoá đơn hiện tại của cả gia đình gắn kèm và chỉ tô cam khi tổng đó vượt tổng số đặt của gia đình, không banner và không nút tạo đơn bổ sung — nút tạo đơn nằm trên trang hoá đơn); không RINV. (2) *Tăng có chủ đích vượt tổng số đặt (nhánh “mở” của hoá đơn tăng):* giữ nút tạo đơn
    bổ sung trên dòng `EXCEEDS_ORDERED` như trên — đơn mới đúng phần vượt đã xác nhận kèm phiếu giao, gắn
    thật vào hoá đơn; khách trả tiền phần tăng và được giao đủ phần tăng, tổng các đơn khớp thì cảnh báo tự
    hết. *Nhánh còn lại khi hoá đơn tăng:* nếu lần tăng là vô lý/nhầm lẫn (nhập thừa, sơ suất) thì người dùng không bấm các nút trên — hệ thống chỉ giữ cảnh báo không tự sinh chứng từ nào, người dùng sửa lượng trên hoá đơn nháp về đúng số liệu ban đầu thì cảnh báo tự hết; hoá đơn chỉ là gốc của nhu cầu tăng khi người dùng xác nhận ý định mua thêm bằng chính nút tạo đơn trên dòng cảnh báo. Phía trang chi tiết đơn gốc không hiện banner hay nút tạo đơn bổ sung (ô “Đã lập hoá đơn” hiện tổng lượng hoá đơn hiện tại của cả gia đình và chỉ tô cam khi tổng đó vượt tổng số đặt của gia đình; tổng đã khớp thì không tô cam) — nút tạo đơn bổ sung nằm ngay trên dòng cảnh báo duy nhất của sản phẩm ở trang hoá đơn, không cần sang trang đơn để tạo. (3) *Giảm nhưng hàng vẫn bán (lập hoá đơn từng phần):* dòng `BELOW_*` chỉ là thông tin tiến độ; khi
    nào cần lập tiếp thì dùng nút Tạo hoá đơn bán hàng ở chi tiết đơn (F-18) cho phần đã giao còn thiếu lúc
    đó — hệ thống không ép lập ngay và không sinh chứng từ nào. (4) *Giảm vì trả hàng:* làm phiếu trả hàng ở
    F-20 để lượng đã giao giảm theo phần trả; tiền xử lý theo trạng thái chứng từ — hoá đơn nháp đã sửa giảm
    trước khi ghi sổ thì phiếu trả là đủ (phần trả chưa từng lập hoá đơn nên không có gì hoàn theo chứng từ);
    hoá đơn gốc **đã ghi sổ còn nguyên lượng** và phần trả đã được lập hoá đơn thì tạo chứng từ hoàn tường
    minh trên hoá đơn gốc bằng đường reversal sẵn có `POST /api/invoices/{id}/reversal` (endpoint giữ
    nguyên), sửa lượng trên RINV đúng phần trả rồi Ghi sổ + Thanh toán hoàn (nút Thanh toán hiện trên chứng
    từ hoàn đã ghi sổ còn nợ; form tạo thanh toán nạp thêm `out_refund`/`in_refund` vào bộ chọn hoá đơn) —
    đây là hành động độc lập do nghiệp vụ trả hàng thật phát sinh, không gắn với dòng cảnh báo trên hoá đơn
    đã sửa giảm và không bao giờ chép dòng đã giảm để trừ trùng lần hai như nút cũ (nút cũ + handler FE đã gỡ
    2026-12-23). Hoá đơn đã ghi sổ không sửa trực tiếp được lượng (chỉ nháp sửa dòng; muốn đổi phải đưa về
    nháp/huỷ theo vòng đời mục 3/5 hoặc chứng từ hoàn tường minh như trên). Lỗi BE của nút tạo đơn bổ sung
    hiện nguyên văn ở dòng lỗi dưới header như các thao tác khác.
  - **Nút Tạo hoá đơn trên trang đơn sinh chứng từ ròng theo số dư đơn↔hoá đơn (bổ sung 2026-12-25 theo góp ý người dùng — bám hành vi Odoo 20.1 đo trực tiếp trên txu3 live bằng RPC, probe `E:\Data\Project\erp\tmp-run\probe_odoo_mixed_inv_20261225.py` + `probe_odoo_mixed2_20261225.py`, dữ liệu tạm đã dọn sạch)**: câu hỏi “vừa có lượng tăng vừa có lượng giảm thì có sinh cùng lúc INV và RINV không” có câu trả lời đo trực tiếp là **không** — một lần bấm nút Create Invoice/Create Bill trên đơn sinh đúng **một** chứng từ chứa mọi dòng có số dư với **lượng có dấu** (`qty_to_invoice` của từng dòng); tổng chứng từ (gồm thuế) **dương hoặc bằng 0** thì là INV/BILL (kể cả ca tổng bằng 0 vẫn sinh INV tổng 0 với hai dòng +1/−1), tổng **âm** thì chứng từ đổi loại thành chứng từ hoàn RINV/RBILL (`action_switch_move_type`: lượng và thành tiền dòng đảo dấu, Nợ/Có từng dòng giữ hình dạng hoá đơn, tổng header trình bày trị tuyệt đối, `reversed_entry_id` không đặt). Sau khi bấm, `qty_invoiced` từng dòng khép đúng về mốc (recompute từ dòng INV cộng, dòng RINV trừ theo lượng đã đảo) và trạng thái đơn về `invoiced`. Số dư được tính theo **chính sách của sản phẩm** như Odoo: bán — `invoice_policy='order'` (mặc định; Laptop/Ram ở txu3 và ERP đều `order`) tính theo **số đặt − đã lập hoá đơn**, `'delivery'` tính theo đã giao − đã lập hoá đơn; mua — `purchase_method='purchase'` theo số đặt, `'receive'` (Laptop/Ram) theo đã nhận − đã lập hoá đơn; sản phẩm không có template (dữ liệu cũ/test) giữ phép lai cũ của ERP (đã giao/đã nhận nếu có, ngược lại số đặt). ERP áp đúng cơ chế này vào hai endpoint cũ (`POST /acc/sale-orders/{id}/create-invoice`, `POST /acc/purchase-orders/{id}/create-bill` — không đổi đường dẫn/response): cả hai chiều số dư đều vào cùng một chứng từ nháp (âm ghi Nợ phía bán/ngược lại phía mua, dòng công nợ theo tổng ròng, phần dư dòng công nợ trị tuyệt đối), tổng âm đổi thành `out_refund`/`in_refund` với lượng dòng đảo dấu và nhận dãy số hoàn riêng khi ghi sổ (`RINV/…`/`RBILL/…`), `qty_invoiced` dòng đơn cộng số dư có dấu và trạng thái lưu tính theo luật Odoo tương ứng từng phía (bán: còn số dư → `to invoice`, hết số dư mà đủ số đặt → `invoiced`, hết số dư theo mốc giao nhưng thiếu số đặt → `no`; mua: còn số dư → `to invoice`, hết số dư → `invoiced`). Định giá lúc ghi sổ (`generateValuationLinesOnPost`) đảo chiều cặp COGS/pdiff **theo dấu lượng của từng dòng** (XOR với chiều loại chứng từ) để dòng lượng âm trong chứng từ ròng không sinh COGS ngược sai; dòng dương giữ nguyên hành vi cũ. Trạng thái hoá đơn ở DTO đơn nay là **hiệu lực suy lúc đọc** (mapper tính lại từ số dư từng dòng như trường tính `invoice_status` của Odoo, thay giá trị lưu) nên nút Tạo hoá đơn trên trang đơn hiện đúng khi còn chênh lệch ở bất kỳ chiều nào — kể cả khi sửa lượng đơn xuống dưới đã lập hoá đơn (trước đây trạng thái lưu `invoiced` ẩn nút) — và ẩn khi khớp nhau. FE nay còn **tự tính chênh lệch ngay từ số lượng trên dòng đã lưu của đơn** (số đặt ≠ đã lập hoá đơn trên chính dòng) để hiện nút kể cả khi BE 8080 chưa nạp bản có phép suy trạng thái (BE vẫn là chủ chốt khi bấm: số dư theo chính sách sản phẩm; riêng phía mua `receive` bấm trước khi phiếu trả đã xác thực làm giảm đã nhận sẽ bị từ chối không có số dư theo mốc đó). Lượt kiểm chứng tiếp cùng ngày (2026-12-25): BE 8080 đã chạy lại bằng `erp.jar` mới (tiến trình IntelliJ cũ đã dừng — muốn chạy lại từ IntelliJ thì dừng tiến trình jar trước), DOM thật qua CDP: đơn bán sửa còn 1 dưới đã lập hoá đơn 2 hiện nút và bấm vào mở thẳng chứng từ hoàn nháp `out_refund` 15.400.000 (đơn khép về INVOICED 1/1); đơn mua tương tự (đặt 1/đã lập 2) hiện nút qua phép tự tính tại FE; đơn khớp nhau S00001 không hiện nút. Phân biệt với đường sửa tay hoá đơn ở các đoạn trên: cách “mở” hai nhánh cho lần sửa lượng trên hoá đơn nháp **không đổi** (hoá đơn tăng/giảm tay vẫn không tự sinh chứng từ đối ứng); nút trên trang đơn là hành động tường minh của người dùng để khép chênh lệch đơn↔hoá đơn phát sinh từ việc sửa lượng trên đơn rồi xác nhận lại — đúng tình huống đo trên Odoo. Kiểm chứng lượt này: `InvoiceServiceTest` 7/7 (thêm 2 ca hỗn hợp tổng dương/âm) + `PurchaseOrderServiceTest` 33/33 (thêm 2 ca mirror) + `InvoiceLineEditServiceTest` 16/16 + `SaleOrderServiceTest` 29/29 xanh; live BE tạm 18090 (đã tắt): đơn bán Laptop2/Ram2 lập INV rồi sửa đơn còn Laptop1/Ram3 → DTO `TO_INVOICE` → bấm Tạo hoá đơn được **một** `RINV/2026/12/0001` đã ghi sổ (tổng 10.120.000, Laptop +1 Nợ 14tr/Ram −1 Có 4,8tr, COGS Ram Nợ 632/Có 152 3,8tr đúng chiều, `qty_invoiced` khép 1/3, trạng thái INVOICED); đơn mua đối xứng qua phiếu trả/nhập bổ sung đã xác thực → **một** `RBILL/2026/12/0001` (7.700.000, Laptop +1 Có 11tr/Ram −1 Nợ 4tr). Dữ liệu test dọn khỏi DB chung, quant khôi phục đúng snapshot. Lưu ý: chứng từ hoàn sinh theo đường này (`reversed_entry_id` trống, đúng Odoo đo được) nay hiện trong mục hoá đơn của tab Chứng từ liên quan trên trang đơn cùng INV (mapper DTO đơn gồm cả RINV/RBILL từ đính chính cộng lưới có dấu 2026-12-25, và FE bỏ lọc refund khỏi bảng này cùng ngày theo góp ý người dùng — lượt cộng lưới trước đó đã lọc refund khỏi bảng khiến RINV cân bằng bị ẩn, đã sửa); trước đính chính này chứng từ hoàn đường này chỉ mở thẳng từ điều hướng sau khi bấm nút hoặc trang Bút toán. **Đính chính tiếp 2026-12-25 theo góp ý người dùng (cổng nút theo lưới có dấu + BE sửa số lưu lệch)**: nút Tạo hoá đơn trên trang đơn nay còn hiện khi **tổng hợp có dấu** z của mọi INV/RINV liên quan đơn (đúng phép cộng THEO TỪNG HOÁ ĐƠN ở ô Đã lập hoá đơn, vd. “25 + (-1) = 24”) lệch tổng số đặt gia đình, kể cả khi `invoiceStatus` hiệu lực theo `qty_invoiced` lưu đã về `invoiced` (số lưu khớp giả sau khi chứng từ hoàn bị huỷ/xoá — trước đây hai cổng theo số lưu đều im lặng nên đơn lệch lưới thật mà không có nút); bấm nút khi số dư theo số lưu đều bằng 0 thì BE sửa lại `qty_invoiced` trên dòng đơn từ lưới chứng từ thật (INV cộng/RINV trừ, đã huỷ không tính) rồi mới tính số dư, sinh đúng chứng từ cân bằng và khép số lưu về mốc. Từ đính chính lưới-theo-từng-hoá-đơn cùng ngày (ca S00001): khi lưới gia đình đã tải, cổng nút ở FE dùng DUY NHẤT lưới này (net z ≠ tổng đặt gia đình — cùng điều kiện tô cam của ô), các cổng theo `invoiceStatus`/số lưu riêng của đơn chỉ còn áp trước khi lưới tải xong. **Đính chính tiếp 2026-12-25 theo góp ý người dùng (ca hỗn hợp lệch số lưu — S00001 thật)**: cổng sửa số lưu trên BE nay áp ở **mọi** lần bấm Tạo hoá đơn trước khi tính số dư (bán `InvoiceService` + mua mirror), không chỉ khi mọi số dư theo số lưu đều bằng 0 như lượt kề trên — ca hai dòng lệch ngược chiều so với lưới INV+RINV (đặt Laptop 26/Ram 46, lưới thật 25/47 cần +1/−1) nhưng số lưu Laptop lệch −1 (24 sau khi RINV cũ bị xoá) trong khi Ram đã có số dư −1 theo số lưu trước đây bỏ qua bước sửa (danh sách dòng lập hoá đơn không rỗng) nên sinh +2 Laptop/−1 Ram (nháp id 69 trên S00001) và đơn vẫn lệch sau chứng từ cân bằng; nay sửa số lưu từ lưới chứng từ thật trước (phân bổ theo gia đình đơn theo id tăng dần, chỉ ghi lên đơn đang bấm) rồi mới tính số dư nên sinh đúng +1/−1, đơn chưa có chứng từ hoặc số lưu đã khớp là no-op theo sản phẩm. Kiểm chứng: `InvoiceServiceTest` 9/9 + `PurchaseOrderServiceTest` 35/35 (mỗi phía thêm ca hỗn hợp lệch số lưu, trước sửa fail tổng 100 thay vì 200) + các bộ liên quan 108 xanh; **cần restart JVM BE chính 8080 bằng jar mới**.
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
    payment đã ghi sổ nhận tên từ bút toán; mã `PAY…` chỉ là mã tạm lúc nháp phía BE). Dòng thanh toán bấm mở được về chi tiết **Chứng từ thanh toán** (`/accounting/customer-payments/{paymentId}`, F-21). Cần gắn lại tiền cũ thì dùng khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (mọi payment cùng khách/tài khoản còn dư, nút Thêm từng hàng — bổ sung 2026-12-27) hoặc màn hình Đối soát (F-16) cho các cặp dòng còn mở khác. *Đơn liên quan*: **bảng** ngay dưới bảng Thanh toán liên quan trong cùng
    khối hoá đơn, cấu trúc giống bảng thanh toán (cột Số đơn bán/mua | Ngày đặt hàng | Khách hàng/Nhà cung cấp |
    Tổng tiền | Trạng thái): đơn bán tra qua dòng hoá đơn (`sale_line_ids` phía Odoo, DTO
    `relatedOrders`), đơn mua tra qua `invoice_origin` (DTO `relatedPurchaseOrders`, gồm chuỗi nhiều tham chiếu
    cách nhau bởi dấu phẩy như trường origin của Odoo). Bấm cả dòng mở thẳng **chi tiết Báo giá**
    (`/demo/baogia/{orderId}`, F-18) hoặc **Yêu cầu báo giá** (`/demo/yeucaubaogia/{id}`, F-17); dòng thiếu id thì
    không bấm được. Không có đơn nào khớp thì hiện `invoiceOrigin` dạng chữ như trước (“Chưa có đơn liên quan.” khi
    trống cả origin). Các cột ngày đặt/đối tác/tổng tiền/trạng thái lấy từ `RelatedOrder{dateOrder, partnerName,
    amountTotal, state}` phía BE; bản BE cũ chưa restart thiếu các cột này thì FE hiện “—” thay vì lỗi.
- **Khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn thay nút Đối soát ở header (bổ sung 2026-12-27 theo yêu cầu người dùng)**: hoá đơn/bill đã ghi sổ còn nợ tải `GET /api/payments/reconcile/invoice-payments?invoiceId=` (nguồn phụ — lỗi chỉ ẩn khối) và liệt kê ngay dưới khối tổng cộng mọi khoản dư chưa phân bổ **bám widget outstanding credits/debits của Odoo** (`_compute_payments_widget_to_reconcile_info`, đo live txu3 2026-12-27 bằng probe `tmp-run/probe_odoo_unalloc_synth_20261227.py` + `probe_odoo_unalloc_synth2_20261227.py` + `probe_odoo_unalloc_partial_20261227.py`): mọi payment đã ghi sổ (cả bút toán) mà dòng công nợ cùng **tài khoản** với dòng kỳ hạn của hoá đơn, cùng **họ commercial partner** (đối tác cha/con cùng gốc đều khớp — ERP lưu đúng đối tác đã chọn trên dòng nên BE nghiệm theo gốc `parent_id`, Odoo chuẩn hoá dòng thanh toán về commercial partner), **trái dấu** với dòng kỳ hạn (INV: dòng Có 1311; BILL: dòng Nợ 3311) và còn residual suy từ balance − partial — **không yêu cầu payment đã liên kết với hoá đơn qua `account_move__account_payment`** (tạm ứng chưa gán hoá đơn nào, tiền thừa còn sót sau khi trả hoá đơn khác, payment đã gỡ đối soát đều hiện; ca thật txu3 BILL/2026/08/0002 hiện PBNK1/2026/00002 dư 209.000.000 dù `invoice_ids=[]`), **không chặn theo độ lớn** (thanh toán thừa hiện đủ residual — đo live: dư 2.977 hiện trọn trên hoá đơn nợ 2.200), **không loại payment đã có partial với chính hoá đơn** (hiện phần residual còn lại — đo live: partial 500 xong vẫn hiện dư 2.700 áp vào nợ còn 1.700); payment nháp/khác đối tác/khác tài khoản/sai dấu/đã đối soát trọn và payment không đối tác (khi hoá đơn có đối tác) bị loại như miền domain của Odoo. Thứ tự hàng như `account.move.line._order` của Odoo (ngày dòng giảm dần, rồi tên chứng từ giảm dần, rồi id) — bản đầu cùng ngày chỉ lấy payment đã liên kết ≤ còn nợ đã bị lượt này thay thế theo yêu cầu bám Odoo. Tiêu đề khối theo chiều như Odoo: “Dư có chưa phân bổ” với INV, “Dư nợ chưa phân bổ” với BILL (câu Alert đầu trang phía BILL cũng đổi theo). Mỗi hàng: chứng từ thanh toán (bấm mở chi tiết F-21), ngày thanh toán, số sẽ đối soát (= min(residual dòng thanh toán, residual hoá đơn) do BE suy — thanh toán thừa hiện số áp một phần này ở cột tiền, số dư trọn vẫn nằm ở `amountResidual` trong API) và nút **Thêm** (khoá mọi hàng khi đang gửi một hàng, spinner ở hàng đó). Bấm Thêm gọi `POST /api/payments/reconcile/invoice-payment {invoiceId,paymentId}`: BE tính số áp dụng tại thời điểm gọi = min(residual hoá đơn, residual dòng thanh toán), kiểm lại cùng tài khoản dòng kỳ hạn + cùng họ commercial partner (không kiểm liên kết, không từ chối thanh toán thừa, không chặn payment đã có partial với hoá đơn), rồi áp đúng số đó qua overload chỉ định số tiền của `ReconciliationService.reconcile` — thanh toán thừa áp một phần đóng hoá đơn, phần thừa ở lại trên dòng thanh toán và hiện ở hoá đơn sau cùng khách (đo live txu3: dư 2.977 áp 2.200, thừa 777 hiện ở hoá đơn kế tiếp); đóng trọn phía hoá đơn thì gắn full-reconcile + đồng bộ trạng thái như đường đăng ký; thành công FE nạp lại hoá đơn từ BE (còn nợ/dải băng/bảng liên quan đồng bộ, danh sách tải lại theo số còn nợ mới) và hiện thông báo xanh kèm số đã áp ngay trong khối, lỗi BE hiện nguyên văn màu đỏ trong khối. Hoá đơn đã đóng trọn bằng một lần Thêm thì danh sách tự ẩn nhưng thông báo kết quả vẫn hiện. Nút Đối soát ở header và probe `open-items?invoiceId=` (chế độ ứng viên khớp-nhất cho màn Đối soát tay) không còn dùng từ trang hoá đơn; chế độ ứng viên ở BE/F-16 giữ nguyên cho đường `?invoiceId=` trực tiếp. Phía BILL đối xứng (payment ghi Nợ 331 đối soát dòng phải trả Có).
- **Thiết kế lại tăng lượng + hoàn trả từ hoá đơn (2026-12-24 theo góp ý người dùng — supersede đường sửa dòng tại chỗ ở bullet hoá đơn phía trên; riêng phần (a) Thêm đơn hàng/tắt sửa dòng đã bị lượt mới cùng ngày supersede ngược lại — xem bullet ngay dưới)**: FE **tắt hẳn sửa trực tiếp hàng hoá/số lượng trên hoá đơn** — tab Chi tiết hoá đơn chỉ đọc ở mọi trạng thái, nút Lưu dòng và bước tự lưu dòng trước Ghi sổ đã gỡ; endpoint `PUT /api/invoices/{id}/lines` giữ cho đường nội bộ của BE (cắt chứng từ hoàn khi hoàn trả, tăng lượng khi thêm đơn). Ba đường thay thế: (a) *Thêm đơn hàng trên hoá đơn NHÁP có chủ đích* — nút header `tabler-plus` mở hộp thoại chọn sản phẩm/số lượng thêm (đơn giá/thuế tuỳ chọn; trống thì BE chép từ dòng hoá đơn hiện tại của sản phẩm hoặc resolve mặc định sản phẩm; chọn sản phẩm tự tải thuế của sản phẩm theo chiều như lưới cũ) → `POST /api/invoices/{id}/additional-order`: BE tạo + xác nhận đơn bán/mua bổ sung đúng các dòng thêm, tăng lượng tương ứng trên hoá đơn nháp và gắn thật đơn mới vào hoá đơn (liên kết dòng + chuyển `qty_invoiced` phía bán / `qty_invoiced` đơn bổ sung phía mua + token origin) trong cùng transaction nên hoá đơn và đơn không còn chênh lệch để cảnh báo tiếp; FE nạp lại chi tiết + dòng thông báo xanh dưới header. Hoá đơn đã ghi sổ không thêm đơn trực tiếp được (phần vượt đã lập hoá đơn vẫn đi bằng nút tạo đơn bổ sung trên dòng cảnh báo `EXCEEDS_ORDERED` + hoá đơn bổ sung riêng khi cần thu tiền thêm). Sửa sai lượng trên hoá đơn nháp độc lập: huỷ hoá đơn nháp rồi tạo lại từ đơn (đường chuẩn sinh hoá đơn từ đơn đã xác nhận). (b) *Hoàn trả từ hoá đơn* — hoá đơn là chứng từ bao phủ: nút **Hoàn trả** chỉ hiện khi `GET /{id}/return-eligibility` trả `eligible` (INV/BILL đã ghi sổ + thanh toán đủ suy từ đối soát thật + hàng đã giao/đã nhận còn chưa hoàn qua gia đình đơn gắn kèm; số có thể trả theo sản phẩm = min(lượng hoá đơn − đã hoàn trước qua chứng từ hoàn, lượng vật lý DONE − phiếu trả trước của từng phiếu gốc)); hộp thoại liệt kê các dòng có thể trả (mặc định điền đúng số có thể trả, giảm xuống khi trả một phần, bỏ/thêm lại dòng được, lý do tuỳ chọn) với trần từng dòng hiển thị ngay trên hộp → `POST /{id}/return`: BE tính lại mọi điều kiện tại thời điểm gọi (quá số có thể trả/chưa thanh toán đủ/chưa giao đều chặn, rollback toàn bộ, không sinh nửa vời), sinh phiếu trả kho **đã xác nhận** từ từng phiếu giao/nhập gốc (phía bán → phiếu nhập trả ở F-19, phía mua → phiếu giao trả ở F-20) và chứng từ hoàn **đã ghi sổ** đúng lượng trả; FE đóng hộp, nạp lại hoá đơn và hiện liên kết mở chứng từ hoàn + phiếu trả kho ngay dưới header. **Hoàn tiền ngay trong cùng lần hoàn trả (bổ sung 2026-12-24 theo góp ý người dùng — trước đây chỉ sinh phiếu trả kho + chứng từ hoàn Nợ 511/33311–Có 1311 mà thiếu hẳn bút toán hoàn tiền cho khách, tiền chỉ đi qua nút Thanh toán tách riêng trên chứng từ hoàn nên dễ sót)**: hộp thoại có công tắc **Hoàn tiền cho khách hàng ngay** (phía mua: Hoàn tiền từ nhà cung cấp ngay; mặc định BẬT) kèm ô chọn Sổ tiền hoàn (chỉ sổ bank/cash, mặc định sổ đầu tiên), Ngày hoàn tiền (mặc định hôm nay) và Số tiền hoàn tuỳ chọn (trống = toàn bộ số tiền chứng từ hoàn sẽ sinh gồm thuế, nhập nhỏ hơn = hoàn tiền từng phần qua tài khoản đã chọn, phần còn lại trả sau qua nút Thanh toán trên chứng từ hoàn); xác nhận gửi kèm `refundPayment{journalId,paymentDate,amount?}` — BE tạo + ghi sổ + đối soát chứng từ thanh toán trên chính chứng từ hoàn trong cùng transaction (phía bán payment outbound **Nợ 1311 / Có tiền** đối soát dòng Có 1311 của chứng từ hoàn nên chứng từ hoàn về đã thanh toán/đã trả một phần đúng số tiền hoàn, phía mua đối xứng inbound Nợ tiền/Có 3311; thiếu sổ tiền bị chặn sớm ngay trên hộp trước khi sinh phiếu/chứng từ, lỗi sổ loại/số tiền vượt còn nợ ở BE rollback toàn bộ) rồi FE nạp lại hoá đơn, dòng thông báo xanh nêu chứng từ hoàn tiền đã ghi sổ + đối soát kèm nút mở chứng từ hoàn tiền ở F-21. Tắt công tắc thì không gửi `refundPayment` — giữ đường cũ **tiền hoàn đi qua chứng từ thanh toán của chính chứng từ hoàn** (nút Thanh toán trên chứng từ hoàn đã ghi sổ còn nợ, chọn tài khoản tiền khi trả như refund thường lệ) — không nhánh nào tự động rút tiền hay đối trừ ngầm với thanh toán gốc khách đã trả; hoá đơn gốc giữ nguyên lịch sử và `qty_invoiced` dòng đơn không đụng. (c) *Cổng huỷ đơn* (BE `SaleOrderService.assertCancellable`/`PurchaseOrderService.assertCancellable`, xem F-17/F-18 mục 5): đơn chỉ huỷ được khi chưa giao/chưa nhập thực và hoá đơn/bill liên kết chưa có thanh toán/đối soát — hoá đơn chưa thanh toán + phiếu giao chưa xác nhận thì đơn vẫn huỷ được như yêu cầu; đã giao/đã nhận hoặc đã thanh toán thì huỷ bị từ chối kèm hướng dẫn hoàn trả qua nút Hoàn trả. (d) *Hoàn hàng phần vượt từ hoá đơn đã sửa giảm* (bổ sung 2026-12-24 theo góp ý người dùng — khác (b): hoá đơn **đã** phản ánh số còn mua nên không sinh chứng từ hoàn): khi lượng trên hoá đơn đã ghi sổ đã sửa xuống dưới lượng đã giao/đã nhận (vd. hoá đơn 20, đã giao 25), dòng cảnh báo `BELOW_*` trên trang hoá đơn hiện nút **Hoàn hàng phần vượt (5)** với lượng chênh điền sẵn trên nhãn nút → hộp thoại hiện sản phẩm + lượng trên hoá đơn luỹ kế/đã giao-nhận/phần vượt tối đa và ô số lượng hoàn điền sẵn đúng phần chênh (giảm xuống nếu trả một phần, bỏ dòng được) → `POST /api/invoices/{id}/return-excess` `{lines:[{productId,quantity}],reason?}`: BE tính lại phần vượt tại thời điểm gọi (vật lý còn lại trên phiếu DONE gốc qua gia đình đơn gắn kèm − lượng hoá đơn ròng = đã lập hoá đơn − đã hoàn qua chứng từ hoàn trước; sản phẩm đã sửa khỏi hoá đơn vẫn hoàn được phần vật lý còn lại; hoá đơn nháp/quá phần vượt bị chặn kèm trần) và chỉ sinh phiếu trả kho **đã xác nhận** phân bổ theo từng phiếu giao/nhập gốc — không chứng từ hoàn/chứng từ tiền (tránh trừ trùng lần hai). FE nạp lại hoá đơn, dòng thông báo xanh dưới header kèm nút mở phiếu trả phần vượt và hướng dẫn bước tiếp: sửa đơn gốc khớp hoá đơn (đưa về báo giá → sửa lượng → xác nhận lại, sinh lại đúng phần chưa giao) và đối soát/thanh toán lại cho hoá đơn đã sửa nếu đã thu thừa. Nút chỉ hiện ở hoá đơn đã ghi sổ khi cảnh báo có sản phẩm + `shortageQty > 0`. (Phần (d) và nút Hoàn trả (b) đã tạm gỡ khỏi FE trang hoá đơn 2026-12-25 lượt mới nhất theo góp ý người dùng — BE giữ nguyên cho trang khác sau này; xem đoạn supersede ở bullet cảnh báo phía trên.)
- **Nâng lại sửa dòng hoá đơn + đối ứng tăng lượng bằng đưa đơn gốc về báo giá (2026-12-24 lượt mới theo góp ý người dùng — supersede phần (a) Thêm đơn hàng/tắt sửa dòng của bullet trên)**: FE **phục hồi lưới sửa dòng hàng hoá trên hoá đơn NHÁP** ở tab Chi tiết hoá đơn (đường 2026-12-22: chọn sản phẩm tự điền giá bán INV/giá trống BILL + tải thuế theo chiều, sửa diễn giải/số lượng/đơn giá/thuế, Thêm/Xoá dòng; nút **Lưu dòng** đĩa mềm header khóa khi chưa dirty; Ghi sổ tự lưu dòng trước — endpoint `PUT /api/invoices/{id}/lines` từ 2026-12-22 không đổi) và **gỡ khỏi FE** nút Thêm đơn hàng + hộp thoại cùng nút tạo đơn bổ sung trên dòng cảnh báo `EXCEEDS_ORDERED` (endpoint BE `additional-order`/`supplementary-order` giữ nguyên cho đường nội bộ/API, FE không còn gọi). Cảnh báo lệch gia đình giữ nguyên cơ chế cũ: hoá đơn hiện dòng cam (`quantityWarnings` gom tổng gia đình), các đơn con ô “Đã lập hoá đơn” hiện tổng lượng hoá đơn hiện tại của gia đình và tô cam khi vượt tổng số đặt. **Đường đối ứng mới thay tạo đơn bổ sung**: từ dòng cảnh báo vượt số đặt bấm nút mở đơn gốc (hoặc từ bảng Đơn liên quan) → trên chi tiết Báo giá/Yêu cầu báo giá bấm nút **Đưa về báo giá** (chỉ đơn đã xác nhận SALE/PURCHASE, chưa khoá DONE) → sửa lượng dòng trên báo giá → **Xác nhận** lại. BE (`SaleOrderService`/`PurchaseOrderService` mirror nhau): `backToDraft` cho SALE/PURCHASE → DRAFT giữ nguyên trạng thái hoá đơn (INVOICED giữ nguyên; chỉ từ CANCEL mới reset `NO`) và mọi lượng đã giao/đã nhận + đã lập hoá đơn trên dòng; `update()` khi đơn có dòng đã giao/đã nhập hoặc đã lập hoá đơn thì cập nhật **tại chỗ theo id dòng FE gửi về** (`SaleOrderLineRequest.id`/`PurchaseOrderLineRequest.id` mới lượt này — khớp theo vị trí từng lệch thứ tự giữa DTO đã sắp xếp theo sequence và collection JPA không có `@OrderBy`, làm dòng Laptop bị so với sản phẩm Ram và chặn sửa lượng bằng lỗi đổi sản phẩm giả ngay cả khi không đổi sản phẩm; đo live trên S00001; fallback vị trí chỉ cho client cũ không gửi id) giữ nguyên id dòng + lượng đã giao/nhận + đã lập hoá đơn + liên kết phiếu kho/hoá đơn, chặn đổi sản phẩm và xoá dòng có lịch sử (FE cũng khoá ô chọn sản phẩm trên dòng đã có lịch sử); **lượt mới cùng ngày cho giảm lượng kể cả xuống dưới đã giao/đã nhận** — phần vượt vật lý sinh phiếu trả lúc xác nhận lại ở đoạn cuối bullet này (hoá đơn đã ghi sổ/đã thanh toán vẫn cho đưa về báo giá — hoá đơn muốn sửa dòng thì tự đưa về nháp trước như luồng cũ); `confirm()` giữ `INVOICED` khi dòng đã có lượng lập hoá đơn và sinh phiếu giao/nhập **bổ sung đúng phần chưa bao phủ = số đặt mới − đã giao/đã nhận − lượng đang nằm trên phiếu chờ/backorder chưa hoàn thành** (`StockPickingService.createSupplementaryDelivery`/`createSupplementaryReceipt`; chưa có phiếu nào của đơn thì tạo toàn bộ như cũ, không thiếu thì không sinh phiếu rỗng) — tổng đặt gia đình khớp lượng hoá đơn nên cảnh báo tự hết ở cả hoá đơn lẫn ô “Đã lập hoá đơn” của mọi đơn trong gia đình. Mặt hàng mới thêm tay trên hoá đơn nháp: thêm cùng sản phẩm đó thành dòng mới khi sửa báo giá (nối cuối, không phá lịch sử các dòng cũ) rồi xác nhận lại sinh phiếu bổ sung cho dòng mới. **Lượt mới cùng ngày — chiều GIẢM qua đưa về báo giá (theo góp ý người dùng: giảm lượng hoá đơn thì cũng cập nhật đơn bằng cách đưa về báo giá, giảm lượng dòng rồi xác nhận lại):** `update()` không còn chặn giảm xuống dưới đã giao/đã nhập (chỉ giữ chặn đổi sản phẩm/xoá dòng có lịch sử; muốn giảm hẳn một dòng có lịch sử thì sửa số lượng xuống nhỏ hơn, không xoá dòng). Lúc `confirm()` (đơn đã có phiếu), BE xử lý theo chiều thay đổi lượng:
  - *Giảm xuống dưới đã giao/đã nhận* → `StockPickingService.createReturnPickingsForDecreasedDelivery`/`createReturnPickingsForDecreasedReceipt` sinh **phiếu trả NHÁP** đúng phần vượt = đã giao/đã nhận − số đặt mới − lượng đang nằm trên phiếu trả chưa hoàn thành (trừ để xác nhận lại lần hai không sinh trùng): phía bán là phiếu nhập trả (`incoming`, Customers → Stock), phía mua là phiếu giao trả (`outgoing`, Stock → Vendors), phân bổ theo từng phiếu gốc DONE (trừ các phiếu trả trước của chính phiếu đó) qua đường `createReturn` sẵn có (`backorder_id` trỏ phiếu gốc) — kho **xác nhận phiếu trả mới trừ** `deliveredQty`/`receivedQty` và tồn kho rồi cảnh báo lệch lượng mới hết; phiếu trả đang chờ chưa xác nhận thì delivered/received giữ nguyên nên dòng cảnh báo chiều thiếu trên hoá đơn còn tồn tại đúng nghĩa vật lý chưa trả.
  - *Giảm trong phạm vi chưa giao/chưa nhập* → `trimExcessOpenDeliveryDemand`/`trimExcessOpenReceiptDemand` cắt lượng chờ thừa trên các phiếu giao/nhập chưa hoàn thành (từ phiếu mới nhất về trước; dòng cắt về 0 thì hủy dòng, phiếu hết dòng hoạt động thì hủy phiếu) để phiếu chờ cũ không giao/nhập thừa so với số đặt mới.
  - *Tăng* giữ nguyên phiếu bổ sung, nhưng phép tính nay lấy trên lượng **dự kiến sau phiếu trả đang chờ** (`đặt − (đã giao/nhận − phiếu trả chờ) − lượng chờ`, bỏ qua move đã hủy) ở cả hai phía — phiếu trả nháp vừa sinh không làm phần tăng bị tính thiếu/thừa.
  FE trang đơn giữ nguyên (lưới sửa được khi nháp/đã gửi; nút Đưa về báo giá sửa tooltip/thông báo cho cả hai chiều) và **nút Gửi/Xác nhận tự lưu form đang sửa trước khi chuyển trạng thái** (`persistCurrentForm` dùng chung với nút Lưu — mirror form Odoo: sửa lượng rồi bấm Xác nhận trực tiếp vẫn gửi PUT trước, lưu lỗi thì dừng không xác nhận trên số cũ; trước lượt này sửa lượng rồi Xác nhận thẳng làm đơn giữ số lượng cũ vì lượng mới chỉ nằm ở state form) và tải lại tổng số đặt gia đình ngay sau khi Lưu lượng mới (chữ ký lượng trên record đã lưu vào deps của effect tải gia đình) thay vì giữ tổng cũ tới khi tải cứng trang. Kiểm chứng lượt này: BE `SaleOrderServiceTest` 27/27 + `PurchaseOrderServiceTest` 29/29 + `StockPickingServiceTest` 23/23 xanh (79 tổng); live bản BE tạm cổng 18090 (đã tắt, JVM chính 8080 không đụng) bằng script API 30 kiểm tra PASS — bán giảm 6→4 (giao 6) sinh phiếu nhập trả nháp `WH/IN/…` demand 2 Customers→Stock isReturn, bán tăng 1→2 sinh phiếu giao bổ sung demand 1, mua giảm 5→3 (nhập 5) sinh phiếu giao trả nháp demand 2 Stock→Vendors; mỗi ca hủy phiếu thử và khôi phục đơn về nguyên trạng (SALE/PURCHASE, lượng đã giao/nhận/lập hoá đơn giữ nguyên). **Cần restart JVM BE chính 8080** để cổng chính có hành vi giảm này.
- **Vì sao sửa dòng hoá đơn nháp tự do vẫn an toàn không phá dữ liệu + hai biên giữ parity Odoo (2026-12-26 theo góp ý người dùng — làm rõ sau lượt gỡ ngay dưới)**: sửa/xoá dòng (kể cả đổi sản phẩm; thêm dòng mới và sửa thuế đã bị khoá ở bullet ngay dưới) trên hoá đơn/bill NHÁP được phép thoải mái vì ba chốt bảo vệ không phụ thuộc vào việc đơn có đổi theo hay không: (1) hoá đơn tự nhất quán trong mình — mỗi lần lưu BE tính lại giá chưa thuế/tổng từng dòng, tái sinh dòng thuế, co giãn dòng kỳ hạn, kiểm tra cân bằng Nợ = Có, từ chối dòng kỳ hạn còn đối soát (đưa INV/BILL đã ghi sổ về nháp gỡ đối soát ngoài trước khi sửa, đúng vòng đời đã chốt); định giá kho COGS/pdiff chỉ sinh lúc ghi sổ và xoá khi về nháp, quant không bao giờ đổi qua hoá đơn. (2) Nguồn sự thật của lệch đơn↔hoá đơn là lưới hoá đơn có dấu cộng từ chứng từ thật của cả gia đình (INV/BILL cộng lượng như lưu, RINV/RBILL phủ định lượng đã lưu, chứng từ đã huỷ bị loại) chứ không phải số lưu: số đã lập hoá đơn lưu được đồng bộ mỗi lần lưu dòng và BE repair lại từ lưới thật ngay trước khi tính số dư ở nút Tạo hoá đơn — sửa hoá đơn xong bấm Tạo hoá đơn ở trang đơn vẫn sinh đúng một chứng từ ròng cân bằng (kể cả hỗn hợp), không sinh thừa/thiếu do số lưu cũ. (3) Hai đường khép ở trang đơn luôn sẵn: sửa số đặt trên đơn (đưa về báo giá → sửa lượng → xác nhận lại tự huỷ-tính-lại/phiếu bổ sung/cắt chờ/phiếu trả nháp như C.4.9) cho trục vật lý, và Tạo hoá đơn sinh chứng từ ròng cho trục tiền — cảnh báo (dòng đơn cam ở bảng Đơn liên quan trên hoá đơn + ô Đã lập hoá đơn cam ở trang đơn khi lưới ròng lệch tổng đặt gia đình) chỉ lộ lệch, không chặn ghi sổ, hoá đơn tăng/giảm nhầm sửa lại là hết cam mà không sinh chứng từ rác. **Hai biên giữ nguyên mức Odoo 20.1 (txu3 live cũng không xử lý tự động — quyết định 2026-12-26 theo góp ý người dùng: không tự viết ngược lên đơn, không tự sinh chứng từ bù; hai biên này được supersede một phần bởi bullet khoá ngay dưới cùng ngày — thuế và mặt hàng mới đã khoá tại nguồn, chỉ còn sửa giá/đổi sản phẩm giữ parity)**: (a) lệch *tiền* do sửa giá/đổi sản phẩm trên dòng hoá đơn (riêng sửa thuế đã bị khoá tại nguồn từ 2026-12-26 ở bullet “Hai khoá sửa dòng hoá đơn” ngay dưới — phần còn lại của biên này là sửa đơn giá) — tổng hoá đơn phản ánh đúng dòng đã sửa (kế toán không sai), tổng đơn giữ giá thương mại ban đầu nên hai tổng lệch nhau mà cảnh báo lượng không phát hiện vì số lượng vẫn khớp; nút Tạo hoá đơn cũng không bù phần giá chênh (chứng từ sinh từ đơn dùng giá trên đơn). Xử lý tối ưu nếu làm sau chỉ nên ở lớp hiển thị thuần đọc (cảnh báo lệch tiền theo sản phẩm trên trang đơn/hoá đơn, không ghi chứng từ nào) — tự đồng bộ giá từ hoá đơn xuống đơn là viết ngược cùng kiểu đã gỡ cho lượng, còn tự bù tiền bằng chứng từ ròng theo giá hoá đơn là ép tổng theo giá mà người dùng vừa sửa, cùng objection với vòng ép tổng của Odoo và dễ sinh rác đối soát khi giá hai bên thoả thuận lại nhiều lần. (b) mặt hàng mới thêm tay trên hoá đơn chưa có dòng trên đơn nào của gia đình (đặt = 0) — đã khoá thêm tay qua HTTP từ 2026-12-26 ở bullet ngay dưới để biên này không phát sinh ngay từ đầu; phần mô tả sau đây chỉ còn đúng với dữ liệu cũ/đường nội bộ: lệch hiện ở trang hoá đơn (dòng đơn liên quan cam qua `quantityWarnings` neo đơn gốc) nhưng trang đơn chưa có ô cho sản phẩm đó và Tạo hoá đơn từ đơn không gánh được tới khi người dùng thêm dòng sản phẩm đó vào đơn gốc (đưa về báo giá → thêm dòng nối cuối → xác nhận lại sinh phiếu cho dòng mới, C.4.9 T12); nút thêm dòng tự động từ hoá đơn đã cân nhắc và không làm vì đó lại là viết ngược hoá đơn → đơn. Sản phẩm mốc đã giao/đã nhận (`delivery`/`receive`) không thuộc hai biên này: nút khoá kèm tooltip khi số dư xem trước bằng 0 đã có từ 2026-12-26.
- **Hai khoá sửa dòng hoá đơn: khoá sửa thuế dòng đã có + khoá thêm dòng sản phẩm mới (2026-12-26 theo góp ý người dùng — đo live Odoo txu3, supersede phần thuế của biên (a) và toàn bộ biên (b) ở bullet “Vì sao...” ngay trên; biên sửa giá/đổi sản phẩm vẫn giữ parity như trên)**: probe txu3 live (`E:\Data\Project\erp\tmp-run\probe_odoo_inv_tax_newline_20261226.py`, hoá đơn nháp sinh từ đơn bán đã xác nhận — chứng từ tạm đã dọn sạch): (T) xoá `tax_ids` (10% → rỗng) trên dòng hoá đơn được Odoo chấp nhận nhưng đơn vẫn `invoiced`, mở wizard Tạo hoá đơn báo hết hàng để lập — không có nút/chứng từ nào bù phần tiền chênh; (N) thêm dòng sản phẩm mới chưa có trên đơn cũng vậy (hoá đơn vẫn ghi sổ bình thường, đơn đứng yên). Sửa lượng khác hẳn: số dư có dấu trên đơn vẫn sinh được một chứng từ ròng cân bằng (đo các lượt trước) nên sửa lượng/đơn giá trên dòng cũ vẫn tự do, lệch khép ở trang đơn như bullet trên. ERP khoá hai thao tác không có đường bù ngay tại nguồn thay vì lặp lỗ hổng của Odoo: (1) thuế của dòng ĐÃ CÓ không sửa được ở cả hai endpoint (`InvoiceLineEditService` trong `PUT /api/invoices/{id}/lines` và endpoint thuế chuyên dụng `InvoiceTaxEditService` `PUT /api/invoices/{id}/lines[/{lineId}]/taxes`) — tập thuế hiệu lực sau fiscal mapping phải trùng tập hiện tại của dòng; gửi lại đúng thuế cũ qua như tính lại không đổi, `taxIds=null` trên PUT lines giữ thuế cũ khi không đổi sản phẩm, đổi/clear/thêm thuế bị từ chối nguyên văn “Invoice line taxes are locked: ...” (đổi sản phẩm mà thuế tự điền khác thuế cũ cũng bị chặn). (2) Hoá đơn ĐÃ có dòng sản phẩm không thêm được dòng mới bằng sửa tay qua HTTP — dòng không `lineId` bị từ chối “Adding new product lines ... is locked ...; add the product on the origin order instead (reset it to quotation, add the line, re-confirm), or on a new invoice created from an order”; hoá đơn chưa có dòng sản phẩm nào (tạo tay từ đầu) vẫn thêm được dòng đầu. Ngoại lệ đường nội bộ tin cậy: cờ `internalCall` trên `UpdateInvoiceLinesRequest` (`@JsonIgnore` — body HTTP không bind được trường này) bỏ qua cả hai khoá; hiện chỉ `InvoiceExcessOrderService.createAdditionalOrder` (`POST /api/invoices/{id}/additional-order` — tạo + xác nhận ĐƠN MỚI trước trong cùng transaction rồi mới thêm dòng/tăng lượng trên hoá đơn nháp) dùng, nên cân bằng gia đình được bảo đảm ở lớp trên; endpoint này FE hiện không còn nút gọi (đã gỡ nút Thêm đơn hàng từ 2026-12-24/25) và giữ cho API/nội bộ. Đường cắt chứng từ hoàn khi hoàn trả (`InvoiceReturnService.trimRefundToRequested`) gửi lại dòng cũ với thuế hiện tại (không thêm dòng, không đổi thuế) nên không bị ảnh hưởng. FE đồng bộ ở lưới sửa dòng: ô thuế của dòng đã lưu (`lineId`) disabled, nút Thêm dòng disabled khi đã có dòng đã lưu kèm tooltip/ghi chú hướng thêm hàng trên đơn gốc (đưa về báo giá → thêm dòng → Xác nhận lại) hoặc lập hoá đơn mới từ đơn. Muốn đổi thuế/hàng mới: sửa thuế/thêm dòng trên đơn (hoặc hồ sơ sản phẩm cho đơn mới) rồi lập chứng từ mới từ đơn mang đúng thuế/hàng đó, không sửa hoá đơn đã lập dòng. Kiểm chứng: `InvoiceLineEditServiceTest` 19/19 + `InvoiceTaxEditServiceTest` 13/13 + `InvoiceExcessOrderServiceTest` 8/8 + `InvoiceReturnServiceTest` 12/12 = 52/52 xanh (chạy lại trên code cuối gồm thông điệp lỗi đã sửa hướng xử lý về đường đơn); FE ESLint sạch `ButToanDetail.tsx`, `tsc` 0 lỗi ở file đã sửa — **cần restart JVM BE chính 8080**.
- **Gỡ cơ chế sửa dòng hoá đơn tự áp delta vào đơn + tính lại phiếu (2026-12-26 lượt mới theo góp ý người dùng — supersede bullet ngay dưới)**: `PUT /api/invoices/{id}/lines` không còn chụp lượng trước/sau, không áp delta vào dòng hàng trên ĐƠN HÀNG liên kết và không tính lại phiếu nhập/xuất của đơn bị đụng (BE đã xoá hook `InvoiceExcessOrderService.applyInvoiceLineChangesToOrders`/`applySale|PurchaseInvoiceChanges` và wrapper `StockPickingService.recalculatePickingsFor{Sale,Purchase}Order` — phiếu chỉ tự tính lại khi sửa lượng trên chính đơn rồi xác nhận lại như đường (1) ở C.4.9; wrapper đã xoá vì chỉ còn điểm gọi là hook này, đường xác nhận lại đơn vẫn chạy thẳng các bước gốc trong `SaleOrderService.confirm`/`PurchaseOrderService.confirmApprovedOrder`). Sửa dòng hoá đơn nháp chỉ đổi chính chứng từ hoá đơn: tổng/thuế/dòng kỳ hạn ở nháp, định giá COGS/152 lúc ghi sổ, quant không đổi. Điểm chạm duy nhất còn lại lên đơn là bộ đếm ĐÃ LẬP HOÁ ĐƠN lưu đồng bộ theo lưới chứng từ thật mỗi lần lưu (`InvoiceLineEditService.adjustSaleInvoicedQuantities` phía bán cho dòng liên kết + `repairStoredInvoicedQtyForInvoice` repair cả hai phía từ 2026-12-26) — mirror trường tính `qty_invoiced` của Odoo (tính từ dòng hoá đơn liên kết), không đổi số ĐÃ ĐẶT. Hệ quả vận hành: sửa tay lượng trên hoá đơn nháp tạo chênh lệch thật giữa lưới hoá đơn và tổng đặt của gia đình — ô Đã lập hoá đơn trên trang đơn tô cam và nút Tạo hoá đơn hiện (khi lưới đã tải), bấm nút sinh đúng một chứng từ ròng cân bằng theo số dư chính sách từng sản phẩm; muốn giao/nhập phần chênh thì sửa số đặt trên đơn (đưa về báo giá → sửa lượng → xác nhận lại, sinh phiếu bổ sung/cắt chờ/phiếu trả phần vượt như C.4.9). Kiểm chứng: `InvoiceExcessOrderServiceTest` 8/8 (đã gỡ 4 ca test cơ chế delta cũ) + `InvoiceLineEditServiceTest` 16/16 + `StockPickingServiceTest` 41/41 + `SaleOrderServiceTest` 29/29 + `PurchaseOrderServiceTest` 39/39 xanh — **cần restart JVM BE chính 8080** (trước khi restart, sửa dòng hoá đơn vẫn kéo đơn/phiếu theo bản cũ).
- **Sửa dòng hoá đơn nháp tự áp delta vào đơn + tính lại phiếu ngay trong lần lưu (2026-12-26 theo góp ý người dùng — quyết định mới thay đường “đối ứng bằng đưa đơn gốc về báo giá” của bullet trên — SUPERSEDED cùng ngày bởi bullet ngay trên, chỉ còn giá trị nhật ký)**: `PUT /api/invoices/{id}/lines` (controller mở một transaction bao trọn endpoint) chụp lượng từng sản phẩm trên hoá đơn TRƯỚC khi sửa, chạy `InvoiceLineEditService.updateLines` như cũ (kể cả điều chỉnh `qty_invoiced` phía bán theo delta cho dòng cũ có liên kết), tính delta từng sản phẩm của CHÍNH hoá đơn vừa sửa (sau − trước, bỏ dòng chênh lệch giá BILL), rồi `InvoiceExcessOrderService.applyInvoiceLineChangesToOrders` áp delta vào dòng hàng tổng hợp trên ĐƠN HÀNG liên kết trong gia đình (gia đình resolve từ token `invoice_origin` bóc hậu tố + liên kết dòng hoá đơn, bao đóng qua token của mọi chứng từ thuộc gia đình; chỉ đơn còn mở SALE/PURCHASE): tăng cộng vào dòng cũ nhất của sản phẩm, giảm trừ từ dòng mới nhất sàn 0 mang phần còn thiếu sang dòng kế tiếp, mặt hàng chưa có dòng trên đơn nào của gia đình thì thêm dòng mới trên đơn gốc bằng đúng delta (giá/thuế/UoM chép từ dòng hoá đơn vừa sửa — dòng thêm tay mới hoàn toàn đi đường này); phía bán, dòng hoá đơn thêm mới (sản phẩm chưa có trước lần sửa) được cộng `qty_invoiced` ở hook vì đường sửa dòng chỉ cộng delta cho dòng cũ; phía mua, `qty_invoiced` PO chạy theo cùng delta ở mọi ca (đường sửa dòng không đụng số lưu phía mua). Tổng đơn (trước thuế/thuế/tổng tiền) và trạng thái hoá đơn lưu của các đơn bị đụng tính lại ngay. Cuối cùng mỗi đơn bị đụng chạy lại chuỗi năm bước tính lại phiếu như xác nhận lại đơn (`StockPickingService.recalculatePickingsForSaleOrder`/`...ForPurchaseOrder` mới — cùng thứ tự huỷ-tính-lại/phiếu trả-giảm/cắt chờ/phiếu bổ sung/gộp mà `confirm` dùng, không đổi trạng thái đơn), trong cùng transaction — lỗi bất kỳ bước nào rollback cả lần sửa dòng. Vì tổng đặt gia đình thay đổi đúng bằng delta của hoá đơn vừa sửa (các hoá đơn anh em không bị đụng), chính lần sửa không tạo thêm lệch mới giữa lưới hoá đơn và tổng đặt; lệch có từ trước vẫn hiện cam như cũ. Ví dụ: đơn đặt 25/đã giao 25, INV nháp sửa 25→26 → dòng đơn 26, nhu cầu ròng 26−25=1 → phiếu giao bổ sung 1 (giữ chỗ ngay nếu còn tồn tự do); sửa 25→20 → dòng đơn 20, nhu cầu ròng −5 → phiếu nhập trả NHÁP 5 chờ kho xác nhận (tồn/đã giao chỉ đổi lúc kho xác nhận phiếu trả); thêm mặt hàng mới 1 trên hoá đơn của đơn Ram → dòng Laptop mới trên đơn gốc + phiếu giao 1. Sửa nhầm rồi sửa lại lượng cũ trên hoá đơn cũng chạy chiều ngược tương tự (phiếu mở sạch bị huỷ-tính-lại, không rác). Chứng từ hoàn RINV/RBILL sửa dòng KHÔNG áp cơ chế này (đường hoàn trả riêng giữ nguyên). Kèm theo: mỗi lần lưu dòng (kể cả không đổi lượng) `repairStoredInvoicedQtyForInvoice` sửa lại `qty_invoiced` lưu của gia đình từ lưới chứng từ thật (bán qua `InvoiceService.repairSaleInvoicedQtyForOrders`, mua qua `PurchaseOrderService.repairPurchaseInvoicedQtyForOrders`) để số lưu cũ lệch tự lành và số dư xem trước `qtyToInvoice` trên trang đơn luôn khớp lưới thật. Kiểm chứng: `InvoiceExcessOrderServiceTest` thêm 4 ca (tăng áp đơn gốc + tính lại phiếu; giảm trừ dòng mới nhất của gia đình + chỉ tính lại đơn đó; bill tăng + mặt hàng mới sinh dòng PO + tính lại phiếu nhập; refund không đụng đơn/phiếu) cùng các bộ liên quan xanh — xem mục 9 B.4 lượt này ở C.4.9 đường (2b).
- **Gộp phiếu nhập/xuất mở chưa giao/nhập thành ít phiếu nhất khi xác nhận lại đơn sau sửa lượng (2026-12-24 theo góp ý người dùng — các phiếu nhập/xuất do quá trình cập nhật đơn hàng sinh ra mà chưa được giao/nhập thì tổng hợp lại):** cuối `confirm()` (bán) / `confirmApprovedOrder()` (mua) khi đơn đã có phiếu — sau khi sinh phiếu trả-giảm, cắt lượng chờ thừa và phiếu bổ sung-tăng trong cùng lượt xác nhận lại — BE gọi `StockPickingService.consolidateOpenPickingsForSaleOrder`/`...ForPurchaseOrder`: chỉ xét phiếu chưa `DONE`/`CANCEL` và không `INTERNAL`; gom nhóm theo loại phiếu + picking-type + đối tác + cặp kho (phiếu trả ở bước cùng chiều tách theo phiếu gốc `backorderOf` ngược chiều); một phiếu chỉ gộp khi mọi dòng hoạt động chưa có lượng thực nhập (`doneQty = 0`, không lot-line, không dòng `DONE`) — phiếu đã nhập/giao một phần dạng nháp không bị đụng. Mỗi nhóm cùng chiều dồn về phiếu gộp-được cũ nhất (id nhỏ nhất): dòng trùng sản phẩm/dòng đơn/UoM/công ty/cặp kho được cộng lượng (cả `value`/`remainingQty`/`remainingValue`), dòng không trùng được sao sang phiếu đích; phiếu nguồn và các dòng của nó chuyển `CANCEL` (lượng dòng nguồn về 0). **Ngay sau đó BE cấn trừ ngược chiều theo từng sản phẩm/dòng đơn (2026-12-24 theo góp ý người dùng — S00001 có phiếu nhập 5 và phiếu giao 6 cùng Laptop, sao không tính lại thành giao 1; nhiều loại sản phẩm cũng tính riêng từng loại giữa tổng vào/ra rồi xác định chiều ròng, vì thực tế chỉ giao đến một địa chỉ):** trong mỗi nhóm dòng đơn/sản phẩm/UoM/công ty/đối tác/cặp kho không phân thứ tự, lượng chiều thường trừ lượng chiều trả được cấn trừ — ròng dương giữ một dòng chiều thường đúng lượng ròng (quy đổi `value`/`remainingValue` theo lượng mới), ròng âm giữ một dòng chiều trả, ròng 0 hủy cả hai phía; phiếu hết dòng hoạt động sau cấn trừ chuyển `CANCEL`. Phiếu `DONE` đã giao/nhập vật lý không bao giờ tham gia gộp/cấn trừ. Gốc rễ kèm theo phát hiện từ live-test: `update()` bán/mua nay giữ thực thể dòng theo id client gửi kể cả khi dòng **chưa có lịch sử** giao/nhập (trước đây chỉ giữ khi đã có lịch sử, còn lại dựng dòng mới làm move trên phiếu nháp mở trỏ tới id dòng cũ đã mất liên kết → supplementary/trim/gộp khóa theo id dòng tính sai thành lượng toàn đơn ở mỗi lần xác nhận lại). Kiểm chứng: `SaleOrderServiceTest` 29/29 + `PurchaseOrderServiceTest` 31/31 + `StockPickingServiceTest` 32/32 xanh (92 tổng — gồm các ca gộp cùng chiều và 5 ca cấn trừ: ra thắng (6−5=1, gồm quy đổi giá trị dòng), trả thắng (5−2=3), ròng 0 hủy cả hai, nhiều sản phẩm cấn trừ riêng từng loại trong cùng cặp phiếu, phía mua mirror; 2 ca giữ-id-không-lịch-sử); live jar tạm 18090 (đã tắt) script API: (i) đơn test S00015/P00010 mỗi lần xác nhận lại chỉ còn đúng 1 phiếu mở/đơn với demand khớp số đặt; (ii) kịch bản cấn trừ có giao/nhập thật (bán giao 5 → giảm còn 3 sinh phiếu trả nháp 2 → tăng 6: cấn trừ thành đúng 1 phiếu giao **1**; mua đối xứng thành đúng 1 phiếu nhập **1**) — tồn kho Laptop được snapshot trước/khôi phục đúng sau test; (iii) áp trực tiếp lên S00001 thật (đưa về nháp → xác nhận lại không đổi lượng): WH/IN/00010 vào 5 bị hủy, WH/OUT/00042 còn đúng giao **1**, đơn giữ nguyên SALE/INVOICED với Laptop 26 đặt/25 đã giao/26 đã lập hoá đơn và Ram 47/47/47. Dữ liệu test (gồm cả S00014 sót từ lượt thử trước) đã dọn khỏi DB chung, dữ liệu thật nguyên trạng. **Cần restart JVM BE chính 8080.** **Lượt mới 2026-12-25 theo góp ý người dùng — huỷ-tính-lại khi xác nhận lại:** đầu luồng xác nhận lại, BE huỷ toàn bộ phiếu mở chưa xác nhận của đơn (chưa có lượng thực nhập/lot-line/dòng DONE) rồi các bước sinh phiếu trả-giảm/bổ sung tính lại phiếu **mới** trên nền sạch (bao gồm cả nội dung các phiếu cũ vừa huỷ; phần còn thiếu có thể lật chiều IN↔OUT tuỳ số đặt mới so với đã giao/nhận ròng, ròng 0 thì không còn phiếu mở) — thay cho việc giữ phiếu cũ nhất rồi cắt/bổ sung/gộp tại chỗ. Còn phiếu mở mang lượng thực nhập/lot-line thì không huỷ gì, giữ đường tăng dần cũ để không mất số liệu kho. Kiểm chứng lượt này: `StockPickingServiceTest` 35/35 (thêm 3 ca huỷ-tính-lại bán/mua + chặn khi có thực nhập) + `SaleOrderServiceTest` 29/29 + `PurchaseOrderServiceTest` 31/31 xanh; live BE tạm 18090 (đã tắt): mỗi lần xác nhận lại sau sửa lượng, phiếu mở cũ đều chuyển CANCEL và phiếu mới đúng demand (giảm-chưa-giao 5→3, giao 5→giảm 3 sinh nhập trả 2, tăng 6 lật thành giao 1, về 5 ròng 0 không còn phiếu mở, giảm 4 sinh nhập trả 1; mua đối xứng) — dữ liệu test dọn khỏi DB chung, quant khôi phục đúng snapshot. **Cần restart JVM BE chính 8080.**
- **Thông tin hoàn trả ở tab Thông tin chung + tên chứng từ hoàn RINV/RBILL (2026-12-24 theo góp ý người dùng)**: chi tiết INV/BILL hiện khối **Thông tin hoàn trả** ngay trong khối hoá đơn ở tab Thông tin chung, **tách khỏi các thông tin khác phía trên (thanh toán/đơn liên quan) bằng một dấu ngắt `Divider`** (bổ sung 2026-12-24 theo góp ý người dùng — trước đây tiền hoàn không được ghi nhận ở trang hoá đơn gốc và khối nằm chung không có đường phân cách; chỉ khi BE trả có dòng — hoá đơn chưa hoàn trả gì thì cả dấu ngắt lẫn khối tự ẩn như Hạng mục đối soát) gồm đúng **03 phần** theo thứ tự: (1) bảng **Bút toán hoàn trả tiền** (`relatedRefundPayments` — payment hoàn tiền gắn với từng chứng từ hoàn: payment đang đối soát thật với chứng từ hoàn và payment còn liên kết đăng ký qua `account_move__account_payment` nhưng chưa đối soát, mỗi mục kèm `refundId/refundName` của chứng từ hoàn nó hoàn tiền; số chứng từ thanh toán/ngày/sổ nhật ký/chứng từ hoàn/số tiền/đã đối soát với chứng từ hoàn/trạng thái, bấm cả dòng mở chi tiết Chứng từ thanh toán F-21; chưa hoàn tiền cho chứng từ hoàn nào thì hiện dòng chữ “Chưa có bút toán hoàn trả tiền nào cho các chứng từ hoàn này.”) — trước đây mạch tiền hoàn chỉ thấy được trên chính chứng từ hoàn (bảng Thanh toán liên quan dùng chung của RINV), trang hoá đơn gốc không có; (2) bảng **Bút toán hoàn trả hàng hoá** kèm mã tài khoản (`relatedRefunds` — chứng từ hoàn có `reversed_entry_id` trỏ về hoá đơn đang xem, gồm cả reversal tường minh lẫn hoàn trả từ hoá đơn; tiêu đề kèm bộ mã tài khoản suy từ dòng thật của chứng từ hoàn đầu tiên — phía bán `511 / 33311 / 1311` (Nợ trước theo mã tăng dần, rồi Có), phía mua đối xứng; cột **Dòng bút toán** hiện nguyên văn từng tài khoản kèm Nợ/Có (`lines[]` BE trả, cột chọn được qua nút chọn cột); số chứng từ/ngày/sổ nhật ký/tổng tiền/còn nợ/thanh toán/trạng thái, bấm cả dòng mở chi tiết chứng từ hoàn ở trang này) — tiêu đề cột/bảng trước đây là “Chứng từ hoàn liên quan” thuần tên; và (3) bảng **Phiếu nhập kho trả hàng liên quan** với INV / **Phiếu giao kho trả hàng liên quan** với BILL (`relatedReturnPickings` — phiếu trả sinh từ phiếu giao/nhập của gia đình đơn gắn kèm, kể cả trả tay từ trang phiếu kho; số phiếu/phiếu gốc qua `backorder_id`/ngày hoàn thành/trạng thái, bấm cả dòng mở trang phiếu kho đúng loại: INCOMING → Phiếu nhập kho F-19, OUTGOING → Giao hàng F-20). Ngược lại, trên chính chứng từ hoàn (out_refund/in_refund), tab Thông tin chung hiện khối **Hoá đơn gốc** một dòng cùng mẫu bảng trên từ `reversedEntry` BE trả. Ba bảng dùng chung mẫu bảng liên quan của INV (`invoiceTableSx`, colgroup kéo độ rộng lưu localStorage khóa riêng từng bảng + cột chọn-cột cuối cố định 48px, cột đầu khóa, thân cột chọn-cột trống). Cần restart JVM BE bản có `relatedRefundPayments`/`lines` (BE cũ trả thiếu → bảng tiền hoàn hiện dòng chưa có và cột Dòng bút toán hiện “—”, không lỗi trang). **Tên chứng từ hoàn phải mang dãy số hoàn riêng**: sổ INV/BILL của txu3 đều bật `refund_sequence` nên chứng từ hoàn bán hàng ghi sổ mang tiền tố `RINV/…` (vd `RINV/2026/08/0001`), chứng từ hoàn mua mang `RBILL/…` — chuẩn Odoo (credit note/vendor refund có dãy số riêng, không dùng chung tên với dãy hoá đơn `INV/…`); BE `AccountMoveSequenceService.buildPrefix` sinh tiền tố “R” + mã sổ theo mẫu năm/tháng khi sổ bật `refund_sequence` (sổ không bật giữ mẫu mặc định như cũ), áp cho mọi đường ghi sổ chứng từ hoàn (reversal tường minh, hoàn trả từ hoá đơn, sửa nháp rồi ghi sổ). Chứng từ hoàn tạo trước bản sửa này mang tên dạng hoá đơn (vd `INV/2026/08/0001` của lượt thử hoàn trả đầu tiên 13:18 ngày 2026-12-24) là tên cũ chưa chuẩn — đã đổi dữ liệu trực tiếp trong DB của môi trường này thành `RINV/2026/08/0001` (chứng từ hoàn thứ hai sinh sau restart mang đúng dãy nên chuyển thành `RINV/2026/08/0002` để không trùng số); số tiếp theo của dãy tự sinh từ số lớn nhất đã có.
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
  không phải trình bày FE. **Đính chính phạm vi bao đóng 2026-12-27 (payment gộp `PBNK1/2026/00016` —
  INV/2026/00007 trả một phần 5.400.000 cùng INV/2026/00005 trả đủ):** bao đóng **không lan qua dòng thuộc
  sở hữu của chứng từ thanh toán** (`line.payment != null`) — trước đây dòng công nợ tổng của payment
  (63.700.000, thuộc nhóm full-reconcile 36 cùng INV/00005) làm cầu kéo dòng INV/00005 58.300.000 vào bảng
  Hạng mục đối soát của INV/00007 và `relatedPayments` của INV/00007 cộng 63.700.000. Nay từ một hoá đơn,
  bảng chỉ gồm các partial chạm dòng của chính hoá đơn đó (với mọi thanh toán đã trả cho nó) cộng mở rộng
  theo nhóm full-reconcile của chính các partial đó; dòng của payment vẫn là hạng mục khi partial của hoá
  đơn chạm tới nhưng không làm cầu sang hoá đơn anh em. Xem từ chính bút toán thanh toán gộp vẫn đủ mọi
  hoá đơn đã trả (tập hạt giống chạm dòng payment), bao đóng qua dòng hoá đơn/phải trả lương giữ nguyên
  (ERP 11 hai thanh toán trả một hoá đơn × txu3 2483, SLR × 2488). Ca thật đã kiểm chứng live: INV/00007
  đúng 2 hạng mục đã đối soát 5.400.000 + Thanh toán liên quan 5.400.000, `JournalEntryServiceTest` 39/39
  — cần restart JVM BE chính 8080 (xem mục 9). **Đính chính tiếp cùng ngày theo góp ý người dùng (cột
  Nợ/Có):** Nợ/Có của mỗi hạng mục là **phần thuộc phạm vi tập partial đang hiển thị trên trang đó** (cộng
  theo phía của từng partial chạm dòng), không phải tổng gross của dòng — từ INV/2026/00007, dòng công nợ
  của `PBNK1/2026/00016` hiện Có 5.400.000 (đúng phần payment này đối soát riêng với hoá đơn này, kể cả
  khi còn thanh toán khác cùng xuất hiện trong bảng, mỗi thanh toán tự thể hiện số của nó) và dòng phải thu
  của chính hoá đơn hiện Nợ 5.400.000 đã đối soát thay vì 15.400.000 tổng hoá đơn; xem từ bút toán thanh
  toán gộp, mỗi hoá đơn hiện đúng phần phân bổ của nó (58.300.000/5.400.000) cộng bằng dòng payment
  63.700.000. Nhóm đã đối soát trọn vẹn không đổi giá trị (phạm vi = gross, vẫn cân bằng như
  `open_reconcile_view` của Odoo) và tổng Nợ luôn bằng tổng Có trong phạm vi hiển thị.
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
| `GET /acc/journal-entries/{id}` | — | Chi tiết + `lines[]` (kèm `journalName`, đối tác, `balance`) nạp form; hoá đơn kèm `paymentState`/`amountTotal`/`amountResidual`/`invoiceOrigin`/`relatedPayments[]`/`relatedOrders[]` cho khối INV và các trường hoá đơn (`invoiceDate`, `invoiceDateDue`, `invoicePaymentTermId`, `amountUntaxed`, `amountTax`, `amountTotalWords`, `currencyName`, `companyName` + dòng `displayType`/`productName`/`quantity`/`uomName`/`priceUnit`/`priceSubtotal`/`taxNames`/`taxLineName`) cho tab Chi tiết hoá đơn; bút toán lương kèm `relatedPayslips[]`/`reconciledItems[]` (mỗi hạng mục là một dòng bút toán tham gia đối chiếu kèm số chứng từ chứa dòng, tài khoản, diễn giải, đối tác, Nợ/Có của dòng, tổng đã đối soát trên dòng trong phạm vi bút toán này và `fullReconcileIds` — đính chính 2026-12-21 theo `open_reconcile_view` của Odoo; FE không hiển thị hai trường tổng-đã-đối-soát/nhóm-toàn-phần thành cột theo yêu cầu người dùng) + `relatedPayments[]` cho khối bút toán phiếu lương; hoá đơn kèm `relatedRefunds[]`/`relatedReturnPickings[]`/`relatedRefundPayments[]` và chứng từ hoàn kèm `reversedEntry` cho khối Thông tin hoàn trả (sau Divider)/Hoá đơn gốc ở tab Thông tin chung (2026-12-24 — `RelatedRefund{id,name,moveType,date,state,journalName,amountTotal,amountResidual,paymentState,lines[]}` với `lines[]={accountCode,accountName,debit,credit}` là dòng bút toán của chứng từ hoàn (511/33311/1311 phía bán), `RelatedReturnPicking{id,name,pickingType,state,dateDone,originPickingId/Name}`, `relatedRefundPayments` dùng lại shape `RelatedPayment` kèm `refundId/refundName` của chứng từ hoàn được hoàn tiền — payment đối soát thật với chứng từ hoàn và/hoặc còn liên kết đăng ký chưa đối soát; bổ sung 2026-12-24 cùng đợt dấu ngắt + 3 phần hoàn trả, cần restart JVM BE); `relatedPayments[]` nay tính cho **mọi loại bút toán có phần thanh toán** (payment đối tác đang đối soát thật với dòng phải thu/phải trả + payment sở hữu dòng của chính bút toán thanh toán) cho bảng Thanh toán liên quan dùng chung ngoài khối hoá đơn/khối phiếu lương, và `reconciledItems[]` tính cho mọi bút toán có đối soát (cần restart JVM BE) |
| `POST /acc/journal-entries` | `{journalId,date,ref,partnerId,lines:[{accountId,debit,credit,name,partnerId,dateMaturity}]}` | Tạo nháp; giữ `savedEntryId`, nạp bản nháp lên form |
| `PUT /acc/journal-entries/{id}` | Như POST | Sửa nháp; nguyên trạng = no-op 200 (xem mục 5) |
| `PUT /api/invoices/{id}/lines` | `{lines:[{lineId?,productId?,accountId?,name?,quantity,priceUnit,taxIds}]}` — TOÀN BỘ tập dòng sản phẩm mong muốn (2026-12-22) | Chỉ INV/BILL (+refund) nháp; BE sửa tại chỗ theo `lineId`/xoá dòng thiếu/tính lại thuế/tổng/dòng kỳ hạn + tái sinh định giá kho COGS-152 (xem mục 5 + `ERP_API_REFERENCE.md` §3.2c); từ 2026-12-26 thuế dòng đã có bị khoá (tập hiệu lực sau fiscal mapping phải trùng hiện tại, gửi lại thuế cũ qua như tính lại không đổi) và thêm dòng mới qua HTTP chỉ khi hoá đơn chưa có dòng sản phẩm (đường nội bộ thêm đơn hàng đi qua cờ `internalCall` `@JsonIgnore`); FE gọi trực tiếp từ lưới sửa dòng hoá đơn NHÁP ở tab Chi tiết hoá đơn (phục hồi 2026-12-24 lượt mới; BE cũng giữ cho đường nội bộ cắt chứng từ hoàn khi Hoàn trả — đường này gửi lại thuế hiện tại nên không bị khoá) |
| `POST /api/invoices/{id}/additional-order` | `{lines:[{productId,quantity,priceUnit?,taxIds?}]}` (hộp thoại Thêm đơn hàng trên hoá đơn nháp) | Envelope `{data:SupplementaryOrderResponse}`; FE nạp lại chi tiết hoá đơn + hiện dòng thông báo xanh dưới header (đơn mới đã xác nhận kèm phiếu kho chờ, hoá đơn đã tăng lượng) — xem mục 5 |
| `GET /api/invoices/{id}/return-eligibility` | — (nạp khi mở hoá đơn đã ghi sổ) | Envelope `{data:InvoiceReturnEligibilityResponse}`; FE chỉ hiện nút Hoàn trả khi `eligible` (đã ghi sổ + thanh toán đủ suy từ đối soát thật + hàng đã giao/nhận còn chưa hoàn) — xem mục 5 |
| `POST /api/invoices/{id}/return` | `{lines:[{productId,quantity}],reason?,refundPayment?{journalId,paymentDate?,amount?}}` (hộp thoại Hoàn trả, từ 2026-12-24) | Envelope `{data:InvoiceReturnResponse{refundId,refundName,returnPickingIds,returnPickingNames,paymentId?,paymentName?,paymentAmount?}}`; FE đóng hộp, nạp lại hoá đơn, hiện dòng thông báo kèm liên kết mở chứng từ hoàn + phiếu trả kho (+ chứng từ hoàn tiền và số tiền khi có `paymentId`); không gửi `refundPayment` (tắt công tắc Hoàn tiền ngay) thì tiền hoàn qua nút Thanh toán trên chứng từ hoàn — xem mục 5 |
| `POST /api/invoices/{id}/return-excess` | `{lines:[{productId,quantity}],reason?}` (hộp thoại Hoàn hàng phần vượt từ dòng `BELOW_*`, từ 2026-12-24) | Envelope `{data:InvoiceReturnExcessResponse{invoiceId,invoiceName,returnPickingIds,returnPickingNames,lines[{productId,productName,quantity}]}}`; chỉ sinh phiếu trả kho đã xác nhận đưa phần vượt về kho (không chứng từ hoàn/tiền — hoá đơn đã phản ánh đúng số còn mua); FE nạp lại hoá đơn + hiện nút mở phiếu trả dưới header — xem mục 5 |
| `POST /acc/journal-entries/{id}/post` | Không body | Ghi sổ: lock-date + cấp số; với INV/BILL đồng thời sinh dòng định giá kho COGS/pdiff (`generateValuationLinesOnPost`, mirror `_create_cogs_lines` của Odoo) |
| `POST /acc/journal-entries/{id}/draft` | Không body | Đưa về nháp (từ đã ghi sổ/huỷ) |
| `POST /acc/journal-entries/{id}/cancel` | Không body | Huỷ nháp → đã huỷ |
| `DELETE /acc/journal-entries/{id}` | Không body | Chỉ đã huỷ; nháp chưa huỷ bị chặn 400. INV/BILL/RINV/RBILL đã huỷ đi qua `unlinkOrReverse("unlink")` như refund (đính chính 2026-12-25 — trước đây INV/BILL bị `requireEntry` chặn lỗi loại chứng từ); dòng còn gắn payment/đối soát vẫn chặn xoá |
| `GET /api/payments/reconcile/invoice-payments` | `invoiceId` | Envelope `{data: InvoiceReconcilePaymentCandidateResponse[]}` — dư chưa phân bổ như widget outstanding credits/debits của Odoo: mọi payment đã ghi sổ (payment + bút toán) cùng tài khoản dòng kỳ hạn + cùng họ commercial partner, trái dấu, residual dòng thanh toán suy > 0 (không cần liên kết với hoá đơn, thanh toán thừa hiện đủ, đã partial với chính hoá đơn hiện phần còn lại), thứ tự ngày dòng giảm dần; mỗi mục kèm `paymentId/paymentName/paymentDate/journalName/amount/amountResidual/amountToApply` với `amountToApply` = min(residual thanh toán, residual hoá đơn). Nguồn cho khối “Dư có chưa phân bổ” dưới tổng cộng ở tab Chi tiết hoá đơn (2026-12-27; lỗi chỉ ẩn khối) |
| `POST /api/payments/reconcile/invoice-payment` | `{invoiceId, paymentId}` | Envelope `{data: InvoicePaymentReconcileResultResponse{appliedAmount, invoiceResidualAfter, paymentResidualAfter}}` — nút Thêm của khối trên: BE tính số áp dụng tại thời điểm gọi = min(residual hoá đơn, residual dòng thanh toán) (thanh toán thừa áp một phần, không cần liên kết, áp tiếp được khi đã partial), áp đúng số qua overload chỉ định số tiền; FE nạp lại hoá đơn + hiện thông báo số đã áp trong khối, lỗi BE hiện nguyên văn trong khối |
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
trên header — ESLint sạch, `tsc` 0 lỗi mới, `/entries/16` HTTP 200 sau sửa. Mở rộng Thanh toán liên quan cho mọi bút toán (2026-12-21): `JournalEntryServiceTest` 20/20 xanh (thêm `paymentEntryDetailListsItsOwnPaymentAsRelatedPayment` + `manualEntryDetailListsCounterpartPaymentAsRelatedPayment`); live trên bản BE tạm cổng 18083 từ jar mới (đã tắt): bút toán thanh toán `PCSH1/2026/00001`/`PCSH1/2026/00002`/`PBNK1/2026/00006` trả `relatedPayments` đúng chính payment sở hữu nó với số đã đối soát trọn, `MISC`/`STJ` trả rỗng (FE tự ẩn bảng), INV và SLR không đổi; FE ESLint sạch `ButToanDetail.tsx`, `tsc` 0 lỗi mới ở file đã sửa, `/entries/8|7|16|1` đều HTTP 200. Cần restart JVM BE chính rồi tải cứng trang bút toán thanh toán để thấy bảng mới. Chuẩn hoá cột chọn-cột theo bảng Hạng mục đối soát cho mọi bảng có nút chọn cột (2026-12-21, làm rõ phạm vi theo góp ý người dùng — chỉ sửa nút/cột “Chọn cột hiển thị”: không resize cột này, cột này không mô tả/không chứa nội dung; khôi phục resize mọi cột dữ liệu đã bỏ quá tay ở lượt ngay trước): `ColumnVisibilityPickerCell` dùng chung bề rộng 48px ở mọi bảng, 11 bảng có nút chọn cột bỏ cột icon mở 40px (chi tiết Bút toán/Chứng từ thanh toán/Báo giá/Yêu cầu báo giá) cộng 2 bảng Chứng từ liên quan ở chi tiết Phiếu lương cùng mẫu INV, các bảng Bút toán phát cột chọn-cột cuối theo px 48px qua colgroup riêng với `picker` khóa trong `fixedColumnKeys` trong khi các cột dữ liệu vẫn còn `ResizableTableCell`/`startColumnResize`; ESLint sạch 7 file đã sửa, `tsc` 0 lỗi mới ở các file này (1 lỗi cũ `ColumnVisibilityPicker.tsx` về `sx` của Popover không đổi), `/entries`, `/entries/7|8|16|1`, `/accounting/customer-payments/1`, `/demo/baogia/1`, `/demo/yeucaubaogia/1`, `/hr/employees`, `/hr/payslips/2` đều HTTP 200 (kéo một cột dữ liệu không còn làm đổi bề rộng cột chọn-cột — kiểm chứng tay bằng cách kéo mép một ô tiêu đề dữ liệu). Đính chính mở rộng theo nhóm full-reconcile (2026-12-21, ERP 11 ↔ txu3 2483): `JournalEntryServiceTest` 21/21 xanh (thêm `paymentEntryDetailReconciledItemsExpandToWholeFullReconcileGroup`); live trên JVM chính 8080 đã thay bằng `erp.jar` mới (từ `main-app`; muốn chạy lại bằng IntelliJ thì dừng tiến trình jar trước): quét toàn bộ 18 bút toán — cả 15 bút toán có đối soát cân bằng trong bảng Hạng mục đối soát (trước sửa 10/11/14/15/17 lệch), entry 11 hiện đủ 3 dòng INV 5.280.000 + hai payment 2.640.000, SLR 13 không đổi; `/en/accounting/entries/11|13|15` HTTP 200. Đính chính bao đóng + gắn partial cũ (2026-12-21): `JournalEntryServiceTest` 22/22 + `ReconciliationServiceTest` 3/3 + `CashDiscountServiceTest` 2/2 xanh; live JVM 8080 jar mới — ERP 9/10/11 cùng hiện 3 dòng cân bằng dù hai partial mang nhóm tách 4/8 (dòng INV `fullReconcileIds=[8,4]`), quét 18 bút toán không còn bảng nào lệch. Thanh toán liên quan theo tập bao đóng (2026-12-21): `JournalEntryServiceTest` 23/23 (thêm `paymentEntryDetailRelatedPaymentsIncludeSiblingPaymentFromSameSet`); live JVM 8080 jar mới — entries/11 và entries/10 đều hiện đủ 2 payment (chính nó + anh em, mỗi payment đã đối soát 2.640.000), INV 9 vẫn 2, SLR 13 vẫn 1; `/en/accounting/entries/11|10|9` HTTP 200. Rào loại sổ + LEFT JOIN open-items (2026-12-21): `JournalEntryServiceTest` 25/25 (thêm `manualEntryInCashJournalIsRefused` + `manualEntryUpdateSwitchingToBankJournalIsRefused`; ca sửa bút toán thanh toán ở sổ cash giữ xanh) + `ReconciliationServiceTest` 6/6; live bản tạm 18084 từ jar mới (đã tắt): tạo bút toán tay ở sổ Ngân hàng trả 400 đúng thông điệp general-journal, tạo+ghi sổ bút toán tay sổ MISC hiện trong open-items `q=1311` kèm dòng Có 1311 partner NULL của `PBNK1/2026/00007` cũ (tổng 4) rồi xoá bản tạm về 3, tạo nháp chứng từ thanh toán + huỷ đạt; FE ESLint sạch `ButToanDetail.tsx`, `tsc` không lỗi ở file này. Cần restart JVM chính từ IntelliJ (8080) để rào có hiệu lực. Đính chính đơn bổ sung gắn vào hoá đơn + cảnh báo gom tổng (2026-12-23 theo góp ý người dùng): `InvoiceQuantityWarningServiceTest` 12/12 (thêm 3 ca tổng-gắn-kèm: INV đơn bổ sung qua ghi chú gánh đủ thì im lặng, vẫn thiếu so với tổng thì báo vượt trên tổng, BILL đơn bổ sung qua token gánh đủ thì im lặng) + `InvoiceExcessOrderServiceTest` 4/4 (thêm khẳng định liên kết dòng hoá đơn↔đơn bổ sung, chuyển `qty_invoiced` hai chiều và trạng thái hoá đơn `INVOICED`/`"invoiced"` của cả hai đơn) chạy kèm `InvoiceLineEditServiceTest` 16/16 + `JournalEntryServiceTest` 32/32 + `PurchaseOrderServiceTest` 26/26 + `SaleOrderServiceTest` 24/24 + `InvoiceServiceTest` 5/5 + `InvoiceTaxEditServiceTest` 12/12 xanh; đối chiếu live trên bản BE tạm cổng 18099 từ jar mới (đã tắt, JVM chính 8080 không đụng): `GET /acc/journal-entries/7` (INV/2026/00001) trả `quantityWarnings=[]` — trước sửa còn 2 dòng vượt đã giao/vượt số đặt trên S00001 dù S00011 đã giao đủ phần vượt; `POST /api/invoices/7/supplementary-order` bị từ chối 400 "Hoá đơn hiện không vượt số lượng đã đặt trên đơn gốc nào" và không sinh thêm đơn (đơn bán mới nhất vẫn S00011); chi tiết S00011 hiện `customerInvoices=[INV/2026/00001]` qua ghi chú dẫn xuất (trước sửa rỗng); BILL/2026/08/0001–0002 và INV/2026/00002 giữ im lặng như cũ. **Cần restart JVM BE chính 8080** rồi tải cứng trang hoá đơn để thấy hết cảnh báo/dòng nút tạo đơn bổ sung khi tổng đã khớp. Bổ sung cùng ngày theo quyết định không sao chép vòng ép tổng của Odoo (đo trực tiếp txu3 như mục 5): dòng `BELOW_*` không còn nút RINV — FE gỡ handler tạo chứng từ hoàn trên dòng thiếu, BE đổi thông điệp chiều thiếu thành thông tin tiến độ theo ý định (giữ hàng: lập hoá đơn phần còn lại khi cần qua nút tạo hoá đơn trên đơn; trả hàng: phiếu trả + hoàn tiền trên hoá đơn gốc đã ghi sổ nếu phần trả đã lập hoá đơn), khoá bằng khẳng định message trong 2 ca `BELOW_*` của `InvoiceQuantityWarningServiceTest` (12/12 + `InvoiceExcessOrderServiceTest` 4/4 xanh, FE ESLint sạch `ButToanDetail.tsx`); endpoint reversal giữ nguyên cho chứng từ hoàn tường minh trên hoá đơn gốc khi trả hàng thật. **Cần restart JVM BE chính 8080** để thấy thông điệp mới. Bổ sung cùng ngày (mặt hàng mới): INV/2026/00002 thêm Laptop ×1 trên đơn Ram S00002 trước đây `quantityWarnings=[]` vì dòng thêm tay không liên kết bị bỏ qua — BE nay tính lượng thêm tay vào invoiced hiệu dụng (nhóm đặt=0 neo đơn gốc), kiểm chứng live jar mới cổng 18099 (đã tắt, JVM chính không đụng): entry 9 trả 2 cảnh báo Laptop vượt đã giao + vượt số đặt (vượt 1, `orderId=2/S00002`), trang đơn S00002 lọc thấy cả hai (banner lượt trước giữ dòng vượt số đặt kèm nút tạo đơn bổ sung); `InvoiceQuantityWarningServiceTest` 14/14 (thêm ca mặt hàng mới hai chiều) + `InvoiceExcessOrderServiceTest` 5/5 (thêm ca gắn dòng thêm tay sang đơn bổ sung). **Cần restart JVM BE chính 8080** để cổng chính có cảnh báo mặt hàng mới. Thiết kế lại 2026-12-24: BE `InvoiceReturnServiceTest` 6/6 + `InvoiceExcessOrderServiceTest` 8/8 (gồm ca thêm đơn từ hoá đơn nháp) + `SaleOrderServiceTest` 24/24 + `PurchaseOrderServiceTest` 26/26 xanh cùng đợt kiểm chứng của mục này; FE ESLint sạch `ButToanDetail.tsx`, `tsc` 0 lỗi ở file này. Kiểm chứng live trên cổng 8080 đang chạy: `GET /api/invoices/7/return-eligibility` trả `eligible=false` (chưa thanh toán) với số có thể trả đúng từng sản phẩm và BILL/2026/08/0001–0002, INV/2026/00002 trả `eligible=true` — JVM chính đã nạp code mới (chỉ cần restart nếu chạy lại bản cũ); thử tay khi cần: hoá đơn nháp → Thêm đơn hàng (đơn mới xác nhận kèm phiếu chờ, lượng hoá đơn tăng khớp đơn) → Ghi sổ; hoá đơn đã thanh toán + đã giao → Hoàn trả một phần (phiếu trả kho đã xác nhận + chứng từ hoàn đã ghi sổ, tiền hoàn qua nút Thanh toán trên chứng từ hoàn); đơn đã giao/đã thanh toán bấm Huỷ phải bị chặn kèm hướng dẫn hoàn trả. Bổ sung cùng ngày (khối Thông tin hoàn trả + tên RINV/RBILL theo góp ý người dùng): BE `AccountMoveSequenceServiceTest` 9/9 (gồm ca chứng từ hoàn bán `RINV/2026/08/0001` + ca hoàn mua `RBILL/2026/08/0001` trên sổ bật `refund_sequence`) + `JournalEntryServiceTest` 33/33 (gồm ca `relatedRefunds`/`reversedEntry`) + `InvoiceReturnServiceTest` 6/6 xanh; FE ESLint sạch `ButToanDetail.tsx`, `tsc` 0 lỗi toàn dự án, `/en/accounting/entries/7|24` và `/en/accounting/customer-invoices/7` HTTP 200; đối chiếu live cổng 8080: `GET /acc/journal-entries/7` (INV/2026/00001) trả hai chứng từ hoàn `RINV/2026/08/0001` (id 24, phiếu trả WH/IN/00010) + `RINV/2026/08/0002` (id 25, WH/IN/00011) kèm hai phiếu trả liên quan, `GET /acc/journal-entries/24` trả `reversedEntry` đúng hoá đơn gốc INV/2026/00001 — chứng từ hoàn đầu tiên tạo trước bản sửa tên từng mang `INV/2026/08/0001` đã đổi tên trực tiếp trong DB thành `RINV/2026/08/0001` và chứng từ hoàn thứ hai chuyển thành `RINV/2026/08/0002` trong cùng lượt để hết trùng số (JVM chính đã nạp bản sửa tên từ restart 13:41 cùng ngày). Hai khoá sửa dòng hoá đơn (2026-12-26): BE 52/52 xanh như bullet khoá ở mục 5 (`InvoiceLineEditServiceTest` 19 + `InvoiceTaxEditServiceTest` 13 + `InvoiceExcessOrderServiceTest` 8 + `InvoiceReturnServiceTest` 12, chạy lại trên code cuối), FE ESLint sạch `ButToanDetail.tsx` + `tsc` 0 lỗi ở file đã sửa — cần restart JVM BE chính 8080 rồi thử tay: hoá đơn nháp đã có dòng → ô thuế disabled, nút Thêm dòng disabled (tooltip hướng thêm hàng trên đơn gốc), sửa lượng/đơn giá vẫn Lưu/Ghi sổ bình thường; gọi thẳng API đổi thuế/thêm dòng bị 400 đúng thông điệp khoá. Phạm vi bao đóng ở payment gộp (2026-12-27): `JournalEntryServiceTest` 39/39 (thêm ca hồi quy đúng số liệu thật INV/2026/00007 trả một phần 5.400.000 trong `PBNK1/2026/00016` cùng INV/2026/00005 — từ INV/00007 chỉ 2 hạng mục đã đối soát 5.400.000 và `relatedPayments` 5.400.000, INV/00005 vắng mặt); smoke live jar tạm cổng 18096 (đã tắt, JVM chính 8080 không đụng): INV/00007 đúng 2 dòng/5.400.000, INV/00005 đúng 2 dòng/58.300.000, bút toán thanh toán gộp đủ dòng cả hai hoá đơn với dòng payment đã đối soát trọn 63.700.000, entry 11 cũ vẫn đủ 3 dòng cân bằng + payment anh em, INV/2026/00002 giữ đủ 3 dòng — **cần restart JVM BE chính 8080** rồi mở INV/2026/00007 tải cứng trang để thấy bảng đúng phạm vi. Cột Nợ/Có theo phạm vi (2026-12-27 tiếp): `JournalEntryServiceTest` 39/39 (ca payment gộp + ca hoá đơn trả một phần nay khẳng định cả Nợ/Có theo phạm vi 5.400.000/2.640.000); smoke live jar tạm cổng 18097 (đã tắt): INV/00007 Nợ/Có đều 5.400.000, INV/00005 đều 58.300.000, bút toán thanh toán gộp INV/00005 58.300.000 + INV/00007 5.400.000 = payment 63.700.000, entry 11/INV/2026/00002/SLR 16 giữ nguyên giá trị trọn vẹn — mọi góc nhìn đều cân bằng Nợ = Có trong phạm vi hiển thị; vẫn cần restart JVM BE chính 8080 (jar đã build) rồi tải cứng trang hoá đơn. Khối “Dư có chưa phân bổ” (2026-12-27): `ReconciliationServiceTest` 16/16 (thêm 4 ca: danh sách chỉ gồm payment liên kết đã ghi sổ ≤ còn nợ — kèm ca bằng nhau được liệt kê, payment thừa/nháp/đã đối soát với hoá đơn bị loại; Thêm áp trọn payment ≤ còn nợ kể cả chứng từ gộp; Thêm payment thừa bị từ chối không tạo partial; Thêm payment không liên kết bị từ chối); smoke live jar tạm cổng 18098 (đã tắt, JVM chính 8080 không đụng; instance tạm sót từ lượt trước đã tắt để build lại jar): `GET /api/payments/reconcile/invoice-payments?invoiceId=999999999` và với INV/2026/00007 đã ghi sổ (id 108) đều 200 `{success:true,data:[]}`, `POST .../invoice-payment` với payment không tồn tại bị 400 đúng thông điệp; FE ESLint sạch `ButToanDetail.tsx` (sau --fix padding-line), `tsc` 0 lỗi ở file này, `/en/accounting/entries/7` HTTP 200 — **cần restart JVM BE chính 8080** rồi thử tay: mở hoá đơn đã ghi sổ còn nợ có payment cũ đã gỡ đối soát ≤ còn nợ → khối hiện dưới tổng cộng ở tab Chi tiết hoá đơn → Thêm → hoá đơn giảm đúng số, payment chuyển vào bảng Thanh toán liên quan. **Bám widget Odoo (2026-12-27 lượt sau):** probe live txu3 `probe_odoo_unalloc_synth_20261227.py`/`probe_odoo_unalloc_synth2_20261227.py`/`probe_odoo_unalloc_partial_20261227.py` (dữ liệu ZZPROBE-UC đã dọn sạch) + mã nguồn 20.0 `_compute_payments_widget_to_reconcile_info` chốt miền widget (cùng tài khoản kỳ hạn, commercial partner, trái dấu, posted, residual ≠ 0; không liên kết, không trần số tiền, không loại partial-cùng-hoá-đơn, thứ tự ngày/tên giảm dần; ca thật BILL/2026/08/0002 ↔ PBNK1/2026/00002 `invoice_ids=[]`); `ReconciliationServiceTest` 18/18 + `PaymentServiceTest` 31/31 + `JournalEntryServiceTest` 39/39 + `CashDiscountServiceTest` 2/2 xanh (ca danh sách đủ các loại bị loại + thừa/partial-cùng-hoá-đơn/con-cùng-gốc được liệt kê, Thêm áp min cho thừa, Thêm payment tạm ứng chưa liên kết, Thêm tiếp sau partial, Thêm cùng họ commercial); smoke live jar tạm cổng 18099 (đã tắt, JVM chính 8080 không đụng, chỉ đọc): INV/2026/00006 trước đây trống nay liệt kê đủ 10 khoản dư cùng khách Vo Van Tung/1311 gồm khoản thừa 662.488.000 với `amountToApply` = min 15.400.000 và thứ tự ngày/tên giảm dần khớp Odoo; FE ESLint sạch `ButToanDetail.tsx`, `tsc` 0 lỗi toàn dự án — **cần restart JVM BE chính 8080** rồi mở hoá đơn còn nợ tải cứng trang để thấy khối theo khách hàng hiện tại kể cả payment chưa từng liên kết hoá đơn.

**10. Giới hạn & khác biệt Odoo.** Vòng đời xoá (phải huỷ trước) là quyết định của dự án, khác
`unlink` của Odoo ở chỗ nháp chưa huỷ không xoá trực tiếp được. Đưa-về-nháp theo `button_draft` của Odoo (chỉ rào trạng thái — đo live
txu1 + cổng G68) nhưng **riêng INV/BILL đã ghi sổ gỡ đối soát thanh toán trước khi về nháp từ 2026-12-22** (mirror phiếu lương, lệch Odoo có chủ đích — xem mục 5); huỷ hoá đơn qua endpoint journal đã mirror `button_cancel` (gỡ đối soát + cancel) qua `DocumentReversalService`; xoá chứng từ hoá đơn đã huỷ qua endpoint journal đã mở từ 2026-12-25 (INV/BILL/RINV/RBILL đã huỷ đi qua `unlinkOrReverse("unlink")` sau rào dòng payment/đối soát — đính chính câu “vẫn chặn ở endpoint journal” trước đây, xem mục 5; `JournalEntryServiceTest` 37/37 gồm 3 ca xoá INV/BILL đã huỷ + chặn INV nháp, cần restart JVM BE chính). Đã xử lý 2026-12-22: sửa/thêm/xoá dòng sản phẩm hoá đơn nháp ngay tại tab Chi tiết hoá đơn (`PUT /api/invoices/{id}/lines` có tính lại thuế/tổng/COGS-152 phía BE — giới hạn “sửa dòng hoá đơn thuộc F-15/chưa có đường sửa” trước đây không còn). Giới hạn còn lại của đường sửa dòng: header hoá đơn (đối tác/ngày/sổ/điều kiện thanh toán) và tab Hạng mục bút toán vẫn chỉ đọc với INV/BILL (chỉ dòng hàng hoá sửa được); sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho (đúng lựa chọn đã chốt với người dùng theo hành vi Odoo thử tay; cơ chế tự áp delta vào số đặt + tính lại phiếu đã gỡ 2026-12-26 lượt mới — xem mục 5) — ngoại lệ duy nhất là bộ đếm `qty_invoiced` lưu đồng bộ theo lưới chứng từ thật mỗi lần lưu (phía bán dòng liên kết theo delta ở `InvoiceLineEditService`; phía mua qua phép repair `repairStoredInvoicedQtyForInvoice` cùng lần lưu, dù không có liên kết dòng bill ↔ dòng PO); thêm dòng mới bằng sửa tay qua HTTP đã bị khoá từ 2026-12-26 khi hoá đơn đã có dòng (chỉ còn qua đường nội bộ thêm đơn hàng đặt cờ `internalCall` hoặc hoá đơn chưa có dòng); dòng thêm tay storable qua các đường đó sinh COGS theo giá chuẩn của sản phẩm **lúc ghi sổ** (không sinh ở nháp; về nháp xoá COGS) nhưng số lượng quant không đổi qua hoá đơn (giao/nhận vật lý vẫn qua phiếu kho). Đính chính cùng ngày theo đo live Odoo txu3 (probe `probe_invoice_stock_v2/v3/v4_20261222.js`): quant/stock move không đổi ở mọi ca thêm/bớt dòng (kể cả INV liên kết đã giao sửa lượng 2→3: `qty_delivered` giữ 2, `qty_invoiced` 2→3), COGS chỉ sinh lúc post ở real_time, BILL real_time ghi toàn giá vào 152 từ nháp và cặp chênh lệch chỉ sinh lúc post khi có tài khoản pdiff — ERP đã chuyển theo đúng ba điểm này (xem mục 5); kiểm chứng live jar tạm 18093 trên INV/2026/00002: category tạm real_time → post sinh COGS 22.000.000, về nháp COGS biến mất, periodic → post không COGS, đối soát lại về `paid` nguyên trạng. Kiểm chứng đợt đầu: `InvoiceLineEditServiceTest` 7/7 mới + `JournalEntryServiceTest` thêm 2 ca reset INV/entry (chạy kèm `InvoiceTaxEditServiceTest`/`ReconciliationServiceTest` xanh), FE ESLint sạch 3 file đã sửa, `tsc` 0 lỗi mới ở các file này — **cần restart JVM BE chính** rồi thử tay vòng đời INV/BILL: đã trả → Đưa về nháp (đối soát gỡ, thanh toán giữ) → thêm dòng → Ghi sổ (tổng/COGS-152 tính lại lúc ghi sổ, chưa tự về đã thanh toán) → Đối soát với payment cũ hoặc Thanh toán mới. Khép kín thêm 2026-12-23 (xem mục 5): INV tạo từ đơn bán và BILL tạo từ đơn mua không còn sinh COGS/pdiff ở nháp, refund sinh định giá đảo chiều lúc ghi sổ, fallback đơn giá vốn theo cost method FIFO/AVCO — kiểm chứng `InvoiceLineEditServiceTest` 16/16 + `PurchaseOrderServiceTest` 26/26 + `InvoiceServiceTest` 5/5 + `JournalEntryServiceTest` 30/30 và **2 run chuẩn `all_runs.js` PASS trọn (exit 0, 0 bước hỏng; ext `allMatch` 2026-12-23T04:41:18Z, core `allMatch` 05:08:08Z, cùng BE jar mới cổng 8080)** — **đã restart BE chính bằng jar mới ở cổng 8080** (muốn quay lại chạy từ IntelliJ thì dừng tiến trình jar trước). **Closing chưa đúng hoàn toàn Odoo** (rà soát 2026-12-23, chi tiết C.4): ERP đã có `POST /acc/inventory-valuation/closing` mirror thuật toán chốt kỳ của Odoo (nhóm theo tài khoản định giá, 2 dòng/Nợ 152–Có 632 cho phần chênh lệch, chặn chốt trước bút toán chốt đã ghi sổ sau đó) và đã chạy khớp Odoo trong core mixed — trong lượt rà soát đầu cùng ngày còn ghi thiếu fallback variation — **đã bổ sung ngay theo góp ý người dùng**: tài khoản định giá chưa khai variation thì closing rơi xuống tài khoản chi phí mặc định của công ty, đúng `_get_stock_valuation_account_vals` của Odoo 20 (chỉ đường closing; `InventoryValuationClosingServiceTest` 4/4 gồm ca fallback này). **Đã bổ sung 2026-12-26 — location reclassification** (sau probe live txu3 `probe_odoo_loc_reclass_20261226.py`: move `Stock → ValuedLoc` có `is_out=True, value=-3000`, move ngược `is_in=True, value=+1000`, kèm đọc mã nguồn Odoo 20.0 `_get_location_valuation_vals`/`_get_extra_balance`/`_is_in`/`_is_out`): closing nay tính các dòng phân loại lại cho kho tự khai `stock_location.valuation_account_id` riêng TRƯỚC số dư toàn cục — chỉ move DONE của sản phẩm storable `periodic` (resolve category hiện tại → công ty, không leo cha) trong (lần closing trước, ngày chốt], IN cộng giá trị có dấu/OUT trừ theo từng cặp (tài khoản kho, tài khoản định giá category), mỗi cặp đúng 2 dòng trong cùng bút toán chốt với nhãn `Closing: Location Reclassification - [<mã> <tên tài khoản kho>]`, và từng số dư toàn cục bị trừ `extra_balance` của các dòng này để không đếm trùng; ERP lưu `stock_move.value` dương nên DAO suy dấu từ chiều valued. `InventoryValuationClosingServiceTest` thêm ca đúng số probe (−4000; global 8000−4000=4000) + smoke live jar tạm 18092 Phase R dry-run PASS — xem C.4.5. Không còn là hạn chế; dữ liệu hiện tại chưa kho nào khai tài khoản riêng nên đóng góp bằng 0 như Odoo. Đính chính 2026-12-26: ghi nhận cũ “resolve tài khoản theo category cha là phần còn lại” là **sai** — mã nguồn Odoo 20.0 chỉ resolve category hiện tại → công ty, không leo cha, và ERP đã làm đúng như vậy (`ProductAccountResolverService`/`InventoryValuationClosingService`) nên đây không phải hạn chế. Riêng `stock_valuation_layer`: Odoo 20 **cũng không có** model này (cây mã nguồn 20.0 `addons/stock_account/models/` không có file nào về valuation layer; định giá chạy từ `stock.move.value` qua `_run_fifo/_run_avco/_run_standard` và `product.value` cho move COGS) — ERP replay từ `stock_move` đã done là cùng cấu trúc, không tính là thiếu sót (đã khớp ghi nhận ở `ERP_API_REFERENCE.md` mục probing). Cảnh báo lượng hoá đơn (mục 5) là phần ERP tự thêm ngoài Odoo, phía mua chỉ ở mức dòng PO vì chưa có liên kết dòng bill ↔ dòng PO; phiếu nhập/giao thủ công cho hàng ngoài đơn chưa có đường FE. Chọn cột bảng dòng chưa lưu qua các lần mở trang. **Khối dư chưa phân bổ lệch Odoo có chủ đích (2026-12-27):** widget của Odoo gồm MỌI dòng công nợ đủ điều kiện (kể cả bút toán tay Có 1311 và dòng chứng từ hoàn chưa đối soát — đều đo live liệt kê được) và hiện cả ở hoá đơn nháp (bấm Thêm trên hoá đơn nháp cũng đối soát được ở Odoo); ERP chỉ liệt kê **chứng từ thanh toán** và chỉ ở INV/BILL **đã ghi sổ** còn nợ theo chốt của người dùng cùng ngày — muốn áp bút toán tay/chứng từ hoàn thì đi màn Đối soát tay (F-16). Ngoài ra ERP không quy đổi số tiền khi payment khác tiền tệ với hoá đơn như widget Odoo (quy đổi residual công ty sang tiền tệ hoá đơn tại ngày dòng) — dữ liệu ERP hiện toàn VND nên không phát sinh; số áp của ERP tính theo residual sổ (VND). DRILL/reversal ngoài phạm vi. Lệch dữ liệu thật so với Odoo txu3 (ghi nhận 2026-12-21 khi đối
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
  Thông tin chung: Tên (md=8/lg=6/xl=4.8)+Mã vạch | Mã nội bộ/Loại/Danh mục | Đơn vị/Giá bán/Thuế bán |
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
- **Panel lịch sử bên phải (từ 2026-12-16; từ 2026-12-26 mặc định đóng và ngừng ghi mới trên mọi trang gồm
  trang này — xem A.3):** cả danh sách và chi tiết/tạo đều có right panel "Lịch sử trên
  trang" (`ProductHistoryPanel`) hiển thị hoạt động của người dùng trong phiên hiện tại (mở danh sách, tìm kiếm,
  lọc đã lưu trữ, mở/xem sản phẩm, lưu trữ sản phẩm, mở form tạo, tạo/lưu thành công, lưu thất bại, chuyển tab)
  — nguồn client-side `sessionStorage` (tối đa 100 sự kiện, khử trùng lặp trong 3 giây), không gọi API BE. Panel
  chia layout chính thành hai phần trong cùng một hàng flex: trái là nội dung trang (Card flexGrow), phải là panel lịch sử (độ rộng cố định theo state, kẹp 240–640px), hai phần luôn cộng lại bằng 100% bề ngang — phần này rộng thêm thì phần kia hẹp lại; mở rộng/thu hẹp bằng cách kéo đường viền dọc chung — kéo sang trái panel rộng thêm (nội dung hẹp lại), sang phải panel hẹp lại (nội dung rộng thêm) (240–640px, nhớ độ rộng + trạng thái mở qua
  `localStorage`), đóng hẳn bằng nút X trên header panel và mở lại bằng nút `tabler-layout-sidebar-right` ở
  góc phải trên cùng hàng tiêu đề trang; có nút xóa toàn bộ lịch sử trong panel. Cạnh ngoài của cả hai phần dùng chung một khung (wrapper bo góc 2px tràn-clip với viền/bóng theo skin của theme cha qua `.txu-history-split` trong `globals.css` — default có bóng như Card, bordered có viền; đính chính 2026-12-27 như A.3 — Card và panel bỏ viền/bo góc/bóng riêng) nên nhìn tổng thể là một khối; đường phân cách duy nhất giữa hai phần là nét đứt dọc, con trỏ hiện dạng kéo ngang (`ew-resize`) khi rê vào. Hàng tiêu đề của trang cũng được kéo lên hài hòa với hàng tiêu đề panel (padding-top của Card giảm
  xuống 12px qua rule `.txu-history-split` — xem A.3).
  (Từ 2026-12-16 trình bày này áp dụng cho **mọi trang chức năng trừ bốn trang Báo cáo** bằng panel dùng chung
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
Kế toán → Báo cáo → Bảng cân đối; `/demo/baocaocandoi`.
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
cây mở/thu gọn. **2. Điểm vào:** Kế toán → Báo cáo → Bảng cân đối thử; `/demo/bangcandoithu`.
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
thành cột Nợ/Có theo dấu. **2. Điểm vào:** Kế toán → Báo cáo → Sổ cái; `/demo/socai`.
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
Bảng cân đối (F-11) và chỉ đổi cách resolve + cây dữ liệu. **2. Điểm vào:** Kế toán → Báo cáo →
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

**2. Điều hướng & điểm vào.** Menu Kế toán → Đối soát. URL `/accounting/reconcile`; vào thêm bằng đường trực tiếp `?payslipId={id}` — chế độ ứng viên lọc sẵn theo phiếu đó (mục 4/5; nút Đối soát ở header phiếu đã gỡ từ 2026-12-27 thay bằng khối “Dư có chưa phân bổ” ngay trên trang phiếu — đường trực tiếp vẫn hoạt động, như với hoá đơn bên dưới); và từ nút Đối soát trên chi tiết INV/BILL (F-04/F-22/F-23) với `?invoiceId={id}` từ 2026-12-22 — chế độ ứng viên lọc sẵn theo hoá đơn đó (dòng kỳ hạn còn mở + dòng công nợ của payment cũ đã liên kết khớp nhất; mục 5; nút ở header hoá đơn đã gỡ từ 2026-12-27 thay bằng khối “Dư có chưa phân bổ” ngay trên trang hoá đơn — đường trực tiếp `?invoiceId=` vẫn hoạt động). Route file chỉ render trực tiếp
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
  về nháp rồi ghi sổ lại (B.4 mục 5). FE từng hiện nút Đối soát trên chi tiết hoá đơn chỉ khi chế độ này có cả
  hai dòng và mở `/accounting/reconcile?invoiceId={id}` (trang tự gắn tên hoá đơn lên ô tìm kiếm,
  sửa ô tìm kiếm thì thoát chế độ theo hoá đơn như chế độ phiếu) — từ 2026-12-27 nút header đó đã gỡ
  theo yêu cầu người dùng, thay bằng khối “Dư có chưa phân bổ” ngay dưới tổng cộng ở tab Chi tiết
  hoá đơn (danh sách mọi payment cùng khách/tài khoản còn dư chưa phân bổ kèm nút Thêm, endpoint `/reconcile/invoice-payments`
  + `/reconcile/invoice-payment` — xem B.4 mục 5); chế độ ứng viên ở BE và đường trực tiếp `?invoiceId=`
  ở màn hình này giữ nguyên. Đối soát cặp này dùng đúng đường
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
position + tổng) — hoặc sửa xong bấm thẳng Gửi/Xác nhận/Yêu cầu phê duyệt: form tự lưu trước khi chuyển
trạng thái (lưu lỗi thì dừng). Đã gửi: Gửi lại/Xác nhận/Yêu cầu phê duyệt; Cần phê duyệt: Phê duyệt (tạo phiếu nhập chờ ở
kho như Odoo); Đã xác nhận: Tạo hoá đơn mua khi còn chờ hoá đơn. Đã hủy: Đặt lại nháp hoặc Xóa hẳn.

**5. Nghiệp vụ & quy tắc.**
- FE validate trước khi gửi: bắt buộc nhà cung cấp, tối thiểu 1 dòng sản phẩm, mỗi dòng chọn sản phẩm và số
  lượng > 0. Đơn giá trống được phép (BE resolve giá NCC → giá chuẩn, tuyệt đối không dùng giá bán); thuế chỉ
  chấp nhận thuế mua (`type_tax_use=purchase` — FE lọc sẵn, BE kiểm lại). Mọi lỗi BE hiện nguyên văn ở dòng lỗi
  đỏ dưới header; không tự suy tổng — số trước thuế khi sửa là dự kiến (SL×ĐG), thuế/tổng BE tính khi lưu.
- BE: `update` chỉ `draft`/`sent` (dòng dựng lại giữ trạng thái đơn); `cancel` chỉ từ
  draft/sent/to approve/purchase **và** qua cổng huỷ đơn 2026-12-24 (`assertCancellable`: chưa nhập thực — mọi dòng `receivedQty = 0`, phiếu nhập nháp sinh từ xác nhận không chặn — và bill liên kết chưa có thanh toán/đối soát; đã nhập/đã trả tiền bị từ chối kèm hướng dẫn hoàn trả qua bill, xem B.4 mục 5); `draft` (đưa-về-nháp) từ cancel (đường cũ) **và từ đơn đã xác nhận PURCHASE** để sửa lượng dòng theo bill rồi xác nhận lại — lượng được giảm kể cả xuống dưới đã nhập, xác nhận lại sinh phiếu giao trả (nháp) phần vượt hoặc cắt lượng chờ thừa (xem B.4 mục 5 lượt mới), cuối lượt xác nhận còn tự gộp các phiếu nhập/giao trả mở chưa nhập của đơn về ít phiếu nhất (cấn trừ ròng IN↔OUT theo từng sản phẩm giữa phiếu thường và phiếu trả cùng địa chỉ — xem B.4 mục 5 lượt gộp phiếu); `delete` chỉ đã hủy, dọn quan hệ thuế
  từng dòng trước, đơn còn phiếu nhập kho bị chặn xóa. Thuế từng dòng map qua fiscal position của nhà cung cấp
  cả khi tạo lẫn sửa (giống create). Tạo hoá đơn mua chỉ từ đơn đã xác nhận (BE bill theo phần đã nhận chưa bill).
- **Bỏ hẳn dòng có lịch sử bằng lượng 0 (2026-12-26, mirror B.17)**: dòng đã nhập/đã lập hoá đơn không xoá hẳn được (BE chặn kèm hướng dẫn về 0) nhưng đặt được số lượng về 0 khi đưa đơn về yêu cầu báo giá — FE nút xoá đặt về 0, BE chỉ cho lượng 0 trên dòng đã lưu; xác nhận lại không sinh phiếu nhập cho dòng lượng 0 và không để lại phiếu nhập `DRAFT` rỗng (xem B.17 mục 5). Dòng đã sạch hoá đơn/phiếu liên kết (kể cả khi số lưu cũ còn dương) xoá hẳn được như Odoo — cổng lịch sử tính từ chứng từ thật ở cả BE lẫn FE (xem B.17 mục 5 đính chính cùng ngày). **Đính chính tiếp 2026-12-27 (mirror B.17)**: xoá hẳn dòng tính lại phiếu nhập mở của dòng ngay trong lần lưu (huỷ move mở, nhả giữ chỗ) và bị chặn khi phiếu còn lượng thực nhập chưa xác nhận — cổng FE `lineHasDirtyOpenPicking` đọc `moves` của phiếu liên quan phía mua tương ứng.
- Wordmark 5 đoạn mirror vòng đời Odoo (`done` cũ của BE gộp vào đoạn Đã xác nhận); cột Trạng thái danh sách dùng
  wordmark dùng chung `ListStatusWordmark` (1 khối bo góc 3px cao 21px ôm sát text — cùng định dạng danh sách
  Bút toán) hiện giá trị `state` API trả đã ép chữ thường, không map nhãn.
- **Cảnh báo lượng ở dòng đơn** (bổ sung 2026-12-23): ô “Đã lập hoá đơn” hiện TỔNG lượng hoá đơn mua hiện tại của gia đình đơn gắn kèm theo sản phẩm (đơn gốc và đơn bổ sung cùng hiện một tổng; xem bullet không-banner ngay dưới) và tô cam khi tổng đó vượt TỔNG số đặt của gia đình — hoá đơn mua không tăng tồn kho, nhập thêm qua phiếu nhập kho (B.18) mới tăng tồn; chưa tải được gia đình thì rơi về so trực tiếp hai số BE trả trên dòng đơn (tô cam khi vượt đã nhận/số đặt của dòng) như cũ.
- **Không banner phía đơn khi hoá đơn mua vượt số đặt/đã nhận** (đính chính 2026-12-24 theo góp ý người dùng — bỏ banner mô tả + nút tạo đơn bổ sung/nút mở phiếu phía đơn đã thêm cùng ngày): phản ứng duy nhất của trang đơn là ô “Đã lập hoá đơn” — ô này hiện TỔNG lượng hoá đơn mua hiện tại của gia đình đơn gắn kèm hoá đơn mua theo sản phẩm (FE tải thầm lặng các hoá đơn mua liên quan + đơn mua liên quan qua `relatedPurchaseOrders` hai chiều, chỉ cộng dòng hàng hoá `displayType='product'`; đơn gốc và đơn bổ sung cùng hiện một tổng thay vì phần riêng của từng đơn) và tô cam chỉ khi tổng đó vượt TỔNG số đặt của gia đình; tổng đã khớp (đủ đơn đối ứng) thì không tô cam dù số từng đơn khác tổng. Chưa tải được gia đình thì ô rơi về số liệu riêng của dòng. Nút tạo đơn bổ sung nằm trên dòng cảnh báo duy nhất của sản phẩm ở trang hoá đơn (B.4 mục 5); trang đơn không hiện dòng mô tả cảnh báo và không kèm nút tạo chứng từ nào. Đính chính 2026-12-25 theo góp ý người dùng: tổng này là **lưới có dấu trên mọi hoá đơn liên quan đơn** (hoá đơn thường cộng lượng như lưu, chứng từ hoàn phủ định lượng ĐÃ LƯU theo `moveType` DTO đơn nay kèm cả refund — đính chính dấu 2026-12-25 ca S00001: dòng đã lưu −1 trong chứng từ hoàn ròng hỗn hợp đóng góp (+1), chứng từ đã huỷ không tính) hiện phép cộng THEO TỪNG HOÁ ĐƠN (contribution có dấu của từng chứng từ sắp theo mã chứng từ tăng dần, âm đóng ngoặc; z ròng = tổng các contribution) và ô cam khi z lệch tổng số đặt gia đình ở cả hai chiều (vd. INV 25 + RINV (-1) = 24 khớp đặt 24 thì không cam; ca thật S00001 gồm INV/2026/00001 + INV/2026/00003: Laptop “25 + 1 = 26”, Ram “47 + (-1) = 46” khớp đặt 26/46 nên không cam; INV 25 một mình lệch đặt 24 → cam).
- **Nút Tạo hoá đơn mua sinh một chứng từ ròng theo số dư đơn↔bill (2026-12-25, mirror phía bán — xem B.4 mục 5)**: nút hiện khi trạng thái hoá đơn hiệu lực (BE suy lúc đọc theo số dư từng dòng như trường tính của Odoo) là `to invoice`; bấm gọi `POST /acc/purchase-orders/{id}/create-bill` sinh đúng **một** chứng từ nháp chứa mọi dòng số dư khác 0 với lượng có dấu theo `purchase_method` của sản phẩm (`purchase` → số đặt − đã lập hoá đơn; `receive` như Laptop/Ram → đã nhận − đã lập hoá đơn, nên chênh lệch do giảm số đặt chỉ xuất hiện sau khi phiếu giao trả đã xác thực làm giảm đã nhận) — tổng dương là BILL, tổng âm đổi thành chứng từ hoàn mua (nhận dãy `RBILL/…` khi ghi sổ), không sinh BILL+RBILL cùng lúc ở ca hỗn hợp. Khớp nhau thì nút ẩn (thay cổng trạng thái lưu trước đây có thể lệch sau khi sửa lượng đơn/hoá đơn); FE còn tự tính chênh lệch từ dòng đã lưu của đơn để hiện nút kể cả trước khi BE nạp phép suy trạng thái hiệu lực (BE vẫn chốt số dư theo `purchase_method` khi bấm). Đính chính 2026-12-25: nút còn hiện khi lưới có dấu gia đình z (đúng phép cộng THEO TỪNG HOÁ ĐƠN ở ô Đã lập hoá đơn) lệch tổng số đặt kể cả khi số lưu đã khớp giả/`invoiceStatus` đã về `invoiced`; BE khi bấm sửa lại `qty_invoiced` từ chứng từ thật trước khi tính số dư. Từ đính chính lưới-theo-từng-hoá-đơn cùng ngày (mirror phía bán, ca S00001): khi lưới gia đình đã tải, cổng nút ở FE dùng DUY NHẤT lưới này (net z ≠ tổng đặt gia đình — cùng điều kiện tô cam của ô), các cổng theo `invoiceStatus`/số lưu riêng của đơn chỉ còn áp trước khi lưới tải xong. **Bổ sung 2026-12-26 (mirror phía bán):** DTO dòng PO thêm `qtyToInvoice` (mốc `purchase`/`receive` − đã lập lưu, chỉ dòng có sản phẩm) — khi lưới lệch tổng đặt nhưng mọi số dư xem trước bằng 0, nút khóa kèm lý do ở tooltip thay vì chờ bấm mới báo hết lượng; số lưu phía mua tự lành từ lưới thật mỗi lần lưu dòng bill liên quan (B.4 lượt sửa hoá đơn 2026-12-26).
- Chứng từ liên quan dạng hoá đơn chính là **chi tiết bút toán** của hai loại INV/BILL (`account.move`
  out_invoice/in_invoice dùng chung trang chi tiết Bút toán `/accounting/entries/{id}`): bấm dòng hoá đơn ở tab
  Chứng từ liên quan mở thẳng trang đó (với INV gồm cả tab Chi tiết hoá đơn + dải băng thanh toán như B.4);
  phiếu nhập kho bấm dòng mở chi tiết phiếu kho đúng loại (B.18/B.19). Mục hoá đơn này hiện **cả RINV/RBILL liên quan đơn cùng các INV/BILL** (đính chính 2026-12-25 theo góp ý người dùng: RINV sinh từ chính đơn qua nút Tạo hoá đơn để cộng lưới cân bằng với INV phải nằm trong mục này, phân biệt bằng số RINV/RBILL — lượt cộng lưới trước đó lọc refund khỏi bảng nên RINV cân bằng bị ẩn).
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
phiếu nhập kho khi được xây), nút In/Nhận hàng của form Odoo; phiếu nhập ở tab Chứng từ liên quan bấm mở được chi tiết phiếu kho đúng loại (B.18/B.19). Huỷ đơn đã xác nhận không hủy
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
Lưu (BE tính lại thuế/tổng) — hoặc sửa xong bấm thẳng Gửi/Xác nhận: form tự lưu trước khi chuyển trạng
thái (lưu lỗi thì dừng, không xác nhận trên số lượng cũ). Đã gửi: Gửi lại/Xác nhận. Đã xác nhận: Tạo hoá đơn khi còn chờ hoá đơn.
Đã hủy: Đặt lại báo giá hoặc Xóa hẳn.

**5. Nghiệp vụ & quy tắc.**
- FE validate trước khi gửi: bắt buộc khách hàng, tối thiểu 1 dòng sản phẩm thường (không tính section/note/tùy
  chọn), mỗi dòng đó chọn sản phẩm và số lượng > 0. Đơn giá trống được phép (BE resolve bảng giá → giá niêm yết);
  thuế chỉ chấp nhận thuế bán (`type_tax_use=sale` — FE lọc sẵn, BE kiểm lại). Dòng section/note giữ nguyên dạng
  hiển thị khi lưu; dòng tùy chọn không sửa được trên form này (giữ nguyên giá trị đã tải). Mọi lỗi BE hiện
  nguyên văn ở dòng lỗi đỏ dưới header.
- **Bỏ hẳn dòng có lịch sử bằng lượng 0 (2026-12-26, ca thật S00001 dòng HP đã lập hoá đơn 2/chưa giao)**: dòng đã giao hoặc đã lập hoá đơn không xoá hẳn được (BE chặn kèm hướng dẫn về 0 — giữ thực thể để liên kết phiếu/hoá đơn còn nguyên và Tạo hoá đơn cân bằng phần đã lập) nhưng đặt được **số lượng về 0** khi đưa đơn về báo giá sửa lượng: BE chỉ cho lượng 0 trên dòng đã lưu qua đường update giữ thực thể (âm vẫn chặn; dòng mới/thêm tay lượng 0 vẫn bị chặn `Quantity must be greater than zero`), FE nút xoá trên dòng có lịch sử đặt lượng về 0 (tooltip “Đặt số lượng về 0…”) và validate cho phép 0 với dòng đã lưu. Xác nhận lại từ lượng 0 không sinh phiếu kho cho dòng đó (phía bán `createDelivery` và mirror mua `createReceipt` lọc dòng lượng > 0, không còn dòng hợp lệ nào thì không lưu phiếu — trước sửa fallback sau huỷ-tính-lại để lại phiếu giao/nhập `DRAFT` rỗng mang đúng dòng lượng 0, đã sửa tại nguồn + smoke live `SMOKE_OK`); phần đã lập hoá đơn cân bằng bằng nút Tạo hoá đơn sinh chứng từ hoàn ròng như các ca giảm dưới đã lập hoá đơn ở C.4.9 (T6). **Đính chính cùng ngày — dòng đã sạch chứng từ liên kết thì xoá hẳn được (ca thật S00001 dòng HP: mọi hoá đơn/phiếu liên quan đã xoá khỏi hệ thống nhưng số lưu `qtyInvoiced=2` cũ vẫn chặn)**: cổng “có lịch sử” ở cả BE `update()` lẫn FE (nút xoá/khoá ô sản phẩm) nay tính từ **chứng từ thật còn liên kết** (move DONE trên phiếu DONE trừ phiếu trả DONE; dòng hoá đơn liên kết chưa huỷ/lưới hoá đơn thật của gia đình) thay vì số lưu — dòng không còn hoá đơn/phiếu nào liên kết xoá hẳn được như Odoo txu3 (trường tính từ liên kết thật), số lưu lệch tự sửa về lượng thật ngay trong lần lưu; FE dùng lưới gia đình đã tải + việc đơn còn phiếu DONE nào không cho cổng này. **Đính chính tiếp 2026-12-27 — xoá hẳn dòng phải tính lại phiếu mở của dòng ngay trong lần lưu (ca thật S00001 dòng HP: dòng đã xoá sạch hoá đơn nên xoá hẳn được, nhưng phiếu nhập/xuất mở của dòng vẫn còn nguyên cho tới lần xác nhận lại vì việc dọn phiếu chỉ chạy ở `confirm`)**: `update()` bán/mua nay (1) chặn xoá hẳn dòng còn phiếu mở mang **lượng thực nhập chưa xác nhận** (doneQty > 0/dòng thực nhập trên move — BE `assertRemoved{Sale,Purchase}LinesRemovable` trong `StockPickingService`, FE mirror bằng `lineHasDirtyOpenPicking` đọc `moves` tóm tắt BE nay trả kèm phiếu liên quan ở DTO đơn; huỷ move sẽ mất số liệu kho đã nhập tay, thông điệp hướng huỷ phiếu trước hoặc đặt lượng về 0), và (2) huỷ luôn các move mở của dòng vừa xoá hẳn/vừa đặt về 0 ngay trong lần lưu (`cancelOpenMovesForRemoved{Sale,Purchase}Lines`: nhả giữ chỗ, phiếu hết dòng hoạt động thì huỷ, phiếu còn dòng khác tính lại giữ chỗ/trạng thái, giữ chỗ vừa nhả giữ tiếp cho phiếu mở khác); move của dòng xoá hẳn ngắt liên kết dòng (`sale_line_id`/`purchase_line_id` = null, ondelete set-null — giữ nguyên tham chiếu tới dòng bị orphan-remove làm flush cuối transaction lỗi, đo live smoke). Phiếu DONE là lịch sử vật lý không bao giờ bị đụng. Kiểm chứng: `StockPickingServiceTest` 55/55 + `SaleOrderServiceTest` 31/31 + `PurchaseOrderServiceTest` 41/41, smoke live jar tạm `tmp-run/smoke_delete_line_pickings_20261227.py` PASS (xoá dòng B ở phiếu hỗn hợp: move B huỷ ngay khi Lưu, giữ chỗ nhả hết, phiếu giữ dòng A; đặt lượng thực nhập lên move mở rồi xoá dòng bị chặn 400 đúng thông điệp) — **cần restart JVM BE chính 8080**.
- BE: `update` chỉ `draft`/`sent` (không áp template; dòng dựng lại giữ trạng thái đơn, tổng chỉ cộng dòng sản
  phẩm thường như khi tạo); `cancel` chỉ từ draft/sent/sale **và** qua cổng huỷ đơn 2026-12-24 (`assertCancellable`: chưa giao thực — mọi dòng `qtyDelivered = 0`, phiếu giao nháp sinh từ xác nhận không chặn — và hoá đơn liên kết chưa có thanh toán/đối soát; đã giao/đã trả tiền bị từ chối kèm hướng dẫn hoàn trả qua hoá đơn, xem B.4 mục 5); `draft` từ cancel (đặt lại `invoice_status=no`) **và từ đơn đã xác nhận SALE** để sửa lượng dòng theo hoá đơn rồi xác nhận lại — lượng được giảm kể cả xuống dưới đã giao, xác nhận lại sinh phiếu nhập trả (nháp) phần vượt hoặc cắt lượng chờ thừa (xem B.4 mục 5 lượt mới), cuối lượt xác nhận còn tự gộp các phiếu giao/nhập trả mở chưa giao của đơn về ít phiếu nhất (cấn trừ ròng IN↔OUT theo từng sản phẩm giữa phiếu thường và phiếu trả cùng địa chỉ — xem B.4 mục 5 lượt gộp phiếu);
  `delete` chỉ nháp/đã hủy (dọn quan hệ hoá đơn/thuế + tách liên kết stock move trước), đơn còn phiếu giao hàng
  bị chặn xóa.
- Wordmark 4 đoạn mirror vòng đời Odoo (`done` cũ của BE gộp vào đoạn Đơn bán hàng); cột Trạng thái danh sách dùng
  wordmark dùng chung `ListStatusWordmark` (1 khối bo góc 3px cao 21px ôm sát text — cùng định dạng danh sách
  Bút toán) hiện giá trị `state` API trả đã ép chữ thường, không map nhãn.
- **Cảnh báo lượng ở dòng đơn** (bổ sung 2026-12-23): ô “Đã lập hoá đơn” hiện TỔNG lượng hoá đơn hiện tại của gia đình đơn gắn kèm theo sản phẩm (đơn gốc và đơn bổ sung cùng hiện một tổng; xem bullet không-banner ngay dưới) và tô cam khi tổng đó vượt TỔNG số đặt của gia đình — hoá đơn không đổi tồn kho nên cần giao thêm qua phiếu giao hàng/backorder (B.19); chưa tải được gia đình thì rơi về so trực tiếp hai số BE trả trên dòng đơn (tô cam khi vượt đã giao/số đặt của dòng) như cũ.
- **Không banner phía đơn khi hoá đơn bán vượt số đặt/đã giao** (đính chính 2026-12-24 theo góp ý người dùng — bỏ banner mô tả + nút tạo đơn bổ sung/nút mở phiếu phía đơn đã thêm cùng ngày): phản ứng duy nhất của trang đơn là ô “Đã lập hoá đơn” — ô này hiện TỔNG lượng hoá đơn hiện tại của gia đình đơn gắn kèm hoá đơn theo sản phẩm (FE tải thầm lặng các hoá đơn liên quan + đơn liên quan qua `relatedOrders` hai chiều, chỉ cộng dòng hàng hoá `displayType='product'`; đơn gốc và đơn bổ sung cùng hiện một tổng — vd INV/2026/00001: S00001 và S00011 cùng hiện 26 thay vì phần riêng 25/1) và tô cam chỉ khi tổng đó vượt TỔNG số đặt của gia đình; tổng đã khớp (đủ đơn đối ứng) thì không tô cam dù số từng đơn khác tổng. Chưa tải được gia đình thì ô rơi về số liệu riêng của dòng. Nút tạo đơn bổ sung nằm trên dòng cảnh báo duy nhất của sản phẩm ở trang hoá đơn (B.4 mục 5); trang đơn không hiện dòng mô tả cảnh báo và không kèm nút tạo chứng từ nào. Đính chính 2026-12-25 theo góp ý người dùng: tổng này là **lưới có dấu trên mọi hoá đơn liên quan đơn** (hoá đơn thường cộng lượng như lưu, chứng từ hoàn phủ định lượng ĐÃ LƯU theo `moveType` DTO đơn nay kèm cả refund — đính chính dấu 2026-12-25 ca S00001: dòng đã lưu −1 trong chứng từ hoàn ròng hỗn hợp đóng góp (+1), chứng từ đã huỷ không tính) hiện phép cộng THEO TỪNG HOÁ ĐƠN (contribution có dấu của từng chứng từ sắp theo mã chứng từ tăng dần, âm đóng ngoặc; z ròng = tổng các contribution) và ô cam khi z lệch tổng số đặt gia đình ở cả hai chiều (vd. INV 25 + RINV (-1) = 24 khớp đặt 24 thì không cam; ca thật S00001 gồm INV/2026/00001 + INV/2026/00003: Laptop “25 + 1 = 26”, Ram “47 + (-1) = 46” khớp đặt 26/46 nên không cam; INV 25 một mình lệch đặt 24 → cam).
- **Nút Tạo hoá đơn bán hàng sinh một chứng từ ròng theo số dư đơn↔hoá đơn (2026-12-25 theo góp ý người dùng — xem B.4 mục 5)**: nút hiện khi trạng thái hoá đơn hiệu lực (BE suy lúc đọc theo số dư từng dòng như trường tính `invoice_status` của Odoo) là `to invoice` — còn chênh lệch đơn↔hoá đơn ở bất kỳ chiều nào (đơn tăng thêm so với hoá đơn **hoặc** đơn giảm xuống dưới đã lập hoá đơn sau lần sửa lượng + xác nhận lại) và ẩn khi khớp nhau; bấm gọi `POST /acc/sale-orders/{id}/create-invoice` sinh đúng **một** chứng từ nháp (mở thẳng ở trang Bút toán) chứa mọi dòng số dư khác 0 với lượng có dấu theo `invoice_policy` của sản phẩm (`order` như Laptop/Ram → số đặt − đã lập hoá đơn; `delivery` → đã giao − đã lập hoá đơn): tổng dương (kể cả 0) là INV, tổng âm đổi thành chứng từ hoàn RINV (dãy `RINV/…` khi ghi sổ) — ca vừa tăng vừa giảm chỉ sinh **một** chứng từ dòng có dấu, không sinh INV+RINV cùng lúc (đo live Odoo txu3 20.1). Đây là hành động tường minh khép chênh lệch do sửa lượng trên **đơn**; đường sửa tay lượng trên **hoá đơn** nháp giữ cách “mở” hai nhánh như B.4 (không tự sinh chứng từ đối ứng). FE còn tự tính chênh lệch (số đặt ≠ đã lập hoá đơn trên dòng đã lưu) để hiện nút kể cả khi BE chưa nạp phép suy trạng thái hiệu lực; BE vẫn chốt số dư theo chính sách sản phẩm khi bấm. Đính chính 2026-12-25: nút còn hiện khi lưới có dấu gia đình z (đúng phép cộng THEO TỪNG HOÁ ĐƠN ở ô Đã lập hoá đơn) lệch tổng số đặt kể cả khi số lưu đã khớp giả/`invoiceStatus` đã về `invoiced`; BE khi bấm sửa lại `qty_invoiced` từ chứng từ thật trước khi tính số dư. Từ đính chính lưới-theo-từng-hoá-đơn cùng ngày (ca S00001: Laptop “25 + 1 = 26”, Ram “47 + (-1) = 46”): khi lưới gia đình đã tải, cổng nút ở FE dùng DUY NHẤT lưới này (net z ≠ tổng đặt gia đình — cùng điều kiện tô cam của ô), các cổng theo `invoiceStatus`/số lưu riêng của đơn chỉ còn áp trước khi lưới tải xong. Đã kiểm chứng DOM thật trên BE 8080 chạy jar mới: đơn sửa còn 1 dưới đã lập hoá đơn 2 hiện nút, bấm mở thẳng chứng từ hoàn nháp 15.400.000 và đơn khép về INVOICED; đơn khớp nhau không hiện nút. **Bổ sung 2026-12-26:** DTO dòng thêm `qtyToInvoice` (mốc chính sách − đã lập hoá đơn lưu, chỉ dòng thương mại; dòng section/note/tùy chọn null) — khi lưới lệch tổng đặt nhưng mọi số dư xem trước bằng 0 (ca sản phẩm mốc giao đã lập đủ phần đã giao), nút khóa kèm lý do ở tooltip thay vì chờ bấm mới báo hết lượng; BE cũ thiếu trường thì FE không khóa (hành vi cũ). Số lưu được tự lành từ lưới thật mỗi lần lưu dòng hoá đơn liên quan (B.4 lượt sửa hoá đơn 2026-12-26) nên số xem trước khớp lưới chứng từ thật.
- Chứng từ liên quan dạng hoá đơn chính là **chi tiết bút toán** của hai loại INV/BILL (`account.move`
  out_invoice/in_invoice dùng chung trang chi tiết Bút toán `/accounting/entries/{id}`): bấm dòng hoá đơn ở tab
  Chứng từ liên quan mở thẳng trang đó (với INV gồm cả tab Chi tiết hoá đơn + dải băng thanh toán như B.4);
  phiếu giao hàng/nhập kho liên quan bấm mở chi tiết phiếu kho ở trang đúng loại phiếu (`pickingType` trong DTO:
  outgoing → Giao hàng B.19, incoming → Phiếu nhập kho B.18, chuyển nội bộ → Chuyển kho nội bộ B.36 — đính chính 2026-12-27: phiếu chuyển nội bộ bấm dòng mở đúng trang `/demo/internal-transfers/{id}` như hai loại kia, không còn “chưa có trang nên chỉ hiển thị”; trong thực tế phiếu internal không gắn dòng đơn nên không tự xuất hiện trong tab này của đơn, câu chữ ở đây chỉ nói đường mở khi có dòng phiếu internal liên quan (ví dụ phiếu gốc/backorder mở từ chi tiết phiếu nội bộ)).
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
hiện có). Sửa dòng hoá đơn nháp thuộc F-04 (tab Chi tiết hoá đơn; từ 2026-12-26 thuế dòng đã có và thêm dòng mới bị khoá — xem B.4 mục 5).

### B.18 F-19 — Phiếu nhập kho (Kho)

**1. Tổng quan.** Xử lý phiếu nhập kho (`stock.picking` loại `incoming` của Odoo, số WH/IN/…): danh sách phân
trang server lọc `pickingType=incoming`; form chi tiết 2 tab với bảng dòng sửa **số lượng thực hiện** (+ lot/serial
cho sản phẩm có theo dõi) khi phiếu còn mở, nút **Xác nhận phiếu** (ghi tồn kho + tăng đã nhận trên đơn mua, tạo
backorder khi nhận một phần), **Hủy phiếu** (chưa hoàn thành), **Trả hàng** (tạo phiếu giao trả ngược từ phiếu đã
hoàn thành). Phiếu chủ yếu sinh tự động khi xác nhận đơn mua (F-17); từ 2026-12-26 trang danh sách còn có nút
**tạo phiếu nhập thủ công** cho hàng đi ngoài đơn (hộp thoại chọn nhà cung cấp tuỳ chọn + dòng hàng → mở thẳng
chi tiết phiếu nháp vừa tạo). Trang chi tiết không có chế độ sửa header. Ba trang F-19/F-20/F-37 (Chuyển kho nội bộ) dùng
chung sườn tham số hoá theo loại phiếu (`src/views/demo/phieukho/`); phần riêng của chuyển kho nội bộ kể sâu ở **B.36 F-37**.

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
bấm dòng → chi tiết; bấm số Đơn mua → chi tiết đơn mua (F-17); nút dấu cộng ở toolbar → hộp tạo phiếu nhập thủ công
không qua đơn (đối tác tuỳ chọn, ngày dự kiến tuỳ chọn, thêm/xoá dòng hàng, tạo xong mở thẳng chi tiết phiếu nháp).
Chi tiết phiếu mở: sửa **Đã thực hiện** từng dòng
(mặc định = yêu cầu), nhập lot/serial cho dòng theo dõi → Xác nhận phiếu → (thông báo backorder nếu tạo) → phiếu
chuyển **Hoàn thành**. Hủy phiếu qua dialog. Phiếu **Hoàn thành**: Trả hàng → nhập số lượng trả từng dòng (≤ đã
nhập) → Tạo phiếu trả hàng (mở luôn phiếu giao trả vừa tạo ở F-20, hoặc xác nhận luôn nếu bật công tắc).

**5. Nghiệp vụ & quy tắc.**

- FE validate trước khi gửi: số lượng thực hiện ≥ 0 và ≤ yêu cầu; dòng theo dõi lot/serial có thực hiện > 0 phải
  nhập lot (serial: mỗi số một dòng BE tự đặt lượng 1). Trả hàng: mỗi dòng 0…đã thực hiện, tối thiểu một dòng > 0.
  Lỗi BE hiện nguyên văn ở dòng lỗi đỏ dưới header.
- BE: validate ghi tồn kho đích + trừ kho nguồn (như Odoo), cập nhật `qty_received` trên dòng đơn mua và trạng
  thái nhận hàng của đơn; làm một phần → backorder (phần còn lại) khi `createBackorder=true`. Hủy chỉ khi chưa
  DONE/đã hủy; phiếu đã hoàn thành sửa sai bằng **phiếu trả hàng** chứ không sửa trực tiếp. **Phiếu nhập
  không giữ chỗ** (nguồn là nhà cung cấp): khi sinh phiếu (kể cả backorder nhập và phiếu nhập trả bán hàng)
  BE chỉ chuyển phiếu/dòng sang `confirmed` (Chờ xử lý) theo chuẩn Odoo đo live txu3 từ 2026-12-26, không
  còn `draft` — số `reservedQty` trong DTO dòng luôn 0 ở phiếu nhập và FE giữ mặc định Đã thực hiện theo
  nhu cầu như cũ (chi tiết giữ chỗ của phiếu giao ở B.19 mục 5). Các phiếu mở của cùng một đơn (thường và trả, cùng sản phẩm/địa chỉ) được BE tự gộp cùng chiều rồi cấn trừ ròng IN↔OUT theo từng sản phẩm về ít phiếu nhất mỗi lần đơn được xác nhận lại sau khi sửa lượng (chiều thua ròng chuyển Đã hủy — xem B.4 mục 5 lượt gộp phiếu).
- Wordmark 5 đoạn mirror vòng đời `stock.picking` của Odoo (`confirmed` = chờ giữ hàng/chờ xử lý nên cùng
  đoạn Chờ xử lý với `waiting`; `assigned`/`ready` = đã giữ được hàng ở đoạn Sẵn sàng — đính chính
  2026-12-26, trước đây `confirmed` từng xếp ở đoạn Sẵn sàng); cột Trạng thái danh sách dùng wordmark dùng
  chung `ListStatusWordmark` (cùng định dạng danh sách Bút toán) hiện giá trị `state` API trả đã ép chữ
  thường, không map nhãn.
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
| `POST /acc/stock-pickings/manual` (từ 2026-12-26) | `{pickingType:"incoming", partnerId? (tuỳ chọn), scheduledDate?, lines:[{productId,quantity,description?}]}` | DTO phiếu nhập nháp vừa tạo → mở thẳng chi tiết; phiếu không gắn dòng đơn nên validate không đổi đã nhận của đơn nào |

**8. Thành phần & file chính.** `src/views/demo/phieukho/PhieuKhoList.tsx` + `PhieuKhoDetail.tsx` (tham số hoá
`kind='incoming'|'outgoing'|'internal'`; wordmark `PickingStatusBar` 5 đoạn, dialog Xác nhận/Hủy/Trả hàng, hộp tạo
phiếu thủ công ở trang danh sách), `pickingTypes.ts` (kiểu + nhãn dùng chung cả ba trang); route
`demo/receipts/**`, `demo/deliveries/**`, `demo/internal-transfers/**` (từ 2026-12-26); menu Kho ở
`VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá dictionary `txuPhieuNhapKho`/`txuGiaoHang`/`txuChuyenKhoNoiBo`).

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện phiếu nhập thật (WH/IN/…, nhà cung cấp, đơn mua bấm được);
mở phiếu nháp/chờ (tạo từ một đơn mua xác nhận mới) → sửa một dòng xuống một phần → Xác nhận với backorder → phiếu
gốc Hoàn thành, đơn mua hiện đã nhận một phần, có phiếu backorder; mở phiếu đã hoàn thành → Trả hàng một phần →
mở phiếu giao trả; hủy một phiếu backorder nháp → trạng thái Đã hủy.

**10. Giới hạn & khác biệt Odoo.** Chưa có: sửa ngày dự kiến/đối tác/kho trên form (phiếu sinh từ đơn nên khoá như
Odoo với phiếu đã có đơn gốc), đóng gói kiện/package chi tiết từng thao tác,
nhãn in phiếu, lên lịch/ngày giờ chi tiết từng dòng move-line (lot/serial hiển thị theo đầu vào của lần xác nhận
hiện tại; BE chưa trả lịch sử move-line đã ghi); giữ chỗ theo lot/serial đã làm trọn từ 2026-12-26 ở phiếu
giao/chuyển nội bộ (phiếu nhập không giữ chỗ như Odoo; nhập lot khi xác nhận phiếu nhập giữ nguyên — xem B.19 mục 5). Trang chuyển kho nội bộ (`internal`, **F-37**)
đã có từ 2026-12-26 trên cùng sườn (luồng kho nguồn → đích thay đối tác/đơn gốc; không có nút Trả hàng — đảo
chuyển kho bằng phiếu ngược chiều) và được kể sâu thành chương riêng **B.36** từ lượt rà soát 2026-12-27 (ý nghĩa đổi vị trí, giữ chỗ ngay khi tạo, validate không sinh bút toán định giá, putaway khi nhập, tranh giữ chỗ với phiếu giao, tồn theo đúng vị trí kho). **Bổ sung 2026-12-27**: ERP trước đây chỉ có một kho nội bộ (`WH / Stock`) nên chưa tạo được phiếu chuyển nào (nguồn ≠ đích) — đã tạo kho nội bộ thứ hai `WH / Stock / N12 Putaway Bin` (id 16, cha Stock, warehouse WH) qua `POST /api/config/stock-locations` khớp Odoo txu3 (txu3 còn thiếu Operation Type internal đang hoạt động — người dùng tạo/kích hoạt phía Odoo để đối chiếu); smoke live `tmp-run/smoke_internal_transfer_20261227.py` PASS: tạo `WH/INT/…` Stock→N12 giữ 2/2 ở kho nguồn, validate chuyển tồn Stock 0/N12 2, phiếu ngược chuyển lại đủ (dữ liệu tạm đã dọn; `ensureInternalPickingType` tự bảo đảm dòng loại phiếu internal). Phiếu trả của phiếu
nhập nằm ở F-20 (loại outgoing) — đúng bản chất loại phiếu ngược lại của Odoo. Nút **Kiểm tra giữ chỗ**
(Check Availability) chỉ có ở phiếu giao/chuyển nội bộ (B.19/B.36) — phiếu nhập không giữ chỗ ở kho nguồn nên
không có nút này.

### B.19 F-20 — Giao hàng (Kho)

**1. Tổng quan.** Xử lý phiếu giao hàng (`stock.picking` loại `outgoing`, số WH/OUT/…) — cùng sườn với F-19, khác
loại phiếu và đơn gốc: danh sách lọc `pickingType=outgoing`; chi tiết sửa **số lượng đã giao thực tế** (+ lot/serial)
trước khi xác nhận, **Xác nhận phiếu** trừ tồn kho nội bộ và tăng đã giao trên đơn bán (giao một phần tạo backorder),
**Hủy phiếu** giải phóng giữ chỗ khi có, **Trả hàng** tạo phiếu nhập trả ngược từ phiếu đã giao. Phiếu chủ yếu sinh
tự động khi xác nhận đơn bán (F-18); từ 2026-12-26 trang danh sách còn có nút **tạo phiếu giao thủ công** cho hàng
đi ngoài đơn (khách hàng tuỳ chọn + dòng hàng; phiếu giữ chỗ ngay khi tạo như phiếu sinh từ đơn). Trang chi tiết
không sửa header.

**2. Điều hướng & điểm vào.** Menu Kho → Giao hàng. URL `/demo/deliveries`, `/demo/deliveries/[id]`; vào thêm từ dòng
phiếu ở tab Chứng từ liên quan của Báo giá (F-18).

**3. Giao diện.** Như B.18 mục 3 với nhãn theo giao hàng: danh sách cột Khách hàng | Ngày dự kiến | Ngày hoàn thành |
Đơn bán (bấm mở chi tiết Báo giá F-18); chi tiết lưới header (Khách hàng, Đơn bán + nút mở, kho nguồn/đích, ngày);
bảng dòng cột **Đã giao** thay “Đã thực hiện” theo ngữ cảnh chung của sườn (nhãn cột giữ “Đã thực hiện”); cùng ba
dialog Xác nhận/Hủy/Trả hàng. **Bổ sung giữ chỗ (2026-12-26, phiếu giao + chuyển nội bộ):** bảng dòng có thêm cột **Giữ chỗ**
(số đang giữ ở kho nguồn — vào được qua nút chọn cột như các cột khác) ở ngay trước cột Đã thực hiện, số giữ
thiếu so với yêu cầu tô cam đậm; trên bảng hiện cảnh báo cam **“Không có hàng: chưa giữ đủ cho … (giữ x/y)”**
liệt kê từng dòng thiếu (mirror badge `Không có hàng` của Odoo); hàng nút header có thêm nút **Kiểm tra giữ chỗ**
(`tabler-refresh`, chỉ phiếu còn mở) cạnh Xác nhận/Hủy phiếu.

**4. Cách thao tác.** Như B.18 mục 4 trên phiếu giao: sửa số đã giao từng dòng — từ 2026-12-26 ô **Đã thực hiện
mặc định bằng số đã giữ chỗ** ở phiếu giao/chuyển nội bộ khi BE có trả `reservedQty` cho MỌI sản phẩm gồm
lot/serial (kể cả 0 khi chưa giữ được hàng nào; phiếu nhập và BE cũ chưa trả trường này giữ mặc định cũ theo
yêu cầu), ô Lot/Serial của dòng có theo dõi điền sẵn các lot/serial đã giữ (`reservedLots`) để sửa khi cần đổi
lot giao hoặc nhập tay ở phiếu nhập → Xác nhận (FE chia số lượng thực hiện theo từng lot đã giữ; serial cắt
đúng số lượng khi giảm) → đơn bán hiện đã giao một phần/toàn bộ;
**Kiểm tra giữ chỗ** → BE giữ thêm từ tồn tự do hiện có rồi tải lại phiếu (thông báo nêu rõ từng dòng còn
thiếu giữ bao nhiêu); phiếu đã giao → Trả hàng tạo phiếu nhập trả (mở thẳng ở F-19).

**5. Nghiệp vụ & quy tắc.** Như B.18 mục 5, điểm riêng của giao hàng: validate trừ `stock_quant` kho nguồn (thiếu
tồn → lỗi `Insufficient on-hand stock…` hiện nguyên văn), không tự tạo hoá đơn bán (hoá đơn tạo từ đơn bán ở F-18);
hủy phiếu mở giải phóng `reserved_quantity` ở kho nguồn nếu có quant. Các phiếu mở của cùng một đơn bán (thường và trả nhập, cùng sản phẩm/địa chỉ) cũng được tự gộp cùng chiều rồi cấn trừ ròng IN↔OUT theo từng sản phẩm khi xác nhận lại đơn sau sửa lượng (xem B.4 mục 5 lượt gộp phiếu). Wordmark/cột trạng thái/font như B.18.
- **Giữ chỗ khi sinh phiếu (bổ sung 2026-12-26 — chuẩn Odoo txu3 đo live, trước đây ERP không giữ chỗ mà
  validate mặc định theo toàn bộ nhu cầu nên ca cần 6/tồn 5 chết ở rào tồn kho)**: BE giữ chỗ tự động cho
  phiếu `outgoing`/`internal` ngay khi phiếu sinh ra (giao thường, giao bổ sung, chuyển nội bộ, phiếu giao trả mua,
  backorder) — giữ phần tồn tự do hiện có từng dòng, thiếu một phần vẫn giữ phần có: dòng giữ đủ = `assigned`,
  giữ một phần = `partially_available` (nhãn FE “Giữ một phần”), chưa giữ được gì = `confirmed`; phiếu giữ được
  ít nhất một phần = `assigned`, chưa giữ được gì = `confirmed` (ở đoạn Chờ xử lý trên wordmark). Phiếu nhập
  (`incoming`) không giữ chỗ, chỉ `confirmed`. **Giữ chỗ theo lot/serial (bổ sung 2026-12-26, probe txu3
  `probe_odoo_lot_reservation_20261226.py`: cần 6/tồn lot 5 → quant lot `reserved_quantity=5` và phiếu `assigned`
  ngay sau xác nhận đơn, chưa cần Check Availability)**: sản phẩm không theo dõi giữ trên quant không lot như
  trước; lot/serial giữ theo từng quant-lot theo thứ tự FIFO (`in_date` tăng dần — chiến lược gỡ kho mặc định của
  Odoo), serial giữ từng quant 1 chiếc theo từng số. Số đã giữ lưu bền bằng `stock_move_line` đúng cơ chế Odoo
  (một dòng/lot đang giữ: `quantity` = số đã giữ trên lot đó, `qty_done = 0`, `state = assigned`; dòng không
  theo dõi vẫn một dòng/move như trước) vì `stock_move` của DB clone không có cột giữ chỗ — BE trả `reservedQty`
  từng dòng kèm `reservedLots[{lotId, lotName, quantity}]` trong chi tiết phiếu và FE mặc định ô Đã thực hiện +
  ô Lot/Serial theo phần đã giữ như mục 4. Validate không khai số đã giao thì giao đúng phần đã giữ (phiếu cũ
  chưa giữ chỗ rơi về toàn bộ nhu cầu như trước); rào tồn kho tính theo **tồn tự do + phần giữ của chính dòng**
  (theo từng lot với sản phẩm có theo dõi: giao một lot chỉ tới tồn tự do của lot đó cộng phần giữ của dòng trên
  lot đó, phần giữ đúng lot đã giao được tiêu thụ đúng lượng giao từ lot đó và phần giữ còn lại nhả hết khi move
  DONE) — phần giữ của phiếu khác không bị giao chồng, sửa tay quá phần đó bị ERP chặn cứng (lệch Odoo có chủ
  đích đã chốt: Odoo txu3 cho gõ tay giao vượt tồn xuống âm kho, ERP không cho). Hủy phiếu, hủy qua DocumentReversal, dòng bị bỏ qua khi validate một phần, cắt lượng chờ
  thừa/cấn trừ/gộp phiếu khi xác nhận lại đơn và phần còn lại khi tạo backorder đều nhả hoặc tính lại giữ chỗ
  đúng phần đã giữ của từng dòng nên không rò giữ chỗ treo trên phiếu đã rời lưới mở. Nút **Kiểm tra giữ chỗ**
  (`POST /acc/stock-pickings/{id}/reserve`) giữ thêm từ tồn tự do hiện có và tính lại trạng thái; endpoint vận
  hành `POST /acc/stock-pickings/reserve-open` giữ chỗ bổ sung cho mọi phiếu đang mở theo thứ tự cũ nhất trước
  — từ 2026-12-26 danh sách Giao hàng (và từ 2026-12-26/27 cả danh sách Chuyển kho nội bộ F-37, cùng nút icon thùng hàng) có nút “Kiểm tra giữ chỗ tất cả phiếu mở” gọi endpoint này rồi tải lại
  trang — đính chính 2026-12-27: endpoint này **có** dùng từ FE ở cả hai trang danh sách trên, không phải chỉ gọi tay qua API (xem B.36 mục 7). **Tự giữ lại khi tồn tăng/giải phóng (2026-12-26):** validate phiếu nhập, chuyển nội bộ và phiếu nhập trả
  (incoming) xong tự gọi `reserveOpenPickings()` giữ thêm cho mọi phiếu mở trong cùng transaction (không còn phải
  mở từng phiếu bấm Kiểm tra giữ chỗ sau mỗi lần nhập hàng); huỷ phiếu cũng giữ tiếp một lượt cho các phiếu mở
  hưởng phần giữ vừa nhả. **Khoá quant (2026-12-26):** mọi đường đọc-sửa-ghi quant trong `StockPickingService`
  (giữ/nhả giữ chỗ, giao, nhập, trả kể cả lot) khoá bi quan dòng quant bằng `StockQuantDao.lockForUpdate`
  (`PESSIMISTIC_WRITE`) ngay sau khi tải — hai phiên đồng thời không cùng đọc một lượng tồn tự do rồi giữ/giao
  chồng lên cùng phần tồn; quant vừa tạo trong bộ nhớ (chưa có id) bỏ qua khoá. **Đính chính huỷ-tính-lại với phiếu
  đã giữ chỗ (2026-12-26, ca thật S00001/WH/OUT/00039)**: predicate “phiếu sạch” dùng chung bởi huỷ-tính-lại khi xác
  nhận lại đơn và gộp phiếu trước đây coi MỌI `stock_move_line` là lượng thực nhập; từ khi giữ chỗ lưu bền bằng
  `stock_move_line` (`qty_done=0`) thì mọi phiếu đã giữ chỗ đều bị coi là bẩn → tăng HP 2→3 trên S00001 không huỷ
  `WH/OUT/00039` (demand 2, đã giữ 2) để tạo lại demand 3 mà sinh thêm phiếu bổ sung `WH/OUT/00040` demand 1. Đã sửa:
  `hasActualMoveLines` chỉ tính dòng KHÔNG phải dòng giữ chỗ là thực nhập (áp cả hai predicate), vòng huỷ nạp lại giữ
  chỗ bền trước khi nhả; kiểm chứng bằng 2 test hồi quy mới (`StockPickingServiceTest`: huỷ phiếu đã giữ chỗ + gộp hai
  phiếu đã giữ chỗ) và smoke live jar tạm 18093 (đơn tạm 2→3: phiếu cũ `CANCEL`, đúng một phiếu mới demand 3 — PASS).
  Trên dữ liệu S00001 hiện tại, restart BE bản sửa rồi đưa đơn về báo giá → Xác nhận lại một lần (không cần sửa lượng)
  sẽ tự huỷ cả hai phiếu mở cũ và sinh đúng một phiếu giao mới; cần restart JVM BE chính 8080.

**6. Sơ đồ xử lý.** Như B.18 mục 6 với `pickingType=outgoing`; phiếu trả mở sang `/demo/receipts/{id}`.

**7. API sử dụng.** Như B.18 mục 7 với `pickingType=outgoing` ở search; validate/cancel/return cùng endpoint theo
`{id}`; phiếu trả trả về mở ở F-19. Chi tiết phiếu giao kèm `moves[].reservedQty` + `moves[].reservedLots[]`
(số đã giữ bền đọc từ `stock_move_line` — một dòng/lot với sản phẩm có theo dõi; BE cũ thiếu trường thì FE quay
về mặc định theo nhu cầu). Thêm: `POST /acc/stock-pickings/{id}/reserve`
(không body — nút Kiểm tra giữ chỗ; trả chi tiết phiếu vừa tính lại giữ chỗ/trạng thái, phiếu DONE/đã hủy bị
chặn) và `POST /acc/stock-pickings/reserve-open` (endpoint vận hành giữ chỗ mọi phiếu mở — nút “Kiểm tra giữ chỗ tất cả phiếu mở” ở danh sách Giao hàng/Chuyển kho nội bộ gọi endpoint này từ FE, đính chính 2026-12-27 thay câu “không dùng từ FE” trước đây).

**8. Thành phần & file chính.** Cùng `src/views/demo/phieukho/` với `kind='outgoing'`; route `demo/deliveries/**`;
menu Kho (khoá dictionary `txuGiaoHang`).

**9. Kiểm chứng nhanh.** Sau restart BE: danh sách hiện WH/OUT/… thật; tạo đơn bán mới → Xác nhận → phiếu giao
nháp xuất hiện; giao một phần (đủ tồn) → Xác nhận → đơn bán hiện đã giao một phần + có backorder; giao nốt trên
backorder → đơn bán đã giao hết; trả một phần từ phiếu đã giao → phiếu nhập trả về kho. **Giữ chỗ (2026-12-26):**
`StockPickingServiceTest` 41/41 (thêm 6 ca giữ chỗ: giữ đủ/một phần, mặc định giao theo đã giữ, chặn vượt tồn
tự do + giữ của chính dòng, nút Kiểm tra giữ chỗ giữ thêm từ tồn đã giải phóng) + `SaleOrderServiceTest` 29 +
`PurchaseOrderServiceTest` 39 + `DocumentReversalServiceTest` 4 xanh (133 tổng cùng đợt) và 2 ca tích hợp giao
một phần/nhận một phần xanh với khẳng định backorder mới (`assigned` phía giao, `confirmed` phía nhập); smoke
live trên jar mới cổng tạm 18091 (đã tắt, JVM chính không đụng): đơn tạm cần 6/tồn 5 → phiếu `ASSIGNED`, dòng
`PARTIALLY_AVAILABLE` giữ **5** đọc lại ở request mới, Kiểm tra giữ chỗ gọi lại vẫn 5, hủy phiếu nhả hết (tồn tự
do về 5); validate với số lượng theo phiếu (5) → giao đúng 5, backorder cần 1 ở `CONFIRMED`, tồn về 0 rồi phiếu
trả 5 đưa tồn về nguyên trạng — dữ liệu tạm đã dọn sạch, quant khôi phục đúng. **Ca thật S00001:** mở
`WH/OUT/00031` (cần Dell 6 + HP 2, tồn Dell 5) sau khi restart BE chính → bấm **Kiểm tra giữ chỗ** → phiếu
`assigned`, Dell giữ **5/6** (cảnh báo Không có hàng), HP giữ đủ 2 → Xác nhận mặc định giao Dell 5 + HP 2 và
sinh backorder Dell 1 (hoặc gọi `POST /acc/stock-pickings/{id}/reserve`/`reserve-open` qua API). Ba lỗi tích hợp
còn lại khi chạy trọn bộ (mã tài khoản 1110/1120 trong DB hiện tại và `payment_state=reversed`) nằm ở đường
đối soát/tiền mặt, không thuộc đợt giữ chỗ này. **Giữ chỗ theo lot/serial (2026-12-26):** `StockPickingServiceTest`
thêm 5 ca xanh (giữ một phần theo quant-lot khi sinh phiếu, giữ từng serial, Kiểm tra giữ chỗ giữ thêm theo lot,
validate tiêu thụ đúng lot đã giao + nhả phần còn lại, chặn giao vượt tồn tự do + phần giữ của chính dòng trên
lot) chạy kèm các bộ cũ xanh; smoke live jar tạm cổng 18092 (`tmp-run/smoke_lot_reclass_20261226.py` Phase L, đã
tắt): đơn tạm cần 6/tồn lot 5 → `ASSIGNED`/`PARTIALLY_AVAILABLE`, `reservedQty=5` + `reservedLots` đúng lot đọc
lại ở request mới, validate theo lot 2 → quant còn 3/0 — PASS, dữ liệu tạm đã dọn sạch. Thử tay sau restart BE
chính: tạo sản phẩm theo dõi lot + tồn theo lot → xác nhận đơn bán → phiếu giao hiện Giữ chỗ theo lot và ô
Lot/Serial điền sẵn các lot đã giữ.

**10. Giới hạn & khác biệt Odoo.** Như B.18 mục 10; thêm: chưa có chọn đơn vị giao/phương thức vận chuyển, ký nhận
giao hàng, phí vận chuyển — các trường này chưa có trong entity BE. Chuyển kho nội bộ (internal, **F-37 — xem B.36**) và phiếu trả của
phiếu nhập (ở F-19) dùng chung sườn này khi mở trực tiếp theo đúng loại phiếu của chúng.

### B.20 F-21 — Chứng từ thanh toán (Kế toán)

**1. Tổng quan.** Quản lý chứng từ thanh toán (`account.payment` của Odoo — trang vendor-payments tham chiếu):
danh sách phân trang server gộp chi tiền nhà cung cấp (outbound) và thu tiền khách hàng (inbound) với bộ lọc loại
thanh toán; form chi tiết 2 tab hiển thị thông tin liên quan gồm **hoá đơn liên quan** (bảng: đăng ký và/hoặc đã đối
soát) với thanh toán hoá đơn mua/bán hàng, hoặc **phiếu lương liên quan** với thanh toán lương (BE tách riêng
`relatedPayslips` — phiếu lương và bút toán lương là hai chứng từ khác nhau, bấm dòng mở chi tiết Phiếu lương),
và **bút toán thanh toán** gắn kèm (số bút toán bấm mở trang Bút toán); tạo chứng từ từ một hoá đơn đã ghi sổ
còn nợ với hai đường **Lưu nháp** và **Đăng ký + ghi sổ + đối soát một bước** (mirror wizard Register Payment của
Odoo), hoặc **một chứng từ gộp nhiều hoá đơn** với dòng phân bổ số tiền cho từng hoá đơn (từ 2026-12-26 —
một dòng tiền tổng, một dòng công nợ tổng, một partial cho từng hoá đơn, đúng hình dạng `invoice_ids` +
wizard Register Payment của Odoo đo live txu3; xem mục 5); chi tiết nháp có nút **Ghi sổ** (sinh bút toán thanh toán) và **Hủy**. Tiền đề: BE có bộ endpoint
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
           bảng: STT | Số chứng từ | Ngày thanh toán | Đối tác | Loại thanh toán (Thu tiền/Chi tiền) | Sổ nhật ký | Số tiền | Trạng thái (wordmark 1 khối) | Đối soát (Đã đối soát/Đối soát một phần/Đã gỡ đối soát/Chưa đối soát) | Thao tác (nút xoá khi `deletable`)
Chi tiết:  [← 32px] Số chứng từ .......... cột phải canh phải: wordmark 3 đoạn trên (Nháp→Đã ghi sổ→Đã hủy), hàng nút hành động dưới
           tabs: Thông tin chung | Thông tin khác
           - Thông tin chung: lưới header (Hoá đơn* chọn được NHIỀU hoá đơn khi tạo mới kèm một dòng
             phân bổ số tiền cho từng hoá đơn đã chọn ngay dưới ô chọn (mặc định = còn nợ, sửa xuống
             khi trả một phần từng hoá đơn; ô Số tiền hiện tổng các dòng và chỉ đọc) / Phiếu lương* khi
             tạo mới — chọn đích bằng hai nút Thanh toán hoá đơn/Thanh toán lương ở đầu tab, Đối tác chỉ đọc suy từ chứng từ đích, Loại thanh toán chỉ đọc,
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
ghi sổ còn nợ (đối tác/loại thanh toán tự suy từ hoá đơn đầu tiên trong tập đã chọn, số tiền điền sẵn bằng số còn nợ — sửa xuống nếu trả một phần;
**chọn được nhiều hoá đơn để trả gộp một chứng từ** (từ 2026-12-26): mỗi hoá đơn đã tick có dòng phân bổ
riêng điền sẵn bằng còn nợ của hoá đơn đó, ô Số tiền là tổng các dòng phân bổ và chỉ đọc — hàng phân bổ sắp theo **thứ tự menu của ô chọn hoá đơn** (không theo thứ tự tick) và mỗi hàng hiện tên hoá đơn ở cột trái lẫn ngay trên nhãn ô nhập (`Số tiền phân bổ (INV/...)`) từ 2026-12-27 sau ca payment 32 (hai hoá đơn cùng tổng 15.400.000 đứng cạnh nhau mà không có tên ngay trên ô rất dễ gõ số tiền trả một phần vào hàng hoá đơn kia); vào từ nút Thanh toán trên chi tiết INV/BILL với `?invoiceId={id}` từ 2026-12-22 thì tự chọn sẵn hoá đơn đó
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
- **Chứng từ gộp nhiều hoá đơn — phân bổ từng dòng (từ 2026-12-26, mirror `invoice_ids` + wizard Register
  Payment của Odoo đo live txu3: nhiều hoá đơn đã chọn sinh đúng một payment, một dòng tiền tổng, một dòng
  công nợ tổng và một partial cho từng hoá đơn):** form tạo mới (chế độ hoá đơn) chọn được nhiều hoá đơn đã
  ghi sổ còn nợ; mỗi hoá đơn đã chọn có một dòng phân bổ số tiền (mặc định = còn nợ của hoá đơn đó, sửa xuống
  khi trả một phần từng hoá đơn) và ô Số tiền là tổng các dòng phân bổ (chỉ đọc). FE chặn sớm trước khi gửi:
  mọi hoá đơn cùng một đối tác và cùng chiều thu/chi (suy từ `moveType`: `in_invoice`/`out_refund` là chi
  tiền), mỗi phân bổ > 0 và ≤ còn nợ của hoá đơn đó. Đúng một hoá đơn thì payload giữ nguyên đường cũ
  (`{invoiceId, amount, journalId, paymentDate}`); từ hai hoá đơn gửi
  `{allocations: [{invoiceId, amount}], amount: tổng, journalId, paymentDate}` cho cả Lưu nháp lẫn Đăng ký
  một bước. BE (`PaymentService.createGroupedPayment`/`registerAndPostGroupedPayment`) kiểm lại toàn bộ
  trong một transaction: hoá đơn posted, không trùng, mỗi phân bổ ≤ còn nợ của hoá đơn đó, cùng đối tác/
  chiều/tiền tệ/công ty, bút toán lương bị từ chối ở đường này; ghi sổ dùng hoá đơn liên kết đầu tiên làm
  đại diện chiều (an toàn vì đã ép cùng đối tác/chiều) nên bút toán vẫn hai dòng tổng như payment thường,
  đăng ký một bước đối soát từng hoá đơn theo đúng dòng phân bổ. **Đính chính 2026-12-27 (ca thật INV/2026/00005 + INV/2026/00007 — bản đầu của cơ chế gộp đối soát sai khi có phân bổ một phần không đứng cuối):** vòng lặp đăng ký cũ gọi `reconcile(invoiceId, paymentId)` lấy min(còn nợ hoá đơn, residual dòng công nợ của payment) tại thời điểm gọi, nên hoá đơn xử lý trước nuốt trọn phần tiền dành cho hoá đơn sau — ca thật: INV/2026/00007 (còn nợ 15.400.000, phân bổ 10.400.000, đứng đầu danh sách) bị áp trọn 15.400.000 thành trả đủ, INV/2026/00005 chỉ được 53.300.000/58.300.000 và mang 5.000.000 còn nợ dội sang; đã sửa bằng overload `ReconciliationService.reconcile(invoiceId, paymentId, requestedAmount)` áp đúng số phân bổ từng dòng (vượt residual hiện có bị từ chối + rollback cả chứng từ), `registerAndPostGroupedPayment` gọi đúng overload này — đường một hoá đơn giữ phép min cũ. Chứng từ sai `PBNK1/2026/00016` (payment 31) không tự sửa: gỡ đối soát qua bút toán thanh toán ở trang Bút toán rồi xoá và tạo lại sau restart BE bản sửa (hướng dẫn ở mục 9). **Đóng nốt ca lệch vị trí payment 32 (2026-12-27)** — chứng từ gộp mới `PBNK1/2026/00016` (payment 32, 84.100.000 = INV/2026/00006 + INV/2026/00005 + INV/2026/00007, đường Đăng ký một bước) vẫn áp 10.400.000 định trả một phần cho INV/2026/00007 vào INV/2026/00006 đã trả đủ: tái hiện bằng trình duyệt tự động ở cả hai thứ tự tick cho thấy payload FE **luôn đúng** theo `invoiceId ↔ amount` của hàng đã sửa và BE đăng ký-gộp áp đúng như nhận, nên điểm lệch nằm ở trình bày — hàng phân bổ khi ấy theo thứ tự tick [INV/00006, INV/00005, INV/00007] với hai hàng INV/00006–INV/00007 giống hệt nhau ngoài số hoá đơn, số tiền gõ vào hàng đầu tiên đi theo hoá đơn đó (đúng nghĩa vụ của hàng, sai ý định người dùng). Đã sửa FE như mục 4 (thứ tự menu cố định + tên hoá đơn trên nhãn ô nhập) và BE đóng hai đường sót: (i) đường đăng ký một hoá đơn (`PaymentService.registerAndPostPayment`) nay gọi overload chỉ định số tiền (`reconcile(invoiceId, paymentId, amount)`) như đường gộp thay phép min hai tham số; (ii) `ReconciliationService.reconcile` **không kèm số tiền bị từ chối trên chứng từ gộp** (payment liên kết >1 hoá đơn — gồm endpoint cũ `POST /{paymentId}/reconcile/{invoiceId}` và `SaleOrderWorkflowService`): gọi min tuần tự sẽ trôi phân bổ, nhất là chứng từ gộp lưu nháp rồi ghi sổ tay nơi dòng phân bổ không lưu bền, thông điệp hướng Đăng ký một bước với `allocations`; payment một hoá đơn/ForeignCurrency giữ hành vi min. Payment 32 sai đã gỡ đối soát (đưa bút toán về nháp → huỷ) và xoá, cả ba hoá đơn khôi phục còn nợ đủ/`not_paid`. Bảng Hoá đơn liên quan ở chi tiết hiện đủ
  mọi hoá đơn đã gắn (DTO đọc đã hợp nhất mọi liên kết đăng ký từ trước) với số đã đối soát riêng từng hoá
  đơn. Vào từ nút Thanh toán trên một INV/BILL (`?invoiceId=`) vẫn chọn sẵn đúng hoá đơn đó (một dòng phân
  bổ) để người dùng tick thêm hoá đơn khác cùng đối tác khi cần.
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
  và liên kết của nó trong lúc kiểm chứng live. **Đính chính liên kết mồ côi (2026-12-27):** ba payment PBNK1/2026/00007 (id 9), /00008 (id 21), /00012 (id 25) — đều inbound/customer, chưa từng có partial — bị hiện “Chưa đối soát” và chặn xoá oan vì hoá đơn đã đăng ký của chúng (id 7, 7, 102) đã bị xoá, tập thực thể `payment.invoices` rỗng trong khi bảng `account_move__account_payment` vẫn còn 3 dòng liên kết mồ côi (đếm toàn DB đúng 3 dòng như vậy, 0 dòng mồ côi phía payment). BE nay nghiệm liên kết bằng cả tập thực thể lẫn đếm trực tiếp bảng liên kết (`AccountPaymentDao.countLinksByPaymentId`) ở `hasLinkedInvoices` dùng chung cho cờ `unreconciled`/`deletable` — ba payment này trở lại đúng nhóm “Đã gỡ đối soát” + xoá được như các payment anh em còn hoá đơn (22/24/27…). Payment đã ghi sổ **thật sự không có dòng liên kết nào** (tạm ứng thuần, hiện không có bản ghi nào như vậy trong DB vì mọi luồng tạo payment của ERP đều gắn hoá đơn/phiếu lương/chứng từ hoàn) vẫn không xoá trực tiếp được — giữ nguyên có chủ đích: đó là tiền thật đã vào sổ chờ phân bổ (khối dư chưa phân bổ dùng tới), muốn xoá phải đưa bút toán gắn kèm về nháp ở trang Bút toán trước (khi đó payment về Nháp và xoá được); đối chiếu Odoo: backend `unlink()` của `account.payment` tự đưa bút toán về nháp rồi xoá kể cả payment đã ghi sổ/đã partial (đo live txu3), nhưng nút Xoá trên giao diện Odoo không hiện cho chứng từ đã ghi sổ — ERP giữ rào-tự-chặn-xoá-khi-còn-partial-sống ở tầng BE như đã chốt 2026-12-21, chỉ sửa lỗi đếm liên kết mồ côi ở lượt này.
- **Phân biệt đối soát một phần theo residual (2026-12-27, đo live Odoo txu3 — sửa nhãn cũ suy từ `reconciledAmount > 0`)**: ca thật `PBNK1/2026/00016` (payment 36, tổng 63.700.000) chỉ có một partial sống 58.300.000 vào INV/2026/00005, dòng Có 1311 còn dư 5.400.000 áp tiếp được (INV/2026/00007 liên kết nhưng chưa partial) nhưng cột Đối soát cũ hiện “Đã đối soát”. Đối chiếu Odoo 20 + probe live `tmp-run/probe_odoo_payment_state_20261227.py` (A tạm ứng chưa đối soát / B thừa áp một phần hoà đơn / C trọn / D partial 500 hai phía còn dư / E trả thiếu dùng trọn payment / F dạng gộp PBNK16 từng bước): `state` của payment đã ghi sổ ở Odoo luôn là `paid` ở mọi mức (selection gồm draft/paid/reconciled/canceled/rejected; `action_post` đặt `paid`), cờ tách là `is_reconciled` (`_compute_reconciliation_status`: tổng residual các dòng đối ứng reconcile = 0 mới true) — ca còn dư như PBNK16 là `paid` + `is_reconciled=false`, không bao giờ “Reconciled”. ERP gộp paid/reconciled thành POSTED nên cột Đối soát (trang này tự thêm ngoài wordmark Trạng thái) nay suy thêm trường mới `amountResidual` (tổng residual suy balance − partial trên dòng công nợ phải thu/phải trả của bút toán thanh toán, BE điền cả ở danh sách qua `enrichPaymentResponse` lẫn chi tiết): dư = 0 ⇒ “Đã đối soát” xanh lá; `reconciledAmount > 0` mà dư > 0 ⇒ **“Đối soát một phần”** cam; BE cũ thiếu `amountResidual` thì FE rơi về phép so `reconciledAmount` với `amount`. Chi tiết payment thêm dòng Alert info cùng điều kiện nêu số đã đối soát/tổng số/dư còn lại và đường áp tiếp (khối “Dư có chưa phân bổ” trên trang hoá đơn hoặc màn Đối soát F-16); banner “đã gỡ đối soát” cũ giữ nguyên cho ca `reconciledAmount = 0`.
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
    chi tiết tab Thông tin khác thêm 3 ô chỉ đọc; header thêm đúng một dòng “Trạng thái thanh toán:” + ba
    dạng câu Đã thanh toán đủ/Đã thanh toán …, còn lại …/Chưa thanh toán (số đã trả xanh lá, số còn lại cam —
    sửa 2026-12-23; cột canh trái dưới nhan đề Payslip, dưới khối Thực nhận/Ngày công — từ 2026-12-23 chuyển
    từ tab Chứng từ liên quan lên header rồi rút gọn cùng ngày: không tiêu đề “Thanh toán lương” riêng hay nút
    tạo chứng từ — tạo chứng từ qua nút Thanh toán ở khối nút phải dưới wordmark); tab Chứng từ liên quan giữ
    bảng **Chứng từ
    thanh toán lương** từ `relatedPayments` của
    chi tiết bút toán lương (bấm dòng mở F-21).
- **Ma trận hướng gắn đích của một chứng từ — hoá đơn hai chiều đều thông, phiếu lương chỉ thông một chiều** (rà soát 2026-12-27, đối chiếu Odoo txu3 live + code; bản đầy đủ kèm lý do đối tác thể nhân/tài khoản nhận riêng/cấu trúc nhiều dòng 334* ở B.3 mục 5): ở **chế độ hoá đơn**, một chứng từ gộp được **nhiều hoá đơn** qua `allocations` (một dòng tiền tổng + một dòng công nợ tổng, một partial/hoá đơn) **và** một hoá đơn trả được bằng **nhiều chứng từ** từng phần — quan hệ nhiều-nhiều giữa chứng từ thanh toán và hoá đơn. Ở **chế độ thanh toán lương**, form chỉ chọn **một phiếu** (`{payslipId, amount, journalId, paymentDate}` — không có `allocations` cho phiếu; BE từ chối đưa bút toán lương vào đường gộp hoá đơn), nhưng một phiếu vẫn trả được bằng **nhiều chứng từ** từng phần như hoá đơn (residual dòng Có 334* tích lũy qua các partial; trả trọn mới lật `paid`) — và một payment lương **thừa** của một nhân viên chảy tiếp sang phiếu sau của cùng nhân viên qua khối “Dư có chưa phân bổ” (B.3 mục 5), chứ không gộp nhiều phiếu trong một lần tạo. Trả hàng loạt (`POST /payslips/pay` từ danh sách F-03) trả được nhiều phiếu cùng lúc nhưng sinh **một chứng từ riêng cho mỗi dòng phải trả 334***. Đây là bất đối xứng có chủ đích khớp Odoo chuẩn đo live txu3 cùng ngày: wizard Register Payment trên nhiều hoá đơn sinh một payment, nhưng trên hai SLR cùng nhân viên vẫn tách hai payment và không gọi được từ `hr.payslip`; chiều ngược lại (hai payment trả một SLR 3.000.000: 1.000.000 + 2.000.000 đóng trọn, trả thừa bị chặn) là luồng chuẩn Odoo — chi tiết số đo ở B.3 mục 5/B.20 mục 9.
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
| `POST /api/payments` | `{invoiceId,amount,journalId,paymentDate}` một hoá đơn, hoặc `{allocations:[{invoiceId,amount}],amount,journalId,paymentDate}` chứng từ gộp (từ 2026-12-26; tổng các dòng phân bổ là tổng chứng từ) | Tạo nháp (một hoặc nhiều hoá đơn liên kết) → chuyển sang `/[id]` |
| `POST /api/payments/register` | Như create | Tạo + ghi sổ + đối soát một bước (với `allocations`: đối soát từng hoá đơn theo dòng phân bổ) → chuyển sang `/[id]` |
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
Chứng từ gộp nhiều hoá đơn đối chiếu 2026-12-26: `PaymentServiceTest` 31/31 xanh (thêm 6 ca: tạo gộp đủ liên kết + tổng + memo mọi tên hoá đơn, rỗng/trùng phân bổ bị chặn, vượt còn nợ từng hoá đơn, khác đối tác, khác chiều, đăng ký gộp ghi sổ một bút toán tổng hai dòng + đối soát từng hoá đơn); FE ESLint sạch `ChungTuThanhToanDetail.tsx`, `tsc` 0 lỗi ở file này. Cần restart JVM BE chính 8080 rồi thử tay trên trình duyệt: tạo mới → tick hai hoá đơn cùng đối tác → sửa một dòng phân bổ xuống một phần → Đăng ký và ghi sổ → cả hai hoá đơn giảm đúng dòng phân bổ, chứng từ mới hiện đủ hai dòng ở bảng Hoá đơn liên quan; tick lẫn hai đối tác/chiều phải bị chặn ngay trên form. **Sửa lỗi phân bổ gộp 2026-12-27 (ca thật INV/2026/00005 + INV/2026/00007):** `PaymentServiceTest` 31/31 + `ReconciliationServiceTest` 11/11 xanh gồm ca hồi quy đúng số ca thật (còn nợ 15.400.000, dòng tiền gộp 23.400.000 → áp đúng 10.400.000, hoá đơn còn nợ đúng 5.000.000 và dòng tiền còn 13.000.000 cho hoá đơn kia; số chỉ định vượt residual bị từ chối) và khẳng định đăng ký gộp gọi đối soát đúng 120.00/100.00 theo phân bổ; đối chiếu live chỉ đọc cổng chính: INV/2026/00005 còn nợ 5.000.000/`partial`, INV/2026/00007 còn nợ 0/`paid`, payment sai 31 `PBNK1/2026/00016` đã đối soát 15.400.000 vào INV/2026/00007 + 53.300.000 vào INV/2026/00005. **Cần restart JVM BE chính 8080** rồi xử lý chứng từ sai hiện có: mở bút toán thanh toán 113 (`PBNK1/2026/00016`) → Đưa về nháp → sửa số tiền dòng công nợ (số liệu nhạy cảm) và lưu để gỡ đối soát cả hai hoá đơn → khôi phục số tiền đúng + Ghi sổ lại → xoá payment 31 đã gỡ đối soát ở F-21 → tạo lại chứng từ gộp đúng phân bổ bằng Đăng ký một bước (mọi thứ tự tick đều đúng sau bản sửa). **Đóng nốt ca payment 32 (2026-12-27, cùng ngày):** `PaymentServiceTest` 31/31 (ca một hoá đơn nay khẳng định đối soát đúng 220.00 qua overload chỉ định số tiền) + `ReconciliationServiceTest` 12/12 (thêm ca chặn đường không số tiền trên chứng từ gộp: payment hai hoá đơn bị từ chối kèm thông điệp, không tạo partial) xanh; FE ESLint sạch `ChungTuThanhToanDetail.tsx`, `tsc` 0 lỗi ở file này; smoke live jar tạm cổng 18095 (đã tắt, JVM chính 8080 không đụng) PASS: nháp gộp INV/00006+INV/00007 ghi sổ tay rồi gọi `POST /{id}/reconcile/{INV7}` bị **400 đúng thông điệp grouped-payment** và hoá đơn còn nguyên 15.400.000 (đã dọn); đăng ký gộp với phân bổ một phần đứng đầu (INV/00007 10.400.000 → INV/00006 15.400.000 → INV/00005 58.300.000) cho INV/00007 còn nợ đúng 5.000.000/`partial`, hai hoá đơn kia `paid` (đã dọn, cả ba khôi phục `not_paid` đủ số). **Vẫn cần restart JVM BE chính 8080** để nạp chặn mới rồi tạo lại chứng từ gộp đúng ý định bằng Đăng ký một bước — hàng phân bổ nay cố định theo thứ tự menu và có tên hoá đơn trên từng ô nhập nên thứ tự tick không còn tạo ra lệch vị trí. **Đối soát một phần (2026-12-27):** `PaymentServiceTest` 32/32 (thêm ca hình thu nhỏ PBNK16 đối soát 150/220 → `amountResidual` 70 ở cả chi tiết lẫn enrich danh sách); smoke live jar tạm cổng 18099 (đã tắt, JVM chính 8080 không đụng, chỉ đọc): `GET /api/payments/36` và search `q=PBNK1/2026/00016` đều trả `reconciledAmount=58300000, amountResidual=5400000` nên FE hiện “Đối soát một phần” + dòng dư còn áp tiếp được ở chi tiết — **cần restart JVM BE chính 8080** rồi mở lại trang Chứng từ thanh toán để thấy nhãn mới. **Rà soát ma trận thanh toán lương ↔ hoá đơn trên Odoo txu3 (2026-12-27, probe tạm `probe_odoo_multi_payslip_payment2/3_20261227.py` + `probe_odoo_multi_payment_one_payslip_20261227.py`, dữ liệu tạm đã dọn sạch sau mỗi lượt):** (i) wizard trên hai SLR cùng nhân viên (1.000.000 + 2.000.000) sinh **2 payment** riêng, mỗi payment một partial với SLR của nó — một payment trả nhiều phiếu lương không phải luồng chuẩn; (ii) wizard với ctx `active_model='hr.payslip'` bị từ chối “Công cụ ghi nhận thanh toán chỉ nên được gọi trên bản ghi account.move hoặc account.move.line.”; payment tạo tay gắn `invoice_ids` cả hai SLR cũng không tự sinh partial (dòng đối ứng rơi về 3311 thay vì 3341); (iii) chiều ngược lại trên một SLR 3.000.000: payment 1.000.000 trả một phần (residual −2.000.000, phiếu vẫn `validated`), payment 2.000.000 đóng trọn (`reconciled=True`, hai partial sống trên cùng dòng Có 3341), lần ba 500.000 bị chặn “Không còn khoản nào cần thanh toán cho các hạng mục bút toán đã chọn…” — ERP hiện hành làm đúng chiều (iii) này và cố ý không làm chiều (i) (lý do ở B.3 mục 5); wizard của Odoo tự nó không lật `hr.payslip.state` sang `paid` (phiếu tạm vẫn `validated` sau khi đóng trọn) — việc ERP tự đồng bộ `paid` + `paidDate` khi đóng trọn là lớp đồng bộ riêng đã ghi ở mục 5.

**10. Giới hạn & khác biệt Odoo.** Một trang gộp cả thu tiền khách hàng lẫn chi tiền nhà cung cấp (Odoo tách hai menu
Vendor/Customer Payments — lọc Loại thanh toán ở trang này tương đương); tạo chứng từ luôn gắn đúng **một** chứng từ đích
(hoá đơn hoặc phiếu lương) — phía hoá đơn nay phân bổ được nhiều hoá đơn theo dòng (mục 5, từ 2026-12-26) nhưng phía phiếu lương vẫn một phiếu cho mỗi chứng từ (trả một phần nhiều lần qua nhiều chứng từ như hoá đơn; một payment lương thừa chảy tiếp sang phiếu sau của cùng nhân viên qua khối “Dư có chưa phân bổ” ở B.3, đợt trả hàng loạt tách chứng từ theo từng dòng phải trả) — bất đối xứng một-chiều này có chủ đích, khớp Odoo chuẩn đo live txu3 (wizard tách mỗi SLR một payment; nhiều payment trả một SLR là chuẩn) và có lý do nghiệp vụ ở ma trận B.3 mục 5/B.20 mục 5, chưa có payment
method line/phí chiết khấu/dòng write-off trên giao diện này (các đường sao kê/khác tiền tệ của BE giữ endpoint riêng);
sửa dòng chứng từ sau ghi sổ đi qua trang Bút toán (B.15/F-15 chưa làm màn hình hoá đơn riêng) — trang này chỉ đọc
sau khi đã ra khỏi nháp; ghi chú chứng từ do BE tự điền bằng số hoá đơn khi tạo (API tạo không nhận memo). Xoá qua
trang này chỉ áp khi không còn đối soát sống (`deletable`) — chứng từ còn đối soát muốn xoá vẫn phải gỡ đối soát trước
qua trang Bút toán như Odoo; trạng thái lưu của payment nay đồng bộ theo vòng đời bút toán ở F-04 và DTO suy thêm
trạng thái hiệu lực ở đường đọc (mục 5) — khác biệt còn lại với Odoo: `_compute_state` của Odoo để payment đã ghi sổ luôn ở
`paid` trừ khi mọi điều kiện reconciled của nó thoả (đo live txu3 không ca thường nào đạt `reconciled` — kể cả đối soát trọn
vẫn `paid`, chính cờ `is_reconciled` mới phân biệt trọn/chưa), ERP gộp paid/reconciled thành Đã ghi sổ ở wordmark nên phép
suy state hiệu lực chỉ phủ nháp/đã ghi sổ/đã huỷ; mức trọn/một phần/chưa đối soát thể hiện ở cột Đối soát + banner/dòng dư
theo `amountResidual` như mục 5 (ca sửa bút toán thanh toán làm gỡ đối soát nhưng bút toán vẫn đã ghi sổ thì payment vẫn
Đã ghi sổ — phân biệt bằng cột Đối soát/banner/dòng dư như trên).

### B.21 F-22 — Hoá đơn bán hàng (Kế toán)

**1. Tổng quan.** Danh sách hoá đơn bán hàng (`account.move` loại `out_invoice` — trang customer-invoices của Odoo)
để tiện theo dõi riêng khỏi trang Bút toán tổng hợp (F-04): cùng nguồn dữ liệu journal entries, lọc sẵn
`moveType=out_invoice` phía BE. Chi tiết hoá đơn là **đúng trang chi tiết Bút toán** của chứng từ INV đó (dùng lại
nguyên component `ButToanDetail`: khối hoá đơn còn phải thu/đã thanh toán, bảng Thanh toán liên quan + Đơn liên
quan dạng bảng, tab Chi tiết hoá đơn, dải băng thanh toán — xem B.4 mục 3/5). Không có nút Tạo mới: hoá đơn sinh từ
đơn bán đã xác nhận (F-18); hoá đơn nháp sửa/xoá được dòng sản phẩm ngay ở tab Chi tiết hoá đơn từ 2026-12-22 (thuế dòng đã có và thêm dòng mới bị khoá từ 2026-12-26 — xem B.4 mục 5). Hoàn trả bán hàng (`out_refund`) không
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
hoá đơn đã ghi sổ còn nợ hiện nút Thanh toán như B.4 và khối “Dư có chưa phân bổ” kèm nút Thêm từng thanh toán ngay dưới tổng cộng ở tab Chi tiết hoá đơn).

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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Tổng quan ngày nghỉ (sau trang Ngày nghỉ F-25). URL `/hr/time-off`. Route file chỉ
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
`hr/time-off/page.tsx`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá `txuTongQuanNghiPhep` từ 2026-12-17);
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Ngày nghỉ (sau Chấm công, trước Tổng quan ngày nghỉ).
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
  Form 1 khối không tab (mẫu TaiKhoanDetail) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:
    Nhân viên* | Loại nghỉ* | Phòng ban (chỉ đọc) | Mô tả (md=8/lg=6/xl=4.8) | Kiểu duyệt (chỉ đọc) |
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
`timeOffUtils.ts`); route `hr/leaves/**`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Phân bổ ngày nghỉ (sau Tổng quan ngày nghỉ).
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
  Form 1 khối lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4: Tiêu đề (md=8/lg=6/xl=4.8) | Kiểu duyệt (chỉ đọc) | Nhân viên* |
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
route `hr/leave-allocations/**`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Cấu hình bảng lương → Loại thời gian (sau Phân bổ ngày nghỉ). URL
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
  - Thông tin chung: Tên (md=8/lg=6/xl=4.8)* | Mã* | Tính là (working_time/absence) | Đơn vị (day/hour) |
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
FE); route `hr/time-types/**`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Cấu hình bảng lương → Lịch làm việc (sau Loại thời gian). URL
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
  - Thông tin chung: Tên (md=8/lg=6/xl=4.8)* | Công ty (trống = mọi công ty) | Loại lịch (fixed/variable/undefined) |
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
widget float_time của Odoo, tổng giờ theo dòng); route `hr/working-schedules/**`; menu Bảng lương (khoá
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Cấu hình bảng lương → Cấu trúc lương (sau Lịch làm việc, trước Quy tắc lương). URL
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
  - Thông tin chung: Tên (md=8/lg=6/xl=4.8)* | Mã cấu trúc | Loại cấu trúc* | Sổ nhật ký lương* | Quốc gia |
    Mẫu phiếu lương (report) | Tên phiếu lương | Trình tự | Kỳ trả lương (chỉ đọc "Hàng tháng") |
    Loại nhân viên áp dụng (chọn nhiều) | Sử dụng chi tiết ngày công | Tính toán YTD |
    Ẩn lương cơ bản trên PDF | Đang sử dụng | Định nghĩa thuộc tính lương (chỉ đọc, trọn hàng)
  - Quy tắc lương (chỉ sửa khi đã lưu — đúng readonly="not id" của Odoo): ô chọn quy tắc có sẵn +
    [Gắn vào cấu trúc] [Thêm quy tắc mới]; bảng thuần chữ (không ô nhập) định dạng như trang Quy tắc lương
    (QuyTacLuongList — STT đầu bảng khoá chọn cột, font ô system-sans 0.85rem màu đậm nhất, nút gỡ cao 21px):
    STT | Tên quy tắc lương | Mã | Nhóm lương | Trình tự | Đối tác | Tài khoản Nợ | Tài khoản Có | Tag Nợ | Tag Có |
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
`hr/payroll-structures/**`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Cấu hình bảng lương → Quy tắc lương (sau Cấu trúc lương). URL `/hr/salary-rules`,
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
  Khối chính trên notebook (đúng main_details của Odoo): Tên (md=8/lg=6/xl=4.8)* | Mã* | Nhóm lương (chọn nhiều) |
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
route `hr/salary-rules/**`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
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

**2. Điều hướng & điểm vào.** Menu Bảng lương → Cấu hình bảng lương → Nhóm quy tắc lương (sau Loại cấu trúc lương). URL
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
  Form 1 khối không tab (mẫu cấu trúc lương) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:
    Tên nhóm quy tắc (md=8/lg=6/xl=4.8)* | Mã* | Danh mục cha (nhóm gốc khi trống) | Quốc gia |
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
`hr/salary-rule-categories/**`; menu Bảng lương ở `VerticalMenu.tsx`/`HorizontalMenu.tsx`/`verticalMenuData.tsx`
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
  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:
    Tên loại nhân viên (md=8/lg=6/xl=4.8)* | Mã | Quốc gia | Công ty | Ngày chốt lương (Closing Date) |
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
  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:
    Tên vị trí công việc (md=8/lg=6/xl=4.8)* | Công ty* | Phòng ban | Kiểu nhân viên |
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
  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:
    Tên phòng ban (md=8/lg=6/xl=4.8)* | Quản lý | Phòng ban cấp trên | Công ty (trống = hiển thị với tất cả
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

### B.36 F-37 — Chuyển kho nội bộ (Internal Transfers)

**1. Tổng quan.** Chuyển hàng giữa hai **vị trí kho nội bộ** (`stock.picking` loại `internal` của Odoo, số
`WH/INT/…`): chọn kho nguồn và kho đích (đều là `stock_location` có `usage=internal`, khác nhau), hệ thống
giữ chỗ ở kho nguồn ngay khi tạo phiếu, và khi xác nhận phiếu sẽ trừ tồn ở kho nguồn/cộng tồn ở kho đích đúng số
thực chuyển. Ý nghĩa cốt lõi cần đọc trước mọi thao tác: đây là thao tác **đổi nơi lưu hàng bên trong công ty**,
không phải giao dịch với bên ngoài — phiếu không có đối tác (`partner` trống), không gắn đơn bán/đơn mua hay dòng
đơn nào, không tạo hoá đơn/thanh toán/bút toán; tổng tồn kho của công ty không đổi, chỉ phân bổ tồn theo từng
vị trí kho thay đổi. Trong ba chiều vận động của phiếu kho, phiếu nhập (F-19, `Vendors → Stock`) đưa hàng **từ ngoài vào**,
phiếu giao (F-20, `Stock → Customers`) đưa hàng **từ kho ra ngoài**, còn chuyển kho nội bộ là đường duy nhất đưa hàng
**từ kho nội bộ này sang kho nội bộ khác** — dùng khi đưa hàng vào bin/khu vực trữ riêng sau khi nhập (ví dụ
`N12 Putaway Bin`), gom hàng về kho nguồn để giao, tách hàng theo khu vực sử dụng/kiểm kê/sửa chữa, sửa vị trí đã để
nhầm, hoặc chuyển bù phần còn thiếu của một lần chuyển trước. Tiền đề: có ít nhất **hai** vị trí kho nội bộ trong dữ
liệu nền (hiện tại `WH / Stock` và `WH / Stock / N12 Putaway Bin` — kho thứ hai tạo ngày 2026-12-27 qua
`POST /api/config/stock-locations`, cha là Stock, cùng warehouse WH, khớp Odoo txu3); BE có các endpoint phiếu kho
dùng chung ở mục 7 và tự bảo đảm dòng loại phiếu `internal` khi tạo phiếu (mục 5). Đối tượng dùng: thủ kho/điều vận
kho nội bộ. Ngoài phạm vi: mua/bán/giao khách/nhận nhà cung cấp (đi F-19/F-20), điều chỉnh lệch kiểm kê và huỷ hàng
(BE có endpoint `POST /acc/inventory/adjustments`/`scrap` nhưng không nằm trên trang này và không có màn hình FE ở
chức năng này).

**2. Điều hướng & điểm vào.** Menu Kho → Chuyển kho nội bộ (icon `tabler-exchange`, đứng cạnh Phiếu nhập kho/Giao
hàng; khoá dictionary `txuChuyenKhoNoiBo`). URL `/demo/internal-transfers` (danh sách), `/demo/internal-transfers/[id]`
(chi tiết); route file `src/app/[lang]/(dashboard)/(private)/demo/internal-transfers/page.tsx` +
`[id]/page.tsx` chỉ render trực tiếp view dùng chung với `kind='internal'`. Vào thêm từ nút mở phiếu gốc trong chi
tiết khi đây là phiếu chờ (backorder) của một phiếu chuyển trước (mở đúng slug theo loại phiếu của phiếu gốc qua
`pickingSlugForType`); bản đồ slug internal cũng có trong tab Chứng từ liên quan của Báo giá/Yêu cầu báo giá (B.16/B.17)
nhưng phiếu internal không gắn dòng đơn nên trong thực tế điểm vào chính là menu này và nút phiếu gốc. Panel lịch sử
dùng chung khóa `demo/internal-transfers` (nhãn “Chuyển kho nội bộ” trong `userHistory.ts`; panel mặc định đóng và
ngừng ghi mới theo A.3).

**3. Giao diện.**

```
Danh sách: header tiêu đề "Chuyển kho nội bộ" + nút panel lịch sử góc phải trên
  Toolbar: [Tải lại 32px][Kiểm tra giữ chỗ tất cả (icon thùng hàng, 32px)][+ Tạo phiếu chuyển 32px]
           [Tìm theo số phiếu hoặc luồng kho...] [Trạng thái▾][từ ngày dự kiến–đến ngày dự kiến]
  Bảng: STT | Số phiếu | Luồng kho (Kho nguồn → Kho đích) | Ngày dự kiến | Ngày hoàn thành |
        Nguồn gốc | Trạng thái (wordmark 1 khối) | cột chọn-cột 48px
  Hộp Tạo phiếu chuyển kho nội bộ: Kho nguồn* | Kho đích* |
        (cảnh báo vàng khi chỉ có dưới 2 kho nội bộ) Ngày dự kiến (tuỳ chọn) |
        dòng lặp: Sản phẩm* | Số lượng* | Diễn giải | Xoá dòng + Thêm dòng; nút Huỷ/Tạo phiếu
Chi tiết: [← 32px] Số phiếu WH/INT/… .......... cột phải canh phải: wordmark 5 đoạn trên (Nháp→Chờ xử lý→
          Sẵn sàng→Hoàn thành→Đã hủy), hàng nút hành động dưới
          tabs: Chứng từ | Thông tin khác (giống B.18, khác ở các điểm sau)
          - Chứng từ: ô đầu hiện "Kho nguồn → Kho đích" thay đối tác; ô Nguồn gốc luôn "—" (không nút mở đơn);
            ô Kho nguồn/Kho đích/Ngày dự kiến/Ngày hoàn thành riêng + Phiếu gốc (backorder) khi có;
            bảng dòng (Sản phẩm [chip Lot/Serial] | Mô tả | Số lượng yêu cầu | Giữ chỗ | Đã thực hiện
            (sửa khi phiếu mở) | Đơn vị | Lot/Serial | Trạng thái dòng) + cảnh báo Không có hàng khi giữ thiếu
          - Thông tin khác: Loại phiếu/Trạng thái/đặc tính phiếu (thường/backorder)/ngày (chỉ đọc)
          - Dòng lỗi đỏ + thông báo thành công ngay dưới header; dialog Xác nhận phiếu (công tắc tạo backorder
            khi có dòng chuyển một phần) / Hủy phiếu — KHÔNG có nút/dialog Trả hàng
```

Nút theo trạng thái (icon 36px viền divider + tooltip): phiếu còn mở = Xác nhận phiếu (`tabler-check`) + Kiểm tra
giữ chỗ (`tabler-refresh`) + Hủy phiếu (`tabler-ban`, dialog); phiếu đã Hoàn thành/Đã hủy = chỉ xem (không nút
Trả hàng ở mọi trạng thái). Trạng thái hiển thị như sườn phiếu kho (B.18 mục 3): tải đầu spinner bảng, chuyển
trang/filter giữ bảng cũ mờ + `LinearProgress`, lỗi tải hiện Alert đỏ, lỗi validate/cancel hiện dòng đỏ dưới header
chi tiết, thành công hiện Alert xanh (kèm tên phiếu chờ khi sinh backorder).

**4. Cách thao tác.** Danh sách: tìm theo số phiếu, lọc trạng thái/khoảng ngày dự kiến, đổi trang (sườn phân trang
server dùng chung); bấm dòng → chi tiết. Tạo phiếu: bấm dấu cộng → hộp tạo ở mục 3 (Kho nguồn/Kho đích chỉ liệt kê
kho có `usage` nội bộ phía FE; ngày dự kiến để trống thì BE lấy thời điểm tạo; mỗi dòng bắt buộc sản phẩm + số lượng
> 0, diễn giải tuỳ chọn, Thêm/Xoá dòng ngay trong hộp — nút Xoá dòng khoá khi chỉ còn một dòng) → **Tạo phiếu** →
hệ thống mở thẳng chi tiết phiếu vừa tạo. Ngay ở bước tạo, phiếu đã giữ chỗ tại kho nguồn (cùng cơ chế phiếu giao
ở B.19 mục 5): giữ đủ từng dòng thì dòng `assigned`, giữ một phần `partially_available` và phiếu vẫn ở đoạn Sẵn
sàng trên wordmark, chưa giữ được gì thì phiếu/dòng ở `confirmed` (đoạn Chờ xử lý). Ở chi tiết phiếu mở: rà cột
**Giữ chỗ** (tô cam khi thiếu so với yêu cầu) và cảnh báo “Không có hàng: chưa giữ đủ cho … (giữ x/y)”; ô **Đã thực
hiện** mặc định bằng đúng số đã giữ (kể cả 0) ở cả hàng thường lẫn hàng lot/serial, ô Lot/Serial đã điền sẵn các
lot/serial đã giữ (`reservedLots`) để sửa khi cần đổi lot chuyển; sửa số thực chuyển xuống nếu chỉ chuyển một phần
rồi bấm **Xác nhận phiếu** → dialog xác nhận (hiện công tắc tạo phiếu chờ khi có dòng thực chuyển < yêu cầu) →
tồn nguồn giảm/tồn đích tăng đúng số thực chuyển, phiếu Hoàn thành, phần còn thiếu (nếu bật) thành phiếu chuyển
chờ riêng. Thiếu hàng giữ: bấm **Kiểm tra giữ chỗ** trên phiếu (hoặc nút thùng hàng ở danh sách để giữ lại cho mọi
phiếu mở một lần) sau khi hàng đã về kho nguồn. **Hủy phiếu** còn mở qua dialog: phần đã giữ được nhả về tồn tự do
và hệ thống giữ tiếp cho các phiếu mở khác. Phiếu đã Hoàn thành không sửa không huỷ được: muốn đưa hàng ngược lại
thì bấm dấu cộng tạo **phiếu chuyển mới ngược chiều** (nguồn/đích hoán đổi đúng hai đầu phiếu cũ) rồi xác nhận như
bình thường — hai phiếu cùng lưu vết trong lịch sử, tồn theo vị trí quay về nguyên trạng.

**5. Nghiệp vụ & quy tắc.**
- FE (`PhieuKhoList`/`PhieuKhoDetail` với `kind='internal'`, cấu hình tại `pickingTypes.ts`: `partnerLabel='Luồng kho'`,
  ô đầu chi tiết hiện `sourceLocationName → destinationLocationName`): nút dấu cộng/hộp tạo chỉ có ở trang danh sách
  (không có nút Trả hàng cho internal ở chi tiết — `showReturn` loại trừ `pickingType=internal`, khớp rào BE ở dưới);
  validate hộp tạo trước khi gửi (mỗi dòng có sản phẩm và số lượng > 0; đã chọn cả hai kho và hai kho phải khác nhau —
  thông điệp tiếng Việt trong hộp), danh mục kho nạp lười từ `/api/config/stock-locations?limit=500` rồi lọc
  `!usage || usage=internal` (kho `usage` trống lọt qua lọc FE nhưng BE chốt chặn ở dưới), cảnh báo vàng khi tải xong
  mà còn dưới 2 kho; validate trước khi Xác nhận phiếu (`validateForValidate`: số thực hiện hợp lệ ≥ 0 và ≤ yêu cầu
  từng dòng; dòng lot/serial có thực chuyển > 0 mà chưa nhập token bị chặn), chia lot khi gửi (`lotLinesForMove`:
  serial mỗi số 1 chiếc cắt đúng số thực hiện; lot chia lần lượt theo phần đã giữ từng lot trong `reservedLots`);
  nút Kiểm tra giữ chỗ tất cả ở danh sách hiện cả ở trang này (cùng `reserve-open` với Giao hàng) và báo số phiếu đã
  xử lý. Lỗi BE hiện nguyên văn (dòng đỏ dưới header chi tiết / Alert trong hộp tạo).
- BE tạo phiếu (`StockPickingService.createInternalTransfer`, đồng bộ hai chiều VI/EN trong code): thiếu request/
  không có dòng nào, không tìm thấy kho nguồn/đích, nguồn = đích (`Source and destination locations must be
  different`) và một trong hai kho không phải `usage=internal` đều bị từ chối trong cùng transaction (không sinh
  phiếu dở); `ensureInternalPickingType` (StockConfigurationDao) tìm dòng `stock_picking_type` đầu tiên
  `code='internal'` theo id nhỏ nhất, chưa có thì tạo mới tên “Internal Transfers” (`create_backorder='ask'`,
  `move_type='direct'`, `reservation_method='at_confirm'`) — kho nguồn/đích mặc định của dòng loại phiếu chỉ là cấu
  hình danh mục, kho thật của phiếu luôn lấy từ request xuống từng move nên dòng loại cũ trỏ kho không tồn tại
  không ảnh hưởng vận hành; số phiếu từ `nextInternalPicking()` (sequence tiền tố `WH/INT/` nếu có trong
  `ir_sequence`, không có thì rơi xuống sequence `stock.picking` chung để không chặn vận hành); công ty của move là
  công ty mặc định; diễn giải trống thì lấy tên sản phẩm; đơn vị của mọi dòng là đơn vị mặc định đầu tiên của hệ
  thống (`ensureDefaultUomId`) vì payload không có đơn vị từng dòng. Tạo xong gọi ngay `reservePicking` (loại phiếu
  giữ chỗ được gồm `outgoing`/`internal` — `isReservableType`) nên phiếu trả về đã có thể ở `assigned`/`confirmed`
  thay vì đứng Nháp (điểm khác với phiếu nhập chỉ `confirmed` ở B.18 kèm theo).
- BE xác nhận (`validateInternalTransfer` qua `POST /{id}/validate` dùng chung): kiểm lại trạng thái mở và cả hai
  kho vẫn `usage=internal` tại thời điểm gọi; nạp lại số đã giữ bền từ `stock_move_line` (`hydratePickingReservations`)
  trước khi áp số thực hiện FE gửi; xử lý từng move bằng `processMove` dùng chung đường giao hàng — rào tồn kho tính
  theo **tồn tự do + phần giữ của chính dòng tại đúng kho nguồn** (theo từng lot/serial ở quant-lot FIFO
  `in_date` với hàng có theo dõi), tiêu thụ phần giữ của dòng, trừ quant nguồn và cộng quant đích (chưa có quant ở
  đích thì tạo mới đúng lot nếu có) rồi move `DONE`; move nội bộ không gắn dòng đơn nên không đổi `qtyReceived`/
  `qtyDelivered` của đơn nào. Chuyển một phần kèm `createBackorder=true` sinh phiếu chuyển chờ qua
  `createBackOrderFrom` dùng chung (giữ nguyên loại phiếu + cặp kho, số `WH/INT/…` mới, `backorderOf` trỏ phiếu gốc,
  giữ chỗ lại phần còn thiếu) và response kèm `backorderCreated/backorderId/backorderName`; cuối validate gọi
  `reserveOpenPickings()` trong cùng transaction nên hàng vừa về đích tự được giữ tiếp cho các phiếu mở cần hàng từ
  chính kho đích đó (ví dụ phiếu giao lấy từ kho đích, theo thứ tự phiếu cũ nhất trước). **Không sinh bút toán định
  giá**: đường validate nội bộ không gọi `InventoryValuationService` (đối chiếu test
  `validateWithResult_internalTransferMovesStockWithoutValuationEntry` khẳng định không gọi `postDelivery`/`postReceipt`)
  — giá trị vận hành trên move nội bộ cũng không được ghi mới ở đường này; hệ quả với closing xem mục 10.
- BE huỷ/trả/phân biệt đường tạo: `cancel` áp cả `INTERNAL` (nhả đúng phần giữ đã hydrate, move chưa DONE chuyển
  `CANCEL`, phiếu `CANCEL`, rồi `reserveOpenPickings()` một lượt cho phiếu hưởng phần vừa nhả; DONE/đã CANCEL bị
  chặn); `createReturn` chỉ nhận `incoming`/`outgoing` nên gọi trả hàng trên phiếu internal bị từ chối tường minh
  — đảo chiều bằng phiếu chuyển ngược chiều mới là đường chuẩn; endpoint tạo tay `POST /acc/stock-pickings/manual`
  chỉ nhận `incoming`/`outgoing` và từ chối `internal` (hướng dùng `internal-transfers`) nên phiếu chuyển không lọt
  qua đường tạo phiếu nhập/giao thủ công được. Huỷ-tính-lại/gộp phiếu khi xác nhận lại đơn (B.4/B.19) chỉ xét phiếu
  nhập/giao của đơn, không đụng phiếu chuyển nội bộ độc lập.
- **Tồn theo đúng vị trí kho (điểm dễ đọc nhầm nhất):** mọi phép giữ/giao/nhập/chuyển tra quant theo **đúng**
  `location_id` (và lot nếu có), không cộng dồn theo cây cha–con: hàng đã chuyển vào bin con `N12` nằm đúng ở N12,
  phiếu giao lấy hàng từ kho cha `Stock` không tự giữ được phần tồn ở N12 dù tổng tồn ở Sản phẩm (F-10, cộng mọi kho
  nội bộ) vẫn đủ — muốn giao thì chuyển hàng từ N12 về Stock trước (hoặc một phiếu giao nguồn tương ứng khi được
  tạo với nguồn đó). Ngược lại phiếu chuyển và phiếu giao **tranh cùng một quỹ tồn tự do tại đúng kho nguồn** theo
  thứ tự sinh phiếu trước giữ trước: chuyển hàng đi nơi khác có thể làm phiếu giao thiếu giữ (cảnh báo Không có
  hàng), giao xong thì phiếu chuyển chờ phải đợi hàng về; nguồn hàng mới về (phiếu nhập xác nhận xong, kể cả qua
  putaway ở bullet dưới) tự giữ tiếp cho cả hai loại phiếu mở. Khoá bi quan quant và lưu giữ bền bằng
  `stock_move_line` áp dụng nguyên vẹn như phiếu giao (B.19 mục 5).
- **Putaway khi nhập vs chuyển tay sau nhập:** khi xác nhận phiếu nhập, BE áp `stock.putaway.rule`
  (`resolvePutawayDestination` trong đường receipt: rule đang active khớp đúng kho đích của phiếu nhập và công ty,
  ưu tiên theo sản phẩm → theo danh mục → không điều kiện, cùng nhóm theo `sequence`/id) nên hàng có thể vào thẳng
  bin đích (ví dụ N12) ngay lần nhập; không có rule khớp thì hàng ở kho nhập mặc định rồi mới dùng phiếu chuyển nội
  bộ đưa vào bin bằng tay. Quy tắc putaway và bản ghi vị trí kho được quản trị qua API cấu hình BE
  (`POST/PUT /api/config/putaway-rules`, `POST/PUT /api/config/stock-locations` gồm `valuationAccountId`) — trang
  F-37 chỉ **chọn** trong các vị trí đã có, không có màn hình tạo kho/tạo rule (xem mục 10).
- Wordmark 5 đoạn, cột Trạng thái danh sách `ListStatusWordmark`, font 0.85rem và sườn phân trang server: dùng chung
  nguyên vẹn như B.18/B.19. Khác biệt Odoo đã khai ở mục 10.

**6. Sơ đồ xử lý.**

```mermaid
sequenceDiagram
    participant FE as FE (PhieuKhoList/Detail kind=internal)
    participant BE as BE StockPickingService
    FE->>BE: GET /api/config/stock-locations?limit=500 (kho nội bộ cho hộp tạo)
    FE->>BE: POST /acc/stock-pickings/internal-transfers {sourceLocationId,destinationLocationId,scheduledDate?,lines[]}
    BE->>BE: ensureInternalPickingType + nextInternalPicking (WH/INT/…) + reservePicking tại kho nguồn
    BE-->>FE: DTO phiếu mới → mở thẳng /demo/internal-transfers/{id}
    FE->>BE: GET /acc/stock-pickings/{id} (moves kèm reservedQty + reservedLots)
    opt Cần giữ thêm khi hàng về
        FE->>BE: POST /acc/stock-pickings/{id}/reserve | POST /acc/stock-pickings/reserve-open
    end
    FE->>BE: POST /acc/stock-pickings/{id}/validate {createBackorder, lines[{moveId,quantity,lotLines[]}]}
    BE->>BE: processMove trừ nguồn/cộng đích (không bút toán định giá) + backorder nếu một phần + reserveOpenPickings
    BE-->>FE: 200 {state:DONE, backorderCreated?, backorderName?} → tải lại chi tiết
    FE->>BE: POST /acc/stock-pickings/{id}/cancel (khi còn mở; nhả giữ chỗ)
```

Luồng phụ: đảo chiều một phiếu đã Hoàn thành = tạo phiếu `internal` mới với nguồn/đích hoán đổi rồi validate như
trên (không có endpoint trả hàng cho internal); phiếu chờ sinh từ validate một phần mở nút “Phiếu gốc (backorder)”
quay lại phiếu gốc đối chiếu tổng nhu cầu hai phiếu.

**7. API sử dụng.**

| Method + path | Tham số chính | Response FE xử lý |
|---|---|---|
| `GET /acc/stock-pickings/search` | `pickingType=internal,q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset` | Envelope `{data:PageResponse{items,totalCount}}` cho sườn phân trang server; header chứa `sourceLocationName`/`destinationLocationName` để hiện cột Luồng kho |
| `GET /acc/stock-pickings/{id}` | — | DTO header + `moves[]` kèm `reservedQty` + `reservedLots[]` (số đã giữ bền từ `stock_move_line`, theo từng lot với hàng có theo dõi) nạp bảng dòng; `moves` thiếu = BE cũ → gợi ý restart |
| `POST /acc/stock-pickings/internal-transfers` | `{sourceLocationId,destinationLocationId,scheduledDate?,lines:[{productId,quantity,description?}]}` | Envelope `{data:StockPickingResponse}`; FE lấy `data.id` mở thẳng chi tiết |
| `POST /acc/stock-pickings/{id}/validate` | `{createBackorder, lines:[{moveId,quantity,lotLines:[{lotName,quantity}]}]}` | `{pickingName,state,backorderCreated,backorderId,backorderName}` → tải lại chi tiết + thông báo backorder khi có |
| `POST /acc/stock-pickings/{id}/cancel` | Không body | DTO đã hủy → tải lại chi tiết (giữ chỗ đã nhả phía BE) |
| `POST /acc/stock-pickings/{id}/reserve` | Không body | Chi tiết phiếu vừa giữ thêm từ tồn tự do tại kho nguồn và tính lại trạng thái (nút Kiểm tra giữ chỗ) |
| `POST /acc/stock-pickings/reserve-open` | Không body | `data` = số phiếu mở đã xử lý; nút thùng hàng ở danh sách Giao hàng/Chuyển kho nội bộ gọi endpoint này rồi tải lại trang |
| `POST /acc/stock-pickings/{id}/return` | — | **Không dùng cho internal**: BE từ chối (“Only incoming or outgoing picking can be returned”); đảo chiều bằng phiếu chuyển mới |
| `GET /api/config/stock-locations`, `GET /api/config/products` | `limit=500` | Danh mục kho (FE lọc nội bộ) và sản phẩm cho hộp tạo phiếu; lỗi nguồn phụ không chặn danh sách. Tạo vị trí kho mới đi qua `POST /api/config/stock-locations` phía quản trị BE — không có màn hình FE ở chức năng này |

**8. Thành phần & file chính.** Route `demo/internal-transfers/page.tsx` + `[id]/page.tsx`; dùng chung
`src/views/demo/phieukho/PhieuKhoList.tsx` + `PhieuKhoDetail.tsx` (`kind='internal'`) và `pickingTypes.ts`
(`PickingKind`, `pickingKindConfig.internal`, `pickingSlugForType`, nhãn trạng thái/wordmark dùng chung F-19/F-20);
menu Kho ở `VerticalMenu.tsx`/`HorizontalMenu.tsx` (khoá dictionary `txuChuyenKhoNoiBo`), nhãn panel/trang trong
`userHistory.ts`. Phía BE: `StockPickingController.createInternalTransfer`,
`StockPickingService.createInternalTransfer`/`validateInternalTransfer`, DTO `CreateInternalTransferRequest`,
`StockConfigurationDao.ensureInternalPickingType`, `NumberSequenceService.nextInternalPicking`; trang tài liệu người
dùng kể ở F-37 và Luồng L (`docsData.ts`), khối kỹ thuật `F-37` trong `docsTechData.ts`.

**9. Kiểm chứng nhanh.** BE `StockPickingServiceTest` gồm
`createInternalTransfer_createsDraftInternalPickingWithMoves` (sinh phiếu `WH/INT/00001` + move đúng nhu cầu, lượt
lưu giữ chỗ cuối đường tạo) và `validateWithResult_internalTransferMovesStockWithoutValuationEntry` (nguồn 5→3,
đích 1→3, move DONE, không gọi `postDelivery`/`postReceipt`), cộng ca `createManualPicking_rejectsInternalType…`
chặn `internal` ở đường manual — bộ test 55/55 tại lượt smoke 2026-12-27; smoke live
`tmp-run/smoke_internal_transfer_20261227.py` trên jar tạm cổng 18094 PASS: sản phẩm tạm tồn 2 ở Stock → phiếu
`WH/INT/00005` Stock→N12 giữ 2/2 → validate (Stock 0/N12 2, DONE) → phiếu ngược `WH/INT/00006` chuyển lại đủ,
dữ liệu tạm dọn sạch. Thử tay tối thiểu: (1) hộp tạo với <2 kho nội bộ phải hiện cảnh báo vàng và chọn trùng
nguồn/đích phải bị chặn ngay; (2) tạo phiếu cần 5 khi kho nguồn chỉ còn 3 tự do → giữ 3/5 + cảnh báo Không có
hàng, xác nhận một phần kèm backorder; (3) huỷ phiếu mở → giữ chỗ nhả và phiếu mở kế tiếp được giữ tiếp;
(4) phiếu DONE không có nút Trả hàng, tạo phiếu ngược chiều khôi phục tồn theo vị trí; (5) hàng ở N12 không làm
phiếu giao từ Stock giữ đủ (tổng tồn Sản phẩm không đổi) cho tới khi chuyển về Stock.

**10. Giới hạn & khác biệt Odoo.** Chưa có trên trang này: sửa kho nguồn/đích/ngày dự kiến/số lượng yêu cầu sau khi
tạo (muốn đổi thì huỷ phiếu còn mở rồi tạo lại); nút Trả hàng/đảo chiều trực tiếp (đảo bằng phiếu mới ngược chiều);
chọn đơn vị từng dòng (mọi dòng dùng đơn vị mặc định hệ thống), đóng gói kiện chi tiết, in nhãn/scan mã khi chuyển;
màn hình quản lý vị trí kho/kho tổng và quy tắc putaway (BE có API cấu hình `stock-locations`/`putaway-rules` nhưng
FE chưa có trang riêng — F-37 chỉ chọn kho đã tồn tại, thiếu kho nội bộ thứ hai phải nhờ quản trị tạo ở dữ liệu nền);
màn hình xem tồn theo từng vị trí kho (Sản phẩm F-10 chỉ hiện tổng mọi kho nội bộ, phân bổ theo vị trí phải đối
chiếu lịch sử phiếu `WH/INT` đã DONE và số giữ/chưa giữ trên phiếu mở); kiểm tra cùng warehouse/công ty giữa hai kho
(BE chỉ chặn khác id + đều `usage=internal`, không kiểm hai kho có cùng warehouse/company hay không — vận hành chuẩn
là chuyển trong cùng warehouse/công ty). **Định giá:** validate nội bộ không sinh bút toán phân bổ lại giữa các tài
khoản định giá riêng tại thời điểm chuyển và move nội bộ không qua `InventoryValuationService` ghi giá trị vận
hành mới — khác Odoo ở điểm vị trí có `valuation_account_id` riêng với sản phẩm `real_time` sẽ phát sinh account
move ngay khi chuyển (ERP hiện theo phạm vi một công ty trong `validateInternalTransfer`); ở closing, phân loại lại
theo kho tự khai tài khoản định giá riêng (`_get_location_valuation_vals`, chỉ move DONE sản phẩm `periodic` trong
kỳ — xem C.4.5 B.4 mục 10) hiện đóng góp bằng 0 vì chưa kho nội bộ nào khai `valuation_account_id` riêng, không phải
do phiếu chuyển nội bộ tự sinh số. **Mô hình phiếu:** một phiếu một lần xác nhận chuyển thẳng nguồn → đích (chưa có
loại phiếu internal hai bước tách lấy hàng/putaway như picking type hai bước của Odoo); tìm kiếm `q` ở BE chỉ khớp
số phiếu/tên đối tác nên tìm theo tên kho không khớp (phiếu internal không có đối tác — tìm theo `WH/INT…` như
placeholder), dù nhãn ô tìm của FE viết “số phiếu hoặc luồng kho”. Đoạn ghi chú chung ở tab Thông tin khác của sườn
chi tiết được viết theo phiếu sinh từ đơn/phiếu trả — với phiếu internal không có đơn gốc, đọc theo mục 1/4 ở đây.
Phía Odoo txu3 hiện còn thiếu Operation Type internal đang hoạt động (người dùng tạo/kích hoạt phía Odoo để đối
chiếu hai hệ — xem B.18 mục 10); ERP vận hành độc lập không phụ thuộc bước này.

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
| `GET /api/payments/reconcile/open-items` (+`payslipId` chế độ ứng viên phiếu lương, +`invoiceId` chế độ ứng viên INV/BILL từ 2026-12-22), `POST /api/payments/reconcile/lines` | F-16 (chế độ `payslipId`/`invoiceId` từ 2026-12-27 chỉ còn đường trực tiếp — nút Đối soát ở header F-03/F-04 đã gỡ, chuyển sang khối Thêm bên dưới tương ứng) |
| `GET /api/payments/reconcile/invoice-payments?invoiceId=`, `POST /api/payments/reconcile/invoice-payment` | F-04/F-22/F-23 (khối “Dư có chưa phân bổ” dưới tổng cộng ở tab Chi tiết hoá đơn: liệt kê mọi payment đã ghi sổ cùng khách/tài khoản còn dư chưa phân bổ như widget Odoo (kể cả thanh toán thừa, áp min khi Thêm) + nút Thêm từng thanh toán — từ 2026-12-27) |
| `GET /api/payments/reconcile/payslip-payments?payslipId=`, `POST /api/payments/reconcile/payslip-payment` | F-03 (khối “Dư có chưa phân bổ” cuối-góc phải tab Chứng từ liên quan: mọi payment đã ghi sổ cùng tài khoản 334* còn phải trả + khớp đối tác (liên kết SLR / họ commercial partner / đối tác của nhân viên) còn dư, áp `min` theo từng tài khoản khi Thêm; khối + Alert đầu trang + thông báo trong khối chỉ hiện khi phiếu còn phải trả và còn ứng viên — từ 2026-12-27) |
| `PUT /api/invoices/{id}/lines` | F-04/F-22/F-23 (sửa/xoá dòng sản phẩm hoá đơn nháp ở tab Chi tiết hoá đơn, thuế dòng đã có + thêm dòng mới bị khoá từ 2026-12-26 — tính lại thuế/tổng/dòng kỳ hạn; định giá kho COGS-152/pdiff sinh lúc ghi sổ qua `generateValuationLinesOnPost` ở cả `JournalEntryService.post` và `AccountMovePostingService.postInvoice`, xoá khi về nháp, `InvoiceLineEditService`, cần restart JVM) |
| `GET/POST/PUT/DELETE /acc/purchase-orders` (+`/search`,`/send`,`/confirm`,`/request-approval`,`/approve`,`/cancel`,`/draft`,`/create-bill`) | F-17 |
| `GET/POST/PUT/DELETE /acc/sale-orders` (+`/search`,`/send`,`/confirm`,`/cancel`,`/draft`,`/create-invoice`) | F-18 |
| `GET /acc/stock-pickings/search` (+`pickingType`), `GET /acc/stock-pickings/{id}` (moves kèm `reservedQty` + `reservedLots`), `POST …/{id}/validate`, `POST …/{id}/cancel`, `POST …/{id}/return`, `POST …/{id}/reserve` (Kiểm tra giữ chỗ), `POST /acc/stock-pickings/reserve-open` (nút Kiểm tra giữ chỗ tất cả ở danh sách Giao hàng/Chuyển kho nội bộ) | F-19, F-20, F-37 (liên kết từ tab Chứng từ liên quan của F-17/F-18) |
| `POST /acc/stock-pickings/internal-transfers`, `POST /acc/stock-pickings/manual` (chỉ incoming/outgoing — từ chối internal) | F-37 (tạo phiếu chuyển nội bộ; manual dùng cho phiếu nhập/giao ngoài đơn ở F-19/F-20) |
| `GET /api/payments/search` (+`paymentType`), `GET /api/payments/{id}`, `POST /api/payments`, `POST /api/payments/register`, `POST …/{id}/post`, `POST …/{id}/cancel` | F-21 (liên kết ngược từ bảng Thanh toán liên quan của F-04) |
| `GET /acc/report/resolve`, `GET/POST /acc/report`, `/acc/balance-sheet` | F-11, F-14 |
| `GET /acc/trial-balance` | F-12 |
| `GET /acc/general-ledger` | F-13 |
| `GET /acc/reports/drill-down` | F-11, F-14 |

### C.2 Quy ước dùng chung (tham chiếu nhanh)

- Khung trang chuẩn (`contentHeightFixed`, Card flex-column, vùng cuộn nội bộ): mục 4 `PROJECT_MEMORY.md`.
- Phân trang server chuẩn (cache/prefetch/STT/invalidate): mục 6 `PROJECT_MEMORY.md`.
- Chuẩn hiển thị báo cáo (font/cỡ/màu/hover/Print): mục 5 `PROJECT_MEMORY.md`.
- Thang lưới cột form (trang chi tiết/tạo, từ 2026-12-29 — 5 cấp, khớp thang 5 cấp của ô lọc trang
  danh sách): `<600px` 1 cột (`xs=12`), `600–899px` 2 cột (`sm=6`), `900–1199px` 3 cột (`md=4`),
  `1200–1535px` 4 cột (`lg=3`), `≥1536px` 5 cột (`xl=2.4`); ô rộng chính `sm=6 md=8 lg=6 xl=4.8`
  (nhịp 2 cột từ md); dòng trọn hàng `xs=12` (ngoại lệ có ghi chú tại chỗ).
- Bộ định dạng tab chuẩn: `tabGap='2px'`, `strongTabColors`, `roundedTabCorners`, `tabHeight={38}`.
- Hộp thoại kéo-thả dùng chung `DraggableDialog` (`src/components/erp/DraggableDialog.tsx`): kéo bằng thanh tiêu đề, kẹp khung nhìn, tự về giữa mỗi lần mở; cờ `resizable` (mặc định tắt) thêm 8 núm cạnh/góc kéo giãn (tối thiểu 320×240, kẹp khung nhìn) — hiện dùng cho hộp thoại sửa quy tắc lương F-29 (các hộp thoại chấm công/ngày nghỉ giữ nguyên không kéo giãn).
- Nút header chuẩn: Quay lại 32×32 viền divider (riêng chi tiết phiếu lương 28px cân wordmark);
  Lưu/Ghi sổ dạng IconButton viền divider 36px (riêng phiếu lương không có nút Lưu vì chỉ đọc). Cụm nút góc trên
  bên phải của bốn trang báo cáo (lọc dòng khác không/chuyển dạng hiển thị/In) cũng là IconButton 32×32 viền
  divider `size='small'` như cụm Tải lại/Tạo mới của trang Bút toán — khoảng cách giữa các nút `gap: 2` trong
  vùng `print` canh phải (`justifyContent: 'flex-end'`, mép phải cụm thẳng mép phải nội dung) và hàng tiêu đề
  căn trên (`alignItems: 'flex-start'`) để cụm nút ghim ở góc phải trên cùng như các trang nghiệp vụ.
- Thông báo `Alert` toàn ứng dụng (info/warning/error/success…, kể cả trong Snackbar): theme `MuiAlert` dùng chung (`src/@core/theme/overrides/alert.tsx`) đặt đệm dọc `spacing(2.5, 4)` — giảm 4px mỗi phía so với chuẩn cũ `spacing(3, 4)` nên mọi Alert thấp hơn đúng 8px — bề ngang `fit-content` kèm `maxWidth: '100%'` (chỉ vừa icon/text/nút đóng, không rộng 100% khung chứa; text dài hơn khung tự xuống dòng), khối icon `MuiAlert-icon` 24×24px (giảm 6px từ 30px) và chữ của biến thể standard/outlined dùng màu severity đậm nhất của theme (token `dark` ở nền sáng, `main` ở nền tối) — đậm về màu, không đổi font-weight; filled giữ chữ trắng tương phản. Alert nào cần rộng hết khung thì đặt `sx.width` tường minh tại chỗ gọi.
- Đa ngôn ngữ (lượt đầu 2026-12-28): locale `en` (mặc định)/`vi`/`fr`/`ar` ở `src/configs/i18n.ts`; từ điển navigation đủ bốn file `src/data/dictionaries/{en,vi,fr,ar}.json` (156 khoá, gồm 55 khoá menu ERP `txu*` đã dịch đủ bốn ngôn ngữ — trước đây để tiếng Việt ở cả ba file en/fr/ar). Chuỗi cố định dùng chung của component chính nằm ở `src/utils/uiText.ts`, đọc qua hook `useUiText()`/`useUiLocale()` (`src/hooks/useUiText.ts`, locale từ segment `[lang]`); đã áp ở ColumnVisibilityPicker, ServerPagination, UserHistoryPanel/ProductHistoryPanel và DraggableDialog. Thân các trang nghiệp vụ (nhãn ô nhập, tiêu đề cột, tooltip/nút riêng theo trang, tab từng trang) vẫn là text tiếng Việt cứng trong từng view — chuyển đổi dần theo trang ở các lượt sau; dữ liệu đọc từ BE/DB không dịch. Lượt hai (cùng ngày): toàn bộ nút còn lại trên 59 trang demo đã qua `t.*` (khoá dùng chung trong `src/utils/uiTextPages.ts`, 658 khoá đủ bốn ngôn ngữ, gồm các nút cùng nhãn dùng chung một khoá giữa các trang, tab từng trang, nhan đề mục/hộp thoại, tooltip, placeholder và thông báo Alert/empty-state ngắn; các họ thông báo lặp theo trang như Lưu/Xoá…thất bại, Hiển thị…đã lưu trữ, Xóa (lưu trữ)… cũng dùng chung khoá theo thực thể); wordmark trạng thái (báo giá/bút toán/chứng từ thanh toán/đơn mua/chấm công/phiếu kho) dùng nhãn `t.*` định nghĩa trong component thay hằng số cấp module (riêng phiếu lương giữ nguyên giá trị state thô theo mẫu sẵn có). Còn lại tiếng Việt: map nhãn tùy chọn ở các file `types.ts` của từng module, mảng tùy chọn cấp module, đoạn giải thích ghép nhiều biến và mảng viết tắt thứ trong tuần — xử lý ở lượt sau khi chuyển các map này thành hàm theo locale.
- **Nguyên tắc đa ngôn ngữ khi làm trang chức năng (cho agent/dev):**
  1. **Bốn locale, mặc định tiếng Anh**: `en` (mặc định)/`vi`/`fr`/`ar` khai trong `src/configs/i18n.ts` (`defaultLocale` giữ `en`); locale hiện tại lấy từ segment `[lang]` trên URL qua `useUiLocale()` (`src/hooks/useUiText.ts`) — thiếu/không hợp lệ rơi về `en`. Trang gốc mặc định vào `/en/...`; muốn xem tiếng Việt phải chọn Vietnamese ở nút chọn ngôn ngữ (`LanguageDropdown`) để sang `/vi/...` (tương tự `/fr/...`, `/ar/...`).
  2. **Ba tầng chuỗi, mỗi tầng một nơi**: (a) menu/điều hướng — từ điển JSON `src/data/dictionaries/{en,vi,fr,ar}.json` (156 khoá, gồm 55 khoá menu ERP `txu*`), nạp phía server qua `getDictionary` (`src/utils/getDictionary.ts`); (b) chuỗi cố định dùng chung toàn ứng dụng — `src/utils/uiText.ts` (`UiTextType`: Lưu/Hủy/Trạng thái…, kể cả chuỗi dạng hàm như `showingRecords`, `noHistoryOnPage`); (c) chuỗi cố định của trang nghiệp vụ — `src/utils/uiTextPages.ts` (`PageTextType`, 658 khoá: nhãn trùng lặp giữa các trang, nút/tab/tooltip/nhan đề/placeholder/thông báo riêng theo trang). Trang nghiệp vụ **không** đọc từ điển navigation trực tiếp cho thân trang; mọi text trong view đọc qua hook `useUiText()` trả về một biến `t` gộp (b)+(c) (`{ ...getUiText(locale), ...pageText[locale] }`) — dùng `t.status`, `t.backToList`… ngay trong view.
  3. **Chỉ dịch text FE tự sinh — dữ liệu BE/DB không bao giờ thuộc diện dịch**: tên/mã/đơn vị/trạng thái dạng enum, nội dung bản ghi và thông điệp lỗi BE hiện nguyên văn đều giữ nguyên. Thay `t.*` **chỉ** ở ngữ cảnh hiển thị: text JSX, thuộc tính `title`/`aria-label`/`label`/`placeholder`/`message`, prop object `label`/`title`/`header`/`message`/`text`, chuỗi con JSX trong ngoặc, và nhánh hiển thị của ternary. **Tuyệt đối không thay** trong so sánh (`===`/`!==`), `case`, prop mang giá trị như `value`/`state`/`key`/`code`/`kind` hay field payload gửi BE — đó là dữ liệu/logic, dịch sang sẽ phá nghiệp vụ ở locale không phải tiếng Việt.
  4. **Khoá mới thêm đủ bốn ngôn ngữ trong cùng một lần sửa**, cùng tên khoá ở cả bốn locale object/file; bốn file từ điển và bốn locale object luôn giữ **đúng cùng tập khoá** (kiểm tra tính chẵn trước khi bàn giao). Không thêm khoá chỉ ở một ngôn ngữ, không để một locale thiếu khoá mà type vẫn qua (type chỉ chặn thiếu ở tầng (b)/(c), còn (a) phải tự soát chẵn khoá).
  5. **Cùng nhãn dùng chung một khoá, tìm trước khi tạo**: trước khi thêm chuỗi mới, soát `uiText.ts` rồi `uiTextPages.ts` — nút/nhãn cùng nghĩa dùng lại khoá sẵn có (vd các nút Lưu/Hủy/Tải lại/Trạng thái dùng chung toàn ứng dụng; các họ thông báo theo thực thể như `saveDepartmentFailed`, `showArchivedDepartment`, `deleteDepartmentTitle` dùng chung theo thực thể). Các biến thể tiếng Việt của cùng một nghĩa (vd “Đã hủy”/“Đã huỷ”, “Đơn vị”/“Đơn vị tính”, “Tên quy tắc”/“Tên quy tắc lương”) gán về **một** khoá duy nhất. Khoá trùng nghĩa nhưng khác sắc thái (vd `payPayroll` “Trả lương” vs `payPayrollHeading` “Thanh toán lương”) thì tách khoá riêng và đảm bảo bản tiếng Việt của từng khoá đúng nguyên văn chỗ dùng.
  6. **Hook chỉ đặt đầu thân component**: `const t = useUiText()` là dòng đầu trong thân component (client component, gọi vô điều kiện trước mọi `return` sớm); component con tự render chuỗi thì tự gọi hook riêng trong thân nó. Không dùng `t` ở phạm vi module (hằng số cấp module không gọi hook được) — mảng nhãn như tab/wordmark trạng thái phải định nghĩa **trong** component bằng `t.*` (mẫu wordmark trạng thái từ lượt hai) hoặc truyền nhãn/`t` xuống qua props. Không gọi hook trong callback/hàm thường/hàm render gọi như hàm thường. Khai báo `t` **trước** mọi dòng dùng `t.*` (bẫy đã gặp: chèn `steps` dùng `t` trước dòng `const t` làm `tsc` báo used-before-declaration).
  7. **Định dạng theo locale ở chỗ đã chuyển**: số dùng `Intl.NumberFormat(locale)`, ngày/giờ dùng `Intl.DateTimeFormat(locale)` với locale từ `useUiLocale()` (mẫu: `ServerPagination`, panel lịch sử); mảng viết tắt thứ trong tuần/buổi dùng `Intl` theo locale thay vì mảng cứng tiếng Việt. Chuỗi mẫu có ghép biến động (số lượng, tên bản ghi) thì làm khoá dạng **hàm** trong `uiText.ts` (mẫu `showingRecords`/`noHistoryOnPage`) hoặc tách phần cố định thành khoá + phần động giữ nguyên biểu thức — không hardcode cả câu ghép ở từng trang.
  8. **Trang mới**: mọi text cố định trong view mới (nút, tooltip, tab, nhan đề mục/hộp thoại, nhãn ô nhập/cột bảng, placeholder, Alert/trạng thái rỗng, aria-label) đều qua `t.*` ngay từ đầu; mảng tùy chọn đặt trong component hoặc nhận nhãn theo locale; module `types.ts` mới không hardcode map nhãn tiếng Việt (trả khoá/`t` hoặc nhận locale) — đây là phần còn nợ lớn nhất của đợt chuyển đổi (xem mục 10).
  9. **Kiểm chứng mỗi lượt đa ngôn ngữ**: `tsc --noEmit` 0 lỗi ở file đã chạm; ESLint sạch file đã sửa; soát tính chẵn khoá bốn file từ điển/bốn locale object; mở thử một route đã đổi ở `/vi/...` và một locale khác trả HTTP 200 (mẫu `/vi/hr/payslips`, `/fr/hr/payslips`). Bẫy đã gặp khi thay hàng loạt: chèn import vào giữa import nhiều dòng (phải chèn sau toàn bộ câu import), trùng `const t` khi component con đã có hook, file CRLF lệch mẫu thay thế.
  10. **Phần còn tiếng Việt (tính đến 2026-12-28) — không tự ý mở rộng phạm vi khi chưa có lượt riêng**: map nhãn tùy chọn/trạng thái trong các `types.ts` của từng module (`accountTypes`, `taxTypes`, `timeOffUtils`, `pickingTypes`…), mảng tùy chọn cấp module, đoạn giải thích ghép nhiều biến, mảng viết tắt thứ, nhãn route/tiêu đề tài liệu trong `userHistory.ts` (`ROUTE_LABELS`, “Trang tạo mới”, “Chi tiết #…”), các trang template `src/views/admin/**`/`apps/**`, và nội dung trang tài liệu người dùng `/demo/tailieu` (`docsData.ts`/`docsTechData.ts`/`TaiLieu.tsx` — trang hướng dẫn tiếng Việt cho người dùng cuối, giữ nguyên có chủ đích). Riêng wordmark phiếu lương cố ý hiện nguyên giá trị `state` thô (`draft/validated/paid/cancel`) như mẫu sẵn có. Khi xử lý phần còn lại, chuyển các map nhãn thành hàm nhận `t`/locale tại điểm gọi thay vì dịch từng chuỗi trong `types.ts`.
  11. **Thêm ngôn ngữ mới**: đăng ký locale + chiều chữ (`langDirection`) trong `src/configs/i18n.ts`; tạo file từ điển navigation mới đủ đúng tập khoá; nối bộ nạp trong `getDictionary.ts`; thêm lựa chọn ở `LanguageDropdown`; thêm locale object đủ khoá vào `uiText.ts` và `uiTextPages.ts` (`PageTextType`/`UiTextType` không đổi cấu trúc). Tiện ích lịch sử (`userHistory.ts`) đã đọc danh sách locale từ `i18n.locales` nên không cần sửa danh sách cứng khi thêm ngôn ngữ — nhưng nhãn route trong đó vẫn tiếng Việt (mục 10).
- Envelope không nhất quán: luôn kiểm `json?.success === false`, chấp nhận cả `data` lẫn mảng trần.
- Cột Trạng thái các trang danh sách đã áp chuẩn: wordmark dùng chung `ListStatusWordmark`
  (`src/components/erp/ListStatusWordmark.tsx` — 1 khối bo góc 3px cao 21px + padding dưới 1px, đệm ngang 7px,
  text là giá trị API trả đã ép chữ thường (không in hoa): `state` dạng chuỗi hoặc `active` `true`/`false` ở trang danh mục; xem B.4 mục 5).

### C.3 Tài liệu liên quan

- Khung Card chuẩn của mọi trang chức năng theo trang Bút toán (từ 2026-12-29): `p: 4` + `borderRadius: '2px'` + `height: '100%'` (lề trái/phải trong trang là đệm của Card này, spacing theme 4px/đơn vị nên `p: 6` lệch 8px mỗi phía); rà soát toàn bộ `src/views/demo` chỉ còn Đối soát (`DoiSoat.tsx`, F-16) và Chạy kiểm thử (`ChayKiemThu.tsx`, F-36) lệch chuẩn này và đã sửa về đúng khung (trang Đối soát đồng bộ thêm vùng bảng cuộn/mờ khi tải, font/màu ô bảng, tooltip/popover/dialog chuẩn Bút toán như các trang danh sách). Ngoại lệ có chủ đích: `SanPhamList`/`SanPhamDetail` đặt `borderRadius: 0` trên Card vì wrapper `.txu-history-split` bọc ngoài mang bo góc 2px/bóng-viền theo skin.
- Quy ước bố cục nút hành động trên trang chức năng (từ 2026-12-29): các nút (Tải lại, Tạo mới, …) trước ô tìm kiếm/input chuyển lên **hàng tiêu đề, ngay bên trái nút “Đóng/mở panel lịch sử”**, ngăn cách bằng `<Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />` (cần `alignSelf: 'center'` để ghi đè `alignSelf: 'stretch'` của `MuiDivider-flexItem`, tránh dấu ngắt bị cao hơn tâm nút 6px); áp cho danh sách chức năng có nút toggling lịch sử, trừ trang chi tiết/tạo mới/báo cáo/trang tiện ích không có input; thanh công cụ bên dưới bắt đầu bằng ô tìm kiếm/mọi ô lọc theo thang 5 cấp. Chi tiết và kiểm chứng CDP: `PROJECT_MEMORY.md` mục 13.
- Quy ước responsive cho ô tìm kiếm và mọi ô lọc trên trang chức năng (từ 2026-12-29, sửa cùng ngày theo yêu cầu bỏ trần chiều rộng rồi bỏ cả giới hạn `min`, giãn hết 100% layout và chốt mỗi ô đúng một cột như lưới chi tiết): không đặt `minWidth`/`maxWidth` — input rộng `100%`, chia hàng qua `flexBasis` 5 cấp đã trừ `gap` của container, mỗi input rộng 100% trong cột của nó như ô form trang chi tiết — ô nào đứng cột nào rộng đúng một cột tại vị trí đó theo từng mốc bề rộng (5 cột ở xl, 4 ở lg, 3 ở md, 2 ở sm, 1 ở xs), không đặt `flexGrow` giãn ô vượt cột; thanh công cụ ít ô hơn số cột của mốc vẫn để các cột trống cuối hàng trống như lưới chi tiết (khung lưới vẫn rộng 100% bề ngang layout), hàng cuối thiếu cột khi xuống dòng cũng giữ đúng một cột tại vị trí của nó; điều khiển báo cáo giữ ở cột giữa của lưới tiêu đề báo cáo nhưng cột giữa giãn đúng số cột của số điều khiển trong lưới layout (mỗi điều khiển đúng một cột: vùng giữa chiếm Nfr trong tổng 4fr ở lg / 5fr ở xl — Bảng cân đối 3 điều khiển, Sổ cái/Kết quả kinh doanh 2, Bảng cân đối thử 1 — các ô khai `flexBasis` theo vùng giữa ở lg/xl và theo lưới layout toàn chiều ngang ở xs/sm/md) (container `gap: 3` = 12px thực tế vì theme spacing là `0.25rem`/đơn vị (4px): `calc(50% - 6px)` / `calc(33.333% - 8px)` / `calc(25% - 9px)` / `calc(20% - 9.6px)`; container `gap: 2` = 8px: `calc(50% - 4px)` / `calc(33.333% - 5.333px)` / `calc(25% - 6px)` / `calc(20% - 6.4px)` theo sm/md/lg/xl — số trừ trong `calc()` là tổng gap thực tế chia đều cho số cột của hàng đủ cột; trừ theo gap danh nghĩa 24px/16px (8px/đơn vị) như các lượt đầu sẽ hụt đúng phần chênh ở mép phải hàng, trong khi lưới MUI của trang chi tiết tự tính theo spacing thật nên luôn kín 100%) để đúng 1→2→3→4→5 cột, khai báo inline trên từng control (không dùng toolbar chung); công tắc hiển thị đã lưu trữ (`FormControlLabel`) ở thanh công cụ trang danh sách cũng là một ô cột cùng thang `flexBasis` calc, đứng ngay cột sau ô tìm tại vị trí của nó trong hàng, nút hành động đứng sau ô lọc giữ bề ngang tự nhiên ở mép phải hàng; ô chọn tháng trong cụm nút chuyển tháng (`BangChamCong`/`BangNghiPhep`): cụm co tự nhiên ở mép phải hàng tiêu đề và ô rộng `100%` trong wrapper flex tự co (`flex: '1 1 auto'`, không min/max) để cụm nút giữ một hàng, và hàng phân bổ tiền ở `ChungTuThanhToanDetail` nằm trong lưới chuẩn trang chi tiết (thông tin hoá đơn ô rộng `md=8/lg=6/xl=4.8` + ô số tiền ô thường `fullWidth`). Ngoại lệ giữ nguyên: `TableCell` `minWidth`, ô nhập trong dòng bảng, khối tổng cộng, popover và hai `sx` trong dòng tạo phiếu thủ công của dialog `PhieuKhoList.tsx`. Chi tiết: `PROJECT_MEMORY.md` mục 13.
- Quy ước lưới cột form trang chi tiết (từ 2026-12-29): mọi trang chi tiết/tạo có form nhập liệu dùng thang 5 cấp khớp thang 5 cấp ô lọc trang danh sách — ô thường `xs={12} sm={6} md={4} lg={3} xl={2.4}` (1→2→3→4→5 cột; `xl` 2.4/12 = 20% mỗi ô), ô rộng chính `xs={12} sm={6} md={8} lg={6} xl={4.8}` (nhịp 2 cột từ md), dòng trọn hàng `xs={12}`; áp cho toàn bộ `*Detail.tsx` + `PhieuLuongCreate` + form `QuyTacLuongDialog`; bốn trang cũ Hệ thống tài khoản/Tiền tệ/Sổ nhật ký/Hệ thống thuế bỏ `maxWidth: 760` và các cỡ `sm={3}/{4}/{8}` lẻ để về đúng thang này. Ô nhập trong dòng bảng và dialog nhỏ giữ nguyên như ngoại lệ của quy ước ô lọc. Chi tiết: `PROJECT_MEMORY.md` mục 13.
- `PROJECT_MEMORY.md` — chuẩn khung/phân trang/hiển thị, nhật ký quyết định (mục 13), tồn đọng (mục 11).
- Trang tài liệu hướng dẫn sử dụng tại `/demo/tailieu` (menu Tài liệu → Hướng dẫn sử dụng) — nằm trong
  `(blank-layout-pages)` (BlankLayout trống, không dùng layout dashboard chung), trình bày theo cấu trúc
  trang tài liệu Odoo Documentation (header tài liệu riêng không nút In trang/nút Mở ứng dụng ERP từ 2026-12-17, ô tìm kiếm trên header canh phải; từ 2026-12-28 trang chính thức là bản nhiều trang lớn riêng lẻ thay bản cũ một trang dài — bản này trước đó phát triển tại `/demo/tailieumoi`, nay đã xoá route/view/menu “Tài liệu mới”: panel trái 330px là mục lục các trang lớn, bấm mục nào cột nội dung chỉ hiển thị đúng trang lớn đó (các trang khác không có sẵn trong DOM, không còn breadcrumb dính), panel phải 330px từ xl liệt kê mục con của trang đang xem và tự nổi bật theo vị trí cuộn, khối chung tối đa 1680px, footer Trước/Tiếp chuyển trang lớn, liên kết “Mở <chức năng>” trong từng mục hướng dẫn mở tab mới,
  tiêu đề có ¶ permalink, hộp Note, mục Xem thêm; từ 2026-12-29 lề mọi bề rộng dưới lg (khi chưa có panel trái, gồm xs/sm/md) của cả hai trang tài liệu dùng `themeConfig.layoutPadding` = 18px cho header/ô tìm kiếm/cột nội dung, khớp lề khối nội dung ứng dụng và không nhảy lề ở điểm gãy 900px); view `src/views/demo/tailieu/TaiLieu.tsx`, nội dung dữ
  liệu `src/views/demo/tailieu/docsData.ts` + khối “Chi tiết kỹ thuật” theo Phần A trong
  `src/views/demo/tailieu/docsTechData.ts` (mục 2 điều hướng/màn hình URL, mục 3 wireframe giao diện, mục 6 sơ đồ
  Mermaid dạng văn bản, mục 7 bảng API, mục 8 thành phần/file chính, mục 9 kiểm chứng nhanh cho từng F-01…F-37,
  trích từ chính tài liệu này) — bản dành cho người dùng cuối: tổng quan hệ thống (làm sâu 2026-12-28: từng phân hệ với đầu vào/đầu ra/liên kết, bản đồ chuỗi giá trị, cách tính số và giữ nhất quán, vòng đời/sửa sai theo họ chứng từ, phạm vi chưa có trên giao diện, ai dùng/quyền/ngôn ngữ, chuẩn bị nền theo phân hệ), bắt đầu nhanh,
  quy ước chung, các luồng nghiệp vụ đầu-cuối (A–L gồm chuẩn bị dữ liệu nền nhân sự/tính lương và chuỗi phân bổ → đơn nghỉ → chấm công/phiếu lương; Luồng K toàn cảnh bán hàng; Luồng L chuyển kho nội bộ) và hướng dẫn thao tác UI từng chức năng F-01…F-37 (mỗi chức năng mở đầu bằng đoạn mô tả không đề mục hiển thị gồm mục đích cộng `deepIntro` sâu về vị trí hệ thống/đầu vào-đầu ra/ảnh hưởng liên chức năng/ranh giới — neo vô hình `…-gioi-thieu-chuc-nang` đầu đoạn này để mục con cùng tên ở panel phải cuộn đúng vào mô tả, từ 2026-12-31 theo góp ý người dùng bỏ hẳn tiêu đề h3 “Giới thiệu chức năng” đã thêm ở lượt trước — rồi mục “Cần chuẩn bị trước”, mục h3 “Vòng đời” ngang hàng khi áp dụng (riêng F-04 diễn giải theo từng loại chứng từ qua `lifecycleDetails`), nút theo trạng thái khi áp dụng, mục h3 “Các trang chi tiết và trang con liên quan” qua `detailPages` mô tả trang chi tiết/tạo mới/hộp thoại/trang đích mà trang chính gọi, “Làm xong sẽ thấy gì”, “Chức năng này ảnh hưởng tới đâu”, “Ví dụ minh họa” tình huống đi xuyên các chức năng liên quan và “Tình huống thường gặp”) kèm mục phạm vi BE-chưa-có-giao-diện, thuật ngữ, xử lý sự cố, FAQ. Tài liệu này (FE_FUNCTIONAL_SPEC)
  vẫn là đặc tả kỹ thuật chuẩn cho dev/agent.
- BE: `E:\Data\Project\erp\docs\ERP_API_REFERENCE.md` (VI) + `docs\EN\ERP_API_REFERENCE.md` (EN),
  `ERP_FUNCTIONS_AND_API.md`, `CHANGELOG.md`.
- Odoo txu1 (tham chiếu hành vi): đăng nhập RPC qua file trong `E:\Data\Project\erp\tmp-run\`
  (chỉ ghi đường dẫn — xem mục 9 `PROJECT_MEMORY.md`).

### C.4 Ma trận tình huống mua/bán/kho/hoá đơn/thanh toán theo `periodic`/`real_time` + Closing (bổ sung 2026-12-23)

Mục này trả lời ba câu hỏi nghiệp vụ bằng chứng từ số liệu thật của chu kỳ core mixed 2026-12-23 (`core_run_live.json` runAt `2026-12-23T05:08:08Z`, `allMatch=true`): (1) ERP đã đúng hoàn toàn Odoo ở cả hai chế độ chưa; (2) closing thực tế làm gì; (3) mỗi tình huống thay đổi số liệu thế nào trên mạch chứng từ vật lý → chứng từ kế toán.

**C.4.1 Nguyên tắc chung của cả hai hệ (đã đo live Odoo txu3 + mã nguồn 20.0).**
- Chứng từ **vật lý** (phiếu nhập `stock.picking` incoming, phiếu giao outgoing, phiếu trả) là đường duy nhất đổi `stock_quant` (số lượng tồn) và `qty_received`/`qty_delivered` trên dòng đơn. Validate phiếu một phần sinh backorder cho phần còn lại.
- Chứng từ **kế toán** (INV/BILL) không bao giờ đổi quant/stock move khi có Inventory (`stock_account` override `_update_qty_available` thành no-op): sửa dòng hoá đơn nháp chỉ đổi tổng, thuế, công nợ và số đã lập hoá đơn lưu trên dòng đơn liên kết (đồng bộ theo lưới chứng từ thật mỗi lần lưu; thuế của dòng đã có và thêm dòng mới bị khoá từ 2026-12-26) và — ở `real_time` — giá trị 152/COGS **lúc ghi sổ**. Phía mua chưa có liên kết dòng bill ↔ dòng PO nhưng số `qty_invoiced` PO cũng được repair từ lưới BILL thật mỗi lần lưu dòng bill liên quan (repair cả hai phía từ 2026-12-26), không chỉ khi tạo bill từ đơn.
- Chế độ định giá nằm ở **danh mục sản phẩm** (`product_category.property_valuation`), resolve: category hiện tại → mặc định công ty (`res.company.inventory_valuation`) → `periodic`. Cost method tương tự (`property_cost_method` → `res.company.cost_method` → `standard`; FIFO/AVCO chạy từ giá trị `stock_move` — Odoo 20 cũng không còn `stock_valuation_layer` (bỏ từ bản 19), ERP replay từ cùng nguồn `stock_move` đã done nên đây không phải điểm thiếu).

**C.4.2 Chuỗi mua (PO → nhập kho → BILL → thanh toán).**

| Bước | `periodic` | `real_time` |
|---|---|---|
| Xác nhận PO | Sinh phiếu nhập chờ; chưa bút toán | Giống periodic |
| Validate phiếu nhập (một phần/toàn bộ) | Quant +, `qty_received` +; **không bút toán** | Giống periodic — Odoo 19.4/20 không sinh STJ ở receipt |
| Tạo BILL từ PO (nháp) | Dòng sản phẩm ghi **chi phí 632** toàn giá chưa thuế | Dòng sản phẩm ghi **Nợ 152** toàn giá hoá đơn ngay ở nháp; chưa có dòng chênh lệch |
| Ghi sổ BILL | Nợ 632 / Nợ 1331 / Có 3311; không 152 | Nợ 152 / Nợ 1331 / Có 3311; nếu bật Anglo-Saxon + có tài khoản pdiff + cost standard thì sinh cặp chênh lệch đưa 152 về giá chuẩn |
| Sửa dòng BILL nháp (sửa lượng/đơn giá/diễn giải, xoá dòng; sửa thuế + thêm dòng mới bị khoá từ 2026-12-26) | Chỉ đổi chứng từ; quant và phiếu nhập đứng yên | Giống periodic, 152 theo giá dòng lúc ghi sổ |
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
| Sửa INV nháp vượt đã giao (sửa lượng/đơn giá; thêm dòng mới + sửa thuế bị khoá từ 2026-12-26) | Tổng/công nợ đổi, số đã lập hoá đơn lưu trên đơn đồng bộ theo lưới thật, `qty_delivered` + quant đứng yên; không 152/COGS ở nháp | COGS lúc ghi sổ tính trên lượng hoá đơn (kể cả phần vượt đã giao) theo fallback trên |
| Thu tiền INV | Nợ 111-112 / Có 1311 + đối soát | Giống periodic |
| Đưa INV/BILL về nháp | Gỡ đối soát thanh toán (giữ chứng từ), xoá COGS/pdiff | Giống periodic |

Ví dụ thật (core mixed): bán Laptop 25 × 14.000.000 + Ram 47 × 4.800.000 (SO S00001/S00756, đã giao đủ): INV chưa thuế 575.600.000 + thuế 86.888.000 = **662.488.000**; sau INV số dư 152 còn **62.600.000** = Laptop tồn 5 × 11.000.000 (55.000.000, nhánh periodic chưa vào sổ trước closing) + Ram tồn 2 × 3.800.000 (7.600.000, đã vào 152 qua BILL/COGS real_time). Lương/phụ trong core không đổi kết luận kho.

**C.4.4 Các tình huống lệch lượng và cảnh báo (bổ sung 2026-12-23).**
Cảnh báo của ERP (ngoài Odoo) xuất hiện khi **luỹ kế đã lập hoá đơn > đã giao/đã nhận** hoặc **> số đặt** (chiều vượt, `INVOICED_EXCEEDS_*`), và từ 2026-12-23 theo góp ý người dùng cũng khi **luỹ kế < đã giao/đã nhận** (chiều thiếu khi giảm lượng dòng hoá đơn, `INVOICED_BELOW_DELIVERED`/`INVOICED_BELOW_RECEIVED` kèm `shortageQty`; mốc số đặt vẫn chỉ báo chiều vượt — thiếu so với số đặt trong khi chưa giao/nhập hết là tiến độ bình thường): dòng cam dưới header INV/BILL (`quantityWarnings` BE tính lúc đọc) và ô “Đã lập hoá đơn” ở chi tiết đơn bán/mua (ô này hiện tổng lượng hoá đơn hiện tại của cả gia đình đơn gắn kèm theo sản phẩm trên mọi đơn trong gia đình và tô cam khi lưới ròng lệch tổng số đặt của gia đình ở CẢ HAI chiều (phép cộng theo từng hoá đơn, âm đóng ngoặc — xem B.4 mục 5)). Không cảnh báo này không có nghĩa hoá đơn sai — các ca hợp lệ gồm: lập hoá đơn theo đơn đặt trước khi giao (chính sách `order`), đặt cọc (dòng down-payment bị loại khỏi phép so), dịch vụ theo dõi tay, và ca sửa tay vượt đã giao đã đo trên Odoo (giao 2, hoá đơn 3: Odoo cho ghi sổ, COGS real_time tính trên 3). Xử lý vận hành chuẩn: phần vượt thì giao/nhập thêm qua phiếu kho (thiếu tồn đi backorder), phần thiếu so với đã giao/đã nhận là thông tin tiến độ theo ý định — hàng vẫn giữ thì lập hoá đơn cho phần còn lại khi cần ở trang đơn (F-17/F-18), trả hàng thì phiếu trả ở F-19/F-20 làm giảm đã giao/đã nhận kèm hoàn tiền trên hoá đơn gốc đã ghi sổ nếu phần trả đã lập hoá đơn; không ép lập chứng từ khôi phục tổng cũ như nút Create Invoice trên đơn của Odoo (đã đo trực tiếp txu3 ngày 2026-12-23, xem B.4 mục 5) — phiếu nhập/giao **thủ công** cho hàng ngoài đơn hiện chưa có ở ERP (phiếu chỉ sinh từ đơn) nên phải sửa đơn/phiếu gốc tương ứng; không để hoá đơn tự cộng/trừ tồn vì sẽ tính trùng với phiếu kho. Khi hoá đơn tăng, xử lý là cách “mở” hai nhánh do người dùng quyết định sau khi thấy cảnh báo: tăng có chủ đích thì chính người dùng bấm nút tạo đơn/phiếu đối ứng ngay trên dòng cảnh báo ở trang hoá đơn để giao/nhập phần tăng (hoá đơn là gốc của nhu cầu mua thêm), tăng vô lý/nhầm lẫn thì hệ thống chỉ cảnh báo và người dùng sửa lượng hoá đơn nháp về đúng số liệu ban đầu — không nhánh nào để hệ thống tự sinh chứng từ đi vòng về đúng tổng cũ như nút Create Invoice của Odoo. Từ 2026-12-23 chi tiết INV/BILL có nút xử lý ngay trên dòng cảnh báo: vượt số đặt → “Tạo đơn bán/mua bổ sung” (đơn mới chỉ gồm phần vượt, chép giá/thuế dòng hoá đơn, xác nhận luôn sinh phiếu giao/nhập); từ 2026-12-24 dòng vượt đã giao/đã nhận **dừng hiển thị** khi tổng đã lập không vượt tổng số đặt của gia đình (đã có đơn đối ứng đủ lượng hoá đơn nhưng chưa giao/nhập — việc giao đã gắn với đơn và phiếu chờ của nó nên không lo đơn không được giao đúng, giữ cảnh báo chỉ dễ khiến người dùng tạo thêm đơn đối ứng thừa) (mỗi sản phẩm chỉ tối đa một dòng cảnh báo trên hoá đơn — cùng lúc có dòng vượt đã giao/đã nhận và vượt số đặt thì ẩn dòng vượt đã giao/đã nhận; phía trang đơn ô “Đã lập hoá đơn” hiện tổng lượng hoá đơn hiện tại của cả gia đình trên mọi đơn gắn kèm và chỉ tô cam khi tổng đó vượt tổng số đặt của gia đình — đã khớp tổng thì không tô cam — không banner/nút tạo đơn) — không còn dòng cảnh báo vượt nào chỉ hiện chữ mà không có nút hành động; dòng thiếu không kèm nút nào — xem đối chiếu Odoo và bốn tình huống xử lý theo ý định ở B.4 mục 5. Cập nhật 2026-12-25: trang hoá đơn không còn hiện khối cảnh báo chữ/nút điều hướng nữa — đơn bị lệch được tô cam ngay trên dòng của nó trong bảng Đơn liên quan ở tab Thông tin chung (bấm dòng mở đơn để đưa về báo giá sửa lượng); giao diện hoàn hàng tạm gỡ khỏi trang hoá đơn (BE giữ nguyên cho trang khác sau này).

**C.4.5 Closing (chốt định giá tồn kho cuối kỳ) — cả hai hệ đều có, làm gì và làm bằng cách nào.**
Closing là bước **kế toán cuối kỳ** (không phải khoá sổ dữ liệu): tại ngày chốt, so **giá trị tồn kho vận hành** (tồn thật tại ngày × giá vốn theo cost method) với **số dư đã ghi sổ** trên tài khoản định giá (152); phần chênh lệch sinh bút toán STJ 2 dòng cho mỗi tài khoản định giá: Nợ 152 / Có tài khoản biến động tồn kho (632) khi tồn thật lớn hơn sổ sách (và ngược dấu khi nhỏ hơn). Nhờ closing, nhánh `periodic` hội tụ đúng bằng `real_time` trên Bảng cân đối/Cân đối thử sau chốt kỳ. Chặn chốt tại ngày trước bút toán chốt đã ghi sổ sau ngày đó (tránh chèn ngược). Dữ liệu thật core mixed: giá trị kho cuối kỳ 62.600.000, sổ sách 152 trước chốt 7.600.000 (chỉ nhánh Ram real_time) → chênh **55.000.000** → bút toán chốt `STJ/2026/12/00001` (ERP) ↔ `STJ/2026/12/0001` (Odoo) cùng 2 dòng Nợ 152 55.000.000 / Có 632 55.000.000 ngày 31/12/2026, `tbAfterClosing` ALL MATCH (152 = 62.600.000, 632 = 457.400.000 cả hai hệ).
- **Trên Odoo:** chạy hàm của công ty `res.company.action_close_stock_valuation(at_date, auto_post)` — từ giao diện Cài đặt/Kế toán (chốt tồn kho) hoặc cron `_cron_post_stock_valuation` (công ty đặt kỳ ngày/tháng, chỉ khi `inventory_valuation != real_time`); sinh `account.move` đánh dấu `inventory_closing=True` ở sổ kho (`account_stock_journal_id`), thường ở nháp rồi ghi sổ (cron thì tự ghi). Thiếu sổ kho/tài khoản định giá mặc định của công ty thì báo lỗi cấu hình.
- **Trên ERP:** gọi `POST /acc/inventory-valuation/closing` với `{asOfDate, companyId?, dryRun:false, reference?}` (đường `StockPickingController` → `InventoryValuationClosingService.generateClosing`): chạy `dryRun:true` trước để xem `accountLines/inventoryValue/accountingValue/balance` từng tài khoản, rồi chạy thật; bút toán sinh ra đã ở trạng thái posted (đánh dấu `inventory_closing`) — khác Odoo ở điểm ERP không có bước nháp-và-ghi-sổ-riêng cho bút toán chốt, và ERP hiện không lọc theo chế độ như cron Odoo: với `real_time` phần chênh thường bằng 0 nên tự triệt tiêu về số học.
- **Đã khớp:** thuật toán nhóm theo tài khoản định giá + 2 dòng/tài khoản + chặn chốt ngược + journal/tài khoản cấu hình fail-closed; số liệu core mixed khớp tuyệt đối cả hai chế độ trước/sau chốt.
- **Đã khớp ở lượt bổ sung 2026-12-23 (theo góp ý người dùng):** fallback variation — tài khoản định giá thiếu `account_stock_variation_id` thì closing dùng tài khoản chi phí mặc định của công ty (`res.company.expense_account_id`), đúng hai dòng fallback của `_get_stock_valuation_account_vals` trong Odoo 20; chỉ khi cả hai đều trống tài khoản mới bị bỏ qua. `InventoryValuationClosingServiceTest` 4/4 (thêm ca `generateClosing_missingVariationFallsBackToCompanyExpenseAccount`).
- **Không phải điểm thiếu — `stock_valuation_layer`:** Odoo **hiện tại (20.0) cũng không có** model/bảng này (đã bị loại từ bản 19; cây `addons/stock_account/models/` chỉ còn `product.py`/`product_value.py`/`stock_move.py`… định giá từ `stock.move.value` qua `_run_fifo/_run_avco/_run_standard`). ERP tính giá trị vận hành trên `stock_move`/`stock_quant` và replay khi closing là cùng cấu trúc với Odoo 20 — không nên ghi là ERP thiếu. (Các bản Odoo ≤18 từng có `stock.valuation.layer` — cây mã nguồn 17.0/18.0 còn file này, 19.0/20.0 đã bỏ.)
- **Đã khớp ở lượt bổ sung 2026-12-26 — location reclassification** (probe live txu3 `tmp-run/probe_odoo_loc_reclass_20261226.py` + mã nguồn Odoo 20.0, supersede ghi nhận “còn thiếu” của lượt 2026-12-23): kho tự khai `stock_location.valuation_account_id` riêng nay được phân loại lại trong cùng bút toán chốt — chỉ move DONE của sản phẩm storable `periodic` trong (lần closing trước, ngày chốt], miền IN (`is_out`) cộng giá trị có dấu/miền OUT (`is_in`) trừ theo từng cặp (tài khoản kho, tài khoản định giá category đã resolve, không leo cha), mỗi cặp đúng 2 dòng `_prepare_inventory_aml_vals` với nhãn `Closing: Location Reclassification - [<tài khoản kho>]` (`InventoryValuationClosingDao.findLocationReclassificationBalances` + service trừ `extra_balance` khỏi từng số dư toàn cục như `_get_extra_balance`); ERP lưu `stock_move.value` dương nên dấu suy từ chiều valued (`is_out → -abs`, `is_in → +abs`) đúng quy ước Odoo (probe: vào kho valued riêng `value=-3000`, ra `+1000` → cặp −4000). Kiểm chứng: `InventoryValuationClosingServiceTest` thêm ca đúng số probe + smoke live jar tạm 18092 Phase R (dry-run trả dòng reclassification −4000 và 152 đã trừ extra — PASS, không ghi bút toán). Dữ liệu hiện tại chưa kho nào khai tài khoản riêng nên đóng góp bằng 0 như Odoo. Đính chính 2026-12-26 về mục (2) cũ: resolve tài khoản định giá **không** leo category cha — mã nguồn Odoo 20.0 chỉ đọc category hiện tại → công ty (`_get_product_accounts`/`_get_stock_valuation_account_vals`), ERP đã làm đúng như vậy nên gạch đầu dòng cũ trong mục này là sai và đã bỏ, không phải hạn chế.

**C.4.6 Bước test tay cho từng tình huống (đối chiếu API trực tiếp, không cần chạy lại harness).**
BE phải là bản có `quantityWarnings` (restart jar/IntelliJ sau đợt này). Chuẩn bị: 1 sản phẩm storable giá chuẩn 10.000.000 thuộc category `periodic`, 1 sản phẩm tương tự thuộc category `real_time`; mỗi ca ghi lại quant + số dư 152/632 qua `GET /acc/trial-balance?dateFrom=...&dateTo=...` trước/sau từng bước.
1. **Mua periodic:** PO 10 → nhập đủ (validate phiếu nhập; quant +10, 152 không đổi) → tạo BILL, ghi sổ (dòng Nợ 632 = 100.000.000, 152 = 0) → thanh toán đủ (`paid`).
2. **Mua real_time:** lặp với sản phẩm real_time — BILL nháp đã thấy Nợ 152 100.000.000; ghi sổ giữ nguyên; quant chỉ đổi ở bước nhập.
3. **Bán periodic:** SO 4 → giao 4 (quant −4) → INV ghi sổ (511/33311/1311, không 632/152) → thu tiền đủ (`paid`).
4. **Bán real_time:** lặp với sản phẩm real_time — INV nháp không COGS; ghi sổ có Nợ 632/Có 152 = 40.000.000.
5. **Vượt lượng:** trên đơn đã giao 2, sửa INV nháp thành 3 → dòng của đơn trong bảng Đơn liên quan ở chi tiết hoá đơn tô cam cả hàng, ô “Đã lập hoá đơn” ở đơn bán cam (lưới ròng 3 lệch tổng đặt 2); Ghi sổ vẫn qua; quant không đổi; at real_time COGS tính trên 3. **Đơn bổ sung (2026-12-23):** hoá đơn vượt số đặt (vd đặt 2 lập hoá đơn 3) → khép ở trang đơn bằng nút Tạo hoá đơn sinh một chứng từ ròng cân bằng, hoặc đưa đơn về báo giá sửa lượng khớp hoá đơn rồi xác nhận lại (sinh phiếu giao phần tăng; BILL đối xứng đơn mua/phiếu nhập) — nút tạo đơn bổ sung trên dòng cảnh báo hoá đơn đã gỡ khỏi FE từ 2026-12-24/25, BE giữ endpoint cho API/nội bộ và từ chối khi hoá đơn không còn vượt. **Giảm lượng (2026-12-23):** sửa INV/BILL nháp xuống dưới phần đã giao/đã nhận (vd giao 2 sửa thành 1) → chi tiết hiện dòng cam “chưa lập hoá đơn hết phần đã giao … (thiếu 1)” (`INVOICED_BELOW_*`); Ghi sổ vẫn qua. Dòng thiếu không kèm nút tạo chứng từ (không RINV chép dòng đã sửa giảm): hàng vẫn giữ thì tạo hoá đơn phần còn lại khi cần ở trang đơn; trả hàng thì phiếu trả (F-19/F-20) + chứng từ hoàn tường minh trên hoá đơn gốc đã ghi sổ nếu phần trả đã lập hoá đơn (sửa lượng trên RINV đúng phần trả → Ghi sổ → Thanh toán hoàn).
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
**C.4.8 Luồng bán hàng–kho–kế toán khi hoá đơn tăng: lấy hoá đơn làm gốc, xử lý “mở” hai nhánh — vấn đề, tình huống và đối chiếu Odoo (bổ sung 2026-12-24).**
Mục này kể trọn một mạch nghiệp vụ xuyên cả ba lớp chứng từ để người đọc hiểu sâu vì sao ERP thiết kế xử lý hoá đơn tăng như hiện tại (tóm tắt cơ chế ở B.4 mục 5 và C.4.4; bullet nguyên tắc phía BE ở `ERP_API_REFERENCE.md` §3.2). Viết theo bán hàng; phía mua đối xứng (đơn bán↔đơn mua, giao↔nhận, phiếu giao↔phiếu nhập, chứng từ hoàn bán↔mua).

**Ba lớp chứng từ và nguyên tắc bất biến.** Một giao dịch đi qua ba lớp có nhiệm vụ khác nhau, không lớp nào được làm thay việc của lớp kia: (1) **Thương mại** — đơn bán/đơn mua ghi số lượng đã thoả thuận (số đặt), giá/thuế; xác nhận đơn sinh phiếu kho chờ, và nút Tạo hoá đơn trên đơn chỉ lập hoá đơn cho phần **đã giao/đã nhận thực tế** chưa lập hoá đơn. (2) **Vật lý** — phiếu giao/nhập/trả là đường **duy nhất** đổi tồn kho (`stock_quant`) và lượng đã giao/đã nhận trên dòng đơn; validate một phần sinh backorder cho phần còn lại (C.4.1). (3) **Kế toán** — hoá đơn INV/BILL ghi doanh thu/chi phí, thuế và công nợ; sửa dòng hoá đơn nháp chỉ đổi tổng/thuế/công nợ và `qty_invoiced` phía đơn bán theo delta, **không bao giờ** đổi tồn kho hay lượng đã giao/đã nhận (ở `real_time` chỉ phát sinh COGS/152 lúc ghi sổ, mục 9 dưới đây). Từ ba lớp này suy ra nguyên tắc xuyên suốt của ERP: **đã cho sửa hoá đơn nháp thì lần sửa phải được tôn trọng như một sự kiện nghiệp vụ có ý định** (tăng, giảm, hay thêm mặt hàng mới) — hệ thống không được tự động viết ngược lại lần sửa đó bằng một chứng từ kế toán đối ứng sinh ra phía đơn, vì làm vậy là phủ định chính thao tác vừa được phép thực hiện.

**Vấn đề phát sinh từ thực tế.** Tình huống gốc rất đời thường: khách đã mua một lượng hàng theo đơn, đã được giao và đã lập hoá đơn; sau đó khách mua **thêm** hàng — thường là ngay trên hoá đơn sẵn có cho tiện đối soát một đầu mối — và trả thêm tiền cho phần tăng. Nhân viên mở hoá đơn nháp, sửa tăng lượng của mặt hàng đã có (hoặc thêm hẳn một mặt hàng mới chưa có trên đơn nào) rồi ghi sổ/thu tiếp phần tăng. Lần sửa tăng này làm hoá đơn trở thành **gốc của nhu cầu mới phát sinh**: quyết định mua thêm đã xảy ra và đã được ghi nhận kế toán, phần còn thiếu duy nhất là chứng từ thương mại/vật lý đối ứng để giao phần tăng. Ba câu hỏi vận hành phải trả lời được ngay trên giao diện: (a) phần tăng **đã có đơn nào gánh chưa** — hoá đơn đã đủ chứng từ hợp lệ chưa? (b) vật lý **đã giao/nhập bao nhiêu, còn thiếu bao nhiêu** qua các phiếu kho liên quan? (c) nhìn từ **mỗi đơn hàng cũ**, hoá đơn liên quan nay đổi lượng thì đã được bao phủ đủ chưa? Hệ thống nào không trả lời được ba câu này sẽ hoặc bỏ sót phần tăng không ai giao, hoặc ép phần tăng biến mất khỏi hoá đơn dù khách đã mua và đã trả thêm tiền.

**Cách Odoo xử lý trên đường sửa tay hoá đơn và vì sao vô lý (đo trực tiếp txu3 SaaS 20.1 ngày 2026-12-23, probe `E:\Data\Project\erp\tmp-run\probe_odoo_inv_qty_20261223.py`).** Odoo cho sửa lượng hoá đơn nháp, nhưng nút **Create Invoice** trên đơn dùng **số dư có dấu** so với số đặt làm thước duy nhất: đơn 2 cái, hoá đơn nháp 2 rồi sửa lên 3 → `qty_to_invoice = -1` trong khi trạng thái đơn vẫn `to invoice` nên nút hiện; bấm nút, wizard gọi `_create_invoices(final=True)` và move tổng âm bị đổi thành **chứng từ hoàn (RINV) 1 cái** để tổng ròng quay về 2. Ngược lại sửa hoá đơn xuống 1 → cùng nút sinh **hoá đơn bổ sung 1 cái**, tổng cũng quay về 2. Tức là mọi lần sửa đều bị ép quay về đúng tổng ban đầu bằng chứng từ kế toán đối ứng. Cách ép đó vô lý ở bốn điểm: (i) **phủ định ý định vừa thực hiện** — tăng vì khách mua thêm và đã trả thêm tiền thì việc cần làm là tạo đơn/phiếu giao phần tăng, không phải hoàn lại đúng tiền phần khách vừa mua thêm; giảm vì trả hàng thì cần nhận lại hàng + hoàn tiền phần lập hoá đơn thừa, không phải lập hoá đơn mới buộc khách trả phần vừa bớt đi; (ii) **đi một vòng tròn về điểm xuất phát** (tổng số đặt cũ / số 0 của phần lệch) **rồi tạo thêm một đống chứng từ kế toán rác đối ứng** (RINV, hoá đơn bổ sung) gây nhiễu đối soát, công nợ và sổ sách, trong khi không phục vụ thêm nhu cầu thật nào; (iii) **không phục vụ nhu cầu mua thêm bằng hoá đơn sẵn có** — sau vòng ép đó không hề phát sinh nghĩa vụ giao thêm cái hàng khách cần, nhu cầu thật vẫn nằm chết ở lần sửa bị phủ định; (iv) biến **quyền sửa hoá đơn nháp thành hình thức**: sửa được, nhưng làm theo gợi ý chuẩn của hệ thống là quay lại đúng trạng thái người dùng vừa bỏ đi. (Đường ngược chiều của Odoo — giao thừa vật lý trước rồi hoá đơn hoá phần giao thừa qua trạng thái `upselling`/`has_overages` của đơn bán — là luồng kho→kế toán khác hẳn ca sửa tay hoá đơn ở đây; ERP không có nút đó mà đi đường cảnh báo + nút tạo đơn bổ sung ngay trên hoá đơn cho ca sửa tay, xem B.4 mục 5.)

**Cách ERP xử lý: “mở” hai nhánh, người dùng quyết định, hoá đơn là gốc.** ERP cố ý không sao chép vòng ép tổng trên. **Hoá đơn tăng là gốc của nhu cầu**: sửa tăng trên hoá đơn nháp (kể cả thêm mặt hàng mới) được coi là nhu cầu phát sinh thật có thể xảy ra (khách yêu cầu mua thêm, nhân viên cập nhật hoá đơn, khách trả thêm tiền); nó tự nó phát sinh **yêu cầu lập thêm đơn/phiếu kho đối ứng phần tăng**, nhưng chứng từ đối ứng đó **chỉ sinh khi chính người dùng xác nhận ý định tăng** bằng nút chủ động ngay trên dòng cảnh báo ở trang hoá đơn. Hệ thống không tự suy đoán ý định từ dấu của số dư — dấu chỉ cho biết tăng hay giảm, không cho biết vì sao — nên xử lý luôn là cách **“mở” hai nhánh tuỳ người dùng quyết định sau khi thấy cảnh báo**: (a) **Tăng có chủ đích** → người dùng bấm nút trên dòng cảnh báo để phát sinh đơn/phiếu đối ứng giao/nhập phần tăng (chi tiết bước ở mục kịch bản); (b) **Tăng vô lý/nhầm lẫn** (nhập thừa, sơ suất) → hệ thống **chỉ cảnh báo**, không tự sinh chứng từ nào; người dùng sửa lượng trên hoá đơn nháp về đúng số liệu ban đầu thì cảnh báo tự hết. Cảnh báo thuần hiển thị: không chặn Lưu/Ghi sổ, không đổi tồn kho/định giá — đúng tinh thần “hoá đơn là chứng từ kế toán, phiếu kho là chứng từ vật lý”, và cũng đúng quan sát Odoo cho ghi sổ ca đã giao 2 nhưng hoá đơn 3 (COGS `real_time` tính trên 3).

**Kịch bản trọn vẹn bằng số thật INV/2026/00001 (phía bán; phía mua đọc đối xứng).**
- *Nền*: đơn gốc S00001 đặt Laptop 25, đã giao 25, hoá đơn nháp đã lập 25 (Ram 47 trên cùng hoá đơn không đổi trong ca này).
- *Sửa tăng*: sửa lượng Laptop trên hoá đơn nháp 25 → 26. BE gom phép so theo **tổng trên mọi đơn gắn kèm hoá đơn theo từng sản phẩm** (`InvoiceQuantityWarningService` suy lúc đọc): lúc này gia đình chỉ có S00001 nên đặt 25 / đã giao 25 / đã lập 26 — cùng lúc vượt đã giao và vượt số đặt. Giao diện hoá đơn khử trùng còn **một dòng cảnh báo duy nhất mỗi mặt hàng** — dòng vượt số đặt mang nút **“Tạo đơn bán bổ sung”** ngay trên cùng dòng (không hiện dòng vượt đã giao thứ hai trùng lặp). Sửa tay không đổi quant hay lượng đã giao: kho chưa giao thêm cái nào, tồn kho đứng yên.
- *Nhánh chủ đích*: bấm nút tạo đơn bổ sung → `POST /api/invoices/{id}/supplementary-order` tính lại cảnh báo tại thời điểm gọi rồi tạo đơn bán mới **chỉ gồm đúng phần vượt 1 Laptop** (đơn giá + thuế chép từ dòng hoá đơn, đối tác như hoá đơn), xác nhận luôn trong cùng transaction nên phiếu giao sinh kèm chờ; đơn mới **gắn thật vào hoá đơn** (dòng hoá đơn liên kết thêm tới dòng đơn bổ sung qua `sale_order_line_invoice_rel`, phần vượt chuyển `qty_invoiced` đơn gốc→đơn bổ sung trong sàn 0/trần số đặt dòng gốc, trạng thái hoá đơn hai đơn tính lại, tên đơn bổ sung nối vào `invoice_origin` kèm hậu tố “ (đơn bổ sung)” để khối Đơn liên quan và chiều ngược đơn→hoá đơn cùng thấy liên kết). Ca thật: sinh **S00011** đặt 1 / đã lập 1 kèm phiếu chờ **WH/OUT/00011**.
- *Ngay sau khi tạo nhưng chưa giao*: tổng gia đình thành đặt 26 / đã giao 25 / đã lập 26 (cộng dồn 25+1 / 25+0 / 25+1) — **hết** cảnh báo vượt số đặt (tổng đã khớp lượng hoá đơn, gọi lại endpoint tạo đơn bị từ chối không sinh trùng); **trang hoá đơn cũng dừng luôn cảnh báo vượt đã giao còn lại từ 2026-12-24** (đính chính quyết định cùng ngày: trước đó vẫn hiện dòng vượt đã giao neo đơn gốc với nút mở S00011 qua `openOrderId`): đơn đối ứng đã đủ lượng hoá đơn và việc giao đã gắn với đơn S00011 + phiếu chờ WH/OUT/00011 nên không lo đơn không được giao đúng; giữ cảnh báo chỉ dễ khiến người dùng tạo thêm đơn đối ứng thừa (đã tạo thêm được phép thì sẽ thừa dù hàng chưa giao, rất khó quản lý). Giao nốt qua WH/OUT/00011 (thiếu tồn kho thì đi backorder phía kho như mọi phiếu giao) thì hoá đơn, tổng đơn và vật lý đã giao cùng khớp một con số nhu cầu thật.
- *Nhánh vô lý cùng mốc sửa*: nếu lần tăng 25 → 26 là nhập nhầm, người dùng **không bấm nút nào** — sửa lượng trên hoá đơn nháp về 25, tổng gia đình khớp ngay, cảnh báo tự biến mất, không chứng từ nào sinh ra và không để lại rác trên sổ. Nút trên dòng cảnh báo chính là chốt xác nhận ý định của con người: có bấm mới coi là mua thêm thật, không bấm thì chỉ là tín hiệu để sửa lại số liệu kế toán.
- *Thêm mặt hàng hoàn toàn mới*: INV/2026/00002 thêm tay 1 Laptop (14.000.000) trên đơn Ram S00002 — trước đây dòng thêm không liên kết bị bỏ qua nên `quantityWarnings=[]`; nay mặt hàng chưa có trên đơn nào gắn kèm tạo nhóm đặt 0 / đã giao 0 neo đơn gốc, phát sinh vượt đã giao + vượt số đặt đúng lượng thêm và đi cùng đường nút tạo đơn bổ sung như vượt số lượng (đơn gốc không có dòng cùng sản phẩm thì không chuyển `qty_invoiced`). Cập nhật 2026-12-26: ERP đã khoá thêm dòng mới bằng sửa tay qua HTTP khi hoá đơn đã có dòng và khoá sửa thuế dòng đã có (xem B.4 mục 5 bullet “Hai khoá sửa dòng hoá đơn”) — mặt hàng mới muốn vào hoá đơn phải có dòng trên đơn trước (thêm trên đơn gốc rồi xác nhận lại) hoặc đi đường nội bộ thêm đơn hàng; kịch bản ở đoạn này giữ vai trò giải thích vì sao khoá và vẫn đúng với dữ liệu cũ/đường nội bộ. Phía mua đối xứng: sửa tăng BILL kể cả thêm sản phẩm mới → nhóm đặt 0 / đã nhận 0 theo mốc luỹ kế BILL hiệu dụng → đơn mua bổ sung + phiếu nhập chờ; chỉ khi validate phiếu nhập mới tăng quant và đã nhận — hoá đơn mua không tự nhập kho, tránh trùng hai lần.

**Nhìn từ hai phía: ai cũng thấy tình trạng hợp lệ của mình.** (1) *Từ hoá đơn*: dòng cảnh báo theo tổng gia đình cho biết đã đủ chứng từ đối ứng chưa (tổng số đặt của các đơn gắn kèm so với lượng hoá đơn hiện tại; tổng khớp thì dòng vượt số đặt và nút tạo đơn tự hết), đã giao/đã nhận bao nhiêu và còn thiếu bao nhiêu (phần vượt so với đã giao/đã nhận — từ 2026-12-24 dòng này dừng hiển thị khi tổng đã lập không vượt tổng đặt của gia đình vì đã có đơn đối ứng đủ và giao đã gắn với đơn đó; nút mở đúng đơn còn thiếu qua `openOrderId` chỉ còn phòng thủ); mỗi sản phẩm đúng một dòng cảnh báo trên hoá đơn. (2) *Từ mỗi đơn hàng*: đơn vẫn thấy số lượng và đã giao/đã nhận **của chính mình** như cũ, đồng thời ô “Đã lập hoá đơn” hiện **tổng lượng hoá đơn hiện tại của cả gia đình** gắn kèm hoá đơn theo từng sản phẩm — đơn gốc và đơn bổ sung cùng hiện một tổng như nhau (ca thật: S00001 và S00011 đều hiện Laptop **26**, thay vì phần riêng 25/1 như trước), tổng này thay đổi theo mỗi lần sửa hoá đơn, và chỉ tô cam khi tổng đó **vượt tổng số đặt của gia đình** (tổng đã khớp thì không tô cam nữa dù số từng đơn khác tổng). “Gia đình” là mọi đơn gắn kèm hoá đơn (liên kết dòng phía bán, token `invoice_origin` đã bóc hậu tố “ (đơn bổ sung)”, ghi chú dẫn xuất; phía mua là các PO tra từ token đã bóc hậu tố) — FE trang đơn tải thầm lặng theo đồ thị liên kết hai chiều hoá đơn↔đơn BE đã resolve, chỉ cộng dòng hàng hoá thật `displayType='product'` (dòng thuế/COGS trên cùng hoá đơn cũng mang `productId` + lượng, cộng cả vào sẽ trùng — ca thật Ram từng hiện 141 thay vì 47 trước khi lọc). Trang đơn không banner, không dòng mô tả cảnh báo, không nút tạo đơn: **nút tạo đơn nằm trên hoá đơn, nơi nhu cầu tăng phát sinh**, còn trang đơn chỉ trả lời “hoá đơn liên quan mình đã được bao phủ đủ chưa”.

**Chiều giảm — cố ý không đối xứng máy móc.** Cùng một dấu giảm chứa hai ý định thật trái ngược nhau mà số lượng không phân biệt được, nên ERP xử lý theo ý định chứ không sinh chứng từ ép tổng: (a) *Giảm nhưng hàng vẫn giữ (lập hoá đơn từng phần)*: dòng `BELOW_*` thuần thông tin tiến độ chống bỏ sót phần đã giao/đã nhận chưa lập hoá đơn; khi nào cần lập tiếp thì dùng nút Tạo hoá đơn trên đơn (đường chuẩn chỉ lấy phần đã giao/đã nhận) — hệ thống không ép lập ngay. (b) *Giảm vì trả hàng*: làm phiếu trả ở F-19/F-20 để lượng đã giao/đã nhận giảm theo phần trả; tiền xử lý theo trạng thái chứng từ — hoá đơn nháp đã sửa giảm trước khi ghi sổ thì phiếu trả là đủ (phần trả chưa từng lập hoá đơn), hoá đơn gốc **đã ghi sổ còn nguyên lượng** và phần trả đã được lập hoá đơn thì tạo chứng từ hoàn **tường minh trên hoá đơn gốc** (`POST /api/invoices/{id}/reversal`), sửa đúng lượng phần trả trên RINV rồi Ghi sổ + Thanh toán hoàn. **Cấm** tạo RINV chép dòng hoá đơn đã sửa giảm: hoá đơn 2 → 1 rồi RINV 1 sẽ cho ròng 0 trong khi đã giao vẫn 2 — trừ trùng lần hai. Hoá đơn đã ghi sổ không sửa trực tiếp được lượng (chỉ nháp sửa dòng; muốn đổi phải đưa về nháp/huỷ theo vòng đời ở B.4 hoặc chứng từ hoàn tường minh như trên). Ca **hoá đơn đã sửa giảm rồi ghi sổ lại mà đã giao/đã nhận vượt lượng hoá đơn** (vd. hoá đơn 20, đã giao 25 — bổ sung 2026-12-24 theo góp ý người dùng): dòng `BELOW_*` kèm nút **Hoàn hàng phần vượt (5)** điền sẵn lượng chênh → `POST /api/invoices/{id}/return-excess` chỉ sinh phiếu trả kho đã xác nhận đưa phần vượt về kho (không chứng từ hoàn trùng vì hoá đơn đã phản ánh đúng số còn mua), kèm nút mở đơn gốc để đưa về báo giá sửa lượng khớp hoá đơn rồi xác nhận lại (sinh lại đúng phần chưa giao đã bị cắt/thiếu); tiền thu thừa nếu có đối soát/thanh toán lại qua các nút sẵn có trên hoá đơn đã sửa.

**Bảng tình huống tổng hợp.** | Tình huống | Trên hoá đơn | Trên đơn | Xử lý đúng |
|---|---|---|---|
| Tăng chủ đích trong tổng đặt, vượt đã giao/nhận | Không hiện cảnh báo vượt đã giao/đã nhận một mình (tổng đã lập ≤ tổng đặt; giao đã gắn với đơn/phiếu chờ của nó) | Ô “Đã lập hoá đơn” hiện tổng gia đình, chưa tô cam (tổng chưa vượt tổng đặt) | Mở đơn chỉ định → giao/nhập nốt qua phiếu chờ/backorder; không RINV |
| Tăng chủ đích vượt tổng đặt | Cảnh báo vượt số đặt mang nút tạo đơn bổ sung | Ô hiện tổng gia đình và tô cam (tổng vượt tổng đặt của gia đình) | Bấm nút tạo đơn bổ sung (đúng phần vượt, gắn thật, phiếu kho sinh kèm) → giao/nhập phần tăng; tổng khớp thì cảnh báo tự hết |
| Tăng vô lý/nhầm lẫn | Cảnh báo như trên nhưng người dùng không bấm nút | Ô tô cam như trên | Hệ thống chỉ cảnh báo; sửa lượng hoá đơn nháp về số liệu ban đầu → cảnh báo tự hết, không sinh chứng từ nào |
| Thêm mặt hàng mới chưa có trên đơn (chủ đích) | Nhóm đặt 0 / đã giao(nhận) 0 xuất hiện cảnh báo vượt | Ô của đơn gốc hiện tổng hoá đơn của mặt hàng mới | Cùng đường tạo đơn bổ sung cho đúng mặt hàng/lượng thêm |
| Đã có đơn bổ sung nhưng chưa giao/nhập | Dừng cảnh báo vượt đã giao/đã nhận (tổng đặt đã bằng lượng hoá đơn; giao đã gắn với đơn/phiếu chờ của đơn đó) | Mọi đơn trong gia đình cùng hiện tổng lượng hoá đơn hiện tại; không tô cam (tổng đặt đã bằng lượng hoá đơn) | Giao/nhập nốt qua phiếu của đơn bổ sung (thiếu tồn → backorder); không tạo thêm đơn đối ứng nữa |
| Giảm giữ hàng (lập hoá đơn từng phần) | Dòng `BELOW_*` thông tin tiến độ (hàng còn giữ); từ 2026-12-24 kèm nút Hoàn hàng phần vượt + nút mở đơn gốc sửa khớp hoá đơn cho ca không còn mua phần vượt | Ô “Đã lập hoá đơn” không báo chiều thiếu | Hàng giữ: lập hoá đơn phần còn lại khi cần qua nút Tạo hoá đơn trên đơn. Không mua phần vượt: sửa đơn khớp hoá đơn qua dòng đơn tô cam trong bảng Đơn liên quan của hoá đơn (đưa về báo giá, sửa lượng, xác nhận lại — BE huỷ phiếu mở chưa xác nhận, tính lại phiếu mới kể cả phiếu trả phần vượt) |
| Giảm vì trả hàng | Hoá đơn nháp đã giảm: phiếu trả là đủ. Hoá đơn gốc đã ghi sổ còn nguyên lượng: hoàn tường minh trên hoá đơn gốc đúng phần trả đã lập hoá đơn. Hoá đơn đã sửa giảm xuống dưới đã giao/đã nhận rồi ghi sổ lại: tạm gỡ nút hoàn phần vượt khỏi trang hoá đơn từ 2026-12-25 (BE giữ endpoint cho trang khác); dòng đơn tô cam trong bảng Đơn liên quan dẫn về đơn để sửa khớp hoá đơn | Lượng đã giao/đã nhận giảm theo phiếu trả | Phiếu trả + (nếu phần trả đã lập hoá đơn trên hoá đơn gốc còn nguyên lượng) RINV tường minh từ hoá đơn gốc; cấm RINV chép dòng đã sửa giảm |

**Hệ quả kế toán/định giá cần nhớ.** (i) Phần tăng có chủ đích nằm **trên hoá đơn gốc** (doanh thu/công nợ phần tăng ở INV, chi phí/công nợ phải trả ở BILL — khách/NCC trả phần tăng qua chứng từ này), nghĩa vụ giao/nhập nằm trên đơn bổ sung + phiếu kho của nó; không có chứng từ hoàn bù trừ nào chen vào giữa. (ii) Ở `real_time`, COGS/pdiff sinh **lúc ghi sổ** và tính trên lượng hoá đơn kể cả phần vượt đã giao/đã nhận (đo trên Odoo: giao 2, hoá đơn 3 vẫn ghi sổ, COGS tính trên 3 theo fallback giá vốn ở C.4.3) — cảnh báo không chặn ghi sổ nên mạch kế toán không bị nghẽn vì chờ giao đủ; ở `periodic` không có COGS cho tới closing chốt phần tồn thật vào 152 (C.4.5/C.4.7). (iii) Đơn bổ sung chép giá/thuế từ dòng hoá đơn: đúng khi khách/NCC mua thêm cùng điều khoản như dòng tăng; khác điều khoản thì sửa lại trên đơn mới. Phiếu giao/nhập sinh kèm không tự có tồn — thiếu hàng vẫn phải xử lý tồn/backorder ở kho như mọi phiếu từ đơn. **Kết luận giữ nguyên thiết kế hiện tại**: với hoá đơn tăng, lấy hoá đơn làm gốc của nhu cầu và để người dùng xác nhận ý định bằng nút trên dòng cảnh báo là cách hợp lý cho mọi tình huống — chủ đích thì giao đủ phần tăng, vô lý thì chỉ sửa lại số liệu kế toán — thay vì vòng ép tổng về 0 bằng chứng từ rác của Odoo.

**Nhận định ngắn: phản ứng của Odoo và ERP khi hoá đơn tăng lượng (ghi nhận theo góp ý người dùng 2026-12-24).**
- *Odoo*: hoá đơn nháp sửa tăng được nhưng **không có cảnh báo nào ngay trên hoá đơn** — phía hoá đơn không biết mình vừa tạo ra một chênh lệch với chứng từ kho/đơn; phía đơn/kho chỉ “báo” mờ nhạt bằng việc nút **Create Invoice** vẫn xuất hiện trên đơn (dòng đơn có `qty_to_invoice` âm) và khi bấm vào sẽ sinh **chứng từ hoàn (RINV)** phần vượt để cân bằng lại con số đã sửa trên hoá đơn. Kết quả là cũng tạo ra một đống chứng từ đối ứng để cân bằng số liệu kế toán — nhưng đó là **rác khó kiểm soát** (chứng từ hoàn chỉ để triệt tiêu lần sửa, không gắn với nhu cầu giao/nhận hàng thật nào, gây nhiễu đối soát/công nợ), và quan trọng nhất là **không giải quyết được yêu cầu tăng lượng có chủ đích**: khách mua thêm hàng bằng hoá đơn sẵn có vẫn không có đơn/phiếu nào giao phần tăng.
- *ERP*: phản ứng tốt hơn bằng **cảnh báo sớm ngay trên hoá đơn**, tại đúng mặt hàng vừa thay đổi và chênh lệch với kho/đơn theo tổng gia đình. Tăng **vô ý** thì người dùng phát hiện ngay và sửa lại hoá đơn cho chuẩn xác — không sinh ra đám rác bùi nhùi nào. Tăng **có chủ đích** (muốn mua thêm hàng) thì chính cảnh báo đó là điểm tựa để bộ phận bán/kho chủ động tạo đơn bổ sung + phiếu giao/nhập phần tăng từ dòng cảnh báo, phục vụ nhu cầu khách hàng tốt hơn.
- *Điểm đáng nói nhất*: nếu Odoo xác định số lượng hoá đơn là **không thể cập nhật** và **không thể phát sinh đơn hàng mới từ hoá đơn** thì lẽ ra ngay từ đầu không cho phép cập nhật lượng hoá đơn. Cách làm hiện tại — cho sửa hoá đơn rồi dùng chứng từ đối ứng phủ định lần sửa — dễ gây hiểu lầm nhất cho người dùng (không biết lần sửa của mình có ý nghĩa nghiệp vụ gì) và sinh rác cho hệ thống; đã cho cập nhật hoá đơn thì phải thể hiện đúng nhu cầu phát sinh từ lần cập nhật đó (hai nhánh “mở” ở trên).

**C.4.9 Chuyên đề sâu — Cập nhật số lượng trên ĐƠN (tăng/giảm thoải mái), hệ thống tự tính lại phiếu nhập/xuất và sinh hoá đơn bổ sung/hoàn (kể cả hỗn hợp) (bổ sung 2026-12-25 theo yêu cầu người dùng).** Mục này kể trọn nghiệp vụ ở phía **đơn hàng** (đối xứng bán/mua; dưới đây viết theo bán, mua đổi giao↔nhận, đơn bán↔đơn mua, chứng từ hoàn mua tương ứng) — phần phía hoá đơn đã kể sâu ở C.4.8. Mọi con số đều là số liệu thật đo trên môi trường tại thời điểm kiểm chứng của từng lượt (đơn S00001, các ca live bản BE tạm cổng 18090 và test BE) — số liệu sống trên giao diện luôn thay đổi theo thao tác tiếp theo nên khi đối chiếu hãy tra lại động qua API/trang đơn tại thời điểm xem.

**Định vị hai luồng (bổ sung 2026-12-26 theo góp ý người dùng — đọc C.4.8/C.4.9 qua lăng kính này)**: Luồng CHÍNH của bán/mua luôn đi từ gốc ĐƠN HÀNG: báo giá/RFQ → xác nhận thành đơn bán/mua → hệ thống sinh phiếu giao/nhập (phía giao tự giữ chỗ theo tồn tự do hiện có) → Tạo hoá đơn từ đơn đối chiếu số lượng trên đơn với toàn bộ gia đình hoá đơn đã liên kết để sinh đúng một chứng từ ròng cân bằng. Nhờ gốc nằm ở đơn, người dùng cập nhật đơn thoải mái bất cứ lúc nào (kể cả đã giao/đã nhập một phần hay đã lập hoá đơn, nhiều lần liên tiếp): mỗi lần xác nhận lại sau khi sửa lượng, hệ thống tự tính lại phiếu nhập/xuất theo số đặt mới (huỷ-tính-lại phiếu mở sạch, phiếu bổ sung phần chưa bao phủ tính trên lượng dự kiến sau phiếu trả đang chờ, cắt lượng chờ thừa, phiếu trả nháp phần vượt, gộp/cấn trừ ròng IN↔OUT khi còn phiếu đã nhập tay một phần — thuật toán ở mục dưới) và tự giữ lại chỗ cho các phiếu mở; mỗi lần bấm Tạo hoá đơn, hệ thống sửa số đã lập hoá đơn lưu từ lưới chứng từ thật của gia đình rồi tính số dư theo mốc chính sách từng sản phẩm để sinh một chứng từ ròng (thiếu → hoá đơn bổ sung, vượt → chứng từ hoàn, vừa thiếu vừa vượt → một chứng từ có dấu duy nhất). Sửa dòng trên hoá đơn nháp chỉ là tính năng PHỤ, rất ít dùng, được phép trong giới hạn có chủ đích để tránh sai lệch tiềm ẩn mà Odoo bỏ qua: chỉ sửa số lượng/đơn giá/diễn giải và xoá dòng trên hoá đơn/bill còn nháp (không đổi đơn/phiếu/tồn), thuế của dòng đã có và thêm dòng sản phẩm mới bị khoá từ 2026-12-26 (B.4 mục 5) — phần chênh do sửa tay vẫn khép lại ở trang đơn bằng nút Tạo hoá đơn hoặc bằng cách sửa số đặt cho khớp rồi xác nhận lại. C.4.8 kể sâu ca sửa tay hoá đơn tăng để giải thích vì sao không sao chép vòng ép tổng của Odoo và vì sao phải khoá hai thao tác trên, không phải đường vận hành chính.

**Ý nghĩa và tiện lợi cốt lõi.** Trong đời thực, số lượng trên một đơn đã xác nhận gần như không bao giờ đứng yên: khách mua thêm, bớt, đổi chủng loại; hàng đã giao một phần rồi khách giảm; đã lập hoá đơn rồi hai bên chốt lại số cuối. Nếu hệ thống khoá cứng đơn sau khi đã giao/đã lập hoá đơn, người dùng buộc phải huỷ đơn cũ lập đơn mới — mất toàn bộ lịch sử liên kết phiếu kho/hoá đơn/thanh toán, phải làm lại từ đầu và sổ sách vỡ thành nhiều đầu mối khó truy vết. ERP thiết kế ngược lại: **đơn đã xác nhận vẫn sửa được số lượng thoải mái, nhiều lần liên tiếp** (đưa về báo giá → sửa → xác nhận lại), và **hệ thống tự tính lại toàn bộ phần vật lý/kế toán còn thiếu hoặc thừa** ở mỗi lần xác nhận: cần giao thêm bao nhiêu thì sinh phiếu giao bổ sung đúng bấy nhiêu; giảm trong phần chưa giao thì cắt lượng chờ thừa; giảm xuống dưới phần đã giao thì sinh phiếu nhập trả phần vượt để kho xác nhận nhận lại hàng; bấm nút Tạo hoá đơn thì sinh đúng **một** chứng từ ròng (hoá đơn bổ sung khi thiếu, chứng từ hoàn khi vượt, một chứng từ có dấu khi vừa tăng vừa giảm). Người dùng chỉ quyết định *muốn mua/bán số cuối cùng là bao nhiêu*; hệ thống tự lo *giao/nhận bù phần chênh thế nào* và *ghi sổ phần chênh ra sao* — không bắt người dùng tự nhớ đã giao bao nhiêu, đã lập hoá đơn bao nhiêu, phiếu nào còn chờ bao nhiêu. Ba lớp chứng từ vẫn bất biến (C.4.1/C.4.8): đơn là gốc nhu cầu thương mại, phiếu kho là đường duy nhất đổi tồn kho/lượng đã giao-nhận, hoá đơn là đường duy nhất đổi doanh thu/chi phí/công nợ — sửa lượng trên đơn không tự cộng/trừ tồn hay tiền, nó chỉ *tính lại nhu cầu* rồi hiện thực hoá qua đúng hai đường đó.

**Ba đường cập nhật lượng và khi nào dùng đường nào.**

| Đường | Thao tác | Khi nào dùng | Hệ thống tự làm gì |
|---|---|---|---|
| (1) Sửa lượng trên **đơn đã xác nhận** (chính chuyên đề này) | Chi tiết Báo giá/Yêu cầu báo giá → **Đưa về báo giá** → sửa số lượng từng dòng → **Xác nhận** lại (nút Xác nhận tự lưu form đang sửa trước khi chuyển trạng thái nên sửa xong bấm thẳng Xác nhận cũng đúng số mới) | Nhu cầu thật thay đổi trên chính đơn đó (mua thêm/bớt, đổi cơ cấu chủng loại), kể cả đơn đã giao một phần/đã lập hoá đơn | Giữ nguyên lịch sử đã giao/đã nhận + đã lập hoá đơn trên từng dòng; tính lại phiếu kho phần chênh (giao thêm/cắt chờ/nhập trả) ngay trong lần xác nhận lại |
| (2) Sửa lượng trên **hoá đơn nháp** | Tab Chi tiết hoá đơn của INV/BILL nháp → sửa số lượng/đơn giá/diễn giải → Lưu dòng/Ghi sổ (thuế dòng đã có và thêm dòng mới bị khoá từ 2026-12-26 — xem B.4 mục 5 bullet “Hai khoá sửa dòng hoá đơn”) | Hoá đơn đã lập nhưng sai/thiếu số so với thực tế đã giao-nhận, hoặc khách mua thêm ngay trên hoá đơn sẵn có (C.4.8) | Chỉ đổi chính hoá đơn (tổng/thuế/công nợ; bộ đếm đã lập hoá đơn lưu đồng bộ theo lưới thật như trường tính `qty_invoiced` của Odoo); số ĐÃ ĐẶT trên đơn và phiếu kho KHÔNG đổi theo hoá đơn (gỡ cơ chế tự áp delta 2026-12-26); quant không đổi; lệch hiện ô cam ở trang đơn/bảng Đơn liên quan và khép lại ở trang đơn bằng nút Tạo hoá đơn sinh chứng từ ròng (đường (3)), hoặc sửa số đặt trên đơn theo đường (1) khi cần giao/nhập phần chênh |
| (3) **Tạo hoá đơn** từ đơn (chứng từ ròng) | Chi tiết đơn đã xác nhận → nút **Tạo hoá đơn** (chỉ hiện khi còn chênh lệch đơn↔hoá đơn theo lưới từng hoá đơn) | Đã sửa lượng ở đường (1) (hoặc đã giao/nhận thêm) và cần lập hoá đơn cho phần mới phát sinh/thừa | Sinh đúng **một** chứng từ nháp chứa mọi dòng số dư có dấu theo chính sách hoá đơn của sản phẩm; tổng dương (kể cả 0) là INV/BILL, tổng âm đổi thành RINV/RBILL |

**Cách sửa lượng trên đơn đã xác nhận (đường 1) — các rào thật sự.** Đơn ở trạng thái đã xác nhận (chưa khoá DONE) bấm **Đưa về báo giá** (`SALE`/`PURCHASE` → `DRAFT`; từ trạng thái đã huỷ đặt lại báo giá cũng giữ quy tắc cũ `invoice_status=no` chỉ khi từ CANCEL, còn từ đơn bán/mua đã xác nhận thì giữ nguyên trạng thái hoá đơn lẫn mọi lượng đã giao/đã nhận/đã lập hoá đơn). Trên lưới dòng khi đã có lịch sử giao/nhận hoặc lập hoá đơn: cập nhật **tại chỗ theo id dòng** (giữ id dòng + lượng lịch sử + liên kết phiếu kho/hoá đơn), **chặn đổi sản phẩm** trên dòng có lịch sử (FE cũng khoá ô chọn sản phẩm), **chặn xoá dòng có lịch sử** — muốn bỏ hẳn một mặt hàng đã có lịch sử thì đặt **số lượng về 0** trên dòng (đường chuẩn từ 2026-12-26, ca thật S00001 dòng HP đã lập hoá đơn 2/chưa giao: BE chỉ cho lượng 0 trên dòng đã lưu, FE nút xoá đặt về 0; dòng mới lượng 0 vẫn bị chặn) thay vì xoá dòng, để lịch sử giao/hoá đơn của dòng không bị đứt — xác nhận lại từ lượng 0 không sinh phiếu kho cho dòng đó và không để lại phiếu `DRAFT` rỗng (fallback `createDelivery`/`createReceipt` sau huỷ-tính-lại nay lọc dòng lượng > 0, hết dòng hợp lệ thì không lưu phiếu). Cảnh cáo ngược lại cũng đúng từ 2026-12-26: dòng **không còn chứng từ thật nào liên kết** (mọi hoá đơn/phiếu liên quan đã xoá — ca thật S00001 dòng HP) thì xoá hẳn được như Odoo txu3 dù số lưu cũ còn dương, vì cổng lịch sử ở `update()` (và nút xoá/khoá sản phẩm ở FE) nay tính từ liên kết thật còn sống thay vì số lưu; số lưu lệch tự sửa về lượng thật trong lần lưu đó. Dòng chưa có lịch sử sửa/xoá/thêm bình thường; mặt hàng mới thêm vào đơn nối cuối (không phá các dòng cũ). Giảm lượng xuống **dưới đã giao/đã nhận** được phép tường minh (không còn bị chặn như các bản đầu) — phần vượt vật lý được xử lý ở bước xác nhận lại ngay dưới đây. Hoá đơn muốn sửa dòng thì tự đưa về nháp trước như luồng hoá đơn thường lệ; hoá đơn đã ghi sổ/đã thanh toán vẫn cho đưa đơn về báo giá để sửa lượng rồi xác nhận lại (xem các tình huống T6–T8).

**Thuật toán xác nhận lại — hệ thống tính lại phiếu nhập/xuất thế nào (BE `SaleOrderService`/`PurchaseOrderService` mirror, `StockPickingService`).** Mỗi lần bấm Xác nhận lại sau khi sửa lượng, BE chạy trọn một vòng tính lại trên nền sạch *hướng tới số đặt mới*, theo thứ tự:

1. **Huỷ-tính-lại phiếu mở sạch**: đầu luồng, huỷ toàn bộ phiếu nhập/giao **mở chưa xác nhận** của đơn (mọi dòng hoạt động chưa có lượng thực nhập: `doneQty=0`, không lot-line, không dòng `DONE`) — kể cả nội dung các phiếu cũ vừa huỷ cũng được tính vào phần cần sinh lại. Phần còn thiếu so với số đặt mới có thể **lật chiều IN↔OUT** tuỳ dấu ròng (thiếu giao thì phiếu giao mới, thiếu nhận lại thì phiếu nhập trả mới), ròng 0 thì không còn phiếu mở nào. Còn phiếu mở mang lượng thực nhập/lot-line/dòng `DONE` thì **không huỷ gì**, giữ đường tăng dần cũ ở các bước dưới để không mất số liệu kho đã nhập tay một phần.
2. **Tăng — sinh phiếu bổ sung đúng phần chưa bao phủ**: `cần giao/nhập thêm = số đặt mới − đã giao/đã nhận ròng dự kiến − lượng đang nằm trên phiếu chờ/backorder chưa hoàn thành`, trong đó lượng đã giao/nhận ròng dự kiến = `đã giao/đã nhận − lượng trên phiếu trả đang chờ chưa xác thực` (bỏ qua move đã huỷ) — nhờ trừ phiếu trả đang chờ ở cả hai phía mà việc vừa sinh phiếu trả (nháp) xong lại tăng tiếp không làm phần tăng bị tính thiếu/thừa. Chưa có phiếu nào của đơn thì tạo toàn bộ như xác nhận lần đầu; không thiếu thì không sinh phiếu rỗng (`createSupplementaryDelivery`/`createSupplementaryReceipt`).
3. **Giảm trong phạm vi chưa giao/nhập — cắt lượng chờ thừa**: `trimExcessOpenDeliveryDemand`/`trimExcessOpenReceiptDemand` cắt demand thừa trên các phiếu giao/nhập chưa hoàn thành, từ phiếu mới nhất về trước; dòng cắt về 0 bị huỷ dòng, phiếu hết dòng hoạt động thì huỷ phiếu — phiếu chờ cũ không giao/nhập thừa so với số đặt mới.
4. **Giảm xuống dưới đã giao/đã nhận — sinh phiếu trả NHÁP phần vượt vật lý**: `createReturnPickingsForDecreasedDelivery`/`createReturnPickingsForDecreasedReceipt` tạo phiếu trả ở trạng thái **nháp** đúng `vượt = đã giao/đã nhận − số đặt mới − lượng đang nằm trên phiếu trả chưa hoàn thành của chính phiếu gốc đó` (trừ phiếu trả đang chờ để xác nhận lại lần hai không sinh trùng), phân bổ theo từng phiếu gốc `DONE` trừ các phiếu trả trước của chính phiếu đó qua đường `createReturn` sẵn có (`backorder_id` trỏ phiếu gốc) — phía bán là phiếu nhập trả (`incoming`, Customers → Stock), phía mua là phiếu giao trả (`outgoing`, Stock → Vendors). Phiếu trả nháp **chưa** đổi tồn kho/lượng đã giao-nhận: kho mở phiếu ra Xác nhận mới trừ `qtyDelivered`/`qtyReceived` và trừ/cộng tồn kho, khi đó các cảnh báo lệch lượng mới hết; trước lúc kho xác nhận, dòng cảnh báo chiều thiếu trên hoá đơn còn tồn tại là *đúng nghĩa vật lý chưa trả*.
5. **Đường tăng dần cũ (khi còn phiếu mở có thực nhập) — gộp cùng chiều rồi cấn trừ ròng IN↔OUT**: các phiếu mở cùng đơn/chiều/đối tác/kho (phiếu trả tách theo phiếu gốc ngược chiều) được dồn về ít phiếu nhất — dòng trùng sản phẩm/dòng đơn/UoM/công ty/cặp kho cộng lượng, phiếu nguồn chuyển Đã hủy. Ngay sau đó cấn trừ ngược chiều theo từng sản phẩm/dòng đơn (nhóm không phân thứ tự thường/trả): lượng thường trừ lượng trả — ròng dương giữ một dòng thường đúng lượng ròng, ròng âm giữ một dòng trả, ròng 0 huỷ cả hai phía. Phiếu `DONE` đã giao/nhập vật lý không bao giờ tham gia gộp/cấn trừ.

Ảnh chụp màn hình thật trang đơn S00001 (tab Chi tiết đơn hàng) tại thời điểm lập chuyên đề này — ô “Đã lập hoá đơn” hiện phép cộng **theo từng hoá đơn** (Laptop “25 + 1 + 1 = 27” khớp đặt 27 và Ram “47 + (-1) + (-2) + (-4) = 40” khớp đặt 40, cả hai không cam — số hạng thứ ba của Laptop là contribution +1 từ RINV/2026/12/0003 lưu Laptop −1 theo đính chính dấu 2026-12-25 phủ định lượng đã lưu; trước đính chính này cùng lưới hiện sai “25 + 1 + (-1) = 25” cam lệch đặt 27); số lượng/đã giao trên ảnh là số tại thời điểm chụp, tra lại động trên trang đơn khi đối chiếu:

![Cột Đã lập hoá đơn trên đơn S00001 hiện phép cộng theo từng hoá đơn](public/images/tailieu/cap-nhat-so-luong-don-s00001.png)

```mermaid
flowchart TD
    A[Đơn đã xác nhận<br/>Đưa về báo giá] --> B[Sửa số lượng từng dòng<br/>giữ lịch sử đã giao / đã lập hoá đơn]
    B --> C{Xác nhận lại}
    C --> D{Huỷ-tính-lại<br/>phiếu mở sạch?}
    D -->|Có| E[Huỷ toàn bộ phiếu mở<br/>chưa thực nhập]
    D -->|Không - còn thực nhập| F[Đường tăng dần:<br/>cắt chờ / gộp / cấn trừ IN↔OUT]
    E --> G{Tính phần chênh<br/>theo từng sản phẩm}
    F --> G
    G -->|Thiếu giao/nhập| H[Phiếu giao/nhập BỔ SUNG<br/>đúng phần chưa bao phủ]
    G -->|Giảm trong phần chờ| I[Cắt lượng chờ thừa<br/>huỷ phiếu hết dòng]
    G -->|Giảm dưới đã giao/nhận| J[Phiếu TRẢ nháp<br/>phần vượt vật lý]
    G -->|Ròng bằng đặt| K[Không phiếu mở]
    H --> L[Kho xác nhận phiếu<br/>tồn kho + đã giao/nhận đổi]
    J --> L
    L --> M[Tra ô Đã lập hoá đơn:<br/>phép cộng từng hoá đơn]
    M --> N{Còn chênh đơn↔hoá đơn?}
    N -->|Còn| O[Nút Tạo hoá đơn<br/>một chứng từ ròng có dấu]
    N -->|Khớp| P[Không cam<br/>không nút Tạo hoá đơn]
```

**Tạo hoá đơn từ đơn — một chứng từ ròng cho cả ba ca thiếu/thừa/hỗn hợp (đường 3).** Nút **Tạo hoá đơn** trên chi tiết đơn hiện khi còn chênh lệch đơn↔hoá đơn ở bất kỳ chiều nào; cổng hiển thị phía FE khi lưới gia đình đã tải dùng **duy nhất lưới theo từng hoá đơn** ở ô “Đã lập hoá đơn” (net z = tổng contribution có dấu của mọi INV/BILL cộng, RINV/RBILL phủ định lượng đã lưu — đính chính dấu 2026-12-25 ca S00001, dòng âm sẵn trong chứng từ hoàn ròng hỗn hợp lật đúng chiều cân bằng — chứng từ đã huỷ không tính) so với tổng số đặt gia đình — cùng một điều kiện quyết định màu cam của ô; trước khi lưới tải xong (hoặc đơn chưa có hoá đơn liên quan) mới rơi về trạng thái hoá đơn hiệu lực/số lưu của riêng dòng. Bấm nút gọi `POST /acc/sale-orders/{id}/create-invoice` (bán) / `POST /acc/purchase-orders/{id}/create-bill` (mua), BE chốt số dư theo **chính sách của sản phẩm** như Odoo: bán `invoice_policy='order'` (Laptop/Ram) tính `số đặt − đã lập hoá đơn`, `'delivery'` tính `đã giao − đã lập hoá đơn`; mua `purchase_method='purchase'` theo số đặt, `'receive'` (Laptop/Ram) theo `đã nhận − đã lập hoá đơn`; sản phẩm thiếu template giữ phép lai cũ. Trước khi tính số dư, BE **sửa lại `qty_invoiced` lưu từ lưới chứng từ thật** ở mọi lần bấm (phân bổ theo gia đình đơn theo id tăng dần, chỉ ghi lên đơn đang bấm) nên ca số lưu lệch sau khi chứng từ hoàn bị huỷ/xoá vẫn sinh đúng chứng từ cân bằng. Kết quả luôn là **đúng một chứng từ nháp** chứa mọi dòng số dư khác 0 với lượng có dấu: tổng chứng từ (gồm thuế) dương **hoặc bằng 0** thì là INV/BILL (kể cả tổng 0 vẫn sinh INV tổng 0 với hai dòng +1/−1 — đo trực tiếp Odoo txu3 20.1), tổng âm thì đổi thành chứng từ hoàn RINV/RBILL (`action_switch_move_type`: lượng/thành tiền đảo dấu, Nợ/Có giữ hình dạng hoá đơn, `reversed_entry_id` không đặt, nhận dãy số hoàn riêng `RINV/…`/`RBILL/…` khi ghi sổ). Sau khi bấm, `qty_invoiced` từng dòng khép đúng về mốc và trạng thái hoá đơn của đơn tính lại. Định giá lúc ghi sổ đảo chiều cặp COGS/pdiff **theo dấu lượng của từng dòng** (XOR với chiều loại chứng từ) nên dòng lượng âm trong chứng từ ròng không sinh COGS ngược sai. Lưu ý nút này là hành động tường minh khép chênh lệch phát sinh từ **sửa lượng trên đơn**; đường sửa tay lượng trên **hoá đơn nháp** giữ cách “mở” hai nhánh ở C.4.8 (không tự sinh chứng từ đối ứng về số cũ).

**Tất cả tình huống thường thấy bằng số thật** (bán; mua mirror đối xứng — đã ghi chú riêng ca mua ở T10):

| # | Tình huống | Số liệu thật đã đo | Kết quả hệ thống |
|---|---|---|---|
| T1 | Tăng chưa giao/nhập | Bán tăng 1→2 trên đơn đã giao 1 (live test script cổng 18090) | Xác nhận lại sinh phiếu giao **bổ sung demand 1**; giao nốt qua phiếu đó thì đã giao đủ 2, tồn kho chỉ đổi ở bước giao thật |
| T2 | Giảm trong phần chưa giao | Giảm 5→3 khi chưa giao (live huỷ-tính-lại): phiếu giao cũ chuyển `CANCEL`, phiếu mới `OUT` demand **3** | Chỉ còn đúng một phiếu mở với demand khớp số đặt mới; không còn phiếu thừa nào chờ giao 5 |
| T3 | Giảm xuống dưới đã giao | Giao thật 5 → sửa đặt còn 3 → xác nhận lại | Sinh **phiếu nhập trả nháp demand 2** (phân bổ theo phiếu giao gốc DONE); kho xác nhận phiếu trả mới trừ đã giao 5→3 và cộng lại tồn 2 — trước lúc kho xác nhận, đã giao vẫn báo 5 đúng vật lý chưa trả |
| T4 | Chuỗi giảm→tăng→về→giảm liên tiếp (không cần can thiệp tay vào phiếu) | Cùng đơn đo live theo từng lần xác nhận lại: giao 5 → giảm 3 (sinh nhập trả **2**) → tăng 6 (huỷ nhập trả cũ, lật thành **giao 1**) → về 5 (**ròng 0, không còn phiếu mở**) → giảm 4 (sinh nhập trả **1**) | Mỗi lần xác nhận lại đều huỷ-tính-lại từ nền sạch nên không tích phiếu rác; chiều phiếu tự lật IN↔OUT theo dấu ròng của số đặt mới so với đã giao ròng |
| T5 | Cấn trừ ròng IN↔OUT khi tồn tại đồng thời phiếu thường và phiếu trả mở | Ca thật S00001 đợt gộp phiếu: phiếu nhập 5 và phiếu giao 6 cùng Laptop cùng địa chỉ; các ca test: ra thắng 6−5=**1**, trả thắng 5−2=**3**, ròng 0 huỷ cả hai phía; nhiều sản phẩm cấn trừ riêng từng loại trong cùng cặp phiếu | Chỉ còn đúng phần ròng cần giao/nhận thật; chiều thua ròng chuyển Đã hủy, giá trị dòng quy đổi theo lượng ròng mới |
| T6 | Giảm thuần dưới đã lập hoá đơn → chứng từ hoàn | Đơn bán sửa còn **1** dưới đã lập hoá đơn **2** (Laptop): ô Đã lập hoá đơn lệch đặt hiện nút + cam; bấm Tạo hoá đơn | Mở thẳng **một chứng từ hoàn nháp `out_refund`** tổng **15.400.000** (1 × 14.000.000 + thuế 10%); ghi sổ xong đơn khép về `INVOICED` 1/1 — không sinh thêm INV nào |
| T7 | Hỗn hợp tăng+giảm, tổng dương → một INV có dấu | S00001 tại thời điểm đo: đặt Laptop **26**/Ram **46**, lưới thật INV/2026/00001 Laptop **25**/Ram **47** cần đúng **+1/−1**; bấm Tạo hoá đơn | Sinh **một** INV/2026/00003 đã ghi sổ (id 70 thời điểm đo): Laptop **+1 × 14.000.000**, Ram **−1 × 4.800.000**, chưa thuế ròng **9.200.000**, thuế ròng **296.000**, tổng **9.496.000**; sau đó ô hiện “**25 + 1 = 26**” / “**47 + (-1) = 46**” — không cam, không còn nút. (Số lưu trước đó lệch Laptop 24 sau khi RINV cũ bị xoá được BE sửa lại từ lưới thật trong cùng lần bấm nên không sinh thừa +2 như bản lỗi trước đó.) |
| T8 | Hỗn hợp tăng+giảm, tổng âm → một RINV duy nhất (không sinh INV+RINV cùng lúc) | Đơn test Laptop 2/Ram 2 đã lập INV → sửa đơn còn Laptop **1**/Ram **3** (live cổng 18090) | Bấm Tạo hoá đơn được **một** `RINV/2026/12/0001` đã ghi sổ tổng **10.120.000** (tính theo thuế 10% của đơn test: Laptop +1 Nợ 14tr / Ram −1 Có 4,8tr ở hình dạng bút toán hoàn; COGS Ram Nợ 632/Có 152 3,8tr đúng chiều; `qty_invoiced` khép **1/3**, trạng thái `INVOICED`) |
| T9 | Hỗn hợp tổng bằng 0 | Đo trực tiếp Odoo txu3 20.1: hai dòng +1/−1 cùng thuế suất, tổng chứng từ 0 | Vẫn sinh **một INV tổng 0** với hai dòng có dấu (không sinh cặp INV+RINV triệt tiêu nhau) — ERP áp cùng quy tắc tổng ≥ 0 là INV/BILL |
| T10 | Phía mua đối xứng (nhận/giao trả/RBILL) | Giảm đơn mua 5→3 khi đã nhập 5 (live test): sinh **phiếu giao trả nháp demand 2** Stock→Vendors; ca hỗn hợp mua qua phiếu trả/nhập bổ sung đã xác thực (chính sách `receive`): một `RBILL/2026/12/0001` tổng **7.700.000** (Laptop +1 Có 11tr / Ram −1 Nợ 4tr, chưa thuế ròng 7tr + thuế 10% 700k) | Hàng trả về nhà cung cấp chỉ khi kho xác nhận phiếu giao trả (đã nhận giảm theo phiếu trả đã xác thực); chứng từ hoàn mua mang dãy `RBILL/…` riêng |
| T11 | Tăng tay trên hoá đơn nháp vượt số đặt (đường đối ứng qua đơn) | INV/2026/00001 sửa Laptop 25→**26** trên đơn đặt 25/đã giao 25 (C.4.8) | Hoá đơn là gốc nhu cầu tăng: các đơn con/đơn bổ sung gánh đủ thì hết cảnh báo; trên giao diện hiện tại xử lý bằng đưa đơn gốc về báo giá sửa lượng 25→26 rồi xác nhận lại → sinh phiếu giao bổ sung đúng **1** (đường BE tạo đơn bổ sung trực tiếp từ hoá đơn `POST /api/invoices/{id}/supplementary-order` giữ cho API/nội bộ, FE không còn gọi — ca gốc đã sinh S00011 đặt 1/đã lập 1 kèm WH/OUT/00011) |
| T12 | Thêm mặt hàng mới hoàn toàn | INV/2026/00002 thêm tay **1 Laptop** trên đơn Ram S00002 (số đặt của Laptop trên mọi đơn gắn kèm = 0) | Phát sinh vượt đã giao + vượt số đặt đúng lượng thêm; xử lý bằng thêm cùng sản phẩm thành dòng mới trên đơn gốc khi đưa về báo giá (nối cuối, không phá lịch sử dòng cũ) rồi xác nhận lại sinh phiếu bổ sung cho dòng mới |

**Đọc số trên trang đơn để tự kiểm tra sau mỗi lần sửa (luôn tra động, không tin trí nhớ):** ô “Đã lập hoá đơn” là phép cộng theo từng chứng từ thuộc đơn/gia đình — đọc lần lượt từng số hạng sẽ biết chứng từ nào đang gánh bao nhiêu (âm trong ngoặc là RINV/RBILL hoặc dòng lượng âm trong hoá đơn hỗn hợp); số sau dấu “=” (net z) so với tổng số đặt gia đình quyết định màu cam của ô và việc nút Tạo hoá đơn có hiện hay không khi lưới đã tải; cột “Đã giao/Đã nhận” là vật lý thật đã qua phiếu kho đã xác nhận (phiếu trả nháp chưa xác thực chưa trừ vào đây); tab Chứng từ liên quan liệt kê từng hoá đơn/phiếu kho kèm trạng thái để đối chiếu từng số hạng. Muốn biết “còn phải giao/nhận bao nhiêu” chỉ cần nhìn đúng ba con số đó thay vì cộng tay qua nhiều chứng từ — và đó chính là tiện lợi vận hành của thiết kế này: sửa lượng trên đơn bao nhiêu lần cũng vậy, hệ thống luôn tự đưa phiếu kho và hoá đơn về đúng số cuối người dùng vừa chốt.

**Bổ sung 2026-12-27 — Bốn thao tác trên lưới dòng khi đưa đơn về báo giá, ưu điểm của phép tính lại phiếu, giữ chỗ bằng ví dụ tranh tồn thật, và hai đường khép lệch với gia đình hoá đơn sau xác nhận lại (trang tài liệu người dùng `/demo/tailieu` Luồng K đã gom các ý này thành các mục “Cập nhật đơn sau khi đưa về báo giá”, “Công thức tính lại phiếu nhập/xuất”, “Khép lệch với gia đình hoá đơn sau khi xác nhận lại” và mở rộng Tình huống 8; dưới đây là bản kỹ thuật đối chiếu).** (1) *Thêm dòng*: dòng mới nối cuối (FE nút Thêm dòng gửi không id), chưa lịch sử nên sửa/xoá tự do; lượng 0 với dòng mới vẫn bị chặn; xác nhận lại sinh phiếu cho đúng dòng mới qua đường phiếu bổ sung (phần chưa bao phủ của dòng đó). (2) *Tăng/giảm từng dòng*: gõ ô Số lượng, Lưu hoặc Xác nhận thẳng (form tự lưu trước); giảm kể cả dưới đã giao/đã nhận và đã lập hoá đơn. (3) *Xoá dòng*: chưa lịch sử → xoá hẳn; đã sạch liên kết thật (kể cả còn phiếu mở chỉ giữ chỗ) → xoá hẳn + `StockPickingService.cancelOpenMovesForRemoved{Sale,Purchase}Lines` huỷ move mở của dòng ngay trong lần lưu `update()` (nhả giữ chỗ, phiếu hết dòng huỷ, phiếu còn dòng khác `reservePicking` tính lại, giữ chỗ nhả được `reserveOpenPickings` giữ tiếp cho phiếu mở khác; move ngắt liên kết dòng set-null); còn lịch sử giao/nhập/hoá đơn → không xoá hẳn, FE đặt lượng 0; còn phiếu mở mang lượng thực nhập (doneQty > 0/dòng thực nhập/move DONE) → `assertRemoved{Sale,Purchase}LinesRemovable` chặn xoá hẳn kèm tên phiếu (FE mirror `lineHasDirtyOpenPicking` qua `moves` tóm tắt của DTO phiếu liên quan — `SaleRelatedPickingResponse`/`PurchaseRelatedPickingResponse.PickingMoveSummary` mới 2026-12-27). (4) *Sửa lại lượng cũ*: huỷ-tính-lại từ nền sạch nên hội tụ nguyên trạng, không tích phiếu rác. **Ưu điểm phép tính lại phiếu**: một nhu cầu ròng duy nhất mỗi sản phẩm sau mỗi lần xác nhận; chiều IN↔OUT tự lật theo dấu ròng; không giao/nhập thừa (phần tăng tính trên lượng dự kiến sau phiếu trả chờ, phần giảm cắt chờ thừa); không mất số đã nhập tay (đường tăng dần khi còn phiếu bẩn); phiếu trả phần vượt chỉ là NHÁP chờ kho xác nhận (vật lý không tự đổi); phiếu DONE không sửa ngược. **Giữ chỗ**: tồn tự do = tồn kho − đã giữ bởi phiếu mở trước; giữ theo thứ tự sinh phiếu trước giữ trước, từng dòng giữ phần tự do hiện có (đủ → `assigned`, một phần → `partially_available`, chưa gì → `confirmed`; phiếu giữ được ≥1 phần → `assigned`); lot/serial giữ FIFO theo `in_date`/từng serial, lưu bền bằng `stock_move_line` (`reservedQty` + `reservedLots`); tự giữ tiếp sau validate phiếu nhập/nội bộ/nhập trả và sau huỷ phiếu (cũ nhất trước), khoá bi quan quant chống giữ chồng hai phiên; ví dụ thật đo 2026-12-26: kho Dell 5 → S00013 giữ 3/3 (`WH/OUT/00026`), S00001 cần 5 → `WH/OUT/00062` giữ **2/5** “Không có hàng” là đúng (tổng giữ = tồn), huỷ phiếu trước hoặc nhập thêm + Kiểm tra giữ chỗ mới giữ đủ 5/5. **Khép lệch hoá đơn sau xác nhận lại — xác nhận chỉ tính lại phiếu, không tự sinh/sửa hoá đơn**: trang đơn tự hiện cam + nút Tạo hoá đơn khi lưới ròng lệch tổng đặt mới. Đường 1 (giữ hoá đơn cũ): nút sinh đúng một chứng từ ròng theo số dư chính sách sau khi BE sửa số lưu từ lưới thật — vd tăng đặt 25→30 (đã INV 25) → INV bổ sung +5; giảm 25→20 → RINV −5 kèm phiếu nhập trả nháp 5; hỗn hợp +1/−1 → một INV có dấu duy nhất (T7). Đường 2 (thay gia đình hoá đơn): hoá đơn cũ Đưa về nháp (gỡ đối soát ngoài, chứng từ thanh toán giữ nguyên liên kết) → Hủy → Xoá khi không còn đối soát sống → lưới về 0 → Tạo hoá đơn sinh chứng từ mới đúng cơ cấu/giá/thuế của đơn hiện tại; tiền cũ gắn lại bằng nút Đối soát ứng viên hoặc Thanh toán trên hoá đơn mới. Kiểm chứng: test BE 55/31/41 + smoke live `tmp-run/smoke_delete_line_pickings_20261227.py` PASS như B.17 mục 5.

**C.4.10 Bản đồ tình huống nghiệp vụ bán hàng từ đơn giản đến phức tạp (bổ sung 2026-12-26 theo yêu cầu người dùng — nội dung người dùng cuối nằm ở trang `/demo/tailieu` Luồng K trong `docsData.ts`; mục này là chỉ mục kỹ thuật trỏ về đúng các cơ chế đã kể ở B.4/B.16–B.19/C.4.8/C.4.9, không lặp lại diễn giải).** Thứ tự tăng dần: (0) Cách đọc trang đơn — ba cột Số lượng/Đã giao/Đã lập hoá đơn, ô Đã lập hoá đơn là phép cộng từng hoá đơn của gia đình (INV/BILL cộng như lưu, RINV/RBILL phủ định lượng đã lưu, đã huỷ không tính), cam ⇔ net z lệch tổng đặt gia đình ⇔ nút Tạo hoá đơn hiện khi lưới đã tải và đơn ở trạng thái đã xác nhận (trước khi lưới tải rơi về trạng thái hiệu lực/số lưu dòng); Đã giao/Không tham gia phép so này — live S00001 dòng HP đặt 2, đã giao 0, lưới ròng 2 không cam, trong khi Dell đặt 32, đã giao 25, lưới ròng 26 thì cam vì 26 ≠ 32 (đối chiếu code `invoicedCellState`/`showCreateInvoice` trong `BaoGiaDetail.tsx`: cả hai cổng chỉ dùng net so với familyOrdered, không đọc qtyDelivered); (1) Đường thẳng báo giá → xác nhận thành đơn bán → sinh phiếu giao (chỉ dòng hàng lưu kho thường, không section/note/tuỳ chọn) + giữ chỗ tự động theo tồn hiện có (B.19 mục 5); (2) Giao đủ/thiếu một phần/toàn bộ: mặc định giao theo đã giữ, backorder phần thiếu, Kiểm tra giữ chỗ khi hàng về, gõ tay quá tồn tự do + giữ của chính dòng bị chặn cứng; (3) Hoá đơn lần đầu: nút hiện theo lưới hoá đơn ròng so với tổng đặt gia đình (mục 0, không theo mốc chính sách và không theo Đã giao), còn số tiền lập khi bấm tính theo mốc chính sách từng dòng của chính đơn đang mở (`order`: số đặt − đã lập; `delivery`: đã giao − đã lập; mua mirror `purchase`/`receive`) sau khi BE sửa số lưu từ lưới chứng từ thật — mọi dòng khớp mốc thì báo hết lượng dù nút đang hiện do lệch số đặt (đúng ca sản phẩm `delivery` đã lập đủ phần đã giao); một lần bấm sinh đúng một chứng từ nháp chứa mọi dòng còn số dư khác 0 theo mốc đó, ghi sổ cấp số + COGS theo periodic/real_time, hoá đơn không đổi tồn hay Đã giao; (4) Thu tiền từng phần/toàn bộ + đối soát bù (F-21/F-16); (5) Lặp nhiều lần: giao từng đợt, hoá đơn từng đợt theo mốc từng sản phẩm, ô cộng dồn từng hoá đơn, bấm lúc đã khớp bị báo hết lượng không sinh rác (rollback); (6) Nhiều dòng/hỗn hợp: một chứng từ có dấu chứa mọi dòng dư khác 0, tổng ≥ 0 là INV/BILL (kể cả tổng 0), tổng < 0 là RINV/RBILL dãy hoàn riêng; (7) Sửa lượng trên đơn liên tiếp (huỷ-tính-lại phiếu mở sạch, phiếu bổ sung phần thiếu dự kiến sau phiếu trả chờ, cắt chờ thừa, phiếu trả nháp phần vượt, cấn trừ IN↔OUT khi còn thực nhập — C.4.9 T1–T5); giảm dưới đã lập hoá đơn → nút hiện → một chứng từ hoàn cân bằng (C.4.9 T6–T9); (8) Tranh tồn giữa nhiều phiếu: giữ theo thứ tự sinh phiếu, nhả khi huỷ/cắt, giữ thêm bằng Kiểm tra giữ chỗ; (9) Sửa tay hoá đơn nháp: sửa dòng chỉ đổi chính hoá đơn — số đặt trên đơn và phiếu kho không đổi theo hoá đơn (gỡ 2026-12-26), thuế của dòng đã có và thêm dòng mới bị khoá từ HTTP cùng ngày (đo live Odoo txu3: Odoo cho cả hai nhưng đơn đứng yên, lệch tiền không có đường bù — xem B.4 mục 5 bullet “Hai khoá sửa dòng hoá đơn”); tăng nhầm sửa lại là hết cam, lệch lượng khép lại ở trang đơn bằng nút Tạo hoá đơn sinh một chứng từ ròng cân bằng, tăng chủ đích cần giao/nhập phần chênh thì đưa đơn gốc về báo giá sửa khớp rồi xác nhận lại sinh phiếu bổ sung, muốn có mặt hàng mới thì thêm dòng đó trên đơn gốc rồi xác nhận lại (không thêm tay vào hoá đơn đã có dòng) (C.4.8); (10) Huỷ/xoá hoá đơn: nháp huỷ ngay; đã ghi sổ đưa về nháp (gỡ đối soát ngoài, xoá COGS) → huỷ → xoá (rào dòng payment/đối soát sống), huỷ/xoá sửa ngay `qty_invoiced` lưu từ lưới thật nên nút hiện lại đúng phần vừa gỡ (B.4 mục 5); (11) Huỷ/xoá phiếu nhập/giao liên quan: phiếu mở chưa thực nhập huỷ được (nhả giữ), phiếu DONE không huỷ/xoá — sửa bằng phiếu trả; hoá đơn không tự đổi theo phiếu; huỷ đơn qua cổng `assertCancellable`, xoá đơn chặn khi còn phiếu giao (B.16/B.17 mục 5); (12) Trả hàng thật: phiếu trả kho xác nhận (tồn+, đã giao/nhận−) + chứng từ hoàn tường minh trên hoá đơn gốc đã ghi sổ cho phần đã lập hoá đơn, cấm RINV chép dòng đã sửa giảm (C.4.8); (13) Thông báo hay gặp: hết lượng để lập, thiếu tồn khi giao tay, trước khi lưới tải xong cam (số lưu dòng) và nút (thêm cổng trạng thái hiệu lực) có thể lệch tạm thời cho tới khi tải lại trang; còn cam ngay sau khi tạo/sửa/huỷ hoá đơn thường do trang đơn chưa tải lại lưới (hoá đơn nháp vẫn tính trong lưới, chỉ đã huỷ bị loại — không phải do nháp chưa ghi sổ hay phiếu trả nháp chưa xác nhận, vốn thuộc trục vật lý riêng không quyết định tín hiệu này). Phía mua đối xứng toàn bộ (giao↔nhận, `receivedQty`, chính sách `receive` theo đã nhận, phiếu nhập không giữ chỗ chỉ `confirmed`).

