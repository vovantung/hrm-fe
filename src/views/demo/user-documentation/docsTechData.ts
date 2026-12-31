// VI: Dữ liệu kỹ thuật cho từng chức năng theo Phần A của FE_FUNCTIONAL_SPEC.md
//     (mục 2 Điều hướng, màn hình URL; mục 3 Giao diện, wireframe; mục 6 Sơ đồ xử lý,
//     sơ đồ Mermaid dạng văn bản; mục 7 API sử dụng, bảng Method+path/params/response;
//     mục 8 Thành phần & file chính; mục 9 Kiểm chứng nhanh). Trích từ FE_FUNCTIONAL_SPEC.md,
//     đối chiếu code FE src/views/demo/** và BE E:\Data\Project\erp.
// EN: Technical data per function per Phần A of FE_FUNCTIONAL_SPEC.md (section 2 navigation screens,
//     section 3 wireframe, section 6 process diagrams, section 7 API table, section 8 main files,
//     section 9 quick check). Traced from FE_FUNCTIONAL_SPEC.md, cross-checked with FE code
//     src/views/demo/** and BE at E:\Data\Project\erp.
// Khi FE_FUNCTIONAL_SPEC.md đổi nghiệp vụ, cập nhật file này trong cùng lần làm và đối chiếu lại
// với spec (đặc biệt các chương viết tắt cần bổ sung tay).

export type DocTechApiRow = {
  method: string
  path: string
  params: string
  response: string
}

export type DocTech = {
  screens: string[]
  wireframe: string
  processDiagrams: string[]
  api: DocTechApiRow[]
  files: string[]
  quickCheck: string
}

