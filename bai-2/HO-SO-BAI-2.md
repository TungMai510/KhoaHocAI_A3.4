# Bài 2 — Hồ sơ sư phạm, tổ chức dạy học và đánh giá trên Moodle

Cập nhật: 10/12/2026 · Phụ trách Bài 2: **Nguyễn Minh Đại** (`4.C5.MR1` & `4.C5.MR2`).

## 1. Căn cứ chương trình và kịch bản BT4.1–BT4.2 của Nhóm 7
- **Khung nội dung giáo dục AI lớp 4 (Quyết định 2422/QĐ-BGDĐT, trang 22–23):** Yêu cầu cần đạt mở rộng `4.C5.MR1` (trải nghiệm công cụ học máy theo mẫu hướng dẫn) và `4.C5.MR2` (tự chọn bộ dữ liệu khác, thực hiện lại quy trình 4 bước và mô tả thao tác).
- **Công cụ và học liệu chính thức của Bài 2:** Xưởng thực hành trực tuyến **Vườn học của Mít** (`bai-2/index.html`) gồm **Sóc thám tử 2D** dẫn chuyện, **robot Mít 3D** ba biểu cảm đóng vai mô hình AI sử dụng đặc trưng hình ảnh từ *MobileNetV2* kết hợp bộ phân loại láng giềng gần nhất $k=3$ chuẩn hóa $L_2$, **Thẻ hướng dẫn 4 bước và ghi chú giáo viên** (`bai-2/huong-dan.html`), **Giáo trình lớp 4 của Nhóm 7** (Bài 2 tr. 7–10, lời giải và bảng kiểm dành cho thầy cô tr. 21, nguồn học liệu tr. 24), và **4 bộ ảnh thật có giấy phép mở** (`bai-2/samples/datasets.json`, `credits.html` — 149 ảnh nạp trực tiếp trong rổ tương tác thuộc kho 193 ảnh thật đã tách riêng tập học, tập thử và ảnh ngoài hai nhóm).
- **Nền tảng quản lý học tập (LMS):** Triển khai chính thức tại khóa học **Em Khám Phá Và Ứng Dụng AI** (`2611COMP182001-N07`) trên **Moodle của Khoa** (`https://elearning.fit.hcmue.edu.vn/course/section.php?id=48`). Bản **MoodleCloud** (`https://nhom7ai-hcmue.moodlecloud.com/course/section.php?id=36`) được giữ làm bản đối chiếu trước đó.

## 2. Phân phối thời lượng (70 phút · 2 tiết tại phòng máy)
- **Tiết 3 — Lượt 1 (`Q3` · `4.C5.MR1` · 30 phút trực tiếp + 5 phút tự đọc Moodle):**
  - 5 phút (Trực tiếp): Khởi động tình huống phân loại 4 bức ảnh hoa `A–D` (Giáo trình tr. 7, Vở PDF tr. 1) theo tiến trình quy nạp.
  - 5 phút (Tự đọc Moodle tại trường): Mở mục `01 · Bốn bước dạy Mít học` (`id=853`), tự đọc bốn bước và ba lưu ý chọn ảnh.
  - 5 phút (Trực tiếp): Giáo viên làm mẫu 4 bước với bộ **Hoa vườn** (*Hoa cúc – Hoa hướng dương*), giới thiệu khung thoại Sóc dẫn chuyện và nút xóa ảnh.
  - 16 phút (Trực tiếp theo cặp): Học sinh đổi vai ngay trên máy để **mỗi em tự tay làm trọn vẹn cả 4 bước**: đặt tên → kéo-thả tối thiểu 3 ảnh mẫu vào mỗi khay → bấm dạy Mít → kéo ảnh mới và ảnh ngoài nhóm `Hoa hồng` vào thử tài. Ở thẻ **Ảnh lạ**, Spotlight khoanh vùng ảnh *Hoa hồng* nối tới câu hỏi phản tư ngay trong khung thoại của Sóc để học sinh đối chiếu với mắt thật.
  - 4 phút (Trực tiếp): Chốt quy trình 4 bước và đối chiếu bảng kiểm quan sát Q3 tại mục `03` (`id=855`, bảng trang 6 Vở PDF).
