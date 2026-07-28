---
title: 'Quiz 2 — Model thinking + mô hình triển khai'
summary: 'Gộp quiz 2 cũ + câu về model tiers. Đo tư duy chọn model và chọn nơi chạy.'
---

> Tự trả lời trước khi mở đáp án.

## Phần A — Tư duy chọn model

**1. "Chi phí thật của một agent" chủ yếu đến từ đâu?**
A. Một lần gọi model đầu tiên · B. Hàng nghìn lần gọi lặp lại khi agent chạy nền · C. Phí cài đặt · D. Giá VPS

<details><summary>Đáp án</summary><b>B.</b> Agent chạy cron có thể gọi model hàng trăm lần/ngày — chọn sai tầng ở bước lặp là rò rỉ tiền âm thầm.</details>

**2. Nguyên tắc ghép việc với tầng model đúng là:**
A. Mọi việc dùng model mạnh nhất · B. Mọi việc dùng model rẻ nhất · C. Quyết định quan trọng → tầng cao; việc lặp/đơn giản → tầng thấp · D. Chọn ngẫu nhiên

<details><summary>Đáp án</summary><b>C.</b> "Đủ cho việc này" là kỹ năng, không phải "càng mạnh càng tốt".</details>

**3. Vì sao KHÔNG nên nhớ "model nào tốt nhất"?**
A. Vì không được phép · B. Vì giá và thứ hạng thay đổi liên tục; đúng câu hỏi là "đủ cho việc này với giá này" · C. Vì mọi model như nhau · D. Vì chỉ có một model

<details><summary>Đáp án</summary><b>B.</b></details>

**4. OpenRouter giải quyết vấn đề gì?**
A. Làm model thông minh hơn · B. Là "một cửa" tới nhiều họ model — đổi model không cần sửa code, dễ dự phòng · C. Lưu trữ dữ liệu · D. Thay thế OpenClaw

<details><summary>Đáp án</summary><b>B.</b></details>

**5. Khi nào cân nhắc open-weight tự host?**
A. Luôn luôn · B. Khi dữ liệu nhạy cảm không muốn gửi ra ngoài, hoặc chạy khối lượng rất lớn · C. Không bao giờ · D. Chỉ khi học

<details><summary>Đáp án</summary><b>B.</b></details>

## Phần B — Mô hình triển khai

**6. Điểm yếu lớn nhất của việc chạy agent trên PC cá nhân là gì?**
A. Quá đắt · B. Tắt máy là agent "chết", không chạy nền 24/7 · C. Không cài được · D. Không bảo mật

<details><summary>Đáp án</summary><b>B.</b> Agent tự chủ có giá trị nhất khi chạy nền — PC cá nhân không đáp ứng được điều đó.</details>

**7. VPS phù hợp nhất khi:**
A. Chỉ học thử vài phút · B. Cần chạy nền 24/7, truy cập từ xa, ổn định · C. Không có internet · D. Không muốn trả phí

<details><summary>Đáp án</summary><b>B.</b> Đổi lại: tốn phí tháng và phải biết bảo mật (học ở Week 5).</details>

**8. Lợi thế an toàn của cách cài Docker sandbox là gì?**
A. Nhanh hơn · B. Cô lập agent khỏi phần còn lại của máy · C. Miễn phí · D. Không cần model

<details><summary>Đáp án</summary><b>B.</b> Cô lập là một mầm mống của tư duy trust boundary.</details>

**9. "Tối ưu sau, không tối ưu trước" nghĩa là gì khi chọn model?**
A. Không bao giờ tối ưu · B. Bắt đầu bằng model "đủ tốt" để chạy được, rồi ĐO chỗ nào tốn để hạ tầng · C. Luôn dùng model rẻ nhất · D. Đoán từ đầu rồi cố định

<details><summary>Đáp án</summary><b>B.</b></details>

**10. Với đội 5 agent, cách phân bổ model hợp lý là:**
A. Cả 5 dùng chung một model mạnh · B. Trộn tầng theo vai — vai cần suy luận sâu (Architect) tầng cao, vai làm việc khuôn mẫu (BA) tầng thấp · C. Mỗi agent một họ model khác nhau cho vui · D. Random

<details><summary>Đáp án</summary><b>B.</b> Đây chính là thứ bạn sẽ cấu hình ở Lab 6.</details>

---

**Tự chấm:** Sai câu nào, quay lại đúng bài tương ứng (*Model Tiers*, *Model landscape*, *Where to Run*).
