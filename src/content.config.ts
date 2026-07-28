import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Mỗi item của khóa học là một file .md trong src/data/lessons.
// Metadata điều hướng (session, unit, thứ tự, loại) nằm trong src/data/syllabus.ts
// để tập trung một chỗ; frontmatter ở đây chỉ giữ những gì thuộc về nội dung.
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/lessons' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
  }),
});

export const collections = { lessons };
