# Storyboard · Đợt 6–8 · "Bảng ghép ý tưởng"

Trò chơi: **Sóc và Phòng thiết kế ý tưởng AI** (Bài 3, lớp 4, Nhóm 7).
Trạng thái: anh Khang đã duyệt storyboard kèm 5 chỉnh sửa (thuật ngữ "miếng ghép", lời giao việc A1, soát thẻ gợi ý, bước tự kiểm cuối B3, dải bảng ở 390px).
Đợt 7 sửa chỗ kẹt ở B3 (ý tưởng 1 "cùng làm", ý tưởng 2 "tự làm"), bảng trống khi bắt đầu mỗi ý tưởng, ô chép tay ở Hồ sơ, và đường vào Bài 3 (`bai-3/` mở trò chơi).
Mọi chữ trong trò chơi là **dữ liệu minh họa**, nằm trong `data.js` và chờ người phụ trách Bài 3 duyệt.

Đợt 8 viết lại mọi chữ học sinh thấy hoặc nghe cho dễ hiểu (không đổi luồng chơi): bảng chữ cũ → chữ mới đầy đủ nằm trong `RUT_GON_CHU.md`, mục “Đợt 8 · Viết lại cho dễ hiểu”. Chữ chính thức luôn là `data.js`.

## Vì sao làm lại
Anh Khang chơi thử và thấy ba vấn đề:
- Em không thấy mình đang làm ra cái gì.
- Có quá nhiều tình huống, bộ thẻ và kiểu thao tác.
- Chữ rút gọn đến mức mất phần "tại sao".

Luồng mới dùng một hình ảnh xuyên suốt là **Bảng ghép ý tưởng**. Chỉ còn hai thao tác: **chạm để chọn** và **điền chỗ trống**. Không còn kéo thả.

## Quy ước chung

### Thuật ngữ
Mọi chữ học sinh thấy hoặc nghe dùng **"miếng ghép"** (hoặc gọn là "miếng"), **không dùng "ô"**. Quy ước này áp dụng cho bảng, thông báo trình đọc màn hình, lời Sóc, phản hồi, nút và bản in phát cho học sinh.
- Ví dụ thông báo trình đọc màn hình: "Đã ghép miếng Ai gặp khó."
- Chữ "ô" chỉ dùng trong code và tài liệu giáo viên.

### Bảng ghép (luôn hiện, trừ trang Hồ sơ)
- **3 miếng** (nhãn học sinh thấy là câu hỏi): **Ai gặp khó? · Máy học từ gì? · Máy giúp gì?** Nhãn ngắn ở 390px: Ai khó? · Học gì? · Giúp gì? (Phần C thêm “Ai dùng?”). Phiếu sao chép để nộp và trang giáo viên giữ tên chính thức kèm câu hỏi: Vấn đề (Ai gặp khó?) · Dữ liệu (Máy học từ gì?) · Kết quả (Máy giúp gì?) · Người sử dụng (Ai dùng?).
- **Phần C** thêm miếng 4 "Người dùng" và dòng **"Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?"**.
- **Trạng thái của miếng:**
  - Miếng trống có viền đứt và chữ "Chưa ghép".
  - Miếng vừa ghép sáng lên (viền đậm, nhún nhẹ). Chế độ giảm chuyển động chỉ đổi viền.
  - Mỗi lần ghép, trình đọc màn hình đọc "Đã ghép miếng …".
- **Ở 390px:** bảng là một dải luôn hiện nhãn ngắn của 3 miếng (4 ở Phần C) và dấu ✓ cho miếng đã xong. Bấm vào dải thì mở ra đọc đủ chữ.
- **Phần B: bảng trống khi bắt đầu mỗi ý tưởng** (B0, B1). Mỗi bước chỉ hiện miếng đến bước đang làm: B1 hiện miếng 1, B2 hiện miếng 1–2, B3 và B4 hiện đủ. Bảng hiện đủ 3 miếng ngay khi em quay lại bằng **"Sửa lại"** (hoặc nút "Sửa: …" ở B3). Nút "Sửa" ở Hồ sơ mở B4 "Đọc lại" của ý tưởng 1.
- **Tiêu đề bảng:** "Ý tưởng mẫu của Sóc" (Phần A), "Ý tưởng 1 của em" / "Ý tưởng 2 của em" (Phần B), "Ý tưởng n · mở rộng" (Phần C).

