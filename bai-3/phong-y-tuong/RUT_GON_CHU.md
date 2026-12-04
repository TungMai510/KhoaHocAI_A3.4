# Chữ để duyệt · Bài 3 “Sóc và Phòng thiết kế ý tưởng AI” (Đợt 4 → Đợt 8)

Bảng để **Khang (phụ trách Bài 3) duyệt nội dung**. Mọi chữ vẫn là *dữ liệu minh họa*. Sửa trực tiếp trong `data.js` nếu cần.

## Đợt 8 · Viết lại cho dễ hiểu

Khang thấy chữ vẫn khó với học sinh lớp 4. Đợt 8 viết lại **mọi chữ học sinh thấy hoặc nghe** (không đổi luồng chơi, logic, SCORM):
- Dùng từ trẻ nói hằng ngày. Tránh: *vấn đề → ai gặp khó / khó khăn; giải pháp → cách làm; kết quả → lời máy gợi ý; kí hiệu → hình dán riêng; thu hẹp → chỉ nhờ máy…; nhan đề → tên sách; người sử dụng → người dùng; tiếng phổ thông → tiếng Việt; hỗ trợ → giúp*. Tên chính thức chỉ còn trên phiếu sao chép để nộp và trang giáo viên.
- “Dữ liệu” được giới thiệu một lần ở A2: “Những thứ cho máy xem gọi là dữ liệu.” Trước câu đó không dùng từ này.
- “Thông tin riêng” đi kèm câu giải thích: “Tên, mặt, điểm số của bạn là thông tin riêng.”
- Câu đủ chủ ngữ, vị ngữ như lời cô nói, không viết kiểu tin nhắn có dấu hai chấm (giữ 2 câu anh viết: “Máy giống một bạn mới: …”, “Đọc lại: …”).
- ≤ 12 tiếng/câu (ngoại lệ: câu “Máy giống một bạn mới: phải cho xem ví dụ mới biết làm.”, 13 tiếng, đúng lời anh). Mỗi cảnh ≤ **50** tiếng lúc mở.

### Số tiếng mỗi cảnh lúc mở (1366×900, bộ test đo, giới hạn 50)

| Cảnh | Tiếng |
| --- | ---: |
| Màn chào | 50 |
| A1 · Ai gặp khó? | 50 |
| A2 · Máy xem gì? | 50 |
| A3 · Máy giúp gì? | 43 |
| A4 · Thử thách thêm | 49 |
| B0 · Chọn chỗ | 40 |
| B0 · Ý tưởng 2 | 45 |
| B1 · Ý tưởng 2 | 41 |
| B1 · Đồ thất lạc | 43 |
| B2 · Đồ thất lạc | 43 |
| B3 · Đồ thất lạc | 46 |
| B1 · Kệ sách | 42 |
| B2 · Kệ sách | 39 |
| B3 · Kệ sách | 41 |
| B1 · Bạn Y Linh | 46 |
| B2 · Bạn Y Linh | 43 |
| B3 · Bạn Y Linh | 42 |
| B1 · Em tự nghĩ | 42 |
| B2 · Em tự nghĩ | 42 |
| B3 · Em tự nghĩ | 43 |
| B4 · Đọc lại | 26 |
| Hồ sơ (Q5) | 42 |
| C1 · Ý nào? | 45 |
| C2 · Ai dùng? | 35 |
| C3 · Dùng thế nào? | 47 |
| C4 · Người dùng hỏi | 42 |
| Hồ sơ (Q5 + Q6) | 47 |

### Chữ cũ → chữ mới (167 mục)

