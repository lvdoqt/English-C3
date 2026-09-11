# Rà soát và bổ sung Global Success 11–12

## Phạm vi và nguồn đối chiếu

Đối chiếu ngày 06/09/2026 với Book Map trang 4–7 của SGK Global Success 11 và 12. Chương trình tham chiếu là bộ Global Success theo GDPT 2018, không phải sách Tiếng Anh 11–12 chương trình cũ hay Friends Global.

- [Học liệu Global Success của nhà xuất bản](https://gs.hoclieu.vn/).
- [Giới thiệu SGK lớp 12 của HEID](https://heid.vn/product/sach-giao-khoa-tieng-anh-lop-12-global-success/): sách xuất bản 2024, 10 Units, 4 Reviews, các thành phần của Unit.
- [SGK lớp 11 — bản PDF đối chiếu Book Map](https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/18/5-tieng-anh-11-global-success-1763452730015508159992.pdf).
- [SGK lớp 12 — bản do THPT Đào Sơn Tây giới thiệu](https://thptdaosontay.hcm.edu.vn/sach-dien-tu/sach-tieng-anh-12-global-success-sach-hoc-sinh/ctmb/91401/524407).
- [Cổng tập huấn NXBGDVN, gồm mục cập nhật](https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/tieng-anh-12-global-success-939893521.939893521). Trang tìm kiếm hiển thị mục cập nhật nhưng không tải được nội dung đính chính trong lần rà soát này. Không tuyên bố đã kiểm chứng mọi thay đổi của bản tái bản 2026.

Các bài đọc, hội thoại, lời thoại nghe, bài mẫu và câu hỏi mới là nội dung bổ trợ tự biên soạn. Chỉ đối chiếu chủ đề, trọng tâm và dạng kỹ năng; không sao chép nguyên văn bài trong sách, không ghi là đáp án chính thức. Audio mới dùng giọng tổng hợp trình duyệt, không phải bản thu SGK. Tình huống khảo sát/biểu đồ giả định được ghi rõ, không đại diện cho số liệu thực tế.

## Nhận xét codebase

Ứng dụng Astro xuất trang tĩnh, nội dung JSON tách theo bài/phần. `src/lib/lessons.ts` nạp bài và tham chiếu `sub_lessons.file`; các trang lesson và quiz tự tạo đường dẫn. Cấu trúc này thuận tiện để mở rộng nội dung mà không phải thêm từng route.

Các vấn đề chính tìm thấy:

1. **Nghiêm trọng — sai nội dung lớp 11:** 70 tệp Parts 1–7 dùng thân bài Life Stories lớp 12 Unit 1 dù tên bên ngoài khác nhau. Cả 10 bài Grammar đều có tiêu đề Past Simple and Past Continuous. Nguyên nhân nằm trong `scripts/create_anh11_units.py`: sao chép tệp nguồn rồi chỉ đổi ID/tên. Đã thay bằng bộ nội dung theo từng Unit và entry point dùng dữ liệu đã biên soạn.
2. **Thiếu thành phần:** lớp 11 thiếu Parts 8–9; lớp 12 Units 2–10 cũng thiếu. Đã thêm 38 phần và liên kết vào 19 Unit. Lớp 12 Unit 1 đã có thay đổi trong workspace trước phiên làm việc, được giữ nguyên.
3. **Sai phạm vi Review lớp 11:** Review 2 ghi Units 4–6, Review 3 ghi Units 7–8. Đã chỉnh thành 4–5 và 6–8, cập nhật nội dung và thứ tự hiển thị Unit/Review.
4. **Lệch dạng Writing lớp 12:** đã soạn lại Units 2–10 theo dạng trong Book Map; nổi bật Unit 4 là biểu đồ đường, Unit 7 biểu đồ tròn, Unit 9 CV. Hai bài biểu đồ có hình SVG, bảng dữ liệu, bài mẫu và câu kiểm tra cách diễn giải số liệu.
5. **Lỗi kết quả luyện tập:** trang phần bài học tính mục đọc không chấm điểm vào mẫu số và thông báo luôn nhắc từ vựng Unit 1. Đã loại mục đọc khỏi mẫu số và sửa thông báo chung.

Các điểm kỹ thuật còn lại để xử lý riêng:

- `LessonContent.practice` dùng `any[]`; union `Exercise` chưa mô tả đủ `reading`, `sa`, `msq`, `tl` mà quiz đang dùng. Kiểm tra dữ liệu lúc build chưa được tích hợp mặc định vào mọi lớp; lệnh mới chỉ kiểm tra nội dung trong phạm vi này.
- Bộ nạp nội dung bắt lỗi và cảnh báo rồi tiếp tục, có thể làm bài biến mất mà build vẫn thành công. Nên có schema chung cho toàn kho, fail rõ khi tệp được tham chiếu bị thiếu/sai.
- `computeContentVersion()` vẫn duyệt cây tệp mỗi lần gọi; chỉ dùng mtime lớn nhất nên không nhận diện chắc chắn mọi trường hợp xóa/đổi tệp cũ. Nên dùng snapshot danh sách tệp hoặc cơ chế content collection/watch phù hợp.
- `getAllLessons()` trả bản sao nông; trang sidebar gọi `.sort()` trên `sub_lessons`, có thể sửa mảng chung trong cache. Nên sort bản sao và thống nhất thứ tự từ bộ nạp.
- HTML bài học được đưa trực tiếp vào trang; hiện phù hợp kho nội dung do người quản trị kiểm duyệt, nhưng cần xử lý riêng nếu mở tính năng nhập nội dung từ người dùng.
- Build có cảnh báo Vite về tùy chọn esbuild do plugin React sử dụng; chưa nâng cấp dependency trong đợt bổ sung nội dung.

## Mạch kiến thức lớp 11 đã sửa

| Unit | Chủ đề | Ngữ pháp |
|---|---|---|
| 1 | A Long and Healthy Life | Past simple vs. present perfect |
| 2 | The Generation Gap | must, have to, should |
| 3 | Cities of the Future | Stative verbs in continuous forms; linking verbs |
| 4 | ASEAN and Viet Nam | Gerunds as subjects and objects |
| 5 | Global Warming | Present/past participle clauses |
| 6 | Preserving Our Heritage | To-infinitive clauses |
| 7 | Education Options for School-leavers | Perfect gerunds; perfect participle clauses |
| 8 | Becoming Independent | Cleft sentences |
| 9 | Social Issues | Linking words and phrases |
| 10 | The Ecosystem | Compound nouns |

Mỗi Unit có khởi động, từ vựng/phát âm, ngữ pháp, đọc, nói, nghe, viết, giao tiếp/văn hóa hoặc CLIL, ôn tập/dự án. Language được chia thành hai phần để tương thích cấu trúc website nên có 9 phần; không có nghĩa SGK có 9 tiết bắt buộc. Thời lượng là gợi ý tự học.

## Writing lớp 12 đã bổ sung/chỉnh

| Unit | Dạng bài |
|---|---|
| 2 | Opinion essay: international festivals |
| 3 | Problem-solving report: green solutions |
| 4 | Line graph: urbanisation |
| 5 | Job application letter |
| 6 | Advantages/disadvantages essay: home robots |
| 7 | Pie chart: news sources |
| 8 | Problem-solving report: protecting tigers |
| 9 | CV |
| 10 | Article synthesising benefits/challenges of lifelong learning |

## Cách bảo trì và kiểm tra

Nguồn biên soạn: `scripts/global_success_11.py`, `scripts/global_success_12.py`. Chỉnh các tệp này trước; JSON là sản phẩm sinh ra. Chạy lại bộ sinh sẽ ghi đè đúng các bài trong phạm vi được ghi ở đầu script, vì vậy không chỉnh đồng thời JSON và nguồn biên soạn.

```sh
python scripts/build_global_success.py
npm run validate:content
npm run build
```

Validator kiểm tra 20 Unit/180 tham chiếu phần bài; 121 tệp được bộ sinh quản lý; ID/slug, cấu trúc câu hỏi, chỉ số đáp án, nguồn, trùng phần thân lớp 11, phạm vi Review và số từ bài mẫu. Đây là kiểm tra cấu trúc và một số lỗi nội dung có quy tắc, không thay thế giáo viên thẩm định chất lượng câu hỏi.

Kết quả kiểm tra trong phiên:

- Validator đạt: 20 Unit, 180 phần liên kết, 121 tệp quản lý, 575 khối bài tập (bao gồm bài luyện lặp để củng cố và bài tự luận; không phải 575 câu hỏi độc lập).
- `npm run build` đạt, xuất 1.393 trang.
- Chrome headless: làm đúng ba câu đọc sau trang văn bản được 3/3; nút nghe truyền đúng lời thoại cho TTS; hai trang biểu đồ có SVG và bảng; quiz nói hiển thị hai ô tự luận; 40 đường dẫn Parts 8–9 trả HTTP 200; trang biểu đồ tròn không tràn ngang ở chiều rộng 390px; không có lỗi JavaScript ở các trang đã thử.
- TTS được kiểm tra bằng nội dung truyền cho API trình duyệt, chưa đánh giá chất lượng âm thanh/giọng đọc trên từng thiết bị.

Giới hạn còn lại: Parts 1–6 lớp 12 Units 2–10 và các Review lớp 12 chưa được biên soạn lại toàn diện. Một số bài hiện có cùng chủ đề nhưng chưa trùng chính xác nhiệm vụ Book Map, chẳng hạn bài nghe hoặc bài đọc. Bộ mới là nền bài bổ trợ có thể học được; không tuyên bố toàn kho đã đầy đủ mọi từ vựng, bài tập, audio hoặc đính chính mới nhất của SGK.
