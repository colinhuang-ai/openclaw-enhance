// ============================================================================
// BRAIN ENGINEER — Backbone điều hướng của course reader.
// Thêm/bớt/sắp lại item chỉ cần sửa file này; nội dung nằm ở src/data/lessons/*.md
// ============================================================================

export type ItemType =
  | 'video'
  | 'reading'
  | 'quiz'
  | 'lab'
  | 'assignment'
  | 'test'
  | 'mentor'
  | 'submission'
  | 'demo';

export type Source = 'U1' | 'U2' | 'U4' | 'MỚI' | 'SỬA' | 'CHUYỂN' | '';

export interface Item {
  slug: string; // trùng tên file .md (không đuôi)
  title: string;
  type: ItemType;
  duration?: string; // ví dụ "20:00"
  source?: Source;
  note?: string; // ghi chú ngắn hiển thị dưới tiêu đề trong sidebar
}

export interface Unit {
  id: string; // "1.1"
  title: string;
  items: Item[];
}

export interface Session {
  id: number;
  title: string;
  axis: string; // Mindset / Skillset / Toolset
  subtitle: string;
  intro: string;
  outcome: string;
  units: Unit[];
}

export const RED_THREADS = [
  'Sơ đồ neo 5 agent: BA → Architect → Developer → QA → DevOps/Docs',
  'Ba vùng hành động: tự làm / làm rồi báo cáo / hỏi trước khi làm (human-in-the-loop)',
  'Câu hỏi chi phí: "bước này đáng bao nhiêu token, model tầng nào là đủ?"',
];