### Mỗi cảnh
- **Bố cục:** 1 câu hỏi lớn, 1 câu giao việc, các lựa chọn và 1 dòng nhỏ **"Vì sao?"** nối với bảng.
- **Nút:**
  - **"Tiếp theo →"** chỉ hiện khi em đã làm xong việc của cảnh.
  - "← Quay lại" luôn có, trừ màn chào.
- **Đếm chữ:**
  - Lúc mở cảnh tối đa **50 tiếng** (Đợt 8 nâng từ 45, để câu đủ ý). Mỗi câu tối đa **12 tiếng**.
  - Bảng ghép không tính vào số tiếng, vì nó giống thanh tiến độ. Mỗi miếng tối đa 9 tiếng.
  - Thẻ gợi ý chỉ hiện cho chỗ trống đang điền.
- **Phản hồi** = nhận định ("Đúng rồi!" / "Chưa phải đâu.") + 1 lý do. Thẻ đã chạm lật ra hiện lý do.

### Thanh trên
- Nhãn tiến độ, ví dụ "Phần A · Bước 1/3".
- 3 dấu chân **A · B · C**.
- Nút Âm thanh, mặc định Tắt.

## Thứ tự cảnh

| # | Cảnh | Câu hỏi lớn | Việc của em | Miếng được ghép | Thời lượng | YCCĐ |
|---|---|---|---|---|---|---|
| 0 | Màn chào | Hôm nay em là nhà thiết kế | Bấm "Bắt đầu" | Bảng 3 miếng trống | 1 phút | |
| A1 | Làm mẫu | Ai gặp khó? | Chọn 1 trong 3 câu | Ai gặp khó? | 2 phút | 4.D1.1 |
| A2 | Làm mẫu | Máy xem gì? | Chạm các thẻ đúng (3/5) | Máy học từ gì? | 3 phút | 4.D1.1 |
| A3 | Làm mẫu | Máy giúp gì? | Chọn 1 trong 3 | Máy giúp gì? | 2 phút | 4.D1.1 |
| A4 | Thử thách thêm (không bắt buộc) | Thước này của ai? | Chọn cách sửa, hoặc bỏ qua | (không) | 1–2 phút | 4.D1.1 |
| B0 | Ý tưởng n/2 | Ai cần giúp? | Chạm 1 chỗ | (chọn tình huống) | 1 phút | 4.D1.1 |
| B1 | Ý tưởng n/2 | Ai gặp khó? | Điền "Bạn [__] gặp khó khi [__]." | Ai gặp khó? | 2 phút | 4.D1.1 · Q5 |
| B2 | Ý tưởng n/2 | Máy xem gì? | Điền "Máy học từ [__]." | Máy học từ gì? | 2 phút | 4.D1.1 · Q5 |
| B3 | Ý tưởng n/2 | Máy giúp gì? | Điền "Máy giúp [__]." | Máy giúp gì? | 2 phút | 4.D1.1 · Q5 |
| B4 | Ý tưởng n/2 | Đọc lại ý tưởng | Tự kiểm: "Có, xong rồi" / "Sửa lại" | (cả bảng) | 1 phút | 4.D1.1 · Q5 |
| HS | Hồ sơ · Phiếu Q5 | Em là Thám tử dữ liệu | Sao chép / in / nộp | 2 bảng ghép | 1 phút | Q5 |
| C1 | Làm thêm | Em làm thêm ý nào? | Chọn 1 trong 2 ý | Miếng 1–3 chép sang | 1 phút | 4.D1.MR1 |
| C2 | Làm thêm | Ai dùng lời gợi ý? | Điền "[__] dùng lời máy gợi ý." | Ai dùng? | 2 phút | 4.D1.MR1 · Q6 |
| C3 | Làm thêm | Dùng thế nào? | Điền "Bạn ấy [__]. Nếu máy sai, [__]." | Cách dùng | 3 phút | 4.D1.MR1 · Q6 |
| C4 | Làm thêm | Người dùng hỏi | Rút thẻ câu hỏi, chọn 1 miếng, viết bản rõ hơn | Miếng được sửa | 4 phút | 4.D1.MR1 · Q6 |
| HS | Hồ sơ · Q5 + Q6 | Em là Nhà thiết kế lắng nghe | Sao chép / in / nộp | 2 bảng + bảng mở rộng | 1 phút | Q5 · Q6 |

