# Sitemap, RSS và Google AdSense

Chạy `npm run build`, đưa nội dung `dist/` lên đường dẫn `/anh/`.

- Sitemap: https://lop12.com/anh/sitemap-index.xml
- RSS: https://lop12.com/anh/rss.xml
- RSS bài học: https://lop12.com/anh/rss/lessons.xml

Sitemap được tạo tự động, giữ bộ lọc loại trang quiz. Không gán ngày build
thành ngày sửa nội dung cho mọi trang. RSS lấy tối đa 50 bài đã xuất bản.
Ngày RSS hiện dựa trên thời gian sửa file nội dung; checkout mới có thể làm ngày thay đổi.

## Cấu hình AdSense

Mã publisher hiện có trong dự án là `ca-pub-4789233598401236`. Kiểm tra mã này
khớp tài khoản của chủ website trước khi triển khai. Có thể sao chép `.env.example`
thành `.env` và đổi `PUBLIC_ADSENSE_CLIENT`, sau đó build lại.

Script AdSense được tải một lần trong head của layout chung. Bật Auto ads cho
website trong tài khoản AdSense để dùng quảng cáo tự động. Nếu muốn dùng các
vị trí thủ công có sẵn, đặt `PUBLIC_ADSENSE_SLOT` bằng ID ad unit thực tế hoặc
truyền `slot` riêng cho component. Slot trống không tạo ad unit lỗi.
Đặt `PUBLIC_ADSENSE_CLIENT` rỗng để tắt tích hợp.

## Các bước ở hosting và tài khoản

1. Build sinh `dist/ads.txt`. Vì ứng dụng nằm ở `/anh/`, cần đưa dòng trong file
   này vào **https://lop12.com/ads.txt** ở gốc tên miền. Nếu file gốc đã có nội dung,
   thêm dòng còn thiếu, giữ nguyên các dòng khác. Chỉ `/anh/ads.txt` là chưa đủ.
2. Thêm `Sitemap: https://lop12.com/anh/sitemap-index.xml` vào robots.txt tại
   **https://lop12.com/robots.txt**, giữ các quy tắc hiện có của website chính.
   `public/robots.txt` trong dự án là bản tham khảo; `/anh/robots.txt` không thay
   thế robots.txt ở gốc tên miền.
3. Gửi sitemap trong Google Search Console của website.
4. Kiểm tra trạng thái website, ads.txt và bật Auto ads trong tài khoản AdSense.
   Cài script không đồng nghĩa website đã được Google duyệt hoặc có quảng cáo.

Tài liệu: https://support.google.com/adsense/answer/12171612
và https://support.google.com/adsense/answer/9274019

Kiểm tra website trực tiếp trong phiên này bị HTTP 403; chưa xác nhận được
nội dung trên hosting. Các thay đổi được thực hiện và kiểm tra ở dự án local.
