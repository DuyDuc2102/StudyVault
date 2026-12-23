window.CKTCC1_BANK_DATA = {
  categories: [
    {
      id: "mock2223",
      label: "Đề minh họa HK1 22-23",
      count: 25,
      description: "Đề minh họa bài thi cuối kỳ HK1 2022–2023 (25 câu) — hỗ trợ cả chế độ luyện tập xem giải ngay và thi thử bấm giờ 60 phút.",
      subtopics: []
    },
    {
      id: "ch1",
      label: "Chương 1: Giới hạn & VCB",
      count: 80,
      description: "80 câu trắc nghiệm Chương 1 (Toán cao cấp 1): hàm tương đương, ngắt bỏ VCB, giới hạn chứa tham số và quy tắc L'Hôpital.",
      subtopics: [
        { id: "ch1_equiv", label: "Tìm hàm tương đương (1–17)", count: 17 },
        { id: "ch1_vcb", label: "Ngắt bỏ VCB tính giới hạn (18–41)", count: 24 },
        { id: "ch1_param", label: "Giới hạn chứa tham số (42–54)", count: 13 },
        { id: "ch1_lhopital", label: "Quy tắc L'Hôpital (55–80)", count: 26 }
      ]
    },
    {
      id: "ch2",
      label: "Chương 2: Tích phân suy rộng",
      count: 82,
      description: "82 câu trắc nghiệm Chương 2: tính tích phân suy rộng loại 1 & loại 2, và định tham số để tích phân hội tụ.",
      subtopics: [
        { id: "ch2_calc", label: "Tính tích phân suy rộng (1–42)", count: 42 },
        { id: "ch2_conv", label: "Định tham số hội tụ (43–82)", count: 40 }
      ]
    },
    {
      id: "ch3",
      label: "Chương 3: Chuỗi số",
      count: 82,
      description: "82 câu trắc nghiệm Chương 3: lý thuyết, tổng riêng phần, chuỗi số dương, chuỗi đan dấu, xét cặp chuỗi và chuỗi chứa tham số.",
      subtopics: [
        { id: "ch3_theory", label: "Câu hỏi lý thuyết (1–9)", count: 9 },
        { id: "ch3_partial", label: "Tính tổng riêng phần (10–25)", count: 16 },
        { id: "ch3_pos", label: "Chuỗi số dương (26–37)", count: 12 },
        { id: "ch3_alt", label: "Chuỗi đan dấu (38–42)", count: 5 },
        { id: "ch3_alt_param", label: "Chuỗi đan dấu tham số (43–45)", count: 3 },
        { id: "ch3_pair", label: "Xét hội tụ 2 chuỗi số (46–74)", count: 29 },
        { id: "ch3_any_param", label: "Chuỗi dấu bất kỳ tham số (75–82)", count: 8 }
      ]
    },
    {
      id: "ch4",
      label: "Chương 4: Cực trị hàm 2 biến",
      count: 30,
      description: "30 câu trắc nghiệm Chương 4: tìm vi phân, điểm dừng, cực trị tự do và cực trị có điều kiện (nhân tử Lagrange).",
      subtopics: [
        { id: "ch4_free", label: "Tìm cực trị tự do (1–15)", count: 15 },
        { id: "ch4_cond", label: "Tìm cực trị có điều kiện (16–30)", count: 15 }
      ]
    },
    {
      id: "random",
      label: "Tạo đề ngẫu nhiên (25 câu)",
      count: 25,
      description: "Tự động trộn 25 câu từ kho bài tập để rèn phản xạ giải đề cuối kỳ theo cấu trúc hoặc ôn tập câu chưa làm / làm sai.",
      subtopics: []
    }
  ],

  groups: {
    // Đề minh họa HK1 2022-2023
    m_g12_14: {
      title: "Nội dung câu hỏi nhóm (Từ câu 12 đến câu 14)",
      prompt: "Cho hàm hai biến số $z = x + 3y + 2$ với điều kiện $10 - x^2 - y^2 = 0$ và hàm Lagrange là $L(x; y) = (x + 3y + 2) + \\lambda(10 - x^2 - y^2)$."
    },
    m_g15_17: {
      title: "Nội dung câu hỏi nhóm (Từ câu 15 đến câu 17)",
      prompt: "Cho hàm hai biến số $f(x; y) = x^3 + y^3 - 3xy + 4$."
    },
    m_g18_19: {
      title: "Nội dung câu hỏi nhóm (Từ câu 18 đến câu 19)",
      prompt: "Cho chuỗi số $\\sum_{n=1}^{\\infty} \\left(\\frac{3}{5}\\right)^n \\equiv \\frac{3}{5} + \\left(\\frac{3}{5}\\right)^2 + \\cdots + \\left(\\frac{3}{5}\\right)^n + \\cdots$. Tổng riêng thứ $n$ của chuỗi: $S_n = \\frac{3}{5} + \\left(\\frac{3}{5}\\right)^2 + \\cdots + \\left(\\frac{3}{5}\\right)^n$."
    },
    m_g20_21: {
      title: "Nội dung câu hỏi nhóm (Từ câu 20 đến câu 21)",
      prompt: "Cho chuỗi số $\\sum_{n=1}^{\\infty} \\left(\\frac{4}{3}\\right)^n \\equiv \\frac{4}{3} + \\left(\\frac{4}{3}\\right)^2 + \\cdots + \\left(\\frac{4}{3}\\right)^n + \\cdots$. Tổng riêng thứ $n$ của chuỗi số: $S_n = \\frac{4}{3} + \\left(\\frac{4}{3}\\right)^2 + \\cdots + \\left(\\frac{4}{3}\\right)^n$."
    },
    m_g22_23: {
      title: "Nội dung câu hỏi nhóm (Từ câu 22 đến câu 23)",
      prompt: "Cho tích phân suy rộng $J = \\int_0^1 \\frac{x^3}{\\ln^\\alpha(\\tan x + 1)}\\,dx$."
    },
    m_g24_25: {
      title: "Nội dung câu hỏi nhóm (Từ câu 24 đến câu 25)",
      prompt: "Cho tích phân suy rộng $J = \\int_3^{+\\infty} \\frac{x^3 - 3x + 5}{x^\\alpha + 4x^3 + 1}\\,dx, \\quad \\alpha > 3$."
    },

    // Chương 1 (18-41)
    c1_g18_19: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 18–19)", prompt: "Cho hàm số $f(x) = \\frac{1 - \\cos x - x^3}{\\sin^4 x + \\tan^2 x}$." },
    c1_g20_21: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 20–21)", prompt: "Cho hàm số $f(x) = \\frac{e^x - \\sqrt{\\cos x}}{2x + x^2}$." },
    c1_g22_23: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 22–23)", prompt: "Cho hàm số $f(x) = \\frac{\\ln(1 + x + x^2) + \\sqrt{1 + 2\\sin^2 x} - 1}{e^x - 1 + 2x^2}$." },
    c1_g24_25: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 24–25)", prompt: "Cho hàm số $f(x) = \\frac{\\ln(\\cos x) + \\sqrt{1 + 2\\sin x} - 1}{\\sin 2x + x^2}$." },
    c1_g26_27: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 26–27)", prompt: "Cho hàm số $f(x) = \\frac{\\sin^2 3x + e^{x^2} - 1}{\\ln(1 + 2x^2) + \\sin^2 x}$." },
    c1_g28_29: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 28–29)", prompt: "Cho hàm số $f(x) = \\frac{\\sin^2 3x - e^{x^2} + 1}{\\ln(1 + 2x^2) + \\sin^2 x}$." },
    c1_g30_31: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 30–31)", prompt: "Cho hàm số $f(x) = \\frac{\\ln(\\cos x) - \\sqrt{1 + 2\\sin x} + 1}{\\sin 2x + 3x^2}$." },
    c1_g32_33: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 32–33)", prompt: "Cho hàm số $f(x) = \\frac{\\ln(1 + x + x^2) - \\sqrt{1 + 2\\sin^2 x} + 1}{\\tan x + 2x^2}$." },
    c1_g34_35: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 34–35)", prompt: "Cho hàm số $f(x) = \\frac{\\ln(1 - x - x^3)}{(x^2 + 3x + 4)(\\sin 4x - \\sin 2x)}$." },
    c1_g36_37: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 36–37)", prompt: "Cho hàm số $f(x) = \\frac{1 - \\cos 2x + \\ln(1 + x^3)}{\\sin^3 x + \\tan^2 x}$." },
    c1_g38_39: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 38–39)", prompt: "Cho hàm số $f(x) = \\frac{\\sqrt{\\cos 2x} - e^{2x}}{x + x^2}$." },
    c1_g40_41: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 40–41)", prompt: "Cho hàm số $f(x) = \\frac{\\ln(1 + x^3 + \\tan^2 3x) + 2\\arcsin^3 x}{1 - \\cos 2x + \\sin^3 x}$." },

    // Chương 2 (1-82)
    c2_g1_2: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 1–2)", prompt: "Xét tích phân $I = \\int_1^{+\\infty} \\frac{1}{\\sqrt{x^5}}\\,dx$." },
    c2_g3_4: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 3–4)", prompt: "Xét tích phân $I = \\int_1^{+\\infty} \\frac{dx}{\\sqrt[4]{x^3}}$." },
    c2_g5_6: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 5–6)", prompt: "Xét tích phân $I = \\int_1^{+\\infty} \\frac{dx}{x^5}$." },
    c2_g7_8: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 7–8)", prompt: "Xét tích phân $I = \\int_0^{+\\infty} \\frac{dx}{x^2 + 1}$." },
    c2_g9_10: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 9–10)", prompt: "Cho tích phân $I = \\int_e^{+\\infty} \\frac{1}{x \\ln x}\\,dx$." },
    c2_g11_12: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 11–12)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{1}{x\\sqrt{\\ln x + 1}}\\,dx$." },
    c2_g13_14: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 13–14)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{dx}{x\\sqrt{(\\ln x + 1)^5}}$." },
    c2_g15_16: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 15–16)", prompt: "Cho tích phân $I = \\int_0^{+\\infty} \\frac{2x}{x^2 + 2}\\,dx$." },
    c2_g17_18: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 17–18)", prompt: "Cho tích phân $I = \\int_1^2 \\frac{dx}{\\sqrt[3]{x - 1}}$." },
    c2_g19_20: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 19–20)", prompt: "Cho tích phân $I = \\int_1^2 \\frac{1}{(x - 1)^3}\\,dx$." },
    c2_g21_22: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 21–22)", prompt: "Cho tích phân $I = \\int_{-\\infty}^0 e^x\\,dx$." },
    c2_g23_24: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 23–24)", prompt: "Cho tích phân $I = \\int_{-\\infty}^0 (2 - 2x)e^{2x - x^2}\\,dx$." },
    c2_g25_26: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 25–26)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos x\\,dx}{\\sin^2 x}$." },
    c2_g27_28: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 27–28)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos x\\,dx}{\\sqrt{\\sin x}}$." },
    c2_g29_30: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 29–30)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin x\\,dx}{\\cos^2 x}$." },
    c2_g31_32: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 31–32)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin x\\,dx}{\\sqrt{\\cos x}}$." },
    c2_g33_34: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 33–34)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{4}} \\frac{1 + \\tan^2 x}{\\tan x}\\,dx$." },
    c2_g35_36: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 35–36)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{4}} \\frac{1 + \\tan^2 x}{\\tan^4 x}\\,dx$." },
    c2_g37_38: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 37–38)", prompt: "Cho tích phân $I = \\int_1^e \\frac{dx}{x\\ln^2 x}$." },
    c2_g39_40: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 39–40)", prompt: "Cho tích phân $I = \\int_1^e \\frac{dx}{x\\ln x}$." },
    c2_g41_42: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 41–42)", prompt: "Cho tích phân $I = \\int_1^e \\frac{dx}{x\\sqrt{\\ln x}}$." },
    c2_g43_44: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 43–44)", prompt: "Cho tích phân $I = \\int_3^{+\\infty} \\frac{x^\\alpha}{\\sqrt{x(x - 1)(x - 2)}}\\,dx$." },
    c2_g45_46: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 45–46)", prompt: "Cho tích phân $I = \\int_3^{+\\infty} \\frac{x^3 - 3x + 5}{x^\\alpha + 4x^3 + 1}\\,dx, \\quad \\alpha > 3$." },
    c2_g47_48: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 47–48)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{(x^2 - 3x + 5)^3}{x^\\alpha + 4x^5 + 1}\\,dx, \\quad \\alpha > 5$." },
    c2_g49_50: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 49–50)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{(x^2\\sqrt{x} - 3x + 1)^2}{(x^\\alpha + 4x\\sqrt{x} + 1)^3}\\,dx, \\quad \\alpha > \\frac{3}{2}$." },
    c2_g51_52: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 51–52)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{(x^2\\sqrt{x} - 3x + 1)^2}{(x^3 + 4x\\sqrt{x} + 1)^\\alpha}\\,dx, \\quad \\alpha > 0$." },
    c2_g53_54: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 53–54)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{x^\\alpha(3x + 1)}{x^3 + 4x\\sqrt{x} + 1}\\,dx$." },
    c2_g55_56: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 55–56)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{x^\\alpha + x}{4x^3 + x^2 + 1}\\,dx, \\quad \\alpha > 1$." },
    c2_g57_58: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 57–58)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{x^\\alpha}{x^3 + \\ln^5 x}\\,dx$." },
    c2_g59_60: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 59–60)", prompt: "Cho tích phân $I = \\int_1^{+\\infty} \\frac{x^\\alpha}{x^3 + (\\ln x + x)^4}\\,dx$." },
    c2_g61_62: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 61–62)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{x^\\alpha}{\\sqrt{x(x + 1)(2 + x)}}\\,dx$." },
    c2_g63_64: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 63–64)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{x}{\\sqrt{x^\\alpha(x + 1)(2 - x)}}\\,dx$." },
    c2_g65_66: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 65–66)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{x^2}{\\sqrt{x^\\alpha(x + 1)(2 - x)}}\\,dx$." },
    c2_g67_68: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 67–68)", prompt: "Cho tích phân $I = \\int_1^2 \\frac{x^\\alpha}{\\sqrt{x(x + 1)(2 - x)}}\\,dx$." },
    c2_g69_70: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 69–70)", prompt: "Cho tích phân $I = \\int_1^2 \\frac{(2 - x)^\\alpha}{\\sqrt{x(x + 1)(2 - x)}}\\,dx$." },
    c2_g71_72: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 71–72)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos x + \\sin x}{\\sin^\\alpha x}\\,dx$." },
    c2_g73_74: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 73–74)", prompt: "Cho tích phân $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos x + \\sin x}{\\sqrt[3]{\\sin^\\alpha x}}\\,dx$." },
    c2_g75_76: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 75–76)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{1 - \\cos x}{x^\\alpha}\\,dx$." },
    c2_g77_78: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 77–78)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{\\sin x}{x^\\alpha}\\,dx$." },
    c2_g79_80: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 79–80)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{1}{\\ln(1 + x^\\alpha)}\\,dx, \\quad \\alpha > 0$." },
    c2_g81_82: { title: "Dữ kiện cho 2 câu hỏi sau (Câu 81–82)", prompt: "Cho tích phân $I = \\int_0^1 \\frac{x^3}{\\ln^\\alpha(\\tan x + 1)}\\,dx$." },

    // Chương 3 (10-25)
    c3_g10_11: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 10–11)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\frac{2}{3}\\right)^n \\equiv \\frac{2}{3} + \\left(\\frac{2}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^3 + \\cdots + \\left(\\frac{2}{3}\\right)^n + \\cdots$ có tổng riêng thứ $n$ là $S_n = \\frac{2}{3} + \\left(\\frac{2}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^3 + \\cdots + \\left(\\frac{2}{3}\\right)^n$."
    },
    c3_g12_13: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 12–13)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\frac{2}{3}\\right)^{n-1} \\equiv 1 + \\frac{2}{3} + \\left(\\frac{2}{3}\\right)^2 + \\cdots + \\left(\\frac{2}{3}\\right)^{n-1} + \\cdots$ có tổng riêng thứ $n$ là $S_n = 1 + \\frac{2}{3} + \\left(\\frac{2}{3}\\right)^2 + \\cdots + \\left(\\frac{2}{3}\\right)^{n-1}$."
    },
    c3_g14_15: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 14–15)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\frac{3}{5}\\right)^n \\equiv \\frac{3}{5} + \\left(\\frac{3}{5}\\right)^2 + \\cdots + \\left(\\frac{3}{5}\\right)^n + \\cdots$ có tổng riêng thứ $n$ là $S_n = \\frac{3}{5} + \\left(\\frac{3}{5}\\right)^2 + \\cdots + \\left(\\frac{3}{5}\\right)^n$."
    },
    c3_g16_17: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 16–17)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\frac{3}{5}\\right)^{n-1} \\equiv 1 + \\frac{3}{5} + \\left(\\frac{3}{5}\\right)^2 + \\cdots + \\left(\\frac{3}{5}\\right)^{n-1} + \\cdots$ có tổng riêng thứ $n$ là $S_n = 1 + \\frac{3}{5} + \\left(\\frac{3}{5}\\right)^2 + \\cdots + \\left(\\frac{3}{5}\\right)^{n-1}$."
    },
    c3_g18_19: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 18–19)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\left(\\frac{4}{3}\\right)^n \\equiv \\frac{4}{3} + \\left(\\frac{4}{3}\\right)^2 + \\cdots + \\left(\\frac{4}{3}\\right)^n + \\cdots$ có tổng riêng thứ $n$ là $S_n = \\frac{4}{3} + \\left(\\frac{4}{3}\\right)^2 + \\cdots + \\left(\\frac{4}{3}\\right)^n$."
    },
    c3_g20_21: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 20–21)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\frac{1}{(2n - 1)(2n + 1)} \\equiv \\frac{1}{1\\cdot 3} + \\frac{1}{3\\cdot 5} + \\cdots + \\frac{1}{(2n - 1)(2n + 1)} + \\cdots$ có tổng riêng thứ $n$ là $S_n = \\frac{1}{1\\cdot 3} + \\frac{1}{3\\cdot 5} + \\cdots + \\frac{1}{(2n - 1)(2n + 1)}$."
    },
    c3_g22_23: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 22–23)",
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\frac{1}{(3n - 2)(3n + 1)} \\equiv \\frac{1}{1\\cdot 4} + \\frac{1}{4\\cdot 7} + \\cdots + \\frac{1}{(3n - 2)(3n + 1)} + \\cdots$ có tổng riêng thứ $n$ là $S_n = \\frac{1}{1\\cdot 4} + \\frac{1}{4\\cdot 7} + \\cdots + \\frac{1}{(3n - 2)(3n + 1)}$."
    },
    c3_g24_25: {
      title: "Dữ kiện cho 2 câu hỏi sau (Câu 24–25)",
      prompt: "Cho chuỗi số $\\sum_{n=1}^{+\\infty} \\frac{1}{n(n + 1)} \\equiv \\frac{1}{1\\cdot 2} + \\frac{1}{2\\cdot 3} + \\cdots + \\frac{1}{n(n + 1)} + \\cdots$ có tổng riêng thứ $n$ là $S_n = \\frac{1}{1\\cdot 2} + \\frac{1}{2\\cdot 3} + \\cdots + \\frac{1}{n(n + 1)}$."
    },

    // Chương 4 (1-30)
    c4_g1_3: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 1–3)", prompt: "Cho $f(x; y) = -x^3 + y^3 + 6x^2 - 9x - 3y^2 - 9y$." },
    c4_g4_6: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 4–6)", prompt: "Cho $f(x; y) = -x^2 + y^3 - 4x - 3y + 2$." },
    c4_g7_9: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 7–9)", prompt: "Cho $f(x; y) = -x^3 + y^2 + 3x - 4y + 1$." },
    c4_g10_12: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 10–12)", prompt: "Cho $f(x; y) = -x^3 + y^3 + 6x^2 - 9x - 12y + 4$." },
    c4_g13_15: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 13–15)", prompt: "Cho $f(x; y) = -x^3 + y^3 + 6x^2 - 9x - 3y^2 - 9y$." },
    c4_g16_18: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 16–18)", prompt: "Cho $z = x + 3y + 2$ với điều kiện $10 - x^2 - y^2 = 0$ và hàm Lagrange là $L(x; y) = (x + 3y + 2) + \\lambda(10 - x^2 - y^2)$." },
    c4_g19_21: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 19–21)", prompt: "Cho $z = 6x^2 + 2y^2$ với điều kiện $2x^2 - 3y^2 - 2 = 0$ và hàm Lagrange là $L(x; y) = 6x^2 + 2y^2 + \\lambda(2x^2 - 3y^2 - 2)$." },
    c4_g22_24: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 22–24)", prompt: "Cho $z = 3x + y + 2$ với điều kiện $x^2 + y^2 - 10 = 0$ và hàm Lagrange là $L(x; y) = 3x + y + 2 + \\lambda(x^2 + y^2 - 10)$." },
    c4_g25_27: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 25–27)", prompt: "Cho $z = 4x^2 + y^2$ với điều kiện $xy + 2 = 0$, và hàm Lagrange là $L(x; y) = 4x^2 + y^2 + \\lambda(xy + 2)$." },
    c4_g28_30: { title: "Dữ kiện cho 3 câu hỏi sau (Câu 28–30)", prompt: "Cho $z = x^2 + 4y + 2$ với điều kiện $1 - x^2 - y^2 = 0$ và hàm Lagrange là $L(x; y) = x^2 + 4y + 2 + \\lambda(1 - x^2 - y^2)$." }
  },

  questions: [
    // ==================== ĐỀ MINH HỌA HK1 2022-2023 (25 CÂU) ====================
    {
      id: "m1", num: 1, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Chuỗi số", groupId: null,
      prompt: "Cho chuỗi $\\sum_{n=1}^{\\infty} \\left(\\frac{n^2 + q}{n^3}\\right)^n$. Mệnh đề nào sau đây đúng?",
      options: [
        "Chuỗi trên hội tụ khi và chỉ khi $-1 < q < 1$",
        "Nếu $-1 < q < 1$ thì chuỗi trên phân kỳ",
        "Chuỗi trên hội tụ khi và chỉ khi $q \\ne 0$",
        "Chuỗi trên hội tụ với mọi $q \\in \\mathbb{R}$"
      ],
      correctIndex: 3,
      solution: "Áp dụng tiêu chuẩn Cauchy: $\\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty} \\left|\\frac{n^2+q}{n^3}\\right| = 0 < 1$ với mọi $q \\in \\mathbb{R}$. Do đó chuỗi hội tụ tuyệt đối (nên hội tụ) với mọi $q \\in \\mathbb{R}$."
    },
    {
      id: "m2", num: 2, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Chuỗi số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left(\\frac{2n^2 + n + 1}{pn^2 + 3}\\right)^n$ hội tụ khi và chỉ khi",
      options: ["$p \\le -2 \\lor p \\ge 2$", "$p < -2$", "$p > 2$", "$p < -2 \\lor p > 2$"],
      correctIndex: 3,
      solution: "Xét tiêu chuẩn Cauchy: $\\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty} \\left|\\frac{2n^2+n+1}{pn^2+3}\\right| = \\frac{2}{|p|}$. Chuỗi hội tụ khi $\\frac{2}{|p|} < 1 \\iff |p| > 2$. Tại $p = \\pm 2$, $|u_n| \\to \\sqrt{e} \\ne 0$ nên chuỗi phân kỳ. Vậy $p < -2 \\lor p > 2$."
    },
    {
      id: "m3", num: 3, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • 2 chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $$S_1 \\equiv 1 + \\frac{1}{1\\cdot 4} + \\frac{1}{4\\cdot 7} + \\cdots + \\frac{1}{(3n - 2)(3n + 1)} + \\cdots$$ $$S_2 \\equiv \\frac{1}{3} + \\frac{4}{9} + \\frac{9}{19} + \\cdots + \\frac{n^2}{2n^2 + 1} + \\cdots$$ Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ", "$S_1$ hội tụ, $S_2$ phân kỳ", "$S_1$ phân kỳ, $S_2$ hội tụ", "$S_1$ và $S_2$ phân kỳ"],
      correctIndex: 1,
      solution: "Với $S_1$: $\\frac{1}{(3n-2)(3n+1)} \\sim \\frac{1}{9n^2}$ ($\\alpha = 2 > 1$) nên $S_1$ hội tụ. Với $S_2$: $\\lim_{n\\to\\infty} \\frac{n^2}{2n^2+1} = \\frac{1}{2} \\ne 0$ nên $S_2$ phân kỳ."
    },
    {
      id: "m4", num: 4, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • 2 chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $$S_1 \\equiv \\frac{1}{2} + \\frac{2}{5} + \\frac{3}{10} + \\cdots + \\frac{n}{n^2 + 1} + \\cdots$$ $$S_2 \\equiv \\frac{3}{2^2 \\cdot 3^2} + \\frac{5}{3^2 \\cdot 4^2} + \\frac{7}{4^2 \\cdot 5^2} + \\cdots + \\frac{2n + 1}{(n + 1)^2 (n + 2)^2} + \\cdots$$ Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ", "$S_1$ hội tụ, $S_2$ phân kỳ", "$S_1$ phân kỳ, $S_2$ hội tụ", "$S_1$ và $S_2$ phân kỳ"],
      correctIndex: 2,
      solution: "Với $S_1$: $\\frac{n}{n^2+1} \\sim \\frac{1}{n}$ ($\\alpha = 1$) nên $S_1$ phân kỳ. Với $S_2$: $\\frac{2n+1}{(n+1)^2(n+2)^2} \\sim \\frac{2}{n^3}$ ($\\alpha = 3 > 1$) nên $S_2$ hội tụ."
    },
    {
      id: "m5", num: 5, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Chuỗi đan dấu", groupId: null,
      prompt: "Chuỗi đan dấu $\\sum_{n=1}^{+\\infty} (-1)^n \\frac{n^2 + 1}{n^\\alpha + n + 2}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 2$", "$\\alpha < 2$", "$\\alpha > 1$", "$\\alpha \\in \\mathbb{R}$"],
      correctIndex: 0,
      solution: "Nếu $\\alpha \\le 2$, $\\lim_{n\\to\\infty} \\frac{n^2+1}{n^\\alpha+n+2} \\ne 0$ nên chuỗi phân kỳ. Nếu $\\alpha > 2$, dãy $u_n = \\frac{n^2+1}{n^\\alpha+n+2}$ giảm về $0$ (với $n$ đủ lớn), theo tiêu chuẩn Leibniz chuỗi hội tụ."
    },
    {
      id: "m6", num: 6, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Chuỗi đan dấu", groupId: null,
      prompt: "Cho chuỗi đan dấu $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n + 2}$. Mệnh đề nào sau đây đúng?",
      options: [
        "Chuỗi trên hội tụ nhưng không hội tụ tuyệt đối.",
        "Chuỗi trên hội tụ tuyệt đối.",
        "Chuỗi trên phân kỳ.",
        "Chuỗi trên hội tụ tuyệt đối nhưng không hội tụ."
      ],
      correctIndex: 0,
      solution: "Dãy $\\frac{1}{n+2}$ đơn điệu giảm và $\\lim \\frac{1}{n+2} = 0$ nên chuỗi hội tụ theo Leibniz. Tuy nhiên $\\sum \\frac{1}{n+2} \\sim \\sum \\frac{1}{n}$ phân kỳ nên chuỗi không hội tụ tuyệt đối (bán hội tụ)."
    },
    {
      id: "m7", num: 7, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Chuỗi đan dấu", groupId: null,
      prompt: "Cho chuỗi đan dấu $\\sum_{n=1}^{\\infty} (-1)^n \\arctan\\frac{3^n}{2^n + 1}$. Mệnh đề nào sau đây đúng?",
      options: [
        "Chuỗi trên phân kỳ.",
        "Chuỗi trên hội tụ nhưng không hội tụ tuyệt đối.",
        "Chuỗi trên hội tụ tuyệt đối nhưng không hội tụ.",
        "Chuỗi trên hội tụ tuyệt đối."
      ],
      correctIndex: 0,
      solution: "Vì $\\lim_{n\\to\\infty} \\frac{3^n}{2^n+1} = +\\infty$ nên $\\lim_{n\\to\\infty} \\arctan\\frac{3^n}{2^n+1} = \\frac{\\pi}{2} \\ne 0$, suy ra $\\lim_{n\\to\\infty} u_n$ không tồn tại (khác $0$). Chuỗi phân kỳ."
    },
    {
      id: "m8", num: 8, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{\\infty} \\left(\\frac{1}{n^{\\beta - 2}} + \\frac{1}{n^{1 - \\mu}}\\right)$ hội tụ khi và chỉ khi",
      options: [
        "$\\beta < 3$ và $\\mu < 0$",
        "$\\beta > 3$ và $\\mu > 0$",
        "$\\beta > 3$ và $\\mu < 0$",
        "$\\beta < 3$ và $\\mu > 0$"
      ],
      correctIndex: 2,
      solution: "Vì cả hai số hạng đều dương nên chuỗi tổng hội tụ khi và chỉ khi cả hai chuỗi $\\sum \\frac{1}{n^{\\beta-2}}$ và $\\sum \\frac{1}{n^{1-\\mu}}$ cùng hội tụ $\\iff \\beta - 2 > 1$ và $1 - \\mu > 1 \\iff \\beta > 3$ và $\\mu < 0$."
    },
    {
      id: "m9", num: 9, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Tiêu chuẩn so sánh", groupId: null,
      prompt: "Bằng cách so sánh với chuỗi $\\sum_{n=1}^{\\infty} \\frac{1}{n^\\beta}$, kết luận nào sau đây đúng?",
      options: [
        "Chuỗi $\\sum_{n=1}^{\\infty} \\frac{5n + 1}{n^2 + 1}$ hội tụ.",
        "Chuỗi $\\sum_{n=1}^{\\infty} \\frac{n + 1}{n(\\sqrt{n} + 1)}$ hội tụ.",
        "Chuỗi $\\sum_{n=1}^{\\infty} \\frac{n^2 + 3n + 1}{n^4 + 1}$ phân kỳ.",
        "Chuỗi $\\sum_{n=1}^{\\infty} \\frac{10n^2 + 2n + 1}{n^2(\\sqrt{n} + 1)}$ phân kỳ."
      ],
      correctIndex: 3,
      solution: "Ở D: $\\frac{10n^2+2n+1}{n^2(\\sqrt{n}+1)} \\sim \\frac{10}{n^{1/2}}$ có $\\beta = \\frac{1}{2} \\le 1$ nên phân kỳ (đúng). Các câu A ($\\sim \\frac{5}{n}$ phân kỳ), B ($\\sim \\frac{1}{\\sqrt{n}}$ phân kỳ), C ($\\sim \\frac{1}{n^2}$ hội tụ) đều kết luận sai."
    },
    {
      id: "m10", num: 10, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Lý thuyết chuỗi", groupId: null,
      prompt: "Cho hai chuỗi số dương $\\sum_{n=1}^{\\infty} u_n$ (1) và $\\sum_{n=1}^{\\infty} v_n$ (2) thỏa $u_n \\le v_n$ với mọi $n$. Mệnh đề nào sau đây đúng?",
      options: [
        "Nếu chuỗi (1) hội tụ thì chuỗi (2) cũng hội tụ.",
        "Nếu chuỗi (1) phân kỳ thì chuỗi (2) cũng phân kỳ.",
        "Chuỗi (1) hội tụ khi và chỉ khi chuỗi (2) hội tụ.",
        "Chuỗi (1) phân kỳ khi và chỉ khi chuỗi (2) phân kỳ."
      ],
      correctIndex: 1,
      solution: "Theo tiêu chuẩn so sánh trực tiếp cho chuỗi số dương với $0 < u_n \\le v_n$: chuỗi nhỏ phân kỳ kéo theo chuỗi lớn phân kỳ; chuỗi lớn hội tụ kéo theo chuỗi nhỏ hội tụ."
    },
    {
      id: "m11", num: 11, category: "mock2223", subtopic: "mock_series", tag: "Đề HK1 22-23 • Lý thuyết chuỗi", groupId: null,
      prompt: "Cho chuỗi số dương $\\sum_{n=1}^{\\infty} u_n$. Giả sử $\\lim_{n\\to\\infty} \\sqrt[n]{u_n} = C$. Trong điều kiện nào sau đây chuỗi trên hội tụ?",
      options: ["$0 < C < 2$", "$C \\le 1$", "$C < 1$", "$C > 1$"],
      correctIndex: 2,
      solution: "Theo tiêu chuẩn Cauchy, chuỗi số dương hội tụ nếu $C = \\lim_{n\\to\\infty} \\sqrt[n]{u_n} < 1$ (đề gốc in nhầm $\\sqrt[n]{n_n}$, đã chỉnh thành $\\sqrt[n]{u_n}$)."
    },
    {
      id: "m12", num: 12, category: "mock2223", subtopic: "mock_extrema", tag: "Đề HK1 22-23 • Cực trị có ĐK", groupId: "m_g12_14",
      prompt: "Vi phân cấp hai của hàm $L(x; y)$ là",
      options: [
        "$d^2L(x; y) = -2\\lambda\\,dx^2 - 2\\lambda\\,dy^2$",
        "$d^2L(x; y) = -\\lambda\\,dx^2 - \\lambda\\,dy^2$",
        "$d^2L(x; y) = 2\\lambda\\,dx^2 + 2\\lambda\\,dy^2$",
        "$d^2L(x; y) = \\lambda\\,dx^2 + \\lambda\\,dy^2$"
      ],
      correctIndex: 0,
      solution: "Ta có $L'_x = 1 - 2\\lambda x,\\; L'_y = 3 - 2\\lambda y \\Rightarrow L''_{xx} = -2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = -2\\lambda$. Vậy $d^2L(x;y) = -2\\lambda\\,dx^2 - 2\\lambda\\,dy^2$."
    },
    {
      id: "m13", num: 13, category: "mock2223", subtopic: "mock_extrema", tag: "Đề HK1 22-23 • Cực trị có ĐK", groupId: "m_g12_14",
      prompt: "$L(x; y)$ có các điểm dừng là:",
      options: [
        "$M_1(1; -3),\\; M_2(-1; 3)$",
        "$M_1(1; 3),\\; M_2(-1; 3)$",
        "$M_1(1; -3),\\; M_2(3; -1)$",
        "$M_1(1; 3),\\; M_2(-1; -3)$"
      ],
      correctIndex: 3,
      solution: "Giải $1 - 2\\lambda x = 0$ và $3 - 2\\lambda y = 0$ suy ra $x = \\frac{1}{2\\lambda}, y = \\frac{3}{2\\lambda}$. Thay vào $x^2 + y^2 = 10$ được $\\frac{10}{4\\lambda^2} = 10 \\Rightarrow \\lambda = \\pm\\frac{1}{2}$. Với $\\lambda = \\frac{1}{2} \\Rightarrow (1; 3)$, với $\\lambda = -\\frac{1}{2} \\Rightarrow (-1; -3)$."
    },
    {
      id: "m14", num: 14, category: "mock2223", subtopic: "mock_extrema", tag: "Đề HK1 22-23 • Cực trị có ĐK", groupId: "m_g12_14",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "Hàm số đã cho đạt cực đại tại $(1; -3)$ và đạt cực tiểu tại $(1; 3)$",
        "Hàm số đã cho đạt cực đại tại $(1; 3)$ và đạt cực tiểu tại $(1; -3)$",
        "Hàm số đã cho đạt cực đại tại $(1; 3)$ và đạt cực tiểu tại $(-1; -3)$",
        "Hàm số đã cho đạt cực đại tại $(-1; -3)$ và đạt cực tiểu tại $(1; 3)$"
      ],
      correctIndex: 2,
      solution: "Tại $(1;3)$ ứng với $\\lambda = \\frac{1}{2} > 0 \\Rightarrow d^2L = -(dx^2 + dy^2) < 0$ (cực đại). Tại $(-1;-3)$ ứng với $\\lambda = -\\frac{1}{2} < 0 \\Rightarrow d^2L = dx^2 + dy^2 > 0$ (cực tiểu)."
    },
    {
      id: "m15", num: 15, category: "mock2223", subtopic: "mock_extrema", tag: "Đề HK1 22-23 • Cực trị tự do", groupId: "m_g15_17",
      prompt: "Khẳng định đúng là",
      options: [
        "$df(x; y) = -(3x^2 - 3y)\\,dx + (3y^2 - 3x)\\,dy$",
        "$df(x; y) = (3x^2 - 3y)\\,dx - (3y^2 - 3x)\\,dy$",
        "$df(x; y) = (3x^2 - 3y)\\,dx + (3y^2 - 3x)\\,dy$",
        "$df(x; y) = -(3x^2 - 3y)\\,dx - (3y^2 - 3x)\\,dy$"
      ],
      correctIndex: 2,
      solution: "Ta có $f'_x = 3x^2 - 3y$ và $f'_y = 3y^2 - 3x$, nên $df(x;y) = (3x^2 - 3y)\\,dx + (3y^2 - 3x)\\,dy$."
    },
    {
      id: "m16", num: 16, category: "mock2223", subtopic: "mock_extrema", tag: "Đề HK1 22-23 • Cực trị tự do", groupId: "m_g15_17",
      prompt: "Hàm số đã cho có các điểm dừng là",
      options: [
        "$M_1(0; 1),\\; M_2(0; -1)$",
        "$M_1(0; 0),\\; M_2(1; 1)$",
        "$M_1(0; 0),\\; M_2(-1; -1)$",
        "$M_1(1; 0),\\; M_2(-1; 0)$"
      ],
      correctIndex: 1,
      solution: "Giải hệ $3x^2 - 3y = 0,\\; 3y^2 - 3x = 0 \\Rightarrow y = x^2$ và $x^4 = x \\Rightarrow x \\in \\{0, 1\\}$. Suy ra hai điểm dừng $M_1(0;0)$ và $M_2(1;1)$."
    },
    {
      id: "m17", num: 17, category: "mock2223", subtopic: "mock_extrema", tag: "Đề HK1 22-23 • Cực trị tự do", groupId: "m_g15_17",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "Hàm số đã cho đạt cực đại tại $(1; 1)$",
        "Hàm số đã cho đạt cực đại tại $(0; -1)$",
        "Hàm số đã cho đạt cực tiểu tại $(0; 0)$",
        "Hàm số đã cho đạt cực tiểu tại $(1; 1)$"
      ],
      correctIndex: 3,
      solution: "Có $A = 6x,\\; B = -3,\\; C = 6y$. Tại $(0;0)$: $\\Delta = AC - B^2 = -9 < 0$ (không có cực trị). Tại $(1;1)$: $A = 6 > 0,\\; \\Delta = 36 - 9 = 27 > 0$ nên hàm đạt cực tiểu tại $(1;1)$."
    },
    {
      id: "m18", num: 18, category: "mock2223", subtopic: "mock_partial", tag: "Đề HK1 22-23 • Tổng riêng phần", groupId: "m_g18_19",
      prompt: "Chọn khẳng định đúng.",
      options: [
        "$S_n = \\frac{3}{2}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{3}{5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{2}{5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{1}{5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$"
      ],
      correctIndex: 0,
      solution: "Cấp số nhân có $u_1 = \\frac{3}{5},\\; q = \\frac{3}{5}$: $S_n = \\frac{3}{5}\\cdot\\frac{1 - (3/5)^n}{1 - 3/5} = \\frac{3}{2}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$."
    },
    {
      id: "m19", num: 19, category: "mock2223", subtopic: "mock_partial", tag: "Đề HK1 22-23 • Tổng riêng phần", groupId: "m_g18_19",
      prompt: "Tổng $S$ của chuỗi đã cho bằng",
      options: ["$S = \\frac{3}{2}$", "$S = \\frac{3}{5}$", "$S = \\frac{1}{5}$", "$S = \\frac{2}{5}$"],
      correctIndex: 0,
      solution: "$S = \\lim_{n\\to\\infty} S_n = \\frac{3}{2}(1 - 0) = \\frac{3}{2}$."
    },
    {
      id: "m20", num: 20, category: "mock2223", subtopic: "mock_partial", tag: "Đề HK1 22-23 • Tổng riêng phần", groupId: "m_g20_21",
      prompt: "Chọn khẳng định đúng.",
      options: [
        "$S_n = 4\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$",
        "$S_n = \\frac{1}{4}\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$",
        "$S_n = \\frac{1}{3}\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$",
        "$S_n = 4\\left[1 - \\left(\\frac{4}{3}\\right)^n\\right]$"
      ],
      correctIndex: 0,
      solution: "Cấp số nhân có $u_1 = \\frac{4}{3},\\; q = \\frac{4}{3}$: $S_n = \\frac{4}{3}\\cdot\\frac{(4/3)^n - 1}{4/3 - 1} = 4\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$."
    },
    {
      id: "m21", num: 21, category: "mock2223", subtopic: "mock_partial", tag: "Đề HK1 22-23 • Tổng riêng phần", groupId: "m_g20_21",
      prompt: "Tổng $S$ của chuỗi đã cho bằng",
      options: ["$+\\infty$", "$4$", "$3$", "$\\frac{1}{4}$"],
      correctIndex: 0,
      solution: "Vì $\\frac{4}{3} > 1$ nên $\\lim_{n\\to\\infty} S_n = +\\infty$."
    },
    {
      id: "m22", num: 22, category: "mock2223", subtopic: "mock_tpsr", tag: "Đề HK1 22-23 • Tích phân suy rộng", groupId: "m_g22_23",
      prompt: "Tích phân $J$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$I = \\int_0^1 \\frac{x}{x^\\alpha}\\,dx$",
        "$I = \\int_0^1 \\frac{x^2}{x^\\alpha}\\,dx$",
        "$I = \\int_0^1 \\frac{x^3}{x^\\alpha}\\,dx$",
        "$I = \\int_0^1 \\frac{1}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Điểm bất thường là $x = 0$. Khi $x \\to 0^+$, $\\ln(\\tan x + 1) \\sim \\tan x \\sim x$, nên biểu thức dưới dấu tích phân tương đương $\\frac{x^3}{x^\\alpha}$."
    },
    {
      id: "m23", num: 23, category: "mock2223", subtopic: "mock_tpsr", tag: "Đề HK1 22-23 • Tích phân suy rộng", groupId: "m_g22_23",
      prompt: "Tìm $\\alpha$ để tích phân $J$ hội tụ.",
      options: ["$\\alpha < 2$", "$\\alpha < 3$", "$\\alpha < 4$", "$\\alpha$ tùy ý"],
      correctIndex: 2,
      solution: "Xét $I = \\int_0^1 \\frac{dx}{x^{\\alpha - 3}}$: tích phân suy rộng loại 2 tại $x = 0$ hội tụ khi và chỉ khi $\\alpha - 3 < 1 \\iff \\alpha < 4$."
    },
    {
      id: "m24", num: 24, category: "mock2223", subtopic: "mock_tpsr", tag: "Đề HK1 22-23 • Tích phân suy rộng", groupId: "m_g24_25",
      prompt: "Tích phân $J$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$I = \\int_3^{+\\infty} \\frac{x^3}{x^\\alpha}\\,dx$",
        "$I = \\int_3^{+\\infty} \\frac{-3x}{x^\\alpha}\\,dx$",
        "$I = \\int_3^{+\\infty} \\frac{5}{x^\\alpha}\\,dx$",
        "$I = \\int_3^{+\\infty} \\frac{x}{x^3}\\,dx$"
      ],
      correctIndex: 0,
      solution: "Khi $x \\to +\\infty$, tử số $x^3 - 3x + 5 \\sim x^3$; do $\\alpha > 3$ nên mẫu số $x^\\alpha + 4x^3 + 1 \\sim x^\\alpha$. Vậy $J$ cùng tính hội tụ với $I = \\int_3^{+\\infty} \\frac{x^3}{x^\\alpha}\\,dx$."
    },
    {
      id: "m25", num: 25, category: "mock2223", subtopic: "mock_tpsr", tag: "Đề HK1 22-23 • Tích phân suy rộng", groupId: "m_g24_25",
      prompt: "Tìm $\\alpha$ để tích phân $J$ hội tụ.",
      options: ["Không tồn tại $\\alpha$", "$\\alpha > \\frac{7}{2}$", "$\\alpha > 4$", "$\\alpha < 4$"],
      correctIndex: 2,
      solution: "Xét $I = \\int_3^{+\\infty} \\frac{dx}{x^{\\alpha - 3}}$: tích phân suy rộng loại 1 hội tụ khi và chỉ khi $\\alpha - 3 > 1 \\iff \\alpha > 4$."
    },

    // ==================== CHƯƠNG 1: GIỚI HẠN & VCB (80 CÂU) ====================
    {
      id: "c1_1", num: 1, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = 1 - \\cos x + \\ln^2(1 + \\tan^2 2x) + 2\\arcsin^3 x$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim \\frac{x^2}{2}$", "$f(x) \\sim \\frac{x^3}{2}$", "$f(x) \\sim \\frac{x}{2}$", "$f(x) \\sim -\\frac{x^2}{2}$"],
      correctIndex: 0,
      solution: "Khi $x \\to 0$: $1 - \\cos x \\sim \\frac{x^2}{2}$ (bậc 2), $\\ln^2(1 + \\tan^2 2x) \\sim 16x^4$ (bậc 4), $2\\arcsin^3 x \\sim 2x^3$ (bậc 3). Ngắt bỏ VCB bậc cao hơn, ta có $f(x) \\sim \\frac{x^2}{2}$."
    },
    {
      id: "c1_2", num: 2, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = (\\cos 2x - e^x)(x^2 + 1 - \\cos x) + x(\\cos 3x - \\cos x)\\ln(1 + e^x - \\cos x)$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim -\\frac{3x^3}{2}$", "$f(x) \\sim -4x^4$", "$f(x) \\sim \\frac{3x^3}{2}$", "$f(x) \\sim \\frac{x^3}{3}$"],
      correctIndex: 0,
      solution: "Khi $x \\to 0$: $\\cos 2x - e^x \\sim -x$ và $x^2 + 1 - \\cos x \\sim \\frac{3x^2}{2}$, nên tích thứ nhất $\\sim -\\frac{3x^3}{2}$ (bậc 3). Tích thứ hai $\\sim x(-4x^2)(x) = -4x^4$ (bậc 4). Vậy $f(x) \\sim -\\frac{3x^3}{2}$."
    },
    {
      id: "c1_3", num: 3, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = (x^2 + \\tan 2x)(1 - \\cos 2x) + (e^{2x} - 1)\\ln(\\cos 4x) + \\sqrt[5]{e^x} - 1$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim \\frac{x}{5}$", "$f(x) \\sim -16x^3$", "$f(x) \\sim -\\frac{x}{5}$", "$f(x) \\sim 4x^3$"],
      correctIndex: 0,
      solution: "Số hạng thứ 1 $\\sim 4x^3$, số hạng thứ 2 $\\sim -16x^3$, số hạng thứ 3 $\\sqrt[5]{e^x} - 1 = e^{x/5} - 1 \\sim \\frac{x}{5}$ (bậc 1, thấp nhất). Vậy $f(x) \\sim \\frac{x}{5}$."
    },
    {
      id: "c1_4", num: 4, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = (e^x - 1)^2 \\ln(\\cos x) + \\sqrt{1 + 2\\sin^2 x} - 1$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim x^2$", "$f(x) \\sim \\frac{x^4}{2}$", "$f(x) \\sim -x^2$", "$f(x) \\sim -\\frac{x^4}{2}$"],
      correctIndex: 0,
      solution: "Ta có $(e^x - 1)^2 \\ln(\\cos x) \\sim x^2 \\left(-\\frac{x^2}{2}\\right) = -\\frac{x^4}{2}$ (bậc 4), còn $\\sqrt{1 + 2\\sin^2 x} - 1 \\sim \\sin^2 x \\sim x^2$ (bậc 2). Vậy $f(x) \\sim x^2$."
    },
    {
      id: "c1_5", num: 5, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = 1 - \\cos x + \\ln^2(1 + \\sin^2 2x) + 2\\arcsin^3 x$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim \\frac{x^2}{2}$", "$f(x) \\sim 16x^4$", "$f(x) \\sim 2x^3$", "$f(x) \\sim -\\frac{x^2}{2}$"],
      correctIndex: 0,
      solution: "$1 - \\cos x \\sim \\frac{x^2}{2}$ (bậc 2), $\\ln^2(1 + \\sin^2 2x) \\sim 16x^4$ (bậc 4), $2\\arcsin^3 x \\sim 2x^3$ (bậc 3). Ngắt bỏ VCB bậc cao được $f(x) \\sim \\frac{x^2}{2}$."
    },
    {
      id: "c1_6", num: 6, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\ln(1 + 3x) + (\\sqrt{1 + 2\\sin x} - 1)x + \\tan^3 x + x^4$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim x^2$", "$f(x) \\sim 3x$", "$f(x) \\sim x^3$", "$f(x) \\sim x^4$"],
      correctIndex: 1,
      solution: "$\\ln(1 + 3x) \\sim 3x$ (bậc 1), trong khi các số hạng còn lại lần lượt có bậc 2, 3, 4. Vậy $f(x) \\sim 3x$."
    },
    {
      id: "c1_7", num: 7, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\ln(1 + \\tan 3x) + (\\sqrt{1 + 2\\sin x} - 1)\\arcsin 2x + x^2$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim 3x^2$", "$f(x) \\sim \\frac{5x^2}{2}$", "$f(x) \\sim \\frac{3x^2}{2}$", "$f(x) \\sim 3x$"],
      correctIndex: 3,
      solution: "$\\ln(1 + \\tan 3x) \\sim \\tan 3x \\sim 3x$ (bậc 1), còn $(\\sqrt{1 + 2\\sin x} - 1)\\arcsin 2x \\sim 2x^2$ và $x^2$ (bậc 2). Vậy $f(x) \\sim 3x$."
    },
    {
      id: "c1_8", num: 8, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\ln(1 + \\tan^2 3x) + \\sqrt{1 + 6\\sin x} - e^x + x^3$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim 9x^2$", "$f(x) \\sim 3x^2$", "$f(x) \\sim 2x$", "$f(x) \\sim \\frac{x^2}{2}$"],
      correctIndex: 2,
      solution: "Ta có $\\sqrt{1 + 6\\sin x} - 1 \\sim 3x$ và $-(e^x - 1) \\sim -x$, nên $\\sqrt{1 + 6\\sin x} - e^x \\sim 3x - x = 2x$ (bậc 1), trội hơn $9x^2$ và $x^3$. Vậy $f(x) \\sim 2x$."
    },
    {
      id: "c1_9", num: 9, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\ln(\\cos 2x) - \\arctan(x^2)$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim 3x^2$", "$f(x) \\sim -3x^2$", "$f(x) \\sim -x^2$", "$f(x) \\sim x^2$"],
      correctIndex: 1,
      solution: "$\\ln(\\cos 2x) = \\ln(1 + \\cos 2x - 1) \\sim \\cos 2x - 1 \\sim -\\frac{(2x)^2}{2} = -2x^2$, và $-\\arctan(x^2) \\sim -x^2$. Tổng hai VCB cùng bậc không triệt tiêu: $f(x) \\sim -2x^2 - x^2 = -3x^2$."
    },
    {
      id: "c1_10", num: 10, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\sqrt{\\cos x} - \\sqrt{\\cos 2x} + x\\arcsin x$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim \\frac{7x^2}{4}$", "$f(x) \\sim \\frac{3x^2}{2}$", "$f(x) \\sim x^2$", "$f(x) \\sim -\\frac{7x^2}{4}$"],
      correctIndex: 0,
      solution: "$\\sqrt{\\cos x} - 1 \\sim -\\frac{x^2}{4}$, $1 - \\sqrt{\\cos 2x} \\sim x^2$, và $x\\arcsin x \\sim x^2$. Cộng lại: $f(x) \\sim \\left(-\\frac{1}{4} + 1 + 1\\right)x^2 = \\frac{7x^2}{4}$."
    },
    {
      id: "c1_11", num: 11, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = (x^2 + \\tan 2x)(1 - \\cos 2x) + (e^{2x} - 1)^2$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim -4x^2$", "$f(x) \\sim 4x^3$", "$f(x) \\sim 2x$", "$f(x) \\sim 4x^2$"],
      correctIndex: 3,
      solution: "Số hạng thứ nhất $\\sim (2x)(2x^2) = 4x^3$ (bậc 3), số hạng thứ hai $(e^{2x}-1)^2 \\sim (2x)^2 = 4x^2$ (bậc 2). Vậy $f(x) \\sim 4x^2$."
    },
    {
      id: "c1_12", num: 12, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\ln(1 - x^2 + 2x) + \\sin x - \\arctan^2 x$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim -2x^2$", "$f(x) \\sim x^2$", "$f(x) \\sim 3x$", "$f(x) \\sim -4x^2$"],
      correctIndex: 2,
      solution: "$\\ln(1 + 2x - x^2) \\sim 2x$ (bậc 1), $\\sin x \\sim x$ (bậc 1), $-\\arctan^2 x \\sim -x^2$ (bậc 2). Tổng bậc thấp nhất là $2x + x = 3x$. Vậy $f(x) \\sim 3x$ (lưu ý: Phụ lục A của sách gốc in nhầm đáp án)."
    },
    {
      id: "c1_13", num: 13, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = e^{x^2 + 2x} - \\cos x + x^2$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim 2x$", "$f(x) \\sim x^2$", "$f(x) \\sim x$", "$f(x) \\sim \\frac{3}{2}x^2$"],
      correctIndex: 0,
      solution: "Viết $f(x) = (e^{x^2+2x} - 1) + (1 - \\cos x) + x^2$. Vì $e^{x^2+2x}-1 \\sim 2x$ (bậc 1), trội hơn $\\frac{x^2}{2}$ và $x^2$, nên $f(x) \\sim 2x$."
    },
    {
      id: "c1_14", num: 14, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\sqrt[3]{x + 1} - \\sqrt[3]{1 - x}$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim \\frac{2x}{3}$", "$f(x) \\sim -\\frac{2x}{3}$", "$f(x) \\sim 2x$", "$f(x) \\sim -2x$"],
      correctIndex: 0,
      solution: "Áp dụng $(1 + u)^\\alpha - 1 \\sim \\alpha u$: $(\\sqrt[3]{1+x} - 1) - (\\sqrt[3]{1-x} - 1) \\sim \\frac{x}{3} - \\left(-\\frac{x}{3}\\right) = \\frac{2x}{3}$."
    },
    {
      id: "c1_15", num: 15, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\sqrt{x + 1} - \\sqrt[3]{1 - x}$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim -\\frac{x}{6}$", "$f(x) \\sim \\frac{5x}{6}$", "$f(x) \\sim -\\frac{5x}{6}$", "$f(x) \\sim \\frac{x}{6}$"],
      correctIndex: 1,
      solution: "$(\\sqrt{1+x} - 1) - (\\sqrt[3]{1-x} - 1) \\sim \\frac{x}{2} - \\left(-\\frac{x}{3}\\right) = \\frac{5x}{6}$."
    },
    {
      id: "c1_16", num: 16, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho hàm số $f(x) = \\sqrt[3]{x + 1} - \\sqrt{1 - x}$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim -\\frac{x}{6}$", "$f(x) \\sim \\frac{5x}{6}$", "$f(x) \\sim -\\frac{5x}{6}$", "$f(x) \\sim \\frac{x}{6}$"],
      correctIndex: 1,
      solution: "$(\\sqrt[3]{1+x} - 1) - (\\sqrt{1-x} - 1) \\sim \\frac{x}{3} - \\left(-\\frac{x}{2}\\right) = \\frac{5x}{6}$."
    },
    {
      id: "c1_17", num: 17, category: "ch1", subtopic: "ch1_equiv", tag: "Chương 1 • Tìm hàm tương đương", groupId: null,
      prompt: "Cho $f(x) = (\\cos 2x - 1)(x + \\arcsin^2 x)$. Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim 2x^3$", "$f(x) \\sim -2x^2$", "$f(x) \\sim -2x^3$", "$f(x) \\sim 2x^2$"],
      correctIndex: 2,
      solution: "Khi $x \\to 0$: $\\cos 2x - 1 \\sim -2x^2$ và $x + \\arcsin^2 x \\sim x$. Suy ra $f(x) \\sim (-2x^2)\\cdot x = -2x^3$."
    },

    // Ngắt bỏ VCB (18-41)
    {
      id: "c1_18", num: 18, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g18_19",
      prompt: "Khi $x \\to 0^+$, thì",
      options: [
        "$f(x) \\sim \\frac{1 - \\cos x}{\\tan^2 x}$",
        "$f(x) \\sim \\frac{-x^3}{\\sin^4 x}$",
        "$f(x) \\sim \\frac{1 - \\cos x}{\\sin^4 x}$",
        "$f(x) \\sim \\frac{-x^3}{\\tan^2 x}$"
      ],
      correctIndex: 0,
      solution: "Trên tử: $1 - \\cos x \\sim \\frac{x^2}{2}$ (bậc 2) trội hơn $-x^3$ (bậc 3). Dưới mẫu: $\\tan^2 x \\sim x^2$ (bậc 2) trội hơn $\\sin^4 x \\sim x^4$ (bậc 4). Vậy $f(x) \\sim \\frac{1 - \\cos x}{\\tan^2 x}$."
    },
    {
      id: "c1_19", num: 19, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g18_19",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$\\frac{1}{2}$", "$0$", "$-\\infty$", "$+\\infty$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{1 - \\cos x}{\\tan^2 x} = \\lim_{x\\to 0} \\frac{x^2/2}{x^2} = \\frac{1}{2}$."
    },
    {
      id: "c1_20", num: 20, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g20_21",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{e^x - 1}{2x}$",
        "$f(x) \\sim \\frac{e^x - 1}{x^2}$",
        "$f(x) \\sim \\frac{1 - \\sqrt{\\cos x}}{x^2}$",
        "$f(x) \\sim \\frac{1 - \\sqrt{\\cos x}}{2x}$"
      ],
      correctIndex: 0,
      solution: "Trên tử $e^x - \\sqrt{\\cos x} = (e^x - 1) + (1 - \\sqrt{\\cos x})$ với $e^x - 1 \\sim x$ (bậc 1) và $1 - \\sqrt{\\cos x} \\sim \\frac{x^2}{4}$ (bậc 2). Dưới mẫu $2x$ (bậc 1) trội hơn $x^2$. Vậy $f(x) \\sim \\frac{e^x - 1}{2x}$."
    },
    {
      id: "c1_21", num: 21, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g20_21",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$\\frac{1}{2}$", "$-\\infty$", "$\\frac{1}{4}$", "$0$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{e^x - 1}{2x} = \\lim_{x\\to 0} \\frac{x}{2x} = \\frac{1}{2}$."
    },
    {
      id: "c1_22", num: 22, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g22_23",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{\\ln(1 + x + x^2)}{e^x - 1}$",
        "$f(x) \\sim \\frac{\\sqrt{1 + 2\\sin^2 x} - 1}{e^x - 1}$",
        "$f(x) \\sim \\frac{\\ln(1 + x + x^2)}{2x^2}$",
        "$f(x) \\sim \\frac{\\sqrt{1 + 2\\sin^2 x} - 1}{2x^2}$"
      ],
      correctIndex: 0,
      solution: "Trên tử: $\\ln(1+x+x^2) \\sim x$ (bậc 1) trội hơn $\\sqrt{1+2\\sin^2 x}-1 \\sim x^2$ (bậc 2). Dưới mẫu: $e^x - 1 \\sim x$ trội hơn $2x^2$. Vậy $f(x) \\sim \\frac{\\ln(1+x+x^2)}{e^x - 1}$."
    },
    {
      id: "c1_23", num: 23, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g22_23",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$1$", "$0$", "$+\\infty$", "$\\frac{1}{2}$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{\\ln(1+x+x^2)}{e^x - 1} = \\lim_{x\\to 0} \\frac{x}{x} = 1$."
    },
    {
      id: "c1_24", num: 24, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g24_25",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{\\ln(\\cos x)}{x^2}$",
        "$f(x) \\sim \\frac{\\ln(\\cos x)}{\\sin 2x}$",
        "$f(x) \\sim \\frac{\\sqrt{1 + 2\\sin x} - 1}{\\sin 2x}$",
        "$f(x) \\sim \\frac{\\sqrt{1 + 2\\sin x} - 1}{x^2}$"
      ],
      correctIndex: 2,
      solution: "Trên tử: $\\ln(\\cos x) \\sim -\\frac{x^2}{2}$ (bậc 2), còn $\\sqrt{1+2\\sin x}-1 \\sim \\sin x \\sim x$ (bậc 1). Dưới mẫu: $\\sin 2x \\sim 2x$ trội hơn $x^2$. Vậy $f(x) \\sim \\frac{\\sqrt{1+2\\sin x}-1}{\\sin 2x}$."
    },
    {
      id: "c1_25", num: 25, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g24_25",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$\\frac{1}{2}$", "$0$", "$+\\infty$", "$-\\frac{1}{2}$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{\\sqrt{1+2\\sin x}-1}{\\sin 2x} = \\lim_{x\\to 0} \\frac{x}{2x} = \\frac{1}{2}$."
    },
    {
      id: "c1_26", num: 26, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g26_27",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{4x^2}{2x^2 + \\sin^2 x}$",
        "$f(x) \\sim \\frac{x^2}{2x^2 + \\sin^2 x}$",
        "$f(x) \\sim \\frac{3x^2}{2x^2 + \\sin^2 x}$",
        "$f(x) \\sim \\frac{10x^2}{2x^2 + \\sin^2 x}$"
      ],
      correctIndex: 3,
      solution: "Trên tử: $\\sin^2 3x \\sim 9x^2$ và $e^{x^2}-1 \\sim x^2$ cùng bậc 2, không triệt tiêu nên cộng lại $\\sim 10x^2$. Dưới mẫu $\\ln(1+2x^2) + \\sin^2 x \\sim 2x^2 + \\sin^2 x$. Vậy $f(x) \\sim \\frac{10x^2}{2x^2 + \\sin^2 x}$."
    },
    {
      id: "c1_27", num: 27, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g26_27",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$\\frac{10}{3}$", "$\\frac{4}{3}$", "$\\frac{3}{2}$", "$\\frac{1}{3}$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} \\frac{10x^2}{2x^2 + \\sin^2 x} = \\lim_{x\\to 0} \\frac{10x^2}{3x^2} = \\frac{10}{3}$."
    },
    {
      id: "c1_28", num: 28, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g28_29",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{2x^2}{2x^2 + \\sin^2 x}$",
        "$f(x) \\sim \\frac{8x^2}{2x^2 + \\sin^2 x}$",
        "$f(x) \\sim \\frac{9x^2}{2x^2 + \\sin^2 x}$",
        "$f(x) \\sim \\frac{10x^2}{2x^2 + \\sin^2 x}$"
      ],
      correctIndex: 1,
      solution: "Trên tử: $\\sin^2 3x - (e^{x^2}-1) \\sim 9x^2 - x^2 = 8x^2$. Dưới mẫu $\\sim 2x^2 + \\sin^2 x$. Vậy $f(x) \\sim \\frac{8x^2}{2x^2 + \\sin^2 x}$."
    },
    {
      id: "c1_29", num: 29, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g28_29",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$\\frac{8}{3}$", "$\\frac{2}{3}$", "$5$", "$3$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} \\frac{8x^2}{2x^2 + \\sin^2 x} = \\lim_{x\\to 0} \\frac{8x^2}{3x^2} = \\frac{8}{3}$."
    },
    {
      id: "c1_30", num: 30, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g30_31",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{1 - \\sqrt{1 + 2\\sin x}}{\\sin 2x}$",
        "$f(x) \\sim \\frac{\\ln(\\cos x)}{\\sin 2x}$",
        "$f(x) \\sim \\frac{1 - \\sqrt{1 + 2\\sin x}}{3x^2}$",
        "$f(x) \\sim \\frac{\\ln(\\cos x)}{3x^2}$"
      ],
      correctIndex: 0,
      solution: "Trên tử: $1 - \\sqrt{1 + 2\\sin x} \\sim -x$ (bậc 1) trội hơn $\\ln(\\cos x) \\sim -\\frac{x^2}{2}$ (bậc 2). Dưới mẫu: $\\sin 2x \\sim 2x$ trội hơn $3x^2$. Vậy $f(x) \\sim \\frac{1 - \\sqrt{1+2\\sin x}}{\\sin 2x}$."
    },
    {
      id: "c1_31", num: 31, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g30_31",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$-\\frac{1}{6}$", "$0$", "$-\\frac{1}{2}$", "$-\\infty$"],
      correctIndex: 2,
      solution: "$\\lim_{x\\to 0} \\frac{1 - \\sqrt{1+2\\sin x}}{\\sin 2x} = \\lim_{x\\to 0} \\frac{-x}{2x} = -\\frac{1}{2}$."
    },
    {
      id: "c1_32", num: 32, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g32_33",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{\\ln(1 + x + x^2)}{\\tan x}$",
        "$f(x) \\sim \\frac{1 - \\sqrt{1 + 2\\sin^2 x}}{\\tan x}$",
        "$f(x) \\sim \\frac{\\ln(1 + x + x^2)}{2x^2}$",
        "$f(x) \\sim \\frac{1 - \\sqrt{1 + 2\\sin^2 x}}{2x^2}$"
      ],
      correctIndex: 0,
      solution: "Trên tử: $\\ln(1+x+x^2) \\sim x$ (bậc 1) trội hơn $1 - \\sqrt{1+2\\sin^2 x} \\sim -x^2$ (bậc 2). Dưới mẫu: $\\tan x \\sim x$ trội hơn $2x^2$. Vậy $f(x) \\sim \\frac{\\ln(1+x+x^2)}{\\tan x}$."
    },
    {
      id: "c1_33", num: 33, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g32_33",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$1$", "$-\\frac{1}{2}$", "$\\frac{1}{2}$", "$0$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} \\frac{\\ln(1+x+x^2)}{\\tan x} = \\lim_{x\\to 0} \\frac{x}{x} = 1$."
    },
    {
      id: "c1_34", num: 34, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g34_35",
      prompt: "Khi $x \\to 0$, thì",
      options: ["$f(x) \\sim \\frac{-x}{8x}$", "$f(x) \\sim \\frac{-x^3}{2x^3}$", "$f(x) \\sim \\frac{-x^3}{8x}$", "$f(x) \\sim \\frac{-x}{6x^2}$"],
      correctIndex: 0,
      solution: "Trên tử: $\\ln(1 - x - x^3) \\sim -x - x^3 \\sim -x$. Dưới mẫu: $x^2 + 3x + 4 \\to 4$ và $\\sin 4x - \\sin 2x \\sim 4x - 2x = 2x$, tích $\\sim 4\\cdot 2x = 8x$. Vậy $f(x) \\sim \\frac{-x}{8x}$."
    },
    {
      id: "c1_35", num: 35, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g34_35",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$-\\frac{1}{8}$", "$-\\frac{1}{2}$", "$0$", "$-\\frac{1}{6}$"],
      correctIndex: 0,
      solution: "$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{-x}{8x} = -\\frac{1}{8}$."
    },
    {
      id: "c1_36", num: 36, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g36_37",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{1 - \\cos 2x}{\\sin^3 x}$",
        "$f(x) \\sim \\frac{\\ln(1 + x^3)}{\\sin^3 x}$",
        "$f(x) \\sim \\frac{\\ln(1 + x^3)}{\\tan^2 x}$",
        "$f(x) \\sim \\frac{1 - \\cos 2x}{\\tan^2 x}$"
      ],
      correctIndex: 3,
      solution: "Trên tử: $1 - \\cos 2x \\sim 2x^2$ (bậc 2) trội hơn $\\ln(1+x^3) \\sim x^3$ (bậc 3). Dưới mẫu: $\\tan^2 x \\sim x^2$ trội hơn $\\sin^3 x \\sim x^3$. Vậy $f(x) \\sim \\frac{1 - \\cos 2x}{\\tan^2 x}$."
    },
    {
      id: "c1_37", num: 37, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g36_37",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$+\\infty$", "$0$", "$1$", "$2$"],
      correctIndex: 3,
      solution: "$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\frac{1 - \\cos 2x}{\\tan^2 x} = \\lim_{x\\to 0} \\frac{2x^2}{x^2} = 2$."
    },
    {
      id: "c1_38", num: 38, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g38_39",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{1 - e^{2x}}{x^2}$",
        "$f(x) \\sim \\frac{\\sqrt{\\cos 2x} - 1}{x}$",
        "$f(x) \\sim \\frac{1 - e^{2x}}{x}$",
        "$f(x) \\sim \\frac{\\sqrt{\\cos 2x} - 1}{x^2}$"
      ],
      correctIndex: 2,
      solution: "Trên tử: $(\\sqrt{\\cos 2x} - 1) + (1 - e^{2x})$ có $1 - e^{2x} \\sim -2x$ (bậc 1) trội hơn $\\sqrt{\\cos 2x} - 1 \\sim -x^2$ (bậc 2). Dưới mẫu: $x$ trội hơn $x^2$. Vậy $f(x) \\sim \\frac{1 - e^{2x}}{x}$."
    },
    {
      id: "c1_39", num: 39, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g38_39",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$1$", "$-2$", "$-1$", "$0$"],
      correctIndex: 1,
      solution: "$\\lim_{x\\to 0} \\frac{1 - e^{2x}}{x} = \\lim_{x\\to 0} \\frac{-2x}{x} = -2$."
    },
    {
      id: "c1_40", num: 40, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g40_41",
      prompt: "Khi $x \\to 0$, thì",
      options: [
        "$f(x) \\sim \\frac{\\ln(1 + x^3 + \\tan^2 3x)}{\\sin^3 x}$",
        "$f(x) \\sim \\frac{\\ln(1 + x^3 + \\tan^2 3x)}{1 - \\cos 2x}$",
        "$f(x) \\sim \\frac{2\\arcsin^3 x}{1 - \\cos 2x}$",
        "$f(x) \\sim \\frac{2\\arcsin^3 x}{\\sin^3 x}$"
      ],
      correctIndex: 1,
      solution: "Trên tử: $\\ln(1 + x^3 + \\tan^2 3x) \\sim 9x^2$ (bậc 2) trội hơn $2\\arcsin^3 x \\sim 2x^3$ (bậc 3). Dưới mẫu: $1 - \\cos 2x \\sim 2x^2$ trội hơn $\\sin^3 x \\sim x^3$. Vậy $f(x) \\sim \\frac{\\ln(1 + x^3 + \\tan^2 3x)}{1 - \\cos 2x}$."
    },
    {
      id: "c1_41", num: 41, category: "ch1", subtopic: "ch1_vcb", tag: "Chương 1 • Ngắt bỏ VCB", groupId: "c1_g40_41",
      prompt: "Tìm $\\lim_{x \\to 0} f(x)$.",
      options: ["$+\\infty$", "$0$", "$\\frac{9}{2}$", "$2$"],
      correctIndex: 2,
      solution: "$\\lim_{x\\to 0} \\frac{\\ln(1 + x^3 + \\tan^2 3x)}{1 - \\cos 2x} = \\lim_{x\\to 0} \\frac{9x^2}{2x^2} = \\frac{9}{2}$."
    },

    // Giới hạn hàm chứa tham số (42-54)
    {
      id: "c1_42", num: 42, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\ln(1 + kx + x^2)}{\\sin 2x}$.",
      options: ["$\\frac{k}{4}$", "$\\frac{k}{3}$", "$\\frac{k}{2}$", "$k$"],
      correctIndex: 2,
      solution: "Khi $x \\to 0$: $\\ln(1 + kx + x^2) \\sim kx$ (do $k > 0$) và $\\sin 2x \\sim 2x$. Giới hạn bằng $\\frac{kx}{2x} = \\frac{k}{2}$."
    },
    {
      id: "c1_43", num: 43, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\ln(\\cos kx)}{x(e^{2x} - 1)}$.",
      options: ["$-\\frac{k^2}{4}$", "$\\frac{k}{4}$", "$-\\frac{k^2}{2}$", "$\\frac{k^2}{4}$"],
      correctIndex: 0,
      solution: "Ta có $\\ln(\\cos kx) \\sim \\cos kx - 1 \\sim -\\frac{k^2 x^2}{2}$ và $x(e^{2x} - 1) \\sim x\\cdot 2x = 2x^2$. Tỉ số bằng $-\\frac{k^2}{4}$."
    },
    {
      id: "c1_44", num: 44, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\cos kx - \\sqrt[3]{k^2 x^2 + 1}}{x\\arcsin x}$.",
      options: ["$\\frac{5k^2}{6}$", "$\\frac{-5k^2}{6}$", "$\\frac{k^2}{2}$", "$-\\frac{k^2}{2}$"],
      correctIndex: 1,
      solution: "Tử số $= (\\cos kx - 1) - (\\sqrt[3]{1 + k^2x^2} - 1) \\sim -\\frac{k^2x^2}{2} - \\frac{k^2x^2}{3} = -\\frac{5k^2}{6}x^2$. Mẫu số $x\\arcsin x \\sim x^2$. Giới hạn bằng $-\\frac{5k^2}{6}$."
    },
    {
      id: "c1_45", num: 45, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{e^{2k^2 x} - e^{4k^2 x}}{\\arctan kx}$.",
      options: ["$-2k$", "$k$", "$2k$", "$-k$"],
      correctIndex: 0,
      solution: "Tử số $= (e^{2k^2x} - 1) - (e^{4k^2x} - 1) \\sim 2k^2 x - 4k^2 x = -2k^2 x$. Mẫu số $\\arctan kx \\sim kx$. Tỉ số bằng $\\frac{-2k^2}{k} = -2k$."
    },
    {
      id: "c1_46", num: 46, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\ln(1 + kx^2) + \\sqrt[3]{2kx + 1} - 1}{2x + \\sin 2x + x^2}$.",
      options: ["$\\frac{k}{6}$", "$\\frac{5k}{12}$", "$\\frac{-k}{6}$", "$k$"],
      correctIndex: 0,
      solution: "Trên tử: $\\sqrt[3]{2kx + 1} - 1 \\sim \\frac{2kx}{3}$ (bậc 1) trội hơn $\\ln(1+kx^2) \\sim kx^2$ (bậc 2). Dưới mẫu: $2x + \\sin 2x \\sim 4x$. Giới hạn bằng $\\frac{2k/3}{4} = \\frac{k}{6}$."
    },
    {
      id: "c1_47", num: 47, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\ln(1 + kx^2) - e^{kx} + 1}{2x + \\arcsin 2x + x^2}$.",
      options: ["$\\frac{k}{4}$", "$-k$", "$\\frac{-k}{4}$", "$k$"],
      correctIndex: 2,
      solution: "Trên tử: $-(e^{kx} - 1) \\sim -kx$ (bậc 1) trội hơn $\\ln(1+kx^2) \\sim kx^2$. Dưới mẫu: $2x + \\arcsin 2x \\sim 4x$. Giới hạn bằng $-\\frac{k}{4}$."
    },
    {
      id: "c1_48", num: 48, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\sqrt[3]{3kx + 1} - e^{-kx}}{2x + \\arcsin 2x}$.",
      options: ["$\\frac{k}{2}$", "$\\frac{k}{3}$", "$\\frac{k}{4}$", "$k$"],
      correctIndex: 0,
      solution: "Tử số $= (\\sqrt[3]{3kx+1} - 1) - (e^{-kx} - 1) \\sim kx - (-kx) = 2kx$. Mẫu số $\\sim 2x + 2x = 4x$. Giới hạn bằng $\\frac{2k}{4} = \\frac{k}{2}$."
    },
    {
      id: "c1_49", num: 49, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\sqrt{kx + 1} - \\sqrt[3]{kx + 1}}{\\arcsin x + \\sin^2 x}$.",
      options: ["$-\\frac{k}{6}$", "$\\frac{k}{6}$", "$\\frac{k}{2}$", "$k$"],
      correctIndex: 1,
      solution: "Tử số $= (\\sqrt{1+kx} - 1) - (\\sqrt[3]{1+kx} - 1) \\sim \\frac{kx}{2} - \\frac{kx}{3} = \\frac{kx}{6}$. Mẫu số $\\sim x$. Giới hạn bằng $\\frac{k}{6}$."
    },
    {
      id: "c1_50", num: 50, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\ln(1 + kx)\\sin^2 x}{\\sin 4x(1 - \\cos kx)}$.",
      options: ["$\\frac{1}{k}$", "$\\frac{1}{4k}$", "$\\frac{1}{2k}$", "$k$"],
      correctIndex: 2,
      solution: "Tử số $\\sim (kx)\\cdot x^2 = kx^3$. Mẫu số $\\sim (4x)\\cdot \\frac{k^2 x^2}{2} = 2k^2 x^3$. Tỉ số bằng $\\frac{k}{2k^2} = \\frac{1}{2k}$."
    },
    {
      id: "c1_51", num: 51, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\ln(1 + \\tan kx)}{\\sqrt{2x + 1} + \\sin^2(4kx) - 1}$.",
      options: ["$k$", "$\\frac{k}{4}$", "$\\frac{1}{4}$", "$-k$"],
      correctIndex: 0,
      solution: "Tử số $\\sim \\tan kx \\sim kx$. Dưới mẫu: $\\sqrt{2x+1} - 1 \\sim x$ (bậc 1) trội hơn $\\sin^2(4kx) \\sim 16k^2 x^2$ (bậc 2). Giới hạn bằng $\\frac{kx}{x} = k$."
    },
    {
      id: "c1_52", num: 52, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\sqrt{1 + kx} - \\sqrt[3]{1 + kx}}{\\arcsin 4x}$.",
      options: ["$\\frac{k}{4}$", "$\\frac{k}{8}$", "$\\frac{k}{24}$", "$\\frac{-k}{24}$"],
      correctIndex: 2,
      solution: "Tử số $\\sim \\frac{kx}{2} - \\frac{kx}{3} = \\frac{kx}{6}$. Mẫu số $\\arcsin 4x \\sim 4x$. Tỉ số bằng $\\frac{k/6}{4} = \\frac{k}{24}$."
    },
    {
      id: "c1_53", num: 53, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{\\sqrt{1 + kx} - \\sqrt[3]{1 - kx}}{\\arcsin 4x + x^2}$.",
      options: ["$\\frac{k}{4}$", "$\\frac{k}{2}$", "$\\frac{5k}{24}$", "$\\frac{-5k}{24}$"],
      correctIndex: 2,
      solution: "Tử số $= (\\sqrt{1+kx}-1) - (\\sqrt[3]{1-kx}-1) \\sim \\frac{kx}{2} - \\left(-\\frac{kx}{3}\\right) = \\frac{5kx}{6}$. Mẫu số $\\sim 4x$. Giới hạn bằng $\\frac{5k/6}{4} = \\frac{5k}{24}$."
    },
    {
      id: "c1_54", num: 54, category: "ch1", subtopic: "ch1_param", tag: "Chương 1 • Giới hạn tham số", groupId: null,
      prompt: "Với số thực $k > 0$, tính giới hạn $\\lim_{x \\to 0} \\frac{x^2 + \\sin 2x + x(e^{kx} - 1)}{\\ln(1 + kx)}$.",
      options: ["$\\frac{k}{4}$", "$\\frac{k}{2}$", "$k$", "$\\frac{2}{k}$"],
      correctIndex: 3,
      solution: "Trên tử: $\\sin 2x \\sim 2x$ (bậc 1) trội hơn $x^2$ và $x(e^{kx}-1) \\sim kx^2$ (bậc 2). Dưới mẫu: $\\ln(1+kx) \\sim kx$. Giới hạn bằng $\\frac{2x}{kx} = \\frac{2}{k}$."
    },

    // Quy tắc L'Hôpital (55-80)
    {
      id: "c1_55", num: 55, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to 0} \\frac{e^x - e^{-x} - 2x}{x - \\sin x}$.",
      options: ["$1$", "$-1$", "$0$", "$2$"],
      correctIndex: 3,
      solution: "Dạng $\\frac{0}{0}$, áp dụng L'Hôpital 3 lần: $\\frac{e^x + e^{-x} - 2}{1 - \\cos x} \\to \\frac{e^x - e^{-x}}{\\sin x} \\to \\frac{e^x + e^{-x}}{\\cos x} \\to \\frac{1 + 1}{1} = 2$."
    },
    {
      id: "c1_56", num: 56, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to +\\infty} \\frac{x e^{\\frac{x}{2}}}{x + e^x}$.",
      options: ["$1$", "$-1$", "$0$", "$2$"],
      correctIndex: 2,
      solution: "Chia cả tử và mẫu cho $e^x$: $\\frac{x e^{-x/2}}{x e^{-x} + 1} \\to \\frac{0}{0 + 1} = 0$ (vì $e^{x/2}$ tăng nhanh hơn $x$ khi $x \\to +\\infty$)."
    },
    {
      id: "c1_57", num: 57, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{2x - \\arcsin 2x}{\\ln(1 + 2x^2)}$.",
      options: ["$\\frac{-2}{9}$", "$\\frac{2}{9}$", "$0$", "$\\frac{4}{9}$"],
      correctIndex: 2,
      solution: "Dạng $\\frac{0}{0}$. Áp dụng L'Hôpital: $\\lim_{x\\to 0} \\frac{2 - \\frac{2}{\\sqrt{1-4x^2}}}{\\frac{4x}{1+2x^2}}$. Vì $2 - \\frac{2}{\\sqrt{1-4x^2}} \\sim -4x^2$ (bậc 2) và mẫu $\\sim 4x$ (bậc 1), tỉ số $\\sim -x \\to 0$."
    },
    {
      id: "c1_58", num: 58, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 1} \\frac{e^{x-1} - e^{1-x}}{\\ln x}$.",
      options: ["$3$", "$2$", "$1$", "$0$"],
      correctIndex: 1,
      solution: "Dạng $\\frac{0}{0}$. Áp dụng L'Hôpital: $\\lim_{x\\to 1} \\frac{e^{x-1} + e^{1-x}}{1/x} = \\frac{1 + 1}{1} = 2$."
    },
    {
      id: "c1_59", num: 59, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{x - \\arctan x}{x^3}$.",
      options: ["$0$", "$\\frac{1}{3}$", "$2$", "$\\frac{-1}{3}$"],
      correctIndex: 1,
      solution: "Áp dụng L'Hôpital: $\\lim_{x\\to 0} \\frac{1 - \\frac{1}{1+x^2}}{3x^2} = \\lim_{x\\to 0} \\frac{x^2}{3x^2(1+x^2)} = \\frac{1}{3}$."
    },
    {
      id: "c1_60", num: 60, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{2\\sin x - \\sin 2x}{2\\tan x - \\tan 2x}$.",
      options: ["$1$", "$-1$", "$\\frac{1}{2}$", "$-\\frac{1}{2}$"],
      correctIndex: 3,
      solution: "Khai triển Taylor đến bậc 3: $2\\sin x - \\sin 2x = 2\\left(x - \\frac{x^3}{6}\\right) - \\left(2x - \\frac{8x^3}{6}\\right) + o(x^3) = x^3 + o(x^3)$; $2\\tan x - \\tan 2x = 2\\left(x + \\frac{x^3}{3}\\right) - \\left(2x + \\frac{8x^3}{3}\\right) + o(x^3) = -2x^3 + o(x^3)$. Vậy giới hạn bằng $-\\frac{1}{2}$ (Phụ lục A gốc in nhầm C)."
    },
    {
      id: "c1_61", num: 61, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to 0} \\frac{e^x - e^{-x} - 2x}{x - \\sin x}$.",
      options: ["$1$", "$2$", "$0$", "$-1$"],
      correctIndex: 1,
      solution: "Tương tự Câu 55: dùng L'Hôpital 3 lần thu được $\\lim_{x\\to 0} \\frac{e^x + e^{-x}}{\\cos x} = 2$."
    },
    {
      id: "c1_62", num: 62, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$.",
      options: ["$0$", "$2$", "$\\frac{1}{2}$", "$1$"],
      correctIndex: 2,
      solution: "Áp dụng L'Hôpital 2 lần: $\\lim_{x\\to 0} \\frac{e^x - 1}{2x} = \\lim_{x\\to 0} \\frac{e^x}{2} = \\frac{1}{2}$."
    },
    {
      id: "c1_63", num: 63, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{5^x - 4^x}{x^2 + x}$.",
      options: ["$\\ln\\frac{6}{5}$", "$\\ln\\frac{5}{4}$", "$\\frac{223}{1000}$", "$0$"],
      correctIndex: 1,
      solution: "Áp dụng L'Hôpital: $\\lim_{x\\to 0} \\frac{5^x\\ln 5 - 4^x\\ln 4}{2x + 1} = \\ln 5 - \\ln 4 = \\ln\\frac{5}{4}$."
    },
    {
      id: "c1_64", num: 64, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to +\\infty} \\frac{x e^{\\frac{x}{2}}}{x + e^x}$.",
      options: ["$0$", "$2$", "$1$", "$-1$"],
      correctIndex: 0,
      solution: "Tương tự Câu 56: chia tử mẫu cho $e^x$ được $\\lim_{x\\to +\\infty} \\frac{x e^{-x/2}}{x e^{-x} + 1} = 0$."
    },
    {
      id: "c1_65", num: 65, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{e^{x^3} - 1 - x^3}{\\sin^6 x}$.",
      options: ["$2$", "$0$", "$1$", "$\\frac{1}{2}$"],
      correctIndex: 3,
      solution: "Đặt $u = x^3 \\to 0$, tử số $= e^u - 1 - u \\sim \\frac{u^2}{2} = \\frac{x^6}{2}$. Mẫu số $\\sin^6 x \\sim x^6$. Vậy giới hạn bằng $\\frac{1}{2}$."
    },
    {
      id: "c1_66", num: 66, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{2\\tan x - \\tan 2x}{\\arcsin^3 2x + \\ln(1 + x^3)}$.",
      options: ["$\\frac{2}{9}$", "$\\frac{-2}{9}$", "$\\frac{3}{4}$", "$1$"],
      correctIndex: 1,
      solution: "Từ Câu 60, tử số $\\sim -2x^3$. Dưới mẫu: $\\arcsin^3 2x \\sim 8x^3$ và $\\ln(1+x^3) \\sim x^3$, cộng lại $\\sim 9x^3$. Giới hạn bằng $\\frac{-2}{9}$."
    },
    {
      id: "c1_67", num: 67, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\frac{x - \\arcsin x}{x - \\tan x}$.",
      options: ["$1$", "$-1$", "$\\frac{1}{2}$", "$\\frac{-1}{2}$"],
      correctIndex: 2,
      solution: "L'Hôpital lần 1: $\\frac{1 - (1-x^2)^{-1/2}}{1 - \\frac{1}{\\cos^2 x}} = \\frac{-\\frac{1}{2}x^2 + o(x^2)}{-\\tan^2 x} \\sim \\frac{-x^2/2}{-x^2} = \\frac{1}{2}$."
    },
    {
      id: "c1_68", num: 68, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to -\\infty} x e^x$.",
      options: ["$-\\infty$", "$0$", "$+\\infty$", "$1$"],
      correctIndex: 1,
      solution: "Viết $\\lim_{x\\to -\\infty} \\frac{x}{e^{-x}}$ (dạng $\\frac{-\\infty}{+\\infty}$). Dùng L'Hôpital: $\\lim_{x\\to -\\infty} \\frac{1}{-e^{-x}} = 0$."
    },
    {
      id: "c1_69", num: 69, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0^+} x \\ln x$.",
      options: ["$0$", "$\\infty$", "$1$", "$2$"],
      correctIndex: 0,
      solution: "Viết $\\lim_{x\\to 0^+} \\frac{\\ln x}{1/x}$ (dạng $\\frac{-\\infty}{+\\infty}$). Dùng L'Hôpital: $\\lim_{x\\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+} (-x) = 0$."
    },
    {
      id: "c1_70", num: 70, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to 0^+} x^2 \\ln x$.",
      options: ["$0$", "$1$", "$-1$", "$2$"],
      correctIndex: 0,
      solution: "Viết $x^2 \\ln x = x(x\\ln x) \\to 0 \\cdot 0 = 0$ (hoặc L'Hôpital cho $\\frac{\\ln x}{x^{-2}}$)."
    },
    {
      id: "c1_71", num: 71, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm $\\lim_{x \\to \\infty} \\left(1 + \\frac{3x + 2}{2x^2 + x - 1}\\right)^{2x}$.",
      options: ["$\\infty$", "$e^3$", "$e^2$", "$1$"],
      correctIndex: 1,
      solution: "Dạng $1^\\infty$: $\\lim_{x\\to\\infty} \\frac{3x + 2}{2x^2 + x - 1}\\cdot 2x = \\lim_{x\\to\\infty} \\frac{6x^2 + 4x}{2x^2 + x - 1} = 3$. Vậy giới hạn bằng $e^3$."
    },
    {
      id: "c1_72", num: 72, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính $\\lim_{x \\to \\infty} \\left(\\frac{x^2 - 1}{x^2 + 1}\\right)^{x^2 + 3}$.",
      options: ["$e^{-2}$", "$e^{-1}$", "$e$", "$e^{-3}$"],
      correctIndex: 0,
      solution: "Viết cơ số thành $1 - \\frac{2}{x^2+1}$. Khi $x\\to\\infty$, $\\lim \\frac{-2}{x^2+1}(x^2+3) = -2$. Vậy giới hạn bằng $e^{-2}$."
    },
    {
      id: "c1_73", num: 73, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm $\\lim_{x \\to \\infty} \\left(\\frac{x^2 + x + 1}{x^2 - x - 1}\\right)^x$.",
      options: ["$1$", "$\\infty$", "$e^3$", "$e^2$"],
      correctIndex: 3,
      solution: "Cơ số $= 1 + \\frac{2x+2}{x^2-x-1}$. Số mũ tương đương: $\\lim_{x\\to\\infty} \\frac{2x+2}{x^2-x-1}\\cdot x = 2$. Vậy giới hạn bằng $e^2$."
    },
    {
      id: "c1_74", num: 74, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to +\\infty} x^{\\frac{1}{x}}$.",
      options: ["$1$", "$-1$", "$0$", "$2$"],
      correctIndex: 0,
      solution: "$x^{1/x} = e^{\\frac{\\ln x}{x}}$. Vì $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$ (theo L'Hôpital) nên giới hạn bằng $e^0 = 1$."
    },
    {
      id: "c1_75", num: 75, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tính giới hạn $\\lim_{x \\to 0^+} x^{\\sin x}$.",
      options: ["$1$", "$-1$", "$0$", "$2$"],
      correctIndex: 0,
      solution: "Dạng $0^0$: $\\lim_{x\\to 0^+} \\sin x \\ln x = \\lim_{x\\to 0^+} \\frac{\\sin x}{x}\\cdot (x\\ln x) = 1 \\cdot 0 = 0$. Vậy giới hạn bằng $e^0 = 1$."
    },
    {
      id: "c1_76", num: 76, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0^+} (\\sin x)^{\\frac{1}{\\ln \\sin 2x}}$.",
      options: ["$e$", "$e^2$", "$2\\sqrt{e}$", "$1$"],
      correctIndex: 0,
      solution: "Lấy logarit: $\\lim_{x\\to 0^+} \\frac{\\ln \\sin x}{\\ln \\sin 2x} = \\lim_{x\\to 0^+} \\frac{\\ln x}{\\ln 2 + \\ln x} = 1$. Vậy giới hạn bằng $e^1 = e$."
    },
    {
      id: "c1_77", num: 77, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0} \\left[\\cos x + \\ln(1 + x^2)\\right]^{\\cot^2 x}$.",
      options: ["$e$", "$\\frac{1}{2}$", "$1$", "$\\sqrt{e}$"],
      correctIndex: 3,
      solution: "Dạng $1^\\infty$: $\\lim_{x\\to 0} [\\cos x - 1 + \\ln(1 + x^2)]\\cot^2 x = \\lim_{x\\to 0} \\frac{-\\frac{x^2}{2} + x^2}{x^2} = \\frac{1}{2}$. Vậy giới hạn bằng $e^{1/2} = \\sqrt{e}$ (ghi chú: sách gốc in trùng $\\sqrt{e}$ ở cả A và D, đã chỉnh A thành $e$ để phân biệt)."
    },
    {
      id: "c1_78", num: 78, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm $\\lim_{x \\to 0} \\left(1 + \\tan^2\\sqrt{x}\\right)^{\\frac{1}{4x}}$.",
      options: ["$\\sqrt{e}$", "$1$", "$\\sqrt[4]{e}$", "$\\infty$"],
      correctIndex: 2,
      solution: "Dạng $1^\\infty$ (với $x \\to 0^+$): $\\lim_{x\\to 0^+} \\frac{\\tan^2\\sqrt{x}}{4x} = \\lim_{x\\to 0^+} \\frac{(\\sqrt{x})^2}{4x} = \\frac{1}{4}$. Vậy giới hạn bằng $e^{1/4} = \\sqrt[4]{e}$."
    },
    {
      id: "c1_79", num: 79, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 0^+} (\\cot x)^{\\ln(1 + x^2)}$.",
      options: ["$e$", "$e^2$", "$2\\sqrt{e}$", "$1$"],
      correctIndex: 3,
      solution: "Lấy logarit: $\\lim_{x\\to 0^+} \\ln(1 + x^2)\\ln(\\cot x) = \\lim_{x\\to 0^+} x^2(-\\ln x) = 0$. Vậy giới hạn bằng $e^0 = 1$."
    },
    {
      id: "c1_80", num: 80, category: "ch1", subtopic: "ch1_lhopital", tag: "Chương 1 • Quy tắc L'Hôpital", groupId: null,
      prompt: "Tìm giới hạn $\\lim_{x \\to 2^-} (2 - x)^{(x - 2)}$.",
      options: ["$e^{-1}$", "$e^2$", "$e$", "$1$"],
      correctIndex: 3,
      solution: "Đặt $t = 2 - x \\to 0^+$, biểu thức trở thành $t^{-t} = e^{-t\\ln t} \\to e^0 = 1$ (Phụ lục A gốc in nhầm đáp án A)."
    },

    // ==================== CHƯƠNG 2: TÍCH PHÂN SUY RỘNG (82 CÂU) ====================
    {
      id: "c2_1", num: 1, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g1_2",
      prompt: "Tính $\\int_1^a \\frac{1}{\\sqrt{x^5}}\\,dx, \\quad a > 1$.",
      options: [
        "$-\\frac{2}{3}(a^{-3/2} - 1)$",
        "$-\\frac{3}{2}(a^{-2/3} - 1)$",
        "$\\frac{2}{3}(a^{-3/2} - 1)$",
        "$-\\frac{2}{7}(a^{-7/2} - 1)$"
      ],
      correctIndex: 0,
      solution: "$\\int_1^a x^{-5/2}\\,dx = \\left[-\\frac{2}{3}x^{-3/2}\\right]_1^a = -\\frac{2}{3}(a^{-3/2} - 1)$."
    },
    {
      id: "c2_2", num: 2, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g1_2",
      prompt: "Tính $I$.",
      options: ["$I = -\\frac{2}{3}$", "$I = \\frac{3}{2}$", "$I = \\frac{2}{3}$", "$I = \\frac{-2}{7}$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to +\\infty} \\left[-\\frac{2}{3}(a^{-3/2} - 1)\\right] = \\frac{2}{3}$."
    },
    {
      id: "c2_3", num: 3, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g3_4",
      prompt: "Tính $I = \\int_1^a \\frac{dx}{\\sqrt[4]{x^3}}, \\quad a > 1$.",
      options: [
        "$\\frac{1}{4}(a^{\\frac{1}{4}} - 1)$",
        "$-\\frac{1}{4}(a^{\\frac{1}{4}} - 1)$",
        "$4(a^{\\frac{1}{4}} - 1)$",
        "$-4(a^{\\frac{1}{4}} - 1)$"
      ],
      correctIndex: 2,
      solution: "$\\int_1^a x^{-3/4}\\,dx = \\left[4x^{1/4}\\right]_1^a = 4(a^{\\frac{1}{4}} - 1)$."
    },
    {
      id: "c2_4", num: 4, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g3_4",
      prompt: "Tính $I$.",
      options: ["$I = \\frac{1}{4}$", "$I = 4$", "$I = +\\infty$", "$I = 0$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to +\\infty} 4(a^{\\frac{1}{4}} - 1) = +\\infty$."
    },
    {
      id: "c2_5", num: 5, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g5_6",
      prompt: "Tính $I = \\int_1^a \\frac{dx}{x^5}, \\quad a > 1$.",
      options: [
        "$\\frac{-1}{6}(a^{-6} - 1)$",
        "$\\frac{1}{6}(a^6 - 1)$",
        "$-4(a^{-4} - 1)$",
        "$\\frac{-1}{4}(a^{-4} - 1)$"
      ],
      correctIndex: 3,
      solution: "$\\int_1^a x^{-5}\\,dx = \\left[-\\frac{1}{4}x^{-4}\\right]_1^a = \\frac{-1}{4}(a^{-4} - 1)$."
    },
    {
      id: "c2_6", num: 6, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g5_6",
      prompt: "Tính $I$.",
      options: ["$I = \\frac{1}{6}$", "$I = \\frac{1}{4}$", "$I = +\\infty$", "$I = 4$"],
      correctIndex: 1,
      solution: "$I = \\lim_{a\\to +\\infty} \\frac{-1}{4}(a^{-4} - 1) = \\frac{1}{4}$."
    },
    {
      id: "c2_7", num: 7, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g7_8",
      prompt: "Tính $\\int_0^a \\frac{dx}{x^2 + 1}, \\quad a > 0$.",
      options: ["$\\arctan a^2$", "$\\frac{1}{2}\\ln\\left|\\frac{a - 1}{a + 1}\\right|$", "$\\arctan a$", "$\\ln(a^2 + 1)$"],
      correctIndex: 2,
      solution: "$\\int_0^a \\frac{dx}{x^2 + 1} = \\left[\\arctan x\\right]_0^a = \\arctan a$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_8", num: 8, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g7_8",
      prompt: "Tính $I$.",
      options: ["$I = 0$", "$I = \\frac{\\pi}{2}$", "$I = +\\infty$", "$I = \\frac{\\pi}{4}$"],
      correctIndex: 1,
      solution: "$I = \\lim_{a\\to +\\infty} \\arctan a = \\frac{\\pi}{2}$."
    },
    {
      id: "c2_9", num: 9, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g9_10",
      prompt: "Tính $I = \\int_e^a \\frac{1}{x\\ln x}\\,dx, \\quad a > e$.",
      options: ["$\\frac{1}{e} - \\frac{\\ln a}{a}$", "$\\ln(\\ln a)$", "$1 - \\frac{1}{\\ln a}$", "$1 - \\ln a$"],
      correctIndex: 1,
      solution: "$\\int_e^a \\frac{d(\\ln x)}{\\ln x} = \\left[\\ln|\\ln x|\\right]_e^a = \\ln(\\ln a) - \\ln 1 = \\ln(\\ln a)$."
    },
    {
      id: "c2_10", num: 10, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g9_10",
      prompt: "Tính $I = \\int_e^{+\\infty} \\frac{1}{x\\ln x}\\,dx$.",
      options: ["$I = 1$", "$I = \\frac{1}{e}$", "$I = +\\infty$", "$I = -\\infty$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to +\\infty} \\ln(\\ln a) = +\\infty$."
    },
    {
      id: "c2_11", num: 11, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g11_12",
      prompt: "Tính $\\int_1^a \\frac{1}{x\\sqrt{\\ln x + 1}}\\,dx, \\quad a > 1$.",
      options: [
        "$2(\\sqrt{\\ln a + 1} - 1)$",
        "$\\sqrt{\\ln a + 1} - \\ln a$",
        "$2\\sqrt{\\ln a}$",
        "$2(1 - \\sqrt{\\ln a + 1})$"
      ],
      correctIndex: 0,
      solution: "Đặt $u = \\ln x + 1 \\Rightarrow du = \\frac{dx}{x}$. Khi đó $\\int_1^{\\ln a + 1} u^{-1/2}\\,du = \\left[2\\sqrt{u}\\right]_1^{\\ln a + 1} = 2(\\sqrt{\\ln a + 1} - 1)$."
    },
    {
      id: "c2_12", num: 12, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g11_12",
      prompt: "Tính $I$.",
      options: ["$0$", "$1$", "$+\\infty$", "$-\\infty$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to +\\infty} 2(\\sqrt{\\ln a + 1} - 1) = +\\infty$."
    },
    {
      id: "c2_13", num: 13, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g13_14",
      prompt: "Tính $\\int_1^a \\frac{dx}{x\\sqrt{(\\ln x + 1)^5}}, \\quad a > 1$.",
      options: [
        "$-\\frac{2}{3}\\left((\\ln a + 1)^{-\\frac{3}{2}} - 1\\right)$",
        "$-\\frac{2}{7}\\left((\\ln a + 1)^{-\\frac{7}{2}} - 1\\right)$",
        "$-\\frac{3}{2}\\left((\\ln a + 1)^{-\\frac{3}{2}} - 1\\right)$",
        "$-\\frac{7}{2}\\left((\\ln a + 1)^{-\\frac{7}{2}} - 1\\right)$"
      ],
      correctIndex: 0,
      solution: "Đặt $u = \\ln x + 1$, tích phân thành $\\int_1^{\\ln a + 1} u^{-5/2}\\,du = -\\frac{2}{3}\\left((\\ln a + 1)^{-\\frac{3}{2}} - 1\\right)$."
    },
    {
      id: "c2_14", num: 14, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g13_14",
      prompt: "Tính $I$.",
      options: ["$I = \\frac{2}{3}$", "$I = \\frac{3}{2}$", "$I = \\frac{2}{7}$", "$I = \\frac{7}{2}$"],
      correctIndex: 0,
      solution: "Khi $a \\to +\\infty$, $(\\ln a + 1)^{-3/2} \\to 0$ nên $I = \\frac{2}{3}$."
    },
    {
      id: "c2_15", num: 15, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g15_16",
      prompt: "Tính $I = \\int_0^a \\frac{2x}{x^2 + 2}\\,dx, \\quad a > 0$.",
      options: ["$\\ln 2 - \\ln(a^2 + 2)$", "$\\ln(a^2 + 2) - \\ln 2$", "$\\arctan\\frac{a}{2}$", "$\\frac{1}{2} - \\frac{1}{a^2 + 2}$"],
      correctIndex: 1,
      solution: "$\\int_0^a \\frac{d(x^2 + 2)}{x^2 + 2} = \\left[\\ln(x^2 + 2)\\right]_0^a = \\ln(a^2 + 2) - \\ln 2$."
    },
    {
      id: "c2_16", num: 16, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g15_16",
      prompt: "Tính $I$.",
      options: ["$I = \\frac{1}{2}$", "$I = \\frac{\\pi}{2}$", "$I = \\infty$", "$I = -\\infty$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to +\\infty} [\\ln(a^2 + 2) - \\ln 2] = \\infty$."
    },
    {
      id: "c2_17", num: 17, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g17_18",
      prompt: "Tính $\\int_a^2 \\frac{dx}{\\sqrt[3]{x - 1}}, \\quad 1 < a < 2$.",
      options: [
        "$1 - \\sqrt[3]{a - 1}$",
        "$\\frac{2}{3}(1 - \\sqrt[3]{(a - 1)^2})$",
        "$3(1 - \\sqrt[3]{a - 1})$",
        "$\\frac{3}{2}(1 - \\sqrt[3]{(a - 1)^2})$"
      ],
      correctIndex: 3,
      solution: "$\\int_a^2 (x - 1)^{-1/3}\\,dx = \\left[\\frac{3}{2}(x - 1)^{2/3}\\right]_a^2 = \\frac{3}{2}\\left(1 - \\sqrt[3]{(a - 1)^2}\\right)$."
    },
    {
      id: "c2_18", num: 18, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g17_18",
      prompt: "Tính $I$.",
      options: ["$I = \\frac{3}{2}$", "$I = \\frac{2}{3}$", "$I = 3$", "$1$"],
      correctIndex: 0,
      solution: "$I = \\lim_{a\\to 1^+} \\frac{3}{2}(1 - \\sqrt[3]{(a-1)^2}) = \\frac{3}{2}$."
    },
    {
      id: "c2_19", num: 19, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g19_20",
      prompt: "Tính $I = \\int_a^2 \\frac{1}{(x - 1)^3}\\,dx, \\quad 1 < a \\le 2$.",
      options: [
        "$-\\frac{1}{2}\\left(1 - \\frac{1}{(a - 1)^2}\\right)$",
        "$2\\left(1 - (a - 1)^2\\right)$",
        "$\\frac{1}{2}\\left(1 - \\frac{1}{(a - 1)^2}\\right)$",
        "$\\frac{1}{4}\\left(1 - (a - 1)^2\\right)$"
      ],
      correctIndex: 0,
      solution: "$\\int_a^2 (x-1)^{-3}\\,dx = \\left[-\\frac{1}{2(x-1)^2}\\right]_a^2 = -\\frac{1}{2}\\left(1 - \\frac{1}{(a-1)^2}\\right)$."
    },
    {
      id: "c2_20", num: 20, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g19_20",
      prompt: "Tính $I$.",
      options: ["$\\frac{1}{4}$", "$2$", "$+\\infty$", "$-\\infty$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to 1^+} \\left[-\\frac{1}{2} + \\frac{1}{2(a-1)^2}\\right] = +\\infty$."
    },
    {
      id: "c2_21", num: 21, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g21_22",
      prompt: "Tính $\\int_a^0 e^x\\,dx, \\quad a < 0$.",
      options: ["$e^{1 - a}$", "$e^a - 1$", "$1 - e^a$", "$e^{a - 1}$"],
      correctIndex: 2,
      solution: "$\\int_a^0 e^x\\,dx = \\left[e^x\\right]_a^0 = 1 - e^a$."
    },
    {
      id: "c2_22", num: 22, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g21_22",
      prompt: "Tính $I$.",
      options: ["$I = 0$", "$I = 1$", "$I = +\\infty$", "$I = -1$"],
      correctIndex: 1,
      solution: "$I = \\lim_{a\\to -\\infty} (1 - e^a) = 1 - 0 = 1$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_23", num: 23, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g23_24",
      prompt: "Tính $\\int_a^0 (2 - 2x)e^{2x - x^2}\\,dx, \\quad a < 0$.",
      options: ["$e^{1 - (2a - a^2)}$", "$e^{2a - a^2} - 1$", "$1 - e^{2a - a^2}$", "$e^{(2a - a^2) - 1}$"],
      correctIndex: 2,
      solution: "Vì $d(2x - x^2) = (2 - 2x)\\,dx$ nên $\\int_a^0 e^{2x - x^2}\\,d(2x - x^2) = \\left[e^{2x - x^2}\\right]_a^0 = 1 - e^{2a - a^2}$."
    },
    {
      id: "c2_24", num: 24, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g23_24",
      prompt: "Tính $I$.",
      options: ["$I = 0$", "$I = 1$", "$-1$", "$+\\infty$"],
      correctIndex: 1,
      solution: "Khi $a \\to -\\infty$, $2a - a^2 \\to -\\infty \\Rightarrow e^{2a - a^2} \\to 0$, do đó $I = 1$."
    },
    {
      id: "c2_25", num: 25, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g25_26",
      prompt: "Tính $\\int_a^{\\frac{\\pi}{2}} \\frac{\\cos x\\,dx}{\\sin^2 x}, \\quad 0 < a < \\frac{\\pi}{2}$.",
      options: ["$1 - \\frac{1}{\\sin a}$", "$\\frac{1}{\\sin a} - 1$", "$1 - \\sin^2 a$", "$\\sin^2 a - 1$"],
      correctIndex: 1,
      solution: "$\\int_a^{\\pi/2} \\frac{d(\\sin x)}{\\sin^2 x} = \\left[-\\frac{1}{\\sin x}\\right]_a^{\\pi/2} = -1 + \\frac{1}{\\sin a} = \\frac{1}{\\sin a} - 1$ (Phụ lục A gốc in nhầm C)."
    },
    {
      id: "c2_26", num: 26, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g25_26",
      prompt: "Tính $I$.",
      options: ["$I = 1$", "$I = -1$", "$I = +\\infty$", "$I = -\\infty$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to 0^+} \\left(\\frac{1}{\\sin a} - 1\\right) = +\\infty$."
    },
    {
      id: "c2_27", num: 27, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g27_28",
      prompt: "Tính $\\int_a^{\\frac{\\pi}{2}} \\frac{\\cos x\\,dx}{\\sqrt{\\sin x}}, \\quad 0 < a < \\frac{\\pi}{2}$.",
      options: ["$2 - 2\\sqrt{\\sin a}$", "$-2 + 2\\sqrt{\\sin a}$", "$1 - \\sqrt{\\sin a}$", "$-1 + \\sqrt{\\sin a}$"],
      correctIndex: 0,
      solution: "$\\int_a^{\\pi/2} (\\sin x)^{-1/2}\\,d(\\sin x) = \\left[2\\sqrt{\\sin x}\\right]_a^{\\pi/2} = 2 - 2\\sqrt{\\sin a}$."
    },
    {
      id: "c2_28", num: 28, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g27_28",
      prompt: "Tính $I$.",
      options: ["$I = -2$", "$I = 2$", "$I = 1$", "$I = -1$"],
      correctIndex: 1,
      solution: "$I = \\lim_{a\\to 0^+} (2 - 2\\sqrt{\\sin a}) = 2$."
    },
    {
      id: "c2_29", num: 29, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g29_30",
      prompt: "Tính $\\int_0^a \\frac{\\sin x\\,dx}{\\cos^2 x}, \\quad 0 < a < \\frac{\\pi}{2}$.",
      options: ["$1 - \\frac{1}{\\cos a}$", "$1 - \\cos^2 a$", "$\\frac{1}{\\cos a} - 1$", "$\\cos^2 a - 1$"],
      correctIndex: 2,
      solution: "$\\int_0^a -\\frac{d(\\cos x)}{\\cos^2 x} = \\left[\\frac{1}{\\cos x}\\right]_0^a = \\frac{1}{\\cos a} - 1$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_30", num: 30, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g29_30",
      prompt: "Tính $I$.",
      options: ["$I = 1$", "$I = -1$", "$I = +\\infty$", "$I = -\\infty$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to (\\pi/2)^-} \\left(\\frac{1}{\\cos a} - 1\\right) = +\\infty$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_31", num: 31, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g31_32",
      prompt: "Tính $I = \\int_0^a \\frac{\\sin x\\,dx}{\\sqrt{\\cos x}}, \\quad 0 < a < \\frac{\\pi}{2}$.",
      options: ["$2 - 2\\sqrt{\\cos a}$", "$2\\sqrt{\\cos a} - 2$", "$1 - \\sqrt{\\cos a}$", "$\\sqrt{\\cos a} - 1$"],
      correctIndex: 0,
      solution: "$\\int_0^a -(\\cos x)^{-1/2}\\,d(\\cos x) = \\left[-2\\sqrt{\\cos x}\\right]_0^a = 2 - 2\\sqrt{\\cos a}$."
    },
    {
      id: "c2_32", num: 32, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g31_32",
      prompt: "Tính $I$.",
      options: ["$-2$", "$1$", "$2$", "$-1$"],
      correctIndex: 2,
      solution: "$I = \\lim_{a\\to (\\pi/2)^-} (2 - 2\\sqrt{\\cos a}) = 2$."
    },
    {
      id: "c2_33", num: 33, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g33_34",
      prompt: "Tính $\\int_a^{\\frac{\\pi}{4}} \\frac{1 + \\tan^2 x}{\\tan x}\\,dx, \\quad 0 < a < \\frac{\\pi}{4}$.",
      options: ["$1 - \\tan a$", "$\\tan a - 1$", "$-\\ln|\\tan a|$", "$\\ln|\\tan a|$"],
      correctIndex: 2,
      solution: "Vì $(1 + \\tan^2 x)\\,dx = d(\\tan x)$ nên $\\int_a^{\\pi/4} \\frac{d(\\tan x)}{\\tan x} = \\left[\\ln|\\tan x|\\right]_a^{\\pi/4} = \\ln 1 - \\ln|\\tan a| = -\\ln|\\tan a|$."
    },
    {
      id: "c2_34", num: 34, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g33_34",
      prompt: "Tính $I$.",
      options: ["$I = 1$", "$I = -1$", "$I = -\\infty$", "$I = +\\infty$"],
      correctIndex: 3,
      solution: "Khi $a \\to 0^+$, $\\tan a \\to 0^+ \\Rightarrow \\ln(\\tan a) \\to -\\infty \\Rightarrow -\\ln|\\tan a| \\to +\\infty$."
    },
    {
      id: "c2_35", num: 35, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g35_36",
      prompt: "Tính $\\int_a^{\\frac{\\pi}{4}} \\frac{1 + \\tan^2 x}{\\tan^4 x}\\,dx, \\quad 0 < a < \\frac{\\pi}{4}$.",
      options: [
        "$\\frac{1}{3}(1 - \\tan^3 a)$",
        "$\\frac{1}{3}\\left(1 - \\frac{1}{\\tan^3 a}\\right)$",
        "$3(1 - \\tan^3 a)$",
        "$-\\frac{1}{3}\\left(1 - \\frac{1}{\\tan^3 a}\\right)$"
      ],
      correctIndex: 3,
      solution: "$\\int_a^{\\pi/4} (\\tan x)^{-4}\\,d(\\tan x) = \\left[-\\frac{1}{3\\tan^3 x}\\right]_a^{\\pi/4} = -\\frac{1}{3}\\left(1 - \\frac{1}{\\tan^3 a}\\right)$ (Phụ lục A gốc in nhầm C)."
    },
    {
      id: "c2_36", num: 36, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g35_36",
      prompt: "Tính $I$.",
      options: ["$I = 3$", "$I = +\\infty$", "$I = \\frac{1}{3}$", "$I = -\\infty$"],
      correctIndex: 1,
      solution: "Khi $a \\to 0^+$, $\\frac{1}{\\tan^3 a} \\to +\\infty$ nên $I = +\\infty$."
    },
    {
      id: "c2_37", num: 37, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g37_38",
      prompt: "Tính $\\int_a^e \\frac{dx}{x\\ln^2 x}, \\quad 1 < a < e$.",
      options: ["$-1 + \\frac{1}{\\ln a}$", "$1 - \\ln a$", "$1 - \\frac{1}{\\ln a}$", "$-1 + \\ln a$"],
      correctIndex: 0,
      solution: "$\\int_a^e (\\ln x)^{-2}\\,d(\\ln x) = \\left[-\\frac{1}{\\ln x}\\right]_a^e = -1 + \\frac{1}{\\ln a}$."
    },
    {
      id: "c2_38", num: 38, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g37_38",
      prompt: "Tính $I$.",
      options: ["$I = 1$", "$I = -1$", "$I = +\\infty$", "$I = -\\infty$"],
      correctIndex: 2,
      solution: "Khi $a \\to 1^+$, $\\ln a \\to 0^+ \\Rightarrow \\frac{1}{\\ln a} \\to +\\infty \\Rightarrow I = +\\infty$."
    },
    {
      id: "c2_39", num: 39, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g39_40",
      prompt: "Tính $\\int_a^e \\frac{dx}{x\\ln x}, \\quad 1 < a < e$.",
      options: ["$\\ln(\\ln a)$", "$-\\ln(\\ln a)$", "$a\\ln a - e$", "$e - a\\ln a$"],
      correctIndex: 1,
      solution: "$\\int_a^e \\frac{d(\\ln x)}{\\ln x} = \\left[\\ln|\\ln x|\\right]_a^e = 0 - \\ln(\\ln a) = -\\ln(\\ln a)$."
    },
    {
      id: "c2_40", num: 40, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g39_40",
      prompt: "Tính $I$.",
      options: ["$I = e$", "$I = -e$", "$I = +\\infty$", "$I = -\\infty$"],
      correctIndex: 2,
      solution: "Khi $a \\to 1^+$, $\\ln a \\to 0^+ \\Rightarrow \\ln(\\ln a) \\to -\\infty \\Rightarrow -\\ln(\\ln a) \\to +\\infty$."
    },
    {
      id: "c2_41", num: 41, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g41_42",
      prompt: "Tính $\\int_a^e \\frac{dx}{x\\sqrt{\\ln x}}, \\quad 1 < a < e$.",
      options: ["$2\\sqrt{\\ln a} - 2$", "$\\sqrt{\\ln a} - 1$", "$1 - \\sqrt{\\ln a}$", "$2 - 2\\sqrt{\\ln a}$"],
      correctIndex: 3,
      solution: "$\\int_a^e (\\ln x)^{-1/2}\\,d(\\ln x) = \\left[2\\sqrt{\\ln x}\\right]_a^e = 2 - 2\\sqrt{\\ln a}$."
    },
    {
      id: "c2_42", num: 42, category: "ch2", subtopic: "ch2_calc", tag: "Chương 2 • Tính TPSR", groupId: "c2_g41_42",
      prompt: "Tính $I$.",
      options: ["$I = 1$", "$I = -1$", "$I = 2$", "$I = -2$"],
      correctIndex: 2,
      solution: "Khi $a \\to 1^+$, $\\ln a \\to 0 \\Rightarrow I = 2$."
    },

    // Định tham số để tích phân hội tụ (43-82)
    {
      id: "c2_43", num: 43, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g43_44",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_3^{+\\infty} \\frac{x^\\alpha}{x^3}\\,dx$",
        "$\\int_3^{+\\infty} \\frac{x^\\alpha}{x}\\,dx$",
        "$\\int_3^{+\\infty} \\frac{x^\\alpha}{x^2}\\,dx$",
        "$\\int_3^{+\\infty} \\frac{x^\\alpha}{\\sqrt{x^3}}\\,dx$"
      ],
      correctIndex: 3,
      solution: "Khi $x \\to +\\infty$, $\\sqrt{x(x-1)(x-2)} \\sim \\sqrt{x^3}$, nên $I$ cùng tính hội tụ với $\\int_3^{+\\infty} \\frac{x^\\alpha}{\\sqrt{x^3}}\\,dx$."
    },
    {
      id: "c2_44", num: 44, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g43_44",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 2$", "$\\alpha < \\frac{1}{2}$", "$\\alpha < -\\frac{1}{2}$", "$\\alpha < 0$"],
      correctIndex: 1,
      solution: "$\\int_3^{+\\infty} \\frac{dx}{x^{\\frac{3}{2} - \\alpha}}$ hội tụ khi và chỉ khi $\\frac{3}{2} - \\alpha > 1 \\iff \\alpha < \\frac{1}{2}$."
    },
    {
      id: "c2_45", num: 45, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g45_46",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_3^{+\\infty} \\frac{3x}{x^\\alpha}\\,dx$",
        "$\\int_3^{+\\infty} \\frac{5}{x^\\alpha}\\,dx$",
        "$\\int_3^{+\\infty} \\frac{x^3}{x^\\alpha}\\,dx$",
        "$\\int_3^{+\\infty} \\frac{3x}{4x^3}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Khi $x \\to +\\infty$, tử số $\\sim x^3$; do $\\alpha > 3$ nên mẫu số $\\sim x^\\alpha$. Vậy $I$ cùng tính hội tụ với $\\int_3^{+\\infty} \\frac{x^3}{x^\\alpha}\\,dx$."
    },
    {
      id: "c2_46", num: 46, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g45_46",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\forall \\alpha \\in \\mathbb{R}$", "$\\alpha > 2$", "$\\alpha > 3$", "$\\alpha > 4$"],
      correctIndex: 3,
      solution: "$\\int_3^{+\\infty} \\frac{dx}{x^{\\alpha - 3}}$ hội tụ khi và chỉ khi $\\alpha - 3 > 1 \\iff \\alpha > 4$ (Phụ lục A gốc in nhầm C)."
    },
    {
      id: "c2_47", num: 47, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g47_48",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x^6}{x^\\alpha}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^3}{x^5}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^6}{x^5}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^3}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 0,
      solution: "Khi $x \\to +\\infty$, $(x^2 - 3x + 5)^3 \\sim (x^2)^3 = x^6$; do $\\alpha > 5$ nên mẫu số $\\sim x^\\alpha$. Vậy dùng $\\int_1^{+\\infty} \\frac{x^6}{x^\\alpha}\\,dx$."
    },
    {
      id: "c2_48", num: 48, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g47_48",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\forall \\alpha \\in \\mathbb{R}$", "$\\alpha > 4$", "$\\alpha > 7$", "$\\nexists \\alpha$"],
      correctIndex: 2,
      solution: "$\\int_1^{+\\infty} \\frac{dx}{x^{\\alpha - 6}}$ hội tụ khi và chỉ khi $\\alpha - 6 > 1 \\iff \\alpha > 7$."
    },
    {
      id: "c2_49", num: 49, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g49_50",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x^2\\sqrt{x}}{x^{3\\alpha}}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^5}{x^\\alpha}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^5}{x^{3\\alpha}}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^2\\sqrt{x}}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Tử số $\\sim (x^{5/2})^2 = x^5$; do $\\alpha > \\frac{3}{2}$ nên mẫu số $\\sim (x^\\alpha)^3 = x^{3\\alpha}$. Vậy $I$ cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{x^5}{x^{3\\alpha}}\\,dx$."
    },
    {
      id: "c2_50", num: 50, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g49_50",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha > 2$", "$\\alpha > 6$", "$\\alpha > \\frac{7}{2}$", "$\\alpha > \\frac{7}{6}$"],
      correctIndex: 0,
      solution: "$\\int_1^{+\\infty} \\frac{dx}{x^{3\\alpha - 5}}$ hội tụ $\\iff 3\\alpha - 5 > 1 \\iff \\alpha > 2$."
    },
    {
      id: "c2_51", num: 51, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g51_52",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{3x}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^5}{x^{3\\alpha}}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^2\\sqrt{x}}{x^{3\\alpha}}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^5}{x^3}\\,dx$"
      ],
      correctIndex: 1,
      solution: "Khi $x \\to +\\infty$, tử số $\\sim x^5$ và mẫu số $\\sim (x^3)^\\alpha = x^{3\\alpha}$."
    },
    {
      id: "c2_52", num: 52, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g51_52",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\nexists \\alpha$", "$\\alpha > \\frac{7}{6}$", "$\\forall \\alpha \\in \\mathbb{R}$", "$\\alpha > 2$"],
      correctIndex: 3,
      solution: "$\\int_1^{+\\infty} \\frac{dx}{x^{3\\alpha - 5}}$ hội tụ $\\iff 3\\alpha - 5 > 1 \\iff \\alpha > 2$."
    },
    {
      id: "c2_53", num: 53, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g53_54",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x^{\\alpha + 1}}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x\\sqrt{x}}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^{\\alpha + 1}}{x\\sqrt{x}}\\,dx$"
      ],
      correctIndex: 0,
      solution: "Khi $x \\to +\\infty$, tử số $x^\\alpha(3x+1) \\sim 3x^{\\alpha+1}$ và mẫu số $\\sim x^3$, nên $I$ cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{x^{\\alpha+1}}{x^3}\\,dx$."
    },
    {
      id: "c2_54", num: 54, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g53_54",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < \\frac{1}{2}$", "$\\alpha < 1$", "$\\alpha < 2$", "$\\alpha < \\frac{-1}{2}$"],
      correctIndex: 1,
      solution: "$\\int_1^{+\\infty} \\frac{dx}{x^{2 - \\alpha}}$ hội tụ $\\iff 2 - \\alpha > 1 \\iff \\alpha < 1$."
    },
    {
      id: "c2_55", num: 55, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g55_56",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^2}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x}{x^2}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Vì $\\alpha > 1$ nên khi $x \\to +\\infty$, $x^\\alpha + x \\sim x^\\alpha$ và mẫu số $\\sim 4x^3$, suy ra cùng tính hội tụ với $\\int_1^{+\\infty} \\frac{x^\\alpha}{x^3}\\,dx$."
    },
    {
      id: "c2_56", num: 56, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g55_56",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha > 2$", "$\\alpha > 1$", "$1 < \\alpha < 2$", "$\\nexists \\alpha$"],
      correctIndex: 2,
      solution: "Điều kiện hội tụ $3 - \\alpha > 1 \\iff \\alpha < 2$. Kết hợp với giả thiết $\\alpha > 1$ ta được $1 < \\alpha < 2$."
    },
    {
      id: "c2_57", num: 57, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g57_58",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^8}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{\\ln^5 x}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^5}\\,dx$"
      ],
      correctIndex: 0,
      solution: "Khi $x \\to +\\infty$, $x^3$ tăng nhanh hơn $\\ln^5 x$ nên $x^3 + \\ln^5 x \\sim x^3$."
    },
    {
      id: "c2_58", num: 58, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g57_58",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\nexists \\alpha$", "$\\alpha < 7$", "$\\alpha < 4$", "$\\alpha < 2$"],
      correctIndex: 3,
      solution: "$\\int_1^{+\\infty} \\frac{dx}{x^{3 - \\alpha}}$ hội tụ $\\iff 3 - \\alpha > 1 \\iff \\alpha < 2$."
    },
    {
      id: "c2_59", num: 59, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g59_60",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^3}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{\\ln^4 x}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^4}\\,dx$",
        "$\\int_1^{+\\infty} \\frac{x^\\alpha}{x^7}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Khi $x \\to +\\infty$, $(\\ln x + x)^4 \\sim x^4$ trội hơn $x^3$, nên mẫu số $\\sim x^4$."
    },
    {
      id: "c2_60", num: 60, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g59_60",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 4$", "$\\alpha < 6$", "$\\alpha < 2$", "$\\alpha < 3$"],
      correctIndex: 3,
      solution: "$\\int_1^{+\\infty} \\frac{dx}{x^{4 - \\alpha}}$ hội tụ $\\iff 4 - \\alpha > 1 \\iff \\alpha < 3$."
    },
    {
      id: "c2_61", num: 61, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g61_62",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x^\\alpha}{\\sqrt{x^3}}\\,dx$",
        "$\\int_0^1 \\frac{x^\\alpha}{\\sqrt{x}}\\,dx$",
        "$\\int_0^1 \\frac{x^\\alpha}{x}\\,dx$",
        "$\\int_0^1 \\frac{x^\\alpha}{\\sqrt{2 + x}}\\,dx$"
      ],
      correctIndex: 1,
      solution: "Điểm bất thường là $x = 0$. Khi $x \\to 0^+$, $(x+1)(2+x) \\to 2$ nên mẫu số $\\sim \\sqrt{2x}$, suy ra cùng tính hội tụ với $\\int_0^1 \\frac{x^\\alpha}{\\sqrt{x}}\\,dx$."
    },
    {
      id: "c2_62", num: 62, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g61_62",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < -\\frac{1}{2}$", "$\\alpha < \\frac{1}{2}$", "$\\alpha > -\\frac{1}{2}$", "$\\alpha > \\frac{1}{2}$"],
      correctIndex: 2,
      solution: "$\\int_0^1 \\frac{dx}{x^{\\frac{1}{2} - \\alpha}}$ hội tụ $\\iff \\frac{1}{2} - \\alpha < 1 \\iff \\alpha > -\\frac{1}{2}$."
    },
    {
      id: "c2_63", num: 63, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g63_64",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x}{\\sqrt{x^{\\alpha + 2}}}\\,dx$",
        "$\\int_0^1 \\frac{x}{\\sqrt{x^{\\alpha + 1}}}\\,dx$",
        "$\\int_0^1 \\frac{x}{\\sqrt{x^\\alpha}}\\,dx$",
        "$\\int_0^1 \\frac{x}{\\sqrt{x^{\\alpha + 3}}}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Trên $[0, 1]$, chỉ có thể có điểm bất thường tại $x = 0$ (vì $x = 2 \\notin [0,1]$). Khi $x \\to 0^+$, $(x+1)(2-x) \\to 2$, nên mẫu số $\\sim \\sqrt{2x^\\alpha}$."
    },
    {
      id: "c2_64", num: 64, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g63_64",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 1$", "$\\alpha < 2$", "$\\alpha < 3$", "$\\alpha < 4$"],
      correctIndex: 3,
      solution: "$\\int_0^1 \\frac{dx}{x^{\\frac{\\alpha}{2} - 1}}$ hội tụ $\\iff \\frac{\\alpha}{2} - 1 < 1 \\iff \\alpha < 4$."
    },
    {
      id: "c2_65", num: 65, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g65_66",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x^2}{\\sqrt{x^{\\alpha + 2}}}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{\\sqrt{x^{\\alpha + 1}}}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{\\sqrt{x^\\alpha}}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{\\sqrt{x^{\\alpha + 3}}}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Khi $x \\to 0^+$, $(x+1)(2-x) \\to 2$, suy ra cùng tính hội tụ với $\\int_0^1 \\frac{x^2}{\\sqrt{x^\\alpha}}\\,dx$."
    },
    {
      id: "c2_66", num: 66, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g65_66",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 6$", "$\\alpha < 3$", "$\\alpha < 5$", "$\\alpha < 4$"],
      correctIndex: 0,
      solution: "$\\int_0^1 \\frac{dx}{x^{\\frac{\\alpha}{2} - 2}}$ hội tụ $\\iff \\frac{\\alpha}{2} - 2 < 1 \\iff \\alpha < 6$."
    },
    {
      id: "c2_67", num: 67, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g67_68",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^2 \\frac{2^\\alpha}{\\sqrt{x^3}}\\,dx$",
        "$\\int_1^2 \\frac{2^\\alpha}{\\sqrt{(2 - x)^3}}\\,dx$",
        "$\\int_1^2 \\frac{x^\\alpha}{\\sqrt{2 - x}}\\,dx$",
        "$\\int_1^2 \\frac{2^\\alpha}{\\sqrt{2 - x}}\\,dx$"
      ],
      correctIndex: 3,
      solution: "Điểm bất thường trên $[1, 2]$ là $x = 2$. Khi $x \\to 2^-$, $x^\\alpha \\to 2^\\alpha$ và $x(x+1) \\to 6$, nên tích phân cùng tính hội tụ với $\\int_1^2 \\frac{2^\\alpha}{\\sqrt{2 - x}}\\,dx$."
    },
    {
      id: "c2_68", num: 68, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g67_68",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < -1$", "$\\alpha < \\frac{1}{2}$", "$\\alpha > \\frac{1}{2}$", "$\\alpha$ tùy ý"],
      correctIndex: 3,
      solution: "Tích phân $\\int_1^2 \\frac{2^\\alpha}{\\sqrt{2-x}}\\,dx$ có số mũ $\\frac{1}{2} < 1$ luôn hội tụ với mọi $\\alpha \\in \\mathbb{R}$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_69", num: 69, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g69_70",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_1^2 \\frac{(2 - x)^\\alpha}{\\sqrt{x^3}}\\,dx$",
        "$\\int_1^2 \\frac{1}{\\sqrt{x + 1}}\\,dx$",
        "$\\int_1^2 \\frac{x^\\alpha}{x}\\,dx$",
        "$\\int_1^2 \\frac{(2 - x)^\\alpha}{\\sqrt{2 - x}}\\,dx$"
      ],
      correctIndex: 3,
      solution: "Điểm bất thường là $x = 2$. Khi $x \\to 2^-$, $\\sqrt{x(x+1)} \\to \\sqrt{6}$, nên $I$ cùng tính hội tụ với $\\int_1^2 \\frac{(2-x)^\\alpha}{\\sqrt{2-x}}\\,dx$."
    },
    {
      id: "c2_70", num: 70, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g69_70",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 0$", "$\\alpha < -\\frac{1}{2}$", "$\\alpha > -\\frac{1}{2}$", "$\\alpha$ tùy ý"],
      correctIndex: 2,
      solution: "$\\int_1^2 \\frac{dx}{(2-x)^{\\frac{1}{2} - \\alpha}}$ hội tụ $\\iff \\frac{1}{2} - \\alpha < 1 \\iff \\alpha > -\\frac{1}{2}$."
    },
    {
      id: "c2_71", num: 71, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g71_72",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{x^2}{x^\\alpha}\\,dx$",
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{1}{x^\\alpha}\\,dx$",
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{x}{x^\\alpha}\\,dx$",
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{x^3}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 1,
      solution: "Khi $x \\to 0^+$, $\\cos x + \\sin x \\to 1$ và $\\sin^\\alpha x \\sim x^\\alpha$. Vậy $I$ cùng tính hội tụ với $\\int_0^{\\pi/2} \\frac{1}{x^\\alpha}\\,dx$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_72", num: 72, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g71_72",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 1$", "$\\alpha < 3$", "$\\alpha < 2$", "$\\alpha < 4$"],
      correctIndex: 0,
      solution: "$\\int_0^{\\pi/2} \\frac{dx}{x^\\alpha}$ hội tụ $\\iff \\alpha < 1$."
    },
    {
      id: "c2_73", num: 73, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g73_74",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{1}{\\sqrt[3]{x^\\alpha}}\\,dx$",
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{x}{\\sqrt[3]{x^\\alpha}}\\,dx$",
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{x^2}{\\sqrt[3]{x^\\alpha}}\\,dx$",
        "$\\int_0^{\\frac{\\pi}{2}} \\frac{x^3}{\\sqrt[3]{x^\\alpha}}\\,dx$"
      ],
      correctIndex: 0,
      solution: "Khi $x \\to 0^+$, $\\cos x + \\sin x \\to 1$ và $\\sqrt[3]{\\sin^\\alpha x} \\sim \\sqrt[3]{x^\\alpha}$."
    },
    {
      id: "c2_74", num: 74, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g73_74",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 6$", "$\\alpha < 12$", "$\\alpha < 9$", "$\\alpha < 3$"],
      correctIndex: 3,
      solution: "$\\int_0^{\\pi/2} \\frac{dx}{x^{\\alpha/3}}$ hội tụ $\\iff \\frac{\\alpha}{3} < 1 \\iff \\alpha < 3$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_75", num: 75, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g75_76",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^3}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{1}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 2,
      solution: "Khi $x \\to 0^+$, $1 - \\cos x \\sim \\frac{x^2}{2}$, nên $I$ cùng tính hội tụ với $\\int_0^1 \\frac{x^2}{x^\\alpha}\\,dx$."
    },
    {
      id: "c2_76", num: 76, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g75_76",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 2$", "$\\alpha < 3$", "$\\alpha < 4$", "$\\alpha < 1$"],
      correctIndex: 1,
      solution: "$\\int_0^1 \\frac{dx}{x^{\\alpha - 2}}$ hội tụ $\\iff \\alpha - 2 < 1 \\iff \\alpha < 3$."
    },
    {
      id: "c2_77", num: 77, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g77_78",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^3}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{1}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 0,
      solution: "Khi $x \\to 0^+$, $\\sin x \\sim x$, nên $I$ cùng tính hội tụ với $\\int_0^1 \\frac{x}{x^\\alpha}\\,dx$."
    },
    {
      id: "c2_78", num: 78, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g77_78",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 1$", "$\\alpha < 2$", "$\\alpha < 3$", "$\\alpha < 4$"],
      correctIndex: 1,
      solution: "$\\int_0^1 \\frac{dx}{x^{\\alpha - 1}}$ hội tụ $\\iff \\alpha - 1 < 1 \\iff \\alpha < 2$."
    },
    {
      id: "c2_79", num: 79, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g79_80",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^3}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{1}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 3,
      solution: "Khi $x \\to 0^+$ (vì $\\alpha > 0$), $\\ln(1 + x^\\alpha) \\sim x^\\alpha$, nên $I$ cùng tính hội tụ với $\\int_0^1 \\frac{1}{x^\\alpha}\\,dx$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c2_80", num: 80, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g79_80",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$0 < \\alpha < 3$", "$0 < \\alpha < 2$", "$0 < \\alpha < 1$", "$0 < \\alpha < 4$"],
      correctIndex: 2,
      solution: "$\\int_0^1 \\frac{dx}{x^\\alpha}$ hội tụ $\\iff \\alpha < 1$. Kết hợp $\\alpha > 0$ ta được $0 < \\alpha < 1$."
    },
    {
      id: "c2_81", num: 81, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g81_82",
      prompt: "Tích phân $I$ cùng tính hội tụ với tích phân nào sau đây?",
      options: [
        "$\\int_0^1 \\frac{x}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^3}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{x^2}{x^\\alpha}\\,dx$",
        "$\\int_0^1 \\frac{1}{x^\\alpha}\\,dx$"
      ],
      correctIndex: 1,
      solution: "Khi $x \\to 0^+$, $\\ln(\\tan x + 1) \\sim \\tan x \\sim x$, nên $I$ cùng tính hội tụ với $\\int_0^1 \\frac{x^3}{x^\\alpha}\\,dx$."
    },
    {
      id: "c2_82", num: 82, category: "ch2", subtopic: "ch2_conv", tag: "Chương 2 • Hội tụ TPSR", groupId: "c2_g81_82",
      prompt: "Tìm tất cả giá trị của $\\alpha$ để $I$ hội tụ.",
      options: ["$\\alpha < 2$", "$\\alpha < 3$", "$\\alpha < 4$", "$\\alpha < 1$"],
      correctIndex: 2,
      solution: "$\\int_0^1 \\frac{dx}{x^{\\alpha - 3}}$ hội tụ $\\iff \\alpha - 3 < 1 \\iff \\alpha < 4$."
    },

    // ==================== CHƯƠNG 3: CHUỖI SỐ (82 CÂU) ====================
    {
      id: "c3_1", num: 1, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho chuỗi số dương $\\sum_{n=1}^{+\\infty} u_n$. Giả sử $\\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} = D$. Trong điều kiện nào sau đây chuỗi trên hội tụ?",
      options: ["$0 < D < 2$", "$D < 1$", "$D \\le 1$", "$D > 1$"],
      correctIndex: 1,
      solution: "Theo tiêu chuẩn D'Alembert, chuỗi số dương hội tụ khi $D < 1$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_2", num: 2, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\frac{1}{n^\\alpha}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha \\le 1$", "$\\alpha > 1$", "$\\alpha \\ge 1$", "$\\alpha < 1$"],
      correctIndex: 1,
      solution: "Chuỗi Riemann $\\sum_{n=1}^{+\\infty} \\frac{1}{n^\\alpha}$ hội tụ khi và chỉ khi $\\alpha > 1$."
    },
    {
      id: "c3_3", num: 3, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho chuỗi dương $\\sum_{n=1}^{+\\infty} u_n$. Khẳng định nào sau đây đúng?",
      options: [
        "Nếu $\\lim_{n\\to +\\infty} \\sqrt[n]{u_n} < 1$ thì chuỗi hội tụ.",
        "Nếu $\\lim_{n\\to +\\infty} \\frac{u_{n+1}}{u_n} > 1$ thì chuỗi phân kỳ.",
        "Nếu $\\lim_{n\\to +\\infty} \\frac{u_{n+1}}{u_n} < 1$ thì chuỗi hội tụ.",
        "Các khẳng định còn lại đều đúng"
      ],
      correctIndex: 3,
      solution: "Cả 3 khẳng định A (tiêu chuẩn Cauchy), B và C (tiêu chuẩn D'Alembert) đều đúng."
    },
    {
      id: "c3_4", num: 4, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho chuỗi số dương $\\sum_{n=1}^{+\\infty} u_n$. Giả sử $\\lim_{n\\to\\infty} \\sqrt[n]{u_n} = C$. Trong điều kiện nào sau đây chuỗi trên hội tụ?",
      options: ["$0 < C < 2$", "$C < 1$", "$C \\le 1$", "$C > 1$"],
      correctIndex: 1,
      solution: "Theo tiêu chuẩn Cauchy, chuỗi số dương hội tụ khi $C < 1$."
    },
    {
      id: "c3_5", num: 5, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho hai chuỗi số dương $\\sum_{n=1}^{+\\infty} u_n$ và $\\sum_{n=1}^{+\\infty} v_n$ thỏa: $u_n \\le v_n$ với mọi $n$. Mệnh đề nào sau đây đúng?",
      options: [
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ hội tụ thì $\\sum_{n=1}^{+\\infty} v_n$ cũng hội tụ.",
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ phân kỳ thì $\\sum_{n=1}^{+\\infty} v_n$ cũng phân kỳ.",
        "$\\sum_{n=1}^{+\\infty} u_n$ hội tụ khi và chỉ khi $\\sum_{n=1}^{+\\infty} v_n$ hội tụ.",
        "Các mệnh đề trên đều sai."
      ],
      correctIndex: 1,
      solution: "Theo tiêu chuẩn so sánh trực tiếp: với $0 < u_n \\le v_n$, chuỗi nhỏ phân kỳ thì chuỗi lớn phân kỳ."
    },
    {
      id: "c3_6", num: 6, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho hai chuỗi số dương: $\\sum_{n=1}^{+\\infty} u_n$ và $\\sum_{n=1}^{+\\infty} v_n$ thỏa điều kiện $\\lim_{n\\to +\\infty} \\frac{u_n}{v_n} = k \\in \\mathbb{R}$. Tất cả giá trị của $k$ để hai chuỗi này cùng hội tụ hoặc cùng phân kỳ là",
      options: ["$k < 1$", "$k > 0$", "$k < 2$", "$k < 3$"],
      correctIndex: 1,
      solution: "Theo tiêu chuẩn so sánh giới hạn, khi $0 < k < +\\infty$ thì hai chuỗi có cùng tính chất hội tụ."
    },
    {
      id: "c3_7", num: 7, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho hai chuỗi số dương: $\\sum_{n=1}^{+\\infty} u_n$ và $\\sum_{n=1}^{+\\infty} v_n$ thỏa điều kiện $\\lim_{n\\to +\\infty} \\frac{u_n}{v_n} = 0$. Mệnh đề nào sau đây đúng?",
      options: [
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ hội tụ thì $\\sum_{n=1}^{+\\infty} v_n$ hội tụ.",
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ phân kỳ thì $\\sum_{n=1}^{+\\infty} v_n$ phân kỳ.",
        "$\\sum_{n=1}^{+\\infty} u_n$ hội tụ khi và chỉ khi $\\sum_{n=1}^{+\\infty} v_n$ hội tụ.",
        "Các mệnh đề trên đều sai."
      ],
      correctIndex: 1,
      solution: "Vì $\\lim \\frac{u_n}{v_n} = 0$ nên với $n$ đủ lớn ta có $u_n \\le v_n$. Do đó nếu $\\sum u_n$ phân kỳ thì $\\sum v_n$ phân kỳ."
    },
    {
      id: "c3_8", num: 8, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho hai chuỗi số dương: $\\sum_{n=1}^{+\\infty} u_n$ và $\\sum_{n=1}^{+\\infty} v_n$ thỏa điều kiện $\\lim_{n\\to +\\infty} \\frac{u_n}{v_n} = +\\infty$. Mệnh đề nào sau đây đúng?",
      options: [
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ hội tụ thì $\\sum_{n=1}^{+\\infty} v_n$ hội tụ.",
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ phân kỳ thì $\\sum_{n=1}^{+\\infty} v_n$ phân kỳ.",
        "$\\sum_{n=1}^{+\\infty} u_n$ hội tụ khi và chỉ khi $\\sum_{n=1}^{+\\infty} v_n$ hội tụ.",
        "Các mệnh đề trên đều sai."
      ],
      correctIndex: 0,
      solution: "Vì $\\lim \\frac{u_n}{v_n} = +\\infty$ nên với $n$ đủ lớn ta có $u_n \\ge v_n$. Do đó nếu $\\sum u_n$ hội tụ thì $\\sum v_n$ hội tụ."
    },
    {
      id: "c3_9", num: 9, category: "ch3", subtopic: "ch3_theory", tag: "Chương 3 • Lý thuyết", groupId: null,
      prompt: "Cho chuỗi $\\sum_{n=1}^{+\\infty} u_n$. Mệnh đề nào sau đây đúng?",
      options: [
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ hội tụ thì $\\lim_{n\\to +\\infty} u_n = 0$.",
        "Nếu $\\lim_{n\\to +\\infty} u_n = 0$ thì $\\sum_{n=1}^{+\\infty} u_n$ hội tụ.",
        "Nếu $\\sum_{n=1}^{+\\infty} u_n$ phân kỳ thì $\\lim_{n\\to +\\infty} u_n = 0$.",
        "Nếu $\\lim_{n\\to +\\infty} u_n = 0$ thì $\\sum_{n=1}^{+\\infty} u_n$ phân kỳ."
      ],
      correctIndex: 0,
      solution: "Điều kiện cần để chuỗi hội tụ là $\\lim_{n\\to +\\infty} u_n = 0$ (chiều đảo không đúng)."
    },

    // Tính tổng riêng phần (10-25)
    {
      id: "c3_10", num: 10, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g10_11",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$S_n = 1 - \\left(\\frac{2}{3}\\right)^n$",
        "$S_n = \\frac{2}{3} - \\left(\\frac{2}{3}\\right)^n$",
        "$S_n = 3\\left[1 - \\left(\\frac{2}{3}\\right)^n\\right]$",
        "$S_n = 2\\left[1 - \\left(\\frac{2}{3}\\right)^n\\right]$"
      ],
      correctIndex: 3,
      solution: "Cấp số nhân có $u_1 = \\frac{2}{3},\\; q = \\frac{2}{3}$: $S_n = \\frac{2}{3}\\cdot\\frac{1 - (2/3)^n}{1 - 2/3} = 2\\left[1 - \\left(\\frac{2}{3}\\right)^n\\right]$."
    },
    {
      id: "c3_11", num: 11, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g10_11",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = 1$", "$S = 2$", "$S = 3$", "$S = \\frac{2}{3}$"],
      correctIndex: 1,
      solution: "$S = \\lim_{n\\to\\infty} S_n = 2(1 - 0) = 2$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_12", num: 12, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g12_13",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = 3\\left[1 - \\left(\\frac{2}{3}\\right)^n\\right]$",
        "$S_n = 1 - \\left(\\frac{2}{3}\\right)^n$",
        "$S_n = 2\\left[1 - \\left(\\frac{2}{3}\\right)^n\\right]$",
        "$S_n = \\frac{2}{3} - \\left(\\frac{2}{3}\\right)^n$"
      ],
      correctIndex: 0,
      solution: "Cấp số nhân có $u_1 = 1,\\; q = \\frac{2}{3}$: $S_n = \\frac{1 - (2/3)^n}{1 - 2/3} = 3\\left[1 - \\left(\\frac{2}{3}\\right)^n\\right]$."
    },
    {
      id: "c3_13", num: 13, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g12_13",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = 1$", "$S = 2$", "$S = 3$", "$S = \\frac{2}{3}$"],
      correctIndex: 2,
      solution: "$S = \\lim_{n\\to\\infty} S_n = 3$."
    },
    {
      id: "c3_14", num: 14, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g14_15",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = \\frac{3}{2}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{2}{5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{2}{3}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{1}{5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$"
      ],
      correctIndex: 0,
      solution: "$u_1 = \\frac{3}{5},\\; q = \\frac{3}{5} \\Rightarrow S_n = \\frac{3/5}{2/5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right] = \\frac{3}{2}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$ (Phụ lục A gốc in nhầm C)."
    },
    {
      id: "c3_15", num: 15, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g14_15",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = \\frac{3}{2}$", "$S = \\frac{1}{5}$", "$S = \\frac{2}{3}$", "$S = \\frac{2}{5}$"],
      correctIndex: 0,
      solution: "$S = \\lim_{n\\to\\infty} S_n = \\frac{3}{2}$ (Phụ lục A gốc in nhầm C)."
    },
    {
      id: "c3_16", num: 16, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g16_17",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = \\frac{5}{3}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{5}{2}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = 5\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$",
        "$S_n = \\frac{6}{5}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$"
      ],
      correctIndex: 1,
      solution: "$u_1 = 1,\\; q = \\frac{3}{5} \\Rightarrow S_n = \\frac{1 - (3/5)^n}{1 - 3/5} = \\frac{5}{2}\\left[1 - \\left(\\frac{3}{5}\\right)^n\\right]$."
    },
    {
      id: "c3_17", num: 17, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g16_17",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = \\frac{5}{3}$", "$S = 5$", "$S = \\frac{6}{5}$", "$S = \\frac{5}{2}$"],
      correctIndex: 3,
      solution: "$S = \\lim_{n\\to\\infty} S_n = \\frac{5}{2}$."
    },
    {
      id: "c3_18", num: 18, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g18_19",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = 4\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$",
        "$S_n = \\frac{1}{3}\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$",
        "$S_n = \\frac{1}{4}\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$",
        "$S_n = 4\\left[1 - \\left(\\frac{4}{3}\\right)^n\\right]$"
      ],
      correctIndex: 0,
      solution: "$u_1 = \\frac{4}{3},\\; q = \\frac{4}{3} \\Rightarrow S_n = \\frac{4}{3}\\cdot\\frac{(4/3)^n - 1}{4/3 - 1} = 4\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right]$."
    },
    {
      id: "c3_19", num: 19, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g18_19",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = +\\infty$", "$S = 4$", "$S = \\frac{1}{3}$", "$S = \\frac{1}{4}$"],
      correctIndex: 0,
      solution: "$S = \\lim_{n\\to\\infty} 4\\left[\\left(\\frac{4}{3}\\right)^n - 1\\right] = +\\infty$."
    },
    {
      id: "c3_20", num: 20, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g20_21",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = \\frac{1}{2}\\left(1 - \\frac{1}{2n + 1}\\right)$",
        "$S_n = 1 - \\frac{1}{2n + 1}$",
        "$S_n = \\frac{1}{3}\\left(1 - \\frac{1}{2n + 1}\\right)$",
        "$S_n = 2 - \\frac{1}{2n - 1}$"
      ],
      correctIndex: 0,
      solution: "Tách $\\frac{1}{(2k - 1)(2k + 1)} = \\frac{1}{2}\\left(\\frac{1}{2k - 1} - \\frac{1}{2k + 1}\\right)$. Cộng rút gọn liên tiếp được $S_n = \\frac{1}{2}\\left(1 - \\frac{1}{2n + 1}\\right)$."
    },
    {
      id: "c3_21", num: 21, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g20_21",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = \\frac{1}{3}$", "$S = 1$", "$S = \\frac{1}{2}$", "$S = 2$"],
      correctIndex: 2,
      solution: "$S = \\lim_{n\\to\\infty} \\frac{1}{2}\\left(1 - \\frac{1}{2n + 1}\\right) = \\frac{1}{2}$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_22", num: 22, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g22_23",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = \\frac{1}{3}\\left(1 - \\frac{1}{3n + 1}\\right)$",
        "$S_n = 1 - \\frac{1}{3n + 1}$",
        "$S_n = \\frac{2}{3}\\left(1 - \\frac{1}{3n + 1}\\right)$",
        "$S_n = \\frac{4}{3}\\left[1 - \\frac{1}{(3n - 2)(3n + 1)}\\right]$"
      ],
      correctIndex: 0,
      solution: "Tách $\\frac{1}{(3k - 2)(3k + 1)} = \\frac{1}{3}\\left(\\frac{1}{3k - 2} - \\frac{1}{3k + 1}\\right) \\Rightarrow S_n = \\frac{1}{3}\\left(1 - \\frac{1}{3n + 1}\\right)$."
    },
    {
      id: "c3_23", num: 23, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g22_23",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = \\frac{2}{3}$", "$S = 1$", "$S = \\frac{1}{3}$", "$S = \\frac{4}{3}$"],
      correctIndex: 2,
      solution: "$S = \\lim_{n\\to\\infty} \\frac{1}{3}\\left(1 - \\frac{1}{3n + 1}\\right) = \\frac{1}{3}$ (Phụ lục A gốc in nhầm B)."
    },
    {
      id: "c3_24", num: 24, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g24_25",
      prompt: "Chọn khẳng định đúng",
      options: [
        "$S_n = \\frac{1}{2}\\left(1 - \\frac{1}{n + 1}\\right)$",
        "$S_n = 1 - \\frac{1}{n + 1}$",
        "$S_n = 2 + \\frac{1}{n + 1}$",
        "$S_n = \\frac{2}{3}\\left[1 + \\frac{1}{n + 1}\\right]$"
      ],
      correctIndex: 1,
      solution: "Tách $\\frac{1}{k(k + 1)} = \\frac{1}{k} - \\frac{1}{k + 1} \\Rightarrow S_n = 1 - \\frac{1}{n + 1}$."
    },
    {
      id: "c3_25", num: 25, category: "ch3", subtopic: "ch3_partial", tag: "Chương 3 • Tổng riêng phần", groupId: "c3_g24_25",
      prompt: "Tổng của chuỗi đã cho là",
      options: ["$S = \\frac{1}{2}$", "$S = \\frac{2}{3}$", "$S = 1$", "$S = 2$"],
      correctIndex: 2,
      solution: "$S = \\lim_{n\\to\\infty} \\left(1 - \\frac{1}{n + 1}\\right) = 1$."
    },

    // Xét tính hội tụ của chuỗi dương (26-37)
    {
      id: "c3_26", num: 26, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Bằng cách so sánh với chuỗi $\\sum_{n=1}^{+\\infty} \\frac{1}{n^\\alpha}$, mệnh đề nào sau đây đúng nhất?",
      options: [
        "$\\sum_{n=1}^{+\\infty} \\frac{n + 1}{n^2 + 3}$ hội tụ.",
        "$\\sum_{n=1}^{+\\infty} \\frac{2n + 1}{5n^2 + 3}$ hội tụ.",
        "$\\sum_{n=1}^{+\\infty} \\frac{n + 1}{n(\\sqrt{n^3} + 2)}$ hội tụ.",
        "$\\sum_{n=1}^{+\\infty} \\frac{7n + 3}{n(\\sqrt{n^5} + 1)}$ phân kỳ."
      ],
      correctIndex: 2,
      solution: "Ở C: $\\frac{n+1}{n(\\sqrt{n^3}+2)} \\sim \\frac{1}{n^{3/2}}$ có $\\alpha = \\frac{3}{2} > 1$ nên hội tụ (đúng). Các chuỗi ở A, B $\\sim \\frac{1}{n}$ (phân kỳ), còn D $\\sim \\frac{7}{n^{5/2}}$ (hội tụ)."
    },
    {
      id: "c3_27", num: 27, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Bằng cách so sánh với chuỗi $\\sum_{n=1}^{+\\infty} \\frac{1}{n^\\alpha}$, mệnh đề nào sau đây đúng nhất?",
      options: [
        "$\\sum_{n=1}^{+\\infty} \\frac{n + 1}{n^2 + \\ln n}$ hội tụ.",
        "$\\sum_{n=1}^{+\\infty} \\frac{2n + 1}{5n^2 + 3}$ hội tụ.",
        "$\\sum_{n=1}^{+\\infty} \\frac{n + 1}{n(\\sqrt{n^3} + 5)}$ phân kỳ.",
        "$\\sum_{n=1}^{+\\infty} \\frac{2n + 3}{n^5 + \\ln(n + 1)}$ hội tụ."
      ],
      correctIndex: 3,
      solution: "Ở D: $\\frac{2n+3}{n^5 + \\ln(n+1)} \\sim \\frac{2}{n^4}$ có $\\alpha = 4 > 1$ nên hội tụ (đúng). Ở A, B $\\sim \\frac{1}{n}$ (phân kỳ); C $\\sim \\frac{1}{n^{3/2}}$ (hội tụ)."
    },
    {
      id: "c3_28", num: 28, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{n^2 + 2n}{(3n + 1)n^{\\alpha - 1}}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 3$", "$\\alpha < 3$", "$\\alpha \\ge 3$", "$\\alpha \\le 3$"],
      correctIndex: 0,
      solution: "Số hạng tổng quát $\\sim \\frac{n^2}{3n^\\alpha} = \\frac{1}{3n^{\\alpha - 2}}$. Chuỗi hội tụ khi và chỉ khi $\\alpha - 2 > 1 \\iff \\alpha > 3$."
    },
    {
      id: "c3_29", num: 29, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{n^2 + 2n}{n^3 + n^\\alpha + 1}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 1$", "$\\alpha < 3$", "$\\alpha \\ge 3$", "$\\alpha > 3$"],
      correctIndex: 3,
      solution: "Nếu $\\alpha \\le 3$ thì mẫu $\\sim n^3$ (hoặc $2n^3$) nên $u_n \\sim \\frac{c}{n}$ (phân kỳ). Nếu $\\alpha > 3$ thì $u_n \\sim \\frac{1}{n^{\\alpha - 2}}$ với $\\alpha - 2 > 1$ (hội tụ)."
    },
    {
      id: "c3_30", num: 30, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{n^2 + 2n}{n^4 + n^\\alpha + 1}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 1$", "$\\alpha < 3$", "$\\alpha \\in \\mathbb{R}$", "$\\alpha > 3$"],
      correctIndex: 2,
      solution: "Với mọi $\\alpha \\in \\mathbb{R}$, vì $n^\\alpha > 0$ nên $0 < \\frac{n^2 + 2n}{n^4 + n^\\alpha + 1} \\le \\frac{n^2 + 2n}{n^4} \\sim \\frac{1}{n^2}$ hội tụ. Do đó chuỗi luôn hội tụ với mọi $\\alpha \\in \\mathbb{R}$."
    },
    {
      id: "c3_31", num: 31, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{n^2 + n^\\alpha + 2n}{n^4 + 1}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 1$", "$\\alpha < 3$", "$\\alpha \\in \\mathbb{R}$", "$\\alpha > 3$"],
      correctIndex: 1,
      solution: "Nếu $\\alpha \\le 2$, $u_n \\sim \\frac{c}{n^2}$ (hội tụ). Nếu $\\alpha > 2$, $u_n \\sim \\frac{1}{n^{4 - \\alpha}}$ hội tụ $\\iff 4 - \\alpha > 1 \\iff \\alpha < 3$. Gộp lại: $\\alpha < 3$."
    },
    {
      id: "c3_32", num: 32, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{n^2 + n^\\alpha + 2}{n^3 + 1}$ phân kỳ khi và chỉ khi",
      options: ["$\\alpha > 2$", "$\\alpha < 2$", "$\\alpha \\in \\mathbb{R}$", "$\\nexists \\alpha$"],
      correctIndex: 2,
      solution: "Với mọi $\\alpha \\in \\mathbb{R}$, $n^\\alpha > 0$ nên $u_n > \\frac{n^2}{n^3 + 1} \\sim \\frac{1}{n}$ (phân kỳ). Vậy chuỗi phân kỳ với mọi $\\alpha \\in \\mathbb{R}$ (lưu ý: Phụ lục A gốc nhầm đề hỏi hội tụ thành đáp án D)."
    },
    {
      id: "c3_33", num: 33, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{n^{\\alpha - 1}} + \\frac{2}{n^{3 - \\beta}}\\right)$ hội tụ khi và chỉ khi",
      options: [
        "$\\alpha > 2$ và $\\beta < 3$",
        "$\\alpha > 1$ và $\\beta < 3$",
        "$\\alpha < 2$ và $\\beta > 2$",
        "$\\alpha > 2$ và $\\beta < 2$"
      ],
      correctIndex: 3,
      solution: "Hai số hạng đều dương nên chuỗi tổng hội tụ $\\iff \\alpha - 1 > 1$ và $3 - \\beta > 1 \\iff \\alpha > 2$ và $\\beta < 2$."
    },
    {
      id: "c3_34", num: 34, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left(\\frac{1}{n^{\\alpha - 1}} + 3^n\\right)$ phân kỳ khi và chỉ khi",
      options: ["$\\alpha > 2$", "$\\alpha < 2$", "$\\alpha > 1$", "$\\alpha \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Vì $\\frac{1}{n^{\\alpha - 1}} + 3^n > 3^n \\to +\\infty \\ne 0$ với mọi $\\alpha \\in \\mathbb{R}$, chuỗi luôn phân kỳ với mọi $\\alpha \\in \\mathbb{R}$."
    },
    {
      id: "c3_35", num: 35, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{3}{(q^2 + 1)^n}$ hội tụ khi và chỉ khi",
      options: ["$q > 1$", "$q \\ne 0$", "$-1 < q < 1$", "$0 < q < \\sqrt{2}$"],
      correctIndex: 1,
      solution: "Chuỗi cấp số nhân với công bội $r = \\frac{1}{q^2 + 1} > 0$. Chuỗi hội tụ $\\iff r < 1 \\iff q^2 + 1 > 1 \\iff q \\ne 0$."
    },
    {
      id: "c3_36", num: 36, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{2^n + q^{2n}}{9^n}$ hội tụ khi và chỉ khi",
      options: ["$-3 < q < 3$", "$0 < q < 3$", "$-2 < q < 2$", "$q > 3$"],
      correctIndex: 0,
      solution: "Tách thành $\\sum \\left(\\frac{2}{9}\\right)^n + \\sum \\left(\\frac{q^2}{9}\\right)^n$. Chuỗi thứ nhất luôn hội tụ; chuỗi thứ hai hội tụ $\\iff \\frac{q^2}{9} < 1 \\iff -3 < q < 3$."
    },
    {
      id: "c3_37", num: 37, category: "ch3", subtopic: "ch3_pos", tag: "Chương 3 • Chuỗi số dương", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left((p + 1)^{2n} + q^{2n}\\right)$ hội tụ khi và chỉ khi",
      options: [
        "$0 < p < 2$ và $-1 < q < 1$",
        "$-2 < p < 0$ và $-1 < q < 1$",
        "$-2 < p < 1$ và $0 < q < 1$",
        "$-2 < p < 0$ và $-2 < q < 2$"
      ],
      correctIndex: 1,
      solution: "Hai số hạng đều không âm, nên chuỗi hội tụ $\\iff (p + 1)^2 < 1$ và $q^2 < 1 \\iff -2 < p < 0$ và $-1 < q < 1$."
    },

    // Xét tính hội tụ của chuỗi đan dấu (38-42)
    {
      id: "c3_38", num: 38, category: "ch3", subtopic: "ch3_alt", tag: "Chương 3 • Chuỗi đan dấu", groupId: null,
      prompt: "Xét chuỗi đan dấu $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{3n + 1}$. Mệnh đề nào sau đây đúng nhất?",
      options: [
        "Chuỗi hội tụ tuyệt đối theo tiêu chuẩn d'Alembert.",
        "Chuỗi hội tụ theo tiêu chuẩn Leibniz.",
        "Chuỗi hội tụ tuyệt đối theo tiêu chuẩn Cauchy.",
        "Chuỗi hội tụ tuyệt đối theo tiêu chuẩn d'Alembert và Cauchy."
      ],
      correctIndex: 1,
      solution: "Dãy $\\frac{1}{3n+1}$ dương, giảm dần về $0$ nên chuỗi hội tụ theo tiêu chuẩn Leibniz. Chuỗi trị tuyệt đối $\\sum \\frac{1}{3n+1}$ phân kỳ nên không hội tụ tuyệt đối (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_39", num: 39, category: "ch3", subtopic: "ch3_alt", tag: "Chương 3 • Chuỗi đan dấu", groupId: null,
      prompt: "Xét chuỗi đan dấu $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{\\sqrt{n} + 3}$. Mệnh đề nào sau đây đúng nhất?",
      options: [
        "Chuỗi hội tụ nhưng không hội tụ tuyệt đối.",
        "Chuỗi hội tụ tuyệt đối.",
        "Chuỗi phân kỳ.",
        "Chuỗi phân kỳ theo tiêu chuẩn Leibniz."
      ],
      correctIndex: 0,
      solution: "Vì $\\frac{1}{\\sqrt{n}+3} \\searrow 0$ nên chuỗi hội tụ theo Leibniz; còn $\\sum \\frac{1}{\\sqrt{n}+3} \\sim \\sum \\frac{1}{n^{1/2}}$ phân kỳ nên không hội tụ tuyệt đối."
    },
    {
      id: "c3_40", num: 40, category: "ch3", subtopic: "ch3_alt", tag: "Chương 3 • Chuỗi đan dấu", groupId: null,
      prompt: "Xét chuỗi đan dấu $\\sum_{n=1}^{+\\infty} (-1)^n \\frac{n + 1}{n(\\sqrt{n^3} + 3)}$. Mệnh đề nào sau đây đúng nhất?",
      options: [
        "Chuỗi hội tụ nhưng không hội tụ tuyệt đối.",
        "Chuỗi hội tụ tuyệt đối.",
        "Chuỗi phân kỳ.",
        "Chuỗi hội tụ tuyệt đối nhưng phân kỳ."
      ],
      correctIndex: 1,
      solution: "Xét chuỗi trị tuyệt đối: $|u_n| = \\frac{n+1}{n(\\sqrt{n^3}+3)} \\sim \\frac{1}{n^{3/2}}$ ($\\alpha = \\frac{3}{2} > 1$) hội tụ, nên chuỗi đã cho hội tụ tuyệt đối."
    },
    {
      id: "c3_41", num: 41, category: "ch3", subtopic: "ch3_alt", tag: "Chương 3 • Chuỗi đan dấu", groupId: null,
      prompt: "Xét chuỗi đan dấu $\\sum_{n=1}^{+\\infty} (-1)^n \\arctan\\left(\\frac{n + 1}{n + 3}\\right)$. Mệnh đề nào sau đây đúng nhất?",
      options: [
        "Chuỗi hội tụ nhưng không hội tụ tuyệt đối.",
        "Chuỗi hội tụ tuyệt đối.",
        "Chuỗi phân kỳ theo tiêu chuẩn Leibniz.",
        "Chuỗi phân kỳ vì $(-1)^n \\arctan\\left(\\frac{n + 1}{n + 3}\\right) \\not\\to 0$."
      ],
      correctIndex: 3,
      solution: "Vì $\\lim_{n\\to\\infty} \\arctan\\frac{n+1}{n+3} = \\arctan 1 = \\frac{\\pi}{4} \\ne 0$ nên số hạng tổng quát không dần về $0$, chuỗi phân kỳ."
    },
    {
      id: "c3_42", num: 42, category: "ch3", subtopic: "ch3_alt", tag: "Chương 3 • Chuỗi đan dấu", groupId: null,
      prompt: "Xét chuỗi đan dấu $\\sum_{n=1}^{+\\infty} (-1)^n \\frac{\\ln n}{n}$. Mệnh đề nào sau đây đúng nhất?",
      options: [
        "Chuỗi bán hội tụ.",
        "Chuỗi hội tụ tuyệt đối.",
        "Chuỗi phân kỳ theo tiêu chuẩn Leibniz.",
        "Chuỗi hội tụ tuyệt đối nhưng phân kỳ."
      ],
      correctIndex: 0,
      solution: "Với $n \\ge 3$, $\\frac{\\ln n}{n}$ giảm dần về $0$ nên chuỗi hội tụ theo Leibniz. Mặt khác $\\sum_{n=3}^\\infty \\frac{\\ln n}{n} > \\sum_{n=3}^\\infty \\frac{1}{n}$ (phân kỳ) nên chuỗi bán hội tụ."
    },

    // Chuỗi đan dấu theo tham số (43-45)
    {
      id: "c3_43", num: 43, category: "ch3", subtopic: "ch3_alt_param", tag: "Chương 3 • Đan dấu tham số", groupId: null,
      prompt: "Chuỗi đan dấu $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^{\\alpha - 1}}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 2$", "$\\alpha < 2$", "$\\alpha > 1$", "$\\alpha \\in \\mathbb{R}$"],
      correctIndex: 2,
      solution: "Theo tiêu chuẩn Leibniz, chuỗi hội tụ khi $\\frac{1}{n^{\\alpha - 1}} \\searrow 0 \\iff \\alpha - 1 > 0 \\iff \\alpha > 1$ (nếu $\\alpha \\le 1$ thì $|u_n| \\not\\to 0$, chuỗi phân kỳ)."
    },
    {
      id: "c3_44", num: 44, category: "ch3", subtopic: "ch3_alt_param", tag: "Chương 3 • Đan dấu tham số", groupId: null,
      prompt: "Chuỗi đan dấu $\\sum_{n=1}^{+\\infty} (-1)^n \\frac{n^2 + 1}{n^\\alpha + n + 2}$ hội tụ khi và chỉ khi",
      options: ["$\\alpha > 2$", "$\\alpha < 2$", "$\\alpha > 1$", "$\\alpha \\in \\mathbb{R}$"],
      correctIndex: 0,
      solution: "Nếu $\\alpha \\le 2$, $\\lim |u_n| \\ne 0$ (phân kỳ). Nếu $\\alpha > 2$, $|u_n| \\sim n^{2 - \\alpha}$ giảm về $0$ với $n$ đủ lớn nên hội tụ theo Leibniz."
    },
    {
      id: "c3_45", num: 45, category: "ch3", subtopic: "ch3_alt_param", tag: "Chương 3 • Đan dấu tham số", groupId: null,
      prompt: "Chuỗi đan dấu $\\sum_{n=1}^{+\\infty} (-1)^n \\frac{n^2 + 1}{n^3 + m^2}$ hội tụ khi và chỉ khi",
      options: ["$m > 2$", "$m < 2$", "$m > 1$", "$m \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Với mọi $m \\in \\mathbb{R}$, $u_n = \\frac{n^2 + 1}{n^3 + m^2} \\sim \\frac{1}{n} \\searrow 0$ (khi $n$ đủ lớn), nên theo tiêu chuẩn Leibniz chuỗi luôn hội tụ với mọi $m \\in \\mathbb{R}$ (Phụ lục A gốc in nhầm A)."
    },

    // Xét tính hội tụ của 2 chuỗi số (46-74)
    {
      id: "c3_46", num: 46, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{10n + 1},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{\\sqrt{n(n + 1)}}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 3,
      solution: "$S_1 \\sim \\sum \\frac{1}{10n}$ phân kỳ; $S_2 \\sim \\sum \\frac{1}{n}$ phân kỳ."
    },
    {
      id: "c3_47", num: 47, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{2^n}{n},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{\\sqrt{n}}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 3,
      solution: "$S_1$ có $\\lim \\frac{2^n}{n} = +\\infty \\ne 0$ (phân kỳ); $S_2 = \\sum n^{-1/2}$ có $\\alpha = \\frac{1}{2} \\le 1$ (phân kỳ)."
    },
    {
      id: "c3_48", num: 48, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{(3n - 1)^2},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{\\sqrt[3]{n}}{(n + 1)\\sqrt{n}}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "$S_1$: $\\frac{1}{(3n-1)^2} \\sim \\frac{1}{9n^2}$ ($\\alpha = 2 > 1$, hội tụ). $S_2$: $\\frac{n^{1/3}}{n^{3/2}} = \\frac{1}{n^{7/6}}$ ($\\alpha = \\frac{7}{6} > 1$, hội tụ)."
    },
    {
      id: "c3_49", num: 49, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{2n - 1}{(\\sqrt{2})^n},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{2\\cdot 5\\cdot 8\\cdots(3n - 1)}{1\\cdot 5\\cdot 9\\cdots(4n - 3)}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "Dùng D'Alembert: $S_1$ cho $D_1 = \\frac{1}{\\sqrt{2}} < 1$ (hội tụ); $S_2$ cho $D_2 = \\lim_{n\\to\\infty} \\frac{3n + 2}{4n + 1} = \\frac{3}{4} < 1$ (hội tụ)."
    },
    {
      id: "c3_50", num: 50, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\left(\\frac{n + 1}{2n - 1}\\right)^n,\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\left(\\frac{n}{3n - 1}\\right)^{2n - 1}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "Dùng Cauchy: $S_1$ có $C_1 = \\frac{1}{2} < 1$ (hội tụ); $S_2$ có $C_2 = \\lim \\left(\\frac{n}{3n-1}\\right)^{2 - 1/n} = \\frac{1}{9} < 1$ (hội tụ)."
    },
    {
      id: "c3_51", num: 51, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\left(\\frac{n + 1}{2n - 1}\\right)^n,\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\left(\\frac{3n}{n - 1}\\right)^{2n - 1}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "$S_1$ hội tụ ($C_1 = \\frac{1}{2} < 1$); $S_2$ phân kỳ vì số hạng tổng quát $\\to +\\infty$ (hoặc $C_2 = 9 > 1$)."
    },
    {
      id: "c3_52", num: 52, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{n!},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{(n + 1)^2 - 1}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "$S_1$ hội tụ theo D'Alembert ($D = 0 < 1$). $S_2$: $\\frac{1}{(n+1)^2 - 1} \\sim \\frac{1}{n^2}$ ($\\alpha = 2 > 1$, hội tụ)."
    },
    {
      id: "c3_53", num: 53, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{(3n - 2)(3n + 1)},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{n^2}{2n^2 + 1}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "$S_1 \\sim \\sum \\frac{1}{9n^2}$ (hội tụ); $S_2$ có $\\lim \\frac{n^2}{2n^2 + 1} = \\frac{1}{2} \\ne 0$ (phân kỳ)."
    },
    {
      id: "c3_54", num: 54, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{n}{n^2 + 1},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{2n + 1}{(n + 1)^2(n + 2)^2}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 1,
      solution: "$S_1 \\sim \\sum \\frac{1}{n}$ (phân kỳ); $S_2 \\sim \\sum \\frac{2}{n^3}$ ($\\alpha = 3 > 1$, hội tụ)."
    },
    {
      id: "c3_55", num: 55, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{n!}{2^n + 1},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{2^{n - 1}}{(n - 1)!}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 1,
      solution: "$S_1$ có $\\lim \\frac{n!}{2^n+1} = +\\infty \\ne 0$ (phân kỳ); $S_2$ hội tụ theo D'Alembert ($D = \\lim \\frac{2}{n} = 0 < 1$)."
    },
    {
      id: "c3_56", num: 56, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\left(\\frac{3n}{3n + 1}\\right)^n,\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\left(\\frac{2n + 1}{3n + 1}\\right)^{\\frac{n}{2}}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 1,
      solution: "$S_1$: $\\lim \\left(1 - \\frac{1}{3n + 1}\\right)^n = e^{-1/3} \\ne 0$ nên $S_1$ phân kỳ. $S_2$: Cauchy cho $C = \\sqrt{\\frac{2}{3}} < 1$ nên $S_2$ hội tụ."
    },
    {
      id: "c3_57", num: 57, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{n^3}{e^n},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{2^{n - 1}}{n^n}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "Dùng Cauchy: $S_1$ có $C_1 = \\frac{1}{e} < 1$ (hội tụ); $S_2$ có $C_2 = \\lim \\frac{2}{n} = 0 < 1$ (hội tụ)."
    },
    {
      id: "c3_58", num: 58, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1\\cdot 3\\cdot 5\\cdots(2n - 1)}{4\\cdot 8\\cdot 12\\cdots 4n},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{(n!)^2}{(2n)!}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "Dùng D'Alembert: $S_1$ có $D_1 = \\lim \\frac{2n+1}{4(n+1)} = \\frac{1}{2} < 1$ (hội tụ); $S_2$ có $D_2 = \\lim \\frac{(n+1)^2}{(2n+1)(2n+2)} = \\frac{1}{4} < 1$ (hội tụ)."
    },
    {
      id: "c3_59", num: 59, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\arcsin\\frac{1}{\\sqrt{n}},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\sin\\frac{1}{n^2}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 1,
      solution: "$S_1$: $\\arcsin\\frac{1}{\\sqrt{n}} \\sim \\frac{1}{\\sqrt{n}}$ (phân kỳ); $S_2$: $\\sin\\frac{1}{n^2} \\sim \\frac{1}{n^2}$ (hội tụ)."
    },
    {
      id: "c3_60", num: 60, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\ln\\left(1 + \\frac{1}{n}\\right),\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\ln\\left(\\frac{n^2 + 1}{n^2}\\right)$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 1,
      solution: "$S_1$: $\\ln\\left(1 + \\frac{1}{n}\\right) \\sim \\frac{1}{n}$ (phân kỳ); $S_2$: $\\ln\\left(1 + \\frac{1}{n^2}\\right) \\sim \\frac{1}{n^2}$ (hội tụ)."
    },
    {
      id: "c3_61", num: 61, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=2}^{+\\infty} \\frac{1}{\\ln n},\\; S_2 \\equiv \\sum_{n=2}^{+\\infty} \\frac{1}{n\\ln n}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 3,
      solution: "$S_1$: $\\frac{1}{\\ln n} > \\frac{1}{n}$ nên phân kỳ; $S_2$: dùng tiêu chuẩn tích phân $\\int_2^{+\\infty} \\frac{dx}{x\\ln x} = +\\infty$ nên phân kỳ."
    },
    {
      id: "c3_62", num: 62, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=2}^{+\\infty} \\frac{1}{n\\ln^2 n},\\; S_2 \\equiv \\sum_{n=2}^{+\\infty} \\frac{1}{n\\ln n}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "Theo tiêu chuẩn tích phân: $\\int_2^{+\\infty} \\frac{dx}{x\\ln^2 x} = \\frac{1}{\\ln 2}$ hội tụ nên $S_1$ hội tụ; còn $S_2$ phân kỳ."
    },
    {
      id: "c3_63", num: 63, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=2}^{\\infty} \\frac{1}{n^2 - n},\\; S_2 \\equiv \\sum_{n=2}^{\\infty} \\frac{1}{\\sqrt{n(n + 1)}}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "$S_1 \\sim \\sum \\frac{1}{n^2}$ (hội tụ); $S_2 \\sim \\sum \\frac{1}{n}$ (phân kỳ)."
    },
    {
      id: "c3_64", num: 64, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=2}^{\\infty} \\frac{1}{\\sqrt{n(n + 1)(n + 2)}},\\; S_2 \\equiv \\sum_{n=2}^{\\infty} \\frac{1}{n\\ln n + \\sqrt{\\ln^3 n}}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "$S_1 \\sim \\sum \\frac{1}{n^{3/2}}$ (hội tụ); $S_2 \\sim \\sum \\frac{1}{n\\ln n}$ (phân kỳ theo tiêu chuẩn tích phân)."
    },
    {
      id: "c3_65", num: 65, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=2}^{\\infty} \\frac{1}{n\\sqrt[3]{n} - \\sqrt{n}},\\; S_2 \\equiv \\sum_{n=2}^{\\infty} \\frac{\\sqrt[3]{n}}{(2n - 1)(5\\sqrt[3]{n} - 1)}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "$S_1 \\sim \\sum \\frac{1}{n^{4/3}}$ ($\\alpha = \\frac{4}{3} > 1$, hội tụ); $S_2 \\sim \\sum \\frac{n^{1/3}}{10 n^{4/3}} = \\sum \\frac{1}{10n}$ (phân kỳ)."
    },
    {
      id: "c3_66", num: 66, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{+\\infty} \\left(1 - \\cos\\frac{2}{n}\\right),\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{n!}{n^n}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 0,
      solution: "$S_1$: $1 - \\cos\\frac{2}{n} \\sim \\frac{2}{n^2}$ (hội tụ). $S_2$: D'Alembert cho $D = \\lim \\left(\\frac{n}{n+1}\\right)^n = \\frac{1}{e} < 1$ (hội tụ)."
    },
    {
      id: "c3_67", num: 67, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{\\infty} \\frac{2^n n!}{n^n},\\; S_2 \\equiv \\sum_{n=1}^{\\infty} \\frac{3^n n!}{n^n}$. Chọn khẳng định đúng.",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 2,
      solution: "Dùng D'Alembert: $\\frac{u_{n+1}}{u_n}$ của $S_1$ bằng $2\\left(\\frac{n}{n+1}\\right)^n \\to \\frac{2}{e} < 1$ ($S_1$ hội tụ); của $S_2$ bằng $3\\left(\\frac{n}{n+1}\\right)^n \\to \\frac{3}{e} > 1$ ($S_2$ phân kỳ) (Phụ lục A gốc in nhầm B)."
    },
    {
      id: "c3_68", num: 68, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Xét hai chuỗi: $S_1 \\equiv \\sum_{n=1}^{\\infty} \\frac{3^n n!}{n^n},\\; S_2 \\equiv \\sum_{n=1}^{\\infty} \\left(\\frac{2n^2 + 2n + 1}{5n^2 + 2n + 1}\\right)^n$. Chọn khẳng định đúng",
      options: ["$S_1$ và $S_2$ hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1$ và $S_2$ phân kỳ."],
      correctIndex: 1,
      solution: "$S_1$ phân kỳ (D'Alembert $D = \\frac{3}{e} > 1$). $S_2$ hội tụ theo Cauchy ($C = \\frac{2}{5} < 1$)."
    },
    {
      id: "c3_69", num: 69, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Cho hai chuỗi $S_1 \\equiv \\sum_{n=1}^{+\\infty} (-1)^{n - 1},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{n}\\left(\\frac{2}{5}\\right)^n$. Chọn khẳng định đúng.",
      options: ["$S_1, S_2$ cùng hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1, S_2$ cùng phân kỳ."],
      correctIndex: 1,
      solution: "$S_1$ phân kỳ vì $(-1)^{n-1}$ không hội tụ về $0$. $S_2$ hội tụ theo Cauchy ($C = \\frac{2}{5} < 1$)."
    },
    {
      id: "c3_70", num: 70, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Cho hai chuỗi $S_1 \\equiv \\sum_{n=1}^{+\\infty} (-1)^n,\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} \\frac{1}{n}\\left(\\frac{3}{2}\\right)^n$. Chọn khẳng định đúng.",
      options: ["$S_1, S_2$ cùng hội tụ.", "$S_1$ phân kỳ, $S_2$ hội tụ.", "$S_1$ hội tụ, $S_2$ phân kỳ.", "$S_1, S_2$ cùng phân kỳ."],
      correctIndex: 3,
      solution: "$S_1$ phân kỳ vì $(-1)^n \\not\\to 0$; $S_2$ phân kỳ vì $\\lim \\frac{1}{n}\\left(\\frac{3}{2}\\right)^n = +\\infty \\ne 0$."
    },
    {
      id: "c3_71", num: 71, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Cho hai chuỗi $S_1 \\equiv \\sum_{n=2}^{+\\infty} \\frac{(-1)^{n - 1}}{2n - 1},\\; S_2 \\equiv \\sum_{n=2}^{+\\infty} \\frac{(-1)^{n - 1}}{n^2}$. Chọn khẳng định đúng nhất.",
      options: [
        "$S_1, S_2$ cùng hội tụ tuyệt đối.",
        "$S_1$ bán hội tụ, $S_2$ hội tụ tuyệt đối.",
        "$S_1, S_2$ cùng phân kỳ.",
        "$S_1$ hội tụ tuyệt đối, $S_2$ bán hội tụ."
      ],
      correctIndex: 1,
      solution: "$S_1$ hội tụ theo Leibniz nhưng $\\sum \\frac{1}{2n-1}$ phân kỳ nên bán hội tụ. $S_2$ có $\\sum \\frac{1}{n^2}$ hội tụ nên hội tụ tuyệt đối."
    },
    {
      id: "c3_72", num: 72, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Cho hai chuỗi $S_1 \\equiv \\sum_{n=1}^{+\\infty} (-1)^{n - 1}\\frac{n}{6n - 5},\\; S_2 \\equiv \\sum_{n=2}^{+\\infty} (-1)^{n - 1}\\frac{2n + 1}{n(n + 1)}$. Chọn khẳng định đúng nhất.",
      options: [
        "$S_1, S_2$ cùng hội tụ tuyệt đối.",
        "$S_1$ phân kỳ, $S_2$ bán hội tụ.",
        "$S_1$ hội tụ tuyệt đối, $S_2$ bán hội tụ.",
        "$S_1, S_2$ cùng phân kỳ."
      ],
      correctIndex: 1,
      solution: "$S_1$ có $\\lim |u_n| = \\frac{1}{6} \\ne 0$ nên phân kỳ. $S_2$ có $\\frac{2n+1}{n(n+1)} = \\frac{1}{n} + \\frac{1}{n+1} \\searrow 0$ nên hội tụ theo Leibniz, nhưng chuỗi trị tuyệt đối $\\sim \\sum \\frac{2}{n}$ phân kỳ nên $S_2$ bán hội tụ."
    },
    {
      id: "c3_73", num: 73, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Cho hai chuỗi $S_1 \\equiv \\sum_{n=1}^{+\\infty} (-1)^{n - 1}\\frac{n}{2^n},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} (-1)^n \\frac{n + 3}{n\\sqrt{n + 1} - 1}$. Chọn khẳng định đúng nhất.",
      options: [
        "$S_1, S_2$ cùng hội tụ tuyệt đối.",
        "$S_1$ bán hội tụ, $S_2$ hội tụ tuyệt đối.",
        "$S_1, S_2$ cùng phân kỳ.",
        "$S_1$ hội tụ tuyệt đối, $S_2$ bán hội tụ."
      ],
      correctIndex: 3,
      solution: "$S_1$ hội tụ tuyệt đối theo Cauchy ($C = \\frac{1}{2} < 1$). $S_2$ hội tụ theo Leibniz ($|u_n| \\sim \\frac{1}{\\sqrt{n}} \\searrow 0$) nhưng không hội tụ tuyệt đối vì $\\sum \\frac{1}{\\sqrt{n}}$ phân kỳ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_74", num: 74, category: "ch3", subtopic: "ch3_pair", tag: "Chương 3 • Cặp chuỗi số", groupId: null,
      prompt: "Cho hai chuỗi $S_1 \\equiv \\sum_{n=1}^{+\\infty} (-1)^{n - 1}\\frac{\\ln n}{n},\\; S_2 \\equiv \\sum_{n=1}^{+\\infty} (-1)^{n - 1}\\tan\\frac{1}{n\\sqrt{n}}$. Chọn khẳng định đúng nhất.",
      options: [
        "$S_1, S_2$ cùng hội tụ tuyệt đối.",
        "$S_1$ bán hội tụ, $S_2$ hội tụ tuyệt đối.",
        "$S_1, S_2$ cùng phân kỳ.",
        "$S_1$ hội tụ tuyệt đối, $S_2$ bán hội tụ."
      ],
      correctIndex: 1,
      solution: "$S_1$ bán hội tụ (theo Câu 42). $S_2$ có $|u_n| = \\tan\\frac{1}{n\\sqrt{n}} \\sim \\frac{1}{n^{3/2}}$ nên hội tụ tuyệt đối (Phụ lục A gốc in nhầm A)."
    },

    // Chuỗi có dấu bất kỳ theo tham số (75-82)
    {
      id: "c3_75", num: 75, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{(p^2 - 4)n^2}{3^n}$ hội tụ khi và chỉ khi",
      options: ["$p < -2$", "$p < -2 \\lor p > 2$", "$p > 2$", "$p \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Với $p = \\pm 2$, mọi số hạng đều bằng $0$ nên hội tụ. Với $p \\ne \\pm 2$, dùng Cauchy: $\\lim \\sqrt[n]{|u_n|} = \\frac{1}{3} < 1$ nên hội tụ. Vậy chuỗi hội tụ với mọi $p \\in \\mathbb{R}$."
    },
    {
      id: "c3_76", num: 76, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi số $\\sum_{n=1}^{+\\infty} \\frac{(p^2 - 1)n^2 + 5}{2^n}$ hội tụ khi và chỉ khi",
      options: ["$p < -2$", "$p < -2 \\lor p > 2$", "$p > 2$", "$p \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Với mọi $p \\in \\mathbb{R}$, $|u_n| \\le \\frac{|p^2 - 1|n^2 + 5}{2^n}$, áp dụng Cauchy cho $\\lim \\sqrt[n]{|u_n|} = \\frac{1}{2} < 1$ (hoặc $\\le \\frac{1}{2}$). Chuỗi hội tụ với mọi $p \\in \\mathbb{R}$."
    },
    {
      id: "c3_77", num: 77, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{pn^3 + n^2}{5^n}$ hội tụ khi và chỉ khi",
      options: ["$p < -5$", "$p < -5 \\lor p > 5$", "$p > 5$", "$p \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Tử số là đa thức theo $n$ còn mẫu là $5^n$, nên theo tiêu chuẩn Cauchy $\\lim \\sqrt[n]{|u_n|} = \\frac{1}{5} < 1$ với mọi $p \\in \\mathbb{R}$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_78", num: 78, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{pn^3 + 2n + 1}{n!}$ hội tụ khi và chỉ khi",
      options: ["$p < 1$", "$p < -1 \\lor p > 1$", "$p > 1$", "$p \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Áp dụng D'Alembert cho chuỗi trị tuyệt đối: $\\lim \\left|\\frac{u_{n+1}}{u_n}\\right| = 0 < 1$ với mọi $p \\in \\mathbb{R}$ (do mẫu có $n!$) (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_79", num: 79, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\frac{(p - 1)n^3 + n^2 + 1}{n!}$ hội tụ khi và chỉ khi",
      options: ["$p < -2$", "$p < -2 \\lor p > 2$", "$p > 2$", "$p \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Do mẫu số là $n!$ trội hơn mọi đa thức bậc 3 trên tử, $\\lim \\left|\\frac{u_{n+1}}{u_n}\\right| = 0 < 1$ với mọi $p \\in \\mathbb{R}$ (Phụ lục A gốc in nhầm A)."
    },
    {
      id: "c3_80", num: 80, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left(\\frac{pn^2 + n + 1}{2n^2 + 3}\\right)^n$ hội tụ khi và chỉ khi",
      options: ["$-2 \\le p < 2$", "$-2 < p < 2$", "$-2 < p \\le 2$", "$-2 \\le p \\le 2$"],
      correctIndex: 1,
      solution: "Tiêu chuẩn Cauchy: $\\lim \\sqrt[n]{|u_n|} = \\frac{|p|}{2} < 1 \\iff -2 < p < 2$. Tại $p = \\pm 2$, $|u_n| \\to e^{\\pm 1/2} \\ne 0$ nên chuỗi phân kỳ."
    },
    {
      id: "c3_81", num: 81, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left(\\frac{2n^2 + n + 1}{pn^2 + 3}\\right)^n$ hội tụ khi và chỉ khi",
      options: ["$p \\le -2 \\lor p \\ge 2$", "$p > 2$", "$p < -2$", "$p < -2 \\lor p > 2$"],
      correctIndex: 3,
      solution: "Tiêu chuẩn Cauchy: $\\lim \\sqrt[n]{|u_n|} = \\frac{2}{|p|} < 1 \\iff |p| > 2$. Tại $p = \\pm 2$, $|u_n| \\to \\sqrt{e} \\ne 0$ (phân kỳ). Vậy $p < -2 \\lor p > 2$."
    },
    {
      id: "c3_82", num: 82, category: "ch3", subtopic: "ch3_any_param", tag: "Chương 3 • Chuỗi tham số", groupId: null,
      prompt: "Chuỗi $\\sum_{n=1}^{+\\infty} \\left(\\frac{pn^2 + n + 1}{2n^3 + 3}\\right)^n$ hội tụ khi và chỉ khi",
      options: ["$-2 \\le p < 2$", "$-2 < p < 2$", "$-2 < p \\le 2$", "$p \\in \\mathbb{R}$"],
      correctIndex: 3,
      solution: "Tiêu chuẩn Cauchy: $\\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty} \\left|\\frac{pn^2 + n + 1}{2n^3 + 3}\\right| = 0 < 1$ với mọi $p \\in \\mathbb{R}$."
    },

    // ==================== CHƯƠNG 4: CỰC TRỊ HÀM 2 BIẾN (30 CÂU) ====================
    {
      id: "c4_1", num: 1, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g1_3",
      prompt: "Khẳng định đúng là",
      options: [
        "$df(x; y) = -(x^2 - 4x + 3)\\,dx + (y^2 - 2y - 3)\\,dy$.",
        "$df(x; y) = -3(x^2 - 4x + 3)\\,dx + 3(y^2 - 2y - 3)\\,dy$.",
        "$df(x; y) = (x^2 - 4x - 3)\\,dx + (y^2 - 2y - 3)\\,dy$.",
        "$df(x; y) = 3(x^2 - 4x + 3)\\,dx - 3(y^2 - 2y - 3)\\,dy$."
      ],
      correctIndex: 1,
      solution: "Ta có $f'_x = -3x^2 + 12x - 9 = -3(x^2 - 4x + 3)$ và $f'_y = 3y^2 - 6y - 9 = 3(y^2 - 2y - 3)$."
    },
    {
      id: "c4_2", num: 2, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g1_3",
      prompt: "$f(x; y)$ có các điểm dừng là:",
      options: [
        "$M_1(3; -1),\\; M_2(3; 3),\\; M_3(1; -1),\\; M_4(1; 3)$.",
        "$M_1(3; -1),\\; M_2(3; 3),\\; M_3(1; -1),\\; M_4(-1; 3)$.",
        "$M_1(-3; 1),\\; M_2(-3; -1),\\; M_3(1; 3),\\; M_4(-1; 3)$.",
        "$M_1(3; -1),\\; M_2(3; -3),\\; M_3(1; -1),\\; M_4(1; 3)$."
      ],
      correctIndex: 0,
      solution: "Giải $x^2 - 4x + 3 = 0 \\Rightarrow x \\in \\{1, 3\\}$ và $y^2 - 2y - 3 = 0 \\Rightarrow y \\in \\{-1, 3\\}$. Kết hợp được 4 điểm dừng $(3;-1), (3;3), (1;-1), (1;3)$."
    },
    {
      id: "c4_3", num: 3, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g1_3",
      prompt: "Khẳng định nào sau đây là đúng",
      options: [
        "$f(x; y)$ đạt cực đại tại $(1; -1)$ và đạt cực tiểu tại $(3; -1)$.",
        "$f(x; y)$ đạt cực đại tại $(3; -1)$ và đạt cực tiểu tại $(3; 3)$.",
        "$f(x; y)$ đạt cực tiểu tại $(1; 3)$ và đạt cực đại tại $(3; 3)$.",
        "$f(x; y)$ đạt cực tiểu tại $(1; 3)$ và đạt cực đại tại $(3; -1)$."
      ],
      correctIndex: 3,
      solution: "Ta có $A = -6x + 12,\\; B = 0,\\; C = 6y - 6$. Tại $(1;3)$: $A = 6 > 0,\\; C = 12 > 0,\\; \\Delta = 72 > 0$ (cực tiểu). Tại $(3;-1)$: $A = -6 < 0,\\; C = -12 < 0,\\; \\Delta = 72 > 0$ (cực đại)."
    },
    {
      id: "c4_4", num: 4, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g4_6",
      prompt: "Khẳng định đúng là",
      options: [
        "$df(x; y) = (2x + 4)\\,dx + (3y^2 - 3)\\,dy$.",
        "$df(x; y) = -(2x + 4)\\,dx + (3y^2 - 3)\\,dy$.",
        "$df(x; y) = (x + 2)\\,dx - (y^2 - 1)\\,dy$.",
        "$df(x; y) = (-x - 2)\\,dx + (y^2 - 1)\\,dy$."
      ],
      correctIndex: 1,
      solution: "$f'_x = -2x - 4 = -(2x + 4)$ và $f'_y = 3y^2 - 3$."
    },
    {
      id: "c4_5", num: 5, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g4_6",
      prompt: "$f(x; y)$ có các điểm dừng là",
      options: [
        "$M_1(-2; 1),\\; M_2(-2; -1)$.",
        "$M_1(1; 2),\\; M_2(-1; 2)$.",
        "$M_1(1; -2),\\; M_2(-1; -2)$.",
        "$M_1(2; 1),\\; M_2(2; -1)$."
      ],
      correctIndex: 0,
      solution: "Giải $-(2x + 4) = 0 \\Rightarrow x = -2$ và $3y^2 - 3 = 0 \\Rightarrow y = \\pm 1$."
    },
    {
      id: "c4_6", num: 6, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g4_6",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$f(x; y)$ đạt cực tiểu tại $(-2; 1)$.",
        "$f(x; y)$ đạt cực tiểu tại $(-2; -1)$.",
        "$f(x; y)$ đạt cực đại tại $(-2; 1)$.",
        "$f(x; y)$ đạt cực đại tại $(-2; -1)$."
      ],
      correctIndex: 3,
      solution: "Có $A = -2,\\; B = 0,\\; C = 6y$. Tại $(-2; 1)$: $\\Delta = -12 < 0$ (không có cực trị). Tại $(-2; -1)$: $A = -2 < 0,\\; C = -6,\\; \\Delta = 12 > 0$ nên đạt cực đại tại $(-2; -1)$."
    },
    {
      id: "c4_7", num: 7, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g7_9",
      prompt: "Khẳng định đúng là",
      options: [
        "$df(x; y) = (-3x^2 + 3)\\,dx + (2y - 4)\\,dy$.",
        "$df(x; y) = (3x^2 - 3)\\,dx + (2y - 4)\\,dy$.",
        "$df(x; y) = (x^2 - 1)\\,dx + (y - 2)\\,dy$.",
        "$df(x; y) = (x^2 - 1)\\,dx - (y - 2)\\,dy$."
      ],
      correctIndex: 0,
      solution: "$f'_x = -3x^2 + 3$ và $f'_y = 2y - 4$."
    },
    {
      id: "c4_8", num: 8, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g7_9",
      prompt: "$f(x; y)$ có các điểm dừng là",
      options: [
        "$M_1(2; 1),\\; M_2(2; -1)$.",
        "$M_1(1; 2),\\; M_2(-1; 2)$.",
        "$M_1(1; -2),\\; M_2(-1; -2)$.",
        "$M_1(-2; 1),\\; M_2(-2; -1)$."
      ],
      correctIndex: 1,
      solution: "Giải $-3x^2 + 3 = 0 \\Rightarrow x = \\pm 1$ và $2y - 4 = 0 \\Rightarrow y = 2$."
    },
    {
      id: "c4_9", num: 9, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g7_9",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$f(x; y)$ đạt cực đại tại điểm $(2; 1)$.",
        "$f(x; y)$ đạt cực đại tại điểm $(1; 2)$.",
        "$f(x; y)$ đạt cực tiểu tại điểm $(-1; 2)$.",
        "$f(x; y)$ đạt cực tiểu tại điểm $(2; -1)$."
      ],
      correctIndex: 2,
      solution: "Có $A = -6x,\\; B = 0,\\; C = 2$. Tại $(1;2)$: $\\Delta = -12 < 0$ (không có cực trị). Tại $(-1;2)$: $A = 6 > 0,\\; C = 2,\\; \\Delta = 12 > 0$ nên đạt cực tiểu tại $(-1; 2)$."
    },
    {
      id: "c4_10", num: 10, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g10_12",
      prompt: "Khẳng định đúng là",
      options: [
        "$df(x; y) = -(x^2 - 4x + 3)\\,dx + (y^2 - 4)\\,dy$.",
        "$df(x; y) = -3(x^2 - 4x + 3)\\,dx + 3(y^2 - 4)\\,dy$.",
        "$df(x; y) = (x^2 - 4x - 3)\\,dx + (y^2 - 4)\\,dy$.",
        "$df(x; y) = 3(x^2 - 4x + 3)\\,dx - 3(y^2 - 4)\\,dy$."
      ],
      correctIndex: 1,
      solution: "$f'_x = -3x^2 + 12x - 9 = -3(x^2 - 4x + 3)$ và $f'_y = 3y^2 - 12 = 3(y^2 - 4)$."
    },
    {
      id: "c4_11", num: 11, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g10_12",
      prompt: "$f(x; y)$ có các điểm dừng là",
      options: [
        "$M_1(3; 2),\\; M_2(3; -2),\\; M_3(1; 2),\\; M_4(1; -2)$.",
        "$M_1(3; 2),\\; M_2(3; -2),\\; M_3(-1; 2),\\; M_4(1; -2)$.",
        "$M_1(-3; 2),\\; M_2(-3; -2),\\; M_3(1; 2),\\; M_4(1; -2)$.",
        "$M_1(3; 2),\\; M_2(3; -2),\\; M_3(1; 2),\\; M_4(-1; -2)$."
      ],
      correctIndex: 0,
      solution: "Giải $x^2 - 4x + 3 = 0 \\Rightarrow x \\in \\{1, 3\\}$ và $y^2 - 4 = 0 \\Rightarrow y = \\pm 2$."
    },
    {
      id: "c4_12", num: 12, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g10_12",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$f(x; y)$ đạt cực đại tại $(3; 2)$ và đạt cực tiểu tại $(1; -2)$.",
        "$f(x; y)$ đạt cực đại tại $(-3; -2)$ và đạt cực tiểu tại $(1; -2)$.",
        "$f(x; y)$ đạt cực tiểu tại $(-1; -2)$ và đạt cực đại tại $(3; -2)$.",
        "$f(x; y)$ đạt cực tiểu tại $(1; 2)$ và đạt cực đại tại $(3; -2)$."
      ],
      correctIndex: 3,
      solution: "Có $A = -6x + 12,\\; B = 0,\\; C = 6y$. Tại $(1;2)$: $A = 6 > 0,\\; C = 12 > 0,\\; \\Delta = 72 > 0$ (cực tiểu). Tại $(3;-2)$: $A = -6 < 0,\\; C = -12 < 0,\\; \\Delta = 72 > 0$ (cực đại)."
    },
    {
      id: "c4_13", num: 13, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g13_15",
      prompt: "Khẳng định đúng là",
      options: [
        "$df(x; y) = -(x^2 - 4x + 3)\\,dx + (y^2 - 2y - 3)\\,dy$.",
        "$df(x; y) = -3(x^2 - 4x + 3)\\,dx + 3(y^2 - 2y - 3)\\,dy$.",
        "$df(x; y) = (x^2 - 4x - 3)\\,dx + (y^2 - 2y - 3)\\,dy$.",
        "$df(x; y) = 3(x^2 - 4x + 3)\\,dx - 3(y^2 - 2y - 3)\\,dy$."
      ],
      correctIndex: 1,
      solution: "$f'_x = -3(x^2 - 4x + 3)$ và $f'_y = 3(y^2 - 2y - 3)$."
    },
    {
      id: "c4_14", num: 14, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g13_15",
      prompt: "$f(x; y)$ có các điểm dừng là",
      options: [
        "$M_1(3; -1),\\; M_2(3; 3),\\; M_3(1; -1),\\; M_4(1; 3)$.",
        "$M_1(3; -1),\\; M_2(3; 3),\\; M_3(1; -1),\\; M_4(-1; 3)$.",
        "$M_1(-3; 1),\\; M_2(-3; -1),\\; M_3(1; 3),\\; M_4(-1; 3)$.",
        "$M_1(3; -1),\\; M_2(3; -3),\\; M_3(1; -1),\\; M_4(1; 3)$."
      ],
      correctIndex: 0,
      solution: "Giải $x^2 - 4x + 3 = 0$ và $y^2 - 2y - 3 = 0$ cho 4 điểm dừng $(3;-1), (3;3), (1;-1), (1;3)$."
    },
    {
      id: "c4_15", num: 15, category: "ch4", subtopic: "ch4_free", tag: "Chương 4 • Cực trị tự do", groupId: "c4_g13_15",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$f(x; y)$ đạt cực đại tại $(1; -1)$ và đạt cực tiểu tại $(3; -1)$.",
        "$f(x; y)$ đạt cực đại tại $(3; -1)$ và đạt cực tiểu tại $(3; 3)$.",
        "$f(x; y)$ đạt cực tiểu tại $(1; 3)$ và đạt cực đại tại $(3; 3)$.",
        "$f(x; y)$ đạt cực tiểu tại $(1; 3)$ và đạt cực đại tại $(3; -1)$."
      ],
      correctIndex: 3,
      solution: "Với $A = -6x + 12,\\; C = 6y - 6,\\; B = 0$: cực tiểu tại $(1; 3)$ và cực đại tại $(3; -1)$."
    },

    // Tìm cực trị có điều kiện (16-30)
    {
      id: "c4_16", num: 16, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g16_18",
      prompt: "$L(x; y)$ có các điểm dừng, thỏa điều kiện đã cho, là:",
      options: [
        "$M_1(1; -3),\\; M_2(-1; 3)$.",
        "$M_1(1; 3),\\; M_2(-1; 3)$.",
        "$M_1(1; -3),\\; M_2(3; -1)$.",
        "$M_1(1; 3),\\; M_2(-1; -3)$."
      ],
      correctIndex: 3,
      solution: "Hệ $1 - 2\\lambda x = 0,\\; 3 - 2\\lambda y = 0$ suy ra $y = 3x$. Thay vào $x^2 + y^2 = 10 \\Rightarrow x = \\pm 1$, nên có $M_1(1; 3)$ và $M_2(-1; -3)$."
    },
    {
      id: "c4_17", num: 17, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g16_18",
      prompt: "Vi phân cấp hai của $L(x; y)$ là",
      options: [
        "$d^2L(x; y) = -2\\lambda\\,dx^2 - 2\\lambda\\,dy^2$.",
        "$d^2L(x; y) = -\\lambda\\,dx^2 - \\lambda\\,dy^2$.",
        "$d^2L(x; y) = 2\\lambda\\,dx^2 + 2\\lambda\\,dy^2$.",
        "$d^2L(x; y) = \\lambda\\,dx^2 + \\lambda\\,dy^2$."
      ],
      correctIndex: 0,
      solution: "$L''_{xx} = -2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = -2\\lambda \\Rightarrow d^2L(x;y) = -2\\lambda\\,dx^2 - 2\\lambda\\,dy^2$."
    },
    {
      id: "c4_18", num: 18, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g16_18",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$z$ đạt cực đại tại $(1; -3)$ và đạt cực tiểu tại $(1; 3)$.",
        "$z$ đạt cực đại tại $(1; 3)$ và đạt cực tiểu tại $(1; -3)$.",
        "$z$ đạt cực đại tại $(1; 3)$ và đạt cực tiểu tại $(-1; -3)$.",
        "$z$ đạt cực đại tại $(-1; -3)$ và đạt cực tiểu tại $(1; 3)$."
      ],
      correctIndex: 2,
      solution: "Tại $(1;3)$ có $\\lambda = \\frac{1}{2} \\Rightarrow d^2L = -(dx^2 + dy^2) < 0$ (cực đại); tại $(-1;-3)$ có $\\lambda = -\\frac{1}{2} \\Rightarrow d^2L = dx^2 + dy^2 > 0$ (cực tiểu)."
    },
    {
      id: "c4_19", num: 19, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g19_21",
      prompt: "$L(x; y)$ có các điểm dừng, thỏa điều kiện đã cho, là:",
      options: [
        "$M_1(0; 1),\\; M_2(0; -1)$.",
        "$M_1(0; 1),\\; M_2(1; 0)$.",
        "$M_1(1; -1),\\; M_2(0; -1)$.",
        "$M_1(1; 0),\\; M_2(-1; 0)$."
      ],
      correctIndex: 3,
      solution: "Từ $L'_x = 4x(3 + \\lambda) = 0$ và $L'_y = 2y(2 - 3\\lambda) = 0$: nếu $x = 0$ thì $-3y^2 - 2 = 0$ (vô nghiệm); vậy $y = 0 \\Rightarrow 2x^2 = 2 \\Rightarrow x = \\pm 1,\\; \\lambda = -3$. Điểm dừng là $(1; 0)$ và $(-1; 0)$."
    },
    {
      id: "c4_20", num: 20, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g19_21",
      prompt: "Vi phân cấp hai của $L(x; y)$ là",
      options: [
        "$d^2L(x; y) = (12 + 4\\lambda)\\,dx^2 + (4 - 6\\lambda)\\,dy^2$.",
        "$d^2L(x; y) = (12 + 4\\lambda)\\,dx^2 + 2(4 - 6\\lambda)\\,dy^2$.",
        "$d^2L(x; y) = 2(12 + 4\\lambda)\\,dx^2 + 2(4 - 6\\lambda)\\,dy^2$.",
        "$d^2L(x; y) = (6 + 2\\lambda)\\,dx^2 + (2 - 3\\lambda)\\,dy^2$."
      ],
      correctIndex: 0,
      solution: "$L''_{xx} = 12 + 4\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = 4 - 6\\lambda \\Rightarrow d^2L(x;y) = (12 + 4\\lambda)\\,dx^2 + (4 - 6\\lambda)\\,dy^2$."
    },
    {
      id: "c4_21", num: 21, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g19_21",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$z$ đạt cực đại tại $(1; 0)$ và $(-1; 0)$.",
        "$z$ đạt cực tiểu tại $(1; 0)$ và $(-1; 0)$.",
        "$z$ đạt cực đại tại $(0; -1)$ và đạt cực tiểu tại $(1; 0)$.",
        "$z$ đạt cực đại tại $(-1; 1)$ và đạt cực tiểu tại $(0; -1)$."
      ],
      correctIndex: 1,
      solution: "Tại $(\\pm 1; 0)$, $\\lambda = -3$. Vi phân điều kiện: $4x\\,dx - 6y\\,dy = 0 \\Rightarrow dx = 0,\\; dy \\ne 0$. Khi đó $d^2L = (4 - 6(-3))\\,dy^2 = 22\\,dy^2 > 0$, nên $z$ đạt cực tiểu tại $(1; 0)$ và $(-1; 0)$."
    },
    {
      id: "c4_22", num: 22, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g22_24",
      prompt: "$L(x; y)$ có các điểm dừng, thỏa điều kiện đã cho, là:",
      options: [
        "$M_1(3; -1),\\; M_2(-3; 1)$.",
        "$M_1(3; 1),\\; M_2(3; -1)$.",
        "$M_1(3; 1),\\; M_2(-3; -1)$.",
        "$M_1(3; -1),\\; M_2(-3; -1)$."
      ],
      correctIndex: 2,
      solution: "Từ $3 + 2\\lambda x = 0$ và $1 + 2\\lambda y = 0 \\Rightarrow x = 3y$. Thế vào $x^2 + y^2 = 10 \\Rightarrow 10y^2 = 10 \\Rightarrow y = \\pm 1$. Điểm dừng là $(3; 1)$ và $(-3; -1)$."
    },
    {
      id: "c4_23", num: 23, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g22_24",
      prompt: "Vi phân cấp hai của $L(x; y)$ là",
      options: [
        "$d^2L(x; y) = \\lambda\\,dx^2 + \\lambda\\,dy^2$.",
        "$d^2L(x; y) = 2\\lambda\\,dx^2 + 2\\lambda\\,dy^2$.",
        "$d^2L(x; y) = 2\\lambda\\,dx^2 + \\lambda\\,dy^2$.",
        "$d^2L(x; y) = \\lambda\\,dx^2 + 2\\lambda\\,dy^2$."
      ],
      correctIndex: 1,
      solution: "$L''_{xx} = 2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = 2\\lambda \\Rightarrow d^2L(x;y) = 2\\lambda\\,dx^2 + 2\\lambda\\,dy^2$."
    },
    {
      id: "c4_24", num: 24, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g22_24",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$z$ đạt cực tiểu tại $(3; 1)$ và $(-3; -1)$.",
        "$z$ đạt cực đại tại $(3; 1)$ và $(-3; -1)$.",
        "$z$ đạt cực đại tại $(3; 1)$ và đạt cực tiểu tại $(-3; -1)$.",
        "$z$ đạt cực đại tại $(-3; -1)$ và đạt cực tiểu tại $(3; 1)$."
      ],
      correctIndex: 2,
      solution: "Tại $(3; 1)$ có $\\lambda = -\\frac{1}{2} < 0 \\Rightarrow d^2L < 0$ (cực đại); tại $(-3; -1)$ có $\\lambda = \\frac{1}{2} > 0 \\Rightarrow d^2L > 0$ (cực tiểu)."
    },
    {
      id: "c4_25", num: 25, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g25_27",
      prompt: "$L(x; y)$ có các điểm dừng, thỏa điều kiện đã cho, là:",
      options: [
        "$M_1(1; -2),\\; M_2(-2; 1)$.",
        "$M_1(1; -2),\\; M_2(-1; 2)$.",
        "$M_1(1; -1),\\; M_2(2; -1)$.",
        "$M_1(1; -1),\\; M_2(-2; 1)$."
      ],
      correctIndex: 1,
      solution: "Từ $8x + \\lambda y = 0$ và $2y + \\lambda x = 0 \\Rightarrow \\lambda = -\\frac{8x}{y} = -\\frac{2y}{x} \\Rightarrow y^2 = 4x^2$. Kết hợp $xy = -2$ được $y = -2x \\Rightarrow -2x^2 = -2 \\Rightarrow x = \\pm 1$. Điểm dừng là $(1; -2)$ và $(-1; 2)$."
    },
    {
      id: "c4_26", num: 26, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g25_27",
      prompt: "Vi phân cấp hai của $L(x; y)$ là",
      options: [
        "$d^2L(x; y) = 8\\,dx^2 + 2\\lambda\\,dx\\,dy + 2\\,dy^2$.",
        "$d^2L(x; y) = 8\\,dx^2 + \\lambda\\,dx\\,dy + 2\\,dy^2$.",
        "$d^2L(x; y) = (8x + \\lambda y)\\,dx^2 + (2y + \\lambda x)\\,dy^2$.",
        "$d^2L(x; y) = (8x + \\lambda y)\\,dx^2 + (y + \\lambda x)\\,dy^2$."
      ],
      correctIndex: 0,
      solution: "$L''_{xx} = 8,\\; L''_{xy} = \\lambda,\\; L''_{yy} = 2 \\Rightarrow d^2L(x;y) = 8\\,dx^2 + 2\\lambda\\,dx\\,dy + 2\\,dy^2$."
    },
    {
      id: "c4_27", num: 27, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g25_27",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$f(x; y)$ đạt cực tiểu tại $(1; -2)$ và $(-1; 2)$.",
        "$f(x; y)$ đạt cực đại tại $(1; -2)$ và $(-1; 2)$.",
        "$f(x; y)$ đạt cực đại tại $(1; -2)$ và đạt cực tiểu tại $(-1; 2)$.",
        "$f(x; y)$ đạt cực đại tại $(-1; 2)$ và đạt cực tiểu tại $(1; -2)$."
      ],
      correctIndex: 0,
      solution: "Tại $(1; -2)$ và $(-1; 2)$ đều có $\\lambda = 4$. Từ $y\\,dx + x\\,dy = 0 \\Rightarrow dy = 2\\,dx$. Khi đó $d^2L = 8\\,dx^2 + 8(2\\,dx^2) + 2(4\\,dx^2) = 32\\,dx^2 > 0$, nên đạt cực tiểu tại $(1; -2)$ và $(-1; 2)$."
    },
    {
      id: "c4_28", num: 28, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g28_30",
      prompt: "$L(x; y)$ có các điểm dừng, thỏa điều kiện đã cho, là:",
      options: [
        "$M_1(0; 1),\\; M_2(0; -1)$.",
        "$M_1(1; 0),\\; M_2(0; -1)$.",
        "$M_1(0; 1),\\; M_2(-1; 0)$.",
        "$M_1(1; 0),\\; M_2(-1; 0)$."
      ],
      correctIndex: 0,
      solution: "Từ $L'_x = 2x(1 - \\lambda) = 0$ và $L'_y = 4 - 2\\lambda y = 0$: nếu $\\lambda = 1$ thì $y = 2$ (loại vì $x^2 + y^2 = 1$). Vậy $x = 0 \\Rightarrow y = \\pm 1$. Điểm dừng là $(0; 1)$ và $(0; -1)$."
    },
    {
      id: "c4_29", num: 29, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g28_30",
      prompt: "Vi phân cấp hai của $L(x; y)$ là",
      options: [
        "$d^2L(x; y) = (2 - 2\\lambda)\\,dx^2 - 2\\lambda\\,dy^2$.",
        "$d^2L(x; y) = (1 - 2\\lambda)\\,dx^2 - 2\\lambda\\,dy^2$.",
        "$d^2L(x; y) = (1 - 2\\lambda)\\,dx^2 - \\lambda\\,dy^2$.",
        "$d^2L(x; y) = (1 - \\lambda)\\,dx^2 - \\lambda\\,dy^2$."
      ],
      correctIndex: 0,
      solution: "$L''_{xx} = 2 - 2\\lambda,\\; L''_{xy} = 0,\\; L''_{yy} = -2\\lambda \\Rightarrow d^2L(x;y) = (2 - 2\\lambda)\\,dx^2 - 2\\lambda\\,dy^2$."
    },
    {
      id: "c4_30", num: 30, category: "ch4", subtopic: "ch4_cond", tag: "Chương 4 • Cực trị có ĐK", groupId: "c4_g28_30",
      prompt: "Khẳng định nào sau đây là đúng?",
      options: [
        "$z$ đạt cực đại tại $(0; -1)$ và đạt cực tiểu tại $(0; 1)$.",
        "$z$ đạt cực đại tại $(0; 1)$ và $(0; -1)$.",
        "$z$ đạt cực tiểu tại $(0; 1)$ và $(0; -1)$.",
        "$z$ đạt cực đại tại $(0; 1)$ và đạt cực tiểu tại $(0; -1)$."
      ],
      correctIndex: 3,
      solution: "Với $x = 0$, vi phân điều kiện là $-2y\\,dy = 0 \\Rightarrow dy = 0$. Tại $(0; 1)$: $\\lambda = 2 \\Rightarrow d^2L = (2 - 4)\\,dx^2 = -2\\,dx^2 < 0$ (cực đại). Tại $(0; -1)$: $\\lambda = -2 \\Rightarrow d^2L = (2 + 4)\\,dx^2 = 6\\,dx^2 > 0$ (cực tiểu)."
    }
  ]
};
