---
title: 'Decision framework — trục Autonomy vs Determinism'
summary: 'Một ma trận hai trục giúp bạn chọn đúng loại công cụ cho bất kỳ bài toán nào — và biện luận được lựa chọn đó.'
---

> **Bài tự biên soạn.** Đây là công cụ tư duy bạn sẽ dùng lại ở *mọi* điểm phải chọn công cụ trong khóa — đặc biệt ở mục *Architecture Justification* của ASM 1. Đọc chậm phần ma trận.

## Vấn đề: "dùng AI" là một câu trả lời lười

Khi ai đó nói "làm cái này bằng AI đi", họ chưa quyết định gì cả. Có hàng chục cách "dùng AI", và chọn sai loại công cụ khiến bạn hoặc **trả quá nhiều tiền cho việc đơn giản**, hoặc **ép một việc phức tạp vào công cụ không đủ thông minh**. Ta cần một khung để chọn có cơ sở.

## Hai trục

Mọi bài toán tự động hóa nằm đâu đó trên hai trục:

- **Determinism (tính xác định)** — Cùng đầu vào có luôn cho cùng đầu ra không? Luật có rõ và cố định không? Càng xác định, càng nên dùng công cụ luật cứng.
- **Autonomy (mức tự chủ)** — Máy cần *tự quyết* bao nhiêu? Bài toán có phần mơ hồ, cần suy luận, tổng hợp, thích nghi theo tình huống không? Càng cần tự chủ, càng nghiêng về agent.

## Ma trận 4 nhóm

| | **Determinism cao** (luật rõ) | **Determinism thấp** (mơ hồ, cần suy luận) |
|---|---|---|
| **Autonomy thấp** (người điều khiển từng bước) | **① Workflow automation** — n8n, Make, Zapier | **② Coding agent** — Claude Code, Codex (người ngồi cạnh, agent lo phần khó) |
| **Autonomy cao** (máy tự chạy) | *(hiếm & nguy hiểm)* — tự động hóa cứng chạy nền không giám sát | **③ Autonomous agent** — OpenClaw: agent/đội agent tự chủ, chạy nền |

Nhóm thứ tư nằm ngoài trục vận hành: **④ Framework code-first** (LangGraph, v.v.) — bạn *tự lập trình* vòng đời agent bằng code. Trong khóa này chỉ **giới thiệu**, để bạn biết khi nào một dự án lớn cần xuống tới mức đó thay vì dùng nền tảng dựng sẵn như OpenClaw.

## Đọc ma trận thế nào

- **① Workflow automation** — "Khi có đơn hàng mới, thêm dòng vào Google Sheet và gửi Slack." Luật cứng, không cần suy nghĩ. Dùng agent ở đây là **đốt tiền vô ích**.
- **② Coding agent** — "Sửa bug này trong repo, thêm test." Cần thông minh nhưng bạn giám sát từng bước, phạm vi là code.
- **③ Autonomous agent** — "Mỗi sáng đọc phản hồi khách hàng, tổng hợp cái đáng lo, đề xuất hành động, hỏi tôi trước khi gửi email." Mơ hồ + chạy nền + cần phối hợp → **sân nhà của OpenClaw**.
- **Góc nguy hiểm** — tự chủ cao trên luật cứng mà không ai giám sát: dễ chạy sai hàng loạt. Nếu rơi vào đây, hãy thêm **con người vào vòng lặp** (chính là "ba vùng hành động" ở Week 2).

## Năm use case — bạn tự phân loại

Trước khi xem đáp án, tự đặt mỗi cái vào một nhóm:

1. Đồng bộ liên hệ giữa CRM và mailing list mỗi đêm.
2. Viết lại toàn bộ test của một module cũ trong repo.
3. Trợ lý theo dõi đối thủ: đọc tin ngành hằng ngày, tóm tắt cái đáng chú ý, cảnh báo khi có động thái lớn.
4. Gửi email nhắc hóa đơn khi quá hạn 7 ngày.
5. Một đội agent nhận yêu cầu mơ hồ của khách và tự xây một landing page.

<details>
<summary><b>Xem gợi ý đáp án</b></summary>

1. ① n8n — luật cứng, lặp lại.
2. ② Coding agent — cần thông minh, phạm vi repo, có giám sát.
3. ③ Autonomous agent — đọc hiểu + chạy nền + phán đoán "đáng chú ý".
4. ① n8n — điều kiện rõ ràng.
5. ③ Autonomous agent (đội) — mơ hồ, đa vai, cần phối hợp. Chính là Assignment cuối khóa.
</details>

## Cạm bẫy thường gặp

- **Dùng búa tạ đập ruồi.** Việc if-this-then-that mà gọi một agent LLM = chậm hơn, đắt hơn, khó đoán hơn. Nếu n8n làm được, để n8n làm.
- **Bắt workflow suy nghĩ.** Nhồi hàng chục nhánh if/else vào n8n để "giả vờ thông minh" — dấu hiệu bạn thật ra cần một agent.
- **Quên rằng có thể trộn.** Câu trả lời đúng thường không phải "chọn một", mà là "agent điều phối, workflow làm phần cứng" — xem bài kế tiếp.

## Áp dụng ngay cho dự án của bạn

Điền một câu cho app của bạn: *"Phần ___ của app cần agent vì nó ___ (mơ hồ / cần tổng hợp / phải thích nghi); phần ___ có thể để n8n vì nó ___ (luật rõ, lặp lại)."* Câu này là hạt nhân của **Architecture Justification** mà rubric sẽ chấm.
