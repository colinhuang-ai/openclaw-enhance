---
title: 'Công bố đề Assignment cuối khóa'
summary: 'Đọc trước để biết đích đến sẽ được chấm điểm. Chưa phải lúc làm — chỉ đọc và bắt đầu nghĩ về app của bạn.'
---

> **Mở khóa sớm, chỉ đọc.** Đề này chiếm **40%** điểm cả khóa. Công bố ngay từ Week 1 để mọi lab bạn làm về sau đều là một mảnh ghép của chính dự án này, chứ không phải bài tập rời rạc.

## Đề bài

Bạn sẽ **thiết kế, xây dựng và vận hành một web/mobile app** bằng một **đội 5 agent OpenClaw** (BA → Architect → Developer → QA → DevOps/Docs), rồi **demo và bàn giao như một kỹ sư thật**.

App làm gì là **do bạn chọn** (item kế tiếp bạn sẽ nộp ý tưởng). Yêu cầu là nó đủ nhỏ để hoàn thành trong khóa, nhưng đủ thật để cần tới suy luận của agent — không phải thứ một workflow n8n đơn giản làm được.

## Hai giai đoạn nộp

| Giai đoạn | Nộp ở | Nội dung chính |
|---|---|---|
| **Giai đoạn 1** | Cuối Week 4 | Thiết lập 5 agent, shared artifacts, hand-off đầu tiên chạy được |
| **Giai đoạn 2** | Cuối Week 5 | Hoàn thiện app, QA theo acceptance criteria, hardening, backup, runbook + **demo** |

## Rubric sẽ chấm gì (bản rút gọn)

- **Sản phẩm chạy được** — app do 5 agent xây thực sự hoạt động.
- **Quy trình** — hand-off giữa các agent rõ ràng, có **approval gates** (điểm con người duyệt) hoạt động thật trong demo.
- **Architecture Justification** — bạn biện luận được *vì sao bài toán này cần agent* thay vì n8n hay công cụ khác (khung tư duy học ở Week 1).
- **Vận hành** — có hardening bảo mật, kiểm soát chi phí (model routing + hạn mức), backup & runbook.
- **Điểm cộng** — "Agent Reporter" (dựng ở Week 3) còn sống đến ngày demo và báo cáo đúng tiến độ.

## Mỗi lab là một mảnh ghép — bản đồ trước

| Bạn làm gì | Ở đâu | Ráp vào Assignment thế nào |
|---|---|---|
| Dựng hạ tầng + Telegram | Lab 1–2 (W1) | Nền để đội agent chạy |
| Agent BA + user stories | Lab 3 (W2) | Đầu vào cho thiết kế |
| Agent Reporter | Lab 4 (W3) | Điểm cộng demo |
| Thiết kế workflow 5 agent | ASM 1 (W4) | Bản thiết kế của app |
| Đội 5 agent + gates | Lab 5 (W4) | Bộ máy xây app |
| Routing, cost, backup | Lab 6–7 (W5) | Phần vận hành khi chấm |

## Việc của bạn ngay bây giờ

Chưa làm gì cả — chỉ **đọc và ghi nhớ đích đến**. Ở item kế tiếp, bạn sẽ nộp ý tưởng app cá nhân (5–10 dòng). Hãy để đề này định hình ý tưởng đó: chọn một app mà một đội 5 agent xây được và bạn demo được sau 5 tuần.
