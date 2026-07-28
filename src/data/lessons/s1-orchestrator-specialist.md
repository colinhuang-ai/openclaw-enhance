---
title: 'Pattern "Orchestrator + Specialist" — mix OpenClaw với công cụ khác'
summary: 'Câu trả lời cho "có mix được không?": có, và đây là cách. OpenClaw điều phối, công cụ chuyên biệt thực thi.'
---

> **Bài tự biên soạn.** Trả lời sớm câu hỏi ai cũng hỏi: *"OpenClaw có dùng chung với Claude Code, n8n... được không?"*. Có — và pattern để làm việc đó tên là **Orchestrator + Specialist**.

## Ý tưởng một câu

Đừng bắt một công cụ làm tất cả. Cho **một orchestrator (nhạc trưởng)** ra quyết định và điều phối, rồi giao từng việc cụ thể cho **specialist (nhạc công)** giỏi đúng việc đó.

Trong khóa này: **OpenClaw là orchestrator**. Nó hiểu mục tiêu, chia việc, giữ context, biết khi nào cần hỏi người. Còn việc chuyên môn thì nó *gọi ra ngoài*.

## Ba kiểu "mix" bạn sẽ gặp

| Kiểu | OpenClaw làm gì | Specialist là gì | Ví dụ |
|---|---|---|---|
| **Điều phối coding agent** | Nhận yêu cầu, chia task, review kết quả | Claude Code / Codex viết code | Đội 5 agent xây app: agent Developer *ủy thác* việc code nặng cho Claude Code |
| **Gọi workflow cứng** | Quyết định *khi nào* cần | n8n webhook làm phần lặp lại | Agent tổng hợp xong báo cáo → gọi webhook n8n để gửi qua 5 kênh |
| **Gọi công cụ / API** | Chọn công cụ, ghép kết quả vào suy luận | Web search, fetch, API dữ liệu | Agent Reporter fetch tin ngành rồi tự tổng hợp |

## Vì sao tách vai lại tốt hơn

- **Mỗi phần dùng đúng model/công cụ.** Nhạc trưởng cần thông minh (model mạnh); phần lặp lại giao cho công cụ rẻ/cứng. Đây chính là câu hỏi chi phí của khóa: *"bước này đáng bao nhiêu token?"*
- **Dễ thay thế.** Đổi n8n sang Make, đổi Claude Code sang Codex — orchestrator gần như không phải sửa.
- **Ranh giới rõ để kiểm soát.** Khi specialist là bên thứ ba (một skill lạ, một webhook), bạn biết chính xác *chỗ nào cần đặt lằn ranh đỏ và kiểm tra* — mầm mống của bài trust boundary ở Week 5.

## Một sơ đồ tinh thần

```
        Người dùng (Telegram)
               │
        ┌──────▼───────┐
        │  OpenClaw    │  ← orchestrator: hiểu, chia việc,
        │ (nhạc trưởng)│    giữ context, quyết định gọi ai
        └──┬───┬───┬───┘
           │   │   │
     ┌─────▼┐ ┌▼────┐ ┌▼──────────┐
     │Claude│ │ n8n │ │ Web / API │   ← specialists
     │ Code │ │hook │ │  tools    │
     └──────┘ └─────┘ └───────────┘
```

## Ranh giới cần nhớ (đừng lạm dụng)

- **Đừng mix vì "cho oách".** Mỗi specialist thêm vào là thêm một điểm hỏng và một ranh giới phải bảo vệ. Chỉ mix khi có lý do rõ.
- **Orchestrator giữ quyền quyết định, specialist chỉ thực thi.** Nếu bạn thấy mình nhồi logic quyết định vào n8n, ranh giới đã lệch.
- **Mọi thứ đi ra ngoài (gửi mail, gọi webhook có tác dụng phụ) đều là ứng viên cho một approval gate.** Ghi nhớ để dùng ở Week 4.

## Nối về dự án của bạn

Nhìn lại ý tưởng app: có phần nào bạn *không nên* bắt agent tự làm từ đầu, mà nên giao cho một specialist (một API sẵn có, một workflow n8n, Claude Code)? Đánh dấu nó. Ở ASM 1, sơ đồ hand-off của bạn sẽ đẹp và rẻ hơn nhiều nếu biết chỗ nào *ủy thác ra ngoài* thay vì tự cày.
