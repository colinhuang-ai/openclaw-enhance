---
title: 'Buổi mentor 1 (role-play) — Cài đặt & duyệt ý tưởng app'
summary: 'Thay cho buổi mentor live: một cuộc đối thoại mô phỏng. Mentor hỏi → bạn tự trả lời → mở phản hồi. Học chủ động, không ngồi nghe thụ động.'
---

> **Đây là format role-play thay cho buổi mentor trực tiếp.** Cách dùng: đọc câu hỏi của Mentor, **tự trả lời trong đầu hoặc ghi ra giấy trước**, rồi mới mở phần "Gợi ý trả lời" và "Mentor phản hồi". Đừng mở sớm — giá trị nằm ở chỗ bạn tự nghĩ trước.
>
> Cuộc đối thoại này đóng vai một mentor đang review học viên tên **Minh**, người làm app *"trợ lý tổng hợp phản hồi khách hàng cho quán cà phê"*. Hãy chiếu từng câu vào **chính dự án của bạn**.

---

## Phần 1 — Gỡ vướng cài đặt

**🧑‍🏫 Mentor:** "Chào Minh. Trước khi bàn ý tưởng, hạ tầng của em thế nào rồi? Em chạy OpenClaw ở đâu, và *vì sao* chọn chỗ đó?"

> **✍️ Lượt của bạn:** Trả lời cho dự án của *bạn* trước khi mở tiếp.

<details>
<summary><b>Gợi ý trả lời (Minh)</b></summary>

"Em chạy trên VPS ạ. Vì app của em có một agent điểm danh phản hồi khách *mỗi sáng*, kể cả khi em không mở máy — nên PC cá nhân không đủ, tắt máy là nó dừng."
</details>

<details>
<summary><b>🧑‍🏫 Mentor phản hồi</b></summary>

"Chuẩn — và điều anh thích là em **biện luận bằng nhu cầu 24/7**, chứ không phải 'VPS nghe pro hơn'. Đó đúng là tư duy của bài *Where to Run*. Một câu hỏi tiếp: em đã bảo mật VPS chưa? — *Chưa? Tốt, đừng vội.* Ở giai đoạn này chỉ cần nó chạy; phần đóng cổng, firewall để dành Week 5. Nhưng ghi vào việc-cần-làm ngay từ giờ, đừng để agent làm việc thật trước khi hardening."
</details>

**🧑‍🏫 Mentor:** "Có lỗi cài đặt nào em đang kẹt không?"

<details>
<summary><b>Tình huống thường gặp & cách mentor xử lý</b></summary>

- *"Em cài trên Windows, nó báo lỗi ở bước terminal."* → "Đây là chỗ vấp phổ biến nhất trên Windows. Em xem lại phần yêu cầu tiền đề (WSL/terminal) trong video — 8/10 lỗi Windows nằm ở đó. Gửi anh **đúng dòng lỗi**, đừng mô tả chung chung."
- *"Agent chạy nhưng không phản hồi Telegram."* → "Tách vấn đề: agent có sống không (thử trên dashboard)? Nếu sống mà Telegram im, vấn đề ở token/kết nối kênh — quay lại Bước 2 của Lab 2."

**Bài học chung:** khi báo lỗi cho mentor (hay cho chính agent), luôn kèm *thông báo lỗi chính xác* và *bạn đã thử gì*. Mô tả mơ hồ = phản hồi mơ hồ.
</details>

---

## Phần 2 — Duyệt ý tưởng app

**🧑‍🏫 Mentor:** "Giờ tới phần quan trọng. Em kể app của em trong một câu — và trả lời thẳng: **vì sao nó cần agent, chứ không phải một workflow n8n?**"

> **✍️ Lượt của bạn:** Đây chính là mục *Architecture Justification* của ASM 1. Tập trả lời ngay bây giờ.

<details>
<summary><b>Gợi ý trả lời (Minh)</b></summary>

"App gom review khách từ nhiều nguồn, phân loại, và mỗi tuần đề xuất hành động cho chủ quán. Nó cần agent vì phần *đọc hiểu văn bản tự do và tổng hợp 'tuần này khách phàn nàn gì nhiều nhất'* là suy luận — n8n gom được dữ liệu nhưng không tự rút ra kết luận đó."
</details>

<details>
<summary><b>🧑‍🏫 Mentor phản hồi</b></summary>

"Đúng trọng tâm. Em đã tách được **phần cần suy luận** (agent) khỏi **phần cơ khí** (gom dữ liệu — n8n làm tốt). Đó chính là pattern *Orchestrator + Specialist*: để agent lo phần tổng hợp, còn việc gom review từ 5 nguồn cứ giao n8n cho rẻ và ổn định. Đừng bắt agent tự đi cào từng nguồn — vừa đắt vừa dễ vỡ."
</details>

**🧑‍🏫 Mentor:** "Anh hơi lo một điều. App em nghe khá rộng. Nếu anh nói em chỉ có 5 tuần, em **cắt bớt** phần nào để vẫn demo được?"

<details>
<summary><b>Gợi ý trả lời & vì sao mentor hỏi vậy</b></summary>

**Trả lời tốt:** "Em sẽ làm trước với *một* nguồn review (ví dụ Google review), tổng hợp báo cáo tuần, gửi Telegram. Đa nguồn và email tự động để phase sau."

**Vì sao mentor hỏi:** Lỗi số 1 của học viên là **app quá to**. Rubric chấm *sản phẩm chạy được* và *demo được* — một app nhỏ hoàn chỉnh thắng một app lớn dang dở. Mentor đang tập cho bạn phản xạ *thu hẹp phạm vi*.
</details>

**🧑‍🏫 Mentor:** "Câu cuối. Trong app em, **điểm nào con người bắt buộc phải duyệt** trước khi agent hành động?"

<details>
<summary><b>Gợi ý trả lời (Minh) + Mentor phản hồi</b></summary>

**Minh:** "Trước khi gửi email tổng kết cho chủ quán — em muốn tự xem báo cáo trước khi nó đi ra ngoài."

**Mentor:** "Chính xác. *Gửi ra ngoài* gần như luôn là một lằn ranh đỏ. Em vừa tự tìm ra approval gate đầu tiên của mình mà chưa cần học bài đó — Week 2 sẽ cho em cách hiện thực nó tử tế. Ý tưởng của em **được duyệt**. Thu hẹp xuống một nguồn, và Week sau bắt đầu dựng agent BA."
</details>

---

## Bạn rời buổi mentor với 3 việc

1. **Chốt & thu hẹp** ý tưởng app xuống phạm vi demo được trong 5 tuần.
2. **Ghi "cần hardening"** vào việc-cần-làm nếu chạy trên VPS.
3. **Đánh dấu ít nhất 1 approval gate** trong app của bạn (thường là điểm "gửi/đăng/xóa ra ngoài").

> **Ghi chú cho người dạy:** format này nhúng thẳng vào LMS như một Reading tương tác (dùng `<details>` để giấu/hiện). Có thể biến mỗi câu hỏi thành một câu quiz chọn đáp án nếu muốn chấm điểm tự động — xem *Progress Test 1* để thấy biến thể chấm được.
