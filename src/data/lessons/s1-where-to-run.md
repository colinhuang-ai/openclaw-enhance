---
title: 'Where to Run OpenClaw: PC, Dedicated Hardware, or VPS'
summary: 'Agent tự chủ cần "sống" ở đâu đó — và nơi bạn chọn quyết định nó có chạy được 24/7 hay không.'
---

<div class="video-frame">
  <div class="play">▶</div>
  <b>Video (12:41) · Nguồn U1 — link sẽ được nhúng tại đây</b>
</div>

## Mục tiêu bài này

Hiểu ba lựa chọn nơi chạy và đánh đổi của mỗi cái, để chọn có cơ sở cho *chính dự án của bạn* — không phải chọn theo cảm tính.

## Ba lựa chọn, ba đánh đổi

| Nơi chạy | Hợp khi | Đánh đổi |
|---|---|---|
| **PC cá nhân** | Học, thử nghiệm, agent chỉ chạy khi bạn bật máy | Rẻ, dễ bắt đầu · nhưng tắt máy là agent "chết", không chạy nền 24/7 |
| **Phần cứng riêng** (máy để bàn/mini-PC luôn bật) | Muốn chạy liên tục tại nhà, kiểm soát dữ liệu | Chạy 24/7, riêng tư · tốn điện, tự lo mạng & sự cố |
| **VPS** (máy chủ ảo thuê) | Cần chạy nền thật sự, truy cập từ xa, ổn định | 24/7, ổn định, có IP tĩnh · tốn phí tháng, phải biết bảo mật (Week 5) |

## Rút ra

- **Agent tự chủ có giá trị nhất khi chạy nền** — mà chạy nền thì PC cá nhân là điểm yếu (tắt máy = agent dừng). Vì thế nhiều dự án thật hướng tới VPS.
- **Không có lựa chọn "đúng" tuyệt đối** — có lựa chọn đúng *cho ràng buộc của bạn*: ngân sách, nhu cầu 24/7, độ nhạy dữ liệu.
- **Chọn nơi chạy là một quyết định kiến trúc** — bạn sẽ phải *biện luận* nó trong Lab 1, dùng đúng khung Autonomy/Determinism và câu hỏi chi phí đã học.

## Câu hỏi tự vấn cho dự án

App của bạn có cần agent chạy khi bạn ngủ không? (Ví dụ Agent Reporter điểm danh tiến độ mỗi sáng — có.) Nếu có, PC cá nhân sẽ không đủ. Giữ câu trả lời cho **Lab 1**, nơi bạn chọn local hay VPS *có biện luận*.
