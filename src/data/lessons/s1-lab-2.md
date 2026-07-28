---
title: 'Lab 2 — Kết nối kênh chỉ huy Telegram'
summary: 'Gắn Telegram vào hệ thống để ra lệnh và nhận báo cáo từ điện thoại. Đây là hạ tầng cho các approval gate sau này.'
---

> **Lab 60 phút.** Khung dẫn: Telegram là *kênh chỉ huy* của đội agent dự án bạn — nơi bạn ra lệnh, nhận báo cáo, và (về sau) **phê duyệt** trước khi agent làm việc quan trọng.

## Mục tiêu

Kết thúc lab: một kênh Telegram hoạt động hai chiều với OpenClaw — bạn gửi yêu cầu và nhận phản hồi ngay trên điện thoại.

## Điều kiện cần

- Đã hoàn thành Lab 1 (OpenClaw chạy được).
- Đã xem video *Connecting Telegram*.
- Có tài khoản Telegram trên điện thoại.

## Các bước

**Bước 1 — Tạo và lấy thông tin kết nối. ~15 phút**
Làm theo video để tạo bot/kênh Telegram và lấy token kết nối.

**Bước 2 — Gắn kênh vào OpenClaw. ~15 phút**
Cấu hình kênh trong Gateway Dashboard. Lưu token như một **bí mật**, không để lộ.

**Bước 3 — Kiểm thử hai chiều. ~15 phút**
- Gửi từ Telegram một yêu cầu đơn giản → nhận phản hồi.
- Kích một thông báo từ agent → nhận được trên Telegram.

**Bước 4 — Thử nghiệm "điểm dừng chờ người". ~15 phút**
Ra cho agent một yêu cầu và **yêu cầu nó hỏi lại bạn trước khi thực hiện** một bước nào đó (ví dụ: "trước khi gửi, hỏi tôi xác nhận"). Quan sát agent dừng và chờ. Đây là bản xem trước của **approval gate** — thứ bạn sẽ thiết kế bài bản ở Week 2 và 4.

## Sản phẩm nộp (Deliverable)

1. Ảnh chụp một đoạn hội thoại hai chiều qua Telegram (bạn ra lệnh → agent phản hồi).
2. Ảnh chụp một lần agent **dừng lại hỏi bạn** trước khi hành động.
3. Một dòng cập nhật vào `infrastructure.md`: kênh Telegram đã gắn (không ghi token).

## Checklist tự đánh giá

- [ ] Gửi lệnh từ Telegram và nhận phản hồi thành công.
- [ ] Nhận được thông báo do agent chủ động gửi.
- [ ] Quan sát được agent **dừng chờ xác nhận** ít nhất một lần.
- [ ] Token được giữ bí mật, không lộ trong ảnh/ghi chép.

## Lằn ranh an toàn

- Token Telegram = chìa khóa vào kênh chỉ huy. Lộ token có thể để người lạ điều khiển agent — giữ bí mật như mật khẩu.
- Chỉ kết nối kênh bạn kiểm soát. Đừng gắn agent vào nhóm chat công cộng ở giai đoạn này.

## Nối tiếp

Bạn giờ có hạ tầng + kênh chỉ huy. Hai quiz kế củng cố kiến thức, rồi **Buổi mentor 1** hỗ trợ gỡ vướng cài đặt và duyệt ý tưởng app của bạn.
