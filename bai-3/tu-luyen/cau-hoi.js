/* Tự luyện Bài 3 · "Đủ 3 miếng chưa?" · 4.D1.1 · luyện tập, không phải bài kiểm tra.
 * Nội dung là dữ liệu minh họa, chờ người phụ trách Bài 3 duyệt. */
window.TN_CAUHINH = {
  id: 'tu-luyen.v1',
  title: 'Tự luyện · Đủ 3 miếng chưa?',
  img: '../phong-y-tuong/squirrel.svg',
  heading: ['Đủ 3 miếng ', 'chưa?'],
  intro: [
    'Sóc có 6 câu đố về miếng ghép ý tưởng.',
    'Sai thì Sóc gợi ý, em làm lại nhé.'
  ],
  done: {
    all: 'Tuyệt vời! Em nhận ra đủ 3 miếng ghép rồi.',
    most: 'Em làm tốt lắm! Xem lại câu chưa đúng nhé.',
    few: 'Em mở lại Phần A trong Phòng thiết kế, rồi làm lại nhé.'
  },
  questions: [
    {
      type: 'xep', short: 'Xếp 3 câu vào 3 miếng ghép',
      q: 'Mỗi câu là miếng ghép nào?',
      cats: ['Ai gặp khó?', 'Máy học từ gì?', 'Máy giúp gì?'],
      items: [
        { t: 'Bạn Lan khó tìm sách ở thư viện.', cat: 0 },
        { t: 'Ảnh bìa sách có ghi tên sách.', cat: 1 },
        { t: 'Gợi ý sách nằm ở kệ nào.', cat: 2 }
      ],
      hint: 'Miếng "Máy học từ gì?" là thứ máy nhìn hoặc nghe.',
      why: 'Bạn Lan là người gặp khó. Ảnh bìa là dữ liệu. Gợi ý kệ là việc máy giúp.'
    },
    {
      type: 'chon1', short: 'Ý tưởng thiếu miếng nào?',
      q: 'Ý tưởng này còn thiếu miếng nào?',
      box: 'Bạn trực lớp khó trả đồ thất lạc. AI giúp gợi ý món đồ là của ai.',
      options: [
        { t: 'Ai gặp khó?', ok: false },
        { t: 'Máy học từ gì?', ok: true },
        { t: 'Máy giúp gì?', ok: false }
      ],
      hint: 'Ý tưởng đã nói ai gặp khó và máy giúp gì chưa?',
      why: 'Ý tưởng chưa nói máy học từ ảnh gì.'
    },
    {
      type: 'chon1', short: 'Câu nói rõ ai gặp khó',
      q: 'Câu nào nói rõ ai gặp khó?',
      options: [
        { t: 'Lớp em rất bừa.', ok: false },
        { t: 'Bạn trực nhật khó xếp sách đúng kệ.', ok: true },
        { t: 'AI rất thông minh.', ok: false }
      ],
      hint: 'Tìm câu có một người và một việc khó.',
      why: 'Câu đúng nói rõ ai, và khó ở việc gì.'
    },
    {
      type: 'chonnhieu', need: 2, short: 'Chọn dữ liệu để máy học tên hoa',
      q: 'Máy nên học từ gì?',
      box: 'AI giúp gợi ý tên các loài hoa trong vườn trường.',
      options: [
        { t: 'Ảnh hoa có ghi tên loài hoa', ok: true },
        { t: 'Ảnh hoa chụp nhiều góc, có ghi tên', ok: true },
        { t: 'Ảnh chiếc xe đạp', ok: false },
        { t: 'Tiếng trống trường', ok: false }
      ],
      hint: 'Máy cần xem ảnh hoa, và ảnh phải có tên.',
      why: 'Máy học từ ảnh hoa có tên, càng nhiều góc càng tốt.'
    },
    {
      type: 'chon1', short: 'Dữ liệu khớp với việc máy giúp',
      q: 'Dữ liệu nào khớp với việc máy giúp?',
      box: 'Y Linh muốn hiểu rõ lời cô dặn. AI giúp dịch lời cô sang tiếng Ê-đê.',
      options: [
        { t: 'Lời nói tiếng Việt kèm câu dịch tiếng Ê-đê', ok: true },
        { t: 'Ảnh hoa cúc trong vườn', ok: false },
        { t: 'Bảng điểm của lớp', ok: false }
      ],
      hint: 'Máy dịch lời nói, vậy máy cần nghe gì?',
      why: 'Muốn dịch, máy học từ lời nói và câu dịch đi kèm.'
    },
    {
      type: 'chon1', short: 'Việc không cần AI',
      q: 'Việc nào KHÔNG cần AI?',
      options: [
        { t: 'Tưới cây theo lịch dán ở vườn.', ok: true },
        { t: 'Gợi ý món đồ thất lạc là của ai.', ok: false },
        { t: 'Gợi ý sách nằm ở kệ nào.', ok: false }
      ],
      hint: 'Việc nào các bạn tự làm được, đã có lịch rõ?',
      why: 'Đã có lịch tưới cây rõ ràng, các bạn tự làm được.'
    }
  ]
};
