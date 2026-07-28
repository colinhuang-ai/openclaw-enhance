// @ts-check
import { defineConfig } from 'astro/config';

// Static site — build ra HTML tĩnh để publish ở bất kỳ đâu (Netlify, Vercel, GitHub Pages...).
export default defineConfig({
  site: 'https://brain-engineer.example.com',
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
