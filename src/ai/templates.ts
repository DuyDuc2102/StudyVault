export type TemplateId =
  | 'quiz-extract'
  | 'quiz-generate'
  | 'quiz-solve'
  | 'lesson-convert'
  | 'lesson-solve-exam';

export type TemplateOutput = 'svqf' | 'svlf';

export interface TemplateOption {
  key: string;
  label: string;
  type: 'select' | 'number' | 'boolean' | 'text';
  defaultValue: string | number | boolean;
  choices?: Array<{ value: string; label: string }>;
  min?: number;
  max?: number;
  placeholder?: string;
}

export interface PromptTemplate {
  id: TemplateId;
  version: number;
  output: TemplateOutput;
  outputVersion: 1 | 2;
  title: string;
  description: string;
  attachHint: string;
  options: TemplateOption[];
  render: (opts?: Record<string, string | number | boolean>) => string;
  example: string;
}

export const AGENT_PREAMBLE = `QUY TẮC LÀM VIỆC CHUNG:
- Đọc kỹ toàn bộ tài liệu đính kèm (mọi trang, bảng, công thức).
- KHÔNG bịa thông tin ngoài tài liệu. Khi không chắc, đánh dấu rõ ràng thay vì đoán.
- KHÔNG chèn dấu trích dẫn của giao diện chat như [cite: 1] hay 【4:0†nguồn】.
- Giữ nguyên tiếng Việt có dấu chuẩn Unicode NFC.`;

export function buildSpecSvqf(language = 'vi', batchSize = 80): string {
  return `ĐỊNH DẠNG ĐẦU RA: StudyVault Quiz Format (SVQF) v1, là JSON đặt trong MỘT khối \`\`\`json.

{
  "format": "studyvault.quiz",
  "version": 1,
  "title": "<tên bộ câu hỏi>",
  "language": "${language}",
  "sections": [
    {
      "key": "p1",
      "title": "<tên phần>",
      "questions": [
        {
          "n": 1,
          "type": "single",
          "stem": "<đề bài Markdown, công thức $...$>",
          "options": ["<phương án 1>", "<phương án 2>", "<phương án 3>", "<phương án 4>"],
          "answer": "B",
          "explanation": "<giải thích ngắn>",
          "lockOptions": false,
          "tags": ["chủ đề"],
          "difficulty": 1,
          "source": "tr. 1"
        }
      ]
    }
  ]
}

QUY TẮC SVQF:
- "type": "single" (mặc định, answer là MỘT chữ cái "A".."J"), "multiple" (mảng chữ cái), "true_false" (bỏ options, answer là true/false), "short_text" (bỏ options, answer là mảng đáp án chấp nhận).
- KHÔNG ghi tiền tố "A.", "B)" trong nội dung options.
- Đặt "lockOptions": true nếu có phương án kiểu "Cả A và B", "Tất cả đều đúng", "Không có đáp án đúng".
- Nếu chưa chắc chắn đáp án, thêm "confidence": "low" và "note": "<lý do>".
- Trong chuỗi JSON, viết \\\\ cho lệnh LaTeX (ví dụ "$\\\\frac{1}{2}$").
- Nếu nhiều hơn ${batchSize} câu: chia lô, mỗi lô là một khối \`\`\`json đầy đủ giữ nguyên "key" phần, cuối lô ghi "Còn tiếp — trả lời 'tiếp' để lấy lô sau", lô cuối ghi "HẾT".
- Ngoài khối \`\`\`json và dòng trạng thái lô, không viết gì thêm.`;
}