| Chỗ | Chữ cũ (Đợt 7) | Chữ mới (Đợt 8) | Tiếng |
| --- | --- | --- | ---: |
| data.js · board.titles.wide | Ý tưởng {n} · mở rộng | Làm thêm với ý tưởng {n} | 6 |
| data.js · board.slots.problem.label | Vấn đề | Ai gặp khó? | 3 |
| data.js · board.slots.problem.short | Vấn đề | Ai khó? | 2 |
| data.js · board.slots.problem.copy | (mới) | Vấn đề (Ai gặp khó?) | 5 |
| data.js · board.slots.data.label | AI học từ | Máy học từ gì? | 4 |
| data.js · board.slots.data.short | Học từ | Học gì? | 2 |
| data.js · board.slots.data.copy | (mới) | Dữ liệu (Máy học từ gì?) | 6 |
| data.js · board.slots.support.label | AI giúp | Máy giúp gì? | 3 |
| data.js · board.slots.support.short | AI giúp | Giúp gì? | 2 |
| data.js · board.slots.support.copy | (mới) | Kết quả (Máy giúp gì?) | 5 |
| data.js · board.slots.user.label | Người dùng | Ai dùng? | 2 |
| data.js · board.slots.user.short | Người dùng | Ai dùng? | 2 |
| data.js · board.slots.user.copy | (mới) | Người sử dụng (Ai dùng?) | 5 |
| data.js · board.usage.label | Người dùng làm gì với kết quả? Nếu máy sai thì sao? | Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại? | 15 |
| data.js · soc.0 | Chào em, cùng Sóc ghép ý tưởng nhé! | Chào em, cùng Sóc ghép nhé! | 6 |
| data.js · soc.a3done | Đủ ba miếng là thành ý tưởng AI! | Đủ ba miếng ghép là thành một ý tưởng! | 9 |
| data.js · soc.b0 | Giờ em tự ghép nhé! | Giờ đến lượt em tự ghép nhé! | 7 |
| data.js · soc.b0second | Ý tưởng 2: em tự viết ít nhất một chỗ nhé! | Ở ý tưởng 2, em tự viết ít nhất một chỗ nhé! | 12 |
| data.js · soc.c1 | AI giúp ai, dùng thế nào? | Giờ mình xem ai dùng và dùng thế nào nhé! | 10 |
| data.js · scenes.intro.lead | Một ý tưởng AI có 3 miếng ghép. | Máy giống một bạn mới: phải cho xem ví dụ mới biết làm. Ý tưởng của em có 3 miếng ghép. | 21 |
| data.js · scenes.a1.task | Chọn câu nói rõ: ai gặp khó, khó ở đâu? | Câu nào nói rõ ai gặp khó, khó ở đâu? | 10 |
| data.js · scenes.a1.why | Vấn đề rõ mới giúp đúng. | Biết ai gặp khó thì mới giúp đúng. | 8 |
| data.js · scenes.a2.task | Chạm các thẻ giúp máy học chai, lon. | Chạm những thứ nên cho máy xem để học. | 9 |
| data.js · scenes.a2.term | (mới) | Những thứ cho máy xem gọi là dữ liệu. | 9 |
| data.js · scenes.a2.why | Máy cần ví dụ đúng để học. | Máy học từ ví dụ. | 5 |
| data.js · scenes.a3.task | Chọn việc máy làm được từ ảnh đã học. | Học xong, máy giúp được việc gì? | 7 |
| data.js · scenes.a4.why | Dữ liệu phải khớp việc máy làm. | Máy cần xem đúng thứ nó phải đoán. | 8 |
| data.js · scenes.b1.why | Biết ai gặp khó, AI mới giúp đúng. | Biết ai gặp khó thì máy mới giúp đúng. | 9 |
| data.js · scenes.b3.why | AI giúp đúng việc nó đã học. | Máy chỉ giúp được việc nó đã học. | 8 |
| data.js · scenes.b4.check | Đọc lại: máy học từ thứ này có giúp được việc này không? | Đọc lại: máy học như vậy thì giúp được không? | 10 |
| data.js · scenes.c1.why | Ý tưởng tốt cần biết ai dùng. | Ý tưởng tốt phải biết ai sẽ dùng. | 8 |
| data.js · scenes.c2.why | Biết ai dùng mới giúp đúng. | Biết ai dùng thì máy mới giúp đúng. | 8 |
| data.js · scenes.c3.why | Máy có thể sai, cần người xem lại. | Máy có thể sai nên cần người xem lại. | 9 |
| data.js · scenes.c4.why | Góp ý giúp ý tưởng rõ hơn. | Nghe bạn hỏi giúp ý tưởng rõ hơn. | 8 |
| data.js · ui.whyNot | Vì sao chưa phải: | Vì sao chưa đúng? | 4 |
| data.js · ui.wholeTitle | Ý tưởng hoàn chỉnh | Ý tưởng đầy đủ | 4 |
| data.js · ui.wholeIdea | Ý tưởng {n} hoàn chỉnh | Ý tưởng {n} đầy đủ | 5 |
| data.js · ui.usedFor | ✓ Ý tưởng 1 | Đã dùng cho ý tưởng 1 | 6 |
| data.js · ui.tooShort | Viết rõ hơn, ít nhất 2 từ nhé. | Em viết thêm vài chữ cho rõ nhé. | 8 |
| data.js · ui.needBlank | Điền chỗ trống còn thiếu nhé. | Em điền chỗ trống còn thiếu nhé. | 7 |
| data.js · ui.pickFieldFirst | Chọn một miếng để sửa trước nhé. | Em chọn một miếng để sửa trước nhé. | 8 |
| data.js · ui.revPiece | (mới) | Miếng “{label}” | 2 |
| data.js · ui.editedTitle | {field} đã sửa sau góp ý | em đã sửa sau khi nghe bạn hỏi | 8 |
| data.js · ui.question | Câu hỏi: | Bạn hỏi: | 2 |
| data.js · ui.pickUsage | Dòng cách dùng | Cách dùng | 2 |
| data.js · ui.copied | Đã sao chép. Dán vào mục nộp trên Moodle nhé. | Đã chép xong. Em dán vào chỗ nộp bài trên Moodle nhé. | 12 |
| data.js · ui.copyManual | Chưa sao chép được. Nhấn Ctrl+C để chép chữ bên dưới. | Máy chưa chép được. Em bấm Ctrl+C để chép chữ bên dưới. | 12 |
| data.js · ui.storageBlocked | Máy chưa cho lưu bài. Nhớ sao chép phiếu nhé. | Máy này chưa lưu được bài. Em nhớ chép phiếu nhé. | 11 |
| data.js · ui.storageBroken | Bài lưu cũ bị lỗi, Sóc mở lại từ đầu. | Bài lưu cũ bị hỏng nên Sóc mở lại từ đầu. | 11 |
| data.js · ui.syncFail | Moodle chưa lưu được. Nhớ sao chép phiếu nhé. | Moodle chưa lưu được bài. Em nhớ chép phiếu nhé. | 10 |
| data.js · ui.sample | Minh họa | Bài mẫu | 2 |
| data.js · ui.partC | Phần C · Mở rộng | Phần C · Làm thêm | 4 |
| data.js · ui.copyRevision | (mới) | Sửa ở mục {label} | 4 |
| data.js · more.a.0 | Vấn đề tốt nói rõ: ai gặp khó, khó ở đâu. | Câu tốt nói rõ ai gặp khó và khó ở đâu. | 11 |
| data.js · more.a.1 | “Làm rô-bốt” là giải pháp, chưa phải vấn đề. | Câu “Làm rô-bốt” chỉ nói cách làm. | 7 |
| data.js · more.a.2 | Máy chỉ học được điều có trong dữ liệu. | Tên, mặt, điểm số của bạn là thông tin riêng. | 10 |
| data.js · more.b.0 | Ba miếng: Vấn đề → AI học từ gì → AI giúp việc gì. | Ba miếng là ai gặp khó, học từ gì, giúp gì. | 11 |
| data.js · more.b.1 | Hai ý tưởng cần hai vấn đề khác nhau. | Hai ý tưởng cần nói về hai khó khăn khác nhau. | 11 |
| data.js · more.c.0 | Người dùng là ai, họ làm gì với kết quả? | Ai sẽ dùng lời máy gợi ý? | 7 |
| data.js · more.c.1 | Máy có thể sai, nên cần người kiểm tra. | Máy có thể sai, nên cần người xem lại. | 9 |
| data.js · profile.submit | Nộp phiếu Q5/Q6 trên Moodle hoặc nộp giấy. | Em nộp phiếu Q5, Q6 trên Moodle hoặc nộp giấy. | 10 |
| data.js · profile.bridge | Máy vẫn đoán sai? Sang Bài 4 kiểm tra! | Máy vẫn đoán sai? Sang Bài 4 kiểm tra nhé! | 10 |
| data.js · partA.a1.situation | Góc rác: bạn trực nhật lúng túng. | Bạn trực nhật không biết bỏ vỏ vào thùng nào. | 10 |
| data.js · partA.a1.choices.0.why | Giải pháp chung chung, chưa nói ai gặp khó. | Câu này nói cách làm, chưa nói ai gặp khó. | 10 |
| data.js · partA.a2.cards.a-oto.text | Ảnh ô tô đồ chơi | Ảnh xe đồ chơi | 4 |
| data.js · partA.a2.cards.a-oto.why | Ô tô đồ chơi không phải chai hay lon. | Xe đồ chơi không phải chai hay lon. | 8 |
| data.js · partA.a2.cards.a-ten.why | Không giúp nhận chai, lon, lại là thông tin riêng. | Tên, mặt, điểm số của bạn là thông tin riêng. | 10 |
| data.js · partA.a2.fill | AI học từ ảnh chai, lon có ghi tên. | Máy học từ ảnh chai, lon có ghi tên. | 9 |
| data.js · partA.a3.choices.0.text | Tự đi nhặt hết rác | Tự đi nhặt hết rác trong trường | 7 |
| data.js · partA.a3.choices.0.why | Máy học nhận chai, lon, không học nhặt rác. | Máy học nhận ra chai, lon, không học nhặt rác. | 10 |
| data.js · partA.a3.choices.1.text | Gợi ý thùng chai hay thùng lon | Gợi ý bỏ vào thùng chai hay thùng lon | 9 |
| data.js · partA.a3.choices.1.why | Máy đoán, bạn trực nhật bỏ đúng thùng. | Máy đoán đúng thùng, bạn trực nhật bỏ cho đúng. | 10 |
| data.js · partA.a3.choices.2.why | Ảnh không có tên bạn, lại là thông tin riêng. | Ảnh không có tên bạn, mà tên là thông tin riêng. | 11 |
| data.js · partA.a3.fill | AI giúp gợi ý thùng chai hay thùng lon. | Máy giúp gợi ý thùng chai hay thùng lon. | 9 |
| data.js · partA.trap.options.keep.text | Cứ dùng, máy tự biết. | Cứ để vậy, máy sẽ tự biết. | 7 |
| data.js · partA.trap.options.keep.why | Ảnh không cho biết chủ, máy không thể đoán. | Ảnh không cho biết chủ là ai, máy không đoán được. | 11 |
| data.js · partA.trap.options.data.text | Đổi dữ liệu: ảnh có kí hiệu của chủ. | Cho máy xem ảnh có hình dán riêng của chủ. | 10 |
| data.js · partA.trap.options.data.why | Kí hiệu riêng giúp tìm chủ, không lộ tên. | Hình dán riêng giúp tìm chủ mà không lộ tên. | 10 |
| data.js · partA.trap.options.narrow.text | Thu hẹp kết quả: chỉ đoán loại đồ. | Chỉ nhờ máy đoán đó là đồ gì. | 8 |
| data.js · partA.trap.options.narrow.why | Máy đoán loại đồ, bạn trực lớp tìm chủ. | Máy đoán đó là thước, bạn trực lớp tìm chủ. | 10 |
| data.js · partA.trap.takeaway | Ghi nhớ: dữ liệu phải khớp với việc máy cần làm. | Muốn máy làm việc gì, phải cho máy xem đúng thứ đó. | 12 |
| data.js · partA.trap.more | Kí hiệu có thể là hình dán hay màu riêng. | Hình dán riêng có thể là ngôi sao hay con vật. | 11 |
| data.js · partB.places.do.situation | Hộp đồ đầy ắp, bạn trực lớp xếp mãi. | Hộp đồ thất lạc đầy ắp, bạn trực lớp xếp mãi. | 11 |
| data.js · partB.places.do.chips.data.1.text | ảnh đồ có kí hiệu của chủ | ảnh đồ có hình dán riêng của chủ | 8 |
| data.js · partB.places.do.chips.data.2.why | Điểm số không cho thấy đồ vật, lại là thông tin riêng. | Điểm số là thông tin riêng và không cho thấy đồ vật. | 12 |
| data.js · partB.places.do.chips.support.1 | gợi ý đồ có kí hiệu này của ai | gợi ý đồ có hình dán này là của ai | 10 |
| data.js · partB.places.sach.chips.data.1.text | nhan đề từng cuốn sách | tên của từng cuốn sách | 5 |
| data.js · partB.places.vungcao.situation | Y Linh giỏi tiếng Ê-đê, muốn hiểu lời dặn. | Y Linh giỏi tiếng Ê-đê, muốn hiểu rõ lời cô dặn. | 11 |
| data.js · partB.places.vungcao.chips.who.1 | mới học tiếng phổ thông | mới học tiếng Việt | 4 |
| data.js · partB.places.vungcao.chips.data.0.text | câu Ê-đê kèm câu phổ thông cùng nghĩa | câu Ê-đê kèm câu tiếng Việt cùng nghĩa | 8 |
| data.js · partB.places.vungcao.chips.data.1.text | giọng nói Ê-đê kèm chữ phổ thông | giọng nói Ê-đê kèm chữ tiếng Việt | 7 |
| data.js · partB.places.tunghi.situation | Nghĩ về một bạn ở trường đang gặp khó. | Em nghĩ về một bạn ở trường đang gặp khó. | 10 |
| data.js · partB.places.tunghi.chips.data.3.why | Đây là thông tin riêng, máy không cần. | Tên các bạn là thông tin riêng, máy không cần. | 10 |
| data.js · partB.useChips.1 | đọc kỹ kết quả | đọc kỹ lời máy gợi ý | 6 |
| data.js · partB.placeholders.who | vd: trực lớp, không ghi tên thật | ví dụ trực lớp, đừng ghi tên thật | 8 |
| data.js · partB.placeholders.hard | việc gì? | làm việc gì? | 3 |
| data.js · partB.placeholders.use | làm gì với kết quả? | dùng lời gợi ý thế nào? | 6 |
| data.js · partB.blankNames.who | Chỗ trống: Bạn nào? | Bạn nào gặp khó? | 4 |
| data.js · partB.blankNames.hard | Chỗ trống: gặp khó khi làm gì? | Bạn ấy gặp khó khi làm gì? | 7 |
| data.js · partB.blankNames.data | Chỗ trống: AI học từ gì? | Máy học từ gì? | 4 |
| data.js · partB.blankNames.support | Chỗ trống: AI giúp việc gì? | Máy giúp việc gì? | 4 |
| data.js · partB.blankNames.user | Chỗ trống: ai dùng kết quả? | Ai dùng lời máy gợi ý? | 6 |
| data.js · partB.blankNames.use | Chỗ trống: người dùng làm gì? | Bạn ấy dùng lời gợi ý thế nào? | 8 |
| data.js · partB.blankNames.wrong | Chỗ trống: nếu máy sai thì sao? | Nếu máy sai thì ai xem lại? | 7 |
| data.js · partB.messages.sameProblem | Hai ý đang trùng vấn đề. Chọn hai vấn đề khác nhau nhé. | Hai ý tưởng đang nói cùng một khó khăn. Em chọn khó khăn khác nhé. | 15 |
| data.js · partB.messages.similar | Hai vấn đề khá giống nhau. Có thật khác nhau không? | Hai khó khăn này khá giống nhau. Có thật khác nhau không? | 12 |
| data.js · partB.messages.privacyAsk | Khuôn mặt, họ tên là thông tin riêng. Có cách nào không cần AI? | Mặt, họ tên của bạn là thông tin riêng. Có cách nào không cần đến chúng không? | 17 |
| data.js · partB.messages.ownWords | Em hãy sửa một chỗ bằng lời mình. Ví dụ: thêm vài chữ. | Em hãy sửa một chỗ bằng lời mình. Ví dụ, em thêm vài chữ. | 14 |
| data.js · partB.messages.fixLinks.who | Sửa: Bạn… | Sửa “Bạn…” | 2 |
| data.js · partB.messages.fixLinks.hard | Sửa: gặp khó khi… | Sửa “gặp khó khi…” | 4 |
| data.js · partB.messages.fixLinks.data | Sửa: AI học từ… | Sửa “Máy học từ…” | 4 |
| data.js · partB.messages.fixLinks.support | Sửa: AI giúp… | Sửa “Máy giúp…” | 3 |
| data.js · partB.messages.askHint | Sửa, hoặc giữ ý của em. | Em có thể sửa, hoặc giữ ý của mình. | 9 |
| data.js · partC.fields.problem.label | Vấn đề | Ai gặp khó? | 3 |
| data.js · partC.fields.problem.copy | (mới) | Vấn đề (Ai gặp khó?) | 5 |
| data.js · partC.fields.data.label | Dữ liệu (AI học từ) | Máy học từ gì? | 4 |
| data.js · partC.fields.data.copy | (mới) | Dữ liệu (Máy học từ gì?) | 6 |
| data.js · partC.fields.result.label | Kết quả (AI giúp) | Máy giúp gì? | 3 |
| data.js · partC.fields.result.copy | (mới) | Kết quả (Máy giúp gì?) | 5 |
| data.js · partC.fields.user.label | Người sử dụng (Người dùng) | Ai dùng? | 2 |
| data.js · partC.fields.user.copy | (mới) | Người sử dụng (Ai dùng?) | 5 |
| data.js · partC.fields.usage.label | Người dùng làm gì với kết quả? Nếu máy sai thì sao? | Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại? | 15 |
| data.js · partC.fields.usage.copy | (mới) | Cách dùng (Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?) | 17 |
| data.js · partC.askCards.0 | Dữ liệu này giúp máy biết thế nào? | Máy xem những thứ này thì biết được gì? | 9 |
| data.js · partC.askCards.2 | Ai sẽ dùng kết quả này? | Ai sẽ dùng lời máy gợi ý? | 7 |
| data.js · partC.askCards.3 | Máy cần ảnh hay câu nói thế nào? | Máy cần xem ảnh hay nghe lời nói nào? | 9 |
| data.js · partC.askCards.4 | Có cần thông tin riêng của ai không? | Máy có cần biết tên hay mặt của ai không? | 10 |
| data.js · partC.samples.0.title | Phiếu mẫu 1 · Đồ thất lạc | Bài mẫu 1 · Đồ thất lạc | 6 |
| data.js · partC.samples.0.data | AI học từ ảnh bút, thước, áo có ghi tên. | Máy học từ ảnh bút, thước, áo có ghi tên. | 10 |
| data.js · partC.samples.0.result | AI giúp gợi ý tên loại đồ để xếp hộp. | Máy giúp gợi ý tên loại đồ để xếp hộp. | 10 |
| data.js · partC.samples.0.usage | Người dùng xem gợi ý rồi tự quyết định. Nếu máy sai, bạn trực lớp nhìn lại đồ thật. | Bạn ấy xem gợi ý rồi tự quyết định. Nếu máy sai, bạn ấy nhìn lại đồ thật. | 18 |
| data.js · partC.samples.1.title | Phiếu mẫu 2 · Dịch tiếng Ê-đê | Bài mẫu 2 · Dịch tiếng Ê-đê | 6 |
| data.js · partC.samples.1.data | Giọng nói và chữ viết tiếng Ê-đê, kèm câu phổ thông cùng nghĩa. | Máy học từ giọng nói và chữ viết Ê-đê có câu dịch. | 12 |
| data.js · partC.samples.1.result | AI giúp gợi ý câu dịch, giúp bạn học dễ hơn. | Máy giúp dịch lời dặn sang tiếng Ê-đê. | 8 |
| data.js · partC.samples.1.usage | Người dùng đọc câu dịch. Nếu máy sai, thầy cô kiểm tra lại câu dịch. | Bạn ấy đọc câu dịch. Nếu máy sai, thầy cô xem lại. | 12 |
| data.js · ui.pickPiece | Miếng {label} | (bỏ) |  |
| data.js · partC.fields.usage.piece |  | (bỏ) |  |
| index.html · chân trang | Mô phỏng · Dữ liệu minh họa | Trò chơi tập làm · Không chấm điểm | 7 |
| index.html · màn chào, dòng nhỏ | Mô phỏng · Không có điểm số | (bỏ, chân trang đã nói) |  |
| index.html · A2 tiêu đề | Máy cần xem gì? | Máy xem gì? | 3 |
| index.html · A2 câu giới thiệu | (mới) | Những thứ cho máy xem gọi là dữ liệu. (lấy từ data.js · scenes.a2.term) | 13 |
| index.html · A2 nhãn nhóm thẻ (trình đọc màn hình) | Thẻ dữ liệu | Thẻ để cho máy xem | 5 |
| index.html · A3, B3 tiêu đề | AI giúp gì? | Máy giúp gì? | 3 |
| index.html · B2 tiêu đề | Máy cần xem gì? | Máy xem gì? | 3 |
| index.html · B2 khung câu | AI học từ [__]. | Máy học từ [__]. | 3 |
| index.html · B3 khung câu | AI giúp [__]. | Máy giúp [__]. | 2 |
| index.html · C1 tiêu đề | Em phát triển ý nào? | Em làm thêm ý nào? | 5 |
| index.html · C1 nút mở | Xem 2 phiếu mẫu | Xem 2 bài mẫu | 4 |
| index.html · C2 tiêu đề | Ai dùng kết quả? | Ai dùng lời gợi ý? | 5 |
| index.html · C2 khung câu | [__] dùng kết quả của máy. | [__] dùng lời máy gợi ý. | 5 |
| index.html · C3 khung câu | Người dùng [__]. Nếu máy sai, [__]. | Bạn ấy [__]. Nếu máy sai, [__]. | 5 |
| index.html · C4 chỗ chờ | Bản sửa hiện ở đây. | Chỗ em sửa sẽ hiện ở đây. | 7 |
| index.html · Phần C (trình đọc màn hình) | Phần C: AI giúp ai? (mở rộng) | Phần C: Ai dùng, dùng thế nào? (làm thêm) | 9 |
| game.js · câu ghép B2/B3 (lưu vào phiếu và ai4.idea.v1) | AI học từ … / AI giúp … | Máy học từ … / Máy giúp … | 5 |
| game.js · câu ghép C3 | Người dùng …. Nếu máy sai, …. | Bạn ấy …. Nếu máy sai, …. | 5 |
| game.js · thông báo khi ghép | Đã ghép miếng Vấn đề. | Đã ghép miếng Ai gặp khó. | 6 |
| game.js · nút chọn miếng ở C4 | Miếng Vấn đề · Miếng AI học từ · Miếng AI giúp · Miếng Người dùng · Dòng cách dùng | Ai gặp khó? · Máy học từ gì? · Máy giúp gì? · Ai dùng? · Cách dùng | 14 |
| game.js · Hồ sơ, miếng đã sửa | Miếng AI học từ đã sửa sau góp ý | Miếng “Máy học từ gì?” em đã sửa sau khi nghe bạn hỏi | 13 |
| game.js · Hồ sơ, nhãn phiếu Q5 | Vấn đề · AI học từ · AI giúp | Ai gặp khó? · Máy học từ gì? · Máy giúp gì? | 10 |
| game.js · phiếu Q5 sao chép (giáo viên đọc) | • Miếng 1 · Vấn đề: … | • Vấn đề (Ai gặp khó?): … · Dữ liệu (Máy học từ gì?): … · Kết quả (Máy giúp gì?): … | 16 |
| game.js · phiếu Q6 sao chép (giáo viên đọc) | • Dữ liệu (AI học từ): … · Miếng AI học từ: bản đầu … | • Dữ liệu (Máy học từ gì?): … · Sửa ở mục Dữ liệu (Máy học từ gì?): bản đầu … | 17 |
| in-the-giay.html · khung câu | AI học từ ……… / AI giúp ……… / ……… dùng kết quả của máy. / Người dùng ……… . Nếu máy sai, ……… . | Máy học từ ……… / Máy giúp ……… / ……… dùng lời máy gợi ý. / Bạn ấy ……… . Nếu máy sai, ……… . | 15 |
| in-the-giay.html · phiếu Q5 | Minh chứng Q5 · Phần cốt lõi · Ghép hai ý tưởng cho hai vấn đề khác nhau. Không ghi họ tên đầy đủ, địa chỉ, ảnh mặt. | Phiếu nộp Q5 · Phần chính · Em ghép hai ý tưởng về hai khó khăn khác nhau. Đừng ghi họ tên thật, địa chỉ hay ảnh mặt. | 26 |
| in-the-giay.html · phiếu Q6 | Minh chứng Q6 · Phần mở rộng · Phiếu Q6 · AI giúp ai, dùng thế nào? · Phát triển từ ý tưởng số: …… | Phiếu nộp Q6 · Phần làm thêm · Phiếu Q6 · Ai dùng, dùng thế nào? · Em làm thêm với ý tưởng số …… | 20 |
| in-the-giay.html · ô sửa Q6 | Sửa sau góp ý · Câu hỏi em nhận được: …… | Sau khi nghe bạn hỏi · Câu bạn hỏi: …… | 8 |
| in-the-giay.html · thẻ A2 | (không có) | Thẻ đầu: lời giao việc A2 + “Những thứ cho máy xem gọi là dữ liệu.” | 15 |
| in-the-giay.html · trang giáo viên | (không có) | Thêm danh sách “Tên chính thức của các miếng (dùng trên phiếu nộp)” | 13 |

