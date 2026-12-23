# StudyVault · DuyDuc2102

Web học tập cá nhân chạy hoàn toàn trên trình duyệt (**React 19 + Vite 6 + TypeScript + Tailwind CSS 4**), không cần cài đặt server hay VPS. Toàn bộ không gian học tập, câu hỏi quiz, bài học và tiến độ được lưu trong **localStorage**, còn file PDF / HTML lớn (tới 50 MB) được lưu cục bộ trong **IndexedDB**.

## Tính năng chính

- **Không gian học tập (Spaces)**: phân nhóm tài liệu theo môn học, hỗ trợ mức truy cập công khai, riêng tư hoặc khoá mềm bằng mật khẩu (SHA-256).
- **Trình làm Quiz đầy đủ**:
  - Hỗ trợ 4 dạng câu hỏi: `single`, `multiple`, `true_false`, `short_text` (chấm không dấu, không phân biệt hoa thường).
  - Chế độ **Luyện tập** (biết ngay đúng/sai + giải thích) & **Thi thử** (đếm giờ, tự nộp khi hết giờ, ẩn đáp án tới khi nộp).
  - Hỗ trợ `lockOptions` (giữ thứ tự phương án), đánh dấu câu `⚑`, lưu phiên làm dở, kho câu sai, làm lại câu sai.
  - **Kho đáp án**: Đầy đủ / Chỉ đáp án / Thẻ lật, tìm kiếm không dấu, nhảy nhanh bằng `Ctrl+K`.
  - Phím tắt: `1`–`4` / `A`–`D` chọn đáp án, `Enter` / `→` câu tiếp, `←` câu trước, `Ctrl+K` nhảy câu.
- **Trình đọc & soạn Bài học (SVLF v2)**:
  - Hỗ trợ GFM (bảng, checklist), công thức toán **KaTeX**, sơ đồ **Mermaid** (tải lười), callout kiểu GitHub (`> [!TIP]`, `> [!WARNING]`...), khối `<details>` và **câu hỏi nhúng `:::quiz`**.
  - Mục lục tự động, thanh tiến độ đọc, chỉnh cỡ chữ, tìm trong bài, đọc to bằng Web Speech API.
  - Chế độ **Trang A4** (tách theo `<!-- pagebreak -->`) và nút **In / Lưu PDF**.
  - Chỉnh sửa Markdown trực tiếp với xem trước song song.
- **Tài liệu PDF, HTML & Link**:
  - Upload và xem PDF trực tiếp từ IndexedDB.
  - Chạy trang HTML tự chứa trong `<iframe sandbox="allow-scripts">`.
- **Trợ lý nhập liệu AI (`/import` & `/agent`)**:
  - Không gọi API trả phí: cung cấp sẵn 5 mẫu prompt chuẩn (`quiz-extract`, `quiz-generate`, `quiz-solve`, `lesson-convert`, `lesson-solve-exam`).
  - Tự bóc nhiều khối JSON/Markdown, **tự sửa lỗi single-backslash LaTeX** thường gặp của AI, kiểm tra schema bằng **zod**.
  - Nút **Sửa tự động** (bỏ tiền tố `A.`, bật `lockOptions`, dọn trích dẫn AI thừa, đổi `\(...\)` sang `$...$`, bổ sung `0,5`/`0.5`).
  - Sinh **prompt sửa lỗi** tự động để gửi lại AI khi còn lỗi chặn.
  - Hỗ trợ nhập thẳng dữ liệu cũ `window.QUIZ_DATA` **không dùng `eval`**.
  - Tải file hướng dẫn chung `studyvault-ai-instructions.md` cho mọi trợ lý AI.
- **Sao lưu / Khôi phục JSON** toàn bộ dữ liệu chỉ với 1 nút bấm.
- **Giao diện sáng / tối / theo máy** (chống nháy khi tải bằng `public/theme-init.js`), song ngữ **VI / EN**, tối ưu mobile (`375px`).

## Chạy local

Yêu cầu Node.js >= 20.

```bash
npm install
npm run dev       # mở http://localhost:5173
npm test          # chạy unit test Vitest
npm run build     # kiểm tra TypeScript và dựng bản production (dist/)
```

## Deploy lên GitHub Pages

Repo có sẵn workflow `.github/workflows/deploy.yml`. Sau khi đẩy code lên nhánh `main`:

1. Vào **Settings → Pages** của repo `DuyDuc2102/StudyVault`.
2. Ở mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Đợi workflow chạy xong, trang web sẽ hoạt động tại `https://duyduc2102.github.io/StudyVault/`.

## Kiểm thử định dạng

File test [formats.test.ts](src/formats/__tests__/formats.test.ts) kiểm tra:

- Bóc JSON đa lô và sửa escape LaTeX.
- Schema SVQF v1, phát hiện lỗi/cảnh báo, tự sửa và sinh prompt sửa lỗi.
- Chuyển đổi an toàn `window.QUIZ_DATA`.
- Schema SVLF v2, front matter, heading, pagebreak và `:::quiz`.
- Toàn bộ 5 mẫu prompt AI không còn biến `{{...}}` và ví dụ đầu ra qua schema.
- Chuẩn hoá tiếng Việt và chấm điểm cho cả 4 loại câu hỏi.
