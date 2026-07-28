---
title: 'Bài nộp: Ý tưởng app cá nhân (5–10 dòng)'
summary: 'Chốt ý tưởng dự án sẽ theo bạn suốt khóa. Deadline: cuối Week 1. Mentor phản hồi ở Buổi mentor 1.'
---

> **Bài nộp bắt buộc — deadline cuối Week 1.** Đây là "hạt giống" của Assignment cuối khóa. Bạn không cần nộp bản hoàn hảo; bạn cần nộp một ý tưởng đủ rõ để mentor phản hồi và duyệt.

## Nộp gì

Một đoạn **5–10 dòng** trả lời đúng 5 câu sau. Đừng viết dài hơn — kỷ luật ngắn gọn là một phần của bài.

1. **App của tôi là gì?** (1 câu: ai dùng, giải quyết vấn đề gì)
2. **Vì sao nó cần agent** (chứ không phải một workflow n8n tự động hóa thuần)? — bạn sẽ có khung để trả lời sau bài *Decision framework*, cứ ghi phỏng đoán trước.
3. **Đội 5 agent sẽ chia việc thế nào?** (mỗi vai một dòng ngắn: BA làm gì, Architect làm gì...)
4. **Bước nào tôi đoán tốn token nhất**, và có thể dùng model rẻ ở đâu?
5. **Điểm nào con người phải duyệt** trước khi agent hành động? (ít nhất 1 điểm)

## Tiêu chí "đủ tốt để duyệt"

| Tiêu chí | Đạt khi |
|---|---|
| Vừa sức | Hoàn thành được trong 5 tuần, không phải một startup |
| Cần agent thật | Có phần cần *suy luận / tổng hợp / thích nghi*, không chỉ if-this-then-that |
| Chia được cho 5 vai | Hình dung được BA→Architect→Dev→QA→DevOps làm gì |
| Demo được | Cuối khóa có thứ để bật lên cho người khác xem |

## Mẫu tham khảo (bạn có thể phỏng theo, đừng chép)

> **App:** Trợ lý tổng hợp phản hồi khách hàng cho một quán cà phê — gom review từ nhiều nguồn, phân loại, gợi ý hành động tuần.
> **Cần agent vì:** phải *đọc hiểu và tổng hợp* văn bản tự do, phân loại linh hoạt — n8n gom được dữ liệu nhưng không suy luận được "tuần này khách phàn nàn gì nhiều nhất".
> **5 agent:** BA gom yêu cầu chủ quán → Architect thiết kế luồng thu thập & báo cáo → Dev dựng app → QA kiểm thử phân loại → DevOps deploy + viết hướng dẫn.
> **Tốn token nhất:** bước tổng hợp báo cáo tuần (model mạnh); phần gom & lọc thô dùng model rẻ.
> **Con người duyệt:** trước khi gửi email tổng kết cho chủ quán.

## Sau khi nộp

Mentor sẽ đọc và phản hồi ở **Buổi mentor 1** (role-play trong khóa này): góp ý phạm vi, cảnh báo nếu app quá to hoặc không thực sự cần agent, và duyệt để bạn chính thức bắt đầu dựng ở Week 2.
