window.CKTCC1_DATA = {
  examMatrix: {
    totalQuestions: 25,
    passCondition: "CK >= 3.0 và Tổng kết >= 4.0 (TK 20% – GK 30% – CK 50%)",
    parts: [
      {
        id: "part1",
        name: "Phần 1: Đạo hàm hàm một biến số",
        count: 4,
        weight: "16%",
        breakdown: "2 câu (chọn 2/3: hàm ngược, tham số, hàm ẩn) + 1 Taylor tại a + 1 gần đúng f(a+ε)"
      },
      {
        id: "part2",
        name: "Phần 2: Tích phân hàm một biến & TPSR",
        count: 4,
        weight: "16%",
        breakdown: "1 PTVP (tách biến hoặc tuyến tính) + 1 tính TPSR loại 1 + 1 tính TPSR loại 2 + 1 xét hội tụ TPSR"
      },
      {
        id: "part3",
        name: "Phần 3: Cực trị hàm hai biến số",
        count: 6,
        weight: "24%",
        breakdown: "3 câu cực trị tự do + 3 câu cực trị có điều kiện (Lagrange)"
      },
      {
        id: "part4",
        name: "Phần 4: Tích phân bội 2 & Tích phân đường",
        count: 7,
        weight: "28%",
        breakdown: "1 TP bội 2 cho sẵn miền + 2 TP bội 2 chưa xác định miền + 1 đổi thứ tự + 1 TP đường loại 1 + 1 TP đường loại 2 + 1 Công thức Green"
      },
      {
        id: "part5",
        name: "Phần 5: Chuỗi số dương (không tham số)",
        count: 4,
        weight: "16%",
        breakdown: "1 tính tổng riêng thứ n + 3 xét tính hội tụ chuỗi số dương"
      }
    ],
    skippedTopics: [
      "Tìm vô cùng bé tương đương (0 câu)",
      "Ứng dụng tích phân: tính diện tích hình phẳng, thể tích & diện tích hình tròn xoay (bỏ — 0 câu)",
      "Tích phân bội 2: công thức đổi biến & tọa độ cực (0 câu)",
      "Chuỗi số dương có chứa tham số (không thi — chỉ thi không tham số)"
    ]
  },

  roadmap: [
    {
      id: "day1",
      day: "Ngày 1",
      title: "Đạo hàm hàm một biến số",
      partId: "part1",
      weightLabel: "4 câu • 16%",
      hours: "2 – 2.5 giờ",
      tasks: [
        { id: "d1_t1", text: "Ôn đạo hàm hàm số ngược, hàm tham số ($y'_x = y'_t / x'_t$) và hàm ẩn ($F'_x + F'_y y' = 0$)." },
        { id: "d1_t2", text: "Học thuộc khai triển Taylor tại $a$ và 5 khai triển Maclaurin cơ bản ($e^x, \\sin x, \\cos x, \\ln(1+x), (1+x)^\\alpha$)." },
        { id: "d1_t3", text: "Luyện công thức tính gần đúng $f(a+\\varepsilon) \\approx f(a) + f'(a)\\varepsilon$ và làm 4 câu Phần 1." }
      ]
    },
    {
      id: "day2",
      day: "Ngày 2",
      title: "Tích phân 1 biến & Tích phân suy rộng",
      partId: "part2",
      weightLabel: "4 câu • 16%",
      hours: "2 – 2.5 giờ",
      tasks: [
        { id: "d2_t1", text: "Ôn giải PTVP cấp 1 tách biến và PTVP tuyến tính ($y' + p(x)y = q(x)$)." },
        { id: "d2_t2", text: "Phân biệt và tính thành thạo TPSR loại 1 (cận $\\pm\\infty$) và TPSR loại 2 (điểm bất thường)." },
        { id: "d2_t3", text: "Ghi nhớ chuẩn so sánh hội tụ: $\\int_a^{+\\infty} \\frac{dx}{x^\\alpha}$ ($\\alpha > 1$) và $\\int_a^b \\frac{dx}{(x-a)^\\alpha}$ ($\\alpha < 1$)." }
      ]
    },
    {
      id: "day3",
      day: "Ngày 3",
      title: "Cực trị hàm hai biến số (Trọng tâm)",
      partId: "part3",
      weightLabel: "6 câu • 24%",
      hours: "3 giờ",
      tasks: [
        { id: "d3_t1", text: "Luyện quy trình Cực trị tự do: giải $z'_x = 0, z'_y = 0$, tính $A, B, C$ và xét dấu $\\Delta = AC - B^2$." },
        { id: "d3_t2", text: "Luyện Cực trị có điều kiện bằng nhân tử Lagrange $L(x,y,\\lambda)$ và xét dấu vi phân cấp 2 $d^2L$." },
        { id: "d3_t3", text: "Hoàn thành 6 câu trắc nghiệm Phần 3 (mục tiêu đạt 6/6 để ăn trọn 2.4 điểm)." }
      ]
    },
    {
      id: "day4",
      day: "Ngày 4",
      title: "Tích phân bội 2 & Đổi thứ tự tích phân",
      partId: "part4",
      weightLabel: "4 câu • 16%",
      hours: "2.5 – 3 giờ",
      tasks: [
        { id: "d4_t1", text: "Ôn tính tích phân lặp trên miền chữ nhật / miền cho sẵn cận." },
        { id: "d4_t2", text: "Luyện phác thảo nhanh miền $D$ từ các đường thẳng, parabol để xác định cận tích phân." },
        { id: "d4_t3", text: "Thành thạo kỹ thuật đổi thứ tự tích phân $dx\\,dy \\leftrightarrow dy\\,dx$ (bỏ qua đổi biến & tọa độ cực)." }
      ]
    },
    {
      id: "day5",
      day: "Ngày 5",
      title: "Tích phân đường & Công thức Green",
      partId: "part4",
      weightLabel: "3 câu • 12%",
      hours: "2.5 – 3 giờ",
      tasks: [
        { id: "d5_t1", text: "Ôn Tích phân đường loại 1 (không phụ thuộc hướng) và giải lại toàn bộ 4 bài tự luyện trong slide." },
        { id: "d5_t2", text: "Ôn Tích phân đường loại 2 (phụ thuộc hướng: cận đi từ điểm đầu $A$ đến điểm cuối $B$)." },
        { id: "d5_t3", text: "Thuộc Công thức Green $\\oint_{\\partial D} P\\,dx + Q\\,dy = \\iint_D (Q'_x - P'_y)\\,dxdy$ theo chiều dương." }
      ]
    },
    {
      id: "day6",
      day: "Ngày 6",
      title: "Chuỗi số dương (Không tham số)",
      partId: "part5",
      weightLabel: "4 câu • 16%",
      hours: "2 – 2.5 giờ",
      tasks: [
        { id: "d6_t1", text: "Ôn tính tổng riêng thứ $n$ ($S_n$) bằng tách hiệu khử liên tiếp (telescoping) và cấp số nhân." },
        { id: "d6_t2", text: "Nắm 4 tiêu chuẩn xét hội tụ: Điều kiện cần ($\\lim u_n \\ne 0$), So sánh, D'Alembert và Cauchy." },
        { id: "d6_t3", text: "Làm 4 câu Phần 5 và kiểm tra nhanh giới hạn bằng máy tính cầm tay (thế $n = 100$)." }
      ]
    },
    {
      id: "day7",
      day: "Ngày 7",
      title: "Tổng ôn công thức & Thi thử 25 câu",
      partId: "all",
      weightLabel: "25 câu • 100%",
      hours: "2 – 3 giờ",
      tasks: [
        { id: "d7_t1", text: "Hệ thống lại công thức cốt lõi của cả 5 phần trên 1 tờ giấy A4." },
        { id: "d7_t2", text: "Bấm giờ làm trọn vẹn Đề thi thử 25 câu trong tab Đề thi thử." },
        { id: "d7_t3", text: "Xem lại lời giải các câu sai, đặc biệt lỗi dấu ở cận TP đường loại 2, Green và $\\Delta$ cực trị." }
      ]
    }
  ],

  theory: [
    {
      id: "part1",
      title: "Phần 1: Đạo hàm hàm một biến số (4 câu – 16%)",
      formulas: [
        {
          title: "Đạo hàm hàm ngược, tham số & hàm ẩn",
          math: "$$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}, \\qquad y'_x = \\frac{y'_t}{x'_t}, \\qquad y'(x) = -\\frac{F'_x}{F'_y}$$",
          note: "Với hàm ẩn $F(x, y) = 0$, có thể đạo hàm trực tiếp hai vế theo $x$ (nhớ nhân thêm $y'$ khi lấy đạo hàm theo $y$)."
        },
        {
          title: "Khai triển Taylor tại $x = a$",
          math: "$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x-a)^k + o((x-a)^n)$$",
          note: "Hay thi cấp 2–3: $f(a) + f'(a)(x-a) + \\frac{f''(a)}{2}(x-a)^2 + \\dots$"
        },
        {
          title: "Tính gần đúng $f(a + \\varepsilon)$",
          math: "$$f(a + \\varepsilon) \\approx f(a) + f'(a)\\cdot \\varepsilon$$",
          note: "Chọn điểm $a$ gần giá trị cần tính sao cho $f(a)$ và $f'(a)$ tính nhẩm được chính xác, $\\varepsilon = x - a$."
        }
      ],
      pitfalls: [
        "Quên giai thừa $k!$ ở mẫu trong khai triển Taylor (ví dụ $\\frac{f''(a)}{2!}$ chứ không phải $f''(a)$).",
        "Xác định sai dấu của $\\varepsilon$ (ví dụ $\\sqrt[3]{7{,}94}$ thì $a = 8, \\varepsilon = -0{,}06$)."
      ],
      examples: [
        {
          title: "Ví dụ: Tính gần đúng bằng vi phân",
          source: "Dạng chuẩn Phần 1",
          problem: "Tính gần đúng $\\ln(1{,}04)$ bằng công thức vi phân cấp 1.",
          solution: "<p>Chọn $f(x) = \\ln x$, $a = 1$, $\\varepsilon = 0{,}04$.</p><p>Ta có $f(1) = \\ln 1 = 0$ và $f'(x) = \\frac{1}{x} \\Rightarrow f'(1) = 1$.</p><p>Vậy $\\ln(1{,}04) \\approx f(1) + f'(1)\\cdot 0{,}04 = 0 + 1 \\cdot 0{,}04 = 0{,}04$.</p>"
        }
      ]
    },
    {
      id: "part2",
      title: "Phần 2: Tích phân hàm một biến & TPSR (4 câu – 16%)",
      formulas: [
        {
          title: "PTVP cấp 1 tách biến & tuyến tính",
          math: "$$f(y)\\,dy = g(x)\\,dx \\qquad | \\qquad y' + p(x)y = q(x)$$",
          note: "Với PTVP tuyến tính, tìm thừa số tích phân $\\mu(x) = e^{\\int p(x)\\,dx}$, khi đó $(\\mu(x)y)' = \\mu(x)q(x)$."
        },
        {
          title: "Tích phân suy rộng loại 1 & loại 2",
          math: "$$\\int_a^{+\\infty} f(x)\\,dx = \\lim_{b\\to +\\infty} \\int_a^b f(x)\\,dx \\qquad | \\qquad \\int_a^b f(x)\\,dx = \\lim_{\\varepsilon \\to 0^+} \\int_a^{b-\\varepsilon} f(x)\\,dx$$",
          note: "Loại 1 có cận $\\pm\\infty$. Loại 2 có cận hữu hạn nhưng hàm không bị chặn (có điểm bất thường làm mẫu bằng $0$)."
        },
        {
          title: "Chuẩn so sánh xét hội tụ TPSR",
          math: "$$\\int_a^{+\\infty} \\frac{dx}{x^\\alpha}\\;(\\text{HT} \\iff \\alpha > 1) \\qquad | \\qquad \\int_a^b \\frac{dx}{(b-x)^\\alpha}\\;(\\text{HT} \\iff \\alpha < 1)$$",
          note: "Lưu ý chiều bất đẳng thức ngược nhau hoàn toàn giữa loại 1 ($\\alpha > 1$) và loại 2 ($\\alpha < 1$)."
        }
      ],
      pitfalls: [
        "Nhầm điều kiện hội tụ $\\alpha > 1$ (cận vô cực) với $\\alpha < 1$ (điểm bất thường).",
        "Quên tìm hằng số $C$ hoặc đặt sai dấu trị tuyệt đối khi giải PTVP tách biến."
      ],
      examples: [
        {
          title: "Ví dụ: Tính TPSR loại 1",
          source: "Dạng chuẩn Phần 2",
          problem: "Tính tích phân $I = \\int_1^{+\\infty} \\frac{dx}{x^3}$.",
          solution: "<p>$I = \\lim_{b\\to +\\infty} \\int_1^b x^{-3}\\,dx = \\lim_{b\\to +\\infty} \\left[-\\frac{1}{2x^2}\\right]_1^b = \\lim_{b\\to +\\infty} \\left(-\\frac{1}{2b^2} + \\frac{1}{2}\\right) = \\frac{1}{2}$.</p>"
        }
      ]
    },
    {
      id: "part3",
      title: "Phần 3: Cực trị hàm hai biến số (6 câu – 24%)",
      formulas: [
        {
          title: "Quy trình Cực trị tự do (3 câu)",
          math: "$$\\begin{cases} z'_x = 0 \\\\ z'_y = 0 \\end{cases} \\;\\longrightarrow\\; A = z''_{xx},\\; B = z''_{xy},\\; C = z''_{yy},\\; \\Delta = AC - B^2$$",
          note: "Nếu $\\Delta > 0$ và $A > 0 \\Rightarrow$ Cực tiểu; nếu $\\Delta > 0$ và $A < 0 \\Rightarrow$ Cực đại; nếu $\\Delta < 0 \\Rightarrow$ Không có cực trị; nếu $\\Delta = 0 \\Rightarrow$ Chưa kết luận được (xét thêm)."
        },
        {
          title: "Cực trị có điều kiện — Lagrange (3 câu)",
          math: "$$L(x, y, \\lambda) = f(x, y) + \\lambda\\,\\varphi(x, y), \\qquad \\begin{cases} L'_x = 0 \\\\ L'_y = 0 \\\\ \\varphi(x,y) = 0 \\end{cases}$$",
          note: "Xét $d^2L = L''_{xx}dx^2 + 2L''_{xy}dx\\,dy + L''_{yy}dy^2$ với ràng buộc $\\varphi'_x\\,dx + \\varphi'_y\\,dy = 0$: nếu $d^2L > 0$ là Cực tiểu, $d^2L < 0$ là Cực đại."
        }
      ],
      pitfalls: [
        "Nhầm dấu $\\Delta = AC - B^2$ với $B^2 - AC$: với $\\Delta = AC - B^2$, điều kiện CÓ cực trị là $\\Delta > 0$.",
        "Trong Lagrange, quên kết hợp vi phân điều kiện $\\varphi'_x dx + \\varphi'_y dy = 0$ khi xét dấu $d^2L$."
      ],
      examples: [
        {
          title: "Ví dụ: Cực trị có điều kiện",
          source: "Dạng chuẩn Phần 3",
          problem: "Tìm cực trị của $z = x^2 + y^2$ với điều kiện $x + y = 2$.",
          solution: "<p>Lập $L = x^2 + y^2 + \\lambda(x + y - 2)$.</p><p>Hệ $\\begin{cases} 2x + \\lambda = 0 \\\\ 2y + \\lambda = 0 \\\\ x + y = 2 \\end{cases} \\Rightarrow x = 1,\\; y = 1,\\; \\lambda = -2$.</p><p>Ta có $d^2L = 2\\,dx^2 + 2\\,dy^2 > 0$ với mọi $(dx, dy) \\ne (0,0)$, nên hàm đạt cực tiểu tại $(1;1)$ với $z_{\\text{CT}} = 2$.</p>"
        }
      ]
    },
    {
      id: "part4",
      title: "Phần 4: Tích phân bội 2 & Tích phân đường (7 câu – 28%)",
      formulas: [
        {
          title: "Tích phân bội 2 & Đổi thứ tự (4 câu)",
          math: "$$\\iint_D f(x,y)\\,dxdy = \\int_a^b dx \\int_{y_1(x)}^{y_2(x)} f(x,y)\\,dy = \\int_c^d dy \\int_{x_1(y)}^{x_2(y)} f(x,y)\\,dx$$",
          note: "Không thi đổi biến và tọa độ cực. Chỉ cần vẽ đúng miền $D$ trong $Oxy$ để xác định cận dưới – cận trên."
        },
        {
          title: "Tích phân đường loại 1 — Không phân biệt hướng (1 câu)",
          math: "$$y = g(x) \\Rightarrow \\int_a^b f(x, g(x))\\sqrt{1 + y'(x)^2}\\,dx \\qquad (a < b)$$",
          note: "Dạng tham số: $dl = \\sqrt{x'(t)^2 + y'(t)^2}\\,dt$ (cận nhỏ trước, lớn sau). Dạng $x=x(y)$: $dl = \\sqrt{1 + x'(y)^2}\\,dy$."
        },
        {
          title: "Tích phân đường loại 2 — Có điểm đầu, điểm cuối (1 câu)",
          math: "$$\\int_{AB} P\\,dx + Q\\,dy = \\int_{t_A}^{t_B} \\left[P(x(t),y(t))x'(t) + Q(x(t),y(t))y'(t)\\right]dt$$",
          note: "Phụ thuộc hướng: đổi chiều $AB \\to BA$ thì đổi dấu tích phân; cận luôn đi từ $t_A$ đến $t_B$ (không tự ý xếp nhỏ đến lớn)."
        },
        {
          title: "Công thức Green (1 câu)",
          math: "$$\\oint_{\\partial D} P(x,y)\\,dx + Q(x,y)\\,dy = \\iint_D \\left(Q'_x - P'_y\\right)dxdy$$",
          note: "Áp dụng cho đường cong kín $\\partial D$ lấy theo chiều dương (người đi dọc biên thấy miền $D$ gần nhất ở bên trái — ngược chiều kim đồng hồ)."
        }
      ],
      pitfalls: [
        "Tích phân đường loại 1: cận luôn từ NHỎ đến LỚN ($a < b$); Tích phân đường loại 2: cận từ ĐIỂM ĐẦU $A$ đến ĐIỂM CUỐI $B$.",
        "Quên thứ tự $Q'_x - P'_y$ trong công thức Green (dễ nhầm thành $P'_y - Q'_x$ dẫn đến sai dấu).",
        "Quên nhân thêm yếu tố vi phân cung $\\sqrt{1 + y'^2}$ ở tích phân đường loại 1."
      ],
      examples: [
        {
          title: "Slide BT2 — TP đường loại 1 trên đoạn thẳng",
          source: "Slide 3.5 (Trang 2)",
          problem: "Tính $I = \\int_{AB} (x - y)\\,dl$ với $AB$ là đoạn thẳng nối $A(0; 2)$ và $B(-2; -3)$.",
          solution: "<p><strong>Cách 1 (Phương trình tổng quát):</strong> $\\frac{x-0}{-2-0} = \\frac{y-2}{-3-2} \\Rightarrow y = \\frac{5}{2}x + 2 \\Rightarrow y'_x = \\frac{5}{2}$.</p><p>$I = \\int_{-2}^{0} \\left(x - \\frac{5}{2}x - 2\\right)\\sqrt{1 + \\left(\\frac{5}{2}\\right)^2}\\,dx = \\frac{\\sqrt{29}}{2}\\int_{-2}^0 \\left(-\\frac{3}{2}x - 2\\right)dx = -\\frac{\\sqrt{29}}{2}$.</p><p><strong>Cách 2 (Tham số):</strong> $\\vec{AB} = (-2;-5) \\Rightarrow x = 2t, y = 5t+2$ ($t \\in [-1, 0]$), $\\sqrt{x'^2+y'^2} = \\sqrt{29}$ cho cùng kết quả $-\\frac{\\sqrt{29}}{2}$.</p>"
        },
        {
          title: "Slide Ví dụ 3 & Câu 18, 19, Bài √5 — TP đường loại 1",
          source: "Slide 3.5 (Trang 3, 14–16)",
          problem: "Tổng hợp 4 bài giải mẫu trong slide: (a) $\\int_{AB} (1-2x^2)2y\\,dl$ từ $A(1;-3)$ đến $B(1;-7)$; (b) Câu 18: $\\int_C (x+y)\\,dl$ trên $x+y=1, 0\\le x\\le 1$; (c) Câu 19: $\\int_C (x-y)\\,dl$ nối $O(0;0)$ và $A(2;2)$; (d) $\\int_L \\frac{3x+2y}{\\sqrt{5}}\\,dl$ nối $A(1;2)$ và $B(2;4)$.",
          solution: "<p>(a) $x = 1, y = -4t-3\\;(t\\in[0,1]),\\; dl = 4\\,dt \\Rightarrow I = \\int_0^1 (1-2)(2(-4t-3))\\cdot 4\\,dt = \\int_0^1 (8t+6)\\cdot 4\\,dt = 40$.</p><p>(b) Câu 18: $y = 1-x \\Rightarrow \\sqrt{1+y'^2} = \\sqrt{2} \\Rightarrow I = \\int_0^1 1\\cdot\\sqrt{2}\\,dx = \\sqrt{2}$.</p><p>(c) Câu 19: $x=2t, y=2t \\Rightarrow x-y=0 \\Rightarrow I = 0$.</p><p>(d) $y = 2x\\;(1\\le x\\le 2),\\; dl = \\sqrt{5}\\,dx \\Rightarrow I = \\int_1^2 \\frac{3x+4x}{\\sqrt{5}}\\sqrt{5}\\,dx = \\int_1^2 7x\\,dx = \\frac{21}{2}$.</p>"
        },
        {
          title: "Slide TP đường loại 2 & Câu 25",
          source: "Slide 3.5 (Trang 9–11, 17)",
          problem: "Tính: (a) $\\int_{AB} dx + x\\,dy$ với $x=2t^2, y=2-3t$ nối $A(0;2)$ đến $B(2;5)$; (b) $\\int_L y^2\\,dx + xy\\,dy$ nối $A(1;0)$ đến $B(0;1)$; (c) Câu 25: $\\int_{AB} (y+2x+1)\\,dx + (y-1)\\,dy$ theo $y=-x+1$ từ $A(0;1)$ đến $B(1;0)$.",
          solution: "<p>(a) $t_A = 0$, $t_B = -1 \\Rightarrow I = \\int_0^{-1} (4t - 6t^2)\\,dt = [2t^2 - 2t^3]_0^{-1} = 4$.</p><p>(b) $y = 1-x \\Rightarrow dy = -dx$, cận $x: 1 \\to 0 \\Rightarrow I = \\int_1^0 [(1-x)^2 - x(1-x)]\\,dx = \\int_1^0 (1-3x+2x^2)\\,dx = -\\frac{1}{6}$.</p><p>(c) Câu 25: $dy = -dx$, cận $x: 0 \\to 1 \\Rightarrow I = \\int_0^1 [(-x+1+2x+1) + (-x)(-1)]\\,dx = \\int_0^1 (2x+2)\\,dx = 3$.</p>"
        },
        {
          title: "Slide Công thức Green trên hình chữ nhật",
          source: "Slide 3.5 (Trang 13)",
          problem: "Cho hình chữ nhật $D = [-1, 3]\\times[2, 4]$ có biên $\\partial D$. Tính $I = \\oint_{\\partial D} (e^{x^2}+y)\\,dx + (x^2+\\ln y)\\,dy$.",
          solution: "<p>Ta có $P = e^{x^2} + y \\Rightarrow P'_y = 1$ và $Q = x^2 + \\ln y \\Rightarrow Q'_x = 2x$.</p><p>Áp dụng Green: $I = \\iint_D (2x - 1)\\,dxdy = \\int_{-1}^3 (2x-1)\\,dx \\cdot \\int_2^4 dy = 4 \\cdot 2 = 8$.</p>"
        }
      ]
    },
    {
      id: "part5",
      title: "Phần 5: Chuỗi số dương — không tham số (4 câu – 16%)",
      formulas: [
        {
          title: "Tổng riêng thứ $n$ (1 câu)",
          math: "$$S_n = \\sum_{k=1}^n u_k \\qquad | \\qquad \\sum_{k=1}^n u_1 q^{k-1} = u_1\\frac{1-q^n}{1-q}$$",
          note: "Với phân thức dạng $\\frac{1}{k(k+m)}$, tách thành $\\frac{1}{m}\\left(\\frac{1}{k} - \\frac{1}{k+m}\\right)$ để rút gọn liên tiếp."
        },
        {
          title: "Điều kiện cần & Chuỗi chuẩn",
          math: "$$\\lim_{n\\to\\infty} u_n \\ne 0 \\Rightarrow \\text{Phân kỳ} \\qquad | \\qquad \\sum_{n=1}^{\\infty} \\frac{1}{n^\\alpha} \\;(\\text{HT} \\iff \\alpha > 1)$$",
          note: "Chuỗi cấp số nhân $\\sum q^n$ hội tụ khi và chỉ khi $|q| < 1$."
        },
        {
          title: "Tiêu chuẩn D'Alembert & Cauchy",
          math: "$$D = \\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n}, \\qquad C = \\lim_{n\\to\\infty} \\sqrt[n]{u_n}$$",
          note: "Nếu $D < 1$ (hoặc $C < 1$) $\\Rightarrow$ Hội tụ; nếu $> 1 \\Rightarrow$ Phân kỳ; nếu $= 1 \\Rightarrow$ Không kết luận được. D'Alembert hợp với $n!$, Cauchy hợp với $(\\dots)^n$."
        }
      ],
      pitfalls: [
        "Ngộ nhận $\\lim_{n\\to\\infty} u_n = 0$ suy ra chuỗi hội tụ (đây chỉ là điều kiện cần, ví dụ $\\sum \\frac{1}{n}$ có $\\lim \\frac{1}{n} = 0$ nhưng phân kỳ).",
        "Không có câu chuỗi chứa tham số trong đề cuối kỳ — đừng mất thời gian xét biện luận tham số $a, x$."
      ],
      examples: [
        {
          title: "Ví dụ: Dùng tiêu chuẩn so sánh",
          source: "Dạng chuẩn Phần 5",
          problem: "Xét sự hội tụ của chuỗi $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n}}{n^2 + 3}$.",
          solution: "<p>Khi $n \\to \\infty$, $u_n \\sim \\frac{\\sqrt{n}}{n^2} = \\frac{1}{n^{3/2}}$.</p><p>Vì chuỗi $\\sum \\frac{1}{n^{3/2}}$ hội tụ ($\\alpha = \\frac{3}{2} > 1$) nên chuỗi đã cho hội tụ theo tiêu chuẩn so sánh giới hạn.</p>"
        }
      ]
    }
  ],

  slideHomework: [
    {
      id: "hw1",
      title: "BT1 (Slide TP Đường loại 1)",
      prompt: "Tính $I = \\int_C x^5 y^2\\,dl$, trong đó $C$ có phương trình: $y = x,\\; 0 \\le x \\le 2$.",
      answer: "$I = 32\\sqrt{2}$",
      solution: "<p>Từ $y = x \\Rightarrow y'(x) = 1 \\Rightarrow dl = \\sqrt{1 + 1^2}\\,dx = \\sqrt{2}\\,dx$.</p><p>Cận lấy từ $x = 0$ đến $x = 2$:</p><p>$$I = \\int_0^2 x^5 \\cdot x^2 \\cdot \\sqrt{2}\\,dx = \\sqrt{2}\\int_0^2 x^7\\,dx = \\sqrt{2}\\left[\\frac{x^8}{8}\\right]_0^2 = \\sqrt{2}\\cdot\\frac{256}{8} = 32\\sqrt{2}.$$</p>"
    },
    {
      id: "hw2",
      title: "BT2 (Slide TP Đường loại 1)",
      prompt: "Tính $I = \\int_C (x + y)^2\\,dl$, trong đó $C$ có phương trình: $x + y = 3,\\; 0 \\le x \\le 3$.",
      answer: "$I = 27\\sqrt{2}$",
      solution: "<p>Từ $x + y = 3 \\Rightarrow y = 3 - x \\Rightarrow y'(x) = -1 \\Rightarrow dl = \\sqrt{1 + (-1)^2}\\,dx = \\sqrt{2}\\,dx$.</p><p>Thay $x + y = 3$ vào biểu thức dưới dấu tích phân:</p><p>$$I = \\int_0^3 3^2 \\cdot \\sqrt{2}\\,dx = 9\\sqrt{2}\\int_0^3 dx = 27\\sqrt{2}.$$</p>"
    },
    {
      id: "hw3",
      title: "Bài 3 (Slide TP Đường loại 1)",
      prompt: "Tính tích phân $I = \\int_{\\Delta OAB} (x + y)\\,dl$, trong đó $L$ là chu vi $\\Delta OAB$ có các đỉnh $O(0;0),\\; A(1;0),\\; B(1;2)$.",
      answer: "$I = \\frac{9 + 3\\sqrt{5}}{2}$",
      solution: "<p>Chia đường khép kín $\\Delta OAB$ thành 3 đoạn thẳng $OA, AB, OB$ (tích phân đường loại 1 không phụ thuộc chiều):</p><p>1. Trên đoạn $OA$: $y = 0,\\; 0 \\le x \\le 1 \\Rightarrow dl = dx$. Suy ra $I_{OA} = \\int_0^1 x\\,dx = \\frac{1}{2}$.</p><p>2. Trên đoạn $AB$: $x = 1,\\; 0 \\le y \\le 2 \\Rightarrow dl = dy$. Suy ra $I_{AB} = \\int_0^2 (1+y)\\,dy = \\left[y + \\frac{y^2}{2}\\right]_0^2 = 4$.</p><p>3. Trên đoạn $OB$: đường thẳng đi qua $(0;0)$ và $(1;2)$ có $y = 2x,\\; 0 \\le x \\le 1 \\Rightarrow y' = 2 \\Rightarrow dl = \\sqrt{1+4}\\,dx = \\sqrt{5}\\,dx$. Suy ra $I_{OB} = \\int_0^1 (x+2x)\\sqrt{5}\\,dx = 3\\sqrt{5}\\int_0^1 x\\,dx = \\frac{3\\sqrt{5}}{2}$.</p><p>Cộng lại: $I = I_{OA} + I_{AB} + I_{OB} = \\frac{1}{2} + 4 + \\frac{3\\sqrt{5}}{2} = \\frac{9 + 3\\sqrt{5}}{2}$.</p>"
    },
    {
      id: "hw4",
      title: "Bài 4 (Slide TP Đường loại 1)",
      prompt: "Tính tích phân $I = \\int_L y\\,dl$, trong đó $L$ là cung parabol $x = y^2$ từ $O(0;0)$ đến $A(4;2)$ và đoạn $AB$: $y = x - 2$ với $A(4;2),\\; B(2;0)$.",
      answer: "$I = \\frac{17\\sqrt{17} - 1}{12} + 2\\sqrt{2}$",
      solution: "<p>Tách $L$ thành cung parabol $OA$ và đoạn thẳng $AB$:</p><p>1. Trên cung parabol $OA$: $x = y^2,\\; 0 \\le y \\le 2 \\Rightarrow x'(y) = 2y \\Rightarrow dl = \\sqrt{1 + 4y^2}\\,dy$.</p><p>$$I_{OA} = \\int_0^2 y\\sqrt{1 + 4y^2}\\,dy.$$</p><p>Đặt $u = 1 + 4y^2 \\Rightarrow du = 8y\\,dy$, đổi cận $y = 0 \\to u = 1$, $y = 2 \\to u = 17$:</p><p>$$I_{OA} = \\frac{1}{8}\\int_1^{17} u^{1/2}\\,du = \\frac{1}{8}\\cdot\\frac{2}{3}\\left[u^{3/2}\\right]_1^{17} = \\frac{17\\sqrt{17} - 1}{12}.$$</p><p>2. Trên đoạn $AB$: $y = x - 2,\\; 2 \\le x \\le 4 \\Rightarrow y'(x) = 1 \\Rightarrow dl = \\sqrt{2}\\,dx$.</p><p>$$I_{AB} = \\int_2^4 (x-2)\\sqrt{2}\\,dx = \\sqrt{2}\\left[\\frac{(x-2)^2}{2}\\right]_2^4 = 2\\sqrt{2}.$$</p><p>Tổng cộng: $I = \\frac{17\\sqrt{17} - 1}{12} + 2\\sqrt{2}$.</p>"
    }
  ],

  examQuestions: [
    // PHẦN 1 (4 câu)
    {
      id: 1,
      partId: "part1",
      tag: "Phần 1 • Đạo hàm hàm tham số",
      prompt: "Cho hàm số xác định bởi phương trình tham số $\\begin{cases} x = t^2 + 1 \\\\ y = t^3 - 3t \\end{cases}$. Tính đạo hàm $y'_x$ tại $t = 2$.",
      options: ["$\\frac{4}{9}$", "$\\frac{9}{4}$", "$9$", "$\\frac{3}{2}$"],
      correctIndex: 1,
      solution: "Ta có $x'_t = 2t$ và $y'_t = 3t^2 - 3$. Tại $t = 2$: $x'_t(2) = 4$, $y'_t(2) = 3(4) - 3 = 9$. Suy ra $y'_x = \\frac{y'_t}{x'_t} = \\frac{9}{4}$."
    },
    {
      id: 2,
      partId: "part1",
      tag: "Phần 1 • Đạo hàm hàm ẩn",
      prompt: "Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $2x + \\sin y + xy = 0$. Tính giá trị $y'(0)$ biết $y(0) = 0$.",
      options: ["$2$", "$-1$", "$-2$", "$1$"],
      correctIndex: 2,
      solution: "Đặt $F(x,y) = 2x + \\sin y + xy = 0$. Ta có $F'_x = 2 + y$ và $F'_y = \\cos y + x$. Do đó $y' = -\\frac{F'_x}{F'_y} = -\\frac{2+y}{\\cos y + x}$. Thay $(0;0)$ vào được $y'(0) = -\\frac{2}{1} = -2$."
    },
    {
      id: 3,
      partId: "part1",
      tag: "Phần 1 • Khai triển Taylor",
      prompt: "Tìm khai triển Taylor đến cấp $2$ của hàm số $f(x) = \\ln x$ tại điểm $a = 1$ (với phần dư Peano).",
      options: [
        "$(x-1) - \\frac{1}{2}(x-1)^2 + o((x-1)^2)$",
        "$(x-1) + \\frac{1}{2}(x-1)^2 + o((x-1)^2)$",
        "$(x-1) - (x-1)^2 + o((x-1)^2)$",
        "$1 + (x-1) - \\frac{1}{2}(x-1)^2 + o((x-1)^2)$"
      ],
      correctIndex: 0,
      solution: "Ta có $f(1) = \\ln 1 = 0$, $f'(x) = \\frac{1}{x} \\Rightarrow f'(1) = 1$, $f''(x) = -\\frac{1}{x^2} \\Rightarrow f''(1) = -1$. Vậy $f(x) = 0 + 1(x-1) + \\frac{-1}{2!}(x-1)^2 + o((x-1)^2) = (x-1) - \\frac{1}{2}(x-1)^2 + o((x-1)^2)$."
    },
    {
      id: 4,
      partId: "part1",
      tag: "Phần 1 • Tính gần đúng",
      prompt: "Dùng vi phân cấp 1 để tính gần đúng giá trị $\\sqrt[3]{8{,}06}$.",
      options: ["$2{,}05$", "$2{,}0025$", "$2{,}015$", "$2{,}005$"],
      correctIndex: 3,
      solution: "Chọn $f(x) = \\sqrt[3]{x}$, $a = 8$, $\\varepsilon = 0{,}06$. Có $f(8) = 2$ và $f'(x) = \\frac{1}{3\\sqrt[3]{x^2}} \\Rightarrow f'(8) = \\frac{1}{3\\cdot 4} = \\frac{1}{12}$. Vậy $\\sqrt[3]{8{,}06} \\approx 2 + \\frac{1}{12}\\cdot 0{,}06 = 2{,}005$."
    },

    // PHẦN 2 (4 câu)
    {
      id: 5,
      partId: "part2",
      tag: "Phần 2 • PTVP tuyến tính",
      prompt: "Tìm nghiệm tổng quát của phương trình vi phân tuyến tính $y' + \\frac{1}{x}y = 3x$ (với $x > 0$).",
      options: [
        "$y = x^3 + \\frac{C}{x}$",
        "$y = x^2 + \\frac{C}{x}$",
        "$y = \\frac{x^2}{2} + Cx$",
        "$y = x^2 + Cx$"
      ],
      correctIndex: 1,
      solution: "Thừa số tích phân $\\mu(x) = e^{\\int \\frac{1}{x}\\,dx} = x$. Nhân hai vế với $x$: $(xy)' = 3x^2 \\Rightarrow xy = x^3 + C \\Rightarrow y = x^2 + \\frac{C}{x}$."
    },
    {
      id: 6,
      partId: "part2",
      tag: "Phần 2 • Tính TPSR loại 1",
      prompt: "Tính tích phân suy rộng loại 1: $I = \\int_0^{+\\infty} x e^{-x^2}\\,dx$.",
      options: ["$\\frac{1}{2}$", "$1$", "$2$", "Phân kỳ"],
      correctIndex: 0,
      solution: "Đặt $u = x^2 \\Rightarrow du = 2x\\,dx$. Khi đó $I = \\lim_{b\\to +\\infty} \\frac{1}{2}\\left[-e^{-x^2}\\right]_0^b = \\lim_{b\\to +\\infty} \\frac{1}{2}\\left(-e^{-b^2} + 1\\right) = \\frac{1}{2}$."
    },
    {
      id: 7,
      partId: "part2",
      tag: "Phần 2 • Tính TPSR loại 2",
      prompt: "Tính tích phân suy rộng loại 2: $I = \\int_0^1 \\frac{dx}{\\sqrt{1-x}}$.",
      options: ["$1$", "$\\frac{1}{2}$", "$2$", "Phân kỳ"],
      correctIndex: 2,
      solution: "Hàm số có điểm bất thường tại $x = 1$. Ta có $I = \\lim_{b\\to 1^-} \\left[-2\\sqrt{1-x}\\right]_0^b = \\lim_{b\\to 1^-} (-2\\sqrt{1-b} + 2) = 2$."
    },
    {
      id: 8,
      partId: "part2",
      tag: "Phần 2 • Hội tụ TPSR",
      prompt: "Trong các tích phân suy rộng sau đây, tích phân nào **hội tụ**?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x}{x^2+1}\\,dx$",
        "$\\int_0^1 \\frac{dx}{x^2}$",
        "$\\int_0^1 \\frac{dx}{x\\sqrt{x}}$",
        "$\\int_1^{+\\infty} \\frac{x+1}{x^3+2}\\,dx$"
      ],
      correctIndex: 3,
      solution: "Xét $\\int_1^{+\\infty} \\frac{x+1}{x^3+2}\\,dx$: khi $x \\to +\\infty$, biểu thức tương đương $\\frac{x}{x^3} = \\frac{1}{x^2}$ có $\\alpha = 2 > 1$ nên hội tụ. Ba tích phân còn lại đều phân kỳ ($\\alpha = 1$ ở loại 1; $\\alpha = 2 \\ge 1$ và $\\alpha = \\frac{3}{2} \\ge 1$ ở loại 2)."
    },

    // PHẦN 3 (6 câu)
    {
      id: 9,
      partId: "part3",
      tag: "Phần 3 • Cực trị tự do",
      prompt: "Tìm cực trị của hàm hai biến $z = x^2 + y^2 - 2x + 4y + 5$.",
      options: [
        "Đạt cực tiểu tại $(1; -2)$",
        "Đạt cực đại tại $(1; -2)$",
        "Không có cực trị",
        "Đạt cực tiểu tại $(-1; 2)$"
      ],
      correctIndex: 0,
      solution: "Giải $\\begin{cases} z'_x = 2x - 2 = 0 \\\\ z'_y = 2y + 4 = 0 \\end{cases} \\Rightarrow M(1; -2)$. Có $A = 2, B = 0, C = 2 \\Rightarrow \\Delta = AC - B^2 = 4 > 0$ và $A = 2 > 0$ nên hàm đạt cực tiểu tại $(1; -2)$."
    },
    {
      id: 10,
      partId: "part3",
      tag: "Phần 3 • Cực trị tự do",
      prompt: "Xác định cực trị của hàm số $z = x^3 + y^3 - 3xy$.",
      options: [
        "Đạt cực đại tại $(1; 1)$, $z_{\\text{CĐ}} = -1$",
        "Đạt cực tiểu tại $(1; 1)$, $z_{\\text{CT}} = -1$",
        "Đạt cực tiểu tại $(0; 0)$, $z_{\\text{CT}} = 0$",
        "Hàm không có cực trị"
      ],
      correctIndex: 1,
      solution: "Giải $z'_x = 3x^2 - 3y = 0,\\; z'_y = 3y^2 - 3x = 0$ được $O(0;0)$ và $M(1;1)$. Tại $O(0;0)$: $A=0, B=-3, C=0 \\Rightarrow \\Delta = -9 < 0$ (không là cực trị). Tại $M(1;1)$: $A=6 > 0, B=-3, C=6 \\Rightarrow \\Delta = 27 > 0 \\Rightarrow$ đạt cực tiểu tại $(1;1)$ với $z_{\\text{CT}} = 1+1-3 = -1$."
    },
    {
      id: 11,
      partId: "part3",
      tag: "Phần 3 • Cực trị tự do",
      prompt: "Khảo sát cực trị của hàm số $z = x^2 - y^2 - 4x + 6y$.",
      options: [
        "Đạt cực đại tại $(2; 3)$",
        "Đạt cực tiểu tại $(2; 3)$",
        "Không có cực trị",
        "Đạt cực đại tại $(-2; 3)$"
      ],
      correctIndex: 2,
      solution: "Điểm dừng $z'_x = 2x - 4 = 0 \\Rightarrow x = 2$; $z'_y = -2y + 6 = 0 \\Rightarrow y = 3$. Có $A = 2, B = 0, C = -2 \\Rightarrow \\Delta = AC - B^2 = -4 < 0$, nên hàm không có cực trị."
    },
    {
      id: 12,
      partId: "part3",
      tag: "Phần 3 • Cực trị có điều kiện",
      prompt: "Tìm cực trị của hàm $z = x + 2y$ với điều kiện $x^2 + y^2 = 5$.",
      options: [
        "Cực tiểu tại $(1;2)$ với $z=5$; cực đại tại $(-1;-2)$ với $z=-5$",
        "Chỉ có cực đại tại $(2;1)$ với $z=4$",
        "Không có cực trị",
        "Cực đại tại $(1;2)$ với $z=5$; cực tiểu tại $(-1;-2)$ với $z=-5$"
      ],
      correctIndex: 3,
      solution: "Hàm Lagrange $L = x + 2y + \\lambda(x^2 + y^2 - 5)$. Từ $L'_x = 1 + 2\\lambda x = 0$ và $L'_y = 2 + 2\\lambda y = 0$ suy ra $y = 2x$. Thế vào ĐK được $5x^2 = 5 \\Rightarrow x = \\pm 1$. Tại $(1;2)$ có $\\lambda = -\\frac{1}{2} \\Rightarrow d^2L = -(dx^2+dy^2) < 0$ (cực đại, $z=5$); tại $(-1;-2)$ có $\\lambda = \\frac{1}{2} \\Rightarrow d^2L > 0$ (cực tiểu, $z=-5$)."
    },
    {
      id: 13,
      partId: "part3",
      tag: "Phần 3 • Cực trị có điều kiện",
      prompt: "Tìm cực trị của hàm $z = xy$ với điều kiện $x + y = 4$.",
      options: [
        "Đạt cực đại tại $(2; 2)$, $z_{\\text{CĐ}} = 4$",
        "Đạt cực tiểu tại $(2; 2)$, $z_{\\text{CT}} = 4$",
        "Đạt cực đại tại $(1; 3)$, $z_{\\text{CĐ}} = 3$",
        "Không có cực trị"
      ],
      correctIndex: 0,
      solution: "Lập $L = xy + \\lambda(x + y - 4)$. Giải hệ được $x = y = 2, \\lambda = -2$. Có $d^2L = 2\\,dx\\,dy$; từ $dx + dy = 0 \\Rightarrow dy = -dx \\Rightarrow d^2L = -2\\,dx^2 < 0$. Vậy hàm đạt cực đại tại $(2;2)$ với $z_{\\text{CĐ}} = 4$."
    },
    {
      id: 14,
      partId: "part3",
      tag: "Phần 3 • Cực trị có điều kiện",
      prompt: "Tìm cực trị của hàm $z = x^2 + y^2$ với điều kiện $x + 2y = 5$.",
      options: [
        "Đạt cực đại tại $(1; 2)$, $z_{\\text{CĐ}} = 5$",
        "Đạt cực tiểu tại $(1; 2)$, $z_{\\text{CT}} = 5$",
        "Đạt cực tiểu tại $(2; 1)$, $z_{\\text{CT}} = 5$",
        "Không có cực trị"
      ],
      correctIndex: 1,
      solution: "Lập $L = x^2 + y^2 + \\lambda(x + 2y - 5)$. Hệ $2x + \\lambda = 0,\\; 2y + 2\\lambda = 0 \\Rightarrow y = 2x$. Thế vào ĐK được $5x = 5 \\Rightarrow x = 1, y = 2$. Vì $d^2L = 2(dx^2 + dy^2) > 0$ nên hàm đạt cực tiểu tại $(1;2)$ với $z_{\\text{CT}} = 5$."
    },

    // PHẦN 4 (7 câu)
    {
      id: 15,
      partId: "part4",
      tag: "Phần 4 • TP bội 2 (miền cho sẵn)",
      prompt: "Tính tích phân $I = \\iint_D (2x + y)\\,dxdy$, với $D = \\{(x,y) : 0 \\le x \\le 1,\\; 0 \\le y \\le 2\\}$.",
      options: ["$2$", "$3$", "$4$", "$6$"],
      correctIndex: 2,
      solution: "$I = \\int_0^1 dx \\int_0^2 (2x+y)\\,dy = \\int_0^1 \\left[2xy + \\frac{y^2}{2}\\right]_0^2 dx = \\int_0^1 (4x + 2)\\,dx = [2x^2 + 2x]_0^1 = 4$."
    },
    {
      id: 16,
      partId: "part4",
      tag: "Phần 4 • TP bội 2 (chưa có cận)",
      prompt: "Tính tích phân $I = \\iint_D x\\,dxdy$, trong đó $D$ là miền tam giác giới hạn bởi các đường $y = x,\\; y = 0$ và $x = 2$.",
      options: ["$2$", "$\\frac{4}{3}$", "$4$", "$\\frac{8}{3}$"],
      correctIndex: 3,
      solution: "Miền $D$ xác định bởi $0 \\le x \\le 2,\\; 0 \\le y \\le x$. Vậy $I = \\int_0^2 dx \\int_0^x x\\,dy = \\int_0^2 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^2 = \\frac{8}{3}$."
    },
    {
      id: 17,
      partId: "part4",
      tag: "Phần 4 • TP bội 2 (chưa có cận)",
      prompt: "Tính tích phân $I = \\iint_D (x + y)\\,dxdy$, với $D$ là miền giới hạn bởi hai đường $y = x^2$ và $y = x$.",
      options: ["$\\frac{3}{20}$", "$\\frac{1}{6}$", "$\\frac{7}{20}$", "$\\frac{1}{4}$"],
      correctIndex: 0,
      solution: "Giao điểm của $y = x^2$ và $y = x$ là $x = 0$ và $x = 1$. Với $x \\in [0,1]$, $x^2 \\le y \\le x$. Suy ra $I = \\int_0^1 dx \\int_{x^2}^x (x+y)\\,dy = \\int_0^1 \\left(\\frac{3}{2}x^2 - x^3 - \\frac{1}{2}x^4\\right)dx = \\frac{1}{2} - \\frac{1}{4} - \\frac{1}{10} = \\frac{3}{20}$."
    },
    {
      id: 18,
      partId: "part4",
      tag: "Phần 4 • Đổi thứ tự tích phân",
      prompt: "Đổi thứ tự lấy tích phân của $I = \\int_0^1 dy \\int_y^{\\sqrt{y}} f(x,y)\\,dx$.",
      options: [
        "$\\int_0^1 dx \\int_x^{\\sqrt{x}} f(x,y)\\,dy$",
        "$\\int_0^1 dx \\int_{x^2}^x f(x,y)\\,dy$",
        "$\\int_0^1 dx \\int_0^{x^2} f(x,y)\\,dy$",
        "$\\int_0^1 dx \\int_x^1 f(x,y)\\,dy$"
      ],
      correctIndex: 1,
      solution: "Miền $D$ thỏa mãn $0 \\le y \\le 1$ và $y \\le x \\le \\sqrt{y}$. Suy ra $0 \\le x \\le 1$ và đường dưới là $y = x^2$ (từ $x = \\sqrt{y}$), đường trên là $y = x$. Do đó $I = \\int_0^1 dx \\int_{x^2}^x f(x,y)\\,dy$."
    },
    {
      id: 19,
      partId: "part4",
      tag: "Phần 4 • TP đường loại 1",
      prompt: "Tính tích phân đường loại 1: $I = \\int_L (2x + y)\\,dl$, với $L$ là đoạn thẳng nối $A(0;1)$ và $B(2;5)$.",
      options: ["$8\\sqrt{5}$", "$5\\sqrt{5}$", "$10\\sqrt{5}$", "$10$"],
      correctIndex: 2,
      solution: "Đoạn thẳng $AB$ có phương trình $y = 2x + 1$ với $0 \\le x \\le 2$, $y' = 2 \\Rightarrow dl = \\sqrt{1 + 2^2}\\,dx = \\sqrt{5}\\,dx$. Do đó $I = \\int_0^2 (2x + 2x + 1)\\sqrt{5}\\,dx = \\sqrt{5}[2x^2 + x]_0^2 = 10\\sqrt{5}$."
    },
    {
      id: 20,
      partId: "part4",
      tag: "Phần 4 • TP đường loại 2",
      prompt: "Tính tích phân đường loại 2: $I = \\int_{AB} x\\,dx + y^2\\,dy$, với $\\widehat{AB}$ là cung parabol $y = x^2$ đi từ $A(0;0)$ đến $B(1;1)$.",
      options: ["$\\frac{1}{6}$", "$1$", "$-\\frac{5}{6}$", "$\\frac{5}{6}$"],
      correctIndex: 3,
      solution: "Đi từ $A(0;0)$ đến $B(1;1)$ nên $x$ từ $0$ đến $1$, $y = x^2 \\Rightarrow dy = 2x\\,dx$. Khi đó $I = \\int_0^1 [x\\,dx + x^4(2x\\,dx)] = \\int_0^1 (x + 2x^5)\\,dx = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$."
    },
    {
      id: 21,
      partId: "part4",
      tag: "Phần 4 • Công thức Green",
      prompt: "Dùng công thức Green tính $I = \\oint_{\\partial D} (2y + e^x)\\,dx + (5x - \\cos y)\\,dy$, trong đó $D$ là hình vuông $[0, 2]\\times[0, 2]$ và $\\partial D$ lấy theo chiều dương.",
      options: ["$12$", "$-12$", "$6$", "$28$"],
      correctIndex: 0,
      solution: "Ta có $P = 2y + e^x \\Rightarrow P'_y = 2$ và $Q = 5x - \\cos y \\Rightarrow Q'_x = 5$. Theo công thức Green: $I = \\iint_D (Q'_x - P'_y)\\,dxdy = \\iint_D (5 - 2)\\,dxdy = 3 \\cdot S(D) = 3 \\cdot 4 = 12$."
    },

    // PHẦN 5 (4 câu)
    {
      id: 22,
      partId: "part5",
      tag: "Phần 5 • Tổng riêng thứ n",
      prompt: "Cho chuỗi số $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$. Công thức tổng riêng thứ $n$ ($S_n$) của chuỗi là:",
      options: [
        "$S_n = \\frac{1}{n+1}$",
        "$S_n = \\frac{n}{n+1}$",
        "$S_n = \\frac{n-1}{n}$",
        "$S_n = \\frac{2n}{n+1}$"
      ],
      correctIndex: 1,
      solution: "Tách $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$. Khi cộng từ $k = 1$ đến $n$, các số hạng giữa khử nhau hết, còn lại $S_n = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$."
    },
    {
      id: 23,
      partId: "part5",
      tag: "Phần 5 • Hội tụ (D'Alembert)",
      prompt: "Xét tính hội tụ của chuỗi số dương $\\sum_{n=1}^{\\infty} \\frac{3^n}{n!}$.",
      options: [
        "Phân kỳ (theo D'Alembert, $D = 3 > 1$)",
        "Phân kỳ (vì $\\lim u_n \\ne 0$)",
        "Hội tụ (theo D'Alembert, $D = 0 < 1$)",
        "Không kết luận được bằng D'Alembert vì $D = 1$"
      ],
      correctIndex: 2,
      solution: "Dùng tiêu chuẩn D'Alembert: $D = \\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} = \\lim_{n\\to\\infty} \\frac{3^{n+1}}{(n+1)!}\\cdot\\frac{n!}{3^n} = \\lim_{n\\to\\infty} \\frac{3}{n+1} = 0 < 1$, suy ra chuỗi hội tụ."
    },
    {
      id: 24,
      partId: "part5",
      tag: "Phần 5 • Hội tụ (Điều kiện cần / So sánh)",
      prompt: "Trong các chuỗi số dương sau đây, chuỗi nào **phân kỳ**?",
      options: [
        "$\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 1}$",
        "$\\sum_{n=1}^{\\infty} \\left(\\frac{2}{3}\\right)^n$",
        "$\\sum_{n=1}^{\\infty} \\frac{1}{n\\sqrt{n}}$",
        "$\\sum_{n=1}^{\\infty} \\frac{n}{2n + 1}$"
      ],
      correctIndex: 3,
      solution: "Với chuỗi $\\sum_{n=1}^{\\infty} \\frac{n}{2n+1}$, ta có $\\lim_{n\\to\\infty} u_n = \\frac{1}{2} \\ne 0$, vi phạm điều kiện cần nên chuỗi phân kỳ. Các chuỗi còn lại đều hội tụ."
    },
    {
      id: 25,
      partId: "part5",
      tag: "Phần 5 • Hội tụ (Cauchy)",
      prompt: "Xét tính hội tụ của chuỗi số dương $\\sum_{n=1}^{\\infty} \\left(\\frac{2n+1}{3n+2}\\right)^n$.",
      options: [
        "Hội tụ (theo Cauchy, $C = \\frac{2}{3} < 1$)",
        "Phân kỳ (theo Cauchy, $C = \\frac{3}{2} > 1$)",
        "Phân kỳ (vì $\\lim u_n = \\frac{2}{3} \\ne 0$)",
        "Không kết luận được bằng Cauchy vì $C = 1$"
      ],
      correctIndex: 0,
      solution: "Dùng tiêu chuẩn Cauchy: $C = \\lim_{n\\to\\infty} \\sqrt[n]{u_n} = \\lim_{n\\to\\infty} \\frac{2n+1}{3n+2} = \\frac{2}{3} < 1$, nên chuỗi hội tụ."
    }
  ]
};
