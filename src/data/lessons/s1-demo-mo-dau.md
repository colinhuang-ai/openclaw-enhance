---
title: 'Demo mở đầu — Xem đích đến trước khi xuất phát'
summary: 'Một web app hoàn chỉnh được xây live bởi đội 5 agent. Bạn xem đích đến trước, rồi cả khóa học là hành trình đi tới đó.'
---

> **Đây là item mở màn cả khóa.** Bạn chưa cần hiểu từng bước — chỉ cần *thấy* một đội agent làm việc như một team phần mềm thật, và ghi nhớ ba "vết sẹo" mà chúng ta sẽ chữa suốt 5 tuần.

<div class="video-frame">
  <div class="play">▶</div>
  <b>Video demo (30:00) — link sẽ được nhúng tại đây</b>
  <div>Kịch bản chi tiết theo tài liệu "Buổi 0".</div>
</div>

## Bạn sẽ thấy gì trong 30 phút

Một yêu cầu duy nhất được gõ vào Telegram: *"Xây cho tôi một landing page cho sản phẩm X."* Sau đó, không phải một AI trả lời — mà là **một đội 5 agent** lần lượt vào việc theo **sơ đồ neo**:

```
BA  →  Architect  →  Developer  →  QA  →  DevOps/Docs
(hiểu       (thiết kế    (viết code)   (kiểm     (triển khai
 yêu cầu)    kiến trúc)                 thử)      + tài liệu)
```

- **BA** bóc yêu cầu thành user stories, hỏi lại vài câu khi thiếu thông tin.
- **Architect** chốt cấu trúc trang, chọn stack, chia task.
- **Developer** viết code từng phần.
- **QA** chạy thử, phát hiện một lỗi, trả ngược lại Developer.
- **DevOps/Docs** deploy và viết README.

Cuối video: một trang web **chạy thật**, kèm lịch sử bàn giao giữa các agent. Đây chính là hình mẫu bạn sẽ tự dựng lại ở Week 4 — và là app bạn sẽ "đọc hiểu từng dòng" khi xem lại video *Build a Landing Page with Sub-Agents*.

## Ba "vết sẹo" cố ý để lộ

Demo này **không** hoàn hảo. Chúng tôi cố ý giữ lại ba sự cố, vì mỗi cái là một chương của khóa học:

| Vết sẹo | Bạn thấy nó ở đâu trong demo | Chữa ở đâu |
|---|---|---|
| **Mất context** | Một agent "quên" ràng buộc đã thống nhất, làm lại từ đầu | Week 2 — thiết kế bộ nhớ, context, session |
| **Chi phí token** | Một bước đơn giản lại gọi model đắt, đốt token vô ích | Module 1.2 & Week 5 — model tiers, routing, hạn mức |
| **Tool call lỗi** | Một lần gọi công cụ thất bại, agent xử lý vụng | Week 5 — debug, recovery, hardening |

## Vì sao xem đích đến trước?

Vì học công cụ mà không thấy bức tranh lớn thì rất dễ lạc: bạn sẽ giỏi bấm nút nhưng không biết *khi nào nên bấm*. Khi đã thấy 5 agent phối hợp, mọi bài lẻ về sau đều có chỗ móc vào: "à, cái memory này là để agent đỡ quên như trong demo", "à, cái routing này là để không đốt token như trong demo".

## Ghi lại ngay (bạn sẽ cần ở bài nộp kế tiếp)

1. Trong demo, **con người can thiệp ở những điểm nào**? (Gợi ý: nhìn những lúc agent dừng lại hỏi.)
2. Nếu là **dự án của bạn**, đội 5 agent sẽ làm ra sản phẩm gì?
3. Bạn đoán bước nào **tốn token nhất**?

Giữ ba câu trả lời này — item kế tiếp bạn sẽ đọc đề Assignment cuối khóa, rồi nộp ý tưởng app cá nhân dựa đúng trên chúng.
