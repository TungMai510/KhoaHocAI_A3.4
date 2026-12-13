# Bài 3 – Từ vấn đề đến ý tưởng AI

**Phụ trách** Giang Lê Khang. Tên trong BT4.1 §3.2 và BT4.2 §3.3. Học liệu trực tuyến hiển thị “Em thiết kế trợ lý AI cho lớp mình”.

**Hoạt động Q5–Q6 chính** là trò chơi [“Sóc và Phòng thiết kế ý tưởng AI”](phong-y-tuong/index.html) (`bai-3/phong-y-tuong/`, có gói SCORM cho Moodle). **Hoạt động thay thế** là trang `bai3_y_tuong.html` (dạng phiếu, giữ nguyên URL cũ). Có thể dùng trang này khi không chạy được trò chơi, hoặc khi giáo viên muốn làm nhanh. Lớp thiếu máy dùng [bản giấy](phong-y-tuong/in-the-giay.html).

**Đường vào (Đợt 7):** `bai-3/` giữ nguyên URL và nay mở trò chơi (giữ query và hash, qua `shared/mo-hoc-lieu.js`). Trang có link phụ “Hoạt động thay thế” tới `bai3_y_tuong.html`, hiện khi trình duyệt không chạy JavaScript; tệp lưu UTF-8 (trước đây tiêu đề hiện “Em thi?t k?…”). Trong `khoa_hoc.html`, thẻ Bài 3 có nút chính “Chơi Phòng thiết kế ý tưởng →” mở trò chơi, nút phụ “Hoạt động thay thế” mở `bai3_y_tuong.html`; mô tả thẻ: “Ai gặp khó? AI học từ gì? AI giúp gì? Ghép 2 ý tưởng của em.”

| Minh chứng | YCCĐ (QĐ 2422) | Mức đạt | Học liệu |
| --- | --- | --- | --- |
| Q5 · cốt lõi | 4.D1.1 | Có **2 ý tưởng cho 2 vấn đề khác nhau**. Mỗi ý đủ **3 miếng ghép: Vấn đề → AI học từ gì → AI giúp việc gì**. Vấn đề phải nói rõ ai gặp khó, khó ở đâu. Dữ liệu phải là thứ máy nhìn hoặc nghe được và khớp với kết quả mong muốn. | Trò chơi Phần A (làm mẫu) và Phần B (em tự ghép) → Phiếu Q5. Thay thế: phần Q5 của `bai3_y_tuong.html`. |
| Q6 · mở rộng | 4.D1.MR1 | Chọn 1 ý tưởng Q5, ghép đủ **4 miếng Vấn đề – Dữ liệu (AI học từ) – Kết quả (AI giúp) – Người sử dụng (Người dùng)**, cùng dòng “Người dùng làm gì với kết quả? Nếu máy sai thì sao?”. Có **một miếng đã sửa sau góp ý**, ghi cả bản đầu và bản rõ hơn. Ghi nhận riêng, không bắt buộc. | Trò chơi Phần C → Phiếu Q6. Thay thế: phần Q6 của `bai3_y_tuong.html` (không có bước sửa sau góp ý). |
| Kết thúc | — | Có thể sang Bài 4 ngay sau Q5 hoặc sau Q6. | Nút “Sang Bài 4”. |

Nguồn của hoạt động thay thế là `bai3_y_tuong.html` và `lesson3.js`. Phụ thuộc dùng chung gồm `styles.css`, `lesson-styles.css`, `azota-embed.*`, `assets/favicon.svg`, `assets/squirrel.svg` và `assets/can.svg`.

Giải nén gói, chạy `python -m http.server 8340 --bind 127.0.0.1` rồi mở `http://127.0.0.1:8340/bai3_y_tuong.html`. Hoạt động chạy trên trình duyệt mà không cần dịch vụ AI bên ngoài. Phiếu được lưu theo nguồn web trong trình duyệt nếu được phép. Học sinh dùng nút sao chép để chuyển nội dung vào nơi nộp do giáo viên hướng dẫn.


## Trò chơi “Sóc và Phòng thiết kế ý tưởng AI”

Đây là trò chơi mô phỏng, nằm trong `bai-3/phong-y-tuong/`. Trò chơi không gọi dịch vụ AI nào và không có điểm số, bảng xếp hạng hay đồng hồ đếm ngược. Hoạt động cũ `bai3_y_tuong.html` vẫn giữ nguyên URL và luồng. Từ Đợt 7, `bai-3/` mở trò chơi.

Mở trên web: `http://127.0.0.1:8340/bai-3/phong-y-tuong/index.html`. Có thể vào từ `bai-3/`, từ nút chính của thẻ Bài 3 trong `khoa_hoc.html`, hoặc từ dòng giới thiệu ở đầu `bai3_y_tuong.html`. Dòng này tự ẩn khi trang được nhúng Azota.

### Luồng chơi (Đợt 6): “Bảng ghép ý tưởng”

Khang chơi thử bản 4 màn và thấy khó hiểu:
- em không thấy mình đang làm ra cái gì;
- có quá nhiều tình huống, bộ thẻ và kiểu thao tác (chạm tranh, kéo thả, gõ, rút thẻ);
- chữ rút gọn làm mất phần “tại sao”.

Đợt 6 làm lại luồng chơi quanh một hình ảnh xuyên suốt là **Bảng ghép ý tưởng**. Bảng luôn hiện, gồm 3 miếng mà học sinh thấy dưới dạng câu hỏi (Ai gặp khó? · Máy học từ gì? · Máy giúp gì?). Phần C thêm miếng 4 “Ai dùng?” và dòng “Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?”. Phiếu sao chép để nộp và trang giáo viên giữ tên chính thức kèm câu hỏi: Vấn đề (Ai gặp khó?) · Dữ liệu (Máy học từ gì?) · Kết quả (Máy giúp gì?) · Người sử dụng (Ai dùng?). Mỗi bước ghép một miếng; miếng vừa ghép sáng lên và trình đọc màn hình đọc “Đã ghép miếng …”. Chỉ còn **hai thao tác**: chạm để chọn và điền chỗ trống. Không còn kéo thả bắt buộc.