export const DOC_TECH: Record<string, DocTech> = {
  "F-01": {
    "screens": [
      "/hr/employees",
      "/hr/employees/[id]",
      "/hr/employees/create"
    ],
    "wireframe": "┌ Card (khung cố định, trang không cuộn) ─────────────────┐\n│ Header: tiêu đề \"Danh sách nhân viên\"                    │\n│ Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Đã lưu trữ] │\n│ Bảng (vùng cuộn dọc): STT | Họ tên | ... | Trạng thái | ⚙ │\n│ Phân trang server (cố định cuối trang)                   │\n└──────────────────────────────────────────────────────────┘\nChi tiết: header [← Quay lại][Họ tên #id] .......... [💾 Lưu]\n          tabs: Công việc | Lương & Hợp đồng | Thông tin cá nhân | Chấm công & Nghỉ phép\n          lưới form xs=12 sm=6 md=4 lg=3 xl=2.4 (1→2→3→4→5 cột), Họ tên md=8/lg=6/xl=4.8",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (NhanVienList)\n    participant BE as BE /api/config/employees\n    FE->>BE: GET ?q=&active=true&limit=3&offset=0\n    BE-->>FE: {items, total}\n    FE->>BE: GET trang kề (±1) prefetch nền (cache LRU 20 trang, TTL 60s)\n    FE->>BE: GET /api/config/employees/{id} (khi mở chi tiết)\n    FE->>BE: PUT /api/config/employees/{id} (payload echo đủ field)\n    FE->>BE: POST /api/config/employees/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/employees",
        "params": "q, active, limit=3, offset",
        "response": "Envelope {success,data:{items,total,model}}; items là Map cột snake_case; áp dụng applyFetchResult chốt trang hợp lệ theo total mới"
      },
      {
        "method": "GET",
        "path": "/api/config/employees/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form"
      },
      {
        "method": "POST",
        "path": "/api/config/employees",
        "params": "DTO đầy đủ",
        "response": "Tạo mới → điều hướng chi tiết"
      },
      {
        "method": "PUT",
        "path": "/api/config/employees/{id}",
        "params": "DTO đầy đủ (echo field cũ)",
        "response": "Ghi đè; lỗi hiện nguyên thông điệp BE"
      },
      {
        "method": "POST",
        "path": "/api/config/employees/{id}/archive",
        "params": "Không body",
        "response": "Sau xoá: invalidate cache + tải lại (trang trống tự lùi về trang cuối hợp lệ)"
      },
      {
        "method": "GET",
        "path": "/api/config/{model} (departments/jobs/…)",
        "params": "limit vừa đủ",
        "response": "Dropdown của form chi tiết"
      }
    ],
    "files": [
      "NhanVienList.tsx",
      "NhanVienDetail.tsx",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. Danh sách: tìm 1 tên → đúng kết quả + STT liên tục qua trang; xoá dòng cuối của trang → tự lùi trang; chi tiết: sửa 1 field → Lưu → tải lại trang không mất field khác."
  },
  "F-02": {
    "screens": [
      "/payroll/attendance"
    ],
    "wireframe": "Header: [◀ tháng ▶] [Tải lại icon]  Tháng 06/2026\n┌ Bảng lưới tháng (bọc trái/phải/trên, cuộn ngang khi hẹp) ──────────────┐\n│ Nhân viên (ghim trái) │ 01  02  ...              │ Tổng tháng           │\n│ Tên nhân viên         │ 8 +1 ...                 │ ...                  │\n│ Tổng tháng            │ tổng ngày   (ô hôm nay ở chân bảng không tô cam)│\n└──────────────────────────────────────────────────────────────────────┘\nHộp thoại ngày (350px, kéo-thả): thanh tiêu đề gồm tên nhân viên + ngày đầy đủ; đầu nội dung hai thẻ\ntổng giờ (thường/tăng ca) canh phải kèm thẻ “Nghỉ theo lịch” khi BE phân loại > 0, cách mép trên ~16px và đường kẻ chân tab 6px;\n  tabs theo loại công kèm tổng giờ của loại ở nhãn tab; hàng trạng thái của tab (nút icon trái, wordmark 30px phải);\n  thẻ ca: Giờ vào/Giờ ra + Lưu/Xóa (cụm nút kéo lên 8px; không còn dòng “Phân loại BE: …” trong thẻ ca);\n  một ca vừa khung không cuộn dọc, nhiều ca/alert cuộn trong.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (BangChamCong)\n    participant BE as BE\n    FE->>BE: GET attendances/search?dateFrom..dateTo&limit=200&offset=0\n    loop đến khi đủ totalCount\n        FE->>BE: GET attendances/search?...&offset=200,400...\n    end\n    FE->>BE: GET /api/config/resource-calendar-attendances (lịch tuần)\n    FE->>BE: GET /api/config/resource-calendar-leaves (lễ chung)\n    FE->>FE: tính ngày nghỉ từng nhân viên/ngày ngay tại FE\n    FE->>BE: PUT attendances/{id} (lưu ca / đổi trạng thái cả ngày)\n    FE->>BE: DELETE attendances/{id} (xoá ca, đã xác nhận)\n    FE->>FE: tải lại lưới tháng sau khi lưu/xoá xong"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/hrm/hr/attendances/search",
        "params": "mọi tham số tuỳ chọn (employeeId, dateFrom/dateTo, state, workEntryTypeId, ...), limit≤200",
        "response": "PageResponse{items,totalCount,...} không envelope; lặp offset tới đủ totalCount; mỗi dòng kèm employeeName, expectedHours, overtimeHours, state... và phân loại ngày công dry-run theo hr.time.rule từ 2026-12-19: normalWorkHours, classifiedOvertimeHours, overtimeWorkEntryType{Id,Code,Name}, classificationSource, day{Worked,Scheduled,Expected,NormalWork,ClassifiedOvertime,Missing}Hours, blockedLeaveHours, workSegments[] (đoạn kind=window không cộng vào tăng ca); bản BE cũ thiếu các trường này thì FE giữ công thức cũ; dayMissingHours (giờ thiếu) BE vẫn trả nhưng FE không hiển thị trên bảng chấm công"
      },
      {
        "method": "GET",
        "path": "/api/config/resource-calendar-attendances",
        "params": "limit=500 (tải gần toàn bộ để tra theo resource_calendar_id)",
        "response": "Envelope {data:{items}}; dòng dayofweek 0=T2..6=CN + duration_hours"
      },
      {
        "method": "GET",
        "path": "/api/config/resource-calendar-leaves",
        "params": "limit=500",
        "response": "Lễ chung resource_id null để tính ngày nghỉ toàn công ty"
      },
      {
        "method": "PUT",
        "path": "/hrm/hr/attendances/{id}",
        "params": "Giờ UTC naive + field giữ nguyên như mục 5",
        "response": "Lưu ca/đổi trạng thái cho mọi ca trong ngày (tuần tự)"
      },
      {
        "method": "DELETE",
        "path": "/hrm/hr/attendances/{id}",
        "params": "—",
        "response": "Xoá ca sau xác nhận"
      }
    ],
    "files": [
      "BangChamCong.tsx",
      "AttendanceDayDialog.tsx",
      "attendanceUtils.ts",
      "DraggableDialog.tsx"
    ],
    "quickCheck": "Kiểm chứng nhanh. Chọn tháng 06/2026: cuối tuần/lễ tô mờ đúng lịch 40 hours/week; mở ô 01/06/2026 của nhân viên có ca thường + tăng ca riêng, sửa rồi Lưu không đổi giờ, sau tải lại ô và tổng không đổi, dòng tăng ca còn nguyên. Lưu ý BE cần khớp bản có expected_hours=0 cho ca tăng ca riêng, nếu không Lưu sẽ làm mất dòng tăng ca (xem mục 11.1 bộ nhớ). Phân loại ở đường đọc (hr.time.rule dry-run + cửa sổ giờ) cần restart JVM BE chính mới có hiệu lực trên cổng chính; kiểm chứng live bản tạm 2026-12-19: Simon Jones 01/06/2026 phân loại materialized đúng (thường 8h, tăng ca 1h), tooltip có đoạn cửa sổ giờ khi áp rule đêm."
  },
  "F-03": {
    "screens": [
      "/payroll/payslips",
      "/payroll/payslips/[id]",
      "/payroll/payslips/create"
    ],
    "wireframe": "Danh sách: header chỉ tiêu đề; toolbar [Tải lại][Tạo phiếu] [ô tìm kiếm] [lọc Trạng thái] [Trả lương (n)]\n           bảng + checkbox chọn nhiều + dòng tổng chân bảng (phân trang client-side PaginationTXU)\nChi tiết (đọc):\n  ┌ Dòng 1: [← 28px] \"Payslip ... · Kỳ ...\" (nhan đề h5) ................. wordmark draft→validated→paid (28px, canh phải)\n  │ Dòng 2 (cách 8px): cột trái canh trái dưới nhan đề: Thực nhận (h4) | Ngày công trả lương · giờ; rồi đúng một dòng \"Trạng thái thanh toán:\" + ba dạng câu (Đã thanh toán đủ {số xanh lá} / Đã thanh toán {số xanh lá}, còn lại {số cam} / Chưa thanh toán cam) ngay dưới khối Thực nhận/Ngày công (canh trái, không tiêu đề riêng); khối nút vòng đời canh phải dưới wordmark ở ô phải cùng dòng\n  │ Tabs: Ngày công | Tính lương | Nhập liệu | Chứng từ liên quan | Thông tin khác\n  │   - Ngày công/Tính lương/Nhập liệu: bảng 0.8rem, số canh phải, chip Có trả/Không trả\n  │   - Chứng từ liên quan: bảng tổng quan chấm công kỳ phiếu + bảng bút toán lương + bảng chứng từ thanh toán lương + khối “Dư có chưa phân bổ” cuối-góc phải (chỉ khi validated còn phải trả và có ứng viên; Alert info cùng điều kiện ngay đầu trang)\n  │   - Thông tin khác: lưới 1→2→3→4→5 cột các ô chỉ đọc (xs=12 sm=6 md=4 lg=3 xl=2.4, spacing 4)\n  └",
    "processDiagrams": [
      "sequenceDiagram\n    participant U as Người dùng\n    participant FE as FE (PhieuLuongList)\n    participant BE as BE\n    U->>FE: tick chọn n phiếu theo trạng thái cho phép\n    FE->>BE: GET /api/config/journals (cấp sổ nhật ký chọn)\n    U->>FE: xác nhận trả lương (kèm journalId, paymentDate)\n    FE->>BE: POST /hrm/hr/payslips/pay {payslipIds, journalId, paymentDate, reference}\n    BE-->>FE: payment move tổng + reconcile từng payable line\n    FE->>FE: tải lại danh sách"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/hrm/hr/payslips/search",
        "params": "q,state,employeeId,dateFrom,dateTo,sortBy,sortDir,offset,limit(≤200)",
        "response": "Raw (không envelope) danh sách phiếu; FE tải toàn bộ rồi tự phân trang client-side"
      },
      {
        "method": "GET",
        "path": "/hrm/hr/payslips/{id}",
        "params": "—",
        "response": "{payslip, workedDays[], inputs[], lines[]} cho 4 tab chi tiết"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/payslips",
        "params": "employeeId, dateFrom, dateTo (+ dòng nhập liệu có inputTypeId số)",
        "response": "Tạo phiếu; phiếu lẻ kết thúc validated, phiếu qua pay run giữ draft"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/payslips/pay",
        "params": "{payslipIds, journalId, paymentDate, reference}",
        "response": "Trả lương hàng loạt: một chứng từ thanh toán + bút toán riêng cho mỗi dòng phải trả 334* còn nợ, đối soát từng dòng; từ 2026-12-22 kèm dòng liên kết account_move__account_payment như đường"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/payslips/{id}/validate",
        "params": "Không body (2026-12-22, PayslipLifecycleService)",
        "response": "Không envelope chi tiết vừa đổi: chỉ từ draft → validated (luôn validated, paid chỉ qua thanh toán/đối soát), bút toán lương bảo đảm đã ghi sổ (giữ số chứng từ/đối soát còn sống); chưa tính lại lương"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/payslips/{id}/draft",
        "params": "Không body",
        "response": "Không envelope chi tiết phiếu vừa đổi: về draft từ validated/paid (cancel bị từ chối), bỏ paidDate; gỡ đối soát với chứng từ ngoài bút toán lương (chứng từ thanh toán giữ nguyên), bút toán lương về nháp (button_draft)"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/payslips/{id}/cancel",
        "params": "Không body",
        "response": "Không envelope chi tiết vừa đổi: chỉ từ draft đúng guard Odoo (validated/paid 400 kèm hướng dẫn); bút toán huỷ qua button_cancel gỡ đối soát, phiếu sang cancel"
      },
      {
        "method": "DELETE",
        "path": "/hrm/hr/payslips/{id}",
        "params": "Không body",
        "response": "Map trần {payslipId, deleted, deletedPaymentIds, deletedPaymentCount, message}: chỉ từ cancel (phải huỷ trước); xoá kèm thanh toán liên quan độc quyền → dòng con + phiếu → bút toán lương trong một transaction"
      },
      {
        "method": "GET",
        "path": "/api/config/journals",
        "params": "limit=500",
        "response": "Danh sách sổ nhật ký cho ô chọn khi trả lương"
      },
      {
        "method": "GET",
        "path": "/api/payments/reconcile/payslip-payments",
        "params": "payslipId",
        "response": "Envelope {data: InvoiceReconcilePaymentCandidateResponse[]}: payment đã ghi sổ có dòng Nợ 334* cùng tài khoản dòng phải trả còn mở của SLR (+ cùng công ty, khớp đối tác qua liên kết SLR / họ commercial partner / đối tác của nhân viên), residual suy > 0; amountToApply = Σ theo từng tài khoản 334* min(residual thanh toán, residual phải trả). Nguồn khối “Dư có chưa phân bổ” (2026-12-27; chỉ tải khi phiếu đã xác nhận còn phải trả, lỗi chỉ ẩn khối)"
      },
      {
        "method": "POST",
        "path": "/api/payments/reconcile/payslip-payment",
        "params": "{payslipId, paymentId}",
        "response": "Nút Thêm trong khối: tạo partial theo từng cặp dòng chạm nhau trên cùng tài khoản 334* với số áp tính tại thời điểm gọi (thanh toán thừa áp một phần, phần thừa ở lại cho phiếu sau cùng nhân viên); đóng trọn ⇒ gắn full-reconcile với partial sẵn có và phiếu paid + paidDate; {appliedAmount} để FE báo trong khối (chỉ khi phiếu vẫn còn phải trả và còn ứng viên)"
      }
    ],
    "files": [
      "PhieuLuongList.tsx",
      "PhieuLuongDetail.tsx",
      "PhieuLuongCreate.tsx",
      "types.ts",
      "PaginationTXU",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. Danh sách tìm/lọc đúng; chọn phiếu → trả lương → trạng thái/chứng từ cập nhật; chi tiết 4 tab khớp API (đối chiếu worked days với GET /hrm/hr/payslips/{id})."
  },
  "F-04": {
    "screens": [
      "/accounting/entries",
      "/accounting/entries/[id]",
      "/accounting/entries/create"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Sổ nhật ký▾][Trạng thái▾][từ ngày–đến ngày]\n           bảng: STT | Ngày | Số chứng từ | Sổ nhật ký | Đối tác | Tham chiếu | Tổng tiền | Trạng thái (wordmark 1 khối chữ nhật bo góc 3px ôm sát text, chỉ hiện trạng thái hiện tại) | thao tác (không có cột Thanh toán, xem mục 5)\nChi tiết:  [← 32px] Số chứng từ/#id .......... cột phải canh phải: wordmark trạng thái bút toán trên, hàng nút dưới; DẢI BĂNG CHÉO trạng thái thanh toán vắt góc dưới-bên phải layout (chỉ hoá đơn INV/BILL, xoay −45° cắt qua cả cạnh phải + cạnh dưới, băng rộng chữ in hoa thường 0.85rem; xám đậm = chưa thanh toán, cam đặc = một phần, xanh lá đặc = đã thanh toán)\n           (cách hàng tab 0px) tabs: Thông tin chung | Chi tiết hoá đơn (chỉ hoá đơn INV/BILL) | Hạng mục bút toán\n           - Thông tin chung: lưới 1→2→3→4→5 cột (sổ, ngày, đối tác, tham chiếu...)\n           - Hạng mục: bảng dòng sửa tại chỗ + nút chọn cột (ô cuối header bảng) + dòng \"Tổng cộng\" chân bảng (+2px)\n           - Dòng lỗi lưu (saveError) chữ đỏ ngay dưới header khi lưu bị chặn\n           - Dòng cảnh báo gỡ đối soát (chỉ khi nháp có dòng gắn payment/đã đối soát): sửa số liệu nhạy cảm sẽ gỡ đối soát với hoá đơn liên quan\n           - Khối hoá đơn (INV out_invoice / BILL in_invoice đối xứng nhau) ở Thông tin chung: số còn nợ (Còn phải thu với INV / Còn phải trả với BILL) + Đã thanh toán (chỉ đọc),\n             bảng Thanh toán liên quan (chứng từ/ngày/sổ/số tiền/đã đối soát với hoá đơn này/trạng thái) và bảng Đơn liên quan (số đơn/ngày đặt hàng/đối tác/tổng tiền/trạng thái, bấm dòng mở chi tiết đơn)",
    "processDiagrams": [
      "stateDiagram-v2\n    [*] --> Nháp: Tạo mới + Lưu (POST)\n    Nháp --> ĐãGhiSổ: Ghi sổ (PUT nếu sửa, rồi POST /post)\n    ĐãGhiSổ --> Nháp: Đưa về nháp (POST /draft)\n    Nháp --> ĐãHủy: Hủy (POST /cancel)\n    ĐãHủy --> Nháp: Đưa về nháp (POST /draft)\n    ĐãHủy --> [*]: Xóa (DELETE)",
      "sequenceDiagram\n    participant FE as FE (ButToanDetail)\n    participant BE as BE JournalEntryService\n    FE->>BE: PUT /acc/journal-entries/{id} (payload đang nhập)\n    alt Nội dung không đổi\n        BE-->>FE: 200 no-op (giữ nguyên đối soát)\n    else Có thay đổi\n        BE->>BE: validate; nếu đổi số liệu nhạy cảm trên dòng đã đối soát ⇒ gỡ đối soát trước khi ghi\n        BE-->>FE: 200 bản nháp mới (hoá đơn liên quan đã tính lại) / 400 kèm lý do\n    end\n    FE->>BE: POST /acc/journal-entries/{id}/post\n    BE-->>FE: 200 đã ghi sổ (+ số chứng từ)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/journal-entries",
        "params": "q,journalId,state,dateFrom,dateTo,limit=20,offset",
        "response": "Envelope {data:{items,total}}; tổng tiền lấy amountTotal (không đọc paymentState ở danh sách, cột Thanh toán đã bỏ, xem mục 5)"
      },
      {
        "method": "GET",
        "path": "/acc/journal-entries/{id}",
        "params": "—",
        "response": "Chi tiết + lines[] (kèm journalName, đối tác, balance) nạp form; hoá đơn kèm paymentState/amountTotal/amountResidual/invoiceOrigin/relatedPayments[]/relatedOrders[]/relatedRefunds[]/relatedReturnPickings[] cho khối INV + khối Thông tin hoàn trả (chứng từ hoàn kèm reversedEntry là hoá đơn gốc) và các trường hoá đơn (invoiceDate, invoiceDateDue, invoicePaymentTermId, amountUntaxed, amountTax, amountTotalWords, currencyName, companyName + dòng displayType/productName/quantity/uomName/priceUnit/priceSubtotal/taxNames/taxLineName) cho tab Chi tiết hoá đơn"
      },
      {
        "method": "POST",
        "path": "/acc/journal-entries",
        "params": "{journalId,date,ref,partnerId,lines:[{accountId,debit,credit,name,partnerId,dateMaturity}]}",
        "response": "Tạo nháp; giữ savedEntryId, nạp bản nháp lên form"
      },
      {
        "method": "PUT",
        "path": "/acc/journal-entries/{id}",
        "params": "Như POST",
        "response": "Sửa nháp; nguyên trạng = no-op 200 (xem mục 5)"
      },
      {
        "method": "PUT",
        "path": "/api/invoices/{id}/lines",
        "params": "{lines:[{lineId?,productId?,accountId?,name?,quantity,priceUnit,taxIds}]}, toàn bộ tập dòng mong muốn; từ 2026-12-26 thuế dòng đã có bị khoá (tập hiệu lực sau fiscal mapping phải trùng hiện tại) và hoá đơn đã có dòng không thêm dòng mới qua HTTP (chỉ hoá đơn chưa có dòng hoặc đường nội bộ internalCall)",
        "response": "Chỉ INV/BILL (+refund) nháp; sửa tại chỗ theo lineId/xoá dòng thiếu/tính lại thuế/tổng/dòng kỳ hạn, định giá kho lúc ghi sổ; FE gọi từ lưới sửa dòng hoá đơn NHÁP ở tab Chi tiết hoá đơn"
      },
      {
        "method": "POST",
        "path": "/acc/journal-entries/{id}/post",
        "params": "Không body",
        "response": "Ghi sổ: lock-date + cấp số"
      },
      {
        "method": "POST",
        "path": "/acc/journal-entries/{id}/draft",
        "params": "Không body",
        "response": "Đưa về nháp (từ đã ghi sổ/huỷ)"
      },
      {
        "method": "POST",
        "path": "/acc/journal-entries/{id}/cancel",
        "params": "Không body",
        "response": "Huỷ nháp → đã huỷ"
      },
      {
        "method": "DELETE",
        "path": "/acc/journal-entries/{id}",
        "params": "Không body",
        "response": "Chỉ đã huỷ; nháp chưa huỷ bị chặn 400"
      },
      {
        "method": "GET",
        "path": "/api/config/journals / accounts / partners",
        "params": "limit=500",
        "response": "Ô chọn sổ/tài khoản/đối tác"
      }
    ],
    "files": [
      "ButToanList.tsx",
      "ListStatusWordmark",
      "src/components/erp/ListStatusWordmark.tsx",
      "ButToanDetail.tsx",
      "JournalEntryStatusBar",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. Vòng đời trên bản tạm: tạo nháp cân bằng → sửa → ghi sổ (có số MISC/…) → đưa về nháp → huỷ → xoá; DELETE khi nháp phải bị chặn 400 “cancel it first”. Trường hợp hồi quy: bút toán có dòng payment (PCSH1/2026/00001) đưa về nháp → Ghi sổ lại phải đạt (sau restart BE bản no-op). Lưu thiếu sổ phải hiện dòng đỏ “Chưa chọn sổ nhật ký.” chứ không lặng. INV/2026/00001–00002 và BILL/2026/08/0001–0002 (đã trả tiền) bấm Đưa-về-nháp đưa về nháp được (INV/BILL gỡ đối soát thanh toán trước khi về nháp, chứng từ thanh toán giữ nguyên; ghi sổ lại không tự về Đã thanh toán, gắn lại bằng khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút Thêm, mọi payment cùng khách/tài khoản còn dư như widget Odoo, áp min khi Thêm) / nút Thanh toán ở chi tiết hoá đơn); bút toán tay đã đối soát (vd SLR, PCSH1) cũng đưa về nháp được; bút toán thanh toán đã đối soát ở nháp sửa được như bút toán tay thường, đổi tài khoản/số tiền/ngày của dòng đã đối soát rồi lưu sẽ gỡ đối soát với hoá đơn liên quan (đúng Odoo line.write), hoá đơn về chưa thanh toán/thanh toán một phần, rồi ghi sổ lại như bút toán mới; chỉ sửa diễn giải/đối tác/ngày đến hạn thì đối soát giữ nguyên (trang hiện dòng cảnh báo này khi bút toán nháp có dòng gắn payment/đã đối soát, dựa trên paymentId/reconciled BE trả ở DTO dòng). Bút toán closing STJ/2026/12/00001 hiển thị tổng 55.000.000 trên danh sách (trước đây 0 do amountTotal vật chất hoá ở BE; chi tiết luôn cộng đúng từ dòng). Danh sách: cột Trạng thái là wordmark 1 khối chữ nhật bo góc 3px cao 21px ôm sát text (không min-width, khối co theo nhãn, đệm ngang text 7px mỗi bên, khoảng cách text tới lề trên đã giảm tổng 2px và tới lề dưới giảm 1px so với mức cao 24px ban đầu) chỉ hiện đúng trạng thái hiện tại từng dòng bằng giá trị state API trả đã ép chữ thường (không map nhãn; kể cả khi API trả in hoa như PURCHASE/DONE), không còn chip viền dạng nút cũng không hiện cả ba đoạn. Danh sách không còn cột Thanh toán (bỏ 2026-12-16, không phải chứng từ nào cũng có trạng thái này; chỉ hoá đơn mới có, xem trên dải băng chi tiết). INV: mở INV/2026/00001 hiện khối INV (còn nợ 0, bảng thanh toán có PCSH1 với số đã đối soát = tổng hoá đơn, đơn liên quan theo số đơn bán), cần BE đã restart bản đồng bộ payment_state. Chuỗi kiểm chứng tay riêng cho INV (sau restart BE): mở PCSH1/2026/00001 → Đưa về nháp (INV/2026/00001 vẫn “Đã thanh toán”, đối soát giữ nguyên) → sửa số tiền một dòng rồi Lưu (dòng cảnh báo gỡ đối soát phải hiện trước khi lưu) → mở lại INV/2026/00001 phải tụt trạng thái + còn nợ tăng đúng phần gỡ → Ghi sổ lại PCSH1 về giá trị cũ → INV vẫn chưa về “Đã thanh toán” (ghi sổ không tự đối soát) → đối soát tay lại qua endpoint thanh toán của BE → INV về “Đã thanh toán”, bảng thanh toán liên quan có PCSH1 với số đã đối soát trọn tổng. Tab Chi tiết hoá đơn của INV/2026/00001 (sau restart BE): bảng dòng hàng hoá có Laptop (25 × 14.000.000) và Ram (47 × 4.800.000) với thuế tương ứng, khối tổng cộng khớp API (\"Số tiền trước thuế:\" 575.600.000 + \"Thuế GTGT:\" 86.888.000 = Tổng cộng 662.488.000; hoá đơn một tỷ lệ như INV/2026/00002 hiện \"Thuế GTGT 10%:\"). Tab không còn header hoá đơn/bảng Thuế/bảng Kỳ hạn thanh toán/dòng ghi chú chỉ đọc. Bút toán thường không có tab này. Đối xứng phía BILL (sau restart BE): mở BILL/2026/08/0001 hiện dải băng “ĐÃ THANH TOÁN”, khối hoá đơn “Còn phải trả 0 / Đã thanh toán 363.000.000”, bảng thanh toán liên quan có PBNK1/2026/00001 đã đối soát trọn tổng và dòng “Laptop Dell Precision 7540 (30 × 11.000.000, thuế 10%)” ở tab Chi tiết hoá đơn với tổng cộng khớp API (trước thuế 330.000.000 + Thuế GTGT 10% 33.000.000 = 363.000.000, còn phải trả 0); đơn mua liên quan P00001 bấm mở chi tiết Yêu cầu báo giá. Góc dưới-bên phải chi tiết hoá đơn có thêm dải băng chéo thanh toán xoay −45° cắt qua cạnh phải + cạnh dưới layout, nền đặc chữ trắng in hoa thường 0.85rem: INV/2026/00001 dải xanh lá “ĐÃ THANH TOÁN”, INV/2026/00002 dải cam “THANH TOÁN MỘT PHẦN” đọc trọn vẹn không bị khuất; chứng từ không phải entry không còn dòng mô tả giới hạn dưới header. Hai khoá sửa dòng hoá đơn (2026-12-26): BE InvoiceLineEditServiceTest 19/19 + InvoiceTaxEditServiceTest 13/13 + InvoiceExcessOrderServiceTest 8/8 + InvoiceReturnServiceTest 12/12 = 52/52 xanh; FE ESLint sạch ButToanDetail.tsx, tsc 0 lỗi ở file đã sửa, cần restart JVM BE chính 8080 (ô thuế dòng đã lưu disabled, nút Thêm dòng disabled khi hoá đơn đã có dòng đã lưu; gọi thẳng API đổi thuế/thêm dòng bị 400 đúng thông điệp khoá)."
  },
  "F-05": {
    "screens": [
      "/accounting/configuration/chart-of-accounts",
      "/accounting/configuration/chart-of-accounts/[id]",
      "/accounting/configuration/chart-of-accounts/create"
    ],
    "wireframe": "Giao diện: sườn chung; cột STT/Mã/Tên/Loại/Đối soát/Trạng thái; form một khối (không tab):\nMã + Tên bắt buộc, Loại (select đủ 20 loại Odoo 20 + legacy), Đối soát, Đang sử dụng, Hoãn (deferred).",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (trang danh mục)\n    participant BE as BE /api/config/{model}\n    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)\n    BE-->>FE: {items,total}\n    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown\n    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)\n    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/accounts",
        "params": "q=&active=&limit=20&offset=",
        "response": "Envelope {success,data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/accounts/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/accounts[/{id}]",
        "params": "DTO tài khoản (mã, tên, loại, đối soát, đang dùng, hoãn); FE echo company_id/is_deferred khi lưu",
        "response": "Tạo → chuyển chi tiết; lỗi BE (như trùng mã) hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/accounts/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm (active=false); invalidate cache + tải lại"
      }
    ],
    "files": [
      "src/views/demo/taikhoan/TaiKhoanList.tsx",
      "TaiKhoanDetail.tsx",
      "accountTypes.ts",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng: tạo tài khoản tạm (mã ZZZ không dùng thật) → sửa → archive."
  },
  "F-06": {
    "screens": [
      "/accounting/configuration/currencies",
      "/accounting/configuration/currencies/[id]",
      "/accounting/configuration/currencies/create"
    ],
    "wireframe": "Giao diện: sườn chung; cột STT/Mã ISO/Ký hiệu/Tên đầy đủ/Làm tròn/Số thập phân/Trạng thái;\nform một khối: Mã ISO (≤3 ký tự, bắt buộc, trùng → BE lỗi), Ký hiệu (bắt buộc), Tên đầy đủ,\nLàm tròn (>0; trống = 0.01), đơn vị/cents, mã ISO số, vị trí ký hiệu; Số thập phân chỉ đọc.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (trang danh mục)\n    participant BE as BE /api/config/{model}\n    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)\n    BE-->>FE: {items,total}\n    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown\n    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)\n    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/currencies",
        "params": "q=&active=&limit=20&offset=",
        "response": "Envelope {success,data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/currencies/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/currencies[/{id}]",
        "params": "DTO tiền tệ (mã ISO, ký hiệu, tên, làm tròn…); FE không gửi decimalPlaces (BE tự tính từ rounding, gửi lệch trị sẽ bị từ chối)",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/currencies/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      }
    ],
    "files": [
      "src/views/demo/tiente/TienTeList.tsx",
      "TienTeDetail.tsx",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng: tạo tiền tệ tạm ZZZ → sửa rounding 0.05 → BE tính lại decimal_places=2 → archive."
  },
  "F-07": {
    "screens": [
      "/accounting/configuration/journals",
      "/accounting/configuration/journals/[id]",
      "/accounting/configuration/journals/create"
    ],
    "wireframe": "Giao diện: sườn chung; cột STT/Mã/Tên/Loại/Tài khoản mặc định/Trạng thái; form: Tên + Mã\nbắt buộc (mã không trùng), Loại (sale/purchase/cash/bank/credit/general), Tài khoản mặc định\n(select từ danh mục tài khoản, có bổ sung tài khoản mặc định đã lưu trữ nếu thiếu trong options),\ndãy số hoàn tiền/thanh toán, Đang sử dụng.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (trang danh mục)\n    participant BE as BE /api/config/{model}\n    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)\n    BE-->>FE: {items,total}\n    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown\n    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)\n    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/journals",
        "params": "q=&active=&limit=20&offset=",
        "response": "Envelope {success,data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/journals/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/journals[/{id}]",
        "params": "DTO sổ nhật ký (tên, mã, loại sale/purchase/cash/bank/credit/general, tài khoản mặc định…); FE echo company_id và invoice_reference_* khi lưu",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/journals/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/accounts",
        "params": "limit=500",
        "response": "Ô chọn Tài khoản mặc định (có bổ sung tài khoản mặc định đã lưu trữ nếu thiếu trong options)"
      }
    ],
    "files": [
      "src/views/demo/sonhatky/SoNhatKyList.tsx",
      "SoNhatKyDetail.tsx",
      "journalTypes.ts",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng: tạo sổ tạm ZZT đủ vòng tạo/sửa/archive."
  },
  "F-08": {
    "screens": [
      "/accounting/configuration/taxes",
      "/accounting/configuration/taxes/[id]",
      "/accounting/configuration/taxes/create"
    ],
    "wireframe": "Giao diện: sườn chung; cột STT/Tên/Mô tả/Loại/Giá trị (% với percent/division, group để\ntrống)/Áp dụng/Nhóm thuế/Trạng thái; form: Tên bắt buộc, Loại (percent/fixed/division/group),\nGiá trị, Áp dụng cho (sale/purchase/none), Nhóm thuế + Quốc gia (select từ endpoint mới),\nTài khoản thuế + Tài khoản chuyển tiếp cơ sở tiền mặt (select từ danh mục tài khoản), Số thứ tự,\nGiá đã gồm thuế, Thời điểm phát sinh, Đang sử dụng.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (trang danh mục)\n    participant BE as BE /api/config/{model}\n    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)\n    BE-->>FE: {items,total}\n    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown\n    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)\n    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/taxes",
        "params": "q=&active=&limit=20&offset=",
        "response": "Envelope {success,data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/taxes/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/taxes[/{id}]",
        "params": "DTO thuế (tên, loại percent/fixed/division/group, giá trị, áp dụng sale/purchase/none, nhóm thuế, quốc gia, tài khoản thuế…); chỉ gửi taxAccountId thì BE mới thay repartition lines",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/taxes/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/tax-groups, /countries, /accounts",
        "params": "limit=500 lặp trang",
        "response": "Các ô chọn Nhóm thuế / Quốc gia / Tài khoản thuế của form"
      }
    ],
    "files": [
      "src/views/demo/thue/ThueList.tsx",
      "ThueDetail.tsx",
      "taxTypes.ts",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng: tạo thuế tạm đủ vòng tạo/sửa/archive; dữ liệu thật ~31 thuế đang dùng."
  },
  "F-09": {
    "screens": [
      "/warehouse/product-categories",
      "/warehouse/product-categories/[id]",
      "/warehouse/product-categories/create"
    ],
    "wireframe": "Giao diện: sườn danh sách bỏ công tắc lưu trữ; chi tiết 2 tab\n(Thông tin chung: Tên ô rộng sm=6 md=8 + Danh mục cha; Kế toán: 6 ô tài khoản doanh thu/\nchi phí/định giá tồn kho/sổ nhật ký kho/phương pháp giá vốn/định giá, đều sm=6 md=4), hàng tab\ndùng bundle chuẩn.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (trang danh mục)\n    participant BE as BE /api/config/{model}\n    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)\n    BE-->>FE: {items,total}\n    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown\n    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)\n    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/product-categories",
        "params": "q=&limit=20&offset=",
        "response": "Envelope {success,data:{items,total,model}}; STT theo offset (không có lọc active vì bảng không có cột active)"
      },
      {
        "method": "GET",
        "path": "/api/config/product-categories/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form hai tab"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/product-categories[/{id}]",
        "params": "DTO danh mục (tên, danh mục cha và các tài khoản/sổ mặc định ở tab Kế toán); field ngoài form được echo nguyên từ bản ghi gốc",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "GET",
        "path": "/api/config/accounts, /journals",
        "params": "limit=500 lặp trang",
        "response": "Các ô chọn tài khoản/sổ nhật ký kho ở tab Kế toán"
      }
    ],
    "files": [
      "src/views/demo/danhmuc/DanhMucList.tsx",
      "DanhMucDetail.tsx",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng: đọc kỹ SQL insert/update của BE (không test ghi thật vì không có đường xoá/lưu trữ để dọn bản tạm)."
  },
  "F-10": {
    "screens": [
      "/warehouse/products",
      "/warehouse/products/[id]",
      "/warehouse/products/create"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại][Tạo][tìm][Đã lưu trữ]; bảng STT/Tên/Mã/Loại/Danh mục/Giá bán/Giá vốn/Trạng thái\nChi tiết 3 tab (bundle chuẩn):\n  Thông tin chung: Tên (md=8/lg=6/xl=4.8)+Mã vạch | Mã nội bộ/Loại/Danh mục | Đơn vị/Giá bán/Thuế bán |\n                    Giá vốn/Thuế mua/cụm công tắc bán-mua | chuỗi thuế hiện tại | Số lượng hiện có (chỉ đọc, chế độ sửa)\n  Tồn kho: Theo dõi tồn kho + Định giá theo lô | 4 ô số lượng chỉ đọc (hiện có/dự kiến/sắp nhập/sắp xuất)\n  Kế toán: Tài khoản doanh thu/chi phí\nĐầu: [← 32px] Tên sản phẩm (chỉ tên, không tiền tố) [chip trạng thái] .... [💾 36px]",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (trang danh mục)\n    participant BE as BE /api/config/{model}\n    FE->>BE: GET ?q=&active=&limit=20&offset=... (+ prefetch trang kề)\n    BE-->>FE: {items,total}\n    FE->>BE: GET /{model}/{id} (mở chi tiết) + GET các model cho dropdown\n    FE->>BE: POST/PUT /{model} (lưu, echo field không sửa)\n    FE->>BE: POST /{model}/{id}/archive (xoá, sau dialog xác nhận)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/products",
        "params": "q=&active=&limit=20&offset=",
        "response": "Envelope {success,data:{items,total,model}}; kèm lớp phủ template + tồn kho tính lại từ stock_quant/stock_move"
      },
      {
        "method": "GET",
        "path": "/api/config/products/{id}",
        "params": "—",
        "response": "Bản ghi chi tiết để nạp form ba tab"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/products[/{id}]",
        "params": "DTO sản phẩm; customerTaxIds/supplierTaxIds chỉ gửi khi đã đọc được thuế hiện tại (taxesLoaded)",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "GET",
        "path": "/api/config/products/{id}/taxes",
        "params": "—",
        "response": "{customerTaxIds, supplierTaxIds} theo template; FE retry mỗi 5 giây tới khi đọc được"
      },
      {
        "method": "POST",
        "path": "/api/config/products/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm cả variant lẫn template; invalidate cache + tải lại (đường xoá FE đang dùng)"
      },
      {
        "method": "GET",
        "path": "/api/config/{product-categories,uoms,accounts}",
        "params": "limit=500 lặp trang",
        "response": "Select danh mục/đơn vị/tài khoản của form"
      }
    ],
    "files": [
      "src/views/demo/sanpham/SanPhamList.tsx",
      "SanPhamDetail.tsx",
      "productTypes.ts",
      "productHistory.ts",
      "ProductHistoryPanel.tsx",
      "useServerPagination",
      "useServerPageCache",
      "ServerPagination",
      "OdooTabs",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng: vòng đời bản tạm tạo→đọc→sửa→archive; thuế Laptop/RAM trả [30]/[5] sau restart BE; tồn kho kỳ vọng Laptop 5 / RAM 0 theo stock_quant nội bộ (cần restart BE bản lớp phủ)."
  },
  "F-11": {
    "screens": [
      "/accounting/reports/balance-sheet"
    ],
    "wireframe": "Giao diện. Hàng tiêu đề 3 vùng (tiêu đề trái, điều khiển giữa: ngày tính, ẩn dòng 0,\nso sánh kỳ trước…, nút In phải); bảng cây tài khoản 0.85rem Odoo (tăng một bậc từ mức 0.8rem gốc của txu1\ntheo yêu cầu người dùng 2026-12-16, áp cả dạng bảng lẫn tờ Print), màu chữ đậm nhất, hover chuẩn;\ndòng cấp 0 đậm + nền nhạt (có hàng cách 22px khi không phải dòng đầu); dạng Print: tờ preview rộng\n230mm (giảm từ 250mm theo yêu cầu 2026-12-16), lề trong trên/dưới 40px trái/phải 35px, nét chấm mờ giữa\ncác dòng, @media print ép về\n100% bề ngang A4 khi in thật.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (BaoCaoCanDoi)\n    participant BE as BE\n    FE->>BE: GET /acc/report/resolve?name=&rootReportId=\n    FE->>BE: GET/POST /acc/report?reportId=&asOfDate=\n    BE-->>FE: mảng cây trần (không envelope)\n    FE->>FE: render cây + (tuỳ chọn) tải kỳ trước để so sánh theo id dòng\n    FE->>BE: GET /acc/reports/drill-down?reportId=&accountCodePrefix=&dateFrom=&dateTo="
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/report/resolve",
        "params": "name= &rootReportId= (resolve động, không hardcode id)",
        "response": "reportId của bản quốc tế theo handler account.balance.sheet.report.handler, hoặc bản VN theo tên kèm rootReportId vừa resolve"
      },
      {
        "method": "GET · POST",
        "path": "/acc/report",
        "params": "reportId=&asOfDate=",
        "response": "Mảng cây trần (không envelope; alias /acc/balance-sheet); FE render cây + tuỳ chọn ghép kỳ trước theo id dòng"
      },
      {
        "method": "GET",
        "path": "/acc/reports/drill-down",
        "params": "reportId=&accountCodePrefix=&dateFrom=&dateTo=",
        "response": "Chi tiết bút toán của dòng tài khoản (chỉ với mã số ≥3 ký tự)"
      }
    ],
    "files": [
      "src/views/demo/baocaocandoi/BaoCaoCanDoi.tsx",
      "globals.css"
    ],
    "quickCheck": "Kiểm chứng: đối chiếu tổng từng dòng với API; mở rộng/thu gọn + drill-down đúng tập bút toán."
  },
  "F-12": {
    "screens": [
      "/accounting/reports/trial-balance"
    ],
    "wireframe": "Giao diện. Sườn báo cáo chung; cỡ chữ ô bảng (gồm cả Typography mã/tên tài khoản bọc trong ô và tờ\nPrint) 0.85rem system-sans (tăng một bậc từ chuẩn báo cáo 0.8rem theo yêu cầu 2026-12-16, cùng đợt bốn báo\ncáo); chip cân bằng (tổng Nợ = tổng Có) tính từ số liệu API;\nmột cột số dư cuối kỳ có dấu duy nhất; hai cột SDĐK tự co còn 4% khi toàn bộ = 0.",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (BangCanDoiThu)\n    participant BE as BE\n    FE->>BE: GET /acc/trial-balance?dateFrom=&dateTo=\n    BE-->>FE: mảng trần các dòng phẳng theo tài khoản\n    FE->>FE: nhóm theo tiền tố mã tài khoản thành cây mở/thu gọn\n    FE->>FE: hiện chip cân bằng khi tổng Nợ = tổng Có (tính từ số liệu API)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/trial-balance",
        "params": "dateFrom=&dateTo=",
        "response": "Mảng trần các dòng phẳng; FE tự nhóm theo tiền tố mã tài khoản thành cây mở/thu gọn và kiểm tra cân bằng Nợ = Có"
      }
    ],
    "files": [
      "src/views/demo/bangcandoithu/BangCanDoiThu.tsx"
    ],
    "quickCheck": "Kiểm chứng: chip cân bằng xanh khi Nợ=Có; đối chiếu tổng nhóm với API."
  },
  "F-13": {
    "screens": [
      "/accounting/reports/general-ledger"
    ],
    "wireframe": "Giao diện. Sườn báo cáo chung (tờ Print rộng 310mm); cỡ chữ ô bảng (gồm cả Typography mã/tên tài\nkhoản trong ô) và tờ Print 0.85rem system-sans (tăng một bậc từ chuẩn báo cáo 0.8rem theo yêu cầu\n2026-12-16, cùng đợt bốn báo cáo); hàng cha thu gọn hiện tổng, mở ra để\ntrống; dòng con thụt 72px; dòng “Tổng sổ cái chung” ở chân bảng (không có dòng tổng theo tài khoản).",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (SoCai)\n    participant BE as BE\n    FE->>BE: GET /acc/general-ledger?dateFrom=&dateTo=\n    BE-->>FE: mảng trần đã nhóm theo tài khoản (chỉ bút toán đã ghi sổ)\n    FE->>FE: mở/thu gọn từng tài khoản, tách số dư chạy thành cột Nợ/Có theo dấu"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/general-ledger",
        "params": "dateFrom=&dateTo=",
        "response": "Mảng trần theo tài khoản (chỉ bút toán đã ghi sổ); FE mở/thu gọn và tách số dư chạy thành cột Nợ/Có theo dấu"
      }
    ],
    "files": [
      "src/views/demo/socai/SoCai.tsx"
    ],
    "quickCheck": "Kiểm chứng: tổng chân bảng khớp API; số dư chạy đúng từng dòng con."
  },
  "F-14": {
    "screens": [
      "/accounting/reports/income-statement"
    ],
    "wireframe": "Giao diện/thao tác: dùng chung toàn bộ sườn (khung, Print A4, mở/thu gọn, hover, cỡ chữ ô\nbảng/tờ Print 0.85rem).",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (KetQuaKinhDoanh)\n    participant BE as BE\n    FE->>BE: GET /acc/report/resolve?name=&rootReportId=\n    FE->>BE: GET/POST /acc/report?reportId=&asOfDate=\n    BE-->>FE: mảng cây trần (không envelope)\n    FE->>FE: render cây + (tuỳ chọn) tải kỳ trước để so sánh theo id dòng\n    FE->>BE: GET /acc/reports/drill-down?reportId=&accountCodePrefix=&dateFrom=&dateTo="
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/report/resolve",
        "params": "name=Báo cáo kết quả hoạt động kinh doanh (tên duy nhất, resolve động)",
        "response": "reportId của báo cáo B02"
      },
      {
        "method": "GET · POST",
        "path": "/acc/report",
        "params": "reportId=&asOfDate=",
        "response": "Mảng cây trần cây B02 (như Bảng cân đối kế toán); FE render cây + drill-down cho mã số ≥3 ký tự"
      },
      {
        "method": "GET",
        "path": "/acc/reports/drill-down",
        "params": "reportId=&accountCodePrefix=&dateFrom=&dateTo=",
        "response": "Chi tiết bút toán của dòng tài khoản đủ điều kiện drill"
      }
    ],
    "files": [
      "src/views/demo/ketquakinhdoanh/KetQuaKinhDoanh.tsx",
      "BaoCaoCanDoi.tsx"
    ],
    "quickCheck": "Kiểm chứng: đối chiếu số học từng chỉ tiêu với API như Bảng cân đối kế toán."
  },
  "F-16": {
    "screens": [
      "/accounting/reconcile"
    ],
    "wireframe": "Header: Đối soát\nToolbar: [Tải lại 32px] [ô tìm kiếm....] [Đối soát]\nDòng trạng thái chọn cặp: hướng dẫn / lý do không hợp lệ / số đối soát dự kiến\nBảng (vùng cuộn dọc): ☐ | Ngày | Chứng từ | Đối tác | Tài khoản | Nợ | Có | Còn nợ | Đáo hạn\nDialog xác nhận đối soát (số tiền + hai chứng từ)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (DoiSoat)\n    participant BE as BE ReconciliationService\n    FE->>BE: GET /api/payments/reconcile/open-items?q=&limit=200&offset=0\n    BE-->>FE: PageResponse items (dòng còn mở + residual suy từ partial)\n    U->>FE: tích 2 dòng đối ứng → Đối soát → xác nhận\n    FE->>BE: POST /api/payments/reconcile/lines {debitLineId, creditLineId}\n    BE->>BE: validate + tạo partial = min(residual) (+ full nếu đóng kín) + đồng bộ trạng thái 2 chứng từ\n    BE-->>FE: 200 → tải lại danh sách"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/payments/reconcile/open-items",
        "params": "accountId, partnerId, q, payslipId (tuỳ chọn, chế độ ứng viên cho một phiếu lương: dòng phải trả 334* của SLR + dòng Nợ của payment cũ khớp nhất đủ điều kiện, ưu tiên khớp đúng còn phải trả), offset, limit≤200",
        "response": "Envelope {data: PageResponse}; items là dòng còn mở kèm residual suy từ partial"
      },
      {
        "method": "POST",
        "path": "/api/payments/reconcile/lines",
        "params": "{debitLineId, creditLineId}",
        "response": "Tạo đối soát tay; lỗi BE (khác tài khoản/đối tác, cùng chứng từ, hết còn nợ…) hiện nguyên thông điệp"
      }
    ],
    "files": [
      "DoiSoat.tsx",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "accounting/reconcile/page.tsx"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart BE: mở INV/2026/00002 (còn mở 2.640.000) và PBNK1/2026/00003 (còn mở 26.400.001) cùng hiện trong bảng → tích đúng hai dòng đó → preview hiện 2.640.000 → Đối soát → xác nhận → INV/2026/00002 về “Đã thanh toán”, dòng PBNK1 còn mở 23.760.001. Chọn hai dòng khác đối tác phải bị chặn kèm lý do; tích 1 dòng nút Đối soát vẫn khoá."
  },
  "F-17": {
    "screens": [
      "/purchases/requests-for-quotation",
      "/purchases/requests-for-quotation/[id]",
      "/purchases/requests-for-quotation/create"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Trạng thái▾][từ ngày–đến ngày]\n           bảng: STT | Số chứng từ | Ngày đặt hàng | Nhà cung cấp | Tổng tiền | Trạng thái (wordmark 1 khối) | thao tác (xoá chỉ dòng đã hủy)\nChi tiết:  [← 32px] Số RFQ .......... cột phải canh phải: wordmark 5 đoạn trên (RFQ→Đã gửi→Cần phê duyệt→Đã xác nhận→Đã hủy), hàng nút hành động dưới\n           tabs: Sản phẩm | Thông tin khác\n           - Sản phẩm: lưới header (Nhà cung cấp*, Ngày đặt hàng, Tiền tệ chỉ đọc) + bảng dòng sửa tại chỗ\n             (Sản phẩm | Ngày giao dự kiến | Số lượng | Đơn vị | Đã nhận | Đã lập hoá đơn | Đơn giá | Thuế | Thành tiền | xoá dòng)\n             + nút Thêm dòng + khối tổng cộng góc phải (Trước thuế/Thuế/Tổng cộng)\n           - Thông tin khác: Ngày phê duyệt | Trạng thái hoá đơn | Trạng thái nhận hàng (chỉ đọc)\n           - Chứng từ liên quan (chỉ khi xem đơn đã lưu): bảng Hoá đơn mua hàng (bấm dòng mở trang Bút toán)\n             + bảng Phiếu nhập kho (bấm dòng mở chi tiết phiếu kho đúng loại, B.18/B.19)\n           - Dòng lỗi/lưu + thông báo thành công ngay dưới header\n           - Dialog xác nhận Hủy/Xóa",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (YeuCauBaoGiaDetail)\n    participant BE as BE PurchaseOrderService\n    FE->>BE: POST /acc/purchase-orders/create {partnerId,dateOrder,lines[]}\n    BE-->>FE: 200 DTO kèm lines[] (tổng đã tính thuế)\n    FE->>BE: PUT /acc/purchase-orders/{id} (chỉ draft/sent)\n    FE->>BE: POST /acc/purchase-orders/{id}/send|confirm|request-approval|approve\n    BE-->>FE: 200 → FE tải lại chi tiết (wordmark chuyển đoạn)\n    FE->>BE: POST /acc/purchase-orders/{id}/create-bill\n    BE-->>FE: 200 vendor bill → FE mở trang Bút toán của bill vừa tạo"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/purchase-orders/search",
        "params": "q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset",
        "response": "Envelope {data:PageResponse{items,totalCount}} cho sườn phân trang server (cache trang/prefetch/STT)"
      },
      {
        "method": "GET",
        "path": "/acc/purchase-orders/{id}",
        "params": "—",
        "response": "DTO header đầy đủ + lines[] nạp form + vendorBills[]/receipts[] cho tab Chứng từ liên quan"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/create",
        "params": "{partnerId,dateOrder,lines:[{productId,quantity,priceUnit?,taxIds,datePlanned?,analyticDistribution?}]}",
        "response": "Tạo RFQ nháp → chuyển sang /[id]"
      },
      {
        "method": "PUT",
        "path": "/acc/purchase-orders/{id}",
        "params": "Như create",
        "response": "Sửa nháp/đã gửi; BE tính lại thuế/tổng"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/send",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/confirm",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/request-approval",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/approve",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/cancel",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/draft",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/purchase-orders/{id}/create-bill",
        "params": "{} (tùy chọn request bill)",
        "response": "Trả bill → mở /accounting/entries/{billId}"
      },
      {
        "method": "DELETE",
        "path": "/acc/purchase-orders/{id}",
        "params": "—",
        "response": "Chỉ đã hủy; xoá xong mất cache + tải lại trang hiện tại"
      },
      {
        "method": "GET",
        "path": "/api/config/{partners,products,taxes}",
        "params": "limit=500",
        "response": "Dropdown nhà cung cấp/sản phẩm/thuế (thuế lọc mua hàng)"
      }
    ],
    "files": [
      "YeuCauBaoGiaList.tsx",
      "YeuCauBaoGiaDetail.tsx",
      "PurchaseOrderStatusBar",
      "demo/yeucaubaogia/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart BE: danh sách hiện đủ đơn thật (số P…, nhà cung cấp, wordmark đúng trạng thái); tạo RFQ tạm (1 dòng sản phẩm, số lượng/giá/thuế mua) → Lưu thấy tổng khớp API → Gửi RFQ → Xác nhận (đơn chuyển Đã xác nhận, wordmark đoạn 4) → Đặt lại không hiện ở trạng thái này → Hủy (dialog) → Đặt lại nháp → sửa số lượng → Lưu (tổng tính lại) → Hủy → Xóa hẳn → danh sách mất dòng. Sửa đơn đã xác nhận phải bị chặn (nút Lưu ẩn + BE 400 nếu gọi thẳng)."
  },
  "F-18": {
    "screens": [
      "/sales/quotations",
      "/sales/quotations/[id]",
      "/sales/quotations/create"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Trạng thái▾][từ ngày–đến ngày]\n           bảng: STT | Số báo giá | Ngày đặt hàng | Khách hàng | Hiệu lực đến | Tổng tiền | Trạng thái (wordmark 1 khối) | thao tác (xoá chỉ dòng nháp/đã hủy)\nChi tiết:  [← 32px] Số báo giá .......... cột phải canh phải: wordmark 4 đoạn trên (Báo giá→Đã gửi→Đơn bán hàng→Đã hủy), hàng nút hành động dưới\n           tabs: Chi tiết đơn hàng | Thông tin khác\n           - Chi tiết đơn hàng: lưới header (Khách hàng*, Ngày đặt hàng, Hiệu lực đến, ẩn khi đã thành đơn bán, Tiền tệ chỉ đọc)\n             + bảng dòng (Sản phẩm | Mô tả | Số lượng | Đơn vị | Đã giao | Đã lập hoá đơn | Đơn giá | Thuế | Thành tiền | xoá dòng;\n             dòng section/note hiện 1 hàng chữ, dòng tùy chọn gắn chip \"Tùy chọn\" không sửa)\n             + nút Thêm dòng + khối tổng cộng góc phải (Số tiền trước thuế:/Thuế GTGT:/Tổng cộng)\n           - Thông tin khác: công tắc Yêu cầu thanh toán/Yêu cầu chữ ký, Ghi chú (nhiều dòng),\n             Trạng thái hoá đơn/Trạng thái giao hàng (chỉ đọc)\n           - Chứng từ liên quan (chỉ khi xem báo giá đã lưu): bảng Hoá đơn bán hàng (bấm dòng mở trang Bút toán)\n             + bảng Phiếu giao hàng (bấm dòng mở chi tiết phiếu kho đúng loại, B.18/B.19)\n           - Dòng lỗi/lưu + thông báo thành công ngay dưới header; dialog xác nhận Hủy/Xóa",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (BaoGiaDetail)\n    participant BE as BE SaleOrderService\n    FE->>BE: POST /acc/sale-orders/create {partnerId,orderDate,validityDate,lines[]}\n    BE-->>FE: 200 DTO kèm lines[] (tổng đã tính thuế)\n    FE->>BE: PUT /acc/sale-orders/{id} (chỉ draft/sent)\n    FE->>BE: POST /acc/sale-orders/{id}/send|confirm\n    BE-->>FE: 200 → FE tải lại chi tiết (wordmark chuyển đoạn)\n    FE->>BE: POST /acc/sale-orders/{id}/create-invoice\n    BE-->>FE: 200 invoice → FE mở trang Bút toán của hoá đơn vừa tạo"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/sale-orders/search",
        "params": "q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset",
        "response": "Envelope {data:PageResponse{items,totalCount}} cho sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/acc/sale-orders/{id}",
        "params": "—",
        "response": "DTO header đầy đủ + lines[] nạp form + customerInvoices[]/deliveries[] cho tab Chứng từ liên quan"
      },
      {
        "method": "POST",
        "path": "/acc/sale-orders/create",
        "params": "{partnerId,orderDate,validityDate,note,requirePayment,requireSignature,...,lines:[{productId,name?,quantity,priceUnit?,taxIds,displayType?,optional?,sequence?}]}",
        "response": "Tạo báo giá nháp → chuyển sang /[id]"
      },
      {
        "method": "PUT",
        "path": "/acc/sale-orders/{id}",
        "params": "Như create (không áp template)",
        "response": "Sửa nháp/đã gửi; BE tính lại thuế/tổng"
      },
      {
        "method": "POST",
        "path": "/acc/sale-orders/{id}/send",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/sale-orders/{id}/confirm",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/sale-orders/{id}/cancel",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/sale-orders/{id}/draft",
        "params": "Không body",
        "response": "Chuyển trạng thái; lỗi BE hiện ở dòng lỗi dưới header"
      },
      {
        "method": "POST",
        "path": "/acc/sale-orders/{id}/create-invoice",
        "params": "{} (tùy chọn request hoá đơn)",
        "response": "Trả invoice → mở /accounting/entries/{invoiceId}"
      },
      {
        "method": "DELETE",
        "path": "/acc/sale-orders/{id}",
        "params": "—",
        "response": "Chỉ nháp/đã hủy; xoá xong mất cache + tải lại trang hiện tại"
      },
      {
        "method": "GET",
        "path": "/api/config/{partners,products,taxes}",
        "params": "limit=500",
        "response": "Dropdown khách hàng/sản phẩm/thuế (thuế lọc bán hàng)"
      }
    ],
    "files": [
      "BaoGiaList.tsx",
      "BaoGiaDetail.tsx",
      "SaleOrderStatusBar",
      "demo/baogia/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart BE: danh sách hiện đủ đơn thật (số S…, khách hàng, wordmark đúng trạng thái); tạo báo giá tạm (1 dòng sản phẩm + thuế bán) → Lưu thấy tổng khớp API → Gửi → Xác nhận (wordmark đoạn Đơn bán hàng) → Tạo hoá đơn mở ra trang Bút toán thấy hoá đơn nháp đúng tổng → về lại báo giá: Hủy → Đặt lại báo giá → sửa số lượng → Lưu (tổng tính lại) → Hủy → Xóa hẳn → danh sách mất dòng."
  },
  "F-19": {
    "screens": [
      "/warehouse/receipts",
      "/warehouse/receipts/[id]"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại] [tìm theo số phiếu/nhà cung cấp] [Trạng thái▾][từ ngày dự kiến–đến ngày]\n           bảng: STT | Số phiếu | Nhà cung cấp | Ngày dự kiến | Ngày hoàn thành | Đơn mua (bấm mở chi tiết đơn) | Trạng thái (wordmark 1 khối)\nChi tiết:  [← 32px] Số phiếu .......... cột phải canh phải: wordmark 5 đoạn trên (Nháp→Chờ xử lý→Sẵn sàng→Hoàn thành→Đã hủy), hàng nút hành động dưới\n           tabs: Chứng từ | Thông tin khác\n           - Chứng từ: lưới header (Nhà cung cấp, Đơn mua + nút mở chi tiết đơn, Kho nguồn, Kho đích,\n             Ngày dự kiến, Ngày hoàn thành, Phiếu gốc khi là return/backorder) + bảng dòng\n             (Sản phẩm [chip Lot/Serial nếu theo dõi] | Mô tả | Số lượng yêu cầu | Đã thực hiện (sửa khi phiếu mở)\n             | Đơn vị | Lot/Serial (nhập khi theo dõi) | Trạng thái dòng) + gợi ý backorder dưới bảng\n           - Thông tin khác: Loại phiếu/Trạng thái/đặc tính phiếu (thường/backorder/trả hàng)/ngày (chỉ đọc) + ghi chú nghiệp vụ\n           - Dòng lỗi đỏ + thông báo thành công ngay dưới header; dialog Xác nhận phiếu (gồm công tắc tạo backorder\n             khi có dòng làm một phần) / Hủy phiếu / Trả hàng (bảng số lượng trả từng dòng + công tắc xác nhận luôn)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (PhieuKhoDetail/nguồn nhập)\n    participant BE as BE StockPickingService\n    FE->>BE: GET /acc/stock-pickings/search?pickingType=incoming&limit=20&offset\n    BE-->>FE: 200 PageResponse (header, moves=null)\n    FE->>BE: GET /acc/stock-pickings/{id}\n    BE-->>FE: 200 DTO đầy đủ + moves[]\n    FE->>BE: POST /acc/stock-pickings/{id}/validate {createBackorder, lines[{moveId,quantity,lotLines[]}]}\n    BE-->>FE: 200 {state:DONE, backorderCreated?, backorderName?} → tải lại chi tiết\n    FE->>BE: POST /acc/stock-pickings/{id}/cancel | /return {validate, lines[{moveId,quantity}]}\n    BE-->>FE: 200 DTO (đã hủy / phiếu trả mới → mở thẳng phiếu trả)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/stock-pickings/search",
        "params": "pickingType=incoming,q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset",
        "response": "Envelope {data:PageResponse{items,totalCount}} cho sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/acc/stock-pickings/{id}",
        "params": "—",
        "response": "DTO header + moves[] (+ tracking) nạp bảng dòng; moves thiếu = BE cũ → gợi ý restart"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/validate",
        "params": "{createBackorder, lines:[{moveId,quantity,lotLines:[{lotName,quantity}]}]}",
        "response": "{pickingName,state,backorderCreated,backorderName} → tải lại chi tiết"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/cancel",
        "params": "Không body",
        "response": "DTO đã hủy → tải lại chi tiết"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/return",
        "params": "{validate, lines:[{moveId,quantity}]}",
        "response": "DTO phiếu trả mới → mở /warehouse/deliveries/{id}"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/manual",
        "params": "{pickingType:\"incoming\", partnerId? (tuỳ chọn), scheduledDate?, lines:[{productId,quantity,description?}]}, từ 2026-12-26, tạo phiếu nhập THỦ CÔNG ngoài đơn từ nút dấu cộng ở danh sách Phiếu nhập kho; type internal bị BE từ chối (dùng internal-transfers)",
        "response": "DTO phiếu nhập nháp vừa tạo (không gắn dòng đơn) → mở thẳng /warehouse/receipts/{id}"
      }
    ],
    "files": [
      "src/views/demo/phieukho/PhieuKhoList.tsx",
      "PhieuKhoDetail.tsx",
      "PickingStatusBar",
      "pickingTypes.ts",
      "demo/receipts/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart BE: danh sách hiện phiếu nhập thật (WH/IN/…, nhà cung cấp, đơn mua bấm được); mở phiếu nháp/chờ (tạo từ một đơn mua xác nhận mới) → sửa một dòng xuống một phần → Xác nhận với backorder → phiếu gốc Hoàn thành, đơn mua hiện đã nhận một phần, có phiếu backorder; mở phiếu đã hoàn thành → Trả hàng một phần → mở phiếu giao trả; hủy một phiếu backorder nháp → trạng thái Đã hủy."
  },
  "F-20": {
    "screens": [
      "/warehouse/deliveries",
      "/warehouse/deliveries/[id]"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại] [tìm theo số phiếu/khách hàng] [Trạng thái▾][từ ngày dự kiến–đến ngày]\nbảng: STT | Số phiếu | Khách hàng | Ngày dự kiến | Ngày hoàn thành | Đơn bán (bấm mở chi tiết đơn) | Trạng thái (wordmark 1 khối)\nChi tiết: [← 32px] Số phiếu .......... cột phải canh phải: wordmark 5 đoạn trên (Nháp→Chờ xử lý→Sẵn sàng→Hoàn thành→Đã hủy), hàng nút hành động dưới\ntabs: Chứng từ | Thông tin khác\n- Chứng từ: lưới header (Khách hàng, Đơn bán + nút mở chi tiết đơn, Kho nguồn, Kho đích, Ngày dự kiến, Ngày hoàn thành, Phiếu gốc khi là return/backorder) + bảng dòng (Sản phẩm [chip Lot/Serial nếu theo dõi] | Mô tả | Số lượng yêu cầu | Giữ chỗ (chỉ phiếu giao; mặc định Đã thực hiện theo số đã giữ) | Đã thực hiện (sửa khi phiếu mở) | Đơn vị | Lot/Serial (nhập khi theo dõi) | Trạng thái dòng) + gợi ý backorder dưới bảng\n- Thông tin khác: Loại phiếu/Trạng thái/đặc tính phiếu (thường/backorder/trả hàng)/ngày (chỉ đọc) + ghi chú nghiệp vụ\n- Dòng lỗi đỏ + thông báo thành công ngay dưới header; nút Kiểm tra giữ chỗ (giữ thêm từ tồn tự do hiện có) + cảnh báo Không có hàng khi giữ thiếu; dialog Xác nhận phiếu (gồm công tắc tạo backorder khi có dòng làm một phần) / Hủy phiếu / Trả hàng (bảng số lượng trả từng dòng + công tắc xác nhận luôn)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (PhieuKhoDetail/nguồn nhập)\n    participant BE as BE StockPickingService\n    FE->>BE: GET /acc/stock-pickings/search?pickingType=outgoing&limit=20&offset\n    BE-->>FE: 200 PageResponse (header, moves=null)\n    FE->>BE: GET /acc/stock-pickings/{id}\n    BE-->>FE: 200 DTO đầy đủ + moves[] (kèm reservedQty từng dòng)\n    FE->>BE: POST /acc/stock-pickings/{id}/reserve (Kiểm tra giữ chỗ)\n    BE-->>FE: 200 chi tiết đã tính lại giữ chỗ/trạng thái\n    FE->>BE: POST /acc/stock-pickings/{id}/validate {createBackorder, lines[{moveId,quantity,lotLines[]}]}\n    BE-->>FE: 200 {state:DONE, backorderCreated?, backorderName?} → tải lại chi tiết\n    FE->>BE: POST /acc/stock-pickings/{id}/cancel | /return {validate, lines[{moveId,quantity}]}\n    BE-->>FE: 200 DTO (đã hủy / phiếu trả mới → mở thẳng phiếu trả)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/stock-pickings/search",
        "params": "pickingType=outgoing,q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset",
        "response": "Envelope {data:PageResponse{items,totalCount}} cho sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/acc/stock-pickings/{id}",
        "params": "—",
        "response": "DTO header + moves[] (+ tracking, reservedQty + reservedLots số đã giữ bền từ stock_move_line theo từng lot) nạp bảng dòng; moves thiếu = BE cũ → gợi ý restart"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/validate",
        "params": "{createBackorder, lines:[{moveId,quantity,lotLines:[{lotName,quantity}]}]}",
        "response": "{pickingName,state,backorderCreated,backorderName} → tải lại chi tiết"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/cancel",
        "params": "Không body",
        "response": "DTO đã hủy → tải lại chi tiết"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/return",
        "params": "{validate, lines:[{moveId,quantity}]}",
        "response": "DTO phiếu trả mới → mở /warehouse/receipts/{id}"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/reserve",
        "params": "Không body",
        "response": "Chi tiết phiếu vừa giữ thêm từ tồn tự do hiện có và tính lại trạng thái (Kiểm tra giữ chỗ); phiếu DONE/đã hủy bị chặn. Endpoint vận hành khác: POST /acc/stock-pickings/reserve-open (mọi phiếu mở, nút Kiểm tra giữ chỗ tất cả ở danh sách Giao hàng/Chuyển kho nội bộ có gọi từ FE)"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/manual",
        "params": "{pickingType:\"outgoing\", partnerId? (tuỳ chọn), scheduledDate?, lines:[{productId,quantity,description?}]}, từ 2026-12-26, tạo phiếu giao THỦ CÔNG ngoài đơn từ nút dấu cộng ở danh sách Giao hàng (giữ chỗ ngay khi tạo như phiếu sinh từ đơn; không gắn dòng đơn). Chuyển kho nội bộ dùng cùng sườn ở /warehouse/internal-transfers: POST /acc/stock-pickings/internal-transfers {sourceLocationId,destinationLocationId,scheduledDate?,lines[]} (hai kho internal khác nhau; trang chi tiết internal không có nút Trả hàng)",
        "response": "DTO phiếu giao/chuyển nháp vừa tạo → mở thẳng chi tiết đúng loại phiếu"
      }
    ],
    "files": [
      "src/views/demo/phieukho/PhieuKhoList.tsx",
      "PhieuKhoDetail.tsx",
      "pickingTypes.ts",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart BE: danh sách hiện WH/OUT/… thật; tạo đơn bán mới → Xác nhận → phiếu giao nháp xuất hiện; giao một phần (đủ tồn) → Xác nhận → đơn bán hiện đã giao một phần + có backorder; giao nốt trên backorder → đơn bán đã giao hết; trả một phần từ phiếu đã giao → phiếu nhập trả về kho. Giữ chỗ (2026-12-26): đơn cần 6/tồn 5 → phiếu assigned giữ 5/6, Đã thực hiện mặc định 5, xác nhận giao 5 + backorder 1; Kiểm tra giữ chỗ giữ thêm khi hàng về (xem spec B.19 mục 9 và Luồng K Tình huống 2/8 trên trang tài liệu)."
  },
  "F-21": {
    "screens": [
      "/accounting/customer-payments",
      "/accounting/customer-payments/[id]",
      "/accounting/customer-payments/create"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại][Tạo mới] [tìm...] [Loại thanh toán▾][Trạng thái▾][từ ngày–đến ngày thanh toán]\n           bảng: STT | Số chứng từ | Ngày thanh toán | Đối tác | Loại thanh toán (Thu tiền/Chi tiền) | Sổ nhật ký | Số tiền | Trạng thái (wordmark 1 khối)\nChi tiết:  [← 32px] Số chứng từ .......... cột phải canh phải: wordmark 3 đoạn trên (Nháp→Đã ghi sổ→Đã hủy), hàng nút hành động dưới\n           tabs: Thông tin chung | Thông tin khác\n           - Thông tin chung: lưới header (Hoá đơn* chọn được nhiều hoá đơn khi tạo mới kèm dòng phân bổ số tiền từng hoá đơn ngay dưới ô chọn, tổng ở ô Số tiền chỉ đọc, Đối tác chỉ đọc suy từ hoá đơn đầu tiên trong tập, Loại thanh toán chỉ đọc,\n             Sổ nhật ký* (tạo mới)/chỉ đọc, Ngày thanh toán, Số tiền, Số bút toán + nút mở (chỉ chi tiết))\n             + khối liên quan đổi theo loại chứng từ: thanh toán hoá đơn hiện bảng Hoá đơn liên quan (Số hoá đơn | Loại chứng từ | Ngày hoá đơn | Trạng thái | Thanh toán | Tổng tiền | Đã đối soát với chứng từ này | Còn nợ | icon mở; bấm dòng mở trang Bút toán của hoá đơn); thanh toán lương hiện bảng Phiếu lương liên quan (Số phiếu lương | Nhân viên | Kỳ lương | Thực nhận | Đã đối soát với chứng từ này | Trạng thái | icon mở; bấm dòng mở chi tiết Phiếu lương, phiếu và bút toán lương là hai chứng từ khác nhau)\n             + khối Bút toán thanh toán: số bút toán bấm mở được + trạng thái bút toán (hoặc ghi chú chưa có bút toán khi nháp)\n           - Thông tin khác: Loại đối tác | Tiền tệ | Trạng thái chứng từ (chỉ đọc) + Ghi chú (chỉ đọc)\n           - Dòng lỗi đỏ + thông báo thành công ngay dưới header\n           - Dialog xác nhận Hủy chứng từ",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (ChungTuThanhToanDetail)\n    participant BE as BE PaymentService\n    FE->>BE: GET /acc/journal-entries?state=posted&moveType=in_invoice|out_invoice (ô chọn hoá đơn còn nợ)\n    FE->>BE: POST /api/payments {invoiceId,amount,journalId,paymentDate} (Lưu nháp; nhiều hoá đơn: {allocations:[{invoiceId,amount}],amount=tổng phân bổ,...})\n    alt Đăng ký một bước\n        FE->>BE: POST /api/payments/register (tạo + post + reconcile từng hoá đơn theo dòng phân bổ nếu là chứng từ gộp)\n    end\n    BE-->>FE: 200 PaymentResponse → mở chi tiết chứng từ vừa tạo\n    FE->>BE: GET /api/payments/{id}\n    BE-->>FE: 200 PaymentDetailResponse (kèm relatedInvoices + journalEntry)\n    opt Chứng từ nháp\n        FE->>BE: POST /api/payments/{id}/post | /cancel\n        BE-->>FE: 200 → tải lại chi tiết\n    end"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/payments/search",
        "params": "q,state,paymentType,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset",
        "response": "Envelope {data:PageResponse{items,totalCount}} cho sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/api/payments/{id}",
        "params": "—",
        "response": "PaymentDetailResponse nạp lưới header + relatedInvoices[] (thanh toán hoá đơn) + relatedPayslips[] (thanh toán lương, BE tách khỏi relatedInvoices theo hr_payslip.move_id) + journalEntryId/Name/State; thiếu relatedInvoices/relatedPayslips = BE cũ → gợi ý restart"
      },
      {
        "method": "POST",
        "path": "/api/payments",
        "params": "{invoiceId,amount,journalId,paymentDate} một hoá đơn, hoặc {allocations:[{invoiceId,amount}],amount,journalId,paymentDate} chứng từ gộp nhiều hoá đơn (từ 2026-12-26)",
        "response": "Tạo nháp (một hoặc nhiều hoá đơn liên kết) → chuyển sang /[id]"
      },
      {
        "method": "POST",
        "path": "/api/payments/register",
        "params": "Như create (với allocations: đối soát từng hoá đơn theo dòng phân bổ trong cùng transaction)",
        "response": "Tạo + ghi sổ + đối soát một bước → chuyển sang /[id]"
      },
      {
        "method": "POST",
        "path": "/api/payments/{id}/post",
        "params": "Không body",
        "response": "Ghi sổ (sinh bút toán) → tải lại chi tiết"
      },
      {
        "method": "POST",
        "path": "/api/payments/{id}/cancel",
        "params": "Không body",
        "response": "Hủy nháp; BE trả DTO chi tiết đã hủy dùng luôn"
      },
      {
        "method": "GET",
        "path": "/acc/journal-entries",
        "params": "state=posted,moveType=in_invoice|out_invoice,limit=200,offset (lặp trang)",
        "response": "Nạp ô chọn hoá đơn còn nợ cho form tạo mới"
      },
      {
        "method": "GET",
        "path": "/api/config/journals",
        "params": "limit=500",
        "response": "Nạp ô chọn sổ (lọc bank/cash phía FE)"
      }
    ],
    "files": [
      "ChungTuThanhToanList.tsx",
      "ChungTuThanhToanDetail.tsx",
      "PaymentStatusBar",
      "paymentTypes.ts",
      "accounting/customer-payments/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "ButToanDetail"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart BE: danh sách hiện chứng từ thật (PBNK1… đã ghi sổ, lọc Chi tiền ra đúng các chứng từ trả nhà cung cấp); mở PBNK1/2026/00001 thấy bảng Hoá đơn liên quan có BILL/2026/08/0001 đã đối soát trọn 363.000.000 và khối Bút toán thanh toán bấm mở được; mở một chứng từ thanh toán lương (memo PAYROLL-…) thấy khối Phiếu lương liên quan thay vì Hoá đơn liên quan, bấm dòng mở đúng chi tiết phiếu của đợt trả (đã kiểm chứng live 2026-12-21); tạo mới từ một hoá đơn còn nợ (chọn hoá đơn → số tiền điền bằng còn nợ) → Đăng ký và ghi sổ → hoá đơn về Đã thanh toán, chứng từ mới hiện đúng số tiền/bút toán; tạo nháp khác → Hủy qua dialog → trạng thái Đã hủy. Chứng từ gộp (2026-12-26): tick hai hoá đơn cùng đối tác/cùng chiều → sửa một dòng phân bổ xuống một phần → Đăng ký và ghi sổ → cả hai hoá đơn giảm đúng dòng phân bổ, chứng từ mới có một bút toán thanh toán hai dòng tổng và hiện đủ hai dòng ở bảng Hoá đơn liên quan; tick lẫn đối tác/chiều phải bị chặn ngay trên form."
  },
  "F-22": {
    "screens": [
      "/accounting/customer-invoices",
      "/accounting/customer-invoices/[id]"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại] [tìm theo số hoá đơn/khách hàng] [Trạng thái▾][từ ngày–đến ngày]\n           bảng: STT | Số hoá đơn | Ngày hoá đơn | Khách hàng | Tổng tiền | Còn phải thu | Thanh toán | Trạng thái (wordmark 1 khối)\nChi tiết:  dùng ĐÚNG chi tiết Bút toán của INV (B.4 mục 3): wordmark trạng thái + dải băng thanh toán;\n           tabs Thông tin chung (gồm khối hoá đơn + bảng Thanh toán liên quan + bảng Đơn liên quan) |\n           Chi tiết hoá đơn | Hạng mục bút toán, bấm nút quay lại về danh sách Hoá đơn bán hàng",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (HoaDonList kind=customer)\n    participant BE as BE JournalEntryService\n    FE->>BE: GET /acc/journal-entries?moveType=out_invoice&limit=20&offset=0\n    BE-->>FE: 200 {data:{items,total}}\n    FE->>BE: GET /acc/journal-entries/{id} (mở chi tiết, cùng DTO với trang Bút toán)\n    BE-->>FE: 200 DTO chi tiết hoá đơn (dynamic)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/journal-entries",
        "params": "moveType=out_invoice,q,state,dateFrom,dateTo,limit=20,offset",
        "response": "Envelope {data:{items,total}} cho sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/acc/journal-entries/{id}",
        "params": "—",
        "response": "Chi tiết dùng chung với (component ButToanDetail)"
      }
    ],
    "files": [
      "src/views/demo/hoadon/HoaDonList.tsx",
      "accounting/customer-invoices/**",
      "ButToanDetail",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx"
    ],
    "quickCheck": "Kiểm chứng nhanh. Danh sách hiện đủ INV thật (INV/2026/00001–00002…, tổng tiền/còn phải thu/trạng thái thanh toán khớp API); bấm dòng → chi tiết INV giống hệt mở từ trang Bút toán (khối hoá đơn, bảng thanh toán/đơn liên quan, tab Chi tiết hoá đơn, dải băng) trừ nút quay lại về danh sách này; trong chi tiết bấm đơn bán liên quan vẫn mở chi tiết Báo giá đúng."
  },
  "F-23": {
    "screens": [
      "/accounting/vendor-bills",
      "/accounting/vendor-bills/[id]"
    ],
    "wireframe": "Danh sách: header tiêu đề; toolbar [Tải lại] [tìm theo số hoá đơn/khách hàng] [Trạng thái▾][từ ngày–đến ngày]\n           bảng: STT | Số hoá đơn | Ngày hoá đơn | Nhà cung cấp | Tổng tiền | Còn phải trả | Thanh toán | Trạng thái (wordmark 1 khối)\nChi tiết:  dùng ĐÚNG chi tiết Bút toán của INV (B.4 mục 3): wordmark trạng thái + dải băng thanh toán;\n           tabs Thông tin chung (gồm khối hoá đơn + bảng Thanh toán liên quan + bảng Đơn liên quan) |\n           Chi tiết hoá đơn | Hạng mục bút toán, bấm nút quay lại về danh sách Hoá đơn mua hàng",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (HoaDonList kind=vendor)\n    participant BE as BE JournalEntryService\n    FE->>BE: GET /acc/journal-entries?moveType=in_invoice&limit=20&offset=0\n    BE-->>FE: 200 {data:{items,total}}\n    FE->>BE: GET /acc/journal-entries/{id} (mở chi tiết, cùng DTO với trang Bút toán)\n    BE-->>FE: 200 DTO chi tiết hoá đơn (dynamic)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/journal-entries",
        "params": "moveType=in_invoice,q,state,dateFrom,dateTo,limit=20,offset",
        "response": "Envelope {data:{items,total}} cho sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/acc/journal-entries/{id}",
        "params": "—",
        "response": "Chi tiết dùng chung với cho BILL (component ButToanDetail)"
      }
    ],
    "files": [
      "src/views/demo/hoadon/HoaDonList.tsx",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx"
    ],
    "quickCheck": "Kiểm chứng nhanh. Danh sách hiện đủ BILL thật (BILL/2026/08/0001–0002…, còn phải trả/trạng thái thanh toán khớp API); bấm dòng → chi tiết BILL giống hệt mở từ trang Bút toán trừ nút quay lại; đơn mua liên quan P00001 trong chi tiết bấm mở Yêu cầu báo giá đúng."
  },
  "F-24": {
    "screens": [
      "/payroll/time-off"
    ],
    "wireframe": "Header: [◀ tháng ▶] [Tải lại icon]  Tổng quan ngày nghỉ\n┌ Bảng lưới tháng (bọc trái/phải/trên, cuộn ngang khi hẹp) ──────────────┐\n│ Nhân viên (ghim trái) │ 01  02  ...              │ Tổng               │\n│ Tên nhân viên         │ 105 ...                  │ ...                │\n│ Tổng tháng            │ số đơn đã duyệt/ngày     │ ...                │\n└──────────────────────────────────────────────────────────────────────┘\nHộp thoại ngày (560px, kéo-thả): thẻ tổng (đơn trong ngày / ngày đã duyệt hôm nay);\n  thẻ từng đơn (loại, khoảng ngày, thời lượng, wordmark trạng thái 30px + hàng nút hành động);\n  form tạo/sửa (loại nghỉ, lý do, từ/đến ngày, thời lượng, số dư còn lại khi loại yêu cầu cấp phát)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (BangNghiPhep)\n    participant BE as BE\n    FE->>BE: GET /hrm/hr/time-offs/search?dateFrom..dateTo&limit=200&offset=0\n    loop đến khi đủ totalCount\n        FE->>BE: GET /hrm/hr/time-offs/search?...&offset=200,400...\n    end\n    FE->>BE: GET employees + work-entry-types + lịch làm việc/ngày nghỉ lịch (danh mục chung)\n    FE->>FE: gom đơn theo nhân viên × ngày, tô mờ ngày nghỉ theo lịch như Chấm công\n    FE->>BE: POST /hrm/hr/time-offs (tạo) | PUT /{id} (sửa) | POST /{id}/approve|refuse|cancel|back-to-approval | DELETE /{id}\n    FE->>FE: tải lại lưới tháng sau khi thao tác xong"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/search",
        "params": "q,employeeId,departmentId,dateFrom,dateTo (chồng lấp theo request dates), state,workEntryTypeId,sortBy,sortDir,offset,limit(≤200)",
        "response": "PageResponse{items,totalCount,...} không envelope; lặp offset tới đủ totalCount; mỗi dòng kèm employeeName,departmentName,workEntryTypeName/Code; từ 2026-12-19 chỉ trả dòng nghỉ, loại dòng OT count_as='working_time' do validate chấm công vật chất hoá vào hr_leave khỏi cả totalCount lẫn items"
      },
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/{id}",
        "params": "—",
        "response": "Chi tiết đơn (mapper dùng chung với search)"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs",
        "params": "{employeeId,workEntryTypeId,name?,requestDateFrom/To,requestDateFromPeriod/ToPeriod,requestDuration(dữ liệu day/half_day/hour),numberOfHours?}",
        "response": "Tạo đơn confirm → tải lại tháng"
      },
      {
        "method": "PUT",
        "path": "/hrm/hr/time-offs/{id}",
        "params": "Như create",
        "response": "Sửa đơn chưa validate/refuse; đơn dựng lại ở confirm"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs/{id}/approve",
        "params": "Không body",
        "response": "Duyệt (2 bậc với loại both)/từ chối/huỷ/đưa về chờ duyệt; lỗi số dư và rào trạng thái hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs/{id}/refuse",
        "params": "Không body",
        "response": "Duyệt (2 bậc với loại both)/từ chối/huỷ/đưa về chờ duyệt; lỗi số dư và rào trạng thái hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs/{id}/cancel",
        "params": "Không body",
        "response": "Duyệt (2 bậc với loại both)/từ chối/huỷ/đưa về chờ duyệt; lỗi số dư và rào trạng thái hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs/{id}/back-to-approval",
        "params": "Không body",
        "response": "Duyệt (2 bậc với loại both)/từ chối/huỷ/đưa về chờ duyệt; lỗi số dư và rào trạng thái hiện nguyên văn"
      },
      {
        "method": "DELETE",
        "path": "/hrm/hr/time-offs/{id}",
        "params": "—",
        "response": "Xoá đơn chưa validate"
      },
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/balances",
        "params": "employeeId,workEntryTypeId,asOfDate?",
        "response": "Số dư còn lại hiển thị trong form khi loại yêu cầu cấp phát"
      },
      {
        "method": "GET",
        "path": "/api/config/{employees,work-entry-types,resource-calendar-attendances,resource-calendar-leaves}",
        "params": "limit=500 lặp trang",
        "response": "Hàng lưới, loại nghỉ cho form, tô mờ ngày nghỉ theo lịch như Chấm công"
      }
    ],
    "files": [
      "src/views/demo/nghiphep/BangNghiPhep.tsx",
      "LeaveDayDialog.tsx",
      "LeaveStateWordmark",
      "timeOffUtils.ts",
      "payroll/time-off/page.tsx",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "DraggableDialog",
      "payroll/time-off"
    ],
    "quickCheck": "Kiểm chứng nhanh. Sau restart JVM BE: chọn tháng có đơn đã duyệt (vd 06/2026 trên txu1 đối chiếu thủ công số lượng với API search), ô hiện mã loại + nền trạng thái; bấm ô trống ngày làm việc → Tạo đơn nghỉ cả ngày cho nhân viên đó → đơn confirm hiện trên lưới; Duyệt → nền chuyển đã duyệt; sửa ngày của đơn validate1 (loại both) thấy ghi chú đưa về chờ duyệt. Trước restart: trang hiện Alert lỗi kèm gợi ý restart thay vì vỡ hình. ESLint sạch file mới, tsc 0 lỗi mới, HTTP 200 ở /en/payroll/time-off."
  },
  "F-25": {
    "screens": [
      "/payroll/leaves",
      "/payroll/leaves/[id]",
      "/payroll/leaves/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Ngày nghỉ\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [Trạng thái▾] [Loại nghỉ▾]\n  Bảng: STT | Nhân viên | Loại nghỉ | Từ ngày | Đến ngày | Thời lượng | Trạng thái (wordmark 1 khối) |\n        thao tác (icon duyệt/từ chối nhanh trên dòng đang chờ, thu gọn cao 21px như nút xoá TaiKhoanList)\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Tên nhân viên #id] [chip trạng thái] .....\n          cụm phải dạng cột: hàng trên [wordmark 30px][nút panel lịch sử]; hàng dưới [icon hành động 36px theo trạng thái][💾 Lưu 36px]\n  Form 1 khối không tab (mẫu TaiKhoanDetail) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:\n    Nhân viên* | Loại nghỉ* | Phòng ban (chỉ đọc) | Mô tả (md=8/lg=6/xl=4.8) | Kiểu duyệt (chỉ đọc) |\n    Từ ngày* | Đến ngày* | Thời lượng theo request_unit của loại | Số giờ nghỉ* (chỉ loại giờ) |\n    dòng số dư còn lại khi loại yêu cầu cấp phát | Thời lượng đã tính + Người duyệt lần đầu/hai (chỉ đọc, sửa)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (NghiPhepList/Detail)\n    participant BE as BE\n    FE->>BE: GET /hrm/hr/time-offs/search?q=&state=&workEntryTypeId=&sortBy=requestDateFrom&sortDir=desc&limit=20&offset=\n    BE-->>FE: PageResponse trần {items,totalCount}\n    FE->>BE: POST /hrm/hr/time-offs/{id}/approve|refuse (thao tác nhanh trên dòng)\n    FE->>BE: GET /hrm/hr/time-offs/{id} + GET /balances (số dư khi loại yêu cầu cấp phát)\n    FE->>BE: POST|PUT /hrm/hr/time-offs (lưu) · POST .../cancel|back-to-approval · DELETE /{id}\n    FE->>FE: đồng bộ form từ DTO vừa lưu / invalidate cache danh sách"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/search",
        "params": "q,state,workEntryTypeId,sortBy=requestDateFrom,sortDir=desc,offset,limit=20",
        "response": "Không envelope PageResponse{items,totalCount}; map totalCount vào sườn phân trang server"
      },
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/{id}",
        "params": "—",
        "response": "DTO chi tiết (nay kèm departmentId, first/secondApproverId/Name) nạp form"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs",
        "params": "{employeeId,workEntryTypeId,name?,requestDateFrom/To,requestDateFromPeriod/ToPeriod,requestDuration(day/half_day/hour),numberOfHours?}",
        "response": "Tạo → chuyển chi tiết; sửa → đồng bộ DTO mới (BE dựng lại ở confirm)"
      },
      {
        "method": "PUT",
        "path": "/{id}",
        "params": "{employeeId,workEntryTypeId,name?,requestDateFrom/To,requestDateFromPeriod/ToPeriod,requestDuration(day/half_day/hour),numberOfHours?}",
        "response": "Tạo → chuyển chi tiết; sửa → đồng bộ DTO mới (BE dựng lại ở confirm)"
      },
      {
        "method": "POST",
        "path": "/{id}/approve",
        "params": "Không body",
        "response": "Thao tác nhanh ở danh sách + nút ở chi tiết; lỗi hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/{id}/refuse",
        "params": "Không body",
        "response": "Thao tác nhanh ở danh sách + nút ở chi tiết; lỗi hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/{id}/cancel",
        "params": "Không body",
        "response": "Thao tác nhanh ở danh sách + nút ở chi tiết; lỗi hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/{id}/back-to-approval",
        "params": "Không body",
        "response": "Thao tác nhanh ở danh sách + nút ở chi tiết; lỗi hiện nguyên văn"
      },
      {
        "method": "DELETE",
        "path": "/hrm/hr/time-offs/{id}",
        "params": "—",
        "response": "Xoá sau dialog; thành công quay về danh sách"
      },
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/balances",
        "params": "employeeId,workEntryTypeId,asOfDate",
        "response": "Dòng số dư còn lại trong form khi loại requires_allocation"
      },
      {
        "method": "GET",
        "path": "/api/config/{employees,work-entry-types,departments}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn nhân viên/loại nghỉ đã lọc theo mẫu dialog; tên phòng ban chỉ đọc"
      }
    ],
    "files": [
      "src/views/demo/nghiphep/NghiPhepList.tsx",
      "NghiPhepDetail.tsx",
      "LeaveDayDialog.tsx",
      "timeOffUtils.ts",
      "hr/leaves/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); /en/payroll/leaves, /create, /[id], /en/payroll/time-off đều HTTP 200 trên dev server; endpoint đọc đã kiểm chứng live trên bản BE tạm cổng 18080 (search kèm departmentId/approver). Chưa kiểm chứng ghi/duyệt trên trình duyệt cho tới khi restart JVM BE bản mới (JVM đang chạy trả 500 ở search phân bổ, còn search đơn nghỉ đã sống từ đợt 2026-12-17)."
  },
  "F-26": {
    "screens": [
      "/payroll/leave-allocations",
      "/payroll/leave-allocations/[id]",
      "/payroll/leave-allocations/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Phân bổ ngày nghỉ\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [Trạng thái▾] [Loại phân bổ▾]\n  Bảng: STT | Nhân viên | Phòng ban | Loại phân bổ | Tiêu đề | Hiệu lực từ | Hiệu lực đến (trống =\n        \"Không giới hạn\") | Số lượng phân bổ | Còn lại | Trạng thái (wordmark) | thao tác nhanh\nChi tiết: header [← 32px][Nhân viên #id] [chip trạng thái] ..... cụm phải dạng cột: hàng trên [wordmark 30px][nút panel lịch sử]; hàng dưới [✔ Phê duyệt/Xác thực]\n          [✖ Từ chối][🗑 Xoá khi confirm/refuse][💾 Lưu khi sửa được]\n  Form 1 khối lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4: Tiêu đề (md=8/lg=6/xl=4.8) | Kiểu duyệt (chỉ đọc) | Nhân viên* |\n    Phòng ban | Loại phân bổ* | Ngày bắt đầu hiệu lực* | Ngày hết hiệu lực | Số lượng phân bổ* (ngày/giờ\n    theo loại) | Kế hoạch tích lũy | khối chỉ-đọc khi sửa: Đã cấp tối đa/Đã dùng/Còn lại/2 approver |\n    Lý do (notes, nhiều dòng, trọn hàng)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (PhanBoList/Detail)\n    participant BE as BE\n    FE->>BE: GET /hrm/hr/time-offs/allocations/search?q=&state=&workEntryTypeId=&sortBy=dateFrom&sortDir=desc&limit=20&offset=\n    BE-->>FE: PageResponse trần {items,totalCount} (kèm can_*)\n    FE->>BE: POST /hrm/hr/time-offs/allocations/{id}/approve|refuse (thao tác nhanh)\n    FE->>BE: GET /api/config/hr-leave-accrual-plans (ô chọn kế hoạch)\n    FE->>BE: POST|PUT /hrm/hr/time-offs/allocations (lưu, sửa chỉ khi chờ duyệt)\n    FE->>BE: DELETE /hrm/hr/time-offs/allocations/{id} (chỉ confirm/refuse)\n    FE->>FE: tải lại trang hiện tại / đồng bộ form từ DTO vừa lưu"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/allocations/search",
        "params": "q,employeeId,departmentId,workEntryTypeId,accrualPlanId,dateFrom/dateTo (chồng lấp hiệu lực), state,sortBy,sortDir,offset,limit=20",
        "response": "Không envelope PageResponse; item kèm tên hiển thị, notes, numberOfDaysDisplay, approver, canApprove/canValidate/canRefuse"
      },
      {
        "method": "GET",
        "path": "/hrm/hr/time-offs/allocations/{id}",
        "params": "—",
        "response": "DTO chi tiết dùng chung mapper với search"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs/allocations",
        "params": "{employeeId,workEntryTypeId,accrualPlanId?,departmentId?,name?,dateFrom,dateTo?,numberOfDays?/numberOfHours?,notes?}",
        "response": "Tạo confirm (loại no_validation tự validate) → chuyển chi tiết"
      },
      {
        "method": "PUT",
        "path": "/hrm/hr/time-offs/allocations/{id}",
        "params": "Như create",
        "response": "Chỉ confirm/validate1; lỗi hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/allocations/{id}/approve",
        "params": "Không body",
        "response": "Duyệt một/hai bậc theo can_*; từ chối đúng ba trạng thái nguồn"
      },
      {
        "method": "POST",
        "path": "/allocations/{id}/refuse",
        "params": "Không body",
        "response": "Duyệt một/hai bậc theo can_*; từ chối đúng ba trạng thái nguồn"
      },
      {
        "method": "DELETE",
        "path": "/hrm/hr/time-offs/allocations/{id}",
        "params": "—",
        "response": "Chỉ confirm/refuse + chưa có ngày nghỉ đã duyệt trong hạn"
      },
      {
        "method": "GET",
        "path": "/api/config/hr-leave-accrual-plans",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn kế hoạch tích lũy (lọc cùng loại công phía FE, BE ràng lại)"
      },
      {
        "method": "GET",
        "path": "/api/config/{employees,work-entry-types,departments}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn nhân viên/loại phân bổ/phòng ban"
      },
      {
        "method": "POST",
        "path": "/hrm/hr/time-offs/accruals/run",
        "params": "{asOfDate?, employeeId?, allocationId?, dryRun?}",
        "response": "Chạy cộng dồn ngày nghỉ thủ công theo kế hoạch tích lũy cho phân bổ đã duyệt; dryRun=true chỉ mô phỏng không ghi DB. Trang này hiện chưa có nút gọi, quản trị/hệ thống gọi trực tiếp."
      }
    ],
    "files": [
      "src/views/demo/nghiphep/PhanBoList.tsx",
      "PhanBoDetail.tsx",
      "AllocationStateWordmark",
      "timeOffUtils.ts",
      "TimeOffAllocationRecordType",
      "formatAllocationQty/formatAllocationRemaining",
      "hr/leave-allocations/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "TimeOffController",
      "TimeOffService"
    ],
    "quickCheck": "Kiểm chứng nhanh. Test BE TimeOffServiceTest 17/17 xanh (6 ca mới: phân bổ theo giờ suy ngày, both bước 1, chặn duyệt lại refused, chặn từ chối lần hai, chặn sửa validate, chặn xoá validate1, search phân trang). Đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt): search/detail phân bổ id hiện tại trả 200 kèm tên nhân viên/phòng ban và cờ can_* đúng trạng thái validate, danh sách kế hoạch trả 200 rỗng (txu3 chưa có kế hoạch nào). ESLint sạch file FE mới/sửa; tsc 0 lỗi mới; cả ba route /en/payroll/leave-allocations[/create|/1] HTTP 200. Cần restart JVM BE chính rồi thử vòng đời tạo nháp → duyệt (loại both thấy bước 1) → đối chiếu /balances tăng đúng số cấp."
  },
  "F-27": {
    "screens": [
      "/payroll/configuration/time-types",
      "/payroll/configuration/time-types/[id]",
      "/payroll/configuration/time-types/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Loại thời gian\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]\n  Bảng: STT | Tên loại thời gian (tên + (display_code)) | Mã | Mô tả | Tính là | Đơn vị |\n        Kiểu thời lượng | Trạng thái (wordmark 1 khối) | thao tác (archive)\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Tên loại thời gian] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]\n  Tabs (OdooTabs bundle chuẩn): Thông tin chung | Tính lương | Ngày nghỉ (chỉ khi đang bật\n    \"Chọn được khi tạo đơn nghỉ\", đúng page invisible của form Odoo)\n  - Thông tin chung: Tên (md=8/lg=6/xl=4.8)* | Mã* | Tính là (working_time/absence) | Đơn vị (day/hour) |\n    Kiểu thời lượng (day/half_day/hour) | Quốc gia | Mã hiển thị (tối đa 3 ký tự) | Màu hiển thị |\n    Thứ tự | 2 công tắc availability (Lịch làm việc/Ngày nghỉ) | Đang sử dụng | khối chỉ đọc khi sửa:\n    Số phân bổ/Ngày nghỉ của nhóm/Tối đa/Đã nhận/Còn lại/Là giờ tăng ca\n  - Tính lương: Tỷ lệ trả lương (%) (số lưu phân số amount_rate) | Hiển thị giờ trên phiếu lương |\n    Làm tròn ngày (HALF-UP/UP/DOWN) | Nhóm quy tắc lương + Nhóm lương tuỳ chọn (chọn nhiều) |\n    Mã xuất dữ liệu | Mô tả (nhiều dòng)\n  - Ngày nghỉ: Phê duyệt đơn nghỉ | Yêu cầu phân bổ + Cho phép nhân viên yêu cầu + Phê duyệt phân bổ\n    (chỉ hiện khi hai cờ đầu bật) | Cho phép âm + Âm tối đa | Tính ngày theo | Bao gồm ngày lễ |\n    Ẩn trên bảng điều khiển | Yêu cầu chứng từ hỗ trợ | Được tính khi cộng dồn | Xin nghỉ chồng lên |\n    Hiện trên Lịch",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (LoaiThoiGianList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/work-entry-types?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/work-entry-types/{id} + GET .../{id}/categories (mở chi tiết)\n    FE->>BE: GET /api/config/{countries,salary-rule-categories}\n    FE->>BE: POST|PUT /api/config/work-entry-types (echo unpaid/is_extra_hours)\n    FE->>BE: POST /api/config/work-entry-types/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/work-entry-types",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/work-entry-types/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form (kèm allocation_count/max_leaves…)"
      },
      {
        "method": "GET",
        "path": "/api/config/work-entry-types/{id}/categories",
        "params": "—",
        "response": "{categoryIds, optionalCategoryIds} (mới đợt này, mirror thuế Sản phẩm); FE chỉ gửi kèm khi đã đọc được"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/work-entry-types[/{id}]",
        "params": "DTO theo WorkEntryTypeConfigRequest (selection Odoo, amountRate phân số, categoryIds?/optionalCategoryIds?)",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/work-entry-types/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{countries,salary-rule-categories}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn quốc gia/nhóm lương (nguồn phụ, lỗi không chặn form)"
      }
    ],
    "files": [
      "src/views/demo/loaithoigian/LoaiThoiGianList.tsx",
      "LoaiThoiGianDetail.tsx",
      "loaiThoiGianTypes.ts",
      "hr/time-types/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); sáu route HTTP 200 trên dev server. API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt): tạo loại tạm đủ trường → đọc lại đúng selection/cờ/nhóm lương → sửa đổi tên + hoán đổi nhóm lương → payload legacy (work/hours/half/amountRate=100) chuẩn hoá thành working_time/hour/HALF-UP/1 → archive. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (tạo tạm → sửa → lưu trữ)."
  },
  "F-28": {
    "screens": [
      "/payroll/configuration/working-schedules",
      "/payroll/configuration/working-schedules/[id]",
      "/payroll/configuration/working-schedules/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Lịch làm việc\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]\n  Bảng: STT | Tên lịch | Loại lịch | Giờ/tuần | Giờ/ngày | Ngày/tuần | Xem trước tuần (tổng giờ theo thứ) |\n        Công ty | Trạng thái (wordmark) | thao tác (archive)\nChi tiết: header [← Quay lại 32px][Tên lịch] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]\n  Tabs: Thông tin chung | Giờ làm việc\n  - Thông tin chung: Tên (md=8/lg=6/xl=4.8)* | Công ty (trống = mọi công ty) | Loại lịch (fixed/variable/undefined) |\n    Giờ/tuần + Giờ/ngày + Ngày/tuần (fixed: readonly tự tính từ dòng) | Giờ toàn thời gian bắt buộc |\n    Lịch tham chiếu | Kế hoạch tích lũy | Đang sử dụng | khối chỉ đọc khi sửa: số nhân viên dùng lịch/\n    tài nguyên công việc/ngày lễ liên quan (đúng các stat button của form Odoo)\n  - Giờ làm việc: bảng dòng attendance sửa tại chỗ (Ngày [variable] hoặc Thứ [fixed] | Theo thời lượng |\n    Giờ từ | Giờ đến | Số giờ | Buổi | Loại thời gian | xoá) + nút Thêm dòng + dòng tổng\n    (tổng giờ × số ngày × giờ/ngày trung bình); dòng theo thời lượng khai Số giờ + Buổi thay giờ từ/đến",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (LichLamViecList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/resource-calendars?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}}\n    FE->>BE: GET /api/config/resource-calendar-attendances (lọc calendar_id cho cột Xem trước/dòng chi tiết)\n    FE->>BE: GET /api/config/resource-calendars/{id} + GET /api/config/{companies,work-entry-types,hr-leave-accrual-plans}\n    FE->>BE: POST|PUT /api/config/resource-calendars (kèm attendances thay toàn bộ)\n    FE->>BE: POST /api/config/resource-calendars/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/resource-calendars",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}"
      },
      {
        "method": "GET",
        "path": "/api/config/resource-calendars/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ để nạp form (kèm employees_count… và country_id đã suy)"
      },
      {
        "method": "GET",
        "path": "/api/config/resource-calendar-attendances",
        "params": "limit=500 lặp trang",
        "response": "Lọc calendar_id phía FE cho cột Xem trước (danh sách) và bảng dòng (chi tiết)"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/resource-calendars[/{id}]",
        "params": "{name,companyId?,calendarType,referenceCalendarId?,leaveAccrualPlanId?,hoursPerDay,hoursPerWeek,daysPerWeek,fullTimeRequiredHours,fulltime?,active,attendances:[{dayOfWeek?/date?,hourFrom,hourTo,durationHours,durationBased,dayPeriod,workEntryTypeId?,sequence,recurrency…}]}",
        "response": "Tạo → chuyển chi tiết; sửa → form giữ nguyên (BE đã thay dòng); lỗi dòng (vd duration=0) hiện nguyên văn"
      },
      {
        "method": "POST",
        "path": "/api/config/resource-calendars/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{companies,work-entry-types,hr-leave-accrual-plans}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn công ty/loại thời gian cho dòng/kế hoạch tích lũy (companies mới vào whitelist đợt này, chỉ đọc)"
      }
    ],
    "files": [
      "src/views/demo/lichlamviec/LichLamViecList.tsx",
      "LichLamViecDetail.tsx",
      "lichLamViecTypes.ts",
      "hr/working-schedules/**",
      "ListStatusWordmark",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới; sáu route HTTP 200. API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt): tạo lịch tạm 5 dòng duration-based full_day 8h + 1 dòng theo giờ 8–12 gắn loại thời gian tạm → đọc lại đúng dạng dòng/calendar_type/country_id suy từ công ty → sửa thay toàn bộ dòng còn 1 dòng 9h → dòng duration=0 bị từ chối và bản ghi dở dang được rollback → archive cả lịch lẫn loại tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt, gồm mở lịch 40 hours/week có sẵn và Lưu không sửa gì (điểm hồi quy chính của đợt này)."
  },
  "F-29": {
    "screens": [
      "/payroll/configuration/payroll-structures",
      "/payroll/configuration/payroll-structures/[id]",
      "/payroll/configuration/payroll-structures/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Cấu trúc lương\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]\n  Bảng: STT | Tên cấu trúc lương | Mã | Loại cấu trúc | Quốc gia | Sổ nhật ký lương |\n        Trạng thái (wordmark 1 khối) | thao tác (archive)\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Tên cấu trúc] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]\n  Tabs (OdooTabs bundle chuẩn): Thông tin chung | Quy tắc lương\n  - Thông tin chung: Tên (md=8/lg=6/xl=4.8)* | Mã cấu trúc | Loại cấu trúc* | Sổ nhật ký lương* | Quốc gia |\n    Mẫu phiếu lương (report) | Tên phiếu lương | Trình tự | Kỳ trả lương (chỉ đọc \"Hàng tháng\") |\n    Loại nhân viên áp dụng (chọn nhiều) | Sử dụng chi tiết ngày công | Tính toán YTD |\n    Ẩn lương cơ bản trên PDF | Đang sử dụng | Định nghĩa thuộc tính lương (chỉ đọc, trọn hàng)\n  - Quy tắc lương (chỉ sửa khi đã lưu, đúng readonly=\"not id\" của Odoo): ô chọn quy tắc có sẵn +\n    [Gắn vào cấu trúc] [Thêm quy tắc mới]; bảng thuần chữ (không ô nhập) định dạng như trang Quy tắc lương\n    (QuyTacLuongList, STT đầu bảng khoá chọn cột, font ô system-sans 0.85rem màu đậm nhất, nút gỡ cao 21px):\n    STT | Tên quy tắc lương | Mã | Nhóm lương | Trình tự | Đối tác | Tài khoản Nợ | Tài khoản Có | Tag Nợ | Tag Có |\n    (gỡ khỏi cấu trúc); bấm một dòng mở hộp thoại sửa quy tắc thiết kế như trang chi tiết Quy tắc lương\n    (khối chính + tab Chung/Tuỳ chọn đầu vào/Hiển thị/Kế toán), Thêm quy tắc mới mở cùng hộp thoại chế độ tạo mới",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (CauTrucLuongList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/payroll-structures?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/payroll-structures/{id} + GET .../{id}/rules (mở chi tiết)\n    FE->>BE: GET /api/config/{payroll-structure-types,journals,countries,reports,employee-types,salary-rules,...}\n    FE->>BE: POST|PUT /api/config/payroll-structures (kèm ruleIds/employeeTypeIds/rules[])\n    FE->>BE: POST /api/config/payroll-structures/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/payroll-structures",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/payroll-structures/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form"
      },
      {
        "method": "GET",
        "path": "/api/config/payroll-structures/{id}/rules",
        "params": "—",
        "response": "{ruleIds (theo sequence), employeeTypeIds, workEntryTypeIds:[], inputTypeIds:[]} (mới đợt này; hai khóa legacy luôn [])"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/payroll-structures[/{id}]",
        "params": "DTO theo PayrollStructureConfigRequest ({name,code,typeId,journalId,countryId,schedulePay:'monthly',useWorkedDayLines,ytdComputation,hideBasicOnPdf,reportId,payslipName,note,active,sequence,versionPropertiesDefinition,employeeTypeIds?,ruleIds?,workEntryTypeIds?/inputTypeIds? (legacy, BE bỏ qua),rules?})",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/payroll-structures/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{payroll-structure-types,journals,countries,reports,employee-types,salary-rules,partners,accounts,account-tags,salary-rule-categories}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn của form/bảng dòng (tag lọc applicability='taxes' phía FE như domain của Odoo; nguồn phụ, lỗi không chặn form)"
      },
      {
        "method": "GET",
        "path": "/api/config/salary-rules/{id}/relations",
        "params": "—",
        "response": "Nạp nhóm/tag/cấu trúc vào form của dòng cho bảng chữ và hộp thoại sửa (kể cả đọc lại khi mở hộp nếu chưa nạp); chỉ gửi kèm quan hệ khi đã đọc được"
      }
    ],
    "files": [
      "src/views/demo/cautrucluong/CauTrucLuongList.tsx",
      "CauTrucLuongDetail.tsx",
      "cauTrucLuongTypes.ts",
      "src/views/demo/quytacluong/QuyTacLuongDialog.tsx",
      "DraggableDialog",
      "SalaryRuleFormState",
      "quyTacLuongTypes.ts",
      "hr/payroll-structures/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); sáu route HTTP 200 trên dev server. BE MasterDataConfigurationControllerTest 31/31 xanh. API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt, 24/24 assertion cùng): đọc relations cấu trúc thật có 6 quy tắc → tạo cấu trúc tạm kèm rule lồng đủ tài khoản/category/tag Nợ → relations hai chiều đúng → sửa rule lồng + gỡ một rule độc lập (bản ghi còn tồn tại) → chặn payload sai (400) → archive bản tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (tạo tạm → gắn quy tắc có sẵn → sửa dòng → gỡ → lưu cấu trúc gốc 40 hours/week tương đương không sửa gì). Lượt đổi tab sang bảng chữ + hộp thoại (2026-12-17): ESLint sạch file mới/sửa, tsc 0 lỗi mới, các route HTTP 200; chưa kiểm chứng thao tác hộp thoại trên trình duyệt cho tới restart JVM BE chính (bấm dòng → sửa trong hộp → Áp dụng → Lưu cấu trúc; trên JVM cũ hộp thoại báo đọc relations lỗi và khoá nhóm/tag như thiết kế). Kéo di chuyển bằng thanh tiêu đề và kéo giãn bằng cạnh/góc của hộp thoại cần thử tay trên trình duyệt (chưa có kiểm tra thị giác tự động trong môi trường này)."
  },
  "F-30": {
    "screens": [
      "/payroll/configuration/salary-rules",
      "/payroll/configuration/salary-rules/[id]",
      "/payroll/configuration/salary-rules/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Quy tắc lương\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]\n  Bảng: STT | Tên quy tắc lương | Mã | Cấu trúc lương | Nhóm lương | Đối tác | Quốc gia |\n        Trạng thái (wordmark 1 khối) | thao tác (archive)\nChi tiết: banner cảnh báo/thông tin (modified_by_user/created_by_user) ngay dưới header khi có cờ\n  header [← Quay lại 32px][Tên quy tắc] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]\n  Khối chính trên notebook (đúng main_details của Odoo): Tên (md=8/lg=6/xl=4.8)* | Mã* | Nhóm lương (chọn nhiều) |\n    Cấu trúc lương (chọn nhiều) | Nhận đầu vào: Nhân viên | Nhận đầu vào: Phiếu lương |\n    Quốc gia | Trình tự | Tính vào chi phí người sử dụng lao động | Đang sử dụng\n  Tabs (OdooTabs bundle chuẩn): Chung | Tuỳ chọn đầu vào (chỉ khi một trong hai cờ nhận đầu vào bật) |\n    Hiển thị | Kế toán\n  - Chung: Điều kiện (Dựa trên radio; domain/Python hiện theo lựa chọn, kèm ghi chú biến/đầu ra mẫu)\n    + Tính toán (Cách tính radio; cơ sở %/phần %/giá trị cố định/số lượng hiện theo cách tính;\n    Python hiện khi chọn mã Python) + Đối tác (khoản phải đóng của công ty)\n  - Tuỳ chọn đầu vào: Tên đầu vào | Phần (section) | Chọn mặc định | Giá trị mặc định |\n    Hậu tố đầu vào | Hướng dẫn người dùng nhập | Đang dùng trong định nghĩa? (chỉ đọc)\n  - Hiển thị: Hiển thị trên phiếu lương (radio) | Hiện trong thông tin bổ sung trên PDF |\n    Chỉ là tiêu đề | Màu sắc | In đậm/In nghiêng/Gạch chân/Thụt đầu dòng/Để trống phía trên |\n    Ẩn số tiền | Tên hiển thị bổ sung + Mẫu giải thích\n  - Kế toán: Tài khoản ghi Nợ/Có | Tag thuế GTGT dòng Nợ/Có (khoá khi chưa có tài khoản phía đó) |\n    Tách dòng theo tên | Loại trừ khỏi số thực nhận | Đặt nhân viên trên dòng bút toán |\n    Vòng tính (Round of Computation) | Phân bổ phân tích (chỉ đọc JSON)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (QuyTacLuongList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/salary-rules?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/salary-rules/{id} + GET .../{id}/relations (mở chi tiết)\n    FE->>BE: GET /api/config/{payroll-structures,salary-rule-categories,partners,countries,accounts,account-tags,salary-rule-sections}\n    FE->>BE: POST|PUT /api/config/salary-rules (kèm structureIds + quan hệ đã đọc)\n    FE->>BE: POST /api/config/salary-rules/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/salary-rules",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/salary-rules/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form (kèm cờ modified_by_user/created_by_user/batch_payroll_move_lines)"
      },
      {
        "method": "GET",
        "path": "/api/config/salary-rules/{id}/relations",
        "params": "—",
        "response": "{structureIds, categoryIds, debitTagIds, creditTagIds} (mới đợt này); FE chỉ gửi kèm quan hệ khi đã đọc được"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/salary-rules[/{id}]",
        "params": "DTO theo SalaryRuleConfigRequest (selection Odoo 20, đủ trường điều kiện/tính toán/input/hiển thị/kế toán, structureIds bắt buộc ≥1)",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/salary-rules/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{payroll-structures,salary-rule-categories,partners,countries,accounts,account-tags,salary-rule-sections}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn của form (tag lọc applicability='taxes' phía FE; nguồn phụ, lỗi không chặn form)"
      }
    ],
    "files": [
      "src/views/demo/quytacluong/QuyTacLuongList.tsx",
      "QuyTacLuongDetail.tsx",
      "quyTacLuongTypes.ts",
      "hr/salary-rules/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark",
      "OdooTabs"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); sáu route HTTP 200 trên dev server. BE MasterDataConfigurationControllerTest 31/31 xanh. API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt, 24/24 assertion cùng): tạo rule độc lập với conditionSelect=range legacy → lưu thành domain; gắn rule vào hai cấu trúc cùng lúc (đúng m2m đa cấu trúc của Odoo) rồi khôi phục; xoá sạch category/tag bằng []; chặn rule không cấu trúc (400); archive bản tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (mở một quy tắc thật của cấu trúc Cấu trúc lương 01 txu3 → Lưu không sửa gì phải đạt và không mất quan hệ)."
  },
  "F-32": {
    "screens": [
      "/payroll/configuration/salary-rule-categories",
      "/payroll/configuration/salary-rule-categories/[id]",
      "/payroll/configuration/salary-rule-categories/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Nhóm quy tắc lương\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]\n  Bảng: STT | Tên nhóm quy tắc | Mã | Danh mục cha | Quốc gia | Số quy tắc | Premium Pay |\n        Trạng thái (wordmark 1 khối) | thao tác (archive)\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Tên nhóm] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]\n  Form 1 khối không tab (mẫu cấu trúc lương) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:\n    Tên nhóm quy tắc (md=8/lg=6/xl=4.8)* | Mã* | Danh mục cha (nhóm gốc khi trống) | Quốc gia |\n    Mô tả (note, nhiều dòng, trọn hàng) | Optional on, loại thời gian tuỳ chọn (chọn nhiều) |\n    Premium Pay (công tắc nhóm premium hợp pháp) | Đang sử dụng |\n    khối Premium Pay (chỉ hiện khi cha đang chọn là Premium Pay): Số tiền premium/giờ |\n    Số tiền premium/ngày | % lương giờ |\n    khối chỉ đọc khi sửa: Số quy tắc thuộc nhóm + Danh mục con",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (NhomQuyTacList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/salary-rule-categories?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/salary-rule-categories/{id} + GET .../{id}/relations (mở chi tiết)\n    FE->>BE: GET /api/config/{salary-rule-categories,countries,work-entry-types}\n    FE->>BE: GET /api/config/salary-rules + GET /salary-rules/{id}/relations (đếm số quy tắc/nhóm)\n    FE->>BE: POST|PUT /api/config/salary-rule-categories (kèm optionalOnWorkEntryTypeIds khi đã đọc)\n    FE->>BE: POST /api/config/salary-rule-categories/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/salary-rule-categories",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/salary-rule-categories/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form (kèm parent_is_premium_pay vật chất hoá)"
      },
      {
        "method": "GET",
        "path": "/api/config/salary-rule-categories/{id}/relations",
        "params": "—",
        "response": "{optionalOnWorkEntryTypeIds} (mới đợt này) nạp ô Optional on"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/salary-rule-categories[/{id}]",
        "params": "DTO theo SalaryRuleCategoryConfigRequest ({name,code,parentId?,countryId?,note?,isPremiumPay,premiumAmountPerHour?,premiumAmountPerDay?,premiumPercentageHourlyRate?,active,optionalOnWorkEntryTypeIds?})",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/salary-rule-categories/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{salary-rule-categories,countries,work-entry-types,salary-rules}",
        "params": "limit=500 lặp trang (+ relations từng quy tắc)",
        "response": "Ô chọn của form và cột đếm số quy tắc (nguồn phụ)"
      }
    ],
    "files": [
      "src/views/demo/nhomquytac/NhomQuyTacList.tsx",
      "NhomQuyTacDetail.tsx",
      "nhomQuyTacTypes.ts",
      "hr/salary-rule-categories/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa (đã --fix padding-line); tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); sáu route HTTP 200 trên dev server. BE MasterDataConfigurationControllerTest 32/32 xanh (thêm ca route relations nhóm). API đã kiểm chứng live trên bản BE tạm cổng 18080 (đã tắt, 15/15 assertion cùng đợt cấu trúc lương): tạo nhóm premium cha kèm Optional on → relations đọc lại đúng → tạo nhóm con premium cùng quốc gia → chặn lệch domain quốc gia (400) và cha là chính nó (400) → archive bản tạm. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (tạo nhóm tạm → chọn cha premium để khối số tiền hiện → lưu → lưu trữ)."
  },
  "F-33": {
    "screens": [
      "/hr/employee-types",
      "/hr/employee-types/[id]",
      "/hr/employee-types/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Loại nhân viên\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....]   (không toggle đã lưu trữ)\n  Bảng: STT | Tên loại nhân viên | Mã | Quốc gia | Nhân viên | Ngày chốt lương | Auto Post |\n        Công ty\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Chi tiết loại nhân viên <tên>] ..... [💾 Lưu 36px][nút panel]\n  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:\n    Tên loại nhân viên (md=8/lg=6/xl=4.8)* | Mã | Quốc gia | Công ty | Ngày chốt lương (Closing Date) |\n    Auto Post (tự động tạo & xác thực phiếu lương khi chốt) | Trình tự (sequence) |\n    khối chỉ đọc khi sửa: Số nhân viên thuộc loại + Nhân viên thuộc loại (stat button\n    View Employees của Odoo) | Mã quốc gia",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (LoaiNhanVienList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/employee-types?q=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/employee-types/{id} (mở chi tiết)\n    FE->>BE: GET /api/config/{countries,companies,employees}\n    FE->>BE: POST|PUT /api/config/employee-types\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/employee-types",
        "params": "q,limit=20,offset (không tham số active)",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/employee-types/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form (kèm country_code, employees_count vật chất hoá)"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/employee-types[/{id}]",
        "params": "DTO theo EmployeeTypeConfigRequest ({name,code,countryId?,companyId?,sequence,payrollClosingDate?,payrollAutoPost})",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "GET",
        "path": "/api/config/{countries,companies,employees}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn của form và cột đếm số nhân viên (nguồn phụ)"
      }
    ],
    "files": [
      "src/views/demo/loainhanvien/LoaiNhanVienList.tsx",
      "LoaiNhanVienDetail.tsx",
      "loaiNhanVienTypes.ts",
      "hr/employee-types/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); ba route HTTP 200 trên dev server. API đã kiểm chứng live trên JVM chính cổng 8080 (đã chạy code mới): PUT bản ghi id 1 đặt payrollClosingDate='25' đọc lại đúng rồi trả về trống như nguyên trạng; PUT '99' bị chặn 400 Invalid payroll closing date: 99. Dữ liệu thật txu3: 8 loại nhân viên, payroll_closing_date đều trống. Chưa kiểm chứng thao tác ghi trên trình duyệt."
  },
  "F-34": {
    "screens": [
      "/hr/job-positions",
      "/hr/job-positions/[id]",
      "/hr/job-positions/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Vị trí công việc\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị đã lưu trữ]\n  Bảng: STT | Tên vị trí công việc | Phòng ban | Kiểu nhân viên | Số nhân viên hiện tại |\n        Mục tiêu tuyển | Tổng dự kiến | Trạng thái (wordmark 1 khối) | thao tác (archive)\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Tên vị trí] [chip trạng thái] ..... [💾 Lưu 36px][nút panel]\n  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:\n    Tên vị trí công việc (md=8/lg=6/xl=4.8)* | Công ty* | Phòng ban | Kiểu nhân viên |\n    Chuyên viên tuyển dụng | Mục tiêu tuyển (nhân viên) | Trình tự (sequence) | Đang sử dụng |\n    Mô tả công việc (trọn hàng, nhiều dòng; giữ nguyên văn HTML) | Yêu cầu (trọn hàng, nhiều dòng) |\n    khối chỉ đọc khi sửa: Số nhân viên hiện tại + Nhân viên thuộc vị trí | Tổng số dự kiến |\n    Mã quốc gia công ty | Kỹ năng mong đợi",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (ViTriList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/jobs?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/jobs/{id} (mở chi tiết)\n    FE->>BE: GET /api/config/{companies,departments,employee-types,employees,job-skills,skills}\n    FE->>BE: POST|PUT /api/config/jobs\n    FE->>BE: POST /api/config/jobs/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/jobs",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/jobs/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form (kèm company_country_code)"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/jobs[/{id}]",
        "params": "DTO theo JobConfigRequest ({name,companyId,departmentId?,employeeTypeId?,recruiterId?,noOfRecruitment?,sequence,active,description?,requirements?})",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/jobs/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{companies,departments,employee-types,employees,job-skills,skills}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn của form, cột đếm số nhân viên và khối kỹ năng mong đợi chỉ đọc (nguồn phụ)"
      }
    ],
    "files": [
      "src/views/demo/vitri/ViTriList.tsx",
      "ViTriDetail.tsx",
      "viTriTypes.ts",
      "hr/job-positions/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); ba route HTTP 200 trên dev server. API đã kiểm chứng live trên JVM chính cổng 8080 (đã chạy code mới): tạo vị trí tạm kèm description HTML + mục tiêu tuyển 2 + sequence 99 → đọc lại đúng mô tả/company_country_code=VN/expected_employees=2 → PUT đổi mô tả và mục tiêu thành 3 đạt (cột expected_employees DB giữ 2 đúng thiết kế mục 5) → archive bản tạm. Chưa kiểm chứng thao tác ghi trên trình duyệt."
  },
  "F-35": {
    "screens": [
      "/hr/departments",
      "/hr/departments/[id]",
      "/hr/departments/create"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Phòng ban\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Tạo mới 32px] [ô tìm kiếm....] [⚪ Hiển thị phòng ban đã lưu trữ]\n  Bảng: STT | Tên phòng ban | Tên đầy đủ | Phòng ban cấp trên | Quản lý | Công ty | Nhân viên |\n        Màu (ô màu + chỉ số 0–11) | Trạng thái (wordmark 1 khối) | thao tác (archive)\n  Phân trang server 20/trang cố định cuối trang\nChi tiết: header [← Quay lại 32px][Tên/Nếu tạo mới: \"Tạo mới phòng ban\"] [chip trạng thái] .....\n          [💾 Lưu 36px][nút panel]\n  Form 1 khối không tab (mẫu Nhân viên) lưới xs=12 sm=6 md=4 lg=3 xl=2.4 spacing 4:\n    Tên phòng ban (md=8/lg=6/xl=4.8)* | Quản lý | Phòng ban cấp trên | Công ty (trống = hiển thị với tất cả\n    công ty) | Màu sắc (0–11) | Đang sử dụng |\n    khối chỉ đọc khi sửa: Tên đầy đủ | Số nhân viên + Thành viên | Phòng ban cấp dưới |\n    Số kế hoạch",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (PhongBanList/Detail)\n    participant BE as BE\n    FE->>BE: GET /api/config/departments?q=&active=&limit=20&offset=\n    BE-->>FE: Envelope {data:{items,total}} (cột snake_case)\n    FE->>BE: GET /api/config/departments/{id} (mở chi tiết)\n    FE->>BE: GET /api/config/{departments,companies,employees}\n    FE->>BE: POST|PUT /api/config/departments (BE tính lại cây complete_name)\n    FE->>BE: POST /api/config/departments/{id}/archive (khi xoá)\n    FE->>FE: invalidate cache → tải lại trang hiện tại"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/api/config/departments",
        "params": "q,active,limit=20,offset",
        "response": "Envelope {data:{items,total,model}}; STT theo offset"
      },
      {
        "method": "GET",
        "path": "/api/config/departments/{id}",
        "params": "—",
        "response": "Bản ghi đầy đủ theo cột bảng để nạp form (kèm complete_name, plans_count)"
      },
      {
        "method": "POST · PUT",
        "path": "/api/config/departments[/{id}]",
        "params": "DTO theo DepartmentConfigRequest ({name,parentId?,managerId?,companyId?,color,active}; note không gửi)",
        "response": "Tạo → chuyển chi tiết; lỗi BE hiện nguyên văn ở Alert dưới header"
      },
      {
        "method": "POST",
        "path": "/api/config/departments/{id}/archive",
        "params": "Không body",
        "response": "Lưu trữ mềm; invalidate cache + tải lại"
      },
      {
        "method": "GET",
        "path": "/api/config/{departments,companies,employees}",
        "params": "limit=500 lặp trang",
        "response": "Ô chọn của form, tên cha/quản lý/công ty ở danh sách và cột đếm nhân viên (nguồn phụ)"
      }
    ],
    "files": [
      "src/views/demo/phongban/PhongBanList.tsx",
      "PhongBanDetail.tsx",
      "phongBanTypes.ts",
      "hr/departments/**",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "verticalMenuData.tsx",
      "ListStatusWordmark"
    ],
    "quickCheck": "Kiểm chứng nhanh. ESLint sạch file mới/sửa; tsc 0 lỗi mới (3 lỗi template src/views/apps/ có từ trước); ba route HTTP 200 trên dev server. API đã kiểm chứng live trên JVM chính cổng 8080 (đã chạy code mới): tạo phòng ban tạm color=5, companyId=1 → đọc lại color=5 và complete_name đúng → PUT color=99 bị chặn 400 \"Department color must be between 0 and 11\" → PUT tự làm cha bị chặn 400 → archive bản tạm. Chưa kiểm chứng thao tác ghi trên trình duyệt."
  },
  "F-36": {
    "screens": [
      "/demo/chaykiemthu"
    ],
    "wireframe": "Header: Chạy kiểm thử + nút panel lịch sử góc phải trên\nDòng mô tả ngắn (chạy một run một lúc; kết quả tự cập nhật; đối chiếu số liệu ở các trang nghiệp vụ)\nAlert lỗi khởi động/poll (khi BE chưa có endpoint hoặc mất kết nối) ngay dưới mô tả\nPhần 1, Run core: tiêu đề + mô tả + [▶ Chạy run core] (+ dòng “đang chạy… (thời lượng)” khi RUNNING)\n  Kết quả: Alert theo trạng thái (đang chạy info / thành công xanh / thất bại đỏ) gồm chip trạng thái,\n    dòng kết luận, bắt đầu/kết thúc/thời lượng, cổng đạt hay chưa + exit + file log đầy đủ;\n    dưới Alert là đuôi log cuộn (tối đa 300 dòng BE trả)\nPhần 2, Run extension: tiêu đề + mô tả + ô tìm bước + đếm “x/tổng bước”\n  Bảng cuộn: Bước (N(x)) | Mã bước (khóa registry) | Mô tả | Kết quả lần cuối (chip) | nút ▶ chạy từng bước\n  Dưới bảng: chi tiết lần chạy bước vừa chạy nhất (cùng khối kết quả như phần core)",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (ChayKiemThu)\n    participant BE as BE TestRunService\n    participant Node as Node harness (tmp-run)\n    FE->>BE: GET /acc/test-runs/extension-steps\n    BE-->>FE: [{id, nLabel, title}] (tra từ ext_chain_harness.js)\n    FE->>BE: POST /acc/test-runs/core (hoặc /extensions/steps/{key})\n    BE-->>FE: 200 TestRunJobResponse RUNNING + runId\n    BE->>Node: spawn node -r fs_write_retry.js <harness> [--steps=key] (nền, ERP_BASE=cổng BE)\n    loop poll mỗi 3 giây tới khi kết thúc\n        FE->>BE: GET /acc/test-runs/{runId}\n        BE-->>FE: status/exit/gate/message/tail mới nhất\n    end\n    Node-->>BE: stdout đồng thời -> file log + đuôi 300 dòng\n    BE-->>BE: chốt SUCCESS/FAILED theo chuẩn cổng all_runs.js"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/test-runs/extension-steps",
        "params": "—",
        "response": "Mảng thô [{id, nLabel, title}] (không envelope); nạp bảng bước phần extension"
      },
      {
        "method": "POST",
        "path": "/acc/test-runs/core",
        "params": "Không body",
        "response": "TestRunJobResponse thô trạng thái RUNNING kèm runId; lỗi (bận/thiếu harness) dạng {success:false,message} hiện nguyên ở Alert"
      },
      {
        "method": "POST",
        "path": "/acc/test-runs/extensions/steps/{stepKey}",
        "params": "stepKey = khóa bước trong registry (vd quotation_sent)",
        "response": "Như trên với kind=EXTENSION_STEP"
      },
      {
        "method": "GET",
        "path": "/acc/test-runs/{runId}",
        "params": "runId từ POST khởi động",
        "response": "TestRunJobResponse thô: status RUNNING/SUCCESS/FAILED, durationMs, exitCode, gateText/gateFound, message, tail (≤300 dòng), logFile; FE poll 3 giây tới khi rời RUNNING"
      }
    ],
    "files": [
      "src/views/demo/chaykiemthu/ChayKiemThu.tsx",
      "demo/chaykiemthu/page.tsx",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "userHistory.ts"
    ],
    "quickCheck": "Kiểm chứng nhanh. BE TestRunServiceTest 6/6 xanh (danh mục tra từ harness giả + chạy node thật: bước đạt cổng, bước exit 1, khóa lạ bị chối, chặn run trùng, core đạt). Đã kiểm chứng live trên bản BE tạm cổng 18081 (đã tắt): danh mục đủ 62 bước đúng thứ tự; bước N41 quotation_sent chạy thật qua endpoint SUCCESS ~50 giây; POST core khởi động RUNNING và POST bước thứ hai bị chối 400 đúng cơ chế một-run; khóa lạ bị chối 400. FE ESLint sạch file mới/sửa; tsc 0 lỗi mới; /en/demo/chaykiemthu HTTP 200. Cần restart JVM BE chính rồi thử vòng đời trên trình duyệt (chạy một bước nhẹ như N41 → thấy Thành công; chạy lại khi đang chạy phải bị khóa/chối)."
  },
  "F-37": {
    "screens": [
      "/warehouse/internal-transfers",
      "/warehouse/internal-transfers/[id]"
    ],
    "wireframe": "Danh sách: header tiêu đề \"Chuyển kho nội bộ\" + nút panel lịch sử góc phải trên\n  Toolbar: [Tải lại 32px][Kiểm tra giữ chỗ tất cả (icon thùng hàng 32px)][+ Tạo phiếu chuyển 32px] [Tìm theo số phiếu hoặc luồng kho...] [Trạng thái▾][từ ngày dự kiến–đến ngày]\n  Bảng: STT | Số phiếu | Luồng kho (Kho nguồn → Kho đích) | Ngày dự kiến | Ngày hoàn thành | Nguồn gốc | Trạng thái (wordmark 1 khối) | cột chọn-cột 48px\n  Hộp Tạo phiếu chuyển kho nội bộ: Kho nguồn* | Kho đích* | (cảnh báo vàng khi dưới 2 kho nội bộ) Ngày dự kiến tuỳ chọn | dòng lặp: Sản phẩm* | Số lượng* | Diễn giải | Xoá dòng + Thêm dòng; nút Huỷ/Tạo phiếu\nChi tiết: [← 32px] Số phiếu WH/INT/… .......... cột phải canh phải: wordmark 5 đoạn trên (Nháp→Chờ xử lý→Sẵn sàng→Hoàn thành→Đã hủy), hàng nút hành động dưới (Xác nhận/Kiểm tra giữ chỗ/Huỷ phiếu, KHÔNG có Trả hàng)\ntabs: Chứng từ | Thông tin khác\n- Chứng từ: ô đầu \"Kho nguồn → Kho đích\" thay đối tác; Nguồn gốc luôn \"—\" (không nút mở đơn); Kho nguồn/Kho đích/Ngày dự kiến/Ngày hoàn thành + Phiếu gốc (backorder) khi có; bảng dòng (Sản phẩm [chip Lot/Serial] | Mô tả | Số lượng yêu cầu | Giữ chỗ (tô cam khi thiếu) | Đã thực hiện (sửa khi phiếu mở, mặc định bằng đã giữ) | Đơn vị | Lot/Serial (đã điền sẵn phần đã giữ) | Trạng thái dòng) + alert info lot đã giữ + cảnh báo Không có hàng (giữ x/y) + ghi chú backorder dưới bảng\n- Thông tin khác: Loại phiếu/Trạng thái/đặc tính phiếu (thường/backorder)/ngày (chỉ đọc)\n- Dòng lỗi đỏ + thông báo thành công ngay dưới header; dialog Xác nhận phiếu (công tắc tạo backorder khi một phần) / Hủy phiếu",
    "processDiagrams": [
      "sequenceDiagram\n    participant FE as FE (PhieuKhoList/Detail kind=internal)\n    participant BE as BE StockPickingService\n    FE->>BE: GET /api/config/stock-locations?limit=500 (lọc usage=internal cho hộp tạo)\n    FE->>BE: POST /acc/stock-pickings/internal-transfers {sourceLocationId,destinationLocationId,scheduledDate?,lines[]}\n    BE->>BE: ensureInternalPickingType + nextInternalPicking (WH/INT/…) + reservePicking tại kho nguồn\n    BE-->>FE: DTO phiếu mới → mở thẳng /warehouse/internal-transfers/{id}\n    FE->>BE: GET /acc/stock-pickings/{id} (moves kèm reservedQty + reservedLots)\n    FE->>BE: POST /acc/stock-pickings/{id}/reserve (Kiểm tra giữ chỗ) | POST /acc/stock-pickings/reserve-open (nút tất cả ở danh sách)\n    FE->>BE: POST /acc/stock-pickings/{id}/validate {createBackorder, lines[{moveId,quantity,lotLines[]}]}\n    BE->>BE: processMove trừ nguồn/cộng đích đúng vị trí kho (không bút toán định giá) + backorder nếu một phần + reserveOpenPickings\n    BE-->>FE: 200 {state:DONE, backorderCreated?, backorderName?} → tải lại chi tiết\n    FE->>BE: POST /acc/stock-pickings/{id}/cancel (phiếu còn mở; nhả giữ chỗ), không có /return cho internal"
    ,
      "stateDiagram-v2\n    [*] --> Chờ xử lý / Sẵn sàng: Tạo phiếu (giữ chỗ ngay tại kho nguồn)\n    Chờ xử lý / Sẵn sàng --> Hoàn thành: Xác nhận phiếu (trừ nguồn, cộng đích; một phần kèm backorder)\n    Chờ xử lý / Sẵn sàng --> Đã hủy: Hủy phiếu (nhả giữ chỗ)\n    Hoàn thành --> [*]: Chỉ xem, đảo chiều bằng phiếu chuyển ngược chiều mới (không Trả hàng)"
    ],
    "api": [
      {
        "method": "GET",
        "path": "/acc/stock-pickings/search",
        "params": "pickingType=internal,q,state,dateFrom,dateTo,sortBy=id,sortDir=desc,limit=20,offset",
        "response": "Envelope {data:PageResponse{items,totalCount}} cho sườn phân trang server; header chứa sourceLocationName/destinationLocationName hiện cột Luồng kho. q chỉ khớp số phiếu/tên đối tác phía BE (internal không đối tác, tìm theo WH/INT…)"
      },
      {
        "method": "GET",
        "path": "/acc/stock-pickings/{id}",
        "params": "—",
        "response": "DTO header + moves[] (+ tracking, reservedQty + reservedLots số đã giữ bền từ stock_move_line theo từng lot ở kho nguồn) nạp bảng dòng; moves thiếu = BE cũ → gợi ý restart"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/internal-transfers",
        "params": "{sourceLocationId,destinationLocationId,scheduledDate?,lines:[{productId,quantity,description?}]}, hai kho phải khác nhau và đều usage=internal (BE chặn cả hai + chặn trùng kho); không đối tác, không đơn gốc; tạo xong giữ chỗ ngay tại kho nguồn",
        "response": "Envelope {success,data:StockPickingResponse} phiếu vừa tạo (FE lấy data.id mở thẳng chi tiết); số WH/INT/… qua nextInternalPicking (fallback sequence stock.picking chung nếu chưa có sequence WH/INT)"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/validate",
        "params": "{createBackorder, lines:[{moveId,quantity,lotLines:[{lotName,quantity}]}]}",
        "response": "{pickingName,state,backorderCreated,backorderId,backorderName} → tải lại chi tiết; BE trừ tồn nguồn/cộng tồn đích đúng vị trí kho, không sinh bút toán định giá, không đổi đã giao/đã nhận của đơn nào; cuối validate tự giữ tiếp cho phiếu mở từ kho đích"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/cancel",
        "params": "Không body",
        "response": "DTO đã hủy → tải lại chi tiết; BE nhả đúng phần giữ chỗ của phiếu internal rồi giữ tiếp cho phiếu mở khác"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/reserve",
        "params": "Không body",
        "response": "Chi tiết phiếu vừa giữ thêm từ tồn tự do tại đúng kho nguồn và tính lại trạng thái (nút Kiểm tra giữ chỗ); phiếu DONE/đã hủy bị chặn"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/reserve-open",
        "params": "Không body, nút Kiểm tra giữ chỗ tất cả phiếu mở ở danh sách Giao hàng/Chuyển kho nội bộ",
        "response": "data = số phiếu mở đã xử lý (thứ tự cũ nhất trước)"
      },
      {
        "method": "POST",
        "path": "/acc/stock-pickings/{id}/return",
        "params": "Không dùng cho internal",
        "response": "BE từ chối phiếu internal (chỉ incoming/outgoing được trả), đảo chuyển kho bằng phiếu chuyển mới ngược chiều; endpoint manual POST /acc/stock-pickings/manual cũng từ chối type=internal, hướng dùng internal-transfers"
      },
      {
        "method": "GET",
        "path": "/api/config/{stock-locations,products}",
        "params": "limit=500",
        "response": "Envelope {data:{items}}, kho (FE lọc usage=internal, usage trống lọt FE nhưng BE chặn) và sản phẩm cho hộp tạo phiếu; tạo kho mới qua POST /api/config/stock-locations phía quản trị BE (không màn hình FE ở Chuyển kho nội bộ)"
      }
    ],
    "files": [
      "src/views/demo/phieukho/PhieuKhoList.tsx",
      "PhieuKhoDetail.tsx",
      "pickingTypes.ts",
      "src/app/[lang]/(dashboard)/(private)/warehouse/internal-transfers/page.tsx",
      "[id]/page.tsx",
      "VerticalMenu.tsx",
      "HorizontalMenu.tsx",
      "userHistory.ts"
    ],
    "quickCheck": "Kiểm chứng nhanh. BE StockPickingServiceTest: createInternalTransfer_createsDraftInternalPickingWithMoves + validateWithResult_internalTransferMovesStockWithoutValuationEntry (nguồn 5→3, đích 1→3, không gọi postDelivery/postReceipt) + chặn internal ở /manual (bộ 55/55 tại lượt smoke 2026-12-27); smoke live tmp-run/smoke_internal_transfer_20261227.py PASS: WH/INT/00005 Stock→N12 giữ 2/2 rồi validate Stock 0/N12 2, phiếu ngược WH/INT/00006 chuyển lại đủ (dữ liệu tạm đã dọn). Thử tay: hộp tạo <2 kho hiện cảnh báo vàng, chọn trùng nguồn/đích bị chặn; cần 5/kho4 tự do giữ 4/5 + cảnh báo Không có hàng, xác nhận một phần + backorder; DONE không có nút Trả hàng; hàng ở N12 không giữ được cho phiếu giao từ Stock tới khi chuyển về Stock."
  }
}