Thời lượng theo Phụ lục tiến trình 03 của nhóm: Phần A ở Tiết 5 phút 5–12, Phần B phút 12–23; Phần C ở Tiết 6 phút 5–30. Học sinh cốt lõi dừng được sau Phiếu Q5.

---

## Màn chào
- **Tiêu đề:** "Hôm nay em là *nhà thiết kế*"
- **Câu chính:** "Ở Bài 2, em đã dạy Mít bằng ảnh. Ý tưởng của em có 3 miếng ghép."
- **Đích:** "Em sẽ ghép 2 ý tưởng của riêng em."
- **Bảng:** 3 miếng trống có nhãn.
- **Nút:** "Bắt đầu →"
- **Sóc:** "Chào em, cùng Sóc ghép nhé!"

## PHẦN A · Cùng Sóc làm mẫu (góc thu gom chai, lon)

### A1 · Ai gặp khó?
- **Tình huống:** "Bạn trực nhật không biết bỏ vỏ vào thùng nào."
- **Giao việc:** "Câu nào nói rõ ai gặp khó, khó ở đâu?"
- **Lựa chọn và phản hồi** (xáo thứ tự):

  | Lựa chọn | Loại | Phản hồi |
  |---|---|---|
  | Bạn trực nhật khó chọn thùng | ✔ nói rõ ai gặp khó | "Đúng rồi! Câu này nói rõ ai gặp khó, khó ở đâu." |
  | Làm rô-bốt thật xịn dọn hết rác | ✘ chỉ nói cách làm | "Chưa phải đâu. Câu này nói cách làm, chưa nói ai gặp khó." |
  | Trường có nhiều rác | ✘ chỉ tả | "Chưa phải đâu. Câu này chưa nói ai gặp khó, khó ở đâu." |

- **Vì sao?** "Biết ai gặp khó thì mới giúp đúng."
- **Ghép miếng “Ai gặp khó?”:** "Bạn trực nhật khó chọn thùng chai hay lon."

### A2 · Máy xem gì?
- **Câu giới thiệu (lần đầu và duy nhất dùng từ “dữ liệu”):** "Những thứ cho máy xem gọi là dữ liệu."
- **Giao việc:** "Chạm những thứ nên cho máy xem để học."
- **Thẻ:**

  | Thẻ | Giúp máy học? | Lý do khi chạm |
  |---|---|---|
  | Ảnh chai ghi "chai" | ✔ | "Ảnh và tên giúp máy biết chai trông thế nào." |
  | Ảnh lon ghi "lon" | ✔ | "Ảnh và tên giúp máy biết lon trông thế nào." |
  | Ảnh lon bẹp ghi "lon" | ✔ | "Lon bẹp vẫn là lon, máy cần học cả kiểu này." |
  | Ảnh xe đồ chơi | ✘ | "Xe đồ chơi không phải chai hay lon." |
  | Danh sách tên các bạn | ✘ | "Tên, mặt, điểm số của bạn là thông tin riêng." |

- **Cách chơi:**
  - Thẻ ✔ được chọn và lật ra "Đúng rồi! + lý do".
  - Thẻ ✘ lật ra "Chưa phải đâu. + lý do" và không được chọn.
  - Bộ đếm "Đã chọn n/3".
- **Vì sao?** "Máy học từ ví dụ."
- **Ghép miếng “Máy học từ gì?”:** "Máy học từ ảnh chai, lon có ghi tên." Miếng ghép khi đã chọn đủ 3 thẻ ✔.

### A3 · Máy giúp gì?
- **Giao việc:** "Học xong, máy giúp được việc gì?"
- **Lựa chọn và phản hồi:**
  - ✔ "Gợi ý bỏ vào thùng chai hay thùng lon": "Đúng rồi! Máy đoán đúng thùng, bạn trực nhật bỏ cho đúng."
  - ✘ "Tự đi nhặt hết rác trong trường": "Chưa phải đâu. Máy học nhận ra chai, lon, không học nhặt rác."
  - ✘ "Cho biết bạn nào bỏ rác": "Chưa phải đâu. Ảnh không có tên bạn, mà tên là thông tin riêng."