---
## Đợt 7 · Sửa sau khi Khang chơi thử luồng mới

Khang bị chặn ở B3 mà không hiểu vì sao. Đợt 7: ý tưởng 1 là bước **“cùng làm”** (ghép toàn bằng thẻ vẫn qua), ý tưởng 2 là bước **“tự làm”** (cần ít nhất một chỗ là lời em), có báo trước và có nút nhảy thẳng tới chỗ cần sửa. Bảng ghép trống khi bắt đầu mỗi ý tưởng. Mục Đợt 6 bên dưới là bản chụp trước các sửa này.

| Chỗ | Trước (Đợt 6) | Sau (Đợt 7) | Tiếng |
| --- | --- | --- | ---: |
| B0 · Sóc (ý tưởng 2) | Chọn chỗ khác cho ý tưởng 2. | Ý tưởng 2: em tự viết ít nhất một chỗ nhé! | 11 |
| B1–B3 · giao việc (ý tưởng 2) | Chạm thẻ hoặc tự gõ vào chỗ trống. | Chạm thẻ, rồi sửa bằng lời em. | 7 |
| B3 · lời chặn (chỉ ý tưởng 2) | Thêm lời của em vào ít nhất một chỗ nhé. | Em hãy sửa một chỗ bằng lời mình. Ví dụ: thêm vài chữ. | 13 |
| B3 · nút nhảy tới chỗ trống | (mới) | Sửa: Bạn… · Sửa: gặp khó khi… · Sửa: AI học từ… · Sửa: AI giúp… | 13 |
| Dấu cạnh chỗ trống | (mới) | ✎ lời em | 2 |
| B0 · tiêu đề (index.html) | Chọn chỗ có người gặp khó | Ai cần giúp? | 3 |
| B0 · chỗ đã dùng (ý tưởng 2) | ✓ Ý tưởng 1 | ✓ (trình đọc màn hình: “đã dùng cho ý tưởng 1”) | 10 |
| Mục lục · mô tả thẻ Bài 3 | Chọn vấn đề, dữ liệu và việc AI hỗ trợ. Tạo phiếu ý tưởng của em. | Ai gặp khó? AI học từ gì? AI giúp gì? Ghép 2 ý tưởng của em. | 16 |
| Mục lục · nút chính / nút phụ | Thiết kế ý tưởng → (phiếu) / Chơi Phòng thiết kế ý tưởng → (trò chơi) | Chơi Phòng thiết kế ý tưởng → (trò chơi) / Hoạt động thay thế (phiếu) | 13 |
| bai-3/index.html · tiêu đề | Em thi?t k? tr? l? AI cho l?p m?nh (lỗi mã hoá) | Em thiết kế trợ lý AI cho lớp mình | 9 |
| bai-3/index.html · link | M? h?c li?u ? Em thi?t k?… (tới bai3_y_tuong.html) | Mở trò chơi · Sóc và Phòng thiết kế ý tưởng AI · Hoạt động thay thế · Em thiết kế trợ lý AI (dạng phiếu) | 23 |
| Bản in · hướng dẫn Phần B | Dùng thẻ gợi ý hoặc tự viết, cần ít nhất một chỗ là lời của em. | Ý tưởng 1 (cùng làm): có thể ghép toàn bằng thẻ gợi ý. Ý tưởng 2 (tự làm): em tự viết ít nhất một chỗ, ví dụ thêm vài chữ vào thẻ. | 32 |

Số tiếng lúc mở (1366×900): B0 ý tưởng 1 = 38, **B0 ý tưởng 2 = 44**, **B1 ý tưởng 2 = 39**, B4 = 29 (đều ≤ 45). Để B0 ý tưởng 2 vừa 45 tiếng với lời Sóc 11 tiếng: tiêu đề B0 rút ngắn, nhãn chỗ đã dùng chỉ còn ✓, và “Xem thêm” của Phần B chuyển sang B4. Mọi câu mới ≤ 12 tiếng.

---
## Đợt 6 · Luồng mới “Bảng ghép ý tưởng”

Đợt 6 làm lại **luồng chơi** (xem `STORYBOARD.md`): Phần A cùng Sóc làm mẫu (chai, lon) → Phần B em tự ghép 2 ý tưởng (Q5) → Phần C mở rộng (Q6). Bảng dưới liệt kê **mọi chữ học sinh đọc trong luồng mới**, lấy thẳng từ `data.js`. Cột “Nguồn”: *giữ nguyên* = câu đã có ở Đợt 5; *mới* = câu viết cho luồng mới. Học sinh thấy chữ “miếng ghép”, không thấy chữ “ô”.

### Số tiếng mỗi cảnh lúc mở (1366×900, bộ test đo)

| Cảnh | Đợt 5 (cảnh tương ứng) | Đợt 6 |
| --- | ---: | ---: |
| Màn chào | 39 | 45 |
| A1 · Ai gặp khó? | 45 | 45 |
| A2 · Máy cần xem gì? | 41 | 44 |
| A3 · AI giúp gì? | — | 41 |
| A4 · Thử thách thêm | 44 | 45 |
| B0 · Chọn chỗ | 43 | 43 |
| B1 · Đồ thất lạc | — | 40 |
| B2 · Đồ thất lạc | — | 43 |
| B3 · Đồ thất lạc | — | 44 |
| B1 · Kệ sách | — | 41 |
| B2 · Kệ sách | — | 40 |
| B3 · Kệ sách | — | 40 |
| B1 · Bạn Y Linh | — | 44 |
| B2 · Bạn Y Linh | — | 44 |
| B3 · Bạn Y Linh | — | 41 |
| B1 · Em tự nghĩ | — | 40 |
| B2 · Em tự nghĩ | — | 43 |
| B3 · Em tự nghĩ | — | 42 |
| B4 · Đọc lại | — | 27 |
| Hồ sơ (Q5) | 40 | 40 |
| C1 · Ý nào? | — | 40 |
| C2 · Ai dùng? | — | 32 |
| C3 · Dùng thế nào? | — | 44 |
| C4 · Người dùng hỏi | 43 | 38 |
| Hồ sơ (Q5 + Q6) | 45 | 44 |

Câu > 12 tiếng: 0 (ngoại lệ đã duyệt: câu tự kiểm B4, 13 tiếng). Lời Sóc 1 câu, trừ lời vườn trường (2 câu, đúng lời Khang). 105 tổ hợp thẻ gợi ý đều ghép thành câu có chủ ngữ, không lặp từ; câu “Vấn đề” dài nhất 15 tiếng, các câu khác ≤ 11 tiếng.

### Chữ của luồng mới (110 mục: 60 mới, 50 giữ nguyên)

