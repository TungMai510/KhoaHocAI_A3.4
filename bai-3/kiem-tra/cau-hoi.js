/* Kiểm tra cuối Bài 3 · 8 câu · 5 câu cốt lõi (4.D1.1), 3 câu mở rộng (4.D1.MR1).
 * Tình huống mới, không trùng trò chơi và tự luyện, để biết em hiểu bài hay chỉ nhớ.
 * Nội dung là dữ liệu minh họa, chờ người phụ trách Bài 3 duyệt. */
window.TN_CAUHINH = {
  id: 'kiem-tra.v1',
  title: 'Kiểm tra cuối Bài 3',
  img: '../phong-y-tuong/squirrel.svg',
  heading: ['Kiểm tra ', 'cuối bài'],
  intro: [
    'Bài có 8 câu. Em làm xong rồi bấm "Nộp bài".',
    'Nộp xong, em xem câu đúng, câu sai và lời giải thích.',
    'Em được làm lại. Moodle giữ điểm cao nhất.'
  ],
  objectives: [
    { id: '4.D1.1', name: 'Cốt lõi · Nêu ý tưởng AI đủ 3 miếng', pass: 4,
      what: 'Ai gặp khó, máy học từ gì, máy giúp gì; biết việc nào không cần AI.' },
    { id: '4.D1.MR1', name: 'Mở rộng · Người dùng và cách dùng', pass: 2,
      what: 'Máy sai thì làm gì; sửa ý tưởng cho rõ sau khi bạn hỏi.' }
  ],
  // Mức nhận xét dùng cùng tên với Bài 1 và với Q5, Q6.
  level(by) {
    const core = by[0], ext = by[1];
    if (core.got === core.of && ext.got >= 2) return { name: 'Thể hiện tốt', say: 'Em nêu được ý tưởng AI đủ 3 miếng, và biết nghĩ cho người dùng.' };
    if (core.got >= 4) return { name: 'Đạt', say: 'Em nêu được ý tưởng AI đủ 3 miếng. Xem lại câu chưa đúng nhé.' };
    return { name: 'Cần luyện thêm', say: 'Em làm lại bài Tự luyện, rồi thử bài này lần nữa nhé.' };
  },
  questions: [
    {
      obj: 0, type: 'chon1', short: 'Câu nói rõ ai gặp khó',
      q: 'Câu nào nói rõ ai gặp khó?',
      options: [
        { t: 'Căng tin trường đông quá.', ok: false },
        { t: 'Cô căng tin khó nhớ bạn nào đặt món gì.', ok: true },
        { t: 'Máy tính nhớ rất giỏi.', ok: false }
      ],
      why: 'Câu đúng nói rõ ai (cô căng tin) và khó ở việc gì (nhớ món).'
    },
    {
      obj: 0, type: 'chon1', short: 'Dữ liệu để máy học tên chim',
      q: 'Máy nên học từ gì?',
      box: 'AI giúp gợi ý tên các loài chim trong vườn trường.',
      options: [
        { t: 'Ảnh chim có ghi tên loài chim', ok: true },
        { t: 'Ảnh chim không ghi tên', ok: false },
        { t: 'Tiếng xe máy ngoài đường', ok: false }
      ],
      why: 'Máy cần ảnh chim có tên mới học được tên loài.'
    },
    {
      obj: 0, type: 'xep', short: 'Xếp 3 câu vào 3 miếng ghép',
      q: 'Mỗi câu là miếng ghép nào?',
      cats: ['Ai gặp khó?', 'Máy học từ gì?', 'Máy giúp gì?'],
      items: [
        { t: 'Các bạn lớp 1 khó nhớ mặt chữ cái.', cat: 0 },
        { t: 'Ảnh chữ cái có ghi tên chữ.', cat: 1 },
        { t: 'Đọc to tên chữ khi bạn chỉ vào.', cat: 2 }
      ],
      why: 'Các bạn lớp 1 gặp khó. Ảnh chữ cái là dữ liệu. Đọc to tên chữ là việc máy giúp.'
    },
    {
      obj: 0, type: 'chon1', short: 'Ý tưởng đủ 3 miếng',
      q: 'Ý tưởng nào đủ 3 miếng ghép?',
      options: [
        { t: 'Bạn thủ thư khó xếp sách. AI học từ ảnh bìa có tên sách. AI gợi ý kệ cho từng cuốn.', ok: true },
        { t: 'Bạn thủ thư khó xếp sách lên kệ. AI gợi ý kệ cho từng cuốn sách.', ok: false },
        { t: 'AI học từ ảnh bìa có tên sách. AI gợi ý kệ cho từng cuốn.', ok: false }
      ],
      why: 'Ý đúng có đủ: ai gặp khó, máy học từ gì, máy giúp gì.'
    },
    {
      obj: 0, type: 'chon1', short: 'Việc không cần AI',
      q: 'Việc nào KHÔNG cần dùng AI?',
      options: [
        { t: 'Bật đèn lớp khi trời tối.', ok: true },
        { t: 'Gợi ý tên loài chim trong vườn.', ok: false },
        { t: 'Gợi ý chủ của món đồ thất lạc.', ok: false }
      ],
      why: 'Bật đèn thì các bạn tự làm được, không cần máy học.'
    },
    {
      obj: 1, type: 'chon1', short: 'Máy gợi ý sai thì làm gì',
      q: 'Máy gợi ý tên chim, nhưng có thể sai. Bạn dùng máy nên làm gì?',
      options: [
        { t: 'Hỏi cô hoặc xem sách để kiểm tra lại.', ok: true },
        { t: 'Tin máy, vì máy luôn đúng.', ok: false },
        { t: 'Thôi không tìm hiểu về chim nữa.', ok: false }
      ],
      why: 'Máy chỉ gợi ý. Người dùng cần kiểm tra lại.'
    },
    {
      obj: 1, type: 'chon1', short: 'Bạn hỏi thì sửa miếng nào',
      q: 'Bạn hỏi: "Máy học từ ảnh nào?". Em sửa miếng nào cho rõ?',
      options: [
        { t: 'Ai gặp khó?', ok: false },
        { t: 'Máy học từ gì?', ok: true },
        { t: 'Máy giúp gì?', ok: false },
        { t: 'Ai dùng?', ok: false }
      ],
      why: 'Bạn hỏi về ảnh cho máy học, đó là miếng "Máy học từ gì?".'
    },
    {
      obj: 1, type: 'chon1', short: 'Bản rõ hơn',
      q: 'Bản nào rõ hơn cho miếng "Máy học từ gì?"',
      options: [
        { t: 'Máy học từ ảnh.', ok: false },
        { t: 'Máy học từ ảnh bút, thước, áo có ghi tên.', ok: true }
      ],
      why: 'Bản rõ hơn nói rõ ảnh đồ gì, và ảnh có ghi tên.'
    }
  ]
};
