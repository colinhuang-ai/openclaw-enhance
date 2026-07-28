# BRAIN ENGINEER — Course Reader (Astro)

App tĩnh chứa nội dung khóa học "Brain Engineer — Tư duy, quy trình và triển khai AI Agent (với OpenClaw)".
Dựng bằng [Astro](https://astro.build). Build ra HTML tĩnh, publish ở bất kỳ đâu (Netlify, Vercel, GitHub Pages, Cloudflare Pages...).

## Chạy & build

```bash
npm install      # cài lần đầu
npm run dev      # xem thử tại http://localhost:4321
npm run build    # build ra thư mục dist/ (HTML tĩnh)
npm run preview  # xem thử bản build
```

## Publish (chọn 1)

- **Netlify/Vercel/Cloudflare Pages:** trỏ vào repo này, build command `npm run build`, thư mục xuất bản `dist`.
- **GitHub Pages:** push `dist/` hoặc dùng GitHub Action của Astro.
- Đổi `site` trong `astro.config.mjs` sang domain thật trước khi publish.

## Cấu trúc nội dung

```
src/
├── data/
│   ├── syllabus.ts          # BACKBONE: sessions → units → items (thứ tự, loại, thời lượng, nguồn)
│   └── lessons/*.md         # NỘI DUNG: mỗi item 1 file .md (tên file = slug trong syllabus.ts)
├── pages/
│   ├── index.astro          # Trang tổng quan
│   └── [...slug].astro      # Trang từng bài học (tự sinh từ lessons)
├── components/Sidebar.astro # Điều hướng
├── layouts/CourseLayout.astro
└── styles/global.css        # Giao diện (hỗ trợ sáng/tối tự động)
```

## Thêm / sửa một bài

1. Tạo file `src/data/lessons/<slug>.md` với frontmatter `title` + (tuỳ chọn) `summary`.
2. Khai báo item đó vào đúng session/unit trong `src/data/syllabus.ts` (đặt `slug` trùng tên file).
3. Thứ tự bài = thứ tự trong `syllabus.ts`. Prev/Next tự động theo thứ tự này.

## Quy ước hiển thị

- **Video:** dùng block `<div class="video-frame">…</div>` làm chỗ nhúng link (điền `<iframe>` sau).
- **Role-play / quiz:** dùng `<details><summary>…</summary>…</details>` để giấu/hiện đáp án.
- **Nguồn:** `U1/U2/U4` = Udemy gốc · `MỚI/SỬA/CHUYỂN` = trạng thái biên soạn (hiện dưới dạng badge).

## Tình trạng

- ✅ **Session 1** — biên soạn đầy đủ (24 item).
- ⏳ Session 2–5 — chờ duyệt Session 1 rồi biên soạn tiếp.
