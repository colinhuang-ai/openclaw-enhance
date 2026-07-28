---
title: 'Model landscape — Claude / GPT / Gemini / open-weight & OpenRouter'
summary: 'Bản đồ các họ model và nguyên tắc chọn: model mạnh cho quyết định, model rẻ cho việc lặp. OpenRouter như "một cửa" đa model.'
---

> **Bài tự biên soạn.** Bạn không cần thuộc bảng giá — giá thay đổi liên tục. Bạn cần một *bản đồ tinh thần* và một *nguyên tắc chọn* bền vững qua thời gian.

## Bốn họ model, một cách nghĩ

| Họ | Đặc điểm chung | Thường mạnh ở |
|---|---|---|
| **Claude** (Anthropic) | Suy luận dài, bám hướng dẫn, an toàn | Agent, viết & suy luận nhiều bước, tuân thủ lằn ranh đỏ |
| **GPT** (OpenAI) | Đa năng, hệ sinh thái rộng | Tổng quát, tooling phong phú |
| **Gemini** (Google) | Cửa sổ context lớn, đa phương thức | Xử lý tài liệu dài, ảnh/âm thanh |
| **Open-weight** (Llama, Qwen, Mistral...) | Tự host được, rẻ hoặc miễn phí bản quyền | Việc khối lượng lớn, riêng tư dữ liệu, chạy nội bộ |

> Đừng nhớ "model nào tốt nhất". Không có model tốt nhất — chỉ có **model đủ cho việc này với giá này**. Mỗi họ có nhiều tầng (mạnh/vừa/nhẹ).

## Nguyên tắc chọn (bền qua thời gian)

- **Model mạnh cho quyết định.** Chỗ agent phải suy luận nhiều bước, chốt kiến trúc, tổng hợp phức tạp → tầng cao.
- **Model rẻ cho việc lặp.** Phân loại, trích xuất, tóm tắt ngắn, việc chạy hàng loạt trong cron → tầng thấp/open-weight.
- **Riêng tư & khối lượng lớn → cân nhắc open-weight tự host.** Dữ liệu nhạy cảm không muốn gửi ra ngoài, hoặc chạy cực nhiều lần → self-host có thể rẻ và an toàn hơn.
- **Tối ưu sau, không tối ưu trước.** Bắt đầu bằng một model "đủ tốt" để chạy được, rồi *đo* xem chỗ nào tốn để hạ tầng — đừng đoán mò từ đầu.

## OpenRouter là gì và khi nào cần

**OpenRouter là một "cửa duy nhất" (single gateway) tới nhiều họ model.** Thay vì mỗi nhà cung cấp một API key, một SDK, một cách tính tiền, bạn nối qua OpenRouter và *đổi model chỉ bằng đổi tên* — Claude hôm nay, một open-weight rẻ ngày mai, không sửa code.

**Khi nào đáng dùng:**

- Bạn muốn **thử nhiều model** để tìm cái "đủ rẻ mà vẫn đạt" cho từng vai.
- Bạn muốn **mỗi agent một model khác nhau** (BA rẻ, Architect mạnh) mà không quản lý một mớ API key.
- Bạn muốn **dự phòng**: model chính lỗi/nghẽn thì tự chuyển sang model khác.

**Khi nào chưa cần:** nếu bạn chỉ dùng đúng một họ model và mọi thứ đang ổn — thêm một lớp trung gian là thêm phức tạp không cần thiết. Như mọi thứ trong khóa: *chỉ thêm khi có lý do rõ*.

## Đánh đổi cần biết

| Lựa chọn | Được | Mất |
|---|---|---|
| Model mạnh khắp nơi | Chất lượng cao, ít lỗi | Đắt, chậm; lãng phí ở việc dễ |
| Model rẻ khắp nơi | Rẻ, nhanh | Sai/ẩu ở việc khó, tốn công sửa |
| Trộn tầng theo vai (khuyến nghị) | Cân bằng chi phí/chất lượng | Cần thiết kế & đo lường |
| Qua OpenRouter | Linh hoạt, dễ đổi & dự phòng | Thêm một lớp, một điểm phụ thuộc |

## Áp dụng cho đội agent của bạn

Lấy 5 vai của dự án và điền một dòng mỗi vai: *"Vai ___ → tầng ___ vì công việc chủ yếu là ___."* Ví dụ: *"BA → tầng thấp/vừa vì chủ yếu viết user story theo khuôn; Architect → tầng cao vì phải cân nhắc đánh đổi kiến trúc."* Bảng này là bản nháp trực tiếp cho **Lab 6** — nơi bạn thật sự gán model cho từng agent và đặt hạn mức chi phí.
