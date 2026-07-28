---
title: 'Progress Test 1 — Tổng hợp Week 1'
summary: 'Bài kiểm tra tổng hợp Mindset: chọn công cụ, chọn model, chọn nơi chạy — và biện luận cho dự án của bạn.'
---

> **Bài test tổng hợp Week 1.** Gồm hai phần: trắc nghiệm (chấm được tự động) và một câu tự luận ngắn gắn với dự án cá nhân. Mốc qua: **7/10** phần trắc nghiệm + câu tự luận đạt yêu cầu.

## Phần A — Trắc nghiệm (10 câu)

**1.** Agent khác chatbot ở chỗ nào? → *có mục tiêu, có công cụ, chủ động hành động.*

**2.** Hai trục của decision framework? → *Determinism và Autonomy.*

**3.** "Gửi email nhắc hóa đơn khi quá hạn 7 ngày" thuộc nhóm nào? → *Workflow automation (n8n).*

**4.** "Đội agent nhận yêu cầu mơ hồ và tự xây landing page" thuộc nhóm nào? → *Autonomous agent (OpenClaw).*

**5.** Pattern để trộn OpenClaw với n8n/Claude Code tên là gì? → *Orchestrator + Specialist.*

**6.** "Chi phí thật" của agent đến chủ yếu từ đâu? → *hàng nghìn lần gọi lặp lại khi chạy nền.*

**7.** OpenRouter dùng để làm gì? → *một cửa tới nhiều model, đổi model không sửa code, dễ dự phòng.*

**8.** Điểm yếu của chạy agent trên PC cá nhân? → *tắt máy là agent dừng, không 24/7.*

**9.** Vì sao VPS cần bảo mật thêm? → *vì nó mở ra internet.*

**10.** "Agent dừng hỏi trước khi hành động" là khái niệm gì? → *approval gate / human-in-the-loop.*

<details>
<summary><b>Cách chấm phần A</b></summary>

Mỗi câu 1 điểm. Đây là các ý cốt lõi trải khắp Week 1 — nếu sai từ 4 câu trở lên, hãy quay lại các bài tương ứng trước khi sang Week 2. (Khi nhúng vào LMS, chuyển mỗi câu thành trắc nghiệm 4 lựa chọn để chấm tự động.)
</details>

## Phần B — Tự luận gắn dự án (bắt buộc)

Viết **một đoạn ~10 dòng** về app của bạn, trả lời đủ:

1. App làm gì và **vì sao cần agent** (dùng decision framework — Autonomy/Determinism).
2. Có phần nào nên **ủy thác cho specialist** (n8n / Claude Code / API) theo pattern Orchestrator + Specialist không?
3. **Nơi chạy** bạn chọn và lý do.
4. **Phân bổ model** sơ bộ cho vài vai (vai nào tầng cao, vai nào tầng thấp).
5. Ít nhất **một approval gate** trong app.

<details>
<summary><b>Rubric câu tự luận</b></summary>

| Tiêu chí | Đạt khi |
|---|---|
| Biện luận cần agent | Chỉ ra được phần *mơ hồ/cần suy luận*, không chỉ nói "vì AI xịn" |
| Nhận diện specialist | Tách được phần cơ khí có thể giao n8n/API (hoặc lý giải vì sao không cần) |
| Nơi chạy có lý lẽ | Gắn với nhu cầu 24/7 / dữ liệu / ngân sách |
| Tư duy chi phí | Có ít nhất một chỗ *cố ý* dùng model rẻ |
| An toàn | Đặt được ≥1 approval gate hợp lý (thường là điểm gửi/đăng/xóa ra ngoài) |

Đạt ≥4/5 tiêu chí là qua. Đoạn này chính là bản nháp đầu của *Architecture Justification* cho ASM 1 — giữ lại và tinh chỉnh dần.
</details>

---

**Hoàn thành Progress Test 1 nghĩa là:** bạn đã có tư duy Mindset đủ vững — biết *tại sao*, *dùng gì*, *chạy ở đâu*, *tốn bao nhiêu* — và một dự án cá nhân đã được định hình. Week 2 chuyển sang **Skillset**: thiết kế bộ não cho agent.
