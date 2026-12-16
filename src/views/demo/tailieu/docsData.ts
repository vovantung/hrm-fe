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

export type DocWorkflow = {
  anchor: string
  title: string
  icon: string
  summary: string
  steps: DocStep[]
}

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
      { name: 'Tab Kế toán — Định giá', detail: 'Theo thời gian thực (giá trị tồn ghi nhận ngay trên hoá đơn mua/bán) hoặc Định kỳ cuối kỳ (chốt điều chỉnh tồn vào cuối kỳ). Chọn sai mục này là nguyên nhân phổ biến khiến sổ kho không khớp kỳ vọng giữa kỳ.' }
    ],
    examples: [
      'Cần thêm nhóm hàng mới: tạo danh mục con dưới nhóm cha phù hợp, sang tab Kế toán chọn sẵn tài khoản/sổ/phương pháp, rồi Lưu một lần cho cả hai tab.',
      'Danh mục gõ nhầm tên không xoá được: đổi lại tên cho đúng (trang này không có chức năng xoá danh mục).'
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
    related: ['F-19', 'F-23', 'F-10', 'F-08']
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
      'Sửa dòng hoá đơn liên quan thuộc luồng hoá đơn riêng (chưa có màn hình sửa hoá đơn).'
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
    related: ['F-20', 'F-22', 'F-10', 'F-08']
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
      { title: 'Tạo bút toán nháp', detail: 'Bấm Tạo mới, chọn Sổ nhật ký và Ngày (bắt buộc), nhập tối thiểu 2 dòng (mỗi dòng chọn tài khoản, số tiền chỉ một phía Nợ hoặc Có), đảm bảo Tổng Nợ = Tổng Có rồi bấm Lưu. Bút toán ở trạng thái Nháp, số chứng từ được cấp khi ghi sổ.' },
      { title: 'Ghi sổ', detail: 'Trên bút toán nháp, bấm Ghi sổ (icon khoá). Nếu vừa sửa dòng, hệ thống tự lưu trước rồi mới ghi sổ. Sau ghi sổ, chứng từ được cấp số (MISC/…) và khoá sửa.' },
      { title: 'Đưa về nháp để sửa sai', detail: 'Trên chứng từ đã ghi sổ/đã huỷ, bấm Đưa về nháp (mũi tên ngược) và xác nhận. Đối soát cũ vẫn giữ nguyên — chỉ bị gỡ khi sửa số liệu nhạy cảm trên dòng đã đối soát (tài khoản/số tiền/ngày) và lưu.' },
      { title: 'Huỷ rồi xoá', detail: 'Bút toán nháp bấm Hủy (icon cấm) và xác nhận để về Đã huỷ, sau đó mới có nút Xoá (thùng rác) để xoá hẳn. Nháp chưa huỷ không xoá trực tiếp được.' },
      { title: 'Đọc khối hoá đơn (với INV/BILL)', detail: 'Mở một hoá đơn bán/mua sẽ thấy: dải băng chéo trạng thái thanh toán ở góc phải-dưới, số còn nợ/đã thanh toán, bảng Thanh toán liên quan (bấm dòng mở chứng từ thanh toán F-21) và bảng Đơn liên quan (bấm dòng mở đơn bán/mua), cùng tab “Chi tiết hoá đơn” liệt kê dòng hàng và tổng thuế.' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Bắt buộc có sổ + ngày; tối thiểu 2 dòng; mỗi dòng phải chọn tài khoản, số tiền không âm và chỉ đúng một phía dương; tổng Nợ phải bằng tổng Có — lỗi sẽ hiện ở dòng đỏ ngay dưới header kèm lý do cụ thể.',
      'Dòng hoá đơn luôn chỉ đọc ở trang này (sửa dòng hoá đơn thuộc luồng hoá đơn riêng chưa xây dựng) — nhưng nút Đưa về nháp/Ghi sổ/Huỷ vẫn hoạt động với hoá đơn như chứng từ thường.',
      'Chỉ sửa diễn giải/đối tác/ngày đáo hạn trên dòng đã đối soát thì đối soát giữ nguyên; sửa tài khoản/số tiền/ngày thì hệ thống gỡ đối soát trước khi ghi và hoá đơn liên quan tụt trạng thái thanh toán tương ứng.',
      'Dải băng thanh toán: xám = chưa thanh toán, cam = thanh toán một phần/đang thanh toán, xanh lá = đã thanh toán. Trạng thái này chỉ suy từ đối soát thật đã có — có tiền mà chưa đối soát vẫn là “chưa thanh toán”.'
    ],
    limits: [
      'Chưa sửa được dòng hàng của hoá đơn nháp tại trang này (giới hạn tạm thời — xem mục giới hạn phạm vi).',
      'Tuỳ chọn cột hiển thị của bảng dòng chỉ áp dụng trong phiên mở trang, chưa lưu bền vững.'
    ],
    prerequisites: ['Sổ nhật ký đích (F-07) và các tài khoản dự định hạch toán (F-05) phải đã có và đang sử dụng. Với hoá đơn/chứng từ thanh toán mở từ trang này, chứng từ gốc phải đã được lập từ đơn hoặc từ màn hình thanh toán tương ứng.'],
    outcome: 'Ghi sổ khoá chứng từ thành sổ chính thức và cấp số chứng từ theo sổ (ví dụ MISC/…, INV/…, BILL/…). Số liệu đã ghi sổ là căn cứ duy nhất của bốn báo cáo kế toán — chứng từ nháp không vào báo cáo. Đưa về nháp mở lại để sửa nhưng đối soát cũ vẫn giữ nguyên cho tới khi sửa số liệu nhạy cảm trên dòng đã đối soát.',
    actions: [
      { status: 'Tạo mới chưa lưu', actions: 'Chỉ có Lưu (đĩa mềm) để thành bản nháp — nút Ghi sổ chỉ xuất hiện sau khi đã lưu nháp' },
      { status: 'Nháp (bút toán tay)', actions: 'Sửa dòng ngay trên bảng • Ghi sổ (ổ khoá — tự lưu sửa đổi trước rồi mới ghi sổ, không có nút Lưu riêng ở chế độ sửa nháp) • Huỷ (có hộp xác nhận)' },
      { status: 'Nháp (hoá đơn/chứng từ sinh tự động)', actions: 'Dòng hàng chỉ đọc nhưng vẫn Ghi sổ đăng thẳng và Huỷ được' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp để sửa sai (mọi loại chứng từ, gồm cả hoá đơn đã trả tiền) — xem lưu ý đối soát ở mục quy tắc' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; riêng bút toán tay đã huỷ mới thêm nút Xoá hẳn — hoá đơn đã huỷ không xoá ở trang này' }
    ],
    fields: [
      { name: 'Thông tin chung — Sổ nhật ký, Ngày, Đối tác, Tham chiếu', detail: 'Sổ và Ngày bắt buộc. Số chứng từ được cấp khi ghi sổ, trước đó hiển thị “/”. Cột hiển thị của bảng dòng bật/tắt được bằng nút chọn cột ở ô cuối hàng tiêu đề bảng (chỉ giữ trong phiên mở trang này).' },
      { name: 'Tab Hạng mục — Tài khoản, Diễn giải, Đối tác, Ngày đến hạn, Nợ, Có', detail: 'Sửa tại chỗ khi bút toán tay đang nháp: mỗi dòng chọn tài khoản, nhập tiền đúng một phía Nợ hoặc Có, thêm/xoá dòng bằng nút trên bảng. Chân bảng luôn hiện dòng kiểm tra cân bằng Tổng Nợ = Tổng Có.' },
      { name: 'Khối hoá đơn (chỉ với INV/BILL)', detail: 'Số còn nợ (Còn phải thu với hoá đơn bán / Còn phải trả với hoá đơn mua) và Đã thanh toán chỉ đọc; bảng Thanh toán liên quan bấm dòng mở Chứng từ thanh toán; bảng Đơn liên quan bấm dòng mở đơn bán/mua gốc. Không có đơn khớp thì mục này hiện chữ nguồn hoá đơn.' },
      { name: 'Tab Chi tiết hoá đơn (chỉ với INV/BILL)', detail: 'Chỉ đọc: bảng dòng hàng hoá (sản phẩm, số lượng, đơn vị, đơn giá, thuế, thành tiền chưa thuế) và khối tổng cộng góc phải (trước thuế, thuế, tổng cộng, đã thanh toán, còn nợ) kèm tổng tiền bằng chữ.' },
      { name: 'Dải băng trạng thái thanh toán', detail: 'Dải băng chéo ở góc dưới-phải chi tiết hoá đơn: xám đậm là chưa thanh toán, cam đặc là một phần/đang thanh toán, xanh lá đặc là đã thanh toán. Trạng thái này chỉ tính từ đối soát thật đã có — có tiền mà chưa đối soát vẫn là chưa thanh toán.' }
    ],
    examples: [
      'Lưu bị chặn kèm dòng đỏ dưới tiêu đề: đọc đúng lý do được nêu (thiếu sổ/ngày, dòng chưa chọn tài khoản, tổng Nợ ≠ Có…) rồi sửa đúng điểm đó — trang này cố ý không dùng khung thông báo chung chung.',
      'Đã sửa bút toán thanh toán đã đối soát rồi lưu mà hoá đơn tụt xuống còn nợ: đúng thiết kế khi sửa tài khoản/số tiền/ngày của dòng đã đối soát (hệ thống gỡ đối soát trước khi ghi). Ghi sổ lại không tự đối soát — vào Đối soát (F-16) gắn lại. Chỉ sửa diễn giải/đối tác/ngày đáo hạn thì đối soát giữ nguyên.',
      'Muốn xoá một bút toán nháp: trang này không cho xoá trực tiếp — hãy Huỷ trước, khi đã ở trạng thái Đã huỷ nút Xoá mới hiện (riêng hoá đơn không xoá ở trang này).'
    ],
    related: ['F-22', 'F-23', 'F-21', 'F-16', 'F-07']
  },
  {
    code: 'F-21',
    anchor: 'chung-tu-thanh-toan',
    title: 'Chứng từ thanh toán',
    icon: 'tabler-cash-bank',
    route: '/accounting/customer-payments',
    menuPath: 'Kế toán → Nghiệp vụ → Chứng từ thanh toán',
    purpose:
      'Quản lý chứng từ thu tiền khách hàng và chi tiền nhà cung cấp: tạo từ một hoá đơn đã ghi sổ còn nợ, lưu nháp hoặc đăng ký+ghi sổ+đối soát một bước, kèm bảng hoá đơn liên quan và bút toán thanh toán sinh kèm.',
    when: ['Khách hàng trả tiền hoá đơn bán (thu tiền)', 'Cần trả tiền nhà cung cấp theo hoá đơn mua (chi tiền)', 'Cần xem một khoản thanh toán đã gắn với hoá đơn nào'],
    steps: [
      { title: 'Xem danh sách', detail: 'Tìm theo số chứng từ/đối tác, lọc Loại thanh toán (Tất cả/Thu tiền/Chi tiền), Trạng thái và khoảng ngày thanh toán. Bảng hiển thị số tiền, sổ nhật ký và trạng thái.' },
      { title: 'Tạo chứng từ từ hoá đơn', detail: 'Bấm Tạo mới, chọn Hoá đơn đã ghi sổ còn nợ (đối tác và loại thanh toán tự suy theo hoá đơn), chọn Sổ ngân hàng/tiền mặt, Ngày thanh toán; số tiền điền sẵn bằng số còn nợ — sửa xuống nếu trả một phần.' },
      { title: 'Lưu nháp hoặc Đăng ký và ghi sổ', detail: '“Lưu nháp” tạo chứng từ nháp (mã PAY… tạm). “Đăng ký và ghi sổ” ghi sổ + đối soát luôn một bước: hoá đơn về đã thanh toán (hoặc một phần), chứng từ nhận số bút toán thanh toán chính thức (ví dụ PCSH1/…, PBNK1/…).' },
      { title: 'Ghi sổ chứng từ nháp', detail: 'Mở chứng từ nháp, bấm Ghi sổ (icon tích) để sinh bút toán thanh toán; bấm Hủy (icon cấm) và xác nhận nếu không thanh toán nữa.' },
      { title: 'Kiểm tra liên kết', detail: 'Tab Thông tin chung hiển thị bảng Hoá đơn liên quan (bấm dòng mở hoá đơn ở trang Bút toán) và khối Bút toán thanh toán (bấm số bút toán để mở). Muốn sửa chứng từ đã ghi sổ, hãy đưa bút toán thanh toán về nháp ở trang Bút toán (F-04) trước.' }
    ],
    lifecycle: ['Nháp', 'Đã ghi sổ', 'Đã huỷ'],
    rules: [
      'Số tiền thanh toán không được vượt số còn nợ của hoá đơn; sổ phải là loại Ngân hàng/Tiền mặt.',
      'Hoá đơn chỉ được chọn khi đã ghi sổ và còn nợ.',
      'Đối tác/loại thanh toán không nhập tay — hệ thống ép theo hoá đơn để dòng công nợ đối trừ đúng (131/331).'
    ],
    limits: [
      'Một chứng từ hiện tại gắn đúng một hoá đơn (chưa phân bổ nhiều hoá đơn trên một chứng từ).',
      'Chưa có dòng phí/chiết khấu/write-off trên giao diện này.'
    ],
    prerequisites: ['Hoá đơn gốc phải đã ghi sổ và còn nợ (kiểm tra ở Hoá đơn bán/mua F-22/F-23), và phải có sổ loại Ngân hàng hoặc Tiền mặt (F-07) để chọn làm sổ thu/chi.'],
    outcome: '“Đăng ký và ghi sổ” một bước sẽ sinh bút toán thanh toán (tiền ngân hàng/tiền mặt đối ứng công nợ), cấp số chứng từ theo sổ và tự gắn đối soát với hoá đơn: hoá đơn về Đã thanh toán nếu trả đủ, hoặc một phần nếu trả thiếu. “Lưu nháp” chỉ tạo chứng từ nháp (chưa sinh bút toán, chưa đổi trạng thái hoá đơn) cho tới khi bấm Ghi sổ.',
    actions: [
      { status: 'Tạo mới', actions: 'Lưu nháp (đĩa mềm) • Đăng ký và ghi sổ thanh toán (dấu tích — ghi sổ và đối soát luôn một bước)' },
      { status: 'Nháp', actions: 'Ghi sổ chứng từ thanh toán (dấu tích — lưu ý trang này dùng dấu tích, khác ổ khoá Ghi sổ ở Bút toán) • Huỷ (có hộp xác nhận)' },
      { status: 'Đã ghi sổ / Đã huỷ', actions: 'Không còn nút hành động — chỉ xem. Muốn sửa chứng từ đã ghi sổ: đưa bút toán thanh toán của nó về nháp ở trang Bút toán (F-04) trước' }
    ],
    fields: [
      { name: 'Hoá đơn', detail: 'Bắt buộc khi tạo mới, chỉ liệt kê hoá đơn đã ghi sổ còn nợ và nhãn đã ghi sẵn số còn nợ. Mỗi chứng từ gắn đúng một hoá đơn ở thời điểm hiện tại.' },
      { name: 'Đối tác và Loại thanh toán', detail: 'Chỉ đọc, tự suy từ hoá đơn đã chọn (hoá đơn bán → Thu tiền từ khách; hoá đơn mua → Chi tiền cho nhà cung cấp) — không nhập tay để dòng công nợ đối trừ đúng đối tác/tài khoản của hoá đơn.' },
      { name: 'Sổ nhật ký', detail: 'Bắt buộc khi tạo mới, chỉ chọn được sổ Ngân hàng/Tiền mặt (đã loại sẵn các loại sổ khác).' },
      { name: 'Ngày thanh toán và Số tiền', detail: 'Số tiền điền sẵn bằng số còn nợ của hoá đơn — sửa xuống nếu trả một phần; không được vượt số còn nợ và phải lớn hơn 0.' },
      { name: 'Bảng Hoá đơn liên quan (chi tiết)', detail: 'Số hoá đơn, loại chứng từ, ngày, trạng thái, tổng tiền, đã đối soát với chứng từ này và còn nợ; bấm dòng mở hoá đơn ở trang Bút toán. Khi đang tạo trên form, bảng dựng sẵn một dòng tạm từ hoá đơn đã chọn để đối chiếu trước khi lưu.' },
      { name: 'Khối Bút toán thanh toán (chi tiết)', detail: 'Số bút toán sinh kèm bấm mở được sang trang Bút toán; chứng từ nháp chưa có bút toán sẽ ghi chú rõ. Số chứng từ đã ghi sổ chính là số bút toán này.' },
      { name: 'Tab Thông tin khác — Ghi chú', detail: 'Chỉ đọc (khoá sửa). Ghi chú chứng từ do hệ thống tự điền theo số hoá đơn khi tạo.' }
    ],
    examples: [
      'Hoá đơn cần thanh toán không hiện trong ô chọn khi Tạo mới: hoá đơn đó chưa ghi sổ hoặc đã trả hết còn nợ — mở Hoá đơn bán/mua (F-22/F-23) kiểm tra trạng thái và số còn nợ.',
      'Đã trả tiền nhưng hoá đơn vẫn “chưa thanh toán”: chứng từ thanh toán mới ở nháp hoặc đã ghi sổ mà chưa đối soát — hãy Ghi sổ chứng từ nháp, hoặc vào Đối soát (F-16) gắn cặp dòng tương ứng; cách chắc chắn nhất ngay từ đầu là dùng nút “Đăng ký và ghi sổ”.',
      'Sai số tiền sau khi đã ghi sổ: không sửa trực tiếp ở trang này — đưa bút toán thanh toán về nháp ở trang Bút toán rồi sửa (đọc cảnh báo gỡ đối soát ở F-04 trước khi lưu).'
    ],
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
      { title: 'Thao tác như bút toán', detail: 'Trong chi tiết hoá đơn, các nút Đưa về nháp/Ghi sổ/Huỷ hoạt động như ở trang Bút toán; dòng hàng hoá đơn chỉ đọc.' }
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
      { status: 'Nháp (ở chi tiết)', actions: 'Ghi sổ đăng thẳng • Huỷ — dòng hàng hoá đơn chỉ đọc' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp nếu cần sửa sai ở tầng chứng từ (đối soát giữ nguyên tới khi sửa số liệu nhạy cảm)' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; không xoá hoá đơn ở trang này' }
    ],
    fields: [
      { name: 'Hai cột dễ nhầm: Thanh toán và Trạng thái', detail: 'Cột Thanh toán đã dịch tiếng Việt (Chưa thanh toán / Thanh toán một phần / Đang thanh toán / Đã thanh toán / Đã đảo chiều) và cho biết tình hình tiền của hoá đơn. Cột Trạng thái bên cạnh là mã ngắn gọn của hệ thống về vòng đời chứng từ (nháp/đã ghi sổ/đã huỷ) — đọc tình hình thu tiền thì nhìn cột Thanh toán.' },
      { name: 'Còn phải thu', detail: 'Phần hoá đơn khách còn nợ tại thời điểm xem, suy từ các khoản đã đối soát thật — có chứng từ thu tiền mà chưa đối soát thì số này chưa giảm.' },
      { name: 'Chi tiết hoá đơn (mở từ danh sách)', detail: 'Trang chi tiết dùng chung với Bút toán (F-04): khối còn phải thu/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn bán liên quan, tab Chi tiết hoá đơn với dòng hàng và tổng thuế, dải băng màu trạng thái thanh toán ở góc dưới-phải. Nút Quay lại đưa về đúng danh sách Hoá đơn bán hàng này.' }
    ],
    examples: [
      'Khách đã chuyển tiền nhưng cột Còn phải thu chưa giảm: khoản tiền đó chưa được đối soát với hoá đơn — tạo Thu tiền bằng “Đăng ký và ghi sổ” (F-21) hoặc gắn đối soát ở F-16.',
      'Hoá đơn vừa lập từ đơn bán hiện “(Chứng từ nháp)”: chưa có số là bình thường — mở chi tiết kiểm tra dòng hàng/tổng rồi Ghi sổ để cấp số INV và đưa vào công nợ.'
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
      { title: 'Thao tác như bút toán', detail: 'Các nút Đưa về nháp/Ghi sổ/Huỷ hoạt động như trang Bút toán; dòng hàng hoá đơn chỉ đọc.' }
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
      { status: 'Nháp (ở chi tiết)', actions: 'Ghi sổ đăng thẳng • Huỷ — dòng hàng hoá đơn chỉ đọc' },
      { status: 'Đã ghi sổ', actions: 'Đưa về nháp nếu cần sửa sai ở tầng chứng từ (đối soát giữ nguyên tới khi sửa số liệu nhạy cảm)' },
      { status: 'Đã huỷ', actions: 'Đưa về nháp để hoàn huỷ; không xoá hoá đơn ở trang này' }
    ],
    fields: [
      { name: 'Hai cột dễ nhầm: Thanh toán và Trạng thái', detail: 'Cột Thanh toán đã dịch tiếng Việt (Chưa thanh toán / Thanh toán một phần / Đang thanh toán / Đã thanh toán / Đã đảo chiều) và cho biết tình hình tiền của hoá đơn. Cột Trạng thái bên cạnh là mã ngắn gọn về vòng đời chứng từ (nháp/đã ghi sổ/đã huỷ) — đọc tình hình trả tiền thì nhìn cột Thanh toán.' },
      { name: 'Còn phải trả', detail: 'Phần hoá đơn còn nợ nhà cung cấp tại thời điểm xem (phía bán gọi là Còn phải thu). Số này chỉ giảm khi có đối soát thật với chứng từ chi tiền.' },
      { name: 'Chi tiết hoá đơn (mở từ danh sách)', detail: 'Trang chi tiết dùng chung với Bút toán (F-04): khối còn phải trả/đã thanh toán, bảng Thanh toán liên quan, bảng Đơn mua liên quan (bấm dòng mở Yêu cầu báo giá F-17), tab Chi tiết hoá đơn với dòng hàng và tổng thuế, dải băng màu trạng thái thanh toán ở góc dưới-phải. Nút Quay lại đưa về đúng danh sách Hoá đơn mua hàng này.' }
    ],
    examples: [
      'Đã chi tiền cho nhà cung cấp nhưng Còn phải trả chưa giảm: khoản chi đó chưa đối soát với hoá đơn — dùng “Đăng ký và ghi sổ” ở Chứng từ thanh toán (F-21) hoặc gắn đối soát ở F-16.',
      'Hoá đơn mua mới lập từ đơn hiện “(Chứng từ nháp)”: mở chi tiết kiểm tra dòng hàng, thuế và tổng (đặc biệt phần đã nhận chưa lập hoá đơn) rồi Ghi sổ để cấp số BILL và đưa vào phải trả.'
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
      { title: 'Chọn cặp đối ứng', detail: 'Tích đúng hai dòng: một bên Nợ, một bên Có, cùng tài khoản công nợ và cùng đối tác, thuộc hai chứng từ khác nhau. Dòng trạng thái phía trên sẽ báo hợp lệ/không hợp lệ kèm lý do và số tiền đối soát dự kiến (= phần còn nợ nhỏ hơn trong hai phía).' },
      { title: 'Đối soát', detail: 'Bấm Đối soát (chỉ bật khi cặp hợp lệ) và xác nhận trong hộp thoại. Hệ thống tạo đối soát với số tiền = min(còn nợ hai phía), đồng bộ trạng thái thanh toán cho cả hai chứng từ.' },
      { title: 'Kiểm tra kết quả', detail: 'Danh sách tải lại: hai dòng đã đối soát biến mất hoặc giảm phần còn nợ. Thông báo xanh hiện số tiền và hai chứng từ vừa đối soát; mở lại hoá đơn sẽ thấy trạng thái thanh toán cập nhật và chứng từ thanh toán xuất hiện ở bảng Thanh toán liên quan.' }
    ],
    rules: [
      'Hai dòng cùng một chứng từ bị từ chối ở màn hình này.',
      'Số tiền đối soát luôn do hệ thống tính (min hai phần còn nợ) — người dùng không nhập tay.',
      'Chỉ dòng trên chứng từ đã ghi sổ mới được đối soát; mọi kiểm tra đều được hệ thống kiểm lại trước khi tạo đối soát.'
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
    related: ['F-02', 'F-03']
  },
  {
    code: 'F-02',
    anchor: 'cham-cong',
    title: 'Chấm công',
    icon: 'tabler-calendar-check',
    route: '/hr/chamcong',
    menuPath: 'Nhân sự → Chấm công',
    purpose:
      'Xem chấm công dạng lưới tháng kiểu biểu đồ Gantt của Odoo: hàng là nhân viên, cột là từng ngày, mỗi ô hiện giờ làm thường và tăng ca; ngày nghỉ theo lịch làm việc được tô mờ. Bấm ô ngày có chấm công để xem/sửa/xoá từng ca trong ngày.',
    when: ['Cần rà soát công ngày của nhân viên trong tháng', 'Cần sửa giờ vào/ra một ca bị ghi sai', 'Cần xác nhận/từ chối giờ công của một loại công trong ngày'],
    steps: [
      { title: 'Chọn tháng', detail: 'Dùng nút trước/sau hoặc bộ chọn tháng; lưới tải lại theo tháng. Bấm nút Tải lại (icon làm mới) để tải tươi dữ liệu.' },
      { title: 'Đọc lưới tháng', detail: 'Mỗi ô ngày hiện giờ làm thường (ví dụ 8) và tăng ca màu đỏ (+1). Rê chuột lên ô để xem tooltip chi tiết dạng giờ–phút, gồm công thường/tăng ca và dòng “Ngày nghỉ theo lịch làm việc” khi là ngày nghỉ. Ô hôm nay được tô cam nhạt.' },
      { title: 'Mở hộp thoại ngày', detail: 'Bấm vào ô ngày có chấm công (ô trống không mở gì). Hộp thoại nổi hiện tên nhân viên + ngày, hai thẻ tổng giờ thường/tăng ca, các tab theo loại công và danh sách ca (Giờ vào/Giờ ra). Kéo tiêu đề hộp thoại để di chuyển cửa sổ.' },
      { title: 'Sửa một ca', detail: 'Đổi Giờ vào/Giờ ra trên thẻ ca (tổng giờ cập nhật ngay trên thẻ tóm tắt) rồi bấm Lưu trên thẻ đó. Giờ nhập theo giờ Việt Nam, hệ thống tự đổi khi gửi.' },
      { title: 'Xác nhận / Từ chối theo tab', detail: 'Chọn tab loại công tương ứng rồi bấm nút hành động duy nhất trên hàng trạng thái: Xác nhận (icon tích) để xác nhận mọi ca thuộc tab, hoặc Từ chối (icon cấm) để đưa về nháp. Wordmark cạnh nút cho biết trạng thái hiện tại của tab (Nháp/Đã xác nhận).' },
      { title: 'Xoá ca', detail: 'Bấm Xoá trên thẻ ca và xác nhận. Đóng hộp thoại để lưới tháng tự tải lại.' }
    ],
    rules: [
      'Ngày nghỉ theo lịch được tính theo lịch tuần của nhân viên (mặc định Thứ Hai–Thứ Sáu, 8 giờ/ngày khi chưa cấu hình), trừ các ngày lễ chung của công ty.',
      'Giờ làm thường trong ô = tổng (giờ làm − tăng ca) của các ca trong ngày; ca qua nửa đêm được hiểu là kết thúc ngày kế tiếp.',
      'Khi lưu ca, loại công/trạng thái/tăng ca đã duyệt được giữ nguyên — sửa giờ không làm mất dòng tăng ca riêng.'
    ],
    limits: [
      'Chưa tạo ca mới ngay trên ô lưới — chỉ xem/sửa/xoá các ca đã có qua hộp thoại ngày.',
      'Chưa có màn hình chấm công bằng nút vào/ca ra (check-in/check-out), xem trạng thái ca hay tổng hợp chấm công; nghỉ phép và phân bổ hạn mức nghỉ cũng chưa có trang riêng trên giao diện (xem mục Phạm vi hệ thống).'
    ],
    prerequisites: ['Nhân viên phải đã có hồ sơ (F-01). Lịch tuần/lễ chung của công ty là dữ liệu nền của hệ thống: nếu nhân viên chưa được cấu hình lịch riêng, hệ thống mặc định Thứ Hai–Thứ Sáu, 8 giờ mỗi ngày để tính ngày nghỉ.'],
    outcome: 'Ca đã sửa/xác nhận là căn cứ ngày công khi lập phiếu lương (F-03): chỉ công đã xác nhận mới tính vào lương, và tăng ca đã duyệt mới thành dòng tăng ca được trả. Sửa giờ trong hộp thoại ngày cập nhật ngay hai thẻ tổng giờ thường/tăng ca trên hộp thoại trước cả khi bấm Lưu từng ca.',
    actions: [
      { status: 'Lưới tháng', actions: 'Chọn tháng trước/sau hoặc bộ chọn tháng; Tải lại để lấy số liệu mới nhất; rê chuột lên ô ngày để xem tóm tắt, bấm ô có chấm công để mở chi tiết ngày (ô trống không mở gì)' },
      { status: 'Hộp thoại ngày — tab loại công đang Nháp', actions: 'Sửa Giờ vào/Giờ ra từng ca rồi Lưu trên thẻ ca; bấm Xác nhận để xác nhận mọi ca thuộc tab; Xoá từng ca có xác nhận ngay trong thẻ' },
      { status: 'Hộp thoại ngày — tab đã Xác nhận', actions: 'Bấm Từ chối (biểu tượng cấm) để đưa cả tab về Nháp nếu cần sửa lại — tại một thời điểm chỉ có đúng một nút hành động này' }
    ],
    fields: [
      { name: 'Ô ngày trên lưới', detail: 'Số thường là giờ làm thường của ngày, phần “+số” màu đỏ là tăng ca; ca đang mở (chưa có giờ ra) hiện giờ vào thay vì số giờ. Cột cuối là tổng tháng của từng nhân viên, hàng cuối là tổng tháng theo từng ngày. Cột hôm nay tô cam nhạt cả header lẫn thân bảng; ngày nghỉ theo lịch được tô mờ riêng theo từng người.' },
      { name: 'Chú thích khi rê chuột lên ô', detail: 'Hiện tên nhân viên — ngày, công thường và tăng ca dạng giờ–phút, thêm dòng “Ngày nghỉ theo lịch làm việc” khi là ngày nghỉ và gợi ý bấm để xem/sửa. Chú thích không liệt kê giờ vào/ra từng ca — muốn xem giờ cụ thể phải bấm mở hộp thoại ngày.' },
      { name: 'Hộp thoại ngày — thẻ tóm tắt và tab loại công', detail: 'Hai thẻ Giờ thường/Tăng ca tự cập nhật ngay khi sửa giờ. Các tab tự hiện theo loại công có trong ngày đó; mỗi tab có thanh trạng thái Nháp/Đã xác nhận riêng và nút hành động duy nhất cho cả tab.' },
      { name: 'Thẻ ca — Giờ vào/Giờ ra', detail: 'Nhập theo giờ Việt Nam, ca kết thúc qua nửa đêm được hiểu là sang ngày kế tiếp. Ca thiếu giờ vào sẽ chặn việc đổi trạng thái cả tab. Có nghỉ giữa ca (ví dụ nghỉ trưa) cần trừ vào giờ công tính lương — kiểm tra lại giờ ra/vào của ca dài khi rà soát.' }
    ],
    examples: [
      'Ô ngày hiện giờ vào thay vì số giờ: ca đó đang mở (chưa ghi giờ ra) — bấm mở hộp thoại ngày, bổ sung Giờ ra rồi Lưu ca đó.',
      'Ngày nghỉ theo lịch tô mờ nhưng đã có công: lịch nghỉ chỉ là nền để tính giờ chuẩn; ca làm thật vẫn hiện số giờ và vẫn mở hộp thoại ngày như bình thường.',
      'Sửa giờ xong đóng hộp thoại mà lưới chưa đổi: lưới tải lại khi đóng hộp thoại — nếu vẫn cũ, bấm Tải lại ở hàng tiêu đề để tải tươi dữ liệu tháng.'
    ],
    related: ['F-01', 'F-03']
  },
  {
    code: 'F-03',
    anchor: 'phieu-luong',
    title: 'Phiếu lương',
    icon: 'tabler-cash',
    route: '/hr/payslips',
    menuPath: 'Nhân sự → Phiếu lương',
    purpose:
      'Quản lý phiếu lương: danh sách có chọn nhiều để trả lương hàng loạt; chi tiết chỉ đọc theo mẫu phiếu lương gồm 4 tab Ngày công, Tính lương, Nhập liệu, Thông tin khác; tạo phiếu lương mới.',
    when: ['Cần xem bảng lương của nhân viên theo kỳ', 'Cần trả lương cho nhiều nhân viên trong một lần', 'Cần lập phiếu lương mới cho một nhân viên/kỳ'],
    steps: [
      { title: 'Tìm và lọc phiếu lương', detail: 'Gõ ô tìm kiếm và lọc theo Trạng thái. Bấm Tải lại để tải dữ liệu mới.' },
      { title: 'Xem chi tiết phiếu', detail: 'Bấm vào một dòng: header hiện tên nhân viên, wordmark trạng thái (draft → validated → paid), thực nhận và ngày công trả lương. Xem 4 tab: Ngày công (dòng công có trả/không trả), Tính lương (các dòng tính), Nhập liệu (khoản nhập tay), Thông tin khác (lưới thông tin chỉ đọc).' },
      { title: 'Trả lương hàng loạt', detail: 'Tích chọn các phiếu cần trả ở danh sách, bấm “Trả lương (n)”, chọn Sổ nhật ký ngân hàng/tiền mặt chuyển tiền, ngày thanh toán và tham chiếu rồi xác nhận. Với mỗi dòng phải trả lương còn nợ của từng phiếu, hệ thống tự sinh một chứng từ thanh toán kèm bút toán đối ứng (có thể xem lại ở Chứng từ thanh toán, F-21) và chuyển phiếu sang Đã trả.' },
      { title: 'Tạo phiếu lương mới', detail: 'Bấm Tạo phiếu, chọn nhân viên và kỳ lương (từ ngày–đến ngày). Dòng nhập liệu nếu có là tuỳ chọn: mỗi dòng cần số tiền và mã loại nhập liệu (ô “Input Type ID” dạng số ngay trên form). Gửi lưu xong phiếu tự được tính và ở trạng thái Đã duyệt luôn — không có bước nháp riêng cho phiếu tạo lẻ. Nếu hệ thống báo lỗi, hãy kiểm tra lại nhân viên/kỳ và các dòng nhập liệu đã kê khai.' }
    ],
    lifecycle: ['Nháp', 'Đã duyệt', 'Đã trả'],
    rules: [
      'Nhân viên cần có hồ sơ lương đang hiệu lực bao phủ kỳ lương và cấu trúc lương ở tab Lương & Hợp đồng (F-01), kèm lịch làm việc và chấm công/nghỉ đã duyệt trong kỳ — thiếu một trong các cấu hình này, hệ thống sẽ chặn việc tạo phiếu và nêu lý do.',
      'Chi tiết phiếu lương là chỉ đọc ở giao diện hiện tại (chưa có đường sửa/tính lại trên trang) — không có nút Lưu.',
      'Số “Ngày công trả lương” trên header được hệ thống tính từ các dòng công có đánh dấu được trả.',
      'Danh sách mỗi trang 3 phiếu, trên tối đa 100 phiếu mới nhất — hãy tìm/lọc kỹ khi cần tra phiếu cũ hơn khoảng này (các trang danh sách khác thường hiện 20 dòng/trang).'
    ],
    limits: [
      'Chưa có nút sửa/tính lại phiếu trên chi tiết vì hệ thống lương chưa mở đường sửa tương ứng.',
      'Một số danh mục loại nhập liệu có thể lộ lỗi hệ thống cũ khi tạo phiếu có dòng nhập liệu — hãy lưu ý thông báo lỗi dòng đỏ nếu gặp.'
    ],
    prerequisites: ['Hồ sơ lương của nhân viên đang hiệu lực phủ kỳ lương (F-01), chấm công trong kỳ đã xác nhận (F-02) và có sẵn sổ nhật ký ngân hàng/tiền mặt nếu sắp trả lương. Nghỉ phép đã duyệt của nhân viên (nếu có) cũng được tính vào ngày công của phiếu.'],
    outcome: 'Phiếu lương lẻ sau khi tạo đã ở trạng thái Đã duyệt kèm bút toán lương đã ghi sổ (chi phí lương đối ứng phải trả lương). Trả lương xong phiếu chuyển Đã trả, sinh chứng từ thanh toán riêng cho từng dòng phải trả còn nợ — xem lại được ở Chứng từ thanh toán (F-21), không mở bút toán trực tiếp từ dòng ghi số hiệu trên chi tiết phiếu lương được.',
    actions: [
      { status: 'Danh sách', actions: 'Tìm/lọc trạng thái; tích chọn nhiều phiếu rồi bấm “Trả lương (n)” (nút khoá khi chưa chọn phiếu nào); bấm Tạo phiếu để lập phiếu mới. Giao diện không tự chặn theo trạng thái khi tích chọn — đủ điều kiện trả hay không do hệ thống kiểm khi xác nhận trả.' },
      { status: 'Chi tiết phiếu', actions: 'Chỉ xem cả bốn tab (không có nút Lưu/sửa) — muốn sửa ngày công phải sửa ở Chấm công (F-02) trước khi lập phiếu' },
      { status: 'Trả lương (hộp thoại)', actions: 'Chọn sổ ngân hàng/tiền mặt trả lương, Ngày thanh toán (mặc định hôm nay), Tham chiếu (mặc định dạng PAYROLL-năm-tháng) rồi xác nhận — nút xác nhận khoá cho tới khi chọn được sổ' }
    ],
    fields: [
      { name: 'Danh sách — các cột và dòng tổng', detail: 'Nhân viên, Kỳ lương, Cấu trúc lương, Ngày công trả lương, Lương cơ bản, Tổng thu nhập, Thực nhận và Trạng thái; chân bảng có dòng tổng của toàn bộ phiếu đã tải để đối chiếu nhanh tổng quỹ lương.' },
      { name: 'Tab Ngày công', detail: 'Chỉ đọc: loại ngày công, mã, số ngày, số giờ, thành tiền và chip Có trả/Không trả — gồm cả ngày tăng ca đã duyệt và ngày nghỉ đã duyệt trong kỳ thuộc diện trả.' },
      { name: 'Tab Tính lương', detail: 'Chỉ đọc: từng dòng tính của cấu trúc lương (mã, tên dòng, số lượng, tỷ lệ %, đơn giá/số tiền, thành tiền).' },
      { name: 'Tab Nhập liệu', detail: 'Chỉ đọc trên chi tiết: các khoản nhập tay kèm khi tạo phiếu (mã, tên, số tiền). Trên form tạo, mỗi dòng nhập liệu cần nhập ô số “Input Type ID” — đó là mã loại khoản nhập liệu theo cấu hình lương; để trống hoặc sai mã sẽ bị chặn khi gửi.' },
      { name: 'Tab Thông tin khác', detail: 'Chỉ đọc: nhân viên, phòng ban, chức danh, công ty, kỳ lương, cấu trúc lương, ngày ghi sổ, sổ nhật ký lương, bút toán, tiền tệ và tổng ngày công/giờ. Các ô dạng “#số” chỉ để đối chiếu, không bấm mở sang trang Bút toán được.' },
      { name: 'Header chi tiết', detail: 'Tên nhân viên, thanh trạng thái Nháp → Đã duyệt → Đã trả, Thực nhận và Ngày công trả lương (tổng số ngày thuộc dòng công được trả).' }
    ],
    examples: [
      'Không tạo được phiếu cho một nhân viên: kiểm tra lại hồ sơ lương đang hiệu lực phủ kỳ và có cấu trúc lương chưa (F-01), kỳ lương chọn có chấm công đã xác nhận trong kỳ chưa (F-02) — hệ thống sẽ nêu trong thông báo lỗi khi gửi.',
      'Phiếu vừa tạo đã hiện Đã duyệt chứ không phải Nháp: đúng thiết kế với phiếu tạo lẻ — phiếu tự tính và ghi bút toán lương ngay khi tạo thành công.',
      'Một số khoản nhập liệu không lưu được kèm lỗi hệ thống: loại nhập liệu thuộc cấu hình cũ có thể thiếu dữ liệu nền — bỏ qua dòng nhập liệu đó và liên hệ quản trị nếu vẫn cần khoản đó trên phiếu.'
    ],
    related: ['F-01', 'F-02', 'F-04']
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
      { title: '4. Tạo hoá đơn mua (BILL)', detail: 'Từ đơn mua đã xác nhận, bấm Tạo hoá đơn mua (F-17) — hệ thống chỉ lập hoá đơn cho phần hàng đã nhận thực tế và chưa lập hoá đơn, hoá đơn nháp mở ngay ở trang Bút toán/Hoá đơn mua (F-23). Kiểm tra dòng hàng, thuế và tổng rồi Ghi sổ hoá đơn; phần hàng còn chưa nhận sẽ lập hoá đơn ở lần tạo tiếp theo sau khi nhập kho tiếp.' },
      { title: '5. Trả tiền nhà cung cấp', detail: 'Tại Chứng từ thanh toán (F-21): chọn hoá đơn BILL còn nợ → Đăng ký và ghi sổ. Chứng từ thanh toán đối soát ngay với hoá đơn, hoá đơn chuyển sang đã thanh toán (dải băng xanh ở F-23).' },
      { title: '6. Đối soát bù khi cần', detail: 'Nếu chứng từ thanh toán đã ghi sổ nhưng hoá đơn vẫn còn nợ (chưa đối soát), vào Đối soát (F-16) chọn cặp dòng Nợ/Có công nợ tương ứng để gắn đối soát.' },
      { title: '7. Kiểm tra sổ cuối kỳ', detail: 'Rà soát bằng Bảng cân đối thử (F-12), Sổ cái chung (F-13) và Bảng cân đối kế toán (F-11).' }
    ] as DocWorkflowStep[]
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
      { title: '4. Lập hoá đơn bán (INV)', detail: 'Từ đơn bán đã xác nhận, bấm Tạo hoá đơn bán hàng (F-18) — hệ thống chỉ lập hoá đơn cho phần hàng đã giao thực tế và chưa lập hoá đơn; hoá đơn nháp mở ở trang Bút toán/Hoá đơn bán (F-22). Kiểm tra dòng hàng, thuế, tổng rồi Ghi sổ. Phần chưa giao sẽ lập hoá đơn ở lần tạo tiếp theo sau khi giao tiếp.' },
      { title: '5. Thu tiền khách hàng', detail: 'Tại Chứng từ thanh toán (F-21): chọn hoá đơn INV còn nợ → Đăng ký và ghi sổ. Hoá đơn về Đã thanh toán khi đối soát đủ; thanh toán một phần hiện dải băng cam “Thanh toán một phần”.' },
      { title: '6. Đối soát bù & công nợ', detail: 'Chứng từ đã ghi sổ mà chưa gắn hoá đơn: xử lý ở Đối soát (F-16). Theo dõi tồn công nợ ở danh sách Hoá đơn bán hàng (F-22, cột Còn phải thu).' },
      { title: '7. Kiểm tra sổ cuối kỳ', detail: 'Đối chiếu doanh thu/công nợ qua Sổ cái (F-13), Cân đối thử (F-12) và Kết quả kinh doanh B02 (F-14).' }
    ] as DocWorkflowStep[]
  },
  {
    anchor: 'luong-luong',
    title: 'Luồng C — Nhân viên → Chấm công → Phiếu lương → Trả lương',
    icon: 'tabler-cash',
    summary: 'Luồng nhân sự/lương từ hồ sơ nhân viên, công ngày trong tháng tới khi trả lương hàng loạt qua sổ nhật ký.',
    steps: [
      { title: '1. Hồ sơ nhân viên', detail: 'Khai báo nhân viên ở F-01 với đủ 4 tab (công việc, lương & hợp đồng, cá nhân, chấm công/nghỉ phép) và cấu hình lịch làm việc.' },
      { title: '2. Chấm công trong tháng', detail: 'Tại Chấm công (F-02): rà soát lưới tháng, sửa các ca sai giờ, xác nhận theo loại công. Ngày nghỉ theo lịch được tô mờ để phân biệt ngày công.' },
      { title: '3. Lập phiếu lương', detail: 'Tại Phiếu lương (F-03): tạo phiếu cho nhân viên/kỳ tương ứng — phiếu tạo lẻ tự tính ngày công từ chấm công đã xác nhận (và nghỉ đã duyệt nếu có) rồi ở trạng thái Đã duyệt kèm bút toán lương đã ghi sổ. Xem 4 tab chi tiết để rà soát ngày công, các khoản tính và nhập liệu trước khi trả (chi tiết chỉ đọc, sửa ngày công phải sửa ở Chấm công trước khi lập phiếu).' },
      { title: '4. Trả lương hàng loạt', detail: 'Tích chọn các phiếu đủ điều kiện ở danh sách → Trả lương (n) → chọn sổ ngân hàng/tiền mặt chuyển tiền, ngày thanh toán và tham chiếu. Với mỗi dòng phải trả lương còn nợ của từng phiếu, hệ thống sinh một chứng từ thanh toán kèm bút toán đối ứng và tự đối soát dòng phải trả đó; phiếu chuyển sang Đã trả.' },
      { title: '5. Kiểm chứng kế toán', detail: 'Xem các chứng từ thanh toán vừa sinh ở Chứng từ thanh toán (F-21) — từ đó bấm mở bút toán thanh toán sang trang Bút toán (F-04) để kiểm tra dòng hạch toán; đối chiếu tổng chi lương qua Sổ cái (F-13). Lưu ý các ô dạng “#số” trên chi tiết phiếu lương chỉ để đối chiếu, không bấm mở trực tiếp được.' }
    ] as DocWorkflowStep[]
  },
  {
    anchor: 'luong-cuoi-ky',
    title: 'Luồng D — Khoá sổ & lập báo cáo cuối kỳ',
    icon: 'tabler-lock',
    summary: 'Trình tự kiểm tra và lập báo cáo kế toán cuối kỳ, từ rà soát chứng từ nháp tồn đọng tới in bộ báo cáo chuẩn.',
    steps: [
      { title: '1. Dọn chứng từ nháp', detail: 'Rà soát danh sách Bút toán (F-04) ở trạng thái nháp: ghi sổ các chứng từ hợp lệ, huỷ các chứng từ sai. Hoá đơn nháp ở F-22/F-23 cũng cần xử lý dứt điểm.' },
      { title: '2. Đối soát công nợ tồn đọng', detail: 'Mở Đối soát (F-16), xử lý các cặp dòng còn mở đủ điều kiện; kiểm tra các hoá đơn còn nợ bất thường ở F-22/F-23 (còn phải thu/trả).' },
      { title: '3. Kiểm tra cân bằng sổ', detail: 'Mở Bảng cân đối thử (F-12) theo kỳ: chip cân bằng phải xanh (tổng Nợ = tổng Có). Số âm đỏ đậm cần được giải thích trước khi khoá.' },
      { title: '4. Lập sổ cái & báo cáo chính', detail: 'Xem Sổ cái chung (F-13) theo tài khoản cần rà soát; lập Bảng cân đối kế toán (F-11) tại ngày khoá sổ và Kết quả kinh doanh B02 (F-14).' },
      { title: '5. In & lưu hồ sơ', detail: 'Chuyển từng báo cáo sang dạng Print (tờ A4 đã căn) — hoặc bấm “In báo cáo”, hệ thống tự chuyển dạng Print rồi mở hộp in của trình duyệt — để in ra nộp/lưu hồ sơ theo quy định.' }
    ] as DocWorkflowStep[]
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
    ] as DocWorkflowStep[]
  }
]