export function buildSpecSvlf(batchRule: string): string {
  return `ĐỊNH DẠNG ĐẦU RA: StudyVault Lesson Format (SVLF) v2, đặt trong MỘT khối mở bằng 4 dấu backtick (\`\`\`\`markdown) và đóng bằng 4 dấu backtick (\`\`\`\`).

\`\`\`\`markdown
---
format: studyvault.lesson
version: 2
title: "<tiêu đề bài học>"
summary: "<tóm tắt ngắn 1 câu>"
tags: [tu-khoa-1, tu-khoa-2]
layout: flow
---

## Phần 1. <tiêu đề mục>

Nội dung Markdown (GFM, bảng, danh sách, công thức $...$ / $$...$$, code fence có tên ngôn ngữ, sơ đồ \`\`\`mermaid flowchart TD).

> [!TIP]
> Ghi chú quan trọng hoặc mẹo ghi nhớ.

<details>
<summary>Xem đáp án / mở rộng</summary>

Nội dung ẩn.

</details>
\`\`\`\`

QUY TẮC SVLF:
- Front matter chỉ gồm 6 khoá: format, version (2), title, summary, tags, layout (flow | paged). Giá trị chứa "#" hoặc "[" đặt trong nháy kép.
- Không dùng heading cấp 1 (# ) trong thân bài; mục lớn dùng "## ", mục con dùng "### ".
- Khối câu hỏi nhúng (chỉ thêm khi được yêu cầu): đặt sát lề trái giữa hai dòng trống:
  :::quiz
  {"type":"single","stem":"...","options":["...","..."],"answer":"A","explanation":"..."}
  :::
- Dùng <!-- pagebreak --> khi cần ngắt trang in A4.
- Chia lô: ${batchRule}. Cuối lô ghi "Còn tiếp — trả lời 'tiếp' để lấy lô sau", lô cuối ghi "HẾT".`;
}

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'quiz-extract',
    version: 4,
    output: 'svqf',
    outputVersion: 1,
    title: 'Trích quiz có sẵn từ tài liệu',
    description: 'Chép trung thành câu hỏi trắc nghiệm từ đề cương, PDF, ảnh chụp sang SVQF JSON.',
    attachHint: 'Đính kèm file PDF / Word / ảnh chứa các câu hỏi trắc nghiệm.',
    options: [
      { key: 'language', label: 'Ngôn ngữ', type: 'select', defaultValue: 'vi', choices: [{ value: 'vi', label: 'Tiếng Việt' }, { value: 'en', label: 'English' }] },
      { key: 'batchSize', label: 'Số câu mỗi lô', type: 'number', defaultValue: 80, min: 10, max: 200 },
      { key: 'withExplanation', label: 'Kèm giải thích', type: 'boolean', defaultValue: false },
      {
        key: 'answerSource',
        label: 'Nguồn đáp án',
        type: 'select',
        defaultValue: 'doc',
        choices: [
          { value: 'doc', label: 'Chỉ lấy từ tài liệu' },
          { value: 'solve', label: 'Tự giải câu thiếu đáp án (đánh dấu low)' },
        ],
      },
    ],
    render(opts = {}) {
      const lang = String(opts.language ?? 'vi');
      const batch = Number(opts.batchSize ?? 80);
      const explain = opts.withExplanation ? 'Viết giải thích ngắn gọn (1–2 câu) cho mỗi câu.' : 'Không cần thêm giải thích nếu tài liệu không có.';
      const ans =
        opts.answerSource === 'solve'
          ? 'Lấy đáp án trong tài liệu; câu nào thiếu đáp án thì tự giải cẩn thận và ghi "confidence": "low" kèm "note".'
          : 'Lấy đúng đáp án ghi trong tài liệu.';
      return `${AGENT_PREAMBLE}

NHIỆM VỤ: Chép lại TOÀN BỘ câu hỏi trắc nghiệm trong tài liệu sang định dạng SVQF v1.
- Giữ nguyên đề, phương án, thứ tự phương án và số câu gốc.
- Không bỏ sót, không sáng tác thêm câu mới.
- Đáp án: ${ans}
- Giải thích: ${explain}

${buildSpecSvqf(lang, batch)}`;
    },
    example: `\`\`\`json
{
  "format": "studyvault.quiz",
  "version": 1,
  "title": "Đề mẫu trích xuất",
  "language": "vi",
  "sections": [
    {
      "key": "p1",
      "title": "Phần 1",
      "questions": [
        {
          "n": 1,
          "type": "single",
          "stem": "Thủ đô của Việt Nam là gì?",
          "options": ["TP. Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Huế"],
          "answer": "B",
          "source": "tr. 1"
        }
      ]
    }
  ]
}
\`\`\``,
  },
  {
    id: 'quiz-generate',
    version: 5,
    output: 'svqf',
    outputVersion: 1,
    title: 'Sinh quiz mới từ giáo trình',
    description: 'Tạo câu hỏi ôn tập bám sát bài giảng / slide / ghi chép chưa có câu hỏi.',
    attachHint: 'Đính kèm bài giảng, slide, PDF giáo trình hoặc dán nội dung lý thuyết.',
    options: [
      { key: 'count', label: 'Số câu cần tạo', type: 'number', defaultValue: 30, min: 5, max: 150 },
      {
        key: 'types',
        label: 'Loại câu hỏi',
        type: 'select',
        defaultValue: 'mixed',
        choices: [
          { value: 'single', label: 'Chỉ chọn một (single)' },
          { value: 'mixed', label: 'Đa dạng (single, multiple, true_false, short_text)' },
        ],
      },
      { key: 'focus', label: 'Trọng tâm (tuỳ chọn)', type: 'text', defaultValue: '', placeholder: 'VD: Chương 2, định lý và công thức' },
      { key: 'withExplanation', label: 'Kèm giải thích', type: 'boolean', defaultValue: true },
      { key: 'language', label: 'Ngôn ngữ', type: 'select', defaultValue: 'vi', choices: [{ value: 'vi', label: 'Tiếng Việt' }, { value: 'en', label: 'English' }] },
      { key: 'batchSize', label: 'Số câu mỗi lô', type: 'number', defaultValue: 60, min: 10, max: 200 },
    ],
    render(opts = {}) {
      const count = Number(opts.count ?? 30);
      const lang = String(opts.language ?? 'vi');
      const batch = Number(opts.batchSize ?? 60);
      const focus = String(opts.focus ?? '').trim() || 'Toàn bộ kiến thức trọng tâm trong tài liệu';
      const typesText =
        opts.types === 'single'
          ? 'Chỉ dùng loại "single" (4 phương án).'
          : 'Kết hợp "single" (~60%), "multiple" (~15%), "true_false" (~15%), "short_text" (~10%).';
      const explain = opts.withExplanation !== false ? 'Có giải thích ngắn gọn kèm trích dẫn vị trí.' : 'Không cần giải thích.';
      return `${AGENT_PREAMBLE}

NHIỆM VỤ: Soạn ${count} câu hỏi ôn tập chất lượng cao từ tài liệu đính kèm.
- Trọng tâm: ${focus}.
- Loại câu: ${typesText}
- Phân bố đáp án đúng đều giữa A/B/C/D, không dồn về một chữ cái.
- Giải thích: ${explain}
- Ghi "source" là chương/mục/trang chứa kiến thức.

${buildSpecSvqf(lang, batch)}`;
    },
    example: `\`\`\`json
{
  "format": "studyvault.quiz",
  "version": 1,
  "title": "Ôn tập kiến thức",
  "language": "vi",
  "sections": [
    {
      "key": "chuong_1",
      "title": "Chương 1",
      "questions": [
        {
          "n": 1,
          "type": "true_false",
          "stem": "Số nguyên tố nhỏ nhất là 2.",
          "answer": true,
          "explanation": "2 là số nguyên tố chẵn duy nhất và nhỏ nhất.",
          "difficulty": 1
        }
      ]
    }
  ]
}
\`\`\``,
  },
  {
    id: 'quiz-solve',
    version: 4,
    output: 'svqf',
    outputVersion: 1,
    title: 'Giải đề trắc nghiệm chưa có đáp án',
    description: 'Chép câu hỏi từ đề gốc, suy luận đáp án đúng và viết lời giải chi tiết.',
    attachHint: 'Đính kèm ảnh chụp hoặc file PDF đề thi trắc nghiệm chưa có đáp án.',
    options: [
      { key: 'language', label: 'Ngôn ngữ', type: 'select', defaultValue: 'vi', choices: [{ value: 'vi', label: 'Tiếng Việt' }, { value: 'en', label: 'English' }] },
      { key: 'batchSize', label: 'Số câu mỗi lô', type: 'number', defaultValue: 60, min: 10, max: 200 },
    ],
    render(opts = {}) {
      const lang = String(opts.language ?? 'vi');
      const batch = Number(opts.batchSize ?? 60);
      return `${AGENT_PREAMBLE}

NHIỆM VỤ: Chép toàn bộ câu hỏi trong đề trắc nghiệm đính kèm sang SVQF v1 và giải từng câu.
- Chép trung thành đề và phương án, giữ nguyên thứ tự gốc.
- Với mỗi câu, điền "answer" và "explanation" giải thích rõ lý do chọn đáp án.
- Câu nào mờ, thiếu dữ kiện hoặc có khả năng sai đề: ghi "confidence": "low" và "note" nêu rõ lý do.

${buildSpecSvqf(lang, batch)}`;
    },
    example: `\`\`\`json
{
  "format": "studyvault.quiz",
  "version": 1,
  "title": "Giải đề mẫu",
  "language": "vi",
  "sections": [
    {
      "key": "de_1",
      "title": "Đề 1",
      "questions": [
        {
          "n": 1,
          "type": "single",
          "stem": "Giá trị của $2^5$ là?",
          "options": ["10", "16", "32", "64"],
          "answer": "C",
          "explanation": "$2^5 = 2 \\\\times 2 \\\\times 2 \\\\times 2 \\\\times 2 = 32$."
        }
      ]
    }
  ]
}
\`\`\``,
  },
  {
    id: 'lesson-convert',
    version: 4,
    output: 'svlf',
    outputVersion: 2,
    title: 'Chuyển tài liệu thành bài học (SVLF)',
    description: 'Biến slide, giáo trình hoặc ghi chép thành bài học Markdown đẹp mắt, dễ đọc trên điện thoại.',
    attachHint: 'Đính kèm slide, PDF chương học hoặc ghi chép môn học.',
    options: [
      {
        key: 'style',
        label: 'Phong cách',
        type: 'select',
        defaultValue: 'summary',
        choices: [
          { value: 'faithful', label: 'Giữ sát nội dung gốc' },
          { value: 'summary', label: 'Tóm tắt trọng tâm ôn thi' },
          { value: 'explain', label: 'Giải thích kỹ kèm ví dụ' },
        ],
      },
      { key: 'withQuiz', label: 'Thêm câu hỏi :::quiz cuối mỗi mục', type: 'boolean', defaultValue: true },
      { key: 'withSelfCheck', label: 'Thêm mục Tự kiểm tra (<details>)', type: 'boolean', defaultValue: false },
      { key: 'batchSize', label: 'Số mục ## mỗi lô', type: 'number', defaultValue: 5, min: 1, max: 20 },
    ],
    render(opts = {}) {
      const styleMap: Record<string, string> = {
        faithful: 'Giữ sát nội dung gốc, chỉ chuẩn hoá định dạng Markdown, bảng và công thức.',
        summary: 'Tóm tắt súc tích ý chính để ôn thi; cuối mỗi mục ## có hộp > [!IMPORTANT] ghi ý cần nhớ.',
        explain: 'Giải thích cặn kẽ, thêm ví dụ dễ hiểu; kiến thức bổ sung ngoài tài liệu đặt trong > [!NOTE].',
      };
      const styleText = styleMap[String(opts.style ?? 'summary')] ?? styleMap.summary;
      const quizText = opts.withQuiz ? 'Cuối mỗi mục ## thêm 1–2 khối câu hỏi nhúng :::quiz (dạng single).' : 'Không thêm khối :::quiz.';
      const selfCheck = opts.withSelfCheck ? 'Cuối mỗi mục ## thêm ### Tự kiểm tra kèm đáp án trong <details>.' : 'Không cần mục Tự kiểm tra.';
      const batch = Number(opts.batchSize ?? 5);
      return `${AGENT_PREAMBLE}

NHIỆM VỤ: Chuyển tài liệu đính kèm thành bài học SVLF v2 dễ đọc trên điện thoại.
- Phong cách: ${styleText}
- Câu hỏi nhúng: ${quizText}
- Tự kiểm tra: ${selfCheck}
- Lưu đồ, sơ đồ khối vẽ bằng \`\`\`mermaid flowchart TD.

${buildSpecSvlf(`mỗi lô tối đa ${batch} mục ##, cắt ở đầu một mục ##`)}`;
    },
    example: `\`\`\`\`markdown
---
format: studyvault.lesson
version: 2
title: "Tóm tắt cấu trúc dữ liệu"
summary: "Ôn nhanh mảng, danh sách liên kết và cây nhị phân."
tags: [ctdl, on-thi]
layout: flow
---

## 1. Mảng và danh sách liên kết

| Cấu trúc | Truy cập ngẫu nhiên | Chèn đầu |
| --- | --- | --- |
| Mảng | $O(1)$ | $O(n)$ |
| Danh sách liên kết | $O(n)$ | $O(1)$ |

> [!TIP]
> Dùng mảng khi cần đọc nhanh theo chỉ số.
\`\`\`\``,
  },
  {
    id: 'lesson-solve-exam',
    version: 4,
    output: 'svlf',
    outputVersion: 2,
    title: 'Giải đề thi tự luận thành bài học',
    description: 'Biên soạn lời giải từng bước cho đề tự luận, hỗ trợ ẩn lời giải và chia trang A4.',
    attachHint: 'Đính kèm đề thi tự luận (PDF hoặc ảnh chụp).',
    options: [
      {
        key: 'detail',
        label: 'Mức độ chi tiết',
        type: 'select',
        defaultValue: 'full',
        choices: [
          { value: 'full', label: 'Chi tiết từng bước' },
          { value: 'brief', label: 'Ngắn gọn, đi thẳng đáp án' },
        ],
      },
      { key: 'hideSolution', label: 'Ẩn lời giải trong <details>', type: 'boolean', defaultValue: true },
      { key: 'layout', label: 'Chế độ trang', type: 'select', defaultValue: 'paged', choices: [{ value: 'paged', label: 'Chia trang A4 (paged)' }, { value: 'flow', label: 'Cuộn liền mạch (flow)' }] },
      { key: 'batchSize', label: 'Số câu mỗi lô', type: 'number', defaultValue: 5, min: 1, max: 20 },
    ],
    render(opts = {}) {
      const detail = opts.detail === 'brief' ? 'Ngắn gọn, nêu hướng giải chính và đáp số.' : 'Giải chi tiết từng bước, kiểm tra lại phép tính và code.';
      const hide = opts.hideSolution ? 'Đặt toàn bộ phần lời giải vào <details><summary>Xem lời giải</summary>...</details>.' : 'Hiển thị lời giải trực tiếp ngay dưới đề bài.';
      const layout = opts.layout === 'paged' ? 'Ghi layout: paged và ngăn cách giữa các đề bằng <!-- pagebreak -->.' : 'Ghi layout: flow.';
      const batch = Number(opts.batchSize ?? 5);
      return `${AGENT_PREAMBLE}

NHIỆM VỤ: Giải đề thi tự luận đính kèm và trình bày theo định dạng SVLF v2.
- Chép nguyên văn từng câu dưới heading "### Câu N. <tóm tắt ngắn>".
- Mức độ chi tiết: ${detail}
- Hiển thị lời giải: ${hide}
- Bố cục: ${layout}
- Kết thúc mỗi câu bằng hộp > [!IMPORTANT] ghi **Đáp án cuối:** rõ ràng.

${buildSpecSvlf(`mỗi lô tối đa ${batch} câu, cắt ở đầu ### Câu`)}`;
    },
    example: `\`\`\`\`markdown
---
format: studyvault.lesson
version: 2
title: "Lời giải đề thi mẫu số 1"
summary: "Giải chi tiết 2 câu tự luận."
tags: [de-thi, tu-luan]
layout: paged
---

## Đề thi mẫu số 1

### Câu 1. Tính tổng bình phương

**Đề bài.** Tính $S = 1^2 + 2^2 + \\dots + n^2$.

> [!IMPORTANT]
> **Đáp án cuối:** $S = \\frac{n(n+1)(2n+1)}{6}$
\`\`\`\``,
  },
];