| Cảnh | Mục | Chữ | Tiếng | Nguồn |
| --- | --- | --- | ---: | --- |
| Màn chào | Câu chính | Một ý tưởng AI có 3 miếng ghép. | 8 | mới |
| Màn chào | Đích đến | Em sẽ ghép 2 ý tưởng của riêng em. | 9 | mới |
| Màn chào | Sóc | Chào em, cùng Sóc ghép ý tưởng nhé! | 8 | mới |
| Bảng ghép | Tiêu đề | Bảng ghép ý tưởng · Ý tưởng mẫu của Sóc · Ý tưởng {n} của em · Ý tưởng {n} · mở rộng | 19 | mới |
| Bảng ghép | Nhãn miếng | Vấn đề · AI học từ · AI giúp · Người dùng | 9 | mới |
| Bảng ghép | Dòng cách dùng | Người dùng làm gì với kết quả? Nếu máy sai thì sao? | 12 | mới |
| Bảng ghép | Đọc cho trình đọc màn hình | Đã ghép miếng {label}. | 4 | mới |
| A1 | Tình huống | Góc rác: bạn trực nhật lúng túng. | 7 | mới |
| A1 | Giao việc | Chọn câu nói rõ: ai gặp khó, khó ở đâu? | 10 | mới |
| A1 | Vì sao? | Vấn đề rõ mới giúp đúng. | 6 | mới |
| A1 | ✘ generic | Làm rô-bốt thật xịn dọn hết rác | 7 | mới |
| A1 | Lý do (generic) | Giải pháp chung chung, chưa nói ai gặp khó. | 9 | giữ nguyên |
| A1 | ✔ problem | Bạn trực nhật khó chọn thùng | 6 | giữ nguyên |
| A1 | Lý do (problem) | Câu này nói rõ ai gặp khó, khó ở đâu. | 10 | giữ nguyên |
| A1 | ✘ vague | Trường có nhiều rác | 4 | mới |
| A1 | Lý do (vague) | Câu này chưa nói ai gặp khó, khó ở đâu. | 10 | giữ nguyên |
| A1 | Miếng mẫu Vấn đề | Bạn trực nhật khó chọn thùng chai hay lon. | 9 | giữ nguyên |
| A2 | Giao việc | Chạm các thẻ giúp máy học chai, lon. | 8 | mới |
| A2 | Vì sao? | Máy cần ví dụ đúng để học. | 7 | mới |
| A2 | ✔ thẻ | Ảnh chai ghi “chai” | 4 | giữ nguyên |
| A2 | Lý do | Ảnh và tên giúp máy biết chai trông thế nào. | 10 | giữ nguyên |
| A2 | ✘ thẻ | Ảnh ô tô đồ chơi | 5 | giữ nguyên |
| A2 | Lý do | Ô tô đồ chơi không phải chai hay lon. | 9 | giữ nguyên |
| A2 | ✔ thẻ | Ảnh lon ghi “lon” | 4 | giữ nguyên |
| A2 | Lý do | Ảnh và tên giúp máy biết lon trông thế nào. | 10 | giữ nguyên |
| A2 | ✘ thẻ | Danh sách tên các bạn | 5 | giữ nguyên |
| A2 | Lý do | Không giúp nhận chai, lon, lại là thông tin riêng. | 10 | giữ nguyên |
| A2 | ✔ thẻ | Ảnh lon bẹp ghi “lon” | 5 | giữ nguyên |
| A2 | Lý do | Lon bẹp vẫn là lon, máy cần học cả kiểu này. | 11 | giữ nguyên |
| A2 | Miếng mẫu AI học từ | AI học từ ảnh chai, lon có ghi tên. | 9 | mới |
| A3 | Giao việc | Chọn việc máy làm được từ ảnh đã học. | 9 | mới |
| A3 | Vì sao? | Máy chỉ làm được điều đã học. | 7 | mới |
| A3 | ✘ lựa chọn | Tự đi nhặt hết rác | 5 | mới |
| A3 | Lý do | Máy học nhận chai, lon, không học nhặt rác. | 9 | mới |
| A3 | ✔ lựa chọn | Gợi ý thùng chai hay thùng lon | 7 | mới |
| A3 | Lý do | Máy đoán, bạn trực nhật bỏ đúng thùng. | 8 | mới |
| A3 | ✘ lựa chọn | Cho biết bạn nào bỏ rác | 6 | mới |
| A3 | Lý do | Ảnh không có tên bạn, lại là thông tin riêng. | 10 | mới |
| A3 | Miếng mẫu AI giúp | AI giúp gợi ý thùng chai hay thùng lon. | 9 | mới |
| A3 | Sóc (sau khi đúng) | Đủ ba miếng là thành ý tưởng AI! | 8 | mới |
| A4 (thử thách) | Tiêu đề | Thước này của ai? | 4 | giữ nguyên |
| A4 (thử thách) | Tình huống | Ảnh chỉ ghi “thước”. | 4 | mới |
| A4 (thử thách) | Giao việc | Chọn một cách sửa. | 4 | mới |
| A4 (thử thách) | Vì sao? | Dữ liệu phải khớp việc máy làm. | 7 | mới |
| A4 (thử thách) | ✘ cách | Cứ dùng, máy tự biết. | 5 | giữ nguyên |
| A4 (thử thách) | Lý do | Ảnh không cho biết chủ, máy không thể đoán. | 9 | giữ nguyên |
| A4 (thử thách) | ✔ cách | Đổi dữ liệu: ảnh có kí hiệu của chủ. | 9 | giữ nguyên |
| A4 (thử thách) | Lý do | Kí hiệu riêng giúp tìm chủ, không lộ tên. | 9 | giữ nguyên |
| A4 (thử thách) | ✔ cách | Thu hẹp kết quả: chỉ đoán loại đồ. | 8 | giữ nguyên |
| A4 (thử thách) | Lý do | Máy đoán loại đồ, bạn trực lớp tìm chủ. | 9 | giữ nguyên |
| A4 (thử thách) | Ghi nhớ | Ghi nhớ: dữ liệu phải khớp với việc máy cần làm. | 11 | giữ nguyên |
| B0 | Giao việc | Chạm một chỗ trên sân trường. | 6 | mới |
| B0 | Vì sao? | Ý tưởng tốt bắt đầu từ người gặp khó. | 9 | mới |
| B0 | Sóc (ý tưởng 1) | Giờ em tự ghép nhé! | 5 | mới |
| B0 | Sóc (ý tưởng 2) | Chọn chỗ khác cho ý tưởng 2. | 7 | mới |
| B0 | Sóc khi chọn vườn trường (ngoại lệ 2 câu) | Việc này chỉ cần lịch tưới, không cần AI. Chọn chỗ khác nhé! | 13 | mới |
| B0 | Chỗ: Đồ thất lạc | Hộp đồ đầy ắp, bạn trực lớp xếp mãi. | 9 | giữ nguyên |
| B0 | Chỗ: Kệ sách | Bạn trực thư viện tìm sách rất lâu. | 8 | giữ nguyên |
| B0 | Chỗ: Bạn Y Linh | Y Linh giỏi tiếng Ê-đê, muốn hiểu lời dặn. | 9 | giữ nguyên |
| B0 | Chỗ: Vườn trường | Cây khô vì nhóm trực quên tưới. | 7 | giữ nguyên |
| B0 | Chỗ: Em tự nghĩ | Nghĩ về một bạn ở trường đang gặp khó. | 9 | mới |
| B1 | Giao việc | Chạm thẻ hoặc tự gõ vào chỗ trống. | 8 | mới |
| B1 | Vì sao? | Biết ai gặp khó, AI mới giúp đúng. | 8 | mới |
| B2 | Giao việc | Chạm thẻ hoặc tự gõ vào chỗ trống. | 8 | mới |
| B2 | Vì sao? | Máy cần ví dụ đúng để học. | 7 | mới |
| B3 | Giao việc | Chạm thẻ hoặc tự gõ vào chỗ trống. | 8 | mới |
| B3 | Vì sao? | AI giúp đúng việc nó đã học. | 7 | mới |
| B4 | Câu tự kiểm (13 tiếng, đúng lời Khang) | Đọc lại: máy học từ thứ này có giúp được việc này không? | 13 | mới |
| B · hỏi lại / chặn | sameProblem | Hai ý đang trùng vấn đề. Chọn hai vấn đề khác nhau nhé. | 13 | giữ nguyên |
| B · hỏi lại / chặn | similar | Hai vấn đề khá giống nhau. Có thật khác nhau không? | 11 | giữ nguyên |
| B · hỏi lại / chặn | dataAsk | Máy nhìn hoặc nghe gì để biết điều đó? | 9 | giữ nguyên |
| B · hỏi lại / chặn | privacyAsk | Khuôn mặt, họ tên là thông tin riêng. Có cách nào không cần AI? | 14 | giữ nguyên |
| B · hỏi lại / chặn | ownWords | Thêm lời của em vào ít nhất một chỗ nhé. | 10 | mới |
| B · hỏi lại / chặn | askTitle | Sóc hỏi em | 3 | mới |
| B · hỏi lại / chặn | askHint | Sửa, hoặc giữ ý của em. | 6 | mới |
| B2 · thẻ ✘ Đồ thất lạc | điểm kiểm tra của lớp | Điểm số không cho thấy đồ vật, lại là thông tin riêng. | 12 | giữ nguyên |
| B2 · thẻ ✘ Kệ sách | chỉ có màu bìa sách | Hai cuốn cùng màu vẫn có thể khác ngăn. | 9 | giữ nguyên |
| B2 · thẻ ✘ Bạn Y Linh | ảnh phong cảnh núi rừng | Ảnh đẹp nhưng không có lời nói hay chữ viết. | 10 | giữ nguyên |
| B2 · thẻ ✘ Em tự nghĩ | danh sách tên các bạn | Đây là thông tin riêng, máy không cần. | 8 | mới |
| C1 | Giao việc | Chọn một trong hai ý tưởng của em. | 8 | mới |
| C1 | Vì sao? | Ý tưởng tốt cần biết ai dùng. | 7 | mới |
| C2 | Giao việc | Chạm thẻ hoặc tự gõ vào chỗ trống. | 8 | mới |
| C2 | Vì sao? | Biết ai dùng mới giúp đúng. | 6 | mới |
| C3 | Giao việc | Chạm thẻ hoặc tự gõ vào chỗ trống. | 8 | mới |
| C3 | Vì sao? | Máy có thể sai, cần người xem lại. | 8 | mới |
| C4 | Giao việc | Chọn một miếng để sửa cho rõ. | 7 | mới |
| C4 | Vì sao? | Góp ý giúp ý tưởng rõ hơn. | 7 | mới |
| C1 | Sóc | AI giúp ai, dùng thế nào? | 6 | mới |
| Phiếu Q6 | Nhãn | Vấn đề | 2 | giữ nguyên |
| Phiếu Q6 | Nhãn | Dữ liệu (AI học từ) | 5 | mới |
| Phiếu Q6 | Nhãn | Kết quả (AI giúp) | 4 | mới |
| Phiếu Q6 | Nhãn | Người sử dụng (Người dùng) | 5 | mới |
| Phiếu Q6 | Nhãn | Người dùng làm gì với kết quả? Nếu máy sai thì sao? | 12 | mới |
| C4 | Thẻ câu hỏi | Dữ liệu này giúp máy biết thế nào? | 8 | giữ nguyên |
| C4 | Thẻ câu hỏi | Máy gợi ý sai thì em làm gì? | 8 | giữ nguyên |
| C4 | Thẻ câu hỏi | Ai sẽ dùng kết quả này? | 6 | giữ nguyên |
| C4 | Thẻ câu hỏi | Máy cần ảnh hay câu nói thế nào? | 8 | giữ nguyên |
| C4 | Thẻ câu hỏi | Có cần thông tin riêng của ai không? | 8 | giữ nguyên |
| Xem thêm · Phần A |  | Vấn đề tốt nói rõ: ai gặp khó, khó ở đâu. | 11 | giữ nguyên |
| Xem thêm · Phần A |  | “Làm rô-bốt” là giải pháp, chưa phải vấn đề. | 9 | giữ nguyên |
| Xem thêm · Phần A |  | Máy chỉ học được điều có trong dữ liệu. | 9 | giữ nguyên |
| Xem thêm · Phần B |  | Ba miếng: Vấn đề → AI học từ gì → AI giúp việc gì. | 12 | mới |
| Xem thêm · Phần B |  | Hai ý tưởng cần hai vấn đề khác nhau. | 9 | giữ nguyên |
| Xem thêm · Phần B |  | Không phải việc nào cũng cần AI. | 7 | giữ nguyên |
| Xem thêm · Phần C |  | Người dùng là ai, họ làm gì với kết quả? | 10 | giữ nguyên |
| Xem thêm · Phần C |  | Máy có thể sai, nên cần người kiểm tra. | 9 | giữ nguyên |
| Hồ sơ | Danh hiệu | Làm mẫu | 2 | mới |
| Hồ sơ | Danh hiệu | Thám tử dữ liệu | 4 | giữ nguyên |
| Hồ sơ | Danh hiệu | Ghép ý tưởng | 3 | giữ nguyên |
| Hồ sơ | Danh hiệu | Biết lắng nghe | 3 | giữ nguyên |

### Thẻ gợi ý Phần B / C theo chỗ

Khung câu: “Bạn [who] gặp khó khi [hard].” · “AI học từ [data].” · “AI giúp [support].” · “[user] dùng kết quả của máy.” · “Người dùng [use]. Nếu máy sai, [wrong].” Thẻ ✘ ở “AI học từ” không điền vào chỗ trống, chỉ lật ra lý do.

| Chỗ | Bạn [__] | gặp khó khi [__] | AI học từ [__] | AI giúp [__] | [__] dùng kết quả | Nếu máy sai, [__] |
| --- | --- | --- | --- | --- | --- | --- |
| Đồ thất lạc | trực lớp · lớp trưởng · trực nhật | xếp đồ thất lạc vào hộp · tìm chủ của từng món đồ · trả đồ cho các bạn | ✔ ảnh bút, thước, áo có ghi tên · ✔ ảnh đồ có kí hiệu của chủ · ✘ điểm kiểm tra của lớp | gợi ý tên loại đồ để xếp hộp · gợi ý đồ có kí hiệu này của ai · chia đồ thành từng nhóm | Bạn trực lớp · Thầy cô chủ nhiệm · Cả lớp | bạn trực lớp nhìn lại đồ thật · thầy cô kiểm tra lại · bạn ấy hỏi lại người biết rõ |
| Kệ sách | trực thư viện · lớp Một · đi mượn sách | tìm đúng ngăn để cất sách · tìm cuốn sách cần đọc · xếp lại sách bị cất nhầm | ✔ ảnh bìa sách kèm tên ngăn · ✔ nhan đề từng cuốn sách · ✘ chỉ có màu bìa sách | gợi ý sách thuộc ngăn nào · gợi ý chỗ để tìm sách · nhắc ngăn đúng khi cất sách | Bạn trực thư viện · Cô phụ trách thư viện · Các bạn đi mượn sách | bạn trực thư viện xem lại bìa sách · cô phụ trách kiểm tra lại · bạn ấy hỏi lại người biết rõ |
| Bạn Y Linh | Y Linh · mới học tiếng phổ thông · mới chuyển trường | nghe lời dặn dài của cô · đọc thông báo dài của lớp · hiểu bài đọc dài | ✔ câu Ê-đê kèm câu phổ thông cùng nghĩa · ✔ giọng nói Ê-đê kèm chữ phổ thông · ✘ ảnh phong cảnh núi rừng | dịch lời dặn sang tiếng Ê-đê · đọc chậm lời dặn kèm câu dịch · giải nghĩa từ khó trong bài | Bạn Y Linh · Thầy cô · Bố mẹ của bạn | thầy cô kiểm tra lại câu dịch · bạn ấy hỏi lại thầy cô · bạn ấy hỏi lại người biết rõ |
| Em tự nghĩ | trực nhật · trực lớp · lớp Một | nhận ra đồ dùng của lớp · tìm đúng đồ cần dùng · đọc chữ nhỏ trên bảng | ✔ ảnh có ghi tên đúng · ✔ giọng nói kèm chữ viết · ✔ câu chữ kèm nghĩa · ✘ danh sách tên các bạn | gợi ý cho bạn ấy biết nhanh hơn · nhắc bạn ấy khi cần · đọc to chữ cho bạn ấy nghe | Bạn gặp khó · Thầy cô · Cả lớp | bạn ấy tự kiểm tra lại · thầy cô kiểm tra lại · bạn ấy hỏi lại người biết rõ |

Chỗ “Người dùng [__].” dùng chung: xem gợi ý rồi tự quyết định · đọc kỹ kết quả · làm theo gợi ý nếu thấy đúng.