Kịch bản đầy đủ từng cảnh (tiêu đề, lời giao việc, lựa chọn, phản hồi, miếng được ghép, thời lượng, YCCĐ) nằm trong [`phong-y-tuong/STORYBOARD.md`](phong-y-tuong/STORYBOARD.md), đã được Khang duyệt kèm 5 chỉnh sửa.

| Phần | Cảnh | YCCĐ · minh chứng | Thời lượng |
| --- | --- | --- | --- |
| Màn chào | “Hôm nay em là *nhà thiết kế*. Một ý tưởng AI có 3 miếng ghép.” Bảng 3 miếng trống, đích đến “Em sẽ ghép 2 ý tưởng của riêng em.” | — | khoảng 1 phút |
| A · Cùng Sóc làm mẫu | Một ví dụ duy nhất: góc thu gom chai, lon. A1 “Ai gặp khó?” (3 câu, xáo thứ tự) → A2 “Máy xem gì?” (chạm 3 trong 5 thẻ, có lý do cho từng thẻ; câu “Những thứ cho máy xem gọi là dữ liệu.” giới thiệu từ “dữ liệu”) → A3 “Máy giúp gì?” (3 lựa chọn), rồi Sóc đọc lại cả ý tưởng thành câu. A4 “Thước này của ai?” là thử thách thêm, có nút “Bỏ qua”. | 4.D1.1 | Tiết 5, phút 5–12 |
| B · Em tự ghép 2 ý tưởng | Mỗi ý tưởng: B0 chọn chỗ trên tranh sân trường (đồ thất lạc, kệ sách, bạn Y Linh, vườn trường, hoặc “Em tự nghĩ”) → B1 “Bạn [__] gặp khó khi [__].” → B2 “Máy học từ [__].” → B3 “Máy giúp [__].” → B4 đọc lại và tự kiểm. Mỗi chỗ trống có 3–4 thẻ gợi ý là cụm từ đầy đủ, và cho tự gõ. Xong 2 ý → **Phiếu Q5** (2 bảng ghép). SCORM báo `completed` ở bước này. | 4.D1.1 · **Q5** | Tiết 5, phút 12–23 |
| C · Ai dùng, dùng thế nào? (làm thêm) | C1 chọn 1 trong 2 ý → C2 “[__] dùng lời máy gợi ý.” (miếng 4) → C3 “Bạn ấy [__]. Nếu máy sai, [__].” (dòng cách dùng) → C4 “Người dùng hỏi”: rút thẻ câu hỏi, chọn 1 miếng, viết **Bản đầu → Bản rõ hơn** → **Phiếu Q6**. | 4.D1.MR1 · **Q6** | Tiết 6, phút 5–30 |

Học sinh chỉ làm phần cốt lõi có thể dừng sau Phiếu Q5 và vẫn được tính hoàn thành. Trang **Hồ sơ nhà thiết kế AI** có:
- tiêu đề “Em là *Thám tử dữ liệu*” (sau Q6 đổi thành “Em là *Nhà thiết kế lắng nghe*”);
- 4 danh hiệu: Làm mẫu · Thám tử dữ liệu (thử thách) · Ghép ý tưởng · Biết lắng nghe. Đây là danh hiệu, không phải điểm;
- hai bảng ghép của Phiếu Q5, và phiếu Q6 nếu đã làm;
- các nút **Sao chép**, **Sửa**, **In**, **Sang Bài 4** và **Làm tiếp Phần C**. Khi trình duyệt chặn clipboard, trò chơi hiện ô chép tay dự phòng có chữ chọn sẵn, **rộng hết cột nội dung, cao ít nhất 8 dòng**. Nút “Sửa” mở bước “Đọc lại” của ý tưởng 1; em bấm “Sửa lại” để sửa;
- dòng “Nộp phiếu Q5/Q6 trên Moodle hoặc nộp giấy.”

Một số điểm thiết kế:
- Mạch dọc: lớp 3 đã học “thu thập ví dụ → cho AI học”, lớp 5 mới học đủ quy trình huấn luyện. Vì vậy trò chơi chỉ nối vấn đề với dữ liệu, kết quả và người dùng, không dạy quy trình huấn luyện.
- Phần B lặp lại đúng 3 câu hỏi của phần làm mẫu (Ai gặp khó? · Máy xem gì? · Máy giúp gì?), để em thấy mình đang làm lại cách Sóc làm.
- Phần B **chặn** khi:
  - chỗ trống còn thiếu (nút “Tiếp theo” chưa hiện);
  - hai ý trùng vấn đề (so sau khi bỏ dấu và dấu câu);
  - **chỉ ở ý tưởng 2** (bước “tự làm”): cả 4 chỗ trống đều là thẻ gợi ý nguyên văn. Lời chặn: “Em hãy sửa một chỗ bằng lời mình. Ví dụ, em thêm vài chữ.”, kèm 4 nút nhỏ “Sửa “Bạn…””, “Sửa “gặp khó khi…””, “Sửa “Máy học từ…””, “Sửa “Máy giúp…””. Mỗi nút nhảy thẳng tới chỗ trống đó và đặt con trỏ ở cuối chữ.
- **Ý tưởng 1 là bước “cùng làm”**: em được ghép toàn bằng thẻ gợi ý, không bị chặn (Đợt 7 sửa chỗ kẹt Khang gặp khi chơi thử). Ý tưởng 2 được báo trước: ở B0 Sóc nói “Ở ý tưởng 2, em tự nghĩ máy học từ gì nhé!”. Đợt 10: ở B2 của ý tưởng 2, ô “Máy học từ gì?” không có thẻ sẵn; Sóc nói “Lần này em tự nghĩ. Máy cần nhìn hay nghe gì?”. Bí thì bấm “💡 Cần gợi ý” để hiện thẻ, bản chép Q5 ghi lại em có xem gợi ý hay không. B1 và B3 vẫn có thẻ. Bỏ luật cũ “sửa một chỗ bằng lời mình” (Khang thấy cấn).
- Chỗ trống có chữ khác mọi thẻ gợi ý thì hiện dấu nhỏ “✎ lời em” ở góc.
- Phần B **chỉ hỏi lại, không chặn** (có hai nút “Sửa lại” / “Vẫn giữ”) khi:
  - hai vấn đề giống nhau nhiều;
  - chữ em gõ ở “Máy học từ …” không nhắc tới thứ máy nhìn hoặc nghe được;
  - ý tưởng có từ chỉ thông tin riêng như *khuôn mặt, điểm danh, họ tên, địa chỉ*. Câu hỏi này liên hệ 4.B2.1 và không chấm.