- **Tiết 4 — Lượt 2 (`Q4` · `4.C5.MR2` · 35 phút trực tiếp tại phòng máy + tự luyện H5P):**
  - 4 phút: Chuyển sang chế độ **Lượt 2 (Q4)** trên mục `02` (`id=854`), hệ thống ẩn cặp *Hoa vườn* đã dùng ở Lượt 1 để học sinh chọn bộ dữ liệu mới (liên hệ tình huống *“Đổi nền, Mít có đổi ý?”* với *Bút chì – Thước kẻ* ở Giáo trình tr. 9).
  - 22 phút: Từng học sinh chọn **một bộ dữ liệu khác Lượt 1** (*Chai & Lon*, *Hoa quả*, *Thú cưng* hoặc chế độ *Tự tạo* chụp/tải ảnh đồ dùng học tập) và tự thực hiện lại đủ 4 bước, giáo viên đi quan sát từng em.
  - 6 phút: Mở **Phiếu Q4: Kể lại 4 bước** (bấm *Làm phiếu mới* nếu trình duyệt còn lưu nháp của bạn trước), điền 4 dòng mô tả ngắn gọn và sao chép nộp vào mục `04 · Lượt 2 – Chọn nhóm mới (Q4)` (`id=856`, cho phép gõ văn bản, gửi tệp ảnh phiếu hoặc trình bày miệng với học sinh cần hỗ trợ).
  - 3 phút: Bạn cùng bàn hỏi 1 chỗ để em rà lại mô tả và tự luyện 4 câu H5P ở mục `05` (`id=857`). Rút ra bài học: *AI chỉ chọn giữa các nhóm đã học, số ảnh tương tự trong 3 ảnh gần nhất không phải độ chắc chắn tuyệt đối, nên con người luôn cần tự kiểm tra vật thật.*

## 3. Cấu trúc 6 mục trên Moodle của Khoa (`section.php?id=48`)
0. **Khối mở đầu Bài 2 (`Dạy Mít nhận ra ảnh`):** Nêu rõ **Mục tiêu** và **Hình thức học (2 tiết tại phòng máy)** kèm khung thu gọn *Thời gian học*.
1. **`01 · Bốn bước dạy Mít học` (`id=853`, Moodle Page):** Trình bày ngắn gọn 4 bước kèm 3 lưu ý và khung thu gọn *Nếu Mít đoán sai thì sao?*.
2. **`02 · Thực hành với Mít` (`id=854`, Moodle URL nhúng trực tiếp):** Mở **Vườn học của Mít** (Sóc 2D + Mít 3D + Spotlight + âm thanh tổng hợp nhẹ và giọng đọc tiếng Việt có nút tắt tiếng) kèm liên kết *Mở Mít toàn màn hình* và liên kết sang mục `04`.
3. **`03 · Lượt 1 – Dạy Mít nhận hoa (Q3)` (`id=855`, Assignment chấm tại lớp):** Tắt nộp tệp trực tuyến để học sinh không phải nộp file ở lượt 1, giáo viên quan sát trực tiếp và nhập điểm 0–2.
4. **`04 · Lượt 2 – Chọn nhóm mới (Q4)` (`id=856`, Assignment):** Bật *Văn bản trực tuyến* và *Nộp tệp* (tối đa 2 tệp dưới 5 MB) để nhận Phiếu Q4, kèm hai khung thu gọn hỗ trợ học sinh và rubric giáo viên.
5. **`05 · Tự luyện: bốn câu về Mít` (`id=857`, Moodle H5P):** 4 câu trắc nghiệm kéo-thả và tình huống (`H5P.QuestionSet 1.21`), tự động chấm thang 10 và lưu vào sổ điểm.
6. **`06 · Vở học và bộ ảnh` (`id=859`, Moodle Page):** Cung cấp liên kết Vở Bài 2 (PDF) và 3 bộ ảnh ZIP dùng khi dạy trực tiếp hoặc khi mất mạng, kèm ghi chú giáo viên và nguồn tham khảo.

## 4. Bảng kiểm quan sát Q3 (`4.C5.MR1`) — Giáo viên ghi nhận từng học sinh
Họ tên học sinh: …………………… · Ngày: …/…/2026 · Bộ dữ liệu Lượt 1: …………………… · Người quan sát: ……………………

| Tiêu chí quan sát thao tác cá nhân | Đạt / Cần hỗ trợ | Ghi chú |
|---|---|---|
| 1. Mở công cụ và đặt tên rõ ràng cho hai nhóm ảnh | | |
| 2. Tự kéo-thả / thêm ít nhất 3 ảnh mẫu đúng vào mỗi khay | | |
| 3. Bấm lệnh “Dạy Mít học!” để máy trích xuất và ghi nhớ mẫu | | |
| 4. Đưa ảnh mới chưa học (và ảnh ngoài hai nhóm) vào thử, tự kiểm tra kết quả | | |

- **Nguyên tắc đánh giá Q3:** Đạt khi học sinh tự thực hiện đủ cả 4 bước theo mẫu, hỗ trợ và cho làm bổ sung ngay bước còn thiếu. **Không lấy tỷ lệ máy đoán đúng làm điểm của học sinh.**

## 5. Yêu cầu và tiêu chí đánh giá bài nộp Q4 (`4.C5.MR2`) trên Moodle
- **Nhiệm vụ giao trên Moodle:** Chọn một bộ hai nhóm ảnh **khác với Lượt 1**, tự thực hiện lại trọn vẹn 4 bước dạy Mít, sau đó mô tả ngắn gọn:
  1. Em đặt tên hai nhóm nào? Bộ ảnh này khác lượt đầu ra sao?
  2. Em đã chọn hoặc chụp và xếp ảnh mẫu vào hai khay như thế nào?
  3. Em bấm nút nào để cho Mít học?
  4. Em dùng ảnh mới nào để thử? Mít đoán gì và em kiểm tra bằng mắt ra sao?