- **Vì sao?** "Máy chỉ làm được điều đã học."
- **Ghép miếng “Máy giúp gì?”:** "Máy giúp gợi ý thùng chai hay thùng lon."
- **Sau khi đúng:**
  - Hiện thẻ "Ý tưởng đầy đủ" gồm 3 câu của bảng.
  - Có nút 🔊 khi máy có giọng tiếng Việt.
  - Sóc: "Đủ ba miếng ghép là thành một ý tưởng!"

### A4 · Thử thách thêm: Thước này của ai? (không bắt buộc)
- Nút **"Bỏ qua →"** có ngay từ đầu.
- **Tình huống:** "Ảnh chỉ ghi “thước”."
- **Giao việc:** "Chọn một cách sửa."
- **Lựa chọn và phản hồi:**
  - ✘ "Cứ để vậy, máy sẽ tự biết.": "Ảnh không cho biết chủ là ai, máy không đoán được."
  - ✔ "Cho máy xem ảnh có hình dán riêng của chủ.": "Hình dán riêng giúp tìm chủ mà không lộ tên."
  - ✔ "Chỉ nhờ máy đoán đó là đồ gì.": "Máy đoán đó là thước, bạn trực lớp tìm chủ."
- **Vì sao?** "Máy cần xem đúng thứ nó phải đoán."
- **Rút ra** (sau khi chọn đúng): "Muốn máy làm việc gì, phải cho máy xem đúng thứ đó."
- Không ghép miếng nào. Làm đúng thì được huy hiệu "Thám tử dữ liệu".

## PHẦN B · Em tự ghép 2 ý tưởng (minh chứng Q5)
Mỗi ý tưởng đi qua **B0 → B1 → B2 → B3 → B4**, cùng 3 câu hỏi như Phần A.

### B0 · Ai cần giúp? (chọn chỗ có người gặp khó)
- Dùng tranh sân trường.
- **Giao việc:** "Chạm một chỗ trên sân trường."
- **Lựa chọn:** Đồ thất lạc · Kệ sách · Bạn Y Linh · Vườn trường · Em tự nghĩ.
- **Vì sao?** "Ý tưởng tốt bắt đầu từ người gặp khó."
- **Tiêu đề:** "Ai cần *giúp*?" (Đợt 7 rút ngắn từ "Chọn chỗ có người gặp khó" để cảnh B0 của ý tưởng 2 vẫn ≤ 45 tiếng).
- **Sóc:** "Giờ đến lượt em tự ghép nhé!"
- Bảng trống (viền đứt, "Chưa ghép").
- **Vườn trường:** Sóc nói "Việc này chỉ cần lịch tưới, không cần AI. Chọn chỗ khác nhé!" Đây là ngoại lệ 2 câu theo đúng lời anh.
- **Ý tưởng 2:**
  - Chỗ đã dùng cho Ý tưởng 1 bị khoá, hiện dấu ✓ (trình đọc màn hình đọc "đã dùng cho ý tưởng 1").
  - "Em tự nghĩ" dùng lại được.
  - Sóc báo trước bước "tự làm": **"Ở ý tưởng 2, em tự nghĩ máy học từ gì nhé!"**

### B1 · Ai gặp khó? (ghép miếng “Ai gặp khó?”)
- **Khung câu:** "Bạn [ ___ ] gặp khó khi [ ___ ]."
- **Giao việc:** Ý tưởng 1 (cùng làm): "Chạm thẻ hoặc tự gõ vào chỗ trống." · Ý tưởng 2 (tự làm): B1, B3 như trên; B2 **"Lần này em tự nghĩ. Máy cần nhìn hay nghe gì?"**, không có thẻ sẵn, bí thì bấm "💡 Cần gợi ý" (bản chép Q5 ghi lại).
- **Vì sao?** "Biết ai gặp khó thì máy mới giúp đúng."
- Chỗ trống có chữ khác mọi thẻ gợi ý thì hiện dấu nhỏ **"✎ lời em"** ở góc (áp dụng cho mọi chỗ trống ở B1–B3 và C2–C3).
- Chữ mờ trong chỗ trống đầu: "ví dụ trực lớp, đừng ghi tên thật". Chữ mờ không tính vào số tiếng.
- **Kiểm tra khi bấm Tiếp theo ở Ý tưởng 2:**
  - Trùng vấn đề với Ý tưởng 1 thì chặn: "Hai ý tưởng đang nói cùng một khó khăn. Em chọn khó khăn khác nhé."
  - Gần giống nhau thì Sóc hỏi lại, kèm hai nút "Sửa lại" / "Vẫn giữ".