- Thẻ gợi ý “không giúp máy học” ở B2 (ví dụ “điểm kiểm tra của lớp”) không điền vào chỗ trống, mà lật ra lý do. Chọn vườn trường thì Sóc nói: “Việc này chỉ cần lịch tưới, không cần AI. Chọn chỗ khác nhé!”
- B4 là bước **tự kiểm, không chặn**: “Đọc lại: máy học từ thứ này có giúp được việc này không?”, với hai nút “Có, xong rồi” / “Sửa lại”.
- Khung câu tự bỏ chữ em gõ trùng với khung, ví dụ “bạn trực lớp” vẫn thành “Bạn trực lớp …”, không thành “Bạn bạn”. Bộ test ghép thử **mọi tổ hợp thẻ** (105 câu) và kiểm tra: có chủ ngữ, không “Bạn bạn”, không lặp từ hay cụm từ.
- Căn cứ quốc tế dùng để giải thích: UNESCO *AI Competency Framework for Students* (2024), mạch *AI system design*, mức *Understand* (problem scoping: xác định vấn đề, dữ liệu cần, khi nào không nên dùng AI). AI4K12/CSTA lớp 3–5: quan hệ giữa dữ liệu huấn luyện và kết quả. Thẻ “Thước này của ai?” minh họa ý “dữ liệu phải khớp với kết quả mong muốn”.
- Bước sửa sau góp ý ở Phần C nhằm đáp ứng tiêu chí phản tư (Schön), hiện ở mức “Cần thử” trong bảng tự đối chiếu BT4.2.

### Quy tắc viết cho lớp 4

Học sinh lớp 4 đọc chậm, nên chữ phải **dễ hiểu và vẫn đủ ý**. Đợt 8 viết lại toàn bộ chữ học sinh thấy hoặc nghe theo các quy tắc dưới đây (Khang duyệt). Mỗi cảnh vẫn dạy đúng ý YCCĐ (4.D1.1: ai gặp khó → máy học từ gì → máy giúp gì; 4.D1.MR1: ai dùng lời máy gợi ý, máy sai thì ai xem lại). Căn cứ: QĐ 2422 yêu cầu “câu lệnh ngắn, rõ ràng” cho tiểu học; Mayer (nguyên tắc mạch lạc: bỏ chữ thừa; nguyên tắc báo hiệu: làm nổi ý chính).

1. **Dùng từ trẻ lớp 4 nói hằng ngày.** Từ cần tránh và từ thay:

   | Tránh | Dùng |
   | --- | --- |
   | vấn đề | ai gặp khó / khó khăn |
   | giải pháp | cách làm |
   | kết quả | lời máy gợi ý |
   | kí hiệu | hình dán riêng |
   | thu hẹp | chỉ nhờ máy… |
   | nhan đề | tên sách |
   | người sử dụng | người dùng |
   | tiếng phổ thông | tiếng Việt |
   | hỗ trợ | giúp |

   Tên chính thức (Vấn đề, Dữ liệu, Kết quả, Người sử dụng) chỉ còn trên phiếu sao chép để nộp và trang giáo viên của bản in.
2. **“Dữ liệu”** được giới thiệu một lần ở A2: “Những thứ cho máy xem gọi là dữ liệu.” Trước câu đó không dùng từ này (kể cả chân trang).
3. **“Thông tin riêng”** luôn đi kèm câu giải thích: “Tên, mặt, điểm số của bạn là thông tin riêng.”
4. **Câu đủ chủ ngữ, vị ngữ** như lời cô nói, không viết kiểu tin nhắn có dấu hai chấm (“Góc rác: …”, “Đổi dữ liệu: …”). Giữ câu Khang viết “Đọc lại: máy học như vậy thì giúp được không?”.
5. Mỗi câu **≤ 12 tiếng**. Đợt 10: màn chào đổi thành “Ở Bài 2, em đã dạy Mít bằng ảnh. Ý tưởng của em có 3 miếng ghép.” để còn ≤ 50 tiếng. Mỗi cảnh: **1 câu hỏi lớn, 1 việc cần làm**, tối đa **50 tiếng lúc mở cảnh** (Đợt 8 nâng từ 45), kèm một dòng nhỏ **“Vì sao?”**. Nếu vượt thì bớt chữ ở “Xem thêm” hoặc lời Sóc, không cắt câu giao việc.
6. **Lời giao việc** ≤ 2 câu (≈ 20 tiếng), bắt đầu bằng động từ (“Chọn…”, “Chạm…”) hoặc là một câu hỏi (“Câu nào nói rõ ai gặp khó, khó ở đâu?”, “Học xong, máy giúp được việc gì?”).
7. **Phản hồi** = nhận định (“Đúng rồi!” / “Chưa phải đâu.”) + một lý do ngắn. Lý do của phương án sai ở A1 nói theo đúng tiêu chí “ai gặp khó, khó ở đâu”.
8. **Lời Sóc** ≤ 1 câu. Ngoại lệ đã duyệt: lời về vườn trường (2 câu).
9. **Thuật ngữ:** học sinh thấy hoặc nghe **“miếng ghép”**, không dùng “ô”. Nhãn miếng là câu hỏi: Ai gặp khó? · Máy học từ gì? · Máy giúp gì? · Ai dùng? (nhãn ngắn ở 390px: Ai khó? · Học gì? · Giúp gì? · Ai dùng?). Trình đọc màn hình đọc “Đã ghép miếng Ai gặp khó.”.
10. **Thẻ gợi ý** là cụm từ đầy đủ, không có “…”, chỉ hiện cho chỗ trống đang điền. Giải thích thêm nằm trong **“Xem thêm”**. Chú thích nhỏ ≤ 6 tiếng; nhãn nút ≤ 4 tiếng. Chân trang: “Trò chơi tập làm · Không chấm điểm”.

Bộ test quét chữ hiển thị, nhãn `aria-label`/`title`/`placeholder`, toàn bộ chữ học sinh trong `data.js` và các trang phát cho học sinh của bản in: không còn “ô”, không còn các từ cần tránh, “dữ liệu” không xuất hiện trước A2, không có câu kiểu tin nhắn.

