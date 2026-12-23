(function () {
  "use strict";

  const STORAGE_KEY = "cktcc1_state_v1";
  const DATA = window.CKTCC1_DATA;
  const BANK_DATA = window.CKTCC1_BANK_DATA;
  const EXAMS_DATA = Array.isArray(window.CKTCC1_EXAMS_DATA) ? window.CKTCC1_EXAMS_DATA : [];
  const EXAM_SETS = [
    {
      id: "default",
      label: "Đề mẫu",
      title: "Đề thi thử mẫu (25 câu)",
      subtitle: "Đề chuẩn bám sát 100% ma trận đề thi cuối kỳ. Nộp bài để xem điểm và lời giải chi tiết.",
      groups: {},
      questions: DATA.examQuestions
    }
  ].concat(EXAMS_DATA);
  const EXAM_DURATION_SEC = 60 * 60;
  const BANK_PAGE_SIZE = 15;
  const LETTERS = ["A", "B", "C", "D"];
  const TAB_ORDER = ["roadmap", "theory", "practice", "exam", "bank"];

  function createEmptyExamState() {
    return {
      answers: {},
      submitted: false,
      remainingSeconds: EXAM_DURATION_SEC
    };
  }

  function createDefaultState() {
    return {
      activeTab: "roadmap",
      theoryFilter: "part1",
      practiceFilter: "all",
      checkedTasks: {},
      practiceAnswers: {},
      hwSolved: {},
      hwShown: {},
      activeExamId: "default",
      examsById: {
        default: createEmptyExamState()
      },
      exam: createEmptyExamState(),
      bank: {
        category: "mock2223",
        subtopic: {
          ch1: "ch1_equiv",
          ch2: "ch2_calc",
          ch3: "ch3_theory",
          ch4: "ch4_free"
        },
        statusFilter: "all",
        page: 1,
        mockMode: "practice",
        answers: {},
        mockExam: {
          answers: {},
          submitted: false,
          remainingSeconds: EXAM_DURATION_SEC
        },
        randomSource: "final_mix",
        randomIds: []
      }
    };
  }

  function loadState() {
    const fallback = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const parsedBank = parsed.bank || {};
      const parsedExamsById = {};
      if (parsed.examsById && typeof parsed.examsById === "object") {
        Object.keys(parsed.examsById).forEach((k) => {
          const item = parsed.examsById[k] || {};
          parsedExamsById[k] = {
            ...createEmptyExamState(),
            ...item,
            answers: item.answers || {}
          };
        });
      }
      if (parsed.exam && !parsedExamsById.default) {
        parsedExamsById.default = {
          ...createEmptyExamState(),
          ...parsed.exam,
          answers: parsed.exam.answers || {}
        };
      }
      if (!parsedExamsById.default) {
        parsedExamsById.default = createEmptyExamState();
      }
      return {
        ...fallback,
        ...parsed,
        checkedTasks: parsed.checkedTasks || {},
        practiceAnswers: parsed.practiceAnswers || {},
        hwSolved: parsed.hwSolved || {},
        hwShown: parsed.hwShown || {},
        activeExamId: parsed.activeExamId || "default",
        examsById: parsedExamsById,
        exam: parsedExamsById.default,
        bank: {
          ...fallback.bank,
          ...parsedBank,
          subtopic: {
            ...fallback.bank.subtopic,
            ...(parsedBank.subtopic || {})
          },
          answers: parsedBank.answers || {},
          mockExam: {
            ...fallback.bank.mockExam,
            ...(parsedBank.mockExam || {}),
            answers: (parsedBank.mockExam && parsedBank.mockExam.answers) || {}
          },
          randomIds: Array.isArray(parsedBank.randomIds) ? parsedBank.randomIds : []
        }
      };
    } catch (_) {
      return fallback;
    }
  }

  let state = loadState();
  let timerInterval = null;
  let timerRunning = false;
  let bankTimerInterval = null;
  let bankTimerRunning = false;
  let currentDisplayedTab = null;
  let tabIndicatorEl = null;
  let animCleanupTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function formatRichText(text) {
    if (!text) return "";
    return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function renderMath(root) {
    if (!root || typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }

  function formatTimer(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function updateHeaderProgress() {
    const totalTasks = DATA.roadmap.reduce((acc, day) => acc + day.tasks.length, 0);
    const doneTasks = DATA.roadmap.reduce(
      (acc, day) => acc + day.tasks.filter((t) => state.checkedTasks[t.id]).length,
      0
    );

    const totalQuestions = DATA.examQuestions.length;
    const answeredPractice = DATA.examQuestions.filter(
      (q) => typeof state.practiceAnswers[q.id] === "number"
    ).length;

    const totalItems = totalTasks + totalQuestions;
    const doneItems = doneTasks + answeredPractice;
    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

    const labelEl = document.getElementById("overall-progress-label");
    const fillEl = document.getElementById("overall-progress-fill");
    const detailEl = document.getElementById("overall-progress-detail");

    if (labelEl) labelEl.textContent = pct + "%";
    if (fillEl) fillEl.style.width = pct + "%";
    if (detailEl) {
      let bankDetail = "";
      if (BANK_DATA && Array.isArray(BANK_DATA.questions)) {
        const bankAnswered = BANK_DATA.questions.filter(
          (q) => typeof state.bank.answers[q.id] === "number"
        ).length;
        bankDetail = " • " + bankAnswered + "/" + BANK_DATA.questions.length + " kho BT";
      }
      detailEl.textContent =
        doneTasks + "/" + totalTasks + " mục lộ trình • " +
        answeredPractice + "/" + totalQuestions + " câu luyện tập" +
        bankDetail;
    }
  }

  function ensureTabIndicator() {
    const tabList = document.querySelector(".tab-list");
    if (!tabList) return;
    if (!tabIndicatorEl) {
      tabIndicatorEl = document.createElement("span");
      tabIndicatorEl.className = "tab-indicator";
      tabIndicatorEl.setAttribute("aria-hidden", "true");
      tabList.appendChild(tabIndicatorEl);
      tabList.classList.add("has-indicator");
    }
  }

  function updateTabIndicator(instant) {
    if (!tabIndicatorEl) return;
    const activeBtn = document.querySelector(".tab-btn.is-active");
    if (!activeBtn) return;

    if (instant) {
      tabIndicatorEl.style.transition = "none";
    }
    tabIndicatorEl.style.width = activeBtn.offsetWidth + "px";
    tabIndicatorEl.style.transform = "translateX(" + activeBtn.offsetLeft + "px)";

    if (instant) {
      void tabIndicatorEl.offsetWidth;
      tabIndicatorEl.style.transition = "";
    }
  }

  function animatePanel(panel, animClass, withStagger) {
    if (!panel) return;
    if (animCleanupTimer) {
      window.clearTimeout(animCleanupTimer);
      animCleanupTimer = null;
    }

    panel.classList.remove("anim-from-right", "anim-from-left", "anim-fade", "is-animating");
    void panel.offsetWidth;

    if (animClass) panel.classList.add(animClass);
    if (withStagger) panel.classList.add("is-animating");

    animCleanupTimer = window.setTimeout(() => {
      panel.classList.remove("anim-from-right", "anim-from-left", "anim-fade", "is-animating");
      animCleanupTimer = null;
    }, 520);
  }

  function switchTab(tabId, skipAnim) {
    const prevTab = currentDisplayedTab;
    currentDisplayedTab = tabId;
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    let activePanel = null;
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const active = panel.id === "panel-" + tabId;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
      if (active) activePanel = panel;
    });

    renderActiveTab();
    updateTabIndicator(!!skipAnim);

    if (!skipAnim && activePanel) {
      const prevIdx = TAB_ORDER.indexOf(prevTab);
      const nextIdx = TAB_ORDER.indexOf(tabId);
      let animClass = "anim-fade";
      if (prevTab && prevTab !== tabId && prevIdx !== -1 && nextIdx !== -1) {
        animClass = nextIdx > prevIdx ? "anim-from-right" : "anim-from-left";
      }
      animatePanel(activePanel, animClass, true);

      if (window.scrollY > 80) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }

  function renderActiveTab() {
    if (state.activeTab === "roadmap") renderRoadmap();
    else if (state.activeTab === "theory") renderTheory();
    else if (state.activeTab === "practice") renderPractice();
    else if (state.activeTab === "exam") renderExam();
    else if (state.activeTab === "bank") renderBank();
    updateHeaderProgress();
  }

  /* ---------------- TAB 1: ROADMAP ---------------- */
  function renderRoadmap() {
    const panel = document.getElementById("panel-roadmap");
    const matrix = DATA.examMatrix;

    const matrixRows = matrix.parts
      .map(
        (p) =>
          "<tr>" +
          "<td><strong>" + p.name + "</strong><br><span style=\"font-size:12.5px;color:var(--ink-muted)\">" + p.breakdown + "</span></td>" +
          "<td class=\"mono\"><strong>" + p.count + "</strong></td>" +
          "<td class=\"mono\">" + p.weight + "</td>" +
          "</tr>"
      )
      .join("");

    const skippedItems = matrix.skippedTopics.map((s) => "<li>" + s + "</li>").join("");

    const dayCards = DATA.roadmap
      .map((day) => {
        const doneCount = day.tasks.filter((t) => state.checkedTasks[t.id]).length;
        const isComplete = doneCount === day.tasks.length;
        const tasksHtml = day.tasks
          .map((t) => {
            const checked = !!state.checkedTasks[t.id];
            return (
              "<li class=\"task-item " + (checked ? "is-checked" : "") + "\">" +
              "<label class=\"task-label\">" +
              "<input type=\"checkbox\" data-task-id=\"" + t.id + "\" " + (checked ? "checked" : "") + " />" +
              "<span class=\"task-text\">" + formatRichText(t.text) + "</span>" +
              "</label>" +
              "</li>"
            );
          })
          .join("");

        const theoryBtn =
          day.partId !== "all"
            ? "<button class=\"btn btn-sm\" type=\"button\" data-jump-theory=\"" + day.partId + "\">Xem công thức</button>"
            : "";
        const practiceBtn =
          day.partId !== "all"
            ? "<button class=\"btn btn-sm btn-primary\" type=\"button\" data-jump-practice=\"" + day.partId + "\">Luyện tập</button>"
            : "<button class=\"btn btn-sm btn-primary\" type=\"button\" data-jump-exam=\"1\">Làm đề thi thử</button>";

        return (
          "<article class=\"day-card " + (isComplete ? "is-complete" : "") + "\">" +
          "<div class=\"day-head\">" +
          "<div>" +
          "<div class=\"day-badge-row\">" +
          "<span class=\"day-tag\">" + day.day + "</span>" +
          "<span class=\"day-weight\">" + day.weightLabel + " • " + day.hours + " • Hoàn thành " + doneCount + "/" + day.tasks.length + "</span>" +
          "</div>" +
          "<h3 class=\"day-title\">" + day.title + "</h3>" +
          "</div>" +
          "<div class=\"day-actions\">" + theoryBtn + practiceBtn + "</div>" +
          "</div>" +
          "<ul class=\"task-list\">" + tasksHtml + "</ul>" +
          "</article>"
        );
      })
      .join("");

    panel.innerHTML =
      "<div class=\"section-header\">" +
      "<div>" +
      "<h2 class=\"section-title\">Lộ trình ôn tập 7 ngày chuẩn ma trận cuối kỳ</h2>" +
      "<p class=\"section-subtitle\">Đánh dấu các đầu việc đã hoàn thành hoặc nhảy thẳng vào phần công thức / bài tập tương ứng.</p>" +
      "</div>" +
      "</div>" +
      "<details class=\"matrix-details\" open>" +
      "<summary class=\"matrix-summary\">Ma trận đề thi 25 câu &amp; Các nội dung ĐƯỢC BỎ (0 câu)</summary>" +
      "<div class=\"matrix-body\">" +
      "<div class=\"matrix-grid\">" +
      "<div>" +
      "<table class=\"matrix-table\">" +
      "<thead><tr><th>Nội dung thi</th><th>Số câu</th><th>Tỉ trọng</th></tr></thead>" +
      "<tbody>" + matrixRows + "</tbody>" +
      "</table>" +
      "</div>" +
      "<div class=\"skip-box\">" +
      "<h4>Không cần ôn các phần sau (0 câu)</h4>" +
      "<ul>" + skippedItems + "</ul>" +
      "<p style=\"margin:10px 0 0;font-size:12.5px;color:var(--ink-secondary)\"><strong>Điều kiện qua môn:</strong> " + matrix.passCondition + "</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</details>" +
      "<div class=\"roadmap-grid\">" + dayCards + "</div>";

    panel.querySelectorAll("input[data-task-id]").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const id = e.target.dataset.taskId;
        state.checkedTasks[id] = e.target.checked;
        saveState();
        renderRoadmap();
        updateHeaderProgress();
      });
    });

    panel.querySelectorAll("[data-jump-theory]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theoryFilter = btn.dataset.jumpTheory;
        switchTab("theory");
      });
    });

    panel.querySelectorAll("[data-jump-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceFilter = btn.dataset.jumpPractice;
        switchTab("practice");
      });
    });

    panel.querySelectorAll("[data-jump-exam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab("exam");
      });
    });

    renderMath(panel);
  }

  /* ---------------- TAB 2: THEORY ---------------- */
  function renderTheory(animateFilter) {
    const panel = document.getElementById("panel-theory");
    const filter = state.theoryFilter;

    const filterBtns = [
      { id: "all", label: "Tất cả 5 phần" },
      { id: "part1", label: "Phần 1: Đạo hàm" },
      { id: "part2", label: "Phần 2: Tích phân & TPSR" },
      { id: "part3", label: "Phần 3: Cực trị 2 biến" },
      { id: "part4", label: "Phần 4: Bội 2 & Đường" },
      { id: "part5", label: "Phần 5: Chuỗi số" }
    ]
      .map(
        (f) =>
          "<button class=\"pill-btn " + (filter === f.id ? "is-active" : "") + "\" type=\"button\" data-theory-filter=\"" + f.id + "\">" +
          f.label +
          "</button>"
      )
      .join("");

    const sections = DATA.theory
      .filter((sec) => filter === "all" || sec.id === filter)
      .map((sec) => {
        const formulasHtml = sec.formulas
          .map(
            (f) =>
              "<div class=\"formula-card\">" +
              "<h4>" + f.title + "</h4>" +
              "<div class=\"formula-math\">" + f.math + "</div>" +
              "<p class=\"formula-note\">" + f.note + "</p>" +
              "</div>"
          )
          .join("");

        const pitfallsHtml = sec.pitfalls.map((p) => "<li>" + p + "</li>").join("");

        const examplesHtml = sec.examples
          .map(
            (ex) =>
              "<div class=\"example-card\">" +
              "<div class=\"example-head\">" +
              "<strong>" + ex.title + "</strong>" +
              "<span class=\"badge-slide\">" + ex.source + "</span>" +
              "</div>" +
              "<div>" + formatRichText(ex.problem) + "</div>" +
              "<details style=\"margin-top:10px\" open>" +
              "<summary style=\"cursor:pointer;font-size:13.5px;font-weight:600;color:var(--accent)\">Lời giải chi tiết</summary>" +
              "<div class=\"solution-box\">" + ex.solution + "</div>" +
              "</details>" +
              "</div>"
          )
          .join("");

        return (
          "<div class=\"card\">" +
          "<div class=\"theory-section-head\">" +
          "<h3 class=\"section-title\" style=\"font-size:16.5px\">" + sec.title + "</h3>" +
          "<button class=\"btn btn-sm\" type=\"button\" data-go-practice=\"" + sec.id + "\">Luyện câu hỏi phần này</button>" +
          "</div>" +
          "<div class=\"formula-grid\">" + formulasHtml + "</div>" +
          "<div class=\"pitfall-box\">" +
          "<h4>Lưu ý tránh mất điểm</h4>" +
          "<ul>" + pitfallsHtml + "</ul>" +
          "</div>" +
          examplesHtml +
          "</div>"
        );
      })
      .join("");

    panel.innerHTML =
      "<div class=\"section-header\">" +
      "<div>" +
      "<h2 class=\"section-title\">Công thức cốt lõi &amp; Ví dụ từ Slide bài giảng</h2>" +
      "<p class=\"section-subtitle\">Tổng hợp đầy đủ công thức trọng tâm và toàn bộ bài mẫu trong slide Tích phân đường.</p>" +
      "</div>" +
      "</div>" +
      "<div class=\"filter-bar\">" + filterBtns + "</div>" +
      "<div class=\"" + (animateFilter ? "filter-content-enter" : "") + "\">" +
      sections +
      "</div>";

    panel.querySelectorAll("[data-theory-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theoryFilter = btn.dataset.theoryFilter;
        saveState();
        renderTheory(true);
      });
    });

    panel.querySelectorAll("[data-go-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceFilter = btn.dataset.goPractice;
        switchTab("practice");
      });
    });

    renderMath(panel);
  }

  /* ---------------- TAB 3: PRACTICE & SLIDE HOMEWORK ---------------- */
  function renderPractice(animateFilter) {
    const panel = document.getElementById("panel-practice");
    const filter = state.practiceFilter;

    const filterBtns = [
      { id: "all", label: "Tất cả (25 câu + 4 BT Slide)" },
      { id: "slide-hw", label: "4 BT Slide TP Đường" },
      { id: "part1", label: "Phần 1 (4)" },
      { id: "part2", label: "Phần 2 (4)" },
      { id: "part3", label: "Phần 3 (6)" },
      { id: "part4", label: "Phần 4 (7)" },
      { id: "part5", label: "Phần 5 (4)" }
    ]
      .map(
        (f) =>
          "<button class=\"pill-btn " + (filter === f.id ? "is-active" : "") + "\" type=\"button\" data-practice-filter=\"" + f.id + "\">" +
          f.label +
          "</button>"
      )
      .join("");

    let slideHtml = "";
    if (filter === "all" || filter === "slide-hw") {
      const hwCards = DATA.slideHomework
        .map((hw) => {
          const shown = !!state.hwShown[hw.id];
          const solved = !!state.hwSolved[hw.id];
          return (
            "<article class=\"question-card\">" +
            "<div class=\"question-meta\">" +
            "<span class=\"q-num\">" + hw.title + "</span>" +
            "<span class=\"q-tag\" style=\"" +
            (solved ? "background:var(--emerald-soft);color:var(--emerald);border-color:var(--emerald-border)" : "") +
            "\">" + (solved ? "Đã hoàn thành" : "Bài tự luận Slide") + "</span>" +
            "</div>" +
            "<div class=\"q-prompt\">" + hw.prompt + "</div>" +
            "<div class=\"slide-hw-actions\">" +
            "<button class=\"btn btn-sm btn-primary\" type=\"button\" data-toggle-hw=\"" + hw.id + "\">" +
            (shown ? "Ẩn lời giải" : "Xem đáp án &amp; lời giải") +
            "</button>" +
            "<button class=\"btn btn-sm " + (solved ? "btn-emerald" : "") + "\" type=\"button\" data-mark-hw=\"" + hw.id + "\">" +
            (solved ? "Đã hiểu bài này" : "Đánh dấu đã làm") +
            "</button>" +
            "</div>" +
            (shown
              ? "<div class=\"solution-box\">" +
                "<p><strong>Đáp số:</strong> " + hw.answer + "</p>" +
                hw.solution +
                "</div>"
              : "") +
            "</article>"
          );
        })
        .join("");

      slideHtml =
        "<div style=\"margin-bottom:22px\">" +
        "<h3 style=\"margin:0 0 10px;font-size:15.5px\">4 Bài tập tự luyện Tích phân đường loại 1 (từ Slide bài giảng)</h3>" +
        hwCards +
        "</div>";
    }

    let mcqHtml = "";
    if (filter !== "slide-hw") {
      const filteredQs = DATA.examQuestions.filter((q) => filter === "all" || q.partId === filter);
      mcqHtml = filteredQs
        .map((q) => {
          const picked = state.practiceAnswers[q.id];
          const hasPicked = typeof picked === "number";
          const isCorrect = hasPicked && picked === q.correctIndex;

          const optsHtml = q.options
            .map((opt, idx) => {
              let cls = "option-btn";
              if (hasPicked) {
                if (idx === q.correctIndex) cls += " is-correct";
                else if (idx === picked) cls += " is-wrong";
              }
              return (
                "<button class=\"" + cls + "\" type=\"button\" data-pq=\"" + q.id + "\" data-opt=\"" + idx + "\">" +
                "<span class=\"option-letter\">" + LETTERS[idx] + "</span>" +
                "<span>" + opt + "</span>" +
                "</button>"
              );
            })
            .join("");

          const feedback = hasPicked
            ? "<div class=\"feedback-banner " + (isCorrect ? "is-correct" : "is-wrong") + "\">" +
              (isCorrect
                ? "Chính xác! Đáp án đúng là " + LETTERS[q.correctIndex] + "."
                : "Chưa đúng. Đáp án đúng là " + LETTERS[q.correctIndex] + ".") +
              "</div>" +
              "<div class=\"solution-box\"><strong>Giải thích:</strong> " + q.solution + "</div>"
            : "";

          const resetBtn = hasPicked
            ? "<button class=\"btn btn-sm\" type=\"button\" data-reset-pq=\"" + q.id + "\">Làm lại câu này</button>"
            : "";

          return (
            "<article class=\"question-card\">" +
            "<div class=\"question-meta\">" +
            "<span class=\"q-num\">Câu " + q.id + "</span>" +
            "<div style=\"display:flex;gap:8px;align-items:center\">" +
            resetBtn +
            "<span class=\"q-tag\">" + q.tag + "</span>" +
            "</div>" +
            "</div>" +
            "<div class=\"q-prompt\">" + formatRichText(q.prompt) + "</div>" +
            "<div class=\"options-grid\">" + optsHtml + "</div>" +
            feedback +
            "</article>"
          );
        })
        .join("");

      if (filter === "all") {
        mcqHtml = "<h3 style=\"margin:0 0 10px;font-size:15.5px\">Ngân hàng 25 câu trắc nghiệm theo ma trận đề thi</h3>" + mcqHtml;
      }
    }

    panel.innerHTML =
      "<div class=\"section-header\">" +
      "<div>" +
      "<h2 class=\"section-title\">Luyện tập theo dạng &amp; 4 Bài tập Slide</h2>" +
      "<p class=\"section-subtitle\">Chọn đáp án để kiểm tra ngay kết quả và xem lời giải từng bước.</p>" +
      "</div>" +
      "</div>" +
      "<div class=\"filter-bar\">" + filterBtns + "</div>" +
      "<div class=\"" + (animateFilter ? "filter-content-enter" : "") + "\">" +
      slideHtml +
      mcqHtml +
      "</div>";

    panel.querySelectorAll("[data-practice-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceFilter = btn.dataset.practiceFilter;
        saveState();
        renderPractice(true);
      });
    });

    panel.querySelectorAll("[data-toggle-hw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleHw;
        state.hwShown[id] = !state.hwShown[id];
        saveState();
        renderPractice();
      });
    });

    panel.querySelectorAll("[data-mark-hw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.markHw;
        state.hwSolved[id] = !state.hwSolved[id];
        saveState();
        renderPractice();
      });
    });

    panel.querySelectorAll("[data-pq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = Number(btn.dataset.pq);
        const optIdx = Number(btn.dataset.opt);
        state.practiceAnswers[qId] = optIdx;
        saveState();
        renderPractice();
        updateHeaderProgress();
      });
    });

    panel.querySelectorAll("[data-reset-pq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = Number(btn.dataset.resetPq);
        delete state.practiceAnswers[qId];
        saveState();
        renderPractice();
        updateHeaderProgress();
      });
    });

    renderMath(panel);
  }

  /* ---------------- TAB 4: MOCK EXAM ---------------- */
  function getActiveExamSet() {
    return EXAM_SETS.find((e) => e.id === state.activeExamId) || EXAM_SETS[0];
  }

  function getActiveExamState() {
    const activeSet = getActiveExamSet();
    if (!state.examsById || typeof state.examsById !== "object") {
      state.examsById = {};
    }
    if (!state.examsById[activeSet.id]) {
      state.examsById[activeSet.id] = createEmptyExamState();
    }
    if (!state.examsById[activeSet.id].answers) {
      state.examsById[activeSet.id].answers = {};
    }
    return state.examsById[activeSet.id];
  }

  function startTimer() {
    const exam = getActiveExamState();
    if (timerRunning || exam.submitted) return;
    timerRunning = true;
    timerInterval = window.setInterval(() => {
      const curExam = getActiveExamState();
      if (curExam.remainingSeconds > 0) {
        curExam.remainingSeconds -= 1;
        saveState();
        updateTimerDom();
        if (curExam.remainingSeconds === 0) {
          stopTimer();
          submitExam(true);
        }
      }
    }, 1000);
    updateTimerDom();
  }

  function stopTimer() {
    timerRunning = false;
    if (timerInterval) {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
    updateTimerDom();
  }

  function updateTimerDom() {
    const exam = getActiveExamState();
    const readout = document.getElementById("exam-timer-readout");
    const toggleBtn = document.getElementById("exam-timer-toggle");
    if (readout) {
      readout.textContent = formatTimer(exam.remainingSeconds);
      readout.classList.toggle("is-warning", exam.remainingSeconds <= 300 && !exam.submitted);
    }
    if (toggleBtn) {
      toggleBtn.textContent = timerRunning ? "Tạm dừng" : "Bắt đầu đếm giờ";
      toggleBtn.disabled = exam.submitted;
    }
  }

  function submitExam(autoByTimeout) {
    const examSet = getActiveExamSet();
    const exam = getActiveExamState();
    if (!autoByTimeout) {
      const answeredCount = Object.keys(exam.answers).length;
      if (answeredCount < examSet.questions.length) {
        const ok = window.confirm(
          "Bạn mới trả lời " + answeredCount + "/" + examSet.questions.length + " câu. Bạn có chắc muốn nộp bài ngay?"
        );
        if (!ok) return;
      }
    }
    stopTimer();
    exam.submitted = true;
    saveState();
    renderExam();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetExam() {
    const examSet = getActiveExamSet();
    stopTimer();
    state.examsById[examSet.id] = createEmptyExamState();
    if (examSet.id === "default") {
      state.exam = state.examsById[examSet.id];
    }
    saveState();
    renderExam();
  }

  function renderExam(animateFilter) {
    const panel = document.getElementById("panel-exam");
    const examSet = getActiveExamSet();
    const exam = getActiveExamState();
    const qs = examSet.questions;
    const answeredCount = Object.keys(exam.answers).length;

    const examPillsHtml = EXAM_SETS.map((set) => {
      const setState = (state.examsById && state.examsById[set.id]) || null;
      let statusSuffix = "";
      if (setState) {
        if (setState.submitted) {
          let setCorrect = 0;
          set.questions.forEach((q) => {
            if (setState.answers && setState.answers[q.id] === q.correctIndex) {
              setCorrect += 1;
            }
          });
          statusSuffix = " <span class=\"mono\" style=\"font-size:11.5px;opacity:0.85\">(" + (setCorrect * 0.4).toFixed(1) + "đ)</span>";
        } else {
          const setDone = setState.answers ? Object.keys(setState.answers).length : 0;
          if (setDone > 0) {
            statusSuffix = " <span class=\"mono\" style=\"font-size:11.5px;opacity:0.85\">(" + setDone + "/25)</span>";
          }
        }
      }
      return (
        "<button class=\"pill-btn " + (examSet.id === set.id ? "is-active" : "") + "\" type=\"button\" data-exam-id=\"" + set.id + "\">" +
        set.label + statusSuffix +
        "</button>"
      );
    }).join("");

    let resultHtml = "";
    if (exam.submitted) {
      let correctCount = 0;
      const partStats = {};
      DATA.examMatrix.parts.forEach((p) => {
        partStats[p.id] = { name: p.name, total: 0, correct: 0 };
      });

      qs.forEach((q) => {
        partStats[q.partId].total += 1;
        if (exam.answers[q.id] === q.correctIndex) {
          correctCount += 1;
          partStats[q.partId].correct += 1;
        }
      });

      const score = (correctCount * 0.4).toFixed(1);
      const passedCk = Number(score) >= 3.0;

      const breakdownHtml = Object.keys(partStats)
        .map((pid) => {
          const st = partStats[pid];
          return (
            "<div class=\"breakdown-item\">" +
            "<strong>" + st.name.split(":")[0] + "</strong>" +
            "<span class=\"mono\">" + st.correct + "/" + st.total + " câu đúng</span>" +
            "</div>"
          );
        })
        .join("");

      resultHtml =
        "<div class=\"exam-result-card\">" +
        "<div class=\"score-row\">" +
        "<div>" +
        "<div style=\"font-size:13px;color:var(--ink-muted)\">KẾT QUẢ " + examSet.label.toUpperCase() + "</div>" +
        "<div class=\"score-big mono\">" + score + " / 10.0 điểm <span style=\"font-size:16px;font-weight:500;color:var(--ink-secondary)\">(" + correctCount + "/25 câu)</span></div>" +
        "</div>" +
        "<span class=\"status-chip " + (passedCk ? "is-pass" : "is-fail") + "\">" +
        (passedCk ? "Đạt ngưỡng CK ≥ 3.0" : "Chưa đạt ngưỡng CK ≥ 3.0") +
        "</span>" +
        "</div>" +
        "<div class=\"breakdown-grid\">" + breakdownHtml + "</div>" +
        "</div>";
    }

    const navGridHtml = qs
      .map((q) => {
        const picked = exam.answers[q.id];
        let cls = "nav-cell";
        if (exam.submitted) {
          cls += picked === q.correctIndex ? " is-correct" : " is-wrong";
        } else if (typeof picked === "number") {
          cls += " is-answered";
        }
        return "<button class=\"" + cls + "\" type=\"button\" data-jump-q=\"" + q.id + "\">" + q.id + "</button>";
      })
      .join("");

    let lastGroupId = null;
    const questionsHtml = qs
      .map((q) => {
        let groupHtml = "";
        if (q.groupId && q.groupId !== lastGroupId && examSet.groups && examSet.groups[q.groupId]) {
          const g = examSet.groups[q.groupId];
          groupHtml =
            "<div class=\"group-context-box\">" +
            "<div class=\"group-context-badge\">" + g.title + "</div>" +
            "<div class=\"group-context-prompt\">" + formatRichText(g.prompt) + "</div>" +
            "</div>";
        }
        lastGroupId = q.groupId || null;

        const picked = exam.answers[q.id];
        const optsHtml = q.options
          .map((opt, idx) => {
            let cls = "option-btn";
            if (exam.submitted) {
              if (idx === q.correctIndex) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            } else if (idx === picked) {
              cls += " is-selected";
            }
            return (
              "<button class=\"" + cls + "\" type=\"button\" data-eq=\"" + q.id + "\" data-opt=\"" + idx + "\" " +
              (exam.submitted ? "disabled" : "") + ">" +
              "<span class=\"option-letter\">" + LETTERS[idx] + "</span>" +
              "<span>" + opt + "</span>" +
              "</button>"
            );
          })
          .join("");

        const solHtml = exam.submitted
          ? "<div class=\"solution-box\">" +
            "<strong>Đáp án đúng: " + LETTERS[q.correctIndex] + ".</strong> " + q.solution +
            "</div>"
          : "";

        return (
          groupHtml +
          "<article id=\"exam-q-" + q.id + "\" class=\"question-card\">" +
          "<div class=\"question-meta\">" +
          "<span class=\"q-num\">Câu " + q.id + "</span>" +
          "<span class=\"q-tag\">" + q.tag + "</span>" +
          "</div>" +
          "<div class=\"q-prompt\">" + formatRichText(q.prompt) + "</div>" +
          "<div class=\"options-grid\">" + optsHtml + "</div>" +
          solHtml +
          "</article>"
        );
      })
      .join("");

    panel.innerHTML =
      "<div class=\"section-header\">" +
      "<div>" +
      "<h2 class=\"section-title\">Đề thi thử 25 câu (" + EXAM_SETS.length + " đề • Thang điểm 10 • 0.4đ/câu)</h2>" +
      "<p class=\"section-subtitle\">Chọn đề bên dưới để luyện thi bấm giờ 60 phút. Tiến độ từng đề được lưu riêng tự động.</p>" +
      "</div>" +
      "</div>" +
      "<div class=\"filter-bar\">" + examPillsHtml + "</div>" +
      "<p class=\"bank-cat-desc\"><strong>" + examSet.title + "</strong> — " + examSet.subtitle + "</p>" +
      "<div class=\"" + (animateFilter ? "filter-content-enter" : "") + "\">" +
      "<div class=\"exam-toolbar\">" +
      "<div class=\"timer-group\">" +
      "<span id=\"exam-timer-readout\" class=\"timer-readout mono\">" + formatTimer(exam.remainingSeconds) + "</span>" +
      "<button id=\"exam-timer-toggle\" class=\"btn\" type=\"button\">" + (timerRunning ? "Tạm dừng" : "Bắt đầu đếm giờ") + "</button>" +
      "<span class=\"meta-pill\">Đã chọn: <strong class=\"mono\" style=\"margin-left:4px\">" + answeredCount + "/25</strong></span>" +
      "</div>" +
      "<div style=\"display:flex;gap:8px;flex-wrap:wrap\">" +
      "<button id=\"exam-reset-btn\" class=\"btn\" type=\"button\">Làm lại đề</button>" +
      "<button id=\"exam-submit-btn\" class=\"btn btn-emerald\" type=\"button\" " + (exam.submitted ? "disabled" : "") + ">Nộp bài</button>" +
      "</div>" +
      "</div>" +
      resultHtml +
      "<div class=\"exam-layout\">" +
      "<aside class=\"exam-sidebar\">" +
      "<h3>Bảng câu hỏi (1–25)</h3>" +
      "<div class=\"nav-grid\">" + navGridHtml + "</div>" +
      "<div class=\"exam-legend\">" +
      (exam.submitted
        ? "Xanh lá: đúng • Đỏ: sai/bỏ trống"
        : "Xanh dương: đã chọn đáp án") +
      "</div>" +
      "</aside>" +
      "<div>" + questionsHtml + "</div>" +
      "</div>" +
      "</div>";

    panel.querySelectorAll("[data-exam-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.dataset.examId;
        if (nextId === state.activeExamId) return;
        stopTimer();
        state.activeExamId = nextId;
        saveState();
        renderExam(true);
      });
    });

    const toggleBtn = document.getElementById("exam-timer-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        if (timerRunning) stopTimer();
        else startTimer();
      });
    }

    const submitBtn = document.getElementById("exam-submit-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => submitExam(false));
    }

    const resetBtn = document.getElementById("exam-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (window.confirm("Xóa đáp án hiện tại và đặt lại đồng hồ 60 phút cho " + examSet.label + "?")) {
          resetExam();
        }
      });
    }

    panel.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById("exam-q-" + btn.dataset.jumpQ);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    panel.querySelectorAll("[data-eq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const curExam = getActiveExamState();
        if (curExam.submitted) return;
        const qId = Number(btn.dataset.eq);
        const optIdx = Number(btn.dataset.opt);
        curExam.answers[qId] = optIdx;
        if (getActiveExamSet().id === "default") {
          state.exam = curExam;
        }
        saveState();
        renderExam();
      });
    });

    updateTimerDom();
    renderMath(panel);
  }

  /* ---------------- TAB 5: QUESTION BANK & MOCK 22-23 ---------------- */
  const BANK_Q_MAP = {};
  if (BANK_DATA && Array.isArray(BANK_DATA.questions)) {
    BANK_DATA.questions.forEach((q) => {
      BANK_Q_MAP[q.id] = q;
    });
  }

  function startBankTimer() {
    if (bankTimerRunning || state.bank.mockExam.submitted) return;
    bankTimerRunning = true;
    bankTimerInterval = window.setInterval(() => {
      if (state.bank.mockExam.remainingSeconds > 0) {
        state.bank.mockExam.remainingSeconds -= 1;
        saveState();
        updateBankTimerDom();
        if (state.bank.mockExam.remainingSeconds === 0) {
          stopBankTimer();
          submitBankMockExam(true);
        }
      }
    }, 1000);
    updateBankTimerDom();
  }

  function stopBankTimer() {
    bankTimerRunning = false;
    if (bankTimerInterval) {
      window.clearInterval(bankTimerInterval);
      bankTimerInterval = null;
    }
    updateBankTimerDom();
  }

  function updateBankTimerDom() {
    const readout = document.getElementById("bank-timer-readout");
    const toggleBtn = document.getElementById("bank-timer-toggle");
    if (readout) {
      readout.textContent = formatTimer(state.bank.mockExam.remainingSeconds);
      readout.classList.toggle(
        "is-warning",
        state.bank.mockExam.remainingSeconds <= 300 && !state.bank.mockExam.submitted
      );
    }
    if (toggleBtn) {
      toggleBtn.textContent = bankTimerRunning ? "Tạm dừng" : "Bắt đầu đếm giờ";
      toggleBtn.disabled = state.bank.mockExam.submitted;
    }
  }

  function submitBankMockExam(autoByTimeout) {
    const mockQs = BANK_DATA ? BANK_DATA.questions.filter((q) => q.category === "mock2223") : [];
    if (!autoByTimeout) {
      const answeredCount = Object.keys(state.bank.mockExam.answers).length;
      if (answeredCount < mockQs.length) {
        const ok = window.confirm(
          "Bạn mới trả lời " + answeredCount + "/" + mockQs.length + " câu. Bạn có chắc muốn nộp bài ngay?"
        );
        if (!ok) return;
      }
    }
    stopBankTimer();
    state.bank.mockExam.submitted = true;
    saveState();
    renderBank();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetBankMockExam() {
    stopBankTimer();
    state.bank.mockExam = {
      answers: {},
      submitted: false,
      remainingSeconds: EXAM_DURATION_SEC
    };
    saveState();
    renderBank();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function generateRandomBankIds(source) {
    if (!BANK_DATA) return [];
    const poolBase = BANK_DATA.questions.filter((q) => q.category !== "mock2223");
    let pool = [];
    if (source === "final_mix") {
      // Chuẩn chương trình thi cuối kỳ: TPSR (Ch2), Chuỗi không tham số (Ch3 trừ tham số & đan dấu), Cực trị (Ch4)
      pool = poolBase.filter((q) => {
        if (q.category === "ch2" || q.category === "ch4") return true;
        if (q.category === "ch3") {
          return q.subtopic === "ch3_theory" || q.subtopic === "ch3_partial" || q.subtopic === "ch3_pos" ||
            (q.subtopic === "ch3_pair" && q.num <= 68);
        }
        return false;
      });
    } else if (source === "focus") {
      pool = poolBase.filter((q) => {
        const picked = state.bank.answers[q.id];
        return typeof picked !== "number" || picked !== q.correctIndex;
      });
      if (pool.length < 25) {
        const existingIds = new Set(pool.map((q) => q.id));
        const extra = shuffleArray(poolBase.filter((q) => !existingIds.has(q.id)));
        pool = pool.concat(extra.slice(0, 25 - pool.length));
      }
    } else {
      pool = poolBase;
    }
    return shuffleArray(pool).slice(0, 25).map((q) => q.id);
  }

  function getBankPool(category) {
    if (!BANK_DATA) return [];
    if (category === "random") {
      if (!state.bank.randomIds || state.bank.randomIds.length === 0) {
        state.bank.randomIds = generateRandomBankIds(state.bank.randomSource || "final_mix");
        saveState();
      }
      return state.bank.randomIds.map((id) => BANK_Q_MAP[id]).filter(Boolean);
    }
    if (category === "mock2223") {
      return BANK_DATA.questions.filter((q) => q.category === "mock2223");
    }
    const sub = state.bank.subtopic[category];
    return BANK_DATA.questions.filter((q) => q.category === category && (!sub || q.subtopic === sub));
  }

  function computeBankStats(qs) {
    let answered = 0;
    let correct = 0;
    qs.forEach((q) => {
      const picked = state.bank.answers[q.id];
      if (typeof picked === "number") {
        answered += 1;
        if (picked === q.correctIndex) correct += 1;
      }
    });
    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { total: qs.length, answered, correct, pct };
  }

  function buildBankQuestionInnerHtml(q, showSourceTag) {
    const picked = state.bank.answers[q.id];
    const hasPicked = typeof picked === "number";
    const isCorrect = hasPicked && picked === q.correctIndex;

    const optsHtml = q.options
      .map((opt, idx) => {
        let cls = "option-btn";
        if (hasPicked) {
          if (idx === q.correctIndex) cls += " is-correct";
          else if (idx === picked) cls += " is-wrong";
        }
        return (
          "<button class=\"" + cls + "\" type=\"button\" data-bq=\"" + q.id + "\" data-opt=\"" + idx + "\">" +
          "<span class=\"option-letter\">" + LETTERS[idx] + "</span>" +
          "<span>" + opt + "</span>" +
          "</button>"
        );
      })
      .join("");

    const feedback = hasPicked
      ? "<div class=\"feedback-banner " + (isCorrect ? "is-correct" : "is-wrong") + "\">" +
        (isCorrect
          ? "Chính xác! Đáp án đúng là " + LETTERS[q.correctIndex] + "."
          : "Chưa đúng. Đáp án đúng là " + LETTERS[q.correctIndex] + ".") +
        "</div>" +
        "<div class=\"solution-box\"><strong>Giải thích:</strong> " + q.solution + "</div>"
      : "";

    const resetBtn = hasPicked
      ? "<button class=\"btn btn-sm\" type=\"button\" data-reset-bq=\"" + q.id + "\">Làm lại</button>"
      : "";

    const displayTag = showSourceTag ? q.tag + " • Câu " + q.num : q.tag;
    const titleNum = showSourceTag ? "Câu " + q.num + " (" + q.tag.split("•")[0].trim() + ")" : "Câu " + q.num;

    return (
      "<div class=\"question-meta\">" +
      "<span class=\"q-num\">" + titleNum + "</span>" +
      "<div style=\"display:flex;gap:8px;align-items:center;flex-wrap:wrap\">" +
      resetBtn +
      "<span class=\"q-tag\">" + displayTag + "</span>" +
      "</div>" +
      "</div>" +
      "<div class=\"q-prompt\">" + formatRichText(q.prompt) + "</div>" +
      "<div class=\"options-grid\">" + optsHtml + "</div>" +
      feedback
    );
  }

  function renderBankQuestionListHtml(qs, showSourceTag) {
    if (!qs.length) {
      return "<div class=\"empty-state\">Không có câu hỏi nào phù hợp với bộ lọc hiện tại.</div>";
    }
    let lastGroupId = null;
    return qs
      .map((q) => {
        let groupHtml = "";
        if (q.groupId && q.groupId !== lastGroupId && BANK_DATA.groups[q.groupId]) {
          const g = BANK_DATA.groups[q.groupId];
          groupHtml =
            "<div class=\"group-context-box\">" +
            "<div class=\"group-context-badge\">" + g.title + "</div>" +
            "<div class=\"group-context-prompt\">" + formatRichText(g.prompt) + "</div>" +
            "</div>";
        }
        lastGroupId = q.groupId || null;

        return (
          groupHtml +
          "<article class=\"question-card\" data-bq-card=\"" + q.id + "\">" +
          buildBankQuestionInnerHtml(q, showSourceTag) +
          "</article>"
        );
      })
      .join("");
  }

  function buildPaginationHtml(page, totalPages, totalItems, startIdx, endIdx) {
    if (totalPages <= 1) return "";
    let pageBtns =
      "<button class=\"page-btn\" type=\"button\" data-bank-page=\"" + (page - 1) + "\" " +
      (page <= 1 ? "disabled" : "") + ">&lsaquo;</button>";
    for (let p = 1; p <= totalPages; p++) {
      pageBtns +=
        "<button class=\"page-btn " + (p === page ? "is-active" : "") + "\" type=\"button\" data-bank-page=\"" + p + "\">" +
        p +
        "</button>";
    }
    pageBtns +=
      "<button class=\"page-btn\" type=\"button\" data-bank-page=\"" + (page + 1) + "\" " +
      (page >= totalPages ? "disabled" : "") + ">&rsaquo;</button>";

    return (
      "<div class=\"pagination-bar\">" +
      "<span class=\"pagination-info\">Hiển thị câu " + (startIdx + 1) + "–" + endIdx + " / " + totalItems + " câu</span>" +
      "<div class=\"pagination-pages\">" + pageBtns + "</div>" +
      "</div>"
    );
  }

  function bindBankQuestionEvents(container, showSourceTag) {
    container.querySelectorAll("[data-bq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.bq;
        const optIdx = Number(btn.dataset.opt);
        state.bank.answers[qId] = optIdx;
        saveState();

        if (state.bank.statusFilter === "all") {
          const card = container.querySelector("[data-bq-card=\"" + qId + "\"]");
          const qObj = BANK_Q_MAP[qId];
          if (card && qObj) {
            card.innerHTML = buildBankQuestionInnerHtml(qObj, showSourceTag);
            bindBankQuestionEvents(card, showSourceTag);
            renderMath(card);
            updateBankLiveStats();
            updateHeaderProgress();
            return;
          }
        }
        renderBank();
        updateHeaderProgress();
      });
    });

    container.querySelectorAll("[data-reset-bq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.dataset.resetBq;
        delete state.bank.answers[qId];
        saveState();

        if (state.bank.statusFilter === "all") {
          const card = container.querySelector("[data-bq-card=\"" + qId + "\"]");
          const qObj = BANK_Q_MAP[qId];
          if (card && qObj) {
            card.innerHTML = buildBankQuestionInnerHtml(qObj, showSourceTag);
            bindBankQuestionEvents(card, showSourceTag);
            renderMath(card);
            updateBankLiveStats();
            updateHeaderProgress();
            return;
          }
        }
        renderBank();
        updateHeaderProgress();
      });
    });
  }

  function updateBankLiveStats() {
    const cat = state.bank.category;
    const statsEl = document.getElementById("bank-stats-readout");
    if (statsEl) {
      const pool = getBankPool(cat);
      const st = computeBankStats(pool);
      statsEl.innerHTML =
        "<span>Đã làm: <strong class=\"mono\">" + st.answered + "/" + st.total + "</strong></span>" +
        "<span>• Đúng: <strong class=\"mono\" style=\"color:var(--emerald)\">" + st.correct + "</strong>" +
        (st.answered > 0 ? " (" + st.pct + "%)" : "") + "</span>";
    }
    if (BANK_DATA) {
      BANK_DATA.categories.forEach((c) => {
        if (c.id === "random") return;
        const pillBadge = document.querySelector("[data-bank-cat-count=\"" + c.id + "\"]");
        if (pillBadge) {
          const catQs = BANK_DATA.questions.filter((q) => q.category === c.id);
          const done = catQs.filter((q) => typeof state.bank.answers[q.id] === "number").length;
          pillBadge.textContent = done > 0 ? done + "/" + c.count : String(c.count);
        }
      });
    }
  }

  function renderBankMockExam(panel) {
    const mockQs = BANK_DATA.questions.filter((q) => q.category === "mock2223");
    const exam = state.bank.mockExam;
    const answeredCount = Object.keys(exam.answers).length;

    let resultHtml = "";
    if (exam.submitted) {
      let correctCount = 0;
      const groupStats = {
        series: { name: "Chuỗi số & Đan dấu", total: 0, correct: 0 },
        extrema: { name: "Cực trị 2 biến", total: 0, correct: 0 },
        partial: { name: "Tổng riêng phần", total: 0, correct: 0 },
        tpsr: { name: "Tích phân suy rộng", total: 0, correct: 0 }
      };
      mockQs.forEach((q) => {
        const key = q.subtopic.replace("mock_", "");
        if (groupStats[key]) groupStats[key].total += 1;
        if (exam.answers[q.id] === q.correctIndex) {
          correctCount += 1;
          if (groupStats[key]) groupStats[key].correct += 1;
        }
      });
      const score = (correctCount * 0.4).toFixed(1);
      const passedCk = Number(score) >= 3.0;
      const breakdownHtml = Object.keys(groupStats)
        .map((k) => {
          const st = groupStats[k];
          return (
            "<div class=\"breakdown-item\">" +
            "<strong>" + st.name + "</strong>" +
            "<span class=\"mono\">" + st.correct + "/" + st.total + " câu đúng</span>" +
            "</div>"
          );
        })
        .join("");

      resultHtml =
        "<div class=\"exam-result-card\">" +
        "<div class=\"score-row\">" +
        "<div>" +
        "<div style=\"font-size:13px;color:var(--ink-muted)\">KẾT QUẢ ĐỀ MINH HỌA HK1 2022–2023</div>" +
        "<div class=\"score-big mono\">" + score + " / 10.0 điểm <span style=\"font-size:16px;font-weight:500;color:var(--ink-secondary)\">(" + correctCount + "/25 câu)</span></div>" +
        "</div>" +
        "<span class=\"status-chip " + (passedCk ? "is-pass" : "is-fail") + "\">" +
        (passedCk ? "Đạt ngưỡng CK ≥ 3.0" : "Chưa đạt ngưỡng CK ≥ 3.0") +
        "</span>" +
        "</div>" +
        "<div class=\"breakdown-grid\">" + breakdownHtml + "</div>" +
        "</div>";
    }

    const navGridHtml = mockQs
      .map((q) => {
        const picked = exam.answers[q.id];
        let cls = "nav-cell";
        if (exam.submitted) {
          cls += picked === q.correctIndex ? " is-correct" : " is-wrong";
        } else if (typeof picked === "number") {
          cls += " is-answered";
        }
        return "<button class=\"" + cls + "\" type=\"button\" data-bank-jump=\"" + q.id + "\">" + q.num + "</button>";
      })
      .join("");

    let lastGroupId = null;
    const questionsHtml = mockQs
      .map((q) => {
        let groupHtml = "";
        if (q.groupId && q.groupId !== lastGroupId && BANK_DATA.groups[q.groupId]) {
          const g = BANK_DATA.groups[q.groupId];
          groupHtml =
            "<div class=\"group-context-box\">" +
            "<div class=\"group-context-badge\">" + g.title + "</div>" +
            "<div class=\"group-context-prompt\">" + formatRichText(g.prompt) + "</div>" +
            "</div>";
        }
        lastGroupId = q.groupId || null;

        const picked = exam.answers[q.id];
        const optsHtml = q.options
          .map((opt, idx) => {
            let cls = "option-btn";
            if (exam.submitted) {
              if (idx === q.correctIndex) cls += " is-correct";
              else if (idx === picked) cls += " is-wrong";
            } else if (idx === picked) {
              cls += " is-selected";
            }
            return (
              "<button class=\"" + cls + "\" type=\"button\" data-bmq=\"" + q.id + "\" data-opt=\"" + idx + "\" " +
              (exam.submitted ? "disabled" : "") + ">" +
              "<span class=\"option-letter\">" + LETTERS[idx] + "</span>" +
              "<span>" + opt + "</span>" +
              "</button>"
            );
          })
          .join("");

        const solHtml = exam.submitted
          ? "<div class=\"solution-box\">" +
            "<strong>Đáp án đúng: " + LETTERS[q.correctIndex] + ".</strong> " + q.solution +
            "</div>"
          : "";

        return (
          groupHtml +
          "<article id=\"bank-eq-" + q.id + "\" class=\"question-card\">" +
          "<div class=\"question-meta\">" +
          "<span class=\"q-num\">Câu " + q.num + "</span>" +
          "<span class=\"q-tag\">" + q.tag + "</span>" +
          "</div>" +
          "<div class=\"q-prompt\">" + formatRichText(q.prompt) + "</div>" +
          "<div class=\"options-grid\">" + optsHtml + "</div>" +
          solHtml +
          "</article>"
        );
      })
      .join("");

    return (
      "<div class=\"exam-toolbar\">" +
      "<div class=\"timer-group\">" +
      "<span id=\"bank-timer-readout\" class=\"timer-readout mono\">" + formatTimer(exam.remainingSeconds) + "</span>" +
      "<button id=\"bank-timer-toggle\" class=\"btn\" type=\"button\">" + (bankTimerRunning ? "Tạm dừng" : "Bắt đầu đếm giờ") + "</button>" +
      "<span class=\"meta-pill\">Đã chọn: <strong class=\"mono\" style=\"margin-left:4px\">" + answeredCount + "/25</strong></span>" +
      "</div>" +
      "<div style=\"display:flex;gap:8px;flex-wrap:wrap\">" +
      "<button id=\"bank-exam-reset-btn\" class=\"btn\" type=\"button\">Làm lại đề</button>" +
      "<button id=\"bank-exam-submit-btn\" class=\"btn btn-emerald\" type=\"button\" " + (exam.submitted ? "disabled" : "") + ">Nộp bài</button>" +
      "</div>" +
      "</div>" +
      resultHtml +
      "<div class=\"exam-layout\">" +
      "<aside class=\"exam-sidebar\">" +
      "<h3>Bảng câu hỏi (1–25)</h3>" +
      "<div class=\"nav-grid\">" + navGridHtml + "</div>" +
      "<div class=\"exam-legend\">" +
      (exam.submitted ? "Xanh lá: đúng • Đỏ: sai/bỏ trống" : "Xanh dương: đã chọn đáp án") +
      "</div>" +
      "</aside>" +
      "<div>" + questionsHtml + "</div>" +
      "</div>"
    );
  }

  function renderBank(animateFilter) {
    const panel = document.getElementById("panel-bank");
    if (!panel || !BANK_DATA) return;

    const cat = state.bank.category || "mock2223";
    const catMeta = BANK_DATA.categories.find((c) => c.id === cat) || BANK_DATA.categories[0];

    const catBtnsHtml = BANK_DATA.categories
      .map((c) => {
        let countLabel = String(c.count);
        if (c.id !== "random") {
          const catQs = BANK_DATA.questions.filter((q) => q.category === c.id);
          const done = catQs.filter((q) => typeof state.bank.answers[q.id] === "number").length;
          if (done > 0) countLabel = done + "/" + c.count;
        }
        return (
          "<button class=\"pill-btn " + (cat === c.id ? "is-active" : "") + "\" type=\"button\" data-bank-cat=\"" + c.id + "\">" +
          c.label + " <span class=\"mono\" style=\"font-size:11.5px;opacity:0.85\" data-bank-cat-count=\"" + c.id + "\">(" + countLabel + ")</span>" +
          "</button>"
        );
      })
      .join("");

    let subtopicHtml = "";
    if (catMeta.subtopics && catMeta.subtopics.length > 0) {
      const activeSub = state.bank.subtopic[cat] || catMeta.subtopics[0].id;
      state.bank.subtopic[cat] = activeSub;
      subtopicHtml =
        "<div class=\"bank-subtopic-bar\">" +
        catMeta.subtopics
          .map(
            (s) =>
              "<button class=\"pill-btn pill-btn--sub " + (activeSub === s.id ? "is-active" : "") + "\" type=\"button\" data-bank-sub=\"" + s.id + "\">" +
              s.label +
              "</button>"
          )
          .join("") +
        "</div>";
    }

    let bodyHtml = "";
    const isMockExamMode = cat === "mock2223" && state.bank.mockMode === "exam";

    if (cat === "mock2223") {
      const modeSwitchHtml =
        "<div class=\"bank-toolbar\">" +
        "<div class=\"bank-stats\">" +
        "<strong>Chế độ Đề minh họa HK1 2022–2023:</strong>" +
        "</div>" +
        "<div class=\"bank-toolbar-controls\">" +
        "<div class=\"mode-switch\" role=\"group\" aria-label=\"Chế độ làm bài\">" +
        "<button class=\"mode-btn " + (!isMockExamMode ? "is-active" : "") + "\" type=\"button\" data-mock-mode=\"practice\">Luyện tập (xem giải ngay)</button>" +
        "<button class=\"mode-btn " + (isMockExamMode ? "is-active" : "") + "\" type=\"button\" data-mock-mode=\"exam\">Thi thử 25 câu (60 phút)</button>" +
        "</div>" +
        "</div>" +
        "</div>";

      if (isMockExamMode) {
        bodyHtml = modeSwitchHtml + renderBankMockExam(panel);
      } else {
        const pool = getBankPool("mock2223");
        const st = computeBankStats(pool);
        const filtered = pool.filter((q) => {
          const picked = state.bank.answers[q.id];
          if (state.bank.statusFilter === "unanswered") return typeof picked !== "number";
          if (state.bank.statusFilter === "wrong") return typeof picked === "number" && picked !== q.correctIndex;
          return true;
        });

        bodyHtml =
          modeSwitchHtml +
          "<div class=\"bank-toolbar\">" +
          "<div id=\"bank-stats-readout\" class=\"bank-stats\">" +
          "<span>Đã làm: <strong class=\"mono\">" + st.answered + "/" + st.total + "</strong></span>" +
          "<span>• Đúng: <strong class=\"mono\" style=\"color:var(--emerald)\">" + st.correct + "</strong>" +
          (st.answered > 0 ? " (" + st.pct + "%)" : "") + "</span>" +
          "</div>" +
          "<div class=\"bank-toolbar-controls\">" +
          "<div class=\"mode-switch\">" +
          "<button class=\"mode-btn " + (state.bank.statusFilter === "all" ? "is-active" : "") + "\" type=\"button\" data-bank-status=\"all\">Tất cả</button>" +
          "<button class=\"mode-btn " + (state.bank.statusFilter === "unanswered" ? "is-active" : "") + "\" type=\"button\" data-bank-status=\"unanswered\">Chưa làm</button>" +
          "<button class=\"mode-btn " + (state.bank.statusFilter === "wrong" ? "is-active" : "") + "\" type=\"button\" data-bank-status=\"wrong\">Làm sai</button>" +
          "</div>" +
          "<button class=\"btn btn-sm\" type=\"button\" id=\"bank-reset-scope-btn\">Làm lại mục này</button>" +
          "</div>" +
          "</div>" +
          renderBankQuestionListHtml(filtered, false);
      }
    } else if (cat === "random") {
      const source = state.bank.randomSource || "final_mix";
      const pool = getBankPool("random");
      const st = computeBankStats(pool);

      bodyHtml =
        "<div class=\"bank-subtopic-bar\">" +
        "<button class=\"pill-btn pill-btn--sub " + (source === "final_mix" ? "is-active" : "") + "\" type=\"button\" data-random-source=\"final_mix\">Trộn chuẩn cuối kỳ (Ch.2–4)</button>" +
        "<button class=\"pill-btn pill-btn--sub " + (source === "all" ? "is-active" : "") + "\" type=\"button\" data-random-source=\"all\">Toàn bộ kho (Ch.1–4)</button>" +
        "<button class=\"pill-btn pill-btn--sub " + (source === "focus" ? "is-active" : "") + "\" type=\"button\" data-random-source=\"focus\">Ưu tiên câu chưa làm / sai</button>" +
        "</div>" +
        "<div class=\"bank-toolbar\">" +
        "<div id=\"bank-stats-readout\" class=\"bank-stats\">" +
        "<span>Bộ 25 câu hiện tại: <strong class=\"mono\">" + st.answered + "/" + st.total + "</strong></span>" +
        "<span>• Đúng: <strong class=\"mono\" style=\"color:var(--emerald)\">" + st.correct + "</strong>" +
        (st.answered > 0 ? " (" + st.pct + "%)" : "") + "</span>" +
        "</div>" +
        "<div class=\"bank-toolbar-controls\">" +
        "<button class=\"btn btn-sm\" type=\"button\" id=\"bank-reset-scope-btn\">Xóa đáp án bộ này</button>" +
        "<button class=\"btn btn-sm btn-primary\" type=\"button\" id=\"bank-regen-random-btn\">Tạo bộ 25 câu mới</button>" +
        "</div>" +
        "</div>" +
        renderBankQuestionListHtml(pool, true);
    } else {
      const pool = getBankPool(cat);
      const st = computeBankStats(pool);
      const filtered = pool.filter((q) => {
        const picked = state.bank.answers[q.id];
        if (state.bank.statusFilter === "unanswered") return typeof picked !== "number";
        if (state.bank.statusFilter === "wrong") return typeof picked === "number" && picked !== q.correctIndex;
        return true;
      });
      const totalPages = Math.max(1, Math.ceil(filtered.length / BANK_PAGE_SIZE));
      if (state.bank.page > totalPages) state.bank.page = totalPages;
      if (state.bank.page < 1) state.bank.page = 1;
      const startIdx = (state.bank.page - 1) * BANK_PAGE_SIZE;
      const endIdx = Math.min(startIdx + BANK_PAGE_SIZE, filtered.length);
      const pageItems = filtered.slice(startIdx, endIdx);
      const pagerHtml = buildPaginationHtml(state.bank.page, totalPages, filtered.length, startIdx, endIdx);

      bodyHtml =
        "<div class=\"bank-toolbar\">" +
        "<div id=\"bank-stats-readout\" class=\"bank-stats\">" +
        "<span>Đã làm: <strong class=\"mono\">" + st.answered + "/" + st.total + "</strong></span>" +
        "<span>• Đúng: <strong class=\"mono\" style=\"color:var(--emerald)\">" + st.correct + "</strong>" +
        (st.answered > 0 ? " (" + st.pct + "%)" : "") + "</span>" +
        "</div>" +
        "<div class=\"bank-toolbar-controls\">" +
        "<div class=\"mode-switch\">" +
        "<button class=\"mode-btn " + (state.bank.statusFilter === "all" ? "is-active" : "") + "\" type=\"button\" data-bank-status=\"all\">Tất cả</button>" +
        "<button class=\"mode-btn " + (state.bank.statusFilter === "unanswered" ? "is-active" : "") + "\" type=\"button\" data-bank-status=\"unanswered\">Chưa làm</button>" +
        "<button class=\"mode-btn " + (state.bank.statusFilter === "wrong" ? "is-active" : "") + "\" type=\"button\" data-bank-status=\"wrong\">Làm sai</button>" +
        "</div>" +
        "<button class=\"btn btn-sm\" type=\"button\" id=\"bank-reset-scope-btn\">Làm lại mục này</button>" +
        "</div>" +
        "</div>" +
        pagerHtml +
        renderBankQuestionListHtml(pageItems, false) +
        pagerHtml;
    }

    panel.innerHTML =
      "<div class=\"section-header\">" +
      "<div>" +
      "<h2 class=\"section-title\">Kho bài tập trắc nghiệm &amp; Đề minh họa (299 câu)</h2>" +
      "<p class=\"section-subtitle\">Tổng hợp đầy đủ Đề minh họa HK1 2022–2023 và 4 chương bài tập Toán cao cấp 1 kèm lời giải chi tiết.</p>" +
      "</div>" +
      "</div>" +
      "<div class=\"filter-bar\">" + catBtnsHtml + "</div>" +
      "<p class=\"bank-cat-desc\">" + catMeta.description + "</p>" +
      subtopicHtml +
      "<div class=\"" + (animateFilter ? "filter-content-enter" : "") + "\">" +
      bodyHtml +
      "</div>";

    // Bind category pills
    panel.querySelectorAll("[data-bank-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bank.category = btn.dataset.bankCat;
        state.bank.page = 1;
        state.bank.statusFilter = "all";
        saveState();
        renderBank(true);
      });
    });

    // Bind subtopic pills
    panel.querySelectorAll("[data-bank-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bank.subtopic[cat] = btn.dataset.bankSub;
        state.bank.page = 1;
        saveState();
        renderBank(true);
      });
    });

    // Bind mock mode switch
    panel.querySelectorAll("[data-mock-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bank.mockMode = btn.dataset.mockMode;
        if (state.bank.mockMode !== "exam") stopBankTimer();
        saveState();
        renderBank(true);
      });
    });

    // Bind status filter
    panel.querySelectorAll("[data-bank-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bank.statusFilter = btn.dataset.bankStatus;
        state.bank.page = 1;
        saveState();
        renderBank(true);
      });
    });

    // Bind pagination
    panel.querySelectorAll("[data-bank-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        state.bank.page = Number(btn.dataset.bankPage);
        saveState();
        renderBank(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Bind random source & regenerate
    panel.querySelectorAll("[data-random-source]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bank.randomSource = btn.dataset.randomSource;
        state.bank.randomIds = generateRandomBankIds(state.bank.randomSource);
        saveState();
        renderBank(true);
      });
    });

    const regenBtn = document.getElementById("bank-regen-random-btn");
    if (regenBtn) {
      regenBtn.addEventListener("click", () => {
        state.bank.randomIds = generateRandomBankIds(state.bank.randomSource || "final_mix");
        saveState();
        renderBank(true);
      });
    }

    const resetScopeBtn = document.getElementById("bank-reset-scope-btn");
    if (resetScopeBtn) {
      resetScopeBtn.addEventListener("click", () => {
        const pool = getBankPool(cat);
        if (window.confirm("Xóa toàn bộ đáp án đã chọn trong mục đang xem (" + pool.length + " câu)?")) {
          pool.forEach((q) => {
            delete state.bank.answers[q.id];
          });
          saveState();
          renderBank(true);
          updateHeaderProgress();
        }
      });
    }

    // Bind mock exam mode events
    if (isMockExamMode) {
      const bToggleBtn = document.getElementById("bank-timer-toggle");
      if (bToggleBtn) {
        bToggleBtn.addEventListener("click", () => {
          if (bankTimerRunning) stopBankTimer();
          else startBankTimer();
        });
      }
      const bSubmitBtn = document.getElementById("bank-exam-submit-btn");
      if (bSubmitBtn) {
        bSubmitBtn.addEventListener("click", () => submitBankMockExam(false));
      }
      const bResetBtn = document.getElementById("bank-exam-reset-btn");
      if (bResetBtn) {
        bResetBtn.addEventListener("click", () => {
          if (window.confirm("Xóa đáp án hiện tại và đặt lại đồng hồ 60 phút?")) {
            resetBankMockExam();
          }
        });
      }
      panel.querySelectorAll("[data-bank-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = document.getElementById("bank-eq-" + btn.dataset.bankJump);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });
      panel.querySelectorAll("[data-bmq]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.bank.mockExam.submitted) return;
          const qId = btn.dataset.bmq;
          const optIdx = Number(btn.dataset.opt);
          state.bank.mockExam.answers[qId] = optIdx;
          saveState();
          renderBank();
        });
      });
      updateBankTimerDom();
    } else {
      bindBankQuestionEvents(panel, cat === "random");
    }

    renderMath(panel);
  }

  /* ---------------- INIT ---------------- */
  function init() {
    ensureTabIndicator();

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    window.addEventListener("resize", () => updateTabIndicator(true));

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateTabIndicator(true));
    }

    const resetAllBtn = document.getElementById("reset-all-btn");
    if (resetAllBtn) {
      resetAllBtn.addEventListener("click", () => {
        if (window.confirm("Bạn muốn xóa toàn bộ tiến độ lộ trình, luyện tập và bài thi thử?")) {
          stopTimer();
          stopBankTimer();
          state = createDefaultState();
          saveState();
          switchTab("roadmap");
        }
      });
    }

    switchTab(state.activeTab || "roadmap", true);

    // Re-render math once deferred KaTeX auto-render finishes loading
    window.addEventListener("load", () => {
      const activePanel = document.getElementById("panel-" + state.activeTab);
      renderMath(activePanel);
      updateTabIndicator(true);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
