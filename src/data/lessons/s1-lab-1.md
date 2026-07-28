---
title: 'Lab 1 — Dựng hạ tầng cho đội agent của dự án bạn'
summary: 'Cài đặt OpenClaw chạy thật và biện luận nơi chạy theo decision framework. Đây là nền cho toàn bộ Assignment cuối khóa.'
---

> **Lab 90 phút.** Khung dẫn: *"Hạ tầng này phục vụ đội 5 agent của dự án cuối khóa của tôi."* Mọi lựa chọn phải **biện luận được**, không chọn theo cảm tính.

## Mục tiêu

Kết thúc lab, bạn có: (1) OpenClaw chạy thật; (2) một quyết định *có lý lẽ* về nơi chạy; (3) một trang ghi chép hạ tầng mở đầu cho runbook cuối khóa.

## Điều kiện cần

- Đã xem: *Where to Run*, *4 Ways to Install*, và video cài đặt tương ứng (local hoặc VPS).
- Đã nộp ý tưởng app cá nhân (biết đội 5 agent của mình định làm gì).
- Có API key của model đã chọn ở Module 1.2.

## Các bước

**Bước 1 — Quyết định nơi chạy (có biện luận). ~15 phút**
Trả lời bằng văn bản, dùng đúng khung đã học:
- App của tôi có cần agent chạy nền 24/7 không? (→ nghiêng VPS nếu có)
- Dữ liệu có nhạy cảm không? Ngân sách tháng bao nhiêu?
- Kết luận: *"Tôi chọn ___ (local / VPS / Docker) vì ___."*

**Bước 2 — Cài đặt. ~40 phút**
Làm theo video cài đặt cho lựa chọn của bạn. Cài tới khi OpenClaw khởi động được và bạn qua onboarding.

**Bước 3 — Kiểm chứng "còn sống". ~10 phút**
Gửi một yêu cầu đơn giản qua giao diện và nhận phản hồi. Chụp màn hình làm bằng chứng.

**Bước 4 — Ghi chép hạ tầng. ~25 phút**
Tạo một trang `infrastructure.md` (mầm của runbook) ghi: nơi chạy + lý do, phiên bản đã cài, model/khóa dùng (KHÔNG ghi giá trị key, chỉ ghi *đã cấu hình*), cách khởi động lại, và một dòng "app này phục vụ đội 5 agent làm ___".

## Sản phẩm nộp (Deliverable)

1. Ảnh chụp OpenClaw chạy + một lần yêu cầu–phản hồi thành công.
2. Đoạn **biện luận nơi chạy** (5–8 dòng) theo decision framework.
3. File `infrastructure.md`.

## Checklist tự đánh giá

- [ ] OpenClaw khởi động và phản hồi được một yêu cầu.
- [ ] Quyết định nơi chạy có **lý lẽ** dựa trên Autonomy/Determinism + chi phí, không phải "vì tiện".
- [ ] Có ghi chép hạ tầng tái lập lại được.
- [ ] Tôi biết cách **khởi động lại** hệ thống nếu nó tắt.

## Lằn ranh an toàn (đọc trước khi làm)

- **Không** dán API key vào ảnh chụp hay file công khai. Key là bí mật — nếu lỡ lộ, thu hồi và tạo lại ngay.
- Nếu cài trên VPS: lab này **chỉ cài**, chưa bảo mật. Đừng để agent làm việc thật/nhạy cảm cho tới khi hoàn thành phần hardening ở Week 5.

## Nối tiếp

Lab 2 sẽ gắn kênh chỉ huy Telegram vào chính hạ tầng bạn vừa dựng.
