// VI: Dữ liệu nội dung cho trang tài liệu kỹ thuật (/technical-documentation), tách từ trang tài liệu
//     người dùng (/user-documentation) ngày 2026-12-30 thành bản sao độc lập. Tách khỏi component hiển
//     thị để việc rà soát/sửa nội dung chỉ động vào file này. Nội dung bám theo mã nguồn
//     FE hiện tại (src/views/demo/**), đặc tả FE_FUNCTIONAL_SPEC.md và code BE tại E:\Data\Project\erp.
// EN: Content data for the technical documentation page (/technical-documentation), split from the user
//     documentation page (/user-documentation) on 2026-12-30 into an independent copy. Kept separate
//     from the rendering component so content reviews only touch this file. Content follows the current FE source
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

  // VI: Đầu ra sau khi thao tác xong, chứng từ tự sinh, trạng thái thay đổi, nơi kiểm tra lại.
  // EN: Outcome once done, auto-created documents, status changes, where to verify.
  outcome?: string

  // VI: Liên kết xuống, chức năng này là dữ liệu nền/đầu vào của chức năng nào, và thay đổi dữ liệu ở đây
  //     sẽ làm thay đổi gì ở các màn hình đó.
  // EN: Downstream links, which functions consume this one as background/input data, and what changes
  //     there when data here changes.
  impacts?: string[]

  // VI: Một ví dụ nghiệp vụ cụ thể đi xuyên qua các chức năng liên quan để người dùng hình dung chuỗi liên kết.
  // EN: One concrete business example walking across the related functions.
  scenario?: string
  when: string[]
  steps: DocStep[]
  lifecycle?: string[]

  // VI: Ma trận nút bấm theo trạng thái, nút chỉ hiện khi trạng thái cho phép thao tác đó.
  // EN: Button matrix per status, buttons only appear when the status allows the action.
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

// VI: Một giai đoạn trong sơ đồ rẽ nhánh: gồm một cột (thẳng) hoặc hai cột chạy song song từ cùng gốc
//     (ví dụ trục vật lý phiếu kho và trục sổ sách hoá đơn cùng đi ra từ đơn đã xác nhận).
//     `label` là nhãn chuyển đổi hiện trên đường nối vào giai đoạn; `trackLabels` (đủ số cột) là nhãn
//     trục hiện trên đầu từng cột song song. `continueTrack` (chỉ số cột của giai đoạn trước) khai báo
//     chỉ cột đó đi tiếp xuống giai đoạn này trong khi các cột còn lại kết thúc tại chỗ (vd trục kho dừng
//     ở tồn kho, không nối sang thu/trả tiền chỉ đi từ trục hoá đơn); bỏ trống nghĩa là mọi cột hội tụ về
//     giai đoạn dưới (vd hai nguồn giờ cùng vào khung thời gian ở Luồng C). `wide` (chỉ giai đoạn một cột):
//     giãn giai đoạn tràn hết bề rộng của giai đoạn song song rộng nhất trong cùng sơ đồ thay vì trần 500px mặc
//     định — dùng khi node đơn nằm dưới hàng nhiều cột hội tụ về (vd Hồ sơ nhân viên ở Luồng F) để chữ đỡ xuống
//     dòng dọc, tiết kiệm chiều cao và hai mép hộp thẳng hàng với hàng trên.
// EN: One stage in a branching diagram: a single column (straight) or two parallel columns from the same
//     origin (e.g. the physical warehouse track and the ledger invoice track both stemming from a
//     confirmed order). `label` is the transition caption on the connector into the stage; `trackLabels`
//     (one per column) heads each parallel column. `continueTrack` (index of the previous stage's column)
//     declares that only that column continues into this stage while the other columns end in place
//     (e.g. the warehouse track stops at stock and never feeds payment, which stems only from the invoice
//     track); omitted means all columns converge into the stage below (e.g. both hour sources into the
//     time frame in Workflow C). `wide` (single-column stages only): stretches the stage across the widest
//     parallel stage of the same diagram instead of the default 500px ceiling — for a lone node sitting under
//     a converging multi-column row (e.g. Employee Profile in Workflow F), so its text wraps less, the box
//     stays shorter, and its edges align with the row above.
export type DocFlowStage = {
  label?: string
  trackLabels?: string[]
  continueTrack?: number
  wide?: boolean
  tracks: DocDiagramNode[][]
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

  // VI: Đoạn giới thiệu cách đọc RIÊNG của sơ đồ luồng này (hiện ngay trên sơ đồ): nói đúng quan hệ của chính
  //     luồng đó — gốc chung nào rẽ thành những trục/cột nào, cột nào hội tụ hoặc dừng ở đâu, hai cột là chạy
  //     song song thật hay hai lựa chọn thay thế, và các viên ↳ phụ thuộc nút nào. Không viết chung cho mọi luồng.
  // EN: How-to-read intro SPECIFIC to this workflow's diagram (shown right above it): states this flow's own
  //     relations — which shared origin forks into which tracks, where a track converges or stops, whether
  //     side-by-side columns run in parallel or are alternatives, and which node each ↳ pill hangs from.
  diagramIntro?: string

  // VI: Sơ đồ rẽ nhánh (ưu tiên hơn `diagram` khi có): các giai đoạn một cột/hai cột song song.
  // EN: Branching diagram (preferred over `diagram` when present): single-column / two-parallel-column stages.
  diagramStages?: DocFlowStage[]
  diagramNote?: string

  // VI: Ảnh chụp màn hình thật minh hoạ điểm mấu chốt của luồng (đường dẫn trong thư mục public + chú thích
  //     nói rõ ảnh chụp tại thời điểm nào, số trên ảnh là số tại thời điểm đó).
  // EN: A real screenshot illustrating the flow's key point (path under public + a caption stating when it was
  //     captured and that its figures are as of that moment).
  image?: { src: string; caption: string }
}

// VI: Bản đồ hệ thống ở mục Tổng quan: chuỗi giá trị xuyên suốt từ dữ liệu nền tới sổ sách/báo cáo,
//     với hai trục song song từ đầu việc đã ghi nhận (vận động thực tế ∥ chứng từ tiền); chỉ trục chứng
//     từ tiền đi tiếp xuống thanh toán & đối soát rồi sổ sách, trục vận động dừng ở ghi nhận thực tế.
// EN: System map in the Overview section: the end-to-end value chain from foundation data to books/reports,
//     with two parallel tracks from each recorded business event (actual movement ∥ money documents); only
//     the money-document track continues down to payment & reconciliation and then the books, while the
//     movement track stops at the recorded actuals.
export const SYSTEM_MAP: DocFlowStage[] = [
  { tracks: [[{ title: 'Dữ liệu nền', caption: 'Cấu hình kế toán · Danh mục & Sản phẩm · Tổ chức, lịch/loại thời gian, phân bổ ngày nghỉ & cấu hình lương' }]] },
  {
    label: 'Từ dữ liệu nền, nghiệp vụ phát sinh ở các phân hệ',
    tracks: [[{ title: 'Phát sinh nghiệp vụ', caption: 'Đơn mua/bán · Chấm công và đơn nghỉ · Phiếu kho thủ công & chuyển kho nội bộ' }]]
  },
  {
    label: 'Từ đầu việc đã ghi nhận, hai trục chạy song song',
    trackLabels: ['Trục vận động thực tế', 'Trục chứng từ tiền'],
    tracks: [
      [
        {
          title: 'Vận động hàng & công',
          caption: 'Phiếu nhập/giao (kể cả phiếu trả) đổi tồn kho với bên ngoài, chuyển nội bộ đổi vị trí trong kho · Ngày công đã đóng ca/đã duyệt — chỉ đổi tồn kho và số đã giao/đã nhận khi kho xác nhận phiếu; không tự ghi doanh thu, chi phí hay phải trả lương'
        }
      ],
      [
        {
          title: 'Chứng từ tiền',
          caption: 'Hoá đơn lập từ đơn mỗi lần bấm Tạo hoá đơn: một chứng từ ròng có dấu theo chính sách từng sản phẩm (tổng gồm thuế âm mới thành RINV/RBILL), ghi doanh thu/chi phí, thuế và công nợ · Bút toán lương SLR sinh khi tính/xác nhận phiếu, ghi phải trả lao động — không tự đổi tồn kho'
        }
      ]
    ]
  },
  {
    label: 'Từ chứng từ tiền đã ghi sổ — trục vận động đã dừng ở ghi nhận thực tế',
    continueTrack: 1,
    tracks: [
      [
        {
          title: 'Thanh toán & đối soát',
          caption: 'Chứng từ thanh toán gộp nhiều hoá đơn, trả một phiếu lương từng phần hay một hoá đơn nhiều lần · Dư chưa phân bổ chảy sang chứng từ sau · Tiền đã ghi sổ mà chưa đối soát thì nợ còn nguyên'
        }
      ]
    ]
  },
  { tracks: [[{ title: 'Sổ sách & báo cáo', caption: 'Chỉ từ bút toán đã ghi sổ → Bảng cân đối · Cân đối thử · Sổ cái · Kết quả kinh doanh B02 · kèm chốt định giá tồn kho cuối kỳ' }]] }
]

export const SYSTEM_MAP_NOTE =
  'Đọc từ trên xuống. Dữ liệu nền là gốc; nghiệp vụ phát sinh ở đơn mua/bán, chấm công/đơn nghỉ, phiếu kho thủ công và chuyển kho nội bộ. Từ đầu việc đã ghi nhận, hai trục chạy song song: trục vận động thực tế chỉ đổi tồn kho và số đã giao/đã nhận khi kho xác nhận phiếu, rồi dừng ở ghi nhận thực tế; trục chứng từ tiền ghi sổ sách — hoá đơn từ đơn theo số dư chính sách, bút toán lương SLR — rồi mới đi tiếp xuống thanh toán & đối soát. Phiếu kho không tự thành hoá đơn, hoá đơn không tự đổi tồn kho, và nợ chỉ giảm khi đối soát thật còn sống. Cuối cùng, chỉ bút toán đã ghi sổ mới vào sổ sách và báo cáo cuối kỳ. Các luồng A–L ở panel trái là bản chi tiết của từng đoạn trên sơ đồ này.'

export const DOC_FUNCTIONS: DocFunction[] = [
  // ── Cấu hình nền tảng ──────────────────────────────────────────────────────
  {
    code: 'F-05',
    anchor: 'he-thong-tai-khoan',
    title: 'Hệ thống tài khoản',
    icon: 'tabler-wallet',
    route: '/accounting/configuration/chart-of-accounts',
    menuPath: 'Kế toán → Cấu hình kế toán → Hệ thống tài khoản',
    purpose:
      'Danh mục tài khoản kế toán (hệ thống tài khoản, chart of accounts): mã, tên, loại tài khoản, cờ đối soát và trạng thái sử dụng. Đây là nền tảng của mọi bút toán, báo cáo và hạch toán tự động về sau.',
    when: ['Cần thêm/xem mã tài khoản mới cho nghiệp vụ phát sinh', 'Cần đánh dấu tài khoản công nợ được phép đối soát (131, 331…)', 'Cần ngừng dùng một tài khoản mà không xoá lịch sử'],
    steps: [
      { title: 'Tìm và xem danh sách', detail: 'Gõ từ khoá vào ô tìm kiếm để lọc theo mã/tên. Bật công tắc “Đã lưu trữ” nếu muốn xem cả tài khoản đã ngừng dùng. Đổi trang bằng thanh phân trang cuối bảng.' },
      { title: 'Tạo tài khoản mới', detail: 'Bấm nút Tạo mới (dấu cộng) ở thanh công cụ, nhập Mã và Tên (bắt buộc), chọn Loại tài khoản, bật/tắt Đối soát và Đang sử dụng, rồi bấm Lưu (icon đĩa mềm ở header).' },
      { title: 'Sửa tài khoản', detail: 'Bấm vào một dòng để mở chi tiết, sửa thông tin rồi bấm Lưu. Mã là khoá nghiệp vụ, nếu trùng, hệ thống sẽ báo lỗi.' },
      { title: 'Ngừng sử dụng (lưu trữ)', detail: 'Ở danh sách, bấm icon thùng rác trên dòng và xác nhận. Tài khoản chuyển sang đã lưu trữ (cột Trạng thái hiện “false”) chứ không bị xoá hẳn, nên lịch sử bút toán cũ vẫn toàn vẹn.' }
    ],
    rules: [
      'Chỉ tài khoản bật cờ Đối soát mới xuất hiện ở màn hình Đối soát.',
      'Loại tài khoản phải chọn đúng bản chất (tài sản, nợ phải trả, doanh thu, chi phí…) vì báo cáo cân đối/cân đối thử xếp nhóm theo loại này phía BE.',
      'Số thứ tự (STT) đầu bảng chỉ là số đếm hiển thị theo trang, không phải mã tài khoản.'
    ],
    limits: ['Danh sách phẳng (không có cây thư mục tài khoản), dùng ô tìm kiếm theo mã để tra nhanh.'],
    prerequisites: ['Xác định trước mã tài khoản cần dùng trong nghiệp vụ thực tế (ví dụ tiền gửi ngân hàng, phải thu khách hàng, doanh thu…) và bản chất của tài khoản đó để chọn đúng Loại.'],
    outcome: 'Tài khoản mới xuất hiện trong danh sách và trong các ô chọn tài khoản khi lập bút toán, chọn tài khoản mặc định cho sổ nhật ký/danh mục. Tài khoản đã lưu trữ không còn được chọn cho chứng từ mới nhưng các chứng từ cũ đã dùng tài khoản đó vẫn nguyên vẹn.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; mở chi tiết để bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Mã tài khoản', detail: 'Bắt buộc, là khoá nghiệp vụ dùng trong mọi chứng từ, trùng mã với tài khoản có sẵn sẽ bị báo lỗi. Hãy tìm theo mã trước khi tạo.' },
      { name: 'Tên tài khoản', detail: 'Bắt buộc, tên hiển thị trên chứng từ và báo cáo.' },
      { name: 'Loại tài khoản', detail: 'Bắt buộc chọn đúng bản chất (tài sản, nợ phải trả, vốn chủ, doanh thu, chi phí…): loại quyết định tài khoản nằm ở phần nào của bảng cân đối và kết quả kinh doanh.' },
      { name: 'Cho phép đối soát', detail: 'Chỉ bật cho tài khoản công nợ (ví dụ phải thu 131, phải trả 331). Chỉ các tài khoản bật cờ này mới có dòng xuất hiện ở màn hình Đối soát.' },
      { name: 'Đang sử dụng', detail: 'Tắt là lưu trữ tài khoản: ẩn khỏi các ô chọn chứng từ mới, dữ liệu lịch sử vẫn giữ nguyên.' },
      { name: 'Tài khoản hoãn (deferred)', detail: 'Đánh dấu tài khoản dùng cho ghi nhận trả trước/phân bổ dần theo kỳ nếu doanh nghiệp áp dụng, không phải trường dùng cho mọi tài khoản.' }
    ],
    examples: [
      'Tài khoản không hiện trong ô chọn khi lập bút toán: thường là do đang ở trạng thái đã lưu trữ, mở chi tiết và bật lại Đang sử dụng.',
      'Không tìm thấy dòng của một khách hàng/nhà cung cấp ở màn hình Đối soát: kiểm tra tài khoản công nợ tương ứng đã bật “Cho phép đối soát” chưa.'
    ],
    related: ['F-06', 'F-07', 'F-04', 'F-16']
  },
  {
    code: 'F-06',
    anchor: 'he-thong-tien-te',
    title: 'Hệ thống tiền tệ',
    icon: 'tabler-coin',
    route: '/accounting/configuration/currencies',
    menuPath: 'Kế toán → Cấu hình kế toán → Hệ thống tiền tệ',
    purpose: 'Danh mục đơn vị tiền tệ (mã ISO, ký hiệu, làm tròn). Hệ thống hiện dùng chủ yếu VND và USD; số lẻ thập phân được suy ra từ bước làm tròn.',
    when: ['Cần thêm một ngoại tệ mới', 'Cần kiểm tra ký hiệu/làm tròn của tiền tệ đang dùng trên hoá đơn, đơn hàng'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiển thị Mã ISO, Ký hiệu, Tên đầy đủ, Làm tròn, Số thập phân và Trạng thái. Dùng ô tìm kiếm để lọc nhanh.' },
      { title: 'Tạo tiền tệ', detail: 'Bấm Tạo mới, nhập Mã ISO (tối đa 3 ký tự, bắt buộc), Ký hiệu (bắt buộc), Tên đầy đủ và Làm tròn (để trống = 0,01). Bấm Lưu.' },
      { title: 'Sửa làm tròn', detail: 'Mở chi tiết, đổi Làm tròn (ví dụ 0,05 cho tiền lẻ) rồi Lưu, số thập phân sẽ được hệ thống tự tính lại.' },
      { title: 'Lưu trữ', detail: 'Bấm thùng rác trên dòng và xác nhận để ngừng dùng tiền tệ đó.' }
    ],
    rules: [
      'Số thập phân chỉ đọc: hệ thống tự tính từ Làm tròn, người dùng không nhập tay.',
      'Mã ISO trùng với tiền tệ có sẵn sẽ bị báo lỗi, hãy tìm kiếm trước khi tạo mới.'
    ],
    limits: ['Tỉ giá theo ngày không nằm ở màn hình này (thuộc cấu hình khác của hệ thống).'],
    prerequisites: ['Chỉ cần khi doanh nghiệp phát sinh ngoại tệ mới ngoài VND/USD đã có sẵn. Với VND/USD thông thường, mục này chỉ để kiểm tra lại, không cần tạo thêm.'],
    outcome: 'Tiền tệ mới dùng được trên các chứng từ có chọn tiền tệ. Số thập phân luôn được hệ thống tự suy từ bước Làm tròn, đổi Làm tròn rồi lưu là đủ, không nhập số thập phân tay.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa ký hiệu, tên, làm tròn; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Mã tiền tệ (ISO)', detail: 'Bắt buộc, tối đa 3 ký tự (ví dụ VND, USD). Trùng mã có sẵn sẽ bị báo lỗi.' },
      { name: 'Ký hiệu', detail: 'Bắt buộc, ký tự tiền tệ hiển thị cạnh số tiền (₫, $…).' },
      { name: 'Tên đầy đủ', detail: 'Tên tiền tệ đầy đủ trên chứng từ/phiếu in.' },
      { name: 'Làm tròn', detail: 'Bước làm tròn nhỏ nhất của tiền tệ (để trống hệ thống hiểu là 0,01). Đây là ô quan trọng nhất: số thập phân phía dưới được tự tính từ ô này.' },
      { name: 'Số thập phân', detail: 'Chỉ đọc, hệ thống tự tính từ Làm tròn, người dùng không sửa trực tiếp được.' },
      { name: 'Đơn vị tiền, Đơn vị tiền lẻ, Mã ISO số, Vị trí ký hiệu', detail: 'Các thông tin mô tả phụ của tiền tệ (ví dụ đồng/xu, mã số ISO, ký hiệu đứng trước hay sau số). Chỉ ảnh hưởng cách trình bày số tiền.' }
    ],
    examples: [
      'Muốn tiền lẻ chỉ tới 0,05 thay vì 0,01: sửa Làm tròn thành 0,05 rồi Lưu, số thập phân sẽ tự cập nhật theo.',
      'Cần tỉ giá quy đổi theo ngày: tỉ giá không nằm ở màn hình này, đây là danh mục tiền tệ, còn tỉ giá theo ngày thuộc cấu hình tỉ giá của hệ thống (chưa có màn hình riêng trên giao diện hiện tại).'
    ],
    related: ['F-05', 'F-07']
  },
  {
    code: 'F-07',
    anchor: 'so-nhat-ky',
    title: 'Sổ nhật ký',
    icon: 'tabler-book',
    route: '/accounting/configuration/journals',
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
      'Chứng từ thanh toán chỉ chọn được sổ loại Ngân hàng/Tiền mặt, hãy tạo đúng loại sổ trước khi thu/chi tiền.',
      'Số chứng từ (ví dụ MISC/…, PCSH1/…) được cấp theo từng sổ khi ghi sổ.',
      'Các ô chọn “Sổ nhật ký” ở Bút toán, trả lương, chứng từ thanh toán đều lấy dữ liệu từ danh mục này.'
    ],
    limits: ['Tài khoản treo (suspense) của sổ chưa sửa được trên form này.'],
    prerequisites: ['Tài khoản mặc định muốn gán cho sổ phải đã có trong Hệ thống tài khoản và đang ở trạng thái sử dụng. Cần thu/chi tiền qua ngân hàng/tiền mặt thì phải có sổ loại Ngân hàng hoặc Tiền mặt trước.'],
    outcome: 'Sổ mới xuất hiện trong ô chọn “Sổ nhật ký” ở Bút toán, Hoá đơn và Chứng từ thanh toán (riêng thanh toán chỉ hiện sổ Ngân hàng/Tiền mặt). Khi ghi sổ chứng từ, số chứng từ được cấp theo từng sổ (ví dụ nhóm bán hàng cấp số INV…, ngân hàng cấp số PCSH1…).',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa tên, loại, tài khoản mặc định; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Không còn xuất hiện trong các ô chọn sổ khi lập chứng từ mới; xem lại khi bật “Hiển thị đã lưu trữ”' }
    ],
    fields: [
      { name: 'Tên sổ nhật ký', detail: 'Bắt buộc, tên hiển thị trong ô chọn sổ.' },
      { name: 'Mã sổ nhật ký', detail: 'Bắt buộc, không trùng với sổ khác, mã này gắn với dãy số chứng từ của sổ.' },
      { name: 'Loại nhật ký', detail: 'Bán hàng, Mua hàng, Tiền mặt, Ngân hàng, Thẻ tín dụng hoặc Nhật ký chung. Chọn sai loại khiến sổ không xuất hiện ở nơi cần (ví dụ chứng từ thanh toán chỉ nhận Tiền mặt/Ngân hàng).' },
      { name: 'Tài khoản mặc định', detail: 'Tài khoản dùng sẵn cho các dòng mặc định của sổ. Nếu tài khoản mặc định đã lưu trữ, hệ thống vẫn giữ lựa chọn đó trong danh sách chọn để không mất cấu hình cũ.' },
      { name: 'Dãy số riêng cho hoàn tiền / thanh toán', detail: 'Bật khi muốn sổ dùng dãy số chứng từ riêng cho chứng từ hoàn tiền hoặc thanh toán thay vì dùng chung dãy số của sổ.' },
      { name: 'Số thứ tự', detail: 'Thứ tự ưu tiên hiển thị của sổ trong danh sách chọn, số nhỏ đứng trước.' }
    ],
    examples: [
      'Không chọn được sổ ngân hàng khi tạo chứng từ thanh toán: sổ đó đang để loại khác (ví dụ Nhật ký chung) hoặc đã lưu trữ, hãy tạo/sửa đúng loại Ngân hàng rồi thử lại.',
      'Sổ cũ không còn dùng: lưu trữ bằng thùng rác là đủ; các chứng từ đã ghi trên sổ đó vẫn giữ nguyên số và sổ của chúng.'
    ],
    related: ['F-04', 'F-21', 'F-05']
  },
  {
    code: 'F-08',
    anchor: 'he-thong-thue',
    title: 'Hệ thống thuế',
    icon: 'tabler-receipt-tax',
    route: '/accounting/configuration/taxes',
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
      'Thuế bán hàng chỉ hiện trong ô chọn thuế của đơn bán/sản phẩm phía bán; thuế mua hàng tương tự ở phía mua, hệ thống đã lọc sẵn.',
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
      { name: 'Tên thuế', detail: 'Bắt buộc, tên hiển thị trên dòng hàng và hoá đơn (ví dụ Thuế GTGT 10%).' },
      { name: 'Loại thuế và Giá trị', detail: 'Theo phần trăm (nhập %, ví dụ 10), Số tiền cố định (nhập số tiền), Theo tỷ lệ chia, hoặc Nhóm thuế (để trống giá trị, giá trị của nhóm là tổng các thuế con).' },
      { name: 'Áp dụng cho', detail: 'Bán hàng, Mua hàng hoặc Không áp dụng. Đây là căn cứ để hệ thống lọc sẵn thuế đúng phía khi chọn trên đơn, chọn sai thì thuế sẽ không hiện ở nơi cần.' },
      { name: 'Nhóm thuế và Quốc gia', detail: 'Phân loại thuế theo nhóm và quốc gia áp dụng để tra cứu/tổng hợp báo cáo thuế.' },
      { name: 'Tài khoản thuế', detail: 'Tài khoản hạch toán số thuế. Lưu ý quan trọng: chỉ khi có nhập ô này lúc lưu thì phân bổ thuế mới thay đổi; để trống khi sửa sẽ giữ nguyên phân bổ cũ, tránh mất cấu hình khi chỉ sửa tên/giá trị.' },
      { name: 'Tài khoản chuyển tiếp cơ sở tiền mặt', detail: 'Tài khoản tạm giữ số thuế khi thuế phát sinh theo thời điểm thanh toán (thuế chờ khi chưa thu/chi tiền).' },
      { name: 'Thời điểm phát sinh thuế', detail: 'Khi xuất hoá đơn (thuế tính ngay trên hoá đơn) hoặc Khi thanh toán (thuế chỉ chính thức ghi nhận khi thu/chi tiền, hệ thống tự chuyển số thuế khi thanh toán xong).' },
      { name: 'Giá đã bao gồm thuế', detail: 'Đánh dấu khi đơn giá trên sản phẩm/đơn hàng đã gồm sẵn thuế; hệ thống sẽ tách phần thuế ra khỏi giá thay vì cộng thêm.' }
    ],
    examples: [
      'Chọn thuế trên dòng đơn bán không thấy mức thuế vừa tạo: mức đó đang để “Áp dụng cho” là Mua hàng, sửa lại thành Bán hàng.',
      'Sửa tên thuế mà sợ mất phân bổ cũ: cứ để trống Tài khoản thuế khi lưu, hệ thống giữ nguyên phân bổ hiện tại.',
      'Thuế nhóm hiển thị trống giá trị ở danh sách là đúng thiết kế, giá trị nhóm suy từ các thuế con, không nhập tay.'
    ],
    related: ['F-10', 'F-17', 'F-18']
  },
  {
    code: 'F-09',
    anchor: 'danh-muc-san-pham',
    title: 'Danh mục sản phẩm',
    icon: 'tabler-category',
    route: '/warehouse/product-categories',
    menuPath: 'Kho → Danh mục',
    purpose:
      'Cây danh mục sản phẩm kèm cấu hình kế toán/định giá mặc định theo danh mục: tài khoản doanh thu, chi phí, định giá tồn kho, sổ nhật ký kho, phương pháp giá vốn. Sản phẩm thuộc danh mục nào sẽ kế thừa cấu hình của danh mục đó khi chưa khai riêng.',
    when: ['Cần thêm nhóm hàng mới (ví dụ Thiết bị → Laptop)', 'Cần xem cấu hình tài khoản mặc định của một nhóm hàng', 'Cần đổi phương pháp định giá (bình quân, FIFO…) cho cả nhóm'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiển thị các danh mục. Trang này không có công tắc “Đã lưu trữ” vì danh mục không có trạng thái lưu trữ.' },
      { title: 'Tạo danh mục', detail: 'Bấm nút Tạo mới, nhập Tên (bắt buộc) và Danh mục cha (nếu có), chuyển sang tab Kế toán để chọn các tài khoản/sổ mặc định, rồi bấm Lưu ở header.' },
      { title: 'Sửa danh mục', detail: 'Bấm vào dòng, sửa ở tab Thông tin chung hoặc Kế toán rồi bấm Lưu, nút Lưu lưu cả hai tab cùng lúc. Danh mục cha không được chọn chính nó.' }
    ],
    rules: [
      'Thay đổi cấu hình danh mục ảnh hưởng tới cách hạch toán mặc định của sản phẩm trong nhóm, hãy kiểm tra kỹ trước khi sửa tài khoản.',
      'Các trường ngoài form (biến động tồn kho, tài khoản trung gian…) được giữ nguyên khi lưu, không bị mất.'
    ],
    limits: ['Chưa có chức năng xoá danh mục trên giao diện (danh mục sai cần để nguyên hoặc đổi tên).'],
    prerequisites: ['Các tài khoản doanh thu, chi phí, định giá tồn kho và sổ nhật ký kho dự định gán mặc định phải đã có trong Hệ thống tài khoản và Sổ nhật ký.'],
    outcome: 'Sản phẩm thuộc danh mục này kế thừa cấu hình kế toán mặc định khi chưa khai riêng ở hồ sơ sản phẩm. Đổi cấu hình danh mục ảnh hưởng tới cách hạch toán mặc định của cả nhóm hàng, nhưng không tự sửa các chứng từ đã lập trước đó.',
    actions: [
      { status: 'Mọi danh mục', actions: 'Mở chi tiết để sửa tên, danh mục cha và cấu hình kế toán rồi Lưu. Trang này không có lưu trữ/xoá và không có công tắc đã-lưu-trữ vì danh mục không có trạng thái ngừng dùng.' }
    ],
    fields: [
      { name: 'Tên danh mục', detail: 'Bắt buộc. Tên hiển thị và được chọn khi khai báo sản phẩm.' },
      { name: 'Danh mục cha', detail: 'Chọn nhóm lớn hơn bao chứa danh mục này (ví dụ Thiết bị → Laptop). Danh sách chọn tự loại chính danh mục đang sửa nên không thể chọn chính nó làm cha.' },
      { name: 'Tab Kế toán, Tài khoản doanh thu / chi phí / định giá tồn kho', detail: 'Tài khoản mặc định cho nghiệp vụ bán, giá vốn và ghi nhận tồn kho của các sản phẩm trong nhóm khi sản phẩm chưa khai riêng.' },
      { name: 'Tab Kế toán, Sổ nhật ký kho', detail: 'Sổ nhật ký mặc định dùng cho các bút toán liên quan kho của nhóm hàng.' },
      { name: 'Tab Kế toán, Phương pháp giá vốn', detail: 'Tiêu chuẩn, FIFO (nhập trước xuất trước), Bình quân hoặc Bình quân gia quyền, cách tính giá trị hàng xuất kho/tồn cuối kỳ của nhóm.' },
      { name: 'Tab Kế toán, Định giá (periodic / real_time)', detail: 'Quyết định khi nào giá trị tồn kho vào sổ (tài khoản 152): “Định kỳ cuối kỳ” (periodic), nhập kho không sinh bút toán, hoá đơn mua ghi chi phí 632 toàn giá, hoá đơn bán không có dòng giá vốn COGS, và 152 chỉ được đưa về đúng tồn thật khi chốt kỳ (closing, Luồng I); giữa kỳ 152 thấp hơn tồn thật là bình thường chứ không phải lỗi. “Theo thời gian thực” (real_time), hoá đơn mua ghi Nợ 152 ngay, hoá đơn bán sinh cặp giá vốn Nợ 632/Có 152 lúc Ghi sổ (ở nháp chưa có COGS). Chọn sai mục này là nguyên nhân phổ biến khiến sổ kho không khớp kỳ vọng giữa kỳ. Chế độ này đặt theo danh mục sản phẩm; sản phẩm chưa khai riêng sẽ rơi xuống mặc định của công ty rồi tới periodic.' }
    ],
    examples: [
      'Cần thêm nhóm hàng mới: tạo danh mục con dưới nhóm cha phù hợp, sang tab Kế toán chọn sẵn tài khoản/sổ/phương pháp, rồi Lưu một lần cho cả hai tab.',
      'Danh mục gõ nhầm tên không xoá được: đổi lại tên cho đúng (trang này không có chức năng xoá danh mục).',
      'Sổ 152 giữa kỳ thấp hơn giá trị tồn thật: kiểm tra nhóm hàng đang để Định kỳ cuối kỳ (periodic) hay Theo thời gian thực (real_time) trước khi kết luận sai sổ, nhánh periodic chỉ khớp tồn thật sau khi chốt kỳ (Luồng I), còn nhánh real_time phải đã thấy Nợ 152 trên hoá đơn mua và Có 152 trên hoá đơn bán đã ghi sổ.'
    ],
    related: ['F-10', 'F-19', 'F-20']
  },
  {
    code: 'F-10',
    anchor: 'san-pham',
    title: 'Sản phẩm',
    icon: 'tabler-package',
    route: '/warehouse/products',
    menuPath: 'Kho → Sản phẩm',
    purpose:
      'Hồ sơ sản phẩm/vật tư: tên, mã nội bộ, mã vạch, loại, danh mục, đơn vị, giá bán, giá vốn, thuế bán/thuế mua, theo dõi tồn kho và số lượng tồn. Đây là dữ liệu gốc cho đơn mua, đơn bán, phiếu kho và hoá đơn.',
    when: ['Cần thêm hàng hoá/dịch vụ mới để đưa vào đơn hàng', 'Cần cập nhật giá bán/giá vốn/thuế của sản phẩm', 'Cần xem nhanh tồn kho hiện có, sắp nhập, sắp xuất của một mặt hàng'],
    steps: [
      { title: 'Tìm và xem danh sách', detail: 'Gõ tên/mã vào ô tìm kiếm; bật “Đã lưu trữ” để xem sản phẩm đã ngừng dùng. Bảng hiển thị Tên, Mã, Loại, Danh mục, Giá bán, Giá vốn và Trạng thái.' },
      { title: 'Tạo sản phẩm', detail: 'Bấm Tạo mới, nhập Tên và các thông tin ở tab Thông tin chung (Loại, Danh mục, Đơn vị, Giá bán, Thuế bán, Giá vốn, Thuế mua), bật công tắc Bán được/Mua được và Theo dõi tồn kho ở tab Tồn kho nếu cần, rồi bấm Lưu.' },
      { title: 'Sửa giá/thuế', detail: 'Mở chi tiết sản phẩm, sửa Giá bán/Giá vốn hoặc chọn lại Thuế bán/Thuế mua rồi bấm Lưu. Thuế chỉ được gửi kèm khi hệ thống đã tải được danh sách thuế hiện tại, nếu chưa tải xong, hãy chờ vài giây rồi lưu lại để không mất thuế cũ.' },
      { title: 'Xem tồn kho', detail: 'Ở tab Tồn kho, hệ thống hiển thị 4 ô chỉ đọc: hiện có, dự kiến, sắp nhập, sắp xuất. Số liệu được tính lại từ tồn kho thực tế mỗi lần mở chi tiết.' },
      { title: 'Lưu trữ sản phẩm', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận. Sản phẩm chuyển sang đã lưu trữ trên cả biến thể lẫn mẫu sản phẩm.' },
      { title: 'Theo dõi thao tác của mình', detail: 'Panel “Lịch sử trên trang” bên phải ghi lại các thao tác bạn vừa làm trên trang Sản phẩm (tìm kiếm, lưu, lưu trữ…). Kéo viền dọc để chỉnh độ rộng panel; đóng bằng nút X và mở lại bằng nút icon ở góc phải hàng tiêu đề.' }
    ],
    rules: [
      'Tên hiển thị ở header chi tiết chỉ gồm tên sản phẩm; khi chưa tải xong sẽ hiện “Chi tiết sản phẩm”.',
      'Giá vốn bình quân (avg_cost) được hệ thống giữ lại khi lưu, không tự ý nhập đè.',
      'Số lượng hiện có ở tab Thông tin chung là chỉ đọc (đang ở chế độ sửa mới hiện), muốn thay đổi tồn kho phải qua phiếu nhập/xuất kho.'
    ],
    lifecycle: ['Đang dùng', 'Đã lưu trữ'],
    limits: [
      'Một số trường ngoài danh mục hệ thống chưa đưa vào form (đơn vị mua, chính sách hoá đơn, mô tả bán/mua).',
      'Chưa quy đổi đơn vị tính tồn kho, tồn được tính theo đơn vị của sản phẩm.'
    ],
    prerequisites: ['Danh mục sản phẩm và các mức thuế bán/mua phải đã khai báo trước để chọn. Nếu hàng có theo dõi lô/serial, quyết định ngay từ đầu ở tab Tồn kho.'],
    outcome: 'Sản phẩm dùng được ngay trên đơn mua, đơn bán, phiếu nhập và phiếu giao. Giá bán/giá vốn trên đơn mới lấy theo hồ sơ hiện tại; sửa giá/thuế của sản phẩm không tự sửa các đơn và hoá đơn đã lập trước đó. Tồn kho của sản phẩm chỉ thay đổi qua phiếu nhập/xuất đã xác nhận, không sửa tay ở trang này.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết sửa mọi tab rồi bấm Lưu; hoặc lưu trữ bằng thùng rác ở danh sách' },
      { status: 'Đã lưu trữ (false)', actions: 'Ẩn khỏi ô chọn sản phẩm của chứng từ mới; xem lại khi bật “Hiển thị đã lưu trữ”, bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Tên sản phẩm', detail: 'Bắt buộc. Tiêu đề trang chi tiết chỉ hiện tên sản phẩm; khi chưa tải xong sẽ hiện “Chi tiết sản phẩm”.' },
      { name: 'Mã vạch', detail: 'Chỉ xem, hiện từ dữ liệu sẵn có, chưa sửa được qua form này (dòng trợ giúp ngay dưới ô sẽ ghi rõ).' },
      { name: 'Mã nội bộ, Loại, Danh mục, Đơn vị tính', detail: 'Mã nội bộ dùng tra cứu trên đơn/phiếu; Loại gồm Hàng hoá lưu kho, Hàng tiêu hao và Dịch vụ (dịch vụ không vào kho); Danh mục quyết định cấu hình kế toán mặc định; Đơn vị tính là đơn vị số lượng của sản phẩm.' },
      { name: 'Giá bán và Thuế bán hàng', detail: 'Giá bán là mức niêm yết dùng khi đơn để trống đơn giá phía bán; Thuế bán hàng chọn được nhiều mức và chỉ dùng được khi danh sách thuế hiện tại đã tải xong, dòng “Chuỗi thuế hiện tại trên sản phẩm” cho biết sản phẩm đang gắn thuế nào. Thuế chỉ được gửi kèm lúc lưu khi danh sách thuế đã tải được, để không vô tình xoá thuế cũ; nếu ô thuế trống bất thường, chờ vài giây rồi mở lại trang.' },
      { name: 'Giá vốn và Thuế mua hàng', detail: 'Giá vốn chuẩn dùng khi đơn mua để trống đơn giá phía mua; Thuế mua hàng tương tự thuế bán ở phía mua. Giá vốn bình quân được hệ thống giữ lại khi lưu, không nhập đè.' },
      { name: 'Cho phép bán / Mua được', detail: 'Công tắc quyết định sản phẩm có xuất hiện trong ô chọn sản phẩm của đơn bán và đơn mua tương ứng hay không.' },
      { name: 'Số lượng hiện có trong kho', detail: 'Chỉ đọc, chỉ hiện ở chế độ sửa (cuối tab Thông tin chung và ở tab Tồn kho). Muốn tăng/giảm tồn phải qua phiếu nhập kho hoặc phiếu giao đã xác nhận.' },
      { name: 'Tab Tồn kho, Theo dõi tồn kho', detail: 'Ô chọn gồm Không theo dõi, Theo lô và Theo số sê-ri. Chọn Theo lô/Theo số sê-ri thì mỗi lần nhập/giao xuất phải nhập mã lô hoặc số sê-ri cho dòng đó.' },
      { name: 'Tab Tồn kho, 4 ô số lượng', detail: 'Hiện có, Dự kiến, Sắp nhập, Sắp xuất, tất cả chỉ đọc, được tính lại từ phiếu kho thực tế mỗi lần mở. “Dự kiến” gồm cả hàng sắp nhập trừ hàng sắp xuất.' },
      { name: 'Tab Kế toán, Tài khoản doanh thu / chi phí', detail: 'Tài khoản riêng của sản phẩm; để trống sẽ dùng mặc định theo danh mục sản phẩm.' }
    ],
    examples: [
      'Sản phẩm không hiện trong ô chọn của đơn bán: kiểm tra công tắc Cho phép bán đang bật chưa, và sản phẩm chưa bị lưu trữ.',
      'Cần xem nhanh còn bao nhiêu hàng trong kho: mở chi tiết, tab Tồn kho, ô Hiện có là số thật, ô Dự kiến tính cả phiếu sắp nhập/sắp xuất chưa xác nhận.',
      'Đổi thuế bán của sản phẩm xong mà đơn cũ không đổi: đó là đúng thiết kế, thuế trên đơn được chốt khi lập đơn, chỉ đơn mới dùng thuế hiện tại của sản phẩm.'
    ],
    impacts: [
      'Danh mục sản phẩm: cây danh mục chứa cấu hình kế toán/định giá mặc định theo ngành hàng, sản phẩm thuộc danh mục nào thì các chứng từ của nó kế thừa tài khoản mặc định đó khi hạch toán.',
      'Đơn mua/bán: dòng đơn chọn sản phẩm ở đây và kéo theo giá chuẩn/giá bán cùng thuế bán/mua đã khai, khai sai giá vốn/thuế ở sản phẩm là sai đồng loạt mọi đơn dùng sản phẩm đó.',
      'Phiếu nhập/giao kho: tồn kho hiện có ở tab Tồn kho của sản phẩm là đối chiếu của các phiếu đã xác nhận; sản phẩm bật theo dõi lot/serial thì bắt buộc nhập mã lô/sê-ri khi xác nhận phiếu.',
      'Hoá đơn (qua Bút toán): dòng hàng hoá trên hoá đơn là dòng của sản phẩm này với thuế/đơn giá đã chốt lúc lập hoá đơn từ đơn bán/mua.'
    ],
    scenario:
      'Ví dụ sản phẩm Laptop: thuộc Danh mục Thiết bị với tài khoản doanh thu/chi phí mặc định theo danh mục, thuế bán và thuế mua đều 10%, giá bán niêm yết 14.000.000. Báo giá bán chọn Laptop là dòng đơn tự mang giá bán và thuế bán đã khai; giao hàng xác nhận trừ tồn kho ở tab Tồn kho của sản phẩm; lập hoá đơn dòng Laptop tính thuế 10% trên hoá đơn. Đổi giá bán ở sản phẩm chỉ ảnh hưởng các đơn lập sau thời điểm đổi.',
    related: ['F-09', 'F-17', 'F-18', 'F-19', 'F-20']
  },

  // ── Mua hàng & nhập kho ────────────────────────────────────────────────────
  {
    code: 'F-17',
    anchor: 'yeu-cau-bao-gia',
    title: 'Yêu cầu báo giá (đơn mua)',
    icon: 'tabler-file-text',
    route: '/purchases/requests-for-quotation',
    menuPath: 'Mua hàng → Yêu cầu báo giá',
    purpose:
      'Quản lý yêu cầu báo giá/đơn mua hàng: từ bản nháp (RFQ) gửi nhà cung cấp, xác nhận thành đơn mua, sinh phiếu nhập kho và hoá đơn mua hàng (bill).',
    when: ['Cần mua hàng hoá/dịch vụ từ nhà cung cấp', 'Cần gửi RFQ để nhà cung cấp báo giá rồi chốt đơn', 'Cần tạo hoá đơn mua từ đơn đã xác nhận'],
    steps: [
      { title: 'Tạo yêu cầu báo giá', detail: 'Bấm Tạo mới, chọn Nhà cung cấp (bắt buộc) và Ngày đặt hàng, thêm dòng sản phẩm (chọn sản phẩm, số lượng; đơn giá để trống hệ thống sẽ lấy giá nhà cung cấp/giá chuẩn), chọn thuế mua cho từng dòng rồi bấm Lưu.' },
      { title: 'Gửi RFQ', detail: 'Ở chi tiết bản nháp, bấm Gửi RFQ (icon máy bay giấy). Trạng thái chuyển sang “Đã gửi”.' },
      { title: 'Yêu cầu phê duyệt / Phê duyệt', detail: 'Khi quy trình yêu cầu duyệt, bấm Yêu cầu phê duyệt (icon đồng hồ); người duyệt bấm Phê duyệt (icon người dùng tích), hệ thống sẽ tạo phiếu nhập kho chờ ở kho. Ở trạng thái này form bị khoá sửa.' },
      { title: 'Xác nhận đơn hàng', detail: 'Bấm Xác nhận đơn hàng (icon tích) ở bản nháp/đã gửi. Đơn chuyển thành đơn mua hàng và phiếu nhập kho được sinh tự động ().' },
      { title: 'Tạo hoá đơn mua', detail: 'Trên đơn đã xác nhận còn chênh lệch với hoá đơn mua (kể cả đơn giảm xuống dưới đã lập hoá đơn), bấm Tạo hoá đơn mua (icon hoá đơn). Hệ thống tính số chênh lệch từng dòng và sinh đúng một chứng từ, hoá đơn mua BILL khi tổng chênh lệch dương, chứng từ hoàn mua RBILL khi tổng âm (mở thẳng ở trang Bút toán); không sinh cả hai cùng lúc.' },
      { title: 'Huỷ / Đặt lại nháp / Xoá', detail: 'Bấm Hủy (icon cấm) và xác nhận để huỷ đơn. Đơn đã huỷ có thể Đặt lại nháp (icon mũi tên ngược) để làm lại, hoặc Xoá hẳn (thùng rác), xoá chỉ hiện với đơn đã huỷ.' }
    ],
    lifecycle: ['RFQ (nháp)', 'Đã gửi', 'Cần phê duyệt', 'Đơn mua hàng (đã xác nhận)', 'Đã huỷ'],
    rules: [
      'Chỉ sửa được khi ở trạng thái nháp/đã gửi, các trạng thái sau bị khoá form bảo vệ dữ liệu.',
      'Thuế trên dòng phải là thuế mua hàng; hệ thống lọc sẵn và tính lại thuế/tổng khi lưu.',
      'Tổng tiền khi đang sửa là tổng dự kiến (số lượng × đơn giá); thuế và tổng chính thức do hệ thống tính khi lưu.',
      'Tab “Chứng từ liên quan” liệt kê hoá đơn mua và phiếu nhập kho của đơn, bấm dòng để mở chứng từ tương ứng.'
    ],
    limits: [
      'Chưa có giảm giá trên dòng, điều kiện thanh toán, người mua hàng, khoá đơn (lock).',
      'Huỷ đơn đã xác nhận không huỷ kèm phiếu nhập kho đã sinh.'
    ],
    prerequisites: ['Nhà cung cấp, sản phẩm và thuế mua hàng phải đã có trong dữ liệu hệ thống để chọn (danh mục đối tác/sản phẩm/thuế là dữ liệu nền do quản trị khai báo; trang này không tạo mới nhà cung cấp/sản phẩm ngay trên đơn).'],
    outcome: 'Khi đơn được Xác nhận (hoặc Phê duyệt sau bước cần duyệt), hệ thống tự sinh Phiếu nhập kho ở trạng thái nháp chờ kho nhập thực tế, đồng thời đơn chuyển sang trạng thái chờ hoá đơn. Chỉ phần hàng đã nhập thực tế trên phiếu kho mới lập được hoá đơn mua; phần chưa nhập chưa hoá đơn được.',
    actions: [
      { status: 'RFQ (nháp)', actions: 'Lưu (đĩa mềm) • Gửi RFQ • Yêu cầu phê duyệt • Xác nhận đơn hàng • Huỷ' },
      { status: 'Đã gửi', actions: 'Lưu • Yêu cầu phê duyệt • Xác nhận đơn hàng • Huỷ, Gửi lại không cần vì đã gửi rồi' },
      { status: 'Cần phê duyệt', actions: 'Phê duyệt đơn hàng (xác nhận luôn và sinh phiếu nhập nháp) • Huỷ, toàn bộ form bị khoá sửa ở trạng thái này' },
      { status: 'Đơn mua hàng (đã xác nhận)', actions: 'Tạo hoá đơn mua (khi còn chênh lệch đơn↔bill theo lưới gia đình, xem Luồng K) • Đưa về yêu cầu báo giá để sửa dòng (thêm/tăng/giảm/xoá dòng) rồi Xác nhận lại, hệ thống tự tính lại phiếu nhập và hiện lệch hoá đơn để cân bằng • Huỷ (chỉ khi chưa nhập thực và bill chưa có thanh toán)' },
      { status: 'Đã huỷ', actions: 'Đặt lại nháp để làm lại từ đầu • Xoá hẳn (chỉ hiện ở trạng thái này)' }
    ],
    fields: [
      { name: 'Nhà cung cấp', detail: 'Bắt buộc. Thuế trên từng dòng được ánh xạ lại theo cấu hình của nhà cung cấp khi lưu nên thuế có thể tự đổi sang mức tương đương theo nhà cung cấp, đó là đúng quy tắc, không phải lỗi.' },
      { name: 'Ngày đặt hàng', detail: 'Ngày lập/yêu cầu đơn; dùng để lọc danh sách theo khoảng ngày đặt hàng.' },
      { name: 'Dòng sản phẩm, Số lượng, Đơn vị, Đã nhận, Đã lập hoá đơn', detail: 'Ba cột tiến độ chỉ đọc cho biết đơn đã đi tới đâu: đã nhận bao nhiêu trên phiếu kho, đã lập hoá đơn bao nhiêu. Chỉ sửa được khi đơn ở nháp/đã gửi.' },
      { name: 'Dòng sản phẩm, Đơn giá', detail: 'Để trống được: hệ thống lấy giá nhà cung cấp nếu có, không thì giá chuẩn của sản phẩm, tuyệt đối không lấy giá bán. Khi đang sửa, tổng trước thuế hiển thị là tổng dự kiến (số lượng × đơn giá); thuế và tổng chính thức chỉ hiện sau khi Lưu.' },
      { name: 'Dòng sản phẩm, Thuế', detail: 'Chỉ chọn được thuế mua hàng (hệ thống đã lọc sẵn phía mua cho bạn).' },
      { name: 'Tab Thông tin khác', detail: 'Ngày phê duyệt, Trạng thái hoá đơn, Trạng thái nhận hàng, đều chỉ đọc, dùng để theo dõi tiến độ thay cho việc mở từng chứng từ con.' },
      { name: 'Tab Chứng từ liên quan', detail: 'Liệt kê hoá đơn mua và phiếu nhập kho của đơn; bấm dòng hoá đơn mở chứng từ ở trang Bút toán, bấm dòng phiếu kho mở chi tiết phiếu nhập.' }
    ],
    examples: [
      'Bấm Tạo hoá đơn mua nhưng hệ thống báo hết lượng để lập: mọi dòng đã khớp mốc chính sách của nó (theo số đặt hoặc theo đã nhận tuỳ sản phẩm) theo lưới chứng từ thật, với sản phẩm theo đã nhận, hãy nhập kho trước theo Phiếu nhập kho; với sản phẩm theo số đặt thì phần chưa nhập vẫn lập được.',
      'Đơn đã xác nhận bị huỷ mà phiếu nhập nháp vẫn còn: huỷ đơn không tự huỷ kèm phiếu kho đã sinh, vào Phiếu nhập kho huỷ phiếu đó nếu không còn cần.',
      'Cần sửa số lượng/đơn giá sau khi đơn đã Cần phê duyệt: form đang khoá ở trạng thái này; hãy để cấp duyệt xử lý xong (phê duyệt hoặc huỷ để đặt lại nháp rồi sửa).'
    ],
    impacts: [
      'Phiếu nhập kho: xác nhận/phê duyệt đơn tự sinh phiếu nhập ở trạng thái nháp/chờ, nhập thiếu thì phiếu gốc chuyển Hoàn thành một phần và có phiếu chờ (backorder) cho phần còn lại; đơn hiện trạng thái nhận hàng tương ứng.',
      'Hoá đơn mua hàng (chi tiết ở Bút toán): Tạo hoá đơn mua tính số dư từng dòng theo chính sách của sản phẩm (theo số đặt hoặc theo đã nhận, Laptop/Ram hiện theo đã nhận) so với lượng đã lập theo lưới chứng từ thật của đơn; hoá đơn mua không tự nhập kho, đã nhận chỉ tăng qua phiếu nhập đã xác nhận.',
      'Sản phẩm và Thuế: đơn giá trống lúc tạo đơn được hệ thống lấy giá nhà cung cấp/giá chuẩn của sản phẩm và thuế mua của dòng map qua cấu hình đối tác khi lưu, đổi giá/thuế ở sản phẩm là đổi đề xuất cho các đơn lập sau.',
      'Thanh toán: hoá đơn mua đã ghi sổ là đầu vào để tạo chứng từ chi tiền nhà cung cấp, đối soát xong thì đơn/bill cùng chuyển trạng thái thanh toán theo.'
    ],
    scenario:
      'Ví dụ luồng mua một lô Laptop: RFQ gồm 30 máy đơn giá 11.000.000 thuế mua 10% → Gửi RFQ → Xác nhận đơn: hệ thống sinh Phiếu nhập kho chờ. Kho nhập đủ 30 máy và xác nhận phiếu (tồn kho tăng, đơn hiện đã nhận đủ) → Tạo hoá đơn mua sinh BILL 363.000.000 (330.000.000 + thuế 10%) mở ở trang Bút toán → Ghi sổ BILL → trả tiền ở Chứng từ thanh toán đối soát trọn, BILL chuyển Đã thanh toán. Nếu kho chỉ nhập 20 máy lần đầu thì với Laptop (chính sách theo đã nhận) hoá đơn lần đầu chỉ tới 20 máy và phần 10 máy còn lại chờ backorder nhập tiếp mới lập hoá đơn đợt sau; sản phẩm theo số đặt thì lập tới toàn bộ số đặt chưa lập kể cả chưa nhập.',
    related: ['F-19', 'F-23', 'F-10', 'F-08', 'F-04']
  },
  {
    code: 'F-19',
    anchor: 'phieu-nhap-kho',
    title: 'Phiếu nhập kho',
    icon: 'tabler-login',
    route: '/warehouse/receipts',
    menuPath: 'Kho → Phiếu nhập kho',
    purpose:
      'Xử lý phiếu nhập kho sinh tự động từ đơn mua đã xác nhận (hoặc tạo tay cho hàng đi ngoài đơn): nhập số lượng thực nhận từng dòng (kèm mã lô/serial nếu theo dõi), xác nhận để ghi tăng tồn kho, hoặc huỷ/trả hàng khi sai.',
    when: ['Hàng từ nhà cung cấp đã về kho cần nhập thực tế', 'Nhận thiếu một phần và cần tạo phiếu chờ phần còn lại (backorder)', 'Nhập sai cần trả hàng lại cho nhà cung cấp'],
    steps: [
      { title: 'Mở phiếu cần nhập', detail: 'Ở danh sách, tìm theo số phiếu/nhà cung cấp, lọc trạng thái và khoảng ngày dự kiến. Bấm vào dòng, cột Đơn mua cho phép mở thẳng chi tiết đơn mua. Hàng về ngoài đơn mua: bấm nút dấu cộng ở thanh công cụ → hộp Tạo phiếu nhập thủ công (chọn nhà cung cấp nếu cần, thêm dòng hàng + số lượng, ngày dự kiến tuỳ chọn) → hệ thống mở thẳng phiếu nháp vừa tạo để nhập số thực nhận như bình thường; phiếu này không gắn đơn mua nên xác nhận không đổi số đã nhận của đơn nào.' },
      { title: 'Nhập số lượng thực nhận', detail: 'Ở tab Chứng từ, cột “Đã thực hiện” mặc định bằng số lượng yêu cầu, sửa xuống nếu nhận thiếu. Với sản phẩm theo dõi lot/serial, nhập mã lô/serial cho từng dòng nhận > 0.' },
      { title: 'Xác nhận phiếu', detail: 'Bấm Xác nhận phiếu (icon tích) và xác nhận trong hộp thoại. Nếu có dòng nhận một phần, bật công tắc tạo backorder để hệ thống sinh phiếu chờ phần còn lại. Phiếu chuyển sang Hoàn thành, tồn kho tăng và đơn mua cập nhật “đã nhận”.' },
      { title: 'Huỷ phiếu', detail: 'Bấm Hủy phiếu (icon cấm) và xác nhận. Chỉ huỷ được phiếu chưa hoàn thành/chưa huỷ.' },
      { title: 'Trả hàng', detail: 'Trên phiếu đã hoàn thành, bấm Trả hàng, nhập số lượng trả từng dòng (không quá số đã nhập), rồi Tạo phiếu trả hàng, hệ thống mở phiếu giao trả ngược hoặc xác nhận luôn nếu bật công tắc xác nhận ngay.' }
    ],
    lifecycle: ['Nháp', 'Chờ xử lý', 'Sẵn sàng', 'Hoàn thành', 'Đã huỷ'],
    rules: [
      'Số lượng thực hiện phải từ 0 đến số lượng yêu cầu; dòng theo dõi lot/serial nhận > 0 bắt buộc nhập mã: hàng theo lô nhập một mã lô cho dòng, hàng theo số sê-ri nhập các số sê-ri trong đúng một ô của dòng, cách nhau bởi dấu phẩy hoặc khoảng trắng (mỗi số sê-ri ứng với một sản phẩm).',
      'Phiếu đã hoàn thành không sửa trực tiếp, muốn điều chỉnh phải dùng nghiệp vụ Trả hàng tạo phiếu ngược.',
      'Phiếu nhập sinh từ đơn mua không sửa nhà cung cấp/ngày/kho trên form; hàng đi ngoài đơn thì tạo tay bằng nút dấu cộng ở danh sách (đối tác tuỳ chọn).'
    ],
    limits: [
      'Chưa có đóng gói kiện chi tiết, in nhãn phiếu; phiếu nhập không giữ chỗ trước ở kho nguồn (như hệ thống tham chiếu), mã lot/serial nhập khi xác nhận phiếu nhập; giữ chỗ theo lot/serial áp ở phiếu giao/chuyển nội bộ.',
      'Chuyển kho nội bộ có trang riêng ở Kho → Chuyển kho nội bộ (cùng sườn phiếu nhập/giao, không có nút Trả hàng, đảo chuyển kho bằng phiếu ngược chiều); cần ít nhất hai kho nội bộ để tạo phiếu chuyển, hệ thống hiện có WH / Stock và WH / Stock / N12 Putaway Bin (tạo 2026-12-27 giống hệ thống tham chiếu), bấm dấu cộng ở danh sách để chọn kho nguồn/đích và dòng hàng. Kể sâu ý nghĩa, giữ chỗ, liên quan putaway/giao hàng ở Chuyển kho nội bộ và Luồng L.'
    ],
    prerequisites: ['Phần lớn phiếu nhập sinh tự động khi đơn mua được xác nhận/phê duyệt; phiếu tạo tay ở danh sách không cần đơn mua. Cần tồn kho đích còn trống để nhập hàng vào đúng kho.'],
    outcome: 'Xác nhận phiếu ghi tăng tồn kho ở kho đích, cộng số đã nhận lên đơn mua và có thể sinh phiếu chờ (backorder) cho phần chưa nhập. Chỉ phần đã nhập thực tế mới lập được hoá đơn mua. Phiếu đã hoàn thành không sửa trực tiếp được, sửa sai bằng nghiệp vụ Trả hàng tạo phiếu giao trả ngược.',
    actions: [
      { status: 'Nháp / Chờ xử lý / Sẵn sàng', actions: 'Sửa số “Đã thực hiện” và lot/serial ngay trên bảng dòng • Xác nhận phiếu • Huỷ phiếu' },
      { status: 'Hoàn thành', actions: 'Trả hàng (tạo phiếu giao trả ngược, mở luôn hoặc xác nhận luôn nếu bật công tắc), không sửa số lượng trực tiếp' },
      { status: 'Đã huỷ', actions: 'Chỉ xem, không nhập/ghi tồn được nữa' }
    ],
    fields: [
      { name: 'Số lượng yêu cầu và Đã thực hiện', detail: '“Đã thực hiện” mặc định bằng yêu cầu, sửa xuống khi nhận thiếu (để trống hoặc 0 là chưa xử lý dòng đó trong lần này). Không vượt quá số lượng yêu cầu.' },
      { name: 'Lot / Serial', detail: 'Chỉ hiện ô nhập với sản phẩm bật theo dõi: theo lô nhập một mã lô; theo số sê-ri nhập các số trong đúng một ô, cách nhau bằng dấu phẩy hoặc khoảng trắng. Dòng có thực hiện lớn hơn 0 mà thiếu mã sẽ bị chặn khi xác nhận.' },
      { name: 'Nhà cung cấp, Đơn mua, Kho nguồn/đích, Ngày dự kiến', detail: 'Đều chỉ đọc trên form vì phiếu sinh từ đơn mua. Bấm số Đơn mua để mở chi tiết đơn gốc; trường “Phiếu gốc” xuất hiện khi đây là phiếu chờ hoặc phiếu trả của một phiếu trước.' },
      { name: 'Tab Thông tin khác', detail: 'Loại phiếu, trạng thái, đặc tính phiếu (thường/backorder/trả hàng) và các ngày, chỉ đọc, giúp phân biệt phiếu gốc với phiếu chờ/phiếu trả phát sinh sau.' }
    ],
    examples: [
      'Nhận thiếu một phần: sửa “Đã thực hiện” xuống số thật, khi xác nhận bật “tạo phiếu chờ cho phần chưa thực hiện”, phần còn thiếu tự thành phiếu nhập chờ riêng để nhập tiếp sau.',
      'Nhập nhầm số lượng khi phiếu đã Hoàn thành: không sửa trực tiếp được, dùng Trả hàng trên phiếu đó để đưa hàng ngược lại nhà cung cấp bằng phiếu giao trả.',
      'Mở phiếu thấy thiếu dòng hàng hoặc thiếu dữ liệu bất thường: liên hệ quản trị hệ thống kiểm tra lại dữ liệu phiếu, đừng tự nhập bù bằng bút toán kho vì sẽ làm lệch tồn.'
    ],
    related: ['F-17', 'F-20', 'F-10']
  },

  // ── Bán hàng & xuất kho ────────────────────────────────────────────────────
  {
    code: 'F-18',
    anchor: 'bao-gia',
    title: 'Báo giá (đơn bán)',
    icon: 'tabler-tag',
    route: '/sales/quotations',
    menuPath: 'Bán hàng → Báo giá',
    purpose:
      'Quản lý báo giá/đơn bán hàng: từ báo giá nháp gửi khách hàng, xác nhận thành đơn bán, sinh phiếu giao hàng và hoá đơn bán hàng (INV). Dòng phân mục/ghi chú và dòng tuỳ chọn được giữ nguyên không sửa trên form.',
    when: ['Cần báo giá cho khách hàng một lô hàng/dịch vụ', 'Khách đồng ý và cần chốt thành đơn bán để giao hàng', 'Cần lập hoá đơn bán từ đơn đã xác nhận'],
    steps: [
      { title: 'Tạo báo giá', detail: 'Bấm Tạo mới, chọn Khách hàng (bắt buộc) và Ngày đặt hàng, thêm dòng sản phẩm (số lượng; đơn giá để trống hệ thống sẽ lấy theo bảng giá/giá niêm yết), chọn thuế bán rồi bấm Lưu.' },
      { title: 'Gửi báo giá', detail: 'Bấm Gửi (icon máy bay giấy) ở bản nháp để chuyển sang “Đã gửi”.' },
      { title: 'Xác nhận đơn bán', detail: 'Bấm Xác nhận (icon tích) ở nháp/đã gửi. Đơn chuyển thành đơn bán hàng và phiếu giao hàng được sinh tự động ().' },
      { title: 'Cập nhật đơn đã xác nhận', detail: 'Bấm Đưa về báo giá để sửa lại lưới dòng (thêm dòng mới, tăng/giảm số lượng từng dòng kể cả xuống dưới đã giao/đã lập hoá đơn, xoá dòng theo ba trường hợp ở Luồng K) rồi Xác nhận lại, hệ thống tự tính lại phiếu giao/nhập theo số đặt mới, tự giữ chỗ theo tồn hiện có, và hiện lệch với gia đình hoá đơn (ô cam + nút Tạo hoá đơn) để cân bằng bằng chứng từ ròng hoặc bằng cách huỷ hoá đơn cũ lập hoá đơn mới. Kể trọn ở Luồng K, mục Cập nhật đơn sau khi đưa về báo giá và Công thức tính lại phiếu nhập/xuất.' },
      { title: 'Tạo hoá đơn bán hàng', detail: 'Trên đơn đã xác nhận còn chênh lệch với hoá đơn (kể cả đơn giảm xuống dưới đã lập hoá đơn), bấm Tạo hoá đơn bán hàng (icon hoá đơn), hệ thống tính số chênh lệch từng dòng và sinh đúng một chứng từ: hoá đơn INV khi phần đơn tăng thêm, chứng từ hoàn RINV khi tổng chênh lệch âm (mở thẳng ở trang Bút toán); một dòng tăng một dòng giảm cũng chỉ sinh một chứng từ kèm dòng lượng âm, không sinh INV+RINV cùng lúc.' },
      { title: 'Đọc ô “Đã lập hoá đơn” và khi nào nút Tạo hoá đơn hiện/ẩn', detail: 'Ô này là phép cộng theo từng hoá đơn trong gia đình gắn với đơn (xem Luồng K, Cách đọc trang đơn): cam và nút cùng quyết định bởi phép so lưới ròng với tổng số đặt của gia đình khi lưới đã tải (trước đó dùng số lưu riêng/trạng thái hiệu lực), và nút chỉ hiện ở đơn đã xác nhận. Cột Đã giao không tham gia phép so này. Số tiền mỗi lần bấm Tạo hoá đơn lại tính theo mốc chính sách của từng sản phẩm, khi mọi dòng đã khớp mốc (số dư xem trước bằng 0) nút khóa kèm lý do ở tooltip thay vì bấm vào mới báo hết lượng.' },
      { title: 'Huỷ / Đặt lại / Xoá', detail: 'Bấm Hủy và xác nhận để huỷ; đơn đã huỷ có thể Đặt lại báo giá để sửa lại, hoặc Xoá hẳn (chỉ hiện với báo giá nháp/đã huỷ).' }
    ],
    lifecycle: ['Báo giá (nháp)', 'Đã gửi', 'Đơn bán hàng (đã xác nhận)', 'Đã huỷ'],
    rules: [
      'Chỉ sửa được ở nháp/đã gửi; thuế trên dòng phải là thuế bán hàng, hệ thống tính lại thuế/tổng khi lưu.',
      'Dòng section/note chỉ hiển thị chữ; dòng tuỳ chọn gắn chip “Tuỳ chọn” và không sửa trực tiếp trên form này.',
      'Tab Thông tin khác có công tắc Yêu cầu thanh toán/Yêu cầu chữ ký và ghi chú, chỉ sửa được ở nháp/đã gửi.',
      'Tab “Chứng từ liên quan” liệt kê hoá đơn bán và phiếu giao hàng, bấm dòng để mở chứng từ tương ứng.'
    ],
    limits: [
      'Chưa có chọn bảng giá trên form, chọn người bán/đội bán, giảm giá trên dòng, điều kiện thanh toán.',
      'Huỷ đơn đã xác nhận không huỷ kèm phiếu giao đã tạo.',
      'Dòng hoá đơn liên quan sửa được khi hoá đơn còn Nháp ở tab “Chi tiết hoá đơn” của chính hoá đơn đó (xem Hoá đơn bán hàng qua Bút toán), sửa hoá đơn không tự sửa số đã giao trên đơn này.'
    ],
    prerequisites: ['Khách hàng, sản phẩm kèm giá bán và thuế bán phải đã có trong dữ liệu hệ thống để chọn. Hàng lưu kho sắp giao cần có tồn kho (kiểm tra ở Sản phẩm) vì giao hàng sẽ bị chặn khi thiếu tồn.'],
    outcome: 'Khi báo giá được Xác nhận thành đơn bán, hệ thống tự sinh Phiếu giao hàng chờ kho giao thực tế (chỉ dòng hàng lưu kho mới sinh dòng giao; dòng phân mục/ghi chú và dòng tuỳ chọn không tạo dòng giao) và giữ trước phần tồn kho hiện có cho từng dòng. Hoá đơn bán lập từ đơn theo số dư hiện tại của cả gia đình hoá đơn theo chính sách từng sản phẩm (theo số đặt hoặc theo đã giao), xem Luồng K.',
    actions: [
      { status: 'Báo giá (nháp)', actions: 'Lưu • Gửi báo giá • Xác nhận đơn hàng • Huỷ • Xoá hẳn (được xoá ngay ở nháp)' },
      { status: 'Đã gửi', actions: 'Lưu • Xác nhận đơn hàng • Huỷ' },
      { status: 'Đơn bán hàng (đã xác nhận)', actions: 'Tạo hoá đơn bán hàng (khi còn chênh lệch đơn↔hoá đơn theo lưới gia đình, xem Luồng K) • Đưa về báo giá để sửa dòng (thêm/tăng/giảm/xoá dòng) rồi Xác nhận lại, hệ thống tự tính lại phiếu giao và hiện lệch hoá đơn để cân bằng • Huỷ (chỉ khi chưa giao/nhập thực và hoá đơn chưa có thanh toán)' },
      { status: 'Đã huỷ', actions: 'Đặt lại báo giá để làm lại • Xoá hẳn' }
    ],
    fields: [
      { name: 'Khách hàng', detail: 'Bắt buộc. Thuế trên từng dòng được ánh xạ lại theo cấu hình của khách hàng khi lưu nên thuế có thể tự đổi sang mức tương đương, đó là đúng quy tắc theo cấu hình đối tác.' },
      { name: 'Ngày đặt hàng và Hiệu lực đến', detail: 'Hiệu lực đến là hạn báo giá còn giá trị; ô này ẩn khi báo giá đã thành đơn bán. Sửa được ở nháp/đã gửi.' },
      { name: 'Dòng sản phẩm', detail: 'Sản phẩm, mô tả, số lượng, đơn giá (để trống được, hệ thống lấy giá theo bảng giá cấu hình nếu truyền kèm, không thì giá niêm yết của sản phẩm), thuế bán (chỉ thuế bán hàng, đã lọc sẵn phía bán). Cột Đã giao/Đã lập hoá đơn chỉ đọc cho biết tiến độ của đơn.' },
      { name: 'Dòng phân mục/ghi chú và dòng Tuỳ chọn', detail: 'Dòng phân mục/ghi chú chỉ hiển thị chữ để trình bày báo giá; dòng tuỳ chọn gắn chip “Tuỳ chọn” và không sửa trực tiếp trên form này (giữ nguyên giá trị đã có khi lưu cả đơn).' },
      { name: 'Tab Thông tin khác', detail: 'Công tắc Yêu cầu thanh toán và Yêu cầu chữ ký, Ghi chú (chỉnh được ở nháp/đã gửi); Trạng thái hoá đơn và trạng thái giao hàng chỉ đọc để theo dõi tiến độ.' },
      { name: 'Tab Chứng từ liên quan', detail: 'Liệt kê hoá đơn bán và phiếu giao hàng của đơn; bấm dòng hoá đơn mở chứng từ ở trang Bút toán, bấm dòng phiếu giao mở chi tiết phiếu đúng loại.' }
    ],
    examples: [
      'Bấm Tạo hoá đơn bán hàng nhưng báo hết lượng để lập: mọi dòng đã khớp mốc chính sách của nó (theo số đặt hoặc theo đã giao tuỳ sản phẩm) theo lưới chứng từ thật, với sản phẩm theo đã giao, hãy giao hàng trước; với sản phẩm theo số đặt (đa số hàng bán) thì chưa giao vẫn lập được tới toàn bộ số đặt chưa lập.',
      'Báo giá nháp lập nhầm không cần nữa: xoá được ngay ở nháp (khác đơn mua phải huỷ trước mới xoá), hoặc bấm Huỷ để giữ lại vết đã huỷ.',
      'Đơn giá để trống mà tổng vẫn lên số: hệ thống đã tự lấy giá niêm yết/bảng giá của sản phẩm, muốn giá riêng cho khách thì nhập tay đơn giá trên dòng trước khi Gửi.'
    ],
    impacts: [
      'Phiếu giao hàng: xác nhận đơn tự sinh phiếu giao và giữ chỗ theo tồn hiện có, thiếu tồn một phần vẫn giao phần đã giữ và tạo phiếu chờ (backorder) cho phần còn lại; chỉ bị chặn khi cố giao quá phần giữ cộng tồn tự do. Đơn hiện trạng thái đã giao tương ứng.',
      'Hoá đơn bán hàng (chi tiết ở Bút toán): Tạo hoá đơn bán tính số dư từng dòng theo chính sách hoá đơn của sản phẩm (theo số đặt hoặc theo đã giao) so với lượng đã lập theo lưới chứng từ thật của đơn; hoá đơn không đổi tồn kho hay lượng đã giao.',
      'Sản phẩm và Thuế: giá bán/thuế bán mặc định của dòng đơn lấy từ sản phẩm lúc lập đơn, đổi giá bán ở sản phẩm không đổi các báo giá đã lập trước đó.',
      'Thu tiền: hoá đơn bán đã ghi sổ là đầu vào để tạo chứng từ thu tiền khách hàng; đối soát đủ thì hoá đơn chuyển Đã thanh toán.'
    ],
    scenario:
      'Ví dụ luồng bán: báo giá gồm 25 Laptop (14.000.000/chiếc) và 47 Ram (4.800.000/chiếc), thuế GTGT theo dòng hàng → Xác nhận thành đơn bán, hệ thống sinh Phiếu giao hàng. Giao đủ và xác nhận phiếu (tồn kho bị trừ) → Tạo hoá đơn bán sinh INV nháp trước thuế 575.600.000, thuế 86.888.000, tổng cộng 662.488.000 mở ở trang Bút toán → Ghi sổ INV → khách trả đủ qua Chứng từ thanh toán đối soát trọn, INV chuyển Đã thanh toán. Nếu kho chỉ giao được một phần, hoá đơn vẫn lập tới toàn bộ số đặt chưa lập với các sản phẩm theo số đặt như Laptop/Ram ở ví dụ này, còn phần chưa giao chờ backorder để giao tiếp.',
    related: ['F-20', 'F-22', 'F-10', 'F-08', 'F-04']
  },
  {
    code: 'F-20',
    anchor: 'giao-hang',
    title: 'Giao hàng',
    icon: 'tabler-logout',
    route: '/warehouse/deliveries',
    menuPath: 'Kho → Giao hàng',
    purpose:
      'Xử lý phiếu giao hàng sinh tự động từ đơn bán đã xác nhận (hoặc tạo tay cho hàng đi ngoài đơn): nhập số lượng đã giao thực tế từng dòng (kèm lot/serial nếu theo dõi), xác nhận để trừ tồn kho, hoặc huỷ/trả hàng.',
    when: ['Cần xuất hàng giao cho khách theo đơn bán', 'Giao thiếu một phần và cần phiếu chờ phần còn lại', 'Khách trả lại hàng đã giao'],
    steps: [
      { title: 'Mở phiếu giao', detail: 'Tìm theo số phiếu/khách hàng, lọc trạng thái và khoảng ngày dự kiến rồi bấm vào dòng. Cột Đơn bán mở thẳng chi tiết Báo giá. Hàng đi ngoài đơn bán: bấm nút dấu cộng ở thanh công cụ → hộp Tạo phiếu giao thủ công (chọn khách hàng nếu cần, thêm dòng hàng + số lượng) → hệ thống giữ chỗ phần tồn tự do hiện có và mở thẳng phiếu vừa tạo; phiếu này không gắn đơn bán nên xác nhận không đổi số đã giao của đơn nào.' },
      { title: 'Nhập số đã giao thực tế', detail: 'Ở tab Chứng từ, cột Đã thực hiện mặc định bằng số đã giữ chỗ ở kho nguồn (cột Giữ chỗ ngay bên trái) cho cả hàng thường lẫn hàng theo dõi lot/serial; ô Lot/Serial đã điền sẵn các lot/serial đã giữ. Sửa xuống khi giao ít hơn. Gõ quá phần giữ cộng tồn tự do (theo từng lot với hàng có theo dõi) sẽ bị chặn.' },
      { title: 'Kiểm tra giữ chỗ khi hàng về', detail: 'Hàng nhập về tự giữ tiếp cho mọi phiếu mở ngay khi phiếu nhập được xác nhận (thứ tự phiếu cũ nhất trước); cần giữ chủ động thì bấm Kiểm tra giữ chỗ (icon làm mới) trên từng phiếu, hệ thống giữ thêm từ tồn tự do hiện có cho các dòng còn thiếu rồi tải lại phiếu; dòng giữ thiếu hiện cảnh báo “Không có hàng”. Danh sách Giao hàng có nút giữ chỗ cho tất cả phiếu mở một lần.' },
      { title: 'Xác nhận phiếu', detail: 'Bấm Xác nhận phiếu (icon tích) và xác nhận. Tồn kho nguồn bị trừ đúng số giao, đơn bán cập nhật đã giao một phần/toàn bộ; giao một phần sẽ tạo backorder nếu bật tuỳ chọn.' },
      { title: 'Huỷ phiếu', detail: 'Bấm Hủy phiếu và xác nhận, phần đã giữ chỗ được giải phóng trở lại tồn kho cho phiếu khác. Phiếu đã Hoàn thành không huỷ được: sửa sai bằng Trả hàng.' },
      { title: 'Trả hàng từ khách', detail: 'Trên phiếu đã giao, bấm Trả hàng, nhập số lượng trả từng dòng rồi tạo phiếu trả, hệ thống mở phiếu nhập trả về kho.' }
    ],
    lifecycle: ['Nháp', 'Chờ xử lý', 'Sẵn sàng', 'Hoàn thành', 'Đã huỷ'],
    rules: [
      'Số đã giao không vượt quá yêu cầu và không vượt tồn tự do cộng phần giữ của chính dòng ở kho nguồn (phần giữ của phiếu khác không bị giao chồng).',
      'Dòng theo dõi lot/serial phải nhập mã lô/serial khi giao > 0.',
      'Xác nhận giao hàng không tự động tạo hoá đơn bán, hoá đơn tạo từ đơn bán ở Báo giá (đơn bán).'
    ],
    limits: [
      'Chưa có chọn đơn vị vận chuyển/phương thức giao, ký nhận giao hàng, phí vận chuyển trên form.',
      'Giữ chỗ tính theo đúng kho nguồn của phiếu: hàng đang ở bin/kho nội bộ khác không tự được phiếu giao này giữ, chuyển hàng về kho nguồn bằng Chuyển kho nội bộ trước khi cần giao từ kho đó.'
    ],
    prerequisites: ['Phần lớn phiếu giao sinh tự động khi đơn bán được xác nhận; phiếu tạo tay ở danh sách không cần đơn bán. Hàng phải có tồn kho ở kho nguồn, kể cả hàng theo lô phải có sẵn mã lô đó trong kho.'],
    outcome: 'Xác nhận phiếu trừ tồn kho ở kho nguồn, cộng số đã giao lên đơn bán và có thể sinh phiếu chờ cho phần chưa giao; phần giữ chỗ tiêu thụ trọn theo dòng được giao. Giao hàng xong không tự tạo hoá đơn, hoá đơn lập riêng từ đơn bán theo số dư hiện tại của gia đình (xem Luồng K). Phiếu đã giao không sửa trực tiếp được, sửa sai bằng Trả hàng tạo phiếu nhập trả ngược.',
    impacts: [
      'Chuyển kho nội bộ: phiếu chuyển và phiếu giao cùng giữ chỗ từ một quỹ tồn tự do ở kho nguồn theo thứ tự sinh phiếu trước giữ trước, chuyển hàng sang bin/kho khác có thể làm phiếu giao thiếu giữ (cảnh báo Không có hàng), giao xong thì phiếu chuyển chờ phải đợi hàng về; hàng chuyển vào một kho đích sẽ tự được giữ tiếp cho phiếu giao đang mở lấy hàng từ đúng kho đích đó ngay khi phiếu chuyển được xác nhận. Hàng nằm ở bin con (ví dụ N12) không tự thành tồn giữ của phiếu giao lấy từ kho cha Stock, muốn giao thì chuyển hàng về Stock trước.',
      'Phiếu nhập kho: nhập hàng về làm tăng tồn tự do rồi tự giữ tiếp cho mọi phiếu giao/chuyển đang mở; quy tắc putaway có thể đưa hàng nhập thẳng vào bin đích, còn thiếu quy tắc thì dùng chuyển kho nội bộ để đưa hàng vào bin sau khi nhập.',
      'Sản phẩm: giao hàng trừ tồn thật ở kho nguồn; tổng tồn ở Sản phẩm cộng mọi kho nội bộ nên chuyển nội bộ không đổi con số này, phân biệt tồn theo đúng vị trí phải nhìn phiếu kho và phần Giữ chỗ trên từng phiếu.'
    ],
    actions: [
      { status: 'Nháp / Chờ xử lý / Sẵn sàng', actions: 'Sửa số đã giao và lot/serial ngay trên bảng dòng • Xác nhận phiếu • Huỷ phiếu (giải phóng chỗ giữ hàng nếu có)' },
      { status: 'Hoàn thành', actions: 'Trả hàng (tạo phiếu nhập trả về kho, mở luôn hoặc xác nhận luôn nếu bật công tắc)' },
      { status: 'Đã huỷ', actions: 'Chỉ xem, không giao/trừ tồn được nữa' }
    ],
    fields: [
      { name: 'Số lượng yêu cầu, Giữ chỗ và Đã thực hiện (đã giao)', detail: 'Giữ chỗ = số phiếu đang giữ ở kho nguồn (đọc từ tồn kho đã giành trước cho phiếu này); hàng theo dõi lot/serial được giữ theo từng lot/serial ngay khi phiếu sinh ra. Đã thực hiện mặc định bằng Giữ chỗ ở phiếu giao, sửa xuống khi giao ít hơn (để trống hoặc 0 là chưa giao dòng đó trong lần này). Không vượt quá yêu cầu và tồn tự do + phần giữ của chính dòng.' },
      { name: 'Lot / Serial', detail: 'Chỉ hiện ô nhập với sản phẩm bật theo dõi: theo lô nhập một mã lô phải còn tồn trong kho; theo số sê-ri nhập các số trong đúng một ô, cách nhau bằng dấu phẩy hoặc khoảng trắng.' },
      { name: 'Khách hàng, Đơn bán, Kho nguồn/đích, Ngày dự kiến', detail: 'Đều chỉ đọc vì phiếu sinh từ đơn bán. Bấm số Đơn bán để mở chi tiết đơn gốc; trường “Phiếu gốc” xuất hiện khi đây là phiếu chờ/phiếu trả của một phiếu trước.' },
      { name: 'Tab Thông tin khác', detail: 'Loại phiếu, trạng thái, đặc tính phiếu (thường/backorder/trả hàng) và các ngày, chỉ đọc.' }
    ],
    examples: [
      'Xác nhận giao bị chặn vì thiếu tồn: giảm số đã giao xuống bằng tồn hiện có trên Sản phẩm, giao tiếp phần còn lại bằng phiếu chờ sau khi đã nhập thêm hàng.',
      'Khách trả lại hàng đã giao: dùng Trả hàng trên phiếu giao đã hoàn thành để tạo phiếu nhập trả đưa hàng về kho, không sửa số trên phiếu giao cũ.',
      'Giao một phần rồi muốn giao nốt: khi xác nhận lần đầu hãy bật tạo phiếu chờ; phần còn lại nằm trên phiếu chờ riêng, mở phiếu đó và giao tiếp như bình thường.'
    ],
    related: ['F-18', 'F-19', 'F-10']
  },
  {
    code: 'F-37',
    anchor: 'chuyen-kho-noi-bo',
    title: 'Chuyển kho nội bộ',
    icon: 'tabler-exchange',
    route: '/warehouse/internal-transfers',
    menuPath: 'Kho → Chuyển kho nội bộ',
    purpose:
      'Chuyển hàng giữa các vị trí kho nội bộ trong cùng công ty bằng phiếu chuyển kho nội bộ (số WH/INT/…): chọn kho nguồn và kho đích, hệ thống giữ chỗ ở kho nguồn ngay khi tạo phiếu, rồi khi xác nhận sẽ trừ tồn ở kho nguồn và cộng tồn ở kho đích. Ý nghĩa cốt lõi: đây là thao tác ĐỔI NƠI LƯU chứ không đổi chủ sở hữu, hàng vẫn là của công ty, không bán cho ai, không mua thêm từ ai, không có đối tác và không gắn đơn mua/đơn bán nào; tổng tồn kho của công ty không đổi, chỉ phân bổ tồn theo từng vị trí kho thay đổi. Trong hệ thống phiếu kho, phiếu nhập đưa hàng TỪ NGOÀI vào kho, phiếu giao đưa hàng TỪ KHO ra ngoài, còn chuyển kho nội bộ là đường duy nhất đưa hàng TỪ KHO NÀY SANG KHO NỘI BỘ KHÁC, dùng khi cần gom hàng về một kho để giao, đưa hàng vào bin/khu vực trữ riêng, tách hàng theo khu vực sử dụng, hoặc chuyển lại hàng đã để sai vị trí.',
    when: [
      'Hàng đã nhập vào kho chính nhưng cần đưa một phần vào bin/khu vực trữ riêng (ví dụ N12 Putaway Bin) để lưu trữ, gom nhóm hoặc chờ xử lý tiếp',
      'Hàng đang ở kho/bin này nhưng cần chuyển về kho/bin khác để giao bán, cấp phát nội bộ, kiểm kê hoặc sửa chữa',
      'Cần chuyển bù phần còn thiếu sau khi một phiếu chuyển mới thực hiện được một phần, hoặc đảo lại một lần chuyển đã làm bằng phiếu ngược chiều'
    ],
    steps: [
      { title: 'Chuẩn bị trước: cần ít nhất hai kho nội bộ', detail: 'Mỗi vị trí kho nội bộ là một bản ghi kho có loại “nội bộ” trong dữ liệu nền (hệ thống hiện có WH / Stock và WH / Stock / N12 Putaway Bin, kho thứ hai được tạo ngày 2026-12-27 cho khớp hệ thống tham chiếu). Chuyển kho nội bộ chỉ chạy giữa hai vị trí nội bộ KHÁC nhau: nguồn và đích trùng nhau hoặc một phía không phải kho nội bộ đều bị chặn. Nếu hệ thống chỉ còn một kho nội bộ, hộp tạo phiếu hiện cảnh báo rõ số kho hiện có, hãy liên hệ quản trị thêm kho nội bộ ở dữ liệu nền trước (trang này không có nút tạo kho), đừng cố tạo phiếu nguồn = đích.' },
      { title: 'Tạo phiếu chuyển (dấu cộng ở danh sách)', detail: 'Ở danh sách Chuyển kho nội bộ, bấm dấu cộng → hộp “Tạo phiếu chuyển kho nội bộ”: chọn Kho nguồn và Kho đích (chỉ liệt kê kho nội bộ), Ngày dự kiến tuỳ chọn (để trống hệ thống lấy thời điểm tạo), thêm từng dòng hàng (Sản phẩm bắt buộc, Số lượng lớn hơn 0 bắt buộc, Diễn giải tuỳ chọn; Thêm dòng/Xoá dòng ngay trong hộp) → Tạo phiếu. Hệ thống mở thẳng chi tiết phiếu vừa tạo (số WH/INT/…). Ngay ở bước tạo này, hàng đã được giữ chỗ tại kho nguồn theo đúng cơ chế phiếu giao: giữ đủ thì phiếu Sẵn sàng, giữ một phần thì phiếu vẫn Sẵn sàng nhưng dòng hiện “Giữ một phần” kèm cảnh báo Không có hàng, chưa giữ được gì thì phiếu ở Chờ xử lý.' },
      { title: 'Rà soát phần đã giữ chỗ và số thực chuyển', detail: 'Ở chi tiết, cột Giữ chỗ ngay bên trái “Đã thực hiện” cho biết phiếu đang giữ bao nhiêu ở kho nguồn; ô Đã thực hiện mặc định bằng đúng số đã giữ (kể cả 0 khi chưa giữ được hàng nào). Sửa số thực chuyển xuống nếu chỉ chuyển một phần; với hàng theo dõi lot/serial, ô Lot/Serial đã điền sẵn các lot/serial đã giữ, sửa khi cần đổi lot chuyển, serial nhập các số cách nhau bằng dấu phẩy/khoảng trắng (mỗi số một chiếc). Thiếu hàng thì bấm Kiểm tra giữ chỗ (icon làm mới) để giữ thêm từ tồn tự do hiện có ở kho nguồn sau khi hàng đã về; danh sách cũng có nút giữ chỗ cho tất cả phiếu mở một lần. Lưu ý phần giữ của phiếu chuyển nội bộ tranh tồn tự do với phiếu giao: phiếu nào sinh trước được giữ trước, nhìn cảnh báo Không có hàng (giữ x/y) là biết còn thiếu bao nhiêu.' },
      { title: 'Xác nhận phiếu để chuyển tồn thật', detail: 'Bấm Xác nhận phiếu (icon tích) và xác nhận trong hộp thoại. Nếu có dòng chỉ chuyển được một phần, bật công tắc tạo phiếu chờ (backorder) để phần còn lại thành một phiếu chuyển riêng chờ hàng về rồi chuyển tiếp. Sau xác nhận: tồn ở kho nguồn giảm, tồn ở kho đích tăng đúng số thực chuyển, ngay trong cùng lần xác nhận, hệ thống còn tự giữ tiếp hàng mới về đích cho các phiếu đang mở cần hàng từ chính kho đích đó (ví dụ phiếu giao lấy hàng từ kho đích). Phiếu chuyển sang Hoàn thành; nếu có backorder, thông báo sẽ nêu tên phiếu chờ vừa sinh.' },
      { title: 'Huỷ phiếu khi không chuyển nữa', detail: 'Phiếu còn mở (chưa Hoàn thành) bấm Huỷ phiếu và xác nhận: phần đã giữ chỗ ở kho nguồn được giải phóng trở lại tồn tự do và hệ thống giữ tiếp cho các phiếu mở khác theo thứ tự cũ nhất trước. Phiếu đã Hoàn thành không huỷ/sửa trực tiếp được.' },
      { title: 'Đảo chiều khi chuyển nhầm', detail: 'Phiếu chuyển nội bộ đã Hoàn thành KHÔNG có nút Trả hàng như phiếu nhập/giao và không sửa trực tiếp được. Muốn đưa hàng ngược lại: bấm dấu cộng tạo một phiếu chuyển mới với kho nguồn/đích hoán đổi đúng hai đầu của phiếu cũ (phiếu mới nhận số WH/INT/… riêng) rồi xác nhận như bình thường, tồn kho trở về nguyên trạng theo đúng chiều ngược, còn lịch sử cả hai lần chuyển vẫn tra cứu được riêng.' }
    ],
    lifecycle: ['Nháp', 'Chờ xử lý', 'Sẵn sàng', 'Hoàn thành', 'Đã huỷ'],
    rules: [
      'Kho nguồn và kho đích bắt buộc khác nhau và đều là kho nội bộ; tạo phiếu cần ít nhất một dòng, mỗi dòng chọn sản phẩm có sẵn trong hệ thống và số lượng lớn hơn 0, các chặn này áp ở cả giao diện lẫn hệ thống nền, gọi thẳng cũng không qua được.',
      'Số thực chuyển không vượt số lượng yêu cầu và không vượt tồn tự do cộng phần giữ của chính dòng tại đúng kho nguồn (theo từng lot với hàng có theo dõi lot/serial); phần giữ của phiếu khác không bị chuyển chồng. Gõ quá mức này bị chặn cứng kèm thông báo thiếu tồn, hệ thống không cho tồn kho xuống âm bằng phiếu chuyển nội bộ.',
      'Xác nhận phiếu chuyển nội bộ CHỈ đổi vị trí của hàng: không đổi tổng tồn kho của công ty, không đổi số đã giao hay đã nhận trên bất kỳ đơn nào, không tạo hoá đơn/thanh toán nào và, với các kho nội bộ thông thường, không sinh bút toán định giá tại thời điểm xác nhận. Tiền và công nợ không liên quan gì tới phiếu này.',
      'Hàng theo dõi lot/serial được giữ theo từng lot/serial ngay khi tạo phiếu (thứ tự xuất kho trước vào trước) và phải chuyển đúng lot/serial còn tồn ở kho nguồn; dòng có thực chuyển lớn hơn 0 mà thiếu mã lot/serial sẽ bị chặn khi xác nhận.',
      'Phiếu đã Hoàn thành là lịch sử vật lý đã ghi: không sửa số lượng trực tiếp và không có nút Trả hàng, đưa hàng ngược lại bằng phiếu chuyển ngược chiều mới; phiếu còn mở mới huỷ được (huỷ thì nhả giữ chỗ).',
      'Hàng được chuyển vào một bin/kho con thì nằm ở đúng vị trí đó: phiếu giao lấy hàng từ kho nguồn Stock không tự lấy hàng đang để ở bin con N12, muốn giao hàng đó thì chuyển nó về Stock trước (hoặc tạo phiếu giao từ đúng kho chứa hàng khi chức năng đó cho phép nguồn tương ứng). Tổng tồn ở Sản phẩm vẫn tính cả hàng ở mọi kho nội bộ nên con số tổng không đổi, đừng kết luận “hàng vẫn giao được như cũ” chỉ vì tổng tồn không đổi.'
    ],
    limits: [
      'Chưa có màn hình quản lý kho nội bộ/kho tổng/quy tắc đưa hàng vào bin (putaway) trên giao diện: vị trí kho do quản trị khai báo ở dữ liệu nền (loại nội bộ, kho cha, kho tổng gắn kèm); thiếu kho nội bộ thứ hai thì liên hệ quản trị thay vì tìm nút tạo kho ở trang này.',
      'Chưa có màn hình xem tồn kho theo từng vị trí: Sản phẩm hiện tổng tồn của mọi kho nội bộ cộng lại; phân bổ theo vị trí phải đối chiếu qua lịch sử phiếu chuyển nội bộ đã Hoàn thành và số giữ/chưa giữ trên từng phiếu mở.',
      'Không sửa được kho nguồn/đích, ngày dự kiến hay dòng hàng sau khi phiếu đã tạo (muốn đổi thì huỷ phiếu mở rồi tạo lại); chưa có đóng gói kiện, in nhãn phiếu hay quét mã khi chuyển.',
      'Chuyển kho nội bộ không tự sinh từ đơn mua/đơn bán: phiếu chỉ tạo tay bằng dấu cộng ở danh sách, nhu cầu giao/nhận hàng theo đơn vẫn đi qua phiếu nhập/phiếu giao như thường lệ, phiếu này chỉ di chuyển hàng BÊN TRONG kho sau khi hàng đã vào hệ thống.'
    ],
    prerequisites: ['Ít nhất hai kho nội bộ phân biệt trong dữ liệu nền (hiện có WH / Stock và WH / Stock / N12 Putaway Bin); hộp tạo phiếu sẽ cảnh báo ngay nếu chỉ còn dưới hai kho nội bộ.', 'Sản phẩm cần chuyển là hàng lưu kho đã có tồn ở kho nguồn (kiểm tra tổng tồn ở Sản phẩm; riêng với hàng theo lot/serial phải còn đúng lot/serial đó ở kho nguồn).', 'Hệ thống nền (BE) đã chạy bản có đường tạo/xác nhận chuyển kho nội bộ; nếu trang báo lỗi kết nối hoặc gợi ý khởi động lại bản nền thì liên hệ quản trị xử lý trước khi thao tác tiếp.'],
    outcome: 'Xác nhận phiếu trừ tồn ở kho nguồn và cộng tồn ở kho đích đúng số thực chuyển (tạo quant ở đích nếu chưa có), tiêu thụ phần đã giữ của chính phiếu, có thể sinh phiếu chờ (backorder) cho phần chưa chuyển; ngay sau đó hàng ở đích tự được giữ tiếp cho các phiếu mở cần hàng từ kho đích. Tổng tồn của công ty, số đã giao/đã nhận trên đơn và mọi hoá đơn/thanh toán đều không đổi, kiểm tra lại bằng cách mở phiếu vừa Hoàn thành (ngày hoàn thành + số đã thực hiện từng dòng được ghi bền) và đối chiếu tổng tồn ở Sản phẩm trước/sau.',
    actions: [
      { status: 'Nháp / Chờ xử lý / Sẵn sàng', actions: 'Sửa số “Đã thực hiện” và lot/serial ngay trên bảng dòng • Kiểm tra giữ chỗ (giữ thêm từ tồn tự do ở kho nguồn) • Xác nhận phiếu (kèm tuỳ chọn tạo phiếu chờ khi chuyển một phần) • Huỷ phiếu (giải phóng phần đã giữ)' },
      { status: 'Hoàn thành', actions: 'Chỉ xem, không sửa số lượng và không có nút Trả hàng; muốn đưa hàng ngược lại thì tạo phiếu chuyển mới ngược chiều ở danh sách' },
      { status: 'Đã huỷ', actions: 'Chỉ xem, phần đã giữ đã được giải phóng, không chuyển tồn được nữa' }
    ],
    fields: [
      { name: 'Luồng kho (Kho nguồn → Kho đích)', detail: 'Cặp vị trí quyết định chiều chuyển của phiếu, hiện ở cột “Luồng kho” của danh sách và ô đầu tiên của tab Chứng từ ở chi tiết. Chỉ chọn được ở hộp tạo phiếu; sau khi tạo thì chỉ đọc, muốn đổi chiều phải huỷ phiếu mở tạo lại hoặc tạo phiếu ngược chiều mới.' },
      { name: 'Kho nguồn / Kho đích', detail: 'Bắt buộc ở hộp tạo phiếu, phải khác nhau và đều là kho nội bộ. Danh sách kho đích/nguồn chỉ gồm kho nội bộ nên không chuyển nhầm hàng ra kho khách hàng/nhà cung cấp bằng phiếu này được, xuất cho khách đi qua phiếu giao, nhập từ nhà cung cấp đi qua phiếu nhập.' },
      { name: 'Ngày dự kiến', detail: 'Tuỳ chọn ở hộp tạo phiếu (để trống = thời điểm tạo); dùng để lọc danh sách theo khoảng ngày dự kiến. Sau khi tạo chỉ đọc.' },
      { name: 'Số lượng yêu cầu, Giữ chỗ và Đã thực hiện', detail: 'Yêu cầu là số định chuyển lúc tạo; Giữ chỗ là phần phiếu đang giữ ở kho nguồn (tô cam khi thiếu so với yêu cầu); Đã thực hiện mặc định bằng Giữ chỗ, sửa xuống khi thực chuyển ít hơn (để trống/0 là chưa chuyển dòng đó lần này). Không vượt yêu cầu và không vượt tồn tự do cộng phần giữ của chính dòng.' },
      { name: 'Lot / Serial', detail: 'Chỉ hiện ô nhập với sản phẩm bật theo dõi: đã điền sẵn lot/serial mà phiếu đã giữ ở kho nguồn; sửa khi cần đổi lot chuyển; hàng theo số sê-ri nhập các số trong đúng một ô, cách nhau bằng dấu phẩy hoặc khoảng trắng.' },
      { name: 'Nguồn gốc', detail: 'Luôn hiện “—” ở phiếu chuyển nội bộ vì phiếu không gắn đơn mua/đơn bán nào và không có đối tác, đây là dấu hiệu nhận biết nhanh: phiếu nào có số đơn ở Nguồn gốc thì đó là phiếu nhập/giao theo đơn, không phải phiếu chuyển nội bộ.' },
      { name: 'Phiếu gốc (backorder)', detail: 'Chỉ hiện khi đây là phiếu chờ sinh từ một phiếu chuyển trước đó đã xác nhận một phần, bấm nút mở để quay lại phiếu gốc đối chiếu tổng nhu cầu hai phiếu.' }
    ],
    examples: [
      'Đưa hàng vào bin trữ: kho còn 2 sản phẩm ở WH / Stock, tạo phiếu WH/INT chuyển Stock → N12 Putaway Bin: ngay khi tạo phiếu giữ 2/2 ở Stock; xác nhận xong Stock 0 / N12 2, tổng tồn công ty vẫn 2, phiếu ngược chiều chuyển lại 2 thì tồn về nguyên trạng (kịch bản đã kiểm chứng sống trên dữ liệu tạm ngày 2026-12-27, số phiếu khi đó là WH/INT/00005 và WH/INT/00006).',
      'Chuyển thiếu hàng ở kho nguồn: cần chuyển 5 nhưng kho nguồn chỉ còn 3 chiếc tự do (phần còn lại đã bị phiếu giao giữ trước), phiếu chỉ giữ 3/5 và hiện cảnh báo Không có hàng; xác nhận chuyển 3 và bật tạo phiếu chờ, phần 2 còn lại nằm trên phiếu chờ để chuyển tiếp sau khi hàng về kho nguồn và bấm Kiểm tra giữ chỗ.',
      'Chuyển nhầm kho đã Hoàn thành: không sửa trực tiếp được và không có nút Trả hàng, tạo phiếu chuyển mới với nguồn/đích hoán đổi rồi xác nhận; hai phiếu cùng tồn tại trong lịch sử, tồn kho theo vị trí quay về đúng như trước khi chuyển nhầm.',
      'Hàng ở N12 nhưng phiếu giao từ Stock không giữ được: tổng tồn ở Sản phẩm vẫn đủ nhưng tồn tự do tại đúng Stock đã giảm vì hàng nằm ở bin con, chuyển hàng từ N12 về Stock bằng phiếu chuyển nội bộ trước, khi xác nhận phiếu chuyển xong hệ thống tự giữ tiếp cho phiếu giao đang mở lấy từ Stock.'
    ],
    impacts: [
      'Giao hàng: phiếu chuyển và phiếu giao tranh cùng một quỹ tồn tự do ở kho nguồn theo thứ tự sinh phiếu trước giữ trước, chuyển hàng đi nơi khác có thể làm phiếu giao thiếu giữ (cảnh báo Không có hàng), ngược lại giao hàng xong thì phiếu chuyển chờ phải đợi hàng về; xác nhận chuyển nội bộ xong, hàng tại kho đích tự được giữ tiếp cho các phiếu giao mở lấy từ kho đích đó.',
      'Phiếu nhập kho và quy tắc đưa hàng vào bin: nhập kho ghi hàng vào kho đích của phiếu nhập, nếu có quy tắc putaway cho sản phẩm/danh mục, hàng có thể vào thẳng bin đích (ví dụ N12) ngay khi xác nhận phiếu nhập; không có quy tắc thì hàng ở kho nhập mặc định rồi chuyển nội bộ bằng tay khi cần đưa vào bin. Hoá đơn mua không liên quan: đã nhận chỉ tăng qua phiếu nhập, chuyển nội bộ sau đó không đổi đã nhận.',
      'Sản phẩm: tổng tồn hiện có và dự kiến ở Sản phẩm không đổi qua chuyển nội bộ (hàng nội bộ → nội bộ không phải sắp nhập/sắp xuất với bên ngoài); chỉ phân bổ theo vị trí là đổi, trang Sản phẩm hiện chưa tách tồn theo từng vị trí nên đối chiếu vị trí phải qua phiếu chuyển.',
      'Đơn mua/đơn bán: phiếu chuyển nội bộ không gắn dòng đơn nào nên không đổi đã nhận/đã giao, không đổi trạng thái đơn và không phát sinh nhu cầu lập hoá đơn, sửa số lượng trên đơn rồi xác nhận lại vẫn tự tính lại phiếu nhập/giao như cũ, không đi qua trang này.',
      'Định giá/closing cuối kỳ (Luồng I): với kho nội bộ thông thường, chuyển nội bộ không sinh bút toán và giá trị tồn kho toàn công ty không đổi; chỉ khi một vị trí kho tự khai tài khoản định giá riêng thì các lệnh chuyển đã Hoàn thành kỳ này mới được hệ thống phân loại lại giữa các tài khoản trong cùng bút toán chốt cuối kỳ, dữ liệu hiện tại chưa kho nào khai riêng nên phần này bằng 0.'
    ],
    scenario:
      'Một mạch vận hành thật: hàng về kho nhập vào WH / Stock (tồn Stock tăng, đơn mua hiện đã nhận). Kho cần tách 2 chiếc sang N12 Putaway Bin để trữ riêng: tạo phiếu WH/INT/00005 Stock → N12 với 2 chiếc, phiếu tự giữ 2/2 ở Stock ngay khi tạo, xác nhận xong Stock giảm 2/N12 tăng 2, tổng tồn công ty không đổi, đơn mua và hoá đơn mua đứng yên. Vài ngày sau cần giao đúng 2 chiếc đó cho khách: vì phiếu giao giữ hàng ở đúng kho nguồn Stock nên hàng ở N12 không tự đủ điều kiện giao, kho tạo phiếu ngược WH/INT/00006 N12 → Stock, xác nhận xong hệ thống tự giữ tiếp 2 chiếc cho phiếu giao đang mở từ Stock, rồi giao và xác nhận phiếu giao như bình thường. Nếu trong lúc chờ hàng nhập thêm, tồn Stock bị phiếu giao giữ hết thì phiếu chuyển về Stock sẽ chỉ giữ phần còn tự do và phần thiếu đi phiếu chờ, cùng cơ chế giữ chỗ với phiếu giao, không cần kiểm tra tồn bằng tay ở ngoài hệ thống.',
    related: ['F-19', 'F-20', 'F-10', 'F-17', 'F-18']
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
      { title: 'Tạo bút toán nháp', detail: 'Bấm Tạo mới, chọn Sổ nhật ký loại Chung (general) và Ngày (bắt buộc), sổ Tiền mặt/Ngân hàng không dùng để tạo bút toán tay: muốn ghi thu/chi tiền hãy tạo Chứng từ thanh toán mới từ hoá đơn còn nợ, nhập tối thiểu 2 dòng (mỗi dòng chọn tài khoản, số tiền chỉ một phía Nợ hoặc Có), đảm bảo Tổng Nợ = Tổng Có rồi bấm Lưu. Bút toán ở trạng thái Nháp, số chứng từ được cấp khi ghi sổ.' },
      { title: 'Ghi sổ', detail: 'Trên bút toán nháp, bấm Ghi sổ (icon khoá). Nếu vừa sửa dòng, hệ thống tự lưu trước rồi mới ghi sổ. Sau ghi sổ, chứng từ được cấp số (MISC/…) và khoá sửa.' },
      { title: 'Đưa về nháp để sửa sai', detail: 'Trên chứng từ đã ghi sổ/đã huỷ, bấm Đưa về nháp (mũi tên ngược) và xác nhận. Riêng hoá đơn/bill (INV/BILL): đối soát với các chứng từ thanh toán liên quan bị gỡ trước khi về nháp, chứng từ thanh toán vẫn giữ nguyên và còn liên kết để dùng lại, nhưng hoá đơn phải Ghi sổ lại trước rồi mới gắn lại tiền bằng khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán còn dư cùng khách/cùng tài khoản, kể cả thanh toán thừa áp một phần) hoặc Thanh toán (thanh toán mới); ghi sổ lại không tự về Đã thanh toán. Bút toán tay/bút toán lương ở đường này vẫn giữ đối soát cũ, chỉ bị gỡ khi sửa số liệu nhạy cảm trên dòng đã đối soát (tài khoản/số tiền/ngày) và lưu.' },
      { title: 'Huỷ rồi xoá', detail: 'Bút toán nháp bấm Hủy (icon cấm) và xác nhận để về Đã huỷ, sau đó mới có nút Xoá (thùng rác) để xoá hẳn. Nháp chưa huỷ không xoá trực tiếp được.' },
      { title: 'Đọc khối hoá đơn (với INV/BILL)', detail: 'Mở một hoá đơn bán/mua sẽ thấy: dải băng chéo trạng thái thanh toán ở góc phải-dưới, số còn nợ/đã thanh toán, bảng Thanh toán liên quan (bấm dòng mở chứng từ thanh toán) và bảng Đơn liên quan (bấm dòng mở đơn bán/mua), cùng tab “Chi tiết hoá đơn” liệt kê dòng hàng và tổng thuế.' },
      { title: 'Sửa dòng hoá đơn nháp và đọc cảnh báo lượng', detail: 'Tab “Chi tiết hoá đơn” SỬA ĐƯỢC khi hoá đơn/bill còn Nháp: sửa/xoá dòng hàng hoá tại chỗ và sửa số lượng/đơn giá (chọn sản phẩm tự điền giá bán với INV, thuế theo chiều bán/mua; thuế của dòng đã có bị khóa không sửa được và hoá đơn đã có dòng không thêm được dòng hàng mới, muốn có hàng mới phải thêm trên đơn gốc rồi xác nhận lại), bấm Lưu dòng ở header hoặc Ghi sổ (tự lưu trước), BE tính lại thuế/tổng/dòng công nợ và sinh định giá kho lúc ghi sổ; đã ghi sổ/đã huỷ thì tab chỉ đọc. Sửa dòng không đổi tồn kho. Cảnh báo lượng hiện diện ở hai nơi (không còn dòng chữ dưới tiêu đề): dòng của đơn lệch số đặt trong bảng Đơn liên quan trên hoá đơn hiện chữ cam, và ô Đã lập hoá đơn trên trang đơn cam khi lưới hoá đơn ròng lệch tổng đặt của gia đình, cả hai chỉ so hoá đơn với số đặt, không so với đã giao/đã nhận và không chặn ghi sổ. Lưu dòng chỉ đổi chính hoá đơn, số lượng trên đơn và phiếu nhập/xuất của đơn không đổi theo hoá đơn (từ 2026-12-26 không còn tự áp phần thay đổi vào đơn); lệch đơn↔hoá đơn hiện trên trang đơn và khép lại ở đó bằng nút Tạo hoá đơn (xem Luồng K Tình huống 9); giao diện hoá đơn hiện không còn nút Hoàn trả/Thêm đơn hàng (đã tạm gỡ), trả hàng đi qua phiếu trả kho và nghiệp vụ đảo hoá đơn phía máy chủ.' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Bắt buộc có sổ + ngày; tối thiểu 2 dòng; mỗi dòng phải chọn tài khoản, số tiền không âm và chỉ đúng một phía dương; tổng Nợ phải bằng tổng Có, lỗi sẽ hiện ở dòng đỏ ngay dưới header kèm lý do cụ thể. Bút toán tay chỉ vào được sổ loại Chung; khi sửa bút toán thanh toán đã có sẵn, sổ vẫn giữ loại Ngân hàng/Tiền mặt của nó.',
      'Dòng hàng hoá của hoá đơn/bill sửa được ở tab “Chi tiết hoá đơn” khi chứng từ đang Nháp (sửa dòng gồm số lượng/đơn giá/diễn giải và xoá dòng, hệ thống tính lại thuế/tổng/công nợ; định giá kho 152/COGS chỉ sinh lúc Ghi sổ, về nháp thì bị xoá; thuế của dòng đã có bị khóa và hoá đơn đã có dòng không thêm được dòng mới, hàng mới thêm trên đơn gốc trước), đầu hoá đơn và tab “Hạng mục bút toán” vẫn chỉ đọc ở trang này. Số lượng tồn kho không bao giờ đổi qua hoá đơn, kể cả khi sửa dòng.',
      'Chỉ sửa diễn giải/đối tác/ngày đáo hạn trên dòng đã đối soát thì đối soát giữ nguyên; sửa tài khoản/số tiền/ngày thì hệ thống gỡ đối soát trước khi ghi và hoá đơn liên quan tụt trạng thái thanh toán tương ứng.',
      'Dải băng thanh toán: xám = chưa thanh toán, cam = thanh toán một phần/đang thanh toán, xanh lá = đã thanh toán. Trạng thái này chỉ suy từ đối soát thật đã có, có tiền mà chưa đối soát vẫn là “chưa thanh toán”.'
    ],
    limits: [
      'Đầu hoá đơn (đối tác/ngày/sổ) và tab “Hạng mục bút toán” vẫn chỉ đọc với INV/BILL, chỉ dòng hàng hoá sửa được khi nháp; sửa hoá đơn không đụng chứng từ gốc đơn/phiếu kho.',
      'Tuỳ chọn cột hiển thị của bảng dòng chỉ áp dụng trong phiên mở trang, chưa lưu bền vững.'
    ],
    prerequisites: ['Sổ nhật ký đích và các tài khoản dự định hạch toán phải đã có và đang sử dụng. Với hoá đơn/chứng từ thanh toán mở từ trang này, chứng từ gốc phải đã được lập từ đơn hoặc từ màn hình thanh toán tương ứng.'],
    outcome: 'Ghi sổ khoá chứng từ thành sổ chính thức và cấp số chứng từ theo sổ (ví dụ MISC/…, INV/…, BILL/…). Số liệu đã ghi sổ là căn cứ duy nhất của bốn báo cáo kế toán, chứng từ nháp không vào báo cáo. Đưa về nháp mở lại để sửa: với bút toán tay đối soát cũ vẫn giữ cho tới khi sửa số liệu nhạy cảm trên dòng đã đối soát; riêng INV/BILL đối soát với thanh toán liên quan bị gỡ trước khi về nháp và chỉ gắn lại được sau khi ghi sổ lại bằng khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút Thêm) hoặc Thanh toán (mới).',
    actions: [
      { status: 'Tạo mới chưa lưu', actions: 'Chỉ có Lưu (đĩa mềm) để thành bản nháp, nút Ghi sổ chỉ xuất hiện sau khi đã lưu nháp' },
      { status: 'Nháp (bút toán tay)', actions: 'Sửa dòng ngay trên bảng • Ghi sổ (ổ khoá, tự lưu sửa đổi trước rồi mới ghi sổ, không có nút Lưu riêng ở chế độ sửa nháp) • Huỷ (có hộp xác nhận)' },
      { status: 'Nháp (hoá đơn/chứng từ sinh tự động)', actions: 'Sửa/thêm/xoá dòng hàng ở tab “Chi tiết hoá đơn” (Lưu dòng/Ghi sổ tự lưu trước) • Ghi sổ • Huỷ được, định giá kho sinh lúc ghi sổ' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp để sửa sai (mọi loại chứng từ, gồm cả hoá đơn đã trả tiền); riêng INV/BILL sẽ gỡ đối soát thanh toán trước khi về nháp, ghi sổ lại xong gắn lại tiền cũ qua khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán) hoặc nút Thanh toán ở chi tiết hoá đơn • Hoá đơn còn nợ có thêm nút Thanh toán (tạo chứng từ thanh toán mới) và khối “Dư có chưa phân bổ” ngay dưới tổng cộng ở tab Chi tiết hoá đơn (khi có thanh toán đã ghi sổ cùng khách/cùng tài khoản phải thu còn dư chưa phân bổ)' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; nút Xoá hẳn hiện ở trang này (bút toán tay và cả INV/BILL/RINV/RBILL đã huỷ qua cùng endpoint sau rào dòng payment/đối soát sống), nháp chưa huỷ không xoá trực tiếp được' }
    ],
    fields: [
      { name: 'Thông tin chung, Sổ nhật ký, Ngày, Đối tác, Tham chiếu', detail: 'Sổ và Ngày bắt buộc. Số chứng từ được cấp khi ghi sổ, trước đó hiển thị “/”. Cột hiển thị của bảng dòng bật/tắt được bằng nút chọn cột ở ô cuối hàng tiêu đề bảng (chỉ giữ trong phiên mở trang này).' },
      { name: 'Tab Hạng mục, Tài khoản, Diễn giải, Đối tác, Ngày đến hạn, Nợ, Có', detail: 'Sửa tại chỗ khi bút toán tay đang nháp: mỗi dòng chọn tài khoản, nhập tiền đúng một phía Nợ hoặc Có, thêm/xoá dòng bằng nút trên bảng. Chân bảng luôn hiện dòng kiểm tra cân bằng Tổng Nợ = Tổng Có.' },
      { name: 'Khối hoá đơn (chỉ với INV/BILL)', detail: 'Số còn nợ (Còn phải thu với hoá đơn bán / Còn phải trả với hoá đơn mua) và Đã thanh toán chỉ đọc; bảng Thanh toán liên quan bấm dòng mở Chứng từ thanh toán; bảng Đơn liên quan bấm dòng mở đơn bán/mua gốc. Không có đơn khớp thì mục này hiện chữ nguồn hoá đơn.' },
      { name: 'Khối Thông tin hoàn trả (chỉ với INV/BILL đã có hoàn trả)', detail: 'Hiện trong tab Thông tin chung, sau một dấu ngắt phân cách với các thông tin khác phía trên, khi hoá đơn này đã có chứng từ hoàn hoặc phiếu trả kho liên quan, gồm đúng ba phần: (1) Bút toán hoàn trả tiền (chứng từ hoàn tiền gắn với từng chứng từ hoàn: số chứng từ thanh toán, ngày, sổ, chứng từ hoàn được hoàn, số tiền, đã đối soát với chứng từ hoàn, bấm dòng mở Chứng từ thanh toán; chưa hoàn tiền thì hiện dòng ghi rõ chưa có), (2) Bút toán hoàn trả hàng hoá kèm mã tài khoản (phía bán 511/33311/1311; số chứng từ hoàn, ngày, sổ, cột Dòng bút toán hiện từng tài khoản kèm Nợ/Có, tổng tiền, còn nợ, trạng thái thanh toán, bấm dòng mở chứng từ hoàn), (3) Phiếu nhập kho trả hàng liên quan với hoá đơn bán / Phiếu giao kho trả hàng liên quan với hoá đơn mua (số phiếu trả, phiếu gốc, ngày hoàn thành, bấm dòng mở phiếu trả ở Phiếu nhập kho/Giao hàng). Trên chính chứng từ hoàn, mục Hoá đơn gốc mở ngược về hoá đơn đã hoàn. Chứng từ hoàn bán hàng mang dãy số riêng RINV/… thay vì dãy hoá đơn INV/…, chứng từ hoàn mua mang RBILL/… tương ứng.' },
      { name: 'Tab Chi tiết hoá đơn (chỉ với INV/BILL)', detail: 'Bảng dòng hàng hoá (sản phẩm, số lượng, đơn vị, đơn giá, thuế, thành tiền chưa thuế) và khối tổng cộng góc phải (trước thuế, thuế, tổng cộng, đã thanh toán, còn nợ) kèm tổng tiền bằng chữ. Hoá đơn/bill NHÁP sửa được dòng tại chỗ: sửa số lượng/đơn giá/diễn giải và xoá dòng (Lưu dòng/Ghi sổ tự lưu trước); thuế của dòng đã có bị khóa, hoá đơn đã có dòng không thêm được dòng hàng mới, muốn có hàng mới, thêm sản phẩm đó trên đơn gốc (đưa về báo giá → thêm dòng → Xác nhận lại) hoặc lập hoá đơn mới từ đơn; hoá đơn chưa có dòng nào vẫn thêm được. Đã ghi sổ/đã huỷ chỉ đọc. Giao diện hoá đơn hiện không có nút Thêm đơn hàng hay Hoàn trả (đã tạm gỡ 2026-12-25), sửa lượng trên hoá đơn nháp chỉ đổi chính hoá đơn, số lượng trên đơn và phiếu kho của đơn không đổi theo hoá đơn; muốn giao/nhập thêm phần chênh thì sửa số lượng trên đơn rồi xác nhận lại, và khép lệch tiền ở trang đơn bằng nút Tạo hoá đơn (Luồng K Tình huống 9), trả hàng đi qua phiếu trả kho và nghiệp vụ đảo hoá đơn phía máy chủ.' },
      { name: 'Dải băng trạng thái thanh toán', detail: 'Dải băng chéo ở góc dưới-phải chi tiết hoá đơn: xám đậm là chưa thanh toán, cam đặc là một phần/đang thanh toán, xanh lá đặc là đã thanh toán. Trạng thái này chỉ tính từ đối soát thật đã có, có tiền mà chưa đối soát vẫn là chưa thanh toán.' }
    ],
    examples: [
      'Lưu bị chặn kèm dòng đỏ dưới tiêu đề: đọc đúng lý do được nêu (thiếu sổ/ngày, dòng chưa chọn tài khoản, tổng Nợ ≠ Có…) rồi sửa đúng điểm đó, trang này cố ý không dùng khung thông báo chung chung.',
      'Đã sửa bút toán thanh toán đã đối soát rồi lưu mà hoá đơn tụt xuống còn nợ: đúng thiết kế khi sửa tài khoản/số tiền/ngày của dòng đã đối soát (hệ thống gỡ đối soát trước khi ghi). Ghi sổ lại không tự đối soát; gắn lại tiền cũ tại khối “Dư có/Dư nợ chưa phân bổ” trên trang hoá đơn/phiếu bằng nút Thêm (màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác). Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên.',
      'Muốn xoá một bút toán nháp: trang này không cho xoá trực tiếp, hãy Huỷ trước, khi đã ở trạng thái Đã huỷ nút Xoá mới hiện (áp dụng cả bút toán tay lẫn INV/BILL đã huỷ, sau rào dòng còn gắn payment/đối soát sống).',
      'Hoá đơn đã trả tiền muốn sửa: Đưa về nháp (đối soát thanh toán bị gỡ, chứng từ thanh toán giữ nguyên) → sửa dòng ở tab “Chi tiết hoá đơn” → Ghi sổ lại, lúc này hoá đơn mới ở Đã ghi sổ chứ chưa Đã thanh toán: bấm Đối soát để gắn lại thanh toán cũ (nút chỉ hiện khi có thanh toán cũ đủ điều kiện) hoặc Thanh toán để tạo chứng từ mới; hai đường này minh bạch rõ ràng thay vì ghi sổ xong tự nhảy về Đã thanh toán.'
    ],
    impacts: [
      'Hoá đơn bán/mua: cùng là chứng từ ở trang này, chi tiết INV/BILL, trạng thái thanh toán suy từ đối soát và dải băng thanh toán đều đọc tại đây; hai trang Hoá đơn chỉ là lối vào lọc sẵn theo loại.',
      'Chứng từ thanh toán: mỗi chứng từ đã ghi sổ có bút toán thanh toán gắn kèm mở được sang trang này, sửa số liệu nhạy cảm trên bút toán đó sẽ gỡ đối soát với hoá đơn liên quan.',
      'Phiếu lương: bút toán thanh toán lương sinh khi trả hàng loạt mở được tại đây để kiểm tra dòng Nợ/Có phải trả lương trên Sổ nhật ký lương của cấu trúc.',
      'Báo cáo ở Kế toán → Báo cáo: chỉ bút toán đã ghi sổ mới vào số liệu báo cáo, xoá được một chứng từ ở đây là xoá hẳn khỏi sổ, vì vậy vòng đời xoá bắt buộc qua Đã huỷ.'
    ],
    scenario:
      'Ví dụ chuỗi mua: đơn mua P00001 đã xác nhận → nhập kho đủ → Tạo hoá đơn mua sinh BILL nháp mở ngay tại trang này kèm tab Chi tiết hoá đơn và khối Còn phải trả → Ghi sổ BILL → trả tiền ở Chứng từ thanh toán sinh bút toán thanh toán đối soát với BILL. Từ đây BILL ở trạng thái Đã thanh toán (dải băng xanh), và cùng các dòng đã ghi sổ đó cấu thành số liệu Bảng cân đối thử cuối kỳ.',
    related: ['F-22', 'F-23', 'F-21', 'F-16', 'F-07', 'F-03']
  },
  {
    code: 'F-21',
    anchor: 'chung-tu-thanh-toan',
    title: 'Chứng từ thanh toán',
    icon: 'tabler-cash-banknote',
    route: '/accounting/customer-payments',
    menuPath: 'Kế toán → Nghiệp vụ → Chứng từ thanh toán',
    purpose:
      'Quản lý chứng từ thu tiền khách hàng, chi tiền nhà cung cấp và trả lương nhân viên: tạo từ một hoá đơn đã ghi sổ còn nợ, từ nhiều hoá đơn cùng đối tác trong một chứng từ gộp với số tiền phân bổ cho từng hoá đơn, hoặc từ một phiếu lương đã xác nhận còn phải trả, lưu nháp hoặc đăng ký+ghi sổ+đối soát một bước, kèm bảng chứng từ liên quan và bút toán thanh toán sinh kèm.',
    when: ['Khách hàng trả tiền hoá đơn bán (thu tiền)', 'Cần trả tiền nhà cung cấp theo hoá đơn mua (chi tiền)', 'Cần trả lương cho nhân viên theo phiếu lương, trả một phần nhiều lần cũng được', 'Cần xem một khoản thanh toán đã gắn với hoá đơn/phiếu lương nào'],
    steps: [
      { title: 'Xem danh sách', detail: 'Tìm theo số chứng từ/đối tác, lọc Loại thanh toán (Tất cả/Thu tiền/Chi tiền), Trạng thái và khoảng ngày thanh toán. Bảng hiển thị số tiền, sổ nhật ký, trạng thái vòng đời (Nháp/Đã ghi sổ/Đã huỷ) và cột Đối soát có bốn nhãn: Đã đối soát / Đối soát một phần / Đã gỡ đối soát / Chưa đối soát, cột này mới là đáp án cho câu “khoản tiền này đã gắn vào hoá đơn/phiếu nào và còn thừa bao nhiêu để dùng tiếp”, đừng đọc nhầm nhãn Đã ghi sổ là đã gắn hết.' },
      { title: 'Tạo chứng từ từ hoá đơn', detail: 'Bấm Tạo mới, chọn Hoá đơn đã ghi sổ còn nợ (đối tác và loại thanh toán tự suy theo hoá đơn), chọn Sổ ngân hàng/tiền mặt, Ngày thanh toán; số tiền điền sẵn bằng số còn nợ, sửa xuống nếu trả một phần từng hoá đơn. Chọn được NHIỀU hoá đơn cùng một đối tác và cùng chiều thu/chi để trả gộp trong một chứng từ: mỗi hoá đơn đã chọn có một dòng “Số tiền phân bổ” riêng (điền sẵn bằng số còn nợ của hoá đơn đó, sửa xuống khi trả một phần từng hoá đơn) và ô Số tiền là tổng các dòng phân bổ.' },
      { title: 'Tạo chứng từ thanh toán lương', detail: 'Ở form tạo mới bấm nút “Thanh toán lương”, chọn Phiếu lương đã xác nhận còn phải trả (ô Đối tác hiện tên nhân viên, Loại thanh toán cố định Chi tiền, số tiền điền sẵn bằng phần còn phải trả, sửa xuống nếu trả một phần), chọn sổ và ngày như thanh toán hoá đơn. Vào từ nút “Thanh toán” ở chi tiết Phiếu lương thì phiếu được chọn sẵn. Trả trọn phần còn lại thì phiếu chuyển Đã trả; trả một phần thì phiếu vẫn chọn lại được ở lần trả tiếp theo, xem tiến độ đã trả/còn trả ở cột Thanh toán, dòng “Trạng thái thanh toán:” ngay dưới khối Thực nhận ở header chi tiết phiếu (đúng một dòng theo ba dạng: Đã thanh toán đủ {số xanh lá} / Đã thanh toán {số xanh lá}, còn lại {số cam} / Chưa thanh toán cam, tạo chứng từ bằng nút Thanh toán dưới wordmark) và bảng chứng từ trong tab Chứng từ liên quan của Phiếu lương.' },
      { title: 'Trả một phần nhiều lần cho cùng một phiếu lương', detail: 'Một phiếu lương trả dần bằng nhiều chứng từ được, giống hệt hoá đơn. Ví dụ minh họa: phiếu còn phải trả 34.722.499. Tạo chứng từ thanh toán lương 20.000.000 → Đăng ký và ghi sổ: phiếu vẫn Đã duyệt ở wordmark, dòng “Trạng thái thanh toán:” dưới Thực nhận hiện Đã thanh toán 20.000.000, còn lại 14.722.499 (cam), cột Thanh toán ở danh sách hiện Trả một phần. Lần trả tiếp theo, ô chọn Phiếu lương trong form tạo chứng từ vẫn liệt kê phiếu này kèm nhãn “Còn phải trả 14.722.499”, tạo tiếp đúng số còn lại (hoặc sửa xuống nhỏ hơn nếu tạm ứng thêm một đợt nữa) cho tới khi còn phải trả về 0 thì phiếu mới chuyển Đã trả kèm ngày trả. Khoản trả thừa so với phần còn phải trả bị chặn ngay trên form (không cho tạo chứng từ vượt), nhưng khoản tiền CŨ đã ghi sổ còn dư (ví dụ kỳ trước trả thừa, hoặc payment bị gỡ đối soát sau khi sửa phiếu) không bị chặn: mở phiếu còn nợ sẽ thấy khối “Dư có chưa phân bổ” cuối tab Chứng từ liên quan liệt kê từng khoản dư kèm số sẽ áp, bấm Thêm để áp đúng phần nhỏ hơn trong hai phía, phần thừa ở lại dòng Nợ 334* chờ phiếu sau của cùng nhân viên.' },
      { title: 'Lưu nháp hoặc Đăng ký và ghi sổ', detail: '“Lưu nháp” tạo chứng từ nháp (mã PAY… tạm): chưa sinh bút toán, chưa đổi còn nợ của hoá đơn/phiếu nào. “Đăng ký và ghi sổ” ghi sổ + đối soát luôn một bước: hoá đơn/phiếu giảm đúng số tiền (hoặc một phần), chứng từ nhận số bút toán thanh toán chính thức (ví dụ PCSH1/…, PBNK1/…). Lưu ý đường thứ ba dễ nhầm: Ghi sổ tay một chứng từ nháp cũ (nút Ghi sổ ở chi tiết) chỉ sinh bút toán tiền, KHÔNG tự đối soát, hoá đơn/phiếu vẫn chưa giảm nợ cho tới khi gắn lại bằng khối Thêm trên trang đích (đường chuẩn cho các khoản này — màn Đối soát tay chỉ còn dự phòng cho cặp dòng khác, không khuyến khích dùng thay).' },
      { title: 'Ghi sổ chứng từ nháp', detail: 'Mở chứng từ nháp, bấm Ghi sổ (icon tích) để sinh bút toán thanh toán; bấm Hủy (icon cấm) và xác nhận nếu không thanh toán nữa.' },
      { title: 'Kiểm tra liên kết', detail: 'Tab Thông tin chung hiển thị khối liên quan theo loại chứng từ: thanh toán hoá đơn hiện bảng Hoá đơn liên quan (bấm dòng mở hoá đơn ở trang Bút toán), còn thanh toán lương hiện bảng Phiếu lương liên quan (bấm dòng mở chi tiết Phiếu lương, phiếu và bút toán lương là hai chứng từ khác nhau); bên dưới là khối Bút toán thanh toán (bấm số bút toán để mở). Muốn sửa chứng từ đã ghi sổ, hãy đưa bút toán thanh toán về nháp ở trang Bút toán trước.' },
      { title: 'Xoá chứng từ đã gỡ đối soát', detail: 'Chứng từ đã ghi sổ nhưng đã bị gỡ đối soát với hoá đơn (vd sau khi sửa/huỷ bút toán thanh toán) sẽ hiện nhãn “Đã gỡ đối soát” ở cột Đối soát và banner cảnh báo ở chi tiết. Bấm nút thùng rác trên dòng (danh sách) hoặc ở header chi tiết rồi xác nhận để xoá hẳn, chứng từ còn đang đối soát thật sẽ không có nút xoá (muốn xoá phải gỡ đối soát trước ở trang Bút toán).' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Số tiền thanh toán không được vượt số còn nợ của hoá đơn (hoặc phần còn phải trả của phiếu lương); sổ phải là loại Ngân hàng/Tiền mặt.',
      'Chứng từ gộp nhiều hoá đơn: mọi hoá đơn phải cùng một đối tác và cùng chiều thu tiền hoặc cùng chiều chi tiền, mỗi dòng phân bổ không vượt số còn nợ của hoá đơn đó, một chứng từ gộp vẫn chỉ có một dòng tiền tổng và một dòng công nợ tổng trên bút toán thanh toán, tiền được đối soát vào từng hoá đơn theo đúng dòng phân bổ.',
      'Hoá đơn chỉ được chọn khi đã ghi sổ và còn nợ; phiếu lương chỉ được chọn khi đã xác nhận (validated) và còn phải trả, trả nhiều lần một phần cho tới khi trả trọn.',
      'Trạng thái thanh toán lương hiển thị ở trang Phiếu lương (cột Thanh toán: Chưa trả / Trả một phần / Đã trả), không hiển thị dạng dải băng trên bút toán như hoá đơn.',
      'Cơ chế gốc “còn nợ” và “đối soát” (đọc để hiểu mọi màn hình tiền): mỗi hoá đơn có một dòng phải thu (1311, phía Có), mỗi phiếu lương có các dòng phải trả lương (334*, phía Có trên bút toán lương SLR), mỗi chứng từ thanh toán có một dòng công nợ đối ứng (Có 1311 khi thu tiền khách, Nợ 3311 khi chi tiền nhà cung cấp, Nợ 334* khi trả lương). Hệ thống luôn suy “còn nợ” của một dòng = giá trị dòng trừ các khoản đã đối soát thật trên dòng đó tại thời điểm xem, không tin một cờ lưu sẵn nên số luôn khớp chứng từ. Đối soát là gắn một khoản tiền cụ thể của chứng từ thanh toán vào đúng một dòng nợ: mỗi lần gắn, còn nợ của cả hai dòng giảm đúng bằng số gắn, chứng từ đích hiện tiến độ tương ứng (hoá đơn: dải băng Chưa/Một phần/Đã thanh toán; phiếu lương: dòng Trạng thái thanh toán ở header). Vì cộng dồn theo từng lần gắn như vậy nên một nợ trả bằng nhiều chứng từ (cộng các khoản trả một phần) và một chứng từ trả nhiều nợ (chia khoản tiền thành các phần gắn vào từng hoá đơn) đều là chuyện bình thường của cùng một cơ chế, khác nhau chỉ ở việc tiền thật ngoài đời là một lệnh gộp hay nhiều lệnh độc lập.',
      '“Đã ghi sổ” của chứng từ thanh toán ≠ “Đã đối soát”: cột Trạng thái (Nháp/Đã ghi sổ/Đã huỷ) là vòng đời của chính chứng từ tiền; cột Đối soát mới nói tiền đã gắn vào nợ nào, Đã đối soát (không còn phần dư nào trên dòng công nợ của nó), Đối soát một phần (đã gắn một phần, còn dư áp tiếp được cho hoá đơn/phiếu sau cùng đối tác), Đã gỡ đối soát (đã ghi sổ + đã từng gắn nhưng đối soát đã bị gỡ, hiện tại gắn 0, thường sau khi hoá đơn/phiếu đưa về nháp sửa sai), Chưa đối soát (đã ghi sổ nhưng chưa gắn khoản nào). Khi chứng từ hiện Đối soát một phần, chi tiết còn nêu rõ đã đối soát bao nhiêu/tổng bao nhiêu/còn dư bao nhiêu để bạn quyết định áp tiếp ở khối “Dư có/Dư nợ chưa phân bổ” trên trang hoá đơn/phiếu đích (đường chuẩn cho các khoản này — màn Đối soát tay chỉ dự phòng cho cặp dòng khác).',
      'Thanh toán thừa có hai tình huống khác nhau, đừng nhầm: (1) Tạo chứng từ mới vượt còn nợ/còn phải trả thì bị chặn ngay (số tiền mỗi dòng phân bổ ≤ còn nợ của hoá đơn đó; số tiền trả lương ≤ còn phải trả của phiếu), hệ thống không cho sinh tiền thừa từ form tạo. (2) Khoản tiền ĐÃ ghi sổ còn dư (khách trả trước/tạm ứng chưa gắn hoá đơn nào, trả thừa hoá đơn trước còn sót, phiếu kỳ trước trả thừa cho nhân viên, payment cũ bị gỡ đối soát sau khi sửa chứng từ đích) thì không bị chặn nữa: nó hiện ở khối dư chưa phân bổ trên hoá đơn/phiếu sau cùng đối tác để bấm Thêm áp đúng min(dư tiền, còn nợ), phần thừa vẫn ở lại trên chứng từ tiền và chảy tiếp sang chứng từ đích kế tiếp. Đây chính là lý do khối dư không chặn theo độ lớn: khoản dư lớn hơn cả hoá đơn nợ hiện tại vẫn hiện trọn số dư, cột tiền hiện số sẽ áp một phần.',
      'Vì sao hoá đơn gộp được nhiều hoá đơn trong một chứng từ còn phiếu lương thì mỗi chứng từ chỉ gắn một phiếu: hoá đơn là nghĩa vụ với một khách hàng/nhà cung cấp, nhiều hoá đơn cùng một đối tác thường trả bằng đúng một lệnh chuyển tiền (như sao kê ngân hàng), khoản khách trả trước cũng phân bổ dần vào nhiều hoá đơn, nên một chứng từ phân bổ tiền vào từng hoá đơn và một hoá đơn cũng trả dần bằng nhiều chứng từ đều là thực tế dòng tiền. Còn lương là tiền trả cho từng NHÂN VIÊN vào tài khoản riêng theo từng kỳ, mỗi phiếu gắn một người nhận và một mốc kỳ; gộp nhiều nhân viên/kỳ vào một chứng từ sẽ trộn nghĩa vụ, sai bản chất lệnh trả lương và mất truy vết từng kỳ. Vì vậy ở chế độ Thanh toán lương mỗi chứng từ gắn đúng một phiếu (một phiếu vẫn trả dần bằng nhiều chứng từ như hoá đơn, tiền thừa của nhân viên tự chảy sang phiếu sau qua khối “Dư có chưa phân bổ”); trả nhiều phiếu cùng lúc bằng nút Trả lương hàng loạt vẫn sinh chứng từ riêng cho từng phiếu/dòng phải trả. Hệ thống tham chiếu cũng vậy: đăng ký thanh toán trên nhiều hoá đơn sinh một chứng từ, nhưng trên nhiều bút toán lương vẫn tách mỗi bút toán lương một chứng từ và không đăng ký được từ chính phiếu lương.',
      'Đối tác/loại thanh toán không nhập tay, hệ thống ép theo hoá đơn để dòng công nợ đối trừ đúng (131/331).',
      'Chứng từ đã bị gỡ đối soát (cột Đối soát ghi “Đã gỡ đối soát”, chi tiết hiện banner cảnh báo) xoá hẳn được cùng bút toán thanh toán gắn kèm; chứng từ còn đang đối soát thật không xoá được, phải gỡ đối soát trước qua trang Bút toán.',
      'Trạng thái của chứng từ đi theo bút toán thanh toán gắn kèm khi thao tác ở trang Bút toán: đưa bút toán về nháp thì chứng từ về Nháp, huỷ bút toán thì chứng từ thành Đã huỷ, ghi sổ lại bút toán thì chứng từ về Đã ghi sổ, không còn cảnh chứng từ hiện Đã ghi sổ dù bút toán của nó đã bị huỷ.'
    ],
    limits: [
      'Một chứng từ gắn đúng một đích theo loại: nhiều hoá đơn cùng đối tác theo dòng phân bổ (chế độ Thanh toán hoá đơn), hoặc một phiếu lương (chế độ Thanh toán lương, trả một phần nhiều lần qua nhiều chứng từ như hoá đơn). Đây là bất đối xứng có chủ đích (lý do: xem quy tắc “Vì sao hoá đơn gộp được nhiều hoá đơn…” ở trên): tiền hoá đơn trả cho một pháp nhân nên gộp được theo lệnh tiền, tiền lương trả cho từng nhân viên theo từng kỳ nên giữ mỗi chứng từ đúng một phiếu để truy vết từng người/từng kỳ.',
      'Chưa có dòng phí/chiết khấu/write-off trên giao diện này.'
    ],
    prerequisites: ['Hoá đơn gốc phải đã ghi sổ và còn nợ (kiểm tra ở Hoá đơn bán/mua), và phải có sổ loại Ngân hàng hoặc Tiền mặt để chọn làm sổ thu/chi.'],
    outcome: '“Đăng ký và ghi sổ” một bước sẽ sinh bút toán thanh toán (tiền ngân hàng/tiền mặt đối ứng công nợ), cấp số chứng từ theo sổ và tự gắn đối soát với hoá đơn: hoá đơn về Đã thanh toán nếu trả đủ, hoặc một phần nếu trả thiếu. Với thanh toán lương, đăng ký một bước đối soát với dòng phải trả của phiếu: trả trọn phần còn lại thì Phiếu lương chuyển Đã trả (kèm ngày trả), trả một phần thì phiếu hiện “Trả một phần” với số đã trả/còn trả ở trang Phiếu lương. “Lưu nháp” chỉ tạo chứng từ nháp (chưa sinh bút toán, chưa đổi trạng thái hoá đơn/phiếu) cho tới khi bấm Ghi sổ.',
    actions: [
      { status: 'Tạo mới', actions: 'Lưu nháp (đĩa mềm) • Đăng ký và ghi sổ thanh toán (dấu tích, ghi sổ và đối soát luôn một bước)' },
      { status: 'Nháp', actions: 'Ghi sổ chứng từ thanh toán (dấu tích, lưu ý trang này dùng dấu tích, khác ổ khoá Ghi sổ ở Bút toán) • Huỷ (có hộp xác nhận)' },
      { status: 'Đã ghi sổ / Đã huỷ', actions: 'Chủ yếu chỉ xem; riêng chứng từ đã bị gỡ đối soát (hoặc đã huỷ) có thêm nút Xoá (thùng rác) để xoá hẳn. Muốn sửa chứng từ đã ghi sổ: đưa bút toán thanh toán của nó về nháp ở trang Bút toán trước' }
    ],
    fields: [
      { name: 'Hoá đơn', detail: 'Bắt buộc khi tạo mới ở chế độ Thanh toán hoá đơn, chỉ liệt kê hoá đơn đã ghi sổ còn nợ và nhãn đã ghi sẵn số còn nợ; chọn được nhiều hoá đơn cùng đối tác/cùng chiều để trả gộp một chứng từ. Mỗi hoá đơn đã chọn có một dòng “Số tiền phân bổ” riêng ngay dưới ô chọn.' },
      { name: 'Phiếu lương', detail: 'Bắt buộc khi tạo mới ở chế độ Thanh toán lương, chỉ liệt kê phiếu đã xác nhận còn phải trả và nhãn ghi sẵn phần còn phải trả; phiếu trả một phần vẫn hiện để trả tiếp phần còn lại.' },
      { name: 'Đối tác và Loại thanh toán', detail: 'Chỉ đọc, tự suy từ hoá đơn đã chọn (hoá đơn bán → Thu tiền từ khách; hoá đơn mua → Chi tiền cho nhà cung cấp), không nhập tay để dòng công nợ đối trừ đúng đối tác/tài khoản của hoá đơn.' },
      { name: 'Sổ nhật ký', detail: 'Bắt buộc khi tạo mới, chỉ chọn được sổ Ngân hàng/Tiền mặt (đã loại sẵn các loại sổ khác).' },
      { name: 'Ngày thanh toán và Số tiền', detail: 'Ở chế độ Thanh toán hoá đơn, mỗi dòng phân bổ điền sẵn bằng số còn nợ của hoá đơn đó, sửa xuống nếu trả một phần từng hoá đơn; ô Số tiền hiện tổng các dòng phân bổ và chỉ đọc. Ở chế độ Thanh toán lương, Số tiền nhập tay điền sẵn bằng phần còn phải trả của phiếu. Mọi số tiền phải lớn hơn 0 và không vượt số còn nợ/còn phải trả tương ứng.' },
      { name: 'Bảng Hoá đơn liên quan (chi tiết)', detail: 'Số hoá đơn, loại chứng từ, ngày, trạng thái, tổng tiền, đã đối soát với chứng từ này và còn nợ; bấm dòng mở hoá đơn ở trang Bút toán (hoá đơn INV/BILL chính là bút toán đó). Khi đang tạo trên form, bảng dựng sẵn các dòng tạm từ những hoá đơn đã chọn để đối chiếu trước khi lưu.' },
      { name: 'Bảng Phiếu lương liên quan (chi tiết thanh toán lương)', detail: 'Chỉ hiện ở chứng từ thanh toán lương thay cho bảng Hoá đơn liên quan: số phiếu lương, nhân viên, kỳ lương, thực nhận, đã đối soát với chứng từ này và trạng thái phiếu. Bấm dòng mở chi tiết Phiếu lương, không mở bút toán lương, vì phiếu và bút toán lương là hai chứng từ khác nhau.' },
      { name: 'Khối Bút toán thanh toán (chi tiết)', detail: 'Số bút toán sinh kèm bấm mở được sang trang Bút toán; chứng từ nháp chưa có bút toán sẽ ghi chú rõ. Số chứng từ đã ghi sổ chính là số bút toán này.' },
      { name: 'Tab Thông tin khác, Ghi chú', detail: 'Chỉ đọc (khoá sửa). Ghi chú chứng từ do hệ thống tự điền theo số hoá đơn khi tạo.' }
    ],
    examples: [
      'Hoá đơn cần thanh toán không hiện trong ô chọn khi Tạo mới: hoá đơn đó chưa ghi sổ hoặc đã trả hết còn nợ, mở Hoá đơn bán/mua kiểm tra trạng thái và số còn nợ.',
      'Đã trả tiền nhưng hoá đơn vẫn “chưa thanh toán”: chứng từ thanh toán mới ở nháp hoặc đã ghi sổ mà chưa đối soát, hãy Ghi sổ chứng từ nếu còn nháp, rồi bấm Thêm trong khối “Dư có/Dư nợ chưa phân bổ” ngay trên hoá đơn/phiếu để gắn lại (màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác); cách chắc chắn nhất ngay từ đầu là dùng nút “Đăng ký và ghi sổ”.',
      'Sai số tiền sau khi đã ghi sổ: không sửa trực tiếp ở trang này, đưa bút toán thanh toán về nháp ở trang Bút toán rồi sửa (đọc cảnh báo gỡ đối soát trước khi lưu).',
      'Hoá đơn trả bằng nhiều chứng từ (minh họa): hoá đơn 5.280.000 khách trả hai lần 2.640.000 + 2.640.000. Sau lần một, hoá đơn hiện Thanh toán một phần, Còn phải thu 2.640.000; lần hai trả nốt thì Đã thanh toán. Ở chiều ngược lại, một lệnh thu 63.700.000 của khách có thể trả gộp hai hoá đơn trong một chứng từ: dòng phân bổ 58.300.000 cho hoá đơn đầu và 5.400.000 cho hoá đơn thứ hai (hoá đơn thứ hai còn nợ 15.400.000 nên vẫn Còn phải thu 10.000.000 sau lần này), chứng từ vẫn chỉ một dòng tiền tổng và một dòng phải thu tổng trên bút toán, tiền được chia vào từng hoá đơn theo đúng dòng phân bổ bạn nhập.',
      'Phiếu lương trả dần rồi trả nốt (minh họa): phiếu thực nhận 3.000.000. Chứng từ thứ nhất trả 1.000.000 (Đăng ký và ghi sổ) → phiếu vẫn Đã duyệt, header hiện Đã thanh toán 1.000.000, còn lại 2.000.000; chứng từ thứ hai trả 2.000.000 → còn phải trả 0, phiếu chuyển Đã trả kèm ngày trả của lần hai. Hai chứng từ cùng nằm ở bảng Chứng từ thanh toán lương trong tab Chứng từ liên quan của phiếu, mỗi dòng hiện số đã đối soát riêng với phiếu này. Đây là luồng chuẩn đã đối chiếu trực tiếp với hệ thống tham chiếu (hai khoản trả một phần cộng dồn đóng trọn một bút toán lương, trả thừa lần thứ ba bị chặn vì không còn gì để trả), nếu doanh nghiệp trả lương một lần trọn vẹn thì chỉ cần đúng một chứng từ như hoá đơn trả đủ.',
      'Tiền kỳ trước chảy sang phiếu kỳ sau: kỳ trước nhân viên được trả thừa 777.000 so với thực nhận (khoản tiền đã vào sổ ghi Nợ 3341, cột Đối soát của chứng từ đó hiện Đối soát một phần với dòng dư còn áp tiếp được). Sang kỳ sau, mở phiếu mới của cùng nhân viên (còn phải trả lớn hơn 0) sẽ thấy Alert ngay đầu trang và khối “Dư có chưa phân bổ” cuối tab Chứng từ liên quan liệt kê chính khoản dư đó kèm số sẽ áp, bấm Thêm là áp 777.000 vào kỳ mới, phần còn lại của kỳ mới trả tiếp bằng nút Thanh toán tạo chứng từ mới. Khoản dư không tự chảy sang nhân viên khác hay kỳ của người khác.',
      'Đã ghi sổ tay chứng từ nháp mà hoá đơn/phiếu vẫn chưa giảm nợ: Ghi sổ ở chi tiết chỉ sinh bút toán tiền, chưa đối soát. Gắn bù bằng khối Thêm trên chính trang hoá đơn/phiếu — khoản tiền đã ghi sổ cùng đối tác/tài khoản sẽ hiện trong khối dư để bấm Thêm (đường chuẩn, đủ dùng cho khoản này; màn Đối soát tay tích đúng hai dòng Nợ/Có đối ứng chỉ còn là đường dự phòng cho cặp dòng khác, không khuyến khích dùng thay).'
    ],
    impacts: [
      'Hoá đơn bán/mua: số tiền đăng ký và đối soát tại đây làm giảm Còn phải thu/Còn phải trả và chuyển trạng thái thanh toán của hoá đơn, chứng từ nháp chưa ghi sổ thì hoá đơn chưa đổi gì.',
      'Bút toán: ghi sổ chứng từ sinh bút toán thanh toán trên sổ ngân hàng/tiền mặt đối ứng tài khoản công nợ (131/331) khớp đối tác của hoá đơn gốc; sửa số liệu nhạy cảm trên bút toán đó sẽ gỡ đối soát.',
      'Đối soát: chứng từ đã ghi sổ mà chưa gắn hoá đơn được xử lý bù tại màn hình Đối soát, hai đường này là cùng một cơ chế gắn dòng Nợ/Có công nợ.',
      'Phiếu lương: các chứng từ thanh toán lương sinh từ trả lương hàng loạt cũng nằm trong danh sách này như chứng từ thanh toán bình thường, mở được sang bút toán thanh toán để kiểm tra.'
    ],
    scenario:
      'Ví dụ thu tiền khách: INV/2026/00001 tổng 662.488.000 đã ghi sổ còn nợ trọn. Tạo chứng từ thanh toán chọn đúng INV đó: đối tác và loại Thu tiền tự suy từ hoá đơn, số tiền điền sẵn bằng số còn nợ, chọn sổ ngân hàng và bấm “Đăng ký và ghi sổ”: hệ thống sinh bút toán thu tiền (tiền ngân hàng đối ứng phải thu) và đối soát ngay với INV trong cùng một bước. Mở lại INV ở Hoá đơn bán hàng: khối hoá đơn hiện Đã thanh toán 662.488.000, Còn phải thu 0, dải băng xanh lá; bảng Thanh toán liên quan liệt kê chứng từ vừa tạo với số đã đối soát trọn tổng. Ví dụ trả lương từng phần: phiếu của chị An thực nhận 34.722.499, công ty tạm ứng lương qua một chứng từ thanh toán lương 20.000.000 (Đăng ký và ghi sổ), phiếu vẫn Đã duyệt, header hiện Đã thanh toán 20.000.000, còn lại 14.722.499. Ngày trả lương chính thức tạo tiếp chứng từ thứ hai đúng 14.722.499 cho cùng phiếu đó → còn phải trả 0, phiếu chuyển Đã trả; bảng Chứng từ thanh toán lương ở phiếu hiện đủ hai chứng từ (20.000.000 và 14.722.499) để đối chiếu từng đợt tiền.',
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
      'Danh sách riêng các hoá đơn bán hàng (INV) để theo dõi công nợ khách hàng tách khỏi trang Bút toán tổng hợp: tổng tiền, còn phải thu và trạng thái thanh toán. Chi tiết hoá đơn dùng chung trang chi tiết Bút toán.',
    when: ['Cần xem tổng hợp hoá đơn đã xuất cho khách hàng', 'Cần biết hoá đơn nào còn phải thu, đã thu một phần hay đã thu đủ', 'Cần mở nhanh một hoá đơn để xem dòng hàng/thanh toán liên quan'],
    steps: [
      { title: 'Xem danh sách hoá đơn', detail: 'Tìm theo số hoá đơn/khách hàng, lọc Trạng thái và khoảng ngày. Cột Còn phải thu và Thanh toán cho biết tình hình thu tiền từng hoá đơn.' },
      { title: 'Mở chi tiết hoá đơn', detail: 'Bấm vào dòng: trang chi tiết hiện khối hoá đơn (còn phải thu, đã thanh toán), bảng Thanh toán liên quan, bảng Đơn bán liên quan, tab Chi tiết hoá đơn (dòng hàng + tổng thuế) và dải băng trạng thái thanh toán. Nút Quay lại đưa về đúng danh sách này.' },
      { title: 'Thao tác như bút toán, sửa dòng khi nháp', detail: 'Trong chi tiết hoá đơn, các nút Đưa về nháp/Ghi sổ/Huỷ hoạt động như ở trang Bút toán. Tab “Chi tiết hoá đơn” SỬA ĐƯỢC khi hoá đơn còn Nháp (sửa dòng hàng gồm số lượng/đơn giá/diễn giải và xoá dòng, Lưu dòng hoặc Ghi sổ tự lưu trước; thuế của dòng đã có bị khóa, hoá đơn đã có dòng không thêm được dòng mới, hàng mới thêm trên đơn gốc hoặc lập hoá đơn mới từ đơn; đã ghi sổ/đã huỷ thì chỉ đọc), sửa dòng chỉ đổi tổng/thuế/công nợ của chính hoá đơn (lượng đã lập lưu phía đơn đồng bộ theo chứng từ như trường tính của hệ thống tham chiếu), số lượng trên đơn và phiếu kho của đơn không đổi theo hoá đơn; tồn kho vẫn chỉ đổi khi kho xác nhận phiếu; hoá đơn đã ghi sổ còn nợ có thêm nút Thanh toán (tạo chứng từ thu mới) và khối “Dư có chưa phân bổ” ngay dưới tổng cộng ở tab Chi tiết hoá đơn (liệt kê mọi thanh toán đã ghi sổ cùng khách hàng/cùng tài khoản phải thu còn dư chưa phân bổ, kể cả khoản tạm ứng chưa gắn hoá đơn nào, thanh toán thừa còn sót sau khi trả hoá đơn khác hay thanh toán đã trả một phần cho chính hoá đơn này, bấm Thêm từng hàng để áp đúng phần nhỏ hơn trong hai phía; thanh toán thừa áp một phần, phần thừa ở lại cho hoá đơn sau cùng khách). Đưa hoá đơn đã ghi sổ về nháp sẽ gỡ đối soát với thanh toán liên quan (thanh toán giữ nguyên, chứng từ vẫn tính trong lưới hoá đơn), sửa xong phải Ghi sổ lại rồi mới gắn lại bằng nút Thêm trong khối đó hoặc Thanh toán mới để về Đã thanh toán, ghi sổ không tự gắn tiền. Trả hàng: phiếu trả kho thực hiện ở Giao hàng; giao diện hoá đơn hiện không còn nút Hoàn trả (đã tạm gỡ 2026-12-25) nên chứng từ hoàn tiền/hàng đi qua nghiệp vụ đảo hoá đơn phía máy chủ. Nếu lượng hoá đơn lệch tổng số đặt của gia đình đơn gắn kèm, dòng của đơn đó trong bảng Đơn liên quan hiện chữ cam (chỉ so với số đặt, không so với đã giao).' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Danh sách đã lọc sẵn loại chứng từ hoá đơn bán phía hệ thống nên số lượng/phân trang đúng tập INV.',
      'Hoá đơn nháp chưa có số hiển thị “(Chứng từ nháp)” thay cho số hoá đơn.',
      'Hoá đơn chỉ sinh từ đơn bán đã xác nhận, trang này không có nút Tạo mới.',
      'Một hoá đơn trả được bằng NHIỀU chứng từ từng phần, và một chứng từ trả được NHIỀU hoá đơn cùng khách trong một lần, hai chiều đều thông vì cùng cơ chế còn nợ (tổng hoá đơn trừ các khoản đã đối soát thật): khách trả trước một phần rồi trả nốt thì hoá đơn lần lượt hiện Thanh toán một phần rồi Đã thanh toán; một lệnh thu gộp thì ở Chứng từ thanh toán tick nhiều hoá đơn của cùng khách và phân bổ tiền trên từng dòng (mỗi dòng điền sẵn còn nợ, sửa xuống nếu chỉ trả một phần hoá đơn đó), mọi hoá đơn trong một chứng từ gộp phải cùng một khách và cùng chiều thu tiền, mỗi dòng phân bổ không vượt còn nợ của hoá đơn đó. Đừng nhầm với phiếu lương: ở đó mỗi chứng từ chỉ gắn một phiếu (tiền trả cho từng nhân viên theo từng kỳ vào tài khoản riêng) dù một phiếu vẫn trả dần bằng nhiều chứng từ như hoá đơn, xem Luồng H bước 7.',
      'Tiền khách trả thừa/khách trả trước chưa gắn hoá đơn nào không biến mất: khoản đã ghi sổ còn dư hiện ở khối “Dư có chưa phân bổ” ngay dưới tổng cộng ở tab Chi tiết hoá đơn của hoá đơn kế tiếp cùng khách, bấm Thêm áp đúng min(dư tiền, còn nợ), thừa thì áp một phần, phần thừa ở lại cho hoá đơn sau nữa. Tạo chứng từ mới vượt còn nợ của hoá đơn thì bị chặn ngay trên form, nhưng khoản dư cũ đã vào sổ thì không bị chặn theo độ lớn khi áp từ khối này.'
    ],
    limits: [
      'Chưa tạo hoá đơn bán thủ công từ trang này; chưa lọc theo trạng thái thanh toán phía hệ thống (cột Thanh toán chỉ để hiển thị).',
      'Chưa có trang riêng cho hoàn trả bán hàng (out_refund).'
    ],
    prerequisites: ['Hoá đơn bán sinh từ đơn bán đã xác nhận, số tiền lập theo mốc chính sách của từng sản phẩm (theo số đặt hoặc theo đã giao) nên giao hàng hay chưa tuỳ sản phẩm; trang này không có nút Tạo mới hoá đơn tay.'],
    outcome: 'Hoá đơn nháp chưa có số (hiển thị “(Chứng từ nháp)”) và chưa vào sổ báo cáo cho tới khi Ghi sổ ở chi tiết. Hoá đơn đã ghi sổ là căn cứ công nợ phải thu: thu tiền khách bằng Chứng từ thanh toán là cách gắn tiền vào hoá đơn này.',
    actions: [
      { status: 'Danh sách', actions: 'Tìm theo số hoá đơn/khách hàng, lọc Trạng thái và khoảng ngày, bấm dòng mở chi tiết, không có nút Tạo mới hay Xoá ở trang này' },
      { status: 'Nháp (ở chi tiết)', actions: 'Sửa/thêm/xoá dòng hàng ở tab Chi tiết hoá đơn • Ghi sổ • Huỷ' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp nếu cần sửa sai (đối soát thanh toán bị gỡ trước, thanh toán giữ nguyên) → Ghi sổ lại → gắn lại tiền cũ qua khối “Dư có chưa phân bổ” (hoá đơn mua: “Dư nợ chưa phân bổ”) ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán còn dư cùng đối tác/cùng tài khoản) hoặc Thanh toán mới để về Đã thanh toán; còn nợ thì nút Thanh toán hiện ở chi tiết và khối dư chưa phân bổ hiện ngay dưới tổng cộng' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; Xoá được ở trang này sau rào dòng payment/đối soát sống' }
    ],
    fields: [
      { name: 'Hai cột dễ nhầm: Thanh toán và Trạng thái', detail: 'Cột Thanh toán đã dịch tiếng Việt (Chưa thanh toán / Thanh toán một phần / Đang thanh toán / Đã thanh toán / Đã đảo chiều) và cho biết tình hình tiền của hoá đơn. Cột Trạng thái bên cạnh là mã ngắn gọn của hệ thống về vòng đời chứng từ (nháp/đã ghi sổ/đã huỷ), đọc tình hình thu tiền thì nhìn cột Thanh toán.' },
      { name: 'Còn phải thu', detail: 'Phần hoá đơn khách còn nợ tại thời điểm xem, suy từ các khoản đã đối soát thật, có chứng từ thu tiền mà chưa đối soát thì số này chưa giảm.' },
      { name: 'Chi tiết hoá đơn (mở từ danh sách)', detail: 'Trang chi tiết dùng chung với Bút toán: khối còn phải thu/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn bán liên quan, tab Chi tiết hoá đơn với dòng hàng và tổng thuế, dải băng màu trạng thái thanh toán ở góc dưới-phải. Nút Quay lại đưa về đúng danh sách Hoá đơn bán hàng này.' }
    ],
    examples: [
      'Khách đã chuyển tiền nhưng cột Còn phải thu chưa giảm: khoản tiền đó chưa được đối soát với hoá đơn, tạo Thu tiền bằng “Đăng ký và ghi sổ” hoặc gắn đối soát.',
      'Hoá đơn vừa lập từ đơn bán hiện “(Chứng từ nháp)”: chưa có số là bình thường, mở chi tiết kiểm tra dòng hàng/tổng rồi Ghi sổ để cấp số INV và đưa vào công nợ.',
      'Hoá đơn đã thu tiền muốn sửa lượng: Đưa về nháp (thanh toán bị gỡ đối soát nhưng chứng từ thu giữ nguyên) → sửa dòng → Ghi sổ lại (chưa Đã thanh toán) → gắn lại khoản thu cũ bằng nút Thêm trong khối “Dư có chưa phân bổ” ngay dưới tổng cộng ở tab Chi tiết hoá đơn (khoản cũ còn đủ điều kiện sẽ hiện ở đó, kể cả khi đã từng trả một phần cho hoá đơn này), hoặc không dùng khoản cũ nữa thì bấm Thanh toán tạo khoản thu mới.',
      'Khách trả một lệnh tiền cho nhiều hoá đơn (minh họa): khách nợ hoá đơn A 58.300.000 và hoá đơn B 15.400.000, chuyển một lệnh 63.700.000. Tạo chứng từ thu gộp: tick cả A và B, dòng phân bổ A giữ 58.300.000, dòng B sửa xuống 5.400.000 → Đăng ký và ghi sổ: A về Đã thanh toán, B còn phải thu 10.000.000 ở Thanh toán một phần. Chứng từ thu chỉ có một dòng tiền tổng và một dòng phải thu tổng trên bút toán, nhưng bảng Thanh toán liên quan của từng hoá đơn hiện đúng phần đã đối soát riêng với hoá đơn đó (A 58.300.000, B 5.400.000). Ngược lại hoá đơn A trả dần hai lần 30.000.000 + 28.300.000 cũng về Đã thanh toán sau lần hai, cộng dồn như nhau.'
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
      'Đối xứng với hoá đơn bán hàng phía mua: danh sách riêng các hoá đơn mua hàng (BILL) từ nhà cung cấp với tổng tiền, còn phải trả và trạng thái thanh toán. Chi tiết dùng chung trang chi tiết Bút toán.',
    when: ['Cần xem tổng hợp hoá đơn nhà cung cấp đã nhận', 'Cần biết khoản nào còn phải trả, đã trả một phần hay đủ', 'Cần mở nhanh hoá đơn để xem dòng hàng và chứng từ thanh toán liên quan'],
    steps: [
      { title: 'Xem danh sách hoá đơn mua', detail: 'Tìm theo số hoá đơn/nhà cung cấp, lọc Trạng thái và khoảng ngày. Cột Còn phải trả và Thanh toán phản ánh tình hình trả tiền.' },
      { title: 'Mở chi tiết hoá đơn mua', detail: 'Bấm vào dòng: xem khối còn phải trả/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn mua liên quan (bấm dòng mở Yêu cầu báo giá), tab Chi tiết hoá đơn và dải băng thanh toán.' },
      { title: 'Thao tác như bút toán, sửa dòng khi nháp', detail: 'Các nút Đưa về nháp/Ghi sổ/Huỷ hoạt động như trang Bút toán. Tab “Chi tiết hoá đơn” SỬA ĐƯỢC khi bill còn Nháp (sửa dòng gồm số lượng/đơn giá/diễn giải và xoá dòng, Lưu dòng/Ghi sổ tự lưu trước; giá để trống với BILL thì BE lấy giá nhà cung cấp/giá chuẩn khi lưu; thuế của dòng đã có bị khóa và không thêm được dòng mới vào bill đã có dòng, hàng mới thêm trên đơn mua gốc rồi xác nhận lại); đã ghi sổ/đã huỷ chỉ đọc. Bill đã ghi sổ còn nợ có nút Thanh toán (tạo chứng từ chi mới) và khối “Dư nợ chưa phân bổ” ngay dưới tổng cộng ở tab Chi tiết hoá đơn (mọi khoản đã ghi sổ cùng nhà cung cấp/cùng tài khoản phải trả 331 còn dư chưa phân bổ, kể cả khoản trả trước chưa gắn hoá đơn nào hay khoản chi thừa còn sót, nút Thêm từng hàng áp đúng phần nhỏ hơn trong hai phía; khoản chi thừa áp một phần, phần thừa ở lại cho bill sau cùng nhà cung cấp). Đưa hoá đơn đã ghi sổ về nháp gỡ đối soát thanh toán liên quan (thanh toán giữ nguyên, chứng từ vẫn tính trong lưới), sau Ghi sổ lại, dùng nút Thêm trong khối đó cho thanh toán cũ hoặc Thanh toán (mới) mới về Đã thanh toán. Hoá đơn mua không tự nhập kho; giao diện bill hiện không còn nút Hoàn trả/Thêm đơn hàng (đã tạm gỡ), trả hàng đi qua phiếu giao trả ở Giao hàng và nghiệp vụ đảo hoá đơn phía máy chủ; lệch số đặt hiện chữ cam ở dòng đơn trong bảng Đơn liên quan.' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Danh sách đã lọc sẵn loại chứng từ hoá đơn mua phía hệ thống.',
      'Hoá đơn chỉ sinh từ đơn mua đã xác nhận, trang này không có nút Tạo mới.',
      'Nhãn số còn nợ phía mua là “Còn phải trả” (phía bán là “Còn phải thu”).',
      'Đối xứng phía bán: một bill trả được bằng nhiều chứng từ chi từng phần, và một lệnh chi trả được nhiều bill cùng nhà cung cấp trong một chứng từ gộp (cùng nhà cung cấp, cùng chiều chi tiền, mỗi dòng phân bổ ≤ còn phải trả của bill đó, sửa xuống khi chỉ trả một phần từng bill). Tiền trả trước/trả thừa cho nhà cung cấp còn dư hiện ở khối “Dư nợ chưa phân bổ” dưới tổng cộng ở tab Chi tiết hoá đơn của bill kế tiếp cùng nhà cung cấp để bấm Thêm áp tiếp. Phiếu lương khác ở một điểm duy nhất: mỗi chứng từ chỉ gắn một phiếu (tiền cho từng nhân viên theo từng kỳ), một phiếu vẫn trả dần nhiều chứng từ như bill (Luồng C bước 6, Luồng H bước 7).'
    ],
    limits: [
      'Chưa tạo bill thủ công từ trang này; chưa lọc theo trạng thái thanh toán phía hệ thống.',
      'Chưa có trang riêng cho hoàn trả mua hàng (in_refund).'
    ],
    prerequisites: ['Hoá đơn mua chỉ sinh từ đơn mua đã xác nhận và đã nhận hàng tương ứng, trang này không có nút Tạo mới hoá đơn mua tay.'],
    outcome: 'Hoá đơn mua nháp chưa có số (hiển thị “(Chứng từ nháp)”) và chưa vào công nợ phải trả cho tới khi Ghi sổ ở chi tiết. Hoá đơn đã ghi sổ là căn cứ khoản phải trả nhà cung cấp: trả tiền bằng Chứng từ thanh toán là cách gắn tiền vào hoá đơn này. Khi hoá đơn mua được ghi sổ theo thời gian thực, giá trị hàng nhập kho cũng được ghi nhận cùng lúc trên hoá đơn này.',
    actions: [
      { status: 'Danh sách', actions: 'Tìm theo số hoá đơn/nhà cung cấp, lọc Trạng thái và khoảng ngày, bấm dòng mở chi tiết, không có nút Tạo mới hay Xoá ở trang này' },
      { status: 'Nháp (ở chi tiết)', actions: 'Sửa/thêm/xoá dòng hàng ở tab Chi tiết hoá đơn • Ghi sổ • Huỷ' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp nếu cần sửa sai (đối soát thanh toán bị gỡ trước, thanh toán giữ nguyên) → Ghi sổ lại → gắn lại tiền cũ qua khối “Dư có chưa phân bổ” (hoá đơn mua: “Dư nợ chưa phân bổ”) ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán còn dư cùng đối tác/cùng tài khoản) hoặc Thanh toán mới để về Đã thanh toán; còn nợ thì nút Thanh toán hiện ở chi tiết và khối dư chưa phân bổ hiện ngay dưới tổng cộng' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; Xoá được ở trang này sau rào dòng payment/đối soát sống' }
    ],
    fields: [
      { name: 'Hai cột dễ nhầm: Thanh toán và Trạng thái', detail: 'Cột Thanh toán đã dịch tiếng Việt (Chưa thanh toán / Thanh toán một phần / Đang thanh toán / Đã thanh toán / Đã đảo chiều) và cho biết tình hình tiền của hoá đơn. Cột Trạng thái bên cạnh là mã ngắn gọn về vòng đời chứng từ (nháp/đã ghi sổ/đã huỷ), đọc tình hình trả tiền thì nhìn cột Thanh toán.' },
      { name: 'Còn phải trả', detail: 'Phần hoá đơn còn nợ nhà cung cấp tại thời điểm xem (phía bán gọi là Còn phải thu). Số này chỉ giảm khi có đối soát thật với chứng từ chi tiền.' },
      { name: 'Chi tiết hoá đơn (mở từ danh sách)', detail: 'Trang chi tiết dùng chung với Bút toán: khối còn phải trả/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn mua liên quan (bấm dòng mở Yêu cầu báo giá), tab Chi tiết hoá đơn với dòng hàng và tổng thuế, dải băng màu trạng thái thanh toán ở góc dưới-phải. Nút Quay lại đưa về đúng danh sách Hoá đơn mua hàng này.' }
    ],
    examples: [
      'Đã chi tiền cho nhà cung cấp nhưng Còn phải trả chưa giảm: khoản chi đó chưa đối soát với hoá đơn, dùng “Đăng ký và ghi sổ” ở Chứng từ thanh toán hoặc gắn đối soát.',
      'Hoá đơn mua mới lập từ đơn hiện “(Chứng từ nháp)”: mở chi tiết kiểm tra dòng hàng, thuế và tổng (đặc biệt phần đã nhận chưa lập hoá đơn) rồi Ghi sổ để cấp số BILL và đưa vào phải trả.',
      'Hoá đơn mua đã trả muốn sửa: Đưa về nháp (gỡ đối soát thanh toán, thanh toán giữ nguyên) → sửa dòng ở tab “Chi tiết hoá đơn” → Ghi sổ lại → gắn lại khoản chi cũ bằng nút Thêm trong khối “Dư nợ chưa phân bổ” ở tab Chi tiết hoá đơn hoặc Thanh toán tạo khoản chi mới. Sửa hoá đơn mua không làm tăng tồn kho, hàng thật về phải nhập qua phiếu nhập.',
      'Trả gộp nhiều bill một lệnh chi (minh họa): hai bill cùng nhà cung cấp còn phải trả 363.000.000 và 209.000.000, công ty chi một lệnh 500.000.000, tạo chứng từ chi gộp với dòng phân bổ 363.000.000 cho bill đầu (trả trọn) và 137.000.000 cho bill thứ hai (còn phải trả 72.000.000 ở Thanh toán một phần). Muốn trả bill đầu bằng hai lần chi 200.000.000 + 163.000.000 cũng được, hai lần chi cộng dồn đóng trọn như nhau.'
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
      'Đối soát tay các dòng công nợ còn mở trên chứng từ đã ghi sổ: chọn hai dòng đối ứng (một Nợ, một Có cùng tài khoản công nợ, cùng đối tác, khác chứng từ) để tạo đối soát, thao tác chủ động của người dùng, hệ thống không bao giờ tự đối soát khi ghi sổ/sửa chứng từ.',
    when: ['Có khoản tiền đã vào sổ nhưng hoá đơn vẫn hiện còn nợ vì chưa gắn đối soát', 'Đã sửa bút toán thanh toán làm gỡ đối soát, cần gắn lại', 'Cần xử lý các dòng phải thu/phải trả còn mở tồn đọng'],
    steps: [
      { title: 'Lọc dòng còn mở', detail: 'Gõ ô tìm kiếm theo số chứng từ/đối tác/mã tài khoản. Danh sách tải tối đa 200 dòng còn mở mỗi lần, nếu bị cắt, hãy thu hẹp bằng tìm kiếm. Cột Còn nợ là phần chưa đối soát của dòng.' },
      { title: 'Chọn cặp đối ứng', detail: 'Tích đúng hai dòng: một bên Nợ, một bên Có, cùng tài khoản công nợ và cùng đối tác, thuộc hai chứng từ khác nhau. Dòng trạng thái phía trên sẽ báo hợp lệ/không hợp lệ kèm lý do và số tiền đối soát dự kiến (= phần còn nợ nhỏ hơn trong hai phía). Riêng cặp thanh toán lương ↔ phiếu lương đã liên kết với nhau thì được qua rào cùng đối tác (dòng phải trả lương trên bút toán lương thường không mang đối tác trong khi dòng thanh toán mang đối tác nhân viên), đối soát đóng trọn phần phải trả thì phiếu lương tự chuyển Đã trả.' },
      { title: 'Đối soát', detail: 'Bấm Đối soát (chỉ bật khi cặp hợp lệ) và xác nhận trong hộp thoại. Hệ thống tạo đối soát với số tiền = min(còn nợ hai phía), đồng bộ trạng thái thanh toán cho cả hai chứng từ.' },
      { title: 'Kiểm tra kết quả', detail: 'Danh sách tải lại: hai dòng đã đối soát biến mất hoặc giảm phần còn nợ. Thông báo xanh hiện số tiền và hai chứng từ vừa đối soát; mở lại hoá đơn sẽ thấy trạng thái thanh toán cập nhật và chứng từ thanh toán xuất hiện ở bảng Thanh toán liên quan.' }
    ],
    rules: [
      'Hai dòng cùng một chứng từ bị từ chối ở màn hình này.',
      'Số tiền đối soát luôn do hệ thống tính (min hai phần còn nợ), người dùng không nhập tay. Riêng khi phân biệt được phía hoá đơn (INV/BILL/refund) và phía thanh toán: phía thanh toán còn nợ lớn hơn phía hoá đơn thì cặp bị khoá/từ chối kèm lý do vượt tiền, không tạo đối soát; phía thanh toán thiếu tiền vẫn đối soát một phần bình thường. Cặp không xác định được phía hoá đơn (ví dụ hai dòng cùng là bút toán tay) giữ phép min như hệ thống tham chiếu.',
      'Chỉ dòng trên chứng từ đã ghi sổ mới được đối soát; mọi kiểm tra đều được hệ thống kiểm lại trước khi tạo đối soát.',
      'Ngoại lệ duy nhất cho rào cùng đối tác: cặp thanh toán lương ↔ phiếu lương đã liên kết qua chứng từ thanh toán (đối soát đóng trọn thì phiếu chuyển Đã trả ngay); các lệch đối tác còn lại vẫn bị chặn kèm lý do.',
      'Khi nào dùng màn này thay vì khối Thêm trên trang đích: khối “Dư có/Dư nợ chưa phân bổ” ngay trên hoá đơn và phiếu lương là đường ngắn cho từng chứng từ đích cụ thể, nó tự liệt kê mọi khoản đã ghi sổ cùng đối tác/cùng tài khoản còn dư (kể cả khoản chưa từng liên kết với chứng từ đích này, khoản thừa áp một phần, khoản đã trả một phần cho chính nó) và bấm Thêm là áp đúng min(dư tiền, còn nợ), không phải tự đi tìm và tích hai dòng. Màn Đối soát này dùng khi: gắn tiền cho các cặp dòng còn mở khác ngoài hoá đơn/phiếu (bút toán tay, dòng phải thu/phải trả tồn đọng không nằm ở trang đích nào), khoản tiền không hiện trong khối dư của trang đích vì khác tài khoản/khác đối tác, hoặc muốn tự ghép hai dòng cụ thể sau khi đã đọc kỹ cột Còn nợ. Hoá đơn trả được bằng nhiều chứng từ và một chứng từ trả được nhiều hoá đơn đều qua cùng cơ chế này ở tầng dưới (từng khoản tiền đối soát vào từng dòng nợ, còn nợ giảm dần), màn này chỉ là cách ghép tay, còn form tạo chứng từ và khối Thêm là cách ghép sẵn theo chứng từ đích.'
    ],
    limits: [
      'Tối đa 200 dòng còn mở/lần tải; chưa có gợi ý khớp tự động hay nhập sao kê trên màn hình này.'
    ],
    prerequisites: ['Cả hai dòng phải nằm trên chứng từ đã ghi sổ, cùng một tài khoản công nợ đã bật cho phép đối soát và cùng một đối tác. Không có bước chuẩn bị nào khác, số tiền đối soát hệ thống tự tính, người dùng không nhập tay.'],
    outcome: 'Đối soát xong, số còn nợ của hai dòng giảm đúng bằng số đối soát dự kiến đã hiện trước khi bấm; nếu đóng kín cả hai phía, dòng biến mất khỏi danh sách còn mở và trạng thái thanh toán của hai chứng từ liên quan được cập nhật sang đã thanh toán/một phần tương ứng. Muốn gỡ đối soát này sau đó, phải sửa số liệu nhạy cảm liên quan ở trang Bút toán, không có nút “gỡ đối soát” riêng ở trang này.',
    actions: [
      { status: 'Chưa chọn hoặc chọn sai cặp', actions: 'Nút Đối soát bị khoá, dòng trạng thái phía trên bảng nêu đúng lý do (thiếu dòng, thừa dòng, sai phía Nợ/Có, khác tài khoản, khác đối tác, cùng chứng từ)' },
      { status: 'Cặp hợp lệ', actions: 'Nút Đối soát bật, bấm rồi xác nhận trong hộp thoại hiện số tiền và hai số chứng từ' }
    ],
    fields: [
      { name: 'Cột Còn nợ', detail: 'Phần chưa đối soát của dòng tại thời điểm tải, đây là căn cứ để tính số đối soát dự kiến (= phần còn nợ nhỏ hơn trong hai phía).' },
      { name: 'Cột Ngày, Chứng từ, Đối tác, Tài khoản, Nợ, Có, Đáo hạn', detail: 'Giúp nhận diện để ghép cặp: hai dòng đúng cặp phải cùng Tài khoản công nợ và cùng Đối tác, một dòng có số ở cột Nợ, dòng kia có số ở cột Có, và thuộc hai chứng từ khác nhau.' },
      { name: 'Dòng tổng cuối bảng', detail: 'Báo tổng số dòng còn mở và, khi bị cắt ở 200 dòng đầu, nhắc thu hẹp bằng ô tìm kiếm (số chứng từ/đối tác/mã tài khoản) để thấy dòng cần tìm.' }
    ],
    examples: [
      'Tích đúng hai dòng tiền đã vào nhưng hệ thống báo không hợp lệ: đối chiếu lần lượt từng lý do trên dòng trạng thái, hay gặp nhất là khác đối tác hoặc khác tài khoản công nợ (ví dụ một dòng ở tài khoản phải thu khách, dòng kia ở phải trả nhà cung cấp).',
      'Không thấy dòng cần đối soát trong danh sách: dòng đó hoặc đã đối soát hết, hoặc nằm trên chứng từ nháp, hoặc nằm ngoài 200 dòng đầu, hãy tìm kiếm theo số chứng từ/đối tác để thu hẹp.',
      'Đối soát xong mở lại hoá đơn vẫn chưa “Đã thanh toán”: thường là mới đối soát một phần (số tiền đối soát nhỏ hơn tổng hoá đơn), cột Còn phải thu trên hoá đơn sẽ còn đúng phần chưa đối soát.'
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
      { title: 'Sửa theo tab rồi Lưu', detail: 'Chuyển qua 4 tab để sửa từng nhóm thông tin, rồi bấm Lưu (icon đĩa mềm ở header). Các trường không sửa được giữ nguyên tự động, không lo mất dữ liệu khi chỉ đổi một trường.' },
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
      { status: 'Ngưng', actions: 'Vẫn mở chi tiết xem/sửa như hồ sơ đang dùng, chip trạng thái ở header phân biệt Đang làm việc, Ngưng và Đã lưu trữ' },
      { status: 'Đã lưu trữ', actions: 'Ẩn khỏi danh sách mặc định; bật “Đã lưu trữ” để xem lại và có thể bật lại trạng thái sử dụng nếu cần' }
    ],
    fields: [
      { name: 'Tab Công việc', detail: 'Sửa được: Email/Điện thoại công việc, Phòng ban, Chức danh công việc. Chỉ xem: Công ty, Loại nhân viên, Lịch làm việc, Nơi làm việc, các quản lý liên quan (nhân sự phụ trách, người kèm cặp, quản lý chấm công/nghỉ phép) và địa chỉ liên hệ công việc.' },
      { name: 'Tab Lương & Hợp đồng', detail: 'Sửa được: Lương cơ bản, Lương theo giờ, Loại lương (Tháng/Giờ), Lịch trả lương, Ngày bắt đầu làm việc/hợp đồng, Ngày kết thúc hợp đồng, Tài khoản ngân hàng trả lương chính, công tắc Tính lương theo chấm công và Đang có hợp đồng lao động. Chỉ xem: Cấu trúc lương và Loại cấu trúc lương. Đây là tab quyết định điều kiện tạo phiếu lương.' },
      { name: 'Tab Thông tin cá nhân', detail: 'Sửa được: Họ tên (bắt buộc để Lưu), Quốc gia cư trú và công tắc Đang làm việc. Phần lớn còn lại chỉ xem: ngày sinh, tình trạng hôn nhân, số con, giấy tờ định danh, liên hệ khẩn cấp, địa chỉ riêng…' },
      { name: 'Tab Chấm công & Nghỉ phép', detail: 'Toàn bộ chỉ xem: trạng thái chấm công hiện tại, lần vào/ra gần nhất và số dư phép hiển thị kèm, muốn thay đổi phải làm ở Chấm công hoặc quy trình nghỉ phép tương ứng.' },
      { name: 'Cột Trạng thái ở danh sách', detail: 'Hiện true (đang dùng) hoặc false (đã lưu trữ) nguyên văn, xem bảng dịch mã trạng thái ở mục Quy ước dùng chung. Chip ở header chi tiết lại viết tiếng Việt với ba mức Đang làm việc / Ngưng / Đã lưu trữ.' }
    ],
    examples: [
      'Không sửa được một trường nào đó trong hồ sơ: trường đó đang ở nhóm chỉ xem trên form, thông tin nền như lịch làm việc/công ty do quản trị cấu hình ở dữ liệu hệ thống, không sửa tại hồ sơ nhân viên được.',
      'Tạo phiếu lương cho nhân viên bị hệ thống chặn: thường thiếu cấu hình ở tab Lương & Hợp đồng (chưa có mức lương/cấu trúc lương/ngày hiệu lực giao với kỳ lương), bổ sung ở đây trước rồi lập lại phiếu.',
      'Nhân viên đã nghỉ việc: lưu trữ hồ sơ bằng thùng rác ở danh sách thay vì xoá, hồ sơ vẫn tra lại được khi bật xem đã lưu trữ để đối chiếu lịch sử lương.'
    ],
    impacts: [
      'Loại nhân viên, Vị trí công việc và Phòng ban: ba ô chọn ở tab Công việc của hồ sơ lấy dữ liệu từ ba danh mục này, gắn sai nhóm ở hồ sơ là sai mọi số đếm/tra cứu ở cả ba trang đó (số nhân viên thuộc loại/vị trí/phòng ban đều đếm ngược từ hồ sơ).',
      'Lịch làm việc: lịch gắn trên tab Chấm công & Nghỉ phép là nền giờ chuẩn cho chính người này ở Chấm công, đơn nghỉ và phiếu lương, chưa gắn lịch riêng thì hệ thống mặc định Thứ Hai–Thứ Sáu 8 giờ/ngày.',
      'Cấu trúc lương: cấu trúc và mức lương trên tab Lương & Hợp đồng quyết định bộ công thức chạy khi lập phiếu, hồ sơ chưa có cấu hình lương thì người đó chưa lập được phiếu đúng.',
      'Đơn nghỉ/phân bổ: phòng ban và lịch trên đơn/phân bổ suy từ hồ sơ này tại thời điểm tạo, chuyển phòng ban của nhân viên là các đơn phát sinh sau đó ghi phòng ban mới.'
    ],
    scenario:
      'Ví dụ: tạo hồ sơ chị An, tab Công việc chọn Phòng ban Hành chính nhân sự, Vị trí Chuyên viên nhân sự, Loại nhân viên Chính thức; tab Chấm công & Nghỉ phép gắn lịch 40 giờ/tuần; tab Lương & Hợp đồng gắn cấu trúc Lương công ty VN với lương cơ bản 20.000.000. Từ đó lưới chấm công có hàng của chị An với giờ chuẩn theo lịch đã gắn, chị xin nghỉ phép có số dư theo phân bổ đã duyệt, và phiếu lương tháng chạy đúng cấu trúc đã chọn. Thiếu bất kỳ mắt xích nào ở hồ sơ, triệu chứng sẽ lộ ở trang tương ứng chứ không phải ở trang Nhân viên.',
    related: ['F-02', 'F-03', 'F-33', 'F-34', 'F-35', 'F-28', 'F-29', 'F-25']
  },
  {
    code: 'F-02',
    anchor: 'cham-cong',
    title: 'Chấm công',
    icon: 'tabler-calendar-check',
    route: '/payroll/attendance',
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
      'Lưới này không hiện “giờ thiếu” của ngày (phần giờ chuẩn chưa làm) dù hệ thống nền vẫn tính con số đó, muốn đối chiếu thiếu bao nhiêu, hãy so giờ chuẩn của lịch làm việc với giờ vào/ra trong hộp thoại ngày.',
      'Khi lưu ca, loại công/trạng thái/tăng ca đã duyệt được gửi kèm giữ nguyên, sửa giờ không làm mất dòng tăng ca riêng.'
    ],
    limits: [
      'Ngày đã có ca không gắn thêm khối tạo ca trong hộp thoại ngày, muốn thêm ca thứ hai trong ngày, xoá ca cũ sai rồi tạo lại ở ô trống, hoặc liên hệ quản trị.',
      'Chưa có màn hình chấm công bằng nút vào/ca ra (check-in/check-out) hay xem trạng thái ca, hiện ghi nhận và xác nhận ca theo lưới tháng tại đây. Nghỉ phép xem ở Tổng quan ngày nghỉ/Ngày nghỉ danh sách, hạn mức ở Phân bổ ngày nghỉ.'
    ],
    prerequisites: ['Nhân viên phải đã có hồ sơ và được gắn Lịch làm việc ở tab Chấm công & Nghỉ phép: lịch tuần/lễ chung là nền tính ngày nghỉ theo lịch của lưới này. Chưa gắn lịch riêng thì hệ thống mặc định Thứ Hai–Thứ Sáu, 8 giờ mỗi ngày. Ngày nghỉ theo ĐƠN đã duyệt phủ lên lưới này thành ngày nghỉ của nhân viên, khác với ngày nghỉ theo lịch ở trên.'],
    outcome: 'Ca đã sửa/xác nhận là căn cứ ngày công khi lập phiếu lương: chỉ công đã xác nhận mới tính vào lương, và tăng ca đã duyệt mới thành dòng tăng ca được trả. Sửa giờ trong hộp thoại ngày cập nhật ngay hai thẻ tổng giờ thường/tăng ca trên hộp thoại trước cả khi bấm Lưu từng ca.',
    actions: [
      { status: 'Lưới tháng', actions: 'Chọn tháng trước/sau hoặc bộ chọn tháng; Tải lại để lấy số liệu mới nhất; rê chuột lên ô ngày để xem tóm tắt, bấm ô ngày để mở hộp thoại của ngày đó (có ca thì xem/sửa mọi ca trong ngày ở một danh sách duy nhất, ngày làm việc trống thì tạo ca mới ngay trong hộp thoại)' },
      { status: 'Hộp thoại ngày, cả ngày đang Nháp', actions: 'Sửa Giờ vào/Giờ ra và Nghỉ giữa ca từng thẻ ca rồi Lưu trên thẻ ca đó; bấm Xác nhận để xác nhận mọi ca trong ngày; Xoá từng ca có xác nhận ngay trong thẻ' },
      { status: 'Hộp thoại ngày, cả ngày đã Xác nhận', actions: 'Bấm Từ chối (biểu tượng cấm) để đưa cả ngày về Nháp nếu cần sửa lại, trạng thái là của cả ngày chứ không tách theo loại công, và tại một thời điểm chỉ có đúng một nút hành động này' }
    ],
    fields: [
      { name: 'Ô ngày trên lưới', detail: 'Số thường là giờ làm thường của ngày, phần “+số” màu đỏ là tăng ca; ca đang mở (chưa có giờ ra) hiện giờ vào thay vì số giờ. Cột cuối là tổng tháng của từng nhân viên, hàng cuối là tổng tháng theo từng ngày. Cột hôm nay tô cam nhạt cả header lẫn thân bảng; ngày nghỉ theo lịch được tô mờ riêng theo từng người.' },
      { name: 'Chú thích khi rê chuột lên ô', detail: 'Hiện tên nhân viên, ngày, công thường và tăng ca dạng giờ–phút theo từng loại công đã phân loại, thêm dòng “Nghỉ theo lịch” khi giờ chuẩn bị nghỉ đã duyệt chặn một phần ngày, đoạn cửa sổ giờ (ví dụ ca đêm) khi có, và dòng “Ngày nghỉ theo lịch làm việc” khi là ngày nghỉ; gợi ý bấm để xem/sửa. Chú thích không liệt kê giờ vào/ra từng ca, muốn xem giờ cụ thể phải bấm mở hộp thoại ngày.' },
      { name: 'Hộp thoại ngày, thẻ tổng và danh sách ca của cả ngày', detail: 'Các thẻ Giờ thường/Tăng ca (kèm “Nghỉ theo lịch” khi có) tự cập nhật ngay khi sửa giờ và vẫn tách rõ hai phần theo phân loại của hệ thống nền. Mọi ca trong ngày hiện ở một danh sách duy nhất bất kể loại công (không còn tab riêng theo loại công): ca tăng ca riêng, ca thường và ca chứa cả phần thường lẫn tăng ca đều nằm trong cùng danh sách, muốn xem phần tăng ca thuộc loại nào, rê chuột lên ô ngày trên lưới. Thanh trạng thái Nháp/Đã xác nhận là của cả ngày, kèm đúng một nút hành động tại một thời điểm.' },
      { name: 'Thẻ ca, Giờ vào/Giờ ra, Nghỉ giữa ca', detail: 'Nhập theo giờ Việt Nam, ca kết thúc qua nửa đêm được hiểu là sang ngày kế tiếp. Ca thiếu giờ vào sẽ chặn việc đổi trạng thái cả ngày. Trường Nghỉ giữa ca (ví dụ nghỉ trưa, nhập theo giờ) được trừ vào giờ công tính lương, kiểm tra lại giờ ra/vào và nghỉ giữa ca của ca dài khi rà soát.' }
    ],
    examples: [
      'Ô ngày hiện giờ vào thay vì số giờ: ca đó đang mở (chưa ghi giờ ra), bấm mở hộp thoại ngày, bổ sung Giờ ra rồi Lưu ca đó.',
      'Ngày nghỉ theo lịch tô mờ nhưng đã có công: lịch nghỉ chỉ là nền để tính giờ chuẩn; ca làm thật vẫn hiện số giờ và vẫn mở hộp thoại ngày như bình thường.',
      'Một ca dài chứa cả phần thường lẫn tăng ca: mọi ca của ngày nằm trong một danh sách duy nhất trong hộp thoại (không có tab theo loại công), còn thẻ tổng đầu hộp thoại và tooltip ô vẫn tách rõ giờ thường/tăng ca theo từng loại công, muốn xem phần tăng ca thuộc loại nào, rê chuột lên ô ngày trên lưới.',
      'Sửa giờ xong đóng hộp thoại mà lưới chưa đổi: lưới tải lại khi đóng hộp thoại, nếu vẫn cũ, bấm Tải lại ở hàng tiêu đề để tải tươi dữ liệu tháng. Nếu sau khi Lưu một ca tăng ca riêng mà dòng tăng ca biến mất khỏi ô, hệ thống nền đang chạy bản cũ chưa sửa lỗi này, liên hệ quản trị khởi động lại bản mới rồi kiểm tra lại ca đó.'
    ],
    impacts: [
      'Phiếu lương: các ca đã xác nhận theo loại công là nguồn ngày công và giờ tăng ca khi lập phiếu, sửa/xoá ca sau khi phiếu đã lập không tự đổi phiếu kỳ đó.',
      'Nghỉ phép: đơn Đã duyệt phủ ngày nào thì lưới này ghi nhận ngày đó là ngày nghỉ của nhân viên (không còn là ngày công kỳ vọng), phân biệt rõ với ngày nghỉ theo lịch cuối tuần/lễ.',
      'Lịch làm việc và Loại thời gian: giờ chuẩn từng ngày, việc tô mờ ngày nghỉ theo lịch và cách phân loại giờ thường/tăng ca trong hộp thoại ngày đều suy từ hai danh mục nền này gắn trên hồ sơ nhân viên.'
    ],
    scenario:
      'Ví dụ tháng 06 của chị An: làm việc đủ các ngày Thứ Hai–Thứ Sáu theo lịch 40 giờ/tuần, tăng ca 3 buổi (hộp thoại ngày hiện ca tăng ca riêng, giờ thường tách khỏi tăng ca), nghỉ phép năm đã duyệt 2 ngày (ô ngày hiện nền nghỉ đã duyệt từ Tổng quan ngày nghỉ (lưới tháng)). Tổng tháng trên lưới là căn cứ để phiếu lương tháng 06 sinh dòng ngày công thường, dòng tăng ca và dòng nghỉ có trả lương, nếu một ca tăng ca chưa xác nhận, phiếu kỳ đó sẽ thiếu đúng khoản tăng ca đó cho tới khi xác nhận rồi lập lại phiếu.',
    related: ['F-01', 'F-03', 'F-28', 'F-27', 'F-24']
  },
  {
    code: 'F-03',
    anchor: 'phieu-luong',
    title: 'Phiếu lương',
    icon: 'tabler-cash',
    route: '/payroll/payslips',
    menuPath: 'Bảng lương → Phiếu lương',
    purpose:
      'Quản lý phiếu lương: danh sách có chọn nhiều để trả lương hàng loạt; chi tiết chỉ đọc theo mẫu phiếu lương gồm các tab Ngày công, Tính lương, Nhập liệu, Chứng từ liên quan, Thông tin khác kèm nút vòng đời ngược Đưa về nháp/Huỷ/Xoá; tạo phiếu lương mới.',
    when: ['Cần xem bảng lương của nhân viên theo kỳ', 'Cần trả lương cho nhiều nhân viên trong một lần', 'Cần lập phiếu lương mới cho một nhân viên/kỳ'],
    steps: [
      { title: 'Tìm và lọc phiếu lương', detail: 'Gõ ô tìm kiếm và lọc theo Trạng thái. Bấm Tải lại để tải dữ liệu mới.' },
      { title: 'Xem chi tiết phiếu', detail: 'Bấm vào một dòng: header hiện tên nhân viên, wordmark trạng thái (Nháp → Đã duyệt → Đã trả, kèm đoạn Đã huỷ ở cuối khi phiếu bị huỷ), thực nhận và ngày công trả lương. Xem 5 tab: Ngày công (dòng công có trả/không trả), Tính lương (các dòng tính), Nhập liệu (khoản nhập tay), Chứng từ liên quan (tổng quan chấm công của kỳ phiếu bấm sang được trang Chấm công đã lọc sẵn, bảng bút toán lương bấm mở được, tiến độ đã trả/còn phải trả và bảng chứng từ thanh toán lương), Thông tin khác (lưới thông tin chỉ đọc).' },
      { title: 'Trả lương hàng loạt', detail: 'Tích chọn các phiếu cần trả ở danh sách, bấm “Trả lương (n)”, chọn Sổ nhật ký ngân hàng/tiền mặt chuyển tiền, ngày thanh toán và tham chiếu rồi xác nhận. Với mỗi dòng phải trả lương còn nợ của từng phiếu, hệ thống tự sinh một chứng từ thanh toán kèm bút toán đối ứng (có thể xem lại ở Chứng từ thanh toán) và chuyển phiếu sang Đã trả. Đường này luôn trả TRỌN phần còn lại của từng phiếu trong lần trả đó và tách chứng từ riêng cho từng phiếu/dòng phải trả, muốn trả một phần theo số tự nhập hoặc trả dần nhiều đợt thì không dùng đường này mà dùng hai đường dưới đây ở chi tiết phiếu.' },
      { title: 'Trả lương từng phần cho một phiếu (nhiều chứng từ)', detail: 'Ở chi tiết phiếu Đã duyệt còn phải trả, bấm nút Thanh toán (icon tiền mặt dưới wordmark) → mở form tạo chứng từ thanh toán đã chọn sẵn phiếu này, số tiền điền sẵn bằng phần còn phải trả, sửa xuống nếu chỉ trả một đợt (tạm ứng lương, trả trước một phần kỳ lương, trả sót phần còn lại). Đăng ký và ghi sổ → phiếu hiện Đã thanh toán đúng số vừa trả, còn lại số chưa trả (dòng “Trạng thái thanh toán:” ngay dưới Thực nhận; cột Thanh toán ở danh sách hiện Trả một phần) nhưng wordmark vẫn Đã duyệt. Các lần trả tiếp theo bấm lại nút Thanh toán (hoặc vào Chứng từ thanh toán chọn lại phiếu, ô chọn vẫn liệt kê phiếu trả một phần kèm nhãn Còn phải trả …) cho tới khi còn phải trả về 0 mới chuyển Đã trả kèm ngày trả của lần cuối. Phiếu đã trả trọn thì nút Thanh toán biến mất và phiếu không còn trong ô chọn ở Chứng từ thanh toán nữa.' },
      { title: 'Gắn lại tiền cũ bằng khối “Dư có chưa phân bổ”', detail: 'Cuối-góc phải tab Chứng từ liên quan có thể hiện khối “Dư có chưa phân bổ” kèm Alert xanh dương ngay đầu trang (“Bạn có dư có chưa phân bổ được kê dưới đây cho nhân viên này.”): chỉ hiện khi phiếu Đã duyệt còn phải trả VÀ đang có khoản tiền cũ đủ điều kiện, chứng từ đã ghi sổ mang dòng Nợ trên cùng tài khoản phải trả lương 334* còn mở của phiếu, thuộc về chính nhân viên này (đã từng liên kết với phiếu/bút toán lương, cùng họ đối tác, hoặc là đối tác của nhân viên) và còn dư chưa đối soát. Mỗi hàng hiện số chứng từ (bấm), ngày và số sẽ áp: bấm Thêm từng hàng để gắn tại chỗ không phải sang trang khác, áp đúng min(dư của khoản tiền, còn phải trả của phiếu theo từng tài khoản 334*), thừa thì áp một phần và phần thừa ở lại cho phiếu sau của cùng nhân viên. Nguồn khoản dư thường gặp: kỳ trước trả thừa cho nhân viên, chứng từ thanh toán cũ bị gỡ đối soát khi phiếu Đưa về nháp sửa sai rồi Xác nhận lại (Luồng H), hoặc khoản trả đã ghi sổ tay mà chưa đối soát. Phiếu đóng trọn hoặc hết ứng viên thì khối, Alert đầu trang và mọi thông báo trong khối cùng tự ẩn, không có nút Đối soát riêng ở header nữa, mọi gắn tiền cũ xử lý ngay tại khối này; màn Đối soát chỉ còn là đường cho các cặp dòng khác khi mở trực tiếp theo phiếu.' },
      { title: 'Tạo phiếu lương mới', detail: 'Bấm Tạo phiếu, chọn nhân viên và kỳ lương (từ ngày–đến ngày). Dòng nhập liệu nếu có là tuỳ chọn: mỗi dòng cần số tiền và mã loại nhập liệu (ô “Input Type ID” dạng số ngay trên form). Gửi lưu xong phiếu tự được tính và ở trạng thái Đã duyệt luôn, không có bước nháp riêng cho phiếu tạo lẻ. Nếu hệ thống báo lỗi, hãy kiểm tra lại nhân viên/kỳ và các dòng nhập liệu đã kê khai.' },
      { title: 'Tính lại phiếu nháp', detail: 'Phiếu đang Nháp (ví dụ phiếu sinh theo đợt trả hàng loạt) có nút Tính lại (icon máy tính ở header chi tiết): hệ thống sinh lại ngày công, các dòng lương và bút toán lương nháp mới theo chấm công/hồ sơ hiện tại, chỉ áp dụng khi phiếu Nháp và bút toán lương chưa ghi sổ/chưa đối soát ra ngoài. Muốn tính lại thì sửa chấm công hoặc hồ sơ lương trước rồi bấm Tính lại, sau đó Xác nhận để chốt. Phiếu đã Xác nhận không tính lại được, phải Đưa về nháp trước.' },
      { title: 'Xác nhận, thanh toán, đưa về nháp, huỷ hoặc xoá phiếu', detail: 'Ở chi tiết phiếu, dưới thanh trạng thái ở góc phải trên có các nút vòng đời theo trạng thái: Xác nhận và Huỷ (chỉ phiếu Nháp, xác nhận chuyển phiếu sang Đã duyệt và ghi sổ bút toán lương nếu bút toán đang nháp; xác nhận không tự đưa phiếu sang Đã trả; huỷ chuyển phiếu sang Đã huỷ, bút toán bị huỷ và gỡ đối soát, chứng từ thanh toán lương liên quan thành đã gỡ đối soát), Thanh toán (chỉ phiếu Đã duyệt còn phải trả, đưa thẳng sang form thanh toán của phiếu này ở Chứng từ thanh toán; không còn nút Đối soát riêng ở header, khoản tiền cũ đủ điều kiện gắn lại ngay tại khối “Dư có chưa phân bổ” cuối tab Chứng từ liên quan bằng nút Thêm từng hàng), Đưa về nháp (phiếu Đã duyệt/Đã trả, bút toán lương cũng về nháp, đối soát với thanh toán lương bị gỡ nhưng chứng từ thanh toán giữ nguyên, phiếu đã trả bị bỏ ngày trả), Xoá (chỉ phiếu Đã huỷ, xoá kèm cả bút toán lương và các chứng từ thanh toán lương của phiếu nếu không còn đối soát với chứng từ khác). Bấm nút nào hệ thống cũng hỏi xác nhận nêu rõ hậu quả trước khi thực hiện; phiếu Đã duyệt/Đã trả không huỷ hay xoá trực tiếp được mà phải đưa về nháp trước.' }
    ],
    lifecycle: ['Nháp', 'Đã duyệt', 'Đã trả', 'Đã huỷ'],
    rules: [
      'Nhân viên cần có hồ sơ lương đang hiệu lực bao phủ kỳ lương và cấu trúc lương ở tab Lương & Hợp đồng, kèm lịch làm việc và chấm công/nghỉ đã duyệt trong kỳ, thiếu một trong các cấu hình này, hệ thống sẽ chặn việc tạo phiếu và nêu lý do.',
      'Chi tiết phiếu lương là chỉ đọc ở giao diện hiện tại, không có nút Lưu sửa tay từng dòng lương; riêng các nút Tính lại/Xác nhận/Thanh toán/Đưa về nháp/Huỷ/Xoá ở header thay đổi trạng thái phiếu kèm bút toán lương và thanh toán liên quan theo đúng thứ tự hoàn tác (tính lại chỉ cho phiếu Nháp và sinh bút toán nháp mới; xác nhận luôn về Đã duyệt, không tự nhảy Đã trả dù còn sót đối soát cũ; đưa về nháp gỡ đối soát với thanh toán lương nhưng giữ chứng từ thanh toán; thanh toán mở form thanh toán của phiếu, còn tiền cũ gắn lại tại khối “Dư có chưa phân bổ” trong tab Chứng từ liên quan bằng nút Thêm từng hàng; huỷ gỡ mọi đối soát; xoá kèm cả chứng từ thanh toán của phiếu nếu chúng không còn đối soát với chứng từ khác). Trạng thái thanh toán (Chưa trả/Trả một phần/Đã trả) luôn suy từ đối soát thật còn sống trên bút toán lương nên luôn khớp chứng từ kế toán, khác Odoo là phiếu có thêm cờ “đã trả” đặt tay độc lập với bút toán, có thể lệch với tiền thật.',
      'Trả lương nhiều lần cho một phiếu và một chứng từ trả nhiều phiếu: một phiếu trả được bằng NHIỀU chứng từ từng phần (trả trước một đợt, trả sót trả nốt, dùng lại khoản cũ đã gỡ đối soát, áp tiền thừa kỳ trước qua khối “Dư có chưa phân bổ”) cho tới khi đóng trọn mới chuyển Đã trả, chiều này giống thanh toán hoá đơn và là luồng chuẩn của hệ thống tham chiếu (đã đối chiếu trực tiếp: hai chứng từ trả dần một bút toán lương vẫn đối soát từng phần bình thường, trả thừa bị chặn). Ngược lại mỗi chứng từ chỉ gắn ĐÚNG MỘT phiếu, muốn trả nhiều phiếu cùng lúc thì dùng nút Trả lương hàng loạt ở danh sách (hệ thống vẫn sinh chứng từ riêng cho từng phiếu/dòng phải trả) hoặc trả từng phiếu. Lý do: tiền lương là tiền trả cho từng nhân viên vào tài khoản riêng theo từng kỳ, gộp nhiều người/kỳ vào một chứng từ sẽ trộn nghĩa vụ và khó truy vết từng kỳ; còn hoá đơn cùng một khách/nhà cung cấp thường trả bằng đúng một lệnh chuyển tiền nên một chứng từ gộp được nhiều hoá đơn.',
      'Đọc tiền đã trả của phiếu ở ba nơi, đừng chỉ nhìn wordmark: (1) wordmark Nháp → Đã duyệt → Đã trả → Đã huỷ là vòng đời của chứng từ phiếu, phiếu trả một phần vẫn đứng ở Đã duyệt; (2) dòng “Trạng thái thanh toán:” ngay dưới khối Thực nhận ở header là tiền thật: Đã thanh toán đủ {số} khi đóng trọn, Đã thanh toán {số đã trả}, còn lại {số còn thiếu} khi trả một phần, Chưa thanh toán khi chưa gắn khoản nào; (3) cột Thanh toán ở danh sách (Chưa trả / Trả một phần / Đã trả) và ba ô Trạng thái thanh toán/Đã trả lương/Còn phải trả lương ở tab Thông tin khác cùng đọc từ các đối soát thật còn sống trên dòng phải trả 334* của bút toán lương, nên có tiền vào sổ mà chưa đối soát thì cả ba nơi vẫn báo chưa trả, và gỡ đối soát thì tụt ngay tương ứng.',
      'Trong một phiếu có thể có nhiều dòng phải trả 334* (ví dụ dòng thực nhận trả nhân viên và các dòng phải trả quỹ/khoản khác theo cấu trúc lương): một chứng từ thanh toán lương ghi Nợ đúng các tài khoản 334* còn mở đó theo thứ tự dòng còn nợ, nên một chứng từ trả được nhiều dòng PHẢI TRẢ CỦA CÙNG MỘT phiếu là bình thường. Điều hệ thống giữ tách bạch là nhiều PHIẾU khác nhau (khác nhân viên hoặc khác kỳ) không gộp vào một chứng từ, mỗi phiếu có chứng từ tiền riêng để truy vết ai nhận bao nhiêu của kỳ nào; trả hàng loạt nhiều phiếu cùng lúc vẫn sinh chứng từ riêng cho từng dòng phải trả của từng phiếu.',
      'Chỉ phiếu Đã duyệt còn phải trả mới có tiền đi ra được: phiếu Nháp chưa phê duyệt thì không có nút Thanh toán và không chọn được ở Chứng từ thanh toán (phải Xác nhận trước, xác nhận chỉ đưa về Đã duyệt, không tự về Đã trả); phiếu đã trả trọn (còn phải trả = 0) thì nút Thanh toán biến mất, không còn trong ô chọn phiếu, khối dư cũng tự ẩn. Muốn sửa phiếu đã trả thì Đưa về nháp trước, bước này gỡ đối soát với chứng từ thanh toán lương (chứng từ giữ nguyên, hiện Đã gỡ đối soát) rồi Xác nhận lại về Đã duyệt và gắn lại tiền bằng khối “Dư có chưa phân bổ” hoặc Thanh toán mới (Luồng H).',
      'Số “Ngày công trả lương” trên header được hệ thống tính từ các dòng công có đánh dấu được trả.',
      'Danh sách mỗi trang 3 phiếu, trên tối đa 100 phiếu mới nhất, hãy tìm/lọc kỹ khi cần tra phiếu cũ hơn khoảng này (các trang danh sách khác thường hiện 20 dòng/trang).'
    ],
    limits: [
      'Chưa sửa tay từng dòng lương/nhập liệu trên chi tiết, muốn đổi số thì sửa chấm công/hồ sơ rồi dùng nút Tính lại khi phiếu còn Nháp (phiếu đã Xác nhận phải Đưa về nháp trước; đưa về nháp sẽ gỡ đối soát thanh toán lương).',
      'Một số danh mục loại nhập liệu có thể lộ lỗi hệ thống cũ khi tạo phiếu có dòng nhập liệu, hãy lưu ý thông báo lỗi dòng đỏ nếu gặp.'
    ],
    prerequisites: ['Hồ sơ lương của nhân viên đang hiệu lực phủ kỳ lương, chấm công trong kỳ đã xác nhận và có sẵn sổ nhật ký ngân hàng/tiền mặt nếu sắp trả lương. Nghỉ phép đã duyệt của nhân viên (nếu có) cũng được tính vào ngày công của phiếu.'],
    outcome: 'Phiếu lương lẻ sau khi tạo đã ở trạng thái Đã duyệt kèm bút toán lương đã ghi sổ (chi phí lương đối ứng phải trả lương). Trả lương xong phiếu chuyển Đã trả, sinh chứng từ thanh toán riêng cho từng dòng phải trả còn nợ, xem lại được ở Chứng từ thanh toán; bút toán lương của phiếu mở được từ tab “Chứng từ liên quan” trên chi tiết phiếu (bấm dòng bút toán) và tra được ở trang Bút toán.',
    actions: [
      { status: 'Danh sách', actions: 'Tìm/lọc trạng thái; tích chọn nhiều phiếu rồi bấm “Trả lương (n)” (nút khoá khi chưa chọn phiếu nào); bấm Tạo phiếu để lập phiếu mới. Giao diện không tự chặn theo trạng thái khi tích chọn, đủ điều kiện trả hay không do hệ thống kiểm khi xác nhận trả.' },
      { status: 'Chi tiết phiếu', actions: 'Chỉ xem các tab (không có nút Lưu/sửa tay dòng lương), muốn sửa ngày công phải sửa ở Chấm công rồi Tính lại khi phiếu còn Nháp; các nút ở header: Tính lại + Xác nhận + Huỷ (chỉ Nháp; Xác nhận luôn về Đã duyệt, không tự về Đã trả), Thanh toán (chỉ Đã duyệt còn phải trả) + khối “Dư có chưa phân bổ” trong tab Chứng từ liên quan (chỉ hiện khi còn phải trả và có thanh toán cũ đủ điều kiện, nút Thêm từng hàng ngay tại phiếu), Đưa về nháp (Đã duyệt/Đã trả, gỡ đối soát thanh toán trước, thanh toán giữ nguyên; phiếu Đã huỷ không đưa về nháp được) và Xoá (chỉ Đã huỷ), đều hỏi xác nhận trước' },
      { status: 'Trả lương (hộp thoại)', actions: 'Chọn sổ ngân hàng/tiền mặt trả lương, Ngày thanh toán (mặc định hôm nay), Tham chiếu (mặc định dạng PAYROLL-năm-tháng) rồi xác nhận, nút xác nhận khoá cho tới khi chọn được sổ' }
    ],
    fields: [
      { name: 'Danh sách, các cột và dòng tổng', detail: 'Nhân viên, Kỳ lương, Cấu trúc lương, Ngày công trả lương, Lương cơ bản, Tổng thu nhập, Thực nhận và Trạng thái; chân bảng có dòng tổng của toàn bộ phiếu đã tải để đối chiếu nhanh tổng quỹ lương.' },
      { name: 'Tab Ngày công', detail: 'Chỉ đọc: loại ngày công, mã, số ngày, số giờ, thành tiền và chip Có trả/Không trả, gồm cả ngày tăng ca đã duyệt và ngày nghỉ đã duyệt trong kỳ thuộc diện trả.' },
      { name: 'Tab Tính lương', detail: 'Chỉ đọc: từng dòng tính của cấu trúc lương (mã, tên dòng, số lượng, tỷ lệ %, đơn giá/số tiền, thành tiền).' },
      { name: 'Tab Nhập liệu', detail: 'Chỉ đọc trên chi tiết: các khoản nhập tay kèm khi tạo phiếu (mã, tên, số tiền). Trên form tạo, mỗi dòng nhập liệu cần nhập ô số “Input Type ID”, đó là mã loại khoản nhập liệu theo cấu hình lương; để trống hoặc sai mã sẽ bị chặn khi gửi.' },
      { name: 'Tab Thông tin khác', detail: 'Chỉ đọc: nhân viên, phòng ban, chức danh, công ty, kỳ lương, cấu trúc lương, ngày ghi sổ, sổ nhật ký lương, bút toán, tiền tệ và tổng ngày công/giờ, kèm 3 ô tiến độ thanh toán (Trạng thái thanh toán/Đã trả/Còn phải trả) suy từ đối soát thật.' },
      { name: 'Tab Chứng từ liên quan', detail: 'Bảng tổng quan chấm công của kỳ phiếu (bấm dòng sang trang Chấm công đã lọc đúng nhân viên/tháng của phiếu), bảng bút toán lương của phiếu (bấm dòng mở chi tiết Bút toán), dòng tiến độ thanh toán và bảng chứng từ thanh toán lương đã đối soát (bấm dòng). Cuối-góc phải tab còn có khối “Dư có chưa phân bổ”: chỉ hiện khi phiếu đã xác nhận còn phải trả và đang có khoản tiền cũ đủ điều kiện (chứng từ đã ghi sổ, cùng tài khoản phải trả lương 334* của phiếu, cùng nhân viên, còn dư chưa phân bổ, kể cả khoản thừa còn sót sau khi trả kỳ trước), kèm dòng thông báo ngay đầu trang; bấm Thêm từng hàng để gắn lại tại chỗ (số áp = phần nhỏ hơn trong hai phía theo từng tài khoản 334*), đóng trọn thì phiếu chuyển Đã trả, hết ứng viên thì khối tự ẩn.' },
      { name: 'Header chi tiết', detail: 'Nhan đề “Payslip ... · Kỳ ...”, thanh trạng thái Nháp → Đã duyệt → Đã trả (kèm đoạn Đã huỷ) với các nút vòng đời canh phải ngay dưới wordmark, Thực nhận và Ngày công trả lương (cột trái canh trái dưới nhan đề, tổng số ngày thuộc dòng công được trả) và đúng một dòng “Trạng thái thanh toán:” ngay dưới khối Thực nhận theo ba dạng: Đã thanh toán đủ {số xanh lá}, Đã thanh toán {số xanh lá}, còn lại {số cam} khi trả một phần, hoặc Chưa thanh toán (cam).' }
    ],
    examples: [
      'Không tạo được phiếu cho một nhân viên: kiểm tra lại hồ sơ lương đang hiệu lực phủ kỳ và có cấu trúc lương chưa, kỳ lương chọn có chấm công đã xác nhận trong kỳ chưa, hệ thống sẽ nêu trong thông báo lỗi khi gửi.',
      'Phiếu vừa tạo đã hiện Đã duyệt chứ không phải Nháp: đúng thiết kế với phiếu tạo lẻ, phiếu tự tính và ghi bút toán lương ngay khi tạo thành công.',
      'Một số khoản nhập liệu không lưu được kèm lỗi hệ thống: loại nhập liệu thuộc cấu hình cũ có thể thiếu dữ liệu nền, bỏ qua dòng nhập liệu đó và liên hệ quản trị nếu vẫn cần khoản đó trên phiếu.',
      'Phiếu đã trả muốn sửa: Đưa về nháp (đối soát thanh toán lương bị gỡ, chứng từ thanh toán giữ nguyên) → sửa chấm công nếu cần → Tính lại (phiếu đang Nháp) → Xác nhận, phiếu về Đã duyệt chứ không tự về Đã trả; cột Thanh toán cho biết còn phải trả bao nhiêu. Muốn dùng lại khoản trả cũ thì bấm Thêm trong khối “Dư có chưa phân bổ” ở tab Chứng từ liên quan (hoặc màn Đối soát cho cặp dòng khác), muốn trả mới thì bấm Thanh toán sang Chứng từ thanh toán, hai lựa chọn tách bạch, không có bước “xác nhận xong tự thành Đã trả” khó hiểu như cờ đã-trả đặt tay ở hệ thống tham chiếu.',
      'Phiếu trả một phần rồi trả nốt (minh họa bằng số): phiếu thực nhận 43.868.181, công ty trả trước 34.722.499 bằng một chứng từ thanh toán lương (Đăng ký và ghi sổ) → header hiện Đã thanh toán 34.722.499, còn lại 9.145.682; cột Thanh toán ở danh sách hiện Trả một phần trong khi wordmark vẫn Đã duyệt, đây là đúng thiết kế, không phải lỗi. Trả nốt 9.145.682 bằng chứng từ thứ hai cho cùng phiếu → còn phải trả 0, phiếu chuyển Đã trả kèm ngày trả của lần trả thứ hai; tab Chứng từ liên quan hiện đủ hai chứng từ với số đã đối soát riêng từng đợt.',
      'Kỳ trước trả thừa, kỳ sau tự thấy khoản dư: kỳ 06 trả cho nhân viên thừa 777.000 so với thực nhận của phiếu đó (chứng từ thanh toán hiện Đối soát một phần vì còn dư 777.000 chưa gắn). Sang kỳ 07, mở phiếu Đã duyệt còn phải trả của cùng nhân viên sẽ thấy Alert ngay đầu trang và khối “Dư có chưa phân bổ” ở cuối tab Chứng từ liên quan liệt kê khoản dư 777.000 kèm số sẽ áp, bấm Thêm là áp đúng 777.000 vào kỳ 07, phần còn phải trả còn lại của kỳ 07 trả tiếp bằng nút Thanh toán. Khoản dư chỉ chảy sang phiếu của cùng nhân viên, không sang người khác.',
      'Chọn sai phiếu khi trả: mỗi chứng từ thanh toán lương chỉ gắn đúng một phiếu nên bấm nhầm phiếu là thấy ngay ở bảng Phiếu lương liên quan của chứng từ và ở dòng tiến độ của phiếu bị chọn nhầm, muốn sửa thì gỡ đối soát qua trang Bút toán rồi gắn lại đúng phiếu bằng khối dư/Đối soát, hoặc xoá chứng từ chưa đối soát và tạo lại cho đúng phiếu; không có đường “đổi phiếu đích” sau khi đã gắn tiền.'
    ],
    impacts: [
      'Nhân viên + Cấu trúc lương: hồ sơ phải có cấu hình lương và gắn một cấu trúc còn dùng, cấu trúc đó (qua các quy tắc thuộc các nhóm) quyết định phiếu có những dòng tiền nào và tính theo công thức nào.',
      'Chấm công và Nghỉ đã duyệt: ngày công thường, giờ tăng ca và dòng nghỉ trên phiếu đều lấy từ các ca đã đóng trong kỳ (chuẩn vận hành: xác nhận theo ngày trước khi lập phiếu để quy tắc thời gian tách/vật chất hoá tăng ca) và đơn đã duyệt; đơn chờ duyệt chưa có dòng nghỉ, ca đang mở chưa có giờ để tính.',
      'Lịch làm việc + Loại thời gian: giờ chuẩn và tỷ lệ trả lương theo loại quyết định ngày/giờ thuộc loại nào sinh tiền, sinh bao nhiêu, loại nghỉ tỷ lệ 0% có dòng ngày công nhưng không cộng tiền.',
      'Trả lương xuống Chứng từ thanh toán và Bút toán: trả hàng loạt sinh chứng từ thanh toán kèm bút toán trên Sổ nhật ký lương của cấu trúc và tự đối soát dòng phải trả; kiểm chứng cuối ở Sổ cái.'
    ],
    scenario:
      'Ví dụ một kỳ của chị An (số minh họa): hồ sơ gắn cấu trúc Lương công ty VN gồm BASIC, Phụ cấp, GROSS, BHXH, Thuế TNCN, NET (gom theo nhóm). Tháng 06 chị làm đủ ngày công thường và 3 buổi tăng ca theo chấm công đã xác nhận, nghỉ phép năm đã duyệt 2 ngày. Lập phiếu: BASIC theo mức lương hồ sơ, dòng tăng ca từ giờ đã duyệt, dòng nghỉ 2 ngày có trả theo tỷ lệ của Loại thời gian Phép năm; GROSS cộng các khoản thu, BHXH/thuế khấu trừ, NET là thực nhận. Tích phiếu và Trả lương qua sổ ngân hàng: hệ thống sinh chứng từ thanh toán + bút toán lương trên sổ nhật ký lương của cấu trúc và phiếu chuyển Đã trả. Nếu thiếu một mắt xích, chưa gắn cấu trúc, quy tắc chưa thuộc nhóm, ca tăng ca chưa xác nhận, đơn nghỉ chưa duyệt, phiếu sẽ thiếu đúng dòng tương ứng thay vì sai toàn bộ.',
    related: ['F-01', 'F-02', 'F-04', 'F-29', 'F-30', 'F-28', 'F-27', 'F-25', 'F-21']
  },

  // ── Báo cáo (Kế toán → Báo cáo) ────────────────────────────────────────────
  {
    code: 'F-11',
    anchor: 'bang-can-doi-ke-toan',
    title: 'Bảng cân đối kế toán',
    icon: 'tabler-chart-bar',
    route: '/accounting/reports/balance-sheet',
    menuPath: 'Kế toán → Báo cáo → Báo cáo cân đối',
    purpose:
      'Báo cáo cân đối kế toán dạng bảng cây tài khoản kèm dạng xem/in A4 (Print). Đây là trang gốc tham chiếu cho chuẩn trình bày của mọi báo cáo: mở/thu gọn nhóm, ẩn dòng bằng 0, so sánh kỳ trước, xuống tận bút toán gốc từ từng dòng lá.',
    when: ['Cần xem tình hình tài sản/nguồn vốn tại một thời điểm (ngày tính)', 'Cần so sánh số liệu với cùng kỳ năm trước', 'Cần xem/in báo cáo để nộp hoặc lưu hồ sơ'],
    steps: [
      { title: 'Chọn ngày tính & loại báo cáo', detail: 'Chọn Ngày tính (ngày chốt sổ) ở hàng điều khiển giữa, báo cáo tải lại tại thời điểm đó. Ô Loại báo cáo cho phép chọn bản Việt Nam hoặc bản Nước ngoài (quốc tế) theo nhu cầu trình bày. Số liệu báo cáo đối chiếu trực tiếp với hệ thống, không suy diễn thêm.' },
      { title: 'Mở/thu gọn nhóm', detail: 'Bấm icon xổ bên trái dòng cấp 0 để mở các tài khoản con (dòng con thụt vào).' },
      { title: 'Ẩn dòng bằng 0', detail: 'Bật công tắc ẩn dòng 0 để báo cáo gọn lại, chỉ còn các dòng có số liệu.' },
      { title: 'So sánh kỳ trước', detail: 'Bật so sánh kỳ trước: hệ thống tải thêm báo cáo tại ngày lùi 1 năm và ghép theo từng dòng để đối chiếu.' },
      { title: 'Xuống chứng từ gốc', detail: 'Bấm vào dòng lá có mã toàn chữ số (trừ mã 0) để xem chi tiết các bút toán cấu thành số liệu của dòng đó.' },
      { title: 'Xem/in dạng Print', detail: 'Chuyển sang dạng Print để xem tờ A4 (đã căn lề và nét chấm giữa các dòng), hoặc bấm nút “In báo cáo”, nút này tự chuyển trang sang dạng Print trước rồi mới mở hộp in của trình duyệt.' }
    ],
    rules: [
      'Mã dòng báo cáo và mã tài khoản đều được tra động theo hệ thống dữ liệu hiện tại, số liệu luôn theo đúng ngày tính đã chọn.'
    ],
    limits: ['Cây dòng của báo cáo trình bày theo mẫu cân đối của hệ thống; muốn tự kiểm chứng từng số liệu, dùng thao tác xuống chứng từ gốc ngay trên từng dòng lá.'],
    prerequisites: ['Chỉ chứng từ đã ghi sổ mới vào báo cáo, chứng từ nháp chưa tính. Muốn số liệu tại một thời điểm/phạm vi khác, đổi Ngày tính (và các điều khiển giữa trang) rồi chờ báo cáo tải lại.'],
    outcome: 'Báo cáo in ra đúng số liệu sổ sách tại ngày tính đã chọn, kể cả khi chuyển sang dạng Print. Bấm dòng lá gắn tài khoản sẽ mở danh sách bút toán cấu thành để tự kiểm chứng tận chứng từ gốc.',
    actions: [
      { status: 'Dạng bảng', actions: 'Đổi Ngày tính, Loại báo cáo (Việt Nam/Nước ngoài), bật ẩn dòng 0, bật So sánh kỳ trước; mở/thu gọn từng dòng nhóm bằng icon xổ ở đầu dòng' },
      { status: 'Xuống chứng từ gốc', actions: 'Bấm dòng lá có mã toàn chữ số (trừ mã 0) để xem các bút toán cấu thành số liệu của dòng đó' },
      { status: 'Dạng Print', actions: 'Chuyển sang Print layout để xem tờ giấy đã căn; nút “In báo cáo” tự chuyển sang dạng Print trước rồi mở hộp in của trình duyệt' }
    ],
    fields: [
      { name: 'Ngày tính (Ngày chốt sổ)', detail: 'Thời điểm chốt số liệu của báo cáo, đổi ngày này là đổi toàn bộ số liệu trên trang.' },
      { name: 'Loại báo cáo', detail: 'Việt Nam là mẫu cân đối theo quy định Việt Nam (mặc định), Nước ngoài là mẫu cân đối quốc tế chung. Chỉ trang này có ô chọn loại báo cáo; Kết quả kinh doanh không có.' },
      { name: 'Ẩn dòng bằng 0 và So sánh kỳ trước', detail: 'Ẩn dòng 0 giúp báo cáo gọn khi nhiều dòng không phát sinh. So sánh kỳ trước tải thêm báo cáo tại ngày lùi đúng một năm và ghép theo từng dòng để đối chiếu biến động.' },
      { name: 'Dòng cấp 0 và dòng con', detail: 'Dòng in đậm có nền nhạt là dòng tổng cấp cao nhất (có hàng cách phía trên khi không phải dòng đầu); dòng con thụt vào theo cấp tài khoản. Bấm icon xổ (1rem) ở đầu dòng để mở/thu gọn.' }
    ],
    examples: [
      'Số liệu bằng 0 hoặc thiếu so với kỳ vọng: thường do chứng từ còn ở nháp chưa ghi sổ, hoặc Ngày tính đang chọn trước ngày ghi sổ của chứng từ, kiểm tra lại cả hai trước khi nghi ngờ báo cáo.',
      'Muốn chứng minh một số liệu với kiểm toán: bấm dòng tài khoản lá để mở danh sách bút toán cấu thành, đối chiếu từng chứng từ về tận trang Bút toán.'
    ],
    related: ['F-12', 'F-13', 'F-14']
  },
  {
    code: 'F-12',
    anchor: 'bang-can-doi-thu',
    title: 'Bảng cân đối thử',
    icon: 'tabler-scale',
    route: '/accounting/reports/trial-balance',
    menuPath: 'Kế toán → Báo cáo → Bảng cân đối thử',
    purpose:
      'Trial balance: tổng hợp số dư đầu kỳ, phát sinh Nợ/Có và số dư cuối kỳ theo tài khoản trong một khoảng ngày, kèm chip kiểm tra cân bằng (tổng Nợ = tổng Có). Giao diện tự nhóm các dòng theo tiền tố mã tài khoản thành cây mở/thu gọn.',
    when: ['Cần kiểm tra sổ sách có cân bằng từ đầu năm tới nay hay không trước khi khoá sổ', 'Cần xem phát sinh và số dư cuối kỳ của từng tài khoản'],
    steps: [
      { title: 'Chọn “Đến ngày”', detail: 'Báo cáo chỉ có ô Đến ngày; ngày bắt đầu tự tính từ 01/01 của cùng năm. Chọn ngày cần chốt rồi chờ báo cáo tải.' },
      { title: 'Đọc chip cân bằng', detail: 'Chip cân bằng phía trên báo xanh khi tổng Nợ bằng tổng Có. Nếu chưa xanh, sổ đang lệch, hãy kiểm tra lại bút toán trong kỳ.' },
      { title: 'Mở/thu gọn nhóm tài khoản', detail: 'Hàng cha thu gọn hiện tổng nhóm ngay trên hàng; khi mở ra, hàng cha để trống tổng và có dòng “Cộng” riêng dưới các tài khoản con.' },
      { title: 'Drill-down từ dòng tài khoản', detail: 'Bấm vào một dòng tài khoản (hoặc dòng “Cộng” của nhóm) để xem chi tiết bút toán cấu thành số liệu.' },
      { title: 'Đọc số dư cuối kỳ', detail: 'Số dư cuối kỳ hiển thị một cột có dấu duy nhất; số âm hiển thị đỏ đậm để dễ nhận biết phía dư ngược.' }
    ],
    rules: [
      'Hai cột số dư đầu kỳ tự thu hẹp, khi toàn bộ bằng 0 sẽ chỉ còn 4% bề rộng bảng để dành chỗ cho các cột có số liệu.'
    ],
    limits: ['Cây nhóm theo tiền tố mã tài khoản cố định; chưa đổi được cấp nhóm như hệ thống nâng cao.'],
    prerequisites: ['Kỳ báo cáo tính từ 01/01 của năm chứa “Đến ngày” đã chọn tới hết ngày đó. Chỉ chứng từ đã ghi sổ trong kỳ mới vào số liệu.'],
    outcome: 'Sau khi chọn Đến ngày, trang tự tải lại và chip cân bằng cho biết ngay sổ có khớp (tổng Nợ bằng tổng Có) hay còn lệch. Các dòng là căn cứ để rà soát trước khi lập Bảng cân đối và Kết quả kinh doanh.',
    actions: [
      { status: 'Chọn “Đến ngày”', actions: 'Ngày bắt đầu tự tính từ 01/01 cùng năm, trang này chỉ có một ô ngày duy nhất (khác Sổ cái có cả Từ ngày)' },
      { status: 'Mở/thu gọn nhóm', actions: 'Hàng cha thu gọn hiện tổng nhóm ngay trên hàng; khi mở ra, hàng cha để trống số tổng và có dòng “Cộng” riêng dưới các tài khoản con' },
      { status: 'Xuống chứng từ gốc', actions: 'Bấm dòng tài khoản hoặc dòng “Cộng” của nhóm để xem chi tiết bút toán cấu thành trong kỳ' }
    ],
    fields: [
      { name: 'Chip Cân bằng / Chưa cân bằng', detail: 'Hiện cạnh tiêu đề ngay khi có số liệu: xanh cân bằng khi tổng phát sinh Nợ bằng tổng Có của toàn kỳ. Chưa cân bằng nghĩa là sổ đang lệch, hãy rà lại bút toán trong kỳ trước khi lập báo cáo chính thức.' },
      { name: 'Các cột số dư và phát sinh', detail: 'Số dư đầu kỳ, phát sinh Nợ/Có trong kỳ và một cột số dư cuối kỳ có dấu duy nhất (âm là dư phía ngược lại, hiện đỏ đậm). Hai cột số dư đầu kỳ tự thu hẹp còn 4% bề rộng khi toàn bộ bằng 0 để bảng gọn lại.' },
      { name: 'Dòng “Cộng” của nhóm', detail: 'Tổng riêng của nhóm tài khoản, nằm dưới các dòng con khi mở rộng nhóm; bấm dòng này cũng xem được bút toán của cả nhóm theo tiền tố mã.' }
    ],
    examples: [
      'Chip báo chưa cân bằng: kiểm tra chứng từ nháp còn tồn trong kỳ (chưa phải đã ghi sổ mới vào báo cáo này) và các bút toán lệch Nợ/Có bị chặn ở trang Bút toán, xử lý dứt điểm rồi tải lại báo cáo.',
      'Cần số liệu chỉ trong một tháng giữa năm: trang này cố định đầu kỳ từ 01/01 nên không thu hẹp được theo tháng, dùng Sổ cái với khoảng Từ ngày/Đến ngày tự chọn để xem chi tiết theo tháng.'
    ],
    related: ['F-11', 'F-13', 'F-14']
  },
  {
    code: 'F-13',
    anchor: 'so-cai-chung',
    title: 'Sổ cái chung',
    icon: 'tabler-list-details',
    route: '/accounting/reports/general-ledger',
    menuPath: 'Kế toán → Báo cáo → Sổ cái',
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
      'Chỉ gồm bút toán đã ghi sổ nên dữ liệu thưa hơn bảng cân đối thử (vốn có thể gồm cả nháp), khác biệt này là có chủ đích và đã đối chiếu.'
    ],
    limits: ['Chưa xuống được chứng từ gốc ngay từ sổ cái (muốn xuống bút toán gốc, dùng Báo cáo cân đối hoặc Bảng cân đối thử cùng kỳ).'],
    prerequisites: ['Khoảng ngày cần xem phải chọn rõ Từ ngày–Đến ngày. Chỉ bút toán đã ghi sổ trong khoảng đó mới xuất hiện, chứng từ nháp không vào sổ cái.'],
    outcome: 'Số dư chạy của từng tài khoản khớp với Bảng cân đối thử trong cùng kỳ (sổ cái chi tiết hơn vì tách từng chứng từ, cân đối thử đã cộng gộp theo tài khoản). Dòng “Tổng sổ cái chung” ở chân bảng là tổng phát sinh toàn kỳ để đối chiếu tổng thể.',
    actions: [
      { status: 'Chọn khoảng ngày', actions: 'Chọn Từ ngày/Đến ngày, báo cáo tải dữ liệu đã ghi sổ trong kỳ; chip Cân bằng/Chưa cân bằng hiện cạnh tiêu đề khi đã có số liệu' },
      { status: 'Mở/thu từng tài khoản', actions: 'Hàng cha thu gọn hiện tổng của tài khoản; mở ra thấy các dòng chứng từ con thụt vào với số dư chạy theo từng dòng' },
      { status: 'Dạng Print', actions: 'Chuyển sang dạng Print khổ ngang khi cần in sổ cái; nút “In báo cáo” tự chuyển dạng Print trước khi mở hộp in' }
    ],
    fields: [
      { name: 'Số dư chạy tách cột Nợ/Có', detail: 'Số dư lũy kế của tài khoản sau từng chứng từ được tách sang cột Nợ nếu đang dư Nợ, cột Có nếu đang dư Có, đọc một cột là biết tài khoản đang dư bên nào tại thời điểm đó.' },
      { name: 'Hàng cha theo tài khoản', detail: 'Thu gọn hiện tổng phát sinh của cả tài khoản; mở ra để trống tổng trên hàng cha và xem từng chứng từ con bên dưới.' },
      { name: 'Dòng tổng chân bảng', detail: '“Tổng sổ cái chung” cộng toàn bộ phát sinh đã ghi sổ trong kỳ, đối chiếu với chip cân bằng của Bảng cân đối thử để khẳng định sổ khớp hai chiều.' }
    ],
    examples: [
      'Số liệu sổ cái thưa hơn Bảng cân đối thử cùng kỳ: đúng thiết kế, sổ cái chỉ gồm chứng từ đã ghi sổ, cân đối thử có thể gồm cả nháp tuỳ cách tính kỳ. Muốn khớp hai trang, ghi sổ hết chứng từ của kỳ trước khi đối chiếu.',
      'Muốn từ một tài khoản xuống chứng từ gốc: sổ cái chưa có thao tác đó, mở Báo cáo cân đối hoặc Bảng cân đối thử cùng kỳ rồi bấm dòng tài khoản để xem bút toán cấu thành.'
    ],
    related: ['F-11', 'F-12', 'F-04']
  },
  {
    code: 'F-14',
    anchor: 'ket-qua-kinh-doanh',
    title: 'Kết quả kinh doanh (B02)',
    icon: 'tabler-chart-line',
    route: '/accounting/reports/income-statement',
    menuPath: 'Kế toán → Báo cáo → Kết quả kinh doanh',
    purpose:
      'Báo cáo kết quả hoạt động kinh doanh mẫu B02 của Việt Nam: cây chỉ tiêu 13 dòng gốc/19 nút, dựng trên cùng sườn hiển thị với Báo cáo cân đối gồm dạng bảng, Print A4, mở/thu gọn và xuống tận bút toán gốc.',
    when: ['Cần xem lãi/lỗ theo từng chỉ tiêu mẫu B02 trong kỳ', 'Cần in mẫu B02 để trình nộp/lưu hồ sơ'],
    steps: [
      { title: 'Chọn ngày tính', detail: 'Chọn ngày tính ở hàng điều khiển, cây chỉ tiêu B02 tải tại thời điểm đó.' },
      { title: 'Mở/thu gọn chỉ tiêu', detail: 'Bấm icon xổ để xem các dòng chỉ tiêu con của từng nhóm; bật ẩn dòng 0 nếu muốn gọn báo cáo.' },
      { title: 'Xuống chứng từ gốc khi cần', detail: 'Bấm dòng lá có mã toàn chữ số (trừ mã 0) gắn tài khoản để xem bút toán cấu thành. Mã số biểu mẫu (01–60) không xuống chứng từ được.' },
      { title: 'Xem/in dạng Print', detail: 'Chuyển sang dạng Print để xem và in tờ B02 theo khổ đã căn.' }
    ],
    rules: ['Mã báo cáo được tra động theo tên “Báo cáo kết quả hoạt động kinh doanh” trên hệ thống, luôn đúng với dữ liệu hiện tại, không cố định theo id.'],
    limits: ['Dùng chung giới hạn của trang Bảng cân đối.'],
    prerequisites: ['Chỉ chứng từ đã ghi sổ tới Ngày tính đã chọn mới vào số liệu B02. Muốn lãi/lỗ một kỳ khác, đổi Ngày tính (báo cáo chốt tại một thời điểm) và đối chiếu kỳ trước bằng tính năng so sánh kỳ trước nếu cần.'],
    outcome: 'Cây chỉ tiêu B02 tại ngày tính cho biết lãi/lỗ theo từng nhóm chỉ tiêu mẫu B02; các dòng là căn cứ lập báo cáo nộp/lưu hồ sơ khi chuyển sang dạng Print. Chỉ tiêu nào gắn tài khoản số sẽ xuống được tận bút toán gốc để kiểm chứng.',
    actions: [
      { status: 'Dạng bảng', actions: 'Đổi Ngày tính, bật ẩn dòng 0, bật So sánh kỳ trước (lùi một năm theo từng dòng), trang này không có ô Loại báo cáo như Báo cáo cân đối' },
      { status: 'Mở/thu gọn chỉ tiêu', actions: 'Bấm icon xổ ở đầu dòng để xem các dòng chỉ tiêu con của từng nhóm' },
      { status: 'Xuống chứng từ gốc', actions: 'Bấm dòng lá có mã toàn chữ số (trừ mã 0) gắn tài khoản để xem bút toán cấu thành, mã số biểu mẫu 01–60 không xuống chứng từ được' },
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
      'Danh mục phân loại nhân viên (ví dụ nhân viên chính thức, thời vụ, cộng tác viên): tên loại, mã, phạm vi quốc gia/công ty, ngày chốt lương trong kỳ và cờ tự động tạo & xác thực phiếu lương khi chốt (Auto Post). Khác mọi danh mục khác, loại nhân viên không có trạng thái “Đang dùng/Đã lưu trữ”, bản ghi loại không có khái niệm ngừng dùng, chỉ có sửa trực tiếp.',
    when: ['Cần thêm một nhóm nhân viên mới để gán vào hồ sơ nhân viên', 'Cần đối chiếu loại nhân viên nào đang được bao nhiêu người thuộc vào', 'Cấu trúc lương cần áp dụng riêng cho một loại nhân viên'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên, Mã, Quốc gia, số Nhân viên thuộc loại (đếm trực tiếp từ hồ sơ nhân viên hiện tại), Ngày chốt lương, Auto Post và Công ty. Gõ ô tìm kiếm để lọc theo tên/mã; đổi trang ở thanh phân trang.' },
      { title: 'Tạo loại nhân viên', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên loại (bắt buộc), Mã nếu có, chọn Quốc gia/Công ty nếu loại chỉ áp dụng trong phạm vi đó (để trống = mọi quốc gia/công ty), chọn Ngày chốt lương theo mẫu, bật Auto Post nếu muốn hệ thống tự xử lý phiếu lương khi đến ngày chốt, rồi bấm Lưu (icon đĩa mềm ở header).' },
      { title: 'Sửa loại nhân viên', detail: 'Bấm vào một dòng để mở chi tiết, sửa các ô rồi bấm Lưu. Tên mới áp dụng ngay cho mọi nhân viên đang thuộc loại này ở các màn hình khác.' },
      { title: 'Không có thao tác xoá/lưu trữ', detail: 'Trang này cố ý không có nút thùng rác và công tắc đã lưu trữ: đổi nhầm tên/mã thì sửa lại trực tiếp tại chỗ, đừng tạo một loại mới trùng nghĩa rồi bỏ loại cũ.' }
    ],
    rules: [
      'Tên loại là bắt buộc; Ngày chốt lương chỉ nhận các giá trị theo mẫu của hệ thống (ngày 22–31 của tháng lương, trong đó 31 là “ngày cuối tháng”, hoặc ngày 1–9 của tháng sau), không nhập số ngày tự do.',
      'Số nhân viên thuộc loại được đếm trực tiếp từ hồ sơ nhân viên tại thời điểm mở trang, thêm người vào loại ở hồ sơ là cột này tăng theo, không cần khai báo lại ở đây.',
      'STT đầu bảng chỉ là số đếm hiển thị theo trang, không phải mã định danh.'
    ],
    limits: ['Không xoá được bản ghi loại nhân viên ngay cả khi tạo nhầm, tạo nhầm thì liên hệ quản trị hệ thống xử lý dữ liệu nền, thay vì tạo thêm loại tương tự.', 'Chưa có nút nhảy sang danh sách nhân viên đã lọc sẵn theo loại, dùng cột số lượng và danh sách tên nhân viên chỉ đọc ở cuối form chi tiết khi cần đối chiếu.'],
    prerequisites: [
      'Quốc gia và Công ty là dữ liệu nền của hệ thống, nếu danh sách trống, liên hệ quản trị; để trống hai ô này thì loại áp dụng cho mọi quốc gia/công ty.',
      'Hồ sơ nhân viên là nơi gắn từng người vào một loại: tạo loại xong phải mở hồ sơ của từng nhân viên và chọn loại này ở tab Công việc thì loại mới có hiệu lực thực tế.',
      'Cấu trúc lương có thể giới hạn “Loại nhân viên áp dụng”, muốn một cấu trúc chỉ tính cho loại này, khai báo liên kết đó ở trang Cấu trúc lương sau khi đã có loại.'
    ],
    outcome: 'Loại nhân viên xuất hiện trong ô chọn trên hồ sơ nhân viên, vị trí công việc và danh sách “Loại nhân viên áp dụng” của cấu trúc lương. Cột số nhân viên ở trang này tự tăng/giảm theo hồ sơ nhân viên mà không cần sửa lại trang này.',
    actions: [
      { status: 'Mọi loại nhân viên', actions: 'Bấm dòng mở chi tiết để sửa; không có nút lưu trữ/xoá ở bất kỳ trạng thái nào vì bản ghi loại không có khái niệm ngừng dùng' }
    ],
    fields: [
      { name: 'Tên loại nhân viên', detail: 'Bắt buộc, nhãn hiển thị trong mọi ô chọn loại nhân viên trên hệ thống.' },
      { name: 'Mã', detail: 'Mã tắt tuỳ chọn (ví dụ FT cho Full-time). Trang này hiện ô Mã để sửa được dù một số màn hình cấu hình khác ẩn trường này.' },
      { name: 'Quốc gia / Công ty', detail: 'Phạm vi áp dụng của loại: chọn cụ thể khi loại chỉ dùng trong một quốc gia/công ty, để trống là áp dụng chung.' },
      { name: 'Ngày chốt lương (Closing Date)', detail: 'Ngày chốt kỳ lương của nhóm này trong tháng: các ngày 22–31 của tháng lương (31 = ngày cuối tháng) hoặc 1–9 của tháng sau; để trống là không đặt mốc chốt riêng.' },
      { name: 'Auto Post', detail: 'Bật là đánh dấu nhóm này thuộc diện hệ thống tự tạo & xác thực phiếu lương khi đến ngày chốt, chỉ bật khi doanh nghiệp áp dụng quy trình chốt tự động, kiểm tra lại với quản trị trước khi bật.' },
      { name: 'Số nhân viên thuộc loại', detail: 'Chỉ xem: đếm trực tiếp từ hồ sơ nhân viên đang gắn loại này; muốn thêm/bớt người thì sửa ở hồ sơ nhân viên, không sửa tại đây.' }
    ],
    examples: [
      'Không thấy nút thùng rác hay công tắc “Đã lưu trữ” như các danh mục khác: đúng thiết kế của trang này, loại nhân viên không có trạng thái ngừng dùng.',
      'Đổi tên một loại xong thấy nhân viên ở các trang khác đổi theo: hồ sơ nhân viên chỉ lưu mã loại, nhãn lấy từ danh mục này nên sửa tên ở đây đổi nhãn ở khắp nơi, hãy sửa tên thật cẩn thận.',
      'Lưu bị báo ngày chốt lương không hợp lệ: giá trị gửi lên không nằm trong mẫu 22–31/1–9, chọn lại từ danh sách mẫu có sẵn thay vì gõ tay.'
    ],
    scenario:
      'Ví dụ: doanh nghiệp thêm loại “Nhân viên thời vụ”, đặt ngày chốt lương là ngày 25 của tháng lương và tắt Auto Post. Mở hồ sơ của anh Bình ở tab Công việc và chọn loại này; cấu trúc lương theo giờ được giới hạn chỉ áp dụng cho loại thời vụ. Từ đó khi lập phiếu lương tháng cho anh Bình, hệ thống tra đúng loại nhân viên để chọn cấu trúc lương theo giờ thay vì cấu trúc lương cố định của nhân viên chính thức.',
    impacts: [
      'Hồ sơ nhân viên: ô chọn loại nhân viên ở tab Công việc lấy dữ liệu từ đây, sửa tên loại là nhãn trên mọi hồ sơ đổi theo ngay.',
      'Cấu trúc lương: danh sách “Loại nhân viên áp dụng” quyết định cấu trúc nào được dùng khi lập phiếu lương cho từng người, gắn sai loại là phiếu lương có thể tính theo cấu trúc của nhóm khác.',
      'Vị trí công việc: cột “Kiểu nhân viên” của vị trí cũng lấy từ danh mục này, nên nhu cầu tuyển theo từng loại được tách bạch ngay từ khâu mô tả vị trí.',
      'Phiếu lương: ngày chốt lương và cờ Auto Post của loại là căn cứ cấu hình khi hệ thống xử lý phiếu theo đợt chốt của nhóm nhân viên này.'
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
      { title: 'Tạo vị trí mới', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên vị trí (bắt buộc) và Công ty (bắt buộc, lúc tạo mới hệ thống tự chọn công ty đầu tiên trong danh mục, đổi lại nếu cần), chọn Phòng ban/Kiểu nhân viên/Chuyên viên tuyển dụng nếu có, nhập Mục tiêu tuyển và Trình tự, viết Mô tả công việc + Yêu cầu, rồi bấm Lưu ở header.' },
      { title: 'Sửa vị trí', detail: 'Bấm vào một dòng để mở chi tiết. Các ô Phòng ban và Chuyên viên tuyển dụng chỉ hiện người/phòng thuộc đúng công ty đang chọn ở ô Công ty, đổi Công ty là hai ô này lọc lại theo.' },
      { title: 'Ngừng dùng vị trí (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: vị trí chuyển sang đã lưu trữ (Trạng thái “false”), ẩn khỏi mặc định nhưng hồ sơ nhân viên cũ đã gắn vị trí này vẫn nguyên vẹn.' }
    ],
    rules: [
      'Tên vị trí và Công ty là bắt buộc. Phòng ban được chọn phải thuộc đúng công ty đã chọn ở ô Công ty (hoặc phòng ban không gắn công ty), phòng ban của công ty khác sẽ không hiện trong ô chọn.',
      'Số nhân viên hiện tại và Tổng dự kiến được tính trực tiếp từ hồ sơ nhân viên tại thời điểm mở trang: Hiện tại = số hồ sơ đang gắn vị trí này; Dự kiến = Hiện tại + Mục tiêu tuyển. Muốn con số thay đổi đúng cách là sửa hồ sơ nhân viên hoặc Mục tiêu tuyển, không nhập tay hai cột này.',
      'Mô tả công việc giữ nguyên văn bản như đã nhập kể cả mã định dạng HTML nếu dữ liệu cũ có, thấy các mã “<p>…</p>” trong ô mô tả của vị trí cũ là chuyện bình thường, không phải lỗi hiển thị.'
    ],
    limits: ['Kỹ năng mong đợi ở cuối form là khối chỉ xem (đọc từ dữ liệu kỹ năng nền của hệ thống), chưa sửa được danh sách kỹ năng ngay trên trang này.', 'Chưa có trình soạn thảo văn bản giàu định dạng cho Mô tả công việc/Yêu cầu.', 'Thứ tự danh sách sắp theo Trình tự trong phạm vi trang đang xem; chưa có thao tác kéo-thả sắp xếp như bản gốc.'],
    prerequisites: [
      'Công ty phải có sẵn trong dữ liệu nền (hiện tối thiểu một công ty mới chọn được ở ô bắt buộc Công ty).',
      'Phòng ban phải được tạo trước nếu vị trí thuộc một phòng ban cụ thể, và phòng ban đó phải cùng công ty với vị trí.',
      'Kiểu nhân viên nếu vị trí chỉ tuyển một loại nhân viên nhất định; Chuyên viên tuyển dụng phải là một nhân viên đã có hồ sơ thuộc cùng công ty.'
    ],
    outcome: 'Vị trí mới xuất hiện trong ô chọn vị trí trên hồ sơ nhân viên. Số hiện tại và Tổng dự kiến trên trang này/bảng danh sách tự cập nhật khi hồ sơ nhân viên được tạo, đổi vị trí hoặc lưu trữ, không cần quay lại đây sửa số tay.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị vị trí đã lưu trữ”; mở chi tiết và bật lại Đang sử dụng nếu muốn dùng tiếp, các hồ sơ nhân viên cũ đã gắn vị trí vẫn giữ nguyên liên kết' }
    ],
    fields: [
      { name: 'Tên vị trí công việc', detail: 'Bắt buộc, nhãn hiển thị trên hồ sơ nhân viên và các báo cáo nhân sự theo vị trí.' },
      { name: 'Công ty', detail: 'Bắt buộc, quyết định phòng ban/chuyên viên tuyển dụng hiện trong các ô chọn bên dưới; lúc tạo mới hệ thống tự điền công ty đầu tiên trong danh mục.' },
      { name: 'Phòng ban', detail: 'Tuỳ chọn: phòng ban trực thuộc của vị trí, chỉ hiện phòng ban cùng công ty đã chọn ở trên.' },
      { name: 'Kiểu nhân viên', detail: 'Tuỳ chọn: loại nhân viên mà vị trí này hướng tới tuyển, để trống là không giới hạn.' },
      { name: 'Chuyên viên tuyển dụng', detail: 'Tuỳ chọn: nhân viên phụ trách tuyển dụng cho vị trí này, chỉ lọc nhân viên cùng công ty.' },
      { name: 'Mục tiêu tuyển (nhân viên)', detail: 'Số người còn thiếu muốn tuyển thêm cho vị trí: Tổng dự kiến = số hiện tại + mục tiêu này.' },
      { name: 'Mô tả công việc / Yêu cầu', detail: 'Nội dung mô tả và điều kiện ứng viên của vị trí, hai ô văn bản nhiều dòng, giữ nguyên văn như đã nhập.' },
      { name: 'Kỹ năng mong đợi', detail: 'Chỉ xem khi sửa: danh sách kỹ năng gắn với vị trí từ dữ liệu nền, trang này chưa cho sửa danh sách kỹ năng tại chỗ.' }
    ],
    examples: [
      'Đổi Mục tiêu tuyển từ 2 lên 3 mà cột “Tổng dự kiến” trên danh sách cũng tăng theo: đúng thiết kế, trang này tính dự kiến trực tiếp từ số hiện tại cộng mục tiêu mỗi lần mở, không phải con số lưu cứng cần sửa tay.',
      'Ô Phòng ban trống dù chắc chắn có phòng ban đó: phòng ban thuộc công ty khác với ô Công ty đang chọn, đổi lại Công ty cho khớp rồi chọn phòng ban.',
      'Ô Mô tả công việc của vị trí cũ hiện toàn mã “<p>…</p>”: dữ liệu gốc của vị trí đó được viết bằng trình soạn thảo giàu văn bản, hệ thống giữ nguyên văn, khi sửa nội dung, hãy gõ lại đoạn văn bản thuần nếu muốn sạch.'
    ],
    scenario:
      'Ví dụ: Phòng Kỹ thuật cần thêm 2 kỹ sư phần mềm. Tạo vị trí “Kỹ sư phần mềm” thuộc phòng Kỹ thuật, kiểu nhân viên chính thức, mục tiêu tuyển = 2, chuyên viên tuyển dụng là chị Lan. Trang này hiện Số hiện tại = 1 (anh Tuấn đang gắn vị trí này), Tổng dự kiến = 3. Sau khi tuyển và tạo hồ sơ cho chị Mai gắn vị trí này, Số hiện tại tự thành 2 và khoảng thiếu so với mục tiêu hiện rõ ngay trên danh sách vị trí.',
    impacts: [
      'Hồ sơ nhân viên: ô chọn vị trí ở tab Công việc lấy từ đây, đổi tên vị trí là nhãn trên mọi hồ sơ đổi theo; lưu trữ vị trí không gỡ liên kết khỏi các hồ sơ cũ.',
      'Phòng ban: vị trí khai báo phòng ban trực thuộc, một phòng ban đổi tên/di chuyển thì tên đầy đủ của phòng ban đó ở trang Phòng ban và trên vị trí cùng thay đổi theo dữ liệu nền.',
      'Phiếu lương: vị trí của nhân viên là một trong các chiều phân loại khi xem phiếu lương theo nhân sự, hồ sơ gắn sai vị trí sẽ làm báo cáo theo vị trí lệch, dù tiền lương không đổi.'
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
      'Tên phòng ban là bắt buộc. Phòng ban cấp trên không được là chính phòng ban đó hay thuộc cây con cháu của nó, và phải cùng công ty (hoặc không gắn công ty), các phòng ban vi phạm điều kiện này bị loại khỏi ô chọn Phòng ban cấp trên.',
      'Số nhân viên thuộc phòng ban được đếm trực tiếp từ hồ sơ nhân viên theo phòng ban hiện tại của từng người, chuyển người sang phòng khác ở hồ sơ là cột này tự đổi theo, không cần sửa lại trang này.',
      'Tên đầy đủ là trường chỉ đọc do hệ thống tính từ chuỗi phòng ban cha: đổi tên phòng cha hoặc đổi cấp trên thì tên đầy đủ của mọi phòng ban con cháu tự đổi theo sau lần lưu, không nhập tay trường này.',
      'Màu 0 là màu mặc định (không tô); các số 1–11 là màu nhận diện phòng ban trên các màn hình nhân sự khác.'
    ],
    limits: ['Danh sách hiển thị phẳng theo chuẩn chung của hệ thống, chưa có dạng cây thu/mở hay sơ đồ tổ chức.', 'Các nút xem nhanh nhân viên/phòng ban con/kế hoạch của bản Odoo được thể hiện bằng khối chỉ đọc ở cuối form (số nhân viên, danh sách thành viên, phòng ban cấp dưới, số kế hoạch) thay vì nhảy trang.', 'Ghi chú nội bộ của phòng ban (nếu dữ liệu cũ có) được hệ thống giữ nguyên khi lưu từ trang này, hiện chưa có ô để sửa ghi chú tại đây.'],
    prerequisites: [
      'Quản lý phòng ban phải là nhân viên đã có hồ sơ, chọn người đó ở ô Quản lý; chưa có hồ sơ thì tạo hồ sơ trước rồi quay lại đây.',
      'Phòng ban cấp trên phải được tạo trước (theo thứ tự từ tổng công ty xuống bộ phận nhỏ); phòng ban gốc thì để trống ô Phòng ban cấp trên.',
      'Công ty là dữ liệu nền, để trống ô Công ty nghĩa là phòng ban hiển thị với tất cả công ty; khi lưu một phòng chưa gắn công ty, hệ thống gán công ty đầu tiên trong danh mục làm công ty mặc định.'
    ],
    outcome: 'Phòng ban mới xuất hiện trong ô chọn phòng ban trên hồ sơ nhân viên, vị trí công việc, đơn nghỉ và phân bổ nghỉ. Cột số nhân viên và khối thành viên/phòng ban cấp dưới trên trang này tự cập nhật theo hồ sơ nhân viên mà không cần sửa lại phòng ban.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa/tổ chức lại cây; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị phòng ban đã lưu trữ”; mở chi tiết và bật lại Đang sử dụng nếu muốn dùng tiếp, liên kết cũ trên hồ sơ/chứng từ vẫn nguyên vẹn' }
    ],
    fields: [
      { name: 'Tên phòng ban', detail: 'Bắt buộc, tên ngắn của phòng ban, là thành phần cuối cùng trong chuỗi Tên đầy đủ.' },
      { name: 'Quản lý', detail: 'Tuỳ chọn: nhân viên phụ trách phòng ban, chỉ lọc nhân viên cùng công ty với phòng ban đang sửa.' },
      { name: 'Phòng ban cấp trên', detail: 'Tuỳ chọn: phòng cha trực tiếp quản lý phòng này; để trống là phòng gốc. Danh sách đã loại chính phòng đang sửa và toàn bộ cây con cháu của nó, đồng thời chỉ hiện phòng cùng công ty.' },
      { name: 'Công ty', detail: 'Để trống là phòng dùng chung mọi công ty; chọn cụ thể khi phòng chỉ thuộc một công ty, lưu ý hệ thống gán công ty đầu tiên trong danh mục cho phòng chưa gắn công ty khi lưu.' },
      { name: 'Màu sắc', detail: 'Chỉ số màu nhận diện 0–11 của phòng ban trên các màn hình nhân sự; 0 là mặc định không tô màu.' },
      { name: 'Tên đầy đủ', detail: 'Chỉ xem: chuỗi “Phòng cha / … / Phòng này” do hệ thống tính từ cây tổ chức, đổi tên/di chuyển ở form này là chuỗi tự đổi theo để đối chiếu trước khi lưu.' },
      { name: 'Số nhân viên / Thành viên', detail: 'Chỉ xem: đếm và liệt kê nhân viên hiện thuộc phòng ban trực tiếp (không tính phòng con) từ hồ sơ nhân viên.' }
    ],
    examples: [
      'Không chọn được một phòng ban làm cấp trên: phòng đó đang là chính phòng đang sửa, thuộc cây con cháu của nó, hoặc khác công ty, đây là các loại bị hệ thống loại khỏi ô chọn để tránh vòng lặp tổ chức.',
      'Đổi tên một phòng cha xong thấy tên đầy đủ của các phòng con đổi theo ở lần mở trang sau: đúng thiết kế, hệ thống tính lại tên đầy đủ cho toàn cây sau mỗi lần lưu phòng ban.',
      'Cột Nhân viên bằng 0 dù phòng ban là phòng lớn: nhân viên được gắn theo phòng ban trực tiếp của từng người ở hồ sơ, kiểm tra phòng ban trên tab Công việc của từng hồ sơ, kể cả các phòng con bên dưới.'
    ],
    scenario:
      'Ví dụ: tạo “Khối Văn phòng” làm phòng gốc, rồi tạo “Phòng Hành chính nhân sự” với cấp trên là Khối Văn phòng, Tên đầy đủ hiện “Khối Văn phòng / Phòng Hành chính nhân sự”. Chuyển chị Hoa sang phòng này ở hồ sơ nhân viên: cột Nhân viên của phòng thành 1 và tên chị Hoa xuất hiện trong khối Thành viên. Khi chị Hoa lập đơn nghỉ, phòng ban trên đơn tự là Phòng Hành chính nhân sự theo hồ sơ của chị, không phải chọn tay phòng ban trên từng đơn.',
    impacts: [
      'Hồ sơ nhân viên: phòng ban ở tab Công việc lấy từ đây, lưu trữ một phòng ban không gỡ phòng khỏi các hồ sơ cũ, nhưng người dùng mới sẽ không chọn lại được phòng đã lưu trữ.',
      'Đơn nghỉ và phân bổ nghỉ: phòng ban trên đơn/phân bổ suy từ hồ sơ nhân viên thuộc phòng ban nào, sai phòng ban trên hồ sơ là đơn nghỉ của người đó hiện sai phòng ở mọi màn hình tra cứu.',
      'Vị trí công việc: mỗi vị trí khai báo phòng ban trực thuộc tại đây, cơ cấu phòng ban thay đổi thì vị trí nên được rà soát lại để khớp phòng mới.',
      'Toàn bộ tra cứu nhân sự: tên đầy đủ của phòng ban là nhãn hiển thị trên lưới chấm công, lưới nghỉ và danh sách nhân viên, đổi tên một phòng là nhãn đổi ở khắp các nơi tra cứu.'
    ],
    related: ['F-01', 'F-34', 'F-25', 'F-26']
  },
  {
    code: 'F-24',
    anchor: 'tong-quan-nghi-phep',
    title: 'Tổng quan ngày nghỉ (lưới tháng)',
    icon: 'tabler-calendar-month',
    route: '/payroll/time-off',
    menuPath: 'Bảng lương → Tổng quan ngày nghỉ',
    purpose:
      'Xem toàn bộ đơn nghỉ của mọi nhân viên trên một lưới tháng (hàng là nhân viên, cột là từng ngày) và thao tác ngay tại ô ngày: xem các đơn phủ ngày đó, tạo/sửa đơn, duyệt/từ chối/huỷ, như bản đồ gantt tháng. Cùng một nguồn dữ liệu đơn nghỉ với trang Ngày nghỉ dạng danh sách: trang này hợp để nhìn tổng quan theo tháng và xử lý nhanh theo ngày, trang danh sách hợp để tìm/duyệt từng đơn lẻ.',
    when: ['Cần nhìn nhanh cả tháng ai đang nghỉ ngày nào để xếp lịch làm việc', 'Cần tạo đơn nghỉ nhanh cho một nhân viên ngay tại ngày bắt đầu nghỉ', 'Quản lý cần duyệt/từ chối đơn ngay trên lưới tháng'],
    steps: [
      { title: 'Chọn tháng và xem lưới', detail: 'Bấm nút tháng trước/sau ở header (hoặc nút Tải lại icon làm mới, lưu ý trang này không có nút tạo mới riêng trên thanh công cụ). Mỗi ô ngày hiện mã loại nghỉ rút gọn kèm phân đoạn (ví dụ 105, ½S buổi sáng, ½C buổi chiều, hoặc số giờ) trên nền màu theo trạng thái duyệt; ngày nghỉ theo lịch làm việc được tô nền mờ, hôm nay được tô cam nhạt. Rê chuột lên ô có đơn để xem danh sách từng đơn trong tooltip.' },
      { title: 'Tạo đơn nghỉ tại ô ngày', detail: 'Bấm vào bất kỳ ô ngày nào (kể cả ô trống) để mở hộp thoại của ngày đó → Tạo đơn nghỉ → chọn Loại nghỉ (chỉ hiện loại còn được chọn khi tạo đơn), lý do tuỳ chọn, Từ ngày/Đến ngày và Thời lượng theo loại (cả ngày, buổi sáng/chiều với loại nửa ngày, hoặc theo giờ) → Tạo đơn. Đơn mới vào trạng thái Chờ duyệt.' },
      { title: 'Duyệt / từ chối / huỷ trên thẻ đơn', detail: 'Trong hộp thoại ngày, mỗi đơn có thẻ riêng với nút theo trạng thái: Duyệt (loại duyệt hai bậc thì lần bấm đầu là “Duyệt bước 1”, lần sau mới là duyệt cuối), Đưa về chờ duyệt, Từ chối, Huỷ đơn, Sửa (lưu sửa là đơn quay về chờ duyệt), Xoá (chỉ khi chưa duyệt). Thao tác xong lưới tự tải lại tháng hiện tại.' },
      { title: 'Sửa đơn từ thẻ đơn', detail: 'Trên thẻ đơn đang ở trạng thái cho phép, bấm Sửa để mở form sửa trong cùng hộp thoại, đổi ngày/thời lượng/lý do rồi lưu, lưu xong đơn quay về Chờ duyệt như đơn mới sửa, cần duyệt lại từ đầu.' }
    ],
    lifecycle: ['Chờ duyệt', 'Duyệt bước 1', 'Đã duyệt', 'Từ chối', 'Đã huỷ'],
    rules: [
      'Đơn nghỉ không có trạng thái Nháp: tạo xong là Chờ duyệt ngay, phải qua duyệt mới có hiệu lực với chấm công và phiếu lương.',
      'Loại nghỉ duyệt hai bậc (both) phải duyệt hai lần liên tiếp: lần đầu lên Duyệt bước 1 chưa trừ số dư và chưa có hiệu lực chính thức, lần hai mới thành Đã duyệt.',
      'Chỉ đơn Đã duyệt mới được tính vào phiếu lương (dòng nghỉ theo loại có trả hay không trả) và giảm số dư phân bổ, đơn chờ duyệt/từ chối không ảnh hưởng tiền lương.',
      'Sửa một đơn (trừ đơn đã Đã duyệt/Từ chối) luôn đưa đơn về Chờ duyệt, coi như làm lại quy trình duyệt, không giữ nguyên kết quả duyệt cũ.',
      'Loại nghỉ bật “Cho phép âm” được duyệt vượt số dư hiện có tới ngưỡng Âm tối đa đã khai, nhưng vẫn phải đã có phân bổ đã duyệt cho loại đó; chưa có phân bổ đã duyệt nào thì vẫn bị chặn dù còn ngưỡng âm.',
      'Lưới này chỉ hiện đơn nghỉ thật: các dòng tăng ca mà hệ thống chấm công ghi nhận vào cùng kho dữ liệu đơn để tính lương (hiện đúng chỗ ở trang Chấm công) đã được tách ra khỏi danh sách đơn nghỉ ở cả trang này lẫn trang Ngày nghỉ danh sách, thấy một dòng tăng ca ở đây là dữ liệu cũ từ trước thay đổi này hoặc hệ thống nền chưa chạy bản mới, không phải đơn nghỉ cần duyệt.'
    ],
    limits: ['Chưa có tạo đơn cho nhiều nhân viên cùng lúc (nghỉ theo nhóm/phòng), tạo từng người tại ô ngày của người đó.', 'Chưa có đính kèm giấy tờ chứng minh cho loại nghỉ yêu cầu chứng từ; chưa có góc nhìn năm dạng lịch/gantt như bản gốc.', 'Trang này chỉ hiện số dư còn lại khi tạo/sửa đơn, quản lý hạn mức gốc nằm ở Phân bổ ngày nghỉ.'],
    prerequisites: [
      'Nhân viên phải có hồ sơ và được gắn Lịch làm việc, lịch quyết định đâu là ngày làm việc/ngày nghỉ theo lịch, giờ chuẩn mỗi ngày để tính thời lượng nửa ngày/theo giờ.',
      'Loại nghỉ phải là Loại thời gian đã bật “Chọn được khi tạo đơn nghỉ”, loại chưa bật sẽ không hiện trong ô chọn Loại nghỉ của form tạo đơn ở cả hai trang nghỉ.',
      'Nếu loại nghỉ yêu cầu cấp phát, nhân viên phải có Phân bổ ngày nghỉ đã duyệt cho loại đó thì mới còn số dư để duyệt đơn, thiếu phân bổ thì bước duyệt sẽ bị chặn kèm lý do số dư.',
      'Ngày lễ chung và kỳ nghỉ theo lịch từng người đến từ dữ liệu Lịch làm việc, nền mờ cuối tuần/lễ trên lưới là nhờ dữ liệu này, không khai báo lại ở trang nghỉ.'
    ],
    outcome: 'Đơn nghỉ duyệt xong hiện nền Đã duyệt trên lưới tháng ở cả trang này và trang Ngày nghỉ danh sách vì cùng một nguồn dữ liệu; ngày đó trở thành ngày nghỉ của nhân viên trên lưới Chấm công và sinh dòng nghỉ trên phiếu lương kỳ tương ứng. Số dư phân bổ giảm đúng thời lượng đã duyệt.',
    actions: [
      { status: 'Chờ duyệt (confirm)', actions: 'Duyệt (hoặc Duyệt bước 1 với loại duyệt hai bậc) · Từ chối · Huỷ đơn · Sửa · Xoá' },
      { status: 'Duyệt bước 1 (validate1)', actions: 'Duyệt bước cuối · Đưa về chờ duyệt · Từ chối · Huỷ đơn · Sửa, lưu sửa là quay về Chờ duyệt' },
      { status: 'Đã duyệt (validate)', actions: 'Đưa về chờ duyệt (để duyệt lại từ đầu) hoặc Huỷ đơn, không sửa ngày và không xoá trực tiếp được' },
      { status: 'Từ chối (refuse) / Đã huỷ (cancel)', actions: 'Đưa về chờ duyệt để xử lý lại; đơn đã huỷ còn sửa/xoá được, đơn đã từ chối không sửa trực tiếp mà phải đưa về chờ duyệt trước' }
    ],
    fields: [
      { name: 'Loại nghỉ', detail: 'Bắt buộc: loại thời gian dùng cho nghỉ còn được chọn khi tạo đơn, mã loại rút gọn hiện trên ô lưới (bỏ tiền tố LEAVE).' },
      { name: 'Từ ngày / Đến ngày', detail: 'Bắt buộc: khoảng nghỉ của đơn; thời lượng được tính theo Lịch làm việc của nhân viên cho khoảng này.' },
      { name: 'Thời lượng', detail: 'Theo đơn vị của loại nghỉ: cả ngày / buổi sáng / buổi chiều với loại nửa ngày, hoặc số giờ cụ thể với loại theo giờ (không vượt quá giờ chuẩn của khoảng).' },
      { name: 'Số dư còn lại', detail: 'Chỉ xem, hiện trong form khi loại yêu cầu cấp phát: quỹ đã phân bổ đã duyệt trừ đi các đơn đã duyệt của loại đó, duyệt đơn vượt số dư sẽ bị chặn.' },
      { name: 'Lý do (mô tả)', detail: 'Tuỳ chọn: ghi chú của đơn nghỉ, hiện trên thẻ đơn và trang Ngày nghỉ danh sách.' }
    ],
    examples: [
      'Bấm ô ngày trống cuối tuần/lễ vẫn tạo đơn được: nền mờ chỉ chỉ “ngày không làm việc theo lịch”, không cấm khai báo nghỉ, thời lượng thực tính lúc lưu sẽ theo lịch của nhân viên cho khoảng đã chọn.',
      'Tạo đơn xong không thấy ô lưới đổi màu: đơn mới ở Chờ duyệt (nền xanh dương nhạt) chứ chưa có hiệu lực, phải duyệt xong mới chuyển nền Đã duyệt và mới vào chấm công/phiếu lương.',
      'Duyệt bị chặn với thông báo thiếu số dư: loại nghỉ này yêu cầu phân bổ mà nhân viên chưa có phân bổ đã duyệt đủ cho thời lượng, bổ sung phân bổ và duyệt phân bổ trước, quay lại duyệt đơn sau.',
      'Cần sửa ngày của một đơn đã Đã duyệt: đưa đơn về Chờ duyệt trước (thẻ đơn có nút Đưa về chờ duyệt), sửa xong phải duyệt lại, hệ thống không cho sửa trực tiếp đơn đã có hiệu lực.'
    ],
    scenario:
      'Ví dụ: chị An xin nghỉ phép năm 2 ngày (15–16/06). Tại ô 15/06 của chị trên lưới, bấm Tạo đơn nghỉ, chọn loại Nghỉ phép năm (loại này yêu cầu phân bổ và chị còn 10 ngày dư), thời lượng cả ngày. Đơn ở Chờ duyệt; trưởng phòng bấm Duyệt bước 1 rồi Duyệt lần hai, ô 15–16/06 chuyển nền Đã duyệt, số dư phép của chị trên trang Phân bổ giảm 2 ngày, lưới Chấm công hai ngày đó thành ngày nghỉ theo đơn thay vì ca làm, và khi lập phiếu lương tháng 06 hai ngày này xuất hiện ở tab Ngày công với trạng thái có trả lương như cấu hình loại nghỉ.',
    impacts: [
      'Trang Ngày nghỉ danh sách: cùng một nguồn đơn, tạo/duyệt ở lưới này hiện ngay ở danh sách và ngược lại; duyệt hàng loạt từng đơn nên dùng Ngày nghỉ (danh sách + chi tiết).',
      'Chấm công: đơn Đã duyệt phủ ngày nào thì lưới chấm công ngày đó thành ngày nghỉ của nhân viên (thay cho giờ làm kỳ vọng), ảnh hưởng giờ chuẩn và dòng tăng ca của tháng.',
      'Phiếu lương: chỉ đơn Đã duyệt mới sinh dòng ngày công nghỉ trên phiếu lương, dòng nghỉ có trả hay không trả theo cấu hình “Tính là/Tỷ lệ trả lương” của Loại thời gian.',
      'Số dư phân bổ: duyệt cuối một đơn làm tăng phần “Đã dùng” của phân bổ tương ứng; huỷ/đưa về chờ duyệt đơn đã duyệt sẽ hoàn lại số dư theo đúng thời lượng.'
    ],
    related: ['F-25', 'F-26', 'F-27', 'F-28', 'F-02', 'F-03']
  },
  {
    code: 'F-25',
    anchor: 'ngay-nghi',
    title: 'Ngày nghỉ (danh sách + chi tiết)',
    icon: 'tabler-calendar-off',
    route: '/payroll/leaves',
    menuPath: 'Bảng lương → Ngày nghỉ',
    purpose:
      'Quản lý từng đơn nghỉ (hr.leave) dạng danh sách có tìm kiếm/lọc và form chi tiết một khối: xem toàn bộ đơn của mọi nhân viên, duyệt/từ chối nhanh ngay trên dòng đang chờ, hoặc mở chi tiết để sửa và xử lý theo trạng thái. Đây là mặt danh sách của cùng nguồn dữ liệu với lưới Tổng quan ngày nghỉ, khác lưới ở chỗ tìm/lọc/duyệt theo từng đơn; muốn nhìn cả tháng ai nghỉ ngày nào hoặc tạo đơn ngay tại ô ngày thì dùng Tổng quan ngày nghỉ (lưới tháng).',
    when: ['Cần tìm một đơn nghỉ cụ thể theo nhân viên/loại nghỉ/trạng thái', 'Quản lý/HR cần duyệt hàng loạt đơn đang Chờ duyệt trong kỳ', 'Nhân viên cần tạo đơn nghỉ của mình và theo dõi số dư còn lại ngay trên form'],
    steps: [
      { title: 'Tìm và lọc danh sách', detail: 'Gõ ô tìm kiếm (theo nhân viên/mô tả/mã loại) và lọc Trạng thái/Loại nghỉ nếu cần; đổi trang ở thanh phân trang cuối bảng. Cột Trạng thái hiện mã trạng thái chữ thường (confirm/validate1/validate/refuse/cancel, đối chiếu nghĩa ở bảng dịch mã trạng thái trong tài liệu này).' },
      { title: 'Duyệt/từ chối nhanh trên dòng', detail: 'Dòng đang Chờ duyệt có icon duyệt (✔) và từ chối (✖) ở cuối dòng: bấm ✔ là duyệt ngay không hỏi lại (loại duyệt hai bậc thì nhãn là “Duyệt bước 1” ở lần đầu), bấm ✖ là từ chối ngay. Lỗi chặn (ví dụ thiếu số dư) hiện nguyên văn ở dòng đỏ đầu trang.' },
      { title: 'Tạo đơn nghỉ', detail: 'Bấm Tạo mới (dấu cộng), chọn Nhân viên và Loại nghỉ (chỉ loại còn chọn được khi tạo đơn), điền Từ ngày/Đến ngày và Thời lượng theo loại, xem dòng Số dư còn lại nếu loại yêu cầu phân bổ, rồi bấm Lưu. Đơn mới vào Chờ duyệt.' },
      { title: 'Mở chi tiết để sửa và xử lý', detail: 'Bấm dòng để mở chi tiết: các nút Duyệt/Từ chối/Huỷ/Đưa về chờ duyệt/Xoá hiện theo trạng thái của đơn; sửa form rồi bấm Lưu khi đơn còn sửa được. Đơn đang Duyệt bước 1 hiện form chỉ xem ở trang này, muốn sửa đơn ở trạng thái đó, mở lưới Tổng quan ngày nghỉ tại ngày của đơn.' }
    ],
    lifecycle: ['Chờ duyệt', 'Duyệt bước 1', 'Đã duyệt', 'Từ chối', 'Đã huỷ'],
    rules: [
      'Đơn nghỉ không có trạng thái Nháp: tạo xong là Chờ duyệt, chỉ Đã duyệt mới có hiệu lực với chấm công và phiếu lương.',
      'Lưu sửa một đơn đưa đơn về Chờ duyệt, kết quả duyệt trước đó không còn hiệu lực, phải duyệt lại.',
      'Duyệt đơn của loại yêu cầu phân bổ bị chặn khi số dư (phân bổ đã duyệt trừ đơn đã duyệt) không đủ cho thời lượng của đơn, trừ loại bật “Cho phép âm” được vượt số dư tới ngưỡng Âm tối đa, với điều kiện vẫn đã có phân bổ đã duyệt cho loại đó.'
    ],
    limits: ['Chưa có duyệt/từ chối hàng loạt nhiều dòng cùng lúc, duyệt từng dòng bằng icon ✔/✖ hoặc từng đơn ở chi tiết.', 'Chưa có đính kèm giấy tờ cho loại nghỉ yêu cầu chứng từ; người duyệt lần đầu/lần hai thường trống vì hệ thống chưa gắn người đăng nhập làm người duyệt trên đơn.', 'Đơn Duyệt bước 1 chỉ xem ở trang này (sửa ở lưới nếu cần).'],
    prerequisites: [
      'Nhân viên phải có hồ sơ gắn Lịch làm việc: lịch quyết định ngày/giờ chuẩn để tính thời lượng đơn và nửa ngày.',
      'Loại nghỉ phải là Loại thời gian bật “Chọn được khi tạo đơn nghỉ”; loại chưa bật sẽ vắng trong ô chọn Loại nghỉ ở cả trang này lẫn lưới.',
      'Loại yêu cầu phân bổ cần Phân bổ ngày nghỉ đã duyệt cho nhân viên đó, dòng Số dư còn lại trên form chính là quỹ từ các phân bổ đã duyệt trừ các đơn đã duyệt.'
    ],
    outcome: 'Đơn nghỉ xuất hiện ở đây và trên lưới Tổng quan như một nguồn dữ liệu duy nhất; đơn Đã duyệt phủ ngày nào thì lưới Chấm công thành ngày nghỉ ngày đó và phiếu lương sinh dòng nghỉ tương ứng, đồng thời số dư phân bổ bị trừ đúng thời lượng.',
    actions: [
      { status: 'Chờ duyệt (confirm)', actions: 'Icon ✔ Duyệt / ✖ Từ chối ngay trên dòng; mở chi tiết để Sửa · Huỷ · Xoá' },
      { status: 'Duyệt bước 1 (validate1)', actions: 'Form chỉ xem ở trang này; icon ✔ trên dòng là duyệt bước cuối; muốn sửa hãy dùng lưới Tổng quan ngày nghỉ' },
      { status: 'Đã duyệt (validate)', actions: 'Chỉ xem và Đưa về chờ duyệt/Huỷ từ chi tiết, không sửa ngày, không xoá trực tiếp' },
      { status: 'Từ chối (refuse)', actions: 'Đưa về chờ duyệt để xử lý lại; không sửa trực tiếp' },
      { status: 'Đã huỷ (cancel)', actions: 'Sửa được (lưu sửa quay về Chờ duyệt) hoặc Xoá qua hộp xác nhận' }
    ],
    fields: [
      { name: 'Nhân viên', detail: 'Bắt buộc: người nghỉ, Phòng ban trên form tự hiện theo hồ sơ của người này, không chọn tay.' },
      { name: 'Loại nghỉ', detail: 'Bắt buộc: loại thời gian còn chọn được khi tạo đơn; Kiểu duyệt của loại hiện chỉ đọc cạnh ô này (duyệt thẳng hay hai bậc).' },
      { name: 'Từ ngày / Đến ngày', detail: 'Bắt buộc: khoảng nghỉ của đơn; hệ thống tính thời lượng theo Lịch làm việc của nhân viên trong khoảng này.' },
      { name: 'Thời lượng', detail: 'Chọn theo đơn vị của loại: cả ngày, buổi sáng/chiều với loại nửa ngày, hoặc số giờ với loại theo giờ (ô Số giờ nghỉ chỉ hiện với loại theo giờ).' },
      { name: 'Số dư còn lại', detail: 'Chỉ xem, hiện cho loại yêu cầu phân bổ: quỹ phân bổ đã duyệt trừ đơn đã duyệt, số này quyết định đơn có duyệt được hay không.' },
      { name: 'Thời lượng đã tính / Người duyệt', detail: 'Chỉ xem ở cuối form: tổng ngày/giờ hệ thống tính cho đơn và người duyệt lần đầu/lần hai nếu có ghi nhận.' }
    ],
    examples: [
      'Không thấy icon duyệt trên dòng: dòng đó không ở trạng thái Chờ duyệt, mở chi tiết để xem trạng thái đầy đủ và nút xử lý của nó.',
      'Danh sách không có loại nghỉ vừa tạo ở trang Loại thời gian: kiểm tra loại đó đã bật “Chọn được khi tạo đơn nghỉ” chưa, tắt là loại ẩn khỏi mọi form tạo đơn nghỉ.',
      'Bấm duyệt mà bị báo thiếu số dư: bổ sung/duyệt Phân bổ ngày nghỉ cho nhân viên đó trước rồi duyệt lại đơn, hệ thống chặn đúng ở bước duyệt, không chặn lúc tạo đơn.'
    ],
    scenario:
      'Ví dụ: tuần này có 12 đơn nghỉ phép năm đang Chờ duyệt. Lọc Trạng thái = Chờ duyệt, Loại nghỉ = Nghỉ phép năm trên trang này, lần lượt bấm ✔ trên từng dòng. Hai đơn của nhân viên thuộc loại duyệt hai bậc dừng ở Duyệt bước 1 sau lần bấm đầu; bấm ✔ thêm lần nữa ở chi tiết mới thành Đã duyệt. Từ thời điểm đó, hai ngày nghỉ của họ hiện nền Đã duyệt trên lưới Tổng quan, lưới Chấm công tháng ghi nhận ngày nghỉ, và số dư phép của họ ở trang Phân bổ giảm đúng số ngày đã duyệt.',
    impacts: [
      'Tổng quan ngày nghỉ: cùng nguồn đơn, mọi thao tác ở đây (tạo/duyệt/huỷ/sửa) hiện ngay trên lưới tháng và ngược lại, không có dữ liệu riêng hai nơi.',
      'Chấm công: đơn Đã duyệt biến ngày đó thành ngày nghỉ (không còn giờ làm kỳ vọng) trên lưới chấm công của tháng tương ứng.',
      'Phiếu lương: đơn Đã duyệt sinh dòng ngày công nghỉ trên phiếu của kỳ chứa nó, có trả lương hay không theo Tỷ lệ trả lương của Loại thời gian.',
      'Phân bổ ngày nghỉ: mỗi đơn duyệt cuối làm tăng phần Đã dùng của phân bổ; đưa đơn đã duyệt về chờ duyệt/huỷ sẽ hoàn lại số dư tương ứng.'
    ],
    related: ['F-24', 'F-26', 'F-27', 'F-02', 'F-03']
  },
  {
    code: 'F-26',
    anchor: 'phan-bo-ngay-nghi',
    title: 'Phân bổ ngày nghỉ',
    icon: 'tabler-calendar-plus',
    route: '/payroll/leave-allocations',
    menuPath: 'Bảng lương → Phân bổ ngày nghỉ',
    purpose:
      'Quản lý việc cấp hạn mức ngày nghỉ (hr.leave.allocation): cấp cho một nhân viên một số ngày/giờ nghỉ của một loại có yêu cầu phân bổ, trong một khoảng hiệu lực, kèm lý do và tuỳ chọn gắn kế hoạch tích lũy (cộng dồn phép theo thời gian). Phân bổ đã duyệt là “quỹ” để các đơn nghỉ của loại đó được duyệt, chưa duyệt thì quỹ chưa tồn tại dù đã tạo bản nháp phân bổ.',
    when: ['Đầu năm/đầu kỳ cần cấp hạn mức phép năm cho nhân viên', 'Cần bổ sung hạn mức giữa kỳ (nghỉ ốm có hưởng lương, nghỉ đặc biệt…) khi quỹ hiện tại đã cạn', 'Cần tra một nhân viên đã được cấp bao nhiêu, đã dùng bao nhiêu, còn lại bao nhiêu cho từng loại nghỉ'],
    steps: [
      { title: 'Tìm và xem danh sách', detail: 'Bảng hiện Nhân viên, Phòng ban, Loại phân bổ, Tiêu đề, Hiệu lực từ/đến (đến trống hiện “Không giới hạn”), Số lượng phân bổ, Còn lại và Trạng thái. Lọc theo Trạng thái/Loại phân bổ hoặc gõ tìm kiếm theo nhân viên/tiêu đề.' },
      { title: 'Tạo phân bổ', detail: 'Bấm Tạo mới (dấu cộng), điền Tiêu đề, chọn Nhân viên (Phòng ban tự điền theo hồ sơ của người đó), chọn Loại phân bổ (chỉ loại yêu cầu phân bổ và còn chọn được khi tạo đơn nghỉ), Ngày bắt đầu hiệu lực (bắt buộc), Ngày hết hiệu lực nếu có hạn, Số lượng phân bổ theo ngày hoặc giờ tuỳ loại, Kế hoạch tích lũy nếu áp dụng và Lý do, rồi bấm Lưu. Phân bổ vào Chờ duyệt (riêng loại không cần duyệt thì tự sang Đã duyệt ngay).' },
      { title: 'Phê duyệt / Xác thực / Từ chối', detail: 'Trên dòng chờ duyệt có icon ✔ chạy đúng bước đang mở (loại duyệt hai bậc: lần đầu “Phê duyệt” lên Duyệt bước 1, lần hai “Xác thực” mới thành Đã duyệt) và icon ✖ Từ chối. Lỗi chặn hiện nguyên văn ở đầu trang.' },
      { title: 'Sửa / Xoá', detail: 'Chi tiết đang Chờ duyệt/Duyệt bước 1 sửa được các ô còn mở theo trạng thái rồi bấm Lưu; chỉ phân bổ Chờ duyệt/Từ chối mới có nút Xoá (qua hộp xác nhận), phân bổ đã duyệt hoặc đã có đơn nghỉ duyệt trong hạn thì không xoá được.' }
    ],
    lifecycle: ['Chờ duyệt', 'Duyệt bước 1', 'Đã duyệt', 'Từ chối'],
    rules: [
      'Chỉ phân bổ Đã duyệt mới vào quỹ số dư: số dư trên form tạo/duyệt đơn nghỉ tính từ các phân bổ đã duyệt còn hiệu lực trừ các đơn nghỉ đã duyệt của loại đó.',
      'Loại phân bổ phải là loại thời gian yêu cầu phân bổ và còn chọn được khi tạo đơn nghỉ, các loại nghỉ không yêu cầu quỹ sẽ không hiện trong ô này.',
      'Số lượng nhập theo đơn vị của loại đó (ngày với loại nghỉ theo ngày, giờ với loại theo giờ), hệ thống tự quy đổi hai chiều theo giờ chuẩn ngày của lịch làm việc.',
      'Kế hoạch tích lũy được chọn phải thuộc cùng loại công với phân bổ; hiệu lực kết thúc để trống nghĩa là không giới hạn tới khi có phân bổ thay thế.'
    ],
    limits: ['Chưa có màn hình quản lý bản thân kế hoạch tích lũy/cộng dồn tự động (định nghĩa chu kỳ cộng phép) trên giao diện, trang này chỉ chọn kế hoạch có sẵn khi tạo phân bổ. Hệ thống nền đã có endpoint chạy cộng dồn thủ công POST /hrm/hr/time-offs/accruals/run (kèm tuỳ chọn dryRun chỉ mô phỏng không ghi dữ liệu), trên giao diện hiện chưa có nút gọi, nghiệp vụ cộng dồn cần quản trị hệ thống xử lý.', 'Chưa hỗ trợ phân bổ âm (cấp vượt quỹ trước cho loại cho phép âm) trên giao diện.', 'Người phê duyệt lần đầu/lần hai thường trống vì hệ thống chưa gắn người đăng nhập làm người duyệt trên phân bổ.'],
    prerequisites: [
      'Nhân viên phải có hồ sơ: Phòng ban trên phân bổ tự lấy theo hồ sơ của người đó, và lịch làm việc của nhân viên là căn cứ quy đổi ngày ⇄ giờ cho loại theo giờ.',
      'Loại phân bổ phải được khai báo trước ở Loại thời gian với “Yêu cầu phân bổ” bật và “Chọn được khi tạo đơn nghỉ” bật, thiếu một trong hai cờ là loại không hiện ở đây.',
      'Kế hoạch tích lũy (tuỳ chọn) là dữ liệu nền có sẵn của hệ thống và phải cùng loại công với phân bổ đang tạo.'
    ],
    outcome: 'Phân bổ Đã duyệt làm tăng quỹ số dư của nhân viên cho loại đó: dòng Số dư còn lại trên form đơn nghỉ tăng đúng số cấp (trừ phần đã dùng), và các đơn nghỉ đang chờ duyệt đủ số dư mới duyệt được. Cột Còn lại của từng dòng phân bổ trên trang này luôn bằng Đã cấp trừ Đã dùng trong hạn hiệu lực.',
    actions: [
      { status: 'Chờ duyệt (confirm)', actions: 'Icon ✔ Phê duyệt (loại hai bậc) / Xác thực (loại duyệt thẳng) · ✖ Từ chối · Sửa · Xoá' },
      { status: 'Duyệt bước 1 (validate1)', actions: 'Icon ✔ Xác thực bước cuối · ✖ Từ chối · Sửa các ô còn mở theo trạng thái' },
      { status: 'Đã duyệt (validate)', actions: 'Chỉ xem số dư đã cấp/đã dùng/còn lại, không sửa, không xoá, không duyệt lại' },
      { status: 'Từ chối (refuse)', actions: 'Xoá được qua hộp xác nhận; loại duyệt hai bậc còn có thể phê duyệt lại từ trạng thái này, loại duyệt thẳng thì không' }
    ],
    fields: [
      { name: 'Tiêu đề', detail: 'Tên đợt cấp (ví dụ “Phép năm 2026”), hiện trên danh sách và khi đối chiếu số dư.' },
      { name: 'Nhân viên', detail: 'Bắt buộc: người được cấp hạn mức. Loại/phòng ban khoá dần khi phân bổ tiến tới Đã duyệt.' },
      { name: 'Phòng ban', detail: 'Mặc định theo hồ sơ nhân viên tại thời điểm tạo, là phòng ban ghi trên phân bổ để tra cứu, không phải nơi cấp quỹ riêng theo phòng.' },
      { name: 'Loại phân bổ', detail: 'Bắt buộc: loại thời gian yêu cầu phân bổ; đơn vị số lượng và kiểu duyệt kế thừa từ loại này.' },
      { name: 'Ngày bắt đầu / hết hiệu lực', detail: 'Khoảng mà quỹ được dùng: đơn nghỉ chỉ trừ vào phân bổ khi ngày nghỉ nằm trong hạn này; hết hiệu lực trống là “Không giới hạn”.' },
      { name: 'Số lượng phân bổ', detail: 'Bắt buộc: tổng ngày (hoặc giờ) cấp cho đợt này, là trần của cột Đã cấp tối đa ở khối chỉ đọc khi sửa.' },
      { name: 'Kế hoạch tích lũy', detail: 'Tuỳ chọn: kế hoạch cộng dồn phép gắn với đợt cấp (chỉ hiện các kế hoạch cùng loại công đang chọn).' },
      { name: 'Đã cấp tối đa / Đã dùng / Còn lại', detail: 'Chỉ xem khi sửa: ba số dư của riêng phân bổ này, Còn lại = Đã cấp − Đã dùng; Đã dùng tăng theo các đơn nghỉ đã duyệt thuộc loại trong hạn.' }
    ],
    examples: [
      'Nhân viên báo “không xin được phép, hệ thống báo hết số dư” mà phân bổ trên trang này vẫn còn số: kiểm tra hạn hiệu lực của phân bổ có phủ ngày nghỉ xin hay không, quỹ ngoài hạn không dùng được cho ngày đó.',
      'Tạo phân bổ xong chưa thấy số dư tăng trên form đơn nghỉ: phân bổ mới ở Chờ duyệt, quỹ chỉ cộng khi phân bổ Đã duyệt.',
      'Không xoá được một phân bổ đã duyệt: đúng rào bảo vệ, quỹ đã vào sổ và có thể đã bị đơn nghỉ tiêu dùng; muốn thu hồi thì xử lý bằng một đợt phân bổ điều chỉnh được duyệt thay vì xoá lịch sử.'
    ],
    scenario:
      'Ví dụ đầu năm 2026: HR tạo phân bổ “Phép năm 2026” cho chị An: loại Nghỉ phép năm, hiệu lực 01/01–31/12/2026, số lượng 12 ngày, lý do “Cấp phép năm theo chính sách”. Phân bổ ở Chờ duyệt → quản lý Phê duyệt → Xác thực (loại duyệt hai bậc) → Đã duyệt. Từ đây dòng Số dư còn lại trên form đơn nghỉ của chị An hiện 12 ngày; mỗi đơn phép năm đã duyệt trừ dần số này (còn cột Còn lại của phân bổ trên trang này giảm theo), hết năm phân bổ hết hiệu lực và sang năm cấp đợt mới.',
    impacts: [
      'Đơn nghỉ ở Tổng quan và Ngày nghỉ danh sách: số dư hiện trên form và rào chặn bước duyệt đều lấy quỹ từ các phân bổ đã duyệt ở đây, thiếu/hết quỹ là đơn không duyệt được dù nhân viên còn ngày nghỉ thực tế theo lịch.',
      'Phiếu lương: gián tiếp qua đơn nghỉ, chỉ đơn Đã duyệt (điều kiện là quỹ đủ) mới sinh dòng ngày công nghỉ trên phiếu lương.',
      'Vị trí/Phòng ban không bị ảnh hưởng ngược: phòng ban trên phân bổ chỉ là nhãn tra cứu lấy từ hồ sơ nhân viên tại thời điểm tạo.'
    ],
    related: ['F-25', 'F-24', 'F-27', 'F-01']
  },
  {
    code: 'F-27',
    anchor: 'loai-thoi-gian',
    title: 'Loại thời gian',
    icon: 'tabler-clock',
    route: '/payroll/configuration/time-types',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Loại thời gian',
    purpose:
      'Danh mục nền định nghĩa mọi “loại công”: làm việc thường, tăng ca, nghỉ phép, nghỉ ốm, nghỉ không lương… Mỗi loại khai báo tính là Giờ làm việc hay Vắng mặt, đơn vị ngày/giờ, kiểu thời lượng (cả ngày/nửa ngày/theo giờ), tỷ lệ trả lương, nhóm quy tắc lương liên quan và, với loại dùng cho nghỉ, cách duyệt đơn, có yêu cầu phân bổ hay không. Hầu như mọi màn hình nhân sự đều tham chiếu danh mục này: phân loại giờ thường/tăng ca ở Chấm công, ô chọn loại nghỉ, dòng lịch làm việc, dòng ngày công trên phiếu lương.',
    when: ['Cần thêm một loại công/nghỉ mới vào hệ thống', 'Cần đổi tỷ lệ trả lương của một loại (ví dụ ngày nghỉ không lương từ 100% xuống 0%)', 'Cần bật/tắt việc một loại được chọn khi tạo đơn nghỉ hoặc được hiển thị trên lịch'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên loại (kèm mã hiển thị nếu có), Mã, Mô tả, Tính là, Đơn vị, Kiểu thời lượng và Trạng thái. Bật “Hiển thị đã lưu trữ” khi cần xem cả loại đã ngừng dùng.' },
      { title: 'Tạo loại thời gian', detail: 'Bấm Tạo mới (dấu cộng): ở tab Thông tin chung nhập Tên và Mã (bắt buộc), chọn Tính là/Đơn vị/Kiểu thời lượng, Mã hiển thị tối đa 3 ký tự và Màu hiển thị (hiện trên lưới nghỉ); ở tab Tính lương đặt Tỷ lệ trả lương (%) cùng Nhóm quy tắc lương nếu dòng này cộng vào nhóm lương; khi bật “Chọn được khi tạo đơn nghỉ” ở tab đầu, tab Ngày nghỉ tự hiện để khai báo kiểu duyệt đơn/phân bổ, rồi bấm Lưu ở header.' },
      { title: 'Sửa cấu hình nghỉ', detail: 'Mở chi tiết, sửa các tab rồi bấm Lưu. Lưu ý: đổi Tỷ lệ trả lương/Kiểu duyệt là đổi cách hệ thống xử lý các đơn/dòng phát sinh từ thời điểm lưu trở đi, các phiếu lương đã lập trước đó không tự tính lại theo cấu hình mới.' },
      { title: 'Ngừng dùng loại (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận. Loại đã lưu trữ ẩn khỏi mặc định và khỏi các ô chọn mới, nhưng các ca chấm công/đơn nghỉ/dòng phiếu cũ đã gắn loại này vẫn giữ nguyên.' }
    ],
    rules: [
      'Tên và Mã là bắt buộc; Mã là khoá tham chiếu của quy tắc lương (một số quy tắc tính theo mã loại), đổi Mã của loại đang dùng có thể làm các quy tắc tham chiếu theo mã cũ không còn khớp, hãy đổi thật cẩn thận.',
      'Tỷ lệ trả lương nhập theo phần trăm trên giao diện (100% = trả đủ như ngày công thường, 0% = không trả), giá trị này quyết định dòng ngày công của loại đó trên phiếu lương có sinh tiền lương hay không.',
      'Tab Ngày nghỉ chỉ hiện khi “Chọn được khi tạo đơn nghỉ” bật: tắt công tắc này là loại biến mất khỏi mọi form tạo đơn nghỉ/phân bổ dù vẫn còn trong danh sách, các giá trị đã khai ở tab Ngày nghỉ được giữ nguyên chờ bật lại.',
      'Loại theo giờ (Kiểu thời lượng = Theo giờ) không đặt được “Hiển thị giờ trên phiếu lương” và “Làm tròn ngày”, hai ô này tự khoá khi chọn đơn vị giờ.'
    ],
    limits: ['Chưa có dạng thẻ (kanban) như bản gốc, danh sách phẳng theo chuẩn chung, sắp xếp trong trang theo dữ liệu tải về.', 'Cảnh báo “đã sửa định nghĩa chuẩn” kèm nút khôi phục của bản Odoo chưa có trên giao diện, sửa cấu hình tại đây là áp dụng trực tiếp.', 'Hai cấu hình thông báo khi tạo đơn/phân bổ không có trên form này nên không sửa được tại đây.'],
    prerequisites: [
      'Nhóm quy tắc lương nếu dòng ngày công của loại này cần cộng vào một nhóm lương trên phiếu lương, tạo nhóm trước rồi chọn ở tab Tính lương.',
      'Quốc gia (dữ liệu nền) nếu loại chỉ áp dụng cho nhân viên một quốc gia.',
      'Các màn hình dùng loại này (Chấm công, đơn nghỉ, phân bổ, dòng lịch) đềuz đọc danh mục này làm ô chọn, tạo loại trước khi cần dùng ở bất kỳ trang nào trong số đó.'
    ],
    outcome: 'Loại mới hiện trong phân loại giờ thường/tăng ca của hộp thoại chấm công, ô chọn Loại nghỉ/Loại phân bổ nếu bật chọn được khi tạo đơn, và ô chọn loại cho từng dòng lịch làm việc. Đổi tỷ lệ trả lương là đổi cách phiếu lương từ kỳ tiếp theo xử lý mọi dòng thuộc loại này.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa ba tab; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng cho phát sinh mới)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp, dữ liệu cũ đã gắn loại này không bị ảnh hưởng' }
    ],
    fields: [
      { name: 'Tên / Mã', detail: 'Bắt buộc: Tên là nhãn hiển thị khắp hệ thống; Mã là khoá nghiệp vụ mà quy tắc lương có thể tham chiếu theo mã.' },
      { name: 'Tính là (Giờ làm việc / Vắng mặt)', detail: 'Phân loại bản chất của loại: Giờ làm việc cho ca thường/tăng ca, Vắng mặt cho các loại nghỉ, quyết định cách chấm công và phiếu lương cộng/trừ dòng này.' },
      { name: 'Đơn vị / Kiểu thời lượng', detail: 'Đơn vị ngày hay giờ và cách khai thời lượng khi xin nghỉ theo loại này (cả ngày / nửa ngày / theo giờ), form đơn nghỉ tự đổi ô nhập theo hai trường này.' },
      { name: 'Mã hiển thị / Màu hiển thị', detail: 'Nhãn rút gọn tối đa 3 ký tự và màu nền hiện trên lưới Tổng quan ngày nghỉ cho các đơn thuộc loại này.' },
      { name: 'Tỷ lệ trả lương (%)', detail: 'Mức trả cho một ngày/giờ thuộc loại này trên phiếu lương: 100% trả đủ, 0% không trả, giá trị trung gian trả theo tỷ lệ.' },
      { name: 'Làm tròn ngày', detail: 'Cách làm tròn số ngày khi quy đổi ngày công trên phiếu lương: làm tròn lên, làm tròn xuống, hoặc làm tròn một nửa lên (HALF-UP/UP/DOWN). Ô này tự khoá khi Kiểu thời lượng là Theo giờ.' },
      { name: 'Nhóm quy tắc lương', detail: 'Ở tab Tính lương: nhóm lương chính và nhóm lương tuỳ chọn (chọn nhiều) mà dòng ngày công thuộc loại này cộng vào khi tính phiếu lương.' },
      { name: 'Phê duyệt đơn nghỉ / Yêu cầu phân bổ', detail: 'Ở tab Ngày nghỉ: kiểu duyệt đơn (duyệt thẳng, duyệt bởi HR/quản lý, hai bậc…) và loại có tiêu thụ quỹ phân bổ hay không, hai cờ này điều khiển cả ô chọn và rào duyệt ở Tổng quan ngày nghỉ (lưới tháng)/Ngày nghỉ (danh sách + chi tiết).' },
      { name: 'Cho phép âm / Âm tối đa', detail: 'Cho phép số dư nghỉ âm tới một ngưỡng khi loại áp dụng, ô Âm tối đa chỉ sửa được khi bật công tắc này.' }
    ],
    examples: [
      'Loại nghỉ không hiện trong form tạo đơn dù vừa tạo xong: kiểm tra “Chọn được khi tạo đơn nghỉ” ở tab Thông tin chung đã bật chưa, tắt là loại ẩn khỏi mọi form nghỉ/phân bổ.',
      'Đổi tỷ lệ trả lương của loại “Nghỉ không lương” từ 100% xuống 0%: các dòng nghỉ thuộc loại này trên phiếu lương của kỳ sau sẽ không sinh tiền, phiếu đã lập của kỳ trước giữ nguyên kết quả cũ, muốn sửa kỳ cũ phải xử lý phiếu đó riêng.',
      'Sửa Mã của một loại đang dùng: các quy tắc lương tham chiếu theo mã cũ có thể không còn khớp dòng ngày công của loại, đổi mã xong nên rà soát lại các quy tắc lương liên quan.'
    ],
    scenario:
      'Ví dụ: doanh nghiệp thêm loại “Nghỉ việc riêng”, Tính là Vắng mặt, đơn vị ngày, kiểu cả ngày, tỷ lệ trả 0%, bật Chọn được khi tạo đơn nghỉ, kiểu duyệt thẳng, không yêu cầu phân bổ. Từ lúc lưu, loại này hiện trong ô chọn Loại nghỉ ở Tổng quan ngày nghỉ (lưới tháng)/Ngày nghỉ (danh sách + chi tiết); đơn đã duyệt của anh Dũng hiện mã loại trên lưới nghỉ, lưới chấm công ghi ngày nghỉ, và phiếu lương tháng đó có dòng ngày công thuộc loại này nhưng không cộng tiền lương, đúng ý nghĩa “nghỉ không lương” mà không phải sửa tay phiếu lương.',
    impacts: [
      'Chấm công: mỗi ca thuộc một loại công, việc tách giờ thường/giờ tăng ca và các loại công hiện trong tooltip ô ngày đều theo danh mục này.',
      'Đơn nghỉ và Phân bổ: ô chọn loại, đơn vị thời lượng, kiểu duyệt (một hay hai bậc), yêu cầu phân bổ và rào số dư đều kế thừa cấu hình khai báo tại đây, sai cấu hình loại là sai ở mọi form nghỉ.',
      'Lịch làm việc: từng dòng giờ làm việc gắn một loại thời gian, đổi loại của dòng là đổi cách ca đó được hiểu khi chấm công/tính lương.',
      'Phiếu lương: dòng ngày công trên phiếu mang loại thời gian và sinh tiền theo Tỷ lệ trả lương tại đây; nhóm quy tắc lương được chọn ở tab Tính lương quyết định dòng này cộng vào tổng nhóm nào khi tính lương.'
    ],
    related: ['F-02', 'F-24', 'F-26', 'F-28', 'F-03', 'F-32']
  },
  {
    code: 'F-28',
    anchor: 'lich-lam-viec',
    title: 'Lịch làm việc',
    icon: 'tabler-calendar-time',
    route: '/payroll/configuration/working-schedules',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Lịch làm việc',
    purpose:
      'Danh mục lịch làm việc (resource.calendar): khung giờ/tuần làm việc chuẩn của một nhóm nhân viên, làm thứ nào, mỗi ngày mấy giờ, cả ngày hay theo ca sáng/chiều, gắn loại thời gian nào cho từng dòng. Lịch là căn cứ tính “giờ chuẩn” cho chấm công (để biết thiếu/thừa giờ), cho thời lượng đơn nghỉ (nửa ngày = nửa giờ chuẩn) và cho dòng ngày công trên phiếu lương.',
    when: ['Cần dựng một khung giờ làm việc mới (ví dụ lịch bán thời gian, lịch theo ca)', 'Cần xem một lịch hiện có gồm những dòng giờ làm việc nào và tổng bao nhiêu giờ/tuần', 'Cần gắn lịch cho nhân viên mới ở hồ sơ nhân viên'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên lịch, Loại lịch, Giờ/tuần, Giờ/ngày, Ngày/tuần, cột Xem trước tuần (tổng giờ theo từng thứ trong tuần) và Công ty. Bật “Hiển thị đã lưu trữ” khi cần xem cả lịch đã ngừng dùng.' },
      { title: 'Sửa thông tin chung', detail: 'Mở chi tiết: nhập Tên lịch (bắt buộc), Công ty nếu lịch chỉ dùng cho một công ty (để trống = mọi công ty), chọn Loại lịch và các ô giờ. Lịch cố định theo tuần khoá ba ô Giờ/tuần–Giờ/ngày–Ngày/tuần và tự tính từ các dòng giờ làm việc ở tab bên cạnh.' },
      { title: 'Khai báo dòng giờ làm việc', detail: 'Ở tab Giờ làm việc: mỗi dòng là một khoảng làm việc (Thứ trong tuần với lịch cố định, hoặc Ngày cụ thể với lịch theo ngày), bật “Theo thời lượng” cho dòng làm cả ngày (khai Số giờ + Buổi Sáng/Chiều/Cả ngày) hoặc nhập Giờ từ/Giờ đến cho dòng theo ca, chọn Loại thời gian cho dòng, bấm Thêm dòng khi cần dòng mới và icon thùng rác để bỏ dòng.' },
      { title: 'Lưu lịch', detail: 'Bấm Lưu (icon đĩa mềm ở header): hệ thống thay toàn bộ tập dòng giờ làm việc bằng các dòng trên form, dòng nào tải lỗi không đọc được, trang sẽ cảnh báo rõ trước khi lưu thay vì lặng lẽ ghi thiếu.' }
    ],
    rules: [
      'Lịch cố định theo tuần: Giờ/tuần, Giờ/ngày và Ngày/tuần là số tính từ dòng (tổng giờ × số ngày có dòng), không nhập tay được, muốn đổi tổng giờ thì sửa/thêm/bớt dòng ở tab Giờ làm việc.',
      'Dòng “theo thời lượng” (cả ngày) chỉ khai Số giờ + Buổi, không khai giờ từ/đến, đây là dạng của các lịch chuẩn có sẵn (ví dụ lịch 40 giờ/tuần 5 dòng Thứ Hai–Thứ Sáu mỗi dòng 8 giờ cả ngày); lưu lại lịch cũ dạng này phải đạt, không báo lỗi.',
      'Lịch theo ngày cụ thể bắt buộc mỗi dòng phải có Ngày, dòng thiếu ngày sẽ bị báo lỗi theo từng dòng khi lưu.',
      'Sửa một lịch đang được nhân viên dùng là được phép (như bản Odoo) và ảnh hưởng giờ chuẩn của họ từ kỳ hiện tại trở đi theo đường tính chấm công/lương của hệ thống, sửa lịch đã gắn cho nhiều người cần cân nhắc thời điểm trong kỳ lương.'
    ],
    limits: ['Chưa sửa được ngày lễ chung gắn riêng theo lịch trên trang này, ngày lễ thuộc dữ liệu lịch nền mà các lưới chấm công/nghỉ đang đọc.', 'Chưa nhân bản lịch cho một nhân viên (tạo lịch riêng từ lịch mẫu cho từng người) và chưa có góc nhìn lịch tháng cho các dòng “theo ngày cụ thể”.', 'Các nút xem nhanh nhân viên dùng lịch/ngày lễ liên quan của bản Odoo được thể hiện bằng khối chỉ đọc ở form thay vì nhảy trang.'],
    prerequisites: [
      'Loại thời gian phải có trước để gắn cho từng dòng giờ làm việc, dòng không gắn loại sẽ không được hiểu đúng khi chấm công/phiếu lương tra cứu.',
      'Công ty là dữ liệu nền; để trống Công ty là lịch dùng chung mọi công ty, chọn cụ thể khi khung giờ chỉ áp dụng trong một công ty.',
      'Nhân viên phải được gắn lịch này ở hồ sơ nhân viên (tab Chấm công & Nghỉ phép) thì lịch mới áp dụng cho người đó, tạo lịch xong chưa gắn là chưa ai bị ảnh hưởng.'
    ],
    outcome: 'Nhân viên gắn lịch này có giờ chuẩn/ngày và các ngày nghỉ theo lịch đúng khung đã khai: lưới Chấm công tô mờ ngày nghỉ theo lịch và tính thiếu/thừa giờ trên nền này, đơn nghỉ nửa ngày/theo giờ tính thời lượng theo nửa giờ chuẩn của lịch, và phiếu lương sinh dòng ngày công trên cùng nền giờ chuẩn đó.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa thông tin chung và toàn bộ dòng giờ làm việc; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp, lưu ý lịch đã gắn cho nhân viên thì gắn lịch khác ở hồ sơ trước khi ngừng dùng lịch này' }
    ],
    fields: [
      { name: 'Tên lịch', detail: 'Bắt buộc, nhãn của lịch, hiện trên hồ sơ nhân viên khi gắn lịch.' },
      { name: 'Loại lịch', detail: 'Cố định theo tuần (dòng theo Thứ) / Theo ngày cụ thể (dòng theo Ngày) / Chưa xác định, đổi loại là đổi ý nghĩa cột đầu bảng dòng ở tab Giờ làm việc.' },
      { name: 'Giờ/tuần · Giờ/ngày · Ngày/tuần', detail: 'Với lịch cố định: ba số tự tính từ dòng (chỉ xem). Với các loại lịch khác: nhập trực tiếp làm giờ chuẩn kỳ vọng của lịch.' },
      { name: 'Giờ toàn thời gian bắt buộc', detail: 'Mốc giờ của một suất toàn thời gian để hệ thống đối chiếu tỷ lệ làm việc của từng người trên lịch này.' },
      { name: 'Dòng giờ làm việc', detail: 'Sửa được tại chỗ: Thứ/Ngày, công tắc Theo thời lượng, Giờ từ/Giờ đến hoặc Số giờ + Buổi, và Loại thời gian của dòng, lưu là thay toàn bộ tập dòng bằng các dòng trên form.' },
      { name: 'Số nhân viên dùng lịch', detail: 'Chỉ xem khi sửa: đếm từ hồ sơ nhân viên đang gắn lịch này, số càng lớn càng cần cân nhắc trước khi sửa dòng giờ.' }
    ],
    examples: [
      'Mở lịch “40 hours/week” có sẵn và bấm Lưu không sửa gì mà báo lỗi: đó là lỗi cần báo quản trị ngay, các lịch chuẩn dạng dòng theo thời lượng cả ngày phải lưu lại được bình thường.',
      'Sửa lịch của cả phòng giữa kỳ lương: giờ chuẩn của mọi nhân viên đang gắn lịch đổi từ thời điểm lưu, các kỳ/phiếu đã chốt trước đó không tự tính lại, nhưng lưới chấm công các tháng sau sẽ theo lịch mới.',
      'Nhân viên bấm vào ô ngày vẫn thấy cuối tuần chưa tô mờ như kỳ vọng: hồ sơ của người đó chưa gắn lịch này hoặc lịch gắn là lịch khác, lưới chấm công chỉ đúng theo lịch trên hồ sơ của từng người.'
    ],
    scenario:
      'Ví dụ: tạo lịch “40 giờ/tuần” gồm 5 dòng Thứ Hai–Thứ Sáu, mỗi dòng theo thời lượng 8 giờ cả ngày gắn loại Làm việc thường. Gắn lịch này cho chị An ở hồ sơ. Từ đó lưới Chấm công của chị hiện Thứ Bảy/Chủ Nhật tô mờ là ngày nghỉ theo lịch và mỗi ngày làm việc có giờ chuẩn 8; khi chị xin nghỉ buổi chiều, thời lượng tính là 4 giờ đúng nửa giờ chuẩn; phiếu lương tháng sinh dòng ngày công trên nền lịch này.',
    impacts: [
      'Chấm công: giờ chuẩn/ngày và các ngày nghỉ theo lịch trên lưới tháng đều suy từ lịch gắn trên hồ sơ từng nhân viên, hai nhân viên khác lịch là hai nền tô mờ khác nhau trên cùng một lưới.',
      'Đơn nghỉ và phân bổ: nửa ngày, giờ chuẩn để quy đổi phân bổ theo giờ và thời lượng đơn đều tính trên lịch này.',
      'Phiếu lương: dòng ngày công/giờ chuẩn của kỳ được sinh trên nền lịch làm việc của nhân viên, lịch sai là ngày công kỳ đó lệch theo.',
      'Loại cấu trúc lương (danh mục chọn, không còn trang riêng): lịch làm việc mặc định của một loại cấu trúc được lấy từ danh mục lịch này khi dựng cấu trúc mới, sửa lịch ở đây là đổi nền mặc định đó.'
    ],
    related: ['F-01', 'F-02', 'F-27', 'F-24', 'F-03']
  },
  {
    code: 'F-29',
    anchor: 'cau-truc-luong',
    title: 'Cấu trúc lương',
    icon: 'tabler-sitemap',
    route: '/payroll/configuration/payroll-structures',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Cấu trúc lương',
    purpose:
      'Cấu trúc lương (hr.payroll.structure) là “bộ công thức” tính lương áp dụng cho một nhóm nhân viên: gồm một tập quy tắc lương có thứ tự, một loại cấu trúc, sổ nhật ký lương dùng để hạch toán khi ghi sổ/trả lương và phạm vi áp dụng theo quốc gia/loại nhân viên. Lập phiếu lương là chạy bộ công thức này trên dữ liệu ngày công, chấm công, nghỉ và nhập liệu của kỳ, cấu trúc thiếu quy tắc thì phiếu thiếu dòng tiền tương ứng.',
    when: ['Cần dựng một bộ tính lương mới (ví dụ tách lương nhân viên chính thức khỏi thời vụ)', 'Cần gắn/thêm/bớt một quy tắc lương trong bộ tính đang dùng', 'Cần tra một cấu trúc đang gồm những quy tắc nào, dùng sổ nhật ký lương nào khi trả lương'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên cấu trúc, Mã, Loại cấu trúc, Quốc gia, Sổ nhật ký lương và Trạng thái. Bật “Hiển thị đã lưu trữ” khi cần xem cả cấu trúc đã ngừng dùng.' },
      { title: 'Tạo cấu trúc mới', detail: 'Bấm Tạo mới (dấu cộng), ở tab Thông tin chung nhập Tên (bắt buộc), Loại cấu trúc (bắt buộc), Sổ nhật ký lương (bắt buộc phía form, sổ sẽ hạch toán lương khi ghi sổ/trả), Mã, Quốc gia, Loại nhân viên áp dụng nếu giới hạn phạm vi, rồi bấm Lưu. Tab Quy tắc lương chỉ gắn được sau khi lưu lần đầu, lúc tạo mới tab này hiện thông báo lưu trước rồi mới gắn.' },
      { title: 'Gắn và sửa quy tắc trong tab Quy tắc lương', detail: 'Ở tab Quy tắc lương: chọn một quy tắc có sẵn rồi bấm “Gắn vào cấu trúc” (dòng mới hiện dạng chữ ngay trên bảng), hoặc bấm “Thêm quy tắc mới” để tạo quy tắc ngay trong hộp thoại. Bấm vào một dòng quy tắc để mở hộp thoại sửa/thêm thiết kế như trang Quy tắc lương: sửa trong hộp bấm “Áp dụng thay đổi” chỉ áp vào dòng trên bảng, ghi thật xuống hệ thống khi bấm Lưu cấu trúc ở header; bấm “Huỷ” trong hộp là bỏ thay đổi chưa áp. Icon thùng rác trên dòng là gỡ quy tắc khỏi cấu trúc này (không xoá bản ghi quy tắc).' },
      { title: 'Sửa / ngừng dùng cấu trúc', detail: 'Mở chi tiết để sửa thông tin chung và tập quy tắc, bấm Lưu. Cấu trúc đã lưu trữ không còn được chọn cho phát sinh mới, gắn cấu trúc khác vào hồ sơ nhân viên trước khi lưu trữ cấu trúc đang dùng rộng rãi.' }
    ],
    rules: [
      'Tên cấu trúc, Loại cấu trúc và Sổ nhật ký lương là bắt buộc phía form. Kỳ trả lương luôn là Hàng tháng (chỉ đọc).',
      'Một quy tắc lương có thể thuộc nhiều cấu trúc cùng lúc (như BASIC dùng chung cho nhiều bộ tính); gỡ một quy tắc khỏi cấu trúc này không gỡ nó khỏi các cấu trúc khác và không xoá quy tắc.',
      'Thứ tự dòng quy tắc trên bảng là thứ tự tính: quy tắc tính sau được dùng kết quả của quy tắc tính trước (theo mã) khi tính phiếu, sắp xếp lại Trình tự ở form quy tắc là đổi thứ tự tính cho mọi phiếu từ kỳ sau.',
      'Hộp thoại sửa quy tắc kéo được bằng thanh tiêu đề và kéo giãn bằng các cạnh/góc, thu nhỏ hộp xuống quá hẹp sẽ làm các cột form chật, hãy phóng to hộp khi sửa quy tắc dài.'
    ],
    limits: ['Danh sách phẳng theo chuẩn chung: chưa có nhóm mặc định theo loại và chưa có kéo-thả sắp xếp Trình tự trên danh sách (sửa Trình tự bằng ô số trong form).', 'Định nghĩa thuộc tính lương động (widget properties) chỉ hiện để đối chiếu, không sửa trên trang này.', 'Mẫu phiếu lương của một số dữ liệu cũ có thể tham chiếu tới mẫu không còn tồn tại, ô chọn hiện dạng “Mục #…” là tham chiếu treo chờ quản trị dọn, không ảnh hưởng việc lưu cấu trúc.'],
    prerequisites: [
      'Loại cấu trúc lương phải có trước trong dữ liệu nền, ô Loại cấu trúc là bắt buộc và quyết định cấu trúc này thuộc nhóm mặc định nào.',
      'Sổ nhật ký lương phải là một Sổ nhật ký đã có sẵn, là nơi bút toán lương được hạch toán khi ghi sổ/trả lương.',
      'Quy tắc lương tạo trước nếu muốn gắn quy tắc có sẵn; hoặc tạo mới ngay trong hộp thoại ở tab Quy tắc lương. Quy tắc cần Nhóm quy tắc lương, tài khoản/đối tác/tag làm dữ liệu nền như mô tả ở trang Quy tắc lương.',
      'Loại nhân viên phải có trước nếu muốn giới hạn phạm vi “Loại nhân viên áp dụng” của cấu trúc.',
      'Nhân viên phải được gắn cấu trúc này ở hồ sơ (tab Lương & Hợp đồng) thì lập phiếu cho người đó mới chạy đúng bộ công thức này.'
    ],
    outcome: 'Cấu trúc hoàn chỉnh (kèm tập quy tắc theo thứ tự) trở thành lựa chọn trên hồ sơ nhân viên. Khi lập phiếu lương kỳ mới, hệ thống sinh các dòng tiền đúng bằng các quy tắc của cấu trúc này chạy trên ngày công/chấm công/nghỉ/nhập liệu của kỳ; khi trả lương, hạch toán đi qua Sổ nhật ký lương đã khai tại đây.',
    actions: [
      { status: 'Tạo mới (chưa lưu)', actions: 'Chỉ sửa được tab Thông tin chung và Lưu; tab Quy tắc lương hiện thông báo “lưu trước rồi mới gắn được quy tắc”' },
      { status: 'Đang dùng (true)', actions: 'Sửa thông tin chung; gắn/gỡ/sửa quy tắc ở tab Quy tắc lương rồi Lưu; bấm thùng rác ở danh sách để lưu trữ' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp cho kỳ mới' }
    ],
    fields: [
      { name: 'Tên cấu trúc lương (md=8)', detail: 'Bắt buộc, nhãn của bộ công thức, hiện trên hồ sơ nhân viên và phiếu lương.' },
      { name: 'Loại cấu trúc', detail: 'Bắt buộc: loại cấu trúc lương chứa cấu trúc này, quyết định các mặc định về kỳ trả/loại lương của nhóm.' },
      { name: 'Sổ nhật ký lương', detail: 'Bắt buộc phía form: sổ nhật ký dùng hạch toán lương khi ghi sổ và trả lương, chọn nhầm sổ là bút toán lương vào sai sổ trên báo cáo.' },
      { name: 'Loại nhân viên áp dụng', detail: 'Chọn nhiều loại nhân viên thuộc phạm vi của cấu trúc; để trống là không giới hạn theo loại.' },
      { name: 'Bảng Quy tắc lương (tab thứ hai)', detail: 'Chỉ hiện chữ, trình bày đúng định dạng như trang Quy tắc lương: cột STT đầu bảng (khoá, không ẩn được bằng nút chọn cột), rồi Tên quy tắc/Mã/Nhóm/Trình tự/Đối tác/Tài khoản Nợ/Có/Tag và nút gỡ trên từng dòng. Bấm một dòng mở hộp thoại sửa đầy đủ như trang Quy tắc lương; dòng gắn mới hiện dạng chữ ngay, ghi thật khi Lưu cấu trúc.' },
      { name: 'Trình tự', detail: 'Thứ tự ưu tiên của cấu trúc khi một nhân viên khớp nhiều cấu trúc, số nhỏ xếp trước.' }
    ],
    examples: [
      'Ở màn hình tạo mới không gắn được quy tắc: tab Quy tắc lương khoá tới khi lưu lần đầu xong (đúng quy tắc “chưa có bản ghi thì chưa có tập quy tắc”), lưu thông tin chung trước, chuyển sang chi tiết bản vừa tạo rồi gắn quy tắc.',
      'Sửa công thức trong hộp thoại quy tắc xong bấm Áp dụng nhưng phiếu lương kỳ này chưa đổi: thay đổi mới áp vào dòng trên bảng, phải bấm Lưu cấu trúc ở header thì hệ thống mới ghi thật, các kỳ đã lập phiếu không tự tính lại.',
      'Gỡ một quy tắc khỏi cấu trúc mà các cấu trúc khác vẫn còn quy tắc đó: đúng thiết kế m2m đa cấu trúc, kiểm tra lại ở trang Quy tắc lương cột Cấu trúc lương sẽ thấy quy tắc còn thuộc các cấu trúc còn lại.'
    ],
    scenario:
      'Ví dụ: dựng cấu trúc “Lương công ty VN”, Loại cấu trúc: Vietnam: Employee, Sổ nhật ký lương: sổ ngân hàng trả lương, Loại nhân viên áp dụng: Chính thức. Ở tab Quy tắc lương, gắn lần lượt BASIC → Phụ cấp → GROSS → BHXH → Thuế TNCN → NET (các quy tắc thực tế khai, thuộc các nhóm, theo đúng trình tự tính). Gắn cấu trúc này vào hồ sơ các nhân viên chính thức. Tháng sau lập phiếu lương cho nhân viên thuộc cấu trúc: phiếu sinh đúng các dòng BASIC/Phụ cấp/GROSS/BHXH/TNCN/NET theo dữ liệu ngày công của kỳ, thiếu một quy tắc trong cấu trúc là thiếu đúng dòng đó trên mọi phiếu của nhóm.',
    impacts: [
      'Hồ sơ nhân viên: cấu trúc trên tab Lương & Hợp đồng quyết định bộ công thức chạy cho từng người, đổi cấu trúc của nhân viên là đổi cách tính từ kỳ lập phiếu tiếp theo.',
      'Phiếu lương: mọi dòng tiền trên phiếu (lương cơ bản, phụ cấp, khấu trừ, thực nhận) và việc dòng nào có trả/không trả đều do tập quy tắc của cấu trúc này sinh ra trên dữ liệu kỳ.',
      'Quy tắc lương: một quy tắc thuộc nhiều cấu trúc, sửa công thức/tài khoản của quy tắc là ảnh hưởng mọi cấu trúc có gắn nó, không chỉ cấu trúc đang mở.',
      'Bút toán và trả lương: Sổ nhật ký lương khai tại đây là sổ nhận hạch toán lương khi ghi sổ/trả, báo cáo theo sổ sẽ phản ánh đúng chi lương của nhóm nhân viên này.'
    ],
    related: ['F-30', 'F-01', 'F-03', 'F-33', 'F-07']
  },
  {
    code: 'F-30',
    anchor: 'quy-tac-luong',
    title: 'Quy tắc lương',
    icon: 'tabler-list-check',
    route: '/payroll/configuration/salary-rules',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Quy tắc lương',
    purpose:
      'Quy tắc lương (hr.salary.rule) là một công thức sinh đúng một dòng thu nhập hoặc khấu trừ trên phiếu lương: lương cơ bản, phụ cấp, bảo hiểm, thuế thu nhập, các khoản tăng ca… Mỗi quy tắc khai báo điều kiện áp dụng, cách tính (phần trăm trên cơ sở, tỷ lệ của đầu vào, số tiền cố định, hoặc mã lệnh tính), có nhận đầu vào từ nhân viên/phiếu lương hay không, hiển thị thế nào trên phiếu và hạch toán vào tài khoản nào khi ghi sổ. Quy tắc chỉ sinh tiền khi thuộc một Cấu trúc lương và nhân viên lập phiếu thuộc cấu trúc đó.',
    when: ['Cần thêm một khoản lương mới (phụ cấp mới, khoản khấu trừ mới)', 'Cần đổi công thức/tỷ lệ/tài khoản của một khoản lương hiện có', 'Cần tra một quy tắc đang thuộc cấu trúc/nhóm nào và có đang nhận đầu vào không'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên quy tắc, Mã, Cấu trúc lương và Nhóm lương (đọc từ quan hệ của từng dòng), Đối tác, Quốc gia và Trạng thái. Dòng chưa tải xong quan hệ hiện “…”/“—” ở hai cột quan hệ, tải lại trang là đủ, không phải dữ liệu trống thật.' },
      { title: 'Tạo quy tắc mới', detail: 'Bấm Tạo mới (dấu cộng): khối chính nhập Tên và Mã (bắt buộc), chọn Nhóm lương và Cấu trúc lương (bắt buộc ít nhất một cấu trúc), bật Nhận đầu vào nếu khoản này cần người dùng nhập số khi lập phiếu, rồi khai ở các tab Chung (điều kiện + cách tính), Tuỳ chọn đầu vào (nếu bật nhận đầu vào), Hiển thị và Kế toán (tài khoản Nợ/Có), bấm Lưu ở header. Cũng có thể tạo quy tắc từ hộp thoại ở tab Quy tắc lương của trang Cấu trúc.' },
      { title: 'Sửa quy tắc', detail: 'Mở chi tiết, sửa khối chính và các tab rồi bấm Lưu. Các ô quan hệ (Cấu trúc/Nhóm/Tag) khoá kèm ghi chú khi chưa tải được quan hệ hiện tại, khi đó hãy tải lại trang thay vì lưu, để không xoá nhầm quan hệ cũ.' },
      { title: 'Ngừng dùng quy tắc (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: quy tắc ngừng dùng cho các kỳ lập phiếu mới; các phiếu đã có dòng của quy tắc này giữ nguyên kết quả đã tính.' }
    ],
    rules: [
      'Tên, Mã và ít nhất một Cấu trúc lương là bắt buộc, quy tắc không thuộc cấu trúc nào sẽ không bao giờ được chạy khi lập phiếu.',
      'Mã là khoá tham chiếu: quy tắc tính sau thường lấy kết quả của quy tắc trước theo mã (ví dụ cơ sở % tham chiếu dòng BASIC). Đổi Mã là đổi luôn cách các quy tắc khác tìm tới dòng này, đổi xong phải rà soát các quy tắc tham chiếu theo mã cũ.',
      'Điều kiện dạng mã lệnh (Python) bắt buộc nhập đoạn mã khi chọn cách này; ô văn bản nhiều dòng giữ nguyên chuỗi như đã khai, sai cú pháp là phiếu kỳ đó tính lỗi ở dòng này, hãy kiểm tra kỹ trước khi lưu.',
      'Tag thuế chỉ chọn được khi tài khoản phía đó (Nợ/Có) đã có giá trị, ô Tag tự khoá khi chưa chọn tài khoản tương ứng. Khi danh mục Phần đầu vào của hệ thống trống, quy tắc bật nhận đầu vào được lưu với Phần để trống kèm ghi chú dưới ô Phần, có dữ liệu phần trở lại thì quy tắc bắt buộc chọn phần như các form khác.'
    ],
    limits: ['Chưa có nút Reset khôi phục định nghĩa chuẩn của quy tắc đã tuỳ biến (chỉ hiện cảnh báo khi quy tắc thuộc diện đã sửa khỏi mẫu chuẩn).', 'Ô điều kiện dạng domain và mã lệnh là ô văn bản nhiều dòng thay cho trình soạn trực quan, chuỗi được lưu nguyên vẹn như đã nhập.', 'Phân bổ phân tích (analytic) của dòng hạch toán chỉ hiện để đối chiếu dạng JSON, chưa sửa được tại đây.'],
    prerequisites: [
      'Cấu trúc lương phải có trước và là bắt buộc ở ô Cấu trúc lương, quy tắc tạo độc lập ở đây phải chọn ít nhất một cấu trúc, hoặc tạo từ trong tab Quy tắc lương của chính cấu trúc đó.',
      'Nhóm quy tắc lương phải có trước nếu quy tắc cần cộng dồn vào một nhóm trên phiếu; tài khoản Nợ/Có, đối tác và tag là dữ liệu nền cho tab Kế toán.',
      'Các quy tắc tham chiếu theo mã (quy tắc tính trước làm cơ sở %) phải đã tồn tại với đúng mã, sắp xếp Trình tự để quy tắc cơ sở tính trước quy tắc ăn theo.'
    ],
    outcome: 'Quy tắc thuộc cấu trúc xảy ra trên phiếu lương của mọi nhân viên thuộc cấu trúc đó: dòng tiền xuất hiện ở tab Tính lương của phiếu đúng điều kiện/cách tính đã khai, và khi ghi sổ/trả lương, hạch toán dòng đó đi qua tài khoản Nợ/Có + đối tác đã khai ở tab Kế toán. Sửa công thức ở đây áp dụng cho các phiếu lập từ kỳ lưu trở đi, mọi cấu trúc có gắn quy tắc đều chịu ảnh hưởng.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa; bấm thùng rác ở danh sách để lưu trữ, quy tắc đã nằm trong định nghĩa của quy tắc khác thì hệ thống khoá ô Cấu trúc lương và ô Dựa trên để bảo vệ tham chiếu' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn các kỳ mới dùng tiếp' }
    ],
    fields: [
      { name: 'Tên / Mã quy tắc', detail: 'Bắt buộc cả hai: Tên là nhãn dòng trên phiếu; Mã là khoá mà quy tắc khác tham chiếu khi lấy cơ sở tính (ví dụ cơ sở % = dòng có mã BASIC).' },
      { name: 'Cấu trúc lương', detail: 'Bắt buộc ít nhất một: các bộ công thức có gắn quy tắc này, một quy tắc dùng chung nhiều cấu trúc được bình thường.' },
      { name: 'Nhóm lương', detail: 'Chọn nhiều nhóm quy tắc: dòng này cộng vào tổng của các nhóm đã chọn trên phiếu.' },
      { name: 'Nhận đầu vào: Nhân viên / Phiếu lương', detail: 'Bật là khoản này cần nhập số liệu đầu vào (ở hồ sơ nhân viên hoặc khi lập phiếu), bật lên thì tab Tuỳ chọn đầu vào hiện để khai tên đầu vào, giá trị mặc định và hướng dẫn nhập.' },
      { name: 'Điều kiện (tab Chung)', detail: 'Không điều kiện / Theo đầu vào / Theo điều kiện vực / Theo mã lệnh Python, quyết định dòng này có sinh ra trên phiếu của nhân viên/kỳ này hay không.' },
      { name: 'Cách tính (tab Chung)', detail: 'Phần trăm trên cơ sở / Tỷ lệ % của đầu vào / Số tiền hoặc số lượng cố định / Mã lệnh Python, kèm ô Cơ sở % hoặc Số lượng hiện theo cách tính đã chọn.' },
      { name: 'Tài khoản ghi Nợ/Có (tab Kế toán)', detail: 'Tài khoản hạch toán dòng này khi phiếu được ghi sổ/trả lương, kèm Tag thuế của dòng; ô nhân viên trên dòng bút toán khoá khi quy tắc thuộc diện tính bút toán lương gộp theo đợt.' },
      { name: 'Trình tự', detail: 'Thứ tự tính trong cấu trúc: quy tắc số nhỏ tính trước, quy tắc sau dùng được kết quả của quy tắc trước theo mã.' }
    ],
    examples: [
      'Tạo quy tắc xong mà phiếu lương không có dòng tương ứng: kiểm tra quy tắc đã thuộc đúng Cấu trúc lương của nhân viên đó chưa, quy tắc đúng công thức nhưng không nằm trong cấu trúc thì không bao giờ chạy.',
      'Bật Nhận đầu vào mà không lưu được vì thiếu Phần: khi hệ thống chưa có phần đầu vào nào, ô Phần được phép để trống kèm ghi chú, hãy lưu với Phần trống và nhập đầu vào bằng ô Tên đầu vào/Giá trị mặc định như form hướng dẫn.',
      'Đổi tỷ lệ % của một quy tắc khấu trừ: mọi phiếu lập sau thời điểm lưu (ở mọi cấu trúc có gắn quy tắc) đều theo tỷ lệ mới, phiếu các kỳ trước giữ nguyên số đã tính, muốn sửa kỳ cũ phải xử lý riêng phiếu đó.'
    ],
    scenario:
      'Ví dụ (số minh họa): quy tắc BASIC = lương cơ bản theo hồ sơ, trình tự 1. Quy tắc BHXH ăn lương: điều kiện luôn đúng, cách tính phần trăm trên cơ sở dòng BASIC, tỷ lệ 8%, trình tự 50, thuộc nhóm Khấu trừ và cấu trúc Lương công ty VN, tài khoản Nợ 334/Có 3383 ở tab Kế toán. Nhân viên có BASIC 20.000.000: phiếu tháng sinh dòng BHXH = 20.000.000 × 8% = 1.600.000 như một dòng khấu trừ; GROSS và NET tính sau đó lấy số đã trừ này nhờ đúng trình tự và mã tham chiếu.',
    impacts: [
      'Cấu trúc lương: quy tắc là thành viên của tập công thức, thêm/gỡ/sửa quy tắc ở đây đổi cách mọi cấu trúc có gắn nó tính phiếu từ kỳ sau.',
      'Phiếu lương: mỗi quy tắc là một dòng thu/khấu trừ trên phiếu (tab Tính lương) đúng điều kiện và cách tính đã khai; sửa quy tắc không tự sửa các phiếu đã lập.',
      'Nhóm quy tắc lương: quy tắc thuộc nhóm nào thì tiền của nó cộng vào tổng nhóm đó trên phiếu và lên nhóm cha, phân nhóm sai là tổng nhóm/thực nhận sai dù từng dòng đúng.',
      'Bút toán khi ghi sổ/trả lương: tài khoản Nợ/Có, đối tác và tag khai ở tab Kế toán là nơi dòng tiền này hạch toán, khai sai tài khoản là sai sổ cái ở tài khoản đó dù phiếu lương đúng tiền.'
    ],
    related: ['F-29', 'F-32', 'F-03', 'F-05']
  },
  {
    code: 'F-32',
    anchor: 'nhom-quy-tac-luong',
    title: 'Nhóm quy tắc lương',
    icon: 'tabler-tag',
    route: '/payroll/configuration/salary-rule-categories',
    menuPath: 'Bảng lương → Cấu hình bảng lương → Nhóm quy tắc lương',
    purpose:
      'Nhóm quy tắc lương (hr.salary.rule.category) gom các quy tắc lương để cộng dồn theo nhóm khi tính phiếu: ví dụ nhóm GROSS cộng lương cơ bản + phụ cấp, nhóm NET là phần thực nhận sau khấu trừ, các nhóm con lồng trong nhóm cha. Nhóm cũng có thể là Premium Pay hợp pháp (phụ cấp hợp pháp với số tiền premium theo giờ/ngày/phần trăm giờ cho nhóm con). Tổng của nhóm con được cộng tiếp lên nhóm cha, đây là cơ chế tạo các dòng tổng GROSS/NET quen thuộc trên phiếu lương.',
    when: ['Cần thêm một nhóm cộng dồn mới cho phiếu lương (ví dụ nhóm phụ cấp, nhóm khấu trừ)', 'Cần xem một nhóm đang chứa bao nhiêu quy tắc và có những nhóm con nào', 'Cần khai báo nhóm Premium Pay với mức tiền premium cho các khoản hợp pháp'],
    steps: [
      { title: 'Xem danh sách', detail: 'Bảng hiện Tên nhóm, Mã, Danh mục cha, Quốc gia, Số quy tắc thuộc nhóm (đếm từ quan hệ của toàn bộ quy tắc, lúc vừa mở trang hiện “…” chờ đếm xong), cờ Premium Pay và Trạng thái. Bật “Hiển thị đã lưu trữ” khi cần xem cả nhóm đã ngừng dùng.' },
      { title: 'Tạo nhóm quy tắc', detail: 'Bấm Tạo mới (dấu cộng), nhập Tên nhóm và Mã (bắt buộc), chọn Danh mục cha nếu đây là nhóm con (để trống là nhóm gốc), Quốc gia nếu có, Mô tả, chọn các Loại thời gian tuỳ chọn ở ô Optional on nếu áp dụng, bật Premium Pay nếu là nhóm premium hợp pháp, rồi bấm Lưu ở header. Khối số tiền premium chỉ hiện khi nhóm cha đang chọn là nhóm Premium Pay.' },
      { title: 'Sửa nhóm', detail: 'Mở chi tiết, sửa các ô rồi bấm Lưu. Ô Danh mục cha đã loại trừ chính nhóm đang sửa và toàn bộ nhóm con cháu của nó, đồng thời chỉ hiện nhóm có quốc gia trống hoặc bằng quốc gia của nhóm đang sửa.' },
      { title: 'Ngừng dùng nhóm (lưu trữ)', detail: 'Bấm thùng rác trên dòng ở danh sách và xác nhận: nhóm ngừng dùng cho phát sinh mới; các quy tắc đã thuộc nhóm giữ nguyên liên kết cũ cho tới khi sửa ở trang Quy tắc lương.' }
    ],
    rules: [
      'Tên nhóm và Mã là bắt buộc; Mã là khoá tham chiếu trong công thức tính lương, đổi Mã của nhóm đang dùng cần rà soát các quy tắc/công thức tham chiếu theo mã nhóm.',
      'Danh mục cha phải đúng miền quốc gia (quốc gia trống hoặc bằng quốc gia của nhóm con) và không được là chính nó/con cháu, các nhóm vi phạm bị loại khỏi ô chọn Danh mục cha.',
      'Khối Số tiền premium/giờ/ngày/% chỉ xuất hiện khi nhóm cha đang chọn là Premium Pay, đúng cách bản Odoo ẩn/hiện khối này theo cờ của nhóm cha; đổi cha sang nhóm thường là khối ẩn đi nhưng giá trị đã nhập vẫn được giữ trong form.',
      'Ô Optional on (loại thời gian tuỳ chọn) chỉ gửi kèm khi đã đọc được quan hệ hiện tại, khi ô này khoá kèm ghi chú là chưa tải xong, hãy tải lại trang thay vì lưu để tránh xoá nhầm quan hệ cũ.'
    ],
    limits: ['Chưa có góc nhìn Premium Pays riêng với các ràng buộc bắt buộc của form chuyên biệt, trang này dùng form nhóm thường, khối premium hiện theo nhóm cha như arch chung.', 'Danh sách hiển thị phẳng theo chuẩn site, chưa thụt cấp cây nhóm; cột Số quy tắc là số đếm chứ chưa có nút nhảy sang danh sách quy tắc đã lọc sẵn.'],
    prerequisites: [
      'Nhóm cha (nếu là nhóm con) phải được tạo trước và cùng miền quốc gia; nhóm gốc thì để trống Danh mục cha.',
      'Quốc gia là dữ liệu nền nếu nhóm chỉ áp dụng trong một quốc gia.',
      'Loại thời gian phải có trước cho ô Optional on, các loại tuỳ chọn ở đây là căn cứ để nhóm premium áp dụng theo loại ca tương ứng.',
      'Quy tắc lương thuộc nhóm này được chọn ở trang Quy tắc lương sau khi nhóm đã tồn tại, thứ tự làm việc đúng là dựng nhóm trước, gắn quy tắc vào nhóm sau.'
    ],
    outcome: 'Nhóm mới hiện trong ô chọn Nhóm lương của quy tắc lương và của Loại thời gian. Trên phiếu lương, tiền của các quy tắc thuộc nhóm được cộng thành tổng nhóm, rồi cộng tiếp lên nhóm cha theo cây, sửa cây nhóm là đổi cách các dòng tổng GROSS/NET trên phiếu được cộng từ kỳ tính tiếp theo.',
    actions: [
      { status: 'Đang dùng (true)', actions: 'Mở chi tiết để sửa cây nhóm/thông tin; bấm thùng rác ở danh sách để lưu trữ (ngừng dùng)' },
      { status: 'Đã lưu trữ (false)', actions: 'Chỉ xem lại khi bật “Hiển thị đã lưu trữ”; bật lại Đang sử dụng nếu muốn dùng tiếp' }
    ],
    fields: [
      { name: 'Tên nhóm quy tắc / Mã', detail: 'Bắt buộc cả hai: Tên là nhãn nhóm trên phiếu và form quy tắc; Mã là khoá tham chiếu trong tính lương.' },
      { name: 'Danh mục cha', detail: 'Nhóm gốc khi để trống; chọn nhóm cha khi đây là nhóm con, danh sách đã loại chính nó/con cháu và chỉ hiện nhóm cùng miền quốc gia.' },
      { name: 'Quốc gia', detail: 'Tuỳ chọn: phạm vi quốc gia của nhóm; quyết định nhóm cha nào được chọn ở ô trên.' },
      { name: 'Optional on, loại thời gian tuỳ chọn', detail: 'Chọn nhiều loại thời gian mà nhóm này áp dụng theo kiểu tuỳ chọn (hay dùng cho nhóm premium theo ca), ô khoá kèm ghi chú tới khi đọc xong quan hệ hiện tại.' },
      { name: 'Premium Pay', detail: 'Công tắc đánh dấu nhóm premium hợp pháp: chỉ nhóm cha bật cờ này mới mở khối số tiền premium cho nhóm con.' },
      { name: 'Số tiền premium/giờ · /ngày · % lương giờ', detail: 'Chỉ hiện khi nhóm cha đang chọn là Premium Pay: ba mức tiền premium hợp pháp tính theo giờ, theo ngày hoặc theo phần trăm lương giờ cho nhóm con này.' },
      { name: 'Số quy tắc thuộc nhóm', detail: 'Chỉ xem: đếm trực tiếp từ quan hệ của toàn bộ quy tắc lương, kèm danh sách Danh mục con ở khối chỉ đọc khi sửa.' }
    ],
    examples: [
      'Không thấy khối nhập số tiền premium dù đã bật Premium Pay cho chính nhóm này: khối tiền chỉ hiện theo cờ Premium Pay của nhóm CHA đang chọn, không phải của nhóm đang sửa, chọn cha là nhóm premium thì khối mới hiện.',
      'Cột Số quy tắc hiện “…” một lúc rồi thành số: trang đang đếm quan hệ của toàn bộ quy tắc ở nền, chờ vài giây hoặc tải lại trang là hiện số, không phải nhóm trống thật.',
      'Không chọn được một nhóm làm cha: nhóm đó khác miền quốc gia, hoặc là chính nhóm đang sửa/một nhóm con cháu của nó, hệ thống loại khỏi ô chọn để tránh vòng lặp cây.'
    ],
    scenario:
      'Ví dụ: dựng cây nhóm GROSS (gốc) chứa nhóm con Lương cơ bản (quy tắc BASIC) và Phụ cấp (2 quy tắc phụ cấp); nhóm NET (gốc) chứa các nhóm con Khấu trừ gồm BHXH và Thuế TNCN. Trên phiếu lương của nhân viên thuộc cấu trúc, các quy tắc thuộc nhóm con cộng thành tổng từng nhóm, tổng nhóm con lên GROSS/NET đúng cây đã dựng, sửa cây (ví dụ đưa quy tắc thuế sang nhóm con khác) là thay đổi dòng tổng trên phiếu từ kỳ sau, dù tiền từng quy tắc không đổi.',
    impacts: [
      'Phiếu lương: tổng nhóm và thực nhận NET trên phiếu là kết quả cộng dồn theo cây nhóm này, cây sai là tổng sai dù từng quy tắc đúng.',
      'Quy tắc lương: ô Nhóm lương của quy tắc chọn từ danh mục này (chọn nhiều), đổi nhóm của quy tắc là đổi dòng tiền đó cộng vào nhóm nào trên phiếu.',
      'Loại thời gian: tab Tính lương của loại chọn Nhóm quy tắc lương và Nhóm tuỳ chọn, dòng ngày công của loại cộng vào tổng nhóm tương ứng khi tính lương.',
      'Cấu trúc lương: gián tiếp qua quy tắc, một cấu trúc dùng các quy tắc thuộc nhóm nào thì phiếu của nó hiện tổng theo đúng cây nhóm đó.'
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
      'Chạy kiểm thử đối chiếu song song giữa hệ thống ERP và hệ thống tham chiếu ngay từ giao diện: phần Run core chạy toàn bộ kiểm thử một lần bằng một nút, phần Run extension chạy từng bước N(x) riêng lẻ. Kết quả thành công/thất bại, cổng đạt hay chưa, thời lượng và đuôi log hiện ngay trên trang thay vì phải chạy dòng lệnh, xong xuôi, đối chiếu số liệu trên các trang nghiệp vụ (Bút toán, Chấm công, Phiếu lương…) để kết luận.',
    when: [
      'Cần kiểm chứng một thay đổi của hệ thống nền có làm lệch số liệu nghiệp vụ hay không',
      'Cần chạy lại một bước kiểm chứng cụ thể (ví dụ bước báo giá) mà không chạy cả chuỗi dài',
      'Cần xem log chi tiết của lần chạy vừa rồi để chẩn đoán bước đạt/thất bại'
    ],
    steps: [
      { title: 'Chạy run core toàn bộ', detail: 'Ở Phần 1, Run core, bấm “Chạy run core”. Nút khoá trong lúc chạy và khối kết quả hiện “Đang chạy…” rồi tự cập nhật mỗi 3 giây tới khi kết thúc (có thể mất nhiều phút như một chân kiểm thử toàn bộ), trong lúc chờ vẫn mở được các trang nghiệp vụ khác để đối chiếu.' },
      { title: 'Chạy từng bước extension N(x)', detail: 'Ở Phần 2, gõ vào ô tìm để lọc bước theo mã N(x), khoá bước hoặc mô tả (ví dụ N41, quotation_sent), rồi bấm nút chạy ở hàng của bước đó. Hệ thống chỉ chạy bước đó kèm chuẩn bị nền của nó, chip kết quả trên hàng đổi theo tiến độ và chi tiết log hiện dưới bảng. Danh mục bước do hệ thống nền tra từ harness kiểm thử tại thời điểm tải trang, nếu harness vừa được thêm/bớt bước, bấm nút tải lại (icon làm mới) cạnh số đếm bước để lấy danh mục mới mà không cần tải lại trang.' },
      { title: 'Đọc kết quả và đối chiếu', detail: 'Khối kết quả gồm chip trạng thái (Đang chạy…/Thành công/Thất bại), dòng kết luận, thời điểm bắt đầu/kết thúc, thời lượng, cổng kiểm đạt hay chưa kèm exit và đường dẫn file log đầy đủ; dưới là đuôi log cuộn. Thành công ở đây là bằng chứng của riêng lần chạy lẻ đó, đối chiếu thêm số liệu trên các trang nghiệp vụ tương ứng trước khi kết luận thay đổi an toàn.' }
    ],
    lifecycle: ['Chưa chạy', 'Đang chạy…', 'Thành công / Thất bại'],
    actions: [
      { status: 'Chưa có lần chạy nào', actions: 'Bấm “Chạy run core” (Phần 1) hoặc nút chạy ở một hàng bước (Phần 2) để khởi động' },
      { status: 'Đang chạy (RUNNING)', actions: 'Mọi nút chạy đều khoá (chỉ một lần chạy tại một thời điểm, hệ thống nền cũng chối lần chạy thứ hai); trang tự cập nhật kết quả mỗi 3 giây tới khi kết thúc' },
      { status: 'Thành công / Thất bại', actions: 'Đọc dòng kết luận, cổng kiểm và đuôi log trong khối kết quả; muốn dừng một lần chạy đang chạy thì dừng tiến trình phía máy chủ, lần chạy sau sẽ tự chuẩn bị lại nền' }
    ],
    fields: [
      { name: 'Ô tìm bước', detail: 'Lọc danh mục bước theo mã N(x), khoá bước hoặc mô tả; số đếm dạng “x/tổng bước” cạnh ô cho biết đang lọc hay xem toàn bộ.' },
      { name: 'Cột Kết quả lần cuối', detail: 'Chip trạng thái của lần chạy gần nhất của từng bước ngay trên hàng, chưa chạy hiện chữ “Chưa chạy”, đang chạy hiện spinner trong nút chạy của hàng đó.' },
      { name: 'Đuôi log', detail: 'Các dòng log cuối của lần chạy (tối đa 300 dòng phía hệ thống nền trả về) trong khung cuộn dưới khối kết luận; file log đầy đủ ghi ở dòng thông tin chạy.' }
    ],
    rules: [
      'Chỉ một lần chạy tại một thời điểm cho toàn hệ thống: đang có run thì mọi nút chạy còn lại đều khoá tới khi lần chạy đó kết thúc.',
      'Chuẩn kết luận không suy đoán: chỉ coi là Thành công khi tiến trình kết thúc bình thường và chuỗi cổng kiểm của harness xuất hiện trong log, cổng im lặng là Thất bại, không phải “chưa kịp chạy”.',
      'Lịch sử các lần chạy chỉ sống trong phiên làm việc của hệ thống nền: khởi động lại máy chủ là mất danh sách run cũ (file log trên đĩa vẫn còn) và kết quả từng bước trên trang này cũng chỉ giữ trong phiên trình duyệt hiện tại.',
      'Chạy một bước lẻ chỉ là bằng chứng của bước đó (harness tự ghi artifact riêng của lần chạy lẻ), không thay thế chu kỳ kiểm thử toàn bộ nhiều chân, cần bằng chứng trọn vẹn thì chạy run core và đối chiếu trên các trang nghiệp vụ.',
      'Trang tự cập nhật trạng thái mỗi 3 giây khi đang chạy; nếu hệ thống nền khởi động lại giữa chừng (danh sách lần chạy chỉ sống trong bộ nhớ máy chủ nên bị mất), trang dừng theo dõi, hiện rõ lý do và mở khóa các nút chạy thay vì khóa vô hạn, xem file log đầy đủ ở khối kết quả lần chạy gần nhất.'
    ],
    limits: [
      'Chưa có nút huỷ một lần chạy đang chạy từ giao diện, muốn dừng thì dừng tiến trình phía máy chủ.',
      'Danh mục bước tra từ chính harness kiểm thử ở máy chủ: thêm/bớt bước ở harness là trang này tự có danh mục mới, không sửa giao diện.',
      'Trang này thuộc nhóm vận hành kiểm thử nội bộ, không phải màn hình nghiệp vụ của người dùng cuối hằng ngày.'
    ],
    prerequisites: [
      'Hệ thống nền đã chạy bản có endpoint kiểm thử (mở trang thấy Alert lỗi kèm gợi ý khởi động lại máy chủ là chưa có, liên hệ quản trị).',
      'Máy chạy hệ thống nền truy cập được hệ thống tham chiếu như khi chạy bằng dòng lệnh.'
    ],
    outcome: 'Sau lần chạy, trang hiện kết luận Thành công/Thất bại kèm cổng kiểm, thời lượng và đuôi log của đúng phần đã chạy (core hoặc một bước). Từ đó đối chiếu số liệu trên các trang nghiệp vụ liên quan (ví dụ Bút toán khi chạy bước kế toán, Phiếu lương khi chạy bước lương) để xác nhận thay đổi không làm lệch sổ sách.',
    scenario:
      'Ví dụ: sau khi đổi một quy tắc lương, chạy thử một bước extension liên quan tới lương ở Phần 2 thay vì cả chuỗi dài. Bước báo Thành công kèm cổng đạt và log sạch thì mở thêm một Phiếu lương kỳ mới đối chiếu dòng tiền của quy tắc vừa đổi, hai bằng chứng khớp nhau mới coi thay đổi an toàn để áp dụng cho kỳ thật.',
    impacts: [
      'Các trang nghiệp vụ: kết quả chạy là cơ sở quyết định có giữ thay đổi vừa làm ở các trang nguồn (quy tắc lương, bút toán, đơn hàng…) hay phải quay lại sửa tiếp.',
      'Harness kiểm thử phía máy chủ: mỗi lần chạy lẻ ghi artifact/log riêng trên đĩa của máy chủ, không đụng bằng chứng của chu kỳ kiểm thử toàn bộ.'
    ],
    examples: [
      'Bấm chạy bước thứ hai khi bước đầu còn đang chạy mà nút bị khoá: đúng thiết kế một-lần-một-lúc, chờ chip chuyển Thành công/Thất bại rồi mới chạy tiếp.',
      'Mở trang thấy Alert đỏ “cần khởi động lại JVM”: hệ thống nền đang chạy bản cũ chưa có endpoint kiểm thử, liên hệ quản trị khởi động lại bản mới rồi tải lại trang.',
      'Kết quả hiện Thất bại dù tiến trình kết thúc bình thường: cổng kiểm không xuất hiện trong log, đọc đuôi log trong khối kết quả để tìm bước lệch số liệu cụ thể rồi đối chiếu trên trang nghiệp vụ tương ứng.',
      'Đang chạy thì trang báo không còn tìm thấy lần chạy và các nút được mở khóa: hệ thống nền đã khởi động lại giữa chừng nên danh sách lần chạy trong bộ nhớ bị mất, không phải trang hỏng; chạy lại từ đầu (harness sẽ tự chuẩn bị lại nền) hoặc xem file log đầy đủ đã ghi trên đĩa máy chủ.'
    ],
    related: ['F-04', 'F-03', 'F-17', 'F-18']
  }
]

export type DocWorkflowStep = DocStep & { target?: string }

export const DOC_WORKFLOWS: DocWorkflow[] = [
  {
    anchor: 'luong-thanh-toan-thu-tien',
    title: 'Luồng A, Mua hàng → Nhập kho ∥ Hoá đơn mua → Thanh toán',
    icon: 'tabler-shopping-cart',
    summary: 'Procure-to-Pay: đi từ nhu cầu mua hàng tới khi trả tiền nhà cung cấp. Đây là luồng chuẩn của phân hệ Mua hàng + Kho + Kế toán.',
    steps: [
      { title: 'Chuẩn bị dữ liệu nền', detail: 'Đảm bảo nhà cung cấp đã có trong dữ liệu hệ thống, Sản phẩm, Thuế mua và Sổ nhật ký mua hàng đã sẵn sàng. Sản phẩm nên có giá chuẩn/giá nhà cung cấp để đơn không cần nhập đơn giá tay.' },
      { title: 'Lập & xác nhận đơn mua', detail: 'Tại Yêu cầu báo giá: tạo RFQ → Gửi RFQ → Xác nhận đơn hàng. Hệ thống tự sinh Phiếu nhập kho ở trạng thái chờ nhập (CONFIRMED) — phiếu nhập không giữ chỗ vì nguồn là nhà cung cấp. Đơn đã có lịch sử nhập/đã lập hoá đơn vẫn sửa được bằng vòng cập nhật (kể trọn ở Luồng J): đưa đơn về yêu cầu báo giá, sửa số lượng từng dòng rồi Xác nhận lại — hệ thống huỷ-tính-lại các phiếu mở chưa thực nhập rồi tính nhu cầu ròng theo số đặt mới so với lượng đã nhận thật trừ phiếu trả đã xác thực (còn phiếu mở đã có số thực nhập thì không huỷ, đi đường cắt/bổ sung/gộp/cấn trừ tại chỗ): thiếu thì sinh phiếu nhập bổ sung đúng phần chưa bao phủ, giảm trong phần chưa nhập thì cắt lượng chờ thừa, xuống dưới đã nhận thì sinh phiếu giao trả NHÁP đúng phần vượt để kho xác nhận mới trả hàng và trừ đã nhận. Xác nhận lại chỉ tính lại phiếu kho, không tự sửa hoá đơn đã lập; phần đã lập hoá đơn thừa chỉ khép khi bấm nút Tạo hoá đơn sinh một chứng từ ròng theo số dư chính sách từng sản phẩm (số dư âm thành chứng từ hoàn RBILL), rồi thu tiền hoàn trên chứng từ hoàn nếu đã trả thừa.' },
      { title: 'Nhập hàng thực tế', detail: 'Tại Phiếu nhập kho: nhập số lượng thực nhận từng dòng → Xác nhận phiếu. Tồn kho tăng, đơn mua cập nhật “đã nhận”; nhận thiếu sẽ tạo backorder chờ phần còn lại. Phiếu nhập/phiếu giao trả là chứng từ ghi nhận hàng thực tế ra/vào kho (nhập hàng khi nhận thêm, giao trả khi trả hàng nhà cung cấp — kể cả khi phiếu sinh lại đúng chiều sau khi sửa lượng trên đơn rồi xác nhận lại): chỉ khi kho Xác nhận phiếu thì tồn kho và số đã nhận trên đơn mới đổi theo số thực nhận/giao trả — đó là ý nghĩa tồn tại của phiếu trong luồng, và trục kho kết thúc tại đây. Bước này là trục vật lý ở kho, chạy song song với bước 4 lập hoá đơn mua từ đơn — nhập xong không tự sinh hoá đơn, và hoá đơn lập được trước, cùng lúc hoặc sau khi nhập tuỳ chính sách lập hoá đơn của sản phẩm.' },
      { title: 'Tạo hoá đơn mua (BILL)', detail: 'Từ đơn mua đã xác nhận còn chênh lệch, bấm Tạo hoá đơn mua, hệ thống tính số dư từng dòng theo chính sách của sản phẩm (theo số đặt hoặc theo đã nhận) và sinh đúng một chứng từ nháp cho toàn bộ phần chênh của gia đình hiện tại, mở ngay ở trang Bút toán/Hoá đơn mua; kiểm tra rồi Ghi sổ. Bước này là trục sổ sách kế toán, chạy song song với bước 3 nhập kho trên cùng gốc đơn mua đã xác nhận — không phải hệ quả của phiếu nhập: sản phẩm theo chính sách số đặt thì lập hoá đơn được trước khi nhập, theo đã nhận thì lập cho phần đã nhận. Sửa dòng trên hoá đơn mua nháp (số lượng/đơn giá, xoá dòng; thuế và thêm dòng mới bị khóa) có thể vượt số đặt/đã nhận, đơn bị lệch hiện chữ cam để xử lý theo ý định (gương của Luồng K, Tình huống 9 phía bán); hoá đơn mua không tự nhập kho.' },
      { title: 'Trả tiền nhà cung cấp', detail: 'Tại Chứng từ thanh toán: chọn một hoặc nhiều hoá đơn BILL còn nợ cùng nhà cung cấp, cùng chiều chi tiền/tiền tệ/công ty — mỗi hoá đơn một dòng phân bổ số tiền (mặc định bằng còn phải trả, sửa xuống khi trả một phần từng hoá đơn) → Đăng ký và ghi sổ một bước: một chứng từ, một dòng tiền tổng, một dòng phải trả tổng và đối soát đúng số phân bổ từng hoá đơn trong cùng giao dịch. Một hoá đơn BILL trả dần bằng nhiều chứng từ cũng thông hoàn toàn (các khoản cộng dồn vào tồn phải trả, đóng trọn mới về Đã thanh toán; trả một phần dải băng hiện cam); tiền trả thừa/trả trước còn dư của chứng từ hiện ở khối “Dư nợ chưa phân bổ” dưới tổng cộng trên hoá đơn sau cùng nhà cung cấp để bấm Thêm áp tiếp. Số tiền mỗi dòng phân bổ không vượt tồn phải trả của hoá đơn đó (form và máy chủ cùng chặn).' },
      { title: 'Gắn lại tiền cũ khi bị gỡ đối soát', detail: 'Chứng từ tạo từ nút Thanh toán trên hoá đơn (Đăng ký và ghi sổ một bước) đã phân bổ và đối soát ngay trong cùng giao dịch — không có bước đối soát riêng sau đó. Khoản tiền chỉ ở trạng thái chưa gắn khi hoá đơn đã ghi sổ bị Đưa về nháp (đối soát với các chứng từ thanh toán bị gỡ hoàn toàn) rồi Ghi sổ lại, hoặc chứng từ thanh toán được Ghi sổ tay từ nháp mà chưa đăng ký đối soát: khi đó gắn lại tại khối “Dư nợ chưa phân bổ” ngay trên hoá đơn bằng nút Thêm — đó là đường chuẩn và đủ dùng cho chính các khoản này. Màn Đối soát tay (F-16) chỉ còn vai trò dự phòng cho các cặp dòng công nợ khác nằm ngoài khối dư; không khuyến khích dùng thay đường trên, và khi dùng phải kiểm tra chính xác khoản thanh toán định gắn.' },
      { title: 'Kiểm tra sổ cuối kỳ', detail: 'Rà soát bằng Bảng cân đối thử, Sổ cái chung và Bảng cân đối kế toán.' },
      { title: 'Tình huống hoá đơn mua tăng do mua thêm hàng — quay về gốc đơn mua để cân bằng (sửa/xoá hoá đơn là đường mở, dùng thận trọng)', detail: 'Nguyên tắc gốc của luồng: ĐƠN MUA là gốc của mọi thay đổi về số lượng cần mua — mọi cập nhật phải bắt đầu từ đơn mua (đưa về yêu cầu báo giá → sửa lượng/dòng hàng → Xác nhận lại). Khi xác nhận, hệ thống tự tính lại phiếu nhập/giao trả theo chênh giữa số đặt mới với lượng đã nhận thật: còn thiếu thì sinh phiếu nhập bổ sung, thừa ở phần chờ thì cắt lượng chờ, xuống dưới đã nhận thì sinh phiếu giao trả nháp chờ kho xác nhận; tồn kho và số đã nhận chỉ đổi khi kho xác nhận phiếu. Xác nhận lại không tự sửa hoá đơn đã lập: nếu tổng lượng của toàn bộ gia đình hoá đơn lệch với tổng đặt của gia đình đơn, trang đơn hiện cảnh báo lệch qua ô “Đã lập hoá đơn” tô cam (phép cộng theo từng hoá đơn của gia đình) kèm nút Tạo hoá đơn mua — người dùng bấm nút tại đơn gốc để sinh đúng một chứng từ ròng cân bằng với đơn hiện tại theo số dư chính sách từng sản phẩm (thiếu thành BILL bổ sung, thừa thành RBILL) và ghi sổ chứng từ đó. Hệ thống vẫn mở đường sửa dòng hàng hoá ngay trên hoá đơn nháp trong gia đình (sửa lượng/đơn giá/diễn giải, xoá dòng) như một lựa chọn mở thêm khi cần chỉnh chứng từ tại chỗ, nhưng đường này không được khuyến khích và phải thận trọng khi dùng: hoá đơn đã có dòng không thêm tay được dòng sản phẩm mới và không sửa thuế của dòng đã có — muốn thêm hàng mới thì thêm dòng đó trên đơn mua rồi xác nhận lại. Sửa hoá đơn chỉ đổi chính hoá đơn đó, không đổi số đặt trên đơn, không đổi phiếu nhập, tồn kho hay đã nhận; chính lần sửa này làm lưới của cả gia đình hoá đơn lệch với đơn nên cảnh báo lệch hiện ở cả hoá đơn vừa sửa, các hoá đơn còn lại trong gia đình và trên đơn mua — khi đó vẫn phải quay về gốc là đơn mua để Tạo hoá đơn mua chứng từ ròng cân bằng, trừ khi lần sửa là nhầm thì sửa lại lượng trên hoá đơn nháp về số cũ là hết lệch. Hệ thống cũng mở khả năng xoá một số hoặc tất cả hoá đơn trong gia đình (hoá đơn nháp: Hủy/Xoá; hoá đơn đã ghi sổ: Đưa về nháp → Hủy → Xoá khi không còn đối soát sống) rồi từ đơn mua tạo lại hoá đơn mới đúng cơ cấu hiện tại — đây cũng là tính mở phải thận trọng vì xoá hoá đơn đã ghi sổ gỡ đối soát với chứng từ thanh toán liên quan và thay đổi lịch sử công nợ. Chiều giảm xử lý theo ý định: hàng vẫn giữ thì lệch chỉ là tiến độ lập hoá đơn từng phần (khi cần thì lập tiếp phần còn lại ở trang đơn), trả hàng thì phiếu giao trả làm giảm đã nhận kèm chứng từ hoàn trên hoá đơn mua gốc đã ghi sổ nếu phần trả đã được lập hoá đơn. Tóm lại ba lớp không làm thay nhau: đơn mua quyết định mua bao nhiêu, phiếu nhập là đường duy nhất làm tăng tồn kho và đã nhận, hoá đơn mua chỉ ghi chi phí/thuế/phải trả chứ không tự nhập hàng — tăng thật thì sửa đơn mua trước rồi xác nhận lại, cảnh báo lệch chỉ là tín hiệu để quay về đơn tạo chứng từ cân bằng, không để hoá đơn tự kéo đơn/phiếu đi theo và không tự sinh chứng từ đi vòng về số cũ gây rác sổ sách.' }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng A từ trên xuống theo số trong vòng tròn: RFQ nháp → đơn mua đã xác nhận là gốc chung, từ đó rẽ làm hai trục chạy song song, không nối tiếp nhau — cột trái là trục vật lý ở kho (phiếu nhập/giao trả đổi tồn kho và số đã nhận, đọc tới nút xác nhận phiếu thì dừng, không nối sang trả tiền), cột phải là trục sổ sách (BILL nháp → BILL đã ghi sổ) và chỉ cột này đi tiếp xuống chứng từ thanh toán rồi sổ sách cuối kỳ. Viên nhỏ ↳ dưới mỗi nút là tình huống phụ của chính nút đó, như nhận một phần sinh backorder, trả hàng nhà cung cấp đi chiều giao trả, dòng dư âm thành RBILL, trả một phần hoặc trả thừa chảy qua khối dư chưa phân bổ:',
    diagramStages: [
      { tracks: [[{ title: 'RFQ nháp', caption: 'nhà cung cấp, dòng hàng, thuế mua' }]] },
      {
        label: 'Gửi → (Cần phê duyệt) → Đã xác nhận',
        tracks: [[{ title: 'Đơn mua', caption: 'cam kết thương mại với nhà cung cấp', branch: 'Xác nhận sinh phiếu nhập chờ nhập (CONFIRMED, không giữ chỗ) và mở đường lập BILL từ đơn · Đã nhập/đã lập vẫn sửa lượng được — đưa về yêu cầu báo giá, xác nhận lại để tính lại phiếu (Luồng J)' }]]
      },
      {
        label: 'Từ đơn mua đã xác nhận, hai trục chạy song song',
        trackLabels: ['Trục vật lý · Kho', 'Trục sổ sách · Kế toán'],
        tracks: [
          [
            { title: 'Phiếu nhập / giao trả kho', caption: 'sửa số thực nhận/giao trả từng dòng trước khi xác nhận phiếu — sửa lượng trên đơn rồi xác nhận lại thì hệ thống sinh lại đúng chiều phiếu theo chênh với đã nhận thật', branch: 'Nhận một phần → backorder phần còn lại (tuỳ chọn trên phiếu, mặc định bật) · Trả hàng nhà cung cấp thì phiếu đi chiều giao trả (Stock → Vendors)' },
            { title: 'Xác nhận phiếu — hàng vào/ra kho', caption: 'Ý nghĩa của phiếu kho: chứng từ ghi nhận hàng thực tế ra/vào kho — tồn kho tăng khi nhập (số đã nhận tăng), giảm khi giao trả (số đã nhận giảm) — không tự ghi chi phí hay phải trả', branch: 'Hàng vừa nhập về còn tự giữ chỗ tiếp cho mọi phiếu giao/chuyển đang mở còn thiếu hàng · Trục kho kết thúc tại đây — không nối sang trả tiền' }
          ],
          [
            { title: 'BILL nháp', caption: 'một chứng từ ròng theo số dư của gia đình đơn hiện tại theo chính sách từng sản phẩm', branch: 'Dòng dư âm đi cùng chứng từ ròng; tổng gồm thuế âm mới thành RBILL · Đã khớp mốc chính sách thì nút Tạo hoá đơn khoá kèm lý do, không lập thêm được' },
            { title: 'BILL đã ghi sổ', caption: 'Ghi dòng hàng vào Stock Valuation (hàng real_time) hoặc chi phí (periodic/dịch vụ), thuế đầu vào và phải trả · Còn phải trả toàn bộ — không tự nhập kho' }
          ]
        ]
      },
      {
        label: 'Từ BILL đã ghi sổ — chỉ trục sổ sách đi tiếp, trục kho đã kết thúc ở tồn kho',
        continueTrack: 1,
        tracks: [[{ title: 'Chứng từ thanh toán', caption: 'Đăng ký + ghi sổ + đối soát một bước (một chứng từ gộp được nhiều hoá đơn)', branch: 'Trả một phần từng hoá đơn → Thanh toán một phần, trả tiếp nhiều lần · trả thừa/trả trước → khối “Dư nợ chưa phân bổ” trên hoá đơn sau · khoản bị gỡ đối soát khi đưa hoá đơn về nháp gắn lại tại khối dư — màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác' }]]
      },
      { tracks: [[{ title: 'Sổ sách cuối kỳ', caption: 'Bảng cân đối thử · Sổ cái chung · Bảng cân đối kế toán' }]] }
    ],
    diagramNote: 'Chìa khoá của luồng A: từ đơn mua đã xác nhận, phiếu nhập (trục vật lý: đổi tồn kho và số đã nhận) và BILL (trục sổ sách: ghi chi phí/giá vốn, thuế đầu vào và phải trả) chạy song song, không chờ nhau — phiếu nhập không tự thành hoá đơn, hoá đơn lập theo số dư của đơn theo chính sách từng sản phẩm (theo số đặt hoặc theo đã nhận) nên có thể lập trước, cùng lúc hoặc sau khi nhập; tiền chi không tự hết nợ, nợ chỉ giảm khi đối soát thật đã gắn với hoá đơn. Vòng cập nhật đơn (khác đường tạo lần đầu, kể trọn ở Luồng J): đưa đơn về yêu cầu báo giá, sửa lượng, xác nhận lại thì hệ thống huỷ-tính-lại phiếu mở sạch rồi tính nhu cầu ròng theo số đặt mới so với đã nhận thật — thiếu sinh phiếu nhập bổ sung, thừa vật lý sinh phiếu giao trả nháp chờ kho xác nhận; xác nhận lại không tự sửa hoá đơn, phần thừa hoá đơn chỉ khép khi bấm Tạo hoá đơn (số dư âm thành RBILL). Thanh toán là quan hệ nhiều-nhiều: một chứng từ gộp nhiều hoá đơn cùng nhà cung cấp/chiều/tiền tệ/công ty bằng dòng phân bổ từng hoá đơn, một hoá đơn trả dần bằng nhiều chứng từ từng phần, và tiền thừa/trả trước còn dư chảy tiếp sang hoá đơn sau qua khối “Dư nợ chưa phân bổ”.'
  },
  {
    anchor: 'luong-thanh-toan-thu-tien-ban',
    title: 'Luồng B, Báo giá → Giao hàng ∥ Hoá đơn bán → Thu tiền',
    icon: 'tabler-tag',
    summary: 'Order-to-Cash: đi từ báo giá khách hàng tới khi thu đủ tiền. Là gương đối xứng của luồng A ở phía bán hàng.',
    steps: [
      { title: 'Chuẩn bị dữ liệu nền', detail: 'Đảm bảo khách hàng đã có trong dữ liệu hệ thống (danh mục đối tác do quản trị khai báo, chưa có màn hình riêng trên giao diện hiện tại, thiếu thì liên hệ quản trị), Sản phẩm kèm giá bán và thuế bán, sổ nhật ký bán hàng và ngân hàng đã sẵn sàng. Cần đảm bảo tồn kho cho hàng sắp giao.' },
      { title: 'Lập & xác nhận báo giá', detail: 'Tại Báo giá: tạo báo giá → Gửi → Xác nhận thành đơn bán. Hệ thống tự sinh Phiếu giao hàng. Đơn đã có lịch sử giao/đã lập hoá đơn vẫn sửa được bằng vòng cập nhật (kể trọn ở Luồng J): đưa đơn về báo giá, sửa số lượng từng dòng rồi Xác nhận lại — hệ thống huỷ-tính-lại các phiếu mở chưa thực nhập rồi tính nhu cầu ròng theo số đặt mới so với lượng đã giao thật trừ phiếu trả đã xác thực (còn phiếu mở đã có số thực nhập thì không huỷ, đi đường cắt/bổ sung/gộp/cấn trừ tại chỗ): thiếu thì sinh phiếu giao bổ sung đúng phần chưa bao phủ, giảm trong phần chưa giao thì cắt lượng chờ thừa, xuống dưới đã giao thì sinh phiếu nhập trả NHÁP đúng phần vượt để kho xác nhận mới nhận lại hàng và trừ đã giao. Xác nhận lại chỉ tính lại phiếu kho, không tự sửa hoá đơn đã lập; phần đã lập hoá đơn thừa chỉ khép khi bấm nút Tạo hoá đơn sinh một chứng từ ròng theo số dư chính sách từng sản phẩm (số dư âm thành chứng từ hoàn RINV), rồi hoàn tiền trên chứng từ hoàn nếu đã thu thừa.' },
      { title: 'Giao hàng thực tế', detail: 'Tại Giao hàng: ô Đã thực hiện mặc định bằng số đã giữ chỗ ở kho nguồn → Xác nhận phiếu. Tồn kho bị trừ đúng số giao; thiếu tồn thì phiếu giữ phần có, giao phần đó và sinh backorder phần thiếu (hàng về hệ thống tự giữ tiếp cho phiếu mở; cần thì bấm Kiểm tra giữ chỗ). Phiếu giao/phiếu nhập trả là chứng từ ghi nhận hàng thực tế ra/vào kho (giao hàng khi giao thêm, nhập trả khi khách trả hàng — kể cả khi phiếu sinh lại đúng chiều sau khi sửa lượng trên đơn rồi xác nhận lại): chỉ khi kho Xác nhận phiếu thì tồn kho và số đã giao trên đơn mới đổi theo số thực giao/nhận trả — đó là ý nghĩa tồn tại của phiếu trong luồng, và trục kho kết thúc tại đây. Bước này là trục vật lý ở kho, chạy song song với bước 4 lập hoá đơn bán từ đơn — giao xong không tự sinh hoá đơn, và hoá đơn lập được trước, cùng lúc hoặc sau khi giao tuỳ chính sách lập hoá đơn của sản phẩm.' },
      { title: 'Lập hoá đơn bán (INV)', detail: 'Từ đơn bán đã xác nhận còn chênh lệch, bấm Tạo hoá đơn bán hàng, hệ thống tính số dư từng dòng theo chính sách của sản phẩm (theo số đặt hoặc theo đã giao) và sinh đúng một chứng từ nháp cho toàn bộ phần chênh của gia đình hoá đơn hiện tại; kiểm tra rồi Ghi sổ ở trang Bút toán/Hoá đơn bán. Bước này là trục sổ sách kế toán, chạy song song với bước 3 giao hàng trên cùng gốc đơn bán đã xác nhận — không phải hệ quả của phiếu giao: sản phẩm theo chính sách số đặt thì lập hoá đơn được trước khi giao, theo đã giao thì lập cho phần đã giao. Hoá đơn không đổi tồn kho; sửa dòng trên hoá đơn nháp (số lượng/đơn giá, xoá dòng; thuế và thêm dòng mới bị khóa) có thể vượt số đặt/đã giao, đơn bị lệch hiện chữ cam ở hoá đơn và ô Đã lập hoá đơn trên đơn để xử lý theo ý định (Luồng K, Tình huống 9).' },
      { title: 'Thu tiền khách hàng', detail: 'Tại Chứng từ thanh toán: chọn một hoặc nhiều hoá đơn INV còn nợ cùng khách hàng, cùng chiều thu tiền/tiền tệ/công ty — mỗi hoá đơn một dòng phân bổ số tiền (mặc định bằng còn phải thu, sửa xuống khi thu một phần từng hoá đơn) → Đăng ký và ghi sổ một bước: một chứng từ, một dòng tiền tổng, một dòng phải thu tổng và đối soát đúng số phân bổ từng hoá đơn trong cùng giao dịch. Một hoá đơn INV thu dần bằng nhiều chứng từ cũng thông hoàn toàn (các khoản cộng dồn vào tồn phải thu, đóng trọn mới về Đã thanh toán; thu một phần dải băng hiện cam “Thanh toán một phần”); tiền thu thừa/trả trước còn dư của chứng từ hiện ở khối “Dư có chưa phân bổ” dưới tổng cộng trên hoá đơn sau cùng khách hàng để bấm Thêm áp tiếp. Số tiền mỗi dòng phân bổ không vượt tồn phải thu của hoá đơn đó (form và máy chủ cùng chặn).' },
      { title: 'Gắn lại tiền cũ khi bị gỡ đối soát & theo dõi công nợ', detail: 'Chứng từ tạo từ nút Thanh toán trên hoá đơn (Đăng ký và ghi sổ một bước) đã phân bổ và đối soát ngay trong cùng giao dịch — không có bước đối soát riêng sau đó. Khoản tiền chỉ ở trạng thái chưa gắn khi hoá đơn đã ghi sổ bị Đưa về nháp (đối soát với các chứng từ thanh toán bị gỡ hoàn toàn) rồi Ghi sổ lại, hoặc chứng từ thanh toán được Ghi sổ tay từ nháp mà chưa đăng ký đối soát: khi đó gắn lại tại khối “Dư có chưa phân bổ” ngay trên hoá đơn bằng nút Thêm — đó là đường chuẩn và đủ dùng cho chính các khoản này. Màn Đối soát tay (F-16) chỉ còn vai trò dự phòng cho các cặp dòng công nợ khác nằm ngoài khối dư; không khuyến khích dùng thay đường trên, và khi dùng phải kiểm tra chính xác khoản thanh toán định gắn. Theo dõi tồn công nợ ở danh sách Hoá đơn bán hàng (cột Còn phải thu).' },
      { title: 'Kiểm tra sổ cuối kỳ', detail: 'Đối chiếu doanh thu/công nợ qua Sổ cái, Cân đối thử và Kết quả kinh doanh B02.' },
      { title: 'Tình huống hoá đơn bán tăng do khách mua thêm hàng — quay về gốc đơn bán để cân bằng (sửa/xoá hoá đơn là đường mở, dùng thận trọng)', detail: 'Nguyên tắc gốc của luồng: ĐƠN BÁN là gốc của mọi thay đổi về số lượng cần bán — mọi cập nhật phải bắt đầu từ đơn bán (đưa về báo giá → sửa lượng/dòng hàng → Xác nhận lại). Khi xác nhận, hệ thống tự tính lại phiếu giao/nhập trả theo chênh giữa số đặt mới với lượng đã giao thật: còn thiếu thì sinh phiếu giao bổ sung, thừa ở phần chờ thì cắt lượng chờ, xuống dưới đã giao thì sinh phiếu nhập trả nháp chờ kho xác nhận; tồn kho và số đã giao chỉ đổi khi kho xác nhận phiếu. Xác nhận lại không tự sửa hoá đơn đã lập: nếu tổng lượng của toàn bộ gia đình hoá đơn lệch với tổng đặt của gia đình đơn, trang đơn hiện cảnh báo lệch qua ô “Đã lập hoá đơn” tô cam (phép cộng theo từng hoá đơn của gia đình) kèm nút Tạo hoá đơn bán hàng — người dùng bấm nút tại đơn gốc để sinh đúng một chứng từ ròng cân bằng với đơn hiện tại theo số dư chính sách từng sản phẩm (thiếu thành INV bổ sung, thừa thành RINV, đã thu thừa thì hoàn tiền trên chứng từ hoàn) và ghi sổ chứng từ đó (các nhánh tăng/giảm kèm ví dụ số thật kể trọn ở Luồng K, Tình huống 9 và Luồng J). Hệ thống vẫn mở đường sửa dòng hàng hoá ngay trên hoá đơn bán nháp trong gia đình (sửa lượng/đơn giá/diễn giải, xoá dòng) như một lựa chọn mở thêm khi cần chỉnh chứng từ tại chỗ, nhưng đường này không được khuyến khích và phải thận trọng khi dùng: hoá đơn đã có dòng không thêm tay được dòng sản phẩm mới và không sửa thuế của dòng đã có — muốn thêm hàng mới thì thêm dòng đó trên đơn bán rồi xác nhận lại. Sửa hoá đơn chỉ đổi chính hoá đơn đó, không đổi số đặt trên đơn, không đổi phiếu giao, tồn kho hay đã giao; chính lần sửa này làm lưới của cả gia đình hoá đơn lệch với đơn nên cảnh báo lệch hiện ở cả hoá đơn vừa sửa, các hoá đơn còn lại trong gia đình và trên đơn bán — khi đó vẫn phải quay về gốc là đơn bán để bấm Tạo hoá đơn bán hàng sinh chứng từ ròng cân bằng, trừ khi lần sửa là nhầm thì sửa lại lượng trên hoá đơn nháp về số cũ là hết lệch. Hệ thống cũng mở khả năng xoá một số hoặc tất cả hoá đơn trong gia đình (hoá đơn nháp: Hủy/Xoá; hoá đơn đã ghi sổ: Đưa về nháp → Hủy → Xoá khi không còn đối soát sống) rồi từ đơn bán tạo lại hoá đơn mới đúng cơ cấu hiện tại — đây cũng là tính mở phải thận trọng vì xoá hoá đơn đã ghi sổ gỡ đối soát với chứng từ thanh toán liên quan và thay đổi lịch sử công nợ. Chiều giảm xử lý theo ý định: hàng vẫn giữ thì lệch chỉ là tiến độ lập hoá đơn từng phần (khi cần thì lập tiếp phần còn lại ở trang đơn), khách trả hàng thì phiếu nhập trả làm giảm đã giao kèm chứng từ hoàn trên hoá đơn bán gốc đã ghi sổ nếu phần trả đã được lập hoá đơn (Luồng K, Tình huống 12). Tóm lại ba lớp không làm thay nhau: đơn bán quyết định bán bao nhiêu, phiếu giao/phiếu nhập trả là đường duy nhất làm thay đổi tồn kho và đã giao, hoá đơn bán chỉ ghi doanh thu/thuế/phải thu chứ không tự xuất hàng — tăng thật thì sửa đơn bán trước rồi xác nhận lại, cảnh báo lệch chỉ là tín hiệu để quay về đơn tạo chứng từ cân bằng, không để hoá đơn tự kéo đơn/phiếu đi theo và không tự sinh chứng từ đi vòng về số cũ gây rác sổ sách.' },
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng B từ trên xuống theo số trong vòng tròn: báo giá nháp → đơn bán hàng đã xác nhận là gốc chung, từ đó rẽ làm hai trục chạy song song, không nối tiếp nhau — cột trái là trục vật lý ở kho (phiếu giao/nhập trả đổi tồn kho và số đã giao, đọc tới nút xác nhận phiếu thì dừng, không nối sang thu tiền), cột phải là trục sổ sách (INV nháp → INV đã ghi sổ, tổng âm thành RINV) và chỉ cột này đi tiếp xuống thu tiền khách hàng rồi sổ sách cuối kỳ. Viên nhỏ ↳ dưới mỗi nút là tình huống phụ của chính nút đó, như giao một phần sinh backorder, khách trả hàng đi chiều nhập trả, nút Tạo hoá đơn có thể hiện mà không lập thêm được theo mốc chính sách, thu một phần/trả thừa chảy qua khối dư chưa phân bổ:',
    diagramStages: [
      { tracks: [[{ title: 'Báo giá nháp', caption: 'khách hàng, dòng hàng, thuế bán' }]] },
      {
        label: 'Gửi → Đã xác nhận',
        tracks: [[{ title: 'Đơn bán hàng', caption: 'cam kết thương mại với khách hàng', branch: 'Xác nhận sinh phiếu giao chờ giữ chỗ và mở đường lập INV từ đơn · Đã giao/đã lập vẫn sửa lượng được — đưa về báo giá, xác nhận lại để tính lại phiếu (Luồng J)' }]]
      },
      {
        label: 'Từ đơn bán đã xác nhận, hai trục chạy song song',
        trackLabels: ['Trục vật lý · Kho', 'Trục sổ sách · Kế toán'],
        tracks: [
          [
            { title: 'Phiếu giao / nhập trả kho', caption: 'sửa số đã giao/nhận trả từng dòng — sửa lượng trên đơn rồi xác nhận lại thì hệ thống sinh lại đúng chiều phiếu theo chênh với đã giao thật', branch: 'Thiếu tồn kho → bị chặn; giao một phần → backorder · Khách trả hàng thì phiếu đi chiều nhập trả (Customers → Stock)' },
            { title: 'Xác nhận phiếu — hàng ra/vào kho', caption: 'Ý nghĩa của phiếu kho: chứng từ ghi nhận hàng thực tế ra/vào kho — tồn kho giảm khi giao (số đã giao tăng), tăng khi nhập trả (số đã giao giảm) — không tự ghi doanh thu hay phải thu', branch: 'Trục kho kết thúc tại đây — không nối sang thu tiền' }
          ],
          [
            { title: 'INV nháp', caption: 'một chứng từ ròng theo số dư của gia đình đơn hiện tại theo chính sách từng sản phẩm', branch: 'Tổng gồm thuế âm → RINV hoàn · Nút hiện theo lưới so với tổng đặt nên có ca hiện nút mà bấm vào báo hết lượng theo mốc chính sách' },
            { title: 'INV đã ghi sổ', caption: 'Ghi doanh thu, thuế và phải thu · Còn phải thu toàn bộ — không tự đổi tồn kho' }
          ]
        ]
      },
      {
        label: 'Từ INV đã ghi sổ — chỉ trục sổ sách đi tiếp, trục kho đã kết thúc ở tồn kho',
        continueTrack: 1,
        tracks: [[{ title: 'Thu tiền khách hàng', caption: 'Đăng ký + ghi sổ + đối soát một bước (một chứng từ gộp được nhiều hoá đơn)', branch: 'Thu một phần từng hoá đơn → dải băng cam, thu tiếp nhiều lần · thu thừa/trả trước → khối “Dư có chưa phân bổ” trên hoá đơn sau · khoản bị gỡ đối soát khi đưa hoá đơn về nháp gắn lại tại khối dư — màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác' }]]
      },
      { tracks: [[{ title: 'Sổ sách cuối kỳ', caption: 'Sổ cái chung · Bảng cân đối thử · Kết quả kinh doanh (B02)' }]] }
    ],
    diagramNote: 'Luồng B là gương của luồng A: từ đơn bán đã xác nhận, phiếu giao (trục vật lý: trừ tồn kho và cập nhật số đã giao) và INV (trục sổ sách: ghi doanh thu, thuế và phải thu) chạy song song, không chờ nhau — giao hàng không tự thành hoá đơn, hoá đơn lập từ đơn theo số dư của đơn theo chính sách từng sản phẩm (theo số đặt hoặc theo đã giao) nên có thể lập trước, cùng lúc hoặc sau khi giao; nợ chỉ hết khi thu tiền đã đối soát thật với hoá đơn. Vòng cập nhật đơn (khác đường tạo lần đầu, kể trọn ở Luồng J): đưa đơn về báo giá, sửa lượng, xác nhận lại thì hệ thống huỷ-tính-lại phiếu mở sạch rồi tính nhu cầu ròng theo số đặt mới so với đã giao thật — thiếu sinh phiếu giao bổ sung, thừa vật lý sinh phiếu nhập trả nháp chờ kho xác nhận; xác nhận lại không tự sửa hoá đơn, phần thừa hoá đơn chỉ khép khi bấm Tạo hoá đơn (số dư âm thành RINV). Thanh toán là quan hệ nhiều-nhiều: một chứng từ gộp nhiều hoá đơn cùng khách hàng/chiều/tiền tệ/công ty bằng dòng phân bổ từng hoá đơn, một hoá đơn thu dần bằng nhiều chứng từ từng phần, và tiền thừa/trả trước còn dư chảy tiếp sang hoá đơn sau qua khối “Dư có chưa phân bổ”.'
  },
  {
    anchor: 'luong-luong',
    title: 'Luồng C, Nhân viên → Chấm công → Phiếu lương → Trả lương',
    icon: 'tabler-cash',
    summary: 'Luồng nhân sự/lương từ hồ sơ nhân viên, công ngày trong tháng tới khi trả lương hàng loạt qua sổ nhật ký. Điểm mấu chốt của luồng này: phiếu lương không tự chứa dữ liệu. Chấm công (giờ vào/ra thật) và đơn nghỉ đã duyệt là hai nguồn giờ thực tế của kỳ do người lao động/quản lý ghi nhận — không phải do lịch làm việc, loại thời gian hay quy tắc thời gian sinh ra. Cả ba thành phần khung cùng tác động lên hai nguồn này khi tổng hợp thành ngày công của kỳ: lịch gắn trên hồ sơ cho giờ chuẩn (đã điều chỉnh của ngày/kỳ), loại thời gian cho loại công/tỷ lệ trả/amount_rate, quy tắc thời gian tách giờ vượt chuẩn của ca thành tăng ca; nhân viên không tính theo chấm công thì ngày công thường lấy từ giờ chuẩn lịch thay ca thật. Từ ngày công, hệ thống tính tiền ngày công (paidAmount — tổng thành tiền các dòng ngày công, ghi vào basic_wage trên phiếu và là gốc của hạng mục BASIC) bằng đơn giá giờ suy từ mức lương trên hồ sơ rồi mới đưa số tiền đó vào cấu trúc/quy tắc của phiếu (resolve từ hồ sơ) để sinh phiếu lương — thiếu nguồn, khung hay quy tắc nào thì phiếu thiếu hoặc sai đúng phần đó. Chuẩn bị các nguồn này theo Luồng F. Phần tiền ra có ba cách đưa vào một phiếu, trả trọn hàng loạt, trả từng phần nhiều chứng từ, và gắn lại khoản tiền cũ còn dư, và mọi cách đều đi qua đúng một cơ chế: từng khoản tiền đối soát vào dòng phải trả 334* của bút toán lương, đóng trọn mới chuyển Đã trả (chi tiết ở bước 6 của luồng này và Luồng H). Sau khi trả, bút toán lương (SLR) và bút toán thanh toán đã ghi sổ nằm trên Sổ sách cuối kỳ như hoá đơn.',
    steps: [
      { title: 'Hồ sơ nhân viên đủ bốn tab', detail: 'Khai báo nhân viên: tab Công việc (phòng ban, vị trí, loại nhân viên), tab Lương & Hợp đồng (mức lương giờ/tháng, cấu trúc lương được gắn vào hồ sơ), tab Chấm công & Nghỉ phép (lịch làm việc). Trên hồ sơ chỉ gắn trực tiếp lịch làm việc, mức lương và cấu trúc lương — loại công biết qua loại công gắn sẵn trên ca/dòng nghỉ và qua loại nghỉ của đơn nghỉ, còn quy tắc thời gian (hr.time.rule) không gắn riêng từng người mà là cấu hình hệ thống khớp theo thứ trong tuần/ngày lễ (hiện chưa có trang riêng trên giao diện). Cờ “Tính lương theo chấm công” trên hồ sơ (máy chủ ưu tiên nguồn ngày công khai trên phiên bản lương của kỳ khi có) quyết định kỳ lương lấy ca thật hay giờ chuẩn của lịch. Các đầu mối này dùng ở hai pha khác nhau: lịch + mức lương cho pha tổng hợp ngày công và tính tiền ngày công ở bước 4, cấu trúc lương cho pha chạy quy tắc ngay sau đó.' },
      { title: 'Bộ máy tính lương đã dựng xong', detail: 'Trước kỳ đầu tiên tính lương, cấu trúc lương của nhân viên phải đã có tập quy tắc theo thứ tự (gom theo nhóm), thuộc một loại cấu trúc và khai Sổ nhật ký lương. Xem Luồng F để dựng theo đúng thứ tự phụ thuộc.' },
      { title: 'Chấm công và nghỉ trong tháng — hai nguồn giờ thực tế', detail: 'Hai nguồn này là số liệu thật do người lao động và quản lý ghi nhận, hệ thống không tự sinh ra từ lịch: tại Chấm công, sửa các ca sai giờ vào/ra rồi xác nhận theo ngày (chuẩn vận hành trước khi lập phiếu — ca đang mở chưa giờ ra thì chưa có giờ để tính); các đơn nghỉ phải đã Đã duyệt ở trang Ngày nghỉ hoặc lưới Tổng quan mới có hiệu lực (ngày nghỉ đã duyệt hiện trên lưới chấm công; khi duyệt tới cuối, đơn còn sinh dòng nghỉ lịch gắn riêng nhân viên để trừ khỏi giờ chuẩn đã điều chỉnh của ngày và để tổng hợp ngày công đọc ưu tiên dòng này trước, khử trùng với chính đơn nghỉ). Lịch làm việc và loại thời gian chỉ là khung đối chiếu ở bước này: lịch trên hồ sơ cho giờ chuẩn đã điều chỉnh của ngày (trừ lễ chung và nghỉ lịch cá nhân), ca đã gắn sẵn loại công thì giờ cộng thẳng vào loại đó (kể cả ca tăng ca riêng đã gắn loại tăng ca tường minh). Khi đọc/xác nhận ca, quy tắc thời gian (hr.time.rule) tách phần vượt giờ chuẩn thành tăng ca: nó chạy lúc xác nhận ca — chỉ trên ca đã xác nhận đã đóng — và vật chất hoá thành khoảng working_time, lúc đọc chấm công nó phân loại lại dạng xem trước (dry-run, không ghi), và lúc tổng hợp ngày công thì ưu tiên đoạn tăng ca đã vật chất hoá, ca chưa gắn loại/chưa vật chất hoá mới dùng rule khớp đầu tiên theo thứ/ngày lễ quyết định loại tăng ca sau khi trừ tolerance (chưa khớp rule nào thì rơi về phép tách theo giờ chuẩn cũ). Quy tắc thời gian không áp cho đơn nghỉ do người dùng tạo — đoạn tăng ca do nó sinh là loại công làm thêm, không phải dòng nghỉ.' },
      { title: 'Lập phiếu lương — hai pha: ngày công/tiền ngày công rồi bộ máy quy tắc', detail: 'Tại Phiếu lương: tạo phiếu cho nhân viên/kỳ tương ứng, hệ thống chạy hai pha nối tiếp. Pha 1 — ngày công và tiền ngày công: tổng hợp ngày công của kỳ từ chấm công đã đóng trong kỳ, đơn nghỉ đã duyệt, ngày lễ toàn công ty (ngày lễ chỉ sinh dòng riêng khi ngày đó không có ca/đơn nghỉ cụ thể hơn) và — với nhân viên không tính theo chấm công — giờ chuẩn lịch của từng ngày làm việc, tất cả trên khung lịch/loại thời gian/quy tắc thời gian ở bước 3, đồng thời tính thành tiền ngay cho từng dòng ngày công: đơn giá giờ suy từ mức lương trên hồ sơ (lương tháng chia tổng giờ chuẩn thô của kỳ, hoặc lương giờ khai trực tiếp), mỗi dòng thành tiền = số giờ × đơn giá giờ × amount_rate của loại thời gian × hệ số premium của nhóm quy tắc lương (premium có thể do quy tắc thời gian gắn nhóm). Tổng thành tiền các dòng ngày công là paidAmount — cũng là basic_wage ghi trên phiếu; đây chính là “lương cơ bản” theo nghĩa gốc tiền để tính tiếp. Pha 2 — bộ máy tính lương: hệ thống đưa paidAmount đó vào cấu trúc lương của phiếu (resolve từ hồ sơ khi lập phiếu — ưu tiên cấu trúc gắn trực tiếp trên hồ sơ, thiếu thì rơi xuống cấu trúc mặc định của loại cấu trúc trên hồ sơ; cấu trúc chốt trên phiếu ngay khi lập nhưng chỉ chạy ở pha này), chạy các quy tắc theo sequence trên paidAmount, khoản nhập liệu và tham số quy tắc để sinh các dòng BASIC/phụ cấp/GROSS/khấu trừ/NET — dòng BASIC trên phiếu vẫn là một quy tắc trong cấu trúc đọc paidAmount, không phải phép tính tiền đứng riêng trước cấu trúc. Xem các tab chi tiết để rà soát: tab Ngày công (thiếu ngày công = quay lại xác nhận ca), tab Tính lương (thiếu dòng khoản = quay lại kiểm tra gắn quy tắc), tab Nhập liệu (khoản nhập tay). Chi tiết phiếu chỉ đọc (không sửa tay từng dòng tiền): phiếu còn Nháp thì sửa dữ liệu nguồn rồi bấm Tính lại để hệ thống sinh lại ngày công/dòng lương/bút toán nháp; phiếu đã Xác nhận/Đã trả muốn sửa phải Đưa về nháp trước (đối soát với chứng từ thanh toán lương bị gỡ, chứng từ thanh toán giữ nguyên, xem Luồng H), rồi mới Tính lại và Xác nhận lại.' },
      { title: 'Trả lương hàng loạt', detail: 'Tích chọn các phiếu đủ điều kiện ở danh sách → Trả lương (n) → chọn sổ ngân hàng/tiền mặt chuyển tiền, ngày thanh toán và tham chiếu. Với mỗi dòng phải trả lương còn nợ của từng phiếu, hệ thống sinh một chứng từ thanh toán kèm bút toán đối ứng trên Sổ nhật ký lương của cấu trúc và tự đối soát dòng phải trả đó; phiếu chuyển sang Đã trả.' },
      { title: 'Ba cách đưa tiền vào phiếu, chọn theo tình huống tiền thật', detail: '(a) Trả trọn hàng loạt (bước 5): nhiều phiếu cùng lúc, mỗi phiếu/dòng phải trả sinh chứng từ riêng, hợp khi ngày trả lương chính thức và trả đủ một lần cho cả đợt. (b) Trả từng phần bằng nút Thanh toán ở chi tiết phiếu: hợp khi tạm ứng lương trước kỳ trả, trả một đợt rồi trả sót đợt sau, hoặc trả riêng một nhân viên ngoài đợt chung. Mỗi lần trả là một chứng từ thanh toán lương gắn đúng phiếu đó; hệ thống cộng dồn các lần đã đối soát thật để hiện Đã thanh toán/còn lại ở header phiếu và cột Thanh toán ở danh sách, ví dụ phiếu 43.868.181 trả trước 34.722.499 thì hiện còn lại 9.145.682 và vẫn Đã duyệt, trả nốt đợt hai mới Đã trả. (c) Gắn lại tiền cũ bằng khối “Dư có chưa phân bổ” cuối tab Chứng từ liên quan: hợp khi trong hệ thống đang nằm sẵn khoản tiền đã ghi sổ còn dư của chính nhân viên (kỳ trước trả thừa, payment cũ bị gỡ đối soát sau khi sửa phiếu, Luồng H, hoặc chứng từ đã ghi sổ tay chưa đối soát), bấm Thêm từng hàng áp đúng min(dư tiền, còn phải trả theo từng tài khoản 334*), thừa ở lại cho phiếu sau cùng nhân viên. Nói theo chiều ngược lại cho rõ: một chứng từ thanh toán trả nhiều phiếu lương KHÔNG có đường tạo chính thức ở mục Chứng từ thanh toán (form thanh toán lương chỉ chọn một phiếu; đường gộp nhiều hoá đơn từ chối bút toán lương; trả hàng loạt cũng sinh một chứng từ riêng cho mỗi dòng phải trả 334*). Nhưng một chứng từ đã ghi sổ còn dư — trả thừa một phiếu, tạm ứng chưa gán phiếu nào, hoặc payment cũ bị gỡ đối soát — vẫn áp lần lượt sang các phiếu sau của cùng nhân viên tại đúng khối này trên từng phiếu: mỗi lần Thêm áp min(dư thanh toán, còn phải trả theo từng tài khoản 334*), phần thừa ở lại dòng Nợ 334* của chứng từ để đi tiếp phiếu sau, không chảy sang nhân viên khác. Vì sao mỗi chứng từ chỉ gắn một phiếu dù trả được nhiều phiếu cùng lúc: lương là tiền trả cho từng nhân viên vào tài khoản riêng theo từng kỳ, gộp nhiều người/kỳ vào một chứng từ sẽ trộn nghĩa vụ và mất truy vết “ai đã nhận bao nhiêu của kỳ nào”, trả hàng loạt đã lo phần nhiều phiếu cùng lúc bằng thao tác chọn nhiều, nhưng chứng từ tiền vẫn tách riêng từng phiếu/dòng phải trả. Ngược chiều, một phiếu trả bằng nhiều chứng từ là luồng chuẩn ở cả hệ thống tham chiếu đã đối chiếu trực tiếp (hai khoản trả một phần cộng dồn đóng trọn một bút toán lương, trả thừa bị chặn), đừng nhầm “mỗi chứng từ một phiếu” với “mỗi phiếu chỉ một chứng từ”.' },
      { title: 'Kiểm chứng kế toán', detail: 'Xem các chứng từ thanh toán vừa sinh ở Chứng từ thanh toán, từ đó bấm mở bút toán thanh toán sang trang Bút toán để kiểm tra dòng hạch toán; đối chiếu tổng chi lương qua Sổ cái. Cuối cùng, bút toán lương (SLR) sinh khi tính/xác nhận phiếu và các bút toán thanh toán đã ghi sổ cùng nằm trên Sổ sách cuối kỳ như hoá đơn (Sổ cái chung, Bảng cân đối thử, Bảng cân đối kế toán, Kết quả kinh doanh B02) — chi phí lương và phải trả 334* còn mở đều đọc được ở đó khi chốt kỳ. Lưu ý các ô dạng “#số” trên chi tiết phiếu lương chỉ để đối chiếu, không bấm mở trực tiếp được. Muốn biết một kỳ đã trả cho nhân viên đủ hay chưa, đọc dòng “Trạng thái thanh toán:” ở header phiếu và cột Thanh toán ở danh sách (đều suy từ đối soát thật còn sống), không cần cộng tay các chứng từ.' }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng C từ trên xuống theo số trong vòng tròn: hồ sơ nhân viên đứng đầu làm gốc gắn kết, rồi rẽ thành hai cột cạnh nhau là hai nguồn giờ thực tế của kỳ — chấm công đã đóng ca và đơn nghỉ đã duyệt — chạy song song chứ không nối tiếp nhau. Hai cột hội tụ vào nút khung thời gian (lịch làm việc · loại thời gian · quy tắc thời gian cùng tác động lên cả hai nguồn), sau đó đi tiếp một cột thẳng: ngày công và tiền ngày công (paidAmount) → bộ máy tính lương → phiếu lương → trả lương → sổ sách cuối kỳ. Viên nhỏ ↳ gắn với nút đứng ngay phía trên nó, như ca đang mở chưa có giờ để tính, đơn chờ duyệt chưa có dòng nghỉ, time rule không áp cho đơn nghỉ do người dùng tạo, hay một phiếu trả dần bằng nhiều chứng từ:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Hồ sơ nhân viên',
              caption: 'bốn tab: Công việc · Lương & Hợp đồng (mức lương giờ/tháng, cấu trúc) · Chấm công & Nghỉ phép (lịch làm việc)',
              branch: 'Phiên bản lương của kỳ quyết định lấy ca thật hay giờ chuẩn lịch (cờ trên hồ sơ chỉ là mặc định dự phòng); quy tắc thời gian là cấu hình hệ thống theo thứ/ngày lễ, chưa có trang riêng'
            }
          ]
        ]
      },
      {
        label: 'Hai nguồn giờ thực tế của kỳ — ghi nhận trước, phân loại sau',
        trackLabels: ['Nguồn làm việc', 'Nguồn vắng mặt'],
        tracks: [
          [
            {
              title: 'Chấm công đã đóng ca trong kỳ',
              caption: 'giờ vào/ra thực tế của kỳ · nghỉ giữa ca — chuẩn vận hành: xác nhận theo ngày trước khi lập phiếu',
              branch: 'Lịch không sinh ra ca: lịch chỉ cho giờ chuẩn đã điều chỉnh của ngày để đối chiếu phần thiếu/vượt; ca đang mở chưa giờ ra thì chưa có giờ để tính'
            }
          ],
          [
            {
              title: 'Đơn nghỉ đã duyệt',
              caption: 'đơn nghỉ đã duyệt tới cuối trong kỳ theo loại nghỉ đã chọn',
              branch: 'Duyệt xong sinh dòng nghỉ lịch cá nhân để trừ giờ chuẩn ngày và tổng hợp ngày công đọc ưu tiên; thời lượng tính theo lịch; đơn chờ duyệt chưa có dòng nghỉ, đơn bị huỷ/đưa về chờ duyệt trước khi lập phiếu thì không vào phiếu'
            }
          ]
        ]
      },
      {
        label: 'Áp khung thời gian lên hai nguồn giờ — cả ba cùng tác động',
        tracks: [
          [
            {
              title: 'Lịch làm việc · Loại thời gian · Quy tắc thời gian',
              caption: 'lịch: giờ chuẩn ngày/kỳ để đối chiếu và quy đổi đơn giá giờ · loại: loại công của ca/dòng nghỉ, tỷ lệ trả, amount_rate · time rule: tách giờ vượt chuẩn thành tăng ca',
              branch: 'Time rule khớp đầu tiên theo thứ/ngày lễ, trừ tolerance; chạy khi xác nhận ca (chỉ ca đã xác nhận đã đóng — vật chất hoá khoảng working_time), khi đọc chấm công (dry-run) và khi tổng hợp ca chưa phân loại (ưu tiên đoạn đã vật chất hoá trước); không khớp rule nào thì tách theo giờ chuẩn cũ; không áp cho đơn nghỉ do người dùng tạo'
            }
          ]
        ]
      },
      {
        label: 'Tổng hợp ngày công của kỳ và tính tiền ngày công',
        tracks: [
          [
            {
              title: 'Ngày công của kỳ + tiền ngày công (paidAmount)',
              caption: 'gom theo từng loại thời gian: số giờ · số ngày · thành tiền — tổng thành tiền là paidAmount, ghi vào basic_wage trên phiếu và là gốc của hạng mục BASIC',
              branch: 'Thành tiền = giờ × đơn giá giờ (lương tháng hồ sơ ÷ tổng giờ chuẩn thô của kỳ, hoặc lương giờ) × amount_rate × hệ số premium; gồm ngày lễ toàn công ty khi ngày đó không có ca/đơn nghỉ cụ thể hơn; nhân viên theo lịch lấy giờ chuẩn lịch thay ca thật'
            }
          ]
        ]
      },
      {
        label: 'Pha 2 — Đưa tiền ngày công vào bộ máy tính lương',
        tracks: [
          [
            {
              title: 'Bộ máy tính lương',
              caption: 'cấu trúc lương gắn trên hồ sơ chạy quy tắc theo sequence trên paidAmount, khoản nhập liệu và tham số quy tắc · sổ nhật ký lương',
              branch: 'paidAmount chỉ thành dòng BASIC khi cấu trúc có quy tắc BASIC đọc nó và điều kiện đạt — thiếu/không đạt thì không có dòng BASIC dù basic_wage vẫn ghi tổng ngày công'
            },
            {
              title: 'Phiếu lương',
              caption: 'BASIC · phụ cấp · GROSS · khấu trừ · NET — Ngày công · Tính lương · Nhập liệu',
              branch: 'Chi tiết chỉ đọc: sửa ở nguồn; phiếu Nháp bấm Tính lại, phiếu đã Xác nhận muốn sửa phải Đưa về nháp trước'
            }
          ]
        ]
      },
      {
        label: 'Phiếu đã xác nhận còn phải trả',
        tracks: [
          [
            {
              title: 'Trả lương & Đã trả',
              caption: 'hàng loạt · từng phần nhiều lần · gắn tiền dư cũ — đối soát vào dòng phải trả 334*, đóng trọn mới chuyển Đã trả',
              branch: 'Một phiếu trả dần bằng nhiều chứng từ như BILL; form chính thức chỉ gắn một phiếu/chứng từ, nhưng số dư của một chứng từ vẫn áp tiếp sang phiếu sau của cùng nhân viên tại khối “Dư có chưa phân bổ” trên từng phiếu'
            }
          ]
        ]
      },
      { tracks: [[{ title: 'Sổ sách cuối kỳ', caption: 'Bảng cân đối · Cân đối thử · Sổ cái · Kết quả kinh doanh (B02)', branch: 'Bút toán lương SLR và bút toán thanh toán đã ghi sổ nằm trên sổ cái như hoá đơn' }]] }
    ],
    diagramNote: 'Đọc theo đúng nhân quả: chấm công (giờ vào/ra thật) và đơn nghỉ đã duyệt là hai nguồn giờ thực tế — lịch làm việc, loại thời gian và quy tắc thời gian không sinh ra chúng, mà là khung áp lên cả hai khi tổng hợp ngày công của kỳ (lịch cho giờ chuẩn ngày/kỳ, loại thời gian cho loại công/tỷ lệ trả/amount_rate, time rule tách riêng phần vượt giờ chuẩn của ca thành tăng ca — khớp đầu tiên theo thứ/ngày lễ sau tolerance, chạy lúc xác nhận ca, đọc chấm công và tổng hợp ca chưa phân loại, không áp cho đơn nghỉ của người dùng). Ngay trong pha ngày công, hệ thống tính tiền từng dòng ngày công từ đơn giá giờ suy từ mức lương trên hồ sơ; tổng tiền ngày công (paidAmount, ghi vào basic_wage trên phiếu) là gốc của hạng mục BASIC. Với nhân viên không tính theo chấm công, ngày công thường thay bằng giờ chuẩn lịch của từng ngày làm việc (loại trừ ngày nghỉ đã duyệt/ngày lễ toàn công ty — hai nhóm này sinh dòng riêng). Lưu ý kỹ thuật: tầng tổng hợp ngày công đọc giờ của các ca đã đóng trong kỳ (ca đang mở = 0 giờ); riêng bước vật chất hoá tăng ca của time rule chỉ chạy trên ca đã xác nhận đã đóng — vì vậy chuẩn vận hành vẫn là xác nhận ca theo ngày trước khi lập phiếu. Pha sau mới đưa paidAmount đó vào cấu trúc/quy tắc gắn trên hồ sơ chạy theo sequence — dòng BASIC trên phiếu là quy tắc trong cấu trúc đọc paidAmount chứ không phải phép tính riêng đứng trước cấu trúc. Thanh toán phiếu lương đi đúng cơ chế đối soát vào dòng 334* như thanh toán BILL: một phiếu trả dần bằng nhiều chứng từ; còn một chứng từ trả nhiều phiếu không có đường tạo gộp chính thức ở form thanh toán mà chỉ áp lần lượt qua khối “Dư có chưa phân bổ” trên từng phiếu của cùng nhân viên. Bút toán lương và bút toán thanh toán đã ghi sổ cuối cùng nằm trên Sổ sách cuối kỳ như hoá đơn. Thiếu nguồn, khung hay quy tắc nào thì phiếu thiếu hoặc sai đúng phần đó; chuẩn bị nguồn theo Luồng F.'
  },
  {
    anchor: 'luong-chuan-bi-du-lieu-nhan-su',
    title: 'Luồng F, Chuẩn bị dữ liệu nền Nhân sự & tính lương (trước khi tính lương lần đầu)',
    icon: 'tabler-settings',
    summary: 'Thứ tự dựng các dữ liệu nền để từ kỳ đầu tiên, chấm công có giờ chuẩn, đơn nghỉ có số dư và phiếu lương có đủ dòng tiền. Hồ sơ nhân viên là trung tâm gắn kết: cơ cấu tổ chức (phòng ban/vị trí/loại) và khung thời gian (lịch làm việc/loại thời gian) dựng trước để chọn khi tạo hồ sơ; quỹ nghỉ ban đầu là phân bổ đã duyệt lập cho từng nhân viên; bộ máy tính lương dựng xong thì gắn cấu trúc vào hồ sơ — hồ sơ đủ bốn đầu mối này mới chạy thử kỳ đầu được.',
    steps: [
      { title: 'Cơ cấu tổ chức', detail: 'Dựng cây Phòng ban từ phòng gốc xuống phòng nhỏ (mỗi phòng gắn quản lý là nhân viên sẽ có hồ sơ ở mục Hồ sơ từng nhân viên), tạo các Loại nhân viên và Vị trí công việc (gắn phòng ban cùng công ty).' },
      { title: 'Khung thời gian', detail: 'Tạo Lịch làm việc cho từng khung giờ (mỗi dòng có thể gắn một Loại thời gian) và khai báo các Loại thời gian: làm việc thường/tăng ca cho chấm công, các loại nghỉ, với loại nghỉ thì bật “Chọn được khi tạo đơn nghỉ” và khai kiểu duyệt/yêu cầu phân bổ ở tab Ngày nghỉ. Quy tắc thời gian (hr.time.rule — tách giờ vượt chuẩn của ca thành tăng ca theo thứ/ngày lễ) là cấu hình hệ thống ở dữ liệu nền, hiện chưa có trang riêng trên giao diện.' },
      { title: 'Hồ sơ từng nhân viên', detail: 'Tạo hồ sơ cho từng người và gắn đủ bốn đầu mối: phòng ban/vị trí/loại ở tab Công việc, lịch làm việc ở tab Chấm công & Nghỉ phép, mức lương, cấu trúc lương và cờ “Tính lương theo chấm công” ở tab Lương & Hợp đồng (cấu trúc dựng ở mục Bộ máy tính lương, gắn sau khi dựng xong cũng được; cờ này quyết định kỳ lương lấy ca thật hay giờ chuẩn lịch).' },
      { title: 'Hạn mức nghỉ ban đầu', detail: 'Với mỗi loại nghỉ yêu cầu phân bổ, tạo Phân bổ ngày nghỉ cho nhân viên và duyệt tới Đã duyệt, đây là quỹ để các đơn nghỉ đầu tiên duyệt được. Loại không yêu cầu phân bổ bỏ qua mục này.' },
      { title: 'Bộ máy tính lương', detail: 'Dựng theo thứ tự phụ thuộc: Nhóm quy tắc lương → Cấu trúc lương (chọn loại cấu trúc, sổ nhật ký lương, giới hạn loại nhân viên nếu cần) → Quy tắc lương gắn vào cấu trúc ở tab Quy tắc lương của chính cấu trúc đó. Tài khoản/đối tác/tag cho dòng hạch toán lấy từ Hệ thống tài khoản và dữ liệu nền đối tác.' },
      { title: 'Gắn cấu trúc vào hồ sơ rồi chạy thử một kỳ', detail: 'Quay lại hồ sơ nhân viên gắn cấu trúc vừa dựng ở tab Lương & Hợp đồng. Chạy thử: một tháng chấm công đã xác nhận → lập một phiếu lương → đối chiếu đủ các tab Ngày công/Tính lương/Nhập liệu rồi mới mở cho toàn bộ nhân viên. Thiếu dòng nào thì quay lại đúng trang nguồn ở các mục trên (thiếu ngày công → Chấm công, thiếu khoản tiền → Quy tắc lương/Cấu trúc lương, thiếu dòng nghỉ → Ngày nghỉ (danh sách + chi tiết)).' }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng F từ trên xuống theo số trong vòng tròn: hàng đầu gồm bốn cột chạy song song — Cơ cấu tổ chức ∥ Khung thời gian ∥ Quỹ nghỉ ban đầu ∥ Bộ máy tính lương — là bốn đầu mối dựng độc lập, không nối tiếp nhau. Đường nối hội tụ cả bốn cột về một nút chung duy nhất là Hồ sơ nhân viên (trung tâm gắn kết), rồi mới đi tiếp xuống nút chạy thử một kỳ. Viên nhỏ ↳ dưới từng cột chính là cách đầu mối đó gắn vào hồ sơ (ô/tab nào trên hồ sơ); riêng cột quỹ nghỉ ban đầu có ngoại lệ ngay trong viên ↳ của nó: loại nghỉ không yêu cầu phân bổ thì bỏ qua cột này:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Cơ cấu tổ chức',
              caption: 'cây Phòng ban · Loại nhân viên · Vị trí công việc (gắn phòng ban cùng công ty)',
              branch: 'Gắn vào hồ sơ: phòng ban · vị trí · loại nhân viên ở tab Công việc'
            }
          ],
          [
            {
              title: 'Khung thời gian',
              caption: 'Lịch làm việc theo khung giờ · Loại thời gian làm việc/tăng ca và loại nghỉ',
              branch: 'Gắn vào hồ sơ: lịch làm việc ở tab Chấm công & Nghỉ phép · Quy tắc thời gian (hr.time.rule) là cấu hình hệ thống, chưa có trang riêng'
            }
          ],
          [
            {
              title: 'Quỹ nghỉ ban đầu',
              caption: 'Phân bổ ngày nghỉ cho từng nhân viên, duyệt tới Đã duyệt',
              branch: 'Chỉ phân bổ Đã duyệt mới vào số dư để duyệt đơn · Loại không yêu cầu phân bổ thì bỏ qua'
            }
          ],
          [
            {
              title: 'Bộ máy tính lương',
              caption: 'Nhóm quy tắc lương → Cấu trúc lương (loại cấu trúc, sổ nhật ký lương) → Quy tắc lương gắn vào cấu trúc',
              branch: 'Dựng xong gắn vào hồ sơ: cấu trúc lương ở tab Lương & Hợp đồng · Tài khoản/đối tác/tag lấy từ Hệ thống tài khoản'
            }
          ]
        ]
      },
      {
        label: 'Bốn đầu mối trên đều gắn vào hồ sơ nhân viên',
        wide: true,
        tracks: [
          [
            {
              title: 'Hồ sơ nhân viên',
              caption: 'bốn tab: Công việc (phòng ban/vị trí/loại) · Lương & Hợp đồng (mức lương, cấu trúc gắn trên hồ sơ, cờ “Tính lương theo chấm công”) · Chấm công & Nghỉ phép (lịch làm việc)',
              branch: 'Hồ sơ là trung tâm gắn kết: đủ bốn đầu mối mới có giờ chuẩn, số dư nghỉ và dòng tiền cho kỳ đầu'
            }
          ]
        ]
      },
      {
        label: 'Hồ sơ đủ đầu mối — chạy thử một kỳ trước khi mở cho toàn bộ nhân viên',
        wide: true,
        tracks: [
          [
            {
              title: 'Chạy thử một kỳ',
              caption: 'một tháng chấm công đã xác nhận → lập một phiếu lương → đối chiếu các tab Ngày công · Tính lương · Nhập liệu',
              branch: 'Thiếu dòng nào quay lại đúng trang nguồn của dòng đó (ngày công → Chấm công, khoản tiền → Quy tắc lương/Cấu trúc lương, dòng nghỉ → Ngày nghỉ)'
            }
          ]
        ]
      }
    ],
    diagramNote: 'Đọc sơ đồ theo quan hệ gắn kết: Hồ sơ nhân viên là trung tâm — bốn đầu mối đều gắn vào hồ sơ. Cơ cấu tổ chức gắn ở tab Công việc (phòng ban/vị trí/loại nhân viên), khung thời gian gắn ở tab Chấm công & Nghỉ phép (lịch làm việc; loại thời gian cho loại công/tỷ lệ trả của ngày công và nghỉ, quy tắc thời gian là cấu hình hệ thống chưa có trang riêng), quỹ nghỉ ban đầu là phân bổ đã duyệt lập cho từng nhân viên theo loại nghỉ yêu cầu phân bổ (loại không yêu cầu thì bỏ qua; chỉ phân bổ Đã duyệt mới vào số dư để duyệt đơn), bộ máy tính lương dựng theo thứ tự Nhóm quy tắc → Cấu trúc → Quy tắc gắn vào cấu trúc rồi gắn cấu trúc vào hồ sơ ở tab Lương & Hợp đồng cùng mức lương và cờ “Tính lương theo chấm công”. Hồ sơ đủ bốn đầu mối mới chạy thử được một kỳ (chấm công đã xác nhận → phiếu lương → đối chiếu Ngày công/Tính lương/Nhập liệu): thiếu dòng nào quay lại đúng trang nguồn của dòng đó rồi mới mở cho toàn bộ nhân viên. Nguồn giờ thực tế của kỳ (chấm công, đơn nghỉ đã duyệt) xem Luồng C.'
  },
  {
    anchor: 'luong-nghi-phep-phieu-luong',
    title: 'Luồng G, Phân bổ hạn mức → Đơn nghỉ được duyệt → Chấm công & Phiếu lương',
    icon: 'tabler-calendar-off',
    summary: 'Một đơn nghỉ chỉ “có thật” trong hệ thống khi đi hết chuỗi: có quỹ phân bổ đã duyệt → đơn được duyệt tới cuối → ngày đó thành ngày nghỉ trên chấm công → phiếu lương sinh dòng nghỉ đúng tỷ lệ trả của loại. Đứt một mắt xích là các trang sau không thấy dữ liệu.',
    steps: [
      { title: 'Cấp quỹ ở Phân bổ ngày nghỉ', detail: 'Tạo phân bổ cho nhân viên/loại nghỉ yêu cầu phân bổ (hoặc bỏ qua nếu loại không yêu cầu quỹ) và duyệt tới Đã duyệt. Số dư trên form đơn nghỉ từ lúc này mới có số để tiêu dùng.' },
      { title: 'Tạo đơn nghỉ', detail: 'Nhân viên tạo đơn ở lưới Tổng quan tại ngày bắt đầu hoặc ở Ngày nghỉ danh sách: chọn loại (phải là loại bật “Chọn được khi tạo đơn nghỉ”), khoảng ngày và thời lượng theo đơn vị của loại, Số dư còn lại trên form cho biết quỹ hiện tại.' },
      { title: 'Duyệt tới Đã duyệt', detail: 'Quản lý duyệt trên thẻ đơn hoặc icon ✔ trên dòng. Loại hai bậc phải duyệt hai lần (Chờ duyệt → Duyệt bước 1 → Đã duyệt). Hệ thống chặn duyệt khi số dư không đủ cho thời lượng, quay lại bước 1 bổ sung quỹ thay vì hạ thời lượng đơn tuỳ tiện.' },
      { title: 'Đồng bộ xuống Chấm công', detail: 'Ngày nghỉ đã duyệt phủ ngày làm việc thì lưới chấm công tháng đó ghi ngày nghỉ cho nhân viên (thay giờ làm kỳ vọng), tổng tháng và giờ chuẩn của kỳ tính theo đó.' },
      { title: 'Vào phiếu lương', detail: 'Khi lập phiếu của kỳ chứa ngày nghỉ, tab Ngày công sinh dòng nghỉ thuộc loại thời gian của đơn: có trả lương hay không theo Tỷ lệ trả lương của loại, tiền cụ thể theo các quy tắc của cấu trúc. Đơn huỷ/đưa về chờ duyệt TRƯỚC khi lập phiếu thì dòng nghỉ không vào phiếu kỳ đó. Nếu đơn nghỉ thay đổi SAU khi phiếu đã lập: phiếu Nháp thì sửa nguồn rồi Tính lại; phiếu Đã duyệt/Đã trả phải Đưa về nháp trước, bước này gỡ đối soát với chứng từ thanh toán lương (chứng từ giữ nguyên) rồi Tính lại → Xác nhận → gắn lại tiền bằng Đối soát lại hoặc Thanh toán mới (Luồng H). Sửa chấm công/đơn nghỉ không bao giờ tự sửa một phiếu đã lập sẵn.' }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng G từ trên xuống theo số trong vòng tròn: đây là một chuỗi thẳng duy nhất, không có cột song song — phân bổ đã duyệt → đơn nghỉ đang Chờ duyệt → duyệt tới Đã duyệt → ngày nghỉ trên chấm công → dòng nghỉ trên phiếu lương — mỗi nút là điều kiện của nút ngay dưới nó. Viên nhỏ ↳ dưới từng nút chỉ đúng điểm có thể đứt chuỗi ở chính nút đó: loại nghỉ không yêu cầu phân bổ thì bỏ qua nút quỹ đầu tiên, thiếu số dư thì bị chặn ở nút duyệt, đơn huỷ/đưa về chờ duyệt trước khi lập phiếu thì không sinh dòng nghỉ:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Phân bổ đã duyệt',
              caption: 'quỹ hạn mức theo nhân viên/loại nghỉ yêu cầu phân bổ',
              branch: 'Loại không yêu cầu phân bổ: bỏ qua nút này, số dư không áp khi duyệt đơn'
            }
          ]
        ]
      },
      {
        label: 'Số dư trên form đơn nghỉ từ quỹ đã duyệt mới có số để tiêu dùng',
        tracks: [
          [
            {
              title: 'Đơn nghỉ (confirm)',
              caption: 'Chờ duyệt, chưa có hiệu lực, chưa trừ vào số dư đã dùng',
              branch: 'Chỉ chọn loại bật “Chọn được khi tạo đơn nghỉ” · khoảng ngày và thời lượng theo đơn vị của loại'
            }
          ]
        ]
      },
      {
        label: 'Duyệt tới Đã duyệt mới có hiệu lực',
        tracks: [
          [
            {
              title: 'Duyệt → Đã duyệt (validate)',
              caption: 'hai bậc: confirm → validate1 → validate · một bậc: duyệt thẳng',
              branch: 'Thiếu số dư → bị chặn duyệt: quay lại bổ sung phân bổ ở nút đầu, đừng hạ thời lượng tuỳ tiện'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Ngày nghỉ trên chấm công',
              caption: 'đã duyệt phủ ngày làm việc → ghi ngày nghỉ thay giờ làm kỳ vọng, giờ chuẩn kỳ tính theo đó'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Dòng nghỉ trên phiếu lương',
              caption: 'khi lập phiếu của kỳ chứa ngày nghỉ · có/không trả lương theo Tỷ lệ trả lương của loại và quy tắc cấu trúc',
              branch: 'Huỷ/đưa về chờ duyệt TRƯỚC khi lập phiếu → không có dòng nghỉ · đổi sau khi phiếu đã lập: sửa nguồn không tự sửa phiếu, phiếu Nháp Tính lại, phiếu Đã duyệt/Đã trả phải Đưa về nháp trước (Luồng H)'
            }
          ]
        ]
      }
    ],
    diagramNote: 'Đọc theo chuỗi điều kiện, đứt một mắt xích là các trang sau không thấy dữ liệu: quỹ phân bổ đã duyệt (nếu loại yêu cầu; loại không yêu cầu phân bổ thì bỏ qua) cho số dư để tiêu dùng → đơn nghỉ phải duyệt tới Đã duyệt mới “có thật” (chờ duyệt chưa vào chấm công/phiếu, chỉ đơn đã duyệt mới trừ số dư quỹ) → ngày đã duyệt phủ ngày làm việc thành ngày nghỉ trên chấm công → khi lập phiếu của kỳ chứa ngày nghỉ, tab Ngày công mới sinh dòng nghỉ theo Tỷ lệ trả lương của loại. Duyệt bị chặn khi thiếu số dư thì bổ sung quỹ thay vì hạ thời lượng tuỳ tiện; sửa đơn nghỉ sau khi phiếu đã lập không bao giờ tự sửa phiếu (xem Luồng H).'
  },
  {
    anchor: 'luong-cuoi-ky',
    title: 'Luồng D, Khoá sổ & lập báo cáo cuối kỳ',
    icon: 'tabler-lock',
    summary: 'Trình tự kiểm tra và lập báo cáo kế toán cuối kỳ, từ rà soát chứng từ nháp tồn đọng tới in bộ báo cáo chuẩn.',
    steps: [
      { title: 'Dọn chứng từ nháp', detail: 'Rà soát danh sách Bút toán ở trạng thái nháp: ghi sổ các chứng từ hợp lệ, huỷ các chứng từ sai. Hoá đơn nháp cũng cần xử lý dứt điểm.' },
      { title: 'Đối soát công nợ tồn đọng', detail: 'Mở Đối soát, xử lý các cặp dòng còn mở đủ điều kiện; kiểm tra các hoá đơn còn nợ bất thường (còn phải thu/trả).' },
      { title: 'Kiểm tra cân bằng sổ và chốt định giá kho', detail: 'Mở Bảng cân đối thử theo kỳ: chip cân bằng phải xanh (tổng Nợ = tổng Có). Số âm đỏ đậm cần được giải thích trước khi khoá. Đồng thời đối chiếu tài khoản định giá tồn kho (thường là 152): nhóm hàng periodic giữa kỳ chưa vào 152 nên chênh này chỉ hết sau chốt kỳ, quản trị chạy chốt định giá (closing) theo Luồng I rồi kiểm tra lại 152 ở Bảng cân đối thử/Bảng cân đối kế toán trước khi kết luận số liệu cuối kỳ.' },
      { title: 'Lập sổ cái & báo cáo chính', detail: 'Xem Sổ cái chung theo tài khoản cần rà soát; lập Bảng cân đối kế toán tại ngày khoá sổ và Kết quả kinh doanh B02.' },
      { title: 'In & lưu hồ sơ', detail: 'Chuyển từng báo cáo sang dạng Print (tờ A4 đã căn), hoặc bấm “In báo cáo”, hệ thống tự chuyển dạng Print rồi mở hộp in của trình duyệt, để in ra nộp/lưu hồ sơ theo quy định.' }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng D từ trên xuống theo số trong vòng tròn: đây là một trình tự kiểm tra thẳng một cột — dọn chứng từ nháp → đối soát công nợ tồn đọng → kiểm tra cân bằng sổ → lập sổ cái và báo cáo chính → in và lưu hồ sơ. Riêng giai đoạn cân bằng gồm hai nút xếp dọc trong cùng một cột (bảng cân đối thử xanh, rồi đối chiếu 152 và chạy chốt định giá Luồng I nếu còn lệch): hai nút này nối tiếp nhau để kiểm tra lại trước khi kết luận, không phải hai việc chạy song song. Viên nhỏ ↳ là việc phải xử lý ngay tại nút đó, như số âm đỏ đậm cần giải thích trước khi khoá hay tài khoản 152 chỉ khớp tồn thật sau chốt kỳ:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Dọn chứng từ nháp',
              caption: 'danh sách Bút toán và hoá đơn còn nháp: ghi sổ chứng từ hợp lệ, huỷ chứng từ sai',
              branch: 'Xử lý dứt điểm trước mọi kiểm tra sau: báo cáo chỉ đọc chứng từ đã ghi sổ'
            }
          ]
        ]
      },
      {
        label: 'Nháp đã sạch mới đối soát được công nợ thật còn mở',
        tracks: [
          [
            {
              title: 'Đối soát công nợ tồn đọng',
              caption: 'xử lý các cặp dòng còn mở đủ điều kiện ở màn Đối soát',
              branch: 'Kiểm tra hoá đơn còn nợ bất thường (còn phải thu/trả không đúng kỳ vọng)'
            }
          ]
        ]
      },
      {
        label: 'Kiểm tra cân bằng sổ, đồng thời chốt định giá kho nếu 152 còn lệch tồn thật',
        tracks: [
          [
            {
              title: 'Bảng cân đối thử theo kỳ',
              caption: 'chip cân bằng phải xanh khi tổng Nợ = tổng Có',
              branch: 'Số âm đỏ đậm cần được giải thích trước khi khoá sổ'
            },
            {
              title: 'Đối chiếu 152 & chốt định giá (closing)',
              caption: 'hàng periodic giữa kỳ chưa vào 152 nên chênh chỉ hết sau chốt kỳ (Luồng I)',
              branch: 'Quản trị chạy closing rồi kiểm tra lại 152 ở Cân đối thử/Bảng cân đối kế toán trước khi kết luận số liệu cuối kỳ'
            }
          ]
        ]
      },
      {
        label: 'Cân bằng và 152 đã khớp tồn thật mới lập báo cáo chính',
        tracks: [
          [
            {
              title: 'Sổ cái & báo cáo chính',
              caption: 'Sổ cái chung theo tài khoản cần rà soát · Bảng cân đối kế toán tại ngày khoá sổ · Kết quả kinh doanh B02'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'In & lưu hồ sơ',
              caption: 'từng báo cáo chuyển dạng Print (A4 đã căn) hoặc bấm “In báo cáo” → hộp in trình duyệt',
              branch: 'In ra nộp/lưu hồ sơ theo quy định'
            }
          ]
        ]
      }
    ],
    diagramNote: 'Đọc theo trình tự kiểm tra cuối kỳ: báo cáo chỉ đọc chứng từ đã ghi sổ nên nháp tồn đọng (nút đầu) và công nợ chưa đối soát là nguyên nhân số liệu chưa “khớp” dù đã rà nhiều lần; chỉ khi dọn nháp, đối soát xong, chip cân bằng thử xanh và 152 đã chốt về đúng tồn thật (Luồng I) mới lập Sổ cái/Bảng cân đối/Kết quả kinh doanh B02 và in Print A4 lưu hồ sơ.'
  },
  {
    anchor: 'luong-tra-hang-hoan-tien',
    title: 'Luồng E, Trả hàng & hoàn tiền (giao/nhập nhầm, khách trả lại)',
    icon: 'tabler-arrow-back-up',
    summary: 'Khi hàng đã nhập/giao xuất hiện sai sót: hàng quay ngược bằng phiếu trả, còn hoá đơn thì xử lý bằng chứng từ hoàn trả (refund), hai việc này tách bạch, làm xong việc này không tự xong việc kia.',
    steps: [
      { title: 'Tạo phiếu trả từ phiếu gốc đã hoàn thành', detail: 'Tại Phiếu nhập kho hoặc Giao hàng: mở phiếu đã Hoàn thành → Trả hàng → nhập số lượng trả từng dòng (không vượt số đã thực hiện) → Tạo phiếu trả hàng. Có thể xác nhận luôn phiếu trả nếu bật công tắc, không thì mở phiếu trả vừa sinh ở trang kho đối ngược (giao trả của phiếu nhập nằm ở Giao hàng và ngược lại) để xác nhận sau.' },
      { title: 'Kiểm tra tồn kho sau trả', detail: 'Xác nhận phiếu trả xong, tồn kho quay lại đúng số đã trả: hàng trả nhà cung cấp trừ khỏi kho đích, hàng khách trả về cộng lại vào kho nguồn. Kiểm tra nhanh ở tab Tồn kho của Sản phẩm.' },
      { title: 'Xử lý hoá đơn gốc bằng chứng từ hoàn trả', detail: 'Phiếu trả chỉ giải quyết hàng, chưa giải quyết hoá đơn (BILL/INV) đã lập. Chứng từ hoàn trả (out_refund với khách, in_refund với nhà cung cấp) hiện chưa có màn hình/nút riêng trên giao diện, cần liên hệ quản trị/kế toán trưởng xử lý theo quy trình hoàn trả của doanh nghiệp, tuyệt đối không tự sửa dòng hoá đơn gốc để thay thế.' },
      { title: 'Gỡ và gắn lại đối soát nếu hoá đơn từng được trả tiền', detail: 'Nếu hoá đơn gốc đã được thanh toán/đối soát một phần rồi mới phát sinh trả hàng, số còn nợ và trạng thái thanh toán sẽ thay đổi theo chứng từ hoàn trả. Theo dõi lại ở chi tiết hoá đơn (dải băng và cột Còn phải thu/Còn phải trả) và xử lý các dòng còn mở ở Đối soát khi cần.' },
      { title: 'Đừng nhầm hai cách đóng một hoá đơn', detail: 'Hoá đơn được đóng kín bằng chứng từ hoàn trả sẽ là “Đã đảo chiều”; hoá đơn được đóng kín bằng tiền (kể cả tiền hoàn lại qua chứng từ thanh toán) là “Đã thanh toán”. Hai nhãn này khác nhau về bản chất nên khi đối chiếu công nợ cần hỏi rõ khoản đã xử lý bằng phiếu trả hàng hay bằng tiền.' }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng E từ trên xuống theo số trong vòng tròn: gốc là phiếu nhập/giao đã Hoàn thành (và hoá đơn gốc có thể đã ghi sổ/đã trả một phần), từ đó rẽ thành hai cột tách bạch, làm xong cột này không tự xong cột kia — cột trái là trục vật lý ở kho (phiếu trả ngược → tồn kho quay lại đúng số đã trả), cột phải là trục chứng từ tiền (chứng từ hoàn out_refund/in_refund → còn nợ và trạng thái thanh toán của hoá đơn thay đổi). Hai cột chỉ hội tụ ở nút cuối cùng để phân biệt hai cách đóng hoá đơn: đóng bằng chứng từ hoàn là “Đã đảo chiều”, đóng bằng tiền là “Đã thanh toán”. Viên nhỏ ↳ nêu cách làm của chính cột đó, như phiếu trả xác nhận luôn hay để xác nhận sau, và việc chứng từ hoàn hiện chưa có nút trên giao diện phải liên hệ quản trị/kế toán trưởng:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Phiếu nhập/giao đã Hoàn thành',
              caption: 'hàng thật đã vào/ra kho · hoá đơn gốc (BILL/INV) có thể đã ghi sổ, đã thanh toán một phần hoặc đủ',
              branch: 'Chỉ phiếu đã Hoàn thành mới có nút Trả hàng — phiếu đã xong là quá khứ vật lý, sửa sai bằng phiếu trả mới chứ không sửa ngược'
            }
          ]
        ]
      },
      {
        label: 'Hai việc tách bạch chạy riêng — làm xong việc này không tự xong việc kia',
        trackLabels: ['Trục vật lý · Kho trả hàng', 'Trục chứng từ tiền · Hoá đơn hoàn'],
        tracks: [
          [
            {
              title: 'Phiếu trả ngược',
              caption: 'Trả hàng từ phiếu gốc: nhập số trả từng dòng, không vượt số đã thực hiện',
              branch: 'Xác nhận luôn nếu bật công tắc, không thì mở phiếu trả ở trang kho đối ngược để xác nhận sau'
            },
            {
              title: 'Tồn kho quay lại đúng số đã trả',
              caption: 'trả nhà cung cấp: trừ khỏi kho đích · khách trả về: cộng lại vào kho nguồn',
              branch: 'Kiểm tra nhanh ở tab Tồn kho của Sản phẩm'
            }
          ],
          [
            {
              title: 'Chứng từ hoàn trả hoá đơn',
              caption: 'out_refund với khách · in_refund với nhà cung cấp, xử lý phần hoá đơn đã lập',
              branch: 'Chưa có màn hình/nút riêng trên giao diện: liên hệ quản trị/kế toán trưởng theo quy trình hoàn trả, tuyệt đối không tự sửa dòng hoá đơn gốc để thay thế'
            },
            {
              title: 'Còn nợ & trạng thái thanh toán đổi theo chứng từ hoàn',
              caption: 'hoá đơn gốc từng được trả/đối soát một phần thì còn nợ thay đổi tương ứng',
              branch: 'Theo dõi ở chi tiết hoá đơn (dải băng, Còn phải thu/Còn phải trả) và Đối soát các dòng còn mở'
            }
          ]
        ]
      },
      {
        label: 'Cả hai trục đều xong mới khép ca trả hàng',
        tracks: [
          [
            {
              title: 'Phân biệt hai cách đóng hoá đơn',
              caption: 'Đóng kín bằng chứng từ hoàn trả: “Đã đảo chiều” · Đóng kín bằng tiền (kể cả tiền hoàn qua chứng từ thanh toán): “Đã thanh toán”',
              branch: 'Khi đối chiếu công nợ phải hỏi rõ khoản đã xử lý bằng phiếu trả hàng hay bằng tiền — hai nhãn khác nhau về bản chất'
            }
          ]
        ]
      }
    ],
    diagramNote: 'Chìa khoá của luồng E: từ phiếu gốc đã Hoàn thành, hai việc tách bạch chạy riêng — phiếu trả (trục vật lý) chỉ đưa hàng quay lại đúng số đã trả trong kho, chứng từ hoàn trả out_refund/in_refund (trục chứng từ tiền) mới giải quyết hoá đơn, còn nợ và đối soát của hoá đơn gốc. Làm xong phiếu trả không tự xong hoá đơn và ngược lại; khi khép ca phải phân biệt “Đã đảo chiều” (đóng bằng chứng từ hoàn) với “Đã thanh toán” (đóng bằng tiền).'
  },
  {
    anchor: 'luong-sua-sai-da-thanh-toan',
    title: 'Luồng H, Sửa sai sau khi đã thanh toán: đưa về nháp → sửa/tính lại → Gắn lại tại khối Dư chưa phân bổ hoặc Thanh toán mới',
    icon: 'tabler-arrow-back-up',
    summary:
      'Tình huống khó nhất của hệ thống: phiếu lương/hoá đơn đã trả tiền rồi phát hiện sai phải sửa. ERP cải tiến hơn hệ thống tham chiếu ở chỗ mọi bước đều tường minh: trạng thái thanh toán luôn suy từ đối soát thật còn sống (không có cờ “đã trả” đặt tay độc lập với bút toán), và Xác nhận/Ghi sổ lại luôn dừng ở Đã duyệt/Đã ghi sổ, không có bước ngầm “xác nhận xong tự nhảy về Đã trả/Đã thanh toán”. Muốn về Đã trả/Đã thanh toán phải gắn lại tiền bằng một trong hai lựa chọn rõ ràng: bấm Thêm trong khối “Dư có/Dư nợ chưa phân bổ” ngay trên trang hoá đơn/phiếu để dùng lại khoản cũ đã bị gỡ, hoặc Thanh toán mới. Luồng này áp dụng đối xứng cho phiếu lương và hoá đơn INV/BILL, qua Chứng từ thanh toán.',
    steps: [
      {
        title: 'Phân biệt hai lớp trạng thái, điểm gốc của mọi nhầm lẫn',
        detail:
          'Mỗi chứng từ có hai lớp trạng thái độc lập: (a) vòng đời chứng từ, phiếu lương: Nháp → Đã duyệt → Đã trả/Đã huỷ; hoá đơn: Nháp → Đã ghi sổ → Đã huỷ; (b) trạng thái thanh toán, Chưa trả/Chưa thanh toán → Trả một phần/Thanh toán một phần → Đã trả/Đã thanh toán, suy tại thời điểm đọc từ các đối soát thật còn sống trên dòng phải trả (phiếu lương: dòng 334* của bút toán lương SLR) hoặc phải thu/phải trả (hoá đơn: 131/331). Lớp (b) không phải một nút đặt tay: có tiền mà chưa đối soát thì vẫn là chưa thanh toán, và gỡ đối soát là lớp (b) tụt ngay dù chứng từ vẫn Đã duyệt/Đã ghi sổ. Ở hệ thống tham chiếu, trạng thái thanh toán/đã-trả là trường riêng có thể được đặt khi xác nhận/ghi sổ kể cả khi chưa gắn lại đối soát, tiện ở bề mặt nhưng che mất việc tiền đã gắn thật hay chưa, và có thể lệch với chứng từ kế toán. ERP bỏ bước ngầm đó: xem cột Thanh toán ở danh sách Phiếu lương, ba ô tiến độ ở tab Thông tin khác của phiếu, hoặc dải băng ở chi tiết hoá đơn, các chỗ này luôn nói đúng tiền đã đối soát thật.'
      } as DocWorkflowStep,
      {
        title: 'Đưa về nháp để mở sửa, đối soát thanh toán bị gỡ, chứng từ thanh toán giữ nguyên',
        detail:
          'Phiếu lương Đã duyệt/Đã trả: bấm Đưa về nháp ở chi tiết phiếu, phiếu về Nháp, bút toán lương SLR về nháp, đối soát với chứng từ thanh toán lương liên quan bị gỡ (đối soát khấu trừ nội bộ trong cùng SLR, ví dụ BHXH, vẫn giữ vì nó là một phần của chính bút toán lương), chứng từ thanh toán lương vẫn tồn tại ở trạng thái Đã ghi sổ và còn liên kết với phiếu, ngày trả bị bỏ. Hoá đơn INV/BILL đã ghi sổ: bấm Đưa về nháp ở chi tiết hoá đơn, đối soát với chứng từ thanh toán liên quan bị gỡ trước khi về nháp theo cùng nguyên tắc, chứng từ thanh toán giữ nguyên. Từ lúc này ở Chứng từ thanh toán các khoản đó hiện “Đã gỡ đối soát” (kèm nút Xoá khi không còn đối soát sống) thay vì biến mất, đây là dấu vết có chủ đích để bạn quyết định dùng lại hay xoá. Ngoại lệ cần phân biệt: đưa chính bút toán tay/bút toán lương về nháp ở trang Bút toán vẫn giữ đối soát cũ, đường chuẩn để sửa phiếu lương là đưa về nháp qua phiếu, không phải qua SLR. Phiếu lương Đã huỷ là trạng thái cuối: không đưa về nháp được, chỉ còn Xoá (kèm bút toán và thanh toán liên quan) rồi tạo lại.'
      } as DocWorkflowStep,
      {
        title: 'Sửa nguồn rồi tính lại / sửa dòng khi đang nháp',
        detail:
          'Phiếu lương đang Nháp: sửa dữ liệu nguồn trước (giờ công ở Chấm công, đơn nghỉ ở Tổng quan ngày nghỉ (lưới tháng)/Ngày nghỉ (danh sách + chi tiết), hồ sơ/cấu trúc) rồi bấm Tính lại (icon máy tính ở header chi tiết), hệ thống sinh lại ngày công, các dòng lương và bút toán lương nháp mới; chỉ áp dụng khi phiếu Nháp và bút toán lương chưa ghi sổ/chưa đối soát ra ngoài. Sửa tay từng dòng tiền trên phiếu không có. Hoá đơn đang Nháp: tab “Chi tiết hoá đơn” sửa được dòng hàng hoá tại chỗ về số lượng/đơn giá/diễn giải và xoá dòng (thuế/tổng/công nợ tính lại, định giá kho chỉ sinh lúc ghi sổ, tồn kho không đổi; thuế của dòng đã có bị khóa và hoá đơn đã có dòng không thêm được dòng mới); muốn trả hàng đã lập hoá đơn thì phiếu trả kho thực hiện ở Giao hàng và chứng từ hoàn đi qua nghiệp vụ đảo hoá đơn phía máy chủ, giao diện hoá đơn hiện không còn nút Hoàn trả (đã tạm gỡ 2026-12-25), hoá đơn đã ghi sổ phải Đưa về nháp trước mới sửa dòng được. Bút toán thanh toán muốn sửa số tiền: đưa bút toán đó về nháp rồi sửa dòng (đọc dòng cảnh báo gỡ đối soát dưới header trước khi lưu).'
      } as DocWorkflowStep,
      {
        title: 'Xác nhận / Ghi sổ lại, luôn dừng ở Đã duyệt / Đã ghi sổ, không tự về Đã trả',
        detail:
          'Bấm Xác nhận (phiếu lương) hoặc Ghi sổ (hoá đơn): phiếu về Đã duyệt kèm bút toán lương được ghi sổ nếu đang nháp; hoá đơn về Đã ghi sổ và được cấp/giữ số chứng từ. Cột Thanh toán / dải băng lúc này hiện đúng phần đã đối soát còn sống (thường là Chưa trả sau khi đã gỡ ở bước 2), đây là hành vi ĐÚNG chứ không phải lỗi, dù khoản tiền cũ vẫn nằm nguyên ở Chứng từ thanh toán. Trả một phần cố ý không thành trạng thái vòng đời mới: phiếu trả một phần vẫn là Đã duyệt ở wordmark, phần đã trả thể hiện ở lớp thanh toán suy (Trả một phần + Đã trả/Còn phải trả); hoá đơn trả một phần vẫn Đã ghi sổ với dải băng cam. Muốn chứng từ sang Đã trả/Đã thanh toán phải đi tiếp bước 5 hoặc 6, không có lối tắt “xác nhận xong tự thành Đã trả” như cờ đặt tay ở hệ thống tham chiếu.'
      } as DocWorkflowStep,
      {
        title: 'Lựa chọn 1, Gắn lại khoản cũ tại khối Dư chưa phân bổ (dùng lại khoản tiền cũ)',
        detail:
          'Riêng phiếu lương, thanh toán cũ đủ điều kiện được gắn lại ngay trên chi tiết phiếu bằng khối “Dư có chưa phân bổ” ở cuối-góc phải tab Chứng từ liên quan: chỉ hiện khi phiếu đã xác nhận còn phải trả và đang có ứng viên (chứng từ đã ghi sổ, cùng tài khoản 334* còn phải trả, còn dư chưa phân bổ), bấm Thêm từng hàng để đối soát tại chỗ (số áp = min(dư thanh toán, còn phải trả theo từng tài khoản); phiếu đóng trọn hoặc hết ứng viên thì khối và thông báo trong khối tự ẩn). Hoá đơn/bill cũng gắn lại ngay trên trang hoá đơn bằng khối cùng tên dưới tổng cộng ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán, không qua màn hình này). Màn Đối soát tay chỉ còn là đường dự phòng cho các cặp dòng còn mở khác ngoài khối dư (đường trực tiếp ?payslipId=/?invoiceId= vẫn hoạt động): tích hai dòng → Đối soát → xác nhận — đường này không được khuyến khích dùng thay khối Thêm ở trên, và khi dùng phải kiểm tra chính xác khoản thanh toán định gắn. Đối soát đóng trọn phần phải trả thì phiếu chuyển Đã trả kèm ngày trả, hoặc hoá đơn chuyển Đã thanh toán; đối soát một phần thì vẫn Đã duyệt/Đã ghi sổ với tiến độ Trả một phần giảm đúng số vừa gắn. Rào cùng-đối-tác được mở riêng cho cặp thanh toán lương ↔ phiếu lương đã liên kết (dòng 334* trên SLR thường không mang đối tác trong khi dòng thanh toán mang đối tác nhân viên); cặp phía thanh toán vượt phía hoá đơn vẫn bị chặn kèm lý do. Đây là đường nên dùng trước khi tạo thêm chứng từ tiền mới.'
      } as DocWorkflowStep,
      {
        title: 'Lựa chọn 2, Thanh toán mới (bỏ qua hoặc không còn dùng khoản cũ)',
        detail:
          'Bấm Thanh toán ở chi tiết phiếu/hoá đơn để mở form tạo chứng từ thanh toán đã chọn sẵn chứng từ đích (số tiền điền sẵn bằng phần còn phải trả/còn nợ), sửa xuống nếu chỉ trả một phần, chọn sổ ngân hàng/tiền mặt và ngày tiền rồi “Đăng ký và ghi sổ” để ghi sổ + đối soát một bước, hoặc Lưu nháp rồi Ghi sổ sau (lưu ý: ghi sổ nháp thủ công không tự đối soát — gắn lại tại khối “Dư có/Dư nợ chưa phân bổ” trên trang hoá đơn/phiếu bằng nút Thêm, đó là đường chuẩn cho các khoản này; màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác). Nếu không dùng khoản cũ nữa: xoá chứng từ đã gỡ đối soát đó (nút thùng rác chỉ hiện khi không còn đối soát sống, xoá kèm bút toán thanh toán của nó) rồi tạo khoản mới, tránh để tồn đọng dòng công nợ 334*/131/331 của thanh toán cũ chưa đối soát bên cạnh thanh toán mới, vì các dòng tồn này sẽ hiện ở màn Đối soát như nợ treo khó phân biệt. Trả lương hàng loạt từ danh sách là đường thứ ba nhưng luôn trả trọn phần còn lại của từng phiếu, không trả một phần theo số tự nhập.'
      } as DocWorkflowStep,
      {
        title: 'Vì sao hoá đơn gộp được nhiều hoá đơn trong một chứng từ, còn phiếu lương thì mỗi chứng từ chỉ gắn một phiếu, và cả hai đều trả dần được',
        detail:
          'Đây là bất đối xứng có chủ đích, không phải thiếu tính năng, và hiểu đúng nó sẽ hết thấy “sao hoá đơn làm được mà phiếu lương không”. Hoá đơn là nghĩa vụ với một pháp nhân (một khách hàng hoặc một nhà cung cấp): nhiều hoá đơn cùng đối tác đó thường đúng một lần chuyển tiền thật ngoài đời, một lệnh thu/chi ngân hàng gộp theo sao kê, nên hệ thống cho một chứng từ thanh toán trả nhiều hoá đơn bằng các dòng phân bổ (ví dụ một lệnh thu 63.700.000 trả 58.300.000 cho hoá đơn đầu và 5.400.000 cho hoá đơn thứ hai còn nợ 15.400.000; chứng từ vẫn chỉ một dòng tiền tổng và một dòng phải thu tổng, tiền chia vào từng hoá đơn theo đúng dòng phân bổ). Ngược lại một hoá đơn cũng trả dần bằng nhiều chứng từ (khách trả trước một phần, đợt sau trả nốt), hai chiều đều thông vì cùng một cơ chế: mỗi khoản tiền đối soát vào dòng phải thu/phải trả, còn nợ giảm dần theo từng lần gắn. Phiếu lương là nghĩa vụ với một thể nhân theo từng kỳ: mỗi nhân viên nhận tiền vào tài khoản riêng, mỗi phiếu là tiền của một người trong một kỳ, nên mỗi chứng từ thanh toán lương gắn đúng một phiếu, gộp nhiều nhân viên hay nhiều kỳ vào một chứng từ sẽ trộn nghĩa vụ của nhiều người nhận, sai bản chất lệnh trả lương và phá truy vết “ai đã nhận bao nhiêu của kỳ nào”. Nhưng chiều ngược lại, một phiếu trả bằng nhiều chứng từ từng phần (tạm ứng lương, trả đợt, trả sót trả nốt, áp khoản dư kỳ trước), thông hoàn toàn và là luồng chuẩn: các khoản tiền cộng dồn đối soát vào dòng phải trả 334* của bút toán lương, đóng trọn mới chuyển Đã trả. Trả nhiều phiếu cùng lúc vẫn làm được bằng thao tác hàng loạt ở danh sách Phiếu lương hoặc tạo chứng từ riêng cho từng phiếu, chỉ là chứng từ tiền tách riêng theo từng phiếu/dòng phải trả. Tiền thừa cũng chảy được cả hai phía nhưng trong phạm vi đối tác của nó: hoá đơn thừa chảy sang hoá đơn sau cùng khách/nhà cung cấp, phiếu lương thừa chảy sang phiếu sau cùng nhân viên (đều qua khối dư chưa phân bổ trên trang đích kế tiếp). Hệ thống tham chiếu cũng vậy ở hai chiều này (đăng ký thanh toán trên nhiều hoá đơn sinh một chứng từ; trên nhiều bút toán lương vẫn tách mỗi bút toán lương một chứng từ và không đăng ký được từ chính phiếu lương, đã đối chiếu trực tiếp), nên đây là khớp thực tế dòng tiền chứ không phải giới hạn riêng của ERP.'
      } as DocWorkflowStep,
      {
        title: 'Ba đường phụ dễ nhầm, gỡ đối soát không chỉ xảy ra khi đưa về nháp',
        detail:
          '(a) Sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát của một bút toán thanh toán: hệ thống gỡ đối soát của chính bút toán đó trước khi ghi, hoá đơn/phiếu đối tác tụt trạng thái thanh toán tương ứng, ghi sổ lại về giá cũ cũng không tự gắn lại — gắn lại tại khối “Dư có/Dư nợ chưa phân bổ” trên trang hoá đơn/phiếu bằng nút Thêm là đủ, không cần màn Đối soát tay. Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên. (b) Huỷ phiếu lương (chỉ từ Nháp) hoặc huỷ bút toán: gỡ mọi đối soát chạm chứng từ, kể cả đối soát khấu trừ nội bộ trong SLR, nên phiếu đã huỷ không “sống lại” bằng Xác nhận được (đó là lý do Đã huỷ ở phiếu lương là cuối, chỉ còn Xoá). (c) Chứng từ thanh toán bị gỡ đối soát vẫn Đã ghi sổ ở lớp vòng đời: phân biệt khoản đã gỡ bằng cột Đối soát/banner ở Chứng từ thanh toán chứ không bằng nhãn trạng thái. Khi không chắc tiền đã gắn thật hay chưa, đọc ba nơi: cột Thanh toán/dải băng ở chứng từ nợ, bảng Thanh toán liên quan (chỉ liệt kê khoản đang đối soát thật), và cột Đối soát ở Chứng từ thanh toán.'
      } as DocWorkflowStep
    ],
    diagramIntro:
      'Đọc sơ đồ Luồng H từ trên xuống theo số trong vòng tròn: đầu sơ đồ đi một cột thẳng — chứng từ đã trả/đã thanh toán → đưa về nháp (gỡ đối soát) → sửa nguồn rồi tính lại/sửa dòng → xác nhận/ghi sổ lại, luôn dừng ở Đã duyệt/Đã ghi sổ. Tới nút đó sơ đồ mới rẽ thành hai cột cạnh nhau, nhưng hai cột này là hai lựa chọn thay thế nhau chứ không chạy song song: chọn gắn lại khoản tiền cũ trong khối “Dư chưa phân bổ” trên chính chứng từ, hoặc tạo Thanh toán mới. Hai lựa chọn hội tụ về nút cuối (đối soát đủ mới về Đã trả/Đã thanh toán). Viên nhỏ ↳ gắn với nút phía trên nó, như chứng từ thanh toán giữ nguyên ở trạng thái “Đã gỡ đối soát”, các đường phụ cũng gỡ đối soát chứ không chỉ xảy ra khi đưa về nháp, hay bất đối xứng hoá đơn gộp được nhiều hoá đơn còn phiếu lương mỗi chứng từ chỉ gắn một phiếu:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Đã trả / Đã thanh toán',
              caption: 'lớp thanh toán đóng kín nhờ đối soát thật còn sống trên dòng phải trả 334* (phiếu lương) hoặc 131/331 (hoá đơn)',
              branch: 'Hai lớp trạng thái độc lập: vòng đời Nháp → Đã duyệt/đã ghi sổ là một chuyện, Chưa trả/Thanh toán một phần/Đã trả suy từ đối soát sống là chuyện khác — gỡ đối soát là lớp thanh toán tụt ngay dù chứng từ vẫn Đã duyệt/ghi sổ'
            }
          ]
        ]
      },
      {
        label: 'Muốn sửa phải mở chứng từ về nháp qua chính phiếu/hoá đơn',
        tracks: [
          [
            {
              title: 'Đưa về nháp — gỡ đối soát thanh toán',
              caption: 'phiếu lương: SLR về nháp, đối soát ra ngoài gỡ (khấu trừ nội bộ trong cùng SLR vẫn giữ) · hoá đơn: gỡ đối soát trước khi về nháp',
              branch: 'Chứng từ thanh toán giữ nguyên Đã ghi sổ, còn liên kết, hiện “Đã gỡ đối soát” để quyết định dùng lại hay xoá · Gỡ đối soát còn xảy ra khi sửa số liệu nhạy cảm trên bút toán thanh toán hoặc huỷ chứng từ, không chỉ khi đưa về nháp'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Sửa nguồn + Tính lại / sửa dòng khi nháp',
              caption: 'phiếu: sửa chấm công/đơn nghỉ/hồ sơ rồi Tính lại (không sửa tay từng dòng tiền) · hoá đơn: tab Chi tiết hoá đơn sửa lượng/đơn giá/diễn giải, xoá dòng'
            }
          ]
        ]
      },
      {
        label: 'Xác nhận / Ghi sổ lại luôn dừng ở Đã duyệt / Đã ghi sổ',
        tracks: [
          [
            {
              title: 'Xác nhận lại — không tự về Đã trả',
              caption: 'phiếu về Đã duyệt kèm SLR ghi sổ · hoá đơn về Đã ghi sổ giữ/cấp số',
              branch: 'Chưa gắn tiền thì hiện Chưa trả/Chưa thanh toán là ĐÚNG dù khoản cũ vẫn nằm ở Chứng từ thanh toán — không có bước ngầm “xác nhận xong tự nhảy về Đã trả”'
            }
          ]
        ]
      },
      {
        label: 'Chọn một trong hai đường gắn tiền — không đi đồng thời cả hai',
        trackLabels: ['Lựa chọn 1 · Dùng lại khoản cũ', 'Lựa chọn 2 · Thanh toán mới'],
        tracks: [
          [
            {
              title: 'Gắn lại tại khối Dư chưa phân bổ',
              caption: 'bấm Thêm từng khoản cũ ngay trên hoá đơn/phiếu, số áp = min(dư thanh toán, còn phải trả theo từng tài khoản)',
              branch: 'Chỉ hiện khi chứng từ đã xác nhận còn phải trả và có ứng viên đủ điều kiện (đã ghi sổ, cùng tài khoản 334*/cùng đối tác, còn dư) · màn Đối soát tay chỉ dự phòng cho cặp dòng khác, không khuyến khích thay đường này'
            }
          ],
          [
            {
              title: 'Thanh toán mới',
              caption: 'nút Thanh toán mở sẵn chứng từ đích, số tiền điền sẵn bằng còn nợ (sửa xuống nếu trả một phần)',
              branch: '“Đăng ký và ghi sổ” một bước hoặc Lưu nháp rồi Ghi sổ — ghi sổ nháp thủ công không tự đối soát, vẫn gắn lại ở khối Dư trên chứng từ đích · xoá khoản cũ đã gỡ nếu bỏ hẳn để khỏi nợ treo 334*/131/331'
            }
          ]
        ]
      },
      {
        label: 'Cả hai lựa chọn đều hội tụ về cùng một cơ chế đối soát',
        tracks: [
          [
            {
              title: 'Đóng trọn mới về Đã trả / Đã thanh toán',
              caption: 'đối soát đủ phần còn nợ: phiếu chuyển Đã trả kèm ngày trả, hoá đơn chuyển Đã thanh toán',
              branch: 'Một phần: vẫn Đã duyệt/đã ghi sổ, lớp thanh toán hiện Trả/Thanh toán một phần và giảm đúng số vừa gắn · Bất đối xứng có chủ đích: hoá đơn một chứng từ trả nhiều hoá đơn và một hoá đơn trả dần nhiều chứng từ; phiếu lương mỗi chứng từ gắn đúng một phiếu nhưng một phiếu trả dần nhiều chứng từ vẫn chuẩn'
            }
          ]
        ]
      }
    ],
    diagramNote: 'Đọc theo đúng điểm minh bạch của ERP: tiền chỉ tính là đã trả khi đối soát thật còn sống gắn nó vào dòng phải trả 334* (phiếu lương) hoặc 131/331 (hoá đơn) — lớp thanh toán này suy từ đối soát, độc lập với vòng đời Đã duyệt/đã ghi sổ. Đưa về nháp qua chính phiếu/hoá đơn gỡ đối soát thanh toán (chứng từ tiền giữ nguyên, hiện “Đã gỡ đối soát”) để sửa nguồn/tính lại, rồi Xác nhận/Ghi sổ lại luôn dừng ở Đã duyệt/đã ghi sổ chứ không tự về Đã trả. Muốn về Đã trả/Đã thanh toán phải chọn MỘT trong hai đường tường minh trên chính chứng từ: gắn lại khoản cũ bằng nút Thêm trong khối “Dư có/Dư nợ chưa phân bổ” (đường nên dùng trước), hoặc Thanh toán mới — trả một phần nhiều lần đều cộng dồn, đóng trọn mới chuyển Đã trả. Hoá đơn gộp được nhiều hoá đơn trong một chứng từ còn phiếu lương thì mỗi chứng từ chỉ gắn một phiếu vì lương là nghĩa vụ từng người theo từng kỳ, nhưng chiều ngược lại — một phiếu trả dần bằng nhiều chứng từ — thông ở cả hai.'
  },
  {
    anchor: 'luong-dinh-gia-kho-closing',
    title: 'Luồng I, Định giá kho periodic / real_time và chốt tồn kho cuối kỳ (closing)',
    icon: 'tabler-box',
    summary:
      'Vì sao giữa kỳ tài khoản tồn kho 152 có thể chưa khớp tồn thật của nhánh periodic, và vì sao cuối kỳ phải chốt (closing) để sổ kho khớp tồn thật ở cả hai chế độ. Mạch này tách bạch chứng từ vật lý (phiếu nhập/giao làm đổi tồn kho) với chứng từ kế toán (hoá đơn đổi tổng/công nợ và, ở real_time, giá trị 152/COGS lúc ghi sổ), kèm cảnh báo lượng ERP tự thêm khi hoá đơn vượt đã giao/đã nhận. Chế độ định giá nằm ở Danh mục sản phẩm, không nằm trên hoá đơn.',
    steps: [
      {
        title: 'Vật lý và kế toán tách bạch, hoá đơn không bao giờ đổi tồn kho',
        detail:
          'Chỉ phiếu nhập kho/phiếu giao hàng đã xác nhận mới đổi số lượng tồn (stock_quant) và số Đã nhận/Đã giao trên đơn. Hoá đơn INV/BILL, kể cả khi sửa dòng ở nháp, chỉ đổi tổng tiền, thuế, công nợ phải thu/phải trả, ô Đã lập hoá đơn trên đơn bán (theo phần chênh khi sửa) và, ở real_time, giá trị 152/COGS lúc ghi sổ. Hệ quả thực hành: thấy hoá đơn vượt đã giao/đã nhận mà tồn không đổi là đúng; muốn tồn thay đổi phải giao/nhập thêm qua phiếu kho. Phần vượt so với đơn phải xử lý bằng cách sửa đơn/phiếu gốc tương ứng, phiếu nhập/giao tạo tay (nút dấu cộng ở danh sách phiếu kho) chỉ dùng cho hàng đi ngoài đơn, không gắn với đơn nên không khép được lệch đơn nào; cũng không nhập bù bằng hoá đơn hay bút toán kho tay (sẽ tính trùng).'
      } as DocWorkflowStep,
      {
        title: 'Nhánh periodic (Định kỳ cuối kỳ), 152 cố ý “thiếu” giữa kỳ',
        detail:
          'Chuỗi mua: xác nhận đơn mua → nhập kho (tồn thật tăng, KHÔNG bút toán) → BILL ghi sổ ghi Nợ 632 (chi phí) toàn giá chưa thuế, không có dòng 152. Chuỗi bán: giao kho (tồn thật giảm, không bút toán) → INV ghi sổ chỉ doanh thu/thuế/công nợ, không có dòng giá vốn COGS. Hệ quả: giữa kỳ, số dư 152 chỉ phản ánh phần tồn đã từng vào sổ từ các đường khác, thường thấp hơn giá trị tồn thật (tồn thật × giá vốn), đây là đặc trưng thiết kế của periodic chứ không phải sai sổ, và là lý do phải closing cuối kỳ (bước 6). Ví dụ minh họa: hàng A periodic giá chuẩn 10.000.000, nhập 10 chiếc tồn thật 100.000.000, 152 trên sổ vẫn 0 cho tới khi chốt kỳ. Mọi danh mục trong dữ liệu mẫu hiện tại đều periodic nên trên dữ liệu thật hoá đơn không sinh COGS/152 là đúng như kỳ vọng.'
      } as DocWorkflowStep,
      {
        title: 'Nhánh real_time (Theo thời gian thực), 152 vào sổ ngay theo hoá đơn',
        detail:
          'Chuỗi mua: BILL nháp đã thấy dòng hàng ghi Nợ 152 toàn giá hoá đơn; ghi sổ giữ nguyên (và có thể sinh cặp dòng chênh lệch giá đưa 152 về giá chuẩn khi cấu hình cho phép). Chuỗi bán: INV nháp vẫn chưa có COGS ở cả hai chế độ; lúc Ghi sổ mới sinh cặp giá vốn nhúng Nợ 632/Có 152 tính theo lượng hoá đơn, liên kết đơn có phiếu giao đã định giá thì theo tỷ lệ lượng hoá đơn trên đã giao, thiếu thì hệ thống suy đơn giá vốn theo phương pháp giá của sản phẩm (chuẩn: giá chuẩn → bình quân → giá trị nhập gần nhất; bình quân: bình quân → gần nhất → chuẩn; FIFO: gần nhất → chuẩn → bình quân). Nhờ vậy giữa kỳ 152 của nhánh real_time đã sát tồn thật (trừ lệch giá mua so với giá chuẩn sẽ được cặp chênh lệch xử lý lúc ghi sổ BILL). Chứng từ hoàn trả (refund) sinh định giá đảo chiều lúc ghi sổ (đảo cặp COGS/chênh lệch), đưa hoá đơn về nháp xoá mọi dòng COGS/chênh lệch.'
      } as DocWorkflowStep,
      {
        title: 'Tạo hoá đơn từ đơn khác sửa tay hoá đơn nháp, hai đường, hai giới hạn',
        detail:
          'Hai đường tạo/sửa hoá đơn khác nhau về giới hạn, đọc đúng từng đường, đừng gộp làm một: (1) Nút Tạo hoá đơn trên đơn bán/mua đã xác nhận: nút hiện theo lưới hoá đơn ròng so với tổng đặt của gia đình (Đã giao/đã nhận không quyết định nút), còn số tiền lập khi bấm tính theo mốc chính sách của từng sản phẩm trên chính đơn đang mở (bán: theo số đặt hoặc đã giao; mua: theo số đặt hoặc đã nhận, Laptop/Ram hiện theo số đặt phía bán và theo đã nhận phía mua) sau khi sửa số lưu từ lưới chứng từ thật; mọi dòng khớp mốc thì báo hết lượng. (2) Sửa dòng trên hoá đơn NHÁP ở tab Chi tiết hoá đơn, tính năng phụ, bị giới hạn: chỉ sửa số lượng/đơn giá/diễn giải và xoá dòng (kể cả vượt số đặt/đã giao/đã nhận), không chặn ghi sổ, không đổi tồn kho; thuế của dòng đã có không sửa được và không thêm được dòng hàng mới vào hoá đơn đã có dòng (muốn đổi thuế/có hàng mới phải sửa trên đơn rồi lập hoá đơn mới từ đơn); ở real_time COGS lúc ghi sổ tính trên lượng hoá đơn kể cả phần vượt đã giao. Cảnh báo hiện diện chỉ ở hai nơi và chỉ so với SỐ ĐẶT: dòng của đơn lệch số đặt chữ cam trong bảng Đơn liên quan trên hoá đơn, và ô Đã lập hoá đơn trên trang đơn cam khi lưới ròng lệch tổng đặt gia đình (ERP tự thêm; lệch với đã giao/đã nhận không còn tô cam vì là tiến độ vật lý bình thường khi đơn↔hoá đơn khớp, nhưng vẫn quyết định số dư lập được ở các sản phẩm theo mốc đã giao/đã nhận). Giao diện hoá đơn không còn nút tạo đơn bổ sung trên dòng cảnh báo (đã gỡ khỏi FE), sửa dòng trên hoá đơn nháp chỉ đổi chính hoá đơn, số lượng trên đơn và phiếu nhập/xuất của đơn không đổi theo hoá đơn (từ 2026-12-26 đã gỡ cơ chế tự áp phần thay đổi vào đơn); lệch đơn↔hoá đơn khép lại ở trang đơn bằng nút Tạo hoá đơn, còn phần chênh vật lý muốn giao/nhập thì sửa số đặt trên đơn rồi xác nhận lại. Sửa nhầm lượng trên hoá đơn thì sửa lại về đúng số cũ là hết lệch. Phần vượt muốn thành hàng thật phải giao/nhập thêm qua phiếu kho, hoá đơn không tự cộng/trừ tồn. Giảm vì trả hàng: phiếu trả kho + chứng từ hoàn tường minh trên hoá đơn gốc đã ghi sổ nếu phần trả đã lập hoá đơn, không tạo chứng từ hoàn chép từ hoá đơn đã sửa giảm vì sẽ trừ trùng.'
      } as DocWorkflowStep,
      {
        title: 'Chốt kỳ (closing) làm gì, đưa phần periodic về đúng tồn thật',
        detail:
          'Tại ngày chốt, hệ thống so giá trị tồn kho vận hành (tồn thật tại ngày × giá vốn theo phương pháp của từng sản phẩm) với số dư ĐÃ GHI SỔ trên tài khoản định giá (152) theo từng tài khoản, rồi sinh bút toán chốt STJ hai dòng cho tài khoản có chênh: tồn thật lớn hơn sổ thì Nợ 152/Có 632 đúng phần chênh (ngược dấu khi nhỏ hơn). Ví dụ minh họa: cuối kỳ tồn thật 100.000.000 gồm A periodic 70.000.000 (chưa vào sổ) và B real_time 30.000.000 (đã vào 152), sổ 152 đang là 30.000.000 → chênh 70.000.000 → bút toán chốt Nợ 152 70.000.000/Có 632 70.000.000. Nhờ bước này, sau chốt cả hai nhánh periodic và real_time cùng cho số dư 152 bằng tồn thật trên Bảng cân đối/Cân đối thử. Closing chặn chốt tại ngày TRƯỚC một bút toán chốt đã ghi sổ sau ngày đó (tránh chèn ngược kỳ), và chạy lại cùng ngày cho chênh bằng 0 nên không sinh bút toán trùng. Đây là đối chiếu cuối kỳ, không phải khoá dữ liệu hay xoá chứng từ.'
      } as DocWorkflowStep,
      {
        title: 'Cách chạy closing trên ERP và cách kiểm tra lại',
        detail:
          'Trên giao diện hiện CHƯA có nút chốt kỳ: quản trị/kế toán trưởng gọi đường chốt kỳ phía máy chủ (POST /acc/inventory-valuation/closing), chạy thử dryRun trước để xem chênh từng tài khoản (giá trị kho vận hành, số dư sổ, phần chênh), rồi chạy thật. Bút toán chốt sinh ra ở trạng thái đã ghi sổ, đánh dấu là bút toán chốt tồn kho, xem và kiểm tra dòng trong danh sách Bút toán (số STJ/…) như chứng từ thường; khác hệ thống tham chiếu ở chỗ ERP không có bước nháp-rồi-ghi-sổ riêng cho bút toán chốt. Kiểm tra sau chốt: số dư 152 ở Cân đối thử bằng tổng tồn thật × giá vốn; Bảng cân đối và Kết quả kinh doanh B02 đọc số sau chốt. Kho tự khai tài khoản định giá riêng nay cũng được phân loại lại trong cùng bút toán chốt (chỉ move của hàng periodic từ lần chốt trước; vào kho đó cộng giá trị có dấu, ra khỏi kho đó trừ, số dư toàn cục trừ phần đã phân loại lại để không đếm trùng; từ 2026-12-26, dữ liệu hiện tại chưa kho nào khai tài khoản riêng nên chưa phát sinh số); tài khoản biến động thiếu khai báo thì chốt kỳ rơi xuống tài khoản chi phí mặc định của công ty thay vì bỏ qua.'
      } as DocWorkflowStep
    ],
    diagramIntro:
      'Đọc sơ đồ Luồng I từ trên xuống theo số trong vòng tròn: gốc là phiếu nhập/giao đã xác nhận — chứng từ vật lý duy nhất đổi tồn kho số lượng ở cả hai chế độ. Từ đó rẽ thành hai cột periodic ∥ real_time: đây là hai chế độ định giá đặt theo Danh mục sản phẩm cho cùng một chứng từ kế toán, không phải hai bước nối tiếp và không chạy đồng thời trên cùng một sản phẩm. Cuối kỳ hai cột hội tụ về một lần đối chiếu duy nhất (closing dryRun → bút toán chốt STJ → kiểm tra 152 bằng tồn thật). Viên nhỏ ↳ dưới nút gốc nhấn mạnh hoá đơn không bao giờ đổi tồn kho; các viên ↳ ở cụm closing nêu cách chạy thật trên ERP (chưa có nút trên giao diện, quản trị gọi đường chốt kỳ phía máy chủ) và chạy lại cùng ngày không sinh bút toán trùng:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Phiếu nhập/giao đã xác nhận',
              caption: 'tồn kho thật (stock_quant) đổi · Đã nhận/Đã giao tăng — đường đổi tồn SỐ LƯỢNG duy nhất ở cả hai chế độ',
              branch: 'Hoá đơn không bao giờ đổi tồn kho, kể cả sửa dòng nháp vượt đã giao/đã nhận: chỉ đổi tổng tiền, thuế, công nợ, ô Đã lập hoá đơn và (real_time) 152/COGS lúc ghi sổ · Phần vượt so với đơn xử lý ở đơn/phiếu gốc qua nút Tạo hoá đơn/phiếu kho, không nhập bù bằng hoá đơn hay bút toán kho tay (sẽ tính trùng)'
            }
          ]
        ]
      },
      {
        label: 'Cùng chứng từ kế toán, hai chế độ định giá đặt theo Danh mục sản phẩm — không nằm trên hoá đơn',
        trackLabels: ['Nhánh periodic · Định kỳ cuối kỳ', 'Nhánh real_time · Theo thời gian thực'],
        tracks: [
          [
            {
              title: 'Periodic giữa kỳ: 152 cố ý “thiếu”',
              caption: 'Mua: nhập kho không bút toán, BILL ghi sổ Nợ 632 toàn giá chưa thuế, không dòng 152 · Bán: giao kho không bút toán, INV ghi sổ chỉ doanh thu/thuế/công nợ, không COGS',
              branch: 'Giữa kỳ 152 thường thấp hơn tồn thật × giá vốn là đặc trưng thiết kế, không phải sai sổ — dữ liệu mẫu hiện tại mọi danh mục đều periodic nên hoá đơn không sinh 152/COGS là đúng kỳ vọng'
            }
          ],
          [
            {
              title: 'Real_time: 152 vào sổ ngay theo hoá đơn',
              caption: 'Mua: BILL nháp đã thấy Nợ 152 toàn giá hoá đơn, ghi sổ có thể sinh cặp chênh lệch giá đưa 152 về giá chuẩn · Bán: INV nháp chưa COGS ở cả hai chế độ, lúc Ghi sổ mới sinh Nợ 632/Có 152 theo lượng hoá đơn',
              branch: 'Liên kết đơn có phiếu giao đã định giá thì COGS theo tỷ lệ lượng hoá đơn trên đã giao; thiếu thì suy đơn giá vốn theo phương pháp giá của sản phẩm (chuẩn/bình quân/FIFO, mỗi thứ tự ưu tiên riêng)'
            }
          ]
        ]
      },
      {
        label: 'Cuối kỳ cả hai nhánh cùng hội tụ về một lần đối chiếu tồn thật với sổ 152',
        tracks: [
          [
            {
              title: 'Closing dryRun',
              caption: 'so giá trị tồn thật tại ngày chốt (tồn × giá vốn theo phương pháp từng sản phẩm) với số dư ĐÃ GHI SỔ trên tài khoản định giá theo từng tài khoản',
              branch: 'Chưa có nút trên giao diện: quản trị/kế toán trưởng chạy đường chốt kỳ phía máy chủ (POST /acc/inventory-valuation/closing), dryRun xem chênh từng tài khoản trước rồi mới chạy thật'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Bút toán chốt STJ (đã ghi sổ)',
              caption: 'tồn thật lớn hơn sổ: Nợ 152/Có 632 đúng phần chênh · sổ lớn hơn tồn thật: ngược dấu',
              branch: 'Chạy lại cùng ngày cho chênh bằng 0 nên không sinh bút toán trùng; chốt tại ngày trước một bút toán chốt đã ghi sổ sau ngày đó bị chặn để tránh chèn ngược kỳ · không có bước nháp-rồi-ghi-sổ riêng cho bút toán chốt'
            },
            {
              title: 'Kiểm tra cuối kỳ: 152 bằng tồn thật',
              caption: 'số dư 152 ở Cân đối thử bằng tổng tồn thật × giá vốn, Bảng cân đối và Kết quả kinh doanh B02 đọc số sau chốt',
              branch: 'Kho tự khai tài khoản định giá riêng nay cũng được phân loại lại trong cùng bút toán chốt (dữ liệu hiện tại chưa kho nào khai riêng nên chưa phát sinh số); tài khoản biến động thiếu khai báo thì chốt rơi xuống tài khoản chi phí mặc định của công ty'
            }
          ]
        ]
      }
    ],
    diagramNote: 'Đọc 152 giữa kỳ phải đọc kèm chế độ định giá của danh mục sản phẩm: nhánh periodic cố ý thiếu tới closing (mua Nợ 632 không 152, bán không COGS), nhánh real_time đã sát tồn thật ngay theo hoá đơn (BILL nháp Nợ 152, INV ghi sổ sinh COGS) — real_time thiếu mới là dấu hiệu cần tra. Tồn thật SỐ LƯỢNG chỉ đổi qua phiếu nhập/giao đã xác nhận ở cả hai chế độ, hoá đơn chỉ đổi tiền và (real_time) giá trị lúc ghi sổ. Cuối kỳ, closing đối chiếu tồn thật × giá vốn với số dư 152 đã ghi sổ theo từng tài khoản rồi sinh đúng một bút toán chốt STJ đã ghi sổ cho phần chênh, sau đó 152 ở Cân đối thử/Bảng cân đối mới bằng tồn thật; closing là đối chiếu cuối kỳ, không phải khoá dữ liệu hay xoá chứng từ.'
  },
  {
    anchor: 'luong-cap-nhat-so-luong-don',
    title: 'Luồng J, Cập nhật số lượng trên đơn: sinh phiếu nhập/xuất, hoá đơn bổ sung & hoàn hàng (kể cả hỗn hợp)',
    icon: 'tabler-refresh',
    summary:
      'Đơn đã xác nhận vẫn sửa được số lượng thoải mái, nhiều lần liên tiếp, hệ thống tự tính lại phần cần giao/nhập thêm, phần cần cắt bỏ trên phiếu chờ và phần cần nhận lại hàng hoàn, rồi sinh đúng một hoá đơn bổ sung hoặc chứng từ hoàn khi bấm Tạo hoá đơn. Người dùng chỉ quyết định số cuối cùng trên đơn; hệ thống lo phần chênh ở kho và ở sổ sách qua đúng hai đường duy nhất: phiếu kho đổi hàng thật, hoá đơn đổi tiền và công nợ.',
    steps: [
      {
        title: 'Vì sao thiết kế này tiện lợi, sửa tại gốc nhu cầu, không huỷ đơn làm lại từ đầu',
        detail:
          'Số lượng trên đơn đã xác nhận thay đổi liên tục trong đời thực: khách mua thêm một chiếc, bớt một chiếc, đổi cơ cấu chủng loại; hàng đã giao một phần rồi hai bên chốt lại số cuối. Nếu đơn bị khoá cứng sau khi giao/lập hoá đơn, cách duy nhất là huỷ đơn cũ lập đơn mới, mất sạch lịch sử liên kết phiếu giao và hoá đơn, phải nối lại thủ công từng chứng từ. Thiết kế của ERP ngược lại: giữ nguyên một đơn và toàn bộ lịch sử của nó (đã giao bao nhiêu, đã lập hoá đơn bao nhiêu vẫn nằm trên từng dòng), chỉ đổi con số cuối cùng rồi để hệ thống tự tính phần chênh. Nhờ vậy sửa bao nhiêu lần cũng vậy: mỗi lần xác nhận lại, hệ thống tự đưa phiếu kho và hoá đơn về đúng số mới nhất mà người dùng vừa chốt, không bắt ai phải tự nhớ đã giao bao nhiêu hay phiếu nào còn chờ bao nhiêu.'
      },
      {
        title: 'Cách sửa lượng trên đơn đã xác nhận, Đưa về báo giá → sửa → Xác nhận',
        detail:
          'Ở trang Báo giá hoặc Yêu cầu báo giá, đơn đã xác nhận chưa khoá thì bấm Đưa về báo giá, sửa số lượng từng dòng ngay trên lưới, rồi bấm Xác nhận (nút Xác nhận tự lưu các sửa đổi đang nhập trước khi chuyển trạng thái, nên sửa xong bấm thẳng Xác nhận là đúng số mới, không lo xác nhận trên số cũ). Các rào thật sự chỉ còn hai việc bảo vệ lịch sử: dòng đã có giao/nhận hoặc đã lập hoá đơn thì không đổi được sản phẩm và không xoá được dòng (muốn bỏ hẳn mặt hàng đó thì sửa số lượng xuống nhỏ hơn thay vì xoá, để lịch sử giao/hoá đơn của dòng không bị đứt); dòng chưa có lịch sử sửa/xoá/thêm bình thường, mặt hàng mới thêm vào đơn nối cuối lưới. Giảm số lượng xuống dưới cả phần đã giao/đã nhận cũng được phép tường minh, phần vượt vật lý được xử lý ngay ở bước xác nhận lại dưới đây. Hoá đơn liên quan muốn sửa dòng thì tự đưa hoá đơn về nháp trước theo vòng đời hoá đơn (Luồng B mục 8 và Luồng H).'
      },
      {
        title: 'Xác nhận lại, hệ thống tự tính lại phiếu nhập/xuất theo từng sản phẩm',
        detail:
          'Mỗi lần xác nhận lại, hệ thống tính lại toàn bộ phần hàng còn thiếu/thừa so với số đặt mới. Trước hết mọi phiếu nhập/giao đang mở mà chưa có lượng thực nhập đều bị huỷ rồi tính lại phiếu mới trên nền sạch, nên phiếu tự lật chiều nếu cần: thiếu giao thì sinh phiếu giao mới, thiếu nhận lại thì sinh phiếu nhập trả mới, vừa khít thì không còn phiếu mở nào, sửa nhiều lần liên tiếp không tích rác phiếu chờ thừa. Cụ thể theo từng sản phẩm: (a) Tăng mà chưa giao/nhập đủ thì sinh phiếu giao/nhập BỔ SUNG đúng phần chưa bao phủ (số đặt mới trừ đã giao/đã nhận ròng, trừ cả lượng đang nằm trên phiếu chờ và lượng trên phiếu trả đang chờ chưa xác thực); (b) Giảm nhưng vẫn trong phần chưa giao/nhập thì cắt lượng chờ thừa trên các phiếu đang mở, phiếu hết dòng thì huỷ phiếu; (c) Giảm xuống dưới phần đã giao/đã nhận thì sinh PHIẾU TRẢ NHÁP đúng phần vượt, phân bổ theo từng phiếu gốc đã hoàn thành, phiếu trả nháp chưa đổi tồn kho, kho phải mở ra xác nhận mới trừ lượng đã giao/đã nhận và cộng/trừ tồn kho, trước lúc đó số đã giao trên đơn vẫn báo nguyên như vật lý chưa trả. Trường hợp còn phiếu mở đã nhập tay một phần thì giữ nguyên phiếu đó và chỉ điều chỉnh tăng dần; khi đồng thời tồn phiếu thường và phiếu trả mở cùng địa chỉ, hệ thống cấn trừ ròng theo từng sản phẩm (ví dụ giao 6 trừ nhập trả 5 còn đúng giao 1; ròng bằng 0 thì huỷ cả hai phía).'
      },
      {
        title: 'Đọc ô “Đã lập hoá đơn”, phép cộng theo từng hoá đơn quyết định cả màu cam lẫn nút Tạo hoá đơn',
        detail:
          'Trên tab Chi tiết đơn hàng, ô “Đã lập hoá đơn” không phải một con số lưu cố định mà là phép cộng chi tiết từng hoá đơn thuộc đơn này cộng lại theo từng mặt hàng: mỗi hoá đơn thường cộng lượng như lưu của nó, mỗi chứng từ hoàn phủ định lượng đã lưu của nó (thường hiện trong ngoặc âm; dòng đã lưu âm sẵn trong chứng từ hoàn ròng hỗn hợp thì đóng góp dương, đính chính dấu 2026-12-25), chứng từ đã huỷ không tính. Ví dụ thật đã đo trên đơn S00001: Laptop “25 + 1 = 26” (INV/2026/00001 giao 25 cộng INV/2026/00003 giao thêm 1) và Ram “47 + (-1) = 46” (hoá đơn bổ sung có dòng Ram lượng âm -1), đọc lần lượt từng số hạng là biết hoá đơn nào đang gánh bao nhiêu. Chính tổng ròng sau dấu “=” so với tổng số đặt của cả gia đình đơn quyết định hai việc cùng lúc: ròng lệch số đặt thì ô hiện chữ cam và nút Tạo hoá đơn hiện để lập chứng từ cân bằng; ròng khớp thì không cam và không còn nút. Vì cả màu cam lẫn nút dùng cùng một lưới này nên chúng không bao giờ mâu thuẫn nhau; trước khi lưới tải xong giao diện mới tạm dùng số lưu của riêng dòng. Ảnh dưới đây là màn hình thật của chính cơ chế này.'
      },
      {
        title: 'Bấm Tạo hoá đơn, đúng một chứng từ ròng: thiếu thì hoá đơn bổ sung, thừa thì chứng từ hoàn, hỗn hợp thì một chứng từ có dấu',
        detail:
          'Khi ô đã lập hoá đơn còn lệch số đặt, bấm Tạo hoá đơn trên trang đơn: hệ thống tính số dư từng mặt hàng theo chính sách hoá đơn của sản phẩm (phía bán: theo số đặt hoặc theo đã giao tuỳ sản phẩm; phía mua: theo số đặt hoặc theo đã nhận) và sinh đúng MỘT chứng từ nháp chứa mọi dòng còn chênh với lượng có dấu. Nếu tổng chứng từ dương hoặc bằng 0 thì đó là hoá đơn bán/mua bổ sung (INV/BILL); nếu tổng âm thì tự đổi thành chứng từ hoàn hàng (RINV/RBILL, mang dãy số hoàn riêng khi ghi sổ). Trường hợp vừa có mặt hàng tăng vừa có mặt hàng giảm vẫn chỉ một chứng từ duy nhất với dòng âm/dương trong cùng một hoá đơn, không bao giờ sinh hoá đơn và chứng từ hoàn cùng lúc để chúng triệt tiêu nhau trên sổ. Trước khi tính, hệ thống còn tự sửa lại số đã lập hoá đơn lưu trên đơn từ lưới chứng từ thật (kể cả ca số lưu đã lệch vì chứng từ hoàn cũ bị huỷ/xoá) nên chứng từ sinh ra luôn cân bằng đúng phần chênh thật. Chứng từ vừa sinh ở trạng thái nháp: kiểm tra rồi Ghi sổ ở trang Bút toán/Hoá đơn; muốn huỷ bỏ thì huỷ chứng từ nháp đó như thường lệ, đơn không bị xáo trộn gì thêm.'
      },
      {
        title: 'Ví dụ thật bằng số, từ tăng thuần, giảm thuần tới hỗn hợp và chuỗi sửa nhiều lần',
        detail:
          'Tăng thuần: đơn đã giao 1, sửa lên 2 rồi xác nhận lại, hệ thống sinh phiếu giao bổ sung đúng 1, giao nốt là đủ 2. Giảm chưa giao: đặt 5 sửa còn 3 trước khi giao, phiếu cũ bị huỷ, chỉ còn một phiếu giao mới đúng 3. Giảm dưới đã giao: đã giao thật 5, sửa đặt còn 3, hệ thống sinh phiếu nhập trả nháp 2; kho chưa xác nhận thì đơn vẫn báo đã giao 5 (đúng vật lý), kho xác nhận phiếu trả xong đã giao tụt còn 3 và hàng về kho. Chuỗi sửa liên tiếp: giao 5 → sửa còn 3 (nhập trả nháp 2) → sửa thành 6 (nhập trả cũ bị thay bằng giao 1, tự lật chiều) → sửa về 5 (ròng bằng đã giao, không còn phiếu mở) → sửa còn 4 (lại nhập trả 1), mỗi lần xác nhận lại hệ thống tự tính lại từ đầu nên không cần ai dọn phiếu cũ bằng tay. Giảm thuần dưới đã lập hoá đơn: đơn sửa còn 1 dưới đã lập hoá đơn 2 (Laptop), bấm Tạo hoá đơn mở thẳng một chứng từ hoàn nháp tổng 15.400.000, ghi sổ xong đơn khép 1/1. Hỗn hợp tổng dương: S00001 đặt Laptop 26/Ram 46 trong khi lưới hoá đơn thật là 25/47, bấm Tạo hoá đơn sinh một INV/2026/00003 gồm Laptop +1 (14.000.000) và Ram -1 (4.800.000), tổng 9.496.000; ghi sổ xong hai ô hiện “25 + 1 = 26” và “47 + (-1) = 46”, hết cam và hết nút. Hỗn hợp tổng âm: đơn test sửa từ Laptop 2/Ram 2 thành Laptop 1/Ram 3, chỉ một chứng từ hoàn RINV/2026/12/0001 tổng 10.120.000 cân bằng cả hai dòng, đơn khép 1/3. Phía mua hoàn toàn đối xứng: giảm đặt dưới đã nhập sinh phiếu giao trả nháp phần vượt, ca hỗn hợp sinh một RBILL tổng 7.700.000.'
      },
      {
        title: 'Sửa lượng ngay trên hoá đơn nháp liên hệ thế nào, hai đường gặp nhau ở đơn gốc',
        detail:
          'Ngoài sửa trên đơn, hoá đơn nháp còn sửa được dòng hàng hoá ở tab Chi tiết hoá đơn về số lượng/đơn giá/diễn giải (thuế của dòng đã có bị khóa; muốn thêm mặt hàng chưa có trên đơn thì thêm dòng đó trên đơn trước, xem ngay dưới). Sửa tay trên hoá đơn không đổi tồn kho và không tự sinh chứng từ nào khác; thay vào đó dòng của đơn bị lệch lượng với hoá đơn hiện chữ cam trong bảng Đơn liên quan ở tab Thông tin chung của hoá đơn, bấm dòng đó mở thẳng đơn gốc, rồi đi đúng đường ở mục 2 (đưa về báo giá, sửa lượng cho khớp hoá đơn, xác nhận lại) để hệ thống sinh phiếu bổ sung hoặc phiếu trả phần chênh. Nói cách khác, dù nhu cầu thay đổi được phát hiện ở phía đơn hay ở phía hoá đơn, điểm xử lý cuối cùng đều là con số trên đơn: sửa trên đơn thì phiếu kho và hoá đơn tự tính lại theo; sửa trên hoá đơn thì đưa đơn về khớp hoá đơn rồi xác nhận lại cũng cho cùng một kết quả. Cách xử lý “mở” hai nhánh khi hoá đơn tăng (tăng có chủ đích thì tạo đơn/phiếu đối ứng, tăng nhầm thì sửa lại hoá đơn) xem Luồng B mục 8 và Luồng A mục 8.'
      },
      {
        title: 'Kiểm tra lại sau mỗi lần sửa, đọc đúng từng trục trên trang đơn',
        detail:
          'Sau khi lưu/xác nhận lại và (nếu có) ghi sổ hoá đơn vừa tạo, quay lại trang đơn và đọc đúng ba chỗ: cột Số lượng là nhu cầu cuối cùng vừa chốt; cột Đã giao/Đã nhận là vật lý thật đã qua phiếu kho đã xác nhận (phiếu trả nháp chưa xác thực chưa trừ vào đây, thấy lệch với số đặt ở chiều này nghĩa là còn phiếu trả chờ kho xác nhận, không phải số liệu sai); ô Đã lập hoá đơn là phép cộng theo từng hoá đơn, số sau dấu “=” khớp số đặt và không còn màu cam là hoá đơn đã cân bằng với đơn. Tab Chứng từ liên quan liệt kê từng hoá đơn và phiếu nhập/giao kèm trạng thái, bấm vào từng dòng để mở chứng từ gốc kiểm tra số hạng tương ứng trong phép cộng. Nếu ô còn màu cam hoặc nút Tạo hoá đơn còn hiện, đó là tín hiệu riêng của trục hoá đơn: lưới hoá đơn ròng chưa khớp tổng đặt của gia đình, tải lại trang để lưới đọc chứng từ mới nhất (hoá đơn nháp cũng tính trong lưới, chỉ đã huỷ mới bị loại), rồi bấm Tạo hoá đơn để lập chứng từ cân bằng theo mốc chính sách từng sản phẩm. Phiếu trả nháp chưa xác nhận và phần chưa giao/nhập nốt KHÔNG làm ô cam/nút hiện, đó là trục vật lý riêng, đọc ở cột Đã giao/Đã nhận; xác nhận lại đơn chỉ tự tính lại phiếu kho theo số đặt mới chứ không tự sửa hoá đơn.'
      }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng J từ trên xuống theo số trong vòng tròn: hai nút đầu là phần người dùng tự làm ở gốc đơn — đơn đã xác nhận → đưa về báo giá, sửa số lượng → xác nhận lại. Từ nút xác nhận lại, sơ đồ rẽ thành hai trục được hệ thống tự tính lại tách bạch: cột trái là trục vật lý (huỷ-tính-lại phiếu mở → phiếu bổ sung/cắt chờ/phiếu trả nháp → kho xác nhận mới đổi tồn kho và đã giao/đã nhận), cột phải là trục hoá đơn (ô “Đã lập hoá đơn” của cả gia đình → đúng một chứng từ ròng khi bấm Tạo hoá đơn). Hai trục hội tụ ở nút cuối “khớp số cuối”. Viên nhỏ ↳ là cách tính ở chính nút đó, như phiếu mở đã nhập tay một phần thì không huỷ mà đi đường tăng dần, phiếu trả nháp chưa xác nhận chưa trừ đã giao, hay tổng chứng từ ròng ≥ 0 thành INV/BILL còn tổng âm thành RINV/RBILL:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Đơn đã xác nhận',
              caption: 'đã giao/nhận một phần, đã lập hoá đơn một phần vẫn sửa được, giữ nguyên lịch sử từng dòng',
              branch: 'Huỷ đơn làm lại là đường cũ bị bỏ: giữ một đơn và toàn bộ lịch sử phiếu/hoá đơn của nó, chỉ đổi con số cuối cùng'
            }
          ]
        ]
      },
      {
        label: 'Mọi cập nhật bắt đầu từ đơn gốc',
        tracks: [
          [
            {
              title: 'Đưa về báo giá → sửa số lượng → Xác nhận lại',
              caption: 'trang Báo giá/Yêu cầu báo giá: nút Xác nhận tự lưu các sửa đổi đang nhập trước khi chuyển trạng thái',
              branch: 'Tăng/giảm tự do kể cả xuống dưới đã giao/đã nhận · dòng có lịch sử giao/nhận hoặc đã lập hoá đơn không đổi được sản phẩm, không xoá được dòng (bỏ hẳn mặt hàng thì sửa lượng xuống nhỏ hơn) · dòng chưa lịch sử sửa/xoá/thêm bình thường'
            }
          ]
        ]
      },
      {
        label: 'Xác nhận lại — hệ thống tự tính lại từ số đặt mới theo từng sản phẩm, hai trục tách bạch',
        trackLabels: ['Trục vật lý · Phiếu nhập/xuất', 'Trục hoá đơn · Gia đình hoá đơn'],
        tracks: [
          [
            {
              title: 'Huỷ-tính-lại phiếu mở sạch',
              caption: 'mọi phiếu mở chưa có lượng thực nhập đều bị huỷ rồi tính lại trên nền sạch: nhu cầu ròng = số đặt mới − đã giao/đã nhận ròng thật',
              branch: 'Còn phiếu mở đã nhập tay một phần thì giữ nguyên phiếu đó và chỉ điều chỉnh tăng dần; khi tồn tại cả hai chiều phiếu mở cùng địa chỉ thì cấn trừ ròng IN↔OUT theo từng sản phẩm (ròng bằng 0 thì huỷ cả hai phía)'
            },
            {
              title: 'Phiếu bổ sung / cắt chờ / phiếu trả nháp',
              caption: 'tăng chưa đủ: phiếu giao/nhập BỔ SUNG đúng phần chưa bao phủ · giảm trong phần chờ: cắt lượng chờ thừa, hết dòng thì huỷ phiếu · giảm dưới đã giao/đã nhận: PHIẾU TRẢ NHÁP đúng phần vượt, phân bổ theo phiếu gốc đã hoàn thành',
              branch: 'Phần chưa bao phủ trừ cả lượng đang nằm trên phiếu chờ và lượng trên phiếu trả đang chờ chưa xác thực · phiếu tự lật chiều nếu cần, sửa nhiều lần liên tiếp không tích rác phiếu chờ thừa'
            },
            {
              title: 'Kho xác nhận phiếu',
              caption: 'tồn kho và Đã giao/Đã nhận chỉ đổi khi kho xác nhận phiếu',
              branch: 'Phiếu trả nháp chưa xác nhận thì chưa trừ đã giao/đã nhận và chưa đổi tồn — đơn vẫn báo nguyên như vật lý chưa trả'
            }
          ],
          [
            {
              title: 'Ô “Đã lập hoá đơn” trên trang đơn',
              caption: 'phép cộng THEO TỪNG HOÁ ĐƠN của gia đình: hoá đơn thường cộng lượng như lưu, chứng từ hoàn đóng góp theo dấu đã lưu, đã huỷ không tính',
              branch: 'Tổng ròng sau dấu “=” so với TỔNG SỐ ĐẶT của cả gia đình quyết định cả cam lẫn nút: lệch bất kỳ chiều nào thì cam + hiện nút, khớp thì hết cả hai — cột Đã giao không tham gia phép so này'
            },
            {
              title: 'Một chứng từ ròng khi bấm Tạo hoá đơn',
              caption: 'chênh theo chính sách hoá đơn của từng sản phẩm (theo số đặt hoặc theo đã giao/đã nhận), sau khi tự sửa lại số đã lập lưu từ lưới chứng từ thật',
              branch: 'Thiếu → INV/BILL bổ sung · thừa → RINV/RBILL hoàn · hỗn hợp vừa tăng vừa giảm vẫn chỉ MỘT chứng từ có dấu, không bao giờ sinh hoá đơn và chứng từ hoàn cùng lúc · tổng gồm thuế bằng 0 vẫn là một INV/BILL tổng 0'
            }
          ]
        ]
      },
      {
        label: 'Đọc lại trang đơn sau khi xác nhận lại (và ghi sổ chứng từ ròng nếu có)',
        tracks: [
          [
            {
              title: 'Khớp số cuối',
              caption: 'Số lượng = nhu cầu cuối vừa chốt · Đã lập hoá đơn ròng khớp tổng đặt, hết cam và hết nút · Đã giao/Đã nhận theo phiếu kho đã xác nhận, tra từng số hạng ở tab Chứng từ liên quan',
              branch: 'Sửa lượng ngay trên hoá đơn nháp chỉ đổi chính hoá đơn và làm lệch lưới với đơn (cam ở bảng Đơn liên quan) — hai đường gặp nhau ở đơn gốc: đưa đơn về khớp hoá đơn rồi xác nhận lại, hoặc sửa hoá đơn nháp về số cũ là hết lệch'
            }
          ]
        ]
      }
    ],
    diagramNote:
      'Chìa khoá của luồng J: người dùng chỉ chốt số cuối trên đơn (đưa về báo giá → sửa lượng → Xác nhận lại, hệ thống giữ nguyên lịch sử từng dòng), rồi hai trục tự tính lại tách bạch — trục vật lý: huỷ-tính-lại phiếu mở sạch theo nhu cầu ròng so với đã giao/đã nhận thật (thiếu sinh phiếu bổ sung, thừa chờ thì cắt, dưới đã giao sinh phiếu trả nháp chờ kho xác nhận, tồn chỉ đổi khi kho xác nhận); trục hoá đơn: ô Đã lập hoá đơn là phép cộng từng hoá đơn của gia đình so với tổng đặt, lệch thì cam kèm nút Tạo hoá đơn sinh đúng một chứng từ ròng có dấu (thiếu thành INV/BILL bổ sung, thừa thành RINV/RBILL, hỗn hợp vẫn một chứng từ). Sửa tay trên hoá đơn nháp không tự kéo đơn/phiếu theo — điểm xử lý cuối cùng luôn là con số trên đơn gốc.',
    image: {
      src: '/images/tailieu/cap-nhat-so-luong-don-s00001.png',
      caption:
        'Ảnh chụp màn hình thật trang đơn S00001 (tab Chi tiết đơn hàng, số tại thời điểm chụp): ô “Đã lập hoá đơn” của Laptop hiện “25 + 1 + 1 = 27” khớp số đặt 27; của Ram hiện “47 + (-1) + (-2) + (-4) = 40” khớp số đặt 40, cả hai không cam. Mỗi số hạng là một chứng từ liên quan đơn cộng lại theo dấu chuẩn: hoá đơn thường cộng lượng như lưu, chứng từ hoàn phủ định lượng đã lưu của nó (số hạng +1 thứ ba của Laptop đến từ chứng từ hoàn ròng hỗn hợp RINV/2026/12/0003 lưu lượng Laptop −1), hãy luôn tra số hiện tại trên trang đơn khi đối chiếu vì người dùng tiếp tục thao tác sẽ làm số thay đổi.'
    }
  },
  {
    anchor: 'luong-ban-hang-toan-canh',
    title: 'Luồng K, Toàn cảnh nghiệp vụ bán hàng theo tình huống: từ đơn giản đến phức tạp',
    icon: 'tabler-map',
    summary:
      'Toàn bộ mạch bán hàng xếp theo độ khó tăng dần, báo cáo → đơn bán → phiếu giao → hoá đơn → thu tiền, kèm mọi tình huống thay đổi, lập/xoá liên tiếp và huỷ/xoá chứng từ liên quan. Phía mua hàng đối xứng hoàn toàn (đổi giao→nhận, INV→BILL, RINV→RBILL); đọc một lần là biết vì sao từng nút hiện/ẩn và từng con số trên đơn thay đổi thế nào.',
    steps: [
      {
        title: 'Cách đọc trang đơn trước mọi tình huống, 3 cột số và ô “Đã lập hoá đơn”',
        detail:
          'Trên dòng hàng của đơn bán có hai trục số liệu không được đọc lẫn nhau. Trục hoá đơn: ô Đã lập hoá đơn = phép cộng THEO TỪNG HOÁ ĐƠN trong “gia đình” hoá đơn gắn với đơn (hoá đơn thường cộng lượng như lưu, chứng từ hoàn đóng góp theo dấu đã lưu, thường hiện số âm trong ngoặc, chứng từ đã huỷ không tính; tổng sau dấu “=” là tổng hợp có dấu của cả gia đình, không phải số lưu của riêng đơn này). Màu cam của ô và nút Tạo hoá đơn (nút chỉ hiện khi đơn đã xác nhận thành Đơn bán hàng) cùng quyết định bởi MỘT phép so: tổng ròng đó so với TỔNG SỐ ĐẶT của cả gia đình theo từng sản phẩm, lệch bất kỳ chiều nào thì cam + hiện nút, khớp thì hết cam và hết nút. Trục vật lý: cột Đã giao = hàng đã rời kho thật qua phiếu giao đã xác nhận, cột này KHÔNG tham gia phép so trên, không làm ô cam, không làm nút hiện/ẩn. Bằng chứng sống trên S00001: dòng Laptop HP đặt 2, đã giao 0, lưới hoá đơn ròng 2, dòng đó không cam dù đã giao khác hẳn số đặt lẫn đã lập; dòng Dell đặt 32, đã giao 25, lưới ròng 26, cam vì 26 ≠ 32 chứ không vì đã giao 25. Trước khi lưới gia đình tải xong, ô tạm dùng số lưu của riêng dòng và nút dùng thêm trạng thái hoá đơn hiệu lực. Tab Chứng từ liên quan liệt kê từng hoá đơn/phiếu giao để đối chiếu từng số hạng.'
      },
      {
        title: 'Luồng chính từ gốc đơn hàng, hệ thống tự xử lý những gì khi bạn sửa đơn',
        detail:
          'Đây là đường đi chuẩn của mọi giao dịch, mọi thay đổi về số lượng/hàng hoá đều bắt đầu và kết thúc ở ĐƠN, các lớp còn lại tự tính lại theo: (1) Gốc thương mại: báo giá (bán) / yêu cầu báo giá (mua) → Xác nhận thành đơn bán/mua; hệ thống tự sinh phiếu giao/nhập chờ (chỉ dòng hàng lưu kho thường) và, phía giao, tự giữ trước phần tồn tự do hiện có (giữ một phần vẫn là phiếu đã giữ, ô giao mặc định theo số đã giữ). Kho xác nhận phiếu mới đổi tồn kho và số Đã giao/Đã nhận; giao/nhập một phần tự sinh phiếu chờ (backorder) phần còn lại. (2) Sửa đơn thoải mái, bao nhiêu lần cũng được: đưa đơn đã xác nhận về báo giá → sửa số lượng từng dòng (kể cả mặt hàng mới, giảm xuống dưới đã giao/đã nhận) → Xác nhận lại. Mỗi lần xác nhận lại, hệ thống tự tính lại toàn bộ phiếu kho của đơn theo số đặt mới: huỷ các phiếu mở chưa nhập thực rồi tính lại phiếu mới trên nền sạch (kể cả lật chiều giao↔nhập trả), sinh phiếu bổ sung đúng phần chưa bao phủ (tính trên lượng dự kiến sau phiếu trả đang chờ), cắt lượng chờ thừa, sinh phiếu trả NHÁP phần vượt vật lý khi giảm dưới đã giao/đã nhận (kho xác nhận mới nhận lại hàng), và khi còn phiếu đã nhập tay một phần thì gộp các phiếu về ít nhất rồi cấn trừ ròng thường↔trả theo từng sản phẩm. Người dùng không phải tự nhớ đã giao/nhập bao nhiêu hay phiếu nào còn chờ bao nhiêu. Trên lưới dòng: thêm dòng mới nối cuối; tăng/giảm gõ thẳng ô Số lượng (giảm kể cả xuống dưới đã giao/đã nhận/đã lập hoá đơn). Xoá dòng gồm ba trường hợp, dòng chưa có lịch sử xoá hẳn; dòng đã sạch liên kết thật (kể cả phiếu mở chỉ mới giữ chỗ) xoá hẳn và hệ thống huỷ luôn move mở của dòng đó ngay khi Lưu (nhả giữ chỗ, huỷ phiếu nếu hết dòng); dòng còn lịch sử giao/nhập hoặc đã lập hoá đơn không xoá hẳn được, nút xoá đặt lượng về 0 để giữ liên kết và cân bằng bằng chứng từ ròng khi xác nhận lại, còn dòng còn phiếu mở mang số đã nhập tay chưa xác nhận thì bị chặn xoá kèm thông báo nêu số phiếu (huỷ phiếu đó ở trang kho trước). Ô chọn sản phẩm khoá trên dòng có lịch sử để liên kết không bị đứt. (3) Cân bằng tiền bằng nút Tạo hoá đơn ở trang đơn: hệ thống đối chiếu số lượng trên đơn với toàn bộ gia đình hoá đơn đã liên kết (mọi hoá đơn thường cộng lượng như lưu, chứng từ hoàn phủ định lượng đã lưu, đã huỷ không tính, xem mục Cách đọc ngay trên) rồi sau khi sửa lại số đã lập hoá đơn lưu từ chứng từ thật, bấm nút sẽ sinh ĐÚNG MỘT chứng từ ròng theo số dư chính sách của từng sản phẩm (theo số đặt hoặc theo đã giao/đã nhận): thiếu thì hoá đơn bổ sung, vượt thì chứng từ hoàn, vừa thiếu vừa vượt thì một chứng từ có dấu duy nhất (tổng ≥ 0 là hoá đơn, tổng < 0 là chứng từ hoàn). Nhờ đó sửa đơn bao nhiêu lần, qua bao nhiêu đợt cũng tự khép về đúng số cuối đã chốt, không phải huỷ đơn cũ lập đơn mới, không mất lịch sử phiếu/hoá đơn/thanh toán. (4) Sửa hoá đơn nháp chỉ là tính năng PHỤ, rất ít dùng và bị giới hạn có chủ đích: chỉ sửa số lượng/đơn giá/diễn giải và xoá dòng trên hoá đơn/bill còn Nháp, không đổi số trên đơn, không đổi phiếu kho, không đổi tồn; thuế của dòng đã có bị khóa không sửa/bỏ/thêm thuế được, hoá đơn đã có dòng không thêm được dòng hàng mới (muốn đổi thuế/có hàng mới phải sửa trên đơn rồi lập hoá đơn mới từ đơn). Phần chênh do sửa tay hoá đơn vẫn khép lại ở trang đơn bằng chính nút Tạo hoá đơn ở mục (3) hoặc bằng cách sửa số đặt cho khớp rồi xác nhận lại. Phía mua đối xứng toàn bộ (nhận thay giao, BILL/RBILL, giữ chỗ chỉ ở phiếu giao trả mua).'
      },
      {
        title: 'Cập nhật đơn sau khi đưa về báo giá, thêm dòng, tăng/giảm, xoá dòng trên lưới hàng',
        detail:
          'Bốn thao tác trên lưới dòng hàng khi đơn đã về Báo giá (đơn bán) / Yêu cầu báo giá (đơn mua), thao tác nào cũng chỉ đổi số ĐÃ ĐẶT trên đơn; hệ thống chỉ tính lại phiếu kho và hiện lệch hoá đơn khi bạn bấm Xác nhận lại (mục Công thức tính lại phiếu phía dưới). (1) Thêm dòng hàng mới: nút Thêm dòng nối cuối lưới, chọn sản phẩm (đơn giá/thuế tự điền theo sản phẩm, sửa được), nhập số lượng, dòng mới chưa có lịch sử nên sửa/xoá tự do trước khi xác nhận; lượng 0 không được với dòng mới. Xác nhận lại sẽ sinh phiếu giao/nhập cho đúng dòng mới này (khách mua thêm mặt hàng mới đi đường này, hoá đơn đã có dòng không thêm tay được dòng mới). (2) Tăng/giảm số lượng từng dòng: gõ thẳng ô Số lượng rồi Lưu, hoặc sửa xong bấm thẳng Xác nhận (form tự lưu trước khi chuyển trạng thái). Giảm được xuống dưới cả đã giao/đã nhận và đã lập hoá đơn, phần vượt vật lý thành phiếu trả nháp chờ kho xác nhận, phần vượt hoá đơn cân bằng bằng chứng từ ròng ở nút Tạo hoá đơn (xem mục Khép lệch với gia đình hoá đơn phía dưới). (3) Xoá dòng, ba trường hợp: dòng chưa có lịch sử giao/nhập hay hoá đơn thì xoá hẳn khỏi lưới; dòng đã sạch liên kết thật (mọi hoá đơn/phiếu liên quan đã huỷ/xoá, kể cả khi số lưu cũ còn dương) cũng xoá hẳn, và hệ thống huỷ luôn các move mở của dòng đó ngay trong lần Lưu (nhả giữ chỗ, huỷ phiếu nếu hết dòng, phiếu còn dòng khác giữ nguyên phần còn lại), không để phiếu của dòng đã xoá treo mở tới lần xác nhận lại; dòng còn lịch sử giao/nhập/đã lập hoá đơn thì KHÔNG xoá hẳn được (giữ thực thể để liên kết hoá đơn/phiếu còn nguyên), nút xoá đặt lượng về 0 thay thế, xác nhận lại không sinh phiếu cho dòng lượng 0 và phần đã lập hoá đơn cân bằng bằng chứng từ hoàn ròng. Riêng dòng còn phiếu mở mang số đã nhập tay chưa xác nhận (kho đã gõ số thực hiện trên phiếu mà chưa xác nhận) bị chặn xoá hẳn kèm thông báo nêu rõ số phiếu, hãy huỷ phiếu đó ở trang kho trước (nếu số đã nhập là sai) rồi mới xoá dòng, hoặc giữ dòng ở lượng 0. Ô chọn sản phẩm bị khoá trên dòng có lịch sử (không đổi sản phẩm của dòng đã giao/đã lập hoá đơn) để liên kết phiếu/hoá đơn không bị đứt; dòng mới đổi sản phẩm tự do. (4) Đặt lại lượng cũ sau khi sửa nhầm: sửa về đúng số trước đó rồi xác nhận lại, hệ thống huỷ-tính-lại từ nền sạch nên kết quả giống hệt chưa từng sửa, không tích phiếu rác.'
      },
      {
        title: 'Tình huống 1 (đơn giản nhất), Báo giá → Xác nhận thành đơn bán → phiếu giao tự sinh',
        detail:
          'Tạo báo giá → Gửi → Xác nhận: đơn chuyển Đơn bán hàng và hệ thống tự sinh MỘT phiếu giao hàng chờ gồm đúng các dòng hàng lưu kho thường trên đơn, dòng phân mục/ghi chú và dòng tuỳ chọn không sinh dòng giao. Phiếu giao cũng tự giữ chỗ phần tồn tự do hiện có cho từng dòng (xem Tình huống 8). Nếu chưa xác nhận thì chưa có phiếu giao, chưa giao được hàng và chưa có gì để lập hoá đơn từ đơn này.'
      },
      {
        title: 'Tình huống 2, Giao hàng: đủ tồn, thiếu tồn, giao một phần',
        detail:
          'Mở phiếu giao: cột Giữ chỗ cho biết phiếu đang giữ bao nhiêu ở kho nguồn; ô Đã thực hiện mặc định đúng số đã giữ. Giao đủ: Xác nhận phiếu → tồn kho trừ, cột Đã giao trên đơn cộng đúng số giao, hoá đơn chưa hề thay đổi ở bước này. Thiếu tồn một phần: phiếu giữ phần có (vd cần 6, kho 5 → giữ 5), hiện cảnh báo “Không có hàng”; xác nhận mặc định giao 5 và sinh phiếu chờ (backorder) phần thiếu 1. Thiếu toàn bộ: phiếu ở Chờ xử lý giữ 0, chờ hàng về rồi bấm Kiểm tra giữ chỗ. Gõ tay giao quá phần giữ + tồn tự do sẽ bị chặn, hàng về kho là cách duy nhất để giao tiếp phần thiếu.'
      },
      {
        title: 'Tình huống 3, Hoá đơn lần đầu: khi nào nút Tạo hoá đơn hiện, bấm vào sinh ra chứng từ gì',
        detail:
          'Nút Tạo hoá đơn hiện/ẩn hoàn toàn theo phép so lưới hoá đơn với tổng đặt ở mục Cách đọc (khi lưới đã tải; đơn phải đã xác nhận thành Đơn bán hàng), không theo cột Đã giao. Bấm nút mới là lúc hệ thống tính số tiền lập thật: số dư TỪNG dòng của chính đơn đang mở theo chính sách hoá đơn của sản phẩm, theo “đơn đặt” (đa số hàng bán) tính số đặt − đã lập hoá đơn nên lập được cả trước khi giao; theo “đã giao” tính đã giao − đã lập (phía mua: số đặt hoặc đã nhận), sau khi sửa số lưu đã lập từ lưới chứng từ thật. Sinh ĐÚNG MỘT hoá đơn nháp chứa mọi dòng có số dư khác 0 theo mốc đó (dòng khớp mốc không vào chứng từ), chép giá/thuế trên đơn, mở thẳng ở trang Bút toán. Hệ quả cần phân biệt rõ: nút có thể đang HIỆN (lưới lệch tổng đặt) nhưng không lập thêm được gì, khi mọi dòng đã khớp mốc chính sách (vd sản phẩm theo đã giao đã lập đủ phần đã giao nhưng chưa giao hết số đặt). Từ nay nút khóa ngay trên giao diện kèm lý do ở tooltip trong ca đó (hệ thống xem trước số dư theo mốc của từng dòng do máy chủ trả về) thay vì để chờ bấm vào mới báo hết lượng; phần lệch còn lại chỉ là lệch với tổng số đặt nên ô vẫn cam để nhắc theo dõi. Ngược lại nút ẨN chỉ khẳng định lưới ròng đã khớp tổng đặt. Ghi sổ: hoá đơn nhận số INV…, phát sinh công nợ phải thu và (chỉ hàng real_time) giá vốn COGS lúc ghi sổ; tồn kho và Đã giao không hề đổi vì hoá đơn không giao hàng.'
      },
      {
        title: 'Tình huống 4, Thu tiền: trả một phần, trả đủ, đối soát bù',
        detail:
          'Trên hoá đơn đã ghi sổ còn nợ, nút Thanh toán mở sẵn form thu tiền: Đăng ký và ghi sổ một bước vừa ghi sổ vừa đối soát → dải băng chuyển Đang/Thanh toán một phần → Đã thanh toán đủ. Thu nhiều lần thì các chứng từ thanh toán cộng dồn; chỉ khi đối soát thật đã gắn đủ phần còn nợ hoá đơn mới hết nợ (có bút toán tiền đủ mà chưa đối soát vẫn là chưa thanh toán). Chứng từ cũ bị gỡ đối soát (vd sau khi đưa hoá đơn về nháp) dùng lại bằng khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán còn dư cùng khách), hoặc huỷ/xoá chứng từ cũ đã gỡ rồi thu mới.'
      },
      {
        title: 'Tình huống 5, Nhiều lần: giao từng đợt, hoá đơn từng đợt, thêm mãi các hoá đơn liên tiếp',
        detail:
          'Giao 4 rồi giao tiếp 6 (qua backorder/phiếu bổ sung): cột Đã giao nhảy 4 → 10, đây là trục vật lý, không quyết định cam/nút. Lập hoá đơn từng đợt: mỗi lần bấm chỉ lập phần số dư tại thời điểm đó theo mốc của sản phẩm (theo đơn đặt: lập được cả phần chưa giao; theo đã giao: phải giao tiếp mới có thêm số dư để lập), không bao giờ lập trùng phần đã có hoá đơn. Ô Đã lập hoá đơn cộng dồn từng hoá đơn (vd “4” rồi “4 + 6 = 10”); ô hết cam và nút ẩn ĐÚNG KHI tổng ròng đó khớp tổng số đặt của gia đình, bất kể đã giao đủ hay chưa (S00001 dòng HP: đặt 2, giao 0, ròng 2 đã không cam). Muốn biết còn lập được bao nhiêu cho một sản phẩm cụ thể thì đọc số dư theo mốc của nó khi bấm Tạo hoá đơn, không đọc từ cột Đã giao.'
      },
      {
        title: 'Tình huống 6, Nhiều dòng, nhiều sản phẩm trong cùng một lần tạo hoá đơn (kể cả tăng giảm lẫn nhau)',
        detail:
          'Một lần bấm Tạo hoá đơn gói mọi dòng còn số dư khác 0 THEO MỐC CHÍNH SÁCH của từng dòng vào một chứng từ duy nhất kèm lượng có dấu: dòng thiếu thì dương, dòng thừa thì âm. Tổng chứng từ (gồm thuế) dương hoặc bằng 0 → hoá đơn INV/BILL (kể cả tổng bằng 0 vẫn sinh một hoá đơn tổng 0 với hai dòng +1/−1 đối ứng); tổng âm → chứng từ hoàn RINV/RBILL mang dãy số hoàn riêng khi ghi sổ, không bao giờ sinh INV + RINV cùng lúc. Sau khi lập, lưới hoá đơn ròng tiến về tổng đặt của gia đình ở các dòng theo mốc đơn đặt; ở dòng theo mốc đã giao, phần chưa giao vẫn nằm ngoài số dư nên lưới có thể vẫn lệch tổng đặt (ô tiếp tục cam) cho tới khi giao nốt, nút lúc đó khóa kèm lý do theo tooltip (đã khớp mốc) cho tới khi có giao mới tạo thêm số dư để lập.'
      },
      {
        title: 'Tình huống 7, Thay đổi liên tục: sửa số lượng trên ĐƠN nhiều lần (đường chính, xem sâu Luồng J)',
        detail:
          'Đơn đã xác nhận vẫn sửa được: Đưa về báo giá → sửa lượng → Xác nhận lại (nút Xác nhận tự lưu form trước). Hệ thống tự tính lại phiếu kho hướng tới số mới theo đúng công thức ở mục “Công thức tính lại phiếu nhập/xuất” ngay trên mục này (đọc mục đó để biết mỗi lần sửa, phiếu giao/nhập/phiếu trả mới ra sao từ lượng trước, lượng sau và lượng đã giao thật). Sửa liên tiếp giảm→tăng→về cũ→giảm cũng vậy, không tích phiếu rác. Chiều hoá đơn tách bạch: sửa lượng trên đơn KHÔNG tự sửa hoá đơn đã lập, giảm xuống dưới đã lập hoá đơn làm lưới ròng lệch tổng đặt (ô cam, nút hiện) và bấm Tạo hoá đơn mới sinh chứng từ hoàn cân bằng phần thừa. Rào theo dòng: dòng đã có lịch sử giao/hoá đơn khoá ô sản phẩm và không xoá hẳn (nút xoá đặt lượng về 0); dòng đã sạch liên kết thật xoá hẳn được và phiếu mở của dòng được dọn ngay khi Lưu; dòng còn phiếu mở đã nhập tay chưa xác nhận bị chặn xoá hẳn kèm tên phiếu; dòng chưa lịch sử thêm/sửa/xoá tự do (chi tiết ở mục Cập nhật đơn ngay trên).'
      },
      {
        title: 'Công thức tính lại phiếu nhập/xuất theo lượng trước → sau khi cập nhật đơn',
        detail:
          'Mọi lần tính lại phiếu (sửa lượng trên đơn rồi Xác nhận lại, Tình huống 7) dùng chung một phép tính theo từng sản phẩm của từng đơn. Sửa dòng trên hoá đơn nháp không thuộc phép tính này: từ 2026-12-26 sửa dòng hoá đơn chỉ đổi chính hoá đơn, không đổi số lượng trên đơn và không tính lại phiếu nhập/xuất của đơn (xem Tình huống 9). Đặt: Q1 = số lượng trên dòng đơn SAU cập nhật; D = lượng đã giao/đã nhận ròng thật (chỉ phiếu đã xác nhận mới tính; phiếu trả đã xác thực trừ ra, phiếu trả mới ở nháp chưa trừ); P = lượng đang nằm trên phiếu trả NHÁP chưa xác thực; W = lượng đang chờ trên các phiếu mở sạch chưa có lượng thực nhập. Bước 1, huỷ-tính-lại: nếu MỌI phiếu mở của đơn đều chưa có lượng thực nhập (chưa gõ số thực hiện, không lot-line, không dòng đã xong) thì huỷ toàn bộ phiếu mở đó (kể cả phiếu trả nháp, huỷ xong phần P của chúng về 0) và tính lại từ nền sạch: phần còn cần N = Q1 − D. N dương → sinh đúng MỘT phiếu giao/nhập bổ sung nhu cầu N (tự giữ chỗ phần tồn tự do hiện có; giữ thiếu thì phiếu ở Giữ một phần/Chờ xử lý và phần thiếu đi backorder khi xác nhận giao một phần); N âm → sinh phiếu trả NHÁP nhu cầu −N, phân bổ theo từng phiếu gốc đã hoàn thành trừ các phiếu trả trước của chính phiếu gốc đó (kho xác nhận phiếu trả mới cộng/trừ tồn kho và đã giao/đã nhận); N bằng 0 → không còn phiếu mở nào. Ví dụ chuỗi liên tiếp trên cùng một đơn đã giao thật 5: sửa đặt 5→3 thì N = 3 − 5 = −2 → phiếu nhập trả nháp 2; sửa tiếp 3→6 thì phiếu trả nháp 2 (chưa thực nhập) bị huỷ ở bước 1 nên P về 0, N = 6 − 5 = +1 → phiếu giao 1; sửa về 5 thì N = 0 → không phiếu mở; sửa xuống 4 thì N = −1 → phiếu trả nháp 1. Không lần nào cần đếm tay phiếu cũ còn treo bao nhiêu. Bước 2, còn phiếu mở Mang lượng thực nhập (đã gõ số thực hiện nhưng chưa xác nhận): không huỷ gì, đi đường tăng dần: phần cần thêm = Q1 − (D − P) − W (W là lượng chờ còn lại trên các phiếu mở đó, bỏ qua dòng đã huỷ); cắt lượng chờ thừa từ phiếu mới nhất về trước khi thừa; gộp các phiếu mở cùng chiều về ít nhất rồi cấn trừ ròng IN↔OUT theo từng sản phẩm (vd phiếu giao mở 6 và phiếu nhập trả mở 5 cùng mặt hàng cùng địa chỉ → còn đúng phiếu giao 1). Phiếu đã Hoàn thành không bao giờ tham gia tính lại, đã giao/đã xong là quá khứ vật lý, sửa sai bằng phiếu trả mới ở bước N âm chứ không sửa ngược. Nhờ công thức này, người dùng chỉ chốt Q1 trên đơn (sửa lượng trên hoá đơn nháp chỉ đổi chính hoá đơn, không kéo Q1 theo, Tình huống 9): giao tiếp bao nhiêu, cắt chờ bao nhiêu, nhận lại bao nhiêu đều suy ra từ Q1 và lượng đã giao thật, sửa liên tiếp bao nhiêu lần cũng hội tụ về đúng một nhu cầu ròng. Ưu điểm quản lý phiếu của cách tính này: (a) luôn đúng MỘT nhu cầu ròng cho mỗi sản phẩm sau mỗi lần xác nhận, không tích phiếu chờ rác qua nhiều lần sửa, không còn cảnh phiếu cũ demand 5 treo trong khi số đặt mới chỉ còn 3; (b) chiều phiếu tự lật theo dấu ròng (thiếu giao thì phiếu giao, thừa hàng thì phiếu nhập trả) nên nhân viên kho chỉ việc xử lý phiếu đang mở hiện tại; (c) không bao giờ hứa giao/nhập thừa, phần tăng trừ cả lượng đang chờ và phiếu trả nháp chưa xác thực, phần giảm cắt lượng chờ thừa trước khi kho kịp giao nhầm; (d) không mất số liệu kho đã nhập tay, còn phiếu đã gõ số thực hiện chưa xác nhận thì hệ thống giữ nguyên đường tăng dần (cắt/bổ sung/gộp/cấn trừ tại chỗ) thay vì huỷ để tính lại; (e) phiếu trả phần vượt chỉ ở Nháp chờ kho xác nhận, sửa đơn không tự cộng/trừ tồn kho, hàng chỉ rời/kho về kho khi kho thật sự xác nhận phiếu trả; (f) phiếu đã Hoàn thành không bị sửa ngược bao giờ, quá khứ vật lý được giữ nguyên và sửa sai bằng phiếu trả mới, sổ sách truy vết được tới từng phiếu gốc.'
      },
      {
        title: 'Khép lệch với gia đình hoá đơn sau khi xác nhận lại, giữ hoá đơn cũ sinh chứng từ ròng, hoặc huỷ hoá đơn cũ lập gia đình mới',
        detail:
          'Xác nhận lại tự nó CHỈ tính lại phiếu kho (mục Công thức phía trên), nó không tự sinh hoá đơn mới và không tự sửa hoá đơn cũ. Ngay sau xác nhận, trang đơn tự đối chiếu lại số đặt mới với toàn bộ gia đình hoá đơn: lưới ròng lệch tổng đặt ở ô nào thì ô đó cam và nút Tạo hoá đơn hiện ở ô đó, để người dùng chọn một trong hai đường khép lệch tuỳ tình huống. Đường 1, giữ hoá đơn cũ, sinh đúng một chứng từ ròng bổ sung (đường chuẩn khi hoá đơn cũ còn đúng về giá/cơ cấu): bấm Tạo hoá đơn, hệ thống sửa lại số đã lập lưu từ lưới chứng từ thật rồi sinh một chứng từ nháp chứa mọi dòng còn số dư theo mốc chính sách của từng sản phẩm. Ví dụ tăng: đơn đặt Laptop 25, đã giao 25, đã lập hoá đơn 25; khách mua thêm 5 → sửa đơn thành 30, xác nhận lại (phiếu giao bổ sung 5 tự sinh, giữ chỗ theo tồn tự do lúc đó) → ô Đã lập hoá đơn hiện 25 lệch đặt 30 (cam) → bấm Tạo hoá đơn sinh hoá đơn bổ sung đúng +5 Laptop (giá/thuế theo đơn hiện tại), giao 5 qua phiếu bổ sung/backorder khi hàng về và thu tiền phần tăng trên hoá đơn bổ sung, hoá đơn cũ giữ nguyên không đụng. Ví dụ giảm: đơn đặt 25 đã lập hoá đơn 25, hai bên chốt giảm còn 20 → xác nhận lại sinh phiếu nhập trả NHÁP 5 (chờ kho xác nhận nhận lại hàng) → bấm Tạo hoá đơn sinh chứng từ hoàn đúng −5 cân bằng phần đã lập thừa; hoàn tiền trên chứng từ hoàn nếu đã thu thừa. Ví dụ hỗn hợp một lần bấm: Laptop tăng 1 còn Ram giảm 1 (đặt 26/46, lưới thật 25/47) → sinh MỘT hoá đơn có dấu +1/−1 duy nhất, không sinh hoá đơn và chứng từ hoàn riêng lẻ. Đường 2, huỷ/xoá hoá đơn cũ để lập gia đình hoá đơn mới (đường chuẩn khi hoá đơn cũ sai hẳn về cơ cấu/giá/thuế hoặc đã sửa tay nhiều lần thành khó đọc): đưa hoá đơn/bill cũ về Nháp (bước này gỡ đối soát với chứng từ thanh toán liên quan, chứng từ thanh toán giữ nguyên, còn liên kết để đối soát lại) → Hủy → Xoá hẳn (chưa huỷ không xoá được; còn đối soát sống thì phải gỡ trước). Chứng từ rời lưới ngay: ô Đã lập hoá đơn tụt về 0, lệch toàn bộ số đặt hiện tại → bấm Tạo hoá đơn sinh hoá đơn MỚI đúng cơ cấu/giá/thuế trên đơn hiện tại làm gia đình mới duy nhất. Ví dụ: hoá đơn cũ còn sót mặt hàng đã bỏ khỏi đơn kèm giá cũ, đơn hiện tại chỉ còn Laptop 20 đã giao 20, huỷ/xoá hoá đơn cũ rồi Tạo hoá đơn sẽ sinh một hoá đơn sạch Laptop 20 đúng đơn hiện tại, thay vì phải cộng dồn nhiều chứng từ ròng vá víu. Nếu hoá đơn cũ đã thu tiền/đã đối soát đủ: sau khi gỡ đối soát và lập hoá đơn mới, dùng khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn của hoá đơn mới (nút Thêm từng thanh toán còn dư cùng khách/cùng tài khoản phải thu) để gắn lại chứng từ thanh toán cũ vào hoá đơn mới, phần thừa/thiếu xử lý hoàn/thu tiếp trên hoá đơn mới, không mất dấu vết tiền đã thu. Lưu ý cả hai đường đều không tự chạy: hệ thống chỉ hiện lệch (cam + nút) và tính đúng số dư khi bấm, người dùng quyết định giữ hay thay hoá đơn cũ theo tình huống thật.'
      },
      {
        title: 'Tình huống 8, Tranh tồn kho giữa nhiều phiếu: giữ trước được trước, hàng về thì Kiểm tra giữ chỗ',
        detail:
          'Tại thời điểm sinh phiếu, tồn tự do được giữ theo thứ tự phiếu sinh trước giữ trước: hai đơn cùng cần một mặt hàng mà kho chỉ đủ cho một thì phiếu sinh trước giữ được hàng (Sẵn sàng/Giữ một phần), phiếu sinh sau chờ ở Chờ xử lý giữ 0, phần giữ của phiếu trước không bị phiếu sau giao chồng. Hàng về kho tự giữ tiếp ngay: xác nhận phiếu nhập (hoặc phiếu nhập trả) xong, hệ thống tự giữ thêm cho mọi phiếu giao đang mở theo thứ tự cũ nhất trước trong cùng thao tác, không phải mở từng phiếu bấm Kiểm tra giữ chỗ nữa; nút đó trên từng phiếu giao vẫn dùng để giữ lại chủ động khi cần, và danh sách Giao hàng có thêm nút “Kiểm tra giữ chỗ tất cả phiếu giao mở” để xử lý hàng loạt một lần. Huỷ phiếu trước thì phần giữ nhả ngay về tồn tự do và cũng tự giữ tiếp cho phiếu mở kế tiếp; cắt giảm lượng trên đơn cũng nhả phần giữ vượt nhu cầu mới. Nhờ vậy kho không hứa giao cùng một chiếc hàng hai lần. Ví dụ tranh tồn bằng số thật: kho Stock có 5 Laptop Dell (tồn 5, đã giữ 0). Đơn S00013 xác nhận trước cần 3 → phiếu WH/OUT/00026 tự giữ 3/3, trạng thái Sẵn sàng, tồn tự do còn 2. Đơn S00001 cần giao thêm 5 → phiếu WH/OUT/00062 tự giữ phần tự do còn lại là 2/5, dòng ở trạng thái Giữ một phần, phiếu hiện cảnh báo “Không có hàng: chưa giữ đủ (giữ 2/5)”, thông báo này là ĐÚNG chứ không phải lỗi: tổng giữ 3 + 2 = 5 đúng bằng tồn kho, và chiếc thứ 3–5 chưa thuộc về đơn này cho tới khi phiếu trước nhả ra hoặc hàng về. Ba cách phần thiếu được giữ tiếp: huỷ phiếu trước (nhả ngay và tự giữ tiếp cho phiếu kế tiếp), nhập hàng về (xác nhận phiếu nhập xong hệ thống tự giữ thêm cho mọi phiếu giao mở theo thứ tự cũ nhất trước, không cần mở từng phiếu), hoặc bấm Kiểm tra giữ chỗ chủ động trên phiếu (hay nút giữ tất cả phiếu mở ở danh sách Giao hàng). Xác nhận phiếu khi đang giữ 2/5: giao đúng 2 theo ô Đã thực hiện mặc định, phần thiếu 3 đi backorder chờ hàng về rồi giữ tiếp. Với hàng theo dõi lô/serial, giữ chỗ đi theo từng lô theo thứ tự nhập trước xuất trước và từng số serial, ô Đã thực hiện và ô Lot/Serial trên phiếu giao đã điền sẵn đúng phần đã giữ theo lô đó, sửa tay giao quá phần tự do cộng phần giữ của chính dòng lô đó sẽ bị chặn. Phiếu nhập (đường mua) không giữ chỗ vì hàng chưa thuộc kho, chỉ phiếu giao và chuyển nội bộ mới giữ ở kho nguồn. Trong lúc nhiều người/phiên cùng giữ-giao một mặt hàng, hệ thống khoá dòng tồn kho tại thời điểm giữ/giao để hai phiên không cùng đọc một lượng tự do rồi giữ chồng lên nhau.'
      },
      {
        title: 'Tình huống 9, Sửa tay ngay trên hoá đơn nháp: tăng nhầm, tăng có chủ đích, thêm mặt hàng mới',
        detail:
          'Hoá đơn NHÁP sửa được dòng hàng hoá ở tab Chi tiết hoá đơn về số lượng/đơn giá/diễn giải (và xoá dòng): mỗi lần Lưu dòng chỉ đổi chính hoá đơn, tổng/thuế/công nợ tính lại, tồn kho không đổi. Hai thao tác bị khóa ngay từ đầu: thuế của dòng đã có không sửa/xoá/thêm thuế được (gửi lại đúng thuế cũ vẫn qua), và hoá đơn đã có dòng không thêm được dòng hàng mới, vì hệ thống tham chiếu cho phép cả hai trên hoá đơn nháp từ đơn nhưng đơn đứng yên, lệch tiền không có đường bù nào. Sửa dòng trên hoá đơn KHÔNG đổi số lượng trên đơn hàng liên kết và KHÔNG tính lại phiếu nhập/xuất của đơn (từ 2026-12-26 đã gỡ cơ chế tự áp phần thay đổi vào đơn): hoá đơn là chứng từ kế toán, đơn là thoả thuận thương mại, phiếu kho là chứng từ vật lý, ba lớp không viết ngược lên nhau. Hệ quả: sửa tay trên hoá đơn nháp tạo chênh lệch thật với đơn, ô Đã lập hoá đơn trên trang đơn hiện lưới hoá đơn ròng lệch tổng đặt (chữ cam) và nút Tạo hoá đơn hiện; bấm nút đó sinh đúng một chứng từ ròng cân bằng phần chênh theo số dư chính sách của từng sản phẩm. Muốn giao/nhập phần chênh (ví dụ khách mua thêm qua hoá đơn nháp) thì đi đường đơn: đưa đơn gốc về báo giá → sửa số lượng khớp hoá đơn → Xác nhận lại, hệ thống tự tính lại phiếu giao/nhập theo công thức ở mục “Công thức tính lại phiếu nhập/xuất” (Tình huống 7). Muốn có mặt hàng mới hoàn toàn thì thêm dòng đó trên đơn gốc rồi xác nhận lại (sinh phiếu cho dòng mới); hoá đơn lập từ đơn sau đó mới gánh được hàng đó, không thêm tay dòng mới vào hoá đơn đã có dòng. Sửa nhầm rồi sửa lại lượng cũ trên hoá đơn thì hết lệch ngay, không sinh chứng từ nào. Hoá đơn đã ghi sổ không sửa dòng trực tiếp: phải Đưa về nháp trước (xem Tình huống 10); tồn kho vật lý vẫn chỉ đổi khi kho xác nhận phiếu, hoá đơn không bao giờ tự cộng/trừ tồn. Vì sao sửa tự do trên hoá đơn nháp mà hệ thống vẫn không hỏng số liệu: hoá đơn tự cân bằng trong mình (thuế/tổng/công nợ tính lại và kiểm tra khớp từng lần lưu, định giá kho chỉ sinh lúc ghi sổ), số đã lập hoá đơn ở trang đơn luôn được tính lại từ các chứng từ thật của cả gia đình hoá đơn nên không bị số lưu cũ dắt mũi, và mọi lệch với đơn đều hiện ngay bằng chữ cam ở trang đơn kèm nút Tạo hoá đơn để khép lại khi cần, hệ thống không tự sinh chứng từ bù ngược khi chưa có ý định của người dùng. Trường hợp còn giữ như hệ thống tham chiếu: sửa ĐƠN GIÁ trên hoá đơn làm tổng hoá đơn lệch tổng đơn mà không có cảnh báo lượng đi kèm (đối chiếu bằng tổng tiền ở hai trang; không tự sinh chứng từ bù theo giá). Riêng sửa thuế và thêm dòng mới đã được khoá ngay từ đầu (ô thuế của dòng đã có bị khóa, nút Thêm dòng bị khóa khi hoá đơn đã có dòng) vì hệ thống tham chiếu cũng cho phép hai thao tác này nhưng đơn đứng yên, lệch tiền không có đường bù nào; muốn đổi thuế hoặc có hàng mới thì đi đường đơn: sửa thuế/thêm dòng trên đơn rồi xác nhận lại, sau đó lập hoá đơn mới từ đơn mang đúng thuế/hàng đó.'
      },
      {
        title: 'Tình huống 10, Xoá/huỷ hoá đơn: nháp, đã ghi sổ, đã huỷ rồi xoá, lưới và nút tự tính lại',
        detail:
          'Hoá đơn nháp: Hủy để rời lưới ngay (chưa ghi sổ nên không có số chứng từ, không công nợ). Lưu ý Đưa về nháp hoá đơn đã ghi sổ KHÔNG rời lưới, chứng từ nháp vẫn được tính trong phép cộng ở ô Đã lập hoá đơn; chỉ khi đã Huỷ (hoặc Xoá) nó mới bị loại khỏi lưới. Hoá đơn đã ghi sổ muốn bỏ: Đưa về nháp trước, bước này gỡ đối soát với chứng từ thanh toán liên quan (chứng từ thanh toán giữ nguyên, còn liên kết để đối soát lại; giá vốn COGS bị xoá), rồi Hủy, sau đó Xoá hẳn được (chưa huỷ không xoá trực tiếp; dòng còn gắn thanh toán/đối soát sống vẫn bị chặn xoá). Huỷ/xoá xong: chứng từ đó không còn trong phép cộng, lưới ròng tụt đúng phần của nó nên ô cam và nút Tạo hoá đơn hiện lại đúng phần vừa gỡ; số lưu đã lập trên đơn cũng được sửa ngay trong cùng thao tác. Đưa về nháp rồi ghi sổ lại KHÔNG tự gắn lại đối soát cũ: hoá đơn cần gắn lại qua khối “Dư có chưa phân bổ” ở tab Chi tiết hoá đơn (nút Thêm) hoặc Thanh toán mới mới hết nợ.'
      },
      {
        title: 'Tình huống 11, Xoá/huỷ phiếu nhập/giao liên quan đến hoá đơn và đơn',
        detail:
          'Phiếu chưa giao/nhập thực: bấm Hủy phiếu → phần giữ chỗ được nhả về tồn tự do, cột Đã giao không đổi (vì chưa giao). Phiếu đã Hoàn thành: không huỷ/xoá được trên giao diện này (đúng vật lý đã rời kho), sửa sai bằng phiếu TRẢ hàng (Tình huống 12). Hoá đơn liên quan KHÔNG tự đổi khi phiếu bị huỷ: hoá đơn ghi tiền đã thoả thuận, phiếu ghi hàng thật, hai lớp độc lập, nếu hoá đơn bị huỷ/xoá thì lưới hoá đơn ròng tụt đúng phần của nó (ô cam/nút hiện lại nếu lệch tổng đặt) trong khi Đã giao vẫn đứng nguyên để lập lại hoá đơn khác. Huỷ cả đơn: bị chặn khi đã có dòng giao thật (đã giao > 0) hoặc hoá đơn liên kết đã có thanh toán/đối soát. Xoá đơn: chỉ nháp/đã huỷ VÀ không còn phiếu giao chưa huỷ nào gắn với đơn (kể cả phiếu đã giao xong, phiếu DONE không huỷ được trên giao diện này nên đơn có phiếu DONE thực tế không xoá được bằng nút Xoá).'
      },
      {
        title: 'Tình huống 12, Trả hàng thật: từ phiếu giao đã xong tới hoàn tiền/hoàn hoá đơn',
        detail:
          'Khách trả lại hàng: trên phiếu giao đã Hoàn thành bấm Trả hàng → tạo phiếu nhập trả → kho xác nhận phiếu trả mới cộng tồn kho và trừ lượng đã giao trên đơn. Tiền đi theo hoá đơn gốc: phần trả đã được lập hoá đơn trên hoá đơn đã ghi sổ thì lập chứng từ hoàn tường minh cho đúng phần trả đó rồi ghi sổ và thanh toán hoàn tiền/đối soát trên chứng từ hoàn, lưu ý giao diện hoá đơn hiện không còn nút Hoàn trả (đã tạm gỡ 2026-12-25), đường chứng từ hoàn tiền/hàng hiện thực hiện qua nghiệp vụ đảo hoá đơn phía máy chủ; phần trả chưa từng lập hoá đơn thì chỉ cần phiếu trả kho, không sinh chứng từ hoàn vì sẽ trừ trùng lần hai. Giảm lượng trên đơn xuống dưới đã giao thì hệ thống tự sinh sẵn phiếu nhập trả NHÁP đúng phần vượt (Tình huống 7), kho chỉ việc xác nhận nó. Không bao giờ sửa trực tiếp số đã giao trên phiếu đã hoàn thành.'
      },
      {
        title: 'Tình huống 13, Đọc và xử lý các thông báo hay gặp',
        detail:
          'Nút Tạo hoá đơn bị khóa kèm lý do trên tooltip (hoặc khi gọi qua API/BE cũ: thông báo “Hết lượng để lập hoá đơn”): mọi dòng đã khớp mốc chính sách của nó tại thời điểm xem/bấm (theo đơn đặt: đã lập đủ số đặt; theo đã giao: đã lập đủ phần đã giao) theo lưới chứng từ thật, thường gặp nhất là sản phẩm theo đã giao đã lập đủ phần đã giao nhưng lưới vẫn lệch tổng đặt nên ô vẫn cam dù nút đã khóa; giao thêm (hoặc sửa lượng trên đơn/hoá đơn) sẽ có số dư mới để lập. Thiếu tồn khi giao: giảm số giao xuống bằng phần giữ + tồn tự do, phần thiếu đi backorder chờ hàng về. Tạm lệch giữa màu cam và nút: trước khi lưới gia đình tải xong, ô dùng số lưu riêng của dòng còn nút dùng thêm trạng thái hoá đơn hiệu lực, tải lại trang để lưới tải xong thì hai tín hiệu dùng chung một phép so. Còn cam sau khi vừa tạo hoá đơn: tải lại trang đơn để lưới đọc lại chứng từ mới (kể cả hoá đơn còn nháp, nháp vẫn tính trong lưới, chỉ đã huỷ mới bị loại); phiếu trả nháp chưa được kho xác nhận KHÔNG liên quan tới màu cam này vì đó là trục vật lý riêng.'
      },
      {
        title: 'Phía mua hàng đọc thế nào, mọi tình huống trên đều có gương đối xứng',
        detail:
          'Đổi giao→nhận, phiếu giao→phiếu nhập, INV→BILL, RINV→RBILL, đã giao→đã nhận và giữ chỗ không áp dụng (phiếu nhập không giữ chỗ ở kho nhà cung cấp, chỉ ở Chờ xử lý). Vẫn giữ nguyên văn tắc: nhập kho là đường duy nhất tăng tồn, hoá đơn mua không tự nhập hàng; sửa lượng trên đơn mua tự sinh phiếu giao trả phần vượt khi giảm dưới đã nhận; nút Tạo hoá đơn mua sinh một chứng từ ròng theo số dư từng dòng (theo số đặt hoặc theo đã nhận tuỳ sản phẩm); ô Đã lập hoá đơn trên đơn mua cũng là phép cộng từng hoá đơn của gia đình và cam đúng khi lệch tổng đặt. Luồng A kể mạch mua chuẩn, Luồng J kể các ca sửa lượng phía mua bằng số thật.'
      }
    ] as DocWorkflowStep[],
    diagramIntro:
      'Đọc sơ đồ Luồng K từ trên xuống theo số trong vòng tròn: báo giá nháp → đơn bán hàng là đường chính, từ đơn bán rẽ hai trục song song như Luồng B — cột trái phiếu giao/nhập trả đổi tồn kho và đã giao rồi dừng ở kho, cột phải INV/RINV ghi doanh thu/thuế/phải thu và chỉ cột phải đi tiếp xuống thu tiền & đối soát. Ba nút dưới cùng (lặp giao/hoá đơn từng đợt và sửa lượng ở gốc đơn → huỷ/xoá hoá đơn & phiếu → lưới hoá đơn khớp tổng đặt) là đoạn nối tiếp dùng để đọc mọi tình huống thay đổi của luồng, không phải bước bắt buộc phải đi qua sau thu tiền trong từng giao dịch đơn lẻ. Viên nhỏ ↳ của từng nút trỏ đúng tình huống của nút đó trong các mục dưới (T2/T8 giữ chỗ và giao thiếu, T3/T6 hoá đơn và chứng từ ròng, T9 sửa tay hoá đơn nháp, T10/T11 huỷ/xoá, T13 đọc thông báo):',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Báo giá nháp',
              caption: 'khách hàng, dòng hàng, thuế bán — gốc thương mại của mọi giao dịch bán',
              branch: 'Tình huống 1: chưa xác nhận thì chưa có phiếu giao, chưa giao được hàng và chưa có gì để lập hoá đơn từ đơn này'
            }
          ]
        ]
      },
      {
        label: 'Gửi → Xác nhận thành đơn bán hàng',
        tracks: [
          [
            {
              title: 'Đơn bán hàng',
              caption: 'cam kết thương mại với khách hàng, quyết định bán bao nhiêu',
              branch: 'Xác nhận tự sinh MỘT phiếu giao chờ gồm đúng dòng hàng lưu kho thường (dòng phân mục/ghi chú và dòng tuỳ chọn không sinh dòng giao) + tự giữ trước phần tồn tự do hiện có, mở đường lập INV từ đơn · Đã giao/đã lập vẫn sửa lượng được ở gốc đơn: đưa về báo giá → sửa/thêm/bớt/xoá dòng → Xác nhận lại (Tình huống 7, Luồng J)'
            }
          ]
        ]
      },
      {
        label: 'Từ đơn bán đã xác nhận, hai trục chạy song song không chờ nhau',
        trackLabels: ['Trục vật lý · Kho', 'Trục sổ sách · Kế toán'],
        tracks: [
          [
            {
              title: 'Phiếu giao / nhập trả kho',
              caption: 'ô Đã thực hiện mặc định đúng số đã giữ ở kho nguồn · sửa lượng trên đơn rồi xác nhận lại thì hệ thống sinh lại đúng chiều phiếu theo chênh với đã giao thật',
              branch: 'Tình huống 2: giao đủ, thiếu một phần (giữ phần có, giao phần đó, phần thiếu đi backorder), thiếu toàn bộ chờ hàng về bấm Kiểm tra giữ chỗ · Tình huống 8: tranh tồn sinh trước giữ trước, phiếu sau giữ phần tự do còn lại; hàng về tự giữ tiếp cho phiếu mở theo thứ tự cũ nhất trước · Tình huống 12: phiếu đã Hoàn thành sửa sai bằng phiếu trả nhập mới, không sửa ngược'
            },
            {
              title: 'Xác nhận phiếu — hàng ra/vào kho',
              caption: 'chứng từ ghi nhận hàng thực tế: tồn kho giảm khi giao (số đã giao tăng), tăng khi nhập trả (số đã giao giảm) — không tự ghi doanh thu hay phải thu',
              branch: 'Trục vật lý kết thúc tại đây — Đã giao KHÔNG tham gia phép so cam/nút Tạo hoá đơn ở trục hoá đơn'
            }
          ],
          [
            {
              title: 'INV / RINV nháp từ nút Tạo hoá đơn',
              caption: 'một chứng từ nháp duy nhất từ toàn bộ số dư của gia đình đơn hiện tại theo mốc chính sách từng sản phẩm (theo số đặt hoặc theo đã giao), chép giá/thuế trên đơn, mở thẳng ở trang Bút toán',
              branch: 'Tình huống 3: nút hiện/ẩn theo lưới hoá đơn ròng so tổng đặt của gia đình (đơn phải đã là Đơn bán hàng), nhưng số lập thật tính theo mốc từng dòng — nút có thể hiện mà không lập thêm được gì khi mọi dòng đã khớp mốc, khi đó nút khoá kèm lý do ở tooltip · Tình huống 6: nhiều dòng tăng/giảm lẫn nhau vẫn một chứng từ có dấu, tổng gồm thuế ≥ 0 là INV (kể cả tổng 0), < 0 là RINV, không bao giờ sinh INV + RINV cùng lúc'
            },
            {
              title: 'INV đã ghi sổ',
              caption: 'ghi doanh thu, thuế và phải thu, nhận số INV… (chỉ hàng real_time mới sinh giá vốn COGS lúc ghi sổ) — không tự đổi tồn kho hay Đã giao',
              branch: 'Tình huống 9: sửa tay dòng trên hoá đơn NHÁP chỉ là đường phụ bị giới hạn (lượng/đơn giá/diễn giải, xoá dòng; thuế dòng đã có khoá, không thêm dòng mới vào hoá đơn đã có dòng), không đổi đơn/phiếu/tồn — lệch khép lại ở trang đơn bằng nút Tạo hoá đơn hoặc quay về đơn sửa cho khớp'
            }
          ]
        ]
      },
      {
        label: 'Từ INV đã ghi sổ — chỉ trục sổ sách đi tiếp, trục kho đã kết thúc ở tồn kho',
        continueTrack: 1,
        tracks: [
          [
            {
              title: 'Thu tiền & đối soát',
              caption: 'nút Thanh toán trên hoá đơn còn nợ: “Đăng ký và ghi sổ” một bước vừa ghi sổ vừa đối soát, thu nhiều lần cộng dồn',
              branch: 'Tình huống 4: một phần → dải băng cam “Thanh toán một phần”, đủ mới hết nợ — có tiền đủ mà chưa đối soát vẫn là chưa thanh toán · tiền cũ bị gỡ đối soát dùng lại bằng khối “Dư có chưa phân bổ” hoặc thu mới (Luồng H)'
            }
          ]
        ]
      },
      {
        label: 'Lặp nhiều lần và thay đổi liên tục — luôn quay về gốc đơn, mọi trục tự tính lại đúng trục của nó',
        tracks: [
          [
            {
              title: 'Giao/hoá đơn từng đợt & sửa lượng nhiều lần',
              caption: 'Tình huống 5: giao từng đợt Đã giao nhảy theo phiếu, ô Đã lập hoá đơn cộng dồn từng hoá đơn (“4” rồi “4 + 6 = 10”), không bao giờ lập trùng phần đã có hoá đơn · Tình huống 7 + Công thức tính lại: sửa đơn rồi Xác nhận lại huỷ-tính-lại phiếu theo nhu cầu ròng (thiếu bổ sung, thừa vật lý phiếu nhập trả NHÁP chờ kho xác nhận), sửa bao nhiêu lần không tích rác phiếu chờ',
              branch: 'Sửa lượng trên đơn KHÔNG tự sửa hoá đơn đã lập: giảm dưới đã lập làm lưới ròng lệch tổng đặt (cam + hiện nút) rồi bấm Tạo hoá đơn mới sinh chứng từ ròng cân bằng (mục Khép lệch: giữ hoá đơn cũ sinh chứng từ ròng, hoặc huỷ/xoá hoá đơn cũ lập gia đình mới đúng cơ cấu/giá/thuế trên đơn hiện tại)'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Huỷ/Xoá hoá đơn & phiếu — lưới và giữ chỗ tự tính lại',
              caption: 'Tình huống 10: hoá đơn nháp Hủy rời lưới ngay; đã ghi sổ phải Đưa về nháp (gỡ đối soát, chứng từ thanh toán giữ nguyên) → Hủy → Xoá hẳn, lưới ròng tụt đúng phần của nó, cam/nút hiện lại nếu lệch đặt',
              branch: 'Tình huống 11: phiếu chưa giao thực huỷ thì nhả giữ chỗ, Đã giao không đổi; hoá đơn liên quan không tự đổi theo phiếu · huỷ cả đơn bị chặn khi đã giao thật hoặc hoá đơn đã có thanh toán/đối soát; xoá đơn chỉ khi nháp/đã huỷ và không còn phiếu giao chưa huỷ nào'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Lưới hoá đơn khớp tổng đặt',
              caption: 'hết cam, hết nút Tạo hoá đơn (nút ẩn chỉ khẳng định lưới ròng đã khớp tổng đặt của gia đình)',
              branch: 'Đọc thông báo ở Tình huống 13: còn cam sau khi vừa tạo hoá đơn thì tải lại trang để lưới đọc chứng từ mới (nháp vẫn tính trong lưới, chỉ đã huỷ bị loại; phiếu trả nháp chưa xác nhận không liên quan cam vì là trục vật lý riêng) · Phía mua đối xứng toàn bộ: giao→nhận, INV→BILL, RINV→RBILL'
            }
          ]
        ]
      }
    ],
    diagramNote:
      'Chìa khoá của Luồng K: đọc tách bạch hai trục chạy song song từ gốc đơn bán đã xác nhận — trục vật lý (phiếu giao/nhập trả đổi tồn kho và Đã giao, kết thúc khi kho xác nhận phiếu) và trục sổ sách (INV/RINV đổi doanh thu/thuế/phải thu rồi mới đi tiếp xuống thu tiền & đối soát). Màu cam và nút Tạo hoá đơn chỉ so lưới hoá đơn ròng của cả gia đình với TỔNG SỐ ĐẶT, Đã giao không bao giờ quyết định hai tín hiệu này (S00001: đặt 2, giao 0, ròng 2 vẫn không cam khi khớp đặt). Mọi lặp lại theo đợt, sửa lượng nhiều lần ở gốc đơn (huỷ-tính-lại phiếu theo công thức nhu cầu ròng, hoá đơn khép bằng đúng một chứng từ ròng), sửa tay hoá đơn nháp (đường phụ, lệch thì quay về đơn) và huỷ/xoá hoá đơn/phiếu đều tự tính lại đúng trục của nó — không cần cộng tay, không lập chứng từ thừa, không mất lịch sử liên kết của đơn. Phía mua đọc gương đối xứng (nhận thay giao, BILL/RBILL thay INV/RINV).'
  },
  {
    anchor: 'luong-chuyen-kho-noi-bo',
    title: 'Luồng L, Chuyển kho nội bộ: đổi vị trí hàng trong kho, giữ chỗ và liên quan tới giao/nhập/định giá',
    icon: 'tabler-exchange',
    summary:
      'Phiếu kho có ba chiều vận động: phiếu nhập đưa hàng từ nhà cung cấp vào kho, phiếu giao đưa hàng từ kho ra khách, và chuyển kho nội bộ đưa hàng giữa hai vị trí trong kho. Luồng này kể trọn chiều thứ ba: vì sao phải đổi vị trí hàng khi tổng tồn không đổi, cách giữ chỗ ngay khi tạo phiếu, quan hệ tranh chấp tồn với phiếu giao, phân biệt putaway tự động lúc nhập với chuyển tay sau nhập, và vì sao tiền/hoá đơn/định giá đứng yên khi chuyển nội bộ.',
    steps: [
      {
        title: 'Ý nghĩa cốt lõi, đổi nơi lưu, không đổi chủ sở hữu hay tổng tồn',
        detail:
          'Chuyển kho nội bộ chỉ di chuyển hàng BÊN TRONG công ty: hàng vẫn là của công ty, không bán cho ai, không mua thêm từ ai. Vì vậy phiếu này không có đối tác, không gắn đơn mua/đơn bán, không làm thay đổi số đã giao/đã nhận trên đơn, không tạo hoá đơn hay chứng từ thanh toán nào, và không sinh bút toán tại thời điểm xác nhận với các kho nội bộ thông thường. Tổng tồn kho của công ty giữ nguyên từng chiếc, chỉ thay đổi hàng đang nằm ở vị trí nào. Nhu cầu dùng đến nó rất đời thường: hàng vừa nhập vào kho chính nhưng cần tách sang bin/khu vực trữ riêng; hàng để ở bin này nhưng đơn giao lại lấy từ kho nguồn khác; gom hàng về một chỗ để giao/kiểm kê; tách hàng theo khu vực sử dụng; chuyển nhầm vị trí thì chuyển ngược lại. Ngược lại, đừng dùng phiếu này để thay phiếu nhập (hàng từ nhà cung cấp phải vào mới tăng đã nhận trên đơn mua) hay phiếu giao (hàng cho khách phải ra mới tăng đã giao trên đơn bán), chọn nhầm chiều là sai nghiệp vụ dù số tồn cuối cùng có thể trông giống nhau.'
      },
      {
        title: 'Chuẩn bị trước, cần hai vị trí kho nội bộ và hàng phải nằm đúng ở kho nguồn',
        detail:
          'Mỗi vị trí kho nội bộ là một bản ghi kho có loại “nội bộ” trong dữ liệu nền, có thể nằm theo cây cha–con dưới cùng một kho tổng (hiện có WH / Stock và WH / Stock / N12 Putaway Bin, N12 là bin con của Stock, do quản trị khai báo ở dữ liệu nền). Chuyển kho nội bộ chỉ chạy giữa hai vị trí KHÁC nhau, đều là nội bộ. Hàng chỉ giữ/chuyển được từ đúng vị trí nó đang nằm: tồn ở bin con không tự là tồn tự do ở kho cha và ngược lại, nên trước khi tạo phiếu hãy chắc chắn hàng cần chuyển đang có ở kho nguồn (tổng tồn ở Sản phẩm chỉ cho biết công ty còn bao nhiêu, không cho biết ở vị trí nào). Nếu hệ thống chỉ có một kho nội bộ, hộp tạo phiếu hiện cảnh báo vàng ngay, khi đó hãy nhờ quản trị thêm vị trí nội bộ ở dữ liệu nền trước, trang này không có nút tạo kho và không cho chọn cùng kho cho cả nguồn lẫn đích.'
      },
      {
        title: 'Tạo phiếu, giữ chỗ ngay tại kho nguồn, chưa đổi tồn thật',
        detail:
          'Ở danh sách Chuyển kho nội bộ bấm dấu cộng: chọn Kho nguồn và Kho đích (chỉ kho nội bộ), Ngày dự kiến tuỳ chọn (để trống thì lấy thời điểm tạo), thêm từng dòng hàng (sản phẩm + số lượng bắt buộc, diễn giải tuỳ chọn) rồi Tạo phiếu, hệ thống mở thẳng chi tiết phiếu WH/INT/… vừa tạo. Ngay khoảnh khắc tạo này, hàng đã được giữ chỗ tại kho nguồn theo đúng cơ chế phiếu giao: tương quan giữa số cần chuyển và số giữ được quyết định trạng thái, giữ đủ thì phiếu ở Sẵn sàng, giữ một phần thì phiếu vẫn Sẵn sàng nhưng dòng hiện “Giữ một phần” kèm cảnh báo Không có hàng (giữ x/y), chưa giữ được gì thì phiếu ở Chờ xử lý chờ hàng về. Lưu ý giai đoạn này tồn kho CHƯA đổi: hàng vẫn nằm ở kho nguồn, chỉ là phần đã giữ bị “khoá” lại không cho phiếu khác giữ/giao chồng (xem mục tranh giữ chỗ ngay dưới). Muốn đổi kho nguồn/đích hay dòng hàng sau khi tạo thì huỷ phiếu còn mở rồi tạo lại, trang chi tiết không sửa các thông tin đó.'
      },
      {
        title: 'Tranh giữ chỗ với phiếu giao, cùng một quỹ tồn tự do, sinh trước giữ trước',
        detail:
          'Phiếu chuyển nội bộ và phiếu giao cùng lấy từ tồn tự do của ĐÚNG kho nguồn, theo thứ tự sinh phiếu trước giữ trước. Hai hệ quả thực tế: (1) chuyển hàng sang bin/kho khác có thể làm một phiếu giao đang mở bị thiếu giữ (cảnh báo Không có hàng) vì phần tồn tự do ở kho nguồn đã bị phiếu chuyển giữ trước; ngược lại giao hàng xong thì phiếu chuyển chờ phải đợi hàng về mới giữ tiếp được. (2) Hàng đã chuyển vào kho đích sẽ TỰ được giữ tiếp ngay khi phiếu chuyển được xác nhận cho mọi phiếu đang mở cần hàng từ chính kho đích đó (ví dụ phiếu giao lấy hàng từ kho đích), không phải mở từng phiếu bấm Kiểm tra giữ chỗ sau mỗi lần chuyển/nhập hàng về, dù nút Kiểm tra giữ chỗ trên từng phiếu và nút giữ tất cả ở danh sách vẫn dùng được khi cần chủ động. Ca dễ gây nhầm nhất: hàng nằm ở bin con N12 nhưng phiếu giao lấy hàng từ Stock cha, tổng tồn ở Sản phẩm vẫn đủ nhưng tồn tại đúng Stock đã giảm, phiếu giao thiếu giữ là ĐÚNG chứ không phải lỗi; muốn giao thì chuyển hàng từ N12 về Stock trước, xác nhận phiếu chuyển xong hệ thống tự giữ tiếp cho phiếu giao đang mở.'
      },
      {
        title: 'Xác nhận chuyển, tồn đổi vị trí thật, chuyển một phần đi phiếu chờ',
        detail:
          'Ở chi tiết, ô Đã thực hiện mặc định bằng đúng số đã giữ ở kho nguồn (kể cả 0 khi chưa giữ được gì); sửa xuống khi thực chuyển ít hơn. Bấm Xác nhận phiếu: tồn ở kho nguồn giảm và tồn ở kho đích tăng đúng số thực chuyển (tạo vị trí tồn ở đích nếu chưa có), phần đã giữ của chính phiếu được tiêu thụ, phiếu chuyển Hoàn thành. Nếu chỉ chuyển được một phần, bật công tắc tạo phiếu chờ trong hộp xác nhận, phần còn lại thành một phiếu chuyển riêng chờ hàng về rồi chuyển tiếp như bình thường (mở phiếu chờ sẽ thấy nút quay lại phiếu gốc để đối chiếu tổng nhu cầu). Huỷ phiếu còn mở khi không chuyển nữa: phần đã giữ được nhả về tồn tự do và tự giữ tiếp cho phiếu mở kế tiếp theo thứ tự cũ nhất trước. Phiếu đã Hoàn thành là lịch sử vật lý đã ghi: không sửa trực tiếp và không có nút Trả hàng như phiếu nhập/giao, sửa sai bằng cách tạo phiếu chuyển MỚI ngược chiều (nguồn/đích hoán đổi) rồi xác nhận, lịch sử cả hai lần đều tra cứu được.'
      },
      {
        title: 'Hàng theo dõi lot/serial, giữ và chuyển theo từng lô/số ngay từ lúc tạo phiếu',
        detail:
          'Với sản phẩm bật theo dõi lot/serial, phiếu chuyển giữ chỗ theo từng lô ngay khi tạo (thứ tự nhập trước xuất trước) và tới từng số serial một chiếc, giống hệt phiếu giao. Ô Lot/Serial trên phiếu đã điền sẵn các lot/serial phiếu đang giữ; sửa khi cần đổi lot chuyển (serial nhập các số trong đúng một ô, cách nhau bằng dấu phẩy hoặc khoảng trắng). Số thực chuyển không vượt quá phần yêu cầu và không vượt tồn tự do cộng phần giữ của chính dòng tại đúng lot đó ở kho nguồn, gõ tay quá mức này bị chặn cứng kèm thông báo thiếu tồn, hệ thống không cho tồn tại vị trí kho xuống âm bằng phiếu chuyển nội bộ. Dòng có thực chuyển lớn hơn 0 mà thiếu mã lot/serial sẽ bị chặn khi xác nhận.'
      },
      {
        title: 'Putaway tự động khi nhập hay chuyển tay sau nhập, hai đường đưa hàng vào bin',
        detail:
          'Có hai cách hàng vào được bin đích như N12. Cách thứ nhất là quy tắc putaway của dữ liệu nền: khi xác nhận phiếu nhập, hệ thống tự chọn kho đích theo quy tắc đã khai, ưu tiên theo từng sản phẩm, rồi theo danh mục, rồi rule không điều kiện (theo thứ tự đó), nên hàng có thể vào thẳng bin đích ngay lần nhập mà không cần phiếu chuyển nào. Cách thứ hai là chuyển tay sau nhập bằng chính luồng này, dùng khi không có rule khớp, rule đổi sau khi hàng đã nhập, hoặc cần đưa hàng từ một bin/kho sang bin/kho khác vì lý do vận hành phát sinh sau đó. Nói ngắn gọn: putaway là chọn đích LÚC NHẬP (tự động theo cấu hình), còn chuyển kho nội bộ là thao tác chuyển hàng ĐÃ NẰM TRONG KHO (chủ động bằng phiếu). Quy tắc putaway và bản ghi vị trí kho do quản trị khai báo ở dữ liệu nền qua hệ thống cấu hình, trang chuyển kho nội bộ chỉ chọn trong các vị trí đã có.'
      },
      {
        title: 'Tiền, hoá đơn và định giá đứng yên, và ngoại lệ chốt kỳ rất hẹp',
        detail:
          'Vì hàng không ra khỏi công ty và không đổi chủ sở hữu, chuyển nội bộ không phát sinh doanh thu/chi phí, không đổi công nợ và không sinh bút toán định giá tại thời điểm xác nhận, dù sản phẩm thuộc nhóm định giá theo thời gian thực hay định kỳ, phiếu này đều chỉ đổi quant tại hai vị trí kho. Tổng giá trị tồn kho toàn công ty không đổi theo; ở cuối kỳ, hệ thống chốt định giá (closing, Luồng I) có một phần phân loại lại RIÊNG cho trường hợp một vị trí kho tự khai tài khoản định giá riêng khác với tài khoản định giá theo danh mục: chỉ các lệnh chuyển đã hoàn thành trong kỳ của sản phẩm định kỳ mới được phân loại lại giữa các tài khoản trong cùng bút toán chốt. Dữ liệu hiện tại chưa kho nội bộ nào khai tài khoản định giá riêng nên phần này bằng 0, khi đọc báo cáo cuối kỳ thấy không có dòng phân loại kho là đúng dữ liệu hiện tại, không phải thiếu chứng từ. Đừng suy ra “tồn không đổi nên chuyển nội bộ không ảnh hưởng gì”: nó ảnh hưởng đúng thứ cần ảnh hưởng là Tồn theo vị trí, thứ quyết định phiếu giao nào giữ được hàng, dù hai trang Sản phẩm và sổ sách đều không đổi tổng.'
      },
      {
        title: 'Tình huống thường gặp, đọc đúng tín hiệu trên từng trang',
        detail:
          'Tổng tồn ở Sản phẩm đủ nhưng phiếu giao báo Không có hàng: hàng đang nằm ở vị trí khác kho nguồn của phiếu giao (thường là bin con), chuyển hàng về đúng kho nguồn rồi khi xác nhận phiếu chuyển hệ thống tự giữ tiếp cho phiếu giao. Phiếu chuyển mới tạo đã ở Sẵn sàng nhưng chưa thấy tồn ở đích tăng: đúng thiết kế, tạo phiếu chỉ giữ chỗ, tồn chỉ chạy khi Xác nhận phiếu. Chuyển nhầm kho đã Hoàn thành: không sửa trực tiếp được và không có nút Trả hàng, tạo phiếu ngược chiều với nguồn/đích hoán đổi rồi xác nhận. Tốn công tìm theo tên kho ở danh sách không ra kết quả: ô tìm kiếm chỉ khớp theo số phiếu WH/INT… (phiếu không có đối tác), hãy tìm theo số phiếu hoặc lọc theo khoảng ngày dự kiến. Cần chuyển nhưng hộp tạo báo chỉ có một kho nội bộ: nhờ quản trị thêm vị trí kho nội bộ thứ hai ở dữ liệu nền trước khi thao tác.'
      }
    ],
    diagramIntro:
      'Đọc sơ đồ Luồng L từ trên xuống theo số trong vòng tròn: đây là một chuỗi thẳng một cột, không có trục song song — hàng đã nằm trong kho tại kho nguồn → tạo phiếu WH/INT và giữ chỗ ngay → tranh giữ chỗ với phiếu giao cùng kho nguồn → xác nhận chuyển để tồn đổi vị trí thật → giao hàng từ đúng kho chứa hàng → tiền, hoá đơn và định giá đứng yên. Viên nhỏ ↳ dưới từng nút là điểm riêng của nút đó trong luồng này: putaway tự động chọn đích lúc nhập khác với chuyển tay bằng phiếu sau nhập, hàng lot/serial giữ theo từng lô/số ngay khi tạo phiếu, chỉ có một kho nội bộ thì bị báo vàng ngay ở bước tạo, phiếu đã Hoàn thành sửa sai bằng phiếu chuyển ngược chiều mới, và ngoại lệ phân loại lại ở chốt kỳ chỉ khi một vị trí kho tự khai tài khoản định giá riêng:',
    diagramStages: [
      {
        tracks: [
          [
            {
              title: 'Hàng đã nằm trong kho tại kho nguồn',
              caption: 'tổng tồn ở Sản phẩm chỉ cho biết công ty còn bao nhiêu, không cho biết ở vị trí nào — hàng chỉ giữ/chuyển được từ đúng vị trí nó đang nằm',
              branch: 'Hai đường đưa hàng vào bin đích cần phân biệt: putaway là chọn đích LÚC NHẬP tự động theo quy tắc đã khai (ưu tiên theo sản phẩm → theo danh mục → rule không điều kiện), hàng có thể vào thẳng bin ngay lần nhập mà không cần phiếu chuyển; không có rule thì hàng ở kho nhập mặc định rồi mới chuyển tay bằng chính luồng này'
            }
          ]
        ]
      },
      {
        label: 'Chuẩn bị: hai vị trí nội bộ khác nhau (quản trị khai báo ở dữ liệu nền, trang này chỉ chọn trong số đã có)',
        tracks: [
          [
            {
              title: 'Tạo phiếu WH/INT — giữ chỗ ngay',
              caption: 'chọn Kho nguồn → Kho đích khác nhau đều là nội bộ (vd WH / Stock và WH / Stock / N12 Putaway Bin), thêm từng dòng sản phẩm + số lượng bắt buộc rồi Tạo phiếu',
              branch: 'Chưa đổi tồn thật: hàng vẫn ở kho nguồn, phần đã giữ bị khoá không cho phiếu khác giữ/giao chồng · Giữ đủ thì Sẵn sàng, giữ một phần vẫn Sẵn sàng kèm cảnh báo “Không có hàng (giữ x/y)”, chưa giữ được gì thì Chờ xử lý chờ hàng về · Hàng lot/serial: giữ theo từng lô (nhập trước xuất trước) và tới từng số serial ngay khi tạo, ô Lot/Serial đã điền sẵn phần đang giữ'
            }
          ]
        ]
      },
      {
        label: 'Cùng quỹ tồn tự do tại kho nguồn với phiếu giao — sinh trước giữ trước',
        tracks: [
          [
            {
              title: 'Tranh giữ chỗ với phiếu giao đang mở',
              caption: 'phiếu chuyển giữ trước có thể làm phiếu giao thiếu giữ (cảnh báo Không có hàng) vì cùng lấy tồn tự do của ĐÚNG kho nguồn; ngược lại giao xong thì phiếu chuyển chờ phải đợi hàng về mới giữ tiếp được',
              branch: 'Ca dễ nhầm nhất: hàng ở bin con N12 nhưng phiếu giao lấy từ Stock cha — tổng tồn vẫn đủ nhưng tồn tại đúng Stock đã giảm, thiếu giữ là ĐÚNG · Chỉ có một kho nội bộ thì hộp tạo báo cảnh báo vàng: nhờ quản trị thêm vị trí thứ hai ở dữ liệu nền trước'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Xác nhận phiếu — tồn đổi vị trí thật',
              caption: 'ô Đã thực hiện mặc định đúng số đã giữ: trừ tồn nguồn, cộng tồn đích (tạo vị trí tồn ở đích nếu chưa có), tiêu thụ phần giữ của chính phiếu, phiếu Hoàn thành',
              branch: 'Chỉ chuyển một phần + bật công tắc tạo phiếu chờ: phần còn lại thành phiếu chuyển riêng chờ hàng về (mở phiếu chờ thấy nút quay lại phiếu gốc) · Xác nhận xong tự giữ tiếp ngay cho mọi phiếu đang mở cần hàng từ chính kho đích theo thứ tự cũ nhất trước, không phải mở từng phiếu Kiểm tra giữ chỗ · Huỷ phiếu còn mở: phần đã giữ nhả về tồn tự do và tự giữ tiếp cho phiếu mở kế tiếp'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Giao hàng từ đúng kho chứa hàng',
              caption: 'phiếu giao lấy hàng từ kho nguồn của nó: hàng ở bin/kho khác phải chuyển về đúng kho nguồn đó trước, xác nhận phiếu chuyển xong hệ thống tự giữ tiếp cho phiếu giao đang mở',
              branch: 'Chuyển nhầm đã Hoàn thành: không sửa trực tiếp và không có nút Trả hàng như phiếu nhập/giao — tạo phiếu chuyển MỚI ngược chiều (nguồn/đích hoán đổi) rồi xác nhận, lịch sử cả hai lần đều tra cứu được'
            }
          ]
        ]
      },
      {
        tracks: [
          [
            {
              title: 'Tiền, hoá đơn và định giá đứng yên',
              caption: 'không đối tác, không gắn đơn mua/bán, không đổi Đã giao/Đã nhận, không hoá đơn/thanh toán, không bút toán định giá lúc xác nhận ở cả periodic lẫn real_time — tổng tồn và tổng giá trị tồn toàn công ty không đổi, chỉ phân bổ theo vị trí đổi',
              branch: 'Ngoại lệ cuối kỳ rất hẹp: closing (Luồng I) phân loại lại riêng giữa các tài khoản khi một vị trí kho tự khai tài khoản định giá khác chuẩn danh mục, chỉ tính các lệnh chuyển đã hoàn thành trong kỳ của hàng periodic — dữ liệu hiện tại chưa kho nào khai riêng nên phần này bằng 0 · Đừng dùng phiếu này thay phiếu nhập/phiếu giao: chọn nhầm chiều là sai nghiệp vụ dù số tồn cuối có thể trông giống nhau'
            }
          ]
        ]
      }
    ],
    diagramNote:
      'Chìa khoá của Luồng L: chuyển kho nội bộ đổi VỊ TRÍ chứ không đổi chủ sở hữu, tổng tồn, tiền hay hoá đơn — hàng vào bin đích có hai đường khác nhau (putaway tự động chọn đích lúc nhập theo quy tắc sản phẩm → danh mục → không điều kiện, khác chuyển tay hàng đã nằm trong kho bằng phiếu WH/INT). Tạo phiếu là giữ chỗ ngay tại kho nguồn từ cùng quỹ tồn tự do với phiếu giao theo thứ tự sinh trước giữ trước (kể cả theo từng lot/serial ngay khi tạo), chỉ khi Xác nhận phiếu tồn nguồn mới trừ và tồn đích mới cộng, rồi hệ thống tự giữ tiếp cho mọi phiếu mở cần hàng từ kho đích. Vì vị trí tồn quyết định trực tiếp phiếu giao nào giữ được hàng, mọi tranh chấp giữ chỗ phải đọc theo tồn tự do tại ĐÚNG kho nguồn chứ không theo tổng tồn trên Sản phẩm; phiếu đã Hoàn thành sửa sai bằng phiếu chuyển mới ngược chiều.'
  }
]

export const SETUP_STEPS: DocStep[] = [
  { title: 'Bước 1, Hệ thống tài khoản & tiền tệ', detail: 'Kiểm tra danh mục Hệ thống tài khoản đã có đủ tài khoản dùng cho doanh nghiệp và Hệ thống tiền tệ đã có VND/USD trước khi phát sinh chứng từ.' },
  { title: 'Bước 2, Sổ nhật ký & thuế', detail: 'Tạo đủ các sổ: bán hàng, mua hàng, tiền mặt, ngân hàng, tổng hợp với đúng loại và tài khoản mặc định, trong đó có sổ nhật ký lương sẽ gắn vào Cấu trúc lương ở Bước 6; khai báo các mức thuế bán/mua sẽ dùng trên đơn hàng.' },
  { title: 'Bước 3, Danh mục & sản phẩm', detail: 'Dựng cây Danh mục sản phẩm kèm cấu hình kế toán mặc định, rồi khai báo từng Sản phẩm với giá bán, giá vốn, thuế bán/mua và cờ theo dõi tồn kho/lô-serial.' },
  { title: 'Bước 4, Cơ cấu tổ chức & hồ sơ nhân viên', detail: 'Dựng cây Phòng ban, các Loại nhân viên và Vị trí công việc (gắn phòng ban cùng công ty) trước; sau đó khai báo hồ sơ Nhân viên và gắn đủ ba ô này ở tab Công việc. Riêng danh mục đối tác (khách hàng/nhà cung cấp) hiện chưa có màn hình riêng trên giao diện, dữ liệu này do quản trị hệ thống khai báo; nếu không chọn được đối tác trên đơn hàng, hãy liên hệ quản trị thay vì tìm nút tạo mới ở nơi khác.' },
  { title: 'Bước 5, Khung thời gian làm việc & nghỉ', detail: 'Dựng Lịch làm việc cho từng nhóm nhân viên, mỗi dòng gắn một Loại thời gian, rồi gắn lịch vào hồ sơ của từng người ở tab Chấm công & Nghỉ phép. Tiếp đó khai báo các Loại thời gian: loại làm việc/tăng ca cho chấm công, các loại nghỉ (bật “Chọn được khi tạo đơn nghỉ” và khai kiểu duyệt/yêu cầu phân bổ ở tab Ngày nghỉ). Với loại nghỉ yêu cầu phân bổ, cấp quỹ đầu tiên ở Phân bổ ngày nghỉ và duyệt tới Đã duyệt.' },
  { title: 'Bước 6, Bộ máy tính lương', detail: 'Dựng theo thứ tự phụ thuộc (xem Luồng F): Nhóm quy tắc lương → Cấu trúc lương (gắn sổ nhật ký lương ở Bước 2) → Quy tắc lương gắn vào cấu trúc ở tab Quy tắc lương. Cuối cùng quay lại hồ sơ nhân viên gắn cấu trúc vào tab Lương & Hợp đồng, từ đây Chấm công, đơn nghỉ và Phiếu lương có đủ dữ liệu nền để chạy một kỳ hoàn chỉnh.' }
]

export const GLOSSARY: { term: string; meaning: string }[] = [
  { term: 'RFQ', meaning: 'Request for Quotation, yêu cầu báo giá nháp phía mua, trước khi xác nhận thành đơn mua.' },
  { term: 'Đơn mua hàng / Đơn bán hàng', meaning: 'Chứng từ đã xác nhận, làm căn cứ sinh phiếu kho (nhập/giao) và hoá đơn (BILL/INV).' },
  { term: 'BILL / INV', meaning: 'Hoá đơn mua hàng (vendor bill, in_invoice) và hoá đơn bán hàng (customer invoice, out_invoice). Về bản chất đều là chứng từ kế toán mở ở trang Bút toán.' },
  { term: 'Backorder', meaning: 'Phiếu kho chờ được tạo tự động khi xác nhận phiếu với số lượng thực hiện một phần, chứa phần còn lại chưa nhập/giao.' },
  { term: 'Đối soát (reconcile)', meaning: 'Thao tác gắn một khoản tiền cụ thể của chứng từ thanh toán vào một dòng công nợ/phải trả đối ứng (một Nợ, một Có) để trừ nợ qua lại. Chỉ sinh từ hành động chủ động (đăng ký thanh toán, nút Thêm trong khối dư chưa phân bổ trên trang hoá đơn/phiếu, đối soát tay, sao kê), ghi sổ/xác nhận chứng từ không bao giờ tự đối soát. Mỗi lần gắn, “còn nợ” của cả hai dòng giảm đúng bằng số gắn; gắn đủ hết thì dòng đóng kín. Nhờ cộng dồn theo từng lần gắn như vậy nên một hoá đơn/phiếu trả bằng nhiều chứng từ và một chứng từ trả nhiều hoá đơn đều là cùng một cơ chế, chỉ phiếu lương mỗi chứng từ gắn đúng một phiếu (Luồng H bước 7).' },
  { term: 'Còn nợ (residual)', meaning: 'Phần chưa đối soát của một dòng công nợ/phải trả tại thời điểm đọc: giá trị dòng trừ các khoản đã đối soát thật trên dòng đó. Áp cho mọi phía: Còn phải thu/Còn phải trả của hoá đơn, còn phải trả lương trên dòng 334* của bút toán lương SLR, và phần dư còn áp tiếp được trên dòng công nợ của chính chứng từ thanh toán. Hệ thống suy số này tại thời điểm đọc từ các đối soát còn sống nên luôn khớp chứng từ, có tiền vào sổ mà chưa đối soát thì còn nợ chưa giảm.' },
  { term: 'Phần dư chưa phân bổ', meaning: 'Phần tiền đã ghi sổ trên một chứng từ thanh toán nhưng chưa gắn hết vào hoá đơn/phiếu nào: khách trả trước/tạm ứng chưa gắn, trả thừa hoá đơn trước còn sót, kỳ lương trước trả thừa cho nhân viên, hoặc khoản cũ bị gỡ đối soát sau khi sửa chứng từ đích (Luồng H). Phần dư hiện ở khối “Dư có chưa phân bổ” (hoá đơn bán/phiếu lương) hoặc “Dư nợ chưa phân bổ” (hoá đơn mua) ngay trên trang chứng từ đích kế tiếp cùng đối tác, kèm số sẽ áp = phần nhỏ hơn trong (dư tiền, còn nợ của chứng từ đích); bấm Thêm áp một phần khi thừa, phần còn lại ở lại trên chứng từ tiền chảy tiếp sang chứng từ đích sau nữa. Tạo chứng từ mới vượt còn nợ thì bị chặn, nhưng phần dư cũ đã vào sổ thì khối dư không chặn theo độ lớn.' },
  { term: 'Thanh toán gộp (nhiều hoá đơn một chứng từ)', meaning: 'Một chứng từ thanh toán trả nhiều hoá đơn cùng một đối tác và cùng chiều thu/chi bằng các dòng phân bổ riêng (mỗi dòng điền sẵn còn nợ của hoá đơn đó, sửa xuống khi trả một phần), chứng từ vẫn chỉ một dòng tiền tổng và một dòng công nợ tổng trên bút toán, tiền chia vào từng hoá đơn theo đúng dòng phân bổ. Chỉ áp cho hoá đơn; phiếu lương mỗi chứng từ gắn đúng một phiếu (dù một phiếu trả dần nhiều chứng từ và trả hàng loạt nhiều phiếu cùng lúc vẫn được, chứng từ tách riêng từng phiếu). và Luồng H bước 7.' },
  { term: 'Bút toán lương (SLR) và dòng phải trả 334*', meaning: 'Phiếu lương là chứng từ nghiệp vụ nhân sự; bút toán lương SLR là chứng từ kế toán mà phiếu sinh ra khi tính/xác nhận. Trên SLR, các dòng Có 334* là phần công ty còn phải trả (thực nhận trả nhân viên qua 3341 và các khoản phải trả khác theo cấu trúc lương), chứng từ thanh toán lương ghi Nợ đúng các tài khoản 334* đó để đối soát đóng nợ. Một chứng từ có thể ghi Nợ nhiều tài khoản 334* của cùng một phiếu, nhưng không gộp nhiều phiếu trong một chứng từ. Trạng thái đã trả của phiếu suy từ các dòng 334* này còn mở hay đã đóng kín, hiển thị ở header phiếu và cột Thanh toán, không phải dải băng trên bút toán như hoá đơn.' },
  { term: 'Đối soát một phần (của chứng từ thanh toán)', meaning: 'Nhãn ở cột Đối soát của Chứng từ thanh toán khi chứng từ đã gắn một phần tiền vào hoá đơn/phiếu nhưng dòng công nợ của nó vẫn còn dư áp tiếp được cho chứng từ đích sau cùng đối tác, phân biệt với Đã ghi sổ (vòng đời chứng từ tiền) và Đã đối soát (không còn dư). Chi tiết chứng từ hiện số đã đối soát/tổng số/dư còn lại cùng đường áp tiếp (khối dư trên trang hoá đơn/phiếu hoặc). Ví dụ: lệnh thu 63.700.000 đã gắn 58.300.000 vào hoá đơn đầu thì hiện Đối soát một phần với dư 5.400.000, không phải Đã đối soát.' },
  { term: 'Lưu trữ', meaning: 'Ngừng dùng một bản ghi bằng thùng rác ở trang danh mục mà không xoá hẳn: bản ghi ẩn khỏi mặc định và khỏi các ô chọn chứng từ mới, bật xem đã lưu trữ là thấy lại, lịch sử chứng từ cũ vẫn nguyên vẹn. Ở danh sách, trạng thái lưu trữ hiện là “false” còn đang dùng là “true”.' },
  { term: 'Wordmark trạng thái', meaning: 'Thanh/khối hiển thị trạng thái kiểu Odoo: ở chi tiết là thanh nhiều đoạn cho thấy vị trí vòng đời hiện tại; ở danh sách là một khối chữ nhật nhỏ ôm sát nhãn trạng thái của dòng.' },
  { term: 'Ghi sổ (post) / Đưa về nháp (draft)', meaning: 'Ghi sổ là khoá chứng từ thành sổ chính thức và cấp số. Đưa về nháp mở lại để sửa, nhưng xử lý đối soát khác nhau theo loại chứng từ: với hoá đơn INV/BILL và phiếu lương, đối soát với chứng từ thanh toán liên quan bị gỡ trước khi về nháp (chứng từ thanh toán giữ nguyên, còn liên kết để Đối soát lại sau khi ghi sổ/xác nhận lại); với bút toán tay/bút toán thanh toán ở trang Bút toán, đối soát cũ vẫn giữ cho tới khi sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát. Ghi sổ/xác nhận lại không bao giờ tự gắn lại đối soát, xem Luồng H.' },
  { term: 'Tính lại phiếu lương (Compute)', meaning: 'Nút máy tính ở chi tiết phiếu lương NHÁP: hệ thống sinh lại ngày công, dòng lương và bút toán lương nháp theo chấm công/hồ sơ hiện tại. Chỉ áp dụng khi phiếu Nháp và bút toán lương chưa ghi sổ/chưa đối soát ra ngoài; phiếu Đã duyệt/Đã trả phải Đưa về nháp trước. Tính lại không tự xác nhận phiếu, sau đó vẫn phải Xác nhận (về Đã duyệt), rồi gắn tiền bằng khối Dư chưa phân bổ/Thanh toán mới về Đã trả. Xem Luồng H.' },
  { term: 'Đã duyệt (validated) ≠ Đã trả (paid)', meaning: 'Trên phiếu lương là hai lớp khác nhau: Đã duyệt là vòng đời chứng từ (đủ điều kiện trả, bút toán lương đã ghi sổ); Đã trả là lớp thanh toán khi dòng phải trả 334* đã được đối soát đóng trọn bằng chứng từ thanh toán lương. Phiếu trả một phần vẫn là Đã duyệt ở wordmark, cột Thanh toán hiện “Trả một phần”. Xác nhận phiếu không tự nhảy Đã trả dù còn sót đối soát cũ, xem Luồng H.' },
  { term: 'Trạng thái thanh toán suy từ đối soát', meaning: 'Cách ERP xác định Chưa thanh toán/Thanh toán một phần/Đã thanh toán: suy tại thời điểm đọc từ các đối soát thật còn sống trên dòng phải thu/phải trả (hoá đơn) hoặc 334* (phiếu lương), không tin một cờ “đã trả” đặt tay độc lập. Hệ quả: có tiền mà chưa đối soát vẫn là chưa thanh toán; gỡ đối soát thì tụt về chưa/một phần ngay; ghi sổ/xác nhận lại không tự gắn tiền. Khác hệ thống tham chiếu là trạng thái thanh toán là trường riêng có thể lệch với bút toán, ở ERP ba nơi (dải băng hoá đơn, cột Thanh toán của phiếu, bảng Thanh toán liên quan) luôn khớp chứng từ kế toán.' },
  { term: 'Đã gỡ đối soát', meaning: 'Trạng thái của chứng từ thanh toán đã ghi sổ nhưng các đối soát với hoá đơn/phiếu của nó đã bị gỡ (thường sau khi hoá đơn/phiếu đưa về nháp, hoặc khi sửa số liệu nhạy cảm trên bút toán thanh toán). Chứng từ vẫn tồn tại và còn liên kết với chứng từ nợ để Đối soát lại: đường chuẩn là nút Thêm trong khối dư chưa phân bổ ngay trên trang hoá đơn/phiếu đích sau khi ghi sổ/xác nhận lại, màn Đối soát tay chỉ là đường dự phòng cho cặp dòng khác; ở Chứng từ thanh toán hiện nhãn “Đã gỡ đối soát” kèm nút Xoá khi không còn đối soát sống. Đừng nhầm với Đã huỷ: tiền vẫn trong sổ, chỉ là chưa gắn vào nợ nào, khoản đã gỡ đủ điều kiện sẽ tự hiện lại ở khối dư của đúng chứng từ đích đó để bấm Thêm dùng lại, hoặc xoá hẳn nếu bỏ hẳn.' },
  { term: 'Định giá tồn kho periodic / real_time', meaning: 'Hai chế độ ghi giá trị tồn kho vào tài khoản 152 đặt theo Danh mục sản phẩm: periodic (định kỳ cuối kỳ), nhập/bán không sinh dòng 152/COGS giữa kỳ, hoá đơn mua ghi chi phí 632, 152 chỉ về đúng tồn thật sau closing; real_time (theo thời gian thực), hoá đơn mua ghi Nợ 152 ngay, hoá đơn bán sinh COGS Nợ 632/Có 152 lúc Ghi sổ. Tồn kho SỐ LƯỢNG ở cả hai chế độ chỉ đổi qua phiếu nhập/giao đã xác nhận, không qua hoá đơn. Xem Luồng I.' },
  { term: 'COGS (giá vốn hàng bán)', meaning: 'Cặp dòng giá vốn trên hoá đơn bán real_time lúc ghi sổ: Nợ 632/Có 152 với lượng theo hoá đơn. Ở nháp chưa có COGS; nhánh periodic không có COGS trên hoá đơn mà giá vốn hội tụ qua closing cuối kỳ. Đưa hoá đơn về nháp xoá COGS; chứng từ hoàn trả đảo chiều COGS lúc ghi sổ.' },
  { term: 'Closing tồn kho / Bút toán chốt STJ', meaning: 'Bước cuối kỳ so giá trị tồn thật (tồn × giá vốn) với số dư đã ghi sổ trên 152 theo từng tài khoản và sinh bút toán chốt STJ hai dòng đúng phần chênh (thường Nợ 152/Có 632), đã ghi sổ và kiểm tra được ở Bút toán. Trên ERP hiện chưa có nút trên giao diện, quản trị chạy đường chốt kỳ phía máy chủ (dryRun xem trước) theo Luồng I; chạy lại cùng ngày chênh bằng 0 nên không sinh bút toán trùng. Closing là đối chiếu cuối kỳ, không phải khoá dữ liệu.' },
  { term: 'Chuyển kho nội bộ (WH/INT)', meaning: 'Phiếu kho đổi vị trí hàng giữa hai kho nội bộ trong cùng công ty: không đối tác, không đơn gốc, không hoá đơn/thanh toán đi kèm. Tạo phiếu là giữ chỗ ngay ở kho nguồn; xác nhận phiếu mới trừ tồn nguồn và cộng tồn đích, tổng tồn công ty không đổi, chỉ phân bổ theo vị trí đổi. Phiếu đã Hoàn thành không Trả hàng/sửa trực tiếp: đảo chiều bằng phiếu chuyển mới ngược chiều. Xem Luồng L.' },
  { term: 'Kho nội bộ / Vị trí kho (stock_location)', meaning: 'Từng vị trí lưu hàng trong hệ thống (ví dụ WH / Stock và WH / Stock / N12 Putaway Bin), phân biệt với kho tổng, nhiều vị trí nội bộ có thể nằm dưới cùng một kho tổng/theo cây cha-con. Tồn được giữ/giao/nhập/chuyển theo ĐÚNG vị trí của từng quant: hàng ở bin con không tự là tồn tự do của kho cha. Vị trí kho do quản trị khai báo ở dữ liệu nền (trang Chuyển kho nội bộ chỉ chọn trong số vị trí nội bộ đã có).' },
  { term: 'Putaway (đưa hàng vào đúng bin khi nhập)', meaning: 'Quy tắc tự chọn kho đích con khi xác nhận phiếu nhập: theo sản phẩm → theo danh mục → không điều kiện (theo thứ tự ưu tiên đó). Có quy tắc thì hàng nhập có thể vào thẳng bin (ví dụ N12) thay vì ở kho nhập mặc định; không có quy tắc thì hàng ở kho nhập rồi chuyển nội bộ bằng tay khi cần. Putaway là chọn đích lúc nhập, khác phiếu chuyển nội bộ là thao tác chuyển hàng đã nằm trong kho sau đó.' },
  { term: 'Cảnh báo lượng hoá đơn', meaning: 'Cách ERP báo lệch giữa hoá đơn và đơn theo TỔNG ĐẶT (ERP tự thêm, hệ thống tham chiếu không có), hai nơi duy nhất: (1) trên trang Hoá đơn, dòng của đơn bị lệch số đặt trong bảng Đơn liên quan hiện chữ cam cả hàng (bấm dòng mở đơn để đưa về báo giá sửa lượng); (2) trên trang Đơn, ô Đã lập hoá đơn hiện chữ cam khi lưới hoá đơn ròng của gia đình lệch tổng số đặt của gia đình ở bất kỳ chiều nào. Cả hai đều chỉ so hoá đơn với số đặt, không so với đã giao/đã nhận (đã giao thuộc trục phiếu kho, không quyết định màu cam/nút Tạo hoá đơn). Thuần hiển thị: không chặn Lưu/Ghi sổ, không đổi tồn kho. Giao diện hiện không còn dòng chữ cảnh báo hay nút tạo đơn bổ sung ngay trên hoá đơn (đã gỡ 2026-12-25), sửa dòng trên hoá đơn nháp chỉ đổi chính hoá đơn, số lượng trên đơn và phiếu nhập/xuất của đơn không đổi theo hoá đơn (từ 2026-12-26 đã gỡ cơ chế tự áp phần thay đổi vào đơn), lệch khép lại ở trang đơn bằng nút Tạo hoá đơn; sửa trên đơn rồi Xác nhận lại là đường chuẩn khi muốn đơn làm gốc thay đổi (Luồng K Tình huống 9). BE vẫn tính quantityWarnings và giữ endpoint tạo đơn bổ sung cho đường API/nội bộ. Lệch với đã giao/đã nhận không còn tô cam (tiến độ giao/nhập bình thường khi đơn↔hoá đơn khớp), nhưng vẫn là số dư theo mốc của sản phẩm theo chính sách đã giao/đã nhận khi bấm Tạo hoá đơn. Cảnh báo này chỉ so số lượng: lệch tiền do sửa ĐƠN GIÁ trên hoá đơn không thuộc cảnh báo này (đối chiếu tổng tiền giữa trang hoá đơn và trang đơn; riêng sửa thuế đã bị khóa nên không phát sinh lệch thuế) và hệ thống giữ mức không tự xử lý như hệ thống tham chiếu, không tự sinh chứng từ bù theo giá và không tự thêm mặt hàng mới vào đơn (thêm mặt hàng mới vào đơn bằng thao tác tay trên đơn khi cần). Xem Cách đọc trang đơn ở Luồng K.' },
  { term: 'STT', meaning: 'Số thứ tự hiển thị của dòng trong bảng (đếm theo trang), không phải mã định danh của bản ghi.' },
  { term: 'Khoá ngày (lock-date)', meaning: 'Rào chặn phía hệ thống không cho ghi sổ vào ngày đã khoá, lỗi sẽ được hiện nguyên văn ở dòng đỏ dưới header khi vi phạm.' },
  { term: 'Ánh xạ thuế theo đối tác', meaning: 'Khi lưu đơn/hoá đơn, thuế (và tài khoản) trên dòng có thể tự đổi sang mức tương đương theo cấu hình của khách hàng/nhà cung cấp đó. Thấy thuế “bị đổi” sau khi lưu là đúng quy tắc này, không phải lỗi, kiểm tra lại cấu hình đối tác nếu mức thuế sau đổi là không mong muốn.' },
  { term: 'Xuống chứng từ gốc', meaning: 'Bấm vào dòng lá của báo cáo (dòng có mã toàn chữ số, trừ mã 0) để mở danh sách bút toán cấu thành số liệu của dòng đó, dùng để tự kiểm chứng tận chứng từ.' },
  { term: 'Chứng từ hoàn trả (refund)', meaning: 'Chứng từ đảo ngược một hoá đơn đã ghi sổ (bán: out_refund, mua: in_refund) dùng khi phải hoàn tiền/hàng sau khi hoá đơn đã chốt. Phiếu trả hàng ở kho chỉ giải quyết hàng; hoàn trả hoá đơn là việc riêng, hiện chưa có màn hình/nút hoàn trả trên giao diện, cần xử lý qua quản trị/kế toán theo quy trình của doanh nghiệp. Hoá đơn đóng kín bằng hoàn trả hiện trạng thái “Đã đảo chiều”, phân biệt với “Đã thanh toán” bằng tiền.' },
  { term: 'Tồn kho dự kiến', meaning: 'Số còn lại gồm cả hàng sắp nhập trừ hàng sắp xuất theo các phiếu kho chưa xác nhận, khác “hiện có” là hàng thật đã ghi sổ kho. Xem ở tab Tồn kho của Sản phẩm.' },
  { term: 'Hồ sơ lương của nhân viên', meaning: 'Nhóm thông tin lương trên hồ sơ nhân viên (mức lương, loại lương, ngày hiệu lực, cấu trúc lương, ngân hàng trả), điều kiện để lập phiếu lương. “Hợp đồng” trên giao diện là các trường này, không có màn hình hợp đồng riêng.' },
  { term: 'Lot / Serial', meaning: 'Mã lô và số sê-ri của hàng hoá theo dõi riêng theo từng đơn vị: nhập khi xác nhận phiếu kho với sản phẩm bật theo dõi lot/serial; hàng theo lô nhập một mã lô cho dòng, hàng theo số sê-ri nhập các số trong đúng một ô của dòng, cách nhau bởi dấu phẩy hoặc khoảng trắng (mỗi số ứng với một sản phẩm).' },
  { term: 'GRNI', meaning: 'Hàng đã nhập kho nhưng chưa có hoá đơn mua (goods received not invoiced), cuối kỳ trích trước chi phí/tồn kho tương ứng để số liệu khớp. Hiện chưa có màn hình trên giao diện.' },
  { term: 'Landed cost', meaning: 'Chi phí mua hàng nhập thêm (vận chuyển, bảo hiểm…) được phân bổ vào giá trị hàng nhập. Hiện chưa có màn hình trên giao diện.' },
  { term: 'Đặt cọc (down payment)', meaning: 'Khoản tạm ứng cho nhà cung cấp hoặc nhận trước từ khách hàng, sau đó khấu trừ vào hoá đơn cuối. Hiện chưa có màn hình trên giao diện.' },
  { term: 'Cấu trúc lương', meaning: 'Bộ công thức tính lương áp dụng cho một nhóm nhân viên: một tập quy tắc lương có thứ tự, kèm loại cấu trúc, sổ nhật ký lương để hạch toán và phạm vi áp dụng theo quốc gia/loại nhân viên. Lập phiếu lương là chạy bộ công thức này trên dữ liệu của kỳ.' },
  { term: 'Quy tắc lương', meaning: 'Một dòng thu nhập/khấu trừ trên phiếu lương với điều kiện và cách tính riêng: ví dụ BASIC, phụ cấp, BHXH, thuế TNCN. Quy tắc chỉ sinh tiền khi thuộc cấu trúc lương của nhân viên đang lập phiếu.' },
  { term: 'Nhóm quy tắc lương', meaning: 'Nhóm gom các quy tắc để cộng dồn thành tổng nhóm trên phiếu: tổng nhóm con cộng tiếp lên nhóm cha, cơ chế tạo các dòng tổng GROSS/NET. Nhóm Premium Pay là nhóm phụ cấp hợp pháp với mức premium theo giờ/ngày/phần trăm giờ.' },
  { term: 'Loại cấu trúc lương', meaning: 'Khuôn mẫu mặc định cho một nhóm cấu trúc lương: loại lương cố định/theo giờ, quốc gia, giờ làm việc mặc định, cấu trúc mẫu và loại thời gian mặc định cho chấm công. Lưu ý: danh mục này không còn trang quản lý riêng trên giao diện (đã bỏ khỏi FE), dữ liệu loại chỉ còn được chọn ở ô Loại cấu trúc của trang Cấu trúc lương và hồ sơ nhân viên; thiếu loại cần dùng thì liên hệ quản trị khai báo ở dữ liệu nền.' },
  { term: 'Loại thời gian (loại công)', meaning: 'Danh mục định nghĩa mọi loại công/nghỉ: làm việc thường, tăng ca, nghỉ phép… Mỗi loại khai tính là giờ làm hay vắng mặt, đơn vị ngày/giờ, kiểu thời lượng, tỷ lệ trả lương trên phiếu và, với loại nghỉ, kiểu duyệt đơn cùng yêu cầu phân bổ.' },
  { term: 'Lịch làm việc', meaning: 'Khung giờ chuẩn của nhân viên: làm thứ nào, mỗi ngày mấy giờ, cả ngày hay theo ca. Lịch gắn trên hồ sơ là căn cứ tính giờ chuẩn cho chấm công, thời lượng đơn nghỉ và ngày công trên phiếu lương.' },
  { term: 'Phân bổ ngày nghỉ / Số dư nghỉ', meaning: 'Phân bổ là đợt cấp hạn mức ngày/giờ nghỉ cho một nhân viên; chỉ phân bổ Đã duyệt mới vào quỹ. Số dư nghỉ là quỹ đã duyệt còn hiệu lực trừ các đơn nghỉ đã duyệt của loại đó, duyệt đơn vượt số dư sẽ bị chặn.' },
  { term: 'Ngày chốt lương (Closing Date)', meaning: 'Ngày chốt kỳ lương của một loại nhân viên: các ngày 22–31 của tháng lương (31 là ngày cuối tháng) hoặc 1–9 của tháng sau. Cờ Auto Post cạnh đó đánh dấu nhóm thuộc diện hệ thống tự tạo & xác thực phiếu khi đến ngày chốt.' },
  { term: 'Duyệt hai bậc', meaning: 'Kiểu duyệt đơn nghỉ/phân bổ phải qua hai lần xác nhận liên tiếp (Chờ duyệt → Duyệt bước 1 → Đã duyệt) thay vì duyệt thẳng một lần, áp dụng cho các loại thời gian khai kiểu duyệt hai bậc.' },
  { term: 'Phân loại ngày công', meaning: 'Cách hệ thống chia một ngày công thành giờ thường và tăng ca theo quy tắc thời gian (hr.time.rule) ngay khi đọc dữ liệu chấm công: ca gắn sẵn loại tăng ca thì toàn bộ là tăng ca; phần vượt giờ chuẩn đã điều chỉnh theo quy tắc khớp đầu tiên cũng là tăng ca. Việc phân loại chạy thử khi đọc (không ghi lại ca), muốn xem ca thuộc loại nào, rê chuột lên ô ngày ở Chấm công.' },
  { term: 'Đoạn cửa sổ giờ (ca đêm)', meaning: 'Phần ca nằm trong khung giờ đặc biệt đã cấu hình (ví dụ 22:00–06:00) được hệ thống nhận diện riêng và hiện trong tooltip ô chấm công kèm tên quy tắc, phần này không cộng vào tổng tăng ca của ngày trên lưới.' },
  { term: 'Giờ thiếu', meaning: 'Phần giờ chuẩn của ngày chưa được làm (giờ chuẩn đã điều chỉnh trừ giờ thường đã phân loại). Hệ thống nền vẫn tính con số này nhưng lưới Chấm công không hiện theo thiết kế, để đối chiếu, so giờ chuẩn của lịch làm việc với giờ vào/ra trong hộp thoại ngày.' },
  { term: 'Đối tác', meaning: 'Khách hàng và nhà cung cấp xuất hiện ở ô chọn trên đơn hàng, bút toán và chứng từ thanh toán. Danh mục đối tác hiện chưa có trang quản lý riêng trên giao diện, dữ liệu do quản trị hệ thống khai báo ở dữ liệu nền; không chọn được đối tác cần dùng thì liên hệ quản trị thay vì tìm nút tạo mới.' },
  { term: 'Danh mục nền chỉ có dữ liệu chọn', meaning: 'Các danh mục hệ thống đã có dữ liệu nền nhưng chưa có trang quản lý riêng trên giao diện, chỉ hiện trong ô chọn của các form: quốc gia, công ty, đơn vị tính, nhóm thuế, tag thuế trên dòng nợ/có của quy tắc lương, phần đầu vào của quy tắc lương, mẫu phiếu lương, kỹ năng/vị trí mong đợi, loại cấu trúc lương (dữ liệu, không còn trang riêng). Thiếu giá trị cần dùng thì liên hệ quản trị khai báo ở dữ liệu nền.' },
  { term: 'Dải băng thanh toán', meaning: 'Dải băng chéo ở góc dưới-phải chi tiết hoá đơn (qua Bút toán (journal entries)) cho biết trạng thái thanh toán hiện tại bằng màu đặc: xám đậm = chưa thanh toán/đã đảo chiều, cam = thanh toán một phần/đang thanh toán, xanh lá = đã thanh toán. Khác wordmark trạng thái chứng từ ở header (draft/posted…), dải băng nói về tiền đã thu/chi đối soát với hoá đơn chứ không phải trạng thái ghi sổ.' },
  { term: 'Panel “Lịch sử trên trang”', meaning: 'Khung bên phải các màn hình chức năng ghi lại thao tác của bạn ngay trên trang đó trong phiên trình duyệt hiện tại (mở trang, tìm kiếm, lưu, lưu trữ…). Mỗi trang có lịch sử riêng, không lẫn trang khác; kéo viền dọc chỉnh độ rộng 240–640px, đóng bằng nút X và mở lại bằng nút icon ở góc phải trên cùng hàng tiêu đề, nút luôn đứng đúng một vị trí ở cả danh sách lẫn chi tiết/tạo mới. Bốn trang Báo cáo (ở Kế toán → Báo cáo) không có panel này.' },
  { term: 'Giữ chỗ hàng (reserve)', meaning: 'Lượng hàng được phiếu kho giữ trước cho một đơn (đã sẵn sàng để nhập/giao) trước khi xác nhận phiếu. Huỷ phiếu đang mở sẽ giải phóng phần giữ chỗ này. Hàng nhập về tự giữ tiếp cho các phiếu mở theo thứ tự cũ nhất trước ngay khi phiếu nhập được xác nhận; danh sách Giao hàng có nút kiểm tra giữ chỗ cho tất cả phiếu mở một lần.' },
  { term: 'Tồn tự do tại vị trí kho (free stock)', meaning: 'Tồn kho trừ đi phần đã bị các phiếu đang mở giữ trước, tính tại ĐÚNG vị trí kho của từng quant, hàng ở bin con không tính là tồn tự do của kho cha ở phiếu nguồn tương ứng. Đây là quỹ mà phiếu giao và phiếu chuyển nội bộ cùng giữ chỗ từ đó theo thứ tự sinh phiếu trước giữ trước; tổng tồn ở Sản phẩm cộng mọi kho nội bộ nên có thể đủ nhưng tồn tự do tại đúng kho nguồn của một phiếu vẫn thiếu (xem Chuyển kho nội bộ và Luồng L).' },
  { term: 'Input Type ID', meaning: 'Mã số loại khoản nhập liệu trên form tạo phiếu lương lẻ: mỗi dòng nhập liệu đã kê khai phải có mã này là số nguyên dương, để trống/sai mã sẽ bị chặn khi gửi. Đây là mã kỹ thuật của cấu hình lương, tra mã đúng theo danh mục loại nhập liệu phía quản trị, đừng tự đoán số.' },
  { term: 'Cộng dồn phép (accrual)', meaning: 'Cơ chế tự cộng thêm hạn mức nghỉ theo thời gian theo kế hoạch tích lũy gắn với đợt phân bổ. Giao diện hiện chỉ cho chọn kế hoạch khi tạo phân bổ; việc chạy cộng dồn nằm ở đường xử lý phía máy chủ (có chế độ mô phỏng dryRun không ghi dữ liệu), cần chạy thì liên hệ quản trị.' },
  { term: 'Run core / Run extension / Cổng kiểm (gate)', meaning: 'Các thuật ngữ của trang Chạy kiểm thử: “run core” là lần chạy kiểm thử toàn bộ bằng một nút; “run extension” là chạy từng bước kiểm thử riêng lẻ N(x); “cổng kiểm” là chuỗi kết luận bắt buộc phải xuất hiện trong log để lần chạy được coi là đạt, cổng không xuất hiện thì kết quả là Thất bại kể cả khi tiến trình chạy xong bình thường.' },
  { term: 'Khởi động lại bản nền (restart JVM)', meaning: 'Hệ thống nền (BE) chạy bằng chương trình nền dài hạn: sửa mã phía nền chỉ có hiệu lực sau khi quản trị khởi động lại chương trình đó. Mở một trang mới thấy Alert đỏ gợi ý khởi động lại, hoặc số liệu chưa phản ánh thay đổi vừa sửa ở nền, thường là dấu hiệu này, người dùng cuối không tự xử lý được, hãy báo quản trị.' }
]

export const TROUBLESHOOTING: { question: string; answer: string }[] = [
  {
    question: 'Bấm Lưu nhưng báo lỗi đỏ dưới header, xử lý thế nào?',
    answer:
      'Dòng lỗi đỏ ngay dưới tiêu đề trang ghi lý do cụ thể (thiếu sổ, thiếu ngày, dòng chưa chọn tài khoản, tổng Nợ ≠ Có, vượt số còn nợ…). Hãy sửa đúng điểm được nêu rồi lưu lại. Hệ thống cố ý hiện nguyên lý do bị chặn thay vì ẩn lỗi, nên không có trường hợp “lưu lặng” khó tìm nguyên nhân.'
  },
  {
    question: 'Không thấy nút Ghi sổ / Xoá / Lưu trên form?',
    answer:
      'Nút hành động thay đổi theo trạng thái chứng từ: tạo mới chỉ có nút Lưu; nháp có Ghi sổ/Huỷ; đã ghi sổ chỉ có Đưa về nháp; đã huỷ mới có Xoá (đơn hàng/bút toán). Nếu đang mở chứng từ đã ghi sổ mà không sửa được dòng, đó là khoá bảo vệ, hãy Đưa về nháp trước nếu nghiệp vụ cho phép.'
  },
  {
    question: 'Chứng từ thanh toán đã có tiền nhưng hoá đơn vẫn “chưa thanh toán”?',
    answer:
      'Trạng thái thanh toán chỉ suy từ đối soát thật. Nếu chứng từ thanh toán mới ở nháp hoặc đã ghi sổ nhưng chưa đối soát với hoá đơn, hoá đơn vẫn còn nợ đủ. Hãy bấm Thêm trong khối “Dư có/Dư nợ chưa phân bổ” ngay trên hoá đơn/phiếu để gắn lại khoản đã ghi sổ đó, hoặc tạo chứng từ ngay từ đầu bằng đường “Đăng ký và ghi sổ” để đối soát ngay; màn Đối soát tay chỉ còn là đường dự phòng cho cặp dòng khác.'
  },
  {
    question: 'Sửa bút toán thanh toán xong, hoá đơn tự nhiên tụt từ “đã thanh toán” xuống?',
    answer:
      'Đúng thiết kế: sửa số liệu nhạy cảm (tài khoản/số tiền/ngày) trên dòng đã đối soát sẽ gỡ đối soát trước khi ghi, hoá đơn tính lại theo phần đối soát còn lại. Ghi sổ lại (kể cả trả về giá cũ) không tự đối soát — gắn lại tại khối “Dư có/Dư nợ chưa phân bổ” trên trang hoá đơn/phiếu bằng nút Thêm là đủ, không cần màn Đối soát tay. Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên.'
  },
  {
    question: 'Danh sách trống sau khi xoá dòng cuối của trang?',
    answer:
      'Đó là cơ chế tự bảo vệ: khi trang hiện tại không còn bản ghi nào sau khi xoá/lưu trữ, hệ thống tự lùi về trang hợp lệ cuối cùng thay vì để bảng trống khó hiểu. Hãy kiểm tra tổng số bản ghi ở thanh phân trang để xác nhận.'
  },
  {
    question: 'Tìm kiếm không ra kết quả dù chắc chắn có dữ liệu?',
    answer:
      'Kiểm tra: (1) công tắc “Hiển thị đã lưu trữ” đang bật/tắt đúng ý, tắt là chỉ hiện bản ghi đang dùng, bật là hiện cả bản ghi đã ngừng dùng; (2) khoảng ngày lọc có bao gồm ngày của chứng từ; (3) từ khoá gõ theo số/tham chiếu/đối tác. Nếu vừa có dữ liệu mới ở nơi khác, bấm Tải lại (icon làm mới) để trang tải lại dữ liệu mới nhất.'
  },
  {
    question: 'Giao hàng báo thiếu tồn kho?',
    answer:
      'Hệ thống chặn xác nhận giao khi số lượng giao vượt tồn kho hiện có ở kho nguồn và hiện thông báo thiếu tồn nguyên văn. Hãy giảm số đã giao xuống bằng tồn hiện có (xem tab Tồn kho của sản phẩm), giao phần còn lại bằng phiếu chờ (backorder) sau khi nhập thêm hàng.'
  },
  {
    question: 'Tạo phiếu chuyển kho nội bộ báo chỉ có một kho nội bộ, hoặc kho nguồn phải khác kho đích?',
    answer:
      'Đúng quy tắc: chuyển nội bộ cần ít nhất hai vị trí kho nội bộ khác nhau (hệ thống hiện có WH / Stock và WH / Stock / N12 Putaway Bin). Nếu hộp tạo phiếu cảnh báo đang thiếu kho, liên hệ quản trị thêm vị trí nội bộ ở dữ liệu nền trước, trang Chuyển kho nội bộ không có nút tạo kho và không cho chọn cùng một kho cho cả nguồn lẫn đích.'
  },
  {
    question: 'Chuyển kho nội bộ xong nhưng tổng tồn ở Sản phẩm không đổi, có lỗi không?',
    answer:
      'Không, đó là bản chất của chuyển nội bộ: tổng tồn của công ty không đổi, chỉ giảm ở kho nguồn và tăng đúng lượng đó ở kho đích. Sản phẩm hiện tổng của mọi kho nội bộ nên không thấy chênh; muốn đối chiếu theo vị trí, mở phiếu chuyển đã Hoàn thành (số đã thực hiện từng dòng) và các phiếu đang mở cần hàng từ hai kho đó. Ngược lại, phiếu nhập/giao với bên ngoài mới làm tổng tồn thay đổi.'
  },
  {
    question: 'Hàng đã chuyển vào N12 nhưng phiếu giao không giữ được / báo Không có hàng?',
    answer:
      'Giữ chỗ tính theo đúng kho nguồn của phiếu giao: hàng nằm ở bin con N12 không tự thành tồn tự do ở WH / Stock dù tổng tồn ở Sản phẩm vẫn đủ. Hãy tạo phiếu chuyển nội bộ đưa hàng từ N12 về Stock và xác nhận, ngay khi xác nhận, hệ thống tự giữ tiếp cho phiếu giao đang mở lấy từ Stock. Ngược lại, phiếu chuyển đi nơi khác cũng tranh tồn tự do với phiếu giao theo thứ tự sinh phiếu trước giữ trước (xem Chuyển kho nội bộ và Luồng L).'
  },
  {
    question: 'Chuyển nhầm kho, phiếu đã Hoàn thành sửa thế nào?',
    answer:
      'Không sửa trực tiếp và không có nút Trả hàng cho phiếu chuyển nội bộ đã Hoàn thành. Tạo phiếu chuyển mới bằng dấu cộng ở danh sách với kho nguồn/đích hoán đổi đúng hai đầu của phiếu cũ rồi xác nhận, tồn theo vị trí quay về nguyên trạng, còn cả hai phiếu vẫn tra cứu được trong lịch sử. Phiếu chưa Hoàn thành thì huỷ được (phần đã giữ chỗ được giải phóng) rồi tạo lại cho đúng.'
  },
  {
    question: 'Thiếu dòng hàng/thuế trên chi tiết đơn, hoặc thuế sản phẩm không lưu được?',
    answer:
      'Thường do dữ liệu nền chưa sẵn sàng hoặc trang mở từ trước lúc dữ liệu được cập nhật, hãy tải lại trang (icon làm mới) rồi mở lại chứng từ; vẫn thiếu thì liên hệ quản trị hệ thống kiểm tra dữ liệu, đừng tự nhập bù bằng chứng từ khác. Với thuế sản phẩm, chỉ khi danh sách thuế hiện tại đã tải xong, thuế mới được gửi kèm lúc lưu (để tránh vô tình xoá thuế cũ); hãy chờ vài giây rồi lưu lại.'
  },
  {
    question: 'Mở trang chậm hoặc chuyển trang hiện dữ liệu mờ kèm vạch chạy?',
    answer:
      'Đó là cách chuyển trang mượt của các danh sách: dữ liệu cũ được giữ mờ kèm thanh tiến trình nhỏ trong lúc tải trang mới, trang kề thường được tải sẵn nên chuyển trang gần như tức thì. Nếu quá lâu, bấm Tải lại để tải lại dữ liệu trang hiện tại.'
  },
  {
    question: 'Phiếu lương trống ngày công, thiếu dòng lương hoặc tổng bằng 0?',
    answer:
      'Phiếu lương là kết quả chạy nhiều nguồn dữ liệu nền nên hãy rà soát ngược theo chuỗi: (1) Ngày công = giờ của các ca đã đóng trong kỳ ở Chấm công (chuẩn vận hành: xác nhận theo ngày trước khi lập phiếu; ca đang mở chưa giờ ra = 0 giờ), phần tăng ca tách theo quy tắc thời gian (hr.time.rule); (2) Dòng nghỉ = đơn Đã duyệt ở Ngày nghỉ/Tổng quan, đơn chờ duyệt chưa có dòng nghỉ; (3) Dòng tiền = quy tắc của Cấu trúc lương gắn trên hồ sơ nhân viên (→ Cấu trúc lương → Quy tắc lương), thiếu quy tắc trong cấu trúc hoặc quy tắc chưa thuộc đúng cấu trúc là thiếu đúng dòng đó; (4) Số dư phân bổ chỉ ảnh hưởng bước duyệt đơn nghỉ chứ không trực tiếp sửa phiếu. Sửa ở đúng trang nguồn rồi lập lại phiếu của kỳ chưa chốt thay vì sửa tay trên phiếu (chi tiết phiếu chỉ đọc). Xem Luồng C và Luồng F trong tài liệu này.'
  },
  {
    question: 'Không chọn được Loại nghỉ / Loại phân bổ trong form tạo đơn nghỉ?',
    answer:
      'Ô chọn chỉ hiện các Loại thời gian còn “Chọn được khi tạo đơn nghỉ”; với ô Loại phân bổ còn phải bật “Yêu cầu phân bổ”. Mở chi tiết loại đó ở trang Loại thời gian, bật đúng các công tắc ở tab Thông tin chung (tab Ngày nghỉ sẽ hiện để khai kiểu duyệt) rồi lưu, loại sẽ hiện lại ở mọi form nghỉ/phân bổ.'
  },
  {
    question: 'Duyệt đơn nghỉ bị chặn là thiếu số dư, dù nghĩ nhân viên còn phép?',
    answer:
      'Số dư đơn nghỉ chỉ tính từ Phân bổ ngày nghỉ ĐÃ DUYỆT, còn hiệu lực phủ ngày nghỉ và thuộc đúng loại, phân bổ còn Chờ duyệt chưa vào quỹ, phân bổ sai loại hoặc hết hạn cũng không tính. Mở trang Phân bổ lọc theo nhân viên/loại đó để xem Đã cấp/Đã dùng/Còn lại và hạn hiệu lực; bổ sung hoặc duyệt phân bổ rồi quay lại duyệt đơn.'
  },
  {
    question: 'Sửa lịch làm việc xong, chấm công/phiếu lương có tự đổi theo không?',
    answer:
      'Lịch làm việc gắn trên hồ sơ là nền giờ chuẩn: sửa lịch ảnh hưởng giờ chuẩn và các ngày nghỉ theo lịch từ thời điểm lưu trở đi trên lưới chấm công các tháng sau. Phiếu lương ĐÃ LẬP của các kỳ trước không tự tính lại, muốn sửa một kỳ đã lập thì xử lý riêng theo quy trình lương của doanh nghiệp; các kỳ lập sau sẽ theo lịch mới.'
  },
  {
    question: 'Không tìm thấy nhân viên trên lưới Chấm công/Tổng quan ngày nghỉ?',
    answer:
      'Lưới tháng chỉ gồm nhân viên đang dùng có trong kỳ đang xem. Kiểm tra hồ sơ nhân viên đã ở trạng thái Đang dùng chưa (mở trang Nhân viên, tắt lọc đã lưu trữ nếu cần) và tháng đang chọn trên lưới có chứa dữ liệu của người đó không. Nếu hồ sơ vừa tạo, bấm Tải lại ở lưới để tải lại danh sách nhân viên mới nhất.'
  },
  {
    question: 'Mở một chức năng mới thấy Alert đỏ hoặc lỗi tải dữ liệu, dù trang cũ vẫn mở bình thường?',
    answer:
      'Thường là hệ thống nền (BE) đang chạy bản cũ chưa có chức năng đó, sửa phía nền chỉ có hiệu lực khi quản trị khởi động lại chương trình nền (JVM). Trang sẽ hiện Alert kèm gợi ý tương tự. Người dùng cuối không tự xử lý được: ghi lại tên trang và nội dung lỗi rồi báo quản trị khởi động lại bản mới, sau đó tải lại trang (thường cần tải cứng trang bằng phím tải lại của trình duyệt).'
  },
  {
    question: 'Ghi sổ bị chặn vì ngày đã khoá (lock-date)?',
    answer:
      'Hệ thống có mốc khoá ngày: chứng từ ghi sổ vào ngày đã khoá sẽ bị chặn kèm lý do ngay trên dòng lỗi dưới header. Đây là rào bảo vệ sổ kỳ đã chốt, không sửa bằng cách đổi ngày chứng từ bừa. Nếu chứng từ thuộc kỳ phải điều chỉnh, xử lý theo quy trình khoá/mở kỳ của doanh nghiệp qua quản trị/kế toán trưởng thay vì ghi sổ vòng tránh.'
  },
  {
    question: 'Lưu một ca tăng ca riêng xong, dòng tăng ca biến mất khỏi ô ngày?',
    answer:
      'Bản nền cũ từng tính lại giờ tăng ca thành 0 khi lưu ca tăng ca riêng. Bản nền hiện tại đã sửa lỗi này: khi lưu, loại công/trạng thái/tăng ca đã duyệt được gửi kèm giữ nguyên. Nếu vẫn gặp, hệ thống nền đang chạy trước bản sửa, báo quản trị khởi động lại bản mới rồi mở lại hộp thoại ngày kiểm tra ca đó (đừng tự nhập bù một ca tăng ca mới kẻo trùng).'
  },
  {
    question: 'Giờ tăng ca đã xác nhận rồi mà không thấy thành “đơn nghỉ” trên Tổng quan ngày nghỉ?',
    answer:
      'Đúng thiết kế: hai trang nghỉ chỉ hiện đơn nghỉ thật. Dòng tăng ca do chấm công ghi nhận vào cùng kho dữ liệu đơn để tính lương được hiện đúng chỗ ở trang Chấm công và đã được tách khỏi lưới Tổng quan ngày nghỉ và danh sách Ngày nghỉ. Muốn xem tăng ca hãy mở ô ngày ở Chấm công (có tooltip theo từng loại công); muốn xem đơn nghỉ hãy tìm ở Tổng quan ngày nghỉ (lưới tháng)/Ngày nghỉ (danh sách + chi tiết).'
  },
  {
    question: 'Bấm liên kết trang “Loại cấu trúc lương” cũ thì ra trang không tìm thấy (404)?',
    answer:
      'Trang quản lý Loại cấu trúc lương đã được bỏ khỏi giao diện theo chủ ý (dữ liệu loại vẫn còn và vẫn dùng được): ô “Loại cấu trúc” trên trang Cấu trúc lương và hồ sơ nhân viên vẫn chọn từ danh mục loại đó như bình thường. URL cũ không có trang nữa là đúng, nếu cần thêm/sửa một loại cấu trúc, liên hệ quản trị khai báo ở dữ liệu nền thay vì tìm trang quản lý.'
  },
  {
    question: 'Không chọn được đối tác, quốc gia, công ty, đơn vị tính… cần dùng trên form?',
    answer:
      'Các danh mục này hiện chưa có trang quản lý riêng trên giao diện, ô chọn chỉ nhận dữ liệu nền do quản trị khai báo (đối tác khách hàng/nhà cung cấp, quốc gia, công ty, đơn vị tính, nhóm thuế, tag thuế, phần đầu vào lương, mẫu phiếu, kỹ năng…). Thiếu giá trị cần dùng thì liên hệ quản trị bổ sung dữ liệu nền; đừng tạo bản ghi thay thế ở danh mục khác (ví dụ tự tạo sản phẩm/tài khoản mới để vòng qua ô chọn) vì sẽ làm lệch số liệu liên kết.'
  },
  {
    question: 'Tạo phiếu lương bị chặn ở dòng nhập liệu?',
    answer:
      'Mỗi dòng nhập liệu đã kê khai (kể cả mới nhập tên khoản) đều bắt buộc số tiền hợp lệ và ô “Input Type ID” là số nguyên dương, để trống hoặc nhập chữ/số thập phân sẽ bị chặn ngay trên form kèm lỗi tiếng Việt, không gửi lên máy chủ. Tra mã loại nhập liệu đúng theo cấu hình lương của doanh nghiệp (quản trị) rồi nhập lại; dòng chưa dùng tới thì xoá dòng đó thay vì để trống mã.'
  },
  {
    question: 'Ô “Người duyệt lần đầu/hai” trên đơn nghỉ/phân bổ luôn trống?',
    answer:
      'Đúng hiện trạng: hệ thống chưa gắn người dùng đăng nhập làm người duyệt trên các chứng từ này nên hai ô người duyệt thường hiện trống/dấu gạch, việc duyệt vẫn có hiệu lực bình thường theo trạng thái. Đừng coi trống là chưa duyệt: đọc trạng thái wordmark (Đã duyệt/Duyệt bước 1) và số dư đã thay đổi để kết luận.'
  },
  {
    question: 'Duyệt đơn nghỉ vượt số dư được ở loại cho phép âm, nhưng tạo phân bổ âm thì không được, có mâu thuẫn không?',
    answer:
      'Không: “Cho phép âm” trên Loại thời gian nghĩa là khi duyệt đơn, số dư được âm tới ngưỡng Âm tối đa đã khai (vẫn phải có phân bổ đã duyệt tồn tại cho loại đó). Còn việc tạo một đợt phân bổ với số lượng âm trên trang Phân bổ hiện chưa hỗ trợ trên giao diện, hai việc khác nhau, một việc ở bước duyệt đơn, một việc ở bước cấp quỹ.'
  },
  {
    question: 'Đến ngày chốt lương của loại nhân viên mà chưa thấy phiếu tự sinh (Auto Post)?',
    answer:
      'Cờ Auto Post trên Loại nhân viên chỉ đánh dấu nhóm thuộc diện tự tạo & xác thực phiếu khi đến ngày chốt, phiếu vẫn cần đủ dữ liệu nền của kỳ (hồ sơ gắn cấu trúc, chấm công đã xác nhận, đơn nghỉ đã duyệt). Chưa thấy phiếu thì rà soát ngược theo Luồng C/F của tài liệu này trước khi kết luận lỗi: thiếu cấu trúc/quy tắc là thiếu dòng tiền, thiếu ca đã xác nhận là thiếu ngày công. Nếu đủ cả chuỗi mà vẫn không có phiếu, báo quản trị kiểm tra đường chạy tự động phía máy chủ.'
  },
  {
    question: 'Đưa phiếu lương về nháp rồi Xác nhận lại mà phiếu vẫn hiện “Đã duyệt”, chưa về “Đã trả”, có phải lỗi?',
    answer:
      'Không, đó là thiết kế minh bạch của ERP (xem Luồng H). Đưa về nháp đã gỡ đối soát với chứng từ thanh toán lương (chứng từ giữ nguyên ở Chứng từ thanh toán, hiện “Đã gỡ đối soát”), nên Xác nhận chỉ đưa phiếu về Đã duyệt và không tự suy Đã trả từ khoản tiền cũ. Muốn về Đã trả: bấm Thêm trong khối “Dư có chưa phân bổ” ở cuối tab Chứng từ liên quan của phiếu để gắn lại thanh toán cũ đủ điều kiện (khối chỉ hiện khi phiếu còn phải trả và đang có ứng viên), hoặc bấm Thanh toán để tạo chứng từ trả mới. Đóng trọn phần phải trả mới chuyển Đã trả kèm ngày trả; trả một phần thì phiếu vẫn Đã duyệt, cột Thanh toán hiện “Trả một phần” kèm đã trả/còn phải trả.'
  },
  {
    question: 'Vì sao một hoá đơn trả được bằng nhiều chứng từ và một chứng từ trả được nhiều hoá đơn, còn phiếu lương thì mỗi chứng từ chỉ gắn một phiếu?',
    answer:
      'Vì bản chất người nhận tiền khác nhau (xem Luồng H bước 7 và Luồng C bước 6). Hoá đơn là nghĩa vụ với một pháp nhân, nhiều hoá đơn cùng một khách/nhà cung cấp thường đúng một lệnh chuyển tiền thật, nên hệ thống cho một chứng từ trả nhiều hoá đơn bằng dòng phân bổ, và ngược lại một hoá đơn trả dần bằng nhiều chứng từ khi khách trả trước một phần rồi trả nốt. Phiếu lương là tiền trả cho từng nhân viên vào tài khoản riêng theo từng kỳ, mỗi phiếu gắn một người nhận và một mốc kỳ, gộp nhiều người/kỳ vào một chứng từ sẽ trộn nghĩa vụ và mất truy vết “ai đã nhận bao nhiêu của kỳ nào”, nên mỗi chứng từ thanh toán lương gắn đúng một phiếu. Nhưng một phiếu trả dần bằng nhiều chứng từ (tạm ứng, trả đợt, trả sót) thông hoàn toàn như hoá đơn: các khoản cộng dồn vào dòng phải trả 334*, đóng trọn mới Đã trả. Trả nhiều phiếu cùng lúc dùng nút Trả lương hàng loạt ở danh sách (chứng từ vẫn tách riêng từng phiếu/dòng phải trả).'
  },
  {
    question: 'Trả thừa một phiếu lương/hoá đơn thì sao? Form tạo mới chặn vượt, vậy tiền thừa trong hệ thống xử lý thế nào?',
    answer:
      'Có hai tình huống khác nhau. Tạo chứng từ MỚI vượt phần còn nợ/còn phải trả sẽ bị chặn ngay trên form (số tiền trả lương ≤ còn phải trả của phiếu; mỗi dòng phân bổ hoá đơn ≤ còn nợ của hoá đơn đó), hệ thống không cho sinh tiền thừa từ form tạo. Nhưng khoản tiền ĐÃ ghi sổ còn dư (kỳ trước trả thừa, khách trả trước chưa gắn hoá đơn, payment cũ bị gỡ đối soát sau khi sửa phiếu/hoá đơn) thì không bị chặn nữa: nó hiện ở khối “Dư có chưa phân bổ” (hoá đơn mua: “Dư nợ chưa phân bổ”) ngay trên trang hoá đơn/phiếu kế tiếp cùng đối tác, bấm Thêm áp đúng min(dư tiền, còn nợ), thừa thì áp một phần đóng trọn chứng từ đích, phần thừa ở lại trên chứng từ tiền (cột Đối soát hiện Đối soát một phần) và chảy tiếp sang chứng từ đích sau nữa cùng đối tác. Phần dư của nhân viên chỉ chảy sang phiếu sau của cùng nhân viên, không sang người khác.'
  },
  {
    question: 'Phiếu lương hiện “Đã duyệt” nhưng cột Thanh toán hiện “Trả một phần”, có phải lỗi không? Khi nào phiếu mới hiện Đã trả?',
    answer:
      'Không phải lỗi, đó là hai lớp trạng thái khác nhau cùng hiện đúng việc của nó (xem Luồng H bước 1). Wordmark Nháp → Đã duyệt → Đã trả là vòng đời của chứng từ phiếu; cột Thanh toán (Chưa trả/Trả một phần/Đã trả), dòng “Trạng thái thanh toán:” ở header và ba ô tiến độ ở tab Thông tin khác là tiền thật đã đối soát trên dòng phải trả 334*. Phiếu trả một phần cố ý vẫn đứng ở Đã duyệt trên wordmark, phần đã trả thể hiện ở lớp thanh toán suy, không có trạng thái vòng đời “trả một phần” riêng. Chỉ khi mọi phần phải trả còn mở được đối soát đóng kín (còn phải trả về 0, dù qua một chứng từ trọn vẹn, nhiều chứng từ trả dần cộng dồn, hay bấm Thêm dùng khoản dư cũ) thì phiếu mới lật Đã trả kèm ngày trả. Xác nhận phiếu không bao giờ tự nhảy Đã trả, tiền chỉ tính là đã trả khi đối soát thật còn sống gắn nó vào phiếu.'
  },
  {
    question: 'Hoá đơn/hoá đơn mua đã thanh toán sửa xong ghi sổ lại mà vẫn “Chưa thanh toán”?',
    answer:
      'Cũng là thiết kế ở Luồng H: đưa INV/BILL về nháp gỡ đối soát với chứng từ thanh toán liên quan trước, nên sau Ghi sổ lại hoá đơn ở Đã ghi sổ chứ chưa Đã thanh toán (dải băng xám/cam, Còn phải thu/phải trả còn nguyên) dù khoản thu/chi cũ vẫn nằm ở Chứng từ thanh toán. Gắn lại bằng khối “Dư có chưa phân bổ” (phía hoá đơn mua: “Dư nợ chưa phân bổ”) ở tab Chi tiết hoá đơn (nút Thêm từng thanh toán cũ còn dư cùng khách/nhà cung cấp, kể cả thanh toán thừa áp một phần, thanh toán đã trả một phần cho hoá đơn này hiện phần còn lại; màn Đối soát vẫn dùng cho các cặp dòng khác) hoặc nút Thanh toán (tạo chứng từ mới). Nếu muốn bỏ khoản cũ: xoá chứng từ đã gỡ đối soát rồi tạo khoản mới, đừng tạo khoản mới song song trong khi khoản cũ còn dùng được vì sẽ tồn đọng dòng công nợ chưa đối soát.'
  },
  {
    question: 'Chứng từ thanh toán cũ hiện “Đã gỡ đối soát”, dùng lại hay xoá?',
    answer:
      'Tuỳ ý định nghiệp vụ, cả hai đều được hỗ trợ rõ ràng: (1) Dùng lại, giữ chứng từ đã ghi sổ đó và gắn lại trên chính trang hoá đơn/phiếu bằng nút Thêm trong khối dư chưa phân bổ (ở chi tiết phiếu là khối “Dư có chưa phân bổ” cuối tab Chứng từ liên quan, chỉ hiện khi phiếu còn phải trả và có khoản cũ đủ điều kiện; ở hoá đơn là khối cùng tên dưới tổng cộng ở tab Chi tiết hoá đơn), thường là rẻ nhất vì số tiền/ngày/sổ đã đúng từ đầu và không phải đi tìm cặp dòng; các cặp dòng khác ngoài hai trang đích này thì dùng màn Đối soát. (2) Xoá bỏ, ở Chứng từ thanh toán chứng từ không còn đối soát sống sẽ có nút Xoá (xoá kèm bút toán thanh toán của nó), sau đó tạo chứng từ mới bằng Thanh toán. Chứng từ còn đang đối soát thật thì không có nút Xoá, phải gỡ đối soát trước qua Bút toán.'
  },
  {
    question: 'Hoá đơn hiện dòng cam “đã lập hoá đơn vượt đã giao/đã nhận” (hoặc “chưa lập hoá đơn hết phần đã giao/đã nhận”), có ghi sổ được không, có sai không?',
    answer:
      'Ghi sổ vẫn được: dòng cam là cảnh báo lượng ERP tự thêm (ngoài hệ thống tham chiếu), thuần hiển thị, không chặn Lưu/Ghi sổ và không đổi tồn kho. Xuất hiện khi tự sửa dòng trên hoá đơn nháp vượt số đã giao (bán) hoặc đã nhận/số đặt (mua), và khi giảm lượng dòng xuống dưới phần đã giao/đã nhận, nút Tạo hoá đơn từ đơn không tự gây cảnh báo này vì chỉ lập phần đã giao/đã nhận. Không có cảnh báo cũng không đồng nghĩa hoá đơn đúng trong mọi trường hợp (ví dụ lập hoá đơn theo đơn đặt trước khi giao). Xử lý chuẩn: Lưu dòng không đổi đơn/phiếu, phần vượt hiện thành lệch giữa lưới hoá đơn và tổng đặt trên trang đơn; khép tiền bằng nút Tạo hoá đơn từ đơn, muốn có hàng giao/nhập phần vượt thì sửa số đặt trên đơn (đưa về báo giá → sửa lượng → xác nhận lại) để sinh phiếu giao/nhập chờ tương ứng (thiếu tồn đi phiếu chờ/backorder); cảnh báo so với tổng mọi đơn gắn kèm hoá đơn nên khi tổng đã khớp thì dòng vượt số đặt tự hết; phần thiếu so với đã giao/đã nhận chỉ là thông tin tiến độ theo ý định, hàng vẫn bán thì lập hoá đơn cho phần còn lại khi cần ở trang đơn, khách trả hàng thì làm phiếu trả hàng và hoàn tiền trên hoá đơn gốc đã ghi sổ (nếu phần trả đã được lập hoá đơn) bằng chứng từ hoàn tạo tường minh từ hoá đơn gốc đó; hệ thống không ép lập hoá đơn bổ sung hay chứng từ hoàn để khôi phục tổng cũ như hệ thống tham chiếu; với các ca hợp lệ như đặt cọc/dịch vụ thì ghi nhận giải thích khi đối chiếu công nợ. Xem Luồng I mục 4.'
  },
  {
    question: 'Giữa kỳ số dư 152 thấp hơn giá trị tồn thật, sổ kho có sai không? Khi nào phải chốt kỳ (closing)?',
    answer:
      'Tuỳ chế độ định giá của danh mục sản phẩm: nhánh periodic (Định kỳ cuối kỳ) cố ý không ghi 152/COGS giữa kỳ (BILL ghi 632, INV không COGS) nên 152 thấp hơn tồn thật là bình thường và chỉ khớp sau closing cuối kỳ; nhánh real_time phải đã thấy Nợ 152 trên BILL và COGS trên INV đã ghi sổ, thiếu ở nhánh này mới là dấu hiệu cần tra (kiểm tra hoá đơn đã ghi sổ chưa, sản phẩm có lưu kho không, tài khoản 152 đúng theo danh mục chưa). Closing do quản trị chạy qua đường máy chủ (chưa có nút trên giao diện): chạy dryRun xem chênh từng tài khoản rồi chạy thật, bút toán chốt STJ kiểm tra được ở Bút toán, sau đó 152 ở Cân đối thử bằng tồn thật × giá vốn. Chi tiết ở Luồng I.'
  },
  {
    question: 'Sửa chấm công/đơn nghỉ xong mà phiếu lương đã lập không tự đổi số?',
    answer:
      'Đúng thiết kế: phiếu lương là ảnh chụp đã tính của kỳ, sửa dữ liệu nguồn không tự sửa phiếu đã lập. Cách sửa chuẩn theo kỳ/hạng mục (xem Luồng H bước 3): phiếu còn Nháp, sửa nguồn rồi bấm Tính lại (icon máy tính ở chi tiết); phiếu Đã duyệt/Đã trả, Đưa về nháp trước (gỡ đối soát thanh toán lương), sửa nguồn, Tính lại, Xác nhận về Đã duyệt, rồi Đối soát lại khoản cũ hoặc Thanh toán mới để về Đã trả. Sửa tay từng dòng tiền trên chi tiết phiếu không có đường nào.'
  }
]

export const FAQS: { question: string; answer: string }[] = [
  {
    question: 'Khác gì giữa “Lưu trữ” (thùng rác ở danh mục) và “Xoá” (đơn hàng/bút toán)?',
    answer:
      'Ở các danh mục (tài khoản, tiền tệ, thuế, sản phẩm, nhân viên…), thùng rác là lưu trữ: bản ghi chuyển sang đã lưu trữ (cột Trạng thái hiện “false”), ẩn khỏi mặc định nhưng còn lịch sử, bật “Hiển thị đã lưu trữ” sẽ thấy lại. Ở đơn hàng/bút toán, xoá hẳn chỉ mở khi chứng từ đã ở trạng thái huỷ, một vòng bảo vệ để không mất chứng từ đang sống.'
  },
  {
    question: 'Vì sao hoá đơn không có nút Tạo mới ở trang Hoá đơn bán/mua?',
    answer:
      'Hoá đơn còn Nháp: tab “Chi tiết hoá đơn” trong chi tiết hoá đơn sửa được dòng hàng tại chỗ về số lượng/đơn giá/diễn giải (Lưu dòng/Ghi sổ tự lưu trước, tồn kho không đổi; thuế của dòng đã có bị khóa, hoá đơn đã có dòng không thêm được dòng mới), mỗi lần Lưu dòng chỉ đổi chính hoá đơn, không đổi số lượng trên đơn hay phiếu kho của đơn; phần chênh khép ở trang đơn bằng nút Tạo hoá đơn hoặc bằng cách sửa số đặt trên đơn rồi xác nhận lại (Luồng K Tình huống 9); giao diện hoá đơn hiện không còn nút Hoàn trả (đã tạm gỡ 2026-12-25), trả hàng đi qua phiếu trả kho và nghiệp vụ đảo hoá đơn phía máy chủ. Xem Luồng H khi hoá đơn đã ghi sổ/đã thanh toán cần sửa sai.',
  },
  {
    question: 'Panel “Lịch sử trên trang” bên phải dùng để làm gì?',
    answer:
      'Mỗi trang chức năng (trừ bốn trang báo cáo) có panel riêng ghi lại hoạt động của bạn ngay trên trang đó trong phiên trình duyệt: mở trang, tìm kiếm, lưu, lưu trữ… Lịch sử tách riêng theo từng trang, không lẫn nhau; kéo viền dọc để chỉnh độ rộng (240–640px), đóng bằng nút X, mở lại bằng nút icon ở góc phải hàng tiêu đề. Riêng trang Sản phẩm ghi thêm các sự kiện chi tiết; bốn trang Báo cáo không có panel này.'
  },
  {
    question: 'Các nút icon (đĩa mềm, khoá, cấm, thùng rác…) có ý nghĩa gì?',
    answer:
      'Đĩa mềm = Lưu; ổ khoá = Ghi sổ; mũi tên ngược = Đưa về nháp/Đặt lại; cấm = Huỷ; thùng rác = Xoá/Lưu trữ tuỳ ngữ cảnh; máy bay giấy = Gửi; tích = Xác nhận/Phê duyệt; đồng hồ = Yêu cầu phê duyệt; hoá đơn = Tạo hoá đơn từ đơn. Mọi icon đều có tooltip khi rê chuột và nhãn trợ năng (aria-label) tường minh.'
  },
  {
    question: 'Số liệu báo cáo có khớp với sổ sách không? Tôi kiểm chứng thế nào?',
    answer:
      'Báo cáo đọc trực tiếp từ sổ sách đã ghi sổ tại ngày/kỳ đã chọn. Cách kiểm chứng nhanh: chọn kỳ trên Bảng cân đối thử và xác nhận chip cân bằng xanh; xuống tận bút toán gốc từ dòng lá ở Báo cáo cân đối của tài khoản cần tra; đối chiếu dòng tổng ở chân Sổ cái với tổng của Bảng cân đối thử cùng kỳ.'
  },
  {
    question: 'Tôi là người mới, nên bắt đầu học hệ thống từ đâu?',
    answer:
      'Đọc mục “Bắt đầu nhanh” và các luồng A–I ngay trên trang này trước. Sau đó đi theo thứ tự: cấu hình nền → một luồng mua hoặc bán trọn vẹn (A hoặc B) → chuyển kho nội bộ khi cần đổi vị trí hàng trong kho (Luồng L) → thanh toán/đối soát → dựng nền nhân sự và bộ máy tính lương (Luồng F: → Lịch làm việc/Loại thời gian → Phân bổ ngày nghỉ → Nhóm quy tắc lương/Cấu trúc lương/Quy tắc lương → Nhân viên) → một kỳ nghỉ trọn vẹn (Luồng G) và một kỳ lương trọn vẹn (Luồng C) → hai tình huống sâu hay gây nhầm nhất: sửa sai sau khi đã thanh toán (Luồng H, vì sao Xác nhận/Ghi sổ lại không tự về Đã trả) và định giá kho periodic/real_time + chốt kỳ (Luồng I, vì sao 152 giữa kỳ có thể chưa khớp tồn thật) → báo cáo cuối kỳ. Mỗi thẻ chức năng đều có nút “Mở chức năng” dẫn thẳng tới màn hình thật để vừa đọc vừa thao tác, và có hai mục riêng “Cần chuẩn bị trước” + “Chức năng này ảnh hưởng tới đâu” để thấy chuỗi liên kết của nó.'
  },
  {
    question: 'Vì sao phải dựng nhiều trang nền trước khi tính lương, không khai báo luôn trên phiếu lương?',
    answer:
      'Phiếu lương chỉ là nơi hệ thống chạy công thức trên dữ liệu kỳ: ngày công/giờ tăng ca lấy từ Chấm công đã xác nhận, dòng nghỉ lấy từ đơn đã duyệt, công thức và tài khoản lấy từ Cấu trúc/Quy tắc lương, tỷ lệ trả theo loại lấy từ Loại thời gian, giờ chuẩn lấy từ Lịch làm việc. Khai báo tập trung ở các trang nền đó để một thay đổi (ví dụ đổi tỷ lệ phụ cấp) áp dụng nhất quán cho mọi nhân viên/kỳ thay vì sửa tay từng phiếu, đánh đổi là kỳ đầu tiên cần dựng đủ chuỗi theo Luồng F, các kỳ sau chỉ còn chấm công, duyệt nghỉ và lập/trả phiếu.'
  }
]

// VI: Phạm vi hệ thống, những năng lực máy chủ nghiệp vụ (BE) đã có nhưng giao diện hiện tại chưa mở màn hình
//     riêng. Mục này giúp người dùng phân biệt "hệ thống không làm được" với "chưa có nút bấm trên giao diện":
//     gặp các nghiệp vụ dưới đây cần xử lý qua cấu hình/quy trình khác hoặc chờ bổ sung màn hình.
// EN: System scope, capabilities the business backend already has but the current UI does not yet expose as
//     dedicated screens. This separates "the system cannot do it" from "there is no button yet".
export const SYSTEM_SCOPE_GROUPS: { title: string; icon: string; items: string[] }[] = [
  {
    title: 'Bán hàng & mua hàng',
    icon: 'tabler-tag',
    items: [
      'Đặt cọc và khấu trừ đặt cọc vào hoá đơn cuối (đơn bán/đơn mua).',
      'Dashboard vận hành mua hàng (RFQ trễ, receipt trễ, tỉ lệ đúng hạn).',
      'Chọn bảng giá trên form đơn bán; chiết khấu trên dòng; giảm giá/chiết khấu tiền.',
      'Đảo hoá đơn bằng chứng từ hoàn trả và đối trừ hoá đơn hoàn trả (refund): hệ thống đã có nghiệp vụ nền cho việc này nhưng giao diện chi tiết hoá đơn hiện tại chưa có nút/màn hình hoàn trả riêng. Lưu ý: sửa dòng hoá đơn nháp ở tab “Chi tiết hoá đơn” chỉ sửa được số lượng/đơn giá/diễn giải và xoá dòng, thuế của dòng đã có bị khóa và hoá đơn đã có dòng không thêm được dòng hàng mới (từ 2026-12-26), đừng nhầm với nghiệp vụ hoàn trả ở mục này.'
    ]
  },
  {
    title: 'Kho bãi',
    icon: 'tabler-box',
    items: [
      'Chi phí mua hàng phân bổ (landed cost), kiểm kê điều chỉnh tồn, huỷ hàng (scrap).',
      'Nút chốt định giá tồn kho cuối kỳ (closing) trên giao diện: hệ thống nền đã có đường chốt kỳ (chạy thử dryRun trước rồi chạy thật, sinh bút toán chốt STJ kiểm tra được ở Bút toán) nhưng chưa có nút bấm riêng trên FE, cần chốt kỳ thì liên hệ quản trị chạy theo Luồng I. Báo cáo kiểm toán định giá riêng cũng chưa có trang trên giao diện.',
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
      'Đối soát sao kê ngân hàng (nhập sao kê khớp từng dòng/theo lô, xử lý phí ngân hàng write-off), nhắc nợ quá hạn, báo cáo tuổi nợ phải thu/phải trả.'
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
      'Quản lý bản thân kế hoạch tích lũy/cộng dồn phép (định nghĩa chu kỳ cộng phép tự động): hệ thống đã có dữ liệu nền kế hoạch và đường chạy cộng dồn phía máy chủ, giao diện hiện chỉ cho chọn kế hoạch khi tạo phân bổ chứ chưa có màn hình dựng/sửa kế hoạch.',
      'Tạo đơn nghỉ cho nhiều nhân viên cùng lúc (nghỉ theo nhóm/phòng); đính kèm giấy tờ chứng minh cho loại nghỉ yêu cầu chứng từ; góc nhìn lịch/gantt năm như bản Odoo (hiện có lưới tháng ở Tổng quan ngày nghỉ (lưới tháng) và danh sách).',
      'Màn hình khai báo bộ quy tắc thời gian chấm công (quy tắc tăng ca theo tổng giờ/ngày, cửa sổ giờ đêm, dung sai phút…): hệ thống nền đã áp các quy tắc này khi phân loại ngày công và khi xác nhận ca nhưng chưa có trang cấu hình riêng trên giao diện, cần đổi quy tắc thì liên hệ quản trị. Một số dạng quy tắc (theo tuần, rule “ít hơn”) và việc tách dòng phụ cấp ca đêm trên phiếu lương cũng chưa áp. Chấm công vào/ra bằng nút (check-in/check-out), trạng thái ca và tổng hợp công theo kỳ cũng chưa có màn hình, hiện chấm công theo lưới tháng với ca nhập giờ trực tiếp.',
      'Tạo phiếu lương theo đợt lớn kèm kiểm toán lương (payroll audit) và sửa/tính lại trực tiếp trên phiếu đã lập: hiện lập phiếu lẻ và trả lương hàng loạt từ danh sách, chi tiết phiếu chỉ đọc (sửa dữ liệu nguồn ở Chấm công/Ngày nghỉ (danh sách + chi tiết)/Quy tắc lương rồi lập lại kỳ chưa chốt); phân bổ âm cho loại nghỉ cho phép âm cũng chưa có trên giao diện.'
    ]
  },
  {
    title: 'Báo cáo & cấu hình khác',
    icon: 'tabler-chart-bar',
    items: [
      'Nhiều báo cáo hệ thống đã có dữ liệu và cách tính nền nhưng chưa có trang riêng trên giao diện (hiện chỉ có 4 trang Báo cáo ở Kế toán → Báo cáo): tờ khai thuế GTGT (01/GTGT) và tổng hợp VAT đầu ra/đầu vào, sổ nhật ký chung S03a/S03b và sổ cái chung dạng báo cáo chuẩn, sổ/phiếu đối tác và sao kê khách hàng (kèm danh sách dòng còn mở), báo cáo nhật ký, tổng hợp điều hành, báo cáo đối soát ngân hàng, lưu chuyển tiền tệ (trực tiếp và gián tiếp), báo cáo thuế tổng hợp hai chiều thuế–tài khoản, niên đại công nợ (tuổi nợ phải thu/phải trả dạng báo cáo và dạng theo đối tác), nhắc nợ quá hạn, phân tích hoá đơn, biên lợi nhuận sản phẩm, báo cáo theo khoản mục chi phí/doanh thu phân bổ (analytic), chi phí chờ kết chuyển/doanh thu chưa thực hiện, kế hoạch khấu hao tài sản.',
      'Cấu hình nâng: phương thức thanh toán (payment method lines), vị thế thuế theo đối tác (fiscal positions), điều kiện thanh toán mẫu, cấu hình làm tròn tiền, tỉ giá theo ngày, bảng giá và giá nhà cung cấp, kho/vị trí/phân loại phiếu kho, tài khoản phân tích (analytic), bật/tắt tính năng landed cost/đa tiền tệ.'
    ]
  },
  {
    title: 'Danh mục nền chỉ có dữ liệu chọn (chưa có trang quản lý)',
    icon: 'tabler-list-check',
    items: [
      'Đối tác (khách hàng/nhà cung cấp) kèm vị thế thuế và thông tin định vị theo đối tác: hệ thống nền đã quản lý đầy đủ và tự áp vị thế thuế khi lập đơn/hoá đơn, nhưng giao diện chưa có màn hình danh mục đối tác, dữ liệu do quản trị khai báo.',
      'Đơn vị tính, nhóm thuế, quốc gia, công ty, phương thức thanh toán, điều kiện thanh toán mẫu, làm tròn tiền mặt, tỉ giá theo ngày, bảng giá/giá nhà cung cấp, kho–vị trí kho–loại phiếu kho, tài khoản phân tích: đều đã có dữ liệu nền và đường xử lý phía máy chủ, giao diện chỉ dùng làm ô chọn trong các form hiện có.',
      'Sổ tay cấu hình lương nâng cao: tham số của quy tắc lương theo ngày hiệu lực, danh mục loại nhập liệu phiếu lương, tài khoản phân tích trên dòng phiếu, phiếu lương và quy tắc lương hiện chỉ hưởng kết quả các cấu hình này chứ chưa có trang sửa riêng; riêng trang quản lý Loại cấu trúc lương đã được bỏ khỏi giao diện (dữ liệu loại vẫn còn để chọn ở Cấu trúc lương/Nhân viên).',
      'Tự động hoá ẩn trong luồng sẵn có: chênh lệch giá mua khi lập hoá đơn khác giá chuẩn, thuế cơ sở tiền mặt tự sinh khi thu/chi tiền đã đối soát, ghi nhận doanh thu/chi phí trả trước tự chạy khi ghi sổ hoá đơn có lịch trả trước, dòng phân bổ phân tích tự sinh khi ghi sổ, quy tắc lưu kho (putaway) tự áp khi xác nhận nhập, vị thế thuế tự áp theo đối tác trên đơn, người dùng thấy số liệu tự thay đổi sau khi lưu/ghi sổ là các cơ chế này vận hành, không phải lỗi; muốn đổi kết quả thì sửa cấu hình nền tương ứng qua quản trị.'
    ]
  },
  {
    title: 'Vận hành nội bộ',
    icon: 'tabler-settings-cog',
    items: [
      'Nhóm vận hành phía máy chủ không có màn hình nghiệp vụ cho người dùng cuối: dọn dữ liệu sau các phiên kiểm thử song song, đồng bộ số liệu lương ERP sang hệ thống tham chiếu, hoàn tác một chứng từ theo chuẩn nghiệp vụ, kiểm tra chuẩn bị dữ liệu để chạy kiểm thử, các việc này do quản trị chạy khi triển khai/kiểm thử hệ thống. Riêng việc chạy kiểm thử đối chiếu đã có giao diện ở trang Chạy kiểm thử.'
    ]
  }
]

// VI: Bảng dịch các mã trạng thái mà danh sách hiển thị nguyên văn chữ thường ở cột Trạng thái.
//     Ở trang chi tiết, cùng các trạng thái này được trình bày thành thanh nhiều đoạn tiếng Việt
//     (ví dụ Nháp → Đã ghi sổ → Đã huỷ) nên người dùng cần bảng đối chiếu này khi đọc danh sách.
// EN: Translation table for the lowercase status codes shown verbatim in the list Status column.
//     On detail pages the same statuses render as multi-segment Vietnamese bars, hence this cross-reference.
export const STATUS_CODE_GUIDE: { code: string; meaning: string; where: string }[] = [
  { code: 'draft', meaning: 'Nháp, chứng từ bản thử, sửa được, chưa chính thức', where: 'Bút toán, Chứng từ thanh toán, Phiếu lương, Yêu cầu báo giá, Báo giá' },
  { code: 'posted', meaning: 'Đã ghi sổ, chứng từ chính thức, đã khoá sửa', where: 'Bút toán, Hoá đơn bán hàng, Hoá đơn mua hàng, Chứng từ thanh toán' },
  { code: 'cancel', meaning: 'Đã huỷ, chứng từ đã bị huỷ, không còn hiệu lực', where: 'Bút toán, Chứng từ thanh toán, Đơn hàng, Phiếu kho' },
  { code: 'sent', meaning: 'Đã gửi, đã gửi cho đối tác, chờ phản hồi/xác nhận', where: 'Yêu cầu báo giá, Báo giá' },
  { code: 'to approve', meaning: 'Cần phê duyệt, đang chờ cấp duyệt, form bị khoá sửa', where: 'Yêu cầu báo giá (đơn mua)' },
  { code: 'purchase', meaning: 'Đơn mua hàng, yêu cầu báo giá đã được xác nhận thành đơn mua', where: 'Yêu cầu báo giá' },
  { code: 'sale', meaning: 'Đơn bán hàng, báo giá đã được xác nhận thành đơn bán', where: 'Báo giá' },
  { code: 'waiting', meaning: 'Chờ xử lý, phiếu kho đang chờ tới lượt xử lý', where: 'Phiếu nhập kho, Giao hàng, Chuyển kho nội bộ' },
  { code: 'confirmed', meaning: 'Đã xác nhận, phiếu kho đã được xác nhận, chờ chuẩn bị hàng', where: 'Phiếu nhập kho, Giao hàng, Chuyển kho nội bộ' },
  { code: 'assigned', meaning: 'Sẵn sàng, hàng đã sẵn sàng để nhập/giao (hệ thống có thể hiển thị là ready)', where: 'Phiếu nhập kho, Giao hàng, Chuyển kho nội bộ' },
  { code: 'done', meaning: 'Hoàn thành, phiếu kho đã xác nhận, tồn kho đã ghi', where: 'Phiếu nhập kho, Giao hàng, Chuyển kho nội bộ' },
  { code: 'validated', meaning: 'Đã duyệt, phiếu lương đã duyệt đủ điều kiện trả; đơn nghỉ/phân bổ đã duyệt có hiệu lực và trừ số dư', where: 'Phiếu lương, Ngày nghỉ, Phân bổ ngày nghỉ, Tổng quan ngày nghỉ' },
  { code: 'paid', meaning: 'Đã trả (phiếu lương) / Đã thanh toán (hoá đơn đã đối soát đủ)', where: 'Phiếu lương; cột Thanh toán và dải băng ở Hoá đơn bán hàng, Hoá đơn mua hàng' },
  { code: 'not_paid', meaning: 'Chưa thanh toán, hoá đơn chưa có khoản đối soát nào', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'partial', meaning: 'Thanh toán một phần, mới đối soát được một phần hoá đơn, còn phần nợ mở', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'in_payment', meaning: 'Đang thanh toán, tiền đã nhận/chi đang trên đường khớp vào hoá đơn (ví dụ qua sao kê) nhưng chưa coi là đã thanh toán đủ', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'reversed', meaning: 'Đã đảo chiều, hoá đơn đã đóng kín bằng chứng từ hoàn trả (refund), phân biệt với đã thanh toán bằng tiền thật', where: 'Cột Thanh toán ở Hoá đơn bán hàng, Hoá đơn mua hàng; dải băng chi tiết hoá đơn' },
  { code: 'confirm', meaning: 'Chờ duyệt, đơn nghỉ/phân bổ mới tạo, đang chờ duyệt (đơn nghỉ không có trạng thái Nháp)', where: 'Ngày nghỉ, Tổng quan ngày nghỉ, Phân bổ ngày nghỉ' },
  { code: 'validate1', meaning: 'Duyệt bước 1, đã qua lần duyệt đầu của loại duyệt hai bậc, cần duyệt/xác thực thêm lần nữa mới có hiệu lực (chưa trừ số dư)', where: 'Ngày nghỉ, Tổng quan ngày nghỉ, Phân bổ ngày nghỉ' },
  { code: 'refuse', meaning: 'Từ chối, đơn nghỉ/phân bổ bị từ chối, không có hiệu lực', where: 'Ngày nghỉ, Tổng quan ngày nghỉ, Phân bổ ngày nghỉ' },
  { code: 'true', meaning: 'Đang dùng, bản ghi danh mục/hồ sơ đang được sử dụng', where: 'Tài khoản, Tiền tệ, Thuế, Sổ nhật ký, Sản phẩm, Nhân viên, Loại thời gian, Lịch làm việc, Cấu trúc/Quy tắc lương, Vị trí công việc, Phòng ban' },
  { code: 'false', meaning: 'Đã lưu trữ, bản ghi đã ngừng dùng, không xoá khỏi lịch sử (riêng Loại nhân viên không có cột trạng thái này)', where: 'Các trang danh mục nêu trên' }
]

// VI: Thứ tự nhóm và thứ tự trong từng nhóm bám đúng menu người dùng nhìn thấy trên ứng dụng:
//     Kế toán (Nghiệp vụ → Hoá đơn → Cấu hình kế toán → Báo cáo) đứng đầu, rồi Nhân sự,
//     Bảng lương (kèm nhóm con Cấu hình bảng lương ở cuối), Kho, Mua hàng, Bán hàng, Tài liệu.
//     Mã F-xx chỉ dùng để ghép dữ liệu/neo mục lục, không phải tên menu.
// EN: Group and item order follow the real in-app menu the user sees: Accounting (Operations →
//     Invoices → Accounting config → Reports) first, then HR, Payroll (with its trailing
//     Payroll Configuration subgroup), Warehouse, Purchases, Sales, Documentation.
export const MODULE_GROUPS: { title: string; icon: string; codes: string[]; note: string }[] = [
  {
    title: 'Kế toán, Nghiệp vụ',
    icon: 'tabler-calculator',
    codes: ['F-04', 'F-21', 'F-16'],
    note: 'Bút toán sổ sách, thu/chi tiền qua chứng từ thanh toán và đối soát các dòng công nợ còn mở.'
  },
  {
    title: 'Kế toán, Hoá đơn',
    icon: 'tabler-file-invoice',
    codes: ['F-22', 'F-23'],
    note: 'Theo dõi riêng hoá đơn bán hàng (còn phải thu) và hoá đơn mua hàng (còn phải trả); chi tiết dùng chung trang Bút toán.'
  },
  {
    title: 'Kế toán, Cấu hình kế toán',
    icon: 'tabler-settings',
    codes: ['F-07', 'F-05', 'F-06', 'F-08'],
    note: 'Khai báo một lần trước khi phát sinh nghiệp vụ: sổ nhật ký, hệ thống tài khoản, tiền tệ và thuế.'
  },
  {
    title: 'Kế toán, Báo cáo',
    icon: 'tabler-chart-bar',
    codes: ['F-11', 'F-12', 'F-13', 'F-14'],
    note: 'Bộ báo cáo chuẩn cuối kỳ, được tổng hợp từ toàn bộ kết quả đã hạch toán của hệ thống, gồm bảng cân đối, bảng cân đối thử, sổ cái và kết quả kinh doanh B02, cho thấy tình hình tài chính và kết quả hoạt động của doanh nghiệp.'
  },
  {
    title: 'Nhân sự',
    icon: 'tabler-users-group',
    codes: ['F-01', 'F-33', 'F-34', 'F-35'],
    note: 'Hồ sơ nhân viên và cơ cấu tổ chức: nhân viên, loại nhân viên, vị trí công việc, phòng ban. Bốn tab trên hồ sơ nhân viên gắn phòng ban/vị trí/loại ở đây, lịch làm việc và cấu trúc lương ở menu gốc Bảng lương bên dưới.'
  },
  {
    title: 'Bảng lương',
    icon: 'tabler-cash-banknote',
    codes: ['F-02', 'F-25', 'F-24', 'F-26', 'F-03'],
    note: 'Nghiệp vụ thời gian và lương hằng kỳ nằm ở menu gốc Bảng lương đứng ngay sau Nhân sự: chấm công, ngày nghỉ (danh sách và lưới tổng quan tháng), phân bổ hạn mức nghỉ, rồi phiếu lương và trả lương. Các trang này liên kết thành một chuỗi với nhóm cấu hình bên dưới: thiếu một mắt xích nền là phiếu lương của kỳ sẽ thiếu dòng hoặc sai số.'
  },
  {
    title: 'Bảng lương, Cấu hình bảng lương',
    icon: 'tabler-settings',
    codes: ['F-27', 'F-28', 'F-29', 'F-30', 'F-32'],
    note: 'Nhóm con Cấu hình bảng lương ở cuối menu gốc Bảng lương (đứng ngay sau Nhân sự): khai báo một lần trước các kỳ lương, loại thời gian (loại công/nghỉ và tỷ lệ trả), lịch làm việc (giờ chuẩn), rồi bộ máy tính lương (cấu trúc lương, quy tắc lương theo thứ tự, nhóm quy tắc gom tổng). Đổi cấu hình ở đây áp dụng cho các kỳ lập sau, không tự sửa phiếu đã lập.'
  },
  {
    title: 'Kho',
    icon: 'tabler-box',
    codes: ['F-09', 'F-10', 'F-19', 'F-20', 'F-37'],
    note: 'Danh mục, sản phẩm, phiếu nhập kho từ đơn mua, phiếu giao hàng từ đơn bán (tự giữ chỗ khi sinh phiếu) và chuyển kho nội bộ giữa các vị trí trong cùng công ty; phiếu đã hoàn thành sửa sai bằng phiếu trả ngược.'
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
