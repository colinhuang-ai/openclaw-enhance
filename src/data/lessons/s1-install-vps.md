---
title: 'How to Install OpenClaw on a VPS (Step-by-Step)'
summary: 'Cài lên máy chủ ảo để agent chạy nền 24/7. Con đường của những dự án thật.'
---

<div class="video-frame">
  <div class="play">▶</div>
  <b>Video (9:21) · Nguồn U2 — link sẽ được nhúng tại đây</b>
</div>

## Khi nào bạn cần bài này

Nếu ở bài *Where to Run* bạn kết luận app của mình **cần chạy nền 24/7** (ví dụ Agent Reporter điểm danh mỗi sáng), thì đây là con đường của bạn. Nếu đang học thử, có thể xem để biết trước rồi làm sau.

## Bạn sẽ có gì

- OpenClaw chạy trên một VPS, truy cập được từ xa.
- Hiểu quy trình: thuê VPS → kết nối SSH → cài đặt → chạy.

## Cảnh báo quan trọng

Một VPS là một máy tính **mở ra internet** — nghĩa là ai cũng có thể *thử* gõ cửa. Bài này mới cài; phần **đóng cổng, firewall, bảo mật SSH** sẽ học kỹ ở **Week 5** (video *VPS Security Guide*). Trước khi để agent làm việc thật trên VPS, đừng bỏ qua phần đó.

## Nối vào dự án

Nếu chọn VPS cho Lab 1, hãy ghi lại nhà cung cấp, cấu hình (RAM/CPU) và chi phí tháng — bạn sẽ cần dữ liệu này cho phần biện luận nơi chạy và cho runbook cuối khóa.