### Chữ của luồng cũ đã bỏ (138 mục)

Các tình huống, bộ thẻ, khay, câu mở đầu Màn 3 và form Màn 4 không còn trong luồng mới. Ý sư phạm được giữ ở chỗ khác: 4 tình huống thành thẻ chỗ ở B0, thẻ dữ liệu ✘ thành thẻ gợi ý ✘ ở B2, thẻ “Thước này của ai?” thành thử thách A4.

- Góc chai, lon
- Bạn trực nhật chưa biết bỏ vỏ chai đâu.
- Làm một rô-bốt thật xịn dọn rác
- Rô-bốt lo hết.
- Chai hay lon?
- Trường mình có nhiều rác
- Rác khắp nơi.
- Lớp mình hay làm rơi đồ
- Bút, thước, áo.
- Chưa nói ai gặp khó, khó ở đâu.
- Dùng AI cho mọi việc
- AI làm hết.
- Bạn trực lớp xếp đồ rất lâu
- Hộp đầy dần.
- Bạn trực lớp đang khó khi xếp đồ.
- Bạn trực thư viện khó tìm ngăn
- Sách bị cất nhầm.
- Câu này nói rõ ai gặp khó.
- Thư viện có rất nhiều sách
- Kín ba kệ.
- Câu này chưa nói ai gặp khó.
- Mua một chiếc máy thật hiện đại
- Thật xịn.
- Làm ứng dụng thật hay
- Gì cũng được.
- Y Linh giỏi tiếng Ê-đê
- Dạy lớp câu chào.
- Đây là điều hay, chưa nói khó ở đâu.
- Y Linh cần hiểu rõ lời dặn
- Tiếng phổ thông.
- Bạn Y Linh cần hiểu rõ lời dặn.
- Vườn trường có nhiều cây
- Rau, hoa, cây non.
- Nhóm trực quên tưới thứ Sáu
- Cây héo cuối tuần.
- Đây là vấn đề thật. Nhưng lịch tưới là đủ, không cần AI.
- Làm rô-bốt tưới cả khu vườn trường
- Tưới thay người.
- Đây là giải pháp, chưa nói khó ở đâu.
- Giúp máy học
- Không liên quan
- Máy cần đoán: chai hay lon?
- Danh sách bài hát
- Bài hát không cho máy thấy chai hay lon.
- Bạn trực lớp xếp đồ thất lạc rất lâu.
- Máy cần đoán: bút, thước hay áo?
- Ảnh bút ghi “bút”
- Ảnh và tên giúp máy nhận ra cái bút.
- Điểm kiểm tra của lớp
- Ảnh thước ghi “thước”
- Ảnh và tên giúp máy nhận ra cái thước.
- Ảnh áo ghi “áo”
- Ảnh và tên giúp máy nhận ra cái áo.
- Bạn trực thư viện khó tìm đúng ngăn sách.
- Máy cần đoán: sách ở ngăn nào?
- Ảnh bìa kèm tên ngăn
- Bìa kèm tên ngăn cho máy biết sách thuộc ngăn nào.
- Chỉ có màu bìa
- Nhan đề từng cuốn sách
- Nhan đề cho máy biết sách nói về gì.
- Bạn Y Linh muốn hiểu rõ lời dặn dài.
- Máy cần dịch Ê-đê sang phổ thông.
- Câu Ê-đê kèm câu phổ thông cùng nghĩa
- Mỗi cặp câu cùng nghĩa dạy máy cách dịch.
- Ảnh phong cảnh núi rừng
- Giọng nói Ê-đê kèm chữ phổ thông
- Giọng kèm chữ giúp máy học nghe rồi dịch.
- Ảnh chỉ ghi “thước”. Em sửa thế nào?
- Mảnh 1 · Vấn đề
- Ai gặp khó? Khó ở đâu?
- Mảnh 2 · AI học từ…
- Máy nhìn hoặc nghe gì?
- Mảnh 3 · AI giúp…
- Máy giúp được việc gì?
- Lớp mình gặp khó khi
- Bạn trực nhật thường
- AI học từ ảnh
- AI học từ giọng nói
- AI học từ câu chữ
- AI gợi ý
- AI giúp bạn
- Lớp mình gặp khó…
- Bạn trực nhật…
- ảnh…
- giọng nói…
- câu chữ…
- Viết đủ ba mảnh cho cả hai ý tưởng nhé.
- Ô này mới có câu gợi ý. Thêm lời của em nhé.
- Dữ liệu
- Kết quả
- Người sử dụng
- Người dùng làm gì với kết quả? Nếu máy đoán sai, ai kiểm tra?
- Ảnh bút, thước, áo có ghi tên loại đồ.
- Máy gợi ý tên nhóm đồ.
- Bạn xếp đồ vào hộp rồi trả chủ. Máy sai thì bạn nhìn lại đồ thật.
- Máy gợi ý câu dịch, giúp bạn học dễ hơn.
- Bạn đọc câu dịch. Câu dịch lạ thì thầy cô kiểm tra lại.
- Chào em, cùng Sóc điều tra nhé!
- Tìm xem ai đang gặp khó nhé!
- Máy chỉ học từ dữ liệu em đưa.
- Ghép ba mảnh thành ý tưởng nhé!
- Ai dùng kết quả, ai kiểm tra?
- Đủ ba nơi, sang Màn 2 nhé!
- Dữ liệu phải khớp với việc máy cần làm.
- Sóc hỏi, em sửa một ô cho rõ.
- Chưa đúng khay.
- Đã tìm {n}/{need} nơi
- ✓ Đã tìm {n}/{need} nơi
- đã tìm ra vấn đề
- Tiếp theo →
- ← Sân trường
- Về sân trường →
- Thẻ {n}/{total}
- Đã chọn thẻ. Giờ chọn khay 1 hoặc 2.
- Chọn một thẻ trước nhé.
- Thả thẻ vào một khay nhé.
- Xong bộ thẻ này!
- Xong cả bốn bộ thẻ!
- Bộ thẻ tiếp →
- Tiếp theo: Thẻ bẫy →
- (Còn {n} ô cần xem lại.)
- Em điền ô “{label}” nhé.
- Ô “{label}” cần rõ hơn.
- Chọn một ô để sửa trước nhé.
- Dùng & kiểm tra
- Người dùng làm gì / ai kiểm tra
- Sân trường
- Tình huống {n}/{total}
- Bộ thẻ {n}/{total}
- Thẻ bẫy
- Xong bốn bộ
- Ý tưởng {n}/2
- Bước {n}/3
- PHIẾU Q5 · Ý TƯỞNG AI BA MẢNH
- Ảnh nên kèm tên đúng, ví dụ “chai”, “lon”.
- Bàn phím: Tab đến thẻ, Enter chọn, phím 1 hoặc 2 xếp.
- Ba mảnh: Vấn đề → AI học từ gì → AI giúp việc gì.
- Bấm thẻ gợi ý để có câu mở đầu, rồi viết tiếp.

---

# Lịch sử: rút gọn chữ Đợt 4 (luồng 4 màn cũ)

Các mục dưới đây ghi lại Đợt 4 và phần sửa thêm sau Đợt 4. Nhiều câu thuộc luồng cũ không còn dùng (xem danh sách “đã bỏ” ở trên).

## Quy tắc đã áp dụng

1. Mỗi câu ≤ 12 tiếng, một ý; dùng từ quen thuộc (“giúp”, không “hỗ trợ”).
2. Lời giao việc ≤ 2 câu (≈ 20 tiếng), bắt đầu bằng động từ: Chạm, Kéo, Viết, Chọn, Tìm.
3. Phản hồi = nhận định (“Đúng rồi!” / “Chưa phải đâu.” / “Chưa đúng khay.”) + **một** lý do ngắn (trường `why`).
4. Lời Sóc ≤ 1 câu. Chuỗi rỗng nghĩa là Sóc chỉ đứng cạnh, không nói (để màn đủ ít chữ).
5. Tình huống ≤ 2 câu, có “ai gặp khó”.
6. Thay chữ bằng hình: chấm đếm thẻ ●◉○, khay có ✔ / ✘, thẻ đã xếp chỉ hiện hình (tên đọc bằng trình đọc màn hình).
7. Giải thích thêm chuyển vào “Xem thêm” (thu gọn) và trang giáo viên của bản in. Không xoá ý sư phạm.
8. Chú thích nhỏ ≤ 6 tiếng; nhãn nút ≤ 4 tiếng. Nhãn ô trên phiếu Q5/Q6 giữ đủ tên.

Bộ test `tests/bai3-game-qa.mjs` kiểm tra tự động các quy tắc 1–5 và 8, đếm tiếng mỗi cảnh (≤ 45), và in bảng dưới.

## Số tiếng hiển thị mỗi cảnh (trạng thái mở cảnh, 1366×900)

| Cảnh | Trước | Sau |
| --- | ---: | ---: |
| Màn chào | 67 | 39 |
| Màn 1 · sân trường | 85 | 43 |
| Màn 1 · tình huống | 100 | 45 |
| Màn 2 · bộ thẻ | 125 | 41 |
| Màn 2 · thẻ bẫy | 103 | 44 |
| Màn 3 · ý tưởng 1 | 90 | 42 |
| Màn 3 · ý tưởng 2 | 98 | 43 |
| Màn 4 · bước 1 | 257 | 25 |
| Màn 4 · bước 2 | 54 | 33 |
| Màn 4 · bước 3 | 74 | 43 |
| Hồ sơ (Q5) | 87 | 40 |
| Hồ sơ (Q5 + Q6) | 100 | 45 |

Cách đếm: chữ trong cảnh đang hiện và bong bóng lời Sóc. **Không** đếm: chữ học sinh nhập, nhãn ô phiếu, phần phiếu ở trang Hồ sơ, nội dung “Xem thêm” đang thu gọn, chữ chỉ dành cho trình đọc màn hình, chữ trong hình. Thanh trên (tiến độ) và chân trang không đếm.

## Câu đã đổi trong data.js (210 mục)

“—” là mục mới thêm hoặc đã bỏ. “(trống)” là chuỗi rỗng.

