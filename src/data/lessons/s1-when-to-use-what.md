---
title: 'When to Use What: OpenClaw vs Claude Code vs Cowork vs n8n'
summary: 'Bài trung tâm của Module: bốn công cụ, bốn vùng bài toán. Chọn sai công cụ là gốc rễ của lãng phí.'
---

> **Đây là nội dung trung tâm của Module 1.1** (nâng từ video phụ lên). Xem xong bài này bạn phải phân biệt được bốn công cụ và biết mỗi loại sinh ra để giải bài toán nào.

<div class="video-frame">
  <div class="play">▶</div>
  <b>Video (20:18) · Nguồn U1 — link sẽ được nhúng tại đây</b>
</div>

## Bốn công cụ, bốn "linh hồn" khác nhau

| Công cụ | Sinh ra để làm | Điểm mạnh |
|---|---|---|
| **n8n / Make** | Tự động hóa workflow theo luật cố định | Rẻ, ổn định, dễ đoán; nối API |
| **Claude Code** | Agent lập trình trong terminal/repo | Đọc–sửa code, chạy lệnh, giỏi kỹ thuật |
| **Cowork** | Cộng tác AI quanh tài liệu/công việc văn phòng | Gần người dùng nghiệp vụ, ít kỹ thuật |
| **OpenClaw** | Agent tự chủ chạy nền, đa agent, đa kênh | Chủ động, phối hợp team agent, sống 24/7 |

## Nguyên tắc chọn (bản mộc, sẽ hệ thống hóa ở bài kế)

- Việc **lặp lại, luật rõ, không cần suy nghĩ** → n8n.
- Việc **sửa code trong một repo cụ thể** → Claude Code.
- Việc **cần một đội agent tự chủ, chạy nền, ra quyết định** → OpenClaw.
- Và quan trọng: **chúng không loại trừ nhau** — OpenClaw có thể *điều phối* Claude Code, hay *gọi* một webhook n8n (xem bài "Orchestrator + Specialist").

## Câu hỏi tự vấn

Với **app bạn vừa nộp ý tưởng**: nếu bỏ agent đi và làm bằng n8n thuần, phần nào *vẫn làm được*, phần nào *gãy*? Phần gãy chính là lý do bạn cần agent — giữ câu trả lời cho mục *Architecture Justification* của ASM 1.

Bài đọc kế tiếp sẽ biến trực giác này thành một **ma trận quyết định** dùng được cho mọi bài toán về sau.
