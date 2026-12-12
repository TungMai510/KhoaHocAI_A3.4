/*
 * Nội dung trò chơi "Sóc và Phòng thiết kế ý tưởng AI" (Bài 3, lớp 4).
 * Toàn bộ chữ học sinh đọc nằm ở đây để người phụ trách duyệt và sửa.
 * Mọi nội dung là DỮ LIỆU MINH HỌA cho một trò chơi mô phỏng. Không có AI thật.
 *
 * Luồng (xem STORYBOARD.md): Bảng ghép ý tưởng xuyên suốt.
 *   Phần A – cùng Sóc làm mẫu (chai, lon) · Phần B – em tự ghép 2 ý tưởng (Q5) · Phần C – làm thêm (Q6).
 *
 * Quy tắc viết cho lớp 4 (Đợt 8, xem RUT_GON_CHU.md):
 *  - dùng từ trẻ lớp 4 nói hằng ngày; câu đủ chủ ngữ, vị ngữ như lời cô nói, không viết kiểu tin nhắn;
 *  - tránh: vấn đề, giải pháp, kết quả, kí hiệu, thu hẹp, nhan đề, người sử dụng, tiếng phổ thông, hỗ trợ
 *    (tên chính thức chỉ còn ở phiếu sao chép và trang giáo viên: trường `copy`);
 *  - "dữ liệu" được giới thiệu một lần ở A2 (scenes.a2.term), trước đó không dùng;
 *  - "thông tin riêng" luôn đi kèm ví dụ (tên, mặt, điểm số);
 *  - mỗi câu tối đa 12 tiếng; mỗi cảnh tối đa 50 tiếng lúc mở;
 *  - phản hồi = nhận định (do game.js ghép từ ui.*) + một lý do ngắn (trường why);
 *  - học sinh thấy/nghe chữ "miếng ghép", không dùng "ô".
 * Không dùng lại phương án Q7c của Bài 4 ("nhiều góc", "thời khoá biểu", "màu xanh").
 */