### B2 · Máy xem gì? (ghép miếng “Máy học từ gì?”)
- **Khung câu:** "Máy học từ [ ___ ]."
- Thẻ ✘ khi chạm thì lật ra lý do và không điền vào chỗ trống.
- **Vì sao?** "Máy học từ ví dụ."
- **Khi bấm Tiếp theo:** nếu chữ em gõ không nói máy nhìn hoặc nghe gì, Sóc hỏi lại: "Máy nhìn hoặc nghe gì để biết điều đó?", kèm hai nút "Sửa lại" / "Vẫn giữ".

### B3 · Máy giúp gì? (ghép miếng “Máy giúp gì?”)
- **Khung câu:** "Máy giúp [ ___ ]."
- **Vì sao?** "Máy chỉ giúp được việc nó đã học."
- **Khi bấm Tiếp theo:**
  - **Ý tưởng 1 (cùng làm): không chặn** khi chỉ dùng thẻ.
  - **Ý tưởng 2 (tự làm):** cả 4 chỗ trống đều là thẻ nguyên văn thì chặn: **"Em hãy sửa một chỗ bằng lời mình. Ví dụ, em thêm vài chữ."** kèm 4 nút nhỏ **"Sửa: Bạn…" · "Sửa “gặp khó khi…”" · "Sửa “Máy học từ…”" · "Sửa “Máy giúp…”"**. Mỗi nút nhảy thẳng tới chỗ trống đó (B1, B1, B2 hoặc B3) và đặt con trỏ ở cuối chữ.
  - Ý tưởng có thông tin riêng (khuôn mặt, họ tên…) thì Sóc hỏi lại, không chặn.

### B4 · Đọc lại ý tưởng (tự kiểm, không chặn)
- Hiện câu hoàn chỉnh gồm 3 câu của bảng, có nút 🔊.
- **Câu tự kiểm:** "Đọc lại: máy học như vậy thì giúp được không?"
- **Nút:**
  - **"Có, xong rồi"**: sang Ý tưởng 2 (B0), hoặc sang Phiếu Q5 nếu đang ở Ý tưởng 2.
  - **"Sửa lại"**: về B1, chữ đã điền vẫn giữ, bảng hiện đủ 3 miếng.
- "Xem thêm" của Phần B nằm ở cảnh này (Đợt 7 chuyển từ B0 sang).

### Thẻ gợi ý theo chỗ
Thẻ là cụm từ đầy đủ, không có "…". Mọi tổ hợp đều ghép thành câu có chủ ngữ, không có "Bạn bạn", không lặp cụm từ. Test kiểm tra mọi tổ hợp.

**Đồ thất lạc** (tình huống: "Hộp đồ thất lạc đầy ắp, bạn trực lớp xếp mãi.")

| Chỗ trống | Thẻ |
|---|---|
| Bạn [__] | trực lớp · lớp trưởng · trực nhật |
| gặp khó khi [__] | xếp đồ thất lạc vào hộp · tìm chủ của từng món đồ · trả đồ cho các bạn |
| Máy học từ [__] | ✔ ảnh bút, thước, áo có ghi tên · ✔ ảnh đồ có hình dán riêng của chủ · ✘ điểm kiểm tra của lớp ("Điểm số là thông tin riêng và không cho thấy đồ vật.") |
| Máy giúp [__] | gợi ý tên loại đồ để xếp hộp · gợi ý đồ có hình dán này là của ai · chia đồ thành từng nhóm |
| [__] dùng lời máy gợi ý | Bạn trực lớp · Thầy cô chủ nhiệm · Cả lớp |
| Nếu máy sai, [__] | bạn trực lớp nhìn lại đồ thật · thầy cô kiểm tra lại · bạn ấy hỏi lại người biết rõ |

**Kệ sách** (tình huống: "Bạn trực thư viện tìm sách rất lâu.")