- **Tiêu chí đạt Q4:**
  - Chọn đúng bộ dữ liệu khác Lượt 1
  - Giáo viên quan sát xác nhận em tự thực hiện đủ 4 bước ở Lượt 2
  - Nêu đúng nội dung thao tác ở cả 4 bước trong Phiếu Q4 trên Moodle (hoặc trình bày miệng được giáo viên ghi nhận)
- **Phản hồi mẫu của giáo viên:** *“Em đã tự chọn bộ ảnh mới và thực hiện tốt bước …, ở bước … em cần lưu ý dùng ảnh mới chưa nằm trong khay học để kiểm tra khách quan hơn nhé.”*

## 6. Nguồn căn cứ xác minh thiết kế bài dạy, mô hình AI và học liệu (APA 7)
1. **Căn cứ chương trình giáo dục phổ thông:**
   - Bộ Giáo dục và Đào tạo. (2026). *Khung nội dung giáo dục trí tuệ nhân tạo cho học sinh phổ thông* (Ban hành kèm theo Quyết định số 2422/QĐ-BGDĐT và hướng dẫn triển khai tại Công văn số 5588/BGDĐT-GDPT). Phần Lớp 4 – Chủ đề C5 (*Làm quen với công cụ trải nghiệm học máy*), tr. 22–23 (`4.C5.MR1`, `4.C5.MR2`).
2. **Căn cứ sư phạm về dạy học máy ở tiểu học và thiết kế học liệu số:**
   - International Society for Technology in Education [ISTE]. (2020). *Hands-on AI projects for the classroom: A guide for elementary teachers* (Project 2: *Training Data and Machine Learning*, và tham khảo giới hạn của AI ở *Project 1: What AI Does Well and Does Not Do as Well*). https://iste.org/ai
   - Google Creative Lab & Phillips, K. (2019). *Teachable Machine 2.0: A fast, easy way to create machine learning models for your sites, no coding required*. Google. https://teachablemachine.withgoogle.com/
   - Code.org. (2019). *AI for Oceans – Teacher lesson plan*. https://code.org/oceans
   - Biggs, J. (1996). Enhancing teaching through constructive alignment. *Higher Education*, *32*(3), 347–364. (Cơ sở đối chiếu YCCĐ, hoạt động thực hành 4 bước và đánh giá theo thao tác và giải thích, không chấm điểm học sinh theo tỷ lệ máy đoán đúng).
   - Mayer, R. E., & Moreno, R. (2003). Nine ways to reduce cognitive load in multimedia learning. *Educational Psychologist*, *38*(1), 43–52. (Cơ sở rút gọn chữ trên thẻ hướng dẫn, chia 4 bước tuần tự và ẩn gợi ý bổ trợ vào nút `?`).
3. **Căn cứ mô hình nhận dạng ảnh và thư viện mã nguồn mở:**
   - Sandler, M., Howard, A., Zhu, M., Zhmoginov, A., & Chen, L.-C. (2018). MobileNetV2: Inverted residuals and linear bottlenecks. *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 4510–4520. https://doi.org/10.1109/CVPR.2018.00474
   - Smilkov, D., Thorat, N., Assogba, Y., Yuan, A., Kreeger, N., Yu, P., Zhang, K., Cai, S., Nielsen, E., Soergel, D., Bileschi, S., Terry, M., Nicholson, C., Gupta, S. N., Sirajuddin, S., Sculley, D., Monga, R., Corrado, G., Viégas, F. B., & Wattenberg, M. (2019). TensorFlow.js: Machine learning for the web and beyond. *Proceedings of Machine Learning and Systems (MLSys)*, *1*, 309–321. (`@tensorflow/tfjs@4.22.0` & `@tensorflow-models/mobilenet@2.1.1`, giấy phép Apache-2.0, xử lý trực tiếp trên trình duyệt người học).
   - Cover, T., & Hart, P. (1967). Nearest neighbor pattern classification. *IEEE Transactions on Information Theory*, *13*(1), 21–27. (Thuật toán phân loại $k=3$ láng giềng gần nhất sau chuẩn hóa $L_2$ trong `bai-2/classifier.js`).
4. **Nguồn dữ liệu hình ảnh và tài nguyên mở:**
   - The TensorFlow Team. (2019). *Flowers dataset (`tf_flowers`)* [Data set]. TensorFlow Datasets (Giấy phép Creative Commons Attribution 2.0 — CC BY 2.0). https://www.tensorflow.org/datasets/catalog/tf_flowers
   - Wikimedia Commons & Openverse. (n.d.). *Các bộ ảnh chụp mở Chai nhựa – Lon nước, Quả táo – Quả chuối, Mèo – Chó* (Giấy phép CC0 / Public Domain / CC BY / CC BY-SA, danh mục tác giả và liên kết gốc từng tệp tại `bai-2/samples/credits.html` và `bai-2/samples/LICENSE.txt`).
   - Adams, V., Cyreal, & Jacques Le Bailly. (n.d.). *Nunito Font Family* (Giấy phép mở *SIL Open Font License 1.1*, lưu tại `bai-2/fonts/OFL.txt`).
