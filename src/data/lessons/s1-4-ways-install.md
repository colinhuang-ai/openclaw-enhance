---
title: '4 Ways to Install OpenClaw: Local, Docker, Separate Device, or VPS'
summary: 'Bốn cách cài — bản đồ nhanh trước khi vào cài thật ở Module 1.3.'
---

<div class="video-frame">
  <div class="play">▶</div>
  <b>Video (6:24) · Nguồn U2 — link sẽ được nhúng tại đây</b>
</div>

## Mục tiêu

Nắm nhanh bốn con đường cài đặt để biết mình sẽ đi đường nào ở Lab 1 — không lạc khi bắt tay vào cài.

## Bốn cách

| Cách | Ý nghĩa | Hợp khi |
|---|---|---|
| **Local** | Cài thẳng lên máy bạn | Học, thử nhanh |
| **Docker sandbox** | Chạy trong container cô lập | Muốn sạch sẽ, dễ xóa làm lại, cô lập rủi ro |
| **Separate device** | Một thiết bị riêng luôn bật | Chạy nền tại nhà |
| **VPS** | Máy chủ ảo trên cloud | Chạy nền 24/7, truy cập từ xa |

## Rút ra

- **Docker sandbox** đáng chú ý về mặt an toàn: nó *cô lập* agent khỏi phần còn lại của máy — một mầm mống của tư duy trust boundary (Week 5).
- Bốn cách này ánh xạ gần đúng vào ba "nơi chạy" ở bài trước; điểm mới là *cách đóng gói* (trực tiếp vs container).
- Bạn không phải chọn vĩnh viễn — nhiều người **học ở local, rồi chuyển lên VPS** khi cần chạy thật.

## Chuẩn bị cho Lab 1

Ghi lại: máy của bạn là Windows/Mac/Linux? Bạn định học ở local hay lên thẳng VPS? Bạn đã dùng Docker bao giờ chưa? Ba câu này quyết định đường đi trong hai Module tới.