export function getTemplateById(id: string): PromptTemplate | undefined {
  return PROMPT_TEMPLATES.find((t) => t.id === id);
}

export function buildInstructionsMarkdown(): string {
  return `# StudyVault · Hướng dẫn chung cho Trợ lý AI (v6)

> Cách dùng: Dán nội dung file này vào phần hướng dẫn (System / Custom Instructions / Project / Gem / GPT) của trợ lý AI bạn đang dùng, hoặc tải file này lên đầu cuộc trò chuyện.

${AGENT_PREAMBLE}

## Khi tôi nói X, hãy làm Y

| Lệnh ngắn | Việc cần làm |
| --- | --- |
| "trích quiz" | Trích nguyên văn câu hỏi trắc nghiệm từ tài liệu sang **SVQF v1** |
| "soạn N câu" | Sinh N câu trắc nghiệm mới từ tài liệu sang **SVQF v1** |
| "giải đề" | Giải đề trắc nghiệm chưa có đáp án sang **SVQF v1** |
| "làm bài học" | Chuyển tài liệu thành bài học **SVLF v2** |
| "giải đề tự luận" | Giải đề tự luận từng bước theo **SVLF v2** |

---

## 1. ${buildSpecSvqf('vi', 80)}

---

## 2. ${buildSpecSvlf('cắt ở ranh giới heading ## hoặc ###')}
`;
}
