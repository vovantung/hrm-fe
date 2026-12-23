// VI: Dữ liệu nội dung cho trang tài liệu hướng dẫn sử dụng (/demo/tailieu) — tách khỏi component hiển thị
//     để việc rà soát/sửa nội dung chỉ động vào file này. Nội dung bám theo mã nguồn FE hiện tại
//     (src/views/demo/**), đặc tả FE_FUNCTIONAL_SPEC.md và code BE tại E:\Data\Project\erp.
// EN: Content data for the user-guide documentation page (/demo/tailieu) — kept separate from the rendering
//     component so content reviews only touch this file. Content follows the current FE source
//     (src/views/demo/**), FE_FUNCTIONAL_SPEC.md and the BE code at E:\Data\Project\erp.

export type DocStep = {
  title: string
  detail: string
}

export type DocFunction = {
  code: string
  anchor: string
  title: string
  icon: string
  route: string
  menuPath: string
  purpose: string

  // VI: Dữ liệu nền/cấu hình cần có sẵn trước khi làm chức năng này (người dùng cần chuẩn bị ở trang nào).
  // EN: Prerequisite data/configuration that must exist before working with this function.
  prerequisites?: string[]

  // VI: Đầu ra sau khi thao tác xong — chứng từ tự sinh, trạng thái thay đổi, nơi kiểm tra lại.
  // EN: Outcome once done — auto-created documents, status changes, where to verify.
  outcome?: string

  // VI: Liên kết xuống — chức năng này là dữ liệu nền/đầu vào của chức năng nào, và thay đổi dữ liệu ở đây
  //     sẽ làm thay đổi gì ở các màn hình đó.
  // EN: Downstream links — which functions consume this one as background/input data, and what changes
  //     there when data here changes.
  impacts?: string[]

  // VI: Một ví dụ nghiệp vụ cụ thể đi xuyên qua các chức năng liên quan để người dùng hình dung chuỗi liên kết.
  // EN: One concrete business example walking across the related functions.
  scenario?: string
  when: string[]
  steps: DocStep[]
  lifecycle?: string[]

  // VI: Ma trận nút bấm theo trạng thái — nút chỉ hiện khi trạng thái cho phép thao tác đó.
  // EN: Button matrix per status — buttons only appear when the status allows the action.
  actions?: { status: string; actions: string }[]

  // VI: Các trường quan trọng của form/bảng kèm tính chất bắt buộc, sửa được hay chỉ xem.
  // EN: Key form/table fields with required / editable / read-only nature.
  fields?: { name: string; detail: string }[]

  // VI: Tình huống thường gặp khi dùng chức năng này và cách xử lý nhận biết ngay tại chỗ.
  // EN: Common situations when using this function and how to handle them on the spot.
  examples?: string[]
  rules: string[]
  limits: string[]
  related?: string[]
}

// VI: Một nút trong sơ đồ nghiệp vụ trực quan của luồng: nhãn chứng từ/trạng thái, chú thích ngắn dưới nhãn,
//     và nhánh phụ (backorder, thanh toán một phần…) hiện nhỏ phía dưới nút khi có.
// EN: One node in a workflow's visual business diagram: document/status label, short caption under it, and an
//     optional side branch (backorder, partial payment…) shown small beneath the node.
export type DocDiagramNode = {
  title: string
  caption?: string
  branch?: string
}

export type DocWorkflow = {
  anchor: string
  title: string
  icon: string
  summary: string
  steps: DocStep[]

  // VI: Sơ đồ nghiệp vụ của luồng (chuỗi nút đánh số theo thứ tự xử lý) + ghi chú chìa khoá của luồng.
  // EN: The workflow's business diagram (numbered node chain in processing order) + the flow's key note.
  diagram?: DocDiagramNode[]
  diagramNote?: string
}

// VI: Bản đồ hệ thống ở mục Tổng quan: chuỗi giá trị xuyên suốt từ dữ liệu nền tới sổ sách/báo cáo,
//     với hai nhánh song song (mua-bán-kho và nhân sự-lương) hội tụ ở chứng từ tiền và sổ sách.
// EN: System map in the Overview section: the end-to-end value chain from foundation data to books/reports,
//     with two parallel branches (purchase-sales-warehouse and HR-payroll) converging at payment documents and books.
export const SYSTEM_MAP: DocDiagramNode[] = [
  { title: 'Dữ liệu nền', caption: 'Tài khoản · Tiền tệ · Thuế · Sổ (F-05…F-08) — Sản phẩm (F-09/F-10) — Tổ chức & thời gian (F-33…F-35, F-27, F-28)' },
  { title: 'Phát sinh nghiệp vụ', caption: 'Đơn mua/bán (F-17/F-18) · Hồ sơ, chấm công, nghỉ (F-01, F-02, F-24…F-26)' },
  { title: 'Vận động hàng & công', caption: 'Phiếu nhập/giao (F-19/F-20) — tồn kho đổi · Ngày công đã xác nhận (F-02)' },
  { title: 'Chứng từ tiền', caption: 'Hoá đơn INV/BILL (F-22/F-23) · Phiếu lương (F-03)' },
  { title: 'Thanh toán & đối soát', caption: 'Chứng từ thanh toán (F-21) · Đối soát tay (F-16) — tiền về chưa tự hết nợ' },
  { title: 'Sổ sách & báo cáo', caption: 'Bút toán (F-04) → Cân đối · Cân đối thử · Sổ cái · B02 (F-11…F-14)' }
]

export const SYSTEM_MAP_NOTE =
  'Đọc sơ đồ từ trái sang phải: mỗi cột là đầu ra của cột trước và đầu vào của cột sau. Hai nhánh mua–bán–kho và nhân sự–lương chạy song song nhưng hội tụ ở Chứng từ tiền; mọi nhánh cuối cùng đều chảy về Sổ sách & báo cáo (F-04, F-11…F-14) để đối chiếu cuối kỳ.'

export const DOC_FUNCTIONS: DocFunction[] = [
  // ── Cấu hình nền tảng ──────────────────────────────────────────────────────
  {
    code: 'F-05',
    anchor: 'he-thong-tai-khoan',
    title: 'Hệ thống tài khoản',
    icon: 'tabler-wallet',
    route: '/accounting/taikhoan',
    menuPath: 'Kế toán → Cấu hình kế toán → Hệ thống tài khoản',
    purpose:
      'Danh mục tài khoản kế toán (hệ thống tài khoản — chart of accounts): mã, tên, loại tài khoản, cờ đối soát và trạng thái sử dụng. Đây là nền tảng của mọi bút toán, báo cáo và hạch toán tự động về sau.',
    when: ['Cần thêm/xem mã tài khoản mới cho nghiệp vụ phát sinh', 'Cần đánh dấu tài khoản công nợ được phép đối soát (131, 331…)', 'Cần ngừng dùng một tài khoản mà không xoá lịch sử'],
    steps: [
      { title: 'Tìm và xem danh sách', detail: 'Gõ từ khoá vào ô tìm kiếm để lọc theo mã/tên. Bật công tắc “Đã lưu trữ” nếu muốn xem cả tài khoản đã ngừng dùng. Đổi trang bằng thanh phân trang cuối bảng.' },
      { title: 'Tạo tài khoản mới', detail: 'Bấm nút Tạo mới (dấu cộng) ở thanh công cụ, nhập Mã và Tên (bắt buộc), chọn Loại tài khoản, bật/tắt Đối soát và Đang sử dụng, rồi bấm Lưu (icon đĩa mềm ở header).' },
      { title: 'Sửa tài khoản', detail: 'Bấm vào một dòng để mở chi tiết, sửa thông tin rồi bấm Lưu. Mã là khoá nghiệp vụ — nếu trùng, hệ thống sẽ báo lỗi.' },
      { title: 'Ngừng sử dụng (lưu trữ)', detail: 'Ở danh sách, bấm icon thùng rác trên dòng và xác nhận. Tài khoản chuyển sang đã lưu trữ (cột Trạng thái hiện “false”) chứ không bị xoá hẳn, nên lịch sử bút toán cũ vẫn toàn vẹn.' }
    ],
    rules: [
      'Chỉ tài khoản bật cờ Đối soát mới xuất hiện ở màn hình Đối soát (F-16).',
      'Loại tài khoản phải chọn đúng bản chất (tài sản, nợ phải trả, doanh thu, chi phí…) vì báo cáo cân đối/cân đối thử xếp nhóm theo loại này phía BE.',
      'Số thứ tự (STT) đầu bảng chỉ là số đếm hiển thị theo trang, không phải mã tài khoản.'
    ],
    limits: ['Danh sách phẳng (không có cây thư mục tài khoản) — dùng ô tìm kiếm theo mã để tra nhanh.'],
    prerequisites: ['Xác định trước mã tài khoản cần dùng trong nghiệp vụ thực tế (ví dụ tiền gửi ngân hàng, phải thu khách hàng, doanh thu…) và bản chất của tài khoản đó để chọn đúng Loại.'],
    outcome: 'Tài khoản mới xuất hiện trong danh sách và trong các ô chọn tài khoản khi lập bút toán, chọn tài khoản mặc định cho sổ nhật ký/danh mục. Tài khoản đã lưu trữ không còn được chọn cho chứng từ mới nhưng các chứng từ cũ đã dùng tài khoản đó vẫn nguyên vẹn.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; mở chi tiết để bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Mã tài khoản', detail: 'Bắt buộc, là khoá nghiệp vụ dùng trong mọi chứng từ — trùng mã với tài khoản có sẵn sẽ bị báo lỗi. Hãy tìm theo mã trước khi tạo.' },
      { name: 'Tên tài khoản', detail: 'Bắt buộc — tên hiển thị trên chứng từ và báo cáo.' },
      { name: 'Loại tài khoản', detail: 'Bắt buộc chọn đúng bản chất (tài sản, nợ phải trả, vốn chủ, doanh thu, chi phí…): loại quyết định tài khoản nằm ở phần nào của bảng cân đối và kết quả kinh doanh.' },
      { name: 'Cho phép đối soát', detail: 'Chỉ bật cho tài khoản công nợ (ví dụ phải thu 131, phải trả 331). Chỉ các tài khoản bật cờ này mới có dòng xuất hiện ở màn hình Đối soát.' },
      { name: 'Đang sử dụng', detail: 'Tắt là lưu trữ tài khoản: ẩn khỏi các ô chọn chứng từ mới, dữ liệu lịch sử vẫn giữ nguyên.' },
      { name: 'Tài khoản hoãn (deferred)', detail: 'Đánh dấu tài khoản dùng cho ghi nhận trả trước/phân bổ dần theo kỳ nếu doanh nghiệp áp dụng — không phải trường dùng cho mọi tài khoản.' }
    ],
    examples: [
      'Tài khoản không hiện trong ô chọn khi lập bút toán: thường là do đang ở trạng thái đã lưu trữ — mở chi tiết và bật lại Đang sử dụng.',
      'Không tìm thấy dòng của một khách hàng/nhà cung cấp ở màn hình Đối soát: kiểm tra tài khoản công nợ tương ứng đã bật “Cho phép đối soát” chưa.'
    ],
    related: ['F-06', 'F-07', 'F-04', 'F-16']
  },
  {
    code: 'F-06',
    anchor: 'he-thong-tien-te',
    title: 'Hệ thống tiền tệ',
    icon: 'tabler-coin',
    route: '/accounting/tiente',
    menuPath: 'Kế toán → Cấu hình kế toán → Hệ thống tiền tệ',
    purpose: 'Danh mục đơn vị tiền tệ (mã ISO, ký hiệu, làm tròn). Hệ thống hiện dùng chủ yếu VND và USD; số lẻ thập phân được suy ra từ bước làm tròn.',
    when: ['Cần thêm một ngoại tệ mới', 'Cần kiểm tra ký hiệu/làm tròn của tiền tệ đang dùng trên hoá đơn, đơn hàng'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiển thị Mã ISO, Ký hiệu, Tên đầy đủ, Làm tròn, Số thập phân và Trạng thái. Dùng ô tìm kiếm để lọc nhanh.' },
      { title: 'Tạo tiền tệ', detail: 'Bấm Tạo mới, nhập Mã ISO (tối đa 3 ký tự, bắt buộc), Ký hiệu (bắt buộc), Tên đầy đủ và Làm tròn (để trống = 0,01). Bấm Lưu.' },
      { title: 'Sửa làm tròn', detail: 'Mở chi tiết, đổi Làm tròn (ví dụ 0,05 cho tiền lẻ) rồi Lưu — số thập phân sẽ được hệ thống tự tính lại.' },
      { title: 'Lưu trữ', detail: 'Bấm thùng rác trên dòng và xác nhận để ngừng dùng tiền tệ đó.' }
    ],
    rules: [
      'Số thập phân chỉ đọc: hệ thống tự tính từ Làm tròn, người dùng không nhập tay.',
      'Mã ISO trùng với tiền tệ có sẵn sẽ bị báo lỗi — hãy tìm kiếm trước khi tạo mới.'
    ],
    limits: ['Tỉ giá theo ngày không nằm ở màn hình này (thuộc cấu hình khác của hệ thống).'],
    prerequisites: ['Chỉ cần khi doanh nghiệp phát sinh ngoại tệ mới ngoài VND/USD đã có sẵn. Với VND/USD thông thường, mục này chỉ để kiểm tra lại, không cần tạo thêm.'],
    outcome: 'Tiền tệ mới dùng được trên các chứng từ có chọn tiền tệ. Số thập phân luôn được hệ thống tự suy từ bước Làm tròn — đổi Làm tròn rồi lưu là đủ, không nhập số thập phân tay.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa ký hiệu, tên, làm tròn; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Mã tiền tệ (ISO)', detail: 'Bắt buộc, tối đa 3 ký tự (ví dụ VND, USD). Trùng mã có sẵn sẽ bị báo lỗi.' },
      { name: 'Ký hiệu', detail: 'Bắt buộc — ký tự tiền tệ hiển thị cạnh số tiền (₫, $…).' },
      { name: 'Tên đầy đủ', detail: 'Tên tiền tệ đầy đủ trên chứng từ/phiếu in.' },
      { name: 'Làm tròn', detail: 'Bước làm tròn nhỏ nhất của tiền tệ (để trống hệ thống hiểu là 0,01). Đây là ô quan trọng nhất: số thập phân phía dưới được tự tính từ ô này.' },
      { name: 'Số thập phân', detail: 'Chỉ đọc — hệ thống tự tính từ Làm tròn, người dùng không sửa trực tiếp được.' },
      { name: 'Đơn vị tiền, Đơn vị tiền lẻ, Mã ISO số, Vị trí ký hiệu', detail: 'Các thông tin mô tả phụ của tiền tệ (ví dụ đồng/xu, mã số ISO, ký hiệu đứng trước hay sau số). Chỉ ảnh hưởng cách trình bày số tiền.' }
    ],
    examples: [
      'Muốn tiền lẻ chỉ tới 0,05 thay vì 0,01: sửa Làm tròn thành 0,05 rồi Lưu — số thập phân sẽ tự cập nhật theo.',
      'Cần tỉ giá quy đổi theo ngày: tỉ giá không nằm ở màn hình này — đây là danh mục tiền tệ, còn tỉ giá theo ngày thuộc cấu hình tỉ giá của hệ thống (chưa có màn hình riêng trên giao diện hiện tại).'
    ],
    related: ['F-05', 'F-07']
  },
  {
    code: 'F-07',
    anchor: 'so-nhat-ky',
    title: 'Sổ nhật ký',
    icon: 'tabler-book',
    route: '/accounting',
    menuPath: 'Kế toán → Cấu hình kế toán → Sổ nhật ký',
    purpose:
      'Danh mục sổ nhật ký (journal): nơi ghi sổ cho bút toán, hoá đơn và chứng từ thanh toán. Mỗi sổ có mã, tên, loại (bán hàng, mua hàng, tiền mặt, ngân hàng, tổng hợp…) và tài khoản mặc định.',
    when: ['Cần thêm sổ ngân hàng/sổ tiền mặt mới để thu/chi tiền', 'Cần xem sổ nào đang được dùng cho bút toán và chứng từ thanh toán', 'Cần ngừng dùng một sổ cũ'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiển thị Mã, Tên, Loại, Tài khoản mặc định và Trạng thái. Tìm theo mã/tên trong ô tìm kiếm.' },
      { title: 'Tạo sổ nhật ký', detail: 'Bấm Tạo mới, nhập Tên và Mã (bắt buộc, mã không được trùng), chọn Loại và Tài khoản mặc định, rồi bấm Lưu.' },
      { title: 'Sửa cấu hình sổ', detail: 'Bấm vào dòng để mở chi tiết, sửa thông tin rồi bấm Lưu. Sổ đã có nhiều chứng từ vẫn sửa được các thông tin cấu hình cơ bản.' },
      { title: 'Lưu trữ sổ cũ', detail: 'Bấm thùng rác và xác nhận. Sổ chuyển sang đã lưu trữ và không còn xuất hiện trong các ô chọn sổ khi lập chứng từ mới.' }
    ],
    rules: [
      'Chứng từ thanh toán (F-21) chỉ chọn được sổ loại Ngân hàng/Tiền mặt — hãy tạo đúng loại sổ trước khi thu/chi tiền.',
      'Số chứng từ (ví dụ MISC/…, PCSH1/…) được cấp theo từng sổ khi ghi sổ.',
      'Các ô chọn “Sổ nhật ký” ở Bút toán, trả lương, chứng từ thanh toán đều lấy dữ liệu từ danh mục này.'
    ],
    limits: ['Tài khoản treo (suspense) của sổ chưa sửa được trên form này.'],
    prerequisites: ['Tài khoản mặc định muốn gán cho sổ phải đã có trong Hệ thống tài khoản (F-05) và đang ở trạng thái sử dụng. Cần thu/chi tiền qua ngân hàng/tiền mặt thì phải có sổ loại Ngân hàng hoặc Tiền mặt trước.'],
    outcome: 'Sổ mới xuất hiện trong ô chọn “Sổ nhật ký” ở Bút toán, Hoá đơn và Chứng từ thanh toán (riêng thanh toán chỉ hiện sổ Ngân hàng/Tiền mặt). Khi ghi sổ chứng từ, số chứng từ được cấp theo từng sổ (ví dụ nhóm bán hàng cấp số INV…, ngân hàng cấp số PCSH1…).',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa tên, loại, tài khoản mặc định; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Không còn xuất hiện trong các ô chọn sổ khi lập chứng từ mới; xem lại khi bật “Hiển thị đã lưu trữ”' }
    ],
    fields: [
      { name: 'Tên sổ nhật ký', detail: 'Bắt buộc — tên hiển thị trong ô chọn sổ.' },
      { name: 'Mã sổ nhật ký', detail: 'Bắt buộc, không trùng với sổ khác — mã này gắn với dãy số chứng từ của sổ.' },
      { name: 'Loại nhật ký', detail: 'Bán hàng, Mua hàng, Tiền mặt, Ngân hàng, Thẻ tín dụng hoặc Nhật ký chung. Chọn sai loại khiến sổ không xuất hiện ở nơi cần (ví dụ chứng từ thanh toán chỉ nhận Tiền mặt/Ngân hàng).' },
      { name: 'Tài khoản mặc định', detail: 'Tài khoản dùng sẵn cho các dòng mặc định của sổ. Nếu tài khoản mặc định đã lưu trữ, hệ thống vẫn giữ lựa chọn đó trong danh sách chọn để không mất cấu hình cũ.' },
      { name: 'Dãy số riêng cho hoàn tiền / thanh toán', detail: 'Bật khi muốn sổ dùng dãy số chứng từ riêng cho chứng từ hoàn tiền hoặc thanh toán thay vì dùng chung dãy số của sổ.' },
      { name: 'Số thứ tự', detail: 'Thứ tự ưu tiên hiển thị của sổ trong danh sách chọn — số nhỏ đứng trước.' }
    ],
    examples: [
      'Không chọn được sổ ngân hàng khi tạo chứng từ thanh toán: sổ đó đang để loại khác (ví dụ Nhật ký chung) hoặc đã lưu trữ — hãy tạo/sửa đúng loại Ngân hàng rồi thử lại.',
      'Sổ cũ không còn dùng: lưu trữ bằng thùng rác là đủ; các chứng từ đã ghi trên sổ đó vẫn giữ nguyên số và sổ của chúng.'
    ],
    related: ['F-04', 'F-21', 'F-05']
  },
  {
    code: 'F-08',
    anchor: 'he-thong-thue',
    title: 'Hệ thống thuế',
    icon: 'tabler-receipt-tax',
    route: '/accounting/thue',
    menuPath: 'Kế toán → Cấu hình kế toán → Hệ thống thuế',
    purpose:
      'Danh mục thuế: tên, loại (phần trăm, cố định, chia, nhóm), giá trị, áp dụng cho bán/mua, nhóm thuế, quốc gia và tài khoản thuế. Thuế khai báo ở đây là thuế được chọn trên từng dòng sản phẩm/đơn hàng/hoá đơn.',
    when: ['Cần thêm mức thuế mới (ví dụ GTGT 8%)', 'Cần kiểm tra một dòng đơn hàng đang áp thuế nào', 'Cần ngừng dùng mức thuế đã hết hiệu lực'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiển thị Tên, Mô tả, Loại, Giá trị, Áp dụng cho, Nhóm thuế và Trạng thái. Dùng tìm kiếm để lọc.' },
      { title: 'Tạo thuế', detail: 'Bấm Tạo mới, nhập Tên (bắt buộc), chọn Loại và Giá trị (với thuế nhóm thì để trống giá trị), chọn Áp dụng cho Bán hàng/Mua hàng, Nhóm thuế, Quốc gia và Tài khoản thuế, rồi bấm Lưu.' },
      { title: 'Sửa thuế', detail: 'Mở chi tiết thuế, sửa thông tin rồi bấm Lưu. Lưu ý: chỉ khi có nhập Tài khoản thuế thì phân bổ thuế mới được thay đổi; không nhập sẽ giữ nguyên phân bổ cũ.' },
      { title: 'Lưu trữ', detail: 'Bấm thùng rác trên dòng và xác nhận để ngừng dùng thuế.' }
    ],
    rules: [
      'Thuế bán hàng chỉ hiện trong ô chọn thuế của đơn bán/sản phẩm phía bán; thuế mua hàng tương tự ở phía mua — hệ thống đã lọc sẵn.',
      'Giá trị hiển thị kèm dấu % với thuế phần trăm/chia; thuế cố định hiển thị theo số tiền; thuế nhóm hiển thị trống.',
      'Đổi thuế trên danh mục này không tự động tính lại các hoá đơn cũ đã ghi sổ.'
    ],
    limits: ['Chưa có giao diện sửa riêng phân bổ lại thuế (repartition) nâng cao và thuế con của thuế nhóm.'],
    prerequisites: ['Xác định trước thuế này sẽ dùng cho bán hàng hay mua hàng và tài khoản thuế hạch toán tương ứng (thường đã có trong Hệ thống tài khoản). Thuế nhóm là thuế tổng hợp từ các thuế con nên chỉ khai khi thực sự cần nhóm thuế.'],
    outcome: 'Mức thuế mới chỉ xuất hiện trong ô chọn thuế đúng phía của nó: thuế bán hàng hiện trên đơn bán/hoá đơn bán/sản phẩm phía bán, thuế mua hàng hiện ở phía ngược lại. Đổi danh mục thuế không tự tính lại các hoá đơn cũ đã ghi sổ.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Không còn hiện trong ô chọn thuế của chứng từ mới; xem lại khi bật “Hiển thị đã lưu trữ”' }
    ],
    fields: [
      { name: 'Tên thuế', detail: 'Bắt buộc — tên hiển thị trên dòng hàng và hoá đơn (ví dụ Thuế GTGT 10%).' },
      { name: 'Loại thuế và Giá trị', detail: 'Theo phần trăm (nhập %, ví dụ 10), Số tiền cố định (nhập số tiền), Theo tỷ lệ chia, hoặc Nhóm thuế (để trống giá trị — giá trị của nhóm là tổng các thuế con).' },
      { name: 'Áp dụng cho', detail: 'Bán hàng, Mua hàng hoặc Không áp dụng. Đây là căn cứ để hệ thống lọc sẵn thuế đúng phía khi chọn trên đơn — chọn sai thì thuế sẽ không hiện ở nơi cần.' },
      { name: 'Nhóm thuế và Quốc gia', detail: 'Phân loại thuế theo nhóm và quốc gia áp dụng để tra cứu/tổng hợp báo cáo thuế.' },
      { name: 'Tài khoản thuế', detail: 'Tài khoản hạch toán số thuế. Lưu ý quan trọng: chỉ khi có nhập ô này lúc lưu thì phân bổ thuế mới thay đổi; để trống khi sửa sẽ giữ nguyên phân bổ cũ, tránh mất cấu hình khi chỉ sửa tên/giá trị.' },
      { name: 'Tài khoản chuyển tiếp cơ sở tiền mặt', detail: 'Tài khoản tạm giữ số thuế khi thuế phát sinh theo thời điểm thanh toán (thuế chờ khi chưa thu/chi tiền).' },
      { name: 'Thời điểm phát sinh thuế', detail: 'Khi xuất hoá đơn (thuế tính ngay trên hoá đơn) hoặc Khi thanh toán (thuế chỉ chính thức ghi nhận khi thu/chi tiền — hệ thống tự chuyển số thuế khi thanh toán xong).' },
      { name: 'Giá đã bao gồm thuế', detail: 'Đánh dấu khi đơn giá trên sản phẩm/đơn hàng đã gồm sẵn thuế; hệ thống sẽ tách phần thuế ra khỏi giá thay vì cộng thêm.' }
    ],
    examples: [
      'Chọn thuế trên dòng đơn bán không thấy mức thuế vừa tạo: mức đó đang để “Áp dụng cho” là Mua hàng — sửa lại thành Bán hàng.',
      'Sửa tên thuế mà sợ mất phân bổ cũ: cứ để trống Tài khoản thuế khi lưu, hệ thống giữ nguyên phân bổ hiện tại.',
      'Thuế nhóm hiển thị trống giá trị ở danh sách là đúng thiết kế — giá trị nhóm suy từ các thuế con, không nhập tay.'
    ],
    related: ['F-10', 'F-17', 'F-18']
  },
  {
    code: 'F-09',
    anchor: 'danh-muc-san-pham',
    title: 'Danh mục sản phẩm',
    icon: 'tabler-category',
    route: '/demo/danhmuc',
    menuPath: 'Kho → Danh mục',
    purpose:
      'Cây danh mục sản phẩm kèm cấu hình kế toán/định giá mặc định theo danh mục: tài khoản doanh thu, chi phí, định giá tồn kho, sổ nhật ký kho, phương pháp giá vốn. Sản phẩm thuộc danh mục nào sẽ kế thừa cấu hình của danh mục đó khi chưa khai riêng.',
    when: ['Cần thêm nhóm hàng mới (ví dụ Thiết bị → Laptop)', 'Cần xem cấu hình tài khoản mặc định của một nhóm hàng', 'Cần đổi phương pháp định giá (bình quân, FIFO…) cho cả nhóm'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiển thị các danh mục. Trang này không có công tắc “Đã lưu trữ” vì danh mục không có trạng thái lưu trữ.' },
      { title: 'Tạo danh mục', detail: 'Bấm nút Tạo mới, nhập Tên (bắt buộc) và Danh mục cha (nếu có), chuyển sang tab Kế toán để chọn các tài khoản/sổ mặc định, rồi bấm Lưu ở header.' },
      { title: 'Sửa danh mục', detail: 'Bấm vào dòng, sửa ở tab Thông tin chung hoặc Kế toán rồi bấm Lưu — nút Lưu lưu cả hai tab cùng lúc. Danh mục cha không được chọn chính nó.' }
    ],
    rules: [
      'Thay đổi cấu hình danh mục ảnh hưởng tới cách hạch toán mặc định của sản phẩm trong nhóm — hãy kiểm tra kỹ trước khi sửa tài khoản.',
      'Các trường ngoài form (biến động tồn kho, tài khoản trung gian…) được giữ nguyên khi lưu, không bị mất.'
    ],
    limits: ['Chưa có chức năng xoá danh mục trên giao diện (danh mục sai cần để nguyên hoặc đổi tên).'],
    prerequisites: ['Các tài khoản doanh thu, chi phí, định giá tồn kho và sổ nhật ký kho dự định gán mặc định phải đã có trong Hệ thống tài khoản (F-05) và Sổ nhật ký (F-07).'],
    outcome: 'Sản phẩm thuộc danh mục này kế thừa cấu hình kế toán mặc định khi chưa khai riêng ở hồ sơ sản phẩm. Đổi cấu hình danh mục ảnh hưởng tới cách hạch toán mặc định của cả nhóm hàng, nhưng không tự sửa các chứng từ đã lập trước đó.',
    actions: [
      { status: 'Mọi danh mục', actions: 'Mở chi tiết để sửa tên, danh mục cha và cấu hình kế toán rồi Lưu. Trang này không có lưu trữ/xoá và không có công tắc đã-lưu-trữ vì danh mục không có trạng thái ngừng dùng.' }
    ],
    fields: [
      { name: 'Tên danh mục', detail: 'Bắt buộc. Tên hiển thị và được chọn khi khai báo sản phẩm.' },
      { name: 'Danh mục cha', detail: 'Chọn nhóm lớn hơn bao chứa danh mục này (ví dụ Thiết bị → Laptop). Danh sách chọn tự loại chính danh mục đang sửa nên không thể chọn chính nó làm cha.' },
      { name: 'Tab Kế toán — Tài khoản doanh thu / chi phí / định giá tồn kho', detail: 'Tài khoản mặc định cho nghiệp vụ bán, giá vốn và ghi nhận tồn kho của các sản phẩm trong nhóm khi sản phẩm chưa khai riêng.' },
      { name: 'Tab Kế toán — Sổ nhật ký kho', detail: 'Sổ nhật ký mặc định dùng cho các bút toán liên quan kho của nhóm hàng.' },
      { name: 'Tab Kế toán — Phương pháp giá vốn', detail: 'Tiêu chuẩn, FIFO (nhập trước xuất trước), Bình quân hoặc Bình quân gia quyền — cách tính giá trị hàng xuất kho/tồn cuối kỳ của nhóm.' },
      { name: 'Tab Kế toán — Định giá (periodic / real_time)', detail: 'Quyết định khi nào giá trị tồn kho vào sổ (tài khoản 152): “Định kỳ cuối kỳ” (periodic) — nhập kho không sinh bút toán, hoá đơn mua ghi chi phí 632 toàn giá, hoá đơn bán không có dòng giá vốn COGS, và 152 chỉ được đưa về đúng tồn thật khi chốt kỳ (closing, Luồng I); giữa kỳ 152 thấp hơn tồn thật là bình thường chứ không phải lỗi. “Theo thời gian thực” (real_time) — hoá đơn mua ghi Nợ 152 ngay, hoá đơn bán sinh cặp giá vốn Nợ 632/Có 152 lúc Ghi sổ (ở nháp chưa có COGS). Chọn sai mục này là nguyên nhân phổ biến khiến sổ kho không khớp kỳ vọng giữa kỳ. Chế độ này đặt theo danh mục sản phẩm; sản phẩm chưa khai riêng sẽ rơi xuống mặc định của công ty rồi tới periodic.' }
    ],
    examples: [
      'Cần thêm nhóm hàng mới: tạo danh mục con dưới nhóm cha phù hợp, sang tab Kế toán chọn sẵn tài khoản/sổ/phương pháp, rồi Lưu một lần cho cả hai tab.',
      'Danh mục gõ nhầm tên không xoá được: đổi lại tên cho đúng (trang này không có chức năng xoá danh mục).',
      'Sổ 152 giữa kỳ thấp hơn giá trị tồn thật: kiểm tra nhóm hàng đang để Định kỳ cuối kỳ (periodic) hay Theo thời gian thực (real_time) trước khi kết luận sai sổ — nhánh periodic chỉ khớp tồn thật sau khi chốt kỳ (Luồng I), còn nhánh real_time phải đã thấy Nợ 152 trên hoá đơn mua và Có 152 trên hoá đơn bán đã ghi sổ.'
    ],
    related: ['F-10', 'F-19', 'F-20']
  },
  {
    code: 'F-10',
    anchor: 'san-pham',
    title: 'Sản phẩm',
    icon: 'tabler-package',
    route: '/demo/sanpham',
    menuPath: 'Kho → Sản phẩm',
    purpose:
      'Hồ sơ sản phẩm/vật tư: tên, mã nội bộ, mã vạch, loại, danh mục, đơn vị, giá bán, giá vốn, thuế bán/thuế mua, theo dõi tồn kho và số lượng tồn. Đây là dữ liệu gốc cho đơn mua, đơn bán, phiếu kho và hoá đơn.',
    when: ['Cần thêm hàng hoá/dịch vụ mới để đưa vào đơn hàng', 'Cần cập nhật giá bán/giá vốn/thuế của sản phẩm', 'Cần xem nhanh tồn kho hiện có, sắp nhập, sắp xuất của một mặt hàng'],
    steps: [
      { title: 'Tìm và xem danh sách', detail: 'Gõ tên/mã vào ô tìm kiếm; bật “Đã lưu trữ” để xem sản phẩm đã ngừng dùng. Bảng hiển thị Tên, Mã, Loại, Danh mục, Giá bán, Giá vốn và Trạng thái.' },
      { title: 'Tạo sản phẩm', detail: 'Bấm Tạo mới, nhập Tên và các thông tin ở tab Thông tin chung (Loại, Danh mục, Đơn vị, Giá bán, Thuế bán, Giá vốn, Thuế mua), bật công tắc Bán được/Mua được và Theo dõi tồn kho ở tab Tồn kho nếu cần, rồi bấm Lưu.' },
      { title: 'Sửa giá/thuế', detail: 'Mở chi tiết sản phẩm, sửa Giá bán/Giá vốn hoặc chọn lại Thuế bán/Thuế mua rồi bấm Lưu. Thuế chỉ được gửi kèm khi hệ thống đã tải được danh sách thuế hiện tại — nếu chưa tải xong, hãy chờ vài giây rồi lưu lại để không mất thuế cũ.' },
      { title: 'Xem tồn kho', detail: 'Ở tab Tồn kho, hệ thống hiển thị 4 ô chỉ đọc: hiện có, dự kiến, sắp nhập, sắp xuất. Số liệu được tính lại từ tồn kho thực tế mỗi lần mở chi tiết.' },
      { title: 'Lưu trữ sản phẩm', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận. Sản phẩm chuyển sang đã lưu trữ trên cả biến thể lẫn mẫu sản phẩm.' },
      { title: 'Theo dõi thao tác của mình', detail: 'Panel “Lịch sử trên trang” bên phải ghi lại các thao tác bạn vừa làm trên trang Sản phẩm (tìm kiếm, lưu, lưu trữ…). Kéo viền dọc để chỉnh độ rộng panel; đóng bằng nút X và mở lại bằng nút icon ở góc phải hàng tiêu đề.' }
    ],
    rules: [
      'Tên hiển thị ở header chi tiết chỉ gồm tên sản phẩm; khi chưa tải xong sẽ hiện “Chi tiết sản phẩm”.',
      'Giá vốn bình quân (avg_cost) được hệ thống giữ lại khi lưu — không tự ý nhập đè.',
      'Số lượng hiện có ở tab Thông tin chung là chỉ đọc (đang ở chế độ sửa mới hiện) — muốn thay đổi tồn kho phải qua phiếu nhập/xuất kho.'
    ],
    lifecycle: ['Đang dùng', 'Đã lưu trữ'],
    limits: [
      'Một số trường ngoài danh mục hệ thống chưa đưa vào form (đơn vị mua, chính sách hoá đơn, mô tả bán/mua).',
      'Chưa quy đổi đơn vị tính tồn kho — tồn được tính theo đơn vị của sản phẩm.'
    ],
    prerequisites: ['Danh mục sản phẩm (F-09) và các mức thuế bán/mua (F-08) phải đã khai báo trước để chọn. Nếu hàng có theo dõi lô/serial, quyết định ngay từ đầu ở tab Tồn kho.'],
    outcome: 'Sản phẩm dùng được ngay trên đơn mua, đơn bán, phiếu nhập và phiếu giao. Giá bán/giá vốn trên đơn mới lấy theo hồ sơ hiện tại; sửa giá/thuế của sản phẩm không tự sửa các đơn và hoá đơn đã lập trước đó. Tồn kho của sản phẩm chỉ thay đổi qua phiếu nhập/xuất đã xác nhận, không sửa tay ở trang này.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết sửa mọi tab rồi bấm Lưu; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Ẩn khỏi ô chọn sản phẩm của chứng từ mới; xem lại khi bật “Hiển thị đã lưu trữ”, bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Tên sản phẩm', detail: 'Bắt buộc. Tiêu đề trang chi tiết chỉ hiện tên sản phẩm; khi chưa tải xong sẽ hiện “Chi tiết sản phẩm”.' },
      { name: 'Mã vạch', detail: 'Chỉ xem — hiện từ dữ liệu sẵn có, chưa sửa được qua form này (dòng trợ giúp ngay dưới ô sẽ ghi rõ).' },
      { name: 'Mã nội bộ, Loại, Danh mục, Đơn vị tính', detail: 'Mã nội bộ dùng tra cứu trên đơn/phiếu; Loại gồm Hàng hoá lưu kho, Hàng tiêu hao và Dịch vụ (dịch vụ không vào kho); Danh mục quyết định cấu hình kế toán mặc định; Đơn vị tính là đơn vị số lượng của sản phẩm.' },
      { name: 'Giá bán và Thuế bán hàng', detail: 'Giá bán là mức niêm yết dùng khi đơn để trống đơn giá phía bán; Thuế bán hàng chọn được nhiều mức và chỉ dùng được khi danh sách thuế hiện tại đã tải xong — dòng “Chuỗi thuế hiện tại trên sản phẩm” cho biết sản phẩm đang gắn thuế nào. Thuế chỉ được gửi kèm lúc lưu khi danh sách thuế đã tải được, để không vô tình xoá thuế cũ; nếu ô thuế trống bất thường, chờ vài giây rồi mở lại trang.' },
      { name: 'Giá vốn và Thuế mua hàng', detail: 'Giá vốn chuẩn dùng khi đơn mua để trống đơn giá phía mua; Thuế mua hàng tương tự thuế bán ở phía mua. Giá vốn bình quân được hệ thống giữ lại khi lưu — không nhập đè.' },
      { name: 'Cho phép bán / Mua được', detail: 'Công tắc quyết định sản phẩm có xuất hiện trong ô chọn sản phẩm của đơn bán và đơn mua tương ứng hay không.' },
      { name: 'Số lượng hiện có trong kho', detail: 'Chỉ đọc, chỉ hiện ở chế độ sửa (cuối tab Thông tin chung và ở tab Tồn kho). Muốn tăng/giảm tồn phải qua phiếu nhập kho hoặc phiếu giao đã xác nhận.' },
      { name: 'Tab Tồn kho — Theo dõi tồn kho', detail: 'Ô chọn gồm Không theo dõi, Theo lô và Theo số sê-ri. Chọn Theo lô/Theo số sê-ri thì mỗi lần nhập/giao xuất phải nhập mã lô hoặc số sê-ri cho dòng đó.' },
      { name: 'Tab Tồn kho — 4 ô số lượng', detail: 'Hiện có, Dự kiến, Sắp nhập, Sắp xuất — tất cả chỉ đọc, được tính lại từ phiếu kho thực tế mỗi lần mở. “Dự kiến” gồm cả hàng sắp nhập trừ hàng sắp xuất.' },
      { name: 'Tab Kế toán — Tài khoản doanh thu / chi phí', detail: 'Tài khoản riêng của sản phẩm; để trống sẽ dùng mặc định theo danh mục sản phẩm.' }
    ],
    examples: [
      'Sản phẩm không hiện trong ô chọn của đơn bán: kiểm tra công tắc Cho phép bán đang bật chưa, và sản phẩm chưa bị lưu trữ.',
      'Cần xem nhanh còn bao nhiêu hàng trong kho: mở chi tiết, tab Tồn kho — ô Hiện có là số thật, ô Dự kiến tính cả phiếu sắp nhập/sắp xuất chưa xác nhận.',
      'Đổi thuế bán của sản phẩm xong mà đơn cũ không đổi: đó là đúng thiết kế — thuế trên đơn được chốt khi lập đơn, chỉ đơn mới dùng thuế hiện tại của sản phẩm.'
    ],
    impacts: [
      'Danh mục sản phẩm (F-09): cây danh mục chứa cấu hình kế toán/định giá mặc định theo ngành hàng — sản phẩm thuộc danh mục nào thì các chứng từ của nó kế thừa tài khoản mặc định đó khi hạch toán.',
      'Đơn mua/bán (F-17/F-18): dòng đơn chọn sản phẩm ở đây và kéo theo giá chuẩn/giá bán cùng thuế bán/mua đã khai — khai sai giá vốn/thuế ở sản phẩm là sai đồng loạt mọi đơn dùng sản phẩm đó.',
      'Phiếu nhập/giao kho (F-19/F-20): tồn kho hiện có ở tab Tồn kho của sản phẩm là đối chiếu của các phiếu đã xác nhận; sản phẩm bật theo dõi lot/serial thì bắt buộc nhập mã lô/sê-ri khi xác nhận phiếu.',
      'Hoá đơn (F-22/F-23 qua Bút toán F-04): dòng hàng hoá trên hoá đơn là dòng của sản phẩm này với thuế/đơn giá đã chốt lúc lập hoá đơn từ đơn bán/mua.'
    ],
    scenario:
      'Ví dụ sản phẩm Laptop: thuộc Danh mục Thiết bị (F-09) với tài khoản doanh thu/chi phí mặc định theo danh mục, thuế bán và thuế mua đều 10% (F-08), giá bán niêm yết 14.000.000. Báo giá bán chọn Laptop (F-18) là dòng đơn tự mang giá bán và thuế bán đã khai; giao hàng xác nhận (F-20) trừ tồn kho ở tab Tồn kho của sản phẩm; lập hoá đơn (F-22) dòng Laptop tính thuế 10% trên hoá đơn. Đổi giá bán ở sản phẩm chỉ ảnh hưởng các đơn lập sau thời điểm đổi.',
    related: ['F-09', 'F-17', 'F-18', 'F-19', 'F-20']
  },

  // ── Mua hàng & nhập kho ────────────────────────────────────────────────────
  {
    code: 'F-17',
    anchor: 'yeu-cau-bao-gia',
    title: 'Yêu cầu báo giá (đơn mua)',
    icon: 'tabler-file-text',
    route: '/demo/yeucaubaogia',
    menuPath: 'Mua hàng → Yêu cầu báo giá',
    purpose:
      'Quản lý yêu cầu báo giá/đơn mua hàng: từ bản nháp (RFQ) gửi nhà cung cấp, xác nhận thành đơn mua, sinh phiếu nhập kho và hoá đơn mua hàng (bill).',
    when: ['Cần mua hàng hoá/dịch vụ từ nhà cung cấp', 'Cần gửi RFQ để nhà cung cấp báo giá rồi chốt đơn', 'Cần tạo hoá đơn mua từ đơn đã xác nhận'],
    steps: [
      { title: 'Tạo yêu cầu báo giá', detail: 'Bấm Tạo mới, chọn Nhà cung cấp (bắt buộc) và Ngày đặt hàng, thêm dòng sản phẩm (chọn sản phẩm, số lượng; đơn giá để trống hệ thống sẽ lấy giá nhà cung cấp/giá chuẩn), chọn thuế mua cho từng dòng rồi bấm Lưu.' },
      { title: 'Gửi RFQ', detail: 'Ở chi tiết bản nháp, bấm Gửi RFQ (icon máy bay giấy). Trạng thái chuyển sang “Đã gửi”.' },
      { title: 'Yêu cầu phê duyệt / Phê duyệt', detail: 'Khi quy trình yêu cầu duyệt, bấm Yêu cầu phê duyệt (icon đồng hồ); người duyệt bấm Phê duyệt (icon người dùng tích) — hệ thống sẽ tạo phiếu nhập kho chờ ở kho. Ở trạng thái này form bị khoá sửa.' },
      { title: 'Xác nhận đơn hàng', detail: 'Bấm Xác nhận đơn hàng (icon tích) ở bản nháp/đã gửi. Đơn chuyển thành đơn mua hàng và phiếu nhập kho được sinh tự động (xem F-19).' },
      { title: 'Tạo hoá đơn mua', detail: 'Trên đơn đã xác nhận còn chờ hoá đơn, bấm Tạo hoá đơn mua (icon hoá đơn). Hệ thống mở thẳng chứng từ BILL ở trang Bút toán (F-23).' },
      { title: 'Huỷ / Đặt lại nháp / Xoá', detail: 'Bấm Hủy (icon cấm) và xác nhận để huỷ đơn. Đơn đã huỷ có thể Đặt lại nháp (icon mũi tên ngược) để làm lại, hoặc Xoá hẳn (thùng rác) — xoá chỉ hiện với đơn đã huỷ.' }
    ],
    lifecycle: ['RFQ (nháp)', 'Đã gửi', 'Cần phê duyệt', 'Đơn mua hàng (đã xác nhận)', 'Đã huỷ'],
    rules: [
      'Chỉ sửa được khi ở trạng thái nháp/đã gửi — các trạng thái sau bị khoá form bảo vệ dữ liệu.',
      'Thuế trên dòng phải là thuế mua hàng; hệ thống lọc sẵn và tính lại thuế/tổng khi lưu.',
      'Tổng tiền khi đang sửa là tổng dự kiến (số lượng × đơn giá); thuế và tổng chính thức do hệ thống tính khi lưu.',
      'Tab “Chứng từ liên quan” liệt kê hoá đơn mua và phiếu nhập kho của đơn — bấm dòng để mở chứng từ tương ứng.'
    ],
    limits: [
      'Chưa có giảm giá trên dòng, điều kiện thanh toán, người mua hàng, khoá đơn (lock).',
      'Huỷ đơn đã xác nhận không huỷ kèm phiếu nhập kho đã sinh.'
    ],
    prerequisites: ['Nhà cung cấp, sản phẩm và thuế mua hàng phải đã có trong dữ liệu hệ thống để chọn (danh mục đối tác/sản phẩm/thuế là dữ liệu nền do quản trị khai báo; trang này không tạo mới nhà cung cấp/sản phẩm ngay trên đơn).'],
    outcome: 'Khi đơn được Xác nhận (hoặc Phê duyệt sau bước cần duyệt), hệ thống tự sinh Phiếu nhập kho ở trạng thái nháp chờ kho nhập thực tế, đồng thời đơn chuyển sang trạng thái chờ hoá đơn. Chỉ phần hàng đã nhập thực tế trên phiếu kho mới lập được hoá đơn mua; phần chưa nhập chưa hoá đơn được.',
    actions: [
      { status: 'RFQ (nháp)', actions: 'Lưu (đĩa mềm) • Gửi RFQ • Yêu cầu phê duyệt • Xác nhận đơn hàng • Huỷ' },
      { status: 'Đã gửi', actions: 'Lưu • Yêu cầu phê duyệt • Xác nhận đơn hàng • Huỷ — Gửi lại không cần vì đã gửi rồi' },
      { status: 'Cần phê duyệt', actions: 'Phê duyệt đơn hàng (xác nhận luôn và sinh phiếu nhập nháp) • Huỷ — toàn bộ form bị khoá sửa ở trạng thái này' },
      { status: 'Đơn mua hàng (đã xác nhận)', actions: 'Tạo hoá đơn mua (khi còn phần đã nhận chưa lập hoá đơn) • Huỷ — không sửa được dòng nữa' },
      { status: 'Đã huỷ', actions: 'Đặt lại nháp để làm lại từ đầu • Xoá hẳn (chỉ hiện ở trạng thái này)' }
    ],
    fields: [
      { name: 'Nhà cung cấp', detail: 'Bắt buộc. Thuế trên từng dòng được ánh xạ lại theo cấu hình của nhà cung cấp khi lưu nên thuế có thể tự đổi sang mức tương đương theo nhà cung cấp — đó là đúng quy tắc, không phải lỗi.' },
      { name: 'Ngày đặt hàng', detail: 'Ngày lập/yêu cầu đơn; dùng để lọc danh sách theo khoảng ngày đặt hàng.' },
      { name: 'Dòng sản phẩm — Số lượng, Đơn vị, Đã nhận, Đã lập hoá đơn', detail: 'Ba cột tiến độ chỉ đọc cho biết đơn đã đi tới đâu: đã nhận bao nhiêu trên phiếu kho, đã lập hoá đơn bao nhiêu. Chỉ sửa được khi đơn ở nháp/đã gửi.' },
      { name: 'Dòng sản phẩm — Đơn giá', detail: 'Để trống được: hệ thống lấy giá nhà cung cấp nếu có, không thì giá chuẩn của sản phẩm — tuyệt đối không lấy giá bán. Khi đang sửa, tổng trước thuế hiển thị là tổng dự kiến (số lượng × đơn giá); thuế và tổng chính thức chỉ hiện sau khi Lưu.' },
      { name: 'Dòng sản phẩm — Thuế', detail: 'Chỉ chọn được thuế mua hàng (hệ thống đã lọc sẵn phía mua cho bạn).' },
      { name: 'Tab Thông tin khác', detail: 'Ngày phê duyệt, Trạng thái hoá đơn, Trạng thái nhận hàng — đều chỉ đọc, dùng để theo dõi tiến độ thay cho việc mở từng chứng từ con.' },
      { name: 'Tab Chứng từ liên quan', detail: 'Liệt kê hoá đơn mua và phiếu nhập kho của đơn; bấm dòng hoá đơn mở chứng từ ở trang Bút toán, bấm dòng phiếu kho mở chi tiết phiếu nhập.' }
    ],
    examples: [
      'Bấm Tạo hoá đơn mua nhưng hệ thống báo không có phần để lập hoá đơn: hàng chưa được nhập thực tế trên phiếu nhập kho (kể cả khi đơn đã xác nhận) — hãy nhập kho trước theo F-19.',
      'Đơn đã xác nhận bị huỷ mà phiếu nhập nháp vẫn còn: huỷ đơn không tự huỷ kèm phiếu kho đã sinh — vào Phiếu nhập kho huỷ phiếu đó nếu không còn cần.',
      'Cần sửa số lượng/đơn giá sau khi đơn đã Cần phê duyệt: form đang khoá ở trạng thái này; hãy để cấp duyệt xử lý xong (phê duyệt hoặc huỷ để đặt lại nháp rồi sửa).'
    ],
    impacts: [
      'Phiếu nhập kho (F-19): xác nhận/phê duyệt đơn tự sinh phiếu nhập ở trạng thái nháp/chờ — nhập thiếu thì phiếu gốc chuyển Hoàn thành một phần và có phiếu chờ (backorder) cho phần còn lại; đơn hiện trạng thái nhận hàng tương ứng.',
      'Hoá đơn mua hàng (F-23, chi tiết ở Bút toán F-04): Tạo hoá đơn mua chỉ lập hoá đơn cho phần đã nhận thực tế và chưa lập hoá đơn — nhập kho chưa xong thì hoá đơn cũng chỉ tới phần đã nhập.',
      'Sản phẩm và Thuế (F-10/F-08): đơn giá trống lúc tạo đơn được hệ thống lấy giá nhà cung cấp/giá chuẩn của sản phẩm và thuế mua của dòng map qua cấu hình đối tác khi lưu — đổi giá/thuế ở sản phẩm là đổi đề xuất cho các đơn lập sau.',
      'Thanh toán (F-21): hoá đơn mua đã ghi sổ là đầu vào để tạo chứng từ chi tiền nhà cung cấp, đối soát xong thì đơn/bill cùng chuyển trạng thái thanh toán theo.'
    ],
    scenario:
      'Ví dụ luồng mua một lô Laptop: RFQ gồm 30 máy đơn giá 11.000.000 thuế mua 10% → Gửi RFQ → Xác nhận đơn: hệ thống sinh Phiếu nhập kho chờ. Kho nhập đủ 30 máy và xác nhận phiếu (tồn kho tăng, đơn hiện đã nhận đủ) → Tạo hoá đơn mua sinh BILL 363.000.000 (330.000.000 + thuế 10%) mở ở trang Bút toán → Ghi sổ BILL → trả tiền ở Chứng từ thanh toán (F-21) đối soát trọn, BILL chuyển Đã thanh toán. Nếu kho chỉ nhập 20 máy lần đầu, hoá đơn lần đầu chỉ tới 20 máy và phần 10 máy còn lại chờ backorder để lập hoá đơn sau.',
    related: ['F-19', 'F-23', 'F-10', 'F-08', 'F-04']
  },
  {
    code: 'F-19',
    anchor: 'phieu-nhap-kho',
    title: 'Phiếu nhập kho',
    icon: 'tabler-login',
    route: '/demo/receipts',
    menuPath: 'Kho → Phiếu nhập kho',
    purpose:
      'Xử lý phiếu nhập kho sinh tự động từ đơn mua đã xác nhận: nhập số lượng thực nhận từng dòng (kèm mã lô/serial nếu theo dõi), xác nhận để ghi tăng tồn kho, hoặc huỷ/trả hàng khi sai.',
    when: ['Hàng từ nhà cung cấp đã về kho cần nhập thực tế', 'Nhận thiếu một phần và cần tạo phiếu chờ phần còn lại (backorder)', 'Nhập sai cần trả hàng lại cho nhà cung cấp'],
    steps: [
      { title: 'Mở phiếu cần nhập', detail: 'Ở danh sách, tìm theo số phiếu/nhà cung cấp, lọc trạng thái và khoảng ngày dự kiến. Bấm vào dòng — cột Đơn mua cho phép mở thẳng chi tiết đơn mua (F-17).' },
      { title: 'Nhập số lượng thực nhận', detail: 'Ở tab Chứng từ, cột “Đã thực hiện” mặc định bằng số lượng yêu cầu — sửa xuống nếu nhận thiếu. Với sản phẩm theo dõi lot/serial, nhập mã lô/serial cho từng dòng nhận > 0.' },
      { title: 'Xác nhận phiếu', detail: 'Bấm Xác nhận phiếu (icon tích) và xác nhận trong hộp thoại. Nếu có dòng nhận một phần, bật công tắc tạo backorder để hệ thống sinh phiếu chờ phần còn lại. Phiếu chuyển sang Hoàn thành, tồn kho tăng và đơn mua cập nhật “đã nhận”.' },
      { title: 'Huỷ phiếu', detail: 'Bấm Hủy phiếu (icon cấm) và xác nhận. Chỉ huỷ được phiếu chưa hoàn thành/chưa huỷ.' },
      { title: 'Trả hàng', detail: 'Trên phiếu đã hoàn thành, bấm Trả hàng, nhập số lượng trả từng dòng (không quá số đã nhập), rồi Tạo phiếu trả hàng — hệ thống mở phiếu giao trả ngược (F-20) hoặc xác nhận luôn nếu bật công tắc xác nhận ngay.' }
    ],
    lifecycle: ['Nháp', 'Chờ xử lý', 'Sẵn sàng', 'Hoàn thành', 'Đã huỷ'],
    rules: [
      'Số lượng thực hiện phải từ 0 đến số lượng yêu cầu; dòng theo dõi lot/serial nhận > 0 bắt buộc nhập mã: hàng theo lô nhập một mã lô cho dòng, hàng theo số sê-ri nhập các số sê-ri trong đúng một ô của dòng, cách nhau bởi dấu phẩy hoặc khoảng trắng (mỗi số sê-ri ứng với một sản phẩm).',
      'Phiếu đã hoàn thành không sửa trực tiếp — muốn điều chỉnh phải dùng nghiệp vụ Trả hàng tạo phiếu ngược.',
      'Phiếu chỉ sinh tự động khi xác nhận đơn mua nên không có nút Tạo mới/sửa nhà cung cấp, ngày, kho trên form.'
    ],
    limits: [
      'Chưa có đặt giữ chỗ thủ công (Reserve), đóng gói kiện chi tiết, in nhãn phiếu.',
      'Chuyển kho nội bộ chưa có trang riêng (mở trực tiếp phiếu nội bộ theo đúng loại của nó nếu có liên kết).'
    ],
    prerequisites: ['Phiếu nhập chỉ sinh tự động khi đơn mua được xác nhận/phê duyệt (F-17) — không tạo mới phiếu nhập tay ở trang này. Cần tồn kho đích còn trống để nhập hàng vào đúng kho.'],
    outcome: 'Xác nhận phiếu ghi tăng tồn kho ở kho đích, cộng số đã nhận lên đơn mua và có thể sinh phiếu chờ (backorder) cho phần chưa nhập. Chỉ phần đã nhập thực tế mới lập được hoá đơn mua. Phiếu đã hoàn thành không sửa trực tiếp được — sửa sai bằng nghiệp vụ Trả hàng tạo phiếu giao trả ngược.',
    actions: [
      { status: 'Nháp / Chờ xử lý / Sẵn sàng', actions: 'Sửa số “Đã thực hiện” và lot/serial ngay trên bảng dòng • Xác nhận phiếu • Huỷ phiếu' },
      { status: 'Hoàn thành', actions: 'Trả hàng (tạo phiếu giao trả ngược — mở luôn ở F-20 hoặc xác nhận luôn nếu bật công tắc) — không sửa số lượng trực tiếp' },
      { status: 'Đã huỷ', actions: 'Chỉ xem — không nhập/ghi tồn được nữa' }
    ],
    fields: [
      { name: 'Số lượng yêu cầu và Đã thực hiện', detail: '“Đã thực hiện” mặc định bằng yêu cầu, sửa xuống khi nhận thiếu (để trống hoặc 0 là chưa xử lý dòng đó trong lần này). Không vượt quá số lượng yêu cầu.' },
      { name: 'Lot / Serial', detail: 'Chỉ hiện ô nhập với sản phẩm bật theo dõi: theo lô nhập một mã lô; theo số sê-ri nhập các số trong đúng một ô, cách nhau bằng dấu phẩy hoặc khoảng trắng. Dòng có thực hiện lớn hơn 0 mà thiếu mã sẽ bị chặn khi xác nhận.' },
      { name: 'Nhà cung cấp, Đơn mua, Kho nguồn/đích, Ngày dự kiến', detail: 'Đều chỉ đọc trên form vì phiếu sinh từ đơn mua. Bấm số Đơn mua để mở chi tiết đơn gốc; trường “Phiếu gốc” xuất hiện khi đây là phiếu chờ hoặc phiếu trả của một phiếu trước.' },
      { name: 'Tab Thông tin khác', detail: 'Loại phiếu, trạng thái, đặc tính phiếu (thường/backorder/trả hàng) và các ngày — chỉ đọc, giúp phân biệt phiếu gốc với phiếu chờ/phiếu trả phát sinh sau.' }
    ],
    examples: [
      'Nhận thiếu một phần: sửa “Đã thực hiện” xuống số thật, khi xác nhận bật “tạo phiếu chờ cho phần chưa thực hiện” — phần còn thiếu tự thành phiếu nhập chờ riêng để nhập tiếp sau.',
      'Nhập nhầm số lượng khi phiếu đã Hoàn thành: không sửa trực tiếp được — dùng Trả hàng trên phiếu đó để đưa hàng ngược lại nhà cung cấp bằng phiếu giao trả.',
      'Mở phiếu thấy thiếu dòng hàng hoặc thiếu dữ liệu bất thường: liên hệ quản trị hệ thống kiểm tra lại dữ liệu phiếu — đừng tự nhập bù bằng bút toán kho vì sẽ làm lệch tồn.'
    ],
    related: ['F-17', 'F-20', 'F-10']
  },

  // ── Bán hàng & xuất kho ────────────────────────────────────────────────────
  {
    code: 'F-18',
    anchor: 'bao-gia',
    title: 'Báo giá (đơn bán)',
    icon: 'tabler-tag',
    route: '/demo/baogia',
    menuPath: 'Bán hàng → Báo giá',
    purpose:
      'Quản lý báo giá/đơn bán hàng: từ báo giá nháp gửi khách hàng, xác nhận thành đơn bán, sinh phiếu giao hàng và hoá đơn bán hàng (INV). Dòng phân mục/ghi chú và dòng tuỳ chọn được giữ nguyên không sửa trên form.',
    when: ['Cần báo giá cho khách hàng một lô hàng/dịch vụ', 'Khách đồng ý và cần chốt thành đơn bán để giao hàng', 'Cần lập hoá đơn bán từ đơn đã xác nhận'],
    steps: [
      { title: 'Tạo báo giá', detail: 'Bấm Tạo mới, chọn Khách hàng (bắt buộc) và Ngày đặt hàng, thêm dòng sản phẩm (số lượng; đơn giá để trống hệ thống sẽ lấy theo bảng giá/giá niêm yết), chọn thuế bán rồi bấm Lưu.' },
      { title: 'Gửi báo giá', detail: 'Bấm Gửi (icon máy bay giấy) ở bản nháp để chuyển sang “Đã gửi”.' },
      { title: 'Xác nhận đơn bán', detail: 'Bấm Xác nhận (icon tích) ở nháp/đã gửi. Đơn chuyển thành đơn bán hàng và phiếu giao hàng được sinh tự động (xem F-20).' },
      { title: 'Tạo hoá đơn bán hàng', detail: 'Trên đơn đã xác nhận còn chờ hoá đơn, bấm Tạo hoá đơn bán hàng (icon hoá đơn) — hệ thống mở thẳng hoá đơn INV ở trang Bút toán (F-22).' },
      { title: 'Huỷ / Đặt lại / Xoá', detail: 'Bấm Hủy và xác nhận để huỷ; đơn đã huỷ có thể Đặt lại báo giá để sửa lại, hoặc Xoá hẳn (chỉ hiện với báo giá nháp/đã huỷ).' }
    ],
    lifecycle: ['Báo giá (nháp)', 'Đã gửi', 'Đơn bán hàng (đã xác nhận)', 'Đã huỷ'],
    rules: [
      'Chỉ sửa được ở nháp/đã gửi; thuế trên dòng phải là thuế bán hàng, hệ thống tính lại thuế/tổng khi lưu.',
      'Dòng section/note chỉ hiển thị chữ; dòng tuỳ chọn gắn chip “Tuỳ chọn” và không sửa trực tiếp trên form này.',
      'Tab Thông tin khác có công tắc Yêu cầu thanh toán/Yêu cầu chữ ký và ghi chú — chỉ sửa được ở nháp/đã gửi.',
      'Tab “Chứng từ liên quan” liệt kê hoá đơn bán và phiếu giao hàng — bấm dòng để mở chứng từ tương ứng.'
    ],
    limits: [
      'Chưa có chọn bảng giá trên form, chọn người bán/đội bán, giảm giá trên dòng, điều kiện thanh toán.',
      'Huỷ đơn đã xác nhận không huỷ kèm phiếu giao đã tạo.',
      'Dòng hoá đơn liên quan sửa được khi hoá đơn còn Nháp ở tab “Chi tiết hoá đơn” của chính hoá đơn đó (xem Hoá đơn bán hàng F-22 qua Bút toán F-04) — sửa hoá đơn không tự sửa số đã giao trên đơn này.'
    ],
    prerequisites: ['Khách hàng, sản phẩm kèm giá bán và thuế bán phải đã có trong dữ liệu hệ thống để chọn. Hàng lưu kho sắp giao cần có tồn kho (kiểm tra ở Sản phẩm F-10) vì giao hàng sẽ bị chặn khi thiếu tồn.'],
    outcome: 'Khi báo giá được Xác nhận thành đơn bán, hệ thống tự sinh Phiếu giao hàng ở trạng thái nháp chờ kho giao thực tế (chỉ dòng hàng lưu kho mới sinh dòng giao; dòng phân mục/ghi chú và dòng tuỳ chọn không tạo dòng giao). Chỉ phần đã giao thực tế trên phiếu giao mới lập được hoá đơn bán.',
    actions: [
      { status: 'Báo giá (nháp)', actions: 'Lưu • Gửi báo giá • Xác nhận đơn hàng • Huỷ • Xoá hẳn (được xoá ngay ở nháp)' },
      { status: 'Đã gửi', actions: 'Lưu • Xác nhận đơn hàng • Huỷ' },
      { status: 'Đơn bán hàng (đã xác nhận)', actions: 'Tạo hoá đơn bán hàng (khi còn phần đã giao chưa lập hoá đơn) • Huỷ — không sửa được dòng nữa' },
      { status: 'Đã huỷ', actions: 'Đặt lại báo giá để làm lại • Xoá hẳn' }
    ],
    fields: [
      { name: 'Khách hàng', detail: 'Bắt buộc. Thuế trên từng dòng được ánh xạ lại theo cấu hình của khách hàng khi lưu nên thuế có thể tự đổi sang mức tương đương — đó là đúng quy tắc theo cấu hình đối tác.' },
      { name: 'Ngày đặt hàng và Hiệu lực đến', detail: 'Hiệu lực đến là hạn báo giá còn giá trị; ô này ẩn khi báo giá đã thành đơn bán. Sửa được ở nháp/đã gửi.' },
      { name: 'Dòng sản phẩm', detail: 'Sản phẩm, mô tả, số lượng, đơn giá (để trống được — hệ thống lấy giá theo bảng giá cấu hình nếu truyền kèm, không thì giá niêm yết của sản phẩm), thuế bán (chỉ thuế bán hàng, đã lọc sẵn phía bán). Cột Đã giao/Đã lập hoá đơn chỉ đọc cho biết tiến độ của đơn.' },
      { name: 'Dòng phân mục/ghi chú và dòng Tuỳ chọn', detail: 'Dòng phân mục/ghi chú chỉ hiển thị chữ để trình bày báo giá; dòng tuỳ chọn gắn chip “Tuỳ chọn” và không sửa trực tiếp trên form này (giữ nguyên giá trị đã có khi lưu cả đơn).' },
      { name: 'Tab Thông tin khác', detail: 'Công tắc Yêu cầu thanh toán và Yêu cầu chữ ký, Ghi chú (chỉnh được ở nháp/đã gửi); Trạng thái hoá đơn và trạng thái giao hàng chỉ đọc để theo dõi tiến độ.' },
      { name: 'Tab Chứng từ liên quan', detail: 'Liệt kê hoá đơn bán và phiếu giao hàng của đơn; bấm dòng hoá đơn mở chứng từ ở trang Bút toán, bấm dòng phiếu giao mở chi tiết phiếu đúng loại.' }
    ],
    examples: [
      'Bấm Tạo hoá đơn bán hàng nhưng báo không có phần để lập hoá đơn: hàng chưa giao thực tế trên phiếu giao (kể cả khi đơn đã xác nhận) — hãy giao hàng trước theo F-20.',
      'Báo giá nháp lập nhầm không cần nữa: xoá được ngay ở nháp (khác đơn mua phải huỷ trước mới xoá), hoặc bấm Huỷ để giữ lại vết đã huỷ.',
      'Đơn giá để trống mà tổng vẫn lên số: hệ thống đã tự lấy giá niêm yết/bảng giá của sản phẩm — muốn giá riêng cho khách thì nhập tay đơn giá trên dòng trước khi Gửi.'
    ],
    impacts: [
      'Phiếu giao hàng (F-20): xác nhận đơn tự sinh phiếu giao — giao thiếu tồn sẽ bị chặn ở bước giao, giao một phần tạo phiếu chờ (backorder) cho phần còn lại và đơn hiện trạng thái đã giao tương ứng.',
      'Hoá đơn bán hàng (F-22, chi tiết ở Bút toán F-04): Tạo hoá đơn bán chỉ lập hoá đơn cho phần đã giao thực tế và chưa lập hoá đơn — chưa giao thì chưa có căn cứ lập hoá đơn cho phần đó.',
      'Sản phẩm và Thuế (F-10/F-08): giá bán/thuế bán mặc định của dòng đơn lấy từ sản phẩm lúc lập đơn — đổi giá bán ở sản phẩm không đổi các báo giá đã lập trước đó.',
      'Thu tiền (F-21): hoá đơn bán đã ghi sổ là đầu vào để tạo chứng từ thu tiền khách hàng; đối soát đủ thì hoá đơn chuyển Đã thanh toán.'
    ],
    scenario:
      'Ví dụ luồng bán: báo giá gồm 25 Laptop (14.000.000/chiếc) và 47 Ram (4.800.000/chiếc), thuế GTGT theo dòng hàng → Xác nhận thành đơn bán, hệ thống sinh Phiếu giao hàng. Giao đủ và xác nhận phiếu (tồn kho bị trừ) → Tạo hoá đơn bán sinh INV nháp trước thuế 575.600.000, thuế 86.888.000, tổng cộng 662.488.000 mở ở trang Bút toán → Ghi sổ INV → khách trả đủ qua Chứng từ thanh toán (F-21) đối soát trọn, INV chuyển Đã thanh toán. Nếu kho chỉ giao được một phần, hoá đơn lần đầu chỉ tới phần đã giao.',
    related: ['F-20', 'F-22', 'F-10', 'F-08', 'F-04']
  },
  {
    code: 'F-20',
    anchor: 'giao-hang',
    title: 'Giao hàng',
    icon: 'tabler-logout',
    route: '/demo/deliveries',
    menuPath: 'Kho → Giao hàng',
    purpose:
      'Xử lý phiếu giao hàng sinh tự động từ đơn bán đã xác nhận: nhập số lượng đã giao thực tế từng dòng (kèm lot/serial nếu theo dõi), xác nhận để trừ tồn kho, hoặc huỷ/trả hàng.',
    when: ['Cần xuất hàng giao cho khách theo đơn bán', 'Giao thiếu một phần và cần phiếu chờ phần còn lại', 'Khách trả lại hàng đã giao'],
    steps: [
      { title: 'Mở phiếu giao', detail: 'Tìm theo số phiếu/khách hàng, lọc trạng thái và khoảng ngày dự kiến rồi bấm vào dòng. Cột Đơn bán mở thẳng chi tiết Báo giá (F-18).' },
      { title: 'Nhập số đã giao thực tế', detail: 'Ở tab Chứng từ, sửa cột số lượng đã giao từng dòng (mặc định = yêu cầu). Nếu tồn kho không đủ, hệ thống sẽ chặn với thông báo thiếu tồn rõ ràng — hãy nhập bằng hoặc thấp hơn tồn hiện có.' },
      { title: 'Xác nhận phiếu', detail: 'Bấm Xác nhận phiếu (icon tích) và xác nhận. Tồn kho nguồn bị trừ, đơn bán cập nhật đã giao một phần/toàn bộ; giao một phần sẽ tạo backorder nếu bật tuỳ chọn.' },
      { title: 'Huỷ phiếu', detail: 'Bấm Hủy phiếu và xác nhận — chỗ giữ hàng (nếu có) được giải phóng trở lại tồn kho.' },
      { title: 'Trả hàng từ khách', detail: 'Trên phiếu đã giao, bấm Trả hàng, nhập số lượng trả từng dòng rồi tạo phiếu trả — hệ thống mở phiếu nhập trả về kho (F-19).' }
    ],
    lifecycle: ['Nháp', 'Chờ xử lý', 'Sẵn sàng', 'Hoàn thành', 'Đã huỷ'],
    rules: [
      'Số đã giao không vượt quá yêu cầu và không vượt tồn kho hiện có ở kho nguồn.',
      'Dòng theo dõi lot/serial phải nhập mã lô/serial khi giao > 0.',
      'Xác nhận giao hàng không tự động tạo hoá đơn bán — hoá đơn tạo từ đơn bán ở F-18.'
    ],
    limits: [
      'Chưa có chọn đơn vị vận chuyển/phương thức giao, ký nhận giao hàng, phí vận chuyển trên form.'
    ],
    prerequisites: ['Phiếu giao chỉ sinh tự động khi đơn bán được xác nhận (F-18) — không tạo mới phiếu giao tay ở trang này. Hàng phải có tồn kho ở kho nguồn, kể cả hàng theo lô phải có sẵn mã lô đó trong kho.'],
    outcome: 'Xác nhận phiếu trừ tồn kho ở kho nguồn, cộng số đã giao lên đơn bán và có thể sinh phiếu chờ cho phần chưa giao. Giao hàng xong không tự tạo hoá đơn — hoá đơn lập riêng từ đơn bán theo phần đã giao. Phiếu đã giao không sửa trực tiếp được, sửa sai bằng Trả hàng tạo phiếu nhập trả ngược.',
    actions: [
      { status: 'Nháp / Chờ xử lý / Sẵn sàng', actions: 'Sửa số đã giao và lot/serial ngay trên bảng dòng • Xác nhận phiếu • Huỷ phiếu (giải phóng chỗ giữ hàng nếu có)' },
      { status: 'Hoàn thành', actions: 'Trả hàng (tạo phiếu nhập trả về kho — mở luôn ở F-19 hoặc xác nhận luôn nếu bật công tắc)' },
      { status: 'Đã huỷ', actions: 'Chỉ xem — không giao/trừ tồn được nữa' }
    ],
    fields: [
      { name: 'Số lượng yêu cầu và Đã thực hiện (đã giao)', detail: 'Mặc định bằng yêu cầu, sửa xuống khi giao thiếu (để trống hoặc 0 là chưa giao dòng đó trong lần này). Không vượt quá yêu cầu và không vượt tồn kho hiện có ở kho nguồn.' },
      { name: 'Lot / Serial', detail: 'Chỉ hiện ô nhập với sản phẩm bật theo dõi: theo lô nhập một mã lô phải còn tồn trong kho; theo số sê-ri nhập các số trong đúng một ô, cách nhau bằng dấu phẩy hoặc khoảng trắng.' },
      { name: 'Khách hàng, Đơn bán, Kho nguồn/đích, Ngày dự kiến', detail: 'Đều chỉ đọc vì phiếu sinh từ đơn bán. Bấm số Đơn bán để mở chi tiết đơn gốc; trường “Phiếu gốc” xuất hiện khi đây là phiếu chờ/phiếu trả của một phiếu trước.' },
      { name: 'Tab Thông tin khác', detail: 'Loại phiếu, trạng thái, đặc tính phiếu (thường/backorder/trả hàng) và các ngày — chỉ đọc.' }
    ],
    examples: [
      'Xác nhận giao bị chặn vì thiếu tồn: giảm số đã giao xuống bằng tồn hiện có trên Sản phẩm (F-10), giao tiếp phần còn lại bằng phiếu chờ sau khi đã nhập thêm hàng.',
      'Khách trả lại hàng đã giao: dùng Trả hàng trên phiếu giao đã hoàn thành để tạo phiếu nhập trả đưa hàng về kho — không sửa số trên phiếu giao cũ.',
      'Giao một phần rồi muốn giao nốt: khi xác nhận lần đầu hãy bật tạo phiếu chờ; phần còn lại nằm trên phiếu chờ riêng, mở phiếu đó và giao tiếp như bình thường.'
    ],
    related: ['F-18', 'F-19', 'F-10']
  },

  // ── Kế toán & thanh toán ───────────────────────────────────────────────────
  {
    code: 'F-04',
    anchor: 'but-toan',
    title: 'Bút toán (journal entries)',
    icon: 'tabler-receipt',
    route: '/accounting/entries',
    menuPath: 'Kế toán → Nghiệp vụ → Bút toán',
    purpose:
      'Quản lý bút toán sổ nhật ký thủ công và xem chi tiết mọi chứng từ kế toán (gồm cả hoá đơn INV/BILL, bút toán thanh toán…) ở dạng sổ cái: sửa dòng khi nháp, kiểm tra cân bằng Nợ = Có, ghi sổ/huỷ/đưa-về-nháp theo vòng đời chuẩn.',
    when: ['Cần hạch toán thủ công một nghiệp vụ (kết chuyển, phân bổ, điều chỉnh…)', 'Cần xem lại dòng hạch toán của một hoá đơn/chứng từ thanh toán', 'Cần đưa một chứng từ đã ghi sổ về nháp để sửa sai'],
    steps: [
      { title: 'Tìm bút toán', detail: 'Dùng ô tìm kiếm (số chứng từ/tham chiếu/đối tác/sổ), bộ lọc Sổ nhật ký, Trạng thái và khoảng ngày. Bấm vào dòng để mở chi tiết. Icon thùng rác chỉ hiện trên các dòng đã huỷ.' },
      { title: 'Tạo bút toán nháp', detail: 'Bấm Tạo mới, chọn Sổ nhật ký loại Chung (general) và Ngày (bắt buộc) — sổ Tiền mặt/Ngân hàng không dùng để tạo bút toán tay: muốn ghi thu/chi tiền hãy tạo Chứng từ thanh toán mới (F-21) từ hoá đơn còn nợ — nhập tối thiểu 2 dòng (mỗi dòng chọn tài khoản, số tiền chỉ một phía Nợ hoặc Có), đảm bảo Tổng Nợ = Tổng Có rồi bấm Lưu. Bút toán ở trạng thái Nháp, số chứng từ được cấp khi ghi sổ.' },
      { title: 'Ghi sổ', detail: 'Trên bút toán nháp, bấm Ghi sổ (icon khoá). Nếu vừa sửa dòng, hệ thống tự lưu trước rồi mới ghi sổ. Sau ghi sổ, chứng từ được cấp số (MISC/…) và khoá sửa.' },
      { title: 'Đưa về nháp để sửa sai', detail: 'Trên chứng từ đã ghi sổ/đã huỷ, bấm Đưa về nháp (mũi tên ngược) và xác nhận. Riêng hoá đơn/bill (INV/BILL): đối soát với các chứng từ thanh toán liên quan bị gỡ trước khi về nháp — chứng từ thanh toán vẫn giữ nguyên và còn liên kết để dùng lại, nhưng hoá đơn phải Ghi sổ lại trước rồi mới gắn lại tiền bằng nút Đối soát (dùng thanh toán cũ) hoặc Thanh toán (thanh toán mới); ghi sổ lại không tự về Đã thanh toán. Bút toán tay/bút toán lương ở đường này vẫn giữ đối soát cũ — chỉ bị gỡ khi sửa số liệu nhạy cảm trên dòng đã đối soát (tài khoản/số tiền/ngày) và lưu.' },
      { title: 'Huỷ rồi xoá', detail: 'Bút toán nháp bấm Hủy (icon cấm) và xác nhận để về Đã huỷ, sau đó mới có nút Xoá (thùng rác) để xoá hẳn. Nháp chưa huỷ không xoá trực tiếp được.' },
      { title: 'Đọc khối hoá đơn (với INV/BILL)', detail: 'Mở một hoá đơn bán/mua sẽ thấy: dải băng chéo trạng thái thanh toán ở góc phải-dưới, số còn nợ/đã thanh toán, bảng Thanh toán liên quan (bấm dòng mở chứng từ thanh toán F-21) và bảng Đơn liên quan (bấm dòng mở đơn bán/mua), cùng tab “Chi tiết hoá đơn” liệt kê dòng hàng và tổng thuế.' },
      { title: 'Sửa dòng hoá đơn nháp và đọc cảnh báo lượng', detail: 'Hoá đơn/bill ở Nháp sửa, thêm hoặc xoá được dòng hàng hoá ngay ở tab “Chi tiết hoá đơn” (chọn sản phẩm, số lượng, đơn giá, thuế đúng chiều) rồi bấm Lưu dòng hoặc Ghi sổ — hệ thống tính lại thuế/tổng/công nợ và sinh lại định giá kho (152/COGS) lúc ghi sổ. Nếu hoá đơn đã lập vượt số đã giao (đơn bán) hoặc đã nhận (đơn mua), dòng chữ cam ngay dưới tiêu đề sẽ nêu rõ lượng vượt và đơn gốc — hoá đơn không bao giờ tự cộng/trừ tồn kho: muốn kho thay đổi thật phải giao/nhập thêm qua phiếu kho (F-19/F-20).' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Bắt buộc có sổ + ngày; tối thiểu 2 dòng; mỗi dòng phải chọn tài khoản, số tiền không âm và chỉ đúng một phía dương; tổng Nợ phải bằng tổng Có — lỗi sẽ hiện ở dòng đỏ ngay dưới header kèm lý do cụ thể. Bút toán tay chỉ vào được sổ loại Chung; khi sửa bút toán thanh toán đã có sẵn, sổ vẫn giữ loại Ngân hàng/Tiền mặt của nó.',
      'Dòng hàng hoá của hoá đơn/bill sửa được ở tab “Chi tiết hoá đơn” khi chứng từ đang Nháp (thêm/sửa/xoá dòng, hệ thống tính lại thuế/tổng/công nợ; định giá kho 152/COGS chỉ sinh lúc Ghi sổ, về nháp thì bị xoá) — đầu hoá đơn và tab “Hạng mục bút toán” vẫn chỉ đọc ở trang này. Số lượng tồn kho không bao giờ đổi qua hoá đơn, kể cả khi thêm dòng mới.',
      'Chỉ sửa diễn giải/đối tác/ngày đáo hạn trên dòng đã đối soát thì đối soát giữ nguyên; sửa tài khoản/số tiền/ngày thì hệ thống gỡ đối soát trước khi ghi và hoá đơn liên quan tụt trạng thái thanh toán tương ứng.',
      'Dải băng thanh toán: xám = chưa thanh toán, cam = thanh toán một phần/đang thanh toán, xanh lá = đã thanh toán. Trạng thái này chỉ suy từ đối soát thật đã có — có tiền mà chưa đối soát vẫn là “chưa thanh toán”.'
    ],
    limits: [
      'Đầu hoá đơn (đối tác/ngày/sổ) và tab “Hạng mục bút toán” vẫn chỉ đọc với INV/BILL — chỉ dòng hàng hoá sửa được khi nháp; sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho.',
      'Tuỳ chọn cột hiển thị của bảng dòng chỉ áp dụng trong phiên mở trang, chưa lưu bền vững.'
    ],
    prerequisites: ['Sổ nhật ký đích (F-07) và các tài khoản dự định hạch toán (F-05) phải đã có và đang sử dụng. Với hoá đơn/chứng từ thanh toán mở từ trang này, chứng từ gốc phải đã được lập từ đơn hoặc từ màn hình thanh toán tương ứng.'],
    outcome: 'Ghi sổ khoá chứng từ thành sổ chính thức và cấp số chứng từ theo sổ (ví dụ MISC/…, INV/…, BILL/…). Số liệu đã ghi sổ là căn cứ duy nhất của bốn báo cáo kế toán — chứng từ nháp không vào báo cáo. Đưa về nháp mở lại để sửa: với bút toán tay đối soát cũ vẫn giữ cho tới khi sửa số liệu nhạy cảm trên dòng đã đối soát; riêng INV/BILL đối soát với thanh toán liên quan bị gỡ trước khi về nháp và chỉ gắn lại được sau khi ghi sổ lại bằng nút Đối soát (thanh toán cũ) hoặc Thanh toán (mới).',
    actions: [
      { status: 'Tạo mới chưa lưu', actions: 'Chỉ có Lưu (đĩa mềm) để thành bản nháp — nút Ghi sổ chỉ xuất hiện sau khi đã lưu nháp' },
      { status: 'Nháp (bút toán tay)', actions: 'Sửa dòng ngay trên bảng • Ghi sổ (ổ khoá — tự lưu sửa đổi trước rồi mới ghi sổ, không có nút Lưu riêng ở chế độ sửa nháp) • Huỷ (có hộp xác nhận)' },
      { status: 'Nháp (hoá đơn/chứng từ sinh tự động)', actions: 'Sửa/thêm/xoá dòng hàng ở tab “Chi tiết hoá đơn” rồi Lưu dòng hoặc Ghi sổ (tự lưu trước khi ghi) • Huỷ được — định giá kho sinh lúc ghi sổ' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp để sửa sai (mọi loại chứng từ, gồm cả hoá đơn đã trả tiền); riêng INV/BILL sẽ gỡ đối soát thanh toán trước khi về nháp — ghi sổ lại xong dùng nút Đối soát/Thanh toán ở chi tiết hoá đơn để gắn lại tiền • Hoá đơn còn nợ có thêm nút Thanh toán (tạo chứng từ thanh toán mới) và nút Đối soát (khi có thanh toán cũ đủ điều kiện)' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; riêng bút toán tay đã huỷ mới thêm nút Xoá hẳn — hoá đơn đã huỷ không xoá ở trang này' }
    ],
    fields: [
      { name: 'Thông tin chung — Sổ nhật ký, Ngày, Đối tác, Tham chiếu', detail: 'Sổ và Ngày bắt buộc. Số chứng từ được cấp khi ghi sổ, trước đó hiển thị “/”. Cột hiển thị của bảng dòng bật/tắt được bằng nút chọn cột ở ô cuối hàng tiêu đề bảng (chỉ giữ trong phiên mở trang này).' },
      { name: 'Tab Hạng mục — Tài khoản, Diễn giải, Đối tác, Ngày đến hạn, Nợ, Có', detail: 'Sửa tại chỗ khi bút toán tay đang nháp: mỗi dòng chọn tài khoản, nhập tiền đúng một phía Nợ hoặc Có, thêm/xoá dòng bằng nút trên bảng. Chân bảng luôn hiện dòng kiểm tra cân bằng Tổng Nợ = Tổng Có.' },
      { name: 'Khối hoá đơn (chỉ với INV/BILL)', detail: 'Số còn nợ (Còn phải thu với hoá đơn bán / Còn phải trả với hoá đơn mua) và Đã thanh toán chỉ đọc; bảng Thanh toán liên quan bấm dòng mở Chứng từ thanh toán; bảng Đơn liên quan bấm dòng mở đơn bán/mua gốc. Không có đơn khớp thì mục này hiện chữ nguồn hoá đơn.' },
      { name: 'Tab Chi tiết hoá đơn (chỉ với INV/BILL)', detail: 'Bảng dòng hàng hoá (sản phẩm, số lượng, đơn vị, đơn giá, thuế, thành tiền chưa thuế) và khối tổng cộng góc phải (trước thuế, thuế, tổng cộng, đã thanh toán, còn nợ) kèm tổng tiền bằng chữ. Khi chứng từ đang Nháp, bảng này sửa được ngay tại chỗ (thêm/xoá dòng, chọn sản phẩm/thuế đúng chiều; chọn sản phẩm tự điền giá/thuế của sản phẩm) kèm nút Lưu dòng ở tiêu đề.' },
      { name: 'Dải băng trạng thái thanh toán', detail: 'Dải băng chéo ở góc dưới-phải chi tiết hoá đơn: xám đậm là chưa thanh toán, cam đặc là một phần/đang thanh toán, xanh lá đặc là đã thanh toán. Trạng thái này chỉ tính từ đối soát thật đã có — có tiền mà chưa đối soát vẫn là chưa thanh toán.' }
    ],
    examples: [
      'Lưu bị chặn kèm dòng đỏ dưới tiêu đề: đọc đúng lý do được nêu (thiếu sổ/ngày, dòng chưa chọn tài khoản, tổng Nợ ≠ Có…) rồi sửa đúng điểm đó — trang này cố ý không dùng khung thông báo chung chung.',
      'Đã sửa bút toán thanh toán đã đối soát rồi lưu mà hoá đơn tụt xuống còn nợ: đúng thiết kế khi sửa tài khoản/số tiền/ngày của dòng đã đối soát (hệ thống gỡ đối soát trước khi ghi). Ghi sổ lại không tự đối soát — vào Đối soát (F-16) gắn lại. Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên.',
      'Muốn xoá một bút toán nháp: trang này không cho xoá trực tiếp — hãy Huỷ trước, khi đã ở trạng thái Đã huỷ nút Xoá mới hiện (riêng hoá đơn không xoá ở trang này).',
      'Hoá đơn đã trả tiền muốn sửa: Đưa về nháp (đối soát thanh toán bị gỡ, chứng từ thanh toán giữ nguyên) → sửa dòng ở tab “Chi tiết hoá đơn” → Ghi sổ lại — lúc này hoá đơn mới ở Đã ghi sổ chứ chưa Đã thanh toán: bấm Đối soát để gắn lại thanh toán cũ (nút chỉ hiện khi có thanh toán cũ đủ điều kiện) hoặc Thanh toán để tạo chứng từ mới; hai đường này minh bạch rõ ràng thay vì ghi sổ xong tự nhảy về Đã thanh toán.'
    ],
    impacts: [
      'Hoá đơn bán/mua (F-22/F-23): cùng là chứng từ ở trang này — chi tiết INV/BILL, trạng thái thanh toán suy từ đối soát và dải băng thanh toán đều đọc tại đây; hai trang Hoá đơn chỉ là lối vào lọc sẵn theo loại.',
      'Chứng từ thanh toán (F-21): mỗi chứng từ đã ghi sổ có bút toán thanh toán gắn kèm mở được sang trang này — sửa số liệu nhạy cảm trên bút toán đó sẽ gỡ đối soát với hoá đơn liên quan.',
      'Phiếu lương (F-03): bút toán thanh toán lương sinh khi trả hàng loạt mở được tại đây để kiểm tra dòng Nợ/Có phải trả lương trên Sổ nhật ký lương của cấu trúc (F-29).',
      'Báo cáo kế toán (F-11…F-14): chỉ bút toán đã ghi sổ mới vào số liệu báo cáo — xoá được một chứng từ ở đây là xoá hẳn khỏi sổ, vì vậy vòng đời xoá bắt buộc qua Đã huỷ.'
    ],
    scenario:
      'Ví dụ chuỗi mua: đơn mua P00001 đã xác nhận (F-17) → nhập kho đủ (F-19) → Tạo hoá đơn mua sinh BILL nháp mở ngay tại trang này kèm tab Chi tiết hoá đơn và khối Còn phải trả → Ghi sổ BILL → trả tiền ở Chứng từ thanh toán (F-21) sinh bút toán thanh toán đối soát với BILL. Từ đây BILL ở trạng thái Đã thanh toán (dải băng xanh), và cùng các dòng đã ghi sổ đó cấu thành số liệu Bảng cân đối thử (F-12) cuối kỳ.',
    related: ['F-22', 'F-23', 'F-21', 'F-16', 'F-07', 'F-03']
  },
  {
    code: 'F-21',
    anchor: 'chung-tu-thanh-toan',
    title: 'Chứng từ thanh toán',
    icon: 'tabler-cash-bank',
    route: '/accounting/customer-payments',
    menuPath: 'Kế toán → Nghiệp vụ → Chứng từ thanh toán',
    purpose:
      'Quản lý chứng từ thu tiền khách hàng, chi tiền nhà cung cấp và trả lương nhân viên: tạo từ một hoá đơn đã ghi sổ còn nợ hoặc từ một phiếu lương đã xác nhận còn phải trả, lưu nháp hoặc đăng ký+ghi sổ+đối soát một bước, kèm bảng chứng từ liên quan và bút toán thanh toán sinh kèm.',
    when: ['Khách hàng trả tiền hoá đơn bán (thu tiền)', 'Cần trả tiền nhà cung cấp theo hoá đơn mua (chi tiền)', 'Cần trả lương cho nhân viên theo phiếu lương — trả một phần nhiều lần cũng được', 'Cần xem một khoản thanh toán đã gắn với hoá đơn/phiếu lương nào'],
    steps: [
      { title: 'Xem danh sách', detail: 'Tìm theo số chứng từ/đối tác, lọc Loại thanh toán (Tất cả/Thu tiền/Chi tiền), Trạng thái và khoảng ngày thanh toán. Bảng hiển thị số tiền, sổ nhật ký, trạng thái và cột Đối soát (Đã đối soát / Đã gỡ đối soát / Chưa đối soát).' },
      { title: 'Tạo chứng từ từ hoá đơn', detail: 'Bấm Tạo mới, chọn Hoá đơn đã ghi sổ còn nợ (đối tác và loại thanh toán tự suy theo hoá đơn), chọn Sổ ngân hàng/tiền mặt, Ngày thanh toán; số tiền điền sẵn bằng số còn nợ — sửa xuống nếu trả một phần.' },
      { title: 'Tạo chứng từ thanh toán lương', detail: 'Ở form tạo mới bấm nút “Thanh toán lương”, chọn Phiếu lương đã xác nhận còn phải trả (ô Đối tác hiện tên nhân viên, Loại thanh toán cố định Chi tiền, số tiền điền sẵn bằng phần còn phải trả — sửa xuống nếu trả một phần), chọn sổ và ngày như thanh toán hoá đơn. Vào từ nút “Tạo chứng từ thanh toán lương” ở chi tiết Phiếu lương (F-03) thì phiếu được chọn sẵn. Trả trọn phần còn lại thì phiếu chuyển Đã trả; trả một phần thì phiếu vẫn chọn lại được ở lần trả tiếp theo — xem tiến độ đã trả/còn trả ở cột Thanh toán và tab Chứng từ liên quan của Phiếu lương.' },
      { title: 'Lưu nháp hoặc Đăng ký và ghi sổ', detail: '“Lưu nháp” tạo chứng từ nháp (mã PAY… tạm). “Đăng ký và ghi sổ” ghi sổ + đối soát luôn một bước: hoá đơn về đã thanh toán (hoặc một phần), chứng từ nhận số bút toán thanh toán chính thức (ví dụ PCSH1/…, PBNK1/…).' },
      { title: 'Ghi sổ chứng từ nháp', detail: 'Mở chứng từ nháp, bấm Ghi sổ (icon tích) để sinh bút toán thanh toán; bấm Hủy (icon cấm) và xác nhận nếu không thanh toán nữa.' },
      { title: 'Kiểm tra liên kết', detail: 'Tab Thông tin chung hiển thị khối liên quan theo loại chứng từ: thanh toán hoá đơn hiện bảng Hoá đơn liên quan (bấm dòng mở hoá đơn ở trang Bút toán), còn thanh toán lương hiện bảng Phiếu lương liên quan (bấm dòng mở chi tiết Phiếu lương — phiếu và bút toán lương là hai chứng từ khác nhau); bên dưới là khối Bút toán thanh toán (bấm số bút toán để mở). Muốn sửa chứng từ đã ghi sổ, hãy đưa bút toán thanh toán về nháp ở trang Bút toán (F-04) trước.' },
      { title: 'Xoá chứng từ đã gỡ đối soát', detail: 'Chứng từ đã ghi sổ nhưng đã bị gỡ đối soát với hoá đơn (vd sau khi sửa/huỷ bút toán thanh toán ở F-04) sẽ hiện nhãn “Đã gỡ đối soát” ở cột Đối soát và banner cảnh báo ở chi tiết. Bấm nút thùng rác trên dòng (danh sách) hoặc ở header chi tiết rồi xác nhận để xoá hẳn — chứng từ còn đang đối soát thật sẽ không có nút xoá (muốn xoá phải gỡ đối soát trước ở trang Bút toán).' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Số tiền thanh toán không được vượt số còn nợ của hoá đơn (hoặc phần còn phải trả của phiếu lương); sổ phải là loại Ngân hàng/Tiền mặt.',
      'Hoá đơn chỉ được chọn khi đã ghi sổ và còn nợ; phiếu lương chỉ được chọn khi đã xác nhận (validated) và còn phải trả — trả nhiều lần một phần cho tới khi trả trọn.',
      'Trạng thái thanh toán lương hiển thị ở trang Phiếu lương (cột Thanh toán: Chưa trả / Trả một phần / Đã trả), không hiển thị dạng dải băng trên bút toán như hoá đơn.',
      'Đối tác/loại thanh toán không nhập tay — hệ thống ép theo hoá đơn để dòng công nợ đối trừ đúng (131/331).',
      'Chứng từ đã bị gỡ đối soát (cột Đối soát ghi “Đã gỡ đối soát”, chi tiết hiện banner cảnh báo) xoá hẳn được cùng bút toán thanh toán gắn kèm; chứng từ còn đang đối soát thật không xoá được — phải gỡ đối soát trước qua trang Bút toán (F-04).',
      'Trạng thái của chứng từ đi theo bút toán thanh toán gắn kèm khi thao tác ở trang Bút toán (F-04): đưa bút toán về nháp thì chứng từ về Nháp, huỷ bút toán thì chứng từ thành Đã huỷ, ghi sổ lại bút toán thì chứng từ về Đã ghi sổ — không còn cảnh chứng từ hiện Đã ghi sổ dù bút toán của nó đã bị huỷ.'
    ],
    limits: [
      'Một chứng từ hiện tại gắn đúng một chứng từ đích (một hoá đơn hoặc một phiếu lương — chưa phân bổ nhiều chứng từ trên một chứng từ).',
      'Chưa có dòng phí/chiết khấu/write-off trên giao diện này.'
    ],
    prerequisites: ['Hoá đơn gốc phải đã ghi sổ và còn nợ (kiểm tra ở Hoá đơn bán/mua F-22/F-23), và phải có sổ loại Ngân hàng hoặc Tiền mặt (F-07) để chọn làm sổ thu/chi.'],
    outcome: '“Đăng ký và ghi sổ” một bước sẽ sinh bút toán thanh toán (tiền ngân hàng/tiền mặt đối ứng công nợ), cấp số chứng từ theo sổ và tự gắn đối soát với hoá đơn: hoá đơn về Đã thanh toán nếu trả đủ, hoặc một phần nếu trả thiếu. Với thanh toán lương, đăng ký một bước đối soát với dòng phải trả của phiếu: trả trọn phần còn lại thì Phiếu lương chuyển Đã trả (kèm ngày trả), trả một phần thì phiếu hiện “Trả một phần” với số đã trả/còn trả ở trang Phiếu lương. “Lưu nháp” chỉ tạo chứng từ nháp (chưa sinh bút toán, chưa đổi trạng thái hoá đơn/phiếu) cho tới khi bấm Ghi sổ.',
    actions: [
      { status: 'Tạo mới', actions: 'Lưu nháp (đĩa mềm) • Đăng ký và ghi sổ thanh toán (dấu tích — ghi sổ và đối soát luôn một bước)' },
      { status: 'Nháp', actions: 'Ghi sổ chứng từ thanh toán (dấu tích — lưu ý trang này dùng dấu tích, khác ổ khoá Ghi sổ ở Bút toán) • Huỷ (có hộp xác nhận)' },
      { status: 'Đã ghi sổ / Đã huỷ', actions: 'Chủ yếu chỉ xem; riêng chứng từ đã bị gỡ đối soát (hoặc đã huỷ) có thêm nút Xoá (thùng rác) để xoá hẳn. Muốn sửa chứng từ đã ghi sổ: đưa bút toán thanh toán của nó về nháp ở trang Bút toán (F-04) trước' }
    ],
    fields: [
      { name: 'Hoá đơn', detail: 'Bắt buộc khi tạo mới ở chế độ Thanh toán hoá đơn, chỉ liệt kê hoá đơn đã ghi sổ còn nợ và nhãn đã ghi sẵn số còn nợ. Mỗi chứng từ gắn đúng một chứng từ đích ở thời điểm hiện tại.' },
      { name: 'Phiếu lương', detail: 'Bắt buộc khi tạo mới ở chế độ Thanh toán lương, chỉ liệt kê phiếu đã xác nhận còn phải trả và nhãn ghi sẵn phần còn phải trả; phiếu trả một phần vẫn hiện để trả tiếp phần còn lại.' },
      { name: 'Đối tác và Loại thanh toán', detail: 'Chỉ đọc, tự suy từ hoá đơn đã chọn (hoá đơn bán → Thu tiền từ khách; hoá đơn mua → Chi tiền cho nhà cung cấp) — không nhập tay để dòng công nợ đối trừ đúng đối tác/tài khoản của hoá đơn.' },
      { name: 'Sổ nhật ký', detail: 'Bắt buộc khi tạo mới, chỉ chọn được sổ Ngân hàng/Tiền mặt (đã loại sẵn các loại sổ khác).' },
      { name: 'Ngày thanh toán và Số tiền', detail: 'Số tiền điền sẵn bằng số còn nợ của hoá đơn — sửa xuống nếu trả một phần; không được vượt số còn nợ và phải lớn hơn 0.' },
      { name: 'Bảng Hoá đơn liên quan (chi tiết)', detail: 'Số hoá đơn, loại chứng từ, ngày, trạng thái, tổng tiền, đã đối soát với chứng từ này và còn nợ; bấm dòng mở hoá đơn ở trang Bút toán (hoá đơn INV/BILL chính là bút toán đó). Khi đang tạo trên form, bảng dựng sẵn một dòng tạm từ hoá đơn đã chọn để đối chiếu trước khi lưu.' },
      { name: 'Bảng Phiếu lương liên quan (chi tiết thanh toán lương)', detail: 'Chỉ hiện ở chứng từ thanh toán lương thay cho bảng Hoá đơn liên quan: số phiếu lương, nhân viên, kỳ lương, thực nhận, đã đối soát với chứng từ này và trạng thái phiếu. Bấm dòng mở chi tiết Phiếu lương (F-03) — không mở bút toán lương, vì phiếu và bút toán lương là hai chứng từ khác nhau.' },
      { name: 'Khối Bút toán thanh toán (chi tiết)', detail: 'Số bút toán sinh kèm bấm mở được sang trang Bút toán; chứng từ nháp chưa có bút toán sẽ ghi chú rõ. Số chứng từ đã ghi sổ chính là số bút toán này.' },
      { name: 'Tab Thông tin khác — Ghi chú', detail: 'Chỉ đọc (khoá sửa). Ghi chú chứng từ do hệ thống tự điền theo số hoá đơn khi tạo.' }
    ],
    examples: [
      'Hoá đơn cần thanh toán không hiện trong ô chọn khi Tạo mới: hoá đơn đó chưa ghi sổ hoặc đã trả hết còn nợ — mở Hoá đơn bán/mua (F-22/F-23) kiểm tra trạng thái và số còn nợ.',
      'Đã trả tiền nhưng hoá đơn vẫn “chưa thanh toán”: chứng từ thanh toán mới ở nháp hoặc đã ghi sổ mà chưa đối soát — hãy Ghi sổ chứng từ nháp, hoặc vào Đối soát (F-16) gắn cặp dòng tương ứng; cách chắc chắn nhất ngay từ đầu là dùng nút “Đăng ký và ghi sổ”.',
      'Sai số tiền sau khi đã ghi sổ: không sửa trực tiếp ở trang này — đưa bút toán thanh toán về nháp ở trang Bút toán rồi sửa (đọc cảnh báo gỡ đối soát ở F-04 trước khi lưu).'
    ],
    impacts: [
      'Hoá đơn bán/mua (F-22/F-23): số tiền đăng ký và đối soát tại đây làm giảm Còn phải thu/Còn phải trả và chuyển trạng thái thanh toán của hoá đơn — chứng từ nháp chưa ghi sổ thì hoá đơn chưa đổi gì.',
      'Bút toán (F-04): ghi sổ chứng từ sinh bút toán thanh toán trên sổ ngân hàng/tiền mặt (F-07) đối ứng tài khoản công nợ (131/331) khớp đối tác của hoá đơn gốc; sửa số liệu nhạy cảm trên bút toán đó sẽ gỡ đối soát.',
      'Đối soát (F-16): chứng từ đã ghi sổ mà chưa gắn hoá đơn được xử lý bù tại màn hình Đối soát — hai đường này là cùng một cơ chế gắn dòng Nợ/Có công nợ.',
      'Phiếu lương (F-03): các chứng từ thanh toán lương sinh từ trả lương hàng loạt cũng nằm trong danh sách này như chứng từ thanh toán bình thường, mở được sang bút toán thanh toán để kiểm tra.'
    ],
    scenario:
      'Ví dụ thu tiền khách: INV/2026/00001 tổng 662.488.000 đã ghi sổ còn nợ trọn. Tạo chứng từ thanh toán chọn đúng INV đó: đối tác và loại Thu tiền tự suy từ hoá đơn, số tiền điền sẵn bằng số còn nợ — chọn sổ ngân hàng và bấm “Đăng ký và ghi sổ”: hệ thống sinh bút toán thu tiền (tiền ngân hàng đối ứng phải thu) và đối soát ngay với INV trong cùng một bước. Mở lại INV ở Hoá đơn bán hàng (F-22): khối hoá đơn hiện Đã thanh toán 662.488.000, Còn phải thu 0, dải băng xanh lá; bảng Thanh toán liên quan liệt kê chứng từ vừa tạo với số đã đối soát trọn tổng.',
    related: ['F-22', 'F-23', 'F-04', 'F-16']
  },
  {
    code: 'F-22',
    anchor: 'hoa-don-ban-hang',
    title: 'Hoá đơn bán hàng',
    icon: 'tabler-file-invoice',
    route: '/accounting/customer-invoices',
    menuPath: 'Kế toán → Hoá đơn → Hoá đơn bán hàng',
    purpose:
      'Danh sách riêng các hoá đơn bán hàng (INV) để theo dõi công nợ khách hàng tách khỏi trang Bút toán tổng hợp: tổng tiền, còn phải thu và trạng thái thanh toán. Chi tiết hoá đơn dùng chung trang chi tiết Bút toán (F-04).',
    when: ['Cần xem tổng hợp hoá đơn đã xuất cho khách hàng', 'Cần biết hoá đơn nào còn phải thu, đã thu một phần hay đã thu đủ', 'Cần mở nhanh một hoá đơn để xem dòng hàng/thanh toán liên quan'],
    steps: [
      { title: 'Xem danh sách hoá đơn', detail: 'Tìm theo số hoá đơn/khách hàng, lọc Trạng thái và khoảng ngày. Cột Còn phải thu và Thanh toán cho biết tình hình thu tiền từng hoá đơn.' },
      { title: 'Mở chi tiết hoá đơn', detail: 'Bấm vào dòng: trang chi tiết hiện khối hoá đơn (còn phải thu, đã thanh toán), bảng Thanh toán liên quan, bảng Đơn bán liên quan, tab Chi tiết hoá đơn (dòng hàng + tổng thuế) và dải băng trạng thái thanh toán. Nút Quay lại đưa về đúng danh sách này.' },
      { title: 'Thao tác như bút toán, sửa dòng khi nháp', detail: 'Trong chi tiết hoá đơn, các nút Đưa về nháp/Ghi sổ/Huỷ hoạt động như ở trang Bút toán. Hoá đơn Nháp sửa/thêm/xoá được dòng hàng ngay ở tab “Chi tiết hoá đơn” (tự điền giá/thuế theo sản phẩm, thuế bán hàng) rồi bấm Lưu dòng hoặc Ghi sổ; hoá đơn đã ghi sổ còn nợ có thêm nút Thanh toán (tạo chứng từ thu mới) và nút Đối soát (gắn lại thanh toán cũ đủ điều kiện). Đưa hoá đơn đã ghi sổ về nháp sẽ gỡ đối soát với thanh toán liên quan (thanh toán giữ nguyên) — sửa xong phải Ghi sổ lại rồi mới Đối soát/Thanh toán để về Đã thanh toán, ghi sổ không tự gắn tiền. Hoá đơn không bao giờ tự đổi tồn kho; nếu lập hoá đơn vượt đã giao, dòng chữ cam dưới tiêu đề sẽ cảnh báo.' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Danh sách đã lọc sẵn loại chứng từ hoá đơn bán phía hệ thống nên số lượng/phân trang đúng tập INV.',
      'Hoá đơn nháp chưa có số hiển thị “(Chứng từ nháp)” thay cho số hoá đơn.',
      'Hoá đơn chỉ sinh từ đơn bán đã xác nhận (F-18) — trang này không có nút Tạo mới.'
    ],
    limits: [
      'Chưa tạo hoá đơn bán thủ công từ trang này; chưa lọc theo trạng thái thanh toán phía hệ thống (cột Thanh toán chỉ để hiển thị).',
      'Chưa có trang riêng cho hoàn trả bán hàng (out_refund).'
    ],
    prerequisites: ['Hoá đơn bán chỉ sinh từ đơn bán đã xác nhận và đã giao hàng tương ứng (F-18 rồi F-20) — trang này không có nút Tạo mới hoá đơn tay.'],
    outcome: 'Hoá đơn nháp chưa có số (hiển thị “(Chứng từ nháp)”) và chưa vào sổ báo cáo cho tới khi Ghi sổ ở chi tiết. Hoá đơn đã ghi sổ là căn cứ công nợ phải thu: thu tiền khách bằng Chứng từ thanh toán (F-21) là cách gắn tiền vào hoá đơn này.',
    actions: [
      { status: 'Danh sách', actions: 'Tìm theo số hoá đơn/khách hàng, lọc Trạng thái và khoảng ngày, bấm dòng mở chi tiết — không có nút Tạo mới hay Xoá ở trang này' },
      { status: 'Nháp (ở chi tiết)', actions: 'Sửa/thêm/xoá dòng hàng ở tab “Chi tiết hoá đơn” • Lưu dòng • Ghi sổ • Huỷ' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp nếu cần sửa sai (đối soát thanh toán bị gỡ trước, thanh toán giữ nguyên) → Ghi sổ lại → Đối soát với thanh toán cũ hoặc Thanh toán mới để về Đã thanh toán; còn nợ thì nút Thanh toán/Đối soát hiện ngay ở chi tiết' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; không xoá hoá đơn ở trang này' }
    ],
    fields: [
      { name: 'Hai cột dễ nhầm: Thanh toán và Trạng thái', detail: 'Cột Thanh toán đã dịch tiếng Việt (Chưa thanh toán / Thanh toán một phần / Đang thanh toán / Đã thanh toán / Đã đảo chiều) và cho biết tình hình tiền của hoá đơn. Cột Trạng thái bên cạnh là mã ngắn gọn của hệ thống về vòng đời chứng từ (nháp/đã ghi sổ/đã huỷ) — đọc tình hình thu tiền thì nhìn cột Thanh toán.' },
      { name: 'Còn phải thu', detail: 'Phần hoá đơn khách còn nợ tại thời điểm xem, suy từ các khoản đã đối soát thật — có chứng từ thu tiền mà chưa đối soát thì số này chưa giảm.' },
      { name: 'Chi tiết hoá đơn (mở từ danh sách)', detail: 'Trang chi tiết dùng chung với Bút toán (F-04): khối còn phải thu/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn bán liên quan, tab Chi tiết hoá đơn với dòng hàng và tổng thuế, dải băng màu trạng thái thanh toán ở góc dưới-phải. Nút Quay lại đưa về đúng danh sách Hoá đơn bán hàng này.' }
    ],
    examples: [
      'Khách đã chuyển tiền nhưng cột Còn phải thu chưa giảm: khoản tiền đó chưa được đối soát với hoá đơn — tạo Thu tiền bằng “Đăng ký và ghi sổ” (F-21) hoặc gắn đối soát ở F-16.',
      'Hoá đơn vừa lập từ đơn bán hiện “(Chứng từ nháp)”: chưa có số là bình thường — mở chi tiết kiểm tra dòng hàng/tổng rồi Ghi sổ để cấp số INV và đưa vào công nợ.',
      'Hoá đơn đã thu tiền muốn sửa lượng: Đưa về nháp (thanh toán bị gỡ đối soát nhưng chứng từ thu giữ nguyên) → sửa dòng → Ghi sổ lại (chưa Đã thanh toán) → bấm Đối soát để gắn lại khoản thu cũ, hoặc không dùng khoản cũ nữa thì bấm Thanh toán tạo khoản thu mới.'
    ],
    related: ['F-18', 'F-04', 'F-21']
  },
  {
    code: 'F-23',
    anchor: 'hoa-don-mua-hang',
    title: 'Hoá đơn mua hàng',
    icon: 'tabler-file-dollar',
    route: '/accounting/vendor-bills',
    menuPath: 'Kế toán → Hoá đơn → Hoá đơn mua hàng',
    purpose:
      'Đối xứng với hoá đơn bán hàng phía mua: danh sách riêng các hoá đơn mua hàng (BILL) từ nhà cung cấp với tổng tiền, còn phải trả và trạng thái thanh toán. Chi tiết dùng chung trang chi tiết Bút toán (F-04).',
    when: ['Cần xem tổng hợp hoá đơn nhà cung cấp đã nhận', 'Cần biết khoản nào còn phải trả, đã trả một phần hay đủ', 'Cần mở nhanh hoá đơn để xem dòng hàng và chứng từ thanh toán liên quan'],
    steps: [
      { title: 'Xem danh sách hoá đơn mua', detail: 'Tìm theo số hoá đơn/nhà cung cấp, lọc Trạng thái và khoảng ngày. Cột Còn phải trả và Thanh toán phản ánh tình hình trả tiền.' },
      { title: 'Mở chi tiết hoá đơn mua', detail: 'Bấm vào dòng: xem khối còn phải trả/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn mua liên quan (bấm dòng mở Yêu cầu báo giá F-17), tab Chi tiết hoá đơn và dải băng thanh toán.' },
      { title: 'Thao tác như bút toán, sửa dòng khi nháp', detail: 'Các nút Đưa về nháp/Ghi sổ/Huỷ hoạt động như trang Bút toán. Hoá đơn mua Nháp sửa/thêm/xoá được dòng hàng ở tab “Chi tiết hoá đơn” (thuế mua hàng; giá để trống thì hệ thống lấy giá nhà cung cấp/giá chuẩn khi lưu) rồi Lưu dòng hoặc Ghi sổ. Đưa hoá đơn đã ghi sổ về nháp gỡ đối soát thanh toán liên quan (thanh toán giữ nguyên) — sau Ghi sổ lại, dùng nút Đối soát (thanh toán cũ) hoặc Thanh toán (mới) mới về Đã thanh toán. Hoá đơn mua không tự nhập kho; vượt đã nhận sẽ có dòng cảnh báo cam nêu rõ.' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Danh sách đã lọc sẵn loại chứng từ hoá đơn mua phía hệ thống.',
      'Hoá đơn chỉ sinh từ đơn mua đã xác nhận (F-17) — trang này không có nút Tạo mới.',
      'Nhãn số còn nợ phía mua là “Còn phải trả” (phía bán là “Còn phải thu”).'
    ],
    limits: [
      'Chưa tạo bill thủ công từ trang này; chưa lọc theo trạng thái thanh toán phía hệ thống.',
      'Chưa có trang riêng cho hoàn trả mua hàng (in_refund).'
    ],
    prerequisites: ['Hoá đơn mua chỉ sinh từ đơn mua đã xác nhận và đã nhận hàng tương ứng (F-17 rồi F-19) — trang này không có nút Tạo mới hoá đơn mua tay.'],
    outcome: 'Hoá đơn mua nháp chưa có số (hiển thị “(Chứng từ nháp)”) và chưa vào công nợ phải trả cho tới khi Ghi sổ ở chi tiết. Hoá đơn đã ghi sổ là căn cứ khoản phải trả nhà cung cấp: trả tiền bằng Chứng từ thanh toán (F-21) là cách gắn tiền vào hoá đơn này. Khi hoá đơn mua được ghi sổ theo thời gian thực, giá trị hàng nhập kho cũng được ghi nhận cùng lúc trên hoá đơn này.',
    actions: [
      { status: 'Danh sách', actions: 'Tìm theo số hoá đơn/nhà cung cấp, lọc Trạng thái và khoảng ngày, bấm dòng mở chi tiết — không có nút Tạo mới hay Xoá ở trang này' },
      { status: 'Nháp (ở chi tiết)', actions: 'Sửa/thêm/xoá dòng hàng ở tab “Chi tiết hoá đơn” • Lưu dòng • Ghi sổ • Huỷ' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp nếu cần sửa sai (đối soát thanh toán bị gỡ trước, thanh toán giữ nguyên) → Ghi sổ lại → Đối soát với thanh toán cũ hoặc Thanh toán mới để về Đã thanh toán; còn nợ thì nút Thanh toán/Đối soát hiện ngay ở chi tiết' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; không xoá hoá đơn ở trang này' }
    ],
    fields: [
      { name: 'Hai cột dễ nhầm: Thanh toán và Trạng thái', detail: 'Cột Thanh toán đã dịch tiếng Việt (Chưa thanh toán / Thanh toán một phần / Đang thanh toán / Đã thanh toán / Đã đảo chiều) và cho biết tình hình tiền của hoá đơn. Cột Trạng thái bên cạnh là mã ngắn gọn về vòng đời chứng từ (nháp/đã ghi sổ/đã huỷ) — đọc tình hình trả tiền thì nhìn cột Thanh toán.' },
      { name: 'Còn phải trả', detail: 'Phần hoá đơn còn nợ nhà cung cấp tại thời điểm xem (phía bán gọi là Còn phải thu). Số này chỉ giảm khi có đối soát thật với chứng từ chi tiền.' },
      { name: 'Chi tiết hoá đơn (mở từ danh sách)', detail: 'Trang chi tiết dùng chung với Bút toán (F-04): khối còn phải trả/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn mua liên quan (bấm dòng mở Yêu cầu báo giá F-17), tab Chi tiết hoá đơn với dòng hàng và tổng thuế, dải băng màu trạng thái thanh toán ở góc dưới-phải. Nút Quay lại đưa về đúng danh sách Hoá đơn mua hàng này.' }
    ],
    examples: [
      'Đã chi tiền cho nhà cung cấp nhưng Còn phải trả chưa giảm: khoản chi đó chưa đối soát với hoá đơn — dùng “Đăng ký và ghi sổ” ở Chứng từ thanh toán (F-21) hoặc gắn đối soát ở F-16.',
      'Hoá đơn mua mới lập từ đơn hiện “(Chứng từ nháp)”: mở chi tiết kiểm tra dòng hàng, thuế và tổng (đặc biệt phần đã nhận chưa lập hoá đơn) rồi Ghi sổ để cấp số BILL và đưa vào phải trả.',
      'Hoá đơn mua đã trả muốn sửa: Đưa về nháp (gỡ đối soát thanh toán, thanh toán giữ nguyên) → sửa dòng ở tab “Chi tiết hoá đơn” → Ghi sổ lại → Đối soát gắn lại khoản chi cũ hoặc Thanh toán tạo khoản chi mới. Sửa hoá đơn mua không làm tăng tồn kho — hàng thật về phải nhập qua phiếu nhập (F-19).'
    ],
    related: ['F-17', 'F-04', 'F-21']
  },
  {
    code: 'F-16',
    anchor: 'doi-soat',
    title: 'Đối soát',
    icon: 'tabler-link',
    route: '/accounting/reconcile',
    menuPath: 'Kế toán → Nghiệp vụ → Đối soát',
    purpose:
      'Đối soát tay các dòng công nợ còn mở trên chứng từ đã ghi sổ: chọn hai dòng đối ứng (một Nợ, một Có cùng tài khoản công nợ, cùng đối tác, khác chứng từ) để tạo đối soát — thao tác chủ động của người dùng, hệ thống không bao giờ tự đối soát khi ghi sổ/sửa chứng từ.',
    when: ['Có khoản tiền đã vào sổ nhưng hoá đơn vẫn hiện còn nợ vì chưa gắn đối soát', 'Đã sửa bút toán thanh toán làm gỡ đối soát, cần gắn lại', 'Cần xử lý các dòng phải thu/phải trả còn mở tồn đọng'],
    steps: [
      { title: 'Lọc dòng còn mở', detail: 'Gõ ô tìm kiếm theo số chứng từ/đối tác/mã tài khoản. Danh sách tải tối đa 200 dòng còn mở mỗi lần — nếu bị cắt, hãy thu hẹp bằng tìm kiếm. Cột Còn nợ là phần chưa đối soát của dòng.' },
      { title: 'Chọn cặp đối ứng', detail: 'Tích đúng hai dòng: một bên Nợ, một bên Có, cùng tài khoản công nợ và cùng đối tác, thuộc hai chứng từ khác nhau. Dòng trạng thái phía trên sẽ báo hợp lệ/không hợp lệ kèm lý do và số tiền đối soát dự kiến (= phần còn nợ nhỏ hơn trong hai phía). Riêng cặp thanh toán lương ↔ phiếu lương đã liên kết với nhau thì được qua rào cùng đối tác (dòng phải trả lương trên bút toán lương thường không mang đối tác trong khi dòng thanh toán mang đối tác nhân viên) — đối soát đóng trọn phần phải trả thì phiếu lương tự chuyển Đã trả.' },
      { title: 'Đối soát', detail: 'Bấm Đối soát (chỉ bật khi cặp hợp lệ) và xác nhận trong hộp thoại. Hệ thống tạo đối soát với số tiền = min(còn nợ hai phía), đồng bộ trạng thái thanh toán cho cả hai chứng từ.' },
      { title: 'Kiểm tra kết quả', detail: 'Danh sách tải lại: hai dòng đã đối soát biến mất hoặc giảm phần còn nợ. Thông báo xanh hiện số tiền và hai chứng từ vừa đối soát; mở lại hoá đơn sẽ thấy trạng thái thanh toán cập nhật và chứng từ thanh toán xuất hiện ở bảng Thanh toán liên quan.' }
    ],
    rules: [
      'Hai dòng cùng một chứng từ bị từ chối ở màn hình này.',
      'Số tiền đối soát luôn do hệ thống tính (min hai phần còn nợ) — người dùng không nhập tay. Riêng khi phân biệt được phía hoá đơn (INV/BILL/refund) và phía thanh toán: phía thanh toán còn nợ lớn hơn phía hoá đơn thì cặp bị khoá/từ chối kèm lý do vượt tiền, không tạo đối soát; phía thanh toán thiếu tiền vẫn đối soát một phần bình thường. Cặp không xác định được phía hoá đơn (ví dụ hai dòng cùng là bút toán tay) giữ phép min như hệ thống tham chiếu.',
      'Chỉ dòng trên chứng từ đã ghi sổ mới được đối soát; mọi kiểm tra đều được hệ thống kiểm lại trước khi tạo đối soát.',
      'Ngoại lệ duy nhất cho rào cùng đối tác: cặp thanh toán lương ↔ phiếu lương đã liên kết qua chứng từ thanh toán (đối soát đóng trọn thì phiếu chuyển Đã trả ngay); các lệch đối tác còn lại vẫn bị chặn kèm lý do.'
    ],
    limits: [
      'Tối đa 200 dòng còn mở/lần tải; chưa có gợi ý khớp tự động hay nhập sao kê trên màn hình này.'
    ],
    prerequisites: ['Cả hai dòng phải nằm trên chứng từ đã ghi sổ, cùng một tài khoản công nợ đã bật cho phép đối soát (F-05) và cùng một đối tác. Không có bước chuẩn bị nào khác — số tiền đối soát hệ thống tự tính, người dùng không nhập tay.'],
    outcome: 'Đối soát xong, số còn nợ của hai dòng giảm đúng bằng số đối soát dự kiến đã hiện trước khi bấm; nếu đóng kín cả hai phía, dòng biến mất khỏi danh sách còn mở và trạng thái thanh toán của hai chứng từ liên quan được cập nhật sang đã thanh toán/một phần tương ứng. Muốn gỡ đối soát này sau đó, phải sửa số liệu nhạy cảm liên quan ở trang Bút toán (F-04) — không có nút “gỡ đối soát” riêng ở trang này.',
    actions: [
      { status: 'Chưa chọn hoặc chọn sai cặp', actions: 'Nút Đối soát bị khoá — dòng trạng thái phía trên bảng nêu đúng lý do (thiếu dòng, thừa dòng, sai phía Nợ/Có, khác tài khoản, khác đối tác, cùng chứng từ)' },
      { status: 'Cặp hợp lệ', actions: 'Nút Đối soát bật — bấm rồi xác nhận trong hộp thoại hiện số tiền và hai số chứng từ' }
    ],
    fields: [
      { name: 'Cột Còn nợ', detail: 'Phần chưa đối soát của dòng tại thời điểm tải — đây là căn cứ để tính số đối soát dự kiến (= phần còn nợ nhỏ hơn trong hai phía).' },
      { name: 'Cột Ngày, Chứng từ, Đối tác, Tài khoản, Nợ, Có, Đáo hạn', detail: 'Giúp nhận diện để ghép cặp: hai dòng đúng cặp phải cùng Tài khoản công nợ và cùng Đối tác, một dòng có số ở cột Nợ, dòng kia có số ở cột Có, và thuộc hai chứng từ khác nhau.' },
      { name: 'Dòng tổng cuối bảng', detail: 'Báo tổng số dòng còn mở và, khi bị cắt ở 200 dòng đầu, nhắc thu hẹp bằng ô tìm kiếm (số chứng từ/đối tác/mã tài khoản) để thấy dòng cần tìm.' }
    ],
    examples: [
      'Tích đúng hai dòng tiền đã vào nhưng hệ thống báo không hợp lệ: đối chiếu lần lượt từng lý do trên dòng trạng thái — hay gặp nhất là khác đối tác hoặc khác tài khoản công nợ (ví dụ một dòng ở tài khoản phải thu khách, dòng kia ở phải trả nhà cung cấp).',
      'Không thấy dòng cần đối soát trong danh sách: dòng đó hoặc đã đối soát hết, hoặc nằm trên chứng từ nháp, hoặc nằm ngoài 200 dòng đầu — hãy tìm kiếm theo số chứng từ/đối tác để thu hẹp.',
      'Đối soát xong mở lại hoá đơn vẫn chưa “Đã thanh toán”: thường là mới đối soát một phần (số tiền đối soát nhỏ hơn tổng hoá đơn) — cột Còn phải thu trên hoá đơn sẽ còn đúng phần chưa đối soát.'
    ],
    related: ['F-04', 'F-21', 'F-22', 'F-23']
  },

  // ── Nhân sự & lương ────────────────────────────────────────────────────────
  {
    code: 'F-01',
    anchor: 'nhan-vien',
    title: 'Nhân viên',
    icon: 'tabler-users',
    route: '/hr/employees',
    menuPath: 'Nhân sự → Nhân viên',
    purpose:
      'Quản lý hồ sơ nhân viên theo 4 tab: Công việc, Lương & Hợp đồng, Thông tin cá nhân, Chấm công & Nghỉ phép. Đây là trang mẫu chuẩn về bố cục danh sách/chi tiết mà các trang danh mục khác áp dụng theo.',
    when: ['Cần thêm nhân viên mới vào hệ thống', 'Cần cập nhật thông tin công việc/lương/cá nhân của nhân viên', 'Cần ngừng dùng hồ sơ nhân viên cũ (lưu trữ)'],
    steps: [
      { title: 'Tìm nhân viên', detail: 'Gõ tên vào ô tìm kiếm; bật “Hiển thị đã lưu trữ” để xem cả hồ sơ đã ngừng dùng. Bấm Tải lại (icon làm mới) để tải dữ liệu mới nhất của trang.' },
      { title: 'Mở hồ sơ / Tạo mới', detail: 'Bấm vào một dòng để mở chi tiết; bấm nút Tạo mới (dấu cộng) để lập hồ sơ trống.' },
      { title: 'Sửa theo tab rồi Lưu', detail: 'Chuyển qua 4 tab để sửa từng nhóm thông tin, rồi bấm Lưu (icon đĩa mềm ở header). Các trường không sửa được giữ nguyên tự động — không lo mất dữ liệu khi chỉ đổi một trường.' },
      { title: 'Lưu trữ nhân viên', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận. Hồ sơ chuyển sang đã lưu trữ thay vì bị xoá.' }
    ],
    rules: [
      'Danh sách mặc định chỉ hiện nhân viên đang dùng (active); bật “Đã lưu trữ” mới thấy hồ sơ đã ngừng.',
      'Ngày giờ hiển thị theo giờ Việt Nam; hệ thống tự đổi sang giờ UTC khi gửi lên và ngược lại khi đọc.',
      'Cột Trạng thái ở danh sách hiển thị nguyên giá trị active hệ thống trả về (true/false).'
    ],
    lifecycle: ['Đang làm việc', 'Ngưng', 'Đã lưu trữ'],
    limits: ['Chưa có ảnh đại diện và các tab nâng cao ngoài 4 tab hiện có.'],
    prerequisites: ['Phòng ban, chức danh công việc và các danh mục nền liên quan phải đã có trong dữ liệu hệ thống để chọn ở các ô tương ứng. Với nhân viên phục vụ chấm công/lương, cần điền đủ tab Lương & Hợp đồng (mức lương, loại lương, ngày bắt đầu, tài khoản ngân hàng trả lương…).'],
    outcome: 'Hồ sơ nhân viên là căn cứ để chấm công gán đúng người theo lịch làm việc, và để phiếu lương tính đúng cấu trúc lương/kỳ trả. Sửa hồ sơ xong bấm Lưu một lần cho cả bốn tab; các trường không sửa được trên form tự giữ nguyên nên chỉ đổi một trường cũng không lo mất dữ liệu khác.',
    actions: [
      { status: 'Đang làm việc', actions: 'Mở chi tiết sửa các trường cho phép ở từng tab rồi Lưu; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Ngưng', actions: 'Vẫn mở chi tiết xem/sửa như hồ sơ đang dùng — chip trạng thái ở header phân biệt Đang làm việc, Ngưng và Đã lưu trữ' },
      { status: 'Đã lưu trữ', actions: 'Ẩn khỏi danh sách mặc định; bật “Đã lưu trữ” để xem lại và có thể bật lại trạng thái sử dụng nếu cần' }
    ],
    fields: [
      { name: 'Tab Công việc', detail: 'Sửa được: Email/Điện thoại công việc, Phòng ban, Chức danh công việc. Chỉ xem: Công ty, Loại nhân viên, Lịch làm việc, Nơi làm việc, các quản lý liên quan (nhân sự phụ trách, người kèm cặp, quản lý chấm công/nghỉ phép) và địa chỉ liên hệ công việc.' },
      { name: 'Tab Lương & Hợp đồng', detail: 'Sửa được: Lương cơ bản, Lương theo giờ, Loại lương (Tháng/Giờ), Lịch trả lương, Ngày bắt đầu làm việc/hợp đồng, Ngày kết thúc hợp đồng, Tài khoản ngân hàng trả lương chính, công tắc Tính lương theo chấm công và Đang có hợp đồng lao động. Chỉ xem: Cấu trúc lương và Loại cấu trúc lương. Đây là tab quyết định điều kiện tạo phiếu lương ở F-03.' },
      { name: 'Tab Thông tin cá nhân', detail: 'Sửa được: Họ tên (bắt buộc để Lưu), Quốc gia cư trú và công tắc Đang làm việc. Phần lớn còn lại chỉ xem: ngày sinh, tình trạng hôn nhân, số con, giấy tờ định danh, liên hệ khẩn cấp, địa chỉ riêng…' },
      { name: 'Tab Chấm công & Nghỉ phép', detail: 'Toàn bộ chỉ xem: trạng thái chấm công hiện tại, lần vào/ra gần nhất và số dư phép hiển thị kèm — muốn thay đổi phải làm ở Chấm công (F-02) hoặc quy trình nghỉ phép tương ứng.' },
      { name: 'Cột Trạng thái ở danh sách', detail: 'Hiện true (đang dùng) hoặc false (đã lưu trữ) nguyên văn — xem bảng dịch mã trạng thái ở mục Quy ước dùng chung. Chip ở header chi tiết lại viết tiếng Việt với ba mức Đang làm việc / Ngưng / Đã lưu trữ.' }
    ],
    examples: [
      'Không sửa được một trường nào đó trong hồ sơ: trường đó đang ở nhóm chỉ xem trên form — thông tin nền như lịch làm việc/công ty do quản trị cấu hình ở dữ liệu hệ thống, không sửa tại hồ sơ nhân viên được.',
      'Tạo phiếu lương cho nhân viên bị hệ thống chặn: thường thiếu cấu hình ở tab Lương & Hợp đồng (chưa có mức lương/cấu trúc lương/ngày hiệu lực giao với kỳ lương) — bổ sung ở đây trước rồi lập lại phiếu ở F-03.',
      'Nhân viên đã nghỉ việc: lưu trữ hồ sơ bằng thùng rác ở danh sách thay vì xoá — hồ sơ vẫn tra lại được khi bật xem đã lưu trữ để đối chiếu lịch sử lương.'
    ],
    impacts: [
      'Loại nhân viên (F-33), Vị trí công việc (F-34) và Phòng ban (F-35): ba ô chọn ở tab Công việc của hồ sơ lấy dữ liệu từ ba danh mục này — gắn sai nhóm ở hồ sơ là sai mọi số đếm/tra cứu ở cả ba trang đó (số nhân viên thuộc loại/vị trí/phòng ban đều đếm ngược từ hồ sơ).',
      'Lịch làm việc (F-28): lịch gắn trên tab Chấm công & Nghỉ phép là nền giờ chuẩn cho chính người này ở Chấm công (F-02), đơn nghỉ (F-24/F-25) và phiếu lương (F-03) — chưa gắn lịch riêng thì hệ thống mặc định Thứ Hai–Thứ Sáu 8 giờ/ngày.',
      'Cấu trúc lương (F-29): cấu trúc và mức lương trên tab Lương & Hợp đồng quyết định bộ công thức chạy khi lập phiếu (F-03) — hồ sơ chưa có cấu hình lương thì người đó chưa lập được phiếu đúng.',
      'Đơn nghỉ/phân bổ (F-24/F-25/F-26): phòng ban và lịch trên đơn/phân bổ suy từ hồ sơ này tại thời điểm tạo — chuyển phòng ban của nhân viên là các đơn phát sinh sau đó ghi phòng ban mới.'
    ],
    scenario:
      'Ví dụ: tạo hồ sơ chị An — tab Công việc chọn Phòng ban Hành chính nhân sự (F-35), Vị trí Chuyên viên nhân sự (F-34), Loại nhân viên Chính thức (F-33); tab Chấm công & Nghỉ phép gắn lịch 40 giờ/tuần (F-28); tab Lương & Hợp đồng gắn cấu trúc Lương công ty VN (F-29) với lương cơ bản 20.000.000. Từ đó lưới chấm công có hàng của chị An với giờ chuẩn theo lịch đã gắn (F-02), chị xin nghỉ phép có số dư theo phân bổ đã duyệt (F-26), và phiếu lương tháng chạy đúng cấu trúc đã chọn (F-03). Thiếu bất kỳ mắt xích nào ở hồ sơ, triệu chứng sẽ lộ ở trang tương ứng chứ không phải ở trang Nhân viên.',
    related: ['F-02', 'F-03', 'F-33', 'F-34', 'F-35', 'F-28', 'F-29', 'F-25']
  },
  {
    code: 'F-02',
    anchor: 'cham-cong',
    title: 'Chấm công',
    icon: 'tabler-calendar-check',
    route: '/hr/chamcong',
    menuPath: 'Bảng lương → Chấm công',
    purpose:
      'Xem chấm công dạng lưới tháng kiểu biểu đồ Gantt của Odoo: hàng là nhân viên, cột là từng ngày, mỗi ô hiện giờ làm thường và tăng ca; ngày nghỉ theo lịch làm việc được tô mờ. Bấm ô ngày có chấm công để xem/sửa/xoá từng ca trong ngày.',
    when: ['Cần rà soát công ngày của nhân viên trong tháng', 'Cần sửa giờ vào/ra một ca bị ghi sai', 'Cần xác nhận/từ chối toàn bộ ca công của một ngày'],
    steps: [
      { title: 'Chọn tháng', detail: 'Dùng nút trước/sau hoặc bộ chọn tháng; lưới tải lại theo tháng. Bấm nút Tải lại (icon làm mới) để tải tươi dữ liệu.' },
      { title: 'Đọc lưới tháng', detail: 'Mỗi ô ngày hiện giờ làm thường (ví dụ 8) và tăng ca màu đỏ (+1) theo phân loại của hệ thống nền theo quy tắc thời gian. Rê chuột lên ô để xem tooltip chi tiết dạng giờ–phút: công thường, tăng ca theo từng loại công, dòng “Nghỉ theo lịch” khi một phần giờ chuẩn bị nghỉ đã duyệt chặn (ví dụ nghỉ nửa ngày), đoạn trong cửa sổ giờ đặc biệt (ví dụ ca đêm) khi có, và dòng “Ngày nghỉ theo lịch làm việc” khi là ngày nghỉ. Ô hôm nay được tô cam nhạt.' },
      { title: 'Mở hộp thoại ngày', detail: 'Bấm vào ô ngày có chấm công để xem/sửa mọi ca trong ngày ở một danh sách duy nhất; bấm ô ngày làm việc trống cũng mở luôn hộp thoại này để tạo ca mới (thân hộp thoại là một thẻ ca chưa lưu trong cùng khung). Hộp thoại nổi hiện tên nhân viên + ngày, các thẻ tổng giờ thường/tăng ca (kèm thẻ “Nghỉ theo lịch” khi có) và danh sách ca (Giờ vào/Giờ ra). Kéo tiêu đề hộp thoại để di chuyển cửa sổ.' },
      { title: 'Sửa một ca', detail: 'Đổi Giờ vào/Giờ ra trên thẻ ca (tổng giờ cập nhật ngay trên thẻ tóm tắt) rồi bấm Lưu trên thẻ đó. Giờ nhập theo giờ Việt Nam, hệ thống tự đổi khi gửi.' },
      { title: 'Xác nhận / Từ chối cả ngày', detail: 'Bấm nút hành động duy nhất trên hàng trạng thái của cả ngày: Xác nhận (icon tích) để xác nhận mọi ca trong ngày, hoặc Từ chối (icon cấm) để đưa cả ngày về nháp. Wordmark cạnh nút cho biết trạng thái của cả ngày (Nháp/Đã xác nhận).' },
      { title: 'Xoá ca', detail: 'Bấm Xoá trên thẻ ca và xác nhận. Đóng hộp thoại để lưới tháng tự tải lại.' }
    ],
    rules: [
      'Ngày nghỉ theo lịch được tính theo lịch tuần của nhân viên (mặc định Thứ Hai–Thứ Sáu, 8 giờ/ngày khi chưa cấu hình), trừ các ngày lễ chung của công ty.',
      'Giờ thường/tăng ca trong ô do hệ thống nền phân loại theo quy tắc thời gian (hr.time.rule) ngay khi đọc dữ liệu: ca đã gắn sẵn loại tăng ca thì toàn bộ là tăng ca; ca thường ưu tiên phần tăng ca đã ghi nhận trước đó, phần còn lại tính theo phần vượt giờ chuẩn đã điều chỉnh (trừ đi nghỉ theo lịch) theo quy tắc khớp đầu tiên. Cách phân loại này chạy thử khi đọc nên không sửa ca và không đổi số liệu đã lưu; quy tắc không khớp thì ô quay về số thường/tăng ca đã lưu như cũ. Đoạn nằm trong cửa sổ giờ đặc biệt (ví dụ ca đêm 22:00–06:00) được hiện riêng trong tooltip của ô, không cộng vào tổng tăng ca của ngày. Ca qua nửa đêm được hiểu là kết thúc ngày kế tiếp.',
      'Lưới này không hiện “giờ thiếu” của ngày (phần giờ chuẩn chưa làm) dù hệ thống nền vẫn tính con số đó — muốn đối chiếu thiếu bao nhiêu, hãy so giờ chuẩn của lịch làm việc với giờ vào/ra trong hộp thoại ngày.',
      'Khi lưu ca, loại công/trạng thái/tăng ca đã duyệt được gửi kèm giữ nguyên — sửa giờ không làm mất dòng tăng ca riêng.'
    ],
    limits: [
      'Ngày đã có ca không gắn thêm khối tạo ca trong hộp thoại ngày — muốn thêm ca thứ hai trong ngày, xoá ca cũ sai rồi tạo lại ở ô trống, hoặc liên hệ quản trị.',
      'Chưa có màn hình chấm công bằng nút vào/ca ra (check-in/check-out) hay xem trạng thái ca — hiện ghi nhận và xác nhận ca theo lưới tháng tại đây. Nghỉ phép xem ở Tổng quan ngày nghỉ (F-24)/Ngày nghỉ danh sách (F-25), hạn mức ở Phân bổ ngày nghỉ (F-26).'
    ],
    prerequisites: ['Nhân viên phải đã có hồ sơ (F-01) và được gắn Lịch làm việc (F-28) ở tab Chấm công & Nghỉ phép: lịch tuần/lễ chung là nền tính ngày nghỉ theo lịch của lưới này. Chưa gắn lịch riêng thì hệ thống mặc định Thứ Hai–Thứ Sáu, 8 giờ mỗi ngày. Ngày nghỉ theo ĐƠN đã duyệt (F-24/F-25) phủ lên lưới này thành ngày nghỉ của nhân viên, khác với ngày nghỉ theo lịch ở trên.'],
    outcome: 'Ca đã sửa/xác nhận là căn cứ ngày công khi lập phiếu lương (F-03): chỉ công đã xác nhận mới tính vào lương, và tăng ca đã duyệt mới thành dòng tăng ca được trả. Sửa giờ trong hộp thoại ngày cập nhật ngay hai thẻ tổng giờ thường/tăng ca trên hộp thoại trước cả khi bấm Lưu từng ca.',
    actions: [
      { status: 'Lưới tháng', actions: 'Chọn tháng trước/sau hoặc bộ chọn tháng; Tải lại để lấy số liệu mới nhất; rê chuột lên ô ngày để xem tóm tắt, bấm ô ngày để mở hộp thoại của ngày đó (có ca thì xem/sửa mọi ca trong ngày ở một danh sách duy nhất, ngày làm việc trống thì tạo ca mới ngay trong hộp thoại)' },
      { status: 'Hộp thoại ngày — cả ngày đang Nháp', actions: 'Sửa Giờ vào/Giờ ra và Nghỉ giữa ca từng thẻ ca rồi Lưu trên thẻ ca đó; bấm Xác nhận để xác nhận mọi ca trong ngày; Xoá từng ca có xác nhận ngay trong thẻ' },
      { status: 'Hộp thoại ngày — cả ngày đã Xác nhận', actions: 'Bấm Từ chối (biểu tượng cấm) để đưa cả ngày về Nháp nếu cần sửa lại — trạng thái là của cả ngày chứ không tách theo loại công, và tại một thời điểm chỉ có đúng một nút hành động này' }
    ],
    fields: [
      { name: 'Ô ngày trên lưới', detail: 'Số thường là giờ làm thường của ngày, phần “+số” màu đỏ là tăng ca; ca đang mở (chưa có giờ ra) hiện giờ vào thay vì số giờ. Cột cuối là tổng tháng của từng nhân viên, hàng cuối là tổng tháng theo từng ngày. Cột hôm nay tô cam nhạt cả header lẫn thân bảng; ngày nghỉ theo lịch được tô mờ riêng theo từng người.' },
      { name: 'Chú thích khi rê chuột lên ô', detail: 'Hiện tên nhân viên — ngày, công thường và tăng ca dạng giờ–phút theo từng loại công đã phân loại, thêm dòng “Nghỉ theo lịch” khi giờ chuẩn bị nghỉ đã duyệt chặn một phần ngày, đoạn cửa sổ giờ (ví dụ ca đêm) khi có, và dòng “Ngày nghỉ theo lịch làm việc” khi là ngày nghỉ; gợi ý bấm để xem/sửa. Chú thích không liệt kê giờ vào/ra từng ca — muốn xem giờ cụ thể phải bấm mở hộp thoại ngày.' },
      { name: 'Hộp thoại ngày — thẻ tổng và danh sách ca của cả ngày', detail: 'Các thẻ Giờ thường/Tăng ca (kèm “Nghỉ theo lịch” khi có) tự cập nhật ngay khi sửa giờ và vẫn tách rõ hai phần theo phân loại của hệ thống nền. Mọi ca trong ngày hiện ở một danh sách duy nhất bất kể loại công (không còn tab riêng theo loại công): ca tăng ca riêng, ca thường và ca chứa cả phần thường lẫn tăng ca đều nằm trong cùng danh sách — muốn xem phần tăng ca thuộc loại nào, rê chuột lên ô ngày trên lưới. Thanh trạng thái Nháp/Đã xác nhận là của cả ngày, kèm đúng một nút hành động tại một thời điểm.' },
      { name: 'Thẻ ca — Giờ vào/Giờ ra, Nghỉ giữa ca', detail: 'Nhập theo giờ Việt Nam, ca kết thúc qua nửa đêm được hiểu là sang ngày kế tiếp. Ca thiếu giờ vào sẽ chặn việc đổi trạng thái cả ngày. Trường Nghỉ giữa ca (ví dụ nghỉ trưa, nhập theo giờ) được trừ vào giờ công tính lương — kiểm tra lại giờ ra/vào và nghỉ giữa ca của ca dài khi rà soát.' }
    ],
    examples: [
      'Ô ngày hiện giờ vào thay vì số giờ: ca đó đang mở (chưa ghi giờ ra) — bấm mở hộp thoại ngày, bổ sung Giờ ra rồi Lưu ca đó.',
      'Ngày nghỉ theo lịch tô mờ nhưng đã có công: lịch nghỉ chỉ là nền để tính giờ chuẩn; ca làm thật vẫn hiện số giờ và vẫn mở hộp thoại ngày như bình thường.',
      'Một ca dài chứa cả phần thường lẫn tăng ca: mọi ca của ngày nằm trong một danh sách duy nhất trong hộp thoại (không có tab theo loại công), còn thẻ tổng đầu hộp thoại và tooltip ô vẫn tách rõ giờ thường/tăng ca theo từng loại công — muốn xem phần tăng ca thuộc loại nào, rê chuột lên ô ngày trên lưới.',
      'Sửa giờ xong đóng hộp thoại mà lưới chưa đổi: lưới tải lại khi đóng hộp thoại — nếu vẫn cũ, bấm Tải lại ở hàng tiêu đề để tải tươi dữ liệu tháng. Nếu sau khi Lưu một ca tăng ca riêng mà dòng tăng ca biến mất khỏi ô, hệ thống nền đang chạy bản cũ chưa sửa lỗi này — liên hệ quản trị khởi động lại bản mới rồi kiểm tra lại ca đó.'
    ],
    impacts: [
      'Phiếu lương (F-03): các ca đã xác nhận theo loại công là nguồn ngày công và giờ tăng ca khi lập phiếu — sửa/xoá ca sau khi phiếu đã lập không tự đổi phiếu kỳ đó.',
      'Nghỉ phép (F-24): đơn Đã duyệt phủ ngày nào thì lưới này ghi nhận ngày đó là ngày nghỉ của nhân viên (không còn là ngày công kỳ vọng), phân biệt rõ với ngày nghỉ theo lịch cuối tuần/lễ.',
      'Lịch làm việc (F-28) và Loại thời gian (F-27): giờ chuẩn từng ngày, việc tô mờ ngày nghỉ theo lịch và cách phân loại giờ thường/tăng ca trong hộp thoại ngày đều suy từ hai danh mục nền này gắn trên hồ sơ nhân viên.'
    ],
    scenario:
      'Ví dụ tháng 06 của chị An: làm việc đủ các ngày Thứ Hai–Thứ Sáu theo lịch 40 giờ/tuần, tăng ca 3 buổi (hộp thoại ngày hiện ca tăng ca riêng, giờ thường tách khỏi tăng ca), nghỉ phép năm đã duyệt 2 ngày (ô ngày hiện nền nghỉ đã duyệt từ F-24). Tổng tháng trên lưới là căn cứ để phiếu lương tháng 06 (F-03) sinh dòng ngày công thường, dòng tăng ca và dòng nghỉ có trả lương — nếu một ca tăng ca chưa xác nhận, phiếu kỳ đó sẽ thiếu đúng khoản tăng ca đó cho tới khi xác nhận rồi lập lại phiếu.',
    related: ['F-01', 'F-03', 'F-28', 'F-27', 'F-24']
  },
  {
    code: 'F-03',
    anchor: 'phieu-luong',
    title: 'Phiếu lương',
    icon: 'tabler-cash',
    route: '/hr/payslips',
    menuPath: 'Bảng lương → Phiếu lương',
    purpose:
      'Quản lý phiếu lương: danh sách có chọn nhiều để trả lương hàng loạt; chi tiết chỉ đọc theo mẫu phiếu lương gồm các tab Ngày công, Tính lương, Nhập liệu, Chứng từ liên quan, Thông tin khác kèm nút vòng đời ngược Đưa về nháp/Huỷ/Xoá; tạo phiếu lương mới.',
    when: ['Cần xem bảng lương của nhân viên theo kỳ', 'Cần trả lương cho nhiều nhân viên trong một lần', 'Cần lập phiếu lương mới cho một nhân viên/kỳ'],
    steps: [
      { title: 'Tìm và lọc phiếu lương', detail: 'Gõ ô tìm kiếm và lọc theo Trạng thái. Bấm Tải lại để tải dữ liệu mới.' },
      { title: 'Xem chi tiết phiếu', detail: 'Bấm vào một dòng: header hiện tên nhân viên, wordmark trạng thái (Nháp → Đã duyệt → Đã trả, kèm đoạn Đã huỷ ở cuối khi phiếu bị huỷ), thực nhận và ngày công trả lương. Xem 5 tab: Ngày công (dòng công có trả/không trả), Tính lương (các dòng tính), Nhập liệu (khoản nhập tay), Chứng từ liên quan (tổng quan chấm công của kỳ phiếu bấm sang được trang Chấm công đã lọc sẵn, bảng bút toán lương bấm mở được, tiến độ đã trả/còn phải trả và bảng chứng từ thanh toán lương), Thông tin khác (lưới thông tin chỉ đọc).' },
      { title: 'Trả lương hàng loạt', detail: 'Tích chọn các phiếu cần trả ở danh sách, bấm “Trả lương (n)”, chọn Sổ nhật ký ngân hàng/tiền mặt chuyển tiền, ngày thanh toán và tham chiếu rồi xác nhận. Với mỗi dòng phải trả lương còn nợ của từng phiếu, hệ thống tự sinh một chứng từ thanh toán kèm bút toán đối ứng (có thể xem lại ở Chứng từ thanh toán, F-21) và chuyển phiếu sang Đã trả.' },
      { title: 'Tạo phiếu lương mới', detail: 'Bấm Tạo phiếu, chọn nhân viên và kỳ lương (từ ngày–đến ngày). Dòng nhập liệu nếu có là tuỳ chọn: mỗi dòng cần số tiền và mã loại nhập liệu (ô “Input Type ID” dạng số ngay trên form). Gửi lưu xong phiếu tự được tính và ở trạng thái Đã duyệt luôn — không có bước nháp riêng cho phiếu tạo lẻ. Nếu hệ thống báo lỗi, hãy kiểm tra lại nhân viên/kỳ và các dòng nhập liệu đã kê khai.' },
      { title: 'Tính lại phiếu nháp', detail: 'Phiếu đang Nháp (ví dụ phiếu sinh theo đợt trả hàng loạt) có nút Tính lại (icon máy tính ở header chi tiết): hệ thống sinh lại ngày công, các dòng lương và bút toán lương nháp mới theo chấm công/hồ sơ hiện tại — chỉ áp dụng khi phiếu Nháp và bút toán lương chưa ghi sổ/chưa đối soát ra ngoài. Muốn tính lại thì sửa chấm công (F-02) hoặc hồ sơ lương (F-01) trước rồi bấm Tính lại, sau đó Xác nhận để chốt. Phiếu đã Xác nhận không tính lại được — phải Đưa về nháp trước.' },
      { title: 'Xác nhận, thanh toán, đưa về nháp, huỷ hoặc xoá phiếu', detail: 'Ở chi tiết phiếu, cạnh số Thực nhận có các nút vòng đời theo trạng thái: Xác nhận và Huỷ (chỉ phiếu Nháp — xác nhận chuyển phiếu sang Đã duyệt và ghi sổ bút toán lương nếu bút toán đang nháp; xác nhận không tự đưa phiếu sang Đã trả; huỷ chuyển phiếu sang Đã huỷ, bút toán bị huỷ và gỡ đối soát, chứng từ thanh toán lương liên quan thành đã gỡ đối soát), Thanh toán (chỉ phiếu Đã duyệt còn phải trả — đưa thẳng sang form thanh toán của phiếu này ở Chứng từ thanh toán), Đối soát (chỉ khi phiếu khớp chứng từ đủ điều kiện đối soát — đưa sang trang Đối soát đã gắn sẵn điều kiện lọc của phiếu để hiện đúng hai dòng phù hợp nhất), Đưa về nháp (phiếu Đã duyệt/Đã trả — bút toán lương cũng về nháp, đối soát với thanh toán lương bị gỡ nhưng chứng từ thanh toán giữ nguyên, phiếu đã trả bị bỏ ngày trả), Xoá (chỉ phiếu Đã huỷ — xoá kèm cả bút toán lương và các chứng từ thanh toán lương của phiếu nếu không còn đối soát với chứng từ khác). Bấm nút nào hệ thống cũng hỏi xác nhận nêu rõ hậu quả trước khi thực hiện; phiếu Đã duyệt/Đã trả không huỷ hay xoá trực tiếp được mà phải đưa về nháp trước.' }
    ],
    lifecycle: ['Nháp', 'Đã duyệt', 'Đã trả', 'Đã huỷ'],
    rules: [
      'Nhân viên cần có hồ sơ lương đang hiệu lực bao phủ kỳ lương và cấu trúc lương ở tab Lương & Hợp đồng (F-01), kèm lịch làm việc và chấm công/nghỉ đã duyệt trong kỳ — thiếu một trong các cấu hình này, hệ thống sẽ chặn việc tạo phiếu và nêu lý do.',
      'Chi tiết phiếu lương là chỉ đọc ở giao diện hiện tại — không có nút Lưu sửa tay từng dòng lương; riêng các nút Tính lại/Xác nhận/Thanh toán/Đối soát/Đưa về nháp/Huỷ/Xoá ở header thay đổi trạng thái phiếu kèm bút toán lương và thanh toán liên quan theo đúng thứ tự hoàn tác (tính lại chỉ cho phiếu Nháp và sinh bút toán nháp mới; xác nhận luôn về Đã duyệt — không tự nhảy Đã trả dù còn sót đối soát cũ; đưa về nháp gỡ đối soát với thanh toán lương nhưng giữ chứng từ thanh toán; thanh toán mở form thanh toán của phiếu, đối soát mở trang Đối soát đã lọc sẵn hai dòng ứng viên; huỷ gỡ mọi đối soát; xoá kèm cả chứng từ thanh toán của phiếu nếu chúng không còn đối soát với chứng từ khác). Trạng thái thanh toán (Chưa trả/Trả một phần/Đã trả) luôn suy từ đối soát thật còn sống trên bút toán lương nên luôn khớp chứng từ kế toán — khác Odoo là phiếu có thêm cờ “đã trả” đặt tay độc lập với bút toán, có thể lệch với tiền thật.',
      'Số “Ngày công trả lương” trên header được hệ thống tính từ các dòng công có đánh dấu được trả.',
      'Danh sách mỗi trang 3 phiếu, trên tối đa 100 phiếu mới nhất — hãy tìm/lọc kỹ khi cần tra phiếu cũ hơn khoảng này (các trang danh sách khác thường hiện 20 dòng/trang).'
    ],
    limits: [
      'Chưa sửa tay từng dòng lương/nhập liệu trên chi tiết — muốn đổi số thì sửa chấm công/hồ sơ rồi dùng nút Tính lại khi phiếu còn Nháp (phiếu đã Xác nhận phải Đưa về nháp trước; đưa về nháp sẽ gỡ đối soát thanh toán lương).',
      'Một số danh mục loại nhập liệu có thể lộ lỗi hệ thống cũ khi tạo phiếu có dòng nhập liệu — hãy lưu ý thông báo lỗi dòng đỏ nếu gặp.'
    ],
    prerequisites: ['Hồ sơ lương của nhân viên đang hiệu lực phủ kỳ lương (F-01), chấm công trong kỳ đã xác nhận (F-02) và có sẵn sổ nhật ký ngân hàng/tiền mặt nếu sắp trả lương. Nghỉ phép đã duyệt của nhân viên (nếu có) cũng được tính vào ngày công của phiếu.'],
    outcome: 'Phiếu lương lẻ sau khi tạo đã ở trạng thái Đã duyệt kèm bút toán lương đã ghi sổ (chi phí lương đối ứng phải trả lương). Trả lương xong phiếu chuyển Đã trả, sinh chứng từ thanh toán riêng cho từng dòng phải trả còn nợ — xem lại được ở Chứng từ thanh toán (F-21); bút toán lương của phiếu mở được từ tab “Chứng từ liên quan” trên chi tiết phiếu (bấm dòng bút toán) và tra được ở trang Bút toán (F-04).',
    actions: [
      { status: 'Danh sách', actions: 'Tìm/lọc trạng thái; tích chọn nhiều phiếu rồi bấm “Trả lương (n)” (nút khoá khi chưa chọn phiếu nào); bấm Tạo phiếu để lập phiếu mới. Giao diện không tự chặn theo trạng thái khi tích chọn — đủ điều kiện trả hay không do hệ thống kiểm khi xác nhận trả.' },
      { status: 'Chi tiết phiếu', actions: 'Chỉ xem các tab (không có nút Lưu/sửa tay dòng lương) — muốn sửa ngày công phải sửa ở Chấm công (F-02) rồi Tính lại khi phiếu còn Nháp; các nút ở header: Tính lại + Xác nhận + Huỷ (chỉ Nháp; Xác nhận luôn về Đã duyệt, không tự về Đã trả), Thanh toán + Đối soát (chỉ Đã duyệt còn phải trả; Đối soát chỉ hiện khi có thanh toán cũ đủ điều kiện), Đưa về nháp (Đã duyệt/Đã trả — gỡ đối soát thanh toán trước, thanh toán giữ nguyên; phiếu Đã huỷ không đưa về nháp được) và Xoá (chỉ Đã huỷ) — đều hỏi xác nhận trước' },
      { status: 'Trả lương (hộp thoại)', actions: 'Chọn sổ ngân hàng/tiền mặt trả lương, Ngày thanh toán (mặc định hôm nay), Tham chiếu (mặc định dạng PAYROLL-năm-tháng) rồi xác nhận — nút xác nhận khoá cho tới khi chọn được sổ' }
    ],
    fields: [
      { name: 'Danh sách — các cột và dòng tổng', detail: 'Nhân viên, Kỳ lương, Cấu trúc lương, Ngày công trả lương, Lương cơ bản, Tổng thu nhập, Thực nhận và Trạng thái; chân bảng có dòng tổng của toàn bộ phiếu đã tải để đối chiếu nhanh tổng quỹ lương.' },
      { name: 'Tab Ngày công', detail: 'Chỉ đọc: loại ngày công, mã, số ngày, số giờ, thành tiền và chip Có trả/Không trả — gồm cả ngày tăng ca đã duyệt và ngày nghỉ đã duyệt trong kỳ thuộc diện trả.' },
      { name: 'Tab Tính lương', detail: 'Chỉ đọc: từng dòng tính của cấu trúc lương (mã, tên dòng, số lượng, tỷ lệ %, đơn giá/số tiền, thành tiền).' },
      { name: 'Tab Nhập liệu', detail: 'Chỉ đọc trên chi tiết: các khoản nhập tay kèm khi tạo phiếu (mã, tên, số tiền). Trên form tạo, mỗi dòng nhập liệu cần nhập ô số “Input Type ID” — đó là mã loại khoản nhập liệu theo cấu hình lương; để trống hoặc sai mã sẽ bị chặn khi gửi.' },
      { name: 'Tab Thông tin khác', detail: 'Chỉ đọc: nhân viên, phòng ban, chức danh, công ty, kỳ lương, cấu trúc lương, ngày ghi sổ, sổ nhật ký lương, bút toán, tiền tệ và tổng ngày công/giờ, kèm 3 ô tiến độ thanh toán (Trạng thái thanh toán/Đã trả/Còn phải trả) suy từ đối soát thật.' },
      { name: 'Tab Chứng từ liên quan', detail: 'Bảng tổng quan chấm công của kỳ phiếu (bấm dòng sang trang Chấm công đã lọc đúng nhân viên/tháng của phiếu), bảng bút toán lương của phiếu (bấm dòng mở chi tiết Bút toán F-04), dòng tiến độ thanh toán và bảng chứng từ thanh toán lương đã đối soát (bấm dòng mở F-21).' },
      { name: 'Header chi tiết', detail: 'Tên nhân viên, thanh trạng thái Nháp → Đã duyệt → Đã trả (kèm đoạn Đã huỷ), Thực nhận và Ngày công trả lương (tổng số ngày thuộc dòng công được trả).' }
    ],
    examples: [
      'Không tạo được phiếu cho một nhân viên: kiểm tra lại hồ sơ lương đang hiệu lực phủ kỳ và có cấu trúc lương chưa (F-01), kỳ lương chọn có chấm công đã xác nhận trong kỳ chưa (F-02) — hệ thống sẽ nêu trong thông báo lỗi khi gửi.',
      'Phiếu vừa tạo đã hiện Đã duyệt chứ không phải Nháp: đúng thiết kế với phiếu tạo lẻ — phiếu tự tính và ghi bút toán lương ngay khi tạo thành công.',
      'Một số khoản nhập liệu không lưu được kèm lỗi hệ thống: loại nhập liệu thuộc cấu hình cũ có thể thiếu dữ liệu nền — bỏ qua dòng nhập liệu đó và liên hệ quản trị nếu vẫn cần khoản đó trên phiếu.',
      'Phiếu đã trả muốn sửa: Đưa về nháp (đối soát thanh toán lương bị gỡ, chứng từ thanh toán giữ nguyên) → sửa chấm công ở F-02 nếu cần → Tính lại (phiếu đang Nháp) → Xác nhận — phiếu về Đã duyệt chứ không tự về Đã trả; cột Thanh toán cho biết còn phải trả bao nhiêu. Muốn dùng lại khoản trả cũ thì bấm Đối soát gắn lại, muốn trả mới thì bấm Thanh toán sang F-21 — hai lựa chọn tách bạch, không có bước “xác nhận xong tự thành Đã trả” khó hiểu như cờ đã-trả đặt tay ở hệ thống tham chiếu.'
    ],
    impacts: [
      'Nhân viên + Cấu trúc lương (F-01/F-29): hồ sơ phải có cấu hình lương và gắn một cấu trúc còn dùng — cấu trúc đó (qua các quy tắc F-30 thuộc các nhóm F-32) quyết định phiếu có những dòng tiền nào và tính theo công thức nào.',
      'Chấm công (F-02) và Nghỉ đã duyệt (F-24/F-25): ngày công thường, giờ tăng ca và dòng nghỉ trên phiếu đều lấy từ các ca đã xác nhận và đơn đã duyệt của kỳ — dữ liệu chưa xác nhận/chưa duyệt thì không vào phiếu.',
      'Lịch làm việc + Loại thời gian (F-28/F-27): giờ chuẩn và tỷ lệ trả lương theo loại quyết định ngày/giờ thuộc loại nào sinh tiền, sinh bao nhiêu — loại nghỉ tỷ lệ 0% có dòng ngày công nhưng không cộng tiền.',
      'Trả lương xuống Chứng từ thanh toán (F-21) và Bút toán (F-04): trả hàng loạt sinh chứng từ thanh toán kèm bút toán trên Sổ nhật ký lương của cấu trúc (F-29/F-07) và tự đối soát dòng phải trả; kiểm chứng cuối ở Sổ cái (F-13).'
    ],
    scenario:
      'Ví dụ một kỳ của chị An (số minh họa): hồ sơ gắn cấu trúc Lương công ty VN (F-29) gồm BASIC, Phụ cấp, GROSS, BHXH, Thuế TNCN, NET (F-30, gom theo nhóm F-32). Tháng 06 chị làm đủ ngày công thường và 3 buổi tăng ca theo chấm công đã xác nhận (F-02), nghỉ phép năm đã duyệt 2 ngày (F-25). Lập phiếu (F-03): BASIC theo mức lương hồ sơ, dòng tăng ca từ giờ đã duyệt, dòng nghỉ 2 ngày có trả theo tỷ lệ của Loại thời gian Phép năm (F-27); GROSS cộng các khoản thu, BHXH/thuế khấu trừ, NET là thực nhận. Tích phiếu và Trả lương qua sổ ngân hàng: hệ thống sinh chứng từ thanh toán (F-21) + bút toán lương (F-04) trên sổ nhật ký lương của cấu trúc và phiếu chuyển Đã trả. Nếu thiếu một mắt xích — chưa gắn cấu trúc, quy tắc chưa thuộc nhóm, ca tăng ca chưa xác nhận, đơn nghỉ chưa duyệt — phiếu sẽ thiếu đúng dòng tương ứng thay vì sai toàn bộ.',
    related: ['F-01', 'F-02', 'F-04', 'F-29', 'F-30', 'F-28', 'F-27', 'F-25', 'F-21']
  },

  // ── Báo cáo kế toán ────────────────────────────────────────────────────────
  {
    code: 'F-11',
    anchor: 'bang-can-doi-ke-toan',
    title: 'Bảng cân đối kế toán',
    icon: 'tabler-chart-bar',
    route: '/demo/baocaocandoi',
    menuPath: 'Báo cáo kế toán → Báo cáo cân đối',
    purpose:
      'Báo cáo cân đối kế toán dạng bảng cây tài khoản kèm dạng xem/in A4 (Print). Đây là trang gốc tham chiếu cho chuẩn trình bày của mọi báo cáo: mở/thu gọn nhóm, ẩn dòng bằng 0, so sánh kỳ trước, xuống tận bút toán gốc từ từng dòng lá.',
    when: ['Cần xem tình hình tài sản/nguồn vốn tại một thời điểm (ngày tính)', 'Cần so sánh số liệu với cùng kỳ năm trước', 'Cần xem/in báo cáo để nộp hoặc lưu hồ sơ'],
    steps: [
      { title: 'Chọn ngày tính & loại báo cáo', detail: 'Chọn Ngày tính (ngày chốt sổ) ở hàng điều khiển giữa — báo cáo tải lại tại thời điểm đó. Ô Loại báo cáo cho phép chọn bản Việt Nam hoặc bản Nước ngoài (quốc tế) theo nhu cầu trình bày. Số liệu báo cáo đối chiếu trực tiếp với hệ thống, không suy diễn thêm.' },
      { title: 'Mở/thu gọn nhóm', detail: 'Bấm icon xổ bên trái dòng cấp 0 để mở các tài khoản con (dòng con thụt vào).' },
      { title: 'Ẩn dòng bằng 0', detail: 'Bật công tắc ẩn dòng 0 để báo cáo gọn lại, chỉ còn các dòng có số liệu.' },
      { title: 'So sánh kỳ trước', detail: 'Bật so sánh kỳ trước: hệ thống tải thêm báo cáo tại ngày lùi 1 năm và ghép theo từng dòng để đối chiếu.' },
      { title: 'Xuống chứng từ gốc', detail: 'Bấm vào dòng lá có mã toàn chữ số (trừ mã 0) để xem chi tiết các bút toán cấu thành số liệu của dòng đó.' },
      { title: 'Xem/in dạng Print', detail: 'Chuyển sang dạng Print để xem tờ A4 (đã căn lề và nét chấm giữa các dòng), hoặc bấm nút “In báo cáo” — nút này tự chuyển trang sang dạng Print trước rồi mới mở hộp in của trình duyệt.' }
    ],
    rules: [
      'Mã dòng báo cáo và mã tài khoản đều được tra động theo hệ thống dữ liệu hiện tại — số liệu luôn theo đúng ngày tính đã chọn.'
    ],
    limits: ['Cây dòng của báo cáo trình bày theo mẫu cân đối của hệ thống; muốn tự kiểm chứng từng số liệu, dùng thao tác xuống chứng từ gốc ngay trên từng dòng lá.'],
    prerequisites: ['Chỉ chứng từ đã ghi sổ mới vào báo cáo — chứng từ nháp chưa tính. Muốn số liệu tại một thời điểm/phạm vi khác, đổi Ngày tính (và các điều khiển giữa trang) rồi chờ báo cáo tải lại.'],
    outcome: 'Báo cáo in ra đúng số liệu sổ sách tại ngày tính đã chọn, kể cả khi chuyển sang dạng Print. Bấm dòng lá gắn tài khoản sẽ mở danh sách bút toán cấu thành để tự kiểm chứng tận chứng từ gốc.',
    actions: [
      { status: 'Dạng bảng', actions: 'Đổi Ngày tính, Loại báo cáo (Việt Nam/Nước ngoài), bật ẩn dòng 0, bật So sánh kỳ trước; mở/thu gọn từng dòng nhóm bằng icon xổ ở đầu dòng' },
      { status: 'Xuống chứng từ gốc', actions: 'Bấm dòng lá có mã toàn chữ số (trừ mã 0) để xem các bút toán cấu thành số liệu của dòng đó' },
      { status: 'Dạng Print', actions: 'Chuyển sang Print layout để xem tờ giấy đã căn; nút “In báo cáo” tự chuyển sang dạng Print trước rồi mở hộp in của trình duyệt' }
    ],
    fields: [
      { name: 'Ngày tính (Ngày chốt sổ)', detail: 'Thời điểm chốt số liệu của báo cáo — đổi ngày này là đổi toàn bộ số liệu trên trang.' },
      { name: 'Loại báo cáo', detail: 'Việt Nam là mẫu cân đối theo quy định Việt Nam (mặc định), Nước ngoài là mẫu cân đối quốc tế chung. Chỉ trang này có ô chọn loại báo cáo; Kết quả kinh doanh không có.' },
      { name: 'Ẩn dòng bằng 0 và So sánh kỳ trước', detail: 'Ẩn dòng 0 giúp báo cáo gọn khi nhiều dòng không phát sinh. So sánh kỳ trước tải thêm báo cáo tại ngày lùi đúng một năm và ghép theo từng dòng để đối chiếu biến động.' },
      { name: 'Dòng cấp 0 và dòng con', detail: 'Dòng in đậm có nền nhạt là dòng tổng cấp cao nhất (có hàng cách phía trên khi không phải dòng đầu); dòng con thụt vào theo cấp tài khoản. Bấm icon xổ (1rem) ở đầu dòng để mở/thu gọn.' }
    ],
    examples: [
      'Số liệu bằng 0 hoặc thiếu so với kỳ vọng: thường do chứng từ còn ở nháp chưa ghi sổ, hoặc Ngày tính đang chọn trước ngày ghi sổ của chứng từ — kiểm tra lại cả hai trước khi nghi ngờ báo cáo.',
      'Muốn chứng minh một số liệu với kiểm toán: bấm dòng tài khoản lá để mở danh sách bút toán cấu thành, đối chiếu từng chứng từ về tận trang Bút toán (F-04).'
    ],
    related: ['F-12', 'F-13', 'F-14']
  },
  {
    code: 'F-12',
    anchor: 'bang-can-doi-thu',
    title: 'Bảng cân đối thử',
    icon: 'tabler-scale',
    route: '/demo/bangcandoithu',
    menuPath: 'Báo cáo kế toán → Bảng cân đối thử',
    purpose:
      'Trial balance: tổng hợp số dư đầu kỳ, phát sinh Nợ/Có và số dư cuối kỳ theo tài khoản trong một khoảng ngày, kèm chip kiểm tra cân bằng (tổng Nợ = tổng Có). Giao diện tự nhóm các dòng theo tiền tố mã tài khoản thành cây mở/thu gọn.',
    when: ['Cần kiểm tra sổ sách có cân bằng từ đầu năm tới nay hay không trước khi khoá sổ', 'Cần xem phát sinh và số dư cuối kỳ của từng tài khoản'],
    steps: [
      { title: 'Chọn “Đến ngày”', detail: 'Báo cáo chỉ có ô Đến ngày; ngày bắt đầu tự tính từ 01/01 của cùng năm. Chọn ngày cần chốt rồi chờ báo cáo tải.' },
      { title: 'Đọc chip cân bằng', detail: 'Chip cân bằng phía trên báo xanh khi tổng Nợ bằng tổng Có. Nếu chưa xanh, sổ đang lệch — hãy kiểm tra lại bút toán trong kỳ (F-04).' },
      { title: 'Mở/thu gọn nhóm tài khoản', detail: 'Hàng cha thu gọn hiện tổng nhóm ngay trên hàng; khi mở ra, hàng cha để trống tổng và có dòng “Cộng” riêng dưới các tài khoản con.' },
      { title: 'Drill-down từ dòng tài khoản', detail: 'Bấm vào một dòng tài khoản (hoặc dòng “Cộng” của nhóm) để xem chi tiết bút toán cấu thành số liệu.' },
      { title: 'Đọc số dư cuối kỳ', detail: 'Số dư cuối kỳ hiển thị một cột có dấu duy nhất; số âm hiển thị đỏ đậm để dễ nhận biết phía dư ngược.' }
    ],
    rules: [
      'Hai cột số dư đầu kỳ tự thu hẹp — khi toàn bộ bằng 0 sẽ chỉ còn 4% bề rộng bảng để dành chỗ cho các cột có số liệu.'
    ],
    limits: ['Cây nhóm theo tiền tố mã tài khoản cố định; chưa đổi được cấp nhóm như hệ thống nâng cao.'],
    prerequisites: ['Kỳ báo cáo tính từ 01/01 của năm chứa “Đến ngày” đã chọn tới hết ngày đó. Chỉ chứng từ đã ghi sổ trong kỳ mới vào số liệu.'],
    outcome: 'Sau khi chọn Đến ngày, trang tự tải lại và chip cân bằng cho biết ngay sổ có khớp (tổng Nợ bằng tổng Có) hay còn lệch. Các dòng là căn cứ để rà soát trước khi lập Bảng cân đối và Kết quả kinh doanh.',
    actions: [
      { status: 'Chọn “Đến ngày”', actions: 'Ngày bắt đầu tự tính từ 01/01 cùng năm — trang này chỉ có một ô ngày duy nhất (khác Sổ cái có cả Từ ngày)' },
      { status: 'Mở/thu gọn nhóm', actions: 'Hàng cha thu gọn hiện tổng nhóm ngay trên hàng; khi mở ra, hàng cha để trống số tổng và có dòng “Cộng” riêng dưới các tài khoản con' },
      { status: 'Xuống chứng từ gốc', actions: 'Bấm dòng tài khoản hoặc dòng “Cộng” của nhóm để xem chi tiết bút toán cấu thành trong kỳ' }
    ],
    fields: [
      { name: 'Chip Cân bằng / Chưa cân bằng', detail: 'Hiện cạnh tiêu đề ngay khi có số liệu: xanh cân bằng khi tổng phát sinh Nợ bằng tổng Có của toàn kỳ. Chưa cân bằng nghĩa là sổ đang lệch — hãy rà lại bút toán trong kỳ (F-04) trước khi lập báo cáo chính thức.' },
      { name: 'Các cột số dư và phát sinh', detail: 'Số dư đầu kỳ, phát sinh Nợ/Có trong kỳ và một cột số dư cuối kỳ có dấu duy nhất (âm là dư phía ngược lại, hiện đỏ đậm). Hai cột số dư đầu kỳ tự thu hẹp còn 4% bề rộng khi toàn bộ bằng 0 để bảng gọn lại.' },
      { name: 'Dòng “Cộng” của nhóm', detail: 'Tổng riêng của nhóm tài khoản, nằm dưới các dòng con khi mở rộng nhóm; bấm dòng này cũng xem được bút toán của cả nhóm theo tiền tố mã.' }
    ],
    examples: [
      'Chip báo chưa cân bằng: kiểm tra chứng từ nháp còn tồn trong kỳ (chưa phải đã ghi sổ mới vào báo cáo này) và các bút toán lệch Nợ/Có bị chặn ở trang Bút toán — xử lý dứt điểm rồi tải lại báo cáo.',
      'Cần số liệu chỉ trong một tháng giữa năm: trang này cố định đầu kỳ từ 01/01 nên không thu hẹp được theo tháng — dùng Sổ cái (F-13) với khoảng Từ ngày/Đến ngày tự chọn để xem chi tiết theo tháng.'
    ],
    related: ['F-11', 'F-13', 'F-14']
  },
  {
    code: 'F-13',
    anchor: 'so-cai-chung',
    title: 'Sổ cái chung',
    icon: 'tabler-list-details',
    route: '/demo/socai',
    menuPath: 'Báo cáo kế toán → Sổ cái',
    purpose:
      'General ledger: chi tiết phát sinh theo từng tài khoản của các bút toán đã ghi sổ trong khoảng ngày, kèm số dư chạy. Hệ thống nhóm sẵn dữ liệu theo tài khoản; giao diện mở/thu gọn và tách số dư chạy thành cột Nợ/Có theo dấu.',
    when: ['Cần xem nhật ký phát sinh của một tài khoản trong kỳ', 'Cần đối chiếu số dư chạy từng dòng với chứng từ gốc'],
    steps: [
      { title: 'Chọn khoảng ngày', detail: 'Chọn từ ngày–đến ngày; báo cáo tải dữ liệu đã ghi sổ trong kỳ.' },
      { title: 'Mở/thu từng tài khoản', detail: 'Hàng cha thu gọn hiện tổng của tài khoản; khi mở ra sẽ thấy các dòng chứng từ con thụt vào với số dư chạy (âm tách sang cột Có, dương sang cột Nợ).' },
      { title: 'Đọc dòng tổng', detail: 'Cuối bảng có dòng “Tổng sổ cái chung” khớp tổng toàn bộ phát sinh trong kỳ.' },
      { title: 'Chuyển dạng Print', detail: 'Chuyển sang dạng xem Print rộng khổ ngang khi cần in sổ cái.' }
    ],
    rules: [
      'Chỉ gồm bút toán đã ghi sổ nên dữ liệu thưa hơn bảng cân đối thử (vốn có thể gồm cả nháp) — khác biệt này là có chủ đích và đã đối chiếu.'
    ],
    limits: ['Chưa xuống được chứng từ gốc ngay từ sổ cái (muốn xuống bút toán gốc, dùng Báo cáo cân đối F-11 hoặc Bảng cân đối thử F-12 cùng kỳ).'],
    prerequisites: ['Khoảng ngày cần xem phải chọn rõ Từ ngày–Đến ngày. Chỉ bút toán đã ghi sổ trong khoảng đó mới xuất hiện — chứng từ nháp không vào sổ cái.'],
    outcome: 'Số dư chạy của từng tài khoản khớp với Bảng cân đối thử (F-12) trong cùng kỳ (sổ cái chi tiết hơn vì tách từng chứng từ, cân đối thử đã cộng gộp theo tài khoản). Dòng “Tổng sổ cái chung” ở chân bảng là tổng phát sinh toàn kỳ để đối chiếu tổng thể.',
    actions: [
      { status: 'Chọn khoảng ngày', actions: 'Chọn Từ ngày/Đến ngày, báo cáo tải dữ liệu đã ghi sổ trong kỳ; chip Cân bằng/Chưa cân bằng hiện cạnh tiêu đề khi đã có số liệu' },
      { status: 'Mở/thu từng tài khoản', actions: 'Hàng cha thu gọn hiện tổng của tài khoản; mở ra thấy các dòng chứng từ con thụt vào với số dư chạy theo từng dòng' },
      { status: 'Dạng Print', actions: 'Chuyển sang dạng Print khổ ngang khi cần in sổ cái; nút “In báo cáo” tự chuyển dạng Print trước khi mở hộp in' }
    ],
    fields: [
      { name: 'Số dư chạy tách cột Nợ/Có', detail: 'Số dư lũy kế của tài khoản sau từng chứng từ được tách sang cột Nợ nếu đang dư Nợ, cột Có nếu đang dư Có — đọc một cột là biết tài khoản đang dư bên nào tại thời điểm đó.' },
      { name: 'Hàng cha theo tài khoản', detail: 'Thu gọn hiện tổng phát sinh của cả tài khoản; mở ra để trống tổng trên hàng cha và xem từng chứng từ con bên dưới.' },
      { name: 'Dòng tổng chân bảng', detail: '“Tổng sổ cái chung” cộng toàn bộ phát sinh đã ghi sổ trong kỳ — đối chiếu với chip cân bằng của Bảng cân đối thử để khẳng định sổ khớp hai chiều.' }
    ],
    examples: [
      'Số liệu sổ cái thưa hơn Bảng cân đối thử cùng kỳ: đúng thiết kế — sổ cái chỉ gồm chứng từ đã ghi sổ, cân đối thử có thể gồm cả nháp tuỳ cách tính kỳ. Muốn khớp hai trang, ghi sổ hết chứng từ của kỳ trước khi đối chiếu.',
      'Muốn từ một tài khoản xuống chứng từ gốc: sổ cái chưa có thao tác đó — mở Báo cáo cân đối (F-11) hoặc Bảng cân đối thử (F-12) cùng kỳ rồi bấm dòng tài khoản để xem bút toán cấu thành.'
    ],
    related: ['F-11', 'F-12', 'F-04']
  },
  {
    code: 'F-14',
    anchor: 'ket-qua-kinh-doanh',
    title: 'Kết quả kinh doanh (B02)',
    icon: 'tabler-chart-line',
    route: '/demo/ketquakinhdoanh',
    menuPath: 'Báo cáo kế toán → Kết quả kinh doanh',
    purpose:
      'Báo cáo kết quả hoạt động kinh doanh mẫu B02 của Việt Nam: cây chỉ tiêu 13 dòng gốc/19 nút, dựng trên cùng sườn hiển thị với Báo cáo cân đối (F-11) gồm dạng bảng, Print A4, mở/thu gọn và xuống tận bút toán gốc.',
    when: ['Cần xem lãi/lỗ theo từng chỉ tiêu mẫu B02 trong kỳ', 'Cần in mẫu B02 để trình nộp/lưu hồ sơ'],
    steps: [
      { title: 'Chọn ngày tính', detail: 'Chọn ngày tính ở hàng điều khiển — cây chỉ tiêu B02 tải tại thời điểm đó.' },
      { title: 'Mở/thu gọn chỉ tiêu', detail: 'Bấm icon xổ để xem các dòng chỉ tiêu con của từng nhóm; bật ẩn dòng 0 nếu muốn gọn báo cáo.' },
      { title: 'Xuống chứng từ gốc khi cần', detail: 'Bấm dòng lá có mã toàn chữ số (trừ mã 0) gắn tài khoản để xem bút toán cấu thành. Mã số biểu mẫu (01–60) không xuống chứng từ được.' },
      { title: 'Xem/in dạng Print', detail: 'Chuyển sang dạng Print để xem và in tờ B02 theo khổ đã căn.' }
    ],
    rules: ['Mã báo cáo được tra động theo tên “Báo cáo kết quả hoạt động kinh doanh” trên hệ thống — luôn đúng với dữ liệu hiện tại, không cố định theo id.'],
    limits: ['Dùng chung giới hạn của trang Bảng cân đối (F-11).'],
    prerequisites: ['Chỉ chứng từ đã ghi sổ tới Ngày tính đã chọn mới vào số liệu B02. Muốn lãi/lỗ một kỳ khác, đổi Ngày tính (báo cáo chốt tại một thời điểm) và đối chiếu kỳ trước bằng tính năng so sánh kỳ trước nếu cần.'],
    outcome: 'Cây chỉ tiêu B02 tại ngày tính cho biết lãi/lỗ theo từng nhóm chỉ tiêu mẫu B02; các dòng là căn cứ lập báo cáo nộp/lưu hồ sơ khi chuyển sang dạng Print. Chỉ tiêu nào gắn tài khoản số sẽ xuống được tận bút toán gốc để kiểm chứng.',
    actions: [
      { status: 'Dạng bảng', actions: 'Đổi Ngày tính, bật ẩn dòng 0, bật So sánh kỳ trước (lùi một năm theo từng dòng) — trang này không có ô Loại báo cáo như Báo cáo cân đối' },
      { status: 'Mở/thu gọn chỉ tiêu', actions: 'Bấm icon xổ ở đầu dòng để xem các dòng chỉ tiêu con của từng nhóm' },
      { status: 'Xuống chứng từ gốc', actions: 'Bấm dòng lá có mã toàn chữ số (trừ mã 0) gắn tài khoản để xem bút toán cấu thành — mã số biểu mẫu 01–60 không xuống chứng từ được' },
      { status: 'Dạng Print', actions: 'Chuyển sang Print layout hoặc bấm “In báo cáo” (tự chuyển dạng Print trước khi mở hộp in) để xem/in tờ B02' }
    ],
    fields: [
      { name: 'Cây chỉ tiêu B02', detail: 'Mẫu Báo cáo kết quả hoạt động kinh doanh của Việt Nam với 13 dòng gốc và 19 nút chỉ tiêu con; dòng cấp cao in đậm có nền nhạt như Báo cáo cân đối.' },
      { name: 'Ẩn dòng 0 và So sánh kỳ trước', detail: 'Ẩn các chỉ tiêu không phát sinh để báo cáo gọn; so sánh kỳ trước tải thêm số liệu lùi một năm ghép theo từng dòng.' }
    ],
    examples: [
      'Một chỉ tiêu hiện trống/0 dù nghĩ là có phát sinh: kiểm tra chứng từ liên quan đã ghi sổ chưa và Ngày tính đã chọn có sau ngày chứng từ không.',
      'Cần giải thích một chỉ tiêu lãi/lỗ với cấp trên: mở rộng nhóm chỉ tiêu đó rồi bấm dòng lá gắn tài khoản xuống bút toán gốc thay vì chỉ chụp màn hình tổng.'
    ],
    related: ['F-11', 'F-12', 'F-13']
  },
  {
    code: 'F-33',
    anchor: 'loai-nhan-vien',
    title: 'Loại nhân viên',
    icon: 'tabler-user-check',
    route: '/hr/employee-types',
    menuPath: 'Nhân sự → Loại nhân viên',
    purpose:
      'Danh mục phân loại nhân viên (ví dụ nhân viên chính thức, thời vụ, cộng tác viên): tên loại, mã, phạm vi quốc gia/công ty, ngày chốt lương trong kỳ và cờ tự động tạo & xác thực phiếu lương khi chốt (Auto Post). Khác mọi danh mục khác, loại nhân viên không có trạng thái “Đang dùng/Đã lưu trữ” — bản ghi loại không có khái niệm ngừng dùng, chỉ có sửa trực tiếp.',
    when: ['Cần thêm một nhóm nhân viên mới để gán vào hồ sơ nhân viên', 'Cần đối chiếu loại nhân viên nào đang được bao nhiêu người thuộc vào', 'Cấu trúc lương cần áp dụng riêng cho một loại nhân viên (F-29)'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên, Mã, Quốc gia, số Nhân viên thuộc loại (đếm trực tiếp từ hồ sơ nhân viên hiện tại), Ngày chốt lương, Auto Post và Công ty. Gõ ô tìm kiếm để lọc theo tên/mã; đổi trang ở thanh phân trang.' },
      { title: 'Tạo loại nhân viên', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên loại (bắt buộc), Mã nếu có, chọn Quốc gia/Công ty nếu loại chỉ áp dụng trong phạm vi đó (để trống = mọi quốc gia/công ty), chọn Ngày chốt lương theo mẫu, bật Auto Post nếu muốn hệ thống tự xử lý phiếu lương khi đến ngày chốt, rồi bấm Lưu (icon đĩa mềm ở header).' },
      { title: 'Sửa loại nhân viên', detail: 'Bấm vào một dòng để mở chi tiết, sửa các ô rồi bấm Lưu. Tên mới áp dụng ngay cho mọi nhân viên đang thuộc loại này ở các màn hình khác.' },
      { title: 'Không có thao tác xoá/lưu trữ', detail: 'Trang này cố ý không có nút thùng rác và công tắc đã lưu trữ: đổi nhầm tên/mã thì sửa lại trực tiếp tại chỗ, đừng tạo một loại mới trùng nghĩa rồi bỏ loại cũ.' }
    ],
    rules: [
      'Tên loại là bắt buộc; Ngày chốt lương chỉ nhận các giá trị theo mẫu của hệ thống (ngày 22–31 của tháng lương — trong đó 31 là “ngày cuối tháng”, hoặc ngày 1–9 của tháng sau), không nhập số ngày tự do.',
      'Số nhân viên thuộc loại được đếm trực tiếp từ hồ sơ nhân viên (F-01) tại thời điểm mở trang — thêm người vào loại ở hồ sơ là cột này tăng theo, không cần khai báo lại ở đây.',
      'STT đầu bảng chỉ là số đếm hiển thị theo trang, không phải mã định danh.'
    ],
    limits: ['Không xoá được bản ghi loại nhân viên ngay cả khi tạo nhầm — tạo nhầm thì liên hệ quản trị hệ thống xử lý dữ liệu nền, thay vì tạo thêm loại tương tự.', 'Chưa có nút nhảy sang danh sách nhân viên đã lọc sẵn theo loại — dùng cột số lượng và danh sách tên nhân viên chỉ đọc ở cuối form chi tiết khi cần đối chiếu.'],
    prerequisites: [
      'Quốc gia và Công ty là dữ liệu nền của hệ thống — nếu danh sách trống, liên hệ quản trị; để trống hai ô này thì loại áp dụng cho mọi quốc gia/công ty.',
      'Hồ sơ nhân viên (F-01) là nơi gắn từng người vào một loại: tạo loại xong phải mở hồ sơ của từng nhân viên và chọn loại này ở tab Công việc thì loại mới có hiệu lực thực tế.',
      'Cấu trúc lương (F-29) có thể giới hạn “Loại nhân viên áp dụng” — muốn một cấu trúc chỉ tính cho loại này, khai báo liên kết đó ở trang Cấu trúc lương sau khi đã có loại.'
    ],
    outcome: 'Loại nhân viên xuất hiện trong ô chọn trên hồ sơ nhân viên (F-01), vị trí công việc (F-34) và danh sách “Loại nhân viên áp dụng” của cấu trúc lương (F-29). Cột số nhân viên ở trang này tự tăng/giảm theo hồ sơ nhân viên mà không cần sửa lại trang này.',
    actions: [
      { status: 'Mọi loại nhân viên', actions: 'Bấm dòng mở chi tiết để sửa; không có nút lưu trữ/xoá ở bất kỳ trạng thái nào vì bản ghi loại không có khái niệm ngừng dùng' }
    ],
    fields: [
      { name: 'Tên loại nhân viên', detail: 'Bắt buộc — nhãn hiển thị trong mọi ô chọn loại nhân viên trên hệ thống.' },
      { name: 'Mã', detail: 'Mã tắt tuỳ chọn (ví dụ FT cho Full-time). Trang này hiện ô Mã để sửa được dù một số màn hình cấu hình khác ẩn trường này.' },
      { name: 'Quốc gia / Công ty', detail: 'Phạm vi áp dụng của loại: chọn cụ thể khi loại chỉ dùng trong một quốc gia/công ty, để trống là áp dụng chung.' },
      { name: 'Ngày chốt lương (Closing Date)', detail: 'Ngày chốt kỳ lương của nhóm này trong tháng: các ngày 22–31 của tháng lương (31 = ngày cuối tháng) hoặc 1–9 của tháng sau; để trống là không đặt mốc chốt riêng.' },
      { name: 'Auto Post', detail: 'Bật là đánh dấu nhóm này thuộc diện hệ thống tự tạo & xác thực phiếu lương khi đến ngày chốt — chỉ bật khi doanh nghiệp áp dụng quy trình chốt tự động, kiểm tra lại với quản trị trước khi bật.' },
      { name: 'Số nhân viên thuộc loại', detail: 'Chỉ xem: đếm trực tiếp từ hồ sơ nhân viên đang gắn loại này; muốn thêm/bớt người thì sửa ở hồ sơ nhân viên (F-01), không sửa tại đây.' }
    ],
    examples: [
      'Không thấy nút thùng rác hay công tắc “Đã lưu trữ” như các danh mục khác: đúng thiết kế của trang này — loại nhân viên không có trạng thái ngừng dùng.',
      'Đổi tên một loại xong thấy nhân viên ở các trang khác đổi theo: hồ sơ nhân viên chỉ lưu mã loại, nhãn lấy từ danh mục này nên sửa tên ở đây đổi nhãn ở khắp nơi — hãy sửa tên thật cẩn thận.',
      'Lưu bị báo ngày chốt lương không hợp lệ: giá trị gửi lên không nằm trong mẫu 22–31/1–9 — chọn lại từ danh sách mẫu có sẵn thay vì gõ tay.'
    ],
    scenario:
      'Ví dụ: doanh nghiệp thêm loại “Nhân viên thời vụ”, đặt ngày chốt lương là ngày 25 của tháng lương và tắt Auto Post. Mở hồ sơ của anh Bình (F-01) ở tab Công việc và chọn loại này; cấu trúc lương theo giờ ở F-29 được giới hạn chỉ áp dụng cho loại thời vụ. Từ đó khi lập phiếu lương tháng cho anh Bình (F-03), hệ thống tra đúng loại nhân viên để chọn cấu trúc lương theo giờ thay vì cấu trúc lương cố định của nhân viên chính thức.',
    impacts: [
      'Hồ sơ nhân viên (F-01): ô chọn loại nhân viên ở tab Công việc lấy dữ liệu từ đây — sửa tên loại là nhãn trên mọi hồ sơ đổi theo ngay.',
      'Cấu trúc lương (F-29): danh sách “Loại nhân viên áp dụng” quyết định cấu trúc nào được dùng khi lập phiếu lương cho từng người — gắn sai loại là phiếu lương có thể tính theo cấu trúc của nhóm khác.',
      'Vị trí công việc (F-34): cột “Kiểu nhân viên” của vị trí cũng lấy từ danh mục này, nên nhu cầu tuyển theo từng loại được tách bạch ngay từ khâu mô tả vị trí.',
      'Phiếu lương (F-03): ngày chốt lương và cờ Auto Post của loại là căn cứ cấu hình khi hệ thống xử lý phiếu theo đợt chốt của nhóm nhân viên này.'
    ],
    related: ['F-01', 'F-29', 'F-34', 'F-03']
  },
  {
    code: 'F-34',
    anchor: 'vi-tri-cong-viec',
    title: 'Vị trí công việc',
    icon: 'tabler-briefcase',
    route: '/hr/job-positions',
    menuPath: 'Nhân sự → Vị trí công việc',
    purpose:
      'Danh mục vị trí/chức danh công việc trong doanh nghiệp (ví dụ Kế toán trưởng, Kỹ sư phần mềm, Nhân viên bán hàng): thuộc phòng ban nào, thuộc công ty nào, kiểu nhân viên nào, ai là chuyên viên tuyển dụng cho vị trí, đang cần tuyển thêm bao nhiêu người, mô tả công việc và yêu cầu. Vị trí là dữ liệu nền để gắn vào hồ sơ từng nhân viên.',
    when: ['Cần thêm một chức danh mới vào cơ cấu tổ chức', 'Cần xem một vị trí hiện có bao nhiêu người, đang thiếu bao nhiêu so với mục tiêu tuyển', 'Cần mô tả công việc/yêu cầu ứng viên cho đợt tuyển'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên vị trí, Phòng ban, Kiểu nhân viên, Số nhân viên hiện tại (đếm từ hồ sơ nhân viên), Mục tiêu tuyển, Tổng dự kiến (= hiện tại + mục tiêu tuyển) và Trạng thái. Bật công tắc “Hiển thị vị trí đã lưu trữ” khi cần xem cả vị trí đã ngừng dùng.' },
      { title: 'Tạo vị trí mới', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên vị trí (bắt buộc) và Công ty (bắt buộc — lúc tạo mới hệ thống tự chọn công ty đầu tiên trong danh mục, đổi lại nếu cần), chọn Phòng ban/Kiểu nhân viên/Chuyên viên tuyển dụng nếu có, nhập Mục tiêu tuyển và Trình tự, viết Mô tả công việc + Yêu cầu, rồi bấm Lưu ở header.' },
      { title: 'Sửa vị trí', detail: 'Bấm vào một dòng để mở chi tiết. Các ô Phòng ban và Chuyên viên tuyển dụng chỉ hiện người/phòng thuộc đúng công ty đang chọn ở ô Công ty — đổi Công ty là hai ô này lọc lại theo.' },
      { title: 'Ngừng dùng vị trí (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: vị trí chuyển sang đã lưu trữ (Trạng thái “false”), ẩn khỏi mặc định nhưng hồ sơ nhân viên cũ đã gắn vị trí này vẫn nguyên vẹn.' }
    ],
    rules: [
      'Tên vị trí và Công ty là bắt buộc. Phòng ban được chọn phải thuộc đúng công ty đã chọn ở ô Công ty (hoặc phòng ban không gắn công ty) — phòng ban của công ty khác sẽ không hiện trong ô chọn.',
      'Số nhân viên hiện tại và Tổng dự kiến được tính trực tiếp từ hồ sơ nhân viên tại thời điểm mở trang: Hiện tại = số hồ sơ đang gắn vị trí này; Dự kiến = Hiện tại + Mục tiêu tuyển. Muốn con số thay đổi đúng cách là sửa hồ sơ nhân viên (F-01) hoặc Mục tiêu tuyển, không nhập tay hai cột này.',
      'Mô tả công việc giữ nguyên văn bản như đã nhập kể cả mã định dạng HTML nếu dữ liệu cũ có — thấy các mã “<p>…</p>” trong ô mô tả của vị trí cũ là chuyện bình thường, không phải lỗi hiển thị.'
    ],
    limits: ['Kỹ năng mong đợi ở cuối form là khối chỉ xem (đọc từ dữ liệu kỹ năng nền của hệ thống) — chưa sửa được danh sách kỹ năng ngay trên trang này.', 'Chưa có trình soạn thảo văn bản giàu định dạng cho Mô tả công việc/Yêu cầu.', 'Thứ tự danh sách sắp theo Trình tự trong phạm vi trang đang xem; chưa có thao tác kéo-thả sắp xếp như bản gốc.'],
    prerequisites: [
      'Công ty phải có sẵn trong dữ liệu nền (hiện tối thiểu một công ty mới chọn được ở ô bắt buộc Công ty).',
      'Phòng ban (F-35) phải được tạo trước nếu vị trí thuộc một phòng ban cụ thể — và phòng ban đó phải cùng công ty với vị trí.',
      'Kiểu nhân viên (F-33) nếu vị trí chỉ tuyển một loại nhân viên nhất định; Chuyên viên tuyển dụng phải là một nhân viên đã có hồ sơ (F-01) thuộc cùng công ty.'
    ],
    outcome: 'Vị trí mới xuất hiện trong ô chọn vị trí trên hồ sơ nhân viên (F-01). Số hiện tại và Tổng dự kiến trên trang này/bảng danh sách tự cập nhật khi hồ sơ nhân viên được tạo, đổi vị trí hoặc lưu trữ — không cần quay lại đây sửa số tay.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị vị trí đã lưu trữ”; mở chi tiết và bật lại Đang sử dụng nếu muốn dùng tiếp — các hồ sơ nhân viên cũ đã gắn vị trí vẫn giữ nguyên liên kết' }
    ],
    fields: [
      { name: 'Tên vị trí công việc', detail: 'Bắt buộc — nhãn hiển thị trên hồ sơ nhân viên và các báo cáo nhân sự theo vị trí.' },
      { name: 'Công ty', detail: 'Bắt buộc — quyết định phòng ban/chuyên viên tuyển dụng hiện trong các ô chọn bên dưới; lúc tạo mới hệ thống tự điền công ty đầu tiên trong danh mục.' },
      { name: 'Phòng ban', detail: 'Tuỳ chọn: phòng ban trực thuộc của vị trí, chỉ hiện phòng ban cùng công ty đã chọn ở trên.' },
      { name: 'Kiểu nhân viên', detail: 'Tuỳ chọn: loại nhân viên mà vị trí này hướng tới tuyển (F-33) — để trống là không giới hạn.' },
      { name: 'Chuyên viên tuyển dụng', detail: 'Tuỳ chọn: nhân viên phụ trách tuyển dụng cho vị trí này, chỉ lọc nhân viên cùng công ty.' },
      { name: 'Mục tiêu tuyển (nhân viên)', detail: 'Số người còn thiếu muốn tuyển thêm cho vị trí: Tổng dự kiến = số hiện tại + mục tiêu này.' },
      { name: 'Mô tả công việc / Yêu cầu', detail: 'Nội dung mô tả và điều kiện ứng viên của vị trí — hai ô văn bản nhiều dòng, giữ nguyên văn như đã nhập.' },
      { name: 'Kỹ năng mong đợi', detail: 'Chỉ xem khi sửa: danh sách kỹ năng gắn với vị trí từ dữ liệu nền — trang này chưa cho sửa danh sách kỹ năng tại chỗ.' }
    ],
    examples: [
      'Đổi Mục tiêu tuyển từ 2 lên 3 mà cột “Tổng dự kiến” trên danh sách cũng tăng theo: đúng thiết kế — trang này tính dự kiến trực tiếp từ số hiện tại cộng mục tiêu mỗi lần mở, không phải con số lưu cứng cần sửa tay.',
      'Ô Phòng ban trống dù chắc chắn có phòng ban đó: phòng ban thuộc công ty khác với ô Công ty đang chọn — đổi lại Công ty cho khớp rồi chọn phòng ban.',
      'Ô Mô tả công việc của vị trí cũ hiện toàn mã “<p>…</p>”: dữ liệu gốc của vị trí đó được viết bằng trình soạn thảo giàu văn bản, hệ thống giữ nguyên văn — khi sửa nội dung, hãy gõ lại đoạn văn bản thuần nếu muốn sạch.'
    ],
    scenario:
      'Ví dụ: Phòng Kỹ thuật cần thêm 2 kỹ sư phần mềm. Tạo vị trí “Kỹ sư phần mềm” thuộc phòng Kỹ thuật (F-35), kiểu nhân viên chính thức, mục tiêu tuyển = 2, chuyên viên tuyển dụng là chị Lan (F-01). Trang này hiện Số hiện tại = 1 (anh Tuấn đang gắn vị trí này), Tổng dự kiến = 3. Sau khi tuyển và tạo hồ sơ cho chị Mai gắn vị trí này (F-01), Số hiện tại tự thành 2 và khoảng thiếu so với mục tiêu hiện rõ ngay trên danh sách vị trí.',
    impacts: [
      'Hồ sơ nhân viên (F-01): ô chọn vị trí ở tab Công việc lấy từ đây — đổi tên vị trí là nhãn trên mọi hồ sơ đổi theo; lưu trữ vị trí không gỡ liên kết khỏi các hồ sơ cũ.',
      'Phòng ban (F-35): vị trí khai báo phòng ban trực thuộc — một phòng ban đổi tên/di chuyển thì tên đầy đủ của phòng ban đó ở trang Phòng ban và trên vị trí cùng thay đổi theo dữ liệu nền.',
      'Phiếu lương (F-03): vị trí của nhân viên là một trong các chiều phân loại khi xem phiếu lương theo nhân sự — hồ sơ gắn sai vị trí sẽ làm báo cáo theo vị trí lệch, dù tiền lương không đổi.'
    ],
    related: ['F-01', 'F-35', 'F-33', 'F-03']
  },
  {
    code: 'F-35',
    anchor: 'phong-ban',
    title: 'Phòng ban',
    icon: 'tabler-building',
    route: '/hr/departments',
    menuPath: 'Nhân sự → Phòng ban',
    purpose:
      'Danh mục cây tổ chức doanh nghiệp: các phòng ban/bộ phận lồng nhau (ví dụ Khối Văn phòng → Phòng Hành chính nhân sự), mỗi phòng ban có quản lý, công ty trực thuộc, màu nhận diện và số nhân viên. Phòng ban là dữ liệu nền xuất hiện khắp hệ thống nhân sự: trên hồ sơ nhân viên, đơn nghỉ, phân bổ và vị trí công việc.',
    when: ['Cần dựng cơ cấu tổ chức (thêm phòng ban mới, chia phòng ban cũ thành các phòng nhỏ hơn)', 'Cần xem một phòng ban hiện có bao nhiêu nhân viên và quản lý là ai', 'Cần đổi quản lý hoặc chuyển một phòng ban sang trực thuộc phòng ban khác'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên phòng ban, Tên đầy đủ (chuỗi cha/con, ví dụ “Khối Văn phòng / Phòng Hành chính nhân sự”), Phòng ban cấp trên, Quản lý, Công ty, số Nhân viên thuộc phòng ban (đếm từ hồ sơ nhân viên), ô Màu kèm chỉ số màu 0–11 và Trạng thái. Bật “Hiển thị phòng ban đã lưu trữ” khi cần xem cả phòng đã ngừng dùng.' },
      { title: 'Tạo phòng ban', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên phòng ban (bắt buộc), chọn Quản lý (nhân viên có sẵn), Phòng ban cấp trên nếu đây là phòng con, Công ty (để trống = phòng dùng chung mọi công ty), chọn Màu sắc để nhận diện trên các màn hình khác, rồi bấm Lưu ở header.' },
      { title: 'Sửa / di chuyển phòng ban', detail: 'Bấm vào một dòng để mở chi tiết. Đổi “Phòng ban cấp trên” là di chuyển cả cây con phía dưới theo: ô Tên đầy đủ chỉ đọc trên form tự cập nhật chuỗi mới trước khi lưu để đối chiếu, và sau khi lưu hệ thống tính lại tên đầy đủ cho toàn bộ phòng ban con cháu.' },
      { title: 'Ngừng dùng phòng ban (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: phòng ban chuyển sang đã lưu trữ (Trạng thái “false”), ẩn khỏi mặc định nhưng hồ sơ nhân viên và chứng từ cũ đã gắn phòng ban này vẫn nguyên vẹn.' }
    ],
    rules: [
      'Tên phòng ban là bắt buộc. Phòng ban cấp trên không được là chính phòng ban đó hay thuộc cây con cháu của nó, và phải cùng công ty (hoặc không gắn công ty) — các phòng ban vi phạm điều kiện này bị loại khỏi ô chọn Phòng ban cấp trên.',
      'Số nhân viên thuộc phòng ban được đếm trực tiếp từ hồ sơ nhân viên (F-01) theo phòng ban hiện tại của từng người — chuyển người sang phòng khác ở hồ sơ là cột này tự đổi theo, không cần sửa lại trang này.',
      'Tên đầy đủ là trường chỉ đọc do hệ thống tính từ chuỗi phòng ban cha: đổi tên phòng cha hoặc đổi cấp trên thì tên đầy đủ của mọi phòng ban con cháu tự đổi theo sau lần lưu — không nhập tay trường này.',
      'Màu 0 là màu mặc định (không tô); các số 1–11 là màu nhận diện phòng ban trên các màn hình nhân sự khác.'
    ],
    limits: ['Danh sách hiển thị phẳng theo chuẩn chung của hệ thống, chưa có dạng cây thu/mở hay sơ đồ tổ chức.', 'Các nút xem nhanh nhân viên/phòng ban con/kế hoạch của bản Odoo được thể hiện bằng khối chỉ đọc ở cuối form (số nhân viên, danh sách thành viên, phòng ban cấp dưới, số kế hoạch) thay vì nhảy trang.', 'Ghi chú nội bộ của phòng ban (nếu dữ liệu cũ có) được hệ thống giữ nguyên khi lưu từ trang này — hiện chưa có ô để sửa ghi chú tại đây.'],
    prerequisites: [
      'Quản lý phòng ban phải là nhân viên đã có hồ sơ (F-01) — chọn người đó ở ô Quản lý; chưa có hồ sơ thì tạo hồ sơ trước rồi quay lại đây.',
      'Phòng ban cấp trên phải được tạo trước (theo thứ tự từ tổng công ty xuống bộ phận nhỏ); phòng ban gốc thì để trống ô Phòng ban cấp trên.',
      'Công ty là dữ liệu nền — để trống ô Công ty nghĩa là phòng ban hiển thị với tất cả công ty; khi lưu một phòng chưa gắn công ty, hệ thống gán công ty đầu tiên trong danh mục làm công ty mặc định.'
    ],
    outcome: 'Phòng ban mới xuất hiện trong ô chọn phòng ban trên hồ sơ nhân viên (F-01), vị trí công việc (F-34), đơn nghỉ và phân bổ nghỉ. Cột số nhân viên và khối thành viên/phòng ban cấp dưới trên trang này tự cập nhật theo hồ sơ nhân viên mà không cần sửa lại phòng ban.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa/tổ chức lại cây; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị phòng ban đã lưu trữ”; mở chi tiết và bật lại Đang sử dụng nếu muốn dùng tiếp — liên kết cũ trên hồ sơ/chứng từ vẫn nguyên vẹn' }
    ],
    fields: [
      { name: 'Tên phòng ban', detail: 'Bắt buộc — tên ngắn của phòng ban, là thành phần cuối cùng trong chuỗi Tên đầy đủ.' },
      { name: 'Quản lý', detail: 'Tuỳ chọn: nhân viên phụ trách phòng ban, chỉ lọc nhân viên cùng công ty với phòng ban đang sửa.' },
      { name: 'Phòng ban cấp trên', detail: 'Tuỳ chọn: phòng cha trực tiếp quản lý phòng này; để trống là phòng gốc. Danh sách đã loại chính phòng đang sửa và toàn bộ cây con cháu của nó, đồng thời chỉ hiện phòng cùng công ty.' },
      { name: 'Công ty', detail: 'Để trống là phòng dùng chung mọi công ty; chọn cụ thể khi phòng chỉ thuộc một công ty — lưu ý hệ thống gán công ty đầu tiên trong danh mục cho phòng chưa gắn công ty khi lưu.' },
      { name: 'Màu sắc', detail: 'Chỉ số màu nhận diện 0–11 của phòng ban trên các màn hình nhân sự; 0 là mặc định không tô màu.' },
      { name: 'Tên đầy đủ', detail: 'Chỉ xem: chuỗi “Phòng cha / … / Phòng này” do hệ thống tính từ cây tổ chức — đổi tên/di chuyển ở form này là chuỗi tự đổi theo để đối chiếu trước khi lưu.' },
      { name: 'Số nhân viên / Thành viên', detail: 'Chỉ xem: đếm và liệt kê nhân viên hiện thuộc phòng ban trực tiếp (không tính phòng con) từ hồ sơ nhân viên.' }
    ],
    examples: [
      'Không chọn được một phòng ban làm cấp trên: phòng đó đang là chính phòng đang sửa, thuộc cây con cháu của nó, hoặc khác công ty — đây là các loại bị hệ thống loại khỏi ô chọn để tránh vòng lặp tổ chức.',
      'Đổi tên một phòng cha xong thấy tên đầy đủ của các phòng con đổi theo ở lần mở trang sau: đúng thiết kế — hệ thống tính lại tên đầy đủ cho toàn cây sau mỗi lần lưu phòng ban.',
      'Cột Nhân viên bằng 0 dù phòng ban là phòng lớn: nhân viên được gắn theo phòng ban trực tiếp của từng người ở hồ sơ (F-01) — kiểm tra phòng ban trên tab Công việc của từng hồ sơ, kể cả các phòng con bên dưới.'
    ],
    scenario:
      'Ví dụ: tạo “Khối Văn phòng” làm phòng gốc, rồi tạo “Phòng Hành chính nhân sự” với cấp trên là Khối Văn phòng — Tên đầy đủ hiện “Khối Văn phòng / Phòng Hành chính nhân sự”. Chuyển chị Hoa sang phòng này ở hồ sơ nhân viên (F-01): cột Nhân viên của phòng thành 1 và tên chị Hoa xuất hiện trong khối Thành viên. Khi chị Hoa lập đơn nghỉ (F-25), phòng ban trên đơn tự là Phòng Hành chính nhân sự theo hồ sơ của chị — không phải chọn tay phòng ban trên từng đơn.',
    impacts: [
      'Hồ sơ nhân viên (F-01): phòng ban ở tab Công việc lấy từ đây — lưu trữ một phòng ban không gỡ phòng khỏi các hồ sơ cũ, nhưng người dùng mới sẽ không chọn lại được phòng đã lưu trữ.',
      'Đơn nghỉ và phân bổ nghỉ (F-25, F-26): phòng ban trên đơn/phân bổ suy từ hồ sơ nhân viên thuộc phòng ban nào — sai phòng ban trên hồ sơ là đơn nghỉ của người đó hiện sai phòng ở mọi màn hình tra cứu.',
      'Vị trí công việc (F-34): mỗi vị trí khai báo phòng ban trực thuộc tại đây — cơ cấu phòng ban thay đổi thì vị trí nên được rà soát lại để khớp phòng mới.',
      'Toàn bộ tra cứu nhân sự: tên đầy đủ của phòng ban là nhãn hiển thị trên lưới chấm công, lưới nghỉ và danh sách nhân viên — đổi tên một phòng là nhãn đổi ở khắp các nơi tra cứu.'
    ],
    related: ['F-01', 'F-34', 'F-25', 'F-26']
  },
  {
    code: 'F-24',
    anchor: 'tong-quan-nghi-phep',
    title: 'Tổng quan ngày nghỉ (lưới tháng)',
    icon: 'tabler-calendar-month',
    route: '/hr/time-off',
    menuPath: 'Bảng lương → Tổng quan ngày nghỉ',
    purpose:
      'Xem toàn bộ đơn nghỉ của mọi nhân viên trên một lưới tháng (hàng là nhân viên, cột là từng ngày) và thao tác ngay tại ô ngày: xem các đơn phủ ngày đó, tạo/sửa đơn, duyệt/từ chối/huỷ — như bản đồ gantt tháng. Cùng một nguồn dữ liệu đơn nghỉ với trang Ngày nghỉ dạng danh sách (F-25): trang này hợp để nhìn tổng quan theo tháng và xử lý nhanh theo ngày, trang danh sách hợp để tìm/duyệt từng đơn lẻ.',
    when: ['Cần nhìn nhanh cả tháng ai đang nghỉ ngày nào để xếp lịch làm việc', 'Cần tạo đơn nghỉ nhanh cho một nhân viên ngay tại ngày bắt đầu nghỉ', 'Quản lý cần duyệt/từ chối đơn ngay trên lưới tháng'],
    steps: [
      { title: 'Chọn tháng và xem lưới', detail: 'Bấm nút tháng trước/sau ở header (hoặc nút Tải lại icon làm mới — lưu ý trang này không có nút tạo mới riêng trên thanh công cụ). Mỗi ô ngày hiện mã loại nghỉ rút gọn kèm phân đoạn (ví dụ 105, ½S buổi sáng, ½C buổi chiều, hoặc số giờ) trên nền màu theo trạng thái duyệt; ngày nghỉ theo lịch làm việc được tô nền mờ, hôm nay được tô cam nhạt. Rê chuột lên ô có đơn để xem danh sách từng đơn trong tooltip.' },
      { title: 'Tạo đơn nghỉ tại ô ngày', detail: 'Bấm vào bất kỳ ô ngày nào (kể cả ô trống) để mở hộp thoại của ngày đó → Tạo đơn nghỉ → chọn Loại nghỉ (chỉ hiện loại còn được chọn khi tạo đơn), lý do tuỳ chọn, Từ ngày/Đến ngày và Thời lượng theo loại (cả ngày, buổi sáng/chiều với loại nửa ngày, hoặc theo giờ) → Tạo đơn. Đơn mới vào trạng thái Chờ duyệt.' },
      { title: 'Duyệt / từ chối / huỷ trên thẻ đơn', detail: 'Trong hộp thoại ngày, mỗi đơn có thẻ riêng với nút theo trạng thái: Duyệt (loại duyệt hai bậc thì lần bấm đầu là “Duyệt bước 1”, lần sau mới là duyệt cuối), Đưa về chờ duyệt, Từ chối, Huỷ đơn, Sửa (lưu sửa là đơn quay về chờ duyệt), Xoá (chỉ khi chưa duyệt). Thao tác xong lưới tự tải lại tháng hiện tại.' },
      { title: 'Sửa đơn từ thẻ đơn', detail: 'Trên thẻ đơn đang ở trạng thái cho phép, bấm Sửa để mở form sửa trong cùng hộp thoại, đổi ngày/thời lượng/lý do rồi lưu — lưu xong đơn quay về Chờ duyệt như đơn mới sửa, cần duyệt lại từ đầu.' }
    ],
    lifecycle: ['Chờ duyệt', 'Duyệt bước 1', 'Đã duyệt', 'Từ chối', 'Đã huỷ'],
    rules: [
      'Đơn nghỉ không có trạng thái Nháp: tạo xong là Chờ duyệt ngay, phải qua duyệt mới có hiệu lực với chấm công và phiếu lương.',
      'Loại nghỉ duyệt hai bậc (both) phải duyệt hai lần liên tiếp: lần đầu lên Duyệt bước 1 chưa trừ số dư và chưa có hiệu lực chính thức, lần hai mới thành Đã duyệt.',
      'Chỉ đơn Đã duyệt mới được tính vào phiếu lương (dòng nghỉ theo loại có trả hay không trả) và giảm số dư phân bổ — đơn chờ duyệt/từ chối không ảnh hưởng tiền lương.',
      'Sửa một đơn (trừ đơn đã Đã duyệt/Từ chối) luôn đưa đơn về Chờ duyệt — coi như làm lại quy trình duyệt, không giữ nguyên kết quả duyệt cũ.',
      'Loại nghỉ bật “Cho phép âm” (F-27) được duyệt vượt số dư hiện có tới ngưỡng Âm tối đa đã khai — nhưng vẫn phải đã có phân bổ đã duyệt cho loại đó; chưa có phân bổ đã duyệt nào thì vẫn bị chặn dù còn ngưỡng âm.',
      'Lưới này chỉ hiện đơn nghỉ thật: các dòng tăng ca mà hệ thống chấm công ghi nhận vào cùng kho dữ liệu đơn để tính lương (hiện đúng chỗ ở trang Chấm công F-02) đã được tách ra khỏi danh sách đơn nghỉ ở cả trang này lẫn trang Ngày nghỉ danh sách (F-25) — thấy một dòng tăng ca ở đây là dữ liệu cũ từ trước thay đổi này hoặc hệ thống nền chưa chạy bản mới, không phải đơn nghỉ cần duyệt.'
    ],
    limits: ['Chưa có tạo đơn cho nhiều nhân viên cùng lúc (nghỉ theo nhóm/phòng) — tạo từng người tại ô ngày của người đó.', 'Chưa có đính kèm giấy tờ chứng minh cho loại nghỉ yêu cầu chứng từ; chưa có góc nhìn năm dạng lịch/gantt như bản gốc.', 'Trang này chỉ hiện số dư còn lại khi tạo/sửa đơn — quản lý hạn mức gốc nằm ở Phân bổ ngày nghỉ (F-26).'],
    prerequisites: [
      'Nhân viên phải có hồ sơ (F-01) và được gắn Lịch làm việc (F-28) — lịch quyết định đâu là ngày làm việc/ngày nghỉ theo lịch, giờ chuẩn mỗi ngày để tính thời lượng nửa ngày/theo giờ.',
      'Loại nghỉ phải là Loại thời gian (F-27) đã bật “Chọn được khi tạo đơn nghỉ” — loại chưa bật sẽ không hiện trong ô chọn Loại nghỉ của form tạo đơn ở cả hai trang nghỉ.',
      'Nếu loại nghỉ yêu cầu cấp phát, nhân viên phải có Phân bổ ngày nghỉ (F-26) đã duyệt cho loại đó thì mới còn số dư để duyệt đơn — thiếu phân bổ thì bước duyệt sẽ bị chặn kèm lý do số dư.',
      'Ngày lễ chung và kỳ nghỉ theo lịch từng người đến từ dữ liệu Lịch làm việc (F-28) — nền mờ cuối tuần/lễ trên lưới là nhờ dữ liệu này, không khai báo lại ở trang nghỉ.'
    ],
    outcome: 'Đơn nghỉ duyệt xong hiện nền Đã duyệt trên lưới tháng ở cả trang này (F-24) và trang Ngày nghỉ danh sách (F-25) vì cùng một nguồn dữ liệu; ngày đó trở thành ngày nghỉ của nhân viên trên lưới Chấm công (F-02) và sinh dòng nghỉ trên phiếu lương kỳ tương ứng (F-03). Số dư phân bổ (F-26) giảm đúng thời lượng đã duyệt.',
    actions: [
      { status: 'Chờ duyệt (confirm)', actions: 'Duyệt (hoặc Duyệt bước 1 với loại duyệt hai bậc) · Từ chối · Huỷ đơn · Sửa · Xoá' },
      { status: 'Duyệt bước 1 (validate1)', actions: 'Duyệt bước cuối · Đưa về chờ duyệt · Từ chối · Huỷ đơn · Sửa — lưu sửa là quay về Chờ duyệt' },
      { status: 'Đã duyệt (validate)', actions: 'Đưa về chờ duyệt (để duyệt lại từ đầu) hoặc Huỷ đơn — không sửa ngày và không xoá trực tiếp được' },
      { status: 'Từ chối (refuse) / Đã huỷ (cancel)', actions: 'Đưa về chờ duyệt để xử lý lại; đơn đã huỷ còn sửa/xoá được, đơn đã từ chối không sửa trực tiếp mà phải đưa về chờ duyệt trước' }
    ],
    fields: [
      { name: 'Loại nghỉ', detail: 'Bắt buộc: loại thời gian dùng cho nghỉ (F-27) còn được chọn khi tạo đơn — mã loại rút gọn hiện trên ô lưới (bỏ tiền tố LEAVE).' },
      { name: 'Từ ngày / Đến ngày', detail: 'Bắt buộc: khoảng nghỉ của đơn; thời lượng được tính theo Lịch làm việc của nhân viên cho khoảng này.' },
      { name: 'Thời lượng', detail: 'Theo đơn vị của loại nghỉ: cả ngày / buổi sáng / buổi chiều với loại nửa ngày, hoặc số giờ cụ thể với loại theo giờ (không vượt quá giờ chuẩn của khoảng).' },
      { name: 'Số dư còn lại', detail: 'Chỉ xem, hiện trong form khi loại yêu cầu cấp phát: quỹ đã phân bổ đã duyệt (F-26) trừ đi các đơn đã duyệt của loại đó — duyệt đơn vượt số dư sẽ bị chặn.' },
      { name: 'Lý do (mô tả)', detail: 'Tuỳ chọn: ghi chú của đơn nghỉ, hiện trên thẻ đơn và trang Ngày nghỉ danh sách (F-25).' }
    ],
    examples: [
      'Bấm ô ngày trống cuối tuần/lễ vẫn tạo đơn được: nền mờ chỉ chỉ “ngày không làm việc theo lịch”, không cấm khai báo nghỉ — thời lượng thực tính lúc lưu sẽ theo lịch của nhân viên cho khoảng đã chọn.',
      'Tạo đơn xong không thấy ô lưới đổi màu: đơn mới ở Chờ duyệt (nền xanh dương nhạt) chứ chưa có hiệu lực — phải duyệt xong mới chuyển nền Đã duyệt và mới vào chấm công/phiếu lương.',
      'Duyệt bị chặn với thông báo thiếu số dư: loại nghỉ này yêu cầu phân bổ mà nhân viên chưa có phân bổ đã duyệt (F-26) đủ cho thời lượng — bổ sung phân bổ và duyệt phân bổ trước, quay lại duyệt đơn sau.',
      'Cần sửa ngày của một đơn đã Đã duyệt: đưa đơn về Chờ duyệt trước (thẻ đơn có nút Đưa về chờ duyệt), sửa xong phải duyệt lại — hệ thống không cho sửa trực tiếp đơn đã có hiệu lực.'
    ],
    scenario:
      'Ví dụ: chị An xin nghỉ phép năm 2 ngày (15–16/06). Tại ô 15/06 của chị trên lưới, bấm Tạo đơn nghỉ, chọn loại Nghỉ phép năm (loại này yêu cầu phân bổ F-26 và chị còn 10 ngày dư), thời lượng cả ngày. Đơn ở Chờ duyệt; trưởng phòng bấm Duyệt bước 1 rồi Duyệt lần hai — ô 15–16/06 chuyển nền Đã duyệt, số dư phép của chị trên trang Phân bổ giảm 2 ngày, lưới Chấm công (F-02) hai ngày đó thành ngày nghỉ theo đơn thay vì ca làm, và khi lập phiếu lương tháng 06 (F-03) hai ngày này xuất hiện ở tab Ngày công với trạng thái có trả lương như cấu hình loại nghỉ.',
    impacts: [
      'Trang Ngày nghỉ danh sách (F-25): cùng một nguồn đơn — tạo/duyệt ở lưới này hiện ngay ở danh sách và ngược lại; duyệt hàng loạt từng đơn nên dùng F-25.',
      'Chấm công (F-02): đơn Đã duyệt phủ ngày nào thì lưới chấm công ngày đó thành ngày nghỉ của nhân viên (thay cho giờ làm kỳ vọng), ảnh hưởng giờ chuẩn và dòng tăng ca của tháng.',
      'Phiếu lương (F-03): chỉ đơn Đã duyệt mới sinh dòng ngày công nghỉ trên phiếu lương — dòng nghỉ có trả hay không trả theo cấu hình “Tính là/Tỷ lệ trả lương” của Loại thời gian (F-27).',
      'Số dư phân bổ (F-26): duyệt cuối một đơn làm tăng phần “Đã dùng” của phân bổ tương ứng; huỷ/đưa về chờ duyệt đơn đã duyệt sẽ hoàn lại số dư theo đúng thời lượng.'
    ],
    related: ['F-25', 'F-26', 'F-27', 'F-28', 'F-02', 'F-03']
  },
  {
    code: 'F-25',
    anchor: 'ngay-nghi',
    title: 'Ngày nghỉ (danh sách + chi tiết)',
    icon: 'tabler-calendar-off',
    route: '/hr/leaves',
    menuPath: 'Bảng lương → Ngày nghỉ',
    purpose:
      'Quản lý từng đơn nghỉ (hr.leave) dạng danh sách có tìm kiếm/lọc và form chi tiết một khối: xem toàn bộ đơn của mọi nhân viên, duyệt/từ chối nhanh ngay trên dòng đang chờ, hoặc mở chi tiết để sửa và xử lý theo trạng thái. Đây là mặt danh sách của cùng nguồn dữ liệu với lưới Tổng quan ngày nghỉ (F-24) — khác lưới ở chỗ tìm/lọc/duyệt theo từng đơn; muốn nhìn cả tháng ai nghỉ ngày nào hoặc tạo đơn ngay tại ô ngày thì dùng F-24.',
    when: ['Cần tìm một đơn nghỉ cụ thể theo nhân viên/loại nghỉ/trạng thái', 'Quản lý/HR cần duyệt hàng loạt đơn đang Chờ duyệt trong kỳ', 'Nhân viên cần tạo đơn nghỉ của mình và theo dõi số dư còn lại ngay trên form'],
    steps: [
      { title: 'Tìm và lọc danh sách', detail: 'Gõ ô tìm kiếm (theo nhân viên/mô tả/mã loại) và lọc Trạng thái/Loại nghỉ nếu cần; đổi trang ở thanh phân trang cuối bảng. Cột Trạng thái hiện mã trạng thái chữ thường (confirm/validate1/validate/refuse/cancel — đối chiếu nghĩa ở bảng dịch mã trạng thái trong tài liệu này).' },
      { title: 'Duyệt/từ chối nhanh trên dòng', detail: 'Dòng đang Chờ duyệt có icon duyệt (✔) và từ chối (✖) ở cuối dòng: bấm ✔ là duyệt ngay không hỏi lại (loại duyệt hai bậc thì nhãn là “Duyệt bước 1” ở lần đầu), bấm ✖ là từ chối ngay. Lỗi chặn (ví dụ thiếu số dư) hiện nguyên văn ở dòng đỏ đầu trang.' },
      { title: 'Tạo đơn nghỉ', detail: 'Bấm Tạo mới (dấu cộng), chọn Nhân viên và Loại nghỉ (chỉ loại còn chọn được khi tạo đơn), điền Từ ngày/Đến ngày và Thời lượng theo loại, xem dòng Số dư còn lại nếu loại yêu cầu phân bổ, rồi bấm Lưu. Đơn mới vào Chờ duyệt.' },
      { title: 'Mở chi tiết để sửa và xử lý', detail: 'Bấm dòng để mở chi tiết: các nút Duyệt/Từ chối/Huỷ/Đưa về chờ duyệt/Xoá hiện theo trạng thái của đơn; sửa form rồi bấm Lưu khi đơn còn sửa được. Đơn đang Duyệt bước 1 hiện form chỉ xem ở trang này — muốn sửa đơn ở trạng thái đó, mở lưới Tổng quan ngày nghỉ (F-24) tại ngày của đơn.' }
    ],
    lifecycle: ['Chờ duyệt', 'Duyệt bước 1', 'Đã duyệt', 'Từ chối', 'Đã huỷ'],
    rules: [
      'Đơn nghỉ không có trạng thái Nháp: tạo xong là Chờ duyệt, chỉ Đã duyệt mới có hiệu lực với chấm công (F-02) và phiếu lương (F-03).',
      'Lưu sửa một đơn đưa đơn về Chờ duyệt — kết quả duyệt trước đó không còn hiệu lực, phải duyệt lại.',
      'Duyệt đơn của loại yêu cầu phân bổ bị chặn khi số dư (phân bổ đã duyệt trừ đơn đã duyệt, F-26) không đủ cho thời lượng của đơn — trừ loại bật “Cho phép âm” (F-27) được vượt số dư tới ngưỡng Âm tối đa, với điều kiện vẫn đã có phân bổ đã duyệt cho loại đó.'
    ],
    limits: ['Chưa có duyệt/từ chối hàng loạt nhiều dòng cùng lúc — duyệt từng dòng bằng icon ✔/✖ hoặc từng đơn ở chi tiết.', 'Chưa có đính kèm giấy tờ cho loại nghỉ yêu cầu chứng từ; người duyệt lần đầu/lần hai thường trống vì hệ thống chưa gắn người đăng nhập làm người duyệt trên đơn.', 'Đơn Duyệt bước 1 chỉ xem ở trang này (sửa ở lưới F-24 nếu cần).'],
    prerequisites: [
      'Nhân viên phải có hồ sơ (F-01) gắn Lịch làm việc (F-28): lịch quyết định ngày/giờ chuẩn để tính thời lượng đơn và nửa ngày.',
      'Loại nghỉ phải là Loại thời gian (F-27) bật “Chọn được khi tạo đơn nghỉ”; loại chưa bật sẽ vắng trong ô chọn Loại nghỉ ở cả trang này lẫn lưới F-24.',
      'Loại yêu cầu phân bổ cần Phân bổ ngày nghỉ (F-26) đã duyệt cho nhân viên đó — dòng Số dư còn lại trên form chính là quỹ từ các phân bổ đã duyệt trừ các đơn đã duyệt.'
    ],
    outcome: 'Đơn nghỉ xuất hiện ở đây và trên lưới Tổng quan (F-24) như một nguồn dữ liệu duy nhất; đơn Đã duyệt phủ ngày nào thì lưới Chấm công (F-02) thành ngày nghỉ ngày đó và phiếu lương (F-03) sinh dòng nghỉ tương ứng, đồng thời số dư phân bổ (F-26) bị trừ đúng thời lượng.',
    actions: [
      { status: 'Chờ duyệt (confirm)', actions: 'Icon ✔ Duyệt / ✖ Từ chối ngay trên dòng; mở chi tiết để Sửa · Huỷ · Xoá' },
      { status: 'Duyệt bước 1 (validate1)', actions: 'Form chỉ xem ở trang này; icon ✔ trên dòng là duyệt bước cuối; muốn sửa hãy dùng lưới Tổng quan ngày nghỉ (F-24)' },
      { status: 'Đã duyệt (validate)', actions: 'Chỉ xem và Đưa về chờ duyệt/Huỷ từ chi tiết — không sửa ngày, không xoá trực tiếp' },
      { status: 'Từ chối (refuse)', actions: 'Đưa về chờ duyệt để xử lý lại; không sửa trực tiếp' },
      { status: 'Đã huỷ (cancel)', actions: 'Sửa được (lưu sửa quay về Chờ duyệt) hoặc Xoá qua hộp xác nhận' }
    ],
    fields: [
      { name: 'Nhân viên', detail: 'Bắt buộc: người nghỉ — Phòng ban trên form tự hiện theo hồ sơ của người này (F-01/F-35), không chọn tay.' },
      { name: 'Loại nghỉ', detail: 'Bắt buộc: loại thời gian (F-27) còn chọn được khi tạo đơn; Kiểu duyệt của loại hiện chỉ đọc cạnh ô này (duyệt thẳng hay hai bậc).' },
      { name: 'Từ ngày / Đến ngày', detail: 'Bắt buộc: khoảng nghỉ của đơn; hệ thống tính thời lượng theo Lịch làm việc của nhân viên trong khoảng này.' },
      { name: 'Thời lượng', detail: 'Chọn theo đơn vị của loại: cả ngày, buổi sáng/chiều với loại nửa ngày, hoặc số giờ với loại theo giờ (ô Số giờ nghỉ chỉ hiện với loại theo giờ).' },
      { name: 'Số dư còn lại', detail: 'Chỉ xem, hiện cho loại yêu cầu phân bổ: quỹ phân bổ đã duyệt (F-26) trừ đơn đã duyệt — số này quyết định đơn có duyệt được hay không.' },
      { name: 'Thời lượng đã tính / Người duyệt', detail: 'Chỉ xem ở cuối form: tổng ngày/giờ hệ thống tính cho đơn và người duyệt lần đầu/lần hai nếu có ghi nhận.' }
    ],
    examples: [
      'Không thấy icon duyệt trên dòng: dòng đó không ở trạng thái Chờ duyệt — mở chi tiết để xem trạng thái đầy đủ và nút xử lý của nó.',
      'Danh sách không có loại nghỉ vừa tạo ở trang Loại thời gian (F-27): kiểm tra loại đó đã bật “Chọn được khi tạo đơn nghỉ” chưa — tắt là loại ẩn khỏi mọi form tạo đơn nghỉ.',
      'Bấm duyệt mà bị báo thiếu số dư: bổ sung/duyệt Phân bổ ngày nghỉ (F-26) cho nhân viên đó trước rồi duyệt lại đơn — hệ thống chặn đúng ở bước duyệt, không chặn lúc tạo đơn.'
    ],
    scenario:
      'Ví dụ: tuần này có 12 đơn nghỉ phép năm đang Chờ duyệt. Lọc Trạng thái = Chờ duyệt, Loại nghỉ = Nghỉ phép năm trên trang này, lần lượt bấm ✔ trên từng dòng. Hai đơn của nhân viên thuộc loại duyệt hai bậc dừng ở Duyệt bước 1 sau lần bấm đầu; bấm ✔ thêm lần nữa ở chi tiết mới thành Đã duyệt. Từ thời điểm đó, hai ngày nghỉ của họ hiện nền Đã duyệt trên lưới Tổng quan (F-24), lưới Chấm công tháng ghi nhận ngày nghỉ, và số dư phép của họ ở trang Phân bổ (F-26) giảm đúng số ngày đã duyệt.',
    impacts: [
      'Tổng quan ngày nghỉ (F-24): cùng nguồn đơn — mọi thao tác ở đây (tạo/duyệt/huỷ/sửa) hiện ngay trên lưới tháng và ngược lại, không có dữ liệu riêng hai nơi.',
      'Chấm công (F-02): đơn Đã duyệt biến ngày đó thành ngày nghỉ (không còn giờ làm kỳ vọng) trên lưới chấm công của tháng tương ứng.',
      'Phiếu lương (F-03): đơn Đã duyệt sinh dòng ngày công nghỉ trên phiếu của kỳ chứa nó — có trả lương hay không theo Tỷ lệ trả lương của Loại thời gian (F-27).',
      'Phân bổ ngày nghỉ (F-26): mỗi đơn duyệt cuối làm tăng phần Đã dùng của phân bổ; đưa đơn đã duyệt về chờ duyệt/huỷ sẽ hoàn lại số dư tương ứng.'
    ],
    related: ['F-24', 'F-26', 'F-27', 'F-02', 'F-03']
  },
  {
    code: 'F-26',
    anchor: 'phan-bo-ngay-nghi',
    title: 'Phân bổ ngày nghỉ',
    icon: 'tabler-calendar-plus',
    route: '/hr/leave-allocations',
    menuPath: 'Bảng lương → Phân bổ ngày nghỉ',
    purpose:
      'Quản lý việc cấp hạn mức ngày nghỉ (hr.leave.allocation): cấp cho một nhân viên một số ngày/giờ nghỉ của một loại có yêu cầu phân bổ, trong một khoảng hiệu lực, kèm lý do và tuỳ chọn gắn kế hoạch tích lũy (cộng dồn phép theo thời gian). Phân bổ đã duyệt là “quỹ” để các đơn nghỉ của loại đó được duyệt (F-24/F-25) — chưa duyệt thì quỹ chưa tồn tại dù đã tạo bản nháp phân bổ.',
    when: ['Đầu năm/đầu kỳ cần cấp hạn mức phép năm cho nhân viên', 'Cần bổ sung hạn mức giữa kỳ (nghỉ ốm có hưởng lương, nghỉ đặc biệt…) khi quỹ hiện tại đã cạn', 'Cần tra một nhân viên đã được cấp bao nhiêu, đã dùng bao nhiêu, còn lại bao nhiêu cho từng loại nghỉ'],
    steps: [
      { title: 'Tìm và xem danh sách', detail: 'Bảng hiện Nhân viên, Phòng ban, Loại phân bổ, Tiêu đề, Hiệu lực từ/đến (đến trống hiện “Không giới hạn”), Số lượng phân bổ, Còn lại và Trạng thái. Lọc theo Trạng thái/Loại phân bổ hoặc gõ tìm kiếm theo nhân viên/tiêu đề.' },
      { title: 'Tạo phân bổ', detail: 'Bấm Tạo mới (dấu cộng), điền Tiêu đề, chọn Nhân viên (Phòng ban tự điền theo hồ sơ của người đó), chọn Loại phân bổ (chỉ loại yêu cầu phân bổ và còn chọn được khi tạo đơn nghỉ), Ngày bắt đầu hiệu lực (bắt buộc), Ngày hết hiệu lực nếu có hạn, Số lượng phân bổ theo ngày hoặc giờ tuỳ loại, Kế hoạch tích lũy nếu áp dụng và Lý do — rồi bấm Lưu. Phân bổ vào Chờ duyệt (riêng loại không cần duyệt thì tự sang Đã duyệt ngay).' },
      { title: 'Phê duyệt / Xác thực / Từ chối', detail: 'Trên dòng chờ duyệt có icon ✔ chạy đúng bước đang mở (loại duyệt hai bậc: lần đầu “Phê duyệt” lên Duyệt bước 1, lần hai “Xác thực” mới thành Đã duyệt) và icon ✖ Từ chối. Lỗi chặn hiện nguyên văn ở đầu trang.' },
      { title: 'Sửa / Xoá', detail: 'Chi tiết đang Chờ duyệt/Duyệt bước 1 sửa được các ô còn mở theo trạng thái rồi bấm Lưu; chỉ phân bổ Chờ duyệt/Từ chối mới có nút Xoá (qua hộp xác nhận) — phân bổ đã duyệt hoặc đã có đơn nghỉ duyệt trong hạn thì không xoá được.' }
    ],
    lifecycle: ['Chờ duyệt', 'Duyệt bước 1', 'Đã duyệt', 'Từ chối'],
    rules: [
      'Chỉ phân bổ Đã duyệt mới vào quỹ số dư: số dư trên form tạo/duyệt đơn nghỉ (F-24/F-25) tính từ các phân bổ đã duyệt còn hiệu lực trừ các đơn nghỉ đã duyệt của loại đó.',
      'Loại phân bổ phải là loại thời gian yêu cầu phân bổ và còn chọn được khi tạo đơn nghỉ (F-27) — các loại nghỉ không yêu cầu quỹ sẽ không hiện trong ô này.',
      'Số lượng nhập theo đơn vị của loại đó (ngày với loại nghỉ theo ngày, giờ với loại theo giờ) — hệ thống tự quy đổi hai chiều theo giờ chuẩn ngày của lịch làm việc.',
      'Kế hoạch tích lũy được chọn phải thuộc cùng loại công với phân bổ; hiệu lực kết thúc để trống nghĩa là không giới hạn tới khi có phân bổ thay thế.'
    ],
    limits: ['Chưa có màn hình quản lý bản thân kế hoạch tích lũy/cộng dồn tự động (định nghĩa chu kỳ cộng phép) trên giao diện — trang này chỉ chọn kế hoạch có sẵn khi tạo phân bổ. Hệ thống nền đã có endpoint chạy cộng dồn thủ công POST /hrm/hr/time-offs/accruals/run (kèm tuỳ chọn dryRun chỉ mô phỏng không ghi dữ liệu) — trên giao diện hiện chưa có nút gọi, nghiệp vụ cộng dồn cần quản trị hệ thống xử lý.', 'Chưa hỗ trợ phân bổ âm (cấp vượt quỹ trước cho loại cho phép âm) trên giao diện.', 'Người phê duyệt lần đầu/lần hai thường trống vì hệ thống chưa gắn người đăng nhập làm người duyệt trên phân bổ.'],
    prerequisites: [
      'Nhân viên phải có hồ sơ (F-01): Phòng ban trên phân bổ tự lấy theo hồ sơ của người đó, và lịch làm việc (F-28) của nhân viên là căn cứ quy đổi ngày ⇄ giờ cho loại theo giờ.',
      'Loại phân bổ phải được khai báo trước ở Loại thời gian (F-27) với “Yêu cầu phân bổ” bật và “Chọn được khi tạo đơn nghỉ” bật — thiếu một trong hai cờ là loại không hiện ở đây.',
      'Kế hoạch tích lũy (tuỳ chọn) là dữ liệu nền có sẵn của hệ thống và phải cùng loại công với phân bổ đang tạo.'
    ],
    outcome: 'Phân bổ Đã duyệt làm tăng quỹ số dư của nhân viên cho loại đó: dòng Số dư còn lại trên form đơn nghỉ (F-24/F-25) tăng đúng số cấp (trừ phần đã dùng), và các đơn nghỉ đang chờ duyệt đủ số dư mới duyệt được. Cột Còn lại của từng dòng phân bổ trên trang này luôn bằng Đã cấp trừ Đã dùng trong hạn hiệu lực.',
    actions: [
      { status: 'Chờ duyệt (confirm)', actions: 'Icon ✔ Phê duyệt (loại hai bậc) / Xác thực (loại duyệt thẳng) · ✖ Từ chối · Sửa · Xoá' },
      { status: 'Duyệt bước 1 (validate1)', actions: 'Icon ✔ Xác thực bước cuối · ✖ Từ chối · Sửa các ô còn mở theo trạng thái' },
      { status: 'Đã duyệt (validate)', actions: 'Chỉ xem số dư đã cấp/đã dùng/còn lại — không sửa, không xoá, không duyệt lại' },
      { status: 'Từ chối (refuse)', actions: 'Xoá được qua hộp xác nhận; loại duyệt hai bậc còn có thể phê duyệt lại từ trạng thái này, loại duyệt thẳng thì không' }
    ],
    fields: [
      { name: 'Tiêu đề', detail: 'Tên đợt cấp (ví dụ “Phép năm 2026”) — hiện trên danh sách và khi đối chiếu số dư.' },
      { name: 'Nhân viên', detail: 'Bắt buộc: người được cấp hạn mức. Loại/phòng ban khoá dần khi phân bổ tiến tới Đã duyệt.' },
      { name: 'Phòng ban', detail: 'Mặc định theo hồ sơ nhân viên (F-01/F-35) tại thời điểm tạo — là phòng ban ghi trên phân bổ để tra cứu, không phải nơi cấp quỹ riêng theo phòng.' },
      { name: 'Loại phân bổ', detail: 'Bắt buộc: loại thời gian yêu cầu phân bổ (F-27); đơn vị số lượng và kiểu duyệt kế thừa từ loại này.' },
      { name: 'Ngày bắt đầu / hết hiệu lực', detail: 'Khoảng mà quỹ được dùng: đơn nghỉ chỉ trừ vào phân bổ khi ngày nghỉ nằm trong hạn này; hết hiệu lực trống là “Không giới hạn”.' },
      { name: 'Số lượng phân bổ', detail: 'Bắt buộc: tổng ngày (hoặc giờ) cấp cho đợt này — là trần của cột Đã cấp tối đa ở khối chỉ đọc khi sửa.' },
      { name: 'Kế hoạch tích lũy', detail: 'Tuỳ chọn: kế hoạch cộng dồn phép gắn với đợt cấp (chỉ hiện các kế hoạch cùng loại công đang chọn).' },
      { name: 'Đã cấp tối đa / Đã dùng / Còn lại', detail: 'Chỉ xem khi sửa: ba số dư của riêng phân bổ này — Còn lại = Đã cấp − Đã dùng; Đã dùng tăng theo các đơn nghỉ đã duyệt thuộc loại trong hạn.' }
    ],
    examples: [
      'Nhân viên báo “không xin được phép, hệ thống báo hết số dư” mà phân bổ trên trang này vẫn còn số: kiểm tra hạn hiệu lực của phân bổ có phủ ngày nghỉ xin hay không — quỹ ngoài hạn không dùng được cho ngày đó.',
      'Tạo phân bổ xong chưa thấy số dư tăng trên form đơn nghỉ: phân bổ mới ở Chờ duyệt — quỹ chỉ cộng khi phân bổ Đã duyệt.',
      'Không xoá được một phân bổ đã duyệt: đúng rào bảo vệ — quỹ đã vào sổ và có thể đã bị đơn nghỉ tiêu dùng; muốn thu hồi thì xử lý bằng một đợt phân bổ điều chỉnh được duyệt thay vì xoá lịch sử.'
    ],
    scenario:
      'Ví dụ đầu năm 2026: HR tạo phân bổ “Phép năm 2026” cho chị An: loại Nghỉ phép năm, hiệu lực 01/01–31/12/2026, số lượng 12 ngày, lý do “Cấp phép năm theo chính sách”. Phân bổ ở Chờ duyệt → quản lý Phê duyệt → Xác thực (loại duyệt hai bậc) → Đã duyệt. Từ đây dòng Số dư còn lại trên form đơn nghỉ của chị An (F-25) hiện 12 ngày; mỗi đơn phép năm đã duyệt trừ dần số này (còn cột Còn lại của phân bổ trên trang này giảm theo), hết năm phân bổ hết hiệu lực và sang năm cấp đợt mới.',
    impacts: [
      'Đơn nghỉ ở Tổng quan (F-24) và Ngày nghỉ danh sách (F-25): số dư hiện trên form và rào chặn bước duyệt đều lấy quỹ từ các phân bổ đã duyệt ở đây — thiếu/hết quỹ là đơn không duyệt được dù nhân viên còn ngày nghỉ thực tế theo lịch.',
      'Phiếu lương (F-03): gián tiếp qua đơn nghỉ — chỉ đơn Đã duyệt (điều kiện là quỹ đủ) mới sinh dòng ngày công nghỉ trên phiếu lương.',
      'Vị trí/Phòng ban không bị ảnh hưởng ngược: phòng ban trên phân bổ chỉ là nhãn tra cứu lấy từ hồ sơ nhân viên tại thời điểm tạo.'
    ],
    related: ['F-25', 'F-24', 'F-27', 'F-01']
  },
  {
    code: 'F-27',
    anchor: 'loai-thoi-gian',
    title: 'Loại thời gian',
    icon: 'tabler-clock',
    route: '/hr/time-types',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Loại thời gian',
    purpose:
      'Danh mục nền định nghĩa mọi “loại công”: làm việc thường, tăng ca, nghỉ phép, nghỉ ốm, nghỉ không lương… Mỗi loại khai báo tính là Giờ làm việc hay Vắng mặt, đơn vị ngày/giờ, kiểu thời lượng (cả ngày/nửa ngày/theo giờ), tỷ lệ trả lương, nhóm quy tắc lương liên quan và — với loại dùng cho nghỉ — cách duyệt đơn, có yêu cầu phân bổ hay không. Hầu như mọi màn hình nhân sự đều tham chiếu danh mục này: phân loại giờ thường/tăng ca ở Chấm công, ô chọn loại nghỉ, dòng lịch làm việc, dòng ngày công trên phiếu lương.',
    when: ['Cần thêm một loại công/nghỉ mới vào hệ thống', 'Cần đổi tỷ lệ trả lương của một loại (ví dụ ngày nghỉ không lương từ 100% xuống 0%)', 'Cần bật/tắt việc một loại được chọn khi tạo đơn nghỉ hoặc được hiển thị trên lịch'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên loại (kèm mã hiển thị nếu có), Mã, Mô tả, Tính là, Đơn vị, Kiểu thời lượng và Trạng thái. Bật “Hiển thị đã lưu trữ” khi cần xem cả loại đã ngừng dùng.' },
      { title: 'Tạo loại thời gian', detail: 'Bấm Tạo mới (dấu cộng): ở tab Thông tin chung nhập Tên và Mã (bắt buộc), chọn Tính là/Đơn vị/Kiểu thời lượng, Mã hiển thị tối đa 3 ký tự và Màu hiển thị (hiện trên lưới nghỉ); ở tab Tính lương đặt Tỷ lệ trả lương (%) cùng Nhóm quy tắc lương nếu dòng này cộng vào nhóm lương; khi bật “Chọn được khi tạo đơn nghỉ” ở tab đầu, tab Ngày nghỉ tự hiện để khai báo kiểu duyệt đơn/phân bổ — rồi bấm Lưu ở header.' },
      { title: 'Sửa cấu hình nghỉ', detail: 'Mở chi tiết, sửa các tab rồi bấm Lưu. Lưu ý: đổi Tỷ lệ trả lương/Kiểu duyệt là đổi cách hệ thống xử lý các đơn/dòng phát sinh từ thời điểm lưu trở đi — các phiếu lương đã lập trước đó không tự tính lại theo cấu hình mới.' },
      { title: 'Ngừng dùng loại (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận. Loại đã lưu trữ ẩn khỏi mặc định và khỏi các ô chọn mới, nhưng các ca chấm công/đơn nghỉ/dòng phiếu cũ đã gắn loại này vẫn giữ nguyên.' }
    ],
    rules: [
      'Tên và Mã là bắt buộc; Mã là khoá tham chiếu của quy tắc lương (một số quy tắc tính theo mã loại) — đổi Mã của loại đang dùng có thể làm các quy tắc tham chiếu theo mã cũ không còn khớp, hãy đổi thật cẩn thận.',
      'Tỷ lệ trả lương nhập theo phần trăm trên giao diện (100% = trả đủ như ngày công thường, 0% = không trả) — giá trị này quyết định dòng ngày công của loại đó trên phiếu lương có sinh tiền lương hay không.',
      'Tab Ngày nghỉ chỉ hiện khi “Chọn được khi tạo đơn nghỉ” bật: tắt công tắc này là loại biến mất khỏi mọi form tạo đơn nghỉ/phân bổ dù vẫn còn trong danh sách, các giá trị đã khai ở tab Ngày nghỉ được giữ nguyên chờ bật lại.',
      'Loại theo giờ (Kiểu thời lượng = Theo giờ) không đặt được “Hiển thị giờ trên phiếu lương” và “Làm tròn ngày” — hai ô này tự khoá khi chọn đơn vị giờ.'
    ],
    limits: ['Chưa có dạng thẻ (kanban) như bản gốc — danh sách phẳng theo chuẩn chung, sắp xếp trong trang theo dữ liệu tải về.', 'Cảnh báo “đã sửa định nghĩa chuẩn” kèm nút khôi phục của bản Odoo chưa có trên giao diện — sửa cấu hình tại đây là áp dụng trực tiếp.', 'Hai cấu hình thông báo khi tạo đơn/phân bổ không có trên form này nên không sửa được tại đây.'],
    prerequisites: [
      'Nhóm quy tắc lương (F-32) nếu dòng ngày công của loại này cần cộng vào một nhóm lương trên phiếu lương — tạo nhóm trước rồi chọn ở tab Tính lương.',
      'Quốc gia (dữ liệu nền) nếu loại chỉ áp dụng cho nhân viên một quốc gia.',
      'Các màn hình dùng loại này (Chấm công F-02, đơn nghỉ F-24/F-25, phân bổ F-26, dòng lịch F-28) đềuz đọc danh mục này làm ô chọn — tạo loại trước khi cần dùng ở bất kỳ trang nào trong số đó.'
    ],
    outcome: 'Loại mới hiện trong phân loại giờ thường/tăng ca của hộp thoại chấm công (F-02), ô chọn Loại nghỉ/Loại phân bổ (F-24/F-25/F-26) nếu bật chọn được khi tạo đơn, và ô chọn loại cho từng dòng lịch làm việc (F-28). Đổi tỷ lệ trả lương là đổi cách phiếu lương từ kỳ tiếp theo xử lý mọi dòng thuộc loại này.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa ba tab; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng cho phát sinh mới)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp — dữ liệu cũ đã gắn loại này không bị ảnh hưởng' }
    ],
    fields: [
      { name: 'Tên / Mã', detail: 'Bắt buộc: Tên là nhãn hiển thị khắp hệ thống; Mã là khoá nghiệp vụ mà quy tắc lương có thể tham chiếu theo mã.' },
      { name: 'Tính là (Giờ làm việc / Vắng mặt)', detail: 'Phân loại bản chất của loại: Giờ làm việc cho ca thường/tăng ca, Vắng mặt cho các loại nghỉ — quyết định cách chấm công và phiếu lương cộng/trừ dòng này.' },
      { name: 'Đơn vị / Kiểu thời lượng', detail: 'Đơn vị ngày hay giờ và cách khai thời lượng khi xin nghỉ theo loại này (cả ngày / nửa ngày / theo giờ) — form đơn nghỉ tự đổi ô nhập theo hai trường này.' },
      { name: 'Mã hiển thị / Màu hiển thị', detail: 'Nhãn rút gọn tối đa 3 ký tự và màu nền hiện trên lưới Tổng quan ngày nghỉ (F-24) cho các đơn thuộc loại này.' },
      { name: 'Tỷ lệ trả lương (%)', detail: 'Mức trả cho một ngày/giờ thuộc loại này trên phiếu lương: 100% trả đủ, 0% không trả, giá trị trung gian trả theo tỷ lệ.' },
      { name: 'Làm tròn ngày', detail: 'Cách làm tròn số ngày khi quy đổi ngày công trên phiếu lương: làm tròn lên, làm tròn xuống, hoặc làm tròn một nửa lên (HALF-UP/UP/DOWN). Ô này tự khoá khi Kiểu thời lượng là Theo giờ.' },
      { name: 'Nhóm quy tắc lương', detail: 'Ở tab Tính lương: nhóm lương chính và nhóm lương tuỳ chọn (chọn nhiều) mà dòng ngày công thuộc loại này cộng vào khi tính phiếu lương (F-30/F-32).' },
      { name: 'Phê duyệt đơn nghỉ / Yêu cầu phân bổ', detail: 'Ở tab Ngày nghỉ: kiểu duyệt đơn (duyệt thẳng, duyệt bởi HR/quản lý, hai bậc…) và loại có tiêu thụ quỹ phân bổ (F-26) hay không — hai cờ này điều khiển cả ô chọn và rào duyệt ở F-24/F-25.' },
      { name: 'Cho phép âm / Âm tối đa', detail: 'Cho phép số dư nghỉ âm tới một ngưỡng khi loại áp dụng — ô Âm tối đa chỉ sửa được khi bật công tắc này.' }
    ],
    examples: [
      'Loại nghỉ không hiện trong form tạo đơn dù vừa tạo xong: kiểm tra “Chọn được khi tạo đơn nghỉ” ở tab Thông tin chung đã bật chưa — tắt là loại ẩn khỏi mọi form nghỉ/phân bổ.',
      'Đổi tỷ lệ trả lương của loại “Nghỉ không lương” từ 100% xuống 0%: các dòng nghỉ thuộc loại này trên phiếu lương của kỳ sau sẽ không sinh tiền — phiếu đã lập của kỳ trước giữ nguyên kết quả cũ, muốn sửa kỳ cũ phải xử lý phiếu đó riêng.',
      'Sửa Mã của một loại đang dùng: các quy tắc lương tham chiếu theo mã cũ có thể không còn khớp dòng ngày công của loại — đổi mã xong nên rà soát lại các quy tắc lương liên quan (F-30).'
    ],
    scenario:
      'Ví dụ: doanh nghiệp thêm loại “Nghỉ việc riêng” — Tính là Vắng mặt, đơn vị ngày, kiểu cả ngày, tỷ lệ trả 0%, bật Chọn được khi tạo đơn nghỉ, kiểu duyệt thẳng, không yêu cầu phân bổ. Từ lúc lưu, loại này hiện trong ô chọn Loại nghỉ ở F-24/F-25; đơn đã duyệt của anh Dũng hiện mã loại trên lưới nghỉ, lưới chấm công ghi ngày nghỉ, và phiếu lương tháng đó có dòng ngày công thuộc loại này nhưng không cộng tiền lương — đúng ý nghĩa “nghỉ không lương” mà không phải sửa tay phiếu lương.',
    impacts: [
      'Chấm công (F-02): mỗi ca thuộc một loại công — việc tách giờ thường/giờ tăng ca và các loại công hiện trong tooltip ô ngày đều theo danh mục này.',
      'Đơn nghỉ (F-24/F-25) và Phân bổ (F-26): ô chọn loại, đơn vị thời lượng, kiểu duyệt (một hay hai bậc), yêu cầu phân bổ và rào số dư đều kế thừa cấu hình khai báo tại đây — sai cấu hình loại là sai ở mọi form nghỉ.',
      'Lịch làm việc (F-28): từng dòng giờ làm việc gắn một loại thời gian — đổi loại của dòng là đổi cách ca đó được hiểu khi chấm công/tính lương.',
      'Phiếu lương (F-03): dòng ngày công trên phiếu mang loại thời gian và sinh tiền theo Tỷ lệ trả lương tại đây; nhóm quy tắc lương được chọn ở tab Tính lương quyết định dòng này cộng vào tổng nhóm nào khi tính lương (F-29/F-30).'
    ],
    related: ['F-02', 'F-24', 'F-26', 'F-28', 'F-03', 'F-32']
  },
  {
    code: 'F-28',
    anchor: 'lich-lam-viec',
    title: 'Lịch làm việc',
    icon: 'tabler-calendar-time',
    route: '/hr/working-schedules',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Lịch làm việc',
    purpose:
      'Danh mục lịch làm việc (resource.calendar): khung giờ/tuần làm việc chuẩn của một nhóm nhân viên — làm thứ nào, mỗi ngày mấy giờ, cả ngày hay theo ca sáng/chiều, gắn loại thời gian nào cho từng dòng. Lịch là căn cứ tính “giờ chuẩn” cho chấm công (để biết thiếu/thừa giờ), cho thời lượng đơn nghỉ (nửa ngày = nửa giờ chuẩn) và cho dòng ngày công trên phiếu lương.',
    when: ['Cần dựng một khung giờ làm việc mới (ví dụ lịch bán thời gian, lịch theo ca)', 'Cần xem một lịch hiện có gồm những dòng giờ làm việc nào và tổng bao nhiêu giờ/tuần', 'Cần gắn lịch cho nhân viên mới ở hồ sơ nhân viên (F-01)'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên lịch, Loại lịch, Giờ/tuần, Giờ/ngày, Ngày/tuần, cột Xem trước tuần (tổng giờ theo từng thứ trong tuần) và Công ty. Bật “Hiển thị đã lưu trữ” khi cần xem cả lịch đã ngừng dùng.' },
      { title: 'Sửa thông tin chung', detail: 'Mở chi tiết: nhập Tên lịch (bắt buộc), Công ty nếu lịch chỉ dùng cho một công ty (để trống = mọi công ty), chọn Loại lịch và các ô giờ. Lịch cố định theo tuần khoá ba ô Giờ/tuần–Giờ/ngày–Ngày/tuần và tự tính từ các dòng giờ làm việc ở tab bên cạnh.' },
      { title: 'Khai báo dòng giờ làm việc', detail: 'Ở tab Giờ làm việc: mỗi dòng là một khoảng làm việc (Thứ trong tuần với lịch cố định, hoặc Ngày cụ thể với lịch theo ngày), bật “Theo thời lượng” cho dòng làm cả ngày (khai Số giờ + Buổi Sáng/Chiều/Cả ngày) hoặc nhập Giờ từ/Giờ đến cho dòng theo ca, chọn Loại thời gian cho dòng, bấm Thêm dòng khi cần dòng mới và icon thùng rác để bỏ dòng.' },
      { title: 'Lưu lịch', detail: 'Bấm Lưu (icon đĩa mềm ở header): hệ thống thay toàn bộ tập dòng giờ làm việc bằng các dòng trên form — dòng nào tải lỗi không đọc được, trang sẽ cảnh báo rõ trước khi lưu thay vì lặng lẽ ghi thiếu.' }
    ],
    rules: [
      'Lịch cố định theo tuần: Giờ/tuần, Giờ/ngày và Ngày/tuần là số tính từ dòng (tổng giờ × số ngày có dòng), không nhập tay được — muốn đổi tổng giờ thì sửa/thêm/bớt dòng ở tab Giờ làm việc.',
      'Dòng “theo thời lượng” (cả ngày) chỉ khai Số giờ + Buổi, không khai giờ từ/đến — đây là dạng của các lịch chuẩn có sẵn (ví dụ lịch 40 giờ/tuần 5 dòng Thứ Hai–Thứ Sáu mỗi dòng 8 giờ cả ngày); lưu lại lịch cũ dạng này phải đạt, không báo lỗi.',
      'Lịch theo ngày cụ thể bắt buộc mỗi dòng phải có Ngày — dòng thiếu ngày sẽ bị báo lỗi theo từng dòng khi lưu.',
      'Sửa một lịch đang được nhân viên dùng là được phép (như bản Odoo) và ảnh hưởng giờ chuẩn của họ từ kỳ hiện tại trở đi theo đường tính chấm công/lương của hệ thống — sửa lịch đã gắn cho nhiều người cần cân nhắc thời điểm trong kỳ lương.'
    ],
    limits: ['Chưa sửa được ngày lễ chung gắn riêng theo lịch trên trang này — ngày lễ thuộc dữ liệu lịch nền mà các lưới chấm công/nghỉ đang đọc.', 'Chưa nhân bản lịch cho một nhân viên (tạo lịch riêng từ lịch mẫu cho từng người) và chưa có góc nhìn lịch tháng cho các dòng “theo ngày cụ thể”.', 'Các nút xem nhanh nhân viên dùng lịch/ngày lễ liên quan của bản Odoo được thể hiện bằng khối chỉ đọc ở form thay vì nhảy trang.'],
    prerequisites: [
      'Loại thời gian (F-27) phải có trước để gắn cho từng dòng giờ làm việc — dòng không gắn loại sẽ không được hiểu đúng khi chấm công/phiếu lương tra cứu.',
      'Công ty là dữ liệu nền; để trống Công ty là lịch dùng chung mọi công ty, chọn cụ thể khi khung giờ chỉ áp dụng trong một công ty.',
      'Nhân viên phải được gắn lịch này ở hồ sơ nhân viên (F-01, tab Chấm công & Nghỉ phép) thì lịch mới áp dụng cho người đó — tạo lịch xong chưa gắn là chưa ai bị ảnh hưởng.'
    ],
    outcome: 'Nhân viên gắn lịch này có giờ chuẩn/ngày và các ngày nghỉ theo lịch đúng khung đã khai: lưới Chấm công (F-02) tô mờ ngày nghỉ theo lịch và tính thiếu/thừa giờ trên nền này, đơn nghỉ nửa ngày/theo giờ (F-24/F-25) tính thời lượng theo nửa giờ chuẩn của lịch, và phiếu lương (F-03) sinh dòng ngày công trên cùng nền giờ chuẩn đó.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa thông tin chung và toàn bộ dòng giờ làm việc; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp — lưu ý lịch đã gắn cho nhân viên thì gắn lịch khác ở hồ sơ (F-01) trước khi ngừng dùng lịch này' }
    ],
    fields: [
      { name: 'Tên lịch', detail: 'Bắt buộc — nhãn của lịch, hiện trên hồ sơ nhân viên khi gắn lịch.' },
      { name: 'Loại lịch', detail: 'Cố định theo tuần (dòng theo Thứ) / Theo ngày cụ thể (dòng theo Ngày) / Chưa xác định — đổi loại là đổi ý nghĩa cột đầu bảng dòng ở tab Giờ làm việc.' },
      { name: 'Giờ/tuần · Giờ/ngày · Ngày/tuần', detail: 'Với lịch cố định: ba số tự tính từ dòng (chỉ xem). Với các loại lịch khác: nhập trực tiếp làm giờ chuẩn kỳ vọng của lịch.' },
      { name: 'Giờ toàn thời gian bắt buộc', detail: 'Mốc giờ của một suất toàn thời gian để hệ thống đối chiếu tỷ lệ làm việc của từng người trên lịch này.' },
      { name: 'Dòng giờ làm việc', detail: 'Sửa được tại chỗ: Thứ/Ngày, công tắc Theo thời lượng, Giờ từ/Giờ đến hoặc Số giờ + Buổi, và Loại thời gian của dòng — lưu là thay toàn bộ tập dòng bằng các dòng trên form.' },
      { name: 'Số nhân viên dùng lịch', detail: 'Chỉ xem khi sửa: đếm từ hồ sơ nhân viên đang gắn lịch này — số càng lớn càng cần cân nhắc trước khi sửa dòng giờ.' }
    ],
    examples: [
      'Mở lịch “40 hours/week” có sẵn và bấm Lưu không sửa gì mà báo lỗi: đó là lỗi cần báo quản trị ngay — các lịch chuẩn dạng dòng theo thời lượng cả ngày phải lưu lại được bình thường.',
      'Sửa lịch của cả phòng giữa kỳ lương: giờ chuẩn của mọi nhân viên đang gắn lịch đổi từ thời điểm lưu — các kỳ/phiếu đã chốt trước đó không tự tính lại, nhưng lưới chấm công các tháng sau sẽ theo lịch mới.',
      'Nhân viên bấm vào ô ngày vẫn thấy cuối tuần chưa tô mờ như kỳ vọng: hồ sơ của người đó chưa gắn lịch này (F-01) hoặc lịch gắn là lịch khác — lưới chấm công chỉ đúng theo lịch trên hồ sơ của từng người.'
    ],
    scenario:
      'Ví dụ: tạo lịch “40 giờ/tuần” gồm 5 dòng Thứ Hai–Thứ Sáu, mỗi dòng theo thời lượng 8 giờ cả ngày gắn loại Làm việc thường. Gắn lịch này cho chị An ở hồ sơ (F-01). Từ đó lưới Chấm công (F-02) của chị hiện Thứ Bảy/Chủ Nhật tô mờ là ngày nghỉ theo lịch và mỗi ngày làm việc có giờ chuẩn 8; khi chị xin nghỉ buổi chiều (F-24), thời lượng tính là 4 giờ đúng nửa giờ chuẩn; phiếu lương tháng sinh dòng ngày công trên nền lịch này.',
    impacts: [
      'Chấm công (F-02): giờ chuẩn/ngày và các ngày nghỉ theo lịch trên lưới tháng đều suy từ lịch gắn trên hồ sơ từng nhân viên — hai nhân viên khác lịch là hai nền tô mờ khác nhau trên cùng một lưới.',
      'Đơn nghỉ và phân bổ (F-24/F-25/F-26): nửa ngày, giờ chuẩn để quy đổi phân bổ theo giờ và thời lượng đơn đều tính trên lịch này.',
      'Phiếu lương (F-03): dòng ngày công/giờ chuẩn của kỳ được sinh trên nền lịch làm việc của nhân viên — lịch sai là ngày công kỳ đó lệch theo.',
      'Loại cấu trúc lương (danh mục chọn ở F-29, không còn trang riêng): lịch làm việc mặc định của một loại cấu trúc được lấy từ danh mục lịch này khi dựng cấu trúc mới — sửa lịch ở đây là đổi nền mặc định đó.'
    ],
    related: ['F-01', 'F-02', 'F-27', 'F-24', 'F-03']
  },
  {
    code: 'F-29',
    anchor: 'cau-truc-luong',
    title: 'Cấu trúc lương',
    icon: 'tabler-sitemap',
    route: '/hr/payroll-structures',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Cấu trúc lương',
    purpose:
      'Cấu trúc lương (hr.payroll.structure) là “bộ công thức” tính lương áp dụng cho một nhóm nhân viên: gồm một tập quy tắc lương có thứ tự, một loại cấu trúc, sổ nhật ký lương dùng để hạch toán khi ghi sổ/trả lương và phạm vi áp dụng theo quốc gia/loại nhân viên. Lập phiếu lương (F-03) là chạy bộ công thức này trên dữ liệu ngày công, chấm công, nghỉ và nhập liệu của kỳ — cấu trúc thiếu quy tắc thì phiếu thiếu dòng tiền tương ứng.',
    when: ['Cần dựng một bộ tính lương mới (ví dụ tách lương nhân viên chính thức khỏi thời vụ)', 'Cần gắn/thêm/bớt một quy tắc lương trong bộ tính đang dùng', 'Cần tra một cấu trúc đang gồm những quy tắc nào, dùng sổ nhật ký lương nào khi trả lương'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên cấu trúc, Mã, Loại cấu trúc, Quốc gia, Sổ nhật ký lương và Trạng thái. Bật “Hiển thị đã lưu trữ” khi cần xem cả cấu trúc đã ngừng dùng.' },
      { title: 'Tạo cấu trúc mới', detail: 'Bấm Tạo mới (dấu cộng), ở tab Thông tin chung nhập Tên (bắt buộc), Loại cấu trúc (bắt buộc), Sổ nhật ký lương (bắt buộc phía form — sổ sẽ hạch toán lương khi ghi sổ/trả), Mã, Quốc gia, Loại nhân viên áp dụng nếu giới hạn phạm vi, rồi bấm Lưu. Tab Quy tắc lương chỉ gắn được sau khi lưu lần đầu — lúc tạo mới tab này hiện thông báo lưu trước rồi mới gắn.' },
      { title: 'Gắn và sửa quy tắc trong tab Quy tắc lương', detail: 'Ở tab Quy tắc lương: chọn một quy tắc có sẵn rồi bấm “Gắn vào cấu trúc” (dòng mới hiện dạng chữ ngay trên bảng), hoặc bấm “Thêm quy tắc mới” để tạo quy tắc ngay trong hộp thoại. Bấm vào một dòng quy tắc để mở hộp thoại sửa/thêm thiết kế như trang Quy tắc lương (F-30): sửa trong hộp bấm “Áp dụng thay đổi” chỉ áp vào dòng trên bảng — ghi thật xuống hệ thống khi bấm Lưu cấu trúc ở header; bấm “Huỷ” trong hộp là bỏ thay đổi chưa áp. Icon thùng rác trên dòng là gỡ quy tắc khỏi cấu trúc này (không xoá bản ghi quy tắc).' },
      { title: 'Sửa / ngừng dùng cấu trúc', detail: 'Mở chi tiết để sửa thông tin chung và tập quy tắc, bấm Lưu. Cấu trúc đã lưu trữ không còn được chọn cho phát sinh mới — gắn cấu trúc khác vào hồ sơ nhân viên (F-01) trước khi lưu trữ cấu trúc đang dùng rộng rãi.' }
    ],
    rules: [
      'Tên cấu trúc, Loại cấu trúc và Sổ nhật ký lương là bắt buộc phía form. Kỳ trả lương luôn là Hàng tháng (chỉ đọc).',
      'Một quy tắc lương có thể thuộc nhiều cấu trúc cùng lúc (như BASIC dùng chung cho nhiều bộ tính); gỡ một quy tắc khỏi cấu trúc này không gỡ nó khỏi các cấu trúc khác và không xoá quy tắc.',
      'Thứ tự dòng quy tắc trên bảng là thứ tự tính: quy tắc tính sau được dùng kết quả của quy tắc tính trước (theo mã) khi tính phiếu — sắp xếp lại Trình tự ở form quy tắc là đổi thứ tự tính cho mọi phiếu từ kỳ sau.',
      'Hộp thoại sửa quy tắc kéo được bằng thanh tiêu đề và kéo giãn bằng các cạnh/góc — thu nhỏ hộp xuống quá hẹp sẽ làm các cột form chật, hãy phóng to hộp khi sửa quy tắc dài.'
    ],
    limits: ['Danh sách phẳng theo chuẩn chung: chưa có nhóm mặc định theo loại và chưa có kéo-thả sắp xếp Trình tự trên danh sách (sửa Trình tự bằng ô số trong form).', 'Định nghĩa thuộc tính lương động (widget properties) chỉ hiện để đối chiếu, không sửa trên trang này.', 'Mẫu phiếu lương của một số dữ liệu cũ có thể tham chiếu tới mẫu không còn tồn tại — ô chọn hiện dạng “Mục #…” là tham chiếu treo chờ quản trị dọn, không ảnh hưởng việc lưu cấu trúc.'],
    prerequisites: [
      'Loại cấu trúc lương phải có trước trong dữ liệu nền — ô Loại cấu trúc là bắt buộc và quyết định cấu trúc này thuộc nhóm mặc định nào.',
      'Sổ nhật ký lương phải là một Sổ nhật ký (F-07) đã có sẵn, là nơi bút toán lương được hạch toán khi ghi sổ/trả lương (F-03/F-04).',
      'Quy tắc lương (F-30) tạo trước nếu muốn gắn quy tắc có sẵn; hoặc tạo mới ngay trong hộp thoại ở tab Quy tắc lương. Quy tắc cần Nhóm quy tắc lương (F-32), tài khoản/đối tác/tag (F-05) làm dữ liệu nền như mô tả ở trang Quy tắc lương.',
      'Loại nhân viên (F-33) phải có trước nếu muốn giới hạn phạm vi “Loại nhân viên áp dụng” của cấu trúc.',
      'Nhân viên phải được gắn cấu trúc này ở hồ sơ (F-01, tab Lương & Hợp đồng) thì lập phiếu cho người đó mới chạy đúng bộ công thức này.'
    ],
    outcome: 'Cấu trúc hoàn chỉnh (kèm tập quy tắc theo thứ tự) trở thành lựa chọn trên hồ sơ nhân viên (F-01). Khi lập phiếu lương kỳ mới (F-03), hệ thống sinh các dòng tiền đúng bằng các quy tắc của cấu trúc này chạy trên ngày công/chấm công/nghỉ/nhập liệu của kỳ; khi trả lương, hạch toán đi qua Sổ nhật ký lương đã khai tại đây.',
    actions: [
      { status: 'Tạo mới (chưa lưu)', actions: 'Chỉ sửa được tab Thông tin chung và Lưu; tab Quy tắc lương hiện thông báo “lưu trước rồi mới gắn được quy tắc”' },
      { status: 'Đang dùng (true)', actions: 'Sửa thông tin chung; gắn/gỡ/sửa quy tắc ở tab Quy tắc lương rồi Lưu; bấm thùng rác ở danh sách để lưu trữ' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp cho kỳ mới' }
    ],
    fields: [
      { name: 'Tên cấu trúc lương (md=8)', detail: 'Bắt buộc — nhãn của bộ công thức, hiện trên hồ sơ nhân viên và phiếu lương.' },
      { name: 'Loại cấu trúc', detail: 'Bắt buộc: loại cấu trúc lương chứa cấu trúc này — quyết định các mặc định về kỳ trả/loại lương của nhóm.' },
      { name: 'Sổ nhật ký lương', detail: 'Bắt buộc phía form: sổ nhật ký dùng hạch toán lương khi ghi sổ và trả lương — chọn nhầm sổ là bút toán lương vào sai sổ trên báo cáo.' },
      { name: 'Loại nhân viên áp dụng', detail: 'Chọn nhiều loại nhân viên (F-33) thuộc phạm vi của cấu trúc; để trống là không giới hạn theo loại.' },
      { name: 'Bảng Quy tắc lương (tab thứ hai)', detail: 'Chỉ hiện chữ (Tên/Mã/Nhóm/Trình tự/Đối tác/Tài khoản Nợ/Có/Tag): bấm một dòng mở hộp thoại sửa đầy đủ như trang Quy tắc lương; dòng gắn mới hiện dạng chữ ngay, ghi thật khi Lưu cấu trúc.' },
      { name: 'Trình tự', detail: 'Thứ tự ưu tiên của cấu trúc khi một nhân viên khớp nhiều cấu trúc — số nhỏ xếp trước.' }
    ],
    examples: [
      'Ở màn hình tạo mới không gắn được quy tắc: tab Quy tắc lương khoá tới khi lưu lần đầu xong (đúng quy tắc “chưa có bản ghi thì chưa có tập quy tắc”) — lưu thông tin chung trước, chuyển sang chi tiết bản vừa tạo rồi gắn quy tắc.',
      'Sửa công thức trong hộp thoại quy tắc xong bấm Áp dụng nhưng phiếu lương kỳ này chưa đổi: thay đổi mới áp vào dòng trên bảng — phải bấm Lưu cấu trúc ở header thì hệ thống mới ghi thật, các kỳ đã lập phiếu không tự tính lại.',
      'Gỡ một quy tắc khỏi cấu trúc mà các cấu trúc khác vẫn còn quy tắc đó: đúng thiết kế m2m đa cấu trúc — kiểm tra lại ở trang Quy tắc lương (F-30) cột Cấu trúc lương sẽ thấy quy tắc còn thuộc các cấu trúc còn lại.'
    ],
    scenario:
      'Ví dụ: dựng cấu trúc “Lương công ty VN” — Loại cấu trúc: Vietnam: Employee, Sổ nhật ký lương: sổ ngân hàng trả lương (F-07), Loại nhân viên áp dụng: Chính thức (F-33). Ở tab Quy tắc lương, gắn lần lượt BASIC → Phụ cấp → GROSS → BHXH → Thuế TNCN → NET (các quy tắc thực tế khai ở F-30, thuộc các nhóm ở F-32, theo đúng trình tự tính). Gắn cấu trúc này vào hồ sơ các nhân viên chính thức (F-01). Tháng sau lập phiếu lương (F-03) cho nhân viên thuộc cấu trúc: phiếu sinh đúng các dòng BASIC/Phụ cấp/GROSS/BHXH/TNCN/NET theo dữ liệu ngày công của kỳ — thiếu một quy tắc trong cấu trúc là thiếu đúng dòng đó trên mọi phiếu của nhóm.',
    impacts: [
      'Hồ sơ nhân viên (F-01): cấu trúc trên tab Lương & Hợp đồng quyết định bộ công thức chạy cho từng người — đổi cấu trúc của nhân viên là đổi cách tính từ kỳ lập phiếu tiếp theo.',
      'Phiếu lương (F-03): mọi dòng tiền trên phiếu (lương cơ bản, phụ cấp, khấu trừ, thực nhận) và việc dòng nào có trả/không trả đều do tập quy tắc của cấu trúc này sinh ra trên dữ liệu kỳ.',
      'Quy tắc lương (F-30): một quy tắc thuộc nhiều cấu trúc — sửa công thức/tài khoản của quy tắc là ảnh hưởng mọi cấu trúc có gắn nó, không chỉ cấu trúc đang mở.',
      'Bút toán và trả lương (F-04/F-21): Sổ nhật ký lương khai tại đây là sổ nhận hạch toán lương khi ghi sổ/trả — báo cáo theo sổ sẽ phản ánh đúng chi lương của nhóm nhân viên này.'
    ],
    related: ['F-30', 'F-01', 'F-03', 'F-33', 'F-07']
  },
  {
    code: 'F-30',
    anchor: 'quy-tac-luong',
    title: 'Quy tắc lương',
    icon: 'tabler-list-check',
    route: '/hr/salary-rules',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Quy tắc lương',
    purpose:
      'Quy tắc lương (hr.salary.rule) là một công thức sinh đúng một dòng thu nhập hoặc khấu trừ trên phiếu lương: lương cơ bản, phụ cấp, bảo hiểm, thuế thu nhập, các khoản tăng ca… Mỗi quy tắc khai báo điều kiện áp dụng, cách tính (phần trăm trên cơ sở, tỷ lệ của đầu vào, số tiền cố định, hoặc mã lệnh tính), có nhận đầu vào từ nhân viên/phiếu lương hay không, hiển thị thế nào trên phiếu và hạch toán vào tài khoản nào khi ghi sổ. Quy tắc chỉ sinh tiền khi thuộc một Cấu trúc lương (F-29) và nhân viên lập phiếu thuộc cấu trúc đó.',
    when: ['Cần thêm một khoản lương mới (phụ cấp mới, khoản khấu trừ mới)', 'Cần đổi công thức/tỷ lệ/tài khoản của một khoản lương hiện có', 'Cần tra một quy tắc đang thuộc cấu trúc/nhóm nào và có đang nhận đầu vào không'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên quy tắc, Mã, Cấu trúc lương và Nhóm lương (đọc từ quan hệ của từng dòng), Đối tác, Quốc gia và Trạng thái. Dòng chưa tải xong quan hệ hiện “…”/“—” ở hai cột quan hệ — tải lại trang là đủ, không phải dữ liệu trống thật.' },
      { title: 'Tạo quy tắc mới', detail: 'Bấm Tạo mới (dấu cộng): khối chính nhập Tên và Mã (bắt buộc), chọn Nhóm lương và Cấu trúc lương (bắt buộc ít nhất một cấu trúc), bật Nhận đầu vào nếu khoản này cần người dùng nhập số khi lập phiếu, rồi khai ở các tab Chung (điều kiện + cách tính), Tuỳ chọn đầu vào (nếu bật nhận đầu vào), Hiển thị và Kế toán (tài khoản Nợ/Có) — bấm Lưu ở header. Cũng có thể tạo quy tắc từ hộp thoại ở tab Quy tắc lương của trang Cấu trúc (F-29).' },
      { title: 'Sửa quy tắc', detail: 'Mở chi tiết, sửa khối chính và các tab rồi bấm Lưu. Các ô quan hệ (Cấu trúc/Nhóm/Tag) khoá kèm ghi chú khi chưa tải được quan hệ hiện tại — khi đó hãy tải lại trang thay vì lưu, để không xoá nhầm quan hệ cũ.' },
      { title: 'Ngừng dùng quy tắc (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: quy tắc ngừng dùng cho các kỳ lập phiếu mới; các phiếu đã có dòng của quy tắc này giữ nguyên kết quả đã tính.' }
    ],
    rules: [
      'Tên, Mã và ít nhất một Cấu trúc lương là bắt buộc — quy tắc không thuộc cấu trúc nào sẽ không bao giờ được chạy khi lập phiếu.',
      'Mã là khoá tham chiếu: quy tắc tính sau thường lấy kết quả của quy tắc trước theo mã (ví dụ cơ sở % tham chiếu dòng BASIC). Đổi Mã là đổi luôn cách các quy tắc khác tìm tới dòng này — đổi xong phải rà soát các quy tắc tham chiếu theo mã cũ.',
      'Điều kiện dạng mã lệnh (Python) bắt buộc nhập đoạn mã khi chọn cách này; ô văn bản nhiều dòng giữ nguyên chuỗi như đã khai — sai cú pháp là phiếu kỳ đó tính lỗi ở dòng này, hãy kiểm tra kỹ trước khi lưu.',
      'Tag thuế chỉ chọn được khi tài khoản phía đó (Nợ/Có) đã có giá trị — ô Tag tự khoá khi chưa chọn tài khoản tương ứng. Khi danh mục Phần đầu vào của hệ thống trống, quy tắc bật nhận đầu vào được lưu với Phần để trống kèm ghi chú dưới ô Phần — có dữ liệu phần trở lại thì quy tắc bắt buộc chọn phần như các form khác.'
    ],
    limits: ['Chưa có nút Reset khôi phục định nghĩa chuẩn của quy tắc đã tuỳ biến (chỉ hiện cảnh báo khi quy tắc thuộc diện đã sửa khỏi mẫu chuẩn).', 'Ô điều kiện dạng domain và mã lệnh là ô văn bản nhiều dòng thay cho trình soạn trực quan — chuỗi được lưu nguyên vẹn như đã nhập.', 'Phân bổ phân tích (analytic) của dòng hạch toán chỉ hiện để đối chiếu dạng JSON, chưa sửa được tại đây.'],
    prerequisites: [
      'Cấu trúc lương (F-29) phải có trước và là bắt buộc ở ô Cấu trúc lương — quy tắc tạo độc lập ở đây phải chọn ít nhất một cấu trúc, hoặc tạo từ trong tab Quy tắc lương của chính cấu trúc đó.',
      'Nhóm quy tắc lương (F-32) phải có trước nếu quy tắc cần cộng dồn vào một nhóm trên phiếu; tài khoản Nợ/Có (F-05), đối tác và tag là dữ liệu nền cho tab Kế toán.',
      'Các quy tắc tham chiếu theo mã (quy tắc tính trước làm cơ sở %) phải đã tồn tại với đúng mã — sắp xếp Trình tự để quy tắc cơ sở tính trước quy tắc ăn theo.'
    ],
    outcome: 'Quy tắc thuộc cấu trúc xảy ra trên phiếu lương của mọi nhân viên thuộc cấu trúc đó (F-03): dòng tiền xuất hiện ở tab Tính lương của phiếu đúng điều kiện/cách tính đã khai, và khi ghi sổ/trả lương, hạch toán dòng đó đi qua tài khoản Nợ/Có + đối tác đã khai ở tab Kế toán. Sửa công thức ở đây áp dụng cho các phiếu lập từ kỳ lưu trở đi, mọi cấu trúc có gắn quy tắc đều chịu ảnh hưởng.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; bấm thùng rác ở danh sách để lưu trữ — quy tắc đã nằm trong định nghĩa của quy tắc khác thì hệ thống khoá ô Cấu trúc lương và ô Dựa trên để bảo vệ tham chiếu' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn các kỳ mới dùng tiếp' }
    ],
    fields: [
      { name: 'Tên / Mã quy tắc', detail: 'Bắt buộc cả hai: Tên là nhãn dòng trên phiếu; Mã là khoá mà quy tắc khác tham chiếu khi lấy cơ sở tính (ví dụ cơ sở % = dòng có mã BASIC).' },
      { name: 'Cấu trúc lương', detail: 'Bắt buộc ít nhất một: các bộ công thức (F-29) có gắn quy tắc này — một quy tắc dùng chung nhiều cấu trúc được bình thường.' },
      { name: 'Nhóm lương', detail: 'Chọn nhiều nhóm quy tắc (F-32): dòng này cộng vào tổng của các nhóm đã chọn trên phiếu.' },
      { name: 'Nhận đầu vào: Nhân viên / Phiếu lương', detail: 'Bật là khoản này cần nhập số liệu đầu vào (ở hồ sơ nhân viên hoặc khi lập phiếu) — bật lên thì tab Tuỳ chọn đầu vào hiện để khai tên đầu vào, giá trị mặc định và hướng dẫn nhập.' },
      { name: 'Điều kiện (tab Chung)', detail: 'Không điều kiện / Theo đầu vào / Theo điều kiện vực / Theo mã lệnh Python — quyết định dòng này có sinh ra trên phiếu của nhân viên/kỳ này hay không.' },
      { name: 'Cách tính (tab Chung)', detail: 'Phần trăm trên cơ sở / Tỷ lệ % của đầu vào / Số tiền hoặc số lượng cố định / Mã lệnh Python — kèm ô Cơ sở % hoặc Số lượng hiện theo cách tính đã chọn.' },
      { name: 'Tài khoản ghi Nợ/Có (tab Kế toán)', detail: 'Tài khoản hạch toán dòng này khi phiếu được ghi sổ/trả lương, kèm Tag thuế của dòng; ô nhân viên trên dòng bút toán khoá khi quy tắc thuộc diện tính bút toán lương gộp theo đợt.' },
      { name: 'Trình tự', detail: 'Thứ tự tính trong cấu trúc: quy tắc số nhỏ tính trước, quy tắc sau dùng được kết quả của quy tắc trước theo mã.' }
    ],
    examples: [
      'Tạo quy tắc xong mà phiếu lương không có dòng tương ứng: kiểm tra quy tắc đã thuộc đúng Cấu trúc lương của nhân viên đó (F-29/F-01) chưa — quy tắc đúng công thức nhưng không nằm trong cấu trúc thì không bao giờ chạy.',
      'Bật Nhận đầu vào mà không lưu được vì thiếu Phần: khi hệ thống chưa có phần đầu vào nào, ô Phần được phép để trống kèm ghi chú — hãy lưu với Phần trống và nhập đầu vào bằng ô Tên đầu vào/Giá trị mặc định như form hướng dẫn.',
      'Đổi tỷ lệ % của một quy tắc khấu trừ: mọi phiếu lập sau thời điểm lưu (ở mọi cấu trúc có gắn quy tắc) đều theo tỷ lệ mới — phiếu các kỳ trước giữ nguyên số đã tính, muốn sửa kỳ cũ phải xử lý riêng phiếu đó.'
    ],
    scenario:
      'Ví dụ (số minh họa): quy tắc BASIC = lương cơ bản theo hồ sơ, trình tự 1. Quy tắc BHXH ăn lương: điều kiện luôn đúng, cách tính phần trăm trên cơ sở dòng BASIC, tỷ lệ 8%, trình tự 50, thuộc nhóm Khấu trừ (F-32) và cấu trúc Lương công ty VN (F-29), tài khoản Nợ 334/Có 3383 ở tab Kế toán. Nhân viên có BASIC 20.000.000: phiếu tháng sinh dòng BHXH = 20.000.000 × 8% = 1.600.000 như một dòng khấu trừ; GROSS và NET tính sau đó lấy số đã trừ này nhờ đúng trình tự và mã tham chiếu.',
    impacts: [
      'Cấu trúc lương (F-29): quy tắc là thành viên của tập công thức — thêm/gỡ/sửa quy tắc ở đây đổi cách mọi cấu trúc có gắn nó tính phiếu từ kỳ sau.',
      'Phiếu lương (F-03): mỗi quy tắc là một dòng thu/khấu trừ trên phiếu (tab Tính lương) đúng điều kiện và cách tính đã khai; sửa quy tắc không tự sửa các phiếu đã lập.',
      'Nhóm quy tắc lương (F-32): quy tắc thuộc nhóm nào thì tiền của nó cộng vào tổng nhóm đó trên phiếu và lên nhóm cha — phân nhóm sai là tổng nhóm/thực nhận sai dù từng dòng đúng.',
      'Bút toán khi ghi sổ/trả lương (F-04/F-21): tài khoản Nợ/Có, đối tác và tag khai ở tab Kế toán là nơi dòng tiền này hạch toán — khai sai tài khoản là sai sổ cái ở tài khoản đó dù phiếu lương đúng tiền.'
    ],
    related: ['F-29', 'F-32', 'F-03', 'F-05']
  },
  {
    code: 'F-32',
    anchor: 'nhom-quy-tac-luong',
    title: 'Nhóm quy tắc lương',
    icon: 'tabler-tag',
    route: '/hr/salary-rule-categories',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Nhóm quy tắc lương',
    purpose:
      'Nhóm quy tắc lương (hr.salary.rule.category) gom các quy tắc lương để cộng dồn theo nhóm khi tính phiếu: ví dụ nhóm GROSS cộng lương cơ bản + phụ cấp, nhóm NET là phần thực nhận sau khấu trừ, các nhóm con lồng trong nhóm cha. Nhóm cũng có thể là Premium Pay hợp pháp (phụ cấp hợp pháp với số tiền premium theo giờ/ngày/phần trăm giờ cho nhóm con). Tổng của nhóm con được cộng tiếp lên nhóm cha — đây là cơ chế tạo các dòng tổng GROSS/NET quen thuộc trên phiếu lương.',
    when: ['Cần thêm một nhóm cộng dồn mới cho phiếu lương (ví dụ nhóm phụ cấp, nhóm khấu trừ)', 'Cần xem một nhóm đang chứa bao nhiêu quy tắc và có những nhóm con nào', 'Cần khai báo nhóm Premium Pay với mức tiền premium cho các khoản hợp pháp'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên nhóm, Mã, Danh mục cha, Quốc gia, Số quy tắc thuộc nhóm (đếm từ quan hệ của toàn bộ quy tắc — lúc vừa mở trang hiện “…” chờ đếm xong), cờ Premium Pay và Trạng thái. Bật “Hiển thị đã lưu trữ” khi cần xem cả nhóm đã ngừng dùng.' },
      { title: 'Tạo nhóm quy tắc', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên nhóm và Mã (bắt buộc), chọn Danh mục cha nếu đây là nhóm con (để trống là nhóm gốc), Quốc gia nếu có, Mô tả, chọn các Loại thời gian tuỳ chọn ở ô Optional on nếu áp dụng, bật Premium Pay nếu là nhóm premium hợp pháp — rồi bấm Lưu ở header. Khối số tiền premium chỉ hiện khi nhóm cha đang chọn là nhóm Premium Pay.' },
      { title: 'Sửa nhóm', detail: 'Mở chi tiết, sửa các ô rồi bấm Lưu. Ô Danh mục cha đã loại trừ chính nhóm đang sửa và toàn bộ nhóm con cháu của nó, đồng thời chỉ hiện nhóm có quốc gia trống hoặc bằng quốc gia của nhóm đang sửa.' },
      { title: 'Ngừng dùng nhóm (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: nhóm ngừng dùng cho phát sinh mới; các quy tắc đã thuộc nhóm giữ nguyên liên kết cũ cho tới khi sửa ở trang Quy tắc lương (F-30).' }
    ],
    rules: [
      'Tên nhóm và Mã là bắt buộc; Mã là khoá tham chiếu trong công thức tính lương — đổi Mã của nhóm đang dùng cần rà soát các quy tắc/công thức tham chiếu theo mã nhóm.',
      'Danh mục cha phải đúng miền quốc gia (quốc gia trống hoặc bằng quốc gia của nhóm con) và không được là chính nó/con cháu — các nhóm vi phạm bị loại khỏi ô chọn Danh mục cha.',
      'Khối Số tiền premium/giờ/ngày/% chỉ xuất hiện khi nhóm cha đang chọn là Premium Pay — đúng cách bản Odoo ẩn/hiện khối này theo cờ của nhóm cha; đổi cha sang nhóm thường là khối ẩn đi nhưng giá trị đã nhập vẫn được giữ trong form.',
      'Ô Optional on (loại thời gian tuỳ chọn) chỉ gửi kèm khi đã đọc được quan hệ hiện tại — khi ô này khoá kèm ghi chú là chưa tải xong, hãy tải lại trang thay vì lưu để tránh xoá nhầm quan hệ cũ.'
    ],
    limits: ['Chưa có góc nhìn Premium Pays riêng với các ràng buộc bắt buộc của form chuyên biệt — trang này dùng form nhóm thường, khối premium hiện theo nhóm cha như arch chung.', 'Danh sách hiển thị phẳng theo chuẩn site, chưa thụt cấp cây nhóm; cột Số quy tắc là số đếm chứ chưa có nút nhảy sang danh sách quy tắc đã lọc sẵn.'],
    prerequisites: [
      'Nhóm cha (nếu là nhóm con) phải được tạo trước và cùng miền quốc gia; nhóm gốc thì để trống Danh mục cha.',
      'Quốc gia là dữ liệu nền nếu nhóm chỉ áp dụng trong một quốc gia.',
      'Loại thời gian (F-27) phải có trước cho ô Optional on — các loại tuỳ chọn ở đây là căn cứ để nhóm premium áp dụng theo loại ca tương ứng.',
      'Quy tắc lương (F-30) thuộc nhóm này được chọn ở trang Quy tắc lương sau khi nhóm đã tồn tại — thứ tự làm việc đúng là dựng nhóm trước, gắn quy tắc vào nhóm sau.'
    ],
    outcome: 'Nhóm mới hiện trong ô chọn Nhóm lương của quy tắc lương (F-30) và của Loại thời gian (F-27). Trên phiếu lương (F-03), tiền của các quy tắc thuộc nhóm được cộng thành tổng nhóm, rồi cộng tiếp lên nhóm cha theo cây — sửa cây nhóm là đổi cách các dòng tổng GROSS/NET trên phiếu được cộng từ kỳ tính tiếp theo.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa cây nhóm/thông tin; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Tên nhóm quy tắc / Mã', detail: 'Bắt buộc cả hai: Tên là nhãn nhóm trên phiếu và form quy tắc; Mã là khoá tham chiếu trong tính lương.' },
      { name: 'Danh mục cha', detail: 'Nhóm gốc khi để trống; chọn nhóm cha khi đây là nhóm con — danh sách đã loại chính nó/con cháu và chỉ hiện nhóm cùng miền quốc gia.' },
      { name: 'Quốc gia', detail: 'Tuỳ chọn: phạm vi quốc gia của nhóm; quyết định nhóm cha nào được chọn ở ô trên.' },
      { name: 'Optional on — loại thời gian tuỳ chọn', detail: 'Chọn nhiều loại thời gian (F-27) mà nhóm này áp dụng theo kiểu tuỳ chọn (hay dùng cho nhóm premium theo ca) — ô khoá kèm ghi chú tới khi đọc xong quan hệ hiện tại.' },
      { name: 'Premium Pay', detail: 'Công tắc đánh dấu nhóm premium hợp pháp: chỉ nhóm cha bật cờ này mới mở khối số tiền premium cho nhóm con.' },
      { name: 'Số tiền premium/giờ · /ngày · % lương giờ', detail: 'Chỉ hiện khi nhóm cha đang chọn là Premium Pay: ba mức tiền premium hợp pháp tính theo giờ, theo ngày hoặc theo phần trăm lương giờ cho nhóm con này.' },
      { name: 'Số quy tắc thuộc nhóm', detail: 'Chỉ xem: đếm trực tiếp từ quan hệ của toàn bộ quy tắc lương — kèm danh sách Danh mục con ở khối chỉ đọc khi sửa.' }
    ],
    examples: [
      'Không thấy khối nhập số tiền premium dù đã bật Premium Pay cho chính nhóm này: khối tiền chỉ hiện theo cờ Premium Pay của nhóm CHA đang chọn, không phải của nhóm đang sửa — chọn cha là nhóm premium thì khối mới hiện.',
      'Cột Số quy tắc hiện “…” một lúc rồi thành số: trang đang đếm quan hệ của toàn bộ quy tắc ở nền — chờ vài giây hoặc tải lại trang là hiện số, không phải nhóm trống thật.',
      'Không chọn được một nhóm làm cha: nhóm đó khác miền quốc gia, hoặc là chính nhóm đang sửa/một nhóm con cháu của nó — hệ thống loại khỏi ô chọn để tránh vòng lặp cây.'
    ],
    scenario:
      'Ví dụ: dựng cây nhóm GROSS (gốc) chứa nhóm con Lương cơ bản (quy tắc BASIC) và Phụ cấp (2 quy tắc phụ cấp); nhóm NET (gốc) chứa các nhóm con Khấu trừ gồm BHXH và Thuế TNCN. Trên phiếu lương của nhân viên thuộc cấu trúc (F-29), các quy tắc thuộc nhóm con cộng thành tổng từng nhóm, tổng nhóm con lên GROSS/NET đúng cây đã dựng — sửa cây (ví dụ đưa quy tắc thuế sang nhóm con khác) là thay đổi dòng tổng trên phiếu từ kỳ sau, dù tiền từng quy tắc không đổi.',
    impacts: [
      'Phiếu lương (F-03): tổng nhóm và thực nhận NET trên phiếu là kết quả cộng dồn theo cây nhóm này — cây sai là tổng sai dù từng quy tắc đúng.',
      'Quy tắc lương (F-30): ô Nhóm lương của quy tắc chọn từ danh mục này (chọn nhiều) — đổi nhóm của quy tắc là đổi dòng tiền đó cộng vào nhóm nào trên phiếu.',
      'Loại thời gian (F-27): tab Tính lương của loại chọn Nhóm quy tắc lương và Nhóm tuỳ chọn — dòng ngày công của loại cộng vào tổng nhóm tương ứng khi tính lương.',
      'Cấu trúc lương (F-29): gián tiếp qua quy tắc — một cấu trúc dùng các quy tắc thuộc nhóm nào thì phiếu của nó hiện tổng theo đúng cây nhóm đó.'
    ],
    related: ['F-30', 'F-29', 'F-27', 'F-03']
  },
  {
    code: 'F-36',
    anchor: 'chay-kiem-thu',
    title: 'Chạy kiểm thử',
    icon: 'tabler-flask-2',
    route: '/demo/chaykiemthu',
    menuPath: 'Tài liệu → Chạy kiểm thử',
    purpose:
      'Chạy kiểm thử đối chiếu song song giữa hệ thống ERP và hệ thống tham chiếu ngay từ giao diện: phần Run core chạy toàn bộ kiểm thử một lần bằng một nút, phần Run extension chạy từng bước N(x) riêng lẻ. Kết quả thành công/thất bại, cổng đạt hay chưa, thời lượng và đuôi log hiện ngay trên trang thay vì phải chạy dòng lệnh — xong xuôi, đối chiếu số liệu trên các trang nghiệp vụ (Bút toán, Chấm công, Phiếu lương…) để kết luận.',
    when: [
      'Cần kiểm chứng một thay đổi của hệ thống nền có làm lệch số liệu nghiệp vụ hay không',
      'Cần chạy lại một bước kiểm chứng cụ thể (ví dụ bước báo giá) mà không chạy cả chuỗi dài',
      'Cần xem log chi tiết của lần chạy vừa rồi để chẩn đoán bước đạt/thất bại'
    ],
    steps: [
      { title: 'Chạy run core toàn bộ', detail: 'Ở Phần 1 — Run core, bấm “Chạy run core”. Nút khoá trong lúc chạy và khối kết quả hiện “Đang chạy…” rồi tự cập nhật mỗi 3 giây tới khi kết thúc (có thể mất nhiều phút như một chân kiểm thử toàn bộ) — trong lúc chờ vẫn mở được các trang nghiệp vụ khác để đối chiếu.' },
      { title: 'Chạy từng bước extension N(x)', detail: 'Ở Phần 2, gõ vào ô tìm để lọc bước theo mã N(x), khoá bước hoặc mô tả (ví dụ N41, quotation_sent), rồi bấm nút chạy ở hàng của bước đó. Hệ thống chỉ chạy bước đó kèm chuẩn bị nền của nó, chip kết quả trên hàng đổi theo tiến độ và chi tiết log hiện dưới bảng. Danh mục bước do hệ thống nền tra từ harness kiểm thử tại thời điểm tải trang — nếu harness vừa được thêm/bớt bước, bấm nút tải lại (icon làm mới) cạnh số đếm bước để lấy danh mục mới mà không cần tải lại trang.' },
      { title: 'Đọc kết quả và đối chiếu', detail: 'Khối kết quả gồm chip trạng thái (Đang chạy…/Thành công/Thất bại), dòng kết luận, thời điểm bắt đầu/kết thúc, thời lượng, cổng kiểm đạt hay chưa kèm exit và đường dẫn file log đầy đủ; dưới là đuôi log cuộn. Thành công ở đây là bằng chứng của riêng lần chạy lẻ đó — đối chiếu thêm số liệu trên các trang nghiệp vụ tương ứng trước khi kết luận thay đổi an toàn.' }
    ],
    lifecycle: ['Chưa chạy', 'Đang chạy…', 'Thành công / Thất bại'],
    actions: [
      { status: 'Chưa có lần chạy nào', actions: 'Bấm “Chạy run core” (Phần 1) hoặc nút chạy ở một hàng bước (Phần 2) để khởi động' },
      { status: 'Đang chạy (RUNNING)', actions: 'Mọi nút chạy đều khoá (chỉ một lần chạy tại một thời điểm, hệ thống nền cũng chối lần chạy thứ hai); trang tự cập nhật kết quả mỗi 3 giây tới khi kết thúc' },
      { status: 'Thành công / Thất bại', actions: 'Đọc dòng kết luận, cổng kiểm và đuôi log trong khối kết quả; muốn dừng một lần chạy đang chạy thì dừng tiến trình phía máy chủ — lần chạy sau sẽ tự chuẩn bị lại nền' }
    ],
    fields: [
      { name: 'Ô tìm bước', detail: 'Lọc danh mục bước theo mã N(x), khoá bước hoặc mô tả; số đếm dạng “x/tổng bước” cạnh ô cho biết đang lọc hay xem toàn bộ.' },
      { name: 'Cột Kết quả lần cuối', detail: 'Chip trạng thái của lần chạy gần nhất của từng bước ngay trên hàng — chưa chạy hiện chữ “Chưa chạy”, đang chạy hiện spinner trong nút chạy của hàng đó.' },
      { name: 'Đuôi log', detail: 'Các dòng log cuối của lần chạy (tối đa 300 dòng phía hệ thống nền trả về) trong khung cuộn dưới khối kết luận; file log đầy đủ ghi ở dòng thông tin chạy.' }
    ],
    rules: [
      'Chỉ một lần chạy tại một thời điểm cho toàn hệ thống: đang có run thì mọi nút chạy còn lại đều khoá tới khi lần chạy đó kết thúc.',
      'Chuẩn kết luận không suy đoán: chỉ coi là Thành công khi tiến trình kết thúc bình thường và chuỗi cổng kiểm của harness xuất hiện trong log — cổng im lặng là Thất bại, không phải “chưa kịp chạy”.',
      'Lịch sử các lần chạy chỉ sống trong phiên làm việc của hệ thống nền: khởi động lại máy chủ là mất danh sách run cũ (file log trên đĩa vẫn còn) và kết quả từng bước trên trang này cũng chỉ giữ trong phiên trình duyệt hiện tại.',
      'Chạy một bước lẻ chỉ là bằng chứng của bước đó (harness tự ghi artifact riêng của lần chạy lẻ), không thay thế chu kỳ kiểm thử toàn bộ nhiều chân — cần bằng chứng trọn vẹn thì chạy run core và đối chiếu trên các trang nghiệp vụ.',
      'Trang tự cập nhật trạng thái mỗi 3 giây khi đang chạy; nếu hệ thống nền khởi động lại giữa chừng (danh sách lần chạy chỉ sống trong bộ nhớ máy chủ nên bị mất), trang dừng theo dõi, hiện rõ lý do và mở khóa các nút chạy thay vì khóa vô hạn — xem file log đầy đủ ở khối kết quả lần chạy gần nhất.'
    ],
    limits: [
      'Chưa có nút huỷ một lần chạy đang chạy từ giao diện — muốn dừng thì dừng tiến trình phía máy chủ.',
      'Danh mục bước tra từ chính harness kiểm thử ở máy chủ: thêm/bớt bước ở harness là trang này tự có danh mục mới, không sửa giao diện.',
      'Trang này thuộc nhóm vận hành kiểm thử nội bộ, không phải màn hình nghiệp vụ của người dùng cuối hằng ngày.'
    ],
    prerequisites: [
      'Hệ thống nền đã chạy bản có endpoint kiểm thử (mở trang thấy Alert lỗi kèm gợi ý khởi động lại máy chủ là chưa có — liên hệ quản trị).',
      'Máy chạy hệ thống nền truy cập được hệ thống tham chiếu như khi chạy bằng dòng lệnh.'
    ],
    outcome: 'Sau lần chạy, trang hiện kết luận Thành công/Thất bại kèm cổng kiểm, thời lượng và đuôi log của đúng phần đã chạy (core hoặc một bước). Từ đó đối chiếu số liệu trên các trang nghiệp vụ liên quan (ví dụ Bút toán F-04 khi chạy bước kế toán, Phiếu lương F-03 khi chạy bước lương) để xác nhận thay đổi không làm lệch sổ sách.',
    scenario:
      'Ví dụ: sau khi đổi một quy tắc lương (F-30), chạy thử một bước extension liên quan tới lương ở Phần 2 thay vì cả chuỗi dài. Bước báo Thành công kèm cổng đạt và log sạch thì mở thêm một Phiếu lương kỳ mới (F-03) đối chiếu dòng tiền của quy tắc vừa đổi — hai bằng chứng khớp nhau mới coi thay đổi an toàn để áp dụng cho kỳ thật.',
    impacts: [
      'Các trang nghiệp vụ: kết quả chạy là cơ sở quyết định có giữ thay đổi vừa làm ở các trang nguồn (quy tắc lương, bút toán, đơn hàng…) hay phải quay lại sửa tiếp.',
      'Harness kiểm thử phía máy chủ: mỗi lần chạy lẻ ghi artifact/log riêng trên đĩa của máy chủ — không đụng bằng chứng của chu kỳ kiểm thử toàn bộ.'
    ],
    examples: [
      'Bấm chạy bước thứ hai khi bước đầu còn đang chạy mà nút bị khoá: đúng thiết kế một-lần-một-lúc — chờ chip chuyển Thành công/Thất bại rồi mới chạy tiếp.',
      'Mở trang thấy Alert đỏ “cần khởi động lại JVM”: hệ thống nền đang chạy bản cũ chưa có endpoint kiểm thử — liên hệ quản trị khởi động lại bản mới rồi tải lại trang.',
      'Kết quả hiện Thất bại dù tiến trình kết thúc bình thường: cổng kiểm không xuất hiện trong log — đọc đuôi log trong khối kết quả để tìm bước lệch số liệu cụ thể rồi đối chiếu trên trang nghiệp vụ tương ứng.',
      'Đang chạy thì trang báo không còn tìm thấy lần chạy và các nút được mở khóa: hệ thống nền đã khởi động lại giữa chừng nên danh sách lần chạy trong bộ nhớ bị mất — không phải trang hỏng; chạy lại từ đầu (harness sẽ tự chuẩn bị lại nền) hoặc xem file log đầy đủ đã ghi trên đĩa máy chủ.'
    ],
    related: ['F-04', 'F-03', 'F-17', 'F-18']
  }
]

export type DocWorkflowStep = DocStep & { target?: string }

export const DOC_WORKFLOWS: DocWorkflow[] = [
  {
    anchor: 'luong-thanh-toan-thu-tien',
    title: 'Luồng A — Mua hàng → Nhập kho → Hoá đơn mua → Thanh toán',
    icon: 'tabler-shopping-cart',
    summary: 'Procure-to-Pay: đi từ nhu cầu mua hàng tới khi trả tiền nhà cung cấp. Đây là luồng chuẩn của phân hệ Mua hàng + Kho + Kế toán.',
    steps: [
      { title: '1. Chuẩn bị dữ liệu nền', detail: 'Đảm bảo nhà cung cấp đã có trong dữ liệu hệ thống (danh mục đối tác do quản trị khai báo — chưa có màn hình riêng cho người dùng cuối trên giao diện hiện tại, thiếu thì liên hệ quản trị), Sản phẩm (F-10), Thuế mua (F-08) và Sổ nhật ký mua hàng (F-07) đã sẵn sàng. Sản phẩm nên có giá chuẩn/giá nhà cung cấp để đơn không cần nhập đơn giá tay.' },
      { title: '2. Lập & xác nhận đơn mua', detail: 'Tại Yêu cầu báo giá (F-17): tạo RFQ → Gửi RFQ → Xác nhận đơn hàng. Hệ thống tự sinh Phiếu nhập kho (F-19) ở trạng thái nháp/chờ xử lý.' },
      { title: '3. Nhập hàng thực tế', detail: 'Tại Phiếu nhập kho (F-19): nhập số lượng thực nhận từng dòng → Xác nhận phiếu. Tồn kho tăng, đơn mua cập nhật “đã nhận”; nhận thiếu sẽ tạo backorder chờ phần còn lại.' },
      { title: '4. Tạo hoá đơn mua (BILL)', detail: 'Từ đơn mua đã xác nhận, bấm Tạo hoá đơn mua (F-17) — hệ thống chỉ lập hoá đơn cho phần hàng đã nhận thực tế và chưa lập hoá đơn, hoá đơn nháp mở ngay ở trang Bút toán/Hoá đơn mua (F-23). Kiểm tra dòng hàng, thuế và tổng rồi Ghi sổ hoá đơn; phần hàng còn chưa nhận sẽ lập hoá đơn ở lần tạo tiếp theo sau khi nhập kho tiếp. Lưu ý hai đường tạo hoá đơn khác nhau: nút Tạo hoá đơn từ đơn chỉ lấy phần đã nhận, còn việc tự sửa/thêm dòng trên hoá đơn nháp (tab “Chi tiết hoá đơn”) có thể vượt số đã nhận — khi đó dòng chữ cam dưới tiêu đề sẽ cảnh báo lượng vượt, hoá đơn vẫn ghi sổ được nhưng tồn kho không đổi (xử lý bằng cách nhập thêm qua phiếu kho).' },
      { title: '5. Trả tiền nhà cung cấp', detail: 'Tại Chứng từ thanh toán (F-21): chọn hoá đơn BILL còn nợ → Đăng ký và ghi sổ. Chứng từ thanh toán đối soát ngay với hoá đơn, hoá đơn chuyển sang đã thanh toán (dải băng xanh ở F-23).' },
      { title: '6. Đối soát bù khi cần', detail: 'Nếu chứng từ thanh toán đã ghi sổ nhưng hoá đơn vẫn còn nợ (chưa đối soát), vào Đối soát (F-16) chọn cặp dòng Nợ/Có công nợ tương ứng để gắn đối soát.' },
      { title: '7. Kiểm tra sổ cuối kỳ', detail: 'Rà soát bằng Bảng cân đối thử (F-12), Sổ cái chung (F-13) và Bảng cân đối kế toán (F-11).' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'RFQ nháp', caption: 'F-17 — nhà cung cấp, dòng hàng, thuế mua' },
      { title: 'Đơn mua', caption: 'Gửi → (Cần phê duyệt) → Đã xác nhận', branch: 'Xác nhận tự sinh phiếu nhập nháp' },
      { title: 'Phiếu nhập kho', caption: 'F-19 — sửa số thực nhận từng dòng', branch: 'Nhận một phần → backorder phần còn lại' },
      { title: 'Hàng vào kho', caption: 'Tồn kho tăng · đơn hiện Đã nhận một phần/toàn bộ' },
      { title: 'BILL nháp', caption: 'F-23/F-04 — chỉ phần đã nhận, chưa lập hoá đơn', branch: 'Chưa nhận thì chưa lập hoá đơn đợt này' },
      { title: 'BILL đã ghi sổ', caption: 'Còn phải trả toàn bộ, dòng hoá đơn khoá sửa' },
      { title: 'Chứng từ thanh toán', caption: 'F-21 — Đăng ký + ghi sổ + đối soát một bước', branch: 'Chưa đối soát → F-16; trả một phần → Thanh toán một phần' },
      { title: 'Sổ sách cuối kỳ', caption: 'F-12 · F-13 · F-11' }
    ],
    diagramNote: 'Chìa khoá của luồng A: hàng về kho không tự thành hoá đơn và tiền chi không tự hết nợ — hoá đơn chỉ lập cho phần đã nhận, nợ chỉ giảm khi đối soát thật đã gắn.'
  },
  {
    anchor: 'luong-thanh-toan-thu-tien-ban',
    title: 'Luồng B — Báo giá → Giao hàng → Hoá đơn bán → Thu tiền',
    icon: 'tabler-tag',
    summary: 'Order-to-Cash: đi từ báo giá khách hàng tới khi thu đủ tiền. Là gương đối xứng của luồng A ở phía bán hàng.',
    steps: [
      { title: '1. Chuẩn bị dữ liệu nền', detail: 'Đảm bảo khách hàng đã có trong dữ liệu hệ thống (danh mục đối tác do quản trị khai báo — chưa có màn hình riêng trên giao diện hiện tại, thiếu thì liên hệ quản trị), Sản phẩm kèm giá bán và thuế bán (F-10, F-08), sổ nhật ký bán hàng và ngân hàng (F-07) đã sẵn sàng. Cần đảm bảo tồn kho cho hàng sắp giao.' },
      { title: '2. Lập & xác nhận báo giá', detail: 'Tại Báo giá (F-18): tạo báo giá → Gửi → Xác nhận thành đơn bán. Hệ thống tự sinh Phiếu giao hàng (F-20).' },
      { title: '3. Giao hàng thực tế', detail: 'Tại Giao hàng (F-20): nhập số lượng đã giao từng dòng → Xác nhận phiếu. Tồn kho bị trừ; thiếu tồn sẽ bị chặn với thông báo rõ ràng. Giao một phần tạo backorder.' },
      { title: '4. Lập hoá đơn bán (INV)', detail: 'Từ đơn bán đã xác nhận, bấm Tạo hoá đơn bán hàng (F-18) — hệ thống chỉ lập hoá đơn cho phần hàng đã giao thực tế và chưa lập hoá đơn; hoá đơn nháp mở ở trang Bút toán/Hoá đơn bán (F-22). Kiểm tra dòng hàng, thuế, tổng rồi Ghi sổ. Phần chưa giao sẽ lập hoá đơn ở lần tạo tiếp theo sau khi giao tiếp. Gương của luồng A: nút Tạo hoá đơn từ đơn chỉ lấy phần đã giao, còn sửa/thêm dòng trên hoá đơn nháp có thể vượt đã giao — hệ thống chỉ hiện dòng cảnh báo cam (ERP tự thêm, ngoài hệ thống tham chiếu) chứ không chặn ghi sổ và không trừ tồn kho; phần vượt phải giao thêm qua phiếu giao mới thành giao thật.' },
      { title: '5. Thu tiền khách hàng', detail: 'Tại Chứng từ thanh toán (F-21): chọn hoá đơn INV còn nợ → Đăng ký và ghi sổ. Hoá đơn về Đã thanh toán khi đối soát đủ; thanh toán một phần hiện dải băng cam “Thanh toán một phần”.' },
      { title: '6. Đối soát bù & công nợ', detail: 'Chứng từ đã ghi sổ mà chưa gắn hoá đơn: xử lý ở Đối soát (F-16). Theo dõi tồn công nợ ở danh sách Hoá đơn bán hàng (F-22, cột Còn phải thu).' },
      { title: '7. Kiểm tra sổ cuối kỳ', detail: 'Đối chiếu doanh thu/công nợ qua Sổ cái (F-13), Cân đối thử (F-12) và Kết quả kinh doanh B02 (F-14).' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'Báo giá nháp', caption: 'F-18 — khách hàng, dòng hàng, thuế bán' },
      { title: 'Đơn bán hàng', caption: 'Gửi → Đã xác nhận', branch: 'Xác nhận tự sinh phiếu giao nháp' },
      { title: 'Phiếu giao hàng', caption: 'F-20 — sửa số đã giao từng dòng', branch: 'Thiếu tồn kho → bị chặn; giao một phần → backorder' },
      { title: 'Hàng rời kho', caption: 'Tồn kho bị trừ · đơn hiện Đã giao một phần/toàn bộ' },
      { title: 'INV nháp', caption: 'F-22/F-04 — chỉ phần đã giao, chưa lập hoá đơn', branch: 'Chưa giao thì chưa lập hoá đơn đợt này' },
      { title: 'INV đã ghi sổ', caption: 'Còn phải thu toàn bộ, dòng hoá đơn khoá sửa' },
      { title: 'Thu tiền khách hàng', caption: 'F-21 — Đăng ký + ghi sổ + đối soát một bước', branch: 'Thu một phần → dải băng cam; chưa đối soát → F-16' },
      { title: 'Sổ sách cuối kỳ', caption: 'F-13 · F-12 · F-14' }
    ],
    diagramNote: 'Luồng B là gương của luồng A: giao hàng xong tồn kho đổi ngay, nhưng hoá đơn phải lập riêng từ đơn và nợ chỉ hết khi thu tiền đã đối soát với hoá đơn.'
  },
  {
    anchor: 'luong-luong',
    title: 'Luồng C — Nhân viên → Chấm công → Phiếu lương → Trả lương',
    icon: 'tabler-cash',
    summary: 'Luồng nhân sự/lương từ hồ sơ nhân viên, công ngày trong tháng tới khi trả lương hàng loạt qua sổ nhật ký. Điểm mấu chốt của luồng này: phiếu lương không tự chứa dữ liệu — nó chạy trên năm nguồn dữ liệu nền (hồ sơ + cấu trúc/quy tắc lương, lịch làm việc, loại thời gian, chấm công đã xác nhận, đơn nghỉ đã duyệt), thiếu nguồn nào thì phiếu thiếu hoặc sai đúng phần đó. Chuẩn bị năm nguồn này theo Luồng F.',
    steps: [
      { title: '1. Hồ sơ nhân viên đủ bốn tab', detail: 'Khai báo nhân viên ở F-01: tab Công việc (phòng ban F-35, vị trí F-34, loại nhân viên F-33), tab Lương & Hợp đồng (mức lương, cấu trúc lương F-29 được gắn vào hồ sơ), tab Chấm công & Nghỉ phép (lịch làm việc F-28). Bốn tab này chính là bốn đầu mối dữ liệu mà các bước sau đọc vào.' },
      { title: '2. Bộ máy tính lương đã dựng xong', detail: 'Trước kỳ đầu tiên tính lương, cấu trúc lương của nhân viên (F-29) phải đã có tập quy tắc theo thứ tự (F-30, gom theo nhóm F-32), thuộc một loại cấu trúc và khai Sổ nhật ký lương (F-07). Xem Luồng F để dựng theo đúng thứ tự phụ thuộc.' },
      { title: '3. Chấm công và nghỉ trong tháng', detail: 'Tại Chấm công (F-02): rà soát lưới tháng trên nền lịch làm việc của từng người, sửa các ca sai giờ và xác nhận theo loại công (F-27). Các đơn nghỉ đầu tháng phải đã Đã duyệt ở trang Ngày nghỉ (F-25) hoặc lưới Tổng quan (F-24) — ngày nghỉ đã duyệt hiện trên lưới chấm công và chỉ ngày đó mới vào phiếu lương thành dòng nghỉ.' },
      { title: '4. Lập phiếu lương — rà soát theo từng tab', detail: 'Tại Phiếu lương (F-03): tạo phiếu cho nhân viên/kỳ tương ứng — hệ thống tự tính ngày công từ chấm công đã xác nhận và nghỉ đã duyệt, rồi chạy các quy tắc của cấu trúc trên hồ sơ. Xem các tab chi tiết để rà soát: tab Ngày công (thiếu ngày công = quay lại F-02 xác nhận ca), tab Tính lương (thiếu dòng khoản = quay lại F-29/F-30 kiểm tra gắn quy tắc), tab Nhập liệu (khoản nhập tay). Chi tiết phiếu chỉ đọc (không sửa tay từng dòng tiền): phiếu còn Nháp thì sửa dữ liệu nguồn (F-02/F-25/F-30) rồi bấm Tính lại để hệ thống sinh lại ngày công/dòng lương/bút toán nháp; phiếu đã Xác nhận/Đã trả muốn sửa phải Đưa về nháp trước (đối soát với chứng từ thanh toán lương bị gỡ, chứng từ thanh toán giữ nguyên — xem Luồng H), rồi mới Tính lại và Xác nhận lại.' },
      { title: '5. Trả lương hàng loạt', detail: 'Tích chọn các phiếu đủ điều kiện ở danh sách → Trả lương (n) → chọn sổ ngân hàng/tiền mặt chuyển tiền, ngày thanh toán và tham chiếu. Với mỗi dòng phải trả lương còn nợ của từng phiếu, hệ thống sinh một chứng từ thanh toán kèm bút toán đối ứng trên Sổ nhật ký lương của cấu trúc và tự đối soát dòng phải trả đó; phiếu chuyển sang Đã trả.' },
      { title: '6. Kiểm chứng kế toán', detail: 'Xem các chứng từ thanh toán vừa sinh ở Chứng từ thanh toán (F-21) — từ đó bấm mở bút toán thanh toán sang trang Bút toán (F-04) để kiểm tra dòng hạch toán; đối chiếu tổng chi lương qua Sổ cái (F-13). Lưu ý các ô dạng “#số” trên chi tiết phiếu lương chỉ để đối chiếu, không bấm mở trực tiếp được.' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'Hồ sơ nhân viên', caption: 'F-01 — bốn tab gắn phòng, lịch, lương, cấu trúc', branch: 'Thiếu đầu mối nào là phiếu thiếu/thiếu dòng đó' },
      { title: 'Bộ máy tính lương', caption: 'Cấu trúc (F-29) + quy tắc theo thứ tự (F-30/F-32) + sổ lương (F-07)' },
      { title: 'Công trong kỳ', caption: 'Ca đã xác nhận (F-02) + đơn nghỉ đã duyệt (F-24/F-25)' },
      { title: 'Phiếu lương', caption: 'F-03 — Ngày công · Tính lương · Nhập liệu', branch: 'Chi tiết chỉ đọc: sửa nguồn (F-02/F-25/F-30) rồi lập lại' },
      { title: 'Trả lương hàng loạt', caption: 'Chọn phiếu → sổ tiền mặt/ngân hàng + ngày thanh toán' },
      { title: 'Chứng từ thanh toán', caption: 'F-21/F-04 — một payment move tổng, hạch toán qua sổ lương của cấu trúc; đối soát từng dòng phải trả' },
      { title: 'Đã trả (paid)', caption: 'Đối chiếu ở F-21, F-04 và Sổ cái (F-13)' }
    ],
    diagramNote: 'Phiếu lương không chứa dữ liệu tự thân: nó chạy trên hồ sơ, cấu trúc/quy tắc, lịch, chấm công đã xác nhận và đơn nghỉ đã duyệt — năm nguồn này dựng theo Luồng F.'
  },
  {
    anchor: 'luong-chuan-bi-du-lieu-nhan-su',
    title: 'Luồng F — Chuẩn bị dữ liệu nền Nhân sự & tính lương (trước khi tính lương lần đầu)',
    icon: 'tabler-settings',
    summary: 'Thứ tự dựng các dữ liệu nền để từ kỳ đầu tiên, chấm công có giờ chuẩn, đơn nghỉ có số dư và phiếu lương có đủ dòng tiền. Các trang này phụ thuộc nhau theo chiều dọc: trang trên làm xong mới gắn được trang dưới — làm ngược thứ tự là ô chọn trống và phải quay lại từ đầu.',
    steps: [
      { title: '1. Cơ cấu tổ chức', detail: 'Dựng cây Phòng ban (F-35) từ phòng gốc xuống phòng nhỏ (mỗi phòng gắn quản lý là nhân viên sẽ có hồ sơ ở bước 3), tạo các Loại nhân viên (F-33) và Vị trí công việc (F-34, gắn phòng ban cùng công ty).' },
      { title: '2. Khung thời gian', detail: 'Tạo Lịch làm việc (F-28) cho từng khung giờ (mỗi dòng gắn một Loại thời gian) và khai báo các Loại thời gian (F-27): làm việc thường/tăng ca cho chấm công, các loại nghỉ — với loại nghỉ thì bật “Chọn được khi tạo đơn nghỉ” và khai kiểu duyệt/yêu cầu phân bổ ở tab Ngày nghỉ.' },
      { title: '3. Hồ sơ từng nhân viên', detail: 'Tạo hồ sơ (F-01) cho từng người và gắn đủ bốn đầu mối: phòng ban/vị trí/loại ở tab Công việc, lịch làm việc ở tab Chấm công & Nghỉ phép, mức lương và cấu trúc lương ở tab Lương & Hợp đồng (cấu trúc dựng ở bước 5 — gắn sau khi dựng xong cũng được).' },
      { title: '4. Hạn mức nghỉ ban đầu', detail: 'Với mỗi loại nghỉ yêu cầu phân bổ, tạo Phân bổ ngày nghỉ (F-26) cho nhân viên và duyệt tới Đã duyệt — đây là quỹ để các đơn nghỉ đầu tiên duyệt được. Loại không yêu cầu phân bổ bỏ qua bước này.' },
      { title: '5. Bộ máy tính lương', detail: 'Dựng theo thứ tự phụ thuộc: Nhóm quy tắc lương (F-32) → Cấu trúc lương (F-29: chọn loại cấu trúc, sổ nhật ký lương từ F-07, giới hạn loại nhân viên từ F-33 nếu cần) → Quy tắc lương (F-30) gắn vào cấu trúc ở tab Quy tắc lương của chính cấu trúc đó. Tài khoản/đối tác/tag cho dòng hạch toán lấy từ Hệ thống tài khoản (F-05) và dữ liệu nền đối tác.' },
      { title: '6. Gắn cấu trúc vào hồ sơ rồi chạy thử một kỳ', detail: 'Quay lại hồ sơ nhân viên (F-01) gắn cấu trúc vừa dựng ở tab Lương & Hợp đồng. Chạy thử: một tháng chấm công đã xác nhận (F-02) → lập một phiếu lương (F-03) → đối chiếu đủ các tab Ngày công/Tính lương/Nhập liệu rồi mới mở cho toàn bộ nhân viên. Thiếu dòng nào thì quay lại đúng trang nguồn ở các bước trên (thiếu ngày công → F-02, thiếu khoản tiền → F-30/F-29, thiếu dòng nghỉ → F-25).' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'Cơ cấu tổ chức', caption: 'Phòng ban cây (F-35) · Loại nhân viên (F-33) · Vị trí (F-34)' },
      { title: 'Khung thời gian', caption: 'Lịch làm việc (F-28) · Loại thời gian (F-27)', branch: 'Loại nghỉ bật “Chọn được khi tạo đơn nghỉ” ở tab Ngày nghỉ' },
      { title: 'Hồ sơ nhân viên', caption: 'F-01 — gắn phòng/vị trí/loại + lịch làm việc' },
      { title: 'Quỹ nghỉ ban đầu', caption: 'Phân bổ đã duyệt (F-26)', branch: 'Chỉ phân bổ Đã duyệt mới vào số dư để duyệt đơn' },
      { title: 'Bộ máy tính lương', caption: 'Nhóm (F-32) → Cấu trúc (F-29) → Quy tắc (F-30) · Tài khoản (F-05) · Sổ lương (F-07)' },
      { title: 'Gắn cấu trúc vào hồ sơ', caption: 'F-01 tab Lương & Hợp đồng' },
      { title: 'Chạy thử một kỳ', caption: 'Chấm công (F-02) → Phiếu lương (F-03)', branch: 'Thiếu dòng nào quay lại đúng trang nguồn của dòng đó' }
    ],
    diagramNote: 'Thứ tự là phụ thuộc dọc: trang trên xong mới có dữ liệu để chọn ở trang dưới — làm ngược là ô chọn trống và phải dựng lại từ đầu.'
  },
  {
    anchor: 'luong-nghi-phep-phieu-luong',
    title: 'Luồng G — Phân bổ hạn mức → Đơn nghỉ được duyệt → Chấm công & Phiếu lương',
    icon: 'tabler-calendar-off',
    summary: 'Một đơn nghỉ chỉ “có thật” trong hệ thống khi đi hết chuỗi: có quỹ phân bổ đã duyệt → đơn được duyệt tới cuối → ngày đó thành ngày nghỉ trên chấm công → phiếu lương sinh dòng nghỉ đúng tỷ lệ trả của loại. Đứt một mắt xích là các trang sau không thấy dữ liệu.',
    steps: [
      { title: '1. Cấp quỹ ở Phân bổ ngày nghỉ (F-26)', detail: 'Tạo phân bổ cho nhân viên/loại nghỉ yêu cầu phân bổ (hoặc bỏ qua nếu loại không yêu cầu quỹ ở F-27) và duyệt tới Đã duyệt. Số dư trên form đơn nghỉ từ lúc này mới có số để tiêu dùng.' },
      { title: '2. Tạo đơn nghỉ', detail: 'Nhân viên tạo đơn ở lưới Tổng quan (F-24) tại ngày bắt đầu hoặc ở Ngày nghỉ danh sách (F-25): chọn loại (phải là loại bật “Chọn được khi tạo đơn nghỉ”), khoảng ngày và thời lượng theo đơn vị của loại — Số dư còn lại trên form cho biết quỹ hiện tại.' },
      { title: '3. Duyệt tới Đã duyệt', detail: 'Quản lý duyệt trên thẻ đơn (F-24) hoặc icon ✔ trên dòng (F-25). Loại hai bậc phải duyệt hai lần (Chờ duyệt → Duyệt bước 1 → Đã duyệt). Hệ thống chặn duyệt khi số dư không đủ cho thời lượng — quay lại bước 1 bổ sung quỹ thay vì hạ thời lượng đơn tuỳ tiện.' },
      { title: '4. Đồng bộ xuống Chấm công (F-02)', detail: 'Ngày nghỉ đã duyệt phủ ngày làm việc thì lưới chấm công tháng đó ghi ngày nghỉ cho nhân viên (thay giờ làm kỳ vọng), tổng tháng và giờ chuẩn của kỳ tính theo đó.' },
      { title: '5. Vào phiếu lương (F-03)', detail: 'Khi lập phiếu của kỳ chứa ngày nghỉ, tab Ngày công sinh dòng nghỉ thuộc loại thời gian của đơn: có trả lương hay không theo Tỷ lệ trả lương của loại (F-27), tiền cụ thể theo các quy tắc của cấu trúc (F-29/F-30). Đơn huỷ/đưa về chờ duyệt TRƯỚC khi lập phiếu thì dòng nghỉ không vào phiếu kỳ đó. Nếu đơn nghỉ thay đổi SAU khi phiếu đã lập: phiếu Nháp thì sửa nguồn rồi Tính lại (F-03); phiếu Đã duyệt/Đã trả phải Đưa về nháp trước — bước này gỡ đối soát với chứng từ thanh toán lương (chứng từ giữ nguyên) rồi Tính lại → Xác nhận → gắn lại tiền bằng Đối soát lại hoặc Thanh toán mới (Luồng H). Sửa chấm công/đơn nghỉ không bao giờ tự sửa một phiếu đã lập sẵn.' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'Phân bổ đã duyệt', caption: 'F-26 — quỹ hạn mức theo loại nghỉ', branch: 'Loại không yêu cầu phân bổ: bỏ qua nút này' },
      { title: 'Đơn nghỉ (confirm)', caption: 'F-24/F-25 — Chờ duyệt, chưa có hiệu lực, chưa vào số dư đã dùng' },
      { title: 'Duyệt', caption: 'both: confirm → validate1 → validate · khác: duyệt thẳng', branch: 'Thiếu số dư → bị chặn: bổ sung phân bổ, đừng hạ tuỳ tiện' },
      { title: 'Ngày nghỉ trên chấm công', caption: 'F-02 — phủ ngày làm việc, giảm giờ chuẩn kỳ vọng của ngày đó' },
      { title: 'Dòng nghỉ trên phiếu lương', caption: 'F-03 — theo Tỷ lệ trả lương của loại (F-27) và quy tắc cấu trúc', branch: 'Huỷ/đưa về chờ trước khi lập phiếu → không có dòng nghỉ' }
    ],
    diagramNote: 'Một đơn nghỉ chỉ “có thật” khi duyệt tới Đã duyệt (validate): chờ duyệt chưa vào chấm công/phiếu, và chỉ đơn đã duyệt mới trừ vào số dư quỹ.'
  },
  {
    anchor: 'luong-cuoi-ky',
    title: 'Luồng D — Khoá sổ & lập báo cáo cuối kỳ',
    icon: 'tabler-lock',
    summary: 'Trình tự kiểm tra và lập báo cáo kế toán cuối kỳ, từ rà soát chứng từ nháp tồn đọng tới in bộ báo cáo chuẩn.',
    steps: [
      { title: '1. Dọn chứng từ nháp', detail: 'Rà soát danh sách Bút toán (F-04) ở trạng thái nháp: ghi sổ các chứng từ hợp lệ, huỷ các chứng từ sai. Hoá đơn nháp ở F-22/F-23 cũng cần xử lý dứt điểm.' },
      { title: '2. Đối soát công nợ tồn đọng', detail: 'Mở Đối soát (F-16), xử lý các cặp dòng còn mở đủ điều kiện; kiểm tra các hoá đơn còn nợ bất thường ở F-22/F-23 (còn phải thu/trả).' },
      { title: '3. Kiểm tra cân bằng sổ và chốt định giá kho', detail: 'Mở Bảng cân đối thử (F-12) theo kỳ: chip cân bằng phải xanh (tổng Nợ = tổng Có). Số âm đỏ đậm cần được giải thích trước khi khoá. Đồng thời đối chiếu tài khoản định giá tồn kho (thường là 152): nhóm hàng periodic giữa kỳ chưa vào 152 nên chênh này chỉ hết sau chốt kỳ — quản trị chạy chốt định giá (closing) theo Luồng I rồi kiểm tra lại 152 ở F-12/F-11 trước khi kết luận số liệu cuối kỳ.' },
      { title: '4. Lập sổ cái & báo cáo chính', detail: 'Xem Sổ cái chung (F-13) theo tài khoản cần rà soát; lập Bảng cân đối kế toán (F-11) tại ngày khoá sổ và Kết quả kinh doanh B02 (F-14).' },
      { title: '5. In & lưu hồ sơ', detail: 'Chuyển từng báo cáo sang dạng Print (tờ A4 đã căn) — hoặc bấm “In báo cáo”, hệ thống tự chuyển dạng Print rồi mở hộp in của trình duyệt — để in ra nộp/lưu hồ sơ theo quy định.' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'Dọn nháp', caption: 'F-04 · F-22/F-23 — ghi sổ hợp lệ, huỷ chứng từ sai' },
      { title: 'Đối soát tồn đọng', caption: 'F-16 — gắn cặp dòng công nợ còn mở đủ điều kiện' },
      { title: 'Cân bằng thử', caption: 'F-12 — chip xanh khi tổng Nợ = tổng Có', branch: 'Số âm đỏ đậm cần giải thích trước khi khoá' },
      { title: 'Sổ cái & báo cáo chính', caption: 'F-13 · Cân đối (F-11) · Kết quả kinh doanh B02 (F-14)' },
      { title: 'In Print A4', caption: 'Chuyển dạng Print / nút In báo cáo → hộp in trình duyệt' }
    ],
    diagramNote: 'Báo cáo chỉ đọc chứng từ đã ghi sổ: nháp tồn đọng và công nợ chưa đối soát ở hai nút đầu là nguyên nhân số liệu cuối kỳ chưa “khớp” dù đã rà nhiều lần.'
  },
  {
    anchor: 'luong-tra-hang-hoan-tien',
    title: 'Luồng E — Trả hàng & hoàn tiền (giao/nhập nhầm, khách trả lại)',
    icon: 'tabler-arrow-back-up',
    summary: 'Khi hàng đã nhập/giao xuất hiện sai sót: hàng quay ngược bằng phiếu trả, còn hoá đơn thì xử lý bằng chứng từ hoàn trả (refund) — hai việc này tách bạch, làm xong việc này không tự xong việc kia.',
    steps: [
      { title: '1. Tạo phiếu trả từ phiếu gốc đã hoàn thành', detail: 'Tại Phiếu nhập kho (F-19) hoặc Giao hàng (F-20): mở phiếu đã Hoàn thành → Trả hàng → nhập số lượng trả từng dòng (không vượt số đã thực hiện) → Tạo phiếu trả hàng. Có thể xác nhận luôn phiếu trả nếu bật công tắc, không thì mở phiếu trả vừa sinh ở trang kho đối ngược (giao trả của phiếu nhập nằm ở Giao hàng và ngược lại) để xác nhận sau.' },
      { title: '2. Kiểm tra tồn kho sau trả', detail: 'Xác nhận phiếu trả xong, tồn kho quay lại đúng số đã trả: hàng trả nhà cung cấp trừ khỏi kho đích, hàng khách trả về cộng lại vào kho nguồn. Kiểm tra nhanh ở tab Tồn kho của Sản phẩm (F-10).' },
      { title: '3. Xử lý hoá đơn gốc bằng chứng từ hoàn trả', detail: 'Phiếu trả chỉ giải quyết hàng, chưa giải quyết hoá đơn (BILL/INV) đã lập. Chứng từ hoàn trả (out_refund với khách, in_refund với nhà cung cấp) hiện chưa có màn hình/nút riêng trên giao diện — cần liên hệ quản trị/kế toán trưởng xử lý theo quy trình hoàn trả của doanh nghiệp, tuyệt đối không tự sửa dòng hoá đơn gốc để thay thế.' },
      { title: '4. Gỡ và gắn lại đối soát nếu hoá đơn từng được trả tiền', detail: 'Nếu hoá đơn gốc đã được thanh toán/đối soát một phần rồi mới phát sinh trả hàng, số còn nợ và trạng thái thanh toán sẽ thay đổi theo chứng từ hoàn trả. Theo dõi lại ở chi tiết hoá đơn (dải băng và cột Còn phải thu/Còn phải trả, F-22/F-23) và xử lý các dòng còn mở ở Đối soát (F-16) khi cần.' },
      { title: '5. Đừng nhầm hai cách đóng một hoá đơn', detail: 'Hoá đơn được đóng kín bằng chứng từ hoàn trả sẽ là “Đã đảo chiều”; hoá đơn được đóng kín bằng tiền (kể cả tiền hoàn lại qua chứng từ thanh toán) là “Đã thanh toán”. Hai nhãn này khác nhau về bản chất nên khi đối chiếu công nợ cần hỏi rõ khoản đã xử lý bằng phiếu trả hàng hay bằng tiền.' }
    ] as DocWorkflowStep[],
    diagram: [
      { title: 'Phiếu đã hoàn thành', caption: 'F-19/F-20 — trạng thái Hoàn thành (done)' },
      { title: 'Phiếu trả ngược', caption: 'Trả hàng từ phiếu gốc: số trả từng dòng ≤ đã thực hiện', branch: 'Có thể xác nhận luôn hoặc mở phiếu trả để xác nhận sau' },
      { title: 'Tồn kho quay lại', caption: 'Kiểm nhanh ở tab Tồn kho của Sản phẩm (F-10)' },
      { title: 'Chứng từ hoàn trả hoá đơn', caption: 'out_refund / in_refund — chưa có nút trên giao diện', branch: 'Liên hệ quản trị/kế toán trưởng; không tự sửa dòng hoá đơn gốc' },
      { title: 'Trạng thái hoá đơn', caption: 'Đóng bằng hoàn trả: Đã đảo chiều · Đóng bằng tiền: Đã thanh toán', branch: 'Theo dõi lại ở F-22/F-23 và Đối soát (F-16)' }
    ],
    diagramNote: 'Phiếu trả chỉ giải quyết hàng, chứng từ hoàn trả mới giải quyết hoá đơn — hai việc tách bạch, làm xong việc này không tự xong việc kia.'
  },
  {
    anchor: 'luong-sua-sai-da-thanh-toan',
    title: 'Luồng H — Sửa sai sau khi đã thanh toán: đưa về nháp → sửa/tính lại → Đối soát lại hoặc Thanh toán mới',
    icon: 'tabler-arrow-back-up',
    summary:
      'Tình huống khó nhất của hệ thống: phiếu lương/hoá đơn đã trả tiền rồi phát hiện sai phải sửa. ERP cải tiến hơn hệ thống tham chiếu ở chỗ mọi bước đều tường minh: trạng thái thanh toán luôn suy từ đối soát thật còn sống (không có cờ “đã trả” đặt tay độc lập với bút toán), và Xác nhận/Ghi sổ lại luôn dừng ở Đã duyệt/Đã ghi sổ — không có bước ngầm “xác nhận xong tự nhảy về Đã trả/Đã thanh toán”. Muốn về Đã trả/Đã thanh toán phải gắn lại tiền bằng một trong hai lựa chọn rõ ràng: Đối soát lại thanh toán cũ đã bị gỡ, hoặc Thanh toán mới. Luồng này áp dụng đối xứng cho phiếu lương (F-03) và hoá đơn INV/BILL (F-04/F-22/F-23), qua Chứng từ thanh toán (F-21) và Đối soát (F-16).',
    steps: [
      {
        title: '1. Phân biệt hai lớp trạng thái — điểm gốc của mọi nhầm lẫn',
        detail:
          'Mỗi chứng từ có hai lớp trạng thái độc lập: (a) vòng đời chứng từ — phiếu lương: Nháp → Đã duyệt → Đã trả/Đã huỷ; hoá đơn: Nháp → Đã ghi sổ → Đã huỷ; (b) trạng thái thanh toán — Chưa trả/Chưa thanh toán → Trả một phần/Thanh toán một phần → Đã trả/Đã thanh toán, suy tại thời điểm đọc từ các đối soát thật còn sống trên dòng phải trả (phiếu lương: dòng 334* của bút toán lương SLR) hoặc phải thu/phải trả (hoá đơn: 131/331). Lớp (b) không phải một nút đặt tay: có tiền mà chưa đối soát thì vẫn là chưa thanh toán, và gỡ đối soát là lớp (b) tụt ngay dù chứng từ vẫn Đã duyệt/Đã ghi sổ. Ở hệ thống tham chiếu, trạng thái thanh toán/đã-trả là trường riêng có thể được đặt khi xác nhận/ghi sổ kể cả khi chưa gắn lại đối soát — tiện ở bề mặt nhưng che mất việc tiền đã gắn thật hay chưa, và có thể lệch với chứng từ kế toán. ERP bỏ bước ngầm đó: xem cột Thanh toán ở danh sách Phiếu lương (F-03), ba ô tiến độ ở tab Thông tin khác của phiếu, hoặc dải băng ở chi tiết hoá đơn (F-04) — các chỗ này luôn nói đúng tiền đã đối soát thật.'
      } as DocWorkflowStep,
      {
        title: '2. Đưa về nháp để mở sửa — đối soát thanh toán bị gỡ, chứng từ thanh toán giữ nguyên',
        detail:
          'Phiếu lương Đã duyệt/Đã trả: bấm Đưa về nháp ở chi tiết phiếu (F-03) — phiếu về Nháp, bút toán lương SLR về nháp, đối soát với chứng từ thanh toán lương liên quan bị gỡ (đối soát khấu trừ nội bộ trong cùng SLR, ví dụ BHXH, vẫn giữ vì nó là một phần của chính bút toán lương), chứng từ thanh toán lương vẫn tồn tại ở trạng thái Đã ghi sổ và còn liên kết với phiếu, ngày trả bị bỏ. Hoá đơn INV/BILL đã ghi sổ: bấm Đưa về nháp ở chi tiết hoá đơn (F-04) — đối soát với chứng từ thanh toán liên quan bị gỡ trước khi về nháp theo cùng nguyên tắc, chứng từ thanh toán giữ nguyên. Từ lúc này ở Chứng từ thanh toán (F-21) các khoản đó hiện “Đã gỡ đối soát” (kèm nút Xoá khi không còn đối soát sống) thay vì biến mất — đây là dấu vết có chủ đích để bạn quyết định dùng lại hay xoá. Ngoại lệ cần phân biệt: đưa chính bút toán tay/bút toán lương về nháp ở trang Bút toán (F-04) vẫn giữ đối soát cũ — đường chuẩn để sửa phiếu lương là đưa về nháp qua phiếu (F-03), không phải qua SLR. Phiếu lương Đã huỷ là trạng thái cuối: không đưa về nháp được, chỉ còn Xoá (kèm bút toán và thanh toán liên quan) rồi tạo lại.'
      } as DocWorkflowStep,
      {
        title: '3. Sửa nguồn rồi tính lại / sửa dòng khi đang nháp',
        detail:
          'Phiếu lương đang Nháp: sửa dữ liệu nguồn trước (giờ công ở Chấm công F-02, đơn nghỉ ở F-24/F-25, hồ sơ/cấu trúc ở F-01/F-29/F-30) rồi bấm Tính lại (icon máy tính ở header chi tiết F-03) — hệ thống sinh lại ngày công, các dòng lương và bút toán lương nháp mới; chỉ áp dụng khi phiếu Nháp và bút toán lương chưa ghi sổ/chưa đối soát ra ngoài. Sửa tay từng dòng tiền trên phiếu không có. Hoá đơn đang Nháp: sửa/thêm/xoá dòng hàng ngay ở tab “Chi tiết hoá đơn” (F-04) rồi Lưu dòng — thuế/tổng/công nợ được tính lại, định giá kho chỉ sinh lúc ghi sổ; đầu hoá đơn và tab Hạng mục bút toán vẫn chỉ đọc. Bút toán thanh toán muốn sửa số tiền: đưa bút toán đó về nháp ở F-04 rồi sửa dòng (đọc dòng cảnh báo gỡ đối soát dưới header trước khi lưu).'
      } as DocWorkflowStep,
      {
        title: '4. Xác nhận / Ghi sổ lại — luôn dừng ở Đã duyệt / Đã ghi sổ, không tự về Đã trả',
        detail:
          'Bấm Xác nhận (phiếu lương) hoặc Ghi sổ (hoá đơn): phiếu về Đã duyệt kèm bút toán lương được ghi sổ nếu đang nháp; hoá đơn về Đã ghi sổ và được cấp/giữ số chứng từ. Cột Thanh toán / dải băng lúc này hiện đúng phần đã đối soát còn sống (thường là Chưa trả sau khi đã gỡ ở bước 2) — đây là hành vi ĐÚNG chứ không phải lỗi, dù khoản tiền cũ vẫn nằm nguyên ở F-21. Trả một phần cố ý không thành trạng thái vòng đời mới: phiếu trả một phần vẫn là Đã duyệt ở wordmark, phần đã trả thể hiện ở lớp thanh toán suy (Trả một phần + Đã trả/Còn phải trả); hoá đơn trả một phần vẫn Đã ghi sổ với dải băng cam. Muốn chứng từ sang Đã trả/Đã thanh toán phải đi tiếp bước 5 hoặc 6 — không có lối tắt “xác nhận xong tự thành Đã trả” như cờ đặt tay ở hệ thống tham chiếu.'
      } as DocWorkflowStep,
      {
        title: '5. Lựa chọn 1 — Đối soát lại với thanh toán cũ đã gỡ (dùng lại khoản tiền cũ)',
        detail:
          'Chỉ khi còn thanh toán cũ đủ điều kiện (đã ghi sổ, dòng công nợ chưa có đối soát, không vượt phần còn phải trả/còn nợ, cùng tài khoản) nút Đối soát mới hiện ở chi tiết phiếu lương/hoá đơn (hệ thống tự tìm ứng viên khớp nhất qua open-items theo phiếu/hoá đơn). Bấm nút này mở Đối soát (F-16) đã lọc sẵn đúng cặp dòng: tích hai dòng → Đối soát → xác nhận. Đối soát đóng trọn phần phải trả thì phiếu chuyển Đã trả kèm ngày trả, hoặc hoá đơn chuyển Đã thanh toán; đối soát một phần thì vẫn Đã duyệt/Đã ghi sổ với tiến độ Trả một phần giảm đúng số vừa gắn. Rào cùng-đối-tác được mở riêng cho cặp thanh toán lương ↔ phiếu lương đã liên kết (dòng 334* trên SLR thường không mang đối tác trong khi dòng thanh toán mang đối tác nhân viên); cặp phía thanh toán vượt phía hoá đơn vẫn bị chặn kèm lý do. Đây là đường nên dùng trước khi tạo thêm chứng từ tiền mới.'
      } as DocWorkflowStep,
      {
        title: '6. Lựa chọn 2 — Thanh toán mới (bỏ qua hoặc không còn dùng khoản cũ)',
        detail:
          'Bấm Thanh toán ở chi tiết phiếu/hoá đơn để mở form tạo chứng từ thanh toán đã chọn sẵn chứng từ đích (F-21, số tiền điền sẵn bằng phần còn phải trả/còn nợ) — sửa xuống nếu chỉ trả một phần, chọn sổ ngân hàng/tiền mặt và ngày tiền rồi “Đăng ký và ghi sổ” để ghi sổ + đối soát một bước, hoặc Lưu nháp rồi Ghi sổ sau (lưu ý: ghi sổ nháp thủ công không tự đối soát, phải đối soát bù ở F-16). Nếu không dùng khoản cũ nữa: xoá chứng từ đã gỡ đối soát đó ở F-21 (nút thùng rác chỉ hiện khi không còn đối soát sống, xoá kèm bút toán thanh toán của nó) rồi tạo khoản mới — tránh để tồn đọng dòng công nợ 334*/131/331 của thanh toán cũ chưa đối soát bên cạnh thanh toán mới, vì các dòng tồn này sẽ hiện ở màn Đối soát như nợ treo khó phân biệt. Trả lương hàng loạt từ danh sách F-03 là đường thứ ba nhưng luôn trả trọn phần còn lại của từng phiếu, không trả một phần theo số tự nhập.'
      } as DocWorkflowStep,
      {
        title: '7. Ba đường phụ dễ nhầm — gỡ đối soát không chỉ xảy ra khi đưa về nháp',
        detail:
          '(a) Sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát của một bút toán thanh toán ở F-04: hệ thống gỡ đối soát của chính bút toán đó trước khi ghi, hoá đơn/phiếu đối tác tụt trạng thái thanh toán tương ứng, ghi sổ lại về giá cũ cũng không tự gắn lại — phải đối soát tay lại (F-16). Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên. (b) Huỷ phiếu lương (chỉ từ Nháp) hoặc huỷ bút toán: gỡ mọi đối soát chạm chứng từ — kể cả đối soát khấu trừ nội bộ trong SLR, nên phiếu đã huỷ không “sống lại” bằng Xác nhận được (đó là lý do Đã huỷ ở phiếu lương là cuối, chỉ còn Xoá). (c) Chứng từ thanh toán bị gỡ đối soát vẫn Đã ghi sổ ở lớp vòng đời: phân biệt khoản đã gỡ bằng cột Đối soát/banner ở F-21 chứ không bằng nhãn trạng thái. Khi không chắc tiền đã gắn thật hay chưa, đọc ba nơi: cột Thanh toán/dải băng ở chứng từ nợ, bảng Thanh toán liên quan (chỉ liệt kê khoản đang đối soát thật), và cột Đối soát ở F-21.'
      } as DocWorkflowStep
    ],
    diagram: [
      { title: 'Đã trả / Đã thanh toán', caption: 'Lớp thanh toán đóng kín nhờ đối soát thật' },
      { title: 'Đưa về nháp', caption: 'F-03/F-04 — gỡ đối soát thanh toán', branch: 'Chứng từ thanh toán giữ nguyên, hiện “Đã gỡ đối soát” ở F-21' },
      { title: 'Sửa nguồn + Tính lại / sửa dòng', caption: 'F-02/F-30 rồi Tính lại (phiếu) · tab Chi tiết hoá đơn (INV/BILL)' },
      { title: 'Xác nhận / Ghi sổ lại', caption: 'Luôn về Đã duyệt / Đã ghi sổ', branch: 'Không tự về Đã trả — chưa gắn tiền thì là Chưa trả' },
      { title: 'Đối soát lại (khoản cũ)', caption: 'F-16 lọc sẵn ứng viên', branch: 'Chỉ hiện khi có thanh toán cũ đủ điều kiện' },
      { title: 'Thanh toán mới', caption: 'F-21 chọn sẵn chứng từ đích', branch: 'Trả một phần nhiều lần; xoá khoản cũ đã gỡ nếu bỏ' },
      { title: 'Đóng trọn mới về Đã trả', caption: 'Một phần giữ Đã duyệt/ghi sổ, lớp thanh toán hiện Trả một phần' }
    ],
    diagramNote: 'Điểm minh bạch của ERP: tiền chỉ tính là đã trả khi đối soát thật còn sống gắn nó vào chứng từ nợ. Xác nhận/Ghi sổ không bao giờ tự gắn tiền — gắn lại cũ bằng Đối soát, tạo mới bằng Thanh toán, hai lựa chọn tách bạch trên chính chứng từ.'
  },
  {
    anchor: 'luong-dinh-gia-kho-closing',
    title: 'Luồng I — Định giá kho periodic / real_time và chốt tồn kho cuối kỳ (closing)',
    icon: 'tabler-box',
    summary:
      'Vì sao giữa kỳ tài khoản tồn kho 152 có thể chưa khớp tồn thật của nhánh periodic, và vì sao cuối kỳ phải chốt (closing) để sổ kho khớp tồn thật ở cả hai chế độ. Mạch này tách bạch chứng từ vật lý (phiếu nhập/giao làm đổi tồn kho) với chứng từ kế toán (hoá đơn đổi tổng/công nợ và — ở real_time — giá trị 152/COGS lúc ghi sổ), kèm cảnh báo lượng ERP tự thêm khi hoá đơn vượt đã giao/đã nhận. Chế độ định giá nằm ở Danh mục sản phẩm (F-09), không nằm trên hoá đơn.',
    steps: [
      {
        title: '1. Vật lý và kế toán tách bạch — hoá đơn không bao giờ đổi tồn kho',
        detail:
          'Chỉ phiếu nhập kho (F-19)/phiếu giao hàng (F-20) đã xác nhận mới đổi số lượng tồn (stock_quant) và số Đã nhận/Đã giao trên đơn. Hoá đơn INV/BILL — kể cả khi sửa/thêm/xoá dòng ở nháp — chỉ đổi tổng tiền, thuế, công nợ phải thu/phải trả, ô Đã lập hoá đơn trên đơn bán (theo phần chênh khi sửa) và, ở real_time, giá trị 152/COGS lúc ghi sổ. Hệ quả thực hành: thấy hoá đơn vượt đã giao/đã nhận mà tồn không đổi là đúng; muốn tồn thay đổi phải giao/nhập thêm qua phiếu kho. Phiếu kho hiện chỉ sinh tự động từ đơn đã xác nhận (chưa có phiếu nhập/giao thủ công cho hàng ngoài đơn) nên phần vượt phải xử lý bằng cách sửa đơn/phiếu gốc tương ứng, không nhập bù bằng hoá đơn hay bút toán kho tay (sẽ tính trùng).'
      } as DocWorkflowStep,
      {
        title: '2. Nhánh periodic (Định kỳ cuối kỳ) — 152 cố ý “thiếu” giữa kỳ',
        detail:
          'Chuỗi mua: xác nhận đơn mua → nhập kho (tồn thật tăng, KHÔNG bút toán) → BILL ghi sổ ghi Nợ 632 (chi phí) toàn giá chưa thuế, không có dòng 152. Chuỗi bán: giao kho (tồn thật giảm, không bút toán) → INV ghi sổ chỉ doanh thu/thuế/công nợ, không có dòng giá vốn COGS. Hệ quả: giữa kỳ, số dư 152 chỉ phản ánh phần tồn đã từng vào sổ từ các đường khác, thường thấp hơn giá trị tồn thật (tồn thật × giá vốn) — đây là đặc trưng thiết kế của periodic chứ không phải sai sổ, và là lý do phải closing cuối kỳ (bước 6). Ví dụ minh họa: hàng A periodic giá chuẩn 10.000.000, nhập 10 chiếc tồn thật 100.000.000, 152 trên sổ vẫn 0 cho tới khi chốt kỳ. Mọi danh mục trong dữ liệu mẫu hiện tại đều periodic nên trên dữ liệu thật hoá đơn không sinh COGS/152 là đúng như kỳ vọng.'
      } as DocWorkflowStep,
      {
        title: '3. Nhánh real_time (Theo thời gian thực) — 152 vào sổ ngay theo hoá đơn',
        detail:
          'Chuỗi mua: BILL nháp đã thấy dòng hàng ghi Nợ 152 toàn giá hoá đơn; ghi sổ giữ nguyên (và có thể sinh cặp dòng chênh lệch giá đưa 152 về giá chuẩn khi cấu hình cho phép). Chuỗi bán: INV nháp vẫn chưa có COGS ở cả hai chế độ; lúc Ghi sổ mới sinh cặp giá vốn nhúng Nợ 632/Có 152 tính theo lượng hoá đơn — liên kết đơn có phiếu giao đã định giá thì theo tỷ lệ lượng hoá đơn trên đã giao, thiếu thì hệ thống suy đơn giá vốn theo phương pháp giá của sản phẩm (chuẩn: giá chuẩn → bình quân → giá trị nhập gần nhất; bình quân: bình quân → gần nhất → chuẩn; FIFO: gần nhất → chuẩn → bình quân). Nhờ vậy giữa kỳ 152 của nhánh real_time đã sát tồn thật (trừ lệch giá mua so với giá chuẩn sẽ được cặp chênh lệch xử lý lúc ghi sổ BILL). Chứng từ hoàn trả (refund) sinh định giá đảo chiều lúc ghi sổ (đảo cặp COGS/chênh lệch), đưa hoá đơn về nháp xoá mọi dòng COGS/chênh lệch.'
      } as DocWorkflowStep,
      {
        title: '4. Tạo hoá đơn từ đơn khác sửa tay hoá đơn nháp — hai đường, hai giới hạn',
        detail:
          'Nút Tạo hoá đơn trên đơn bán/mua đã xác nhận (F-18/F-17) chỉ lập cho phần ĐÃ giao/ĐÃ nhận thực tế và chưa lập hoá đơn — đây là đường tạo chuẩn. Ngược lại, sửa/thêm dòng trên hoá đơn NHÁP ở tab “Chi tiết hoá đơn” (F-04) là đường sửa tay: có thể vượt số đã giao/đã nhận, hệ thống không chặn mà hiện dòng chữ cam ngay dưới tiêu đề khi luỹ kế đã lập hoá đơn vượt đã giao (INV) hoặc đã nhận (BILL)/số đặt (dịch vụ, đặt cọc, dòng tay không liên kết thì không cảnh báo) và tô cam ô “Đã lập hoá đơn” ở chi tiết đơn. Cảnh báo này là ERP tự thêm ngoài hệ thống tham chiếu (tham chiếu chỉ hiện số): không có cảnh báo không đồng nghĩa hoá đơn đúng (ví dụ lập hoá đơn theo đơn đặt trước khi giao là hợp lệ), và có cảnh báo cũng không chặn Ghi sổ. Xử lý vận hành chuẩn: phần vượt thì đi giao/nhập thêm qua phiếu kho (thiếu tồn đi phiếu chờ/backorder) — không để hoá đơn tự cộng/trừ tồn.'
      } as DocWorkflowStep,
      {
        title: '5. Chốt kỳ (closing) làm gì — đưa phần periodic về đúng tồn thật',
        detail:
          'Tại ngày chốt, hệ thống so giá trị tồn kho vận hành (tồn thật tại ngày × giá vốn theo phương pháp của từng sản phẩm) với số dư ĐÃ GHI SỔ trên tài khoản định giá (152) theo từng tài khoản, rồi sinh bút toán chốt STJ hai dòng cho tài khoản có chênh: tồn thật lớn hơn sổ thì Nợ 152/Có 632 đúng phần chênh (ngược dấu khi nhỏ hơn). Ví dụ minh họa: cuối kỳ tồn thật 100.000.000 gồm A periodic 70.000.000 (chưa vào sổ) và B real_time 30.000.000 (đã vào 152), sổ 152 đang là 30.000.000 → chênh 70.000.000 → bút toán chốt Nợ 152 70.000.000/Có 632 70.000.000. Nhờ bước này, sau chốt cả hai nhánh periodic và real_time cùng cho số dư 152 bằng tồn thật trên Bảng cân đối (F-11)/Cân đối thử (F-12). Closing chặn chốt tại ngày TRƯỚC một bút toán chốt đã ghi sổ sau ngày đó (tránh chèn ngược kỳ), và chạy lại cùng ngày cho chênh bằng 0 nên không sinh bút toán trùng. Đây là đối chiếu cuối kỳ, không phải khoá dữ liệu hay xoá chứng từ.'
      } as DocWorkflowStep,
      {
        title: '6. Cách chạy closing trên ERP và cách kiểm tra lại',
        detail:
          'Trên giao diện hiện CHƯA có nút chốt kỳ: quản trị/kế toán trưởng gọi đường chốt kỳ phía máy chủ (POST /acc/inventory-valuation/closing) — chạy thử dryRun trước để xem chênh từng tài khoản (giá trị kho vận hành, số dư sổ, phần chênh), rồi chạy thật. Bút toán chốt sinh ra ở trạng thái đã ghi sổ, đánh dấu là bút toán chốt tồn kho, xem và kiểm tra dòng trong danh sách Bút toán (F-04, số STJ/…) như chứng từ thường; khác hệ thống tham chiếu ở chỗ ERP không có bước nháp-rồi-ghi-sổ riêng cho bút toán chốt. Kiểm tra sau chốt: số dư 152 ở Cân đối thử (F-12) bằng tổng tồn thật × giá vốn; Bảng cân đối (F-11) và Kết quả kinh doanh B02 (F-14) đọc số sau chốt. Giới hạn còn lại so với tham chiếu đã ghi nhận: hệ thống chưa mô hình hoá bút toán phân loại lại theo vị trí kho tự khai tài khoản định giá riêng, và khi resolve tài khoản giá trị chưa đi lên danh mục cha — dữ liệu hiện tại không khai báo hai trường hợp này nên chưa phát sinh số; tài khoản biến động thiếu khai báo thì chốt kỳ rơi xuống tài khoản chi phí mặc định của công ty thay vì bỏ qua.'
      } as DocWorkflowStep
    ],
    diagram: [
      { title: 'Phiếu nhập/giao đã xác nhận', caption: 'Tồn kho thật đổi · Đã nhận/Đã giao tăng', branch: 'Chưa sinh bút toán định giá' },
      { title: 'Hoá đơn nháp', caption: 'periodic: chi phí 632 · real_time: Nợ 152', branch: 'INV nháp chưa có COGS ở cả hai chế độ' },
      { title: 'Ghi sổ hoá đơn', caption: 'periodic: không 152/COGS · real_time: sinh COGS/chênh lệch', branch: 'Sửa nháp vượt đã giao: cảnh báo cam, không chặn' },
      { title: 'Giữa kỳ', caption: 'periodic: 152 chưa đủ tồn thật · real_time: 152 sát tồn thật' },
      { title: 'Closing dryRun', caption: 'So tồn thật × giá vốn với số dư 152 theo tài khoản' },
      { title: 'Bút toán chốt STJ', caption: 'Nợ 152/Có 632 đúng phần chênh, đã ghi sổ', branch: 'Chạy lại cùng ngày: chênh 0, không sinh trùng' },
      { title: 'Báo cáo cuối kỳ', caption: '152 bằng tồn thật ở F-11/F-12 sau chốt' }
    ],
    diagramNote: 'Đọc 152 giữa kỳ phải đọc kèm chế độ định giá của danh mục: periodic thiếu là bình thường trước closing, real_time thiếu mới là dấu hiệu cần tra. Tồn thật chỉ đổi qua phiếu kho — hoá đơn chỉ đổi tiền và (real_time) giá trị lúc ghi sổ.'
  }
]

export const SETUP_STEPS: DocStep[] = [
  { title: 'Bước 1 — Hệ thống tài khoản & tiền tệ', detail: 'Kiểm tra danh mục Hệ thống tài khoản (F-05) đã có đủ tài khoản dùng cho doanh nghiệp và Hệ thống tiền tệ (F-06) đã có VND/USD trước khi phát sinh chứng từ.' },
  { title: 'Bước 2 — Sổ nhật ký & thuế', detail: 'Tạo đủ các sổ: bán hàng, mua hàng, tiền mặt, ngân hàng, tổng hợp (F-07) với đúng loại và tài khoản mặc định — trong đó có sổ nhật ký lương sẽ gắn vào Cấu trúc lương ở Bước 6; khai báo các mức thuế bán/mua (F-08) sẽ dùng trên đơn hàng.' },
  { title: 'Bước 3 — Danh mục & sản phẩm', detail: 'Dựng cây Danh mục sản phẩm kèm cấu hình kế toán mặc định (F-09), rồi khai báo từng Sản phẩm (F-10) với giá bán, giá vốn, thuế bán/mua và cờ theo dõi tồn kho/lô-serial.' },
  { title: 'Bước 4 — Cơ cấu tổ chức & hồ sơ nhân viên', detail: 'Dựng cây Phòng ban (F-35), các Loại nhân viên (F-33) và Vị trí công việc (F-34, gắn phòng ban cùng công ty) trước; sau đó khai báo hồ sơ Nhân viên (F-01) và gắn đủ ba ô này ở tab Công việc. Riêng danh mục đối tác (khách hàng/nhà cung cấp) hiện chưa có màn hình riêng trên giao diện — dữ liệu này do quản trị hệ thống khai báo; nếu không chọn được đối tác trên đơn hàng, hãy liên hệ quản trị thay vì tìm nút tạo mới ở nơi khác.' },
  { title: 'Bước 5 — Khung thời gian làm việc & nghỉ', detail: 'Dựng Lịch làm việc (F-28) cho từng nhóm nhân viên — mỗi dòng gắn một Loại thời gian — rồi gắn lịch vào hồ sơ của từng người ở tab Chấm công & Nghỉ phép (F-01). Tiếp đó khai báo các Loại thời gian (F-27): loại làm việc/tăng ca cho chấm công, các loại nghỉ (bật “Chọn được khi tạo đơn nghỉ” và khai kiểu duyệt/yêu cầu phân bổ ở tab Ngày nghỉ). Với loại nghỉ yêu cầu phân bổ, cấp quỹ đầu tiên ở Phân bổ ngày nghỉ (F-26) và duyệt tới Đã duyệt.' },
  { title: 'Bước 6 — Bộ máy tính lương', detail: 'Dựng theo thứ tự phụ thuộc (xem Luồng F): Nhóm quy tắc lương (F-32) → Cấu trúc lương (F-29, gắn sổ nhật ký lương ở Bước 2) → Quy tắc lương (F-30) gắn vào cấu trúc ở tab Quy tắc lương. Cuối cùng quay lại hồ sơ nhân viên gắn cấu trúc vào tab Lương & Hợp đồng — từ đây Chấm công (F-02), đơn nghỉ (F-24/F-25) và Phiếu lương (F-03) có đủ dữ liệu nền để chạy một kỳ hoàn chỉnh.' }
]

export const GLOSSARY: { term: string; meaning: string }[] = [
  { term: 'RFQ', meaning: 'Request for Quotation — yêu cầu báo giá nháp phía mua, trước khi xác nhận thành đơn mua (F-17).' },
  { term: 'Đơn mua hàng / Đơn bán hàng', meaning: 'Chứng từ đã xác nhận, làm căn cứ sinh phiếu kho (nhập/giao) và hoá đơn (BILL/INV).' },
  { term: 'BILL / INV', meaning: 'Hoá đơn mua hàng (vendor bill, in_invoice) và hoá đơn bán hàng (customer invoice, out_invoice). Về bản chất đều là chứng từ kế toán mở ở trang Bút toán (F-04).' },
  { term: 'Backorder', meaning: 'Phiếu kho chờ được tạo tự động khi xác nhận phiếu với số lượng thực hiện một phần — chứa phần còn lại chưa nhập/giao.' },
  { term: 'Đối soát (reconcile)', meaning: 'Thao tác gắn hai dòng công nợ đối ứng (một Nợ, một Có) để trừ nợ qua lại. Chỉ sinh từ hành động chủ động (đăng ký thanh toán, đối soát tay, sao kê) — hệ thống không tự đối soát.' },
  { term: 'Còn nợ (residual)', meaning: 'Phần chưa đối soát của một dòng công nợ/hoá đơn tại thời điểm đọc: tổng hoá đơn trừ đi các khoản đã đối soát thật.' },
  { term: 'Lưu trữ', meaning: 'Ngừng dùng một bản ghi bằng thùng rác ở trang danh mục mà không xoá hẳn: bản ghi ẩn khỏi mặc định và khỏi các ô chọn chứng từ mới, bật xem đã lưu trữ là thấy lại, lịch sử chứng từ cũ vẫn nguyên vẹn. Ở danh sách, trạng thái lưu trữ hiện là “false” còn đang dùng là “true”.' },
  { term: 'Wordmark trạng thái', meaning: 'Thanh/khối hiển thị trạng thái kiểu Odoo: ở chi tiết là thanh nhiều đoạn cho thấy vị trí vòng đời hiện tại; ở danh sách là một khối chữ nhật nhỏ ôm sát nhãn trạng thái của dòng.' },
  { term: 'Ghi sổ (post) / Đưa về nháp (draft)', meaning: 'Ghi sổ là khoá chứng từ thành sổ chính thức và cấp số. Đưa về nháp mở lại để sửa, nhưng xử lý đối soát khác nhau theo loại chứng từ: với hoá đơn INV/BILL và phiếu lương, đối soát với chứng từ thanh toán liên quan bị gỡ trước khi về nháp (chứng từ thanh toán giữ nguyên, còn liên kết để Đối soát lại sau khi ghi sổ/xác nhận lại); với bút toán tay/bút toán thanh toán ở trang Bút toán, đối soát cũ vẫn giữ cho tới khi sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát. Ghi sổ/xác nhận lại không bao giờ tự gắn lại đối soát — xem Luồng H.' },
  { term: 'Tính lại phiếu lương (Compute)', meaning: 'Nút máy tính ở chi tiết phiếu lương NHÁP (F-03): hệ thống sinh lại ngày công, dòng lương và bút toán lương nháp theo chấm công/hồ sơ hiện tại. Chỉ áp dụng khi phiếu Nháp và bút toán lương chưa ghi sổ/chưa đối soát ra ngoài; phiếu Đã duyệt/Đã trả phải Đưa về nháp trước. Tính lại không tự xác nhận phiếu — sau đó vẫn phải Xác nhận (về Đã duyệt), rồi gắn tiền bằng Đối soát/Thanh toán mới về Đã trả. Xem Luồng H.' },
  { term: 'Đã duyệt (validated) ≠ Đã trả (paid)', meaning: 'Trên phiếu lương là hai lớp khác nhau: Đã duyệt là vòng đời chứng từ (đủ điều kiện trả, bút toán lương đã ghi sổ); Đã trả là lớp thanh toán khi dòng phải trả 334* đã được đối soát đóng trọn bằng chứng từ thanh toán lương. Phiếu trả một phần vẫn là Đã duyệt ở wordmark, cột Thanh toán hiện “Trả một phần”. Xác nhận phiếu không tự nhảy Đã trả dù còn sót đối soát cũ — xem Luồng H.' },
  { term: 'Trạng thái thanh toán suy từ đối soát', meaning: 'Cách ERP xác định Chưa thanh toán/Thanh toán một phần/Đã thanh toán: suy tại thời điểm đọc từ các đối soát thật còn sống trên dòng phải thu/phải trả (hoá đơn) hoặc 334* (phiếu lương), không tin một cờ “đã trả” đặt tay độc lập. Hệ quả: có tiền mà chưa đối soát vẫn là chưa thanh toán; gỡ đối soát thì tụt về chưa/một phần ngay; ghi sổ/xác nhận lại không tự gắn tiền. Khác hệ thống tham chiếu là trạng thái thanh toán là trường riêng có thể lệch với bút toán — ở ERP ba nơi (dải băng hoá đơn, cột Thanh toán của phiếu, bảng Thanh toán liên quan) luôn khớp chứng từ kế toán.' },
  { term: 'Đã gỡ đối soát', meaning: 'Trạng thái của chứng từ thanh toán đã ghi sổ nhưng các đối soát với hoá đơn/phiếu của nó đã bị gỡ (thường sau khi hoá đơn/phiếu đưa về nháp, hoặc khi sửa số liệu nhạy cảm trên bút toán thanh toán). Chứng từ vẫn tồn tại và còn liên kết với chứng từ nợ để Đối soát lại (F-16); ở Chứng từ thanh toán (F-21) hiện nhãn “Đã gỡ đối soát” kèm nút Xoá khi không còn đối soát sống. Đừng nhầm với Đã huỷ: tiền vẫn trong sổ, chỉ là chưa gắn vào nợ nào.' },
  { term: 'Định giá tồn kho periodic / real_time', meaning: 'Hai chế độ ghi giá trị tồn kho vào tài khoản 152 đặt theo Danh mục sản phẩm (F-09): periodic (định kỳ cuối kỳ) — nhập/bán không sinh dòng 152/COGS giữa kỳ, hoá đơn mua ghi chi phí 632, 152 chỉ về đúng tồn thật sau closing; real_time (theo thời gian thực) — hoá đơn mua ghi Nợ 152 ngay, hoá đơn bán sinh COGS Nợ 632/Có 152 lúc Ghi sổ. Tồn kho SỐ LƯỢNG ở cả hai chế độ chỉ đổi qua phiếu nhập/giao đã xác nhận, không qua hoá đơn. Xem Luồng I.' },
  { term: 'COGS (giá vốn hàng bán)', meaning: 'Cặp dòng giá vốn trên hoá đơn bán real_time lúc ghi sổ: Nợ 632/Có 152 với lượng theo hoá đơn. Ở nháp chưa có COGS; nhánh periodic không có COGS trên hoá đơn mà giá vốn hội tụ qua closing cuối kỳ. Đưa hoá đơn về nháp xoá COGS; chứng từ hoàn trả đảo chiều COGS lúc ghi sổ.' },
  { term: 'Closing tồn kho / Bút toán chốt STJ', meaning: 'Bước cuối kỳ so giá trị tồn thật (tồn × giá vốn) với số dư đã ghi sổ trên 152 theo từng tài khoản và sinh bút toán chốt STJ hai dòng đúng phần chênh (thường Nợ 152/Có 632), đã ghi sổ và kiểm tra được ở Bút toán (F-04). Trên ERP hiện chưa có nút trên giao diện — quản trị chạy đường chốt kỳ phía máy chủ (dryRun xem trước) theo Luồng I; chạy lại cùng ngày chênh bằng 0 nên không sinh bút toán trùng. Closing là đối chiếu cuối kỳ, không phải khoá dữ liệu.' },
  { term: 'Cảnh báo lượng hoá đơn', meaning: 'Dòng chữ cam dưới tiêu đề chi tiết INV/BILL (ERP tự thêm, hệ thống tham chiếu không có) báo khi luỹ kế đã lập hoá đơn vượt đã giao (bán) hoặc đã nhận/số đặt (mua). Thuần hiển thị: không chặn Lưu/Ghi sổ, không đổi tồn kho. Thường xuất hiện khi tự sửa/thêm dòng trên hoá đơn nháp vượt tiến độ giao/nhận — nút Tạo hoá đơn từ đơn chỉ lập phần đã giao/đã nhận nên không tự cảnh báo. Xử lý bằng giao/nhập thêm qua phiếu kho tương ứng.' },
  { term: 'STT', meaning: 'Số thứ tự hiển thị của dòng trong bảng (đếm theo trang), không phải mã định danh của bản ghi.' },
  { term: 'Khoá ngày (lock-date)', meaning: 'Rào chặn phía hệ thống không cho ghi sổ vào ngày đã khoá — lỗi sẽ được hiện nguyên văn ở dòng đỏ dưới header khi vi phạm.' },
  { term: 'Ánh xạ thuế theo đối tác', meaning: 'Khi lưu đơn/hoá đơn, thuế (và tài khoản) trên dòng có thể tự đổi sang mức tương đương theo cấu hình của khách hàng/nhà cung cấp đó. Thấy thuế “bị đổi” sau khi lưu là đúng quy tắc này, không phải lỗi — kiểm tra lại cấu hình đối tác nếu mức thuế sau đổi là không mong muốn.' },
  { term: 'Xuống chứng từ gốc', meaning: 'Bấm vào dòng lá của báo cáo (dòng có mã toàn chữ số, trừ mã 0) để mở danh sách bút toán cấu thành số liệu của dòng đó, dùng để tự kiểm chứng tận chứng từ.' },
  { term: 'Chứng từ hoàn trả (refund)', meaning: 'Chứng từ đảo ngược một hoá đơn đã ghi sổ (bán: out_refund, mua: in_refund) dùng khi phải hoàn tiền/hàng sau khi hoá đơn đã chốt. Phiếu trả hàng ở kho chỉ giải quyết hàng; hoàn trả hoá đơn là việc riêng — hiện chưa có màn hình/nút hoàn trả trên giao diện, cần xử lý qua quản trị/kế toán theo quy trình của doanh nghiệp. Hoá đơn đóng kín bằng hoàn trả hiện trạng thái “Đã đảo chiều”, phân biệt với “Đã thanh toán” bằng tiền.' },
  { term: 'Tồn kho dự kiến', meaning: 'Số còn lại gồm cả hàng sắp nhập trừ hàng sắp xuất theo các phiếu kho chưa xác nhận — khác “hiện có” là hàng thật đã ghi sổ kho. Xem ở tab Tồn kho của Sản phẩm (F-10).' },
  { term: 'Hồ sơ lương của nhân viên', meaning: 'Nhóm thông tin lương trên hồ sơ nhân viên (mức lương, loại lương, ngày hiệu lực, cấu trúc lương, ngân hàng trả) — điều kiện để lập phiếu lương. “Hợp đồng” trên giao diện là các trường này, không có màn hình hợp đồng riêng.' },
  { term: 'Lot / Serial', meaning: 'Mã lô và số sê-ri của hàng hoá theo dõi riêng theo từng đơn vị: nhập khi xác nhận phiếu kho với sản phẩm bật theo dõi lot/serial; hàng theo lô nhập một mã lô cho dòng, hàng theo số sê-ri nhập các số trong đúng một ô của dòng, cách nhau bởi dấu phẩy hoặc khoảng trắng (mỗi số ứng với một sản phẩm).' },
  { term: 'GRNI', meaning: 'Hàng đã nhập kho nhưng chưa có hoá đơn mua (goods received not invoiced) — cuối kỳ trích trước chi phí/tồn kho tương ứng để số liệu khớp. Hiện chưa có màn hình trên giao diện.' },
  { term: 'Landed cost', meaning: 'Chi phí mua hàng nhập thêm (vận chuyển, bảo hiểm…) được phân bổ vào giá trị hàng nhập. Hiện chưa có màn hình trên giao diện.' },
  { term: 'Đặt cọc (down payment)', meaning: 'Khoản tạm ứng cho nhà cung cấp hoặc nhận trước từ khách hàng, sau đó khấu trừ vào hoá đơn cuối. Hiện chưa có màn hình trên giao diện.' },
  { term: 'Cấu trúc lương', meaning: 'Bộ công thức tính lương áp dụng cho một nhóm nhân viên (F-29): một tập quy tắc lương có thứ tự, kèm loại cấu trúc, sổ nhật ký lương để hạch toán và phạm vi áp dụng theo quốc gia/loại nhân viên. Lập phiếu lương là chạy bộ công thức này trên dữ liệu của kỳ.' },
  { term: 'Quy tắc lương', meaning: 'Một dòng thu nhập/khấu trừ trên phiếu lương với điều kiện và cách tính riêng (F-30): ví dụ BASIC, phụ cấp, BHXH, thuế TNCN. Quy tắc chỉ sinh tiền khi thuộc cấu trúc lương của nhân viên đang lập phiếu.' },
  { term: 'Nhóm quy tắc lương', meaning: 'Nhóm gom các quy tắc để cộng dồn thành tổng nhóm trên phiếu (F-32): tổng nhóm con cộng tiếp lên nhóm cha — cơ chế tạo các dòng tổng GROSS/NET. Nhóm Premium Pay là nhóm phụ cấp hợp pháp với mức premium theo giờ/ngày/phần trăm giờ.' },
  { term: 'Loại cấu trúc lương', meaning: 'Khuôn mẫu mặc định cho một nhóm cấu trúc lương: loại lương cố định/theo giờ, quốc gia, giờ làm việc mặc định, cấu trúc mẫu và loại thời gian mặc định cho chấm công. Lưu ý: danh mục này không còn trang quản lý riêng trên giao diện (đã bỏ khỏi FE) — dữ liệu loại chỉ còn được chọn ở ô Loại cấu trúc của trang Cấu trúc lương (F-29) và hồ sơ nhân viên (F-01); thiếu loại cần dùng thì liên hệ quản trị khai báo ở dữ liệu nền.' },
  { term: 'Loại thời gian (loại công)', meaning: 'Danh mục định nghĩa mọi loại công/nghỉ (F-27): làm việc thường, tăng ca, nghỉ phép… Mỗi loại khai tính là giờ làm hay vắng mặt, đơn vị ngày/giờ, kiểu thời lượng, tỷ lệ trả lương trên phiếu và — với loại nghỉ — kiểu duyệt đơn cùng yêu cầu phân bổ.' },
  { term: 'Lịch làm việc', meaning: 'Khung giờ chuẩn của nhân viên (F-28): làm thứ nào, mỗi ngày mấy giờ, cả ngày hay theo ca. Lịch gắn trên hồ sơ là căn cứ tính giờ chuẩn cho chấm công, thời lượng đơn nghỉ và ngày công trên phiếu lương.' },
  { term: 'Phân bổ ngày nghỉ / Số dư nghỉ', meaning: 'Phân bổ (F-26) là đợt cấp hạn mức ngày/giờ nghỉ cho một nhân viên; chỉ phân bổ Đã duyệt mới vào quỹ. Số dư nghỉ là quỹ đã duyệt còn hiệu lực trừ các đơn nghỉ đã duyệt của loại đó — duyệt đơn vượt số dư sẽ bị chặn.' },
  { term: 'Ngày chốt lương (Closing Date)', meaning: 'Ngày chốt kỳ lương của một loại nhân viên (F-33): các ngày 22–31 của tháng lương (31 là ngày cuối tháng) hoặc 1–9 của tháng sau. Cờ Auto Post cạnh đó đánh dấu nhóm thuộc diện hệ thống tự tạo & xác thực phiếu khi đến ngày chốt.' },
  { term: 'Duyệt hai bậc', meaning: 'Kiểu duyệt đơn nghỉ/phân bổ phải qua hai lần xác nhận liên tiếp (Chờ duyệt → Duyệt bước 1 → Đã duyệt) thay vì duyệt thẳng một lần — áp dụng cho các loại thời gian khai kiểu duyệt hai bậc ở F-27.' },
  { term: 'Phân loại ngày công', meaning: 'Cách hệ thống chia một ngày công thành giờ thường và tăng ca theo quy tắc thời gian (hr.time.rule) ngay khi đọc dữ liệu chấm công: ca gắn sẵn loại tăng ca thì toàn bộ là tăng ca; phần vượt giờ chuẩn đã điều chỉnh theo quy tắc khớp đầu tiên cũng là tăng ca. Việc phân loại chạy thử khi đọc (không ghi lại ca) — muốn xem ca thuộc loại nào, rê chuột lên ô ngày ở Chấm công (F-02).' },
  { term: 'Đoạn cửa sổ giờ (ca đêm)', meaning: 'Phần ca nằm trong khung giờ đặc biệt đã cấu hình (ví dụ 22:00–06:00) được hệ thống nhận diện riêng và hiện trong tooltip ô chấm công kèm tên quy tắc — phần này không cộng vào tổng tăng ca của ngày trên lưới.' },
  { term: 'Giờ thiếu', meaning: 'Phần giờ chuẩn của ngày chưa được làm (giờ chuẩn đã điều chỉnh trừ giờ thường đã phân loại). Hệ thống nền vẫn tính con số này nhưng lưới Chấm công (F-02) không hiện theo thiết kế — để đối chiếu, so giờ chuẩn của lịch làm việc với giờ vào/ra trong hộp thoại ngày.' },
  { term: 'Đối tác', meaning: 'Khách hàng và nhà cung cấp xuất hiện ở ô chọn trên đơn hàng, bút toán và chứng từ thanh toán. Danh mục đối tác hiện chưa có trang quản lý riêng trên giao diện — dữ liệu do quản trị hệ thống khai báo ở dữ liệu nền; không chọn được đối tác cần dùng thì liên hệ quản trị thay vì tìm nút tạo mới.' },
  { term: 'Danh mục nền chỉ có dữ liệu chọn', meaning: 'Các danh mục hệ thống đã có dữ liệu nền nhưng chưa có trang quản lý riêng trên giao diện, chỉ hiện trong ô chọn của các form: quốc gia, công ty, đơn vị tính, nhóm thuế, tag thuế trên dòng nợ/có của quy tắc lương, phần đầu vào của quy tắc lương, mẫu phiếu lương, kỹ năng/vị trí mong đợi, loại cấu trúc lương (dữ liệu, không còn trang riêng). Thiếu giá trị cần dùng thì liên hệ quản trị khai báo ở dữ liệu nền.' },
  { term: 'Dải băng thanh toán', meaning: 'Dải băng chéo ở góc dưới-phải chi tiết hoá đơn (F-22/F-23 qua F-04) cho biết trạng thái thanh toán hiện tại bằng màu đặc: xám đậm = chưa thanh toán/đã đảo chiều, cam = thanh toán một phần/đang thanh toán, xanh lá = đã thanh toán. Khác wordmark trạng thái chứng từ ở header (draft/posted…) — dải băng nói về tiền đã thu/chi đối soát với hoá đơn chứ không phải trạng thái ghi sổ.' },
  { term: 'Panel “Lịch sử trên trang”', meaning: 'Khung bên phải các màn hình chức năng ghi lại thao tác của bạn ngay trên trang đó trong phiên trình duyệt hiện tại (mở trang, tìm kiếm, lưu, lưu trữ…). Mỗi trang có lịch sử riêng, không lẫn trang khác; kéo viền dọc chỉnh độ rộng 240–640px, đóng bằng nút X và mở lại bằng nút icon ở góc phải trên cùng hàng tiêu đề — nút luôn đứng đúng một vị trí ở cả danh sách lẫn chi tiết/tạo mới. Bốn trang Báo cáo kế toán (F-11…F-14) không có panel này.' },
  { term: 'Giữ chỗ hàng (reserve)', meaning: 'Lượng hàng được phiếu kho giữ trước cho một đơn (đã sẵn sàng để nhập/giao) trước khi xác nhận phiếu. Huỷ phiếu đang mở sẽ giải phóng phần giữ chỗ này.' },
  { term: 'Input Type ID', meaning: 'Mã số loại khoản nhập liệu trên form tạo phiếu lương lẻ (F-03): mỗi dòng nhập liệu đã kê khai phải có mã này là số nguyên dương, để trống/sai mã sẽ bị chặn khi gửi. Đây là mã kỹ thuật của cấu hình lương — tra mã đúng theo danh mục loại nhập liệu phía quản trị, đừng tự đoán số.' },
  { term: 'Cộng dồn phép (accrual)', meaning: 'Cơ chế tự cộng thêm hạn mức nghỉ theo thời gian theo kế hoạch tích lũy gắn với đợt phân bổ (F-26). Giao diện hiện chỉ cho chọn kế hoạch khi tạo phân bổ; việc chạy cộng dồn nằm ở đường xử lý phía máy chủ (có chế độ mô phỏng dryRun không ghi dữ liệu) — cần chạy thì liên hệ quản trị.' },
  { term: 'Run core / Run extension / Cổng kiểm (gate)', meaning: 'Các thuật ngữ của trang Chạy kiểm thử (F-36): “run core” là lần chạy kiểm thử toàn bộ bằng một nút; “run extension” là chạy từng bước kiểm thử riêng lẻ N(x); “cổng kiểm” là chuỗi kết luận bắt buộc phải xuất hiện trong log để lần chạy được coi là đạt — cổng không xuất hiện thì kết quả là Thất bại kể cả khi tiến trình chạy xong bình thường.' },
  { term: 'Khởi động lại bản nền (restart JVM)', meaning: 'Hệ thống nền (BE) chạy bằng chương trình nền dài hạn: sửa mã phía nền chỉ có hiệu lực sau khi quản trị khởi động lại chương trình đó. Mở một trang mới thấy Alert đỏ gợi ý khởi động lại, hoặc số liệu chưa phản ánh thay đổi vừa sửa ở nền, thường là dấu hiệu này — người dùng cuối không tự xử lý được, hãy báo quản trị.' },
  { term: 'Trang template Admin/User/apps', meaning: 'Các mục Admin, User và các trang mẫu trong menu/route (apps, editor, forms, charts, front-pages…) là trang mẫu sẵn có của bộ khung giao diện, không phải chức năng nghiệp vụ ERP và không nằm trong phạm vi tài liệu này. Nghiệp vụ thật của hệ thống là các nhóm Kế toán, Báo cáo kế toán, Nhân sự, Kho, Mua hàng, Bán hàng và Tài liệu (F-01…F-36).' }
]

export const TROUBLESHOOTING: { question: string; answer: string }[] = [
  {
    question: 'Bấm Lưu nhưng báo lỗi đỏ dưới header — xử lý thế nào?',
    answer:
      'Dòng lỗi đỏ ngay dưới tiêu đề trang ghi lý do cụ thể (thiếu sổ, thiếu ngày, dòng chưa chọn tài khoản, tổng Nợ ≠ Có, vượt số còn nợ…). Hãy sửa đúng điểm được nêu rồi lưu lại. Hệ thống cố ý hiện nguyên lý do bị chặn thay vì ẩn lỗi, nên không có trường hợp “lưu lặng” khó tìm nguyên nhân.'
  },
  {
    question: 'Không thấy nút Ghi sổ / Xoá / Lưu trên form?',
    answer:
      'Nút hành động thay đổi theo trạng thái chứng từ: tạo mới chỉ có nút Lưu; nháp có Ghi sổ/Huỷ; đã ghi sổ chỉ có Đưa về nháp; đã huỷ mới có Xoá (đơn hàng/bút toán). Nếu đang mở chứng từ đã ghi sổ mà không sửa được dòng, đó là khoá bảo vệ — hãy Đưa về nháp trước nếu nghiệp vụ cho phép.'
  },
  {
    question: 'Chứng từ thanh toán đã có tiền nhưng hoá đơn vẫn “chưa thanh toán”?',
    answer:
      'Trạng thái thanh toán chỉ suy từ đối soát thật. Nếu chứng từ thanh toán mới ở nháp hoặc đã ghi sổ nhưng chưa đối soát với hoá đơn, hoá đơn vẫn còn nợ đủ. Hãy dùng Đối soát (F-16) chọn cặp dòng tương ứng, hoặc tạo chứng từ bằng đường “Đăng ký và ghi sổ” để đối soát ngay.'
  },
  {
    question: 'Sửa bút toán thanh toán xong, hoá đơn tự nhiên tụt từ “đã thanh toán” xuống?',
    answer:
      'Đúng thiết kế: sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát sẽ gỡ đối soát trước khi ghi, hoá đơn tính lại theo phần đối soát còn lại. Ghi sổ lại (kể cả trả về giá cũ) không tự đối soát — cần đối soát tay lại ở F-16. Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên.'
  },
  {
    question: 'Danh sách trống sau khi xoá dòng cuối của trang?',
    answer:
      'Đó là cơ chế tự bảo vệ: khi trang hiện tại không còn bản ghi nào sau khi xoá/lưu trữ, hệ thống tự lùi về trang hợp lệ cuối cùng thay vì để bảng trống khó hiểu. Hãy kiểm tra tổng số bản ghi ở thanh phân trang để xác nhận.'
  },
  {
    question: 'Tìm kiếm không ra kết quả dù chắc chắn có dữ liệu?',
    answer:
      'Kiểm tra: (1) công tắc “Hiển thị đã lưu trữ” đang bật/tắt đúng ý — tắt là chỉ hiện bản ghi đang dùng, bật là hiện cả bản ghi đã ngừng dùng; (2) khoảng ngày lọc có bao gồm ngày của chứng từ; (3) từ khoá gõ theo số/tham chiếu/đối tác. Nếu vừa có dữ liệu mới ở nơi khác, bấm Tải lại (icon làm mới) để trang tải lại dữ liệu mới nhất.'
  },
  {
    question: 'Giao hàng báo thiếu tồn kho?',
    answer:
      'Hệ thống chặn xác nhận giao khi số lượng giao vượt tồn kho hiện có ở kho nguồn và hiện thông báo thiếu tồn nguyên văn. Hãy giảm số đã giao xuống bằng tồn hiện có (xem tab Tồn kho của sản phẩm F-10), giao phần còn lại bằng phiếu chờ (backorder) sau khi nhập thêm hàng.'
  },
  {
    question: 'Thiếu dòng hàng/thuế trên chi tiết đơn, hoặc thuế sản phẩm không lưu được?',
    answer:
      'Thường do dữ liệu nền chưa sẵn sàng hoặc trang mở từ trước lúc dữ liệu được cập nhật — hãy tải lại trang (icon làm mới) rồi mở lại chứng từ; vẫn thiếu thì liên hệ quản trị hệ thống kiểm tra dữ liệu, đừng tự nhập bù bằng chứng từ khác. Với thuế sản phẩm, chỉ khi danh sách thuế hiện tại đã tải xong, thuế mới được gửi kèm lúc lưu (để tránh vô tình xoá thuế cũ); hãy chờ vài giây rồi lưu lại.'
  },
  {
    question: 'Mở trang chậm hoặc chuyển trang hiện dữ liệu mờ kèm vạch chạy?',
    answer:
      'Đó là cách chuyển trang mượt của các danh sách: dữ liệu cũ được giữ mờ kèm thanh tiến trình nhỏ trong lúc tải trang mới, trang kề thường được tải sẵn nên chuyển trang gần như tức thì. Nếu quá lâu, bấm Tải lại để tải lại dữ liệu trang hiện tại.'
  },
  {
    question: 'Phiếu lương trống ngày công, thiếu dòng lương hoặc tổng bằng 0?',
    answer:
      'Phiếu lương là kết quả chạy nhiều nguồn dữ liệu nền nên hãy rà soát ngược theo chuỗi: (1) Ngày công = ca đã xác nhận ở Chấm công (F-02) — ca còn nháp chưa vào phiếu; (2) Dòng nghỉ = đơn Đã duyệt ở Ngày nghỉ (F-25)/Tổng quan (F-24) — đơn chờ duyệt chưa có dòng nghỉ; (3) Dòng tiền = quy tắc của Cấu trúc lương gắn trên hồ sơ nhân viên (F-01 → F-29 → F-30) — thiếu quy tắc trong cấu trúc hoặc quy tắc chưa thuộc đúng cấu trúc là thiếu đúng dòng đó; (4) Số dư phân bổ (F-26) chỉ ảnh hưởng bước duyệt đơn nghỉ chứ không trực tiếp sửa phiếu. Sửa ở đúng trang nguồn rồi lập lại phiếu của kỳ chưa chốt thay vì sửa tay trên phiếu (chi tiết phiếu chỉ đọc). Xem Luồng C và Luồng F trong tài liệu này.'
  },
  {
    question: 'Không chọn được Loại nghỉ / Loại phân bổ trong form tạo đơn nghỉ?',
    answer:
      'Ô chọn chỉ hiện các Loại thời gian (F-27) còn “Chọn được khi tạo đơn nghỉ”; với ô Loại phân bổ còn phải bật “Yêu cầu phân bổ”. Mở chi tiết loại đó ở trang Loại thời gian, bật đúng các công tắc ở tab Thông tin chung (tab Ngày nghỉ sẽ hiện để khai kiểu duyệt) rồi lưu — loại sẽ hiện lại ở mọi form nghỉ/phân bổ.'
  },
  {
    question: 'Duyệt đơn nghỉ bị chặn là thiếu số dư, dù nghĩ nhân viên còn phép?',
    answer:
      'Số dư đơn nghỉ chỉ tính từ Phân bổ ngày nghỉ (F-26) ĐÃ DUYỆT, còn hiệu lực phủ ngày nghỉ và thuộc đúng loại — phân bổ còn Chờ duyệt chưa vào quỹ, phân bổ sai loại hoặc hết hạn cũng không tính. Mở trang Phân bổ lọc theo nhân viên/loại đó để xem Đã cấp/Đã dùng/Còn lại và hạn hiệu lực; bổ sung hoặc duyệt phân bổ rồi quay lại duyệt đơn.'
  },
  {
    question: 'Sửa lịch làm việc xong, chấm công/phiếu lương có tự đổi theo không?',
    answer:
      'Lịch làm việc (F-28) gắn trên hồ sơ là nền giờ chuẩn: sửa lịch ảnh hưởng giờ chuẩn và các ngày nghỉ theo lịch từ thời điểm lưu trở đi trên lưới chấm công các tháng sau. Phiếu lương ĐÃ LẬP của các kỳ trước không tự tính lại — muốn sửa một kỳ đã lập thì xử lý riêng theo quy trình lương của doanh nghiệp; các kỳ lập sau sẽ theo lịch mới.'
  },
  {
    question: 'Không tìm thấy nhân viên trên lưới Chấm công/Tổng quan ngày nghỉ?',
    answer:
      'Lưới tháng chỉ gồm nhân viên đang dùng có trong kỳ đang xem. Kiểm tra hồ sơ nhân viên đã ở trạng thái Đang dùng chưa (mở trang Nhân viên F-01, tắt lọc đã lưu trữ nếu cần) và tháng đang chọn trên lưới có chứa dữ liệu của người đó không. Nếu hồ sơ vừa tạo, bấm Tải lại ở lưới để tải lại danh sách nhân viên mới nhất.'
  },
  {
    question: 'Mở một chức năng mới thấy Alert đỏ hoặc lỗi tải dữ liệu, dù trang cũ vẫn mở bình thường?',
    answer:
      'Thường là hệ thống nền (BE) đang chạy bản cũ chưa có chức năng đó — sửa phía nền chỉ có hiệu lực khi quản trị khởi động lại chương trình nền (JVM). Trang sẽ hiện Alert kèm gợi ý tương tự. Người dùng cuối không tự xử lý được: ghi lại tên trang và nội dung lỗi rồi báo quản trị khởi động lại bản mới, sau đó tải lại trang (thường cần tải cứng trang bằng phím tải lại của trình duyệt).'
  },
  {
    question: 'Ghi sổ bị chặn vì ngày đã khoá (lock-date)?',
    answer:
      'Hệ thống có mốc khoá ngày: chứng từ ghi sổ vào ngày đã khoá sẽ bị chặn kèm lý do ngay trên dòng lỗi dưới header. Đây là rào bảo vệ sổ kỳ đã chốt — không sửa bằng cách đổi ngày chứng từ bừa. Nếu chứng từ thuộc kỳ phải điều chỉnh, xử lý theo quy trình khoá/mở kỳ của doanh nghiệp qua quản trị/kế toán trưởng thay vì ghi sổ vòng tránh.'
  },
  {
    question: 'Lưu một ca tăng ca riêng xong, dòng tăng ca biến mất khỏi ô ngày?',
    answer:
      'Bản nền cũ từng tính lại giờ tăng ca thành 0 khi lưu ca tăng ca riêng. Bản nền hiện tại đã sửa lỗi này: khi lưu, loại công/trạng thái/tăng ca đã duyệt được gửi kèm giữ nguyên. Nếu vẫn gặp, hệ thống nền đang chạy trước bản sửa — báo quản trị khởi động lại bản mới rồi mở lại hộp thoại ngày kiểm tra ca đó (đừng tự nhập bù một ca tăng ca mới kẻo trùng).'
  },
  {
    question: 'Giờ tăng ca đã xác nhận rồi mà không thấy thành “đơn nghỉ” trên Tổng quan ngày nghỉ?',
    answer:
      'Đúng thiết kế: hai trang nghỉ chỉ hiện đơn nghỉ thật. Dòng tăng ca do chấm công ghi nhận vào cùng kho dữ liệu đơn để tính lương được hiện đúng chỗ ở trang Chấm công (F-02) và đã được tách khỏi lưới Tổng quan ngày nghỉ (F-24) và danh sách Ngày nghỉ (F-25). Muốn xem tăng ca hãy mở ô ngày ở F-02 (có tooltip theo từng loại công); muốn xem đơn nghỉ hãy tìm ở F-24/F-25.'
  },
  {
    question: 'Bấm liên kết trang “Loại cấu trúc lương” cũ thì ra trang không tìm thấy (404)?',
    answer:
      'Trang quản lý Loại cấu trúc lương đã được bỏ khỏi giao diện theo chủ ý (dữ liệu loại vẫn còn và vẫn dùng được): ô “Loại cấu trúc” trên trang Cấu trúc lương (F-29) và hồ sơ nhân viên (F-01) vẫn chọn từ danh mục loại đó như bình thường. URL cũ không có trang nữa là đúng — nếu cần thêm/sửa một loại cấu trúc, liên hệ quản trị khai báo ở dữ liệu nền thay vì tìm trang quản lý.'
  },
  {
    question: 'Không chọn được đối tác, quốc gia, công ty, đơn vị tính… cần dùng trên form?',
    answer:
      'Các danh mục này hiện chưa có trang quản lý riêng trên giao diện — ô chọn chỉ nhận dữ liệu nền do quản trị khai báo (đối tác khách hàng/nhà cung cấp, quốc gia, công ty, đơn vị tính, nhóm thuế, tag thuế, phần đầu vào lương, mẫu phiếu, kỹ năng…). Thiếu giá trị cần dùng thì liên hệ quản trị bổ sung dữ liệu nền; đừng tạo bản ghi thay thế ở danh mục khác (ví dụ tự tạo sản phẩm/tài khoản mới để vòng qua ô chọn) vì sẽ làm lệch số liệu liên kết.'
  },
  {
    question: 'Tạo phiếu lương bị chặn ở dòng nhập liệu?',
    answer:
      'Mỗi dòng nhập liệu đã kê khai (kể cả mới nhập tên khoản) đều bắt buộc số tiền hợp lệ và ô “Input Type ID” là số nguyên dương — để trống hoặc nhập chữ/số thập phân sẽ bị chặn ngay trên form kèm lỗi tiếng Việt, không gửi lên máy chủ. Tra mã loại nhập liệu đúng theo cấu hình lương của doanh nghiệp (quản trị) rồi nhập lại; dòng chưa dùng tới thì xoá dòng đó thay vì để trống mã.'
  },
  {
    question: 'Ô “Người duyệt lần đầu/hai” trên đơn nghỉ/phân bổ luôn trống?',
    answer:
      'Đúng hiện trạng: hệ thống chưa gắn người dùng đăng nhập làm người duyệt trên các chứng từ này nên hai ô người duyệt thường hiện trống/dấu gạch — việc duyệt vẫn có hiệu lực bình thường theo trạng thái. Đừng coi trống là chưa duyệt: đọc trạng thái wordmark (Đã duyệt/Duyệt bước 1) và số dư đã thay đổi để kết luận.'
  },
  {
    question: 'Duyệt đơn nghỉ vượt số dư được ở loại cho phép âm, nhưng tạo phân bổ âm thì không được — có mâu thuẫn không?',
    answer:
      'Không: “Cho phép âm” trên Loại thời gian (F-27) nghĩa là khi duyệt đơn, số dư được âm tới ngưỡng Âm tối đa đã khai (vẫn phải có phân bổ đã duyệt tồn tại cho loại đó). Còn việc tạo một đợt phân bổ với số lượng âm trên trang Phân bổ (F-26) hiện chưa hỗ trợ trên giao diện — hai việc khác nhau, một việc ở bước duyệt đơn, một việc ở bước cấp quỹ.'
  },
  {
    question: 'Đến ngày chốt lương của loại nhân viên mà chưa thấy phiếu tự sinh (Auto Post)?',
    answer:
      'Cờ Auto Post trên Loại nhân viên (F-33) chỉ đánh dấu nhóm thuộc diện tự tạo & xác thực phiếu khi đến ngày chốt — phiếu vẫn cần đủ dữ liệu nền của kỳ (hồ sơ gắn cấu trúc, chấm công đã xác nhận, đơn nghỉ đã duyệt). Chưa thấy phiếu thì rà soát ngược theo Luồng C/F của tài liệu này trước khi kết luận lỗi: thiếu cấu trúc/quy tắc là thiếu dòng tiền, thiếu ca đã xác nhận là thiếu ngày công. Nếu đủ cả chuỗi mà vẫn không có phiếu, báo quản trị kiểm tra đường chạy tự động phía máy chủ.'
  },
  {
    question: 'Đưa phiếu lương về nháp rồi Xác nhận lại mà phiếu vẫn hiện “Đã duyệt”, chưa về “Đã trả” — có phải lỗi?',
    answer:
      'Không — đó là thiết kế minh bạch của ERP (xem Luồng H). Đưa về nháp đã gỡ đối soát với chứng từ thanh toán lương (chứng từ giữ nguyên ở Chứng từ thanh toán F-21, hiện “Đã gỡ đối soát”), nên Xác nhận chỉ đưa phiếu về Đã duyệt và không tự suy Đã trả từ khoản tiền cũ. Muốn về Đã trả: bấm Đối soát ở chi tiết phiếu để gắn lại thanh toán cũ đủ điều kiện (nút chỉ hiện khi có ứng viên), hoặc bấm Thanh toán để tạo chứng từ trả mới ở F-21. Đóng trọn phần phải trả mới chuyển Đã trả kèm ngày trả; trả một phần thì phiếu vẫn Đã duyệt, cột Thanh toán hiện “Trả một phần” kèm đã trả/còn phải trả.'
  },
  {
    question: 'Hoá đơn/hoá đơn mua đã thanh toán sửa xong ghi sổ lại mà vẫn “Chưa thanh toán”?',
    answer:
      'Cũng là thiết kế ở Luồng H: đưa INV/BILL về nháp gỡ đối soát với chứng từ thanh toán liên quan trước, nên sau Ghi sổ lại hoá đơn ở Đã ghi sổ chứ chưa Đã thanh toán (dải băng xám/cam, Còn phải thu/phải trả còn nguyên) dù khoản thu/chi cũ vẫn nằm ở F-21. Gắn lại bằng nút Đối soát (thanh toán cũ đủ điều kiện, mở F-16 đã lọc sẵn cặp dòng) hoặc nút Thanh toán (tạo chứng từ mới). Nếu muốn bỏ khoản cũ: xoá chứng từ đã gỡ đối soát ở F-21 rồi tạo khoản mới — đừng tạo khoản mới song song trong khi khoản cũ còn dùng được vì sẽ tồn đọng dòng công nợ chưa đối soát.'
  },
  {
    question: 'Chứng từ thanh toán cũ hiện “Đã gỡ đối soát” — dùng lại hay xoá?',
    answer:
      'Tuỳ ý định nghiệp vụ, cả hai đều được hỗ trợ rõ ràng: (1) Dùng lại — giữ chứng từ đã ghi sổ đó và gắn lại bằng Đối soát (F-16) với hoá đơn/phiếu đã ghi sổ/xác nhận lại, thường là rẻ nhất vì số tiền/ngày/sổ đã đúng từ đầu; nút Đối soát ở chi tiết hoá đơn/phiếu chỉ hiện khi có khoản cũ đủ điều kiện làm ứng viên. (2) Xoá bỏ — ở F-21 chứng từ không còn đối soát sống sẽ có nút Xoá (xoá kèm bút toán thanh toán của nó), sau đó tạo chứng từ mới bằng Thanh toán. Chứng từ còn đang đối soát thật thì không có nút Xoá — phải gỡ đối soát trước qua Bút toán (F-04).'
  },
  {
    question: 'Hoá đơn hiện dòng cam “đã lập hoá đơn vượt đã giao/đã nhận” — có ghi sổ được không, có sai không?',
    answer:
      'Ghi sổ vẫn được: dòng cam là cảnh báo lượng ERP tự thêm (ngoài hệ thống tham chiếu), thuần hiển thị, không chặn Lưu/Ghi sổ và không đổi tồn kho. Xuất hiện khi tự sửa/thêm dòng trên hoá đơn nháp vượt số đã giao (bán) hoặc đã nhận/số đặt (mua) — nút Tạo hoá đơn từ đơn không tự gây cảnh báo này vì chỉ lập phần đã giao/đã nhận. Không có cảnh báo cũng không đồng nghĩa hoá đơn đúng trong mọi trường hợp (ví dụ lập hoá đơn theo đơn đặt trước khi giao). Xử lý chuẩn: giao/nhập thêm phần vượt qua phiếu kho tương ứng (thiếu tồn đi phiếu chờ/backorder); với các ca hợp lệ như đặt cọc/dịch vụ thì ghi nhận giải thích khi đối chiếu công nợ. Xem Luồng I mục 4.'
  },
  {
    question: 'Giữa kỳ số dư 152 thấp hơn giá trị tồn thật — sổ kho có sai không? Khi nào phải chốt kỳ (closing)?',
    answer:
      'Tuỳ chế độ định giá của danh mục sản phẩm (F-09): nhánh periodic (Định kỳ cuối kỳ) cố ý không ghi 152/COGS giữa kỳ (BILL ghi 632, INV không COGS) nên 152 thấp hơn tồn thật là bình thường và chỉ khớp sau closing cuối kỳ; nhánh real_time phải đã thấy Nợ 152 trên BILL và COGS trên INV đã ghi sổ — thiếu ở nhánh này mới là dấu hiệu cần tra (kiểm tra hoá đơn đã ghi sổ chưa, sản phẩm có lưu kho không, tài khoản 152 đúng theo danh mục chưa). Closing do quản trị chạy qua đường máy chủ (chưa có nút trên giao diện): chạy dryRun xem chênh từng tài khoản rồi chạy thật, bút toán chốt STJ kiểm tra được ở Bút toán (F-04), sau đó 152 ở Cân đối thử (F-12) bằng tồn thật × giá vốn. Chi tiết ở Luồng I.'
  },
  {
    question: 'Sửa chấm công/đơn nghỉ xong mà phiếu lương đã lập không tự đổi số?',
    answer:
      'Đúng thiết kế: phiếu lương là ảnh chụp đã tính của kỳ, sửa dữ liệu nguồn không tự sửa phiếu đã lập. Cách sửa chuẩn theo kỳ/hạng mục (xem Luồng H bước 3): phiếu còn Nháp — sửa nguồn (F-02/F-24/F-25/F-01/F-30) rồi bấm Tính lại (icon máy tính ở chi tiết F-03); phiếu Đã duyệt/Đã trả — Đưa về nháp trước (gỡ đối soát thanh toán lương), sửa nguồn, Tính lại, Xác nhận về Đã duyệt, rồi Đối soát lại khoản cũ hoặc Thanh toán mới để về Đã trả. Sửa tay từng dòng tiền trên chi tiết phiếu không có đường nào.'
  },
  {
    question: 'Mở các mục Admin/User/apps trong menu thấy giao diện mẫu không có dữ liệu ERP?',
    answer:
      'Đó là các trang mẫu sẵn có của bộ khung giao diện (template), không phải chức năng nghiệp vụ ERP của hệ thống này và không nằm trong tài liệu hướng dẫn này. Nghiệp vụ thật chỉ gồm các nhóm Kế toán, Báo cáo kế toán, Nhân sự, Kho, Mua hàng, Bán hàng và Tài liệu — hãy làm việc trong các nhóm đó; gặp dữ liệu lạ ở trang mẫu thì bỏ qua, đừng nhập chứng từ nghiệp vụ vào đó.'
  }
]

export const FAQS: { question: string; answer: string }[] = [
  {
    question: 'Khác gì giữa “Lưu trữ” (thùng rác ở danh mục) và “Xoá” (đơn hàng/bút toán)?',
    answer:
      'Ở các danh mục (tài khoản, tiền tệ, thuế, sản phẩm, nhân viên…), thùng rác là lưu trữ: bản ghi chuyển sang đã lưu trữ (cột Trạng thái hiện “false”), ẩn khỏi mặc định nhưng còn lịch sử, bật “Hiển thị đã lưu trữ” sẽ thấy lại. Ở đơn hàng/bút toán, xoá hẳn chỉ mở khi chứng từ đã ở trạng thái huỷ — một vòng bảo vệ để không mất chứng từ đang sống.'
  },
  {
    question: 'Vì sao hoá đơn không có nút Tạo mới ở trang Hoá đơn bán/mua?',
    answer:
      'Hoá đơn trong hệ thống này sinh từ đơn bán/đơn mua đã xác nhận (F-17/F-18) để đảm bảo liên kết đơn — hoá đơn — phiếu kho nhất quán, nên trang Hoá đơn (F-22/F-23) không có nút Tạo mới hoá đơn tay. Hoá đơn còn Nháp vẫn sửa/thêm/xoá được dòng hàng ngay ở tab “Chi tiết hoá đơn” trong chi tiết hoá đơn (F-04) rồi Lưu dòng hoặc Ghi sổ; sửa dòng không đổi tồn kho và không sửa phiếu kho/đơn gốc (ngoại lệ: ô “Đã lập hoá đơn” trên đơn bán chạy theo phần chênh). Xem Luồng H khi hoá đơn đã ghi sổ/đã thanh toán cần sửa sai.'
  },
  {
    question: 'Panel “Lịch sử trên trang” bên phải dùng để làm gì?',
    answer:
      'Mỗi trang chức năng (trừ bốn trang báo cáo) có panel riêng ghi lại hoạt động của bạn ngay trên trang đó trong phiên trình duyệt: mở trang, tìm kiếm, lưu, lưu trữ… Lịch sử tách riêng theo từng trang, không lẫn nhau; kéo viền dọc để chỉnh độ rộng (240–640px), đóng bằng nút X, mở lại bằng nút icon ở góc phải hàng tiêu đề. Riêng trang Sản phẩm ghi thêm các sự kiện chi tiết; bốn trang Báo cáo kế toán không có panel này.'
  },
  {
    question: 'Các nút icon (đĩa mềm, khoá, cấm, thùng rác…) có ý nghĩa gì?',
    answer:
      'Đĩa mềm = Lưu; ổ khoá = Ghi sổ; mũi tên ngược = Đưa về nháp/Đặt lại; cấm = Huỷ; thùng rác = Xoá/Lưu trữ tuỳ ngữ cảnh; máy bay giấy = Gửi; tích = Xác nhận/Phê duyệt; đồng hồ = Yêu cầu phê duyệt; hoá đơn = Tạo hoá đơn từ đơn. Mọi icon đều có tooltip khi rê chuột và nhãn trợ năng (aria-label) tường minh.'
  },
  {
    question: 'Số liệu báo cáo có khớp với sổ sách không? Tôi kiểm chứng thế nào?',
    answer:
      'Báo cáo đọc trực tiếp từ sổ sách đã ghi sổ tại ngày/kỳ đã chọn. Cách kiểm chứng nhanh: chọn kỳ trên Bảng cân đối thử (F-12) và xác nhận chip cân bằng xanh; xuống tận bút toán gốc từ dòng lá ở Báo cáo cân đối (F-11) của tài khoản cần tra; đối chiếu dòng tổng ở chân Sổ cái (F-13) với tổng của Bảng cân đối thử cùng kỳ.'
  },
  {
    question: 'Tôi là người mới, nên bắt đầu học hệ thống từ đâu?',
    answer:
      'Đọc mục “Bắt đầu nhanh” và các luồng A–I ngay trên trang này trước. Sau đó đi theo thứ tự: cấu hình nền (F-05…F-10) → một luồng mua hoặc bán trọn vẹn (A hoặc B) → thanh toán/đối soát (F-21, F-16) → dựng nền nhân sự và bộ máy tính lương (Luồng F: F-35/F-33/F-34 → F-28/F-27 → F-26 → F-32/F-29/F-30 → F-01) → một kỳ nghỉ trọn vẹn (Luồng G) và một kỳ lương trọn vẹn (Luồng C) → hai tình huống sâu hay gây nhầm nhất: sửa sai sau khi đã thanh toán (Luồng H — vì sao Xác nhận/Ghi sổ lại không tự về Đã trả) và định giá kho periodic/real_time + chốt kỳ (Luồng I — vì sao 152 giữa kỳ có thể chưa khớp tồn thật) → báo cáo cuối kỳ (F-11…F-14). Mỗi thẻ chức năng đều có nút “Mở chức năng” dẫn thẳng tới màn hình thật để vừa đọc vừa thao tác, và có hai mục riêng “Cần chuẩn bị trước” + “Chức năng này ảnh hưởng tới đâu” để thấy chuỗi liên kết của nó.'
  },
  {
    question: 'Vì sao phải dựng nhiều trang nền trước khi tính lương, không khai báo luôn trên phiếu lương?',
    answer:
      'Phiếu lương chỉ là nơi hệ thống chạy công thức trên dữ liệu kỳ: ngày công/giờ tăng ca lấy từ Chấm công đã xác nhận (F-02), dòng nghỉ lấy từ đơn đã duyệt (F-24/F-25), công thức và tài khoản lấy từ Cấu trúc/Quy tắc lương (F-29/F-30), tỷ lệ trả theo loại lấy từ Loại thời gian (F-27), giờ chuẩn lấy từ Lịch làm việc (F-28). Khai báo tập trung ở các trang nền đó để một thay đổi (ví dụ đổi tỷ lệ phụ cấp) áp dụng nhất quán cho mọi nhân viên/kỳ thay vì sửa tay từng phiếu — đánh đổi là kỳ đầu tiên cần dựng đủ chuỗi theo Luồng F, các kỳ sau chỉ còn chấm công, duyệt nghỉ và lập/trả phiếu.'
  }
]

// VI: Phạm vi hệ thống — những năng lực máy chủ nghiệp vụ (BE) đã có nhưng giao diện hiện tại chưa mở màn hình
//     riêng. Mục này giúp người dùng phân biệt "hệ thống không làm được" với "chưa có nút bấm trên giao diện":
//     gặp các nghiệp vụ dưới đây cần xử lý qua cấu hình/quy trình khác hoặc chờ bổ sung màn hình.
// EN: System scope — capabilities the business backend already has but the current UI does not yet expose as
//     dedicated screens. This separates "the system cannot do it" from "there is no button yet".
export const SYSTEM_SCOPE_GROUPS: { title: string; icon: string; items: string[] }[] = [
  {
    title: 'Bán hàng & mua hàng',
    icon: 'tabler-tag',
    items: [
      'Đặt cọc và khấu trừ đặt cọc vào hoá đơn cuối (đơn bán/đơn mua).',
      'Dashboard vận hành mua hàng (RFQ trễ, receipt trễ, tỉ lệ đúng hạn).',
      'Chọn bảng giá trên form đơn bán; chiết khấu trên dòng; giảm giá/chiết khấu tiền.',
      'Đảo hoá đơn bằng chứng từ hoàn trả và đối trừ hoá đơn hoàn trả (refund): hệ thống đã có nghiệp vụ nền cho việc này nhưng giao diện chi tiết hoá đơn hiện tại chưa có nút/màn hình hoàn trả riêng. Riêng sửa thuế trên dòng hoá đơn nháp ĐÃ làm được ở tab “Chi tiết hoá đơn” (F-04/F-22/F-23) — đừng nhầm hai việc này.'
    ]
  },
  {
    title: 'Kho bãi',
    icon: 'tabler-box',
    items: [
      'Chuyển kho nội bộ (internal) — chưa có trang riêng.',
      'Chi phí mua hàng phân bổ (landed cost), kiểm kê điều chỉnh tồn, huỷ hàng (scrap).',
      'Nút chốt định giá tồn kho cuối kỳ (closing) trên giao diện: hệ thống nền đã có đường chốt kỳ (chạy thử dryRun trước rồi chạy thật, sinh bút toán chốt STJ kiểm tra được ở Bút toán F-04) nhưng chưa có nút bấm riêng trên FE — cần chốt kỳ thì liên hệ quản trị chạy theo Luồng I. Báo cáo kiểm toán định giá riêng cũng chưa có trang trên giao diện.',
      'Đặt giữ chỗ thủ công, đóng gói kiện chi tiết, in nhãn phiếu, quy tắc sắp xếp putaway, điểm bổ sung hàng (orderpoint).'
    ]
  },
  {
    title: 'Hoá đơn nâng cao & thanh toán',
    icon: 'tabler-file-invoice',
    items: [
      'Kỳ hạn thanh toán chia đợt (payment terms/installments), làm tròn tiền mặt.',
      'Ghi nhận doanh thu/chi phí trả trước theo kỳ; thuế cơ sở tiền (cash-basis tax).',
      'Thanh toán ngoại tệ, áp tỉ giá và ghi nhận chênh lệch tỉ giá; chiết khấu thanh toán sớm.',
      'Đối soát sao kê ngân hàng (nhập sao kê khớp từng dòng/theo lô, xử lý phí ngân hàng write-off), nhắc nợ quá hạn, báo cáo tuổi nợ phải thu/phải trả, phân bổ một chứng từ cho nhiều hoá đơn.'
    ]
  },
  {
    title: 'Kế toán mở rộng',
    icon: 'tabler-calculator',
    items: [
      'Khoản vay: tính lịch trả gốc/lãi, xác nhận và đóng khoản vay.',
      'Hàng đã nhập chưa có hoá đơn (GRNI) cuối kỳ: báo cáo, trích trước và đảo kỳ sau.',
      'Tài sản cố định: mô hình khấu hao, nhóm tài sản, tính khấu hao định kỳ.'
    ]
  },
  {
    title: 'Nhân sự & lương',
    icon: 'tabler-users-group',
    items: [
      'Quản lý bản thân kế hoạch tích lũy/cộng dồn phép (định nghĩa chu kỳ cộng phép tự động): hệ thống đã có dữ liệu nền kế hoạch và đường chạy cộng dồn phía máy chủ, giao diện hiện chỉ cho chọn kế hoạch khi tạo phân bổ (F-26) chứ chưa có màn hình dựng/sửa kế hoạch.',
      'Tạo đơn nghỉ cho nhiều nhân viên cùng lúc (nghỉ theo nhóm/phòng); đính kèm giấy tờ chứng minh cho loại nghỉ yêu cầu chứng từ; góc nhìn lịch/gantt năm như bản Odoo (hiện có lưới tháng ở F-24 và danh sách ở F-25).',
      'Màn hình khai báo bộ quy tắc thời gian chấm công (quy tắc tăng ca theo tổng giờ/ngày, cửa sổ giờ đêm, dung sai phút…): hệ thống nền đã áp các quy tắc này khi phân loại ngày công và khi xác nhận ca (F-02) nhưng chưa có trang cấu hình riêng trên giao diện — cần đổi quy tắc thì liên hệ quản trị. Một số dạng quy tắc (theo tuần, rule “ít hơn”) và việc tách dòng phụ cấp ca đêm trên phiếu lương cũng chưa áp. Chấm công vào/ra bằng nút (check-in/check-out), trạng thái ca và tổng hợp công theo kỳ cũng chưa có màn hình — hiện chấm công theo lưới tháng với ca nhập giờ trực tiếp ở F-02.',
      'Tạo phiếu lương theo đợt lớn kèm kiểm toán lương (payroll audit) và sửa/tính lại trực tiếp trên phiếu đã lập: hiện lập phiếu lẻ ở F-03 và trả lương hàng loạt từ danh sách, chi tiết phiếu chỉ đọc (sửa dữ liệu nguồn ở F-02/F-25/F-30 rồi lập lại kỳ chưa chốt); phân bổ âm cho loại nghỉ cho phép âm cũng chưa có trên giao diện.'
    ]
  },
  {
    title: 'Báo cáo & cấu hình khác',
    icon: 'tabler-chart-bar',
    items: [
      'Nhiều báo cáo hệ thống đã có dữ liệu và cách tính nền nhưng chưa có trang riêng trên giao diện (hiện chỉ có 4 trang Báo cáo kế toán F-11…F-14): tờ khai thuế GTGT (01/GTGT) và tổng hợp VAT đầu ra/đầu vào, sổ nhật ký chung S03a/S03b và sổ cái chung dạng báo cáo chuẩn, sổ/phiếu đối tác và sao kê khách hàng (kèm danh sách dòng còn mở), báo cáo nhật ký, tổng hợp điều hành, báo cáo đối soát ngân hàng, lưu chuyển tiền tệ (trực tiếp và gián tiếp), báo cáo thuế tổng hợp hai chiều thuế–tài khoản, niên đại công nợ (tuổi nợ phải thu/phải trả dạng báo cáo và dạng theo đối tác), nhắc nợ quá hạn, phân tích hoá đơn, biên lợi nhuận sản phẩm, báo cáo theo khoản mục chi phí/doanh thu phân bổ (analytic), chi phí chờ kết chuyển/doanh thu chưa thực hiện, kế hoạch khấu hao tài sản.',
      'Cấu hình nâng: phương thức thanh toán (payment method lines), vị thế thuế theo đối tác (fiscal positions), điều kiện thanh toán mẫu, cấu hình làm tròn tiền, tỉ giá theo ngày, bảng giá và giá nhà cung cấp, kho/vị trí/phân loại phiếu kho, tài khoản phân tích (analytic), bật/tắt tính năng landed cost/đa tiền tệ.'
    ]
  },
  {
    title: 'Danh mục nền chỉ có dữ liệu chọn (chưa có trang quản lý)',
    icon: 'tabler-list-check',
    items: [
      'Đối tác (khách hàng/nhà cung cấp) kèm vị thế thuế và thông tin định vị theo đối tác: hệ thống nền đã quản lý đầy đủ và tự áp vị thế thuế khi lập đơn/hoá đơn, nhưng giao diện chưa có màn hình danh mục đối tác — dữ liệu do quản trị khai báo.',
      'Đơn vị tính, nhóm thuế, quốc gia, công ty, phương thức thanh toán, điều kiện thanh toán mẫu, làm tròn tiền mặt, tỉ giá theo ngày, bảng giá/giá nhà cung cấp, kho–vị trí kho–loại phiếu kho, tài khoản phân tích: đều đã có dữ liệu nền và đường xử lý phía máy chủ, giao diện chỉ dùng làm ô chọn trong các form hiện có.',
      'Sổ tay cấu hình lương nâng cao: tham số của quy tắc lương theo ngày hiệu lực, danh mục loại nhập liệu phiếu lương, tài khoản phân tích trên dòng phiếu — phiếu lương (F-03) và quy tắc lương (F-30) hiện chỉ hưởng kết quả các cấu hình này chứ chưa có trang sửa riêng; riêng trang quản lý Loại cấu trúc lương đã được bỏ khỏi giao diện (dữ liệu loại vẫn còn để chọn ở F-29/F-01).',
      'Tự động hoá ẩn trong luồng sẵn có: chênh lệch giá mua khi lập hoá đơn khác giá chuẩn, thuế cơ sở tiền mặt tự sinh khi thu/chi tiền đã đối soát, ghi nhận doanh thu/chi phí trả trước tự chạy khi ghi sổ hoá đơn có lịch trả trước, dòng phân bổ phân tích tự sinh khi ghi sổ, quy tắc lưu kho (putaway) tự áp khi xác nhận nhập, vị thế thuế tự áp theo đối tác trên đơn — người dùng thấy số liệu tự thay đổi sau khi lưu/ghi sổ là các cơ chế này vận hành, không phải lỗi; muốn đổi kết quả thì sửa cấu hình nền tương ứng qua quản trị.'
    ]
  },
  {
    title: 'Vận hành nội bộ & các trang ngoài ERP',
    icon: 'tabler-settings-cog',
    items: [
      'Nhóm vận hành phía máy chủ không có màn hình nghiệp vụ cho người dùng cuối: dọn dữ liệu sau các phiên kiểm thử song song, đồng bộ số liệu lương ERP sang hệ thống tham chiếu, hoàn tác một chứng từ theo chuẩn nghiệp vụ, kiểm tra chuẩn bị dữ liệu để chạy kiểm thử — các việc này do quản trị chạy khi triển khai/kiểm thử hệ thống. Riêng việc chạy kiểm thử đối chiếu đã có giao diện ở trang Chạy kiểm thử (F-36).',
      'Các mục Admin, User trong menu và các route mẫu (apps, editor, forms, charts, front-pages…) là trang mẫu của bộ khung giao diện, không thuộc hệ thống ERP và không có số liệu nghiệp vụ thật — tài liệu này không mô tả các trang đó, hãy bỏ qua khi làm việc.'
    ]
  }
]

// VI: Bảng dịch các mã trạng thái mà danh sách hiển thị nguyên văn chữ thường ở cột Trạng thái.
//     Ở trang chi tiết, cùng các trạng thái này được trình bày thành thanh nhiều đoạn tiếng Việt
//     (ví dụ Nháp → Đã ghi sổ → Đã huỷ) nên người dùng cần bảng đối chiếu này khi đọc danh sách.
// EN: Translation table for the lowercase status codes shown verbatim in the list Status column.
//     On detail pages the same statuses render as multi-segment Vietnamese bars, hence this cross-reference.
export const STATUS_CODE_GUIDE: { code: string; meaning: string; where: string }[] = [
  { code: 'draft', meaning: 'Nháp — chứng từ bản thử, sửa được, chưa chính thức', where: 'Bút toán, Chứng từ thanh toán, Phiếu lương, Yêu cầu báo giá, Báo giá' },
  { code: 'posted', meaning: 'Đã ghi sổ — chứng từ chính thức, đã khoá sửa', where: 'Bút toán, Hoá đơn bán hàng, Hoá đơn mua hàng, Chứng từ thanh toán' },
  { code: 'cancel', meaning: 'Đã huỷ — chứng từ đã bị huỷ, không còn hiệu lực', where: 'Bút toán, Chứng từ thanh toán, Đơn hàng, Phiếu kho' },
  { code: 'sent', meaning: 'Đã gửi — đã gửi cho đối tác, chờ phản hồi/xác nhận', where: 'Yêu cầu báo giá, Báo giá' },
  { code: 'to approve', meaning: 'Cần phê duyệt — đang chờ cấp duyệt, form bị khoá sửa', where: 'Yêu cầu báo giá (đơn mua)' },
  { code: 'purchase', meaning: 'Đơn mua hàng — yêu cầu báo giá đã được xác nhận thành đơn mua', where: 'Yêu cầu báo giá' },
  { code: 'sale', meaning: 'Đơn bán hàng — báo giá đã được xác nhận thành đơn bán', where: 'Báo giá' },
  { code: 'waiting', meaning: 'Chờ xử lý — phiếu kho đang chờ tới lượt xử lý', where: 'Phiếu nhập kho, Giao hàng' },
  { code: 'confirmed', meaning: 'Đã xác nhận — phiếu kho đã được xác nhận, chờ chuẩn bị hàng', where: 'Phiếu nhập kho, Giao hàng' },
  { code: 'assigned', meaning: 'Sẵn sàng — hàng đã sẵn sàng để nhập/giao (hệ thống có thể hiển thị là ready)', where: 'Phiếu nhập kho, Giao hàng' },
  { code: 'done', meaning: 'Hoàn thành — phiếu kho đã xác nhận, tồn kho đã ghi', where: 'Phiếu nhập kho, Giao hàng' },
  { code: 'validated', meaning: 'Đã duyệt — phiếu lương đã duyệt đủ điều kiện trả; đơn nghỉ/phân bổ đã duyệt có hiệu lực và trừ số dư', where: 'Phiếu lương, Ngày nghỉ, Phân bổ ngày nghỉ, Tổng quan ngày nghỉ' },
  { code: 'paid', meaning: 'Đã trả (phiếu lương) / Đã thanh toán (hoá đơn đã đối soát đủ)', where: 'Phiếu lương; cột Thanh toán và dải băng ở Hoá đơn bán hàng, Hoá đơn mua hàng' },
  { code: 'not_paid', meaning: 'Chưa thanh toán — hoá đơn chưa có khoản đối soát nào', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'partial', meaning: 'Thanh toán một phần — mới đối soát được một phần hoá đơn, còn phần nợ mở', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'in_payment', meaning: 'Đang thanh toán — tiền đã nhận/chi đang trên đường khớp vào hoá đơn (ví dụ qua sao kê) nhưng chưa coi là đã thanh toán đủ', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'reversed', meaning: 'Đã đảo chiều — hoá đơn đã đóng kín bằng chứng từ hoàn trả (refund), phân biệt với đã thanh toán bằng tiền thật', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'confirm', meaning: 'Chờ duyệt — đơn nghỉ/phân bổ mới tạo, đang chờ duyệt (đơn nghỉ không có trạng thái Nháp)', where: 'Ngày nghỉ, Tổng quan ngày nghỉ, Phân bổ ngày nghỉ' },
  { code: 'validate1', meaning: 'Duyệt bước 1 — đã qua lần duyệt đầu của loại duyệt hai bậc, cần duyệt/xác thực thêm lần nữa mới có hiệu lực (chưa trừ số dư)', where: 'Ngày nghỉ, Tổng quan ngày nghỉ, Phân bổ ngày nghỉ' },
  { code: 'refuse', meaning: 'Từ chối — đơn nghỉ/phân bổ bị từ chối, không có hiệu lực', where: 'Ngày nghỉ, Tổng quan ngày nghỉ, Phân bổ ngày nghỉ' },
  { code: 'true', meaning: 'Đang dùng — bản ghi danh mục/hồ sơ đang được sử dụng', where: 'Tài khoản, Tiền tệ, Thuế, Sổ nhật ký, Sản phẩm, Nhân viên, Loại thời gian, Lịch làm việc, Cấu trúc/Quy tắc lương, Vị trí công việc, Phòng ban' },
  { code: 'false', meaning: 'Đã lưu trữ — bản ghi đã ngừng dùng, không xoá khỏi lịch sử (riêng Loại nhân viên không có cột trạng thái này)', where: 'Các trang danh mục nêu trên' }
]

// VI: Thứ tự nhóm và thứ tự trong từng nhóm bám đúng menu người dùng nhìn thấy trên ứng dụng:
//     Kế toán (Nghiệp vụ → Hoá đơn → Cấu hình kế toán) đứng đầu, rồi Báo cáo kế toán, Nhân sự,
//     Bảng lương (kèm nhóm con Cấu hình bảng lương ở cuối), Kho, Mua hàng, Bán hàng, Tài liệu.
//     Mã F-xx chỉ dùng để ghép dữ liệu/neo mục lục, không phải tên menu.
// EN: Group and item order follow the real in-app menu the user sees: Accounting (Operations →
//     Invoices → Accounting config) first, then Accounting reports, HR, Payroll (with its trailing
//     Payroll Configuration subgroup), Warehouse, Purchases, Sales, Documentation.
export const MODULE_GROUPS: { title: string; icon: string; codes: string[]; note: string }[] = [
  {
    title: 'Kế toán — Nghiệp vụ',
    icon: 'tabler-calculator',
    codes: ['F-04', 'F-21', 'F-16'],
    note: 'Bút toán sổ sách, thu/chi tiền qua chứng từ thanh toán và đối soát các dòng công nợ còn mở.'
  },
  {
    title: 'Kế toán — Hoá đơn',
    icon: 'tabler-file-invoice',
    codes: ['F-22', 'F-23'],
    note: 'Theo dõi riêng hoá đơn bán hàng (còn phải thu) và hoá đơn mua hàng (còn phải trả); chi tiết dùng chung trang Bút toán.'
  },
  {
    title: 'Kế toán — Cấu hình kế toán',
    icon: 'tabler-settings',
    codes: ['F-07', 'F-05', 'F-06', 'F-08'],
    note: 'Khai báo một lần trước khi phát sinh nghiệp vụ: sổ nhật ký, hệ thống tài khoản, tiền tệ và thuế.'
  },
  {
    title: 'Báo cáo kế toán',
    icon: 'tabler-chart-bar',
    codes: ['F-11', 'F-12', 'F-13', 'F-14'],
    note: 'Bộ báo cáo chuẩn cuối kỳ: báo cáo cân đối, bảng cân đối thử, sổ cái và kết quả kinh doanh B02.'
  },
  {
    title: 'Nhân sự',
    icon: 'tabler-users-group',
    codes: ['F-01', 'F-33', 'F-34', 'F-35'],
    note: 'Hồ sơ nhân viên và cơ cấu tổ chức: nhân viên, loại nhân viên, vị trí công việc, phòng ban. Bốn tab trên hồ sơ nhân viên gắn phòng ban/vị trí/loại ở đây, lịch làm việc và cấu trúc lương ở nhóm Bảng lương bên dưới.'
  },
  {
    title: 'Bảng lương',
    icon: 'tabler-cash-bank',
    codes: ['F-02', 'F-25', 'F-24', 'F-26', 'F-03'],
    note: 'Nghiệp vụ thời gian và lương hằng kỳ nằm trực tiếp trong menu gốc Bảng lương: chấm công, ngày nghỉ (danh sách và lưới tổng quan tháng), phân bổ hạn mức nghỉ, rồi phiếu lương và trả lương. Các trang này liên kết thành một chuỗi với nhóm cấu hình bên dưới: thiếu một mắt xích nền là phiếu lương của kỳ sẽ thiếu dòng hoặc sai số.'
  },
  {
    title: 'Bảng lương — Cấu hình bảng lương',
    icon: 'tabler-settings',
    codes: ['F-27', 'F-28', 'F-29', 'F-30', 'F-32'],
    note: 'Nhóm con Cấu hình bảng lương ở cuối menu Bảng lương: khai báo một lần trước các kỳ lương — loại thời gian (loại công/nghỉ và tỷ lệ trả), lịch làm việc (giờ chuẩn), rồi bộ máy tính lương (cấu trúc lương, quy tắc lương theo thứ tự, nhóm quy tắc gom tổng). Đổi cấu hình ở đây áp dụng cho các kỳ lập sau, không tự sửa phiếu đã lập.'
  },
  {
    title: 'Kho',
    icon: 'tabler-box',
    codes: ['F-09', 'F-10', 'F-19', 'F-20'],
    note: 'Danh mục, sản phẩm, phiếu nhập kho từ đơn mua và phiếu giao hàng từ đơn bán.'
  },
  {
    title: 'Mua hàng',
    icon: 'tabler-shopping-cart',
    codes: ['F-17'],
    note: 'Yêu cầu báo giá tới đơn mua hàng, sinh phiếu nhập kho và hoá đơn mua.'
  },
  {
    title: 'Bán hàng',
    icon: 'tabler-tag',
    codes: ['F-18'],
    note: 'Báo giá tới đơn bán hàng, sinh phiếu giao hàng và hoá đơn bán.'
  },
  {
    title: 'Tài liệu & kiểm thử',
    icon: 'tabler-book',
    codes: ['F-36'],
    note: 'Chạy kiểm thử đối chiếu hệ thống ngay từ giao diện (run core toàn bộ và từng bước extension N(x)), xem kết quả/cổng kiểm/đuôi log rồi đối chiếu trên các trang nghiệp vụ.'
  }
]