Toàn bộ chữ học sinh đọc nằm trong `phong-y-tuong/data.js` (`board`, `soc`, `scenes`, `ui`, `more`, `partA`, `partB`, `partC`). Bảng chữ để Khang duyệt: [`phong-y-tuong/RUT_GON_CHU.md`](phong-y-tuong/RUT_GON_CHU.md), có mục riêng cho Đợt 6, Đợt 7 và **Đợt 8 · Viết lại cho dễ hiểu** (bảng chữ cũ → chữ mới cho mọi câu đổi).

**Số tiếng hiển thị mỗi cảnh** (lúc mở cảnh, 1366×900). Bộ test đo lại mỗi lần chạy và báo lỗi nếu cảnh nào > 50 (Đợt 8 nâng từ 45). Cột “Đợt 5” là cảnh tương ứng của luồng 4 màn cũ, đo bằng cùng hàm đếm:

| Cảnh | Đợt 5 (cảnh tương ứng) | Đợt 8 |
| --- | ---: | ---: |
| Màn chào | 39 | 50 |
| A1 · Ai gặp khó? | 45 | 50 |
| A2 · Máy xem gì? | 41 | 50 |
| A3 · Máy giúp gì? | — | 43 |
| A4 · Thử thách thêm | 44 | 49 |
| B0 · Chọn chỗ | 43 | 40 |
| B0 · Ý tưởng 2 | — | 45 |
| B1 · Ý tưởng 2 | — | 41 |
| B1 · Đồ thất lạc | — | 43 |
| B2 · Đồ thất lạc | — | 43 |
| B3 · Đồ thất lạc | — | 46 |
| B1 · Kệ sách | — | 42 |
| B2 · Kệ sách | — | 39 |
| B3 · Kệ sách | — | 41 |
| B1 · Bạn Y Linh | — | 46 |
| B2 · Bạn Y Linh | — | 43 |
| B3 · Bạn Y Linh | — | 42 |
| B1 · Em tự nghĩ | — | 42 |
| B2 · Em tự nghĩ | — | 42 |
| B3 · Em tự nghĩ | — | 43 |
| B4 · Đọc lại | — | 26 |
| Hồ sơ (Q5) | 40 | 42 |
| C1 · Ý nào? | — | 45 |
| C2 · Ai dùng? | — | 35 |
| C3 · Dùng thế nào? | — | 47 |
| C4 · Người dùng hỏi | 43 | 42 |
| Hồ sơ (Q5 + Q6) | 45 | 47 |

Cách đếm: chữ trong cảnh đang hiện và bong bóng lời Sóc. Không đếm:
- **bảng ghép** (giống thanh tiến độ). Mỗi miếng mẫu của Sóc ≤ 9 tiếng;
- chữ học sinh nhập và chữ mờ gợi ý trong chỗ trống;
- phần phiếu ở trang Hồ sơ;
- nội dung “Xem thêm” đang thu gọn;
- chữ chỉ dành cho trình đọc màn hình, chữ trong hình;
- thanh trên và chân trang.

B1–B3 được đo với thẻ gợi ý của cả 4 chỗ. Sau khi trả lời, số tiếng tăng vì phản hồi hiện ra.

Câu em ghép từ thẻ gợi ý là câu của em. Câu “Ai gặp khó?” dài nhất là 14 tiếng; các câu khác ≤ 12 tiếng.

**Nghe đọc 🔊:** cạnh mỗi lời giao việc và câu hoàn chỉnh có nút nhỏ đọc to bằng `speechSynthesis` giọng `vi-VN`. Nút chỉ hiện khi máy có giọng tiếng Việt; không có thì ẩn hẳn. Máy QA của nhóm không có giọng tiếng Việt, nên chưa thử đọc thật.

### Giao diện

Kiểu “quiz tạp chí”, mỗi việc một cảnh. Hướng giao diện được Khang chọn là **“Sân trường nắng”**, phối thêm gạch chân vẽ tay dưới chữ nhấn và thẻ ý tưởng hơi nghiêng ở trang Hồ sơ. Đợt 6 giữ nguyên màu, font và Sóc.

- **Bảng ghép ý tưởng** nằm dưới thanh trên, trừ trang Hồ sơ:
  - Miếng trống có viền đứt và chữ “Chưa ghép”. Miếng đã ghép có viền liền và dấu ✓.
  - **Phần B: bảng trống khi bắt đầu mỗi ý tưởng** (B0, B1). Mỗi bước chỉ hiện miếng đến bước đang làm (B1: miếng 1; B2: miếng 1–2; B3, B4: đủ). Bảng hiện đủ 3 miếng khi em quay lại bằng “Sửa lại” hoặc nút “Sửa: …”.
  - Miếng vừa ghép nhấp sáng (viền đậm và nhún nhẹ).
  - Tiêu đề bảng: “Ý tưởng mẫu của Sóc” → “Ý tưởng 1 của em” / “Ý tưởng 2 của em” → “Ý tưởng n · mở rộng”.
  - Ở màn chào, bảng 3 miếng trống nằm dưới lời giới thiệu.
  - **Ở 390px**, bảng là một dải luôn hiện nhãn ngắn của 3 miếng (4 ở Phần C) và dấu ✓ cho miếng đã xong. Bấm vào dải mới mở ra đọc đủ chữ.
  - **Ở khung Moodle 1000×540**, bảng gọn: không có tiêu đề, mỗi miếng một dòng (rê chuột thấy đủ chữ).
- **Khung câu có chỗ trống:** chỗ trống là ô nhập ngay trong câu. Thẻ gợi ý nằm bên dưới và chỉ hiện cho chỗ trống đang điền. Chạm thẻ thì chữ điền vào chỗ trống rồi chuyển sang chỗ trống kế tiếp. Nhấn Enter ở chỗ trống cuối thì bấm “Tiếp theo”. Dấu chấm cuối câu luôn đi liền với chỗ trống.
- **Nút “Tiếp theo →” chỉ hiện khi đã làm xong việc của cảnh.** Nút “←” (Quay lại) luôn có, trừ màn chào.
- **Mỗi phần một màu nền phẳng** và một màu nhấn đạt WCAG AA:
  - Chào: kem `#fff4e0` · xanh lá `#176147`
  - Phần A: bạc hà `#bfe8d4` · xanh lá `#176147`
  - Phần B: xanh trời `#c9defc` · xanh biển `#1d4fa0`
  - Phần C: oải hương `#dccff8` · tím `#5b34a0`
  - Hồ sơ: kem `#fff4e0` · tím `#5b34a0`

  Bộ test đo tương phản của lời giao việc và dòng “Vì sao?” trên nền.