| Chỗ trống | Thẻ |
|---|---|
| Bạn [__] | trực thư viện · lớp Một · đi mượn sách |
| gặp khó khi [__] | tìm đúng ngăn để cất sách · tìm cuốn sách cần đọc · xếp lại sách bị cất nhầm |
| Máy học từ [__] | ✔ ảnh bìa sách kèm tên ngăn · ✔ tên của từng cuốn sách · ✘ chỉ có màu bìa sách ("Hai cuốn cùng màu vẫn có thể khác ngăn.") |
| Máy giúp [__] | gợi ý sách thuộc ngăn nào · gợi ý chỗ để tìm sách · nhắc ngăn đúng khi cất sách |
| [__] dùng lời máy gợi ý | Bạn trực thư viện · Cô phụ trách thư viện · Các bạn đi mượn sách |
| Nếu máy sai, [__] | bạn trực thư viện xem lại bìa sách · cô phụ trách kiểm tra lại · bạn ấy hỏi lại người biết rõ |

**Bạn Y Linh** (tình huống: "Y Linh giỏi tiếng Ê-đê, muốn hiểu rõ lời cô dặn.")

| Chỗ trống | Thẻ |
|---|---|
| Bạn [__] | Y Linh · mới học tiếng Việt · mới chuyển trường |
| gặp khó khi [__] | nghe lời dặn dài của cô · đọc thông báo dài của lớp · hiểu bài đọc dài |
| Máy học từ [__] | ✔ câu Ê-đê kèm câu tiếng Việt cùng nghĩa · ✔ giọng nói Ê-đê kèm chữ tiếng Việt · ✘ ảnh phong cảnh núi rừng ("Ảnh đẹp nhưng không có lời nói hay chữ viết.") |
| Máy giúp [__] | dịch lời dặn sang tiếng Ê-đê · đọc chậm lời dặn kèm câu dịch · giải nghĩa từ khó trong bài |
| [__] dùng lời máy gợi ý | Bạn Y Linh · Thầy cô · Bố mẹ của bạn |
| Nếu máy sai, [__] | thầy cô kiểm tra lại câu dịch · bạn ấy hỏi lại thầy cô · bạn ấy hỏi lại người biết rõ |

**Em tự nghĩ** (tình huống: "Em nghĩ về một bạn ở trường đang gặp khó.")

| Chỗ trống | Thẻ |
|---|---|
| Bạn [__] | trực nhật · trực lớp · lớp Một |
| gặp khó khi [__] | nhận ra đồ dùng của lớp · tìm đúng đồ cần dùng · đọc chữ nhỏ trên bảng |
| Máy học từ [__] | ✔ ảnh có ghi tên đúng · ✔ giọng nói kèm chữ viết · ✔ câu chữ kèm nghĩa · ✘ danh sách tên các bạn ("Tên các bạn là thông tin riêng, máy không cần.") |
| Máy giúp [__] | gợi ý cho bạn ấy biết nhanh hơn · nhắc bạn ấy khi cần · đọc to chữ cho bạn ấy nghe |
| [__] dùng lời máy gợi ý | Bạn gặp khó · Thầy cô · Cả lớp |
| Nếu máy sai, [__] | bạn ấy tự kiểm tra lại · thầy cô kiểm tra lại · bạn ấy hỏi lại người biết rõ |

**Chỗ "Bạn ấy [__]."** (dùng chung cho mọi chỗ): xem gợi ý rồi tự quyết định · đọc kỹ lời máy gợi ý · làm theo gợi ý nếu thấy đúng.

### Hồ sơ · Phiếu Q5 (học sinh cốt lõi dừng được ở đây)
- Hiện 2 bảng ghép, mỗi bảng 3 miếng.
- Có các nút Sao chép, In, Sửa và "Làm tiếp Phần C".
- Khi trình duyệt chặn sao chép: ô chép tay dự phòng **rộng hết cột nội dung, cao ít nhất 8 dòng**, chữ đã được chọn sẵn.
- Nút "Sửa" mở B4 "Đọc lại" của ý tưởng 1 (bảng đủ miếng); em bấm "Sửa lại" để sửa.
- Dòng nhắc: "Em nộp phiếu Q5, Q6 trên Moodle hoặc nộp giấy."
- SCORM ghi completed ở bước này.

## PHẦN C · Ai dùng, dùng thế nào? (làm thêm, minh chứng Q6)

### C1 · Em làm thêm ý nào?
- **Giao việc:** "Chọn một trong hai ý tưởng của em."
- 2 nút "Ý tưởng 1: …", "Ý tưởng 2: …".
- "Xem 2 bài mẫu" thu gọn.
- **Vì sao?** "Ý tưởng tốt phải biết ai sẽ dùng."
- **Sóc:** "Giờ mình xem ai dùng và dùng thế nào nhé!"
- Bảng thêm miếng 4 và dòng cách dùng. Miếng 1–3 chép từ ý tưởng đã chọn.

