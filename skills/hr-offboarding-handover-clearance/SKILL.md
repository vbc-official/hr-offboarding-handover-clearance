---
name: hr-offboarding-handover-clearance
description: >-
  Kích hoạt khi: Khi nhân viên nộp đơn xin nghỉ việc, hết hạn HĐLĐ không gia hạn hoặc bị chấm dứt HĐLĐ. Chuẩn hóa quy trình tiếp nhận nghỉ việc (Offboarding), kiểm soát bàn giao công việc - tài sản - công nợ, thu hồi quyền truy cập hệ thống CNTT kịp thời và thực hiện phỏng vấn nghỉ việc (Exit Interview). Đầu ra: Phiếu bàn giao liên phòng ban (Clearance Form: Quản lý - IT - Hành chính - Kế toán - HR).
---

# Quy trình nghỉ việc, bàn giao tài sản và thu hồi quyền hệ thống

> **Nhóm chuyên môn:** Nhân sự, Lao động, Lương & BHXH 2026 | **Repository:** `vbc-official/hr-offboarding-handover-clearance`

## 1. Khi nào kích hoạt
- Khi nhân viên nộp đơn xin nghỉ việc, hết hạn HĐLĐ không gia hạn hoặc bị chấm dứt HĐLĐ.
- Khi cần phối hợp chặt chẽ giữa các phòng ban (HR - Quản lý - IT - Admin - Kế toán) để không sót tài sản, dữ liệu hoặc công nợ.
- Khi cần thu thập dữ liệu nguyên nhân nghỉ việc thực chất qua Exit Interview.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Bộ luật Lao động 2019 (Điều 48 về trách nhiệm thanh toán và trả giấy tờ của các bên khi chấm dứt HĐLĐ trong 14 ngày làm việc).
- Luật Bảo vệ dữ liệu cá nhân 2025 và quy định nội bộ về an toàn thông tin (thu hồi quyền truy cập hệ thống).
- Bộ luật Dân sự 2015 và Điều 129 BLLĐ 2019 (trách nhiệm bồi thường thiệt hại, hoàn trả tài sản doanh nghiệp).

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin nhân sự nghỉ việc** | Họ tên, chức danh, phòng ban, ngày làm việc cuối cùng (Last Working Day - LWD). |
| **Danh mục tài sản và công cụ đã cấp** | Laptop, điện thoại, thẻ từ, chìa khóa, đồng phục, xe công ty, sim số. |
| **Danh sách tài khoản hệ thống CNTT** | Email công ty, VPN, ERP/CRM, GitHub/Cloud, tài khoản mạng xã hội/quảng cáo công ty. |
| **Tình trạng tạm ứng và công nợ** | Tiền tạm ứng công tác, khoản vay nhân viên, chi phí đào tạo cam kết (nếu có). |

## 4. Quy trình thực hiện từng bước
### Bước 1: Xác nhận ngày làm việc cuối và kích hoạt Checklist Offboarding
  - Gửi thông báo nội bộ đến các bộ phận liên quan (Quản lý, IT, Hành chính, Kế toán) ngay khi đơn nghỉ việc/quyết định chấm dứt được duyệt.
  - Thiết lập mốc thời gian bàn giao cụ thể trước ngày làm việc cuối cùng (LWD).

### Bước 2: Bàn giao công việc, hồ sơ và tài liệu chuyên môn
  - Nhân viên lập Biên bản bàn giao công việc: các dự án đang chạy, đầu mối khách hàng/đối tác, tài liệu lưu trữ, các công việc tồn đọng.
  - Người nhận bàn giao và Trưởng bộ phận ký xác nhận đã tiếp nhận đầy đủ.

### Bước 3: Thu hồi tài sản vật lý và đối chiếu công nợ tài chính
  - Bộ phận Hành chính/IT kiểm tra tình trạng vật lý của laptop, thiết bị, thẻ nhân viên, chìa khóa và ký Phiếu thu hồi tài sản.
  - Kế toán kiểm tra hoàn ứng, công nợ cá nhân để đưa vào bảng quyết toán lương cuối cùng.

### Bước 4: Thu hồi quyền truy cập hệ thống CNTT đúng thời điểm
  - Thực hiện khóa/thu hồi quyền truy cập email, VPN, hệ thống nội bộ, đổi mật khẩu tài khoản dùng chung ngay vào cuối giờ ngày LWD (hoặc ngay lập tức đối với trường hợp sa thải/rủi ro bảo mật cao).
  - Thiết lập chuyển tiếp email công việc sang người quản lý hoặc người nhận bàn giao.

### Bước 5: Phỏng vấn nghỉ việc (Exit Interview) và hoàn tất hồ sơ pháp lý
  - HR thực hiện Exit Interview để lắng nghe phản hồi khách quan về môi trường, quản lý, đãi ngộ.
  - Nhắc lại nghĩa vụ bảo mật thông tin (NDA), thanh toán lương cuối trong 14 ngày làm việc và trả sổ BHXH/chứng từ thuế.

## 5. Công thức & Quy tắc kiểm soát
- Nguyên tắc tách bạch: Trách nhiệm bàn giao tài sản là nghĩa vụ của NLĐ, nhưng doanh nghiệp KHÔNG được giữ lương quá 14 ngày làm việc hoặc giữ sổ BHXH để ép bàn giao (cần xử lý bồi thường dân sự/vật chất theo quy định nếu có thiệt hại).
- Quy tắc bảo mật Zero-Trust: Mọi tài khoản truy cập từ xa (VPN, Cloud, Email) phải được vô hiệu hóa trong vòng tối đa 2 giờ sau giờ làm việc cuối cùng.
- Thời hạn hoàn tất thanh toán và trả sổ BHXH: Trong vòng 14 ngày làm việc kể từ ngày chấm dứt HĐLĐ theo Điều 48 Bộ luật Lao động 2019.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Quên thu hồi quyền truy cập GitHub, Google Drive, tài khoản quảng cáo hoặc trang quản trị dẫn đến rủi ro rò rỉ hoặc phá hoại dữ liệu sau khi nghỉ việc.
- [!] Giữ lại toàn bộ lương tháng cuối hoặc không chịu chốt sổ BHXH cho nhân viên vì chưa ký xong giấy bàn giao (vi phạm Điều 48 BLLĐ 2019).
- [!] Không kiểm tra công nợ tạm ứng trước khi chi trả lương cuối kỳ.

### Checklist đầu ra bắt buộc
- [ ] Phiếu bàn giao liên phòng ban (Clearance Form: Quản lý - IT - Hành chính - Kế toán - HR).
- [ ] Biên bản bàn giao công việc và Biên bản thu hồi tài sản.
- [ ] Checklist thu hồi quyền truy cập hệ thống CNTT cho bộ phận IT.
- [ ] Bảng câu hỏi Phỏng vấn nghỉ việc (Exit Interview) và mẫu Báo cáo tổng hợp nguyên nhân nghỉ việc.