- **Thanh trên:** nhãn tiến độ (“Phần B · Ý tưởng 1/2 · Bước 2/3”), 3 dấu chân **A · B · C** (bấm để mở phần đã mở khoá), nút “Âm thanh: Tắt/Bật” (mặc định Tắt). Đây chỉ là tiến độ, không phải điểm.
- **Thẻ lật** (A1, A2, A3): mặt sau giữ câu gốc và lý do bên dưới. Sau khi em chọn đúng, các thẻ sai đã lật đổi sang giọng trung tính “Vì sao chưa phải: …”. Thẻ câu hỏi ở C4 lật ra như rút bài.
- **C4:** “Bản đầu” chữ màu dịu, không gạch. Ô “Bản rõ hơn” cao ít nhất 4 dòng và tự giãn theo chữ, nên với ≤ 200 ký tự không có thanh cuộn bên trong. Trang giữ sẵn chỗ cho thanh cuộn (`scrollbar-gutter: stable`).
- **Chuyển cảnh:** một dải màu quét ngang trong 0,5 giây (chỉ CSS transform). Nội dung đổi ngay dưới dải màu.
- **Sóc dẫn chuyện:** nháy mắt và nhún nhẹ bằng CSS.
  - Màn hình rộng: Sóc đứng sát bên phải cột nội dung.
  - Màn hình hẹp: Sóc đứng cuối cảnh.
  - Khung thấp 1000×540: Sóc ở góc dưới bên phải và chỉ hiện khi đang nói, để không che bảng ghép.
- **Giảm chuyển động** (`prefers-reduced-motion`): không lật thẻ 3D, không quét, Sóc đứng yên, miếng vừa ghép chỉ đổi viền (không nhún). Chuyển cảnh chỉ mờ dần 0,15 giây.
- **Âm thanh:** tiếng “tách” tạo bằng WebAudio, mặc định Tắt.
- **Bố cục:**
  - Một cột rộng tối đa 720px. B0 (tranh sân trường), C4 và Hồ sơ dùng cột rộng.
  - Ở 1000×540 trang có thể cuộn. Test kiểm tra không tràn ngang ở mọi phần, ô “Bản rõ hơn” đủ cao và nút “Lưu” nhìn thấy sau khi cuộn.
  - Ở 390 và 320px không tràn ngang.
  - Tiêu đề lớn dùng dấu cách không ngắt dòng trong từ ghép (“nhà thiết kế”, “gặp khó”, “ý tưởng”…).
- **Bản in trang Hồ sơ:** nền trắng, viền mảnh, không bóng, không nghiêng.

### Font và giấy phép

- **Nunito** (Regular, ExtraBold) được chép từ `bai-2/fonts/` sang `phong-y-tuong/fonts/`, để gói SCORM tự đủ. Kèm `fonts/OFL.txt`: SIL Open Font License 1.1, © The Nunito Project Authors. OFL cho phép dùng và phân phối kèm học liệu, miễn giữ nguyên tệp giấy phép và không bán riêng font.
- **Chữ nhấn** (serif nghiêng) dùng font có sẵn trên máy: `Cambria, "Times New Roman", "Noto Serif", "DejaVu Serif", serif`. Trò chơi **không dùng Georgia**. Khi chụp thử, Georgia trên Windows thiếu các chữ Việt có hai dấu (ấ ầ ắ ằ ế ề ố ồ…) và Chrome ghép dấu rời, làm “Nhà thiết kế lắng nghe” hiện thành “thiế´t kê´”. Times New Roman và Cambria hiện đúng toàn bộ.
  - Bộ test hỏi trình duyệt (qua CDP) font thật dùng cho tiêu đề này và báo lỗi nếu là Georgia.
  - Ảnh chụp kiểm tra dấu: `.preview/bai3-redesign/final-dau-tieng-viet.png` và `font-check.png`.


### Tệp

| Tệp | Vai trò |
| --- | --- |
| `phong-y-tuong/STORYBOARD.md` | Kịch bản từng cảnh của luồng Đợt 6–7 (đã duyệt). |
| `index.html` (trong `bai-3/`) | Đường vào `bai-3/`: mở trò chơi, link phụ “Hoạt động thay thế”. |
| `phong-y-tuong/data.js` | **Toàn bộ nội dung**: bảng ghép, lời Sóc, lời giao việc và “Vì sao?”, Phần A (câu, thẻ, lý do, thử thách), Phần B (chỗ, tình huống, thẻ gợi ý, từ khóa gợi ý), Phần C (thẻ câu hỏi, phiếu mẫu). Muốn sửa chữ thì sửa ở đây. |
| `phong-y-tuong/index.html`, `game.js`, `game.css` | Khung (kèm bộ hình SVG tự vẽ và Sóc), logic và giao diện. Thư mục tự đủ, không dùng `../` hay CDN. |
| `phong-y-tuong/fonts/` | Nunito và giấy phép OFL. |
| `phong-y-tuong/in-the-giay.html` | Bản giấy dựng từ `data.js`. |
| `phong-y-tuong/imsmanifest.xml`, `squirrel.svg` | Manifest SCORM 1.2, hình Sóc chép từ `assets/` (giống cách làm của `quay-mon-ngon/`). |
| `../tools/dong_goi_scorm_bai3.py` | Tạo `Moodle/Phong_y_tuong_SCORM12.zip`. |
| `phong-y-tuong/RUT_GON_CHU.md` | Bảng chữ để duyệt: Đợt 4 (chữ cũ → chữ mới) và Đợt 6 (chữ của luồng mới, phần đã bỏ). Không nằm trong gói SCORM. |
| `../tests/bai3-game-qa.mjs` | Kiểm thử trình duyệt của trò chơi. |