| Vị trí | Chữ cũ | Chữ mới |
| --- | --- | --- |
| Lời Sóc · 0 | Chào em! Sóc là thám tử. Mình cùng điều tra nhé! | Chào em, cùng Sóc điều tra nhé! |
| Lời Sóc · 1 | Chào em! Sóc là thám tử. Hôm nay mình đi quanh sân trường, tìm xem ai đang gặp khó nhé. | Tìm xem ai đang gặp khó nhé! |
| Lời Sóc · 2 | Máy chỉ học được từ dữ liệu mình đưa cho nó. Thẻ nào giúp máy học được, thẻ nào không liên quan? | Máy chỉ học từ dữ liệu em đưa. |
| Lời Sóc · 3 | Giờ đến ý tưởng của riêng em: Vấn đề → AI học từ gì → AI giúp việc gì. | Ghép ba mảnh thành ý tưởng nhé! |
| Lời Sóc · 4 | Một ý tưởng tốt nói rõ: ai dùng kết quả, dùng thế nào, và ai kiểm tra khi máy sai. | Ai dùng kết quả, ai kiểm tra? |
| Lời Sóc · 1done | Em đã tìm ra đủ vấn đề rồi! Em sang Màn 2 được, hoặc tìm thêm nơi khác. | Đủ ba nơi, sang Màn 2 nhé! |
| Lời Sóc · 2done | Em là thám tử dữ liệu giỏi! Dữ liệu phải khớp với điều em muốn máy làm. | Dữ liệu phải khớp với việc máy cần làm. |
| Lời Sóc · q5 | Tuyệt vời! Em có thể dừng ở đây và sang Bài 4. Nếu thích, em làm tiếp phần mở rộng Q6. | Tuyệt vời! |
| Lời Sóc · q6 | Em đã sửa ý tưởng sau khi nghe góp ý. Người thiết kế giỏi cũng làm như vậy đó! | (trống) |
| Lời Sóc · case | Đọc kĩ rồi chọn câu nói rõ: ai gặp khó, khó ở đâu. | (trống) |
| Lời Sóc · trap | Cẩn thận, thẻ này có bẫy đó! | (trống) |
| Lời Sóc · ask | Sóc đóng vai người dùng và hỏi em một câu nhé. | Sóc hỏi, em sửa một ô cho rõ. |
| Hồ sơ · badges[m1].name | Người tìm vấn đề | Tìm vấn đề |
| Hồ sơ · badges[m1].hint | Xong Màn 1 | — |
| Hồ sơ · badges[m2].hint | Xong Màn 2 | — |
| Hồ sơ · badges[q5].name | Nhà ghép ý tưởng | Ghép ý tưởng |
| Hồ sơ · badges[q5].hint | Xong Màn 3 · Q5 | — |
| Hồ sơ · badges[q6].name | Nhà thiết kế lắng nghe | Biết lắng nghe |
| Hồ sơ · badges[q6].hint | Làm Màn 4 · Q6 để mở | — |
| Hồ sơ · titleCore | Thám tử dữ liệu | Thám tử dữ liệu (giữ chữ; thêm dấu cách không ngắt dòng để cụm từ không bị tách) |
| Hồ sơ · titleExtended | Nhà thiết kế lắng nghe | Nhà thiết kế lắng nghe (giữ chữ; thêm dấu cách không ngắt dòng để cụm từ không bị tách) |
| Hồ sơ · submit | Em nộp phiếu ở mục Q5/Q6 trên Moodle hoặc nộp bản giấy cho cô. | Nộp phiếu Q5/Q6 trên Moodle hoặc nộp giấy. |
| Hồ sơ · bridge | Nếu máy vẫn đoán sai, làm sao mình biết? Sang Bài 4 để kiểm tra nhé! | Máy vẫn đoán sai? Sang Bài 4 kiểm tra! |
| Màn 1 · rac.label | Góc thu gom chai, lon | Góc chai, lon |
| Màn 1 · rac.situation | Giờ ra chơi, bạn trực nhật đứng trước hai thùng: thùng chai nhựa và thùng lon. Bạn cầm một vỏ đồ uống mà chưa biết bỏ vào thùng nào. | Bạn trực nhật chưa biết bỏ vỏ chai đâu. |
| Màn 1 · rac · phương án generic.text | Làm một con rô-bốt thật xịn biết tự dọn sạch mọi thứ | Làm một rô-bốt thật xịn dọn rác |
| Màn 1 · rac · phương án generic.sub | Rô-bốt lo hết, không ai phải nghĩ. | Rô-bốt lo hết. |
| Màn 1 · rac · phương án generic.why | “Làm rô-bốt” là một giải pháp nói chung chung. Câu này chưa cho biết ai gặp khó, khó ở đâu. Em thử chọn câu nói rõ: ai, gặp khó gì? | Giải pháp chung chung, chưa nói ai gặp khó. |
| Màn 1 · rac · phương án problem.text | Bạn trực nhật không biết bỏ vỏ vào thùng nào | Bạn trực nhật khó chọn thùng |
| Màn 1 · rac · phương án problem.sub | Giờ ra chơi, trước thùng chai và thùng lon. | Chai hay lon? |
| Màn 1 · rac · phương án problem.why | Đúng rồi! Câu này nói rõ ai gặp khó (bạn trực nhật) và khó ở chỗ nào (không biết bỏ vào thùng nào). | Câu này nói rõ ai gặp khó, khó ở đâu. |
| Màn 1 · rac · phương án vague.text | Trường mình có rất nhiều rác | Trường mình có nhiều rác |
| Màn 1 · rac · phương án vague.sub | Ở sân, ở lớp, ở khắp nơi. | Rác khắp nơi. |
| Màn 1 · rac · phương án vague.why | Câu này chỉ kể điều em thấy, chưa nói ai gặp khó, khó ở đâu. Em tìm câu nói rõ hơn nhé. | Câu này chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · do.label | Hộp đồ thất lạc | Đồ thất lạc |
| Màn 1 · do.situation | Hộp đồ thất lạc đầy bút, thước, áo khoác. Mỗi chiều, bạn trực lớp mất nhiều thời gian xếp đồ và tìm chủ. | Hộp đồ đầy ắp, bạn trực lớp xếp mãi. |
| Màn 1 · do · phương án vague.sub | Bút, thước, áo rơi ở khắp nơi. | Bút, thước, áo. |
| Màn 1 · do · phương án vague.why | Câu này chỉ kể điều em thấy, chưa nói ai đang gặp khó và khó ở chỗ nào. Em thử lại nhé. | Chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · do · phương án generic.text | Dùng thật nhiều AI cho mọi việc trong lớp, việc gì cũng được | Dùng AI cho mọi việc |
| Màn 1 · do · phương án generic.sub | AI sẽ làm thay tất cả. | AI làm hết. |
| Màn 1 · do · phương án generic.why | “Dùng AI cho mọi việc” chưa nói vấn đề là gì. Em tìm câu nói rõ ai đang gặp khó và khó ở chỗ nào nhé. | Câu này chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · do · phương án problem.text | Bạn trực lớp mất nhiều thời gian xếp đồ thất lạc | Bạn trực lớp xếp đồ rất lâu |
| Màn 1 · do · phương án problem.sub | Mỗi chiều, hộp đồ lại đầy thêm. | Hộp đầy dần. |
| Màn 1 · do · phương án problem.why | Chính xác! Ai gặp khó: bạn trực lớp. Khó ở đâu: xếp đồ mất nhiều thời gian. | Bạn trực lớp đang khó khi xếp đồ. |
| Màn 1 · sach.label | Kệ sách thư viện | Kệ sách |
| Màn 1 · sach.situation | Ở kệ sách thư viện, nhiều cuốn bị cất nhầm ngăn. Bạn thủ thư nhỏ khó tìm sách cho các bạn mượn. | Bạn trực thư viện tìm sách rất lâu. |
| Màn 1 · sach · phương án problem.text | Bạn thủ thư nhỏ khó biết sách thuộc ngăn nào | Bạn trực thư viện khó tìm ngăn |
| Màn 1 · sach · phương án problem.sub | Nhiều cuốn đang bị cất nhầm chỗ. | Sách bị cất nhầm. |
| Màn 1 · sach · phương án problem.why | Đúng rồi! Câu này nói rõ ai gặp khó và việc gì đang khó. | Câu này nói rõ ai gặp khó. |
| Màn 1 · sach · phương án vague.sub | Sách xếp kín cả ba kệ. | Kín ba kệ. |
| Màn 1 · sach · phương án vague.why | Câu này chỉ mô tả thư viện, chưa nói ai gặp khó, khó ở đâu. Em chọn lại nhé. | Câu này chưa nói ai gặp khó. |
| Màn 1 · sach · phương án generic.text | Mua một chiếc máy thật hiện đại cho thư viện trường | Mua một chiếc máy thật hiện đại |
| Màn 1 · sach · phương án generic.sub | Máy càng xịn càng tốt. | Thật xịn. |
| Màn 1 · sach · phương án generic.why | “Mua máy thật hiện đại” là giải pháp chung chung, chưa nói ai gặp khó, khó ở đâu. Em thử chọn lại nhé. | Giải pháp chung chung, chưa nói ai gặp khó. |
| Màn 1 · vungcao.label | Bàn của bạn Y Linh | Bạn Y Linh |
| Màn 1 · vungcao.situation | Bạn Y Linh mới chuyển đến lớp. Bạn nói giỏi tiếng Ê-đê và đang học thêm tiếng phổ thông. Có những lời dặn dài, bạn muốn hiểu thật rõ. | Y Linh giỏi tiếng Ê-đê, muốn hiểu lời dặn. |
| Màn 1 · vungcao · phương án generic.text | Làm một ứng dụng thật hay | Làm ứng dụng thật hay |
| Màn 1 · vungcao · phương án generic.sub | Ứng dụng nào cũng được. | Gì cũng được. |
| Màn 1 · vungcao · phương án generic.why | “Làm một ứng dụng thật hay” chưa nói ai gặp khó và khó ở đâu. Em tìm câu nói rõ vấn đề nhé. | Câu này chưa nói ai gặp khó. |
| Màn 1 · vungcao · phương án vague.text | Bạn Y Linh nói giỏi tiếng Ê-đê | Y Linh giỏi tiếng Ê-đê |
| Màn 1 · vungcao · phương án vague.sub | Bạn còn dạy cả lớp câu chào. | Dạy lớp câu chào. |
| Màn 1 · vungcao · phương án vague.why | Đây là điều hay về bạn, chưa phải khó khăn. Em tìm câu nói rõ bạn muốn được giúp việc gì nhé. | Đây là điều hay, chưa nói khó ở đâu. |
| Màn 1 · vungcao · phương án problem.text | Bạn Y Linh muốn hiểu thật rõ những lời dặn dài bằng tiếng phổ thông | Y Linh cần hiểu rõ lời dặn |
| Màn 1 · vungcao · phương án problem.sub | Có lời dặn nhiều ý, cô nói khá nhanh. | Tiếng phổ thông. |
| Màn 1 · vungcao · phương án problem.why | Đúng rồi! Ai cần giúp: bạn Y Linh. Việc gì: hiểu thật rõ lời dặn dài bằng tiếng phổ thông. | Bạn Y Linh cần hiểu rõ lời dặn. |
| Màn 1 · vuon.situation | Cây trong vườn trường bị khô. Nhóm trực quên tưới cây vào chiều thứ Sáu. | Cây khô vì nhóm trực quên tưới. |
| Màn 1 · vuon · phương án vague.sub | Có cả rau, hoa và cây non. | Rau, hoa, cây non. |
| Màn 1 · vuon · phương án vague.why | Câu này chỉ mô tả khu vườn, chưa nói ai gặp khó, khó ở đâu. Em thử lại nhé. | Câu này chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · vuon · phương án problem.text | Nhóm trực quên lịch tưới cây vào thứ Sáu | Nhóm trực quên tưới thứ Sáu |
| Màn 1 · vuon · phương án problem.sub | Cây héo sau mỗi cuối tuần. | Cây héo cuối tuần. |
| Màn 1 · vuon · phương án problem.why | Đúng là một vấn đề rõ ràng! | Đây là vấn đề thật. Nhưng lịch tưới là đủ, không cần AI. |
| Màn 1 · vuon · phương án problem.noAI | Nhưng việc này chỉ cần một bảng lịch tưới dán ở lớp là đủ. Không phải vấn đề nào cũng cần dùng AI. | — |
| Màn 1 · vuon · phương án generic.text | Làm rô-bốt tưới cây tự động cho cả khu vườn trường | Làm rô-bốt tưới cả khu vườn trường |
| Màn 1 · vuon · phương án generic.sub | Rô-bốt tưới thay mọi người. | Tưới thay người. |
| Màn 1 · vuon · phương án generic.why | “Làm rô-bốt tưới cây” là một giải pháp, chưa nói rõ vấn đề. Em chọn câu cho biết ai gặp khó, khó ở đâu nhé. | Đây là giải pháp, chưa nói khó ở đâu. |
| Màn 2 · bộ rac.problem | Bạn trực nhật không biết chai hay lon bỏ thùng nào. | Bạn trực nhật khó chọn thùng chai hay lon. |
| Màn 2 · bộ rac.goal | Máy cần đoán: vật trong ảnh là chai hay lon? | Máy cần đoán: chai hay lon? |
| Màn 2 · thẻ rac-chai.text | Ảnh chai có ghi tên “chai” | Ảnh chai ghi “chai” |
| Màn 2 · thẻ rac-chai.why | Ảnh cho máy thấy chai trông thế nào. Tên “chai” cho máy biết đáp án đúng. | Ảnh và tên giúp máy biết chai trông thế nào. |
| Màn 2 · thẻ rac-oto.why | Ô tô đồ chơi không phải chai hay lon, nên không giúp máy phân biệt hai loại vỏ này. | Ô tô đồ chơi không phải chai hay lon. |
| Màn 2 · thẻ rac-lon.text | Ảnh lon có ghi tên “lon” | Ảnh lon ghi “lon” |
| Màn 2 · thẻ rac-lon.why | Ảnh lon kèm tên “lon” giúp máy học lon khác chai ở chỗ nào. | Ảnh và tên giúp máy biết lon trông thế nào. |
| Màn 2 · thẻ rac-ten.text | Danh sách tên các bạn trong lớp | Danh sách tên các bạn |
| Màn 2 · thẻ rac-ten.why | Danh sách tên không giúp máy nhận ra chai hay lon. Đó còn là thông tin riêng của các bạn. | Không giúp nhận chai, lon, lại là thông tin riêng. |
| Màn 2 · thẻ rac-bep.text | Ảnh lon bẹp có ghi tên “lon” | Ảnh lon bẹp ghi “lon” |
| Màn 2 · thẻ rac-bep.why | Lon bị bẹp vẫn là lon. Ảnh này giúp máy nhận ra lon cả khi lon bị méo. | Lon bẹp vẫn là lon, máy cần học cả kiểu này. |
| Màn 2 · thẻ rac-nhac.why | Bài hát không cho máy thấy hình dạng chai hay lon. | Bài hát không cho máy thấy chai hay lon. |
| Màn 2 · bộ do.problem | Bạn trực lớp mất nhiều thời gian xếp đồ thất lạc. | Bạn trực lớp xếp đồ thất lạc rất lâu. |
| Màn 2 · bộ do.goal | Máy cần đoán: đồ này là bút, thước hay áo? | Máy cần đoán: bút, thước hay áo? |
| Màn 2 · thẻ do-but.text | Ảnh bút có ghi tên “bút” | Ảnh bút ghi “bút” |
| Màn 2 · thẻ do-but.why | Ảnh bút kèm tên loại đồ giúp máy học cái bút trông thế nào. | Ảnh và tên giúp máy nhận ra cái bút. |
| Màn 2 · thẻ do-diem.why | Điểm kiểm tra không cho máy thấy hình dạng đồ vật. Đó còn là thông tin riêng của các bạn. | Điểm số không cho thấy đồ vật, lại là thông tin riêng. |
| Màn 2 · thẻ do-thuoc.text | Ảnh thước có ghi tên “thước” | Ảnh thước ghi “thước” |
| Màn 2 · thẻ do-thuoc.why | Ảnh thước kèm tên “thước” giúp máy phân biệt thước với bút. | Ảnh và tên giúp máy nhận ra cái thước. |
| Màn 2 · thẻ do-ao.text | Ảnh áo khoác có ghi tên “áo” | Ảnh áo ghi “áo” |
| Màn 2 · thẻ do-ao.why | Ảnh áo kèm tên “áo” giúp máy nhận ra nhóm đồ “áo”. | Ảnh và tên giúp máy nhận ra cái áo. |
| Màn 2 · bộ sach.problem | Bạn thủ thư nhỏ khó biết mỗi cuốn sách thuộc ngăn nào. | Bạn trực thư viện khó tìm đúng ngăn sách. |
| Màn 2 · bộ sach.goal | Máy cần gợi ý: cuốn sách này để ở ngăn nào? | Máy cần đoán: sách ở ngăn nào? |
| Màn 2 · thẻ sach-bia.text | Ảnh bìa sách kèm tên ngăn | Ảnh bìa kèm tên ngăn |
| Màn 2 · thẻ sach-bia.why | Mỗi ảnh bìa đi kèm tên ngăn đúng, nên máy học được sách nào thuộc ngăn nào. | Bìa kèm tên ngăn cho máy biết sách thuộc ngăn nào. |
| Màn 2 · thẻ sach-mau.text | Chỉ có màu bìa sách | Chỉ có màu bìa |
| Màn 2 · thẻ sach-mau.why | Hai cuốn cùng màu bìa vẫn có thể ở hai ngăn khác nhau. Chỉ nhìn màu thì máy không đoán được ngăn. | Hai cuốn cùng màu vẫn có thể khác ngăn. |
| Màn 2 · thẻ sach-ten.text | Nhan đề của từng cuốn sách | Nhan đề từng cuốn sách |
| Màn 2 · thẻ sach-ten.why | Nhan đề như “Truyện cổ tích Việt Nam” cho máy manh mối về nội dung để gợi ý ngăn. | Nhan đề cho máy biết sách nói về gì. |
| Màn 2 · bộ vungcao.problem | Bạn Y Linh muốn hiểu thật rõ những lời dặn dài bằng tiếng phổ thông. | Bạn Y Linh muốn hiểu rõ lời dặn dài. |
| Màn 2 · bộ vungcao.goal | Máy cần làm: gợi ý câu tiếng phổ thông cùng nghĩa với câu tiếng Ê-đê. | Máy cần dịch Ê-đê sang phổ thông. |
| Màn 2 · thẻ vc-cap.text | Câu tiếng Ê-đê kèm câu tiếng phổ thông cùng nghĩa | Câu Ê-đê kèm câu phổ thông cùng nghĩa |
| Màn 2 · thẻ vc-cap.why | Mỗi cặp câu cùng nghĩa cho máy thấy câu này được dịch sang câu kia thế nào. | Mỗi cặp câu cùng nghĩa dạy máy cách dịch. |
| Màn 2 · thẻ vc-canh.why | Ảnh đẹp nhưng không có lời nói hay chữ viết, nên máy không học được cách dịch. | Ảnh đẹp nhưng không có lời nói hay chữ viết. |
| Màn 2 · thẻ vc-giong.text | Giọng đọc tiếng Ê-đê kèm chữ viết tiếng phổ thông cùng nghĩa | Giọng nói Ê-đê kèm chữ phổ thông |
| Màn 2 · thẻ vc-giong.why | Giọng nói đi kèm chữ viết cùng nghĩa giúp máy học nghe rồi chuyển sang tiếng phổ thông. | Giọng kèm chữ giúp máy học nghe rồi dịch. |
| Thẻ bẫy.title | Thẻ bẫy: Cây thước này của bạn nào? | Thước này của ai? |
| Thẻ bẫy.situation | Lớp muốn máy đoán: cây thước này của bạn nào? Nhưng mỗi ảnh chỉ ghi tên loại đồ là “thước”. | Ảnh chỉ ghi “thước”. Em sửa thế nào? |
| Thẻ bẫy.question | Dữ liệu này có giúp máy biết chủ cây thước không? Em sửa thế nào? | (trống) |
| Thẻ bẫy · cách keep.text | Cứ dùng ảnh này, máy sẽ tự biết chủ cây thước. | Cứ dùng, máy tự biết. |
| Thẻ bẫy · cách keep.why | Ảnh chỉ dạy máy chữ “thước”, không có tên chủ. Máy chỉ học được điều có trong dữ liệu. Em chọn một cách sửa nhé. | Ảnh không cho biết chủ, máy không thể đoán. |
| Thẻ bẫy · cách data.text | Đổi dữ liệu: dùng ảnh thước có dán nhãn tên chủ. | Đổi dữ liệu: ảnh có kí hiệu của chủ. |
| Thẻ bẫy · cách data.why | Đúng! Muốn máy đoán chủ thì dữ liệu phải có thông tin về chủ. Nhãn chỉ cần tên gọi ngắn hoặc kí hiệu, không cần ảnh mặt bạn. | Kí hiệu riêng giúp tìm chủ, không lộ tên. |
| Thẻ bẫy · cách narrow.text | Thu hẹp kết quả: máy chỉ đoán loại đồ dùng, còn bạn trực lớp tìm chủ. | Thu hẹp kết quả: chỉ đoán loại đồ. |
| Thẻ bẫy · cách narrow.why | Đúng! Ảnh có tên loại đồ thì máy đoán được loại đồ. Việc tìm chủ để bạn trực lớp làm. | Máy đoán loại đồ, bạn trực lớp tìm chủ. |
| Thẻ bẫy.takeaway | Ghi nhớ: Dữ liệu phải khớp với kết quả em muốn máy đưa ra. | Ghi nhớ: dữ liệu phải khớp với việc máy cần làm. |
| Màn 3 · ô problem.placeholder | Ai đang gặp khó? Khó ở chỗ nào? | Ai gặp khó? Khó ở đâu? |
| Màn 3 · ô data.placeholder | Máy nhìn hoặc nghe gì để học? | Máy nhìn hoặc nghe gì? |
| Màn 3 · ô support.placeholder | Máy giúp được việc gì? Ai dùng kết quả? | Máy giúp được việc gì? |
| Màn 3 · nhắc.empty | Em viết đủ 3 mảnh cho cả hai ý tưởng nhé. | Viết đủ ba mảnh cho cả hai ý tưởng nhé. |
| Màn 3 · nhắc.ownWords | Ô này mới có câu gợi ý. Em thêm lời của em để nói rõ hơn nhé. | Ô này mới có câu gợi ý. Thêm lời của em nhé. |
| Màn 3 · nhắc.sameProblem | Hai ý tưởng đang cùng một vấn đề. Em chọn hai vấn đề khác nhau nhé. | Hai ý đang trùng vấn đề. Chọn hai vấn đề khác nhau nhé. |
| Màn 3 · nhắc.similar | Hai vấn đề của em khá giống nhau. Đây có phải hai việc khác nhau không? | Hai vấn đề khá giống nhau. Có thật khác nhau không? |
| Màn 3 · nhắc.privacyAsk | Ảnh khuôn mặt hay họ tên có phải thông tin riêng không? Có cách nào làm việc này mà không cần AI không? | Khuôn mặt, họ tên là thông tin riêng. Có cách nào không cần AI? |
| Màn 4 · thẻ câu hỏi 1 | Dữ liệu này giúp máy biết điều đó thế nào? | Dữ liệu này giúp máy biết thế nào? |
| Màn 4 · thẻ câu hỏi 2 | Nếu máy gợi ý sai thì em làm gì? | Máy gợi ý sai thì em làm gì? |
| Màn 4 · thẻ câu hỏi 4 | Máy cần những ảnh hay câu nói như thế nào thì mới học rõ? | Máy cần ảnh hay câu nói thế nào? |
| Màn 4 · thẻ câu hỏi 5 | Kết quả này có cần thông tin riêng của bạn nào không? | Có cần thông tin riêng của ai không? |
| Màn 4 · phiếu mẫu 1.problem | Bạn trực lớp mất nhiều thời gian xếp đồ thất lạc. | Bạn trực lớp xếp đồ thất lạc rất lâu. |
| Màn 4 · phiếu mẫu 1.data | Nhiều ảnh bút, thước, áo có ghi tên loại đồ. | Ảnh bút, thước, áo có ghi tên loại đồ. |
| Màn 4 · phiếu mẫu 1.result | Máy gợi ý tên nhóm đồ: bút, thước hay áo. | Máy gợi ý tên nhóm đồ. |
| Màn 4 · phiếu mẫu 1.usage | Bạn trực lớp xếp đồ vào đúng hộp rồi trả cho chủ. Nếu máy đoán sai, bạn trực lớp nhìn lại đồ thật và sửa. | Bạn xếp đồ vào hộp rồi trả chủ. Máy sai thì bạn nhìn lại đồ thật. |
| Màn 4 · phiếu mẫu 2.problem | Bạn Y Linh nói giỏi tiếng Ê-đê, đang học thêm tiếng phổ thông và muốn hiểu thật rõ những lời dặn dài. | Bạn Y Linh muốn hiểu rõ lời dặn dài. |
| Màn 4 · phiếu mẫu 2.data | Giọng nói và chữ viết tiếng Ê-đê, mỗi câu kèm câu tiếng phổ thông cùng nghĩa. | Giọng nói và chữ viết tiếng Ê-đê, kèm câu phổ thông cùng nghĩa. |
| Màn 4 · phiếu mẫu 2.result | Máy gợi ý câu dịch sang tiếng phổ thông, giúp bạn học tập thuận lợi hơn. | Máy gợi ý câu dịch, giúp bạn học dễ hơn. |
| Màn 4 · phiếu mẫu 2.usage | Bạn đọc câu dịch để hiểu rõ lời dặn. Khi câu dịch nghe lạ, thầy cô hoặc người biết cả hai thứ tiếng kiểm tra lại. | Bạn đọc câu dịch. Câu dịch lạ thì thầy cô kiểm tra lại. |
| Chữ giao diện · right | — | Đúng rồi! |
| Chữ giao diện · wrong | — | Chưa phải đâu. |
| Chữ giao diện · whyNot | — | Vì sao chưa phải: |
| Chữ giao diện · trayWrong | — | Chưa đúng khay. |
| Chữ giao diện · found | — | Đã tìm {n}/{need} nơi |
| Chữ giao diện · foundAll | — | ✓ Đã tìm {n}/{need} nơi |
| Chữ giao diện · solvedLabel | — | đã tìm ra vấn đề |
| Chữ giao diện · nextCase | — | Tiếp theo → |
| Chữ giao diện · backToYard | — | ← Sân trường |
| Chữ giao diện · toYard | — | Về sân trường → |
| Chữ giao diện · deckCount | — | Thẻ {n}/{total} |
| Chữ giao diện · cardChosen | — | Đã chọn thẻ. Giờ chọn khay 1 hoặc 2. |
| Chữ giao diện · pickCardFirst | — | Chọn một thẻ trước nhé. |
| Chữ giao diện · dropInTray | — | Thả thẻ vào một khay nhé. |
| Chữ giao diện · setDone | — | Xong bộ thẻ này! |
| Chữ giao diện · allSets | — | Xong cả bốn bộ thẻ! |
| Chữ giao diện · nextSet | — | Bộ thẻ tiếp → |
| Chữ giao diện · nextTrap | — | Tiếp theo: Thẻ bẫy → |
| Chữ giao diện · tooShort | — | Viết rõ hơn, ít nhất 2 từ nhé. |
| Chữ giao diện · moreToCheck | — | (Còn {n} ô cần xem lại.) |
| Chữ giao diện · fillField | — | Em điền ô “{label}” nhé. |
| Chữ giao diện · fieldTooShort | — | Ô “{label}” cần rõ hơn. |
| Chữ giao diện · pickFieldFirst | — | Chọn một ô để sửa trước nhé. |
| Chữ giao diện · sameAsBefore | — | Bản rõ hơn còn giống bản đầu. Em sửa thêm nhé. |
| Chữ giao diện · before | — | Bản đầu |
| Chữ giao diện · after | — | Bản rõ hơn |
| Chữ giao diện · editedTitle | — | {field} đã sửa sau góp ý |
| Chữ giao diện · question | — | Câu hỏi: |
| Chữ giao diện · usageShort | — | Dùng & kiểm tra |
| Chữ giao diện · usageName | — | Người dùng làm gì / ai kiểm tra |
| Chữ giao diện · copied | — | Đã sao chép. Dán vào mục nộp trên Moodle nhé. |
| Chữ giao diện · copyManual | — | Chưa sao chép được. Nhấn Ctrl+C để chép chữ bên dưới. |
| Chữ giao diện · storageBlocked | — | Máy chưa cho lưu bài. Nhớ sao chép phiếu nhé. |
| Chữ giao diện · storageBroken | — | Bài lưu cũ bị lỗi, Sóc mở lại từ đầu. |
| Chữ giao diện · syncFail | — | Moodle chưa lưu được. Nhớ sao chép phiếu nhé. |
| Chữ giao diện · resetArm | — | Bấm lại để xoá |
| Chữ giao diện · reset | — | ↻ Chơi lại |
| Chữ giao diện · sample | — | Minh họa |
| Chữ giao diện · progressYard | — | Sân trường |
| Chữ giao diện · progressCase | — | Tình huống {n}/{total} |
| Chữ giao diện · progressSet | — | Bộ thẻ {n}/{total} |
| Chữ giao diện · progressTrap | — | Thẻ bẫy |
| Chữ giao diện · progressSetsDone | — | Xong bốn bộ |
| Chữ giao diện · progressIdea | — | Ý tưởng {n}/2 |
| Chữ giao diện · progressStep | — | Bước {n}/3 |
| Chữ giao diện · progressProfile | — | Hồ sơ của em |
| Chữ giao diện · listen | — | Nghe đọc |
| Chữ giao diện · copyTitleQ5 | — | PHIẾU Q5 · Ý TƯỞNG AI BA MẢNH |
| Chữ giao diện · copyTitleQ6 | — | PHIẾU Q6 · AI GIÚP AI, DÙNG THẾ NÀO? (mở rộng) |
| Chữ giao diện · copyFrom | — | Phát triển từ Ý tưởng {n} |
| Chữ giao diện · copyEdit | — | Sửa sau góp ý “Người dùng hỏi” |
| Chữ giao diện · copyFooter | — | (Làm trong trò chơi mô phỏng “Sóc và Phòng thiết kế ý tưởng AI”.) |
| Xem thêm · Màn 1[1] | — | Vấn đề tốt nói rõ: ai gặp khó, khó ở đâu. |
| Xem thêm · Màn 1[2] | — | “Làm rô-bốt” là giải pháp, chưa phải vấn đề. |
| Xem thêm · Màn 1[3] | — | Không phải việc nào cũng cần AI. |
| Xem thêm · Màn 2[1] | — | Máy chỉ học được điều có trong dữ liệu. |
| Xem thêm · Màn 2[2] | — | Ảnh nên kèm tên đúng, ví dụ “chai”, “lon”. |
| Xem thêm · Màn 2[3] | — | Bàn phím: Tab đến thẻ, Enter chọn, phím 1 hoặc 2 xếp. |
| Xem thêm · Màn 3[1] | — | Ba mảnh: Vấn đề → AI học từ gì → AI giúp việc gì. |
| Xem thêm · Màn 3[2] | — | Hai ý tưởng cần hai vấn đề khác nhau. |
| Xem thêm · Màn 3[3] | — | Bấm thẻ gợi ý để có câu mở đầu, rồi viết tiếp. |
| Xem thêm · Màn 4[1] | — | Người dùng là ai, họ làm gì với kết quả? |
| Xem thêm · Màn 4[2] | — | Máy có thể sai, nên cần người kiểm tra. |
| Thẻ bẫy.more | — | Kí hiệu có thể là hình dán hay màu riêng. |
| Màn 3 · nhãn thẻ gợi ý.problem[1] | — | Lớp mình gặp khó… |
| Màn 3 · nhãn thẻ gợi ý.problem[2] | — | Bạn trực nhật… |
| Màn 3 · nhãn thẻ gợi ý.data[1] | — | ảnh… |
| Màn 3 · nhãn thẻ gợi ý.data[2] | — | giọng nói… |
| Màn 3 · nhãn thẻ gợi ý.data[3] | — | câu chữ… |

