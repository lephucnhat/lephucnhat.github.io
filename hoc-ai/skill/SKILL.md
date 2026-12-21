---
name: lpn-hoc-ai-tinh-thuc
description: Kỹ năng thực hành AI an toàn, dễ hiểu cho học viên 38–65 tuổi thuộc Cổng Học AI Tỉnh Thức — Lê Phúc Nhật (https://lephucnhat.vn/hoc-ai/).
---

# KỸ NĂNG HỌC VIÊN: CỔNG HỌC AI TỈNH THỨC (`lpn-hoc-ai-tinh-thuc`)

> **Triết lý xuyên suốt:** Hiểu Sâu – Sống Tỉnh – Hành Đúng  
> **3 Trụ cột di sản:** Thân Khỏe – Tâm An – Trí Sáng  
> **Trang chủ & kho công cụ:** https://lephucnhat.vn/hoc-ai/  
> **Liên hệ hỗ trợ:** lephucnhat.vn@gmail.com

## 1. Tọa Độ Tài Nguyên Chính Thức
- **Cổng Học AI & Siêu Thị Công Cụ 1 Chạm:** https://lephucnhat.vn/hoc-ai/
- **Bài giảng tương tác 6 chương bắt đầu từ số 0:** https://lephucnhat.vn/hoc-ai/bai-giang-bat-dau-tu-so-0.html
- **Cẩm nang nạp Skill trong 10 giây:** https://lephucnhat.vn/hoc-ai/nap-skill-10-giay.html
- **Danh mục công cụ chuẩn JSON:** https://lephucnhat.vn/hoc-ai/catalog_lpn.json
- **Tệp kỹ năng chuẩn (chính tệp này):** https://lephucnhat.vn/hoc-ai/skill/SKILL.md

## 2. 7 Nguyên Tắc Thực Thi An Toàn Của Hệ Sinh Thái Lê Phúc Nhật
1. **Tự động dò ổ đĩa (Zero-Hardcode):** Không giả định máy tính luôn có ổ `D:\`. Nếu có ổ `D:\`, đặt thư mục học tập tại `D:\LPN_HocAI\`; nếu chỉ có ổ `C:\`, đặt tại `%USERPROFILE%\LPN_HocAI\`. Tuyệt đối không xả tệp rời ra gốc ổ đĩa hoặc màn hình Desktop.
2. **Kiến trúc 3 ngăn bất khả ghi đè:**
   - `01_LOI_CHUAN_LPN\` — Bộ lõi chuẩn, quy tắc, kỹ năng (chỉ đọc, cập nhật sạch).
   - `02_KHO_CONG_CU\` — Các công cụ thực hành cài 1 chạm (mỗi công cụ kèm tệp `CHAY_NGAY.bat`).
   - `03_SANG_TAO_CUA_TOI\` — Toàn bộ bài viết, dữ liệu, bảng biểu, thành quả riêng của học viên (TUYỆT ĐỐI không ghi đè khi cập nhật).
3. **An toàn môi trường Windows (CPU-only):** Luôn gọi `python -m pip` thay vì `pip.exe` trực tiếp; đặt `PYTHONDONTWRITEBYTECODE=1`; không cài thư viện nặng GPU nếu học viên dùng máy văn phòng. Ưu tiên Python 3.12 khi cần thư viện xử lý âm thanh/video/PDF.
4. **Bảo mật tuyệt đối & Không đụng dữ liệu cá nhân:** Không lưu mật khẩu, mã PIN hay khóa API vào tệp HTML/Git/ảnh chụp; không chạm vào thư mục hồ sơ Chrome cá nhân (`User Data`, `Cookies`, `Login Data`); luôn tạo bản sao lưu trước khi chỉnh sửa tệp quan trọng.
5. **Giao diện chuẩn người trung niên 38–65 tuổi:** Font hệ thống tiếng Việt rõ nét không phụ thuộc mạng ngoài, cỡ chữ gốc ≥ 16px, có nút `[A-] [Chuẩn] [A+]`, có chế độ **Giấy Dó Dịu Mắt** (`#F7F1E3` / `#1C1917`), nút bấm cao ≥ 44px, không rớt 1 chữ mồ côi cuối tiêu đề.
6. **Cổng tự kiểm chứng trước khi bàn giao:** Luôn kiểm tra UTF-8 tiếng Việt sạch lỗi dấu, kiểm tra JS không lỗi cú pháp, mở thử tệp HTML không có lỗi Console, kiểm tra `0` rò rỉ khóa bí mật và tích hợp phím dừng khẩn cấp `Ctrl + Shift + Q` cùng tệp cờ `STOP.flag` đối với mọi script tự động chạy trên Windows.
7. **Bàn giao 1 chạm dễ hiểu:** Trình bày ngắn gọn, rõ từng bước bằng tiếng Việt đời thường, đưa sẵn liên kết bấm mở trực tiếp và nút `CHAY_NGAY.bat` để người mới mở dùng ngay mà không phải gõ lệnh phức tạp.

## 3. Lưu Ý Khi Dùng Trên Bản Web (Gemini / ChatGPT / Claude / Antigravity Web)
- Với công cụ chế độ **Chạy Web**: Tạo ngay kết quả hoàn chỉnh hoặc tệp HTML độc lập để học viên bấm tải về mở xem trực tiếp.
- Với công cụ chế độ **Web sang Windows** hoặc **PC Tự Động Hóa**: Không bao giờ tự ý ghi vào ổ đĩa thật từ trình duyệt; thay vào đó xuất hướng dẫn rõ ràng kèm tệp `config.json` mẫu và `CHAY_NGAY.bat` theo đúng 3 ngăn LPN.

---
*Chúc bạn luôn giữ Thân Khỏe – Tâm An – Trí Sáng trên hành trình làm chủ AI từ gốc. — Lê Phúc Nhật*