### Lưu trữ và tương thích Bài 4

- Trạng thái trò chơi lưu ở `localStorage` khóa `ai4.bai3game.v1`, nay là phiên bản `v: 2`. Mỗi ý tưởng lưu chỗ đã chọn, chữ ở từng chỗ trống và câu đã ghép. Khi đọc, mọi trường đều được kiểm tra kiểu và cắt độ dài.
- **Bản lưu cũ (`v: 1`, luồng 4 màn) vẫn mở được:** ý tưởng Q5, phiếu Q6 và bước sửa được giữ, Phần A coi như đã xong. Áp dụng cho cả localStorage lẫn `cmi.suspend_data`.
- Nếu storage bị chặn, trò chơi chạy bằng bộ nhớ tạm kèm lời nhắc sao chép phiếu. Nếu dữ liệu hỏng, trò chơi bắt đầu lại kèm lời báo nhẹ.
- Xong Q5, trò chơi ghi `ai4.idea.v1` theo đúng schema của `lesson3.js`: `{version:1, problem, data, support, source:'Q5', ideas, expanded:null}`. Ba trường là câu đã ghép (“Bạn … gặp khó khi …”, “AI học từ …”, “AI giúp …”). Xong Q6, các trường lấy từ phiếu Q6, kèm `source:'Q6'` và `expanded`. Bài 4 (`lesson4.js`) đọc và hiện ý tưởng này như bản ghi của hoạt động cũ.
- “Chơi lại” (bấm hai lần) chỉ xóa `ai4.bai3game.v1`.
- Chữ học sinh nhập luôn được hiển thị dạng văn bản (`textContent`). Mã không dùng `innerHTML`.

### Bản giấy cho lớp ít máy

Mở `phong-y-tuong/in-the-giay.html` rồi bấm **In bộ thẻ và phiếu** (khổ A4). Bản in đi theo đúng cấu trúc mới:
1. Hướng dẫn cho giáo viên (A → B → C, thời lượng).
2. **Bảng ghép ý tưởng in được:** 3 miếng + miếng 4 + dòng cách dùng, có khung câu.
3. Phần A, thẻ cắt rời: tình huống, 3 câu A1, 5 thẻ A2, 3 thẻ A3, thẻ thử thách cùng 3 cách.
4. Phần B, thẻ cắt rời: 5 thẻ chỗ (thẻ vườn trường kèm lời Sóc) và thẻ gợi ý theo từng chỗ trống.
5. Phiếu Q5: 2 bảng ghép trống có khung câu.
6. Phiếu Q6: bảng 4 miếng + dòng cách dùng, ô “Bản đầu / Bản rõ hơn”, và thẻ “Người dùng hỏi”.

Phần cuối là trang **“Dành cho giáo viên – không phát cho học sinh”**: đáp án kèm lý do, bảng mẫu của Sóc, thẻ dữ liệu không giúp máy học, câu tự kiểm, và các ý “Xem thêm”. Trang này luôn bắt đầu ở trang giấy mới. Bỏ chọn “In kèm trang đáp án” nếu chỉ muốn in bộ phát cho học sinh. Các trang phát cho học sinh dùng chữ “miếng”, không dùng “ô”.

### Nhập SCORM vào Moodle

1. Từ thư mục gốc repository, chạy `python tools/dong_goi_scorm_bai3.py`. Script tạo `Moodle/Phong_y_tuong_SCORM12.zip` (phẳng, `imsmanifest.xml` ở gốc). Script dừng nếu thiếu tệp, còn `../`, có CDN hoặc có `score.raw`.
2. Trong Moodle: *Thêm hoạt động* → *Gói SCORM* → tải tệp zip lên.
3. Cài đặt gợi ý:
   - Theo dõi hoàn thành: *Yêu cầu trạng thái: hoàn thành* (completed).
   - Không dùng điểm vì gói không gửi `cmi.core.score.*`.
   - Hiển thị: cửa sổ hiện tại hoặc cửa sổ mới đều được.
4. Gói ghi các giá trị sau:
   - `cmi.core.lesson_status` = `incomplete` cho đến khi em xác nhận xong ý tưởng 2 ở Phần B (Phiếu Q5), sau đó là `completed`.
   - `cmi.core.lesson_location` = cảnh đang làm (`man-0` là màn chào, `man-a`, `man-b`, `man-c`, `man-ho-so`).
   - `cmi.suspend_data` lưu tiến độ và chữ của học sinh để học tiếp ở lần sau. Giới hạn là 4000 ký tự. Nếu vượt, trò chơi cắt dần độ dài từng ô chữ trong bản gửi LMS (200 → 160 → … ký tự) cho đến khi vừa, nhưng **không xoá ý tưởng và giữ nguyên trạng thái hoàn thành Q5/Q6**. Bản lưu trên máy vẫn đầy đủ.
   - `cmi.objectives.0` = `Q5-cot-loi` và `cmi.objectives.1` = `Q6-mo-rong`. Giáo viên xem phần mở rộng Q6 ở báo cáo *track details* của Moodle.
   - Gói chỉ ghi khi `lesson_mode` là `normal`.
5. Trong LMS, nút “Sang Bài 4” mở `bai4_cai_tien.html` trên GitHub Pages ở tab mới, để phiên SCORM không bị đóng. Link “Mục lục” được ẩn.
6. Ngoài LMS, gói chạy như trang web bình thường.

**Chưa xác minh:**
- Chưa thử trên Moodle thật. Mới thử với API SCORM giả, đặt cả trong cùng trang lẫn ở khung cha.
- Chưa thử trên điện thoại thật và Safari.
- Học sinh nộp phiếu Q5/Q6 bằng cách dán vào mục nộp bài do giáo viên tạo. Trò chơi không tự gửi bài.
- Trong gói `Bai_3_Hoc_lieu.zip`, link “Mục lục” và “Sang Bài 4” của trò chơi vẫn là `../../…`, nên không mở được khi chạy gói rời (tool chung chỉ đổi link có một cấp `../`).


### Kiểm thử