export const sessions: Session[] = [
  {
    id: 1,
    title: 'Mindset: Tư duy agent, bản đồ công cụ và đích đến',
    axis: 'Mindset',
    subtitle:
      'Agent là gì, khi nào dùng, dùng cái gì, chạy ở đâu, tốn bao nhiêu — và bạn sẽ xây gì trong khóa này.',
    intro:
      'Week mở màn trả lời câu hỏi "tại sao". Bạn thấy đích đến trước (một web app do 5 agent xây), rồi lùi lại học khung tư duy để chọn đúng công cụ, đúng model, đúng nơi chạy — và nhận đề dự án cá nhân sẽ theo bạn suốt khóa.',
    outcome:
      'Học viên biện luận được "app của tôi vì sao cần agent, chạy model gì, ở đâu"; hệ thống OpenClaw chạy thật, nói chuyện qua Telegram; ý tưởng dự án đã được mentor duyệt.',
    units: [
      {
        id: '1.0',
        title: 'Buổi demo mở đầu — "Xem đích đến trước khi xuất phát"',
        items: [
          { slug: 's1-demo-mo-dau', title: 'Demo web app do 5 agent xây (live) + sơ đồ neo', type: 'demo', duration: '30:00', source: 'MỚI', note: 'Cố ý để lộ 3 "vết sẹo"' },
          { slug: 's1-de-assignment', title: 'Công bố đề Assignment cuối khóa (đọc trước)', type: 'reading', duration: '20:00', source: 'CHUYỂN', note: 'Chuyển từ Tuần 3 lên' },
          { slug: 's1-nop-y-tuong', title: 'Nộp ý tưởng app cá nhân (5–10 dòng)', type: 'submission', duration: '30:00', note: 'Deadline cuối Week 1' },
        ],
      },
      {
        id: '1.1',
        title: 'AI Agent và bản đồ hệ sinh thái: khi nào dùng gì',
        items: [
          { slug: 's1-what-is-openclaw', title: 'What is OpenClaw?', type: 'video', duration: '3:56', source: 'U1' },
          { slug: 's1-when-to-use-what', title: 'When to Use What: OpenClaw vs Claude Code vs Cowork vs n8n', type: 'video', duration: '20:18', source: 'U1', note: 'Nội dung trung tâm của bài' },
          { slug: 's1-decision-framework', title: 'Decision framework — trục Autonomy vs Determinism', type: 'reading', duration: '20:00', source: 'MỚI' },
          { slug: 's1-orchestrator-specialist', title: 'Pattern "Orchestrator + Specialist" — mix OpenClaw với công cụ khác', type: 'reading', duration: '15:00', source: 'MỚI' },
          { slug: 's1-quiz-1', title: 'Quiz 1: AI Agent, hệ sinh thái và decision framework', type: 'quiz', duration: '15:00', source: 'SỬA' },
        ],
      },
      {
        id: '1.2',
        title: 'Tư duy chọn model và môi trường chạy',
        items: [
          { slug: 's1-model-tiers', title: 'Model Tiers & Real Costs', type: 'video', duration: '7:35', source: 'CHUYỂN', note: 'Chuyển từ Lesson 14' },
          { slug: 's1-model-landscape', title: 'Model landscape — Claude/GPT/Gemini/open-weight & OpenRouter', type: 'reading', duration: '20:00', source: 'MỚI' },
          { slug: 's1-where-to-run', title: 'Where to Run OpenClaw: PC, Dedicated Hardware, or VPS', type: 'video', duration: '12:41', source: 'U1' },
          { slug: 's1-4-ways-install', title: '4 Ways to Install OpenClaw: Local, Docker, Separate Device, VPS', type: 'video', duration: '6:24', source: 'U2' },
          { slug: 's1-quiz-2', title: 'Quiz 2: model thinking + mô hình triển khai', type: 'quiz', duration: '15:00', source: 'SỬA' },
        ],
      },
      {
        id: '1.3',
        title: 'Toolset: Cài đặt, gateway và kênh giao tiếp',
        items: [
          { slug: 's1-install-local', title: 'Installing OpenClaw Locally (Mac, Linux, Windows)', type: 'video', duration: '53:53', source: 'U1' },
          { slug: 's1-install-vps', title: 'How to Install OpenClaw on a VPS (Step-by-Step)', type: 'video', duration: '9:21', source: 'U2' },
          { slug: 's1-first-launch', title: 'First Launch & Onboarding', type: 'video', duration: '7:31', source: 'U1' },
          { slug: 's1-gateway-dashboard', title: 'The Gateway Dashboard — Full Walkthrough', type: 'video', duration: '28:25', source: 'U1' },
          { slug: 's1-connect-telegram', title: 'Connecting Telegram', type: 'video', duration: '9:45', source: 'U1' },
          { slug: 's1-lab-1', title: 'Lab 1: Dựng hạ tầng cho đội agent của dự án bạn', type: 'lab', duration: '90:00', source: 'SỬA' },
          { slug: 's1-lab-2', title: 'Lab 2: Kết nối kênh chỉ huy Telegram', type: 'lab', duration: '60:00', source: 'SỬA' },
          { slug: 's1-quiz-3', title: 'Quiz 3: cài đặt và môi trường', type: 'quiz', duration: '15:00' },
          { slug: 's1-quiz-4', title: 'Quiz 4: onboarding, gateway, channel', type: 'quiz', duration: '15:00' },
          { slug: 's1-mentor-1', title: 'Buổi mentor 1 (role-play): cài đặt + duyệt ý tưởng app', type: 'mentor', source: 'SỬA', note: 'Chuyển thành role-play text' },
          { slug: 's1-progress-test-1', title: 'Progress Test 1', type: 'test', note: 'Tổng hợp Week 1' },
        ],
      },
    ],
  },
];

// ---- Helpers ---------------------------------------------------------------

export interface FlatItem extends Item {
  session: Session;
  unit: Unit;
}

export function flatItems(): FlatItem[] {
  const out: FlatItem[] = [];
  for (const session of sessions) {
    for (const unit of session.units) {
      for (const item of unit.items) {
        out.push({ ...item, session, unit });
      }
    }
  }
  return out;
}

export function findBySlug(slug: string): FlatItem | undefined {
  return flatItems().find((i) => i.slug === slug);
}

export const TYPE_META: Record<ItemType, { label: string; icon: string }> = {
  demo: { label: 'Demo', icon: '▶' },
  video: { label: 'Video', icon: '▶' },
  reading: { label: 'Reading', icon: '❍' },
  quiz: { label: 'Quiz', icon: '✎' },
  lab: { label: 'Lab', icon: '⚙' },
  assignment: { label: 'Assignment', icon: '★' },
  test: { label: 'Test', icon: '◆' },
  mentor: { label: 'Mentor', icon: '☺' },
  submission: { label: 'Bài nộp', icon: '⇪' },
};
