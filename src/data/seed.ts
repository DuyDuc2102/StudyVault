import type { ProgressStore, VaultStore } from '../types/studyvault';

const NOW = new Date().toISOString();

export function createSeedVault(): VaultStore {
  return {
    version: 1,
    spaces: [
      {
        id: 'space_starter',
        slug: 'mau-khoi-dau',
        title: 'Mẫu khởi đầu · StudyVault',
        description:
          'Không gian mẫu giới thiệu đầy đủ các định dạng học tập: **Quiz trắc nghiệm** (đủ 4 dạng câu hỏi, KaTeX, giải thích), **Bài học Markdown** (công thức, lưu đồ Mermaid, callout, câu hỏi nhúng `:::quiz`) và **Tài liệu liên kết**.\n\nBạn có thể chỉnh sửa, xoá hoặc dùng **Nhập bằng AI** để thêm môn học riêng của mình.',
        color: 'indigo',
        icon: '📚',
        visibility: 'public',
        listed: true,
        status: 'published',
        createdAt: NOW,
        updatedAt: NOW,
      },
    ],
    items: [
      {
        id: 'item_sample_quiz',
        spaceId: 'space_starter',
        slug: 'quiz-mau-da-dang',
        type: 'quiz',
        title: 'Quiz mẫu · 4 dạng câu hỏi',
        summary: 'Minh hoạ câu chọn một, chọn nhiều, đúng/sai và trả lời ngắn có công thức KaTeX.',
        groupLabel: 'Luyện tập',
        order: 0,
        status: 'published',
        createdAt: NOW,
        updatedAt: NOW,
        quiz: {
          settings: {
            modes: 'both',
            defaultTimeMinutes: 15,
            showExplanationInExam: true,
            openBank: true,
          },
          sections: [
            {
              id: 'sec_basics',
              key: 'p1',
              title: 'Phần 1 · Kiến thức chung & Toán',
              description: 'Câu chọn một, chọn nhiều và câu có lockOptions.',
              questions: [
                {
                  id: 'q_1',
                  n: 1,
                  type: 'single',
                  stem: 'Đạo hàm của hàm số $f(x) = x^3 - 3x + 2$ là gì?',
                  options: [
                    { id: 'a', md: '$3x^2 - 3$' },
                    { id: 'b', md: '$x^2 - 3$' },
                    { id: 'c', md: '$3x^2 + 2$' },
                    { id: 'd', md: '$3x - 3$' },
                  ],
                  answer: 'a',
                  explanation: 'Áp dụng quy tắc $(x^n)\' = n x^{n-1}$ và đạo hàm hằng số bằng $0$: $f\'(x) = 3x^2 - 3$.',
                  difficulty: 1,
                  tags: ['giải tích', 'đạo hàm'],
                  source: 'Mẫu StudyVault',
                },
                {
                  id: 'q_2',
                  n: 2,
                  type: 'multiple',
                  stem: 'Những định dạng nội dung nào StudyVault hỗ trợ trực tiếp?',
                  options: [
                    { id: 'a', md: 'Quiz trắc nghiệm (`SVQF`)' },
                    { id: 'b', md: 'Bài học Markdown có KaTeX & Mermaid (`SVLF`)' },
                    { id: 'c', md: 'File PDF lưu cục bộ trong IndexedDB' },
                    { id: 'd', md: 'Video streaming HLS' },
                  ],
                  answer: ['a', 'b', 'c'],
                  explanation: 'StudyVault hỗ trợ 5 loại mục: `quiz`, `lesson`, `pdf`, `html` và `link`.',
                  difficulty: 1,
                  tags: ['studyvault'],
                },
                {
                  id: 'q_3',
                  n: 3,
                  type: 'single',
                  stem: 'Đặc điểm nào giúp chế độ **Thi thử** của StudyVault giống phòng thi hơn?',
                  options: [
                    { id: 'a', md: 'Đồng hồ đếm ngược và tự nộp khi hết giờ' },
                    { id: 'b', md: 'Ẩn đáp án cho tới khi nộp bài' },
                    { id: 'c', md: 'Cả A và B đều đúng' },
                    { id: 'd', md: 'Không có đáp án đúng' },
                  ],
                  answer: 'c',
                  lockOptions: true,
                  explanation: 'Câu này bật `lockOptions: true` nên thứ tự phương án luôn được giữ cố định kể cả khi bật trộn đáp án.',
                  difficulty: 1,
                  tags: ['studyvault'],
                },
              ],
            },
            {
              id: 'sec_mixed',
              key: 'p2',
              title: 'Phần 2 · Đúng/Sai & Trả lời ngắn',
              description: 'Ôn nhanh với câu đúng/sai và điền đáp án không phân biệt dấu.',
              questions: [
                {
                  id: 'q_4',
                  n: 1,
                  type: 'true_false',
                  stem: 'Với mọi số thực $a, b$, ta luôn có $(a + b)^2 = a^2 + b^2$.',
                  answer: false,
                  explanation: 'Thiếu hạng tử $2ab$. Công thức đúng là $(a + b)^2 = a^2 + 2ab + b^2$.',
                  difficulty: 1,
                  tags: ['đại số'],
                },
                {
                  id: 'q_5',
                  n: 2,
                  type: 'true_false',
                  stem: 'Thuật toán tìm kiếm nhị phân có độ phức tạp thời gian $O(\\log n)$ trên mảng đã sắp xếp.',
                  answer: true,
                  explanation: 'Mỗi bước loại bỏ một nửa không gian tìm kiếm nên số bước tối đa là $\\lceil \\log_2 n \\rceil$.',
                  difficulty: 2,
                  tags: ['thuật toán'],
                },
                {
                  id: 'q_6',
                  n: 3,
                  type: 'short_text',
                  stem: 'Định dạng JSON dùng để nhập bộ câu hỏi vào StudyVault viết tắt là gì?',
                  answer: ['SVQF', 'studyvault.quiz'],
                  explanation: 'SVQF = *StudyVault Quiz Format*.',
                  difficulty: 1,
                  tags: ['studyvault'],
                },
                {
                  id: 'q_7',
                  n: 4,
                  type: 'short_text',
                  stem: 'Kết quả của phép tính $\\sqrt{144} + 3$ là bao nhiêu?',
                  answer: ['15', 'mười lăm'],
                  explanation: '$\\sqrt{144} = 12$, cộng thêm $3$ bằng $15$.',
                  difficulty: 1,
                  tags: ['số học'],
                },
              ],
            },
          ],
        },
      },
      {
        id: 'item_sample_lesson',
        spaceId: 'space_starter',
        slug: 'bai-hoc-mau-svlf',
        type: 'lesson',
        title: 'Hướng dẫn sử dụng & Bài học mẫu (SVLF)',
        summary: 'Xem thử GFM, công thức KaTeX, lưu đồ Mermaid, callout, khối gập và câu hỏi nhúng.',
        groupLabel: 'Tài liệu',
        order: 1,
        status: 'published',
        createdAt: NOW,
        updatedAt: NOW,
        lesson: {
          layout: 'flow',
          tags: ['hướng dẫn', 'svlf', 'mermaid'],
          markdown: `## 1. StudyVault phiên bản cá nhân

Đây là bản **StudyVault** chạy hoàn toàn trên trình duyệt của bạn (**localStorage + IndexedDB**), không cần cài server hay VPS. Bạn có thể đăng thẳng lên GitHub Pages và dùng ngay trên máy tính hoặc điện thoại.

> [!TIP]
> Dùng nút **Sao lưu JSON** ở trang chủ để xuất toàn bộ không gian, câu hỏi, bài học và tiến độ học về máy định kỳ.

## 2. Công thức toán & Code

Phương trình bậc hai $ax^2 + bx + c = 0$ có nghiệm:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

Ví dụ đoạn mã tính tổng từ $1$ đến $n$:

\`\`\`ts
function sumTo(n: number): number {
  return (n * (n + 1)) / 2;
}
\`\`\`

## 3. Lưu đồ với Mermaid

\`\`\`mermaid
flowchart TD
  A(["Có tài liệu gốc"]) --> B["Mở Hướng dẫn AI / Nhập AI"]
  B --> C["Copy prompt + đính kèm file vào AI"]
  C --> D["Dán kết quả SVQF / SVLF về web"]
  D --> E{"Kiểm tra lỗi"}
  E -- "Có lỗi" --> F["Tạo prompt sửa lỗi"] --> C
  E -- "Hợp lệ" --> G(["Lưu & bắt đầu học"])
\`\`\`

## 4. Khối gập & Câu hỏi nhúng

<details>
<summary>Xem mẹo dùng phím tắt khi làm quiz</summary>

- Nhấn \`1\`–\`4\` hoặc \`A\`–\`D\` để chọn đáp án.
- Nhấn \`Enter\` hoặc \`→\` để sang câu tiếp, \`←\` để quay lại.
- Nhấn \`Ctrl+K\` để mở hộp nhảy nhanh tới câu hỏi bất kỳ.

</details>

:::quiz
{
  "type": "single",
  "stem": "Câu hỏi nhúng trực tiếp trong bài học: Đâu là định dạng dành cho bài học?",
  "options": ["SVQF", "SVLF", "CSV", "DOCX"],
  "answer": "B",
  "explanation": "SVLF là *StudyVault Lesson Format* (Markdown + front matter)."
}
:::

<!-- pagebreak -->

## 5. Chế độ in A4

Bấm nút **Trang A4** trên thanh công cụ bài học để tách nội dung theo các dấu \`<!-- pagebreak -->\` và in hoặc lưu ra file PDF đẹp mắt.

> [!NOTE]
> Mọi dữ liệu tài liệu PDF/HTML bạn tải lên được lưu trong **IndexedDB** của trình duyệt (hỗ trợ file lớn tới 50 MB).
`,
        },
      },
      {
        id: 'item_sample_link',
        spaceId: 'space_starter',
        slug: 'github-duyduc2102',
        type: 'link',
        title: 'Trang GitHub của DuyDuc2102',
        summary: 'Liên kết ngoài minh hoạ loại mục Link trong không gian.',
        groupLabel: 'Tài liệu',
        order: 2,
        status: 'published',
        url: 'https://github.com/DuyDuc2102',
        createdAt: NOW,
        updatedAt: NOW,
      },
    ],
  };
}

export function createEmptyProgress(): ProgressStore {
  return {
    version: 1,
    attempts: [],
    wrongBank: {},
    sessions: {},
    readingPositions: {},
    recent: [],
    unlockedSpaces: {},
  };
}