Chạy máy chủ 8340 và Chrome QA cổng 9340 (xem `CLAUDE.md`), rồi chạy `node tests/bai3-game-qa.mjs` (thêm biến `QA_VERBOSE=1` để in từng bước). Bộ test chạy ở 1366×900 và 390×844, cộng một lượt 1000×540 và một lượt 320px, và kiểm tra:
- **Quy tắc viết:** mỗi cảnh ≤ 50 tiếng (in bảng); không còn từ cần tránh trên màn hình, trong `data.js` và bản in cho học sinh; “dữ liệu” chỉ xuất hiện từ A2; “thông tin riêng” có câu giải thích; không có câu kiểu tin nhắn; chân trang “Trò chơi tập làm · Không chấm điểm”; câu ≤ 12 tiếng; lời Sóc 1 câu (trừ lời vườn trường đã duyệt); mọi cảnh A1–C4 có dòng “Vì sao?”; lời giao việc ≤ 2 câu, bắt đầu bằng động từ; nhãn nút ≤ 4 tiếng; chú thích nhỏ ≤ 6 tiếng; miếng mẫu ≤ 9 tiếng; “Xem thêm” thu gọn; nút 🔊 chỉ hiện khi có giọng tiếng Việt.
- **Thuật ngữ “miếng ghép”:** không có chữ “ô” trong chữ hiển thị, nhãn trợ năng, `data.js` và bản in cho học sinh.
- **Màn chào:** đích đến, bảng 3 miếng trống, đúng một nút. Âm thanh mặc định Tắt.
- **Phần A:**
  - A1 ba câu xáo thứ tự; phản hồi theo từng loại; dùng được phím Enter/Space; thẻ sai đổi sang “Vì sao chưa phải” sau khi chọn đúng.
  - A2 thẻ ✘ không được tính; Tab tới thẻ, Enter chọn.
  - A3 hiện câu hoàn chỉnh. A4 có “Bỏ qua”; hai cách sửa đều được nhận và lưu lại.
- **Bảng ghép:** miếng sáng lên (`.lit`) và được đọc “Đã ghép miếng …”. “Tiếp theo” chỉ hiện khi xong việc. Ở 390px, dải nhãn ngắn có ✓, bấm vào mới mở đủ chữ (4 nhãn ở Phần C).
- **Phần B:**
  - B0: vườn trường bị từ chối bằng lời Sóc; chỗ của Ý tưởng 1 bị khoá ở Ý tưởng 2; Sóc báo trước “Ở ý tưởng 2, em tự nghĩ máy học từ gì nhé!”; ở B2 ý tưởng 2 thẻ dữ liệu chỉ hiện sau khi bấm “Cần gợi ý”.
  - Bảng trống khi bắt đầu ý tưởng 1 và 2 (B0, B1, cả ở 1000×540); B1 chỉ hiện miếng 1; quay lại B0 thì bảng trống; “Sửa lại” và “Sửa” ở Hồ sơ hiện đủ miếng.
  - Thẻ gợi ý: 3 thẻ cụm từ đầy đủ, chỉ hiện cho chỗ trống đang điền; thẻ ✘ ở B2 không điền.
  - Ý tưởng 1 chỉ dùng thẻ: không chặn. Ý tưởng 2 chỉ dùng thẻ: chặn kèm câu ví dụ và 4 nút “Sửa: …” (cao ≥ 44px); nút nhảy đúng chỗ trống, con trỏ ở cuối chữ. Lời giao việc B1–B3 của ý tưởng 2. Dấu “✎ lời em” hiện khi chữ khác thẻ, không hiện khi là thẻ. Trùng vấn đề thì chặn.
  - Hỏi lại (không chặn): dữ liệu không liên quan, có nút “Sửa lại / Vẫn giữ”; thông tin riêng.
  - B4 tự kiểm: “Sửa lại” giữ chữ đã điền.
  - Enter ở chỗ trống cuối bấm “Tiếp theo”.
- **Mọi tổ hợp thẻ gợi ý** ghép thành câu tự nhiên: có chủ ngữ, không “Bạn bạn”, không lặp từ hay cụm từ. Mỗi chỗ trống có 3–4 thẻ, không có “…”. Gõ lại chữ của khung câu cũng không bị lặp.
- **Phần C:** bảng thêm miếng 4 và dòng cách dùng; thẻ gợi ý theo chỗ của ý tưởng; thẻ câu hỏi; 5 lựa chọn sửa ghi bằng câu hỏi của miếng (Ai gặp khó? … Cách dùng); chặn bản rõ hơn giống bản đầu; ô ≥ 4 dòng, 200 ký tự không cuộn bên trong.
- **Hồ sơ:** 2 bảng Q5, phiếu Q6 giữ tên chính thức của 4 miếng; danh hiệu không phải điểm; sao chép, ô chép tay khi clipboard bị chặn (rộng bằng cột nội dung, ≥ 8 dòng), in; chữ `<b>` hiện như văn bản; chữ nhấn không render bằng Georgia.
- **Lưu trữ và LMS:**
  - Storage bị chặn, hỏng hoặc không nhất quán; **bản lưu cũ v1 mở được và giữ phiếu Q5/Q6**.
  - SCORM giả: `completed` chỉ sau khi xác nhận ý tưởng 2, không có điểm, Q6 ghi ở objective riêng, `lesson_location`.
  - `suspend_data`: câu trả lời dài vẫn vừa; câu nhiều dấu `"` thì được cắt từng ô nhưng giữ ý tưởng và trạng thái.
- **Chuyển động:** giảm chuyển động (không lật 3D, Sóc đứng yên, chuyển cảnh mờ dần, miếng mới chỉ đổi viền); chế độ thường (dải màu quét).
- **Đường vào:** thẻ Bài 3 trong mục lục (nút chính mở trò chơi, nút phụ mở hoạt động thay thế, mô tả mới); `bai-3/index.html` là UTF-8 hợp lệ, đúng tiêu đề, mở trò chơi và giữ query/hash. `tests/lesson-paths-qa.mjs` đổi dòng `bai-3/` cho khớp (đích mới là trò chơi).
- **Nội dung:** Bài 4 đọc được `ai4.idea.v1`; không thẻ nào trùng phương án Q7c của Bài 4.
- **Bản in:** đủ thẻ, bảng ghép in được, trang đáp án riêng.
- **Bố cục:** không tràn ngang ở 1366/1000×540/390/320; nút “Lưu” nhìn thấy sau khi cuộn ở 1000×540.

