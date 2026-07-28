---
title: 'Model Tiers & Real Costs'
summary: 'Phần tư duy chọn model — đưa lên sớm. Model không phải "càng mạnh càng tốt", mà là "đủ cho việc này".'
---

> **Item chuyển vị trí** (từ Lesson 14 cũ lên đây). Phần *tư duy* chọn model học ngay bây giờ; phần *kỹ thuật* cấu hình routing để dành Week 5, khi bạn đã có hệ thống thật để áp lên.

<div class="video-frame">
  <div class="play">▶</div>
  <b>Video (7:35) · Nguồn U1 — link sẽ được nhúng tại đây</b>
</div>

## Ý chính

Model có nhiều **tầng (tier)**: tầng cao thông minh nhưng đắt và chậm; tầng thấp rẻ, nhanh, "đủ dùng" cho việc đơn giản. Chi phí thật của một agent không nằm ở một lần gọi, mà ở **hàng nghìn lần gọi lặp lại** khi nó chạy nền.

## Ba điều rút ra

- **Chi phí = số token × đơn giá tầng model.** Một agent chạy cron 24/7 có thể gọi model hàng trăm lần/ngày — chọn sai tầng ở bước lặp lại là rò rỉ tiền âm thầm.
- **Ghép việc với tầng.** Quyết định quan trọng → tầng cao. Việc lặp, phân loại, trích xuất đơn giản → tầng thấp. Đây là câu hỏi chi phí của cả khóa: *"bước này đáng bao nhiêu token, tầng nào là đủ?"*
- **"Đủ" là một kỹ năng.** Người mới mặc định dùng model mạnh nhất cho mọi thứ. Brain Engineer biết chỗ nào *cố tình* dùng model rẻ mà chất lượng vẫn đạt.

## Nối vào dự án

Nhìn 5 vai trong đội agent của bạn: vai nào cần "nghĩ sâu" (Architect quyết kiến trúc), vai nào chủ yếu làm việc khuôn mẫu (BA viết user story theo template)? Phác nhanh: vai nào tầng cao, vai nào tầng thấp. Ở **Lab 6 (Week 5)** bạn sẽ cấu hình đúng như phác thảo này. Bài đọc kế tiếp sẽ mở rộng bức tranh sang *các họ model khác nhau* và OpenRouter.