export const SETUP_STEPS: DocStep[] = [
  { title: 'Bước 1 — Hệ thống tài khoản & tiền tệ', detail: 'Kiểm tra danh mục Hệ thống tài khoản (F-05) đã có đủ tài khoản dùng cho doanh nghiệp và Hệ thống tiền tệ (F-06) đã có VND/USD trước khi phát sinh chứng từ.' },
  { title: 'Bước 2 — Sổ nhật ký & thuế', detail: 'Tạo đủ các sổ: bán hàng, mua hàng, tiền mặt, ngân hàng, tổng hợp (F-07) với đúng loại và tài khoản mặc định; khai báo các mức thuế bán/mua (F-08) sẽ dùng trên đơn hàng.' },
  { title: 'Bước 3 — Danh mục & sản phẩm', detail: 'Dựng cây Danh mục sản phẩm kèm cấu hình kế toán mặc định (F-09), rồi khai báo từng Sản phẩm (F-10) với giá bán, giá vốn, thuế bán/mua và cờ theo dõi tồn kho/lô-serial.' },
  { title: 'Bước 4 — Nhân viên', detail: 'Khai báo hồ sơ Nhân viên (F-01) với đủ bốn tab, đặc biệt tab Lương & Hợp đồng nếu nhân viên có chấm công/tính lương. Riêng danh mục đối tác (khách hàng/nhà cung cấp) hiện chưa có màn hình riêng trên giao diện — dữ liệu này do quản trị hệ thống khai báo; nếu không chọn được đối tác trên đơn hàng, hãy liên hệ quản trị thay vì tìm nút tạo mới ở nơi khác.' },
  { title: 'Bước 5 — Lịch làm việc cho chấm công', detail: 'Lịch tuần và ngày lễ chung là dữ liệu nền của hệ thống cho Chấm công (F-02), hiện chưa có màn hình cấu hình riêng cho người dùng cuối. Nếu một nhân viên chưa được cấu hình lịch riêng, hệ thống mặc định Thứ Hai–Thứ Sáu, 8 giờ/ngày; sai lệch lịch nghỉ cần liên hệ quản trị kiểm tra dữ liệu nền.' }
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
  { term: 'Ghi sổ (post) / Đưa về nháp (draft)', meaning: 'Ghi sổ là khoá chứng từ thành sổ chính thức và cấp số; đưa về nháp mở lại để sửa nhưng vẫn giữ nguyên đối soát cũ cho tới khi sửa số liệu nhạy cảm.' },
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
  { term: 'Đặt cọc (down payment)', meaning: 'Khoản tạm ứng cho nhà cung cấp hoặc nhận trước từ khách hàng, sau đó khấu trừ vào hoá đơn cuối. Hiện chưa có màn hình trên giao diện.' }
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
      'Hoá đơn trong hệ thống này sinh từ đơn bán/đơn mua đã xác nhận (F-17/F-18) để đảm bảo liên kết đơn — hoá đơn — phiếu kho nhất quán. Trang Hoá đơn (F-22/F-23) là nơi theo dõi và xem chi tiết; việc sửa dòng hoá đơn nháp thuộc một luồng riêng chưa xây dựng trên giao diện.'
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
      'Đọc mục “Bắt đầu nhanh” và các luồng A–D ngay trên trang này trước. Sau đó đi theo thứ tự: cấu hình nền (F-05…F-10) → một luồng mua hoặc bán trọn vẹn (A hoặc B) → thanh toán/đối soát (F-21, F-16) → nhân sự/lương (F-01…F-03) → báo cáo cuối kỳ (F-11…F-14). Mỗi thẻ chức năng đều có nút “Mở chức năng” dẫn thẳng tới màn hình thật để vừa đọc vừa thao tác.'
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
      'Sửa thuế trên từng dòng hoá đơn nháp, đảo hoá đơn bằng chứng từ hoàn trả và đối trừ hoá đơn hoàn trả (refund): hệ thống đã có nghiệp vụ nền cho các việc này nhưng giao diện chi tiết hoá đơn hiện tại chưa có nút/màn hình riêng cho chúng.'
    ]
  },
  {
    title: 'Kho bãi',
    icon: 'tabler-box',
    items: [
      'Chuyển kho nội bộ (internal) — chưa có trang riêng.',
      'Chi phí mua hàng phân bổ (landed cost), kiểm kê điều chỉnh tồn, huỷ hàng (scrap).',
      'Mở sổ/đóng sổ định giá tồn kho cuối kỳ và báo cáo kiểm toán định giá.',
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
      'Nghỉ phép: đơn nghỉ, phân bổ hạn mức, số dư phép, cộng dồn phép (accrual); khai báo ngày lễ/ngày làm bắt buộc.',
      'Quy tắc tăng ca (overtime rulesets); chấm công vào/ra bằng nút (check-in/check-out) và trạng thái ca.',
      'Cấu hình payroll nền (cấu trúc lương, quy tắc lương, loại nhập liệu…); tạo phiếu lương theo đợt (batch) và đợt lương (pay run) kèm kiểm toán lương (payroll audit).'
    ]
  },
  {
    title: 'Báo cáo & cấu hình khác',
    icon: 'tabler-chart-bar',
    items: [
      'Nhiều báo cáo hệ thống đã có dữ liệu và cách tính nền nhưng chưa có trang riêng trên giao diện (hiện chỉ có 4 trang Báo cáo kế toán): tờ khai thuế GTGT (01/GTGT), sổ nhật ký chung S03a/S03b, sổ/phiếu đối tác và sao kê khách hàng, dòng tiền, báo cáo thuế tổng hợp, niên đại công nợ (tuổi nợ phải thu/phải trả), phân tích hoá đơn, biên lợi nhuận sản phẩm, báo cáo theo khoản mục chi phí/doanh thu phân bổ, nhật ký chung, tổng hợp điều hành.',
      'Cấu hình nâng: phương thức thanh toán (payment method lines), vị thế thuế theo đối tác (fiscal positions), điều kiện thanh toán mẫu, cấu hình làm tròn tiền, tỉ giá theo ngày, bảng giá và giá nhà cung cấp, kho/vị trí/phân loại phiếu kho, tài khoản phân tích (analytic), bật/tắt tính năng landed cost/đa tiền tệ.'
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
  { code: 'validated', meaning: 'Đã duyệt — phiếu lương đã duyệt, đủ điều kiện trả', where: 'Phiếu lương' },
  { code: 'paid', meaning: 'Đã trả — phiếu lương đã được trả tiền', where: 'Phiếu lương' },
  { code: 'true', meaning: 'Đang dùng — bản ghi danh mục/hồ sơ đang được sử dụng', where: 'Tài khoản, Tiền tệ, Thuế, Sổ nhật ký, Sản phẩm, Nhân viên' },
  { code: 'false', meaning: 'Đã lưu trữ — bản ghi đã ngừng dùng, không xoá khỏi lịch sử', where: 'Các trang danh mục nêu trên' }
]

// VI: Thứ tự nhóm và thứ tự trong từng nhóm bám đúng menu người dùng nhìn thấy trên ứng dụng:
//     Kế toán (Nghiệp vụ → Hoá đơn → Cấu hình kế toán) đứng đầu, rồi Báo cáo kế toán, Nhân sự,
//     Kho, Mua hàng, Bán hàng. Mã F-xx chỉ dùng để ghép dữ liệu/neo mục lục, không phải tên menu.
// EN: Group and item order follow the real in-app menu the user sees: Accounting (Operations →
//     Invoices → Accounting config) first, then Accounting reports, HR, Warehouse, Purchases, Sales.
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
    codes: ['F-01', 'F-02', 'F-03'],
    note: 'Hồ sơ nhân viên, chấm công theo tháng và phiếu lương/trả lương.'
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
  }
]