'use strict';
window.PHONG_Y_TUONG_DATA = Object.freeze({
  review: 'Dữ liệu minh họa · chờ Khang duyệt',

  /* Bảng ghép ý tưởng. label: nhãn học sinh thấy; short: nhãn ngắn ở màn hình hẹp; copy: tên chính thức trên phiếu nộp. */
  board: {
    titles: { start: 'Bảng ghép ý tưởng', sample: 'Ý tưởng mẫu của Sóc', idea: 'Ý tưởng {n} của em', wide: 'Làm thêm với ý tưởng {n}' },
    slots: [
      { key: 'problem', label: 'Ai gặp khó?', short: 'Ai khó?', copy: 'Vấn đề (Ai gặp khó?)' },
      { key: 'data', label: 'Máy học từ gì?', short: 'Học gì?', copy: 'Dữ liệu (Máy học từ gì?)' },
      { key: 'support', label: 'Máy giúp gì?', short: 'Giúp gì?', copy: 'Kết quả (Máy giúp gì?)' },
      { key: 'user', label: 'Ai dùng?', short: 'Ai dùng?', copy: 'Người sử dụng (Ai dùng?)' }
    ],
    usage: { label: 'Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?', short: 'Cách dùng' },
    empty: 'Chưa ghép',
    live: 'Đã ghép miếng {label}.',
    open: 'Xem đủ chữ',
    close: 'Thu gọn'
  },

  /* Lời Sóc: mỗi lời một câu. Chuỗi rỗng = Sóc chỉ đứng cạnh, không nói. */
  soc: {
    '0': 'Chào em, cùng Sóc ghép nhé!',
    a1: '',
    a2: '',
    a3: '',
    a3done: 'Đủ ba miếng ghép là thành một ý tưởng!',
    a4: '',
    b0: 'Giờ đến lượt em tự ghép nhé!',
    b0second: 'Ở ý tưởng 2, em tự nghĩ máy học từ gì nhé!',
    vuon: 'Việc này chỉ cần lịch tưới, không cần AI. Chọn chỗ khác nhé!',
    b1: '',
    b4: '',
    q5: 'Tuyệt vời!',
    c1: 'Giờ mình xem ai dùng và dùng thế nào nhé!',
    c4: '',
    q6: ''
  },

  /* Lời giao việc (động từ hoặc câu hỏi) và dòng "Vì sao?" của từng cảnh. */
  scenes: {
    intro: { lead: 'Ở Bài 2, em đã dạy Mít bằng ảnh. Ý tưởng của em có 3 miếng ghép.', goal: 'Em sẽ ghép 2 ý tưởng của riêng em.' },
    a1: { task: 'Câu nào nói rõ ai gặp khó, khó ở đâu?', why: 'Biết ai gặp khó thì mới giúp đúng.' },
    /* term: lần đầu (và duy nhất) giới thiệu từ "dữ liệu". */
    a2: { task: 'Chạm những thứ nên cho máy xem để học.', term: 'Những thứ cho máy xem gọi là dữ liệu.', why: 'Máy học từ ví dụ.' },
    a3: { task: 'Học xong, máy giúp được việc gì?', why: 'Máy chỉ làm được điều đã học.' },
    a4: { task: 'Chọn một cách sửa.', why: 'Máy cần xem đúng thứ nó phải đoán.' },
    b0: { task: 'Chạm một chỗ trên sân trường.', why: 'Ý tưởng tốt bắt đầu từ người gặp khó.' },
    /* Ý tưởng 2 là bước “tự làm”: miếng “Máy học từ gì?” (trọng tâm của bài) em tự nghĩ trước,
       thẻ gợi ý chỉ hiện khi em bấm “Cần gợi ý”. Hai miếng còn lại vẫn có thẻ. */
    b2own: { task: 'Lần này em tự nghĩ. Máy cần nhìn hay nghe gì?' },
    b1: { task: 'Chạm thẻ hoặc tự gõ vào chỗ trống.', why: 'Biết ai gặp khó thì máy mới giúp đúng.' },
    b2: { task: 'Chạm thẻ hoặc tự gõ vào chỗ trống.', why: 'Máy cần ví dụ đúng để học.' },
    b3: { task: 'Chạm thẻ hoặc tự gõ vào chỗ trống.', why: 'Máy chỉ giúp được việc nó đã học.' },
    b4: { check: 'Đọc lại: máy học như vậy thì giúp được không?' },
    c1: { task: 'Chọn một trong hai ý tưởng của em.', why: 'Ý tưởng tốt phải biết ai sẽ dùng.' },
    c2: { task: 'Chạm thẻ hoặc tự gõ vào chỗ trống.', why: 'Biết ai dùng thì máy mới giúp đúng.' },
    c3: { task: 'Chạm thẻ hoặc tự gõ vào chỗ trống.', why: 'Máy có thể sai nên cần người xem lại.' },
    c4: { task: 'Chọn một miếng để sửa cho rõ.', why: 'Nghe bạn hỏi giúp ý tưởng rõ hơn.' }
  },

  /* Chữ giao diện do game.js ghép. {n}, {need}, {total}, {label} được thay khi hiển thị. */
  ui: {
    right: 'Đúng rồi!',
    wrong: 'Chưa phải đâu.',
    whyNot: 'Vì sao chưa đúng?',
    whyLabel: 'Vì sao?',
    picked: 'Đã chọn {n}/{need}',
    wholeTitle: 'Ý tưởng đầy đủ',
    wholeIdea: 'Ý tưởng {n} đầy đủ',
    usedFor: 'Đã dùng cho ý tưởng 1',
    tooShort: 'Em viết thêm vài chữ cho rõ nhé.',
    needBlank: 'Em điền chỗ trống còn thiếu nhé.',
    chipGroup: 'Thẻ gợi ý',
    pickFieldFirst: 'Em chọn một miếng để sửa trước nhé.',
    sameAsBefore: 'Bản rõ hơn còn giống bản đầu. Em sửa thêm nhé.',
    before: 'Bản đầu',
    after: 'Bản rõ hơn',
    revPiece: 'Miếng “{label}”',
    editedTitle: 'em đã sửa sau khi nghe bạn hỏi',
    question: 'Bạn hỏi:',
    pickUsage: 'Cách dùng',
    copied: 'Đã chép xong. Em dán vào chỗ nộp bài trên Moodle nhé.',
    copyManual: 'Máy chưa chép được. Em bấm Ctrl+C để chép chữ bên dưới.',
    storageBlocked: 'Máy này chưa lưu được bài. Em nhớ chép phiếu nhé.',
    storageBroken: 'Bài lưu cũ bị hỏng nên Sóc mở lại từ đầu.',
    syncFail: 'Moodle chưa lưu được bài. Em nhớ chép phiếu nhé.',
    resetArm: 'Bấm lại để xoá',
    reset: '↻ Chơi lại',
    sample: 'Bài mẫu',
    partA: 'Phần A · Làm mẫu',
    partB: 'Phần B · Ý tưởng {n}/2',
    partC: 'Phần C · Làm thêm',
    step: 'Bước {n}/{total}',
    stepTrap: 'Thử thách thêm',
    stepPlace: 'Chọn chỗ',
    stepCheck: 'Đọc lại',
    progressProfile: 'Hồ sơ của em',
    listen: 'Nghe đọc',
    /* Phiếu sao chép để nộp (giáo viên đọc): giữ tên chính thức. */
    copyTitleQ5: 'PHIẾU Q5 · Ý TƯỞNG AI BA MIẾNG GHÉP',
    copyTitleQ6: 'PHIẾU Q6 · AI GIÚP AI, DÙNG THẾ NÀO? (mở rộng)',
    copyFrom: 'Phát triển từ Ý tưởng {n}',
    copyEdit: 'Sửa sau góp ý “Người dùng hỏi”',
    copyRevision: 'Sửa ở mục {label}',
    copyFooter: '(Làm trong trò chơi mô phỏng “Sóc và Phòng thiết kế ý tưởng AI”.)'
  },

  /* "Xem thêm" (thu gọn mặc định): phần giải thích chuyển chỗ, không xoá. */
  more: {
    a: [
      'Câu tốt nói rõ ai gặp khó và khó ở đâu.',
      'Câu “Làm rô-bốt” chỉ nói cách làm.',
      'Tên, mặt, điểm số của bạn là thông tin riêng.'
    ],
    b: [
      'Ba miếng là ai gặp khó, học từ gì, giúp gì.',
      'Hai ý tưởng cần nói về hai khó khăn khác nhau.',
      'Không phải việc nào cũng cần AI.'
    ],
    c: [
      'Ai sẽ dùng lời máy gợi ý?',
      'Máy có thể sai, nên cần người xem lại.'
    ]
  },

  /* Trang Hồ sơ nhà thiết kế AI: danh hiệu, không phải điểm số. */
  profile: {
    badges: [
      { id: 'a', name: 'Làm mẫu' },
      { id: 'trap', name: 'Thám tử dữ liệu' },
      { id: 'q5', name: 'Ghép ý tưởng' },
      { id: 'q6', name: 'Biết lắng nghe' }
    ],
    titleCore: 'Thám tử dữ liệu',
    titleExtended: 'Nhà thiết kế lắng nghe',
    submit: 'Em nộp phiếu Q5, Q6 trên Moodle hoặc nộp giấy.',
    bridge: 'Máy vẫn đoán sai? Sang Bài 4 kiểm tra nhé!'
  },

  /* PHẦN A – Cùng Sóc làm mẫu: góc thu gom chai, lon (4.D1.1). */
  partA: {
    a1: {
      situation: 'Bạn trực nhật không biết bỏ vỏ vào thùng nào.',
      // kind: 'problem' nói rõ ai gặp khó (đúng) · 'generic' chỉ nói cách làm · 'vague' chỉ tả điều em thấy
      choices: [
        { art: 'robot', kind: 'generic', text: 'Làm rô-bốt thật xịn dọn hết rác', correct: false, why: 'Câu này nói cách làm, chưa nói ai gặp khó.' },
        { art: 'thung', kind: 'problem', text: 'Bạn trực nhật khó chọn thùng', correct: true, why: 'Câu này nói rõ ai gặp khó, khó ở đâu.' },
        { art: 'racthai', kind: 'vague', text: 'Trường có nhiều rác', correct: false, why: 'Câu này chưa nói ai gặp khó, khó ở đâu.' }
      ],
      fill: 'Bạn trực nhật khó chọn thùng chai hay lon.'
    },
    a2: {
      cards: [
        { id: 'a-chai', art: 'chai', text: 'Ảnh chai ghi “chai”', fit: true, why: 'Ảnh và tên giúp máy biết chai trông thế nào.' },
        { id: 'a-oto', art: 'oto', text: 'Ảnh xe đồ chơi', fit: false, why: 'Xe đồ chơi không phải chai hay lon.' },
        { id: 'a-lon', art: 'lon', text: 'Ảnh lon ghi “lon”', fit: true, why: 'Ảnh và tên giúp máy biết lon trông thế nào.' },
        { id: 'a-ten', art: 'danhsach', text: 'Danh sách tên các bạn', fit: false, why: 'Tên, mặt, điểm số của bạn là thông tin riêng.' },
        { id: 'a-bep', art: 'lonbep', text: 'Ảnh lon bẹp ghi “lon”', fit: true, why: 'Lon bẹp vẫn là lon, máy cần học cả kiểu này.' }
      ],
      fill: 'Máy học từ ảnh chai, lon có ghi tên.'
    },
    a3: {
      choices: [
        { art: 'robot', text: 'Tự đi nhặt hết rác trong trường', correct: false, why: 'Máy học nhận ra chai, lon, không học nhặt rác.' },
        { art: 'thung', text: 'Gợi ý bỏ vào thùng chai hay thùng lon', correct: true, why: 'Máy đoán đúng thùng, bạn trực nhật bỏ cho đúng.' },
        { art: 'danhsach', text: 'Cho biết bạn nào bỏ rác', correct: false, why: 'Ảnh không có tên bạn, mà tên là thông tin riêng.' }
      ],
      fill: 'Máy giúp gợi ý thùng chai hay thùng lon.'
    },
    trap: {
      title: 'Thước này của ai?',
      situation: 'Ảnh chỉ ghi “thước”.',
      options: [
        { id: 'keep', text: 'Cứ để vậy, máy sẽ tự biết.', correct: false, why: 'Ảnh không cho biết chủ là ai, máy không đoán được.' },
        { id: 'data', text: 'Cho máy xem ảnh có hình dán riêng của chủ.', correct: true, why: 'Hình dán riêng giúp tìm chủ mà không lộ tên.' },
        { id: 'narrow', text: 'Chỉ nhờ máy đoán đó là đồ gì.', correct: true, why: 'Máy đoán đó là thước, bạn trực lớp tìm chủ.' }
      ],
      takeaway: 'Muốn máy làm việc gì, phải cho máy xem đúng thứ đó.',
      more: 'Hình dán riêng có thể là ngôi sao hay con vật.'
    },
    review: 'chờ Khang duyệt'
  },

  /*
   * PHẦN B – Em tự ghép 2 ý tưởng (minh chứng Q5) và thẻ gợi ý cho Phần C.
   * Khung câu: "Bạn [who] gặp khó khi [hard]." · "Máy học từ [data]." · "Máy giúp [support]."
   *            "[user] dùng lời máy gợi ý." · "Bạn ấy [use]. Nếu máy sai, [wrong]."
   * Thẻ ✘ ở data (fit:false) không điền vào chỗ trống, chỉ lật ra lý do.
   * x, y: vị trí dấu số trên tranh sân trường (%).
   */
  partB: {
    places: [
      {
        id: 'do', art: 'hop', label: 'Đồ thất lạc', x: 17, y: 47,
        situation: 'Hộp đồ thất lạc đầy ắp, bạn trực lớp xếp mãi.',
        chips: {
          who: ['trực lớp', 'lớp trưởng', 'trực nhật'],
          hard: ['xếp đồ thất lạc vào hộp', 'tìm chủ của từng món đồ', 'trả đồ cho các bạn'],
          data: [
            { text: 'ảnh bút, thước, áo có ghi tên', fit: true },
            { text: 'ảnh đồ có hình dán riêng của chủ', fit: true },
            { text: 'điểm kiểm tra của lớp', fit: false, why: 'Điểm số là thông tin riêng và không cho thấy đồ vật.' }
          ],
          support: ['gợi ý tên loại đồ để xếp hộp', 'gợi ý đồ có hình dán này là của ai', 'chia đồ thành từng nhóm'],
          user: ['Bạn trực lớp', 'Thầy cô chủ nhiệm', 'Cả lớp'],
          wrong: ['bạn trực lớp nhìn lại đồ thật', 'thầy cô kiểm tra lại', 'bạn ấy hỏi lại người biết rõ']
        }
      },
      {
        id: 'sach', art: 'ke', label: 'Kệ sách', x: 50, y: 47,
        situation: 'Bạn trực thư viện tìm sách rất lâu.',
        chips: {
          who: ['trực thư viện', 'lớp Một', 'đi mượn sách'],
          hard: ['tìm đúng ngăn để cất sách', 'tìm cuốn sách cần đọc', 'xếp lại sách bị cất nhầm'],
          data: [
            { text: 'ảnh bìa sách kèm tên ngăn', fit: true },
            { text: 'tên của từng cuốn sách', fit: true },
            { text: 'chỉ có màu bìa sách', fit: false, why: 'Hai cuốn cùng màu vẫn có thể khác ngăn.' }
          ],
          support: ['gợi ý sách thuộc ngăn nào', 'gợi ý chỗ để tìm sách', 'nhắc ngăn đúng khi cất sách'],
          user: ['Bạn trực thư viện', 'Cô phụ trách thư viện', 'Các bạn đi mượn sách'],
          wrong: ['bạn trực thư viện xem lại bìa sách', 'cô phụ trách kiểm tra lại', 'bạn ấy hỏi lại người biết rõ']
        }
      },
      {
        id: 'vungcao', art: 'loidan', label: 'Bạn Y Linh', x: 83, y: 47,
        situation: 'Y Linh giỏi tiếng Ê-đê, muốn hiểu rõ lời cô dặn.',
        chips: {
          who: ['Y Linh', 'mới học tiếng Việt', 'mới chuyển trường'],
          hard: ['nghe lời dặn dài của cô', 'đọc thông báo dài của lớp', 'hiểu bài đọc dài'],
          data: [
            { text: 'câu Ê-đê kèm câu tiếng Việt cùng nghĩa', fit: true },
            { text: 'giọng nói Ê-đê kèm chữ tiếng Việt', fit: true },
            { text: 'ảnh phong cảnh núi rừng', fit: false, why: 'Ảnh đẹp nhưng không có lời nói hay chữ viết.' }
          ],
          support: ['dịch lời dặn sang tiếng Ê-đê', 'đọc chậm lời dặn kèm câu dịch', 'giải nghĩa từ khó trong bài'],
          user: ['Bạn Y Linh', 'Thầy cô', 'Bố mẹ của bạn'],
          wrong: ['thầy cô kiểm tra lại câu dịch', 'bạn ấy hỏi lại thầy cô', 'bạn ấy hỏi lại người biết rõ']
        }
      },
      {
        id: 'vuon', art: 'cay', label: 'Vườn trường', x: 75, y: 79, noAI: true,
        situation: 'Cây khô vì nhóm trực quên tưới.'
      },
      {
        id: 'tunghi', art: 'sparkle', label: 'Em tự nghĩ', reusable: true,
        situation: 'Em nghĩ về một bạn ở trường đang gặp khó.',
        chips: {
          who: ['trực nhật', 'trực lớp', 'lớp Một'],
          hard: ['nhận ra đồ dùng của lớp', 'tìm đúng đồ cần dùng', 'đọc chữ nhỏ trên bảng'],
          data: [
            { text: 'ảnh có ghi tên đúng', fit: true },
            { text: 'giọng nói kèm chữ viết', fit: true },
            { text: 'câu chữ kèm nghĩa', fit: true },
            { text: 'danh sách tên các bạn', fit: false, why: 'Tên các bạn là thông tin riêng, máy không cần.' }
          ],
          support: ['gợi ý cho bạn ấy biết nhanh hơn', 'nhắc bạn ấy khi cần', 'đọc to chữ cho bạn ấy nghe'],
          user: ['Bạn gặp khó', 'Thầy cô', 'Cả lớp'],
          wrong: ['bạn ấy tự kiểm tra lại', 'thầy cô kiểm tra lại', 'bạn ấy hỏi lại người biết rõ']
        }
      }
    ],
    /* "Bạn ấy [use]." dùng chung cho mọi chỗ. */
    useChips: ['xem gợi ý rồi tự quyết định', 'đọc kỹ lời máy gợi ý', 'làm theo gợi ý nếu thấy đúng'],
    /* Chữ mờ gợi ý trong chỗ trống (không tính vào số tiếng). */
    placeholders: {
      who: 'ví dụ trực lớp, đừng ghi tên thật',
      hard: 'làm việc gì?',
      data: 'máy nhìn hoặc nghe gì?',
      support: 'máy giúp việc gì?',
      user: 'ai dùng?',
      use: 'dùng lời gợi ý thế nào?',
      wrong: 'ai xem lại?'
    },
    /* Nhãn đọc cho trình đọc màn hình của từng chỗ trống. */
    blankNames: {
      who: 'Bạn nào gặp khó?',
      hard: 'Bạn ấy gặp khó khi làm gì?',
      data: 'Máy học từ gì?',
      support: 'Máy giúp việc gì?',
      user: 'Ai dùng lời máy gợi ý?',
      use: 'Bạn ấy dùng lời gợi ý thế nào?',
      wrong: 'Nếu máy sai thì ai xem lại?'
    },
    /* Từ cho biết máy "nhìn hoặc nghe" được gì (so với chữ em gõ). Dùng để Sóc hỏi lại nhẹ nhàng, không chặn. */
    dataWords: ['ảnh', 'hình', 'hình ảnh', 'hình dán', 'giọng', 'giọng nói', 'tiếng', 'âm thanh', 'câu', 'chữ', 'chữ viết', 'tên', 'nhãn', 'bìa', 'video', 'tranh', 'bản vẽ', 'lời', 'lời nói', 'ghi âm', 'nhan đề', 'bảng', 'số liệu', 'ví dụ', 'mẫu', 'kí hiệu'],
    /* Từ gợi ý thông tin riêng (so với chữ em gõ). Chỉ mở câu hỏi phản tư, không chấm, không chặn. */
    privacyWords: ['mặt', 'khuôn mặt', 'nhận mặt', 'điểm danh', 'họ tên', 'họ và tên', 'địa chỉ', 'số điện thoại', 'vân tay', 'ảnh chân dung'],
    messages: {
      sameProblem: 'Hai ý tưởng đang nói cùng một khó khăn. Em chọn khó khăn khác nhé.',
      similar: 'Hai khó khăn này khá giống nhau. Có thật khác nhau không?',
      dataAsk: 'Máy nhìn hoặc nghe gì để biết điều đó?',
      privacyAsk: 'Mặt, họ tên của bạn là thông tin riêng. Có cách nào không cần đến chúng không?',
      hintBtn: '💡 Cần gợi ý',
      hintNote: 'Em thử tự nghĩ trước. Bí thì bấm “Cần gợi ý”.',
      hintCopyOwn: 'Em tự nghĩ miếng “Máy học từ gì?”.',
      hintCopyUsed: 'Em có xem gợi ý ở miếng “Máy học từ gì?”.',
      /* Nút nhảy thẳng tới chỗ trống cần sửa (chỉ hiện khi bị chặn ở ý tưởng 2). */
      fixLinks: { who: 'Sửa “Bạn…”', hard: 'Sửa “gặp khó khi…”', data: 'Sửa “Máy học từ…”', support: 'Sửa “Máy giúp…”' },
      fixGroup: 'Chỗ em có thể sửa',
      ownMark: '✎ lời em',
      askTitle: 'Sóc hỏi em',
      askHint: 'Em có thể sửa, hoặc giữ ý của mình.'
    },
    review: 'chờ Khang duyệt'
  },

  /* PHẦN C – Ai dùng, dùng thế nào? (4.D1.MR1, minh chứng Q6). label: học sinh thấy; copy: tên chính thức trên phiếu nộp. */
  partC: {
    fields: [
      { key: 'problem', label: 'Ai gặp khó?', copy: 'Vấn đề (Ai gặp khó?)' },
      { key: 'data', label: 'Máy học từ gì?', copy: 'Dữ liệu (Máy học từ gì?)' },
      { key: 'result', label: 'Máy giúp gì?', copy: 'Kết quả (Máy giúp gì?)' },
      { key: 'user', label: 'Ai dùng?', copy: 'Người sử dụng (Ai dùng?)' },
      { key: 'usage', label: 'Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?', copy: 'Cách dùng (Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?)' }
    ],
    askCards: [
      'Máy xem những thứ này thì biết được gì?',
      'Máy gợi ý sai thì em làm gì?',
      'Ai sẽ dùng lời máy gợi ý?',
      'Máy cần xem ảnh hay nghe lời nói nào?',
      'Máy có cần biết tên hay mặt của ai không?'
    ],
    samples: [
      {
        title: 'Bài mẫu 1 · Đồ thất lạc',
        problem: 'Bạn trực lớp gặp khó khi xếp đồ thất lạc vào hộp.',
        data: 'Máy học từ ảnh bút, thước, áo có ghi tên.',
        result: 'Máy giúp gợi ý tên loại đồ để xếp hộp.',
        user: 'Bạn trực lớp.',
        usage: 'Bạn ấy xem gợi ý rồi tự quyết định. Nếu máy sai, bạn ấy nhìn lại đồ thật.'
      },
      {
        title: 'Bài mẫu 2 · Dịch tiếng Ê-đê',
        problem: 'Bạn Y Linh gặp khó khi nghe lời dặn dài của cô.',
        data: 'Máy học từ giọng nói và chữ viết Ê-đê có câu dịch.',
        result: 'Máy giúp dịch lời dặn sang tiếng Ê-đê.',
        user: 'Bạn Y Linh và thầy cô.',
        usage: 'Bạn ấy đọc câu dịch. Nếu máy sai, thầy cô xem lại.'
      }
    ],
    review: 'chờ Khang duyệt'
  }
});