## Sửa thêm sau Đợt 4 (19 mục)

Theo góp ý của Khang: thẻ bẫy dùng *kí hiệu của chủ* thay cho tên (tên là thông tin riêng, khớp với thẻ “Danh sách tên các bạn” bị loại); lý do của phương án sai bám tiêu chí “ai gặp khó, khó ở đâu”; vườn trường nói rõ “vấn đề thật” nhưng không cần AI; “Bạn thủ thư” đổi thành “Bạn trực thư viện”. Các dòng này cũng đã gộp vào bảng ở trên.

| Vị trí | Chữ Đợt 4 | Chữ mới |
| --- | --- | --- |
| Màn 1 · rac · phương án generic.why | Đây là giải pháp chung chung, chưa nói ai gặp khó. | Giải pháp chung chung, chưa nói ai gặp khó. |
| Màn 1 · rac · phương án vague.why | Câu này chỉ kể điều em thấy. | Câu này chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · do · phương án vague.why | Câu này chỉ kể điều em thấy. | Chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · do · phương án generic.why | Câu này chưa nói vấn đề là gì. | Câu này chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · sach.situation | Bạn thủ thư nhỏ tìm sách rất lâu. | Bạn trực thư viện tìm sách rất lâu. |
| Màn 1 · sach · phương án problem.text | Bạn thủ thư khó tìm ngăn sách | Bạn trực thư viện khó tìm ngăn |
| Màn 1 · sach · phương án vague.why | Câu này chỉ tả thư viện. | Câu này chưa nói ai gặp khó. |
| Màn 1 · sach · phương án generic.why | Đây là giải pháp chung chung. | Giải pháp chung chung, chưa nói ai gặp khó. |
| Màn 1 · vungcao · phương án vague.why | Đây là điều hay, không phải khó khăn. | Đây là điều hay, chưa nói khó ở đâu. |
| Màn 1 · vuon · phương án vague.why | Câu này chỉ tả khu vườn. | Câu này chưa nói ai gặp khó, khó ở đâu. |
| Màn 1 · vuon · phương án problem.why | Việc này chỉ cần lịch tưới, không cần AI. | Đây là vấn đề thật. Nhưng lịch tưới là đủ, không cần AI. |
| Màn 1 · vuon · phương án generic.why | Đây là giải pháp, chưa nói vấn đề. | Đây là giải pháp, chưa nói khó ở đâu. |
| Màn 2 · bộ sach.problem | Bạn thủ thư nhỏ khó tìm đúng ngăn sách. | Bạn trực thư viện khó tìm đúng ngăn sách. |
| Thẻ bẫy.title | Cây thước này của bạn nào? | Thước này của ai? |
| Thẻ bẫy · cách keep.text | Cứ dùng, máy tự biết chủ. | Cứ dùng, máy tự biết. |
| Thẻ bẫy · cách keep.why | Ảnh không có tên chủ, máy không thể biết. | Ảnh không cho biết chủ, máy không thể đoán. |
| Thẻ bẫy · cách data.text | Đổi dữ liệu: ảnh có tên chủ. | Đổi dữ liệu: ảnh có kí hiệu của chủ. |
| Thẻ bẫy · cách data.why | Muốn đoán chủ thì dữ liệu phải có tên chủ. | Kí hiệu riêng giúp tìm chủ, không lộ tên. |
| Thẻ bẫy.more | Nhãn chỉ cần tên ngắn, không cần ảnh mặt bạn. | Kí hiệu có thể là hình dán hay màu riêng. |