**Kiểm tra của luồng cũ đã bỏ** (vì phần đó không còn), mỗi mục đã có kiểm tra tương đương ở trên:
- 5 điểm chạm và yêu cầu 3/5 nơi → B0 chọn chỗ trên tranh;
- Màn 1 xáo trộn cho 5 tình huống → A1 xáo trộn;
- deck 4 bộ thẻ, khay 1/2, kéo thả, phím 1/2 → A2 chạm chọn thẻ và thẻ ✘ ở B2;
- hiệu ứng bay vào khay, `title`/`aria-label` của thẻ trong khay, phản hồi dưới deck → bảng ghép sáng lên và được đọc “Đã ghép miếng …”;
- ô `#i0-problem` và thẻ câu mở đầu của Màn 3 → khung câu, chỗ trống và thẻ gợi ý ở B1–B3;
- form 5 ô của Màn 4 bước 2 (ô bắt buộc “Người sử dụng”) → C2–C3, “Tiếp theo” chỉ hiện khi đủ chỗ trống.

## Nội dung minh họa chờ Khang duyệt

Mọi phần trong `phong-y-tuong/data.js` đều có `review: 'chờ Khang duyệt'`. Chữ của luồng mới được liệt kê trong [`phong-y-tuong/RUT_GON_CHU.md`](phong-y-tuong/RUT_GON_CHU.md), mục Đợt 6. Cần duyệt:
1. **Phần A**:
   - Câu A1 và lý do. Đáp án đúng không phải câu dài nhất.
   - 5 thẻ A2. Bộ thẻ vẫn tránh 3 phương án Q7c của Bài 4; bộ test đọc nhãn Q7c từ trang Bài 4 để kiểm.
   - 3 lựa chọn A3.
   - Thẻ “Thước này của ai?” (cách đúng: “Cho máy xem ảnh có hình dán riêng của chủ.” hoặc “Chỉ nhờ máy đoán đó là đồ gì.”).
2. **Phần B**: 4 tình huống và các thẻ gợi ý theo chỗ (xem bảng trong STORYBOARD.md).
   - Tình huống bạn **Y Linh** viết theo hướng tích cực. Cần duyệt tên bạn và việc chọn tiếng Ê-đê làm ví dụ.
   - Câu “Ai gặp khó?” ghép từ thẻ dài nhất 14 tiếng. Nếu muốn ≤ 12 tiếng, cần rút ngắn thẻ.
3. **Danh sách từ khóa**: từ chỉ dữ liệu và từ chỉ thông tin riêng. Đây là gợi ý theo từ khóa, có thể bỏ sót hoặc hỏi thừa.
4. **Phần C**: thẻ “Người dùng”, thẻ “Nếu máy sai, …”, 5 thẻ “Người dùng hỏi” và 2 phiếu mẫu.
5. Thời lượng mỗi phần là ước lượng, chưa đo với học sinh.

## Hoạt động thêm (Đợt 9): video tương tác, tự luyện, kiểm tra

Ba gói SCORM 1.2 mới, dùng chung bộ khung câu hỏi `bai-3/chung/tn.js` và `tn.css` (3 dạng câu: chọn một, chọn nhiều, xếp vào miếng ghép). Đóng gói bằng `python tools/dong_goi_scorm_bai3_them.py`, kết quả nằm trong `Moodle/`.

| Gói | Thư mục | Khi dùng | Ghi nhận trên Moodle |
| --- | --- | --- | --- |
| `Bai3_01_Video_mo_dau_SCORM12.zip` | `video-mo-dau/` | Khởi động Tiết 5. Video 78 giây "Sóc tìm việc cho máy" (góc thu gom chai, lon; vườn trường không cần AI), dừng 4 lần để hỏi. Không tua qua câu chưa trả lời. | Hoàn thành khi xem hết và trả lời đủ 4 câu. Không gửi điểm. |
| `Bai3_04_Tu_luyen_SCORM12.zip` | `tu-luyen/` | Củng cố sau Q5. 6 câu "Đủ 3 miếng chưa?", phản hồi ngay; sai lần 1 có gợi ý, sai lần 2 hiện đáp án. | Điểm luyện tập = % câu đúng ngay lần đầu (nên đặt trọng số 0%). |
| `Bai3_06_Kiem_tra_SCORM12.zip` | `kiem-tra/` | Cuối Tiết 6. 8 câu, tình huống mới: 5 câu 4.D1.1, 3 câu 4.D1.MR1. Nộp bài mới xem đúng sai và lời giải thích; được làm lại, mỗi lần làm lại đổi sang đề thứ hai (cùng kỹ năng, khác tình huống). | Điểm 0–100 (giữ điểm cao nhất) và điểm từng YCCĐ ở `cmi.objectives` (4.D1.1, 4.D1.MR1). Mức: Cần luyện thêm / Đạt (≥ 4/5 câu cốt lõi) / Thể hiện tốt (5/5 cốt lõi và ≥ 2/3 mở rộng). |

**Bản in (Đợt 10):** `bai-3/in-giay-luyen-kiem-tra.html` in Tự luyện (thay mục 04), Kiểm tra Đề 1 và Đề 2 (thay mục 06) và trang đáp án cho giáo viên, lấy câu hỏi trực tiếp từ `tu-luyen/cau-hoi.js` và `kiem-tra/cau-hoi.js` nên luôn khớp với Moodle. Thứ tự lựa chọn trên giấy được trộn cố định. Phút dạy học của Tiết 5, Tiết 6 theo Phụ lục tiến trình 03 trong "Kịch bản 8 tiết và phiếu" của nhóm.

Video dựng từ hình vẽ SVG của nhóm (không dùng ảnh người thật). Giọng đọc là giọng tổng hợp tiếng Việt Piper `vi_VN-vais1000-medium` (rhasspy/piper-voices), đọc đúng lời in trên hình; lời cũng có trong mục "Lời trong video". Có bản MP4 và WebM. Đã thử trên Chromium (máy tính 1280px và điện thoại 390px, SCORM API giả lập); **chưa thử trên điện thoại thật; giọng đọc cần người phụ trách nghe duyệt**. Câu hỏi là dữ liệu minh họa, chờ người phụ trách Bài 3 duyệt.