### C2 · Ai dùng lời gợi ý? (ghép miếng “Ai dùng?”)
- **Khung câu:** "[ ___ ] dùng lời máy gợi ý."
- Thẻ gợi ý theo chỗ của ý tưởng, xem bảng ở trên.
- **Vì sao?** "Biết ai dùng thì máy mới giúp đúng."

### C3 · Dùng thế nào? (ghép dòng cách dùng)
- **Khung câu:** "Bạn ấy [ ___ ]. Nếu máy sai, [ ___ ]."
- **Vì sao?** "Máy có thể sai nên cần người xem lại."

### C4 · Người dùng hỏi
- Thẻ câu hỏi, có nút "Rút thẻ khác".
- **Giao việc:** "Chọn một miếng để sửa cho rõ."
- **5 nút:** Ai gặp khó? · Máy học từ gì? · Máy giúp gì? · Ai dùng? · Cách dùng.
- **Ô viết:**
  - "Bản đầu" chỉ đọc.
  - "Bản rõ hơn" cao ít nhất 4 dòng, tự giãn, không có thanh cuộn bên trong khi chữ ≤ 200 ký tự.
- Bản rõ hơn giống Bản đầu thì chặn.
- **Vì sao?** "Nghe bạn hỏi giúp ý tưởng rõ hơn."
- **Lưu:** sang Hồ sơ. Phiếu Q6 hiện "Bản đầu → Bản rõ hơn".

### Hồ sơ · Q5 + Q6
- **Danh hiệu:** "Nhà thiết kế lắng nghe".
- **4 huy hiệu:** Làm mẫu · Thám tử dữ liệu (thử thách) · Ghép ý tưởng · Biết lắng nghe.
- **Phiếu Q6 khi sao chép:** giữ tên chính thức kèm câu hỏi: Vấn đề (Ai gặp khó?) · Dữ liệu (Máy học từ gì?) · Kết quả (Máy giúp gì?) · Người sử dụng (Ai dùng?) · Cách dùng (Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?). Trên Hồ sơ, học sinh thấy nhãn câu hỏi.

## Bản in giấy (`in-the-giay.html`)
1. Hướng dẫn giáo viên (A → B → C, thời lượng). Phần B: ý tưởng 1 (cùng làm) có thể ghép toàn bằng thẻ; ý tưởng 2 (tự làm) em tự nghĩ miếng "Máy học từ gì?", bí thì xin thẻ gợi ý.
2. **Bảng ghép in được:** 3 miếng + miếng 4 + dòng cách dùng, có khung câu.
3. **Phần A, thẻ cắt rời:** 3 câu A1, 5 thẻ A2, 3 thẻ A3, thẻ thử thách.
4. **Phần B, thẻ cắt rời:** thẻ chỗ (kèm lời Sóc về vườn) và thẻ gợi ý cho từng chỗ trống.
5. Phiếu Q5: 2 bảng ghép trống có khung câu.
6. Phiếu Q6: bảng 4 miếng + dòng cách dùng + thẻ "Người dùng hỏi" + Bản đầu / Bản rõ hơn.
7. Trang đáp án cho giáo viên: giữ hộp chọn "In kèm trang đáp án". Có thêm mục "Ý tưởng 2 (tự làm)" với lời Sóc và lời chặn.

## Ngoại lệ đã duyệt
- Lời Sóc khi chọn vườn trường có 2 câu, theo đúng lời anh Khang.

## Đường vào Bài 3 (Đợt 7)
- `bai-3/` giữ nguyên URL và nay mở trò chơi `bai-3/phong-y-tuong/` (hoạt động chính), giữ nguyên query và hash. Trang có link phụ **"Hoạt động thay thế"** tới `bai3_y_tuong.html` (hiện khi trình duyệt không chạy JavaScript). Tệp lưu UTF-8, tiêu đề "Em thiết kế trợ lý AI cho lớp mình".
- `khoa_hoc.html`, thẻ Bài 3: nút chính **"Chơi Phòng thiết kế ý tưởng →"** mở trò chơi; nút phụ **"Hoạt động thay thế"** mở `bai3_y_tuong.html`. Mô tả thẻ: "Ai gặp khó? Máy học từ gì? gì? AI giúp gì? Ghép 2 ý tưởng của em."