## Chữ giao diện chuyển từ game.js / index.html

Trước Đợt 4 các chữ này viết thẳng trong mã; nay nằm ở `data.js` (`ui`, `more`) hoặc đã rút gọn trong `index.html`.

| Vị trí | Chữ cũ | Chữ mới |
| --- | --- | --- |
| Màn chào · dòng nhỏ | Bài 3 · Từ vấn đề đến ý tưởng AI | Bài 3 · Ý tưởng AI |
| Màn chào · giới thiệu | Cùng Sóc thám tử tìm xem ở trường ai đang gặp khó, máy cần học từ đâu, rồi ghép ý tưởng AI của riêng em. | Tìm vấn đề, chọn dữ liệu, rồi ghép ý tưởng AI. |
| Màn chào · ghi chú | Trò chơi mô phỏng · Dữ liệu minh họa · Không có điểm số | Mô phỏng · Không có điểm số |
| Màn 1 · giao việc | Chạm vào một nơi trong sân trường. Em tìm ra vấn đề ở ít nhất 3 nơi nhé. | Chạm vào một nơi trong sân. (đếm “Đã tìm 0/3 nơi” bên dưới) |
| Màn 1 · đếm | Em đã tìm ra vấn đề ở {n} nơi. Tìm thêm {k} nơi nữa nhé. | Đã tìm {n}/3 nơi |
| Màn 1 · mặt sau thẻ sai | Chưa đúng, em thử lại nhé + lý do | Câu gốc + “Chưa phải đâu.” + lý do; sau khi chọn đúng: “Vì sao chưa phải: …” |
| Màn 1 · nút quay lại | ← Về sân trường | ← Sân trường |
| Màn 2 · giao việc | Kéo thẻ vào khay, hoặc chạm thẻ rồi chạm khay. Bàn phím: Tab đến thẻ, nhấn Enter, rồi nhấn phím 1 hoặc 2. | Kéo thẻ vào đúng khay. (cách dùng bàn phím → Xem thêm) |
| Màn 2 · phản hồi đúng | ✔ Đúng khay “Giúp máy học được”. {lý do} Em đã xếp xong bộ thẻ này! | Đúng rồi! {lý do} (Sóc nói “Xong bộ thẻ này!”) |
| Màn 2 · phản hồi sai | Chưa đúng khay. {lý do} Em thử xếp lại thẻ này nhé. | Chưa đúng khay. {lý do} |
| Màn 2 · đã chọn thẻ | Em đã chọn thẻ “…”. Giờ chọn khay 1 hoặc khay 2. | Đã chọn thẻ. Giờ chọn khay 1 hoặc 2. |
| Màn 3 · giao việc | Ba mảnh: Vấn đề → AI học từ gì → AI giúp việc gì. Hai ý tưởng cho hai vấn đề khác nhau. | Viết đủ ba mảnh. (ý đầy đủ → Xem thêm) |
| Màn 3 · nút | ← Ý tưởng 1 / Xem Hồ sơ nhà thiết kế AI của em → | ← Quay lại / Xem hồ sơ → |
| Màn 3 · hộp hỏi lại | Sóc chỉ hỏi để em nghĩ thêm. Em có thể sửa, hoặc giữ nguyên ý của mình. / Em sửa lại / Em vẫn giữ ý này → | Sửa, hoặc giữ ý của em. / Sửa lại / Giữ ý này → |
| Màn 4 · dòng nhỏ | Màn 4 · Phần mở rộng · Minh chứng Q6 | Màn 4 · Phiếu Q6 |
| Màn 4 · bước 1 | Bước 1 · Chọn một ý tưởng của em để phát triển. | Chọn một ý tưởng để làm tiếp. (phiếu mẫu thu gọn) |
| Màn 4 · bước 3 | Bước 3 · Đóng vai “Người dùng hỏi” / Em chọn một ô để sửa cho rõ hơn / Chọn một ô ở bên cạnh. Ô đó sẽ hiện ở đây với bản trước và chỗ viết bản sau. | Người dùng hỏi / Chọn một ô để sửa / Ô em chọn hiện ở đây. |
| Màn 4 · nhãn | Trước / Sau (bản trước bị gạch ngang) | Bản đầu / Bản rõ hơn (bản đầu chữ màu dịu, không gạch) |
| Màn 4 · nhắc | Bản sau vẫn giống bản trước. Em sửa ô này để trả lời câu hỏi của Sóc nhé. | Bản rõ hơn còn giống bản đầu. Em sửa thêm nhé. |
| Hồ sơ · dòng nhỏ | Hồ sơ nhà thiết kế AI | Hồ sơ của em |
| Hồ sơ · nút | Sao chép phiếu Q5 / Sao chép phiếu Q6 / In hồ sơ / Sửa hai ý tưởng / Sửa phiếu Q6 | Sao chép, Sửa (nằm trong từng phiếu) / 🖨 In |
| Sao chép / lưu | Chưa sao chép tự động được. Nội dung đã được chọn sẵn ở ô bên dưới. Em nhấn Ctrl+C (hoặc giữ ngón tay rồi chọn Sao chép) nhé. | Chưa sao chép được. Nhấn Ctrl+C để chép chữ bên dưới. |
| Chân trang | Trò chơi mô phỏng · Dữ liệu minh họa · Không có AI thật đang chạy. … / ← Mục lục khóa học / Bản giấy cho lớp ít máy ↗ / ↻ Chơi lại từ đầu | Mô phỏng · Dữ liệu minh họa / ← Mục lục / Bản in giấy ↗ / ↻ Chơi lại |

## Cần Khang lưu ý khi duyệt

- **Dòng phụ Màn 1** chỉ còn 2–4 tiếng để màn ≤ 45 tiếng. Nếu muốn dòng phụ dài hơn, cần bớt chữ chỗ khác.
- **Tình huống “vườn trường”**: lý do đúng là “Đây là vấn đề thật. Nhưng lịch tưới là đủ, không cần AI.” Khi ghép với nhận định, em đọc: “Đúng rồi! Đây là vấn đề thật. Nhưng lịch tưới là đủ, không cần AI.” Đây là phản hồi duy nhất có 3 câu ngắn (quy tắc là ≤ 2 câu); bộ test ghi nó là ngoại lệ đã duyệt. Ý “không phải việc nào cũng cần AI” vẫn có trong Xem thêm Màn 1.
- **Màn 2 hiện từng thẻ một** (chồng thẻ) thay vì cả bộ, để mỗi lần chỉ một việc và ít chữ. Thứ tự thẻ trong bộ “chai/lon” đã đổi: thẻ ô tô đồ chơi lên đầu.
- **Thẻ bẫy** gộp câu hỏi vào tình huống: “Ảnh chỉ ghi “thước”. Em sửa thế nào?”. Cách sửa đúng là ảnh có *kí hiệu của chủ*, không dùng tên chủ.
- **Hồ sơ**: Sóc không nói khi đã có Q6, vì dòng “Máy vẫn đoán sai? Sang Bài 4 kiểm tra!” đã đủ.
