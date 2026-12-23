window.CKTCC1_EXAMS_DATA = [
  // ==================== ĐỀ ÔN TẬP SỐ 1 ====================
  {
    id: "de1",
    label: "Đề số 1",
    title: "Đề ôn tập số 1 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^3 + 3xy - 3$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = x - 2y + 5$ với điều kiện $x^2 + y^2 = 5$ và hàm Lagrange $L(x; y) = x - 2y + 5 + \\lambda(5 - x^2 - y^2)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (2xy)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = x^2,\\; y = x$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = x^3 + 3x - 3,\\; x \\in \\mathbb{R}$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = 11$, tức $(f^{-1})'(11)$, bằng",
        options: ["$-\\dfrac{1}{15}$", "$\\dfrac{1}{16}$", "$\\dfrac{1}{15}$", "$\\dfrac{1}{366}$"],
        correctIndex: 2,
        solution: "Giải $f(x_0) = 11 \\iff x_0^3 + 3x_0 - 14 = 0 \\Rightarrow x_0 = 2$. Có $f'(x) = 3x^2 + 3 \\Rightarrow f'(2) = 15$. Vậy $(f^{-1})'(11) = \\frac{1}{f'(2)} = \\frac{1}{15}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = 5t + 2 \\\\ y = 3te^{t^2} \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = 1$ là",
        options: ["$\\dfrac{9e}{5}$", "$9e$", "$45e$", "$-\\dfrac{9e}{5}$"],
        correctIndex: 0,
        solution: "Ta có $x'(t) = 5$ và $y'(t) = 3e^{t^2} + 6t^2 e^{t^2} = 3(1 + 2t^2)e^{t^2}$. Tại $t = 1$: $y'(1) = 9e$, $x'(1) = 5 \\Rightarrow y'(x) = \\frac{y'(1)}{x'(1)} = \\frac{9e}{5}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 3 của hàm số $f(x) = e^{-x}$ tại $x = 0$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx 1 - x + \\dfrac{1}{2}x^2 - \\dfrac{1}{6}x^3$",
          "$f(x) \\approx 1 + x + \\dfrac{1}{2}x^2 + \\dfrac{1}{6}x^3$",
          "$f(x) \\approx 1 - x + x^2 - x^3$",
          "$f(x) \\approx 1 - x + \\dfrac{1}{2}x^2 + \\dfrac{1}{6}x^3$"
        ],
        correctIndex: 0,
        solution: "Từ khai triển Maclaurin $e^u \\approx 1 + u + \\frac{u^2}{2!} + \\frac{u^3}{3!}$, thay $u = -x$ ta được $e^{-x} \\approx 1 - x + \\frac{1}{2}x^2 - \\frac{1}{6}x^3$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 2 của hàm số $f(x) = \\sqrt{x}$ tại $x = 4$, giá trị gần đúng của $\\sqrt{4,1}$ là",
        options: ["$2,025000$", "$2,025156$", "$2,024688$", "$2,024844$"],
        correctIndex: 3,
        solution: "Có $f(4) = 2$, $f'(x) = \\frac{1}{2\\sqrt{x}} \\Rightarrow f'(4) = \\frac{1}{4}$, $f''(x) = -\\frac{1}{4x^{3/2}} \\Rightarrow f''(4) = -\\frac{1}{32}$. Vậy $\\sqrt{4,1} \\approx 2 + \\frac{1}{4}(0,1) - \\frac{1}{64}(0,1)^2 = 2 + 0,025 - 0,00015625 \\approx 2,024844$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y' + 2y = -2$ thỏa điều kiện đầu $y(0) = 3$ là",
        options: ["$y = 4e^{2x} - 1$", "$y = -1 + 2e^{-2x}$", "$y = -1 + 4e^{-2x}$", "$y = 3e^{-2x}$"],
        correctIndex: 2,
        solution: "PTVP tuyến tính bậc 1 có nghiệm tổng quát $y = -1 + Ce^{-2x}$. Thay $y(0) = 3 \\Rightarrow -1 + C = 3 \\Rightarrow C = 4$. Vậy $y = -1 + 4e^{-2x}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_1^{+\\infty} \\dfrac{dx}{x^2}$ có giá trị là",
        options: ["$1$", "Tích phân phân kỳ", "$2$", "$\\dfrac{1}{2}$"],
        correctIndex: 0,
        solution: "$I = \\lim_{b\\to+\\infty} \\left[-\\frac{1}{x}\\right]_1^b = \\lim_{b\\to+\\infty} \\left(1 - \\frac{1}{b}\\right) = 1$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{\\pi/4} \\dfrac{1 + \\tan^2 x}{\\tan^4 x}\\,dx$ bằng",
        options: [
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{3}\\left(1 - \\dfrac{1}{\\tan^3 a}\\right)$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{4}\\left(\\dfrac{1}{\\tan^4 a} - 1\\right)$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{3}\\left(\\dfrac{1}{\\tan^3 a} - 1\\right)$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{5}\\left(\\dfrac{1}{\\tan^3 a} + 1\\right)$"
        ],
        correctIndex: 2,
        solution: "Đặt $u = \\tan x \\Rightarrow du = (1 + \\tan^2 x)\\,dx$. Khi đó $\\int_a^{\\pi/4} u^{-4}\\,du = \\left[-\\frac{1}{3u^3}\\right]_{\\tan a}^1 = \\frac{1}{3}\\left(\\frac{1}{\\tan^3 a} - 1\\right)$. Lấy giới hạn khi $a \\to 0^+$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_1^{+\\infty} \\dfrac{5x^2 + 3x\\sqrt{x^3} + 2}{x^3\\sqrt{x^2 + 1}}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^3}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^{\\frac{3}{2}}}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^{\\frac{7}{2}}}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x}$"
        ],
        correctIndex: 1,
        solution: "Khi $x \\to +\\infty$, tử số tương đương $3x^{5/2}$, mẫu số tương đương $x^4$. Do đó hàm dưới dấu tích phân tương đương $\\frac{3x^{5/2}}{x^4} = \\frac{3}{x^{3/2}}$, cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{dx}{x^{3/2}}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3y^2 + 3x)\\,dx + (3x^2 + 3y)\\,dy$",
          "$df(x; y) = (3x^2 + 3y)\\,dx + (3y^2 + 3x)\\,dy$",
          "$df(x; y) = (3x^2 + 3y)\\,dx - (3y^2 + 3x)\\,dy$",
          "$df(x; y) = (3x^2 - 3y)\\,dx + (3y^2 - 3x)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Ta có $f'_x = 3x^2 + 3y$ và $f'_y = 3y^2 + 3x$, nên $df(x; y) = (3x^2 + 3y)\\,dx + (3y^2 + 3x)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(0; -1),\\; M_2(0; 1)$",
          "$M_1(-1; 0),\\; M_2(1; 0)$",
          "$M_1(0; 0),\\; M_2(-1; -1)$",
          "$M_1(0; 0),\\; M_2(1; 1)$"
        ],
        correctIndex: 2,
        solution: "Giải hệ $\\begin{cases} 3x^2 + 3y = 0 \\\\ 3y^2 + 3x = 0 \\end{cases} \\iff \\begin{cases} y = -x^2 \\\\ x(x^3 + 1) = 0 \\end{cases}$, suy ra $M_1(0; 0)$ và $M_2(-1; -1)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại điểm $(-1; -1)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(0; 0)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(-1; -1)$",
          "Hàm số đã cho không có cực trị"
        ],
        correctIndex: 0,
        solution: "Có $A = 6x,\\; B = 3,\\; C = 6y$. Tại $(0;0)$: $\\Delta = -9 < 0$ (không là cực trị). Tại $(-1;-1)$: $A = -6 < 0,\\; C = -6,\\; \\Delta = 36 - 9 = 27 > 0$, nên hàm đạt cực đại tại $(-1; -1)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(1; 2),\\; M_2(-1; -2)$",
          "$M_1(1; -2),\\; M_2(-1; -2)$",
          "$M_1(-2; 1),\\; M_2(2; -1)$",
          "$M_1(1; -2),\\; M_2(-1; 2)$"
        ],
        correctIndex: 3,
        solution: "Giải $L'_x = 1 - 2\\lambda x = 0,\\; L'_y = -2 - 2\\lambda y = 0 \\Rightarrow y = -2x$. Thế vào $x^2 + y^2 = 5 \\Rightarrow 5x^2 = 5 \\Rightarrow x = \\pm 1$. Được $M_1(1; -2)$ ($\\lambda = \\frac{1}{2}$) và $M_2(-1; 2)$ ($\\lambda = -\\frac{1}{2}$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = -2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -2\\lambda dx^2 - 2\\lambda dy^2$",
          "$d^2L(x; y) = 2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -\\lambda dx^2 - \\lambda dy^2$"
        ],
        correctIndex: 1,
        solution: "Ta có $L''_{xx} = -2\\lambda$, $L''_{xy} = 0$, $L''_{yy} = -2\\lambda$, do đó $d^2L(x; y) = -2\\lambda dx^2 - 2\\lambda dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại $(1; -2)$ và $(-1; 2)$",
          "Hàm số đã cho đạt cực đại tại $(1; -2)$ và đạt cực tiểu tại $(-1; 2)$",
          "Hàm số đã cho đạt cực đại tại $(1; -2)$ và $(-1; 2)$",
          "Hàm số đã cho đạt cực tiểu tại $(1; -2)$ và đạt cực đại tại $(-1; 2)$"
        ],
        correctIndex: 1,
        solution: "Tại $(1; -2)$ có $\\lambda = \\frac{1}{2} \\Rightarrow d^2L = -(dx^2 + dy^2) < 0$ (cực đại). Tại $(-1; 2)$ có $\\lambda = -\\frac{1}{2} \\Rightarrow d^2L = dx^2 + dy^2 > 0$ (cực tiểu)."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_1^3 dy \\int_0^2 (3x^2 - y)\\,dx$ có giá trị là",
        options: ["$16$", "$-8$", "$48$", "$8$"],
        correctIndex: 3,
        solution: "Tích phân trong: $\\int_0^2 (3x^2 - y)\\,dx = [x^3 - xy]_0^2 = 8 - 2y$. Tích phân ngoài: $\\int_1^3 (8 - 2y)\\,dy = [8y - y^2]_1^3 = (24 - 9) - (8 - 1) = 8$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_{-1}^1 dx \\int_{x^2}^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^{x^2} f(x, y)\\,dy$",
          "$I = \\int_0^1 dy \\int_{y^2}^y f(x, y)\\,dx$",
          "$I = \\int_0^1 dx \\int_{x^2}^x f(x, y)\\,dy$"
        ],
        correctIndex: 3,
        solution: "Giao điểm của $y = x^2$ và $y = x$ là $x = 0$ và $x = 1$. Trên $[0, 1]$ ta có $x^2 \\le x$, nên $I = \\int_0^1 dx \\int_{x^2}^x f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$\\dfrac{1}{6}$", "$\\dfrac{1}{24}$", "$-\\dfrac{1}{12}$", "$\\dfrac{1}{12}$"],
        correctIndex: 3,
        solution: "$I = \\int_0^1 dx \\int_{x^2}^x 2xy\\,dy = \\int_0^1 x[y^2]_{x^2}^x\\,dx = \\int_0^1 (x^3 - x^5)\\,dx = \\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^1 dy \\int_0^y f(x, y)\\,dx$, ta được",
        options: [
          "$I = \\int_0^y dx \\int_0^1 f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^1 f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_0^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_1^x f(x, y)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Miền lấy tích phân là $0 \\le x \\le y \\le 1$. Đổi thứ tự ta được $0 \\le x \\le 1$ và $x \\le y \\le 1$, tức $I = \\int_0^1 dx \\int_x^1 f(x, y)\\,dy$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L \\dfrac{x + 3y}{\\sqrt{1 + 4y}}\\,dl$, với $L$ là cung có phương trình $y = x^2,\\; 1 \\le x \\le 2$.",
        options: ["$\\dfrac{19}{2}$", "$\\dfrac{17}{2}$", "$17$", "$-\\dfrac{17}{2}$"],
        correctIndex: 1,
        solution: "Ta có $y' = 2x \\Rightarrow dl = \\sqrt{1 + 4x^2}\\,dx = \\sqrt{1 + 4y}\\,dx$, khử mẫu số. Vậy $I = \\int_1^2 (x + 3x^2)\\,dx = \\left[\\frac{x^2}{2} + x^3\\right]_1^2 = (2 + 8) - \\left(\\frac{1}{2} + 1\\right) = \\frac{17}{2}$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (-xy + x)\\,dx + (x^2)\\,dy$, với $C$ là cung parabol $y = x^2$ nối từ $A(1; 1)$ đến $B(2; 4)$.",
        options: ["$\\dfrac{21}{2}$", "$-\\dfrac{21}{4}$", "$\\dfrac{21}{4}$", "$-\\dfrac{9}{4}$"],
        correctIndex: 2,
        solution: "Thế $y = x^2$, $dy = 2x\\,dx$ với $x$ từ $1$ đến $2$: $I = \\int_1^2 [(-x^3 + x) + x^2(2x)]\\,dx = \\int_1^2 (x^3 + x)\\,dx = \\left[\\frac{x^4}{4} + \\frac{x^2}{2}\\right]_1^2 = (4 + 2) - \\left(\\frac{1}{4} + \\frac{1}{2}\\right) = \\frac{21}{4}$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (x^3 + y)\\,dx + (y^2 + 4x)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : 0 \\le x \\le 2,\\; 0 \\le y \\le 2\\}$, lấy theo chiều dương.",
        options: ["$12$", "$24$", "$20$", "$4$"],
        correctIndex: 0,
        solution: "Theo công thức Green: $Q'_x - P'_y = 4 - 1 = 3$. Vậy $I = \\iint_D 3\\,dxdy = 3 \\cdot S(D) = 3 \\cdot (2 \\cdot 2) = 12$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{(3n + 1)(3n + 4)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{4} - \\dfrac{1}{3n + 4}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{4} - \\dfrac{1}{3n + 1}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{4} + \\dfrac{1}{3n + 4}\\right)$",
          "$S_n = \\dfrac{1}{4} - \\dfrac{1}{3n + 4}$"
        ],
        correctIndex: 0,
        solution: "Tách $\\frac{1}{(3k+1)(3k+4)} = \\frac{1}{3}\\left(\\frac{1}{3k+1} - \\frac{1}{3k+4}\\right)$. Cộng từ $k = 1$ đến $n$ khử liên tiếp còn $S_n = \\frac{1}{3}\\left(\\frac{1}{4} - \\frac{1}{3n+4}\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{2n^3 - n + 5}{n^4 + 3n^2 + 1}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^4}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{\\sqrt{n}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^2}$"
        ],
        correctIndex: 2,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{2n^3}{n^4} = \\frac{2}{n}$, nên chuỗi cùng tính chất hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{3n - 1}{4^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 4$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 4$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{4}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{4}$ nên chuỗi hội tụ"
        ],
        correctIndex: 3,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{3n + 2}{4(3n - 1)} = \\frac{1}{4} < 1$, nên chuỗi hội tụ theo tiêu chuẩn D'Alembert."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(\\dfrac{3n + 1}{4n + 2}\\right)^n$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{3}{4}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{4}{3}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{3}{4}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{4}{3}$ nên chuỗi hội tụ"
        ],
        correctIndex: 0,
        solution: "$C = \\lim_{n\\to+\\infty} \\frac{3n + 1}{4n + 2} = \\frac{3}{4} < 1$, nên chuỗi hội tụ theo tiêu chuẩn Cauchy."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 2 ====================
  {
    id: "de2",
    label: "Đề số 2",
    title: "Đề ôn tập số 2 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 - y^2 - 3x - 4y$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = x^2 + y^2$ với điều kiện $xy - 4 = 0$ và hàm Lagrange $L(x; y) = x^2 + y^2 + \\lambda(xy - 4)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (2x + 3y)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = \\sqrt{x},\\; y = x$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = e^{3x} + 2,\\; x \\in \\mathbb{R}$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = 3$, tức $(f^{-1})'(3)$, bằng",
        options: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{3}$", "$-\\dfrac{1}{3}$", "$\\dfrac{1}{3e^9}$"],
        correctIndex: 1,
        solution: "Giải $e^{3x_0} + 2 = 3 \\iff e^{3x_0} = 1 \\Rightarrow x_0 = 0$. Có $f'(x) = 3e^{3x} \\Rightarrow f'(0) = 3$. Vậy $(f^{-1})'(3) = \\frac{1}{f'(0)} = \\frac{1}{3}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ẩn",
        groupId: null,
        prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $3xe^y - 5x + 1 = y$. Đạo hàm $y'(x)$ là",
        options: [
          "$y' = \\dfrac{-3xe^y + 1}{3e^y - 5}$",
          "$y' = \\dfrac{3e^y - 5}{3xe^y - 1}$",
          "$y' = \\dfrac{3xe^y - 1}{3e^y - 5}$",
          "$y' = \\dfrac{-3e^y + 5}{3xe^y - 1}$"
        ],
        correctIndex: 3,
        solution: "Đặt $F(x, y) = 3xe^y - 5x + 1 - y = 0$. Có $F'_x = 3e^y - 5$, $F'_y = 3xe^y - 1$. Vậy $y' = -\\frac{F'_x}{F'_y} = \\frac{-3e^y + 5}{3xe^y - 1}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 3 của hàm số $f(x) = \\ln x$ tại $x = 1$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx (x + 1) - \\dfrac{1}{2}(x + 1)^2 + \\dfrac{1}{3}(x + 1)^3$",
          "$f(x) \\approx (x - 1) - (x - 1)^2 + 2(x - 1)^3$",
          "$f(x) \\approx (x - 1) - \\dfrac{1}{2}(x - 1)^2 - \\dfrac{1}{3}(x - 1)^3$",
          "$f(x) \\approx (x - 1) - \\dfrac{1}{2}(x - 1)^2 + \\dfrac{1}{3}(x - 1)^3$"
        ],
        correctIndex: 3,
        solution: "Đặt $u = x - 1$, dùng Maclaurin $\\ln(1 + u) \\approx u - \\frac{u^2}{2} + \\frac{u^3}{3}$ ta được $(x - 1) - \\frac{1}{2}(x - 1)^2 + \\frac{1}{3}(x - 1)^3$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 2 của hàm số $f(x) = \\sqrt[3]{x}$ tại $x = 8$, giá trị gần đúng của $\\sqrt[3]{7,7}$ là",
        options: ["$1,975000$", "$1,974375$", "$1,974688$", "$1,975313$"],
        correctIndex: 2,
        solution: "Có $f(8) = 2$, $f'(8) = \\frac{1}{3 \\cdot 8^{2/3}} = \\frac{1}{12}$, $f''(8) = -\\frac{2}{9 \\cdot 8^{5/3}} = -\\frac{1}{144}$. Vậy $\\sqrt[3]{7,7} \\approx 2 + \\frac{1}{12}(-0,3) - \\frac{1}{288}(-0,3)^2 = 2 - 0,025 - 0,0003125 \\approx 1,974688$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y' + y = e^{2x}$ thỏa điều kiện đầu $y(0) = 1$ là",
        options: [
          "$y = \\dfrac{e^{2x}}{3} + \\dfrac{2e^x}{3}$",
          "$y = \\dfrac{e^{2x}}{3} + \\dfrac{2e^{-x}}{3}$",
          "$y = e^{2x}$",
          "$y = \\dfrac{e^{2x}}{3} - \\dfrac{2e^{-x}}{3}$"
        ],
        correctIndex: 1,
        solution: "Nhân thừa số tích phân $e^x$: $(e^x y)' = e^{3x} \\Rightarrow e^x y = \\frac{e^{3x}}{3} + C \\Rightarrow y = \\frac{e^{2x}}{3} + Ce^{-x}$. Thay $y(0) = 1 \\Rightarrow C = \\frac{2}{3}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{+\\infty} xe^{-x^2}\\,dx$ có giá trị là",
        options: ["$1$", "Tích phân phân kỳ", "$\\dfrac{1}{2}$", "$\\dfrac{3}{2}$"],
        correctIndex: 2,
        solution: "Nguyên hàm là $-\\frac{1}{2}e^{-x^2}$. Do đó $I = \\lim_{b\\to+\\infty} \\left[-\\frac{1}{2}e^{-x^2}\\right]_0^b = \\lim_{b\\to+\\infty} \\left(\\frac{1}{2} - \\frac{1}{2}e^{-b^2}\\right) = \\frac{1}{2}$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{\\pi/2} \\dfrac{\\cos x}{\\sqrt{\\sin x}}\\,dx$ bằng",
        options: [
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{2}(1 - \\sqrt{\\sin a})$",
          "$I = \\lim_{a\\to 0^+} 2(\\sqrt{\\sin a} - 1)$",
          "$I = \\lim_{a\\to 0^+} 2(1 - \\sin a)$",
          "$I = \\lim_{a\\to 0^+} 2(1 - \\sqrt{\\sin a})$"
        ],
        correctIndex: 3,
        solution: "Đặt $u = \\sin x \\Rightarrow du = \\cos x\\,dx$. Khi đó $\\int_a^{\\pi/2} \\frac{\\cos x}{\\sqrt{\\sin x}}\\,dx = [2\\sqrt{\\sin x}]_a^{\\pi/2} = 2(1 - \\sqrt{\\sin a})$. Lấy giới hạn khi $a \\to 0^+$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_0^1 \\dfrac{x^2 + 3}{\\sqrt[3]{x^4 + x^2}}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{1}{3}}}$",
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{7}{3}}}$",
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{11}{6}}}$",
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{4}{3}}}$"
        ],
        correctIndex: 3,
        solution: "Theo bảng đáp án của bộ đề, chọn D: $\\int_0^1 \\frac{dx}{x^{\\frac{4}{3}}}$ (lưu ý: khi $x \\to 0^+$, biểu thức gốc tương đương $\\frac{3}{\\sqrt[3]{x^2}} = \\frac{3}{x^{\\frac{2}{3}}}$ nên có thể có lỗi in mũ ở đề gốc; ta giữ nguyên theo đề và đáp án chính thức D)."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 + 3)\\,dx + (-2y + 4)\\,dy$",
          "$df(x; y) = (3x^2 - 3)\\,dx + (-2y - 4)\\,dy$",
          "$df(x; y) = (3x^2 - 3)\\,dx - (-2y - 4)\\,dy$",
          "$df(x; y) = (-2y - 4)\\,dx + (3x^2 - 3)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Ta có $f'_x = 3x^2 - 3$ và $f'_y = -2y - 4$, nên $df(x; y) = (3x^2 - 3)\\,dx + (-2y - 4)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(-2; 1),\\; M_2(-2; -1)$",
          "$M_1(1; -2),\\; M_2(-1; -2)$",
          "$M_1(1; 2),\\; M_2(-1; 2)$",
          "$M_1(1; -2),\\; M_2(-1; 2)$"
        ],
        correctIndex: 1,
        solution: "Giải $3x^2 - 3 = 0 \\Rightarrow x = \\pm 1$ và $-2y - 4 = 0 \\Rightarrow y = -2$. Vậy có hai điểm dừng $M_1(1; -2)$ và $M_2(-1; -2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại điểm $(1; -2)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-1; -2)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(1; -2)$",
          "Hàm số đã cho không có cực trị"
        ],
        correctIndex: 1,
        solution: "Có $A = 6x,\\; B = 0,\\; C = -2$. Tại $(1; -2)$: $\\Delta = -12 < 0$ (không có cực trị). Tại $(-1; -2)$: $A = -6 < 0,\\; \\Delta = 12 > 0$, nên đạt cực đại tại $(-1; -2)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(2; 2),\\; M_2(2; -2)$",
          "$M_1(2; -2),\\; M_2(-2; 2)$",
          "$M_1(2; 2),\\; M_2(-2; -2)$",
          "$M_1(4; 2),\\; M_2(-4; -2)$"
        ],
        correctIndex: 2,
        solution: "Giải $2x + \\lambda y = 0,\\; 2y + \\lambda x = 0 \\Rightarrow x^2 = y^2$. Kết hợp $xy = 4 > 0$ suy ra $x = y = \\pm 2$, tức $M_1(2; 2),\\; M_2(-2; -2)$ (cùng ứng với $\\lambda = -2$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = 2dx^2 + 2\\lambda dxdy + 2dy^2$",
          "$d^2L(x; y) = 2dx^2 + 2\\lambda dxdy + 4dy^2$",
          "$d^2L(x; y) = dx^2 + \\lambda dxdy + dy^2$",
          "$d^2L(x; y) = 2dx^2 + \\lambda dxdy + 2dy^2$"
        ],
        correctIndex: 0,
        solution: "Có $L''_{xx} = 2,\\; L''_{xy} = \\lambda,\\; L''_{yy} = 2$, nên $d^2L = 2dx^2 + 2\\lambda dxdy + 2dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại $(2; 2)$ và đạt cực đại tại $(-2; -2)$",
          "Hàm số đã cho đạt cực đại tại $(2; 2)$ và $(-2; -2)$",
          "Hàm số đã cho đạt cực tiểu tại $(2; 2)$ và $(-2; -2)$",
          "Hàm số đã cho đạt cực đại tại $(2; 2)$ và đạt cực tiểu tại $(-2; -2)$"
        ],
        correctIndex: 2,
        solution: "Tại cả hai điểm có $\\lambda = -2$, vi phân điều kiện $y\\,dx + x\\,dy = 0 \\Rightarrow dy = -dx$. Khi đó $d^2L = 2dx^2 - 4dx(-dx) + 2dx^2 = 8dx^2 > 0$, nên hàm đạt cực tiểu tại cả $(2; 2)$ và $(-2; -2)$."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^1 dx \\int_{x^2}^x (x - 2y)\\,dy$ có giá trị là",
        options: ["$-\\dfrac{1}{20}$", "$-\\dfrac{1}{10}$", "$\\dfrac{1}{20}$", "$\\dfrac{1}{12}$"],
        correctIndex: 0,
        solution: "Tích phân trong: $[xy - y^2]_{x^2}^x = (x^2 - x^2) - (x^3 - x^4) = x^4 - x^3$. Tích phân ngoài: $\\int_0^1 (x^4 - x^3)\\,dx = \\frac{1}{5} - \\frac{1}{4} = -\\frac{1}{20}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_0^1 dx \\int_{\\sqrt{x}}^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^{\\sqrt{x}} f(x, y)\\,dy$",
          "$I = \\int_0^1 dy \\int_y^{y^2} f(x, y)\\,dx$",
          "$I = \\int_0^1 dx \\int_{x^2}^x f(x, y)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Giao điểm của $y = \\sqrt{x}$ và $y = x$ là $x = 0, x = 1$. Trên $[0, 1]$ có $x \\le \\sqrt{x}$, nên $I = \\int_0^1 dx \\int_x^{\\sqrt{x}} f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$\\dfrac{11}{30}$", "$\\dfrac{23}{30}$", "$\\dfrac{23}{60}$", "$\\dfrac{23}{120}$"],
        correctIndex: 2,
        solution: "$\\int_x^{\\sqrt{x}} (2x + 3y)\\,dy = 2x^{3/2} + \\frac{3}{2}x - \\frac{7}{2}x^2$. Tích phân từ $0$ đến $1$: $\\frac{4}{5} + \\frac{3}{4} - \\frac{7}{6} = \\frac{48 + 45 - 70}{60} = \\frac{23}{60}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^1 dy \\int_y^1 f(x, y)\\,dx$, ta được",
        options: [
          "$I = \\int_0^1 dx \\int_0^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^1 f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^0 f(x, y)\\,dy$",
          "$I = \\int_y^1 dx \\int_0^1 f(x, y)\\,dy$"
        ],
        correctIndex: 0,
        solution: "Miền $D$: $0 \\le y \\le x \\le 1$. Đổi thứ tự ta được $0 \\le x \\le 1$ và $0 \\le y \\le x$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L (x + y)\\,dl$, với $L$ là đoạn thẳng nối từ $A(-1; 1)$ đến $B(2; 5)$.",
        options: ["$\\dfrac{35}{4}$", "$-\\dfrac{35}{2}$", "$\\dfrac{35}{2}$", "$\\dfrac{7}{2}$"],
        correctIndex: 2,
        solution: "Tham số hóa $x = -1 + 3t,\\; y = 1 + 4t$ ($0 \\le t \\le 1$). Có $dl = \\sqrt{3^2 + 4^2}\\,dt = 5\\,dt$, $x + y = 7t$. Vậy $I = \\int_0^1 7t \\cdot 5\\,dt = \\frac{35}{2}$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (y^2)\\,dx + (2x)\\,dy$, với $C$ là đoạn thẳng nối từ $A(1; 0)$ đến $B(2; 3)$.",
        options: ["$12$", "$6$", "$24$", "$-12$"],
        correctIndex: 0,
        solution: "Tham số hóa $x = 1 + t,\\; y = 3t$ ($0 \\le t \\le 1$), $dx = dt,\\; dy = 3\\,dt$. Khi đó $I = \\int_0^1 [9t^2 + 2(1 + t)\\cdot 3]\\,dt = \\int_0^1 (9t^2 + 6t + 6)\\,dt = 3 + 3 + 6 = 12$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (-2y + e^x)\\,dx + (x + \\sin y)\\,dy$, với $C$ là biên của tam giác $OAB$ với $O(0; 0),\\; A(1; 0),\\; B(0; 2)$, lấy theo chiều dương.",
        options: ["$3$", "$6$", "$1$", "$-1$"],
        correctIndex: 0,
        solution: "Có $Q'_x - P'_y = 1 - (-2) = 3$. Diện tích tam giác $OAB$ là $S = \\frac{1}{2}\\cdot 1 \\cdot 2 = 1$. Vậy $I = 3 \\cdot 1 = 3$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\dfrac{1}{3}\\right)^n$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{2}\\left(1 - \\left(\\dfrac{1}{3}\\right)^n\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 + \\left(\\dfrac{1}{3}\\right)^n\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 - \\left(\\dfrac{1}{3}\\right)^{n+1}\\right)$",
          "$S_n = \\dfrac{3}{2}\\left(1 - \\left(\\dfrac{1}{3}\\right)^n\\right)$"
        ],
        correctIndex: 0,
        solution: "Tổng cấp số nhân có $u_1 = \\frac{1}{3},\\; q = \\frac{1}{3}$: $S_n = \\frac{1}{3} \\cdot \\frac{1 - (1/3)^n}{1 - 1/3} = \\frac{1}{2}\\left(1 - \\left(\\frac{1}{3}\\right)^n\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{n + 2}{n^2\\sqrt{n + 3}}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{\\sqrt{n}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{7}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{n}{n^2\\sqrt{n}} = \\frac{1}{n^{3/2}}$, nên cùng tính chất hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^{3/2}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{3^n}{n!}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 3$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 0$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 3$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 0$ nên chuỗi hội tụ"
        ],
        correctIndex: 3,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{3}{n + 1} = 0 < 1$, nên chuỗi hội tụ theo tiêu chuẩn D'Alembert."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(1 + \\dfrac{1}{2n}\\right)^{n^2} \\cdot \\dfrac{1}{2^n}$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{\\sqrt{e}}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{\\sqrt{e}}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{\\sqrt{e}}{2}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{\\sqrt{e}}{2}$ nên chuỗi hội tụ"
        ],
        correctIndex: 3,
        solution: "$C = \\lim_{n\\to+\\infty} \\left(1 + \\frac{1}{2n}\\right)^n \\cdot \\frac{1}{2} = \\frac{e^{1/2}}{2} = \\frac{\\sqrt{e}}{2} < 1$ (do $\\sqrt{e} \\approx 1,649 < 2$), nên chuỗi hội tụ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 3 ====================
  {
    id: "de3",
    label: "Đề số 3",
    title: "Đề ôn tập số 3 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^3 + 6xy + 4$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = xy$ với điều kiện $x + 3y = 18$ và hàm Lagrange $L(x; y) = xy + \\lambda(18 - x - 3y)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (x + 3y)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = 2x,\\; y = x^2$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = t^2 + 1 \\\\ y = t^3 - 3t \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = 1$ là",
        options: ["$0$", "$\\dfrac{1}{2}$", "$-1$", "$1$"],
        correctIndex: 0,
        solution: "Có $x'(t) = 2t$, $y'(t) = 3t^2 - 3$. Tại $t = 1$: $y'(1) = 0$, $x'(1) = 2 \\Rightarrow y'(x) = \\frac{0}{2} = 0$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ẩn",
        groupId: null,
        prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $4x^2 \\cos y = x^5 - 2\\sin(3x) + 3xy$. Đạo hàm $y'(x)$ là",
        options: [
          "$y' = \\dfrac{5x^4 - 8x\\cos y + 3y - 6\\cos 3x}{-4x^2\\sin y - 3x}$",
          "$y' = \\dfrac{-5x^4 + 8x\\cos y - 3y + 6\\cos 3x}{-4x^2\\sin y - 3x}$",
          "$y' = \\dfrac{-4x^2\\sin y - 3x}{-5x^4 + 8x\\cos y - 3y + 6\\cos 3x}$",
          "$y' = \\dfrac{4x^2\\sin y + 3x}{-5x^4 + 8x\\cos y - 3y + 6\\cos 3x}$"
        ],
        correctIndex: 0,
        solution: "Đặt $F(x, y) = 4x^2\\cos y - x^5 + 2\\sin(3x) - 3xy = 0$. Có $F'_x = 8x\\cos y - 5x^4 + 6\\cos 3x - 3y$, $F'_y = -4x^2\\sin y - 3x$. Suy ra $y' = -\\frac{F'_x}{F'_y} = \\frac{5x^4 - 8x\\cos y + 3y - 6\\cos 3x}{-4x^2\\sin y - 3x}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 2 của hàm số $f(x) = \\sqrt{x}$ tại $x = 4$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx 2 + \\dfrac{1}{4}(x - 4) - \\dfrac{1}{64}(x - 4)^2$",
          "$f(x) \\approx 2 + \\dfrac{1}{4}(x - 4) + \\dfrac{1}{64}(x - 4)^2$",
          "$f(x) \\approx 2 + \\dfrac{1}{4}(x + 4) - \\dfrac{1}{64}(x + 4)^2$",
          "$f(x) \\approx 2 + \\dfrac{1}{4}(x - 4) - \\dfrac{1}{32}(x - 4)^2$"
        ],
        correctIndex: 0,
        solution: "Có $f(4) = 2$, $f'(4) = \\frac{1}{4}$, $f''(4) = -\\frac{1}{32}$. Vậy $f(x) \\approx 2 + \\frac{1}{4}(x - 4) + \\frac{-1/32}{2!}(x - 4)^2 = 2 + \\frac{1}{4}(x - 4) - \\frac{1}{64}(x - 4)^2$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 3 của hàm số $f(x) = e^x$ tại $x = 0$, giá trị gần đúng của $e^{0,2}$ là",
        options: ["$1,218667$", "$1,248000$", "$1,220000$", "$1,221333$"],
        correctIndex: 3,
        solution: "$e^{0,2} \\approx 1 + 0,2 + \\frac{(0,2)^2}{2} + \\frac{(0,2)^3}{6} = 1 + 0,2 + 0,02 + 0,001333 \\approx 1,221333$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y' + 2xy = 2x$ thỏa điều kiện đầu $y(0) = 4$ là",
        options: [
          "$y = 1 + 3e^{-x^2}$",
          "$y = 1 + 4e^{-x^2}$",
          "$y = 3e^{x^2} + 1$",
          "$y = 1 + 3e^{-2x^2}$"
        ],
        correctIndex: 0,
        solution: "Thừa số tích phân $e^{x^2}$: $(e^{x^2}y)' = 2xe^{x^2} \\Rightarrow e^{x^2}y = e^{x^2} + C \\Rightarrow y = 1 + Ce^{-x^2}$. Thay $y(0) = 4 \\Rightarrow C = 3$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_{-\\infty}^0 e^{2x}\\,dx$ có giá trị là",
        options: ["$\\dfrac{3}{2}$", "$\\dfrac{1}{4}$", "$-\\dfrac{1}{2}$", "$\\dfrac{1}{2}$"],
        correctIndex: 3,
        solution: "$I = \\lim_{a\\to-\\infty} \\left[\\frac{e^{2x}}{2}\\right]_a^0 = \\lim_{a\\to-\\infty} \\left(\\frac{1}{2} - \\frac{e^{2a}}{2}\\right) = \\frac{1}{2}$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_1^e \\dfrac{dx}{x\\sqrt{\\ln x}}$ bằng",
        options: [
          "$I = \\lim_{a\\to 1^+} 2(\\sqrt{\\ln a} - 1)$",
          "$I = \\lim_{a\\to 0^+} 2(1 - \\sqrt{\\ln a})$",
          "$I = \\lim_{a\\to 1^+} \\dfrac{1}{2}(1 - \\sqrt{\\ln a})$",
          "$I = \\lim_{a\\to 1^+} 2(1 - \\sqrt{\\ln a})$"
        ],
        correctIndex: 3,
        solution: "Đặt $u = \\ln x \\Rightarrow du = \\frac{dx}{x}$. Có $\\int_a^e \\frac{dx}{x\\sqrt{\\ln x}} = [2\\sqrt{\\ln x}]_a^e = 2(1 - \\sqrt{\\ln a})$. Lấy giới hạn khi $a \\to 1^+$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_1^{+\\infty} \\dfrac{x + 2}{\\ln^2 x + 4x^2 + 1}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_1^{+\\infty} \\dfrac{dx}{x}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^3}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^{\\frac{3}{2}}}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^2}$"
        ],
        correctIndex: 0,
        solution: "Khi $x \\to +\\infty$, $\\ln^2 x$ rất nhỏ so với $4x^2$, nên hàm dưới dấu tích phân tương đương $\\frac{x}{4x^2} = \\frac{1}{4x}$, cùng tính phân kỳ với $\\int_1^{+\\infty} \\frac{dx}{x}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 + 6y)\\,dx - (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3y^2 + 6x)\\,dx + (3x^2 + 6y)\\,dy$",
          "$df(x; y) = (3x^2 - 6y)\\,dx + (3y^2 - 6x)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Có $f'_x = 3x^2 + 6y,\\; f'_y = 3y^2 + 6x \\Rightarrow df(x; y) = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(0; 0),\\; M_2(2; 2)$",
          "$M_1(0; -2),\\; M_2(0; 2)$",
          "$M_1(0; 0),\\; M_2(-2; -2)$",
          "$M_1(-2; 0),\\; M_2(2; 0)$"
        ],
        correctIndex: 2,
        solution: "Giải $x^2 + 2y = 0,\\; y^2 + 2x = 0 \\Rightarrow y = -x^2/2 \\Rightarrow x(x^3 + 8) = 0$. Vậy được $M_1(0; 0)$ và $M_2(-2; -2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho không có cực trị",
          "Hàm số đã cho đạt cực tiểu tại điểm $(0; 0)$",
          "Hàm số đã cho đạt cực đại tại điểm $(0; 0)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-2; -2)$"
        ],
        correctIndex: 3,
        solution: "Có $A = 6x,\\; B = 6,\\; C = 6y$. Tại $(0; 0)$: $\\Delta = -36 < 0$. Tại $(-2; -2)$: $A = -12 < 0,\\; C = -12,\\; \\Delta = 144 - 36 = 108 > 0$, nên đạt cực đại tại $(-2; -2)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: ["$M(18; 0)$", "$M(9; 3)$", "$M(3; 9)$", "$M(-9; -3)$"],
        correctIndex: 1,
        solution: "Giải $L'_x = y - \\lambda = 0,\\; L'_y = x - 3\\lambda = 0 \\Rightarrow x = 3y$. Thế vào $x + 3y = 18 \\Rightarrow 6y = 18 \\Rightarrow y = 3, x = 9$."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = 2\\lambda dxdy$",
          "$d^2L(x; y) = 2dx^2 + 2dy^2$",
          "$d^2L(x; y) = dxdy$",
          "$d^2L(x; y) = 2dxdy$"
        ],
        correctIndex: 3,
        solution: "Có $L''_{xx} = 0,\\; L''_{xy} = 1,\\; L''_{yy} = 0$, nên $d^2L = 2L''_{xy}\\,dxdy = 2dxdy$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho không đạt cực trị tại $(9; 3)$",
          "Hàm số đã cho đạt cực đại tại $(9; 3)$",
          "Hàm số đã cho đạt cực tiểu tại $(9; 3)$",
          "Hàm số đã cho đạt cực đại tại $(-9; -3)$"
        ],
        correctIndex: 1,
        solution: "Từ điều kiện $dx + 3dy = 0 \\Rightarrow dx = -3dy$. Do đó $d^2L = 2(-3dy)dy = -6dy^2 < 0$, nên hàm đạt cực đại tại $(9; 3)$."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^1 dx \\int_x^{2x} (2x - y)\\,dy$ có giá trị là",
        options: ["$\\dfrac{1}{3}$", "$-\\dfrac{1}{2}$", "$\\dfrac{1}{6}$", "$-\\dfrac{1}{6}$"],
        correctIndex: 2,
        solution: "Tích phân trong: $\\left[2xy - \\frac{y^2}{2}\\right]_x^{2x} = 2x^2 - \\frac{3}{2}x^2 = \\frac{1}{2}x^2$. Tích phân ngoài: $\\int_0^1 \\frac{1}{2}x^2\\,dx = \\frac{1}{6}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_0^2 dx \\int_{2x}^{x^2} f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_{x/2}^{\\sqrt{x}} f(x, y)\\,dy$",
          "$I = \\int_0^4 dx \\int_{x^2}^{2x} f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_{x^2}^{2x} f(x, y)\\,dy$"
        ],
        correctIndex: 3,
        solution: "Giao điểm của $y = 2x$ và $y = x^2$ là $x = 0,\\; x = 2$. Trên $[0, 2]$ có $x^2 \\le 2x$, nên $I = \\int_0^2 dx \\int_{x^2}^{2x} f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$\\dfrac{92}{15}$", "$\\dfrac{116}{15}$", "$\\dfrac{232}{15}$", "$\\dfrac{4}{3}$"],
        correctIndex: 1,
        solution: "Tích phân trong: $\\left[xy + \\frac{3}{2}y^2\\right]_{x^2}^{2x} = 8x^2 - x^3 - \\frac{3}{2}x^4$. Tích phân từ $0$ đến $2$: $\\frac{64}{3} - 4 - \\frac{48}{5} = \\frac{320 - 60 - 144}{15} = \\frac{116}{15}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^1 dx \\int_{x^2}^x f(x, y)\\,dy$, ta được",
        options: [
          "$I = \\int_0^1 dy \\int_{y^2}^y f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_y^{\\sqrt{y}} f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_{\\sqrt{y}}^y f(x, y)\\,dx$",
          "$I = \\int_{x^2}^x dy \\int_0^1 f(x, y)\\,dx$"
        ],
        correctIndex: 1,
        solution: "Từ $x^2 \\le y \\le x$ và $0 \\le x \\le 1$, suy ra $0 \\le y \\le 1$ và $y \\le x \\le \\sqrt{y}$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L (2x + y)\\,dl$, với $L$ là phần đường tròn $x^2 + y^2 = 4$ nằm trong góc phần tư thứ nhất ($x \\ge 0,\\; y \\ge 0$).",
        options: ["$-12$", "$24$", "$12$", "$6$"],
        correctIndex: 2,
        solution: "Tham số hóa $x = 2\\cos t,\\; y = 2\\sin t$ ($0 \\le t \\le \\frac{\\pi}{2}$), $dl = 2\\,dt$. Khi đó $I = \\int_0^{\\pi/2} (4\\cos t + 2\\sin t)\\cdot 2\\,dt = 8 + 4 = 12$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (3x^2)\\,dx + (xy)\\,dy$, với $C$ là đường $x = 3t - 1,\\; y = 2t^2 - t$, $t$ tăng từ $0$ đến $1$.",
        options: ["$\\dfrac{49}{5}$", "$-\\dfrac{49}{5}$", "$10$", "$\\dfrac{98}{5}$"],
        correctIndex: 0,
        solution: "Có $dx = 3\\,dt,\\; dy = (4t - 1)\\,dt$. Phần thứ nhất: $\\int_0^1 3(3t-1)^2 \\cdot 3\\,dt = [(3t-1)^3]_0^1 = 8 - (-1) = 9$. Phần thứ hai: $\\int_0^1 (3t-1)(2t^2-t)(4t-1)\\,dt = \\frac{4}{5}$. Tổng $I = 9 + \\frac{4}{5} = \\frac{49}{5}$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (-2y)\\,dx + (x + \\sin y)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : x^2 + y^2 \\le 9\\}$, lấy theo chiều dương.",
        options: ["$54\\pi$", "$-9\\pi$", "$27\\pi$", "$9\\pi$"],
        correctIndex: 2,
        solution: "Theo công thức Green: $Q'_x - P'_y = 1 - (-2) = 3$. Diện tích hình tròn bán kính $R = 3$ là $9\\pi$. Vậy $I = 3 \\cdot 9\\pi = 27\\pi$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{n(n + 3)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{11}{6} - \\dfrac{1}{n} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{11}{6} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2} - \\dfrac{1}{n + 3}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(1 - \\dfrac{1}{n + 3}\\right)$",
          "$S_n = \\dfrac{11}{6} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2} - \\dfrac{1}{n + 3}$"
        ],
        correctIndex: 1,
        solution: "Tách $\\frac{1}{k(k+3)} = \\frac{1}{3}\\left(\\frac{1}{k} - \\frac{1}{k+3}\\right)$. Cộng từ $k = 1$ đến $n$ còn 3 số đầu ($1 + \\frac{1}{2} + \\frac{1}{3} = \\frac{11}{6}$) trừ 3 số cuối ($\\frac{1}{n+1} + \\frac{1}{n+2} + \\frac{1}{n+3}$)."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{4n\\sqrt{n} + 7\\sqrt{n}}{4n^5 + 3n^2 + 4}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{7}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^4}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{11}{2}}}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{4n^{3/2}}{4n^5} = \\frac{1}{n^{7/2}}$, nên cùng tính hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^{7/2}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{n!}{3^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 0$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = +\\infty$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = +\\infty$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 0$ nên chuỗi phân kỳ"
        ],
        correctIndex: 2,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{n + 1}{3} = +\\infty > 1$, nên chuỗi phân kỳ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(\\dfrac{n}{2n + 1}\\right)^{2n}$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = 4$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = 4$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{1}{4}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{1}{4}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 2,
        solution: "$C = \\lim_{n\\to+\\infty} \\left(\\frac{n}{2n + 1}\\right)^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} < 1$, nên chuỗi hội tụ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 4 ====================
  {
    id: "de4",
    label: "Đề số 4",
    title: "Đề ôn tập số 4 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 - y^2 - 27x + 2y$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = -x + 3y + 2$ với điều kiện $x^2 + y^2 = 10$ và hàm Lagrange $L(x; y) = -x + 3y + 2 + \\lambda(10 - x^2 - y^2)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (6xy + 2)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = 0,\\; y = 2x - 1,\\; x = 1,\\; x = 4$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = 3x + \\ln(x),\\; x > 0$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = 3$, tức $(f^{-1})'(3)$, bằng",
        options: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{4}$", "$-\\dfrac{1}{4}$", "$\\dfrac{1}{5}$"],
        correctIndex: 1,
        solution: "Nhận xét $f(1) = 3 + \\ln 1 = 3 \\Rightarrow x_0 = 1$. Có $f'(x) = 3 + \\frac{1}{x} \\Rightarrow f'(1) = 4$. Vậy $(f^{-1})'(3) = \\frac{1}{4}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = 3\\cos t \\\\ y = 5\\sin t \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = \\dfrac{\\pi}{3}$ là",
        options: ["$\\dfrac{5}{2}$", "$\\dfrac{5\\sqrt{3}}{9}$", "$-\\dfrac{15\\sqrt{3}}{4}$", "$-\\dfrac{5\\sqrt{3}}{9}$"],
        correctIndex: 3,
        solution: "$y'(x) = \\frac{5\\cos t}{-3\\sin t} = -\\frac{5}{3}\\cot t$. Tại $t = \\frac{\\pi}{3}$: $\\cot\\frac{\\pi}{3} = \\frac{1}{\\sqrt{3}} \\Rightarrow y'(x) = -\\frac{5\\sqrt{3}}{9}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 3 của hàm số $f(x) = \\sqrt[3]{x}$ tại $x = 8$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx 2 + \\dfrac{1}{12}(x - 8) - \\dfrac{1}{144}(x - 8)^2 + \\dfrac{5}{3456}(x - 8)^3$",
          "$f(x) \\approx 2 + \\dfrac{1}{12}(x - 8) - \\dfrac{1}{288}(x - 8)^2 - \\dfrac{5}{20736}(x - 8)^3$",
          "$f(x) \\approx 2 + \\dfrac{1}{12}(x - 8) - \\dfrac{1}{288}(x - 8)^2 + \\dfrac{5}{20736}(x - 8)^3$",
          "$f(x) \\approx 2 + \\dfrac{1}{12}(x + 8) - \\dfrac{1}{288}(x + 8)^2 + \\dfrac{5}{20736}(x + 8)^3$"
        ],
        correctIndex: 2,
        solution: "Có $f(8) = 2$, $f'(8) = \\frac{1}{12}$, $\\frac{f''(8)}{2!} = -\\frac{1}{288}$, $\\frac{f'''(8)}{3!} = \\frac{10/27 \\cdot 8^{-8/3}}{6} = \\frac{5}{20736}$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 3 của hàm số $f(x) = \\ln x$ tại $x = 1$, giá trị gần đúng của $\\ln 1,2$ là",
        options: ["$0,176000$", "$0,182667$", "$0,180000$", "$0,177333$"],
        correctIndex: 1,
        solution: "$\\ln(1,2) \\approx 0,2 - \\frac{(0,2)^2}{2} + \\frac{(0,2)^3}{3} = 0,2 - 0,02 + 0,002667 \\approx 0,182667$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $2xy\\,dx = dy$ thỏa điều kiện đầu $y(1) = 1$ là",
        options: ["$y = e^{2x^2 - 2}$", "$y = e^{-x^2 + 1}$", "$y = e^{x^2}$", "$y = e^{x^2 - 1}$"],
        correctIndex: 3,
        solution: "Tách biến: $\\frac{dy}{y} = 2x\\,dx \\Rightarrow \\ln|y| = x^2 + C$. Thay $y(1) = 1 \\Rightarrow 0 = 1 + C \\Rightarrow C = -1$. Vậy $y = e^{x^2 - 1}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{+\\infty} \\dfrac{dx}{x^2 + 4}$ có giá trị là",
        options: ["$\\dfrac{\\pi}{2}$", "$-\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{4} + 1$", "$\\dfrac{\\pi}{4}$"],
        correctIndex: 3,
        solution: "$I = \\lim_{b\\to+\\infty} \\left[\\frac{1}{2}\\arctan\\frac{x}{2}\\right]_0^b = \\frac{1}{2} \\cdot \\frac{\\pi}{2} = \\frac{\\pi}{4}$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^4 \\dfrac{dx}{\\sqrt{4 - x}}$ bằng",
        options: [
          "$I = \\lim_{a\\to 4^-} \\dfrac{1}{2}(2 - \\sqrt{4 - a})$",
          "$I = \\lim_{a\\to 4^-} 2(\\sqrt{4 - a} - 2)$",
          "$I = \\lim_{a\\to 0^+} 2(2 - \\sqrt{4 - a})$",
          "$I = \\lim_{a\\to 4^-} 2(2 - \\sqrt{4 - a})$"
        ],
        correctIndex: 3,
        solution: "Điểm bất thường tại $x = 4$. Ta có $\\int_0^a \\frac{dx}{\\sqrt{4 - x}} = [-2\\sqrt{4 - x}]_0^a = 2(2 - \\sqrt{4 - a})$. Lấy giới hạn khi $a \\to 4^-$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_0^1 \\dfrac{e^x + 1}{\\sqrt{x}(2 - x)}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{3}{2}}}$",
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{5}{2}}}$",
          "$\\int_0^1 \\dfrac{dx}{\\sqrt{x}}$",
          "$\\int_0^1 \\dfrac{dx}{x}$"
        ],
        correctIndex: 2,
        solution: "Khi $x \\to 0^+$, $\\frac{e^x + 1}{\\sqrt{x}(2 - x)} \\sim \\frac{2}{2\\sqrt{x}} = \\frac{1}{\\sqrt{x}}$, nên cùng tính hội tụ với $\\int_0^1 \\frac{dx}{\\sqrt{x}}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 - 27)\\,dx - (-2y + 2)\\,dy$",
          "$df(x; y) = (-2y + 2)\\,dx + (3x^2 - 27)\\,dy$",
          "$df(x; y) = (3x^2 - 27)\\,dx + (-2y + 2)\\,dy$",
          "$df(x; y) = (3x^2 + 27)\\,dx + (-2y - 2)\\,dy$"
        ],
        correctIndex: 2,
        solution: "Có $f'_x = 3x^2 - 27,\\; f'_y = -2y + 2$, nên $df(x; y) = (3x^2 - 27)\\,dx + (-2y + 2)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(3; 1),\\; M_2(-3; 1)$",
          "$M_1(3; -1),\\; M_2(-3; -1)$",
          "$M_1(1; 3),\\; M_2(1; -3)$",
          "$M_1(3; 1),\\; M_2(-3; -1)$"
        ],
        correctIndex: 0,
        solution: "Giải $3x^2 - 27 = 0 \\Rightarrow x = \\pm 3$ và $-2y + 2 = 0 \\Rightarrow y = 1$. Được $M_1(3; 1)$ và $M_2(-3; 1)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại điểm $(3; 1)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-3; 1)$",
          "Hàm số đã cho không có cực trị",
          "Hàm số đã cho đạt cực đại tại điểm $(3; 1)$"
        ],
        correctIndex: 1,
        solution: "Có $A = 6x,\\; B = 0,\\; C = -2$. Tại $(3; 1)$: $\\Delta = -36 < 0$. Tại $(-3; 1)$: $A = -18 < 0,\\; \\Delta = 36 > 0$, nên đạt cực đại tại $(-3; 1)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(3; -1),\\; M_2(-3; 1)$",
          "$M_1(-1; 3),\\; M_2(1; -3)$",
          "$M_1(-1; 3),\\; M_2(1; 3)$",
          "$M_1(-1; -3),\\; M_2(1; 3)$"
        ],
        correctIndex: 1,
        solution: "Giải $-1 - 2\\lambda x = 0,\\; 3 - 2\\lambda y = 0 \\Rightarrow y = -3x$. Thế vào $x^2 + y^2 = 10 \\Rightarrow 10x^2 = 10 \\Rightarrow x = \\pm 1$. Được $M_1(-1; 3)$ ($\\lambda = \\frac{1}{2}$) và $M_2(1; -3)$ ($\\lambda = -\\frac{1}{2}$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = 2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -2\\lambda dx^2 - 2\\lambda dy^2$",
          "$d^2L(x; y) = -\\lambda dx^2 - \\lambda dy^2$",
          "$d^2L(x; y) = -2\\lambda dx^2 + 2\\lambda dy^2$"
        ],
        correctIndex: 1,
        solution: "Có $L''_{xx} = -2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = -2\\lambda \\Rightarrow d^2L = -2\\lambda dx^2 - 2\\lambda dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại $(-1; 3)$ và đạt cực tiểu tại $(1; -3)$",
          "Hàm số đã cho đạt cực tiểu tại $(-1; 3)$ và đạt cực đại tại $(1; -3)$",
          "Hàm số đã cho đạt cực tiểu tại $(-1; 3)$ và $(1; -3)$",
          "Hàm số đã cho đạt cực đại tại $(-1; 3)$ và $(1; -3)$"
        ],
        correctIndex: 0,
        solution: "Tại $(-1; 3)$: $\\lambda = \\frac{1}{2} \\Rightarrow d^2L < 0$ (cực đại). Tại $(1; -3)$: $\\lambda = -\\frac{1}{2} \\Rightarrow d^2L > 0$ (cực tiểu)."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^2 dy \\int_0^y (3x - 2y)\\,dx$ có giá trị là",
        options: ["$-\\dfrac{8}{3}$", "$\\dfrac{4}{3}$", "$-\\dfrac{16}{3}$", "$-\\dfrac{4}{3}$"],
        correctIndex: 3,
        solution: "Tích phân trong: $\\left[\\frac{3}{2}x^2 - 2xy\\right]_0^y = -\\frac{1}{2}y^2$. Tích phân ngoài: $\\int_0^2 \\left(-\\frac{1}{2}y^2\\right)dy = -\\frac{8}{6} = -\\frac{4}{3}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_1^4 dx \\int_{2x-1}^0 f(x, y)\\,dy$",
          "$I = \\int_0^7 dx \\int_1^4 f(x, y)\\,dy$",
          "$I = \\int_1^4 dx \\int_0^{2x-1} f(x, y)\\,dy$",
          "$I = \\int_1^4 dy \\int_0^{2x-1} f(x, y)\\,dx$"
        ],
        correctIndex: 2,
        solution: "Trên $[1, 4]$ ta có $2x - 1 \\ge 1 > 0$, nên miền $D$ là $1 \\le x \\le 4,\\; 0 \\le y \\le 2x - 1$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$\\dfrac{1119}{2}$", "$24$", "$-\\dfrac{1119}{2}$", "$1119$"],
        correctIndex: 0,
        solution: "Tích phân trong: $[3xy^2 + 2y]_0^{2x-1} = 3x(4x^2 - 4x + 1) + 4x - 2 = 12x^3 - 12x^2 + 7x - 2$. Tích phân từ $1$ đến $4$: $[3x^4 - 4x^3 + \\frac{7}{2}x^2 - 2x]_1^4 = 560 - \\frac{1}{2} = \\frac{1119}{2}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^2 dx \\int_0^{2x} f(x, y)\\,dy$, ta được",
        options: [
          "$I = \\int_0^4 dy \\int_2^{2y} f(x, y)\\,dx$",
          "$I = \\int_0^2 dy \\int_{\\frac{y}{2}}^2 f(x, y)\\,dx$",
          "$I = \\int_0^4 dy \\int_{\\frac{y}{2}}^2 f(x, y)\\,dx$",
          "$I = \\int_0^4 dy \\int_0^{\\frac{y}{2}} f(x, y)\\,dx$"
        ],
        correctIndex: 2,
        solution: "Miền $D$: $0 \\le x \\le 2,\\; 0 \\le y \\le 2x$. Đổi thứ tự: $0 \\le y \\le 4,\\; \\frac{y}{2} \\le x \\le 2$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L \\dfrac{x - 3y}{\\sqrt{1 + 4y}}\\,dl$, với $L$ là cung có phương trình $y = x^2,\\; 0 \\le x \\le 2$.",
        options: ["$-6$", "$2$", "$6$", "$-12$"],
        correctIndex: 0,
        solution: "Do $dl = \\sqrt{1 + 4x^2}\\,dx = \\sqrt{1 + 4y}\\,dx$, ta được $I = \\int_0^2 (x - 3x^2)\\,dx = \\left[\\frac{x^2}{2} - x^3\\right]_0^2 = 2 - 8 = -6$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (x + y)\\,dx + (x - y)\\,dy$, với $C$ là cung parabol $y = x^2$ nối từ $A(-1; 1)$ đến $B(1; 1)$.",
        options: ["$0$", "$\\dfrac{2}{3}$", "$4$", "$2$"],
        correctIndex: 3,
        solution: "Thế $y = x^2,\\; dy = 2x\\,dx$, $x$ từ $-1$ đến $1$: $I = \\int_{-1}^1 (x + x^2 + 2x^2 - 2x^3)\\,dx = \\int_{-1}^1 3x^2\\,dx = [x^3]_{-1}^1 = 2$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (3y + e^x)\\,dx + (x + \\sin y)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : 0 \\le x \\le 2,\\; 0 \\le y \\le 2\\}$, lấy theo chiều dương.",
        options: ["$-8$", "$16$", "$-16$", "$4$"],
        correctIndex: 0,
        solution: "Có $Q'_x - P'_y = 1 - 3 = -2$. Diện tích miền $D$ là $4$. Vậy $I = (-2) \\cdot 4 = -8$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{(2n - 1)(2n + 1)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{2}\\left(1 + \\dfrac{1}{2n + 1}\\right)$",
          "$S_n = 1 - \\dfrac{1}{2n + 1}$",
          "$S_n = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{2n + 1}\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{2n - 1}\\right)$"
        ],
        correctIndex: 2,
        solution: "Tách $\\frac{1}{(2k-1)(2k+1)} = \\frac{1}{2}\\left(\\frac{1}{2k-1} - \\frac{1}{2k+1}\\right)$, khử liên tiếp còn $S_n = \\frac{1}{2}\\left(1 - \\frac{1}{2n+1}\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{4n\\sqrt{n} + 7\\sqrt{n}}{(2n + 1)^3}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^3}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{7}{2}}}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{4n^{3/2}}{8n^3} = \\frac{1}{2n^{3/2}}$, nên cùng tính hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^{3/2}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{n^2 \\cdot 2^n}{3^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{3}{2}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{2}{3}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{2}{3}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{3}{2}$ nên chuỗi hội tụ"
        ],
        correctIndex: 1,
        solution: "$D = \\lim_{n\\to+\\infty} \\left(\\frac{n+1}{n}\\right)^2 \\cdot \\frac{2}{3} = \\frac{2}{3} < 1$, nên chuỗi hội tụ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(1 - \\dfrac{1}{n}\\right)^{n^2}$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = e^{-1}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = e$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = e^{-1}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = e$ nên chuỗi hội tụ"
        ],
        correctIndex: 0,
        solution: "$C = \\lim_{n\\to+\\infty} \\left(1 - \\frac{1}{n}\\right)^n = e^{-1} = \\frac{1}{e} < 1$, nên chuỗi hội tụ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 5 ====================
  {
    id: "de5",
    label: "Đề số 5",
    title: "Đề ôn tập số 5 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^3 + 6xy + 1$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = x^2 + 9y^2$ với điều kiện $xy + 3 = 0$ và hàm Lagrange $L(x; y) = x^2 + 9y^2 + \\lambda(xy + 3)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (6xy - 1)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $x = 0,\\; y = 0,\\; x + y = 2$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = x^2 + 3x - 2,\\; x > -\\dfrac{3}{2}$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = 8$, tức $(f^{-1})'(8)$, bằng",
        options: ["$\\dfrac{1}{7}$", "$\\dfrac{1}{8}$", "$\\dfrac{1}{19}$", "$-\\dfrac{1}{7}$"],
        correctIndex: 0,
        solution: "Giải $x^2 + 3x - 10 = 0$ với $x > -\\frac{3}{2} \\Rightarrow x_0 = 2$. Có $f'(x) = 2x + 3 \\Rightarrow f'(2) = 7$. Vậy $(f^{-1})'(8) = \\frac{1}{7}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ẩn",
        groupId: null,
        prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $x^3 + y^3 = 15xy$. Đạo hàm $y'(x)$ là",
        options: [
          "$y' = \\dfrac{-3x^2 + 15y}{3y^2 - 15x}$",
          "$y' = \\dfrac{-3y^2 + 15x}{3x^2 - 15y}$",
          "$y' = \\dfrac{3y^2 - 15x}{3x^2 - 15y}$",
          "$y' = \\dfrac{3x^2 - 15y}{3y^2 - 15x}$"
        ],
        correctIndex: 0,
        solution: "Đặt $F(x, y) = x^3 + y^3 - 15xy = 0$. Có $F'_x = 3x^2 - 15y,\\; F'_y = 3y^2 - 15x$. Vậy $y' = -\\frac{F'_x}{F'_y} = \\frac{-3x^2 + 15y}{3y^2 - 15x}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 3 của hàm số $f(x) = \\sin 2x$ tại $x = 0$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx -2x + \\dfrac{4}{3}x^3$",
          "$f(x) \\approx 2x - \\dfrac{4}{3}x^3$",
          "$f(x) \\approx 2x - 8x^3$",
          "$f(x) \\approx 2x + \\dfrac{4}{3}x^3$"
        ],
        correctIndex: 1,
        solution: "Từ $\\sin u \\approx u - \\frac{u^3}{6}$, thay $u = 2x$: $\\sin 2x \\approx 2x - \\frac{8x^3}{6} = 2x - \\frac{4}{3}x^3$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 3 của hàm số $f(x) = \\sin x$ tại $x = 0$, giá trị gần đúng của $\\sin 0,4$ là",
        options: ["$0,389333$", "$0,400000$", "$0,336000$", "$0,410667$"],
        correctIndex: 0,
        solution: "$\\sin 0,4 \\approx 0,4 - \\frac{(0,4)^3}{6} = 0,4 - \\frac{0,064}{6} \\approx 0,389333$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y\\,dy = x\\,dx$ thỏa điều kiện đầu $y(0) = 1$ là",
        options: [
          "$y = \\sqrt{x^2 + 1}$",
          "$y = \\sqrt{\\dfrac{x^2}{2} + 1}$",
          "$y = \\sqrt{-x^2 + 1}$",
          "$y = x + 1$"
        ],
        correctIndex: 0,
        solution: "Tích phân hai vế: $\\frac{y^2}{2} = \\frac{x^2}{2} + C \\Rightarrow y^2 = x^2 + 2C$. Thay $y(0) = 1 \\Rightarrow 2C = 1$. Do $y(0) = 1 > 0$ nên $y = \\sqrt{x^2 + 1}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_e^{+\\infty} \\dfrac{dx}{x\\ln^3 x}$ có giá trị là",
        options: ["$\\dfrac{1}{2}$", "$-\\dfrac{1}{2}$", "$1$", "$\\dfrac{1}{4}$"],
        correctIndex: 0,
        solution: "Đặt $u = \\ln x \\Rightarrow I = \\int_1^{+\\infty} u^{-3}\\,du = \\lim_{b\\to+\\infty} \\left[-\\frac{1}{2u^2}\\right]_1^b = \\frac{1}{2}$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^1 \\dfrac{dx}{\\sqrt[3]{x^2}}$ bằng",
        options: [
          "$I = \\lim_{a\\to 0^+} \\dfrac{3}{2}(1 - \\sqrt[3]{a^2})$",
          "$I = \\lim_{a\\to 0^+} 3(\\sqrt[3]{a} - 1)$",
          "$I = \\lim_{a\\to 0^+} 3(1 - \\sqrt[3]{a})$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{3}(1 - \\sqrt[3]{a})$"
        ],
        correctIndex: 2,
        solution: "Nguyên hàm của $x^{-2/3}$ là $3x^{1/3} = 3\\sqrt[3]{x}$. Do đó $I = \\lim_{a\\to 0^+} [3\\sqrt[3]{x}]_a^1 = \\lim_{a\\to 0^+} 3(1 - \\sqrt[3]{a})$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_1^{+\\infty} \\dfrac{\\sqrt{x} + 1}{\\sqrt{x^5} + 1}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_1^{+\\infty} \\dfrac{dx}{x}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^{\\frac{3}{2}}}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^2}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{\\sqrt{x}}$"
        ],
        correctIndex: 2,
        solution: "Khi $x \\to +\\infty$, $\\frac{\\sqrt{x} + 1}{\\sqrt{x^5} + 1} \\sim \\frac{x^{1/2}}{x^{5/2}} = \\frac{1}{x^2}$, nên cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{dx}{x^2}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3y^2 + 6x)\\,dx + (3x^2 + 6y)\\,dy$",
          "$df(x; y) = (3x^2 - 6y)\\,dx + (3y^2 - 6x)\\,dy$",
          "$df(x; y) = (3x^2 + 6y)\\,dx - (3y^2 + 6x)\\,dy$"
        ],
        correctIndex: 0,
        solution: "Có $f'_x = 3x^2 + 6y,\\; f'_y = 3y^2 + 6x \\Rightarrow df = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(0; -2),\\; M_2(0; 2)$",
          "$M_1(0; 0),\\; M_2(2; 2)$",
          "$M_1(-2; 0),\\; M_2(2; 0)$",
          "$M_1(0; 0),\\; M_2(-2; -2)$"
        ],
        correctIndex: 3,
        solution: "Giải $3x^2 + 6y = 0,\\; 3y^2 + 6x = 0$ được hai điểm dừng $M_1(0; 0)$ và $M_2(-2; -2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại điểm $(-2; -2)$",
          "Hàm số đã cho đạt cực đại tại điểm $(0; 0)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-2; -2)$",
          "Hàm số đã cho không có cực trị"
        ],
        correctIndex: 2,
        solution: "Có $A = 6x,\\; B = 6,\\; C = 6y$. Tại $(-2; -2)$: $A = -12 < 0,\\; \\Delta = 144 - 36 = 108 > 0$ nên đạt cực đại tại $(-2; -2)$. Tại $(0; 0)$: $\\Delta = -36 < 0$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(-3; 1),\\; M_2(-3; -1)$",
          "$M_1(1; -3),\\; M_2(-1; 3)$",
          "$M_1(-3; 1),\\; M_2(3; -1)$",
          "$M_1(-3; -1),\\; M_2(3; 1)$"
        ],
        correctIndex: 2,
        solution: "Giải $2x + \\lambda y = 0,\\; 18y + \\lambda x = 0 \\Rightarrow x^2 = 9y^2 \\Rightarrow x = \\pm 3y$. Vì $xy = -3 < 0$ nên $x = -3y \\Rightarrow -3y^2 = -3 \\Rightarrow y = \\pm 1$. Được $M_1(-3; 1),\\; M_2(3; -1)$ (cùng ứng với $\\lambda = 6$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = 2dx^2 + 2\\lambda dxdy + 36dy^2$",
          "$d^2L(x; y) = dx^2 + \\lambda dxdy + 9dy^2$",
          "$d^2L(x; y) = 2dx^2 + \\lambda dxdy + 18dy^2$",
          "$d^2L(x; y) = 2dx^2 + 2\\lambda dxdy + 18dy^2$"
        ],
        correctIndex: 3,
        solution: "Có $L''_{xx} = 2,\\; L''_{xy} = \\lambda,\\; L''_{yy} = 18 \\Rightarrow d^2L = 2dx^2 + 2\\lambda dxdy + 18dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại $(-3; 1)$ và đạt cực tiểu tại $(3; -1)$",
          "Hàm số đã cho đạt cực tiểu tại $(-3; 1)$ và đạt cực đại tại $(3; -1)$",
          "Hàm số đã cho đạt cực tiểu tại $(-3; 1)$ và $(3; -1)$",
          "Hàm số đã cho đạt cực đại tại $(-3; 1)$ và $(3; -1)$"
        ],
        correctIndex: 2,
        solution: "Với $\\lambda = 6$ và vi phân điều kiện $y\\,dx + x\\,dy = 0$: tại $(-3; 1)$ có $dx = 3dy \\Rightarrow d^2L = 2(3dy)^2 + 12(3dy)dy + 18dy^2 = 72dy^2 > 0$. Tương tự tại $(3; -1)$ cũng có $dx = 3dy \\Rightarrow d^2L = 72dy^2 > 0$. Vậy đạt cực tiểu tại cả hai điểm."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^2 dx \\int_0^x (6xy + 3)\\,dy$ có giá trị là",
        options: ["$6$", "$18$", "$36$", "$-18$"],
        correctIndex: 1,
        solution: "Tích phân trong: $[3xy^2 + 3y]_0^x = 3x^3 + 3x$. Tích phân ngoài: $\\int_0^2 (3x^3 + 3x)\\,dx = \\left[\\frac{3}{4}x^4 + \\frac{3}{2}x^2\\right]_0^2 = 12 + 6 = 18$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_0^2 dx \\int_0^2 f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_0^{x-2} f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_0^{2-x} f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_{2-x}^2 f(x, y)\\,dy$"
        ],
        correctIndex: 2,
        solution: "Miền tam giác giới hạn bởi $x = 0,\\; y = 0,\\; x + y = 2$ là $0 \\le x \\le 2,\\; 0 \\le y \\le 2 - x$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$1$", "$2$", "$-2$", "$4$"],
        correctIndex: 1,
        solution: "Tích phân trong: $[3xy^2 - y]_0^{2-x} = 3x(2-x)^2 - (2-x) = 3x^3 - 12x^2 + 13x - 2$. Tích phân từ $0$ đến $2$: $12 - 32 + 26 - 4 = 2$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^4 dx \\int_0^{\\sqrt{x}} f(x, y)\\,dy$, ta được",
        options: [
          "$I = \\int_0^2 dy \\int_{\\sqrt{y}}^4 f(x, y)\\,dx$",
          "$I = \\int_0^2 dy \\int_{y^2}^4 f(x, y)\\,dx$",
          "$I = \\int_0^4 dy \\int_{y^2}^4 f(x, y)\\,dx$",
          "$I = \\int_0^2 dy \\int_0^{y^2} f(x, y)\\,dx$"
        ],
        correctIndex: 1,
        solution: "Từ $0 \\le y \\le \\sqrt{x}$ và $0 \\le x \\le 4$, suy ra $0 \\le y \\le 2$ và $y^2 \\le x \\le 4$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L (2x - 3y)\\,dl$, với $L$ là đoạn thẳng nối từ $A(0; 1)$ đến $B(4; 4)$.",
        options: ["$-\\dfrac{35}{4}$", "$-35$", "$\\dfrac{35}{2}$", "$-\\dfrac{35}{2}$"],
        correctIndex: 3,
        solution: "Tham số hóa $x = 4t,\\; y = 1 + 3t$ ($0 \\le t \\le 1$), $dl = \\sqrt{4^2 + 3^2}\\,dt = 5\\,dt$. Có $2x - 3y = -t - 3 \\Rightarrow I = \\int_0^1 5(-t - 3)\\,dt = -\\frac{35}{2}$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (y)\\,dx + (2x + 1)\\,dy$, với $C$ là đoạn thẳng nối từ $A(-1; 1)$ đến $B(2; 4)$.",
        options: ["$-\\dfrac{27}{2}$", "$27$", "$\\dfrac{15}{2}$", "$\\dfrac{27}{2}$"],
        correctIndex: 3,
        solution: "Tham số hóa $x = -1 + 3t,\\; y = 1 + 3t$ ($0 \\le t \\le 1$), $dx = dy = 3\\,dt$. Khi đó $I = \\int_0^1 [(1 + 3t) + (-1 + 6t)]\\cdot 3\\,dt = \\int_0^1 27t\\,dt = \\frac{27}{2}$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (-2y + e^x)\\,dx + (x)\\,dy$, với $C$ là biên của tam giác $OAB$ với $O(0; 0),\\; A(2; 0),\\; B(0; 2)$, lấy theo chiều dương.",
        options: ["$-2$", "$6$", "$-6$", "$12$"],
        correctIndex: 1,
        solution: "Có $Q'_x - P'_y = 1 - (-2) = 3$. Diện tích tam giác $OAB$ là $S = \\frac{1}{2}\\cdot 2 \\cdot 2 = 2$. Vậy $I = 3 \\cdot 2 = 6$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\dfrac{1}{3}\\right)^n$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{3}{2}\\left(1 - \\left(\\dfrac{1}{3}\\right)^n\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 - \\left(\\dfrac{1}{3}\\right)^{n+1}\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 + \\left(\\dfrac{1}{3}\\right)^n\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 - \\left(\\dfrac{1}{3}\\right)^n\\right)$"
        ],
        correctIndex: 3,
        solution: "Tổng cấp số nhân $u_1 = \\frac{1}{3},\\; q = \\frac{1}{3}$: $S_n = \\frac{1}{3} \\cdot \\frac{1 - (1/3)^n}{2/3} = \\frac{1}{2}\\left(1 - \\left(\\frac{1}{3}\\right)^n\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{4n\\sqrt{n} + 7\\sqrt{n}}{\\ln^2 n + 4n^2 + 1}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{\\sqrt{n}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^2}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{4n^{3/2}}{4n^2} = \\frac{1}{\\sqrt{n}}$, nên cùng tính phân kỳ với $\\sum_{n=1}^{+\\infty} \\frac{1}{\\sqrt{n}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{3^n}{n \\cdot 2^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{2}{3}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{2}{3}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{3}{2}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{3}{2}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 3,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{3n}{2(n + 1)} = \\frac{3}{2} > 1$, nên chuỗi phân kỳ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(\\dfrac{3n + 1}{n + 3}\\right)^n$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{1}{3}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = 3$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = 3$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{1}{3}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 1,
        solution: "$C = \\lim_{n\\to+\\infty} \\frac{3n + 1}{n + 3} = 3 > 1$, nên chuỗi phân kỳ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 6 ====================
  {
    id: "de6",
    label: "Đề số 6",
    title: "Đề ôn tập số 6 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^2 - 3x - 4y$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = xy$ với điều kiện $x + 3y = 18$ và hàm Lagrange $L(x; y) = xy + \\lambda(18 - x - 3y)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (6xy + 3)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = x,\\; y = 2x,\\; x = 1$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = e^{2t} \\\\ y = t^2 + 2t \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = 0$ là",
        options: ["$2$", "$-1$", "$1$", "$4$"],
        correctIndex: 2,
        solution: "Có $x'(t) = 2e^{2t},\\; y'(t) = 2t + 2$. Tại $t = 0$: $x'(0) = 2,\\; y'(0) = 2 \\Rightarrow y'(x) = \\frac{2}{2} = 1$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ẩn",
        groupId: null,
        prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $e^{xy} + x^2 = y + 7$. Đạo hàm $y'(x)$ là",
        options: [
          "$y' = \\dfrac{-xe^{xy} + 1}{ye^{xy} + 2x}$",
          "$y' = \\dfrac{xe^{xy} - 1}{ye^{xy} + 2x}$",
          "$y' = \\dfrac{ye^{xy} + 2x}{xe^{xy} - 1}$",
          "$y' = \\dfrac{-ye^{xy} - 2x}{xe^{xy} - 1}$"
        ],
        correctIndex: 3,
        solution: "Đặt $F(x, y) = e^{xy} + x^2 - y - 7 = 0$. Có $F'_x = ye^{xy} + 2x,\\; F'_y = xe^{xy} - 1$. Vậy $y' = -\\frac{F'_x}{F'_y} = \\frac{-ye^{xy} - 2x}{xe^{xy} - 1}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 4 của hàm số $f(x) = \\cos 2x$ tại $x = 0$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx 1 - 4x^2 + 16x^4$",
          "$f(x) \\approx 1 - 2x^2 - \\dfrac{2}{3}x^4$",
          "$f(x) \\approx 1 + 2x^2 - \\dfrac{2}{3}x^4$",
          "$f(x) \\approx 1 - 2x^2 + \\dfrac{2}{3}x^4$"
        ],
        correctIndex: 3,
        solution: "Từ $\\cos u \\approx 1 - \\frac{u^2}{2} + \\frac{u^4}{24}$, thay $u = 2x$: $\\cos 2x \\approx 1 - 2x^2 + \\frac{16x^4}{24} = 1 - 2x^2 + \\frac{2}{3}x^4$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 4 của hàm số $f(x) = \\cos x$ tại $x = 0$, giá trị gần đúng của $\\cos 0,4$ là",
        options: ["$0,865600$", "$0,920000$", "$0,918933$", "$0,921067$"],
        correctIndex: 3,
        solution: "$\\cos 0,4 \\approx 1 - \\frac{(0,4)^2}{2} + \\frac{(0,4)^4}{24} = 1 - 0,08 + 0,001067 \\approx 0,921067$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $2y\\,dx = e^x\\,dy$ thỏa điều kiện đầu $y(0) = 1$ là",
        options: [
          "$y = e^{2 - 2e^{-x}}$",
          "$y = e^{-2 + 2e^{-x}}$",
          "$y = e^{2e^x - 2}$",
          "$y = e^{-2e^x + 2}$"
        ],
        correctIndex: 0,
        solution: "Tách biến: $\\frac{dy}{y} = 2e^{-x}\\,dx \\Rightarrow \\ln|y| = -2e^{-x} + C$. Thay $y(0) = 1 \\Rightarrow 0 = -2 + C \\Rightarrow C = 2$. Vậy $y = e^{2 - 2e^{-x}}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_1^{+\\infty} \\dfrac{dx}{x(x + 3)}$ có giá trị là",
        options: ["$\\dfrac{2\\ln 2}{3}$", "$\\dfrac{\\ln 2}{3}$", "$\\dfrac{2\\ln 2}{3} + 1$", "$\\dfrac{4\\ln 2}{3}$"],
        correctIndex: 0,
        solution: "Tách $\\frac{1}{x(x+3)} = \\frac{1}{3}\\left(\\frac{1}{x} - \\frac{1}{x+3}\\right)$. Do đó $I = \\frac{1}{3}\\lim_{b\\to+\\infty} \\left[\\ln\\frac{x}{x+3}\\right]_1^b = \\frac{1}{3}\\left(0 - \\ln\\frac{1}{4}\\right) = \\frac{2\\ln 2}{3}$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^1 \\ln x\\,dx$ bằng",
        options: [
          "$I = \\lim_{a\\to 0^+} (1 + a\\ln a - a)$",
          "$I = \\lim_{a\\to 0^+} \\left(-1 - \\dfrac{1}{a}\\right)$",
          "$I = \\lim_{a\\to 0^+} (-1 + a\\ln a + a)$",
          "$I = \\lim_{a\\to 0^+} (-1 - a\\ln a + a)$"
        ],
        correctIndex: 3,
        solution: "Nguyên hàm của $\\ln x$ là $x\\ln x - x$. Do đó $I = \\lim_{a\\to 0^+} [x\\ln x - x]_a^1 = \\lim_{a\\to 0^+} (-1 - a\\ln a + a)$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_0^1 \\dfrac{e^x + 1}{x(x + 1)(2 - x)}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_0^1 \\dfrac{dx}{\\sqrt{x}}$",
          "$\\int_0^1 \\dfrac{dx}{x^3}$",
          "$\\int_0^1 \\dfrac{dx}{x}$",
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{3}{2}}}$"
        ],
        correctIndex: 2,
        solution: "Khi $x \\to 0^+$, $\\frac{e^x + 1}{x(x + 1)(2 - x)} \\sim \\frac{2}{2x} = \\frac{1}{x}$, nên cùng tính phân kỳ với $\\int_0^1 \\frac{dx}{x}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 - 3)\\,dx - (2y - 4)\\,dy$",
          "$df(x; y) = (3x^2 + 3)\\,dx + (2y + 4)\\,dy$",
          "$df(x; y) = (3x^2 - 3)\\,dx + (2y - 4)\\,dy$",
          "$df(x; y) = (2y - 4)\\,dx + (3x^2 - 3)\\,dy$"
        ],
        correctIndex: 2,
        solution: "Có $f'_x = 3x^2 - 3,\\; f'_y = 2y - 4 \\Rightarrow df = (3x^2 - 3)\\,dx + (2y - 4)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(1; 2),\\; M_2(-1; -2)$",
          "$M_1(1; 2),\\; M_2(-1; 2)$",
          "$M_1(1; -2),\\; M_2(-1; -2)$",
          "$M_1(2; 1),\\; M_2(2; -1)$"
        ],
        correctIndex: 1,
        solution: "Giải $3x^2 - 3 = 0 \\Rightarrow x = \\pm 1$ và $2y - 4 = 0 \\Rightarrow y = 2$. Được $M_1(1; 2)$ và $M_2(-1; 2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại điểm $(-1; 2)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(1; 2)$",
          "Hàm số đã cho đạt cực đại tại điểm $(1; 2)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-1; 2)$"
        ],
        correctIndex: 1,
        solution: "Có $A = 6x,\\; B = 0,\\; C = 2$. Tại $(1; 2)$: $A = 6 > 0,\\; \\Delta = 12 > 0$, nên hàm đạt cực tiểu tại $(1; 2)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: ["$M(3; 9)$", "$M(9; 3)$", "$M(18; 0)$", "$M(-9; -3)$"],
        correctIndex: 1,
        solution: "Giải $y - \\lambda = 0,\\; x - 3\\lambda = 0 \\Rightarrow x = 3y$. Thế vào $x + 3y = 18 \\Rightarrow y = 3, x = 9$."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = 2dxdy$",
          "$d^2L(x; y) = 2\\lambda dxdy$",
          "$d^2L(x; y) = dxdy$",
          "$d^2L(x; y) = 2dx^2 + 2dy^2$"
        ],
        correctIndex: 0,
        solution: "Có $L''_{xx} = 0,\\; L''_{xy} = 1,\\; L''_{yy} = 0 \\Rightarrow d^2L = 2dxdy$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại $(9; 3)$",
          "Hàm số đã cho đạt cực đại tại $(9; 3)$",
          "Hàm số đã cho đạt cực đại tại $(-9; -3)$",
          "Hàm số đã cho không đạt cực trị tại $(9; 3)$"
        ],
        correctIndex: 1,
        solution: "Từ $dx + 3dy = 0 \\Rightarrow dx = -3dy$, suy ra $d^2L = -6dy^2 < 0$, nên hàm đạt cực đại tại $(9; 3)$."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_1^2 dx \\int_0^3 (x + 3y)\\,dy$ có giá trị là",
        options: ["$\\dfrac{9}{2}$", "$36$", "$18$", "$-18$"],
        correctIndex: 2,
        solution: "Tích phân trong: $\\left[xy + \\frac{3}{2}y^2\\right]_0^3 = 3x + \\frac{27}{2}$. Tích phân ngoài: $\\int_1^2 \\left(3x + \\frac{27}{2}\\right)dx = \\frac{9}{2} + \\frac{27}{2} = 18$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_0^1 dx \\int_x^{2x} f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_{2x}^x f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_x^{2x} f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_{\\frac{x}{2}}^x f(x, y)\\,dy$"
        ],
        correctIndex: 0,
        solution: "Với $0 \\le x \\le 1$ ta có $x \\le 2x$, nên $I = \\int_0^1 dx \\int_x^{2x} f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$\\dfrac{15}{2}$", "$\\dfrac{15}{4}$", "$-\\dfrac{15}{4}$", "$\\dfrac{3}{2}$"],
        correctIndex: 1,
        solution: "Tích phân trong: $[3xy^2 + 3y]_x^{2x} = 9x^3 + 3x$. Tích phân từ $0$ đến $1$: $\\frac{9}{4} + \\frac{3}{2} = \\frac{15}{4}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_1^e dx \\int_0^{\\ln x} f(x, y)\\,dy$, ta được",
        options: [
          "$I = \\int_0^1 dy \\int_{e^y}^e f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_1^{e^y} f(x, y)\\,dx$",
          "$I = \\int_1^e dy \\int_0^{\\ln y} f(x, y)\\,dx$",
          "$I = \\int_0^e dy \\int_{e^y}^e f(x, y)\\,dx$"
        ],
        correctIndex: 0,
        solution: "Từ $0 \\le y \\le \\ln x$ và $1 \\le x \\le e$, suy ra $0 \\le y \\le 1$ và $e^y \\le x \\le e$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L (x + y)\\,dl$, với $L$ là phần đường tròn $x^2 + y^2 = 1$ nằm trong góc phần tư thứ nhất ($x \\ge 0,\\; y \\ge 0$).",
        options: ["$-2$", "$4$", "$2$", "$1$"],
        correctIndex: 2,
        solution: "Tham số hóa $x = \\cos t,\\; y = \\sin t$ ($0 \\le t \\le \\frac{\\pi}{2}$), $dl = dt$. Khi đó $I = \\int_0^{\\pi/2} (\\cos t + \\sin t)\\,dt = 1 + 1 = 2$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (2xy)\\,dx + (x^2 + 1)\\,dy$, với $C$ là đường $x = t + 1,\\; y = t^2$, $t$ tăng từ $0$ đến $1$.",
        options: ["$10$", "$\\dfrac{9}{2}$", "$5$", "$-5$"],
        correctIndex: 2,
        solution: "Nhận xét $P'_y = 2x = Q'_x$ nên tích phân là vi phân toàn phần của $U(x, y) = x^2y + y$. Từ $t=0$ ($(1;0)$) đến $t=1$ ($(2;1)$): $I = U(2;1) - U(1;0) = (4 + 1) - 0 = 5$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (y + e^x)\\,dx + (4x + \\sin y)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : x^2 + y^2 \\le 9\\}$, lấy theo chiều dương.",
        options: ["$45\\pi$", "$-27\\pi$", "$54\\pi$", "$27\\pi$"],
        correctIndex: 3,
        solution: "Có $Q'_x - P'_y = 4 - 1 = 3$. Diện tích hình tròn $R = 3$ là $9\\pi$. Vậy $I = 3 \\cdot 9\\pi = 27\\pi$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{n(n + 2)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{2}\\left(\\dfrac{3}{2} - \\dfrac{1}{n} - \\dfrac{1}{n + 1}\\right)$",
          "$S_n = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{n + 2}\\right)$",
          "$S_n = \\dfrac{3}{2} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2}$",
          "$S_n = \\dfrac{1}{2}\\left(\\dfrac{3}{2} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2}\\right)$"
        ],
        correctIndex: 3,
        solution: "Tách $\\frac{1}{k(k+2)} = \\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k+2}\\right)$, cộng khử liên tiếp còn $S_n = \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{n+1} - \\frac{1}{n+2}\\right) = \\frac{1}{2}\\left(\\frac{3}{2} - \\frac{1}{n+1} - \\frac{1}{n+2}\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{\\sqrt{n} + 1}{n^3\\sqrt{n^2 + 1}}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{7}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^4}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^7}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{9}{2}}}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{n^{1/2}}{n^3 \\cdot n} = \\frac{1}{n^{7/2}}$, nên cùng tính hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^{7/2}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{n!}{n^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = e$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = e^{-1}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = e^{-1}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = e$ nên chuỗi hội tụ"
        ],
        correctIndex: 1,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{1}{(1 + 1/n)^n} = e^{-1} < 1$, nên chuỗi hội tụ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(\\dfrac{5n^2 + 1}{2n^2 + n}\\right)^n$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{5}{2}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{5}{2}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{5}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{5}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 0,
        solution: "$C = \\lim_{n\\to+\\infty} \\frac{5n^2 + 1}{2n^2 + n} = \\frac{5}{2} > 1$, nên chuỗi phân kỳ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 7 ====================
  {
    id: "de7",
    label: "Đề số 7",
    title: "Đề ôn tập số 7 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^3 + 6xy + 2$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = 2x + y + 2$ với điều kiện $x^2 + y^2 = 5$ và hàm Lagrange $L(x; y) = 2x + y + 2 + \\lambda(5 - x^2 - y^2)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (4xy)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = x^2,\\; y = 4$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = x^5 + 2x^3 + x + 1,\\; x \\in \\mathbb{R}$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = 5$, tức $(f^{-1})'(5)$, bằng",
        options: ["$\\dfrac{1}{13}$", "$\\dfrac{1}{5}$", "$\\dfrac{1}{12}$", "$\\dfrac{1}{3276}$"],
        correctIndex: 2,
        solution: "Nhận xét $f(1) = 1 + 2 + 1 + 1 = 5 \\Rightarrow x_0 = 1$. Có $f'(x) = 5x^4 + 6x^2 + 1 \\Rightarrow f'(1) = 12$. Vậy $(f^{-1})'(5) = \\frac{1}{12}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = t^3 \\\\ y = \\ln(t^2 + 1) \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = 2$ là",
        options: ["$-\\dfrac{1}{15}$", "$\\dfrac{4}{5}$", "$\\dfrac{48}{5}$", "$\\dfrac{1}{15}$"],
        correctIndex: 3,
        solution: "Có $x'(t) = 3t^2,\\; y'(t) = \\frac{2t}{t^2 + 1}$. Tại $t = 2$: $x'(2) = 12,\\; y'(2) = \\frac{4}{5} \\Rightarrow y'(x) = \\frac{4/5}{12} = \\frac{1}{15}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 3 của hàm số $f(x) = \\dfrac{1}{x}$ tại $x = 1$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx 1 - (x + 1) + (x + 1)^2 - (x + 1)^3$",
          "$f(x) \\approx 1 - (x - 1) + 2(x - 1)^2 - 6(x - 1)^3$",
          "$f(x) \\approx 1 - (x - 1) + (x - 1)^2 - (x - 1)^3$",
          "$f(x) \\approx 1 - (x - 1) + (x - 1)^2 + (x - 1)^3$"
        ],
        correctIndex: 2,
        solution: "Đặt $u = x - 1$: $\\frac{1}{1 + u} \\approx 1 - u + u^2 - u^3 = 1 - (x - 1) + (x - 1)^2 - (x - 1)^3$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 2 của hàm số $f(x) = \\sqrt{x}$ tại $x = 9$, giá trị gần đúng của $\\sqrt{8,7}$ là",
        options: ["$2,949583$", "$2,949167$", "$2,950417$", "$2,950000$"],
        correctIndex: 0,
        solution: "Có $f(9) = 3,\\; f'(9) = \\frac{1}{6},\\; f''(9) = -\\frac{1}{108}$. Vậy $\\sqrt{8,7} \\approx 3 + \\frac{1}{6}(-0,3) - \\frac{1}{216}(-0,3)^2 = 3 - 0,05 - 0,000417 \\approx 2,949583$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y' + y = 3$ thỏa điều kiện đầu $y(0) = 2$ là",
        options: ["$y = -e^x + 3$", "$y = 3 + 5e^{-x}$", "$y = 2e^{-x}$", "$y = 3 - e^{-x}$"],
        correctIndex: 3,
        solution: "Nghiệm tổng quát $y = 3 + Ce^{-x}$. Thay $y(0) = 2 \\Rightarrow 3 + C = 2 \\Rightarrow C = -1$. Vậy $y = 3 - e^{-x}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{+\\infty} \\dfrac{dx}{(x + 1)(x + 2)}$ có giá trị là",
        options: ["$\\ln 2$", "$\\ln 2 + 1$", "$2\\ln 2$", "Tích phân phân kỳ"],
        correctIndex: 0,
        solution: "Tách $\\frac{1}{(x+1)(x+2)} = \\frac{1}{x+1} - \\frac{1}{x+2}$. Do đó $I = \\lim_{b\\to+\\infty} \\left[\\ln\\frac{x+1}{x+2}\\right]_0^b = 0 - \\ln\\frac{1}{2} = \\ln 2$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{\\pi/4} \\dfrac{1 + \\tan^2 x}{\\tan^2 x}\\,dx$ bằng",
        options: [
          "$I = \\lim_{a\\to 0^+} \\left(\\dfrac{1}{\\tan a} - 1\\right)$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{3}\\left(\\dfrac{1}{\\tan a} + 1\\right)$",
          "$I = \\lim_{a\\to 0^+} \\left(1 - \\dfrac{1}{\\tan a}\\right)$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{2}\\left(\\dfrac{1}{\\tan^2 a} - 1\\right)$"
        ],
        correctIndex: 0,
        solution: "Đặt $u = \\tan x \\Rightarrow \\int_a^{\\pi/4} u^{-2}\\,du = \\left[-\\frac{1}{\\tan x}\\right]_a^{\\pi/4} = \\frac{1}{\\tan a} - 1$. Lấy giới hạn khi $a \\to 0^+$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_1^{+\\infty} \\dfrac{x\\sqrt{x} + 4}{x^4 + 3x^2 + 1}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^3}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^4}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^{\\frac{5}{2}}}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^5}$"
        ],
        correctIndex: 2,
        solution: "Khi $x \\to +\\infty$, hàm tương đương $\\frac{x^{3/2}}{x^4} = \\frac{1}{x^{5/2}}$, nên cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{dx}{x^{5/2}}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 + 6y)\\,dx - (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3y^2 + 6x)\\,dx + (3x^2 + 6y)\\,dy$",
          "$df(x; y) = (3x^2 - 6y)\\,dx + (3y^2 - 6x)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Có $f'_x = 3x^2 + 6y,\\; f'_y = 3y^2 + 6x \\Rightarrow df = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(0; 0),\\; M_2(2; 2)$",
          "$M_1(-2; 0),\\; M_2(2; 0)$",
          "$M_1(0; 0),\\; M_2(-2; -2)$",
          "$M_1(0; -2),\\; M_2(0; 2)$"
        ],
        correctIndex: 2,
        solution: "Giải $3x^2 + 6y = 0,\\; 3y^2 + 6x = 0$ được $M_1(0; 0)$ và $M_2(-2; -2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho không có cực trị",
          "Hàm số đã cho đạt cực đại tại điểm $(0; 0)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(-2; -2)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-2; -2)$"
        ],
        correctIndex: 3,
        solution: "Có $A = 6x,\\; B = 6,\\; C = 6y$. Tại $(-2; -2)$: $A = -12 < 0,\\; \\Delta = 108 > 0$, nên đạt cực đại tại $(-2; -2)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(1; 2),\\; M_2(-1; -2)$",
          "$M_1(2; 1),\\; M_2(-2; 1)$",
          "$M_1(2; 1),\\; M_2(-2; -1)$",
          "$M_1(2; -1),\\; M_2(-2; 1)$"
        ],
        correctIndex: 2,
        solution: "Giải $2 - 2\\lambda x = 0,\\; 1 - 2\\lambda y = 0 \\Rightarrow x = 2y$. Thế vào $x^2 + y^2 = 5 \\Rightarrow 5y^2 = 5 \\Rightarrow y = \\pm 1$. Được $M_1(2; 1)$ ($\\lambda = \\frac{1}{2}$) và $M_2(-2; -1)$ ($\\lambda = -\\frac{1}{2}$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = -2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -\\lambda dx^2 - \\lambda dy^2$",
          "$d^2L(x; y) = 2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -2\\lambda dx^2 - 2\\lambda dy^2$"
        ],
        correctIndex: 3,
        solution: "Có $L''_{xx} = -2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = -2\\lambda \\Rightarrow d^2L = -2\\lambda dx^2 - 2\\lambda dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại $(2; 1)$ và $(-2; -1)$",
          "Hàm số đã cho đạt cực đại tại $(2; 1)$ và đạt cực tiểu tại $(-2; -1)$",
          "Hàm số đã cho đạt cực tiểu tại $(2; 1)$ và đạt cực đại tại $(-2; -1)$",
          "Hàm số đã cho đạt cực đại tại $(2; 1)$ và $(-2; -1)$"
        ],
        correctIndex: 1,
        solution: "Tại $(2; 1)$: $\\lambda = \\frac{1}{2} \\Rightarrow d^2L < 0$ (cực đại). Tại $(-2; -1)$: $\\lambda = -\\frac{1}{2} \\Rightarrow d^2L > 0$ (cực tiểu)."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^1 dx \\int_{x^3}^x (2xy - 3x + 2y)\\,dy$ có giá trị là",
        options: ["$-\\dfrac{71}{840}$", "$\\dfrac{89}{840}$", "$-\\dfrac{71}{420}$", "$-\\dfrac{2}{5}$"],
        correctIndex: 0,
        solution: "Tích phân trong: $[xy^2 - 3xy + y^2]_{x^3}^x = x^3 - 2x^2 - x^7 + 3x^4 - x^6$. Tích phân từ $0$ đến $1$: $\\frac{1}{4} - \\frac{2}{3} - \\frac{1}{8} + \\frac{3}{5} - \\frac{1}{7} = \\frac{210 - 560 - 105 + 504 - 120}{840} = -\\frac{71}{840}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_{-2}^2 dx \\int_4^{x^2} f(x, y)\\,dy$",
          "$I = \\int_{-2}^2 dx \\int_{x^2}^4 f(x, y)\\,dy$",
          "$I = \\int_{-2}^2 dx \\int_0^{x^2} f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_{x^2}^4 f(x, y)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Giao điểm của $y = x^2$ và $y = 4$ là $x = \\pm 2$. Trên $[-2, 2]$ có $x^2 \\le 4$, nên $I = \\int_{-2}^2 dx \\int_{x^2}^4 f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$0$", "$1$", "$\\dfrac{1}{2}$", "$-1$"],
        correctIndex: 0,
        solution: "Miền $D$ đối xứng qua trục $Oy$ và hàm $f(x, y) = 4xy$ là hàm lẻ theo $x$ ($f(-x, y) = -f(x, y)$), nên $I = 0$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^1 dy \\int_{y^2}^1 f(x, y)\\,dx$, ta được",
        options: [
          "$I = \\int_0^1 dx \\int_{\\sqrt{x}}^1 f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_{x^2}^1 f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_0^{x^2} f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_0^{\\sqrt{x}} f(x, y)\\,dy$"
        ],
        correctIndex: 3,
        solution: "Từ $y^2 \\le x \\le 1$ và $0 \\le y \\le 1$, suy ra $0 \\le x \\le 1$ và $0 \\le y \\le \\sqrt{x}$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L \\dfrac{x + 3y}{\\sqrt{1 + 4y}}\\,dl$, với $L$ là cung có phương trình $y = x^2,\\; 0 \\le x \\le 2$.",
        options: ["$2$", "$10$", "$11$", "$-10$"],
        correctIndex: 1,
        solution: "Do $dl = \\sqrt{1 + 4y}\\,dx$, ta được $I = \\int_0^2 (x + 3x^2)\\,dx = \\left[\\frac{x^2}{2} + x^3\\right]_0^2 = 2 + 8 = 10$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (xy)\\,dx + (y)\\,dy$, với $C$ là cung parabol $y = x^2$ nối từ $A(1; 1)$ đến $B(2; 4)$.",
        options: ["$\\dfrac{45}{4}$", "$-\\dfrac{45}{4}$", "$\\dfrac{15}{4}$", "$\\dfrac{73}{12}$"],
        correctIndex: 0,
        solution: "Thế $y = x^2,\\; dy = 2x\\,dx$, $x$ từ $1$ đến $2$: $I = \\int_1^2 (x^3 + 2x^3)\\,dx = \\int_1^2 3x^3\\,dx = \\frac{3}{4}(16 - 1) = \\frac{45}{4}$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (x^3 + 3y)\\,dx + (x + \\sin y)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : 0 \\le x \\le 1,\\; 0 \\le y \\le 3\\}$, lấy theo chiều dương.",
        options: ["$6$", "$-12$", "$-6$", "$3$"],
        correctIndex: 2,
        solution: "Có $Q'_x - P'_y = 1 - 3 = -2$. Diện tích hình chữ nhật $D$ là $1 \\cdot 3 = 3$. Vậy $I = (-2) \\cdot 3 = -6$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{(3n + 2)(3n + 5)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{5} - \\dfrac{1}{3n + 2}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{5} + \\dfrac{1}{3n + 5}\\right)$",
          "$S_n = \\dfrac{1}{5} - \\dfrac{1}{3n + 5}$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{5} - \\dfrac{1}{3n + 5}\\right)$"
        ],
        correctIndex: 3,
        solution: "Tách $\\frac{1}{(3k+2)(3k+5)} = \\frac{1}{3}\\left(\\frac{1}{3k+2} - \\frac{1}{3k+5}\\right)$, khử liên tiếp còn $S_n = \\frac{1}{3}\\left(\\frac{1}{5} - \\frac{1}{3n+5}\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{n\\sqrt{n} + 4}{\\ln^2 n + 4n^2 + 1}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{\\sqrt{n}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^2}$"
        ],
        correctIndex: 1,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{n^{3/2}}{4n^2} = \\frac{1}{4\\sqrt{n}}$, nên cùng tính phân kỳ với $\\sum_{n=1}^{+\\infty} \\frac{1}{\\sqrt{n}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{(2n)!}{(n!)^2 5^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{5}{4}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{4}{5}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{5}{4}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{4}{5}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 1,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{(2n + 2)(2n + 1)}{(n + 1)^2 \\cdot 5} = \\frac{4}{5} < 1$, nên chuỗi hội tụ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(\\dfrac{n + 1}{4n - 1}\\right)^n$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{1}{4}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = 4$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{1}{4}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = 4$ nên chuỗi phân kỳ"
        ],
        correctIndex: 0,
        solution: "$C = \\lim_{n\\to+\\infty} \\frac{n + 1}{4n - 1} = \\frac{1}{4} < 1$, nên chuỗi hội tụ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 8 ====================
  {
    id: "de8",
    label: "Đề số 8",
    title: "Đề ôn tập số 8 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 - y^2 - 27x + 6y$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = x^2 + 9y^2$ với điều kiện $xy - 3 = 0$ và hàm Lagrange $L(x; y) = x^2 + 9y^2 + \\lambda(xy - 3)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (x + 2y)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = x^3,\\; y = x\\; (x \\ge 0)$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = x^3 + 2x - 4,\\; x \\in \\mathbb{R}$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = -7$, tức $(f^{-1})'(-7)$, bằng",
        options: ["$-\\dfrac{1}{5}$", "$\\dfrac{1}{149}$", "$\\dfrac{1}{5}$", "$5$"],
        correctIndex: 2,
        solution: "Nhận xét $f(-1) = -1 - 2 - 4 = -7 \\Rightarrow x_0 = -1$. Có $f'(x) = 3x^2 + 2 \\Rightarrow f'(-1) = 5$. Vậy $(f^{-1})'(-7) = \\frac{1}{5}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ẩn",
        groupId: null,
        prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $\\sin y = 3xy - 2x\\cos y + 4x$. Đạo hàm $y'(x)$ là",
        options: [
          "$y' = \\dfrac{3y - 2\\cos y + 4}{-2x\\sin y - 3x + \\cos y}$",
          "$y' = \\dfrac{-2x\\sin y - 3x + \\cos y}{-3y + 2\\cos y - 4}$",
          "$y' = \\dfrac{-3y + 2\\cos y - 4}{-2x\\sin y - 3x + \\cos y}$",
          "$y' = \\dfrac{2x\\sin y + 3x - \\cos y}{-3y + 2\\cos y - 4}$"
        ],
        correctIndex: 0,
        solution: "Đặt $F(x, y) = 3xy - 2x\\cos y + 4x - \\sin y = 0$. Có $F'_x = 3y - 2\\cos y + 4$, $F'_y = 3x + 2x\\sin y - \\cos y$. Vậy $y' = -\\frac{F'_x}{F'_y} = \\frac{3y - 2\\cos y + 4}{-2x\\sin y - 3x + \\cos y}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 2 của hàm số $f(x) = \\ln(x + 1)$ tại $x = 1$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx \\ln 2 + \\dfrac{1}{2}(x - 1) + \\dfrac{1}{8}(x - 1)^2$",
          "$f(x) \\approx \\ln 2 + \\dfrac{1}{2}(x - 1) - \\dfrac{1}{4}(x - 1)^2$",
          "$f(x) \\approx \\ln 2 + \\dfrac{1}{2}(x + 1) - \\dfrac{1}{8}(x + 1)^2$",
          "$f(x) \\approx \\ln 2 + \\dfrac{1}{2}(x - 1) - \\dfrac{1}{8}(x - 1)^2$"
        ],
        correctIndex: 3,
        solution: "Có $f(1) = \\ln 2,\\; f'(1) = \\frac{1}{2},\\; f''(1) = -\\frac{1}{4}$. Vậy $f(x) \\approx \\ln 2 + \\frac{1}{2}(x - 1) - \\frac{1}{8}(x - 1)^2$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 3 của hàm số $f(x) = \\dfrac{1}{x}$ tại $x = 1$, giá trị gần đúng của $\\dfrac{1}{0,9}$ là",
        options: ["$1,126000$", "$1,110000$", "$1,109000$", "$1,111000$"],
        correctIndex: 3,
        solution: "Dùng $\\frac{1}{x} \\approx 1 - (x - 1) + (x - 1)^2 - (x - 1)^3$ với $x - 1 = -0,1$: $1 + 0,1 + 0,01 + 0,001 = 1,111000$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y' + y = e^{2x}$ thỏa điều kiện đầu $y(0) = 2$ là",
        options: [
          "$y = \\dfrac{e^{2x}}{3} - \\dfrac{5e^{-x}}{3}$",
          "$y = \\dfrac{e^{2x}}{3} + \\dfrac{5e^x}{3}$",
          "$y = \\dfrac{e^{2x}}{3} + \\dfrac{5e^{-x}}{3}$",
          "$y = e^{2x} + e^{-x}$"
        ],
        correctIndex: 2,
        solution: "Nghiệm tổng quát $y = \\frac{e^{2x}}{3} + Ce^{-x}$. Thay $y(0) = 2 \\Rightarrow \\frac{1}{3} + C = 2 \\Rightarrow C = \\frac{5}{3}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{+\\infty} xe^{-x}\\,dx$ có giá trị là",
        options: ["$1$", "$2$", "Tích phân phân kỳ", "$\\dfrac{1}{2}$"],
        correctIndex: 0,
        solution: "Tích phân từng phần: $I = \\lim_{b\\to+\\infty} [-(x + 1)e^{-x}]_0^b = 0 - (-1) = 1$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{\\pi/2} \\dfrac{\\cos x}{\\sqrt[3]{\\sin^2 x}}\\,dx$ bằng",
        options: [
          "$I = \\lim_{a\\to 0^+} 3(1 - \\sqrt[3]{\\sin a})$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{1}{3}(1 - \\sqrt[3]{\\sin a})$",
          "$I = \\lim_{a\\to 0^+} 3(\\sqrt[3]{\\sin a} - 1)$",
          "$I = \\lim_{a\\to 0^+} \\dfrac{3}{2}(1 - \\sqrt[3]{\\sin^2 a})$"
        ],
        correctIndex: 0,
        solution: "Đặt $u = \\sin x \\Rightarrow \\int_a^{\\pi/2} u^{-2/3}\\,du = [3\\sqrt[3]{\\sin x}]_a^{\\pi/2} = 3(1 - \\sqrt[3]{\\sin a})$. Lấy giới hạn khi $a \\to 0^+$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_0^1 \\dfrac{e^x + 1}{3x\\sin x + 2x}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_0^1 \\dfrac{dx}{\\sqrt{x}}$",
          "$\\int_0^1 \\dfrac{dx}{x}$",
          "$\\int_0^1 \\dfrac{dx}{x^2}$",
          "$\\int_0^1 \\dfrac{dx}{x^3}$"
        ],
        correctIndex: 1,
        solution: "Khi $x \\to 0^+$, tử $\\to 2$, mẫu $\\sim 2x$ (vì $3x\\sin x \\sim 3x^2$ nhỏ hơn $2x$). Do đó hàm $\\sim \\frac{1}{x}$, cùng tính phân kỳ với $\\int_0^1 \\frac{dx}{x}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 - 27)\\,dx - (-2y + 6)\\,dy$",
          "$df(x; y) = (3x^2 + 27)\\,dx + (-2y - 6)\\,dy$",
          "$df(x; y) = (-2y + 6)\\,dx + (3x^2 - 27)\\,dy$",
          "$df(x; y) = (3x^2 - 27)\\,dx + (-2y + 6)\\,dy$"
        ],
        correctIndex: 3,
        solution: "Có $f'_x = 3x^2 - 27,\\; f'_y = -2y + 6 \\Rightarrow df = (3x^2 - 27)\\,dx + (-2y + 6)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(3; -3),\\; M_2(-3; -3)$",
          "$M_1(3; 3),\\; M_2(-3; 3)$",
          "$M_1(3; 3),\\; M_2(-3; -3)$",
          "$M_1(3; 3),\\; M_2(3; -3)$"
        ],
        correctIndex: 1,
        solution: "Giải $3x^2 - 27 = 0 \\Rightarrow x = \\pm 3$ và $-2y + 6 = 0 \\Rightarrow y = 3$. Được $M_1(3; 3),\\; M_2(-3; 3)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại điểm $(3; 3)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-3; 3)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(3; 3)$",
          "Hàm số đã cho không có cực trị"
        ],
        correctIndex: 1,
        solution: "Có $A = 6x,\\; B = 0,\\; C = -2$. Tại $(-3; 3)$: $A = -18 < 0,\\; \\Delta = 36 > 0$, nên đạt cực đại tại $(-3; 3)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(3; 1),\\; M_2(-3; -1)$",
          "$M_1(1; 3),\\; M_2(-1; -3)$",
          "$M_1(3; -1),\\; M_2(-3; 1)$",
          "$M_1(3; 1),\\; M_2(3; -1)$"
        ],
        correctIndex: 0,
        solution: "Giải $2x + \\lambda y = 0,\\; 18y + \\lambda x = 0 \\Rightarrow x = 3y$ (do $xy = 3 > 0$). Thế vào được $M_1(3; 1),\\; M_2(-3; -1)$ (cùng ứng với $\\lambda = -6$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = dx^2 + \\lambda dxdy + 9dy^2$",
          "$d^2L(x; y) = 2dx^2 + 2\\lambda dxdy + 18dy^2$",
          "$d^2L(x; y) = 2dx^2 + 2\\lambda dxdy + 36dy^2$",
          "$d^2L(x; y) = 2dx^2 + \\lambda dxdy + 18dy^2$"
        ],
        correctIndex: 1,
        solution: "Có $L''_{xx} = 2,\\; L''_{xy} = \\lambda,\\; L''_{yy} = 18 \\Rightarrow d^2L = 2dx^2 + 2\\lambda dxdy + 18dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại $(3; 1)$ và đạt cực tiểu tại $(-3; -1)$",
          "Hàm số đã cho đạt cực đại tại $(3; 1)$ và $(-3; -1)$",
          "Hàm số đã cho đạt cực tiểu tại $(3; 1)$ và $(-3; -1)$",
          "Hàm số đã cho đạt cực tiểu tại $(3; 1)$ và đạt cực đại tại $(-3; -1)$"
        ],
        correctIndex: 2,
        solution: "Tại cả hai điểm có $\\lambda = -6$ và $dx = -3dy$. Khi đó $d^2L = 2(-3dy)^2 - 12(-3dy)dy + 18dy^2 = 72dy^2 > 0$, nên đạt cực tiểu tại cả $(3; 1)$ và $(-3; -1)$."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^1 dy \\int_{y^2}^y (3x^2 - 2y)\\,dx$ có giá trị là",
        options: ["$-\\dfrac{5}{84}$", "$-\\dfrac{1}{6}$", "$\\dfrac{5}{84}$", "$\\dfrac{1}{60}$"],
        correctIndex: 0,
        solution: "Tích phân trong: $[x^3 - 2xy]_{y^2}^y = 3y^3 - 2y^2 - y^6$. Tích phân từ $0$ đến $1$: $\\frac{3}{4} - \\frac{2}{3} - \\frac{1}{7} = -\\frac{5}{84}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_0^1 dx \\int_{x^3}^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^{\\sqrt[3]{x}} f(x, y)\\,dy$",
          "$I = \\int_{-1}^1 dx \\int_{x^3}^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^{x^3} f(x, y)\\,dy$"
        ],
        correctIndex: 0,
        solution: "Với $x \\ge 0$, giao điểm là $x = 0,\\; x = 1$. Trên $[0, 1]$ có $x^3 \\le x$, nên $I = \\int_0^1 dx \\int_{x^3}^x f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$\\dfrac{38}{105}$", "$\\dfrac{34}{105}$", "$-\\dfrac{34}{105}$", "$\\dfrac{68}{105}$"],
        correctIndex: 1,
        solution: "Tích phân trong: $[xy + y^2]_{x^3}^x = 2x^2 - x^4 - x^6$. Tích phân từ $0$ đến $1$: $\\frac{2}{3} - \\frac{1}{5} - \\frac{1}{7} = \\frac{70 - 21 - 15}{105} = \\frac{34}{105}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^1 dx \\int_x^{\\sqrt{x}} f(x, y)\\,dy$, ta được",
        options: [
          "$I = \\int_0^1 dy \\int_{\\sqrt{y}}^{y^2} f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_y^{\\sqrt{y}} f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_y^{y^2} f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_{y^2}^y f(x, y)\\,dx$"
        ],
        correctIndex: 3,
        solution: "Từ $x \\le y \\le \\sqrt{x}$ và $0 \\le x \\le 1$, suy ra $0 \\le y \\le 1$ và $y^2 \\le x \\le y$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L (x + 2y)\\,dl$, với $L$ là đoạn thẳng nối từ $A(-1; 1)$ đến $B(2; 5)$.",
        options: ["$-\\dfrac{65}{2}$", "$65$", "$\\dfrac{65}{4}$", "$\\dfrac{65}{2}$"],
        correctIndex: 3,
        solution: "Tham số hóa $x = -1 + 3t,\\; y = 1 + 4t$ ($0 \\le t \\le 1$), $dl = 5\\,dt$. Có $x + 2y = 1 + 11t \\Rightarrow I = \\int_0^1 5(1 + 11t)\\,dt = \\frac{65}{2}$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (-xy + x)\\,dx + (x^2)\\,dy$, với $C$ là đoạn thẳng nối từ $A(1; 0)$ đến $B(2; 3)$.",
        options: ["$6$", "$\\dfrac{4}{3}$", "$12$", "$-1$"],
        correctIndex: 0,
        solution: "Tham số hóa $x = 1 + t,\\; y = 3t$ ($0 \\le t \\le 1$), $dx = dt,\\; dy = 3\\,dt$. Biểu thức rút gọn thành $4(1 + t)$, nên $I = \\int_0^1 4(1 + t)\\,dt = 6$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (-2y)\\,dx + (x)\\,dy$, với $C$ là biên của tam giác $OAB$ với $O(0; 0),\\; A(1; 0),\\; B(0; 2)$, lấy theo chiều dương.",
        options: ["$1$", "$-3$", "$3$", "$6$"],
        correctIndex: 2,
        solution: "Có $Q'_x - P'_y = 1 - (-2) = 3$. Diện tích tam giác $OAB$ là $S = 1$. Vậy $I = 3 \\cdot 1 = 3$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\dfrac{3}{4}\\right)^n$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = 3\\left(1 + \\left(\\dfrac{3}{4}\\right)^n\\right)$",
          "$S_n = 4\\left(1 - \\left(\\dfrac{3}{4}\\right)^n\\right)$",
          "$S_n = 3\\left(1 - \\left(\\dfrac{3}{4}\\right)^n\\right)$",
          "$S_n = 3\\left(1 - \\left(\\dfrac{3}{4}\\right)^{n+1}\\right)$"
        ],
        correctIndex: 2,
        solution: "Tổng cấp số nhân $u_1 = \\frac{3}{4},\\; q = \\frac{3}{4}$: $S_n = \\frac{3}{4} \\cdot \\frac{1 - (3/4)^n}{1/4} = 3\\left(1 - \\left(\\frac{3}{4}\\right)^n\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{\\sqrt{n} + 1}{(n + 1)(n^2 + 2)}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^3}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{5}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{7}{2}}}$"
        ],
        correctIndex: 2,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{n^{1/2}}{n^3} = \\frac{1}{n^{5/2}}$, nên cùng tính hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^{5/2}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{n^3}{2^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{2}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{2}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 2$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 2$ nên chuỗi phân kỳ"
        ],
        correctIndex: 1,
        solution: "$D = \\lim_{n\\to+\\infty} \\left(\\frac{n+1}{n}\\right)^3 \\cdot \\frac{1}{2} = \\frac{1}{2} < 1$, nên chuỗi hội tụ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(1 + \\dfrac{1}{n}\\right)^{n^2} \\cdot \\dfrac{1}{3^n}$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{3}{e}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{e}{3}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{3}{e}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{e}{3}$ nên chuỗi hội tụ"
        ],
        correctIndex: 3,
        solution: "$C = \\lim_{n\\to+\\infty} \\left(1 + \\frac{1}{n}\\right)^n \\cdot \\frac{1}{3} = \\frac{e}{3} < 1$ (do $e \\approx 2,718 < 3$), nên chuỗi hội tụ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 9 ====================
  {
    id: "de9",
    label: "Đề số 9",
    title: "Đề ôn tập số 9 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^3 + 6xy + 4$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = xy$ với điều kiện $x + y = 4$ và hàm Lagrange $L(x; y) = xy + \\lambda(4 - x - y)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (2xy - 3x + 2y)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = 4 - x^2,\\; y = 0$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = t^3 + 4t \\\\ y = \\ln(t^2 + 1) \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = 2$ là",
        options: ["$\\dfrac{1}{20}$", "$\\dfrac{64}{5}$", "$-\\dfrac{1}{20}$", "$20$"],
        correctIndex: 0,
        solution: "Có $x'(t) = 3t^2 + 4,\\; y'(t) = \\frac{2t}{t^2 + 1}$. Tại $t = 2$: $x'(2) = 16,\\; y'(2) = \\frac{4}{5} \\Rightarrow y'(x) = \\frac{4/5}{16} = \\frac{1}{20}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ẩn",
        groupId: null,
        prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $ye^x + 3x^2 - \\sin y = 2$. Đạo hàm $y'(x)$ là",
        options: [
          "$y' = \\dfrac{-ye^x - 6x}{e^x - \\cos y}$",
          "$y' = \\dfrac{ye^x + 6x}{e^x - \\cos y}$",
          "$y' = \\dfrac{e^x - \\cos y}{ye^x + 6x}$",
          "$y' = \\dfrac{-e^x + \\cos y}{ye^x + 6x}$"
        ],
        correctIndex: 0,
        solution: "Đặt $F(x, y) = ye^x + 3x^2 - \\sin y - 2 = 0$. Có $F'_x = ye^x + 6x,\\; F'_y = e^x - \\cos y$. Vậy $y' = -\\frac{F'_x}{F'_y} = \\frac{-ye^x - 6x}{e^x - \\cos y}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 2 của hàm số $f(x) = x^3 + 2x^2 - x + 1$ tại $x = 1$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx 3 + 6(x - 1) + 5(x - 1)^2$",
          "$f(x) \\approx 3 + 6(x + 1) + 5(x + 1)^2$",
          "$f(x) \\approx 3 + 6(x - 1) - 5(x - 1)^2$",
          "$f(x) \\approx 3 + 6(x - 1) + 10(x - 1)^2$"
        ],
        correctIndex: 0,
        solution: "Có $f(1) = 3,\\; f'(1) = 3 + 4 - 1 = 6,\\; f''(1) = 6 + 4 = 10$. Vậy $f(x) \\approx 3 + 6(x - 1) + \\frac{10}{2!}(x - 1)^2 = 3 + 6(x - 1) + 5(x - 1)^2$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 2 của hàm số $f(x) = \\ln(x + 1)$ tại $x = 1$, giá trị gần đúng của $\\ln 2,1$ là",
        options: ["$0,740647$", "$0,744397$", "$0,741897$", "$0,743147$"],
        correctIndex: 2,
        solution: "Tại $x = 1$: $f(1) = \\ln 2 \\approx 0,693147,\\; f'(1) = \\frac{1}{2},\\; f''(1) = -\\frac{1}{4}$. Với $x = 1,1$: $\\ln 2,1 \\approx 0,693147 + 0,05 - 0,00125 = 0,741897$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $y' + 2xy = 6x$ thỏa điều kiện đầu $y(0) = 1$ là",
        options: [
          "$y = 3 - 2e^{-2x^2}$",
          "$y = -2e^{x^2} + 3$",
          "$y = 3 + e^{-x^2}$",
          "$y = 3 - 2e^{-x^2}$"
        ],
        correctIndex: 3,
        solution: "Nghiệm tổng quát $y = 3 + Ce^{-x^2}$. Thay $y(0) = 1 \\Rightarrow 3 + C = 1 \\Rightarrow C = -2$. Vậy $y = 3 - 2e^{-x^2}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^{+\\infty} e^{-x}\\,dx$ có giá trị là",
        options: ["$\\dfrac{1}{2}$", "$-1$", "$1$", "$2$"],
        correctIndex: 2,
        solution: "$I = \\lim_{b\\to+\\infty} [-e^{-x}]_0^b = 0 - (-1) = 1$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_1^e \\dfrac{dx}{x\\sqrt[3]{\\ln x}}$ bằng",
        options: [
          "$I = \\lim_{a\\to 1^+} \\dfrac{3}{2}(1 - \\sqrt[3]{\\ln^2 a})$",
          "$I = \\lim_{a\\to 1^+} \\dfrac{2}{3}(1 - \\sqrt[3]{\\ln^2 a})$",
          "$I = \\lim_{a\\to 1^+} \\dfrac{3}{2}(\\sqrt[3]{\\ln^2 a} - 1)$",
          "$I = \\lim_{a\\to 1^+} 3(1 - \\sqrt[3]{\\ln a})$"
        ],
        correctIndex: 0,
        solution: "Đặt $u = \\ln x \\Rightarrow \\int_a^e u^{-1/3}\\,du = \\left[\\frac{3}{2}u^{2/3}\\right]_{\\ln a}^1 = \\frac{3}{2}(1 - \\sqrt[3]{\\ln^2 a})$. Lấy giới hạn khi $a \\to 1^+$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_1^{+\\infty} \\dfrac{3}{\\sqrt{(3x^2 + 5x - 2)^3}}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^5}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^6}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^3}$",
          "$\\int_1^{+\\infty} \\dfrac{dx}{x^4}$"
        ],
        correctIndex: 2,
        solution: "Khi $x \\to +\\infty$, mẫu số tương đương $(3x^2)^{3/2} = 3\\sqrt{3}\\,x^3$, nên hàm tương đương $\\frac{1}{\\sqrt{3}\\,x^3}$, cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{dx}{x^3}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 - 6y)\\,dx + (3y^2 - 6x)\\,dy$",
          "$df(x; y) = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3x^2 + 6y)\\,dx - (3y^2 + 6x)\\,dy$",
          "$df(x; y) = (3y^2 + 6x)\\,dx + (3x^2 + 6y)\\,dy$"
        ],
        correctIndex: 1,
        solution: "Có $f'_x = 3x^2 + 6y,\\; f'_y = 3y^2 + 6x \\Rightarrow df = (3x^2 + 6y)\\,dx + (3y^2 + 6x)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(0; -2),\\; M_2(0; 2)$",
          "$M_1(-2; 0),\\; M_2(2; 0)$",
          "$M_1(0; 0),\\; M_2(2; 2)$",
          "$M_1(0; 0),\\; M_2(-2; -2)$"
        ],
        correctIndex: 3,
        solution: "Giải $3x^2 + 6y = 0,\\; 3y^2 + 6x = 0$ được $M_1(0; 0)$ và $M_2(-2; -2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực đại tại điểm $(0; 0)$",
          "Hàm số đã cho không có cực trị",
          "Hàm số đã cho đạt cực tiểu tại điểm $(-2; -2)$",
          "Hàm số đã cho đạt cực đại tại điểm $(-2; -2)$"
        ],
        correctIndex: 3,
        solution: "Có $A = 6x,\\; B = 6,\\; C = 6y$. Tại $(-2; -2)$: $A = -12 < 0,\\; \\Delta = 108 > 0$, nên đạt cực đại tại $(-2; -2)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: ["$M(2; 2)$", "$M(-2; -2)$", "$M(4; 0)$", "$M(2; -2)$"],
        correctIndex: 0,
        solution: "Giải $y - \\lambda = 0,\\; x - \\lambda = 0 \\Rightarrow x = y$. Thế vào $x + y = 4 \\Rightarrow x = y = 2$."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = 2\\lambda dxdy$",
          "$d^2L(x; y) = 2dx^2 + 2dy^2$",
          "$d^2L(x; y) = 2dxdy$",
          "$d^2L(x; y) = dxdy$"
        ],
        correctIndex: 2,
        solution: "Có $L''_{xx} = 0,\\; L''_{xy} = 1,\\; L''_{yy} = 0 \\Rightarrow d^2L = 2dxdy$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại $(2; 2)$",
          "Hàm số đã cho đạt cực đại tại $(2; 2)$",
          "Hàm số đã cho đạt cực đại tại $(-2; -2)$",
          "Hàm số đã cho không đạt cực trị tại $(2; 2)$"
        ],
        correctIndex: 1,
        solution: "Từ $dx + dy = 0 \\Rightarrow dy = -dx \\Rightarrow d^2L = -2dx^2 < 0$, nên hàm đạt cực đại tại $(2; 2)$."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^4 dx \\int_0^{\\sqrt{x}} (2xy - 3x + 2y)\\,dy$ có giá trị là",
        options: ["$\\dfrac{524}{15}$", "$\\dfrac{136}{15}$", "$-\\dfrac{272}{15}$", "$-\\dfrac{136}{15}$"],
        correctIndex: 3,
        solution: "Tích phân trong: $[xy^2 - 3xy + y^2]_0^{\\sqrt{x}} = x^2 - 3x^{3/2} + x$. Tích phân từ $0$ đến $4$: $\\frac{64}{3} - \\frac{192}{5} + 8 = -\\frac{136}{15}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_{-2}^2 dx \\int_{4-x^2}^0 f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_0^{4-x^2} f(x, y)\\,dy$",
          "$I = \\int_0^4 dx \\int_0^{4-x^2} f(x, y)\\,dy$",
          "$I = \\int_{-2}^2 dx \\int_0^{4-x^2} f(x, y)\\,dy$"
        ],
        correctIndex: 3,
        solution: "Giao điểm của $y = 4 - x^2$ với $y = 0$ là $x = \\pm 2$. Trên $[-2, 2]$ có $0 \\le 4 - x^2$, nên $I = \\int_{-2}^2 dx \\int_0^{4-x^2} f(x, y)\\,dy$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$-\\dfrac{256}{5}$", "$\\dfrac{512}{15}$", "$-\\dfrac{512}{15}$", "$\\dfrac{1024}{15}$"],
        correctIndex: 1,
        solution: "Miền $D$ đối xứng qua $Oy$ nên phần lẻ $2xy - 3x$ cho tích phân bằng $0$. Còn lại $I = 2\\int_0^2 dx \\int_0^{4-x^2} 2y\\,dy = 2\\int_0^2 (4 - x^2)^2\\,dx = 2\\left(32 - \\frac{64}{3} + \\frac{32}{5}\\right) = \\frac{512}{15}$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^2 dy \\int_{\\frac{y}{2}}^1 f(x, y)\\,dx$, ta được",
        options: [
          "$I = \\int_0^1 dx \\int_0^{2x} f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_0^{\\frac{x}{2}} f(x, y)\\,dy$",
          "$I = \\int_0^2 dx \\int_0^{2x} f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_{2x}^2 f(x, y)\\,dy$"
        ],
        correctIndex: 0,
        solution: "Miền $D$: $\\frac{y}{2} \\le x \\le 1$ và $0 \\le y \\le 2$. Đổi thứ tự: $0 \\le x \\le 1$ và $0 \\le y \\le 2x$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L (2x + y)\\,dl$, với $L$ là phần đường tròn $x^2 + y^2 = 9$ nằm trong góc phần tư thứ nhất ($x \\ge 0,\\; y \\ge 0$).",
        options: ["$54$", "$81$", "$27$", "$9$"],
        correctIndex: 2,
        solution: "Tham số hóa $x = 3\\cos t,\\; y = 3\\sin t$ ($0 \\le t \\le \\frac{\\pi}{2}$), $dl = 3\\,dt$. Khi đó $I = \\int_0^{\\pi/2} (6\\cos t + 3\\sin t)\\cdot 3\\,dt = 18 + 9 = 27$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (y^2)\\,dx + (2x)\\,dy$, với $C$ là đường $x = 3t - 1,\\; y = 2t^2 - t$, $t$ tăng từ $0$ đến $1$.",
        options: ["$-\\dfrac{17}{5}$", "$\\dfrac{17}{5}$", "$\\dfrac{34}{5}$", "$\\dfrac{2}{5}$"],
        correctIndex: 1,
        solution: "Có $dx = 3\\,dt,\\; dy = (4t - 1)\\,dt$. Biểu thức dưới dấu tích phân: $12t^4 - 12t^3 + 27t^2 - 14t + 2$. Tích phân từ $0$ đến $1$: $\\frac{12}{5} - 3 + 9 - 7 + 2 = \\frac{17}{5}$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (-2y)\\,dx + (x)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : x^2 + y^2 \\le 1\\}$, lấy theo chiều dương.",
        options: ["$6\\pi$", "$3\\pi$", "$-\\pi$", "$\\pi$"],
        correctIndex: 1,
        solution: "Có $Q'_x - P'_y = 1 - (-2) = 3$. Diện tích hình tròn đơn vị là $\\pi$. Vậy $I = 3\\pi$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{n(n + 3)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{3}\\left(1 - \\dfrac{1}{n + 3}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{11}{6} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2} - \\dfrac{1}{n + 3}\\right)$",
          "$S_n = \\dfrac{11}{6} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2} - \\dfrac{1}{n + 3}$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{11}{6} - \\dfrac{1}{n} - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2}\\right)$"
        ],
        correctIndex: 1,
        solution: "Tách $\\frac{1}{k(k+3)} = \\frac{1}{3}\\left(\\frac{1}{k} - \\frac{1}{k+3}\\right)$, cộng khử liên tiếp còn $S_n = \\frac{1}{3}\\left(\\frac{11}{6} - \\frac{1}{n+1} - \\frac{1}{n+2} - \\frac{1}{n+3}\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{3}{n^4 + 3n^2 + 1}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^4}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^6}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^3}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^8}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{3}{n^4}$, nên cùng tính hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^4}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{4^n}{n^2 \\cdot 3^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{3}{4}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{4}{3}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{3}{4}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{4}{3}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 3,
        solution: "$D = \\lim_{n\\to+\\infty} \\left(\\frac{n}{n + 1}\\right)^2 \\cdot \\frac{4}{3} = \\frac{4}{3} > 1$, nên chuỗi phân kỳ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(\\dfrac{2n + 1}{3n + 2}\\right)^n$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{3}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{3}{2}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{3}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{3}{2}$ nên chuỗi phân kỳ"
        ],
        correctIndex: 2,
        solution: "$C = \\lim_{n\\to+\\infty} \\frac{2n + 1}{3n + 2} = \\frac{2}{3} < 1$, nên chuỗi hội tụ."
      }
    ]
  },

  // ==================== ĐỀ ÔN TẬP SỐ 10 ====================
  {
    id: "de10",
    label: "Đề số 10",
    title: "Đề ôn tập số 10 — Ma trận 2026",
    subtitle: "25 câu trắc nghiệm • 60 phút • Theo đúng ma trận đề thi cuối kỳ 2026",
    groups: {
      g9_11: {
        title: "Nội dung câu hỏi nhóm (Từ câu 9 đến câu 11)",
        prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^2 - 27x + 4y$."
      },
      g12_14: {
        title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
        prompt: "Cho hàm hai biến số $z = 2x + y + 2$ với điều kiện $x^2 + y^2 = 5$ và hàm Lagrange $L(x; y) = 2x + y + 2 + \\lambda(5 - x^2 - y^2)$."
      },
      g16_17: {
        title: "Nội dung câu hỏi nhóm (Từ câu 16 đến câu 17)",
        prompt: "Cho tích phân $I = \\iint_D (4x - 2y)\\,dxdy$, trong đó $D$ là miền được giới hạn bởi các đường $y = x,\\; y = 1,\\; x = 0$."
      }
    },
    questions: [
      {
        id: 1,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm ngược",
        groupId: null,
        prompt: "Cho hàm số $f(x) = 2\\ln(x^2) + 1,\\; x > 0$. Đạo hàm của hàm số ngược $f^{-1}$ tại điểm $y_0 = 5$, tức $(f^{-1})'(5)$, bằng",
        options: ["$\\dfrac{e}{4}$", "$-\\dfrac{e}{4}$", "$\\dfrac{4}{e}$", "$\\dfrac{e}{e + 4}$"],
        correctIndex: 0,
        solution: "Với $x > 0$, $f(x) = 4\\ln x + 1$. Giải $4\\ln x_0 + 1 = 5 \\Rightarrow x_0 = e$. Có $f'(x) = \\frac{4}{x} \\Rightarrow f'(e) = \\frac{4}{e}$. Vậy $(f^{-1})'(5) = \\frac{e}{4}$."
      },
      {
        id: 2,
        partId: "part1",
        tag: "Phần 1 • Đạo hàm hàm tham số",
        groupId: null,
        prompt: "Cho hàm số $y = y(x)$ xác định bởi phương trình tham số $\\begin{cases} x = t^2 + 1 \\\\ y = t^3 - 3t \\end{cases}$. Giá trị của $y'(x)$ tại điểm ứng với $t = 2$ là",
        options: ["$9$", "$36$", "$\\dfrac{9}{4}$", "$\\dfrac{4}{9}$"],
        correctIndex: 2,
        solution: "Có $x'(t) = 2t,\\; y'(t) = 3t^2 - 3$. Tại $t = 2$: $x'(2) = 4,\\; y'(2) = 9 \\Rightarrow y'(x) = \\frac{9}{4}$."
      },
      {
        id: 3,
        partId: "part1",
        tag: "Phần 1 • Khai triển Taylor",
        groupId: null,
        prompt: "Khai triển Taylor bậc 3 của hàm số $f(x) = \\tan x$ tại $x = 0$ (không kể phần dư) là",
        options: [
          "$f(x) \\approx x - \\dfrac{1}{3}x^3$",
          "$f(x) \\approx x + \\dfrac{1}{3}x^3$",
          "$f(x) \\approx x + 2x^3$",
          "$f(x) \\approx -x - \\dfrac{1}{3}x^3$"
        ],
        correctIndex: 1,
        solution: "Có $f(0) = 0,\\; f'(0) = 1,\\; f''(0) = 0,\\; f'''(0) = 2 \\Rightarrow \\tan x \\approx x + \\frac{2}{3!}x^3 = x + \\frac{1}{3}x^3$."
      },
      {
        id: 4,
        partId: "part1",
        tag: "Phần 1 • Tính gần đúng",
        groupId: null,
        prompt: "Sử dụng khai triển Taylor bậc 3 của hàm số $f(x) = e^x$ tại $x = 0$, giá trị gần đúng của $e^{-0,3}$ là",
        options: ["$0,740500$", "$0,763000$", "$0,749500$", "$0,745000$"],
        correctIndex: 0,
        solution: "$e^{-0,3} \\approx 1 - 0,3 + \\frac{0,09}{2} - \\frac{0,027}{6} = 1 - 0,3 + 0,045 - 0,0045 = 0,740500$."
      },
      {
        id: 5,
        partId: "part2",
        tag: "Phần 2 • Phương trình vi phân",
        groupId: null,
        prompt: "Nghiệm riêng của phương trình vi phân $2xy\\,dx = dy$ thỏa điều kiện đầu $y(2) = 1$ là",
        options: ["$y = e^{x^2}$", "$y = e^{-x^2 + 4}$", "$y = e^{x^2 - 4}$", "$y = e^{2x^2 - 8}$"],
        correctIndex: 2,
        solution: "Tách biến: $\\frac{dy}{y} = 2x\\,dx \\Rightarrow \\ln|y| = x^2 + C$. Thay $y(2) = 1 \\Rightarrow 0 = 4 + C \\Rightarrow C = -4$. Vậy $y = e^{x^2 - 4}$."
      },
      {
        id: 6,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 1",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_1^{+\\infty} \\dfrac{dx}{x^3}$ có giá trị là",
        options: ["$\\dfrac{3}{2}$", "$\\dfrac{1}{2}$", "$-\\dfrac{1}{2}$", "$1$"],
        correctIndex: 1,
        solution: "$I = \\lim_{b\\to+\\infty} \\left[-\\frac{1}{2x^2}\\right]_1^b = 0 - \\left(-\\frac{1}{2}\\right) = \\frac{1}{2}$."
      },
      {
        id: 7,
        partId: "part2",
        tag: "Phần 2 • TPSR loại 2",
        groupId: null,
        prompt: "Tích phân suy rộng $I = \\int_0^1 \\dfrac{dx}{\\sqrt{1 - x}}$ bằng",
        options: [
          "$I = \\lim_{a\\to 1^-} 2(\\sqrt{1 - a} - 1)$",
          "$I = \\lim_{a\\to 1^-} \\dfrac{1}{2}(1 - \\sqrt{1 - a})$",
          "$I = \\lim_{a\\to 1^-} 2(1 - \\sqrt{1 - a})$",
          "$I = \\lim_{a\\to 0^+} 2(1 - \\sqrt{1 - a})$"
        ],
        correctIndex: 2,
        solution: "Điểm bất thường tại $x = 1$. Ta có $\\int_0^a \\frac{dx}{\\sqrt{1 - x}} = [-2\\sqrt{1 - x}]_0^a = 2(1 - \\sqrt{1 - a})$. Lấy giới hạn khi $a \\to 1^-$."
      },
      {
        id: 8,
        partId: "part2",
        tag: "Phần 2 • Hội tụ TPSR",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, tích phân suy rộng $\\int_0^1 \\dfrac{1 - \\cos x}{x^2\\sqrt{x} + x^3}\\,dx$ cùng tính chất hội tụ với tích phân nào sau đây?",
        options: [
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{5}{2}}}$",
          "$\\int_0^1 \\dfrac{dx}{\\sqrt{x}}$",
          "$\\int_0^1 \\dfrac{dx}{x}$",
          "$\\int_0^1 \\dfrac{dx}{x^{\\frac{3}{2}}}$"
        ],
        correctIndex: 1,
        solution: "Khi $x \\to 0^+$, $1 - \\cos x \\sim \\frac{x^2}{2}$ và mẫu $\\sim x^{5/2}$. Do đó hàm tương đương $\\frac{1}{2\\sqrt{x}}$, cùng tính hội tụ với $\\int_0^1 \\frac{dx}{\\sqrt{x}}$."
      },
      {
        id: 9,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định đúng là",
        options: [
          "$df(x; y) = (3x^2 - 27)\\,dx - (2y + 4)\\,dy$",
          "$df(x; y) = (2y + 4)\\,dx + (3x^2 - 27)\\,dy$",
          "$df(x; y) = (3x^2 + 27)\\,dx + (2y - 4)\\,dy$",
          "$df(x; y) = (3x^2 - 27)\\,dx + (2y + 4)\\,dy$"
        ],
        correctIndex: 3,
        solution: "Có $f'_x = 3x^2 - 27,\\; f'_y = 2y + 4 \\Rightarrow df = (3x^2 - 27)\\,dx + (2y + 4)\\,dy$."
      },
      {
        id: 10,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Hàm số đã cho có các điểm dừng là",
        options: [
          "$M_1(3; -2),\\; M_2(-3; 2)$",
          "$M_1(3; -2),\\; M_2(-3; -2)$",
          "$M_1(-2; 3),\\; M_2(-2; -3)$",
          "$M_1(3; 2),\\; M_2(-3; 2)$"
        ],
        correctIndex: 1,
        solution: "Giải $3x^2 - 27 = 0 \\Rightarrow x = \\pm 3$ và $2y + 4 = 0 \\Rightarrow y = -2$. Được $M_1(3; -2),\\; M_2(-3; -2)$."
      },
      {
        id: 11,
        partId: "part3",
        tag: "Phần 3 • Cực trị tự do",
        groupId: "g9_11",
        prompt: "Khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho không có cực trị",
          "Hàm số đã cho đạt cực đại tại điểm $(3; -2)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(3; -2)$",
          "Hàm số đã cho đạt cực tiểu tại điểm $(-3; -2)$"
        ],
        correctIndex: 2,
        solution: "Có $A = 6x,\\; B = 0,\\; C = 2$. Tại $(3; -2)$: $A = 18 > 0,\\; \\Delta = 36 > 0$, nên hàm đạt cực tiểu tại $(3; -2)$."
      },
      {
        id: 12,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "$L(x; y)$ có các điểm dừng thỏa điều kiện đã cho là",
        options: [
          "$M_1(2; 1),\\; M_2(-2; -1)$",
          "$M_1(2; 1),\\; M_2(-2; 1)$",
          "$M_1(2; -1),\\; M_2(-2; 1)$",
          "$M_1(1; 2),\\; M_2(-1; -2)$"
        ],
        correctIndex: 0,
        solution: "Giải $2 - 2\\lambda x = 0,\\; 1 - 2\\lambda y = 0 \\Rightarrow x = 2y$. Thế vào $x^2 + y^2 = 5$ được $M_1(2; 1)$ ($\\lambda = \\frac{1}{2}$) và $M_2(-2; -1)$ ($\\lambda = -\\frac{1}{2}$)."
      },
      {
        id: 13,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
        options: [
          "$d^2L(x; y) = -2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -\\lambda dx^2 - \\lambda dy^2$",
          "$d^2L(x; y) = 2\\lambda dx^2 + 2\\lambda dy^2$",
          "$d^2L(x; y) = -2\\lambda dx^2 - 2\\lambda dy^2$"
        ],
        correctIndex: 3,
        solution: "Có $L''_{xx} = -2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = -2\\lambda \\Rightarrow d^2L = -2\\lambda dx^2 - 2\\lambda dy^2$."
      },
      {
        id: 14,
        partId: "part3",
        tag: "Phần 3 • Cực trị có điều kiện",
        groupId: "g12_14",
        prompt: "Với điều kiện đã cho, khẳng định nào sau đây là đúng?",
        options: [
          "Hàm số đã cho đạt cực tiểu tại $(2; 1)$ và đạt cực đại tại $(-2; -1)$",
          "Hàm số đã cho đạt cực tiểu tại $(2; 1)$ và $(-2; -1)$",
          "Hàm số đã cho đạt cực đại tại $(2; 1)$ và đạt cực tiểu tại $(-2; -1)$",
          "Hàm số đã cho đạt cực đại tại $(2; 1)$ và $(-2; -1)$"
        ],
        correctIndex: 2,
        solution: "Tại $(2; 1)$: $\\lambda = \\frac{1}{2} \\Rightarrow d^2L < 0$ (cực đại). Tại $(-2; -1)$: $\\lambda = -\\frac{1}{2} \\Rightarrow d^2L > 0$ (cực tiểu)."
      },
      {
        id: 15,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
        groupId: null,
        prompt: "Tích phân $I = \\int_0^1 dx \\int_0^{1-x} (2xy - 3x + 2y)\\,dy$ có giá trị là",
        options: ["$-\\dfrac{1}{12}$", "$-\\dfrac{1}{2}$", "$-\\dfrac{1}{6}$", "$\\dfrac{1}{12}$"],
        correctIndex: 0,
        solution: "Tích phân trong: $[xy^2 - 3xy + y^2]_0^{1-x} = x^3 + 2x^2 - 4x + 1$. Tích phân từ $0$ đến $1$: $\\frac{1}{4} + \\frac{2}{3} - 2 + 1 = -\\frac{1}{12}$."
      },
      {
        id: 16,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (xác định miền)",
        groupId: "g16_17",
        prompt: "Biểu diễn $I$ dưới dạng tích phân lặp, ta được (với $f(x, y)$ là hàm dưới dấu tích phân)",
        options: [
          "$I = \\int_0^1 dx \\int_0^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_x^1 f(x, y)\\,dy$",
          "$I = \\int_0^1 dx \\int_1^x f(x, y)\\,dy$",
          "$I = \\int_0^1 dy \\int_y^1 f(x, y)\\,dx$"
        ],
        correctIndex: 1,
        solution: "Miền tam giác giới hạn bởi $x = 0,\\; y = 1,\\; y = x$ là $0 \\le x \\le 1,\\; x \\le y \\le 1$."
      },
      {
        id: 17,
        partId: "part4",
        tag: "Phần 4 • TP bội 2 (tính giá trị)",
        groupId: "g16_17",
        prompt: "Giá trị của tích phân $I$ là",
        options: ["$0$", "$-1$", "$-\\dfrac{2}{3}$", "$1$"],
        correctIndex: 0,
        solution: "Tích phân trong: $[4xy - y^2]_x^1 = 4x - 1 - 3x^2$. Tích phân từ $0$ đến $1$: $[2x^2 - x - x^3]_0^1 = 2 - 1 - 1 = 0$."
      },
      {
        id: 18,
        partId: "part4",
        tag: "Phần 4 • Đổi thứ tự tích phân",
        groupId: null,
        prompt: "Thay đổi thứ tự lấy tích phân của $I = \\int_0^1 dx \\int_0^{1-x} f(x, y)\\,dy$, ta được",
        options: [
          "$I = \\int_0^1 dy \\int_0^{1-y} f(x, y)\\,dx$",
          "$I = \\int_0^{1-x} dy \\int_0^1 f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_{1-y}^1 f(x, y)\\,dx$",
          "$I = \\int_0^1 dy \\int_0^{y-1} f(x, y)\\,dx$"
        ],
        correctIndex: 0,
        solution: "Miền tam giác $x \\ge 0,\\; y \\ge 0,\\; x + y \\le 1$. Đổi thứ tự: $0 \\le y \\le 1,\\; 0 \\le x \\le 1 - y$."
      },
      {
        id: 19,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 1",
        groupId: null,
        prompt: "Tính tích phân đường loại 1 $I = \\int_L \\dfrac{2x + y}{\\sqrt{1 + 4y}}\\,dl$, với $L$ là cung có phương trình $y = x^2,\\; -1 \\le x \\le 1$.",
        options: ["$-\\dfrac{2}{3}$", "$\\dfrac{4}{3}$", "$\\dfrac{5}{3}$", "$\\dfrac{2}{3}$"],
        correctIndex: 3,
        solution: "Do $dl = \\sqrt{1 + 4y}\\,dx$, ta được $I = \\int_{-1}^1 (2x + x^2)\\,dx = \\int_{-1}^1 x^2\\,dx = \\frac{2}{3}$."
      },
      {
        id: 20,
        partId: "part4",
        tag: "Phần 4 • TP đường loại 2",
        groupId: null,
        prompt: "Tính tích phân đường $I = \\int_C (3x^2)\\,dx + (xy)\\,dy$, với $C$ là cung parabol $y = x^2$ nối từ $A(0; 0)$ đến $B(2; 4)$.",
        options: ["$\\dfrac{208}{5}$", "$-\\dfrac{104}{5}$", "$8$", "$\\dfrac{104}{5}$"],
        correctIndex: 3,
        solution: "Thế $y = x^2,\\; dy = 2x\\,dx$, $x$ từ $0$ đến $2$: $I = \\int_0^2 (3x^2 + 2x^4)\\,dx = \\left[x^3 + \\frac{2}{5}x^5\\right]_0^2 = 8 + \\frac{64}{5} = \\frac{104}{5}$."
      },
      {
        id: 21,
        partId: "part4",
        tag: "Phần 4 • Công thức Green",
        groupId: null,
        prompt: "Tính $I = \\oint_C (2y)\\,dx + (x + \\sin y)\\,dy$, với $C$ là biên của miền $D = \\{(x, y) : 0 \\le x \\le 1,\\; 0 \\le y \\le 3\\}$, lấy theo chiều dương.",
        options: ["$-6$", "$9$", "$3$", "$-3$"],
        correctIndex: 3,
        solution: "Có $Q'_x - P'_y = 1 - 2 = -1$. Diện tích miền $D$ là $3$. Vậy $I = (-1) \\cdot 3 = -3$."
      },
      {
        id: 22,
        partId: "part5",
        tag: "Phần 5 • Tổng riêng chuỗi số",
        groupId: null,
        prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\dfrac{1}{(3n + 1)(3n + 4)}$. Tổng riêng thứ $n$ của chuỗi số là",
        options: [
          "$S_n = \\dfrac{1}{4} - \\dfrac{1}{3n + 4}$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{4} + \\dfrac{1}{3n + 4}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{4} - \\dfrac{1}{3n + 1}\\right)$",
          "$S_n = \\dfrac{1}{3}\\left(\\dfrac{1}{4} - \\dfrac{1}{3n + 4}\\right)$"
        ],
        correctIndex: 3,
        solution: "Tách $\\frac{1}{(3k+1)(3k+4)} = \\frac{1}{3}\\left(\\frac{1}{3k+1} - \\frac{1}{3k+4}\\right)$, khử liên tiếp còn $S_n = \\frac{1}{3}\\left(\\frac{1}{4} - \\frac{1}{3n+4}\\right)$."
      },
      {
        id: 23,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn so sánh",
        groupId: null,
        prompt: "Theo tiêu chuẩn so sánh, chuỗi số dương $\\sum_{n=1}^{+\\infty} \\dfrac{n\\sqrt{n} + 4}{(n + 1)(n^2 + 2)}$ cùng tính chất hội tụ với chuỗi nào sau đây?",
        options: [
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{3}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^{\\frac{7}{2}}}$",
          "$\\sum_{n=1}^{+\\infty} \\dfrac{1}{n^2}$"
        ],
        correctIndex: 0,
        solution: "Khi $n \\to +\\infty$, $u_n \\sim \\frac{n^{3/2}}{n^3} = \\frac{1}{n^{3/2}}$, nên cùng tính hội tụ với $\\sum_{n=1}^{+\\infty} \\frac{1}{n^{3/2}}$."
      },
      {
        id: 24,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn D'Alembert",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\dfrac{2n + 1}{3^n}$ bằng tiêu chuẩn D'Alembert, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 3$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{3}$ nên chuỗi hội tụ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{3}$ nên chuỗi phân kỳ",
          "Do $D = \\lim_{n\\to+\\infty} \\dfrac{u_{n+1}}{u_n} = 3$ nên chuỗi hội tụ"
        ],
        correctIndex: 1,
        solution: "$D = \\lim_{n\\to+\\infty} \\frac{2n + 3}{3(2n + 1)} = \\frac{1}{3} < 1$, nên chuỗi hội tụ."
      },
      {
        id: 25,
        partId: "part5",
        tag: "Phần 5 • Tiêu chuẩn Cauchy",
        groupId: null,
        prompt: "Xét tính hội tụ của chuỗi số dương $S = \\sum_{n=1}^{+\\infty} \\left(1 + \\dfrac{1}{2n}\\right)^{n^2} \\cdot \\dfrac{1}{2^n}$ bằng tiêu chuẩn Cauchy, với $u_n$ là số hạng tổng quát. Khẳng định đúng là",
        options: [
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{\\sqrt{e}}{2}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{\\sqrt{e}}$ nên chuỗi phân kỳ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{\\sqrt{e}}{2}$ nên chuỗi hội tụ",
          "Do $C = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\dfrac{2}{\\sqrt{e}}$ nên chuỗi hội tụ"
        ],
        correctIndex: 2,
        solution: "$C = \\lim_{n\\to+\\infty} \\left(1 + \\frac{1}{2n}\\right)^n \\cdot \\frac{1}{2} = \\frac{\\sqrt{e}}{2} < 1$, nên chuỗi hội tụ."
      }
    ]
  }
];
