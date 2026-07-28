---
title: 'Quiz 1 — AI Agent, hệ sinh thái và decision framework'
summary: '10 câu, có 4 câu tình huống "chọn công cụ nào và vì sao". Tự làm trước, mở đáp án sau.'
---

> Trả lời trong đầu (hoặc ghi ra) trước khi mở đáp án. Câu tình huống mới là câu quan trọng — chúng đo tư duy, không đo trí nhớ.

## Phần A — Khái niệm

**1. Khác biệt cốt lõi giữa AI agent và chatbot là gì?**
A. Agent trả lời nhanh hơn · B. Agent có mục tiêu, có công cụ và có thể chủ động hành động · C. Agent luôn dùng model đắt hơn · D. Không có khác biệt

<details><summary>Đáp án</summary><b>B.</b> Chatbot đợi hỏi–đáp; agent có mục tiêu, gọi công cụ và hành động cả khi bạn không ngồi cạnh.</details>

**2. Trong khóa này, vai trò của OpenClaw là gì?**
A. Một model ngôn ngữ · B. Một trình soạn thảo code · C. Nền tảng để dựng và chạy agent (bộ nhớ, kênh, lịch, quyền gọi công cụ) · D. Một dịch vụ gửi email

<details><summary>Đáp án</summary><b>C.</b> OpenClaw là "nhà" cho agent — lo hạ tầng, không phải bản thân model.</details>

**3. Hai trục của decision framework là gì?**
A. Giá và tốc độ · B. Determinism (tính xác định) và Autonomy (mức tự chủ) · C. Online và offline · D. Model lớn và model nhỏ

<details><summary>Đáp án</summary><b>B.</b></details>

**4. "Framework code-first" như LangGraph nằm ở đâu trong khóa này?**
A. Công cụ chính · B. Chỉ giới thiệu, cho biết khi nào dự án lớn cần tự lập trình vòng đời agent · C. Thay thế OpenClaw · D. Dùng cho quiz

<details><summary>Đáp án</summary><b>B.</b></details>

## Phần B — Tình huống: chọn công cụ nào và vì sao

**5. "Mỗi khi có form đăng ký mới, thêm dòng vào Google Sheet và gửi thông báo Slack." Chọn gì?**
A. OpenClaw · B. n8n / Make · C. Claude Code · D. LangGraph

<details><summary>Đáp án</summary><b>B — n8n.</b> Luật cứng, lặp lại, không cần suy luận (Determinism cao, Autonomy thấp = nhóm ①). Dùng agent ở đây là đốt tiền vô ích.</details>

**6. "Đọc tin ngành mỗi sáng, tóm tắt cái đáng chú ý, cảnh báo khi đối thủ có động thái lớn." Chọn gì và vì sao?**
A. n8n vì nó gửi được thông báo · B. Claude Code vì nó thông minh · C. OpenClaw vì cần đọc hiểu + phán đoán "đáng chú ý" + chạy nền · D. Excel

<details><summary>Đáp án</summary><b>C — OpenClaw.</b> Mơ hồ (phải phán đoán cái gì "đáng chú ý") + chạy nền = autonomous agent (nhóm ③). n8n gom được tin nhưng không tự quyết cái nào quan trọng.</details>

**7. "Viết lại toàn bộ unit test cho một module cũ trong repo của bạn." Chọn gì?**
A. n8n · B. Claude Code / Codex · C. Cowork · D. OpenClaw chạy nền không giám sát

<details><summary>Đáp án</summary><b>B — Claude Code.</b> Cần thông minh nhưng phạm vi là code và bạn giám sát từng bước (nhóm ②). Nếu để trong một dự án lớn hơn, OpenClaw có thể *điều phối* Claude Code làm việc này (pattern Orchestrator + Specialist).</details>

**8. Một đội agent cần gửi báo cáo qua 5 kênh với định dạng cố định sau khi tổng hợp xong. Cách gọn nhất?**
A. Nhồi logic gửi 5 kênh vào prompt của agent · B. Agent tổng hợp (suy luận) rồi gọi một webhook n8n lo phần gửi 5 kênh · C. Bỏ bớt kênh · D. Dùng LangGraph viết lại từ đầu

<details><summary>Đáp án</summary><b>B.</b> Orchestrator + Specialist: agent lo phần cần suy luận, n8n lo phần lặp lại cố định. Rẻ hơn, dễ đoán hơn.</details>

## Phần C — Cạm bẫy

**9. Dấu hiệu bạn đang "dùng búa tạ đập ruồi" là gì?**
A. Dùng n8n cho việc lặp lại · B. Gọi một agent LLM cho việc if-this-then-that đơn giản · C. Dùng model rẻ · D. Đặt approval gate

<details><summary>Đáp án</summary><b>B.</b> Việc luật cứng mà gọi agent = chậm hơn, đắt hơn, khó đoán hơn.</details>

**10. Bạn thấy mình nhồi hàng chục nhánh if/else vào n8n để "giả vờ thông minh". Điều đó gợi ý gì?**
A. n8n hỏng · B. Bạn thật ra cần một agent · C. Cần thêm nhánh nữa · D. Cần model rẻ hơn

<details><summary>Đáp án</summary><b>B.</b> Khi luật hết "cứng" và bắt đầu cần phán đoán, đó là ranh giới chuyển từ workflow sang agent.</details>

---

**Tự chấm:** 8/10 trở lên là vững. Nếu sai câu tình huống (5–8), đọc lại bài *Decision framework* — đó là kỹ năng bạn sẽ dùng trong suốt khóa.
