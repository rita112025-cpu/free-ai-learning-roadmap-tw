(function () {
  "use strict";

  const CHECKED_ON = "2026-09-19";
  const CLOUD_CHOICES = new Set(["c-w3-1", "c-w3-2", "c-w3-3"]);

  const platformClaims = [
    "特定課程有完成證書",
    "多為付費；優惠依方案",
    "未提供一般課程證書",
    "特定課程有證書",
    "Learn 模組免費；認證考試另計",
    "未載明一般課程證書",
    "指定路徑有數位憑證",
    "免費／訂閱內容並存",
    "部分免費；學習證明需 PRO",
    "指定課程可免費取得證書",
  ];

  const tasks = {
    "b-w1-1": {
      title: "Google AI Essentials",
      url: "https://grow.google/ai-essentials/",
      access: "7 天試用後採月費訂閱；各地價格可能不同",
      credential: "完成付費課程可取得 Google 證書",
      hours: 1.5,
    },
    "b-w1-2": {
      title: "IBM Exploring Artificial Intelligence",
      url: "https://skillsbuild.org/adult-learners/try-it-before-you-register",
      access: "可免費訪客試學；完整目錄需免費註冊",
      credential: "僅指定學習路徑提供數位憑證",
      hours: 2,
    },
    "b-w1-3": {
      title: "OpenAI Academy：ChatGPT fundamentals",
      url: "https://academy.openai.com/en/public/clubs/work-users-ynjqu/resources/chatgpt-basics",
      access: "公開資源，可免費閱讀",
      credential: "官方頁面未載明完成證書",
      hours: 1.5,
    },
    "b-w2-1": {
      title: "Anthropic AI Fluency: Framework & Foundations",
      url: "https://anthropic.skilljar.com/ai-fluency-framework-foundations/291870",
      access: "官方頁面標示免費",
      credential: "完成課程及期末評量可取得完成證書",
      hours: 2,
    },
    "b-w2-2": {
      title: "ChatGPT Prompt Engineering for Developers",
      url: "https://learn.deeplearning.ai/courses/chatgpt-prompt-eng",
      access: "平台測試期間可免費學習，政策可能調整",
      credential: "學習證明及評分作業屬 PRO 方案",
      hours: 1.5,
    },
    "b-w2-3": {
      title: "Hugging Face Agents Course：Unit 1",
      url: "https://huggingface.co/learn/agents-course/unit1/introduction",
      access: "課程與認證流程免費",
      credential: "完成 Unit 1 並通過測驗可取得基礎證書",
      hours: 3,
    },
    "b-w3-1": {
      title: "Microsoft：AI concepts for developers",
      url: "https://learn.microsoft.com/en-us/training/paths/ai-concepts/",
      access: "Microsoft Learn 模組可免費學習",
      credential: "模組成就不等同付費認證考試",
      hours: 3,
    },
    "b-w3-2": {
      title: "Amazon Bedrock：What is prompt engineering?",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-prompt-engineering.html",
      access: "官方文件免費；實際使用 Amazon Bedrock 可能收費",
      credential: "無課程證書",
      hours: 3,
    },
    "b-w3-3": {
      title: "NVIDIA Generative AI Explained",
      url: "https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-FX-07+V1",
      access: "官方課程標示免費，需 NVIDIA 帳號",
      credential: "是否提供證書以登入後課程頁為準",
      hours: 3,
    },
    "b-w4-1": {
      title: "Hugging Face Agents Course：Final Project",
      url: "https://huggingface.co/learn/agents-course/unit4/introduction",
      access: "免費，可在 Hugging Face Spaces 發布作品",
      credential: "須達到期末專案門檻才有完成證書",
      hours: 4,
    },
    "b-w4-2": {
      title: "Finetuning Large Language Models",
      url: "https://www.deeplearning.ai/courses/finetuning-large-language-models",
      access: "平台測試期間可免費學習，政策可能調整",
      credential: "學習證明及評分作業屬 PRO 方案",
      hours: 3,
    },
    "b-w4-3": {
      title: "LinkedIn Profile Tip Sheet",
      url: "https://socialimpact.linkedin.com/content/dam/me/socialimpact-linkedin-com/lifg-resources/linkedin-training-content/linkedin-profile-tip-sheet.pdf",
      access: "免費官方指南；僅登錄已實際取得的憑證",
      credential: "LinkedIn 不會替課程核發證書",
      hours: 2,
    },
    "d-w1-1": {
      title: "Google Machine Learning Crash Course",
      url: "https://developers.google.com/machine-learning/crash-course",
      access: "免費自學與互動練習",
      credential: "部分模組另有 Google Developer 徽章",
      hours: 2,
    },
    "d-w1-2": {
      title: "Hugging Face LLM Course：Transformer models",
      url: "https://huggingface.co/learn/llm-course/chapter1/1",
      access: "免費開放教材與練習",
      credential: "依當期章節測驗與認證規則為準",
      hours: 3,
    },
    "d-w1-3": {
      title: "OpenAI API Developer quickstart",
      url: "https://platform.openai.com/docs/quickstart/make-your-first-api-request",
      access: "文件免費；API 使用量可能產生費用",
      credential: "無課程證書",
      hours: 1.5,
    },
    "d-w2-1": {
      title: "Anthropic Building with the Claude API",
      url: "https://anthropic.skilljar.com/claude-with-the-anthropic-api",
      access: "課程可免費註冊；API 使用可能產生費用",
      credential: "以課程期末評量與登入後規則為準",
      hours: 2.5,
    },
    "d-w2-2": {
      title: "Building Applications with Vector Databases",
      url: "https://www.deeplearning.ai/courses/building-applications-vector-databases",
      access: "平台測試期間可免費學習，政策可能調整",
      credential: "學習證明及評分作業屬 PRO 方案",
      hours: 2,
    },
    "d-w2-3": {
      title: "Meta：Get started with Llama",
      url: "https://ai.meta.com/llama/get-started/",
      access: "文件免費；模型使用受 Llama 授權條款約束",
      credential: "無課程證書",
      hours: 2.5,
    },
    "d-w3-1": {
      title: "Microsoft Learn：Develop AI agents on Azure",
      url: "https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-azure/",
      access: "Learn 教材免費；練習可能需要 Azure 資源",
      credential: "模組成就不等同付費認證考試",
      hours: 3,
    },
    "d-w3-2": {
      title: "NVIDIA Accelerated Computing Learning Path",
      url: "https://www.nvidia.com/en-us/learn/learning-path/accelerated-computing/",
      access: "路線頁免費；CUDA 實作課目前標示 US$90",
      credential: "付費指定課程完成評量後可取得證書",
      hours: 3,
    },
    "d-w3-3": {
      title: "Amazon Bedrock API quickstart",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started-api.html",
      access: "官方文件免費；API 與 AWS 資源可能收費",
      credential: "無課程證書",
      hours: 3,
    },
    "d-w4-1": {
      title: "Finetuning Large Language Models：實作專案",
      url: "https://www.deeplearning.ai/courses/finetuning-large-language-models",
      access: "平台測試期間可免費學習，政策可能調整",
      credential: "學習證明及評分作業屬 PRO 方案",
      hours: 5,
    },
    "d-w4-2": {
      title: "Hugging Face Agents Course：評測與期末專案",
      url: "https://huggingface.co/learn/agents-course/unit4/introduction",
      access: "免費教材與專案評測",
      credential: "達到期末專案門檻可取得完成證書",
      hours: 2,
    },
    "d-w4-3": {
      title: "GitHub Docs：About READMEs",
      url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
      access: "免費官方文件",
      credential: "無證書；用於整理作品集證據",
      hours: 1,
    },
    "c-w1-1": {
      title: "AWS：Artificial Intelligence training",
      url: "https://aws.amazon.com/training/learn-about/ai/",
      access: "含免費與訂閱制課程，須逐項確認",
      credential: "認證考試與部分實驗另計費",
      hours: 2,
    },
    "c-w1-2": {
      title: "Microsoft：AI concepts for developers",
      url: "https://learn.microsoft.com/en-us/training/paths/ai-concepts/",
      access: "Microsoft Learn 模組可免費學習",
      credential: "模組成就不等同付費認證考試",
      hours: 2,
    },
    "c-w1-3": {
      title: "IBM：Foundations in Generative AI + Ethics",
      url: "https://skillsbuild.org/adult-learners/try-it-before-you-register",
      access: "可免費訪客試學；完整目錄需免費註冊",
      credential: "僅指定學習路徑提供數位憑證",
      hours: 1.5,
    },
    "c-w2-1": {
      title: "NVIDIA Generative AI Explained",
      url: "https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-FX-07+V1",
      access: "官方課程標示免費，需 NVIDIA 帳號",
      credential: "是否提供證書以登入後課程頁為準",
      hours: 2,
    },
    "c-w2-2": {
      title: "NVIDIA Getting Started with Deep Learning",
      url: "https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-FX-01+V1",
      access: "目前一般售價 US$90；特定方案可能免費",
      credential: "完成指定評量可取得 NVIDIA DLI 證書",
      hours: 3,
    },
    "c-w2-3": {
      title: "Hugging Face LLM Course：Fine-tuning",
      url: "https://huggingface.co/learn/llm-course/chapter3/1",
      access: "免費開放教材；運算資源可能另有成本",
      credential: "依當期章節測驗與認證規則為準",
      hours: 2,
    },
    "c-w3-1": {
      title: "Azure：Develop AI agents on Azure",
      url: "https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-azure/",
      access: "Learn 教材免費；練習可能需要 Azure 資源",
      credential: "模組成就不等同付費認證考試",
      hours: 6,
    },
    "c-w3-2": {
      title: "AWS：Amazon Bedrock API quickstart + practice",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started-api.html",
      access: "官方文件免費；API 與 AWS 資源可能收費",
      credential: "無課程證書",
      hours: 6,
    },
    "c-w3-3": {
      title: "NVIDIA：Generative AI and LLM Learning Path",
      url: "https://www.nvidia.com/en-us/learn/learning-path/generative-ai-llm/",
      access: "路線含免費與付費課程，須逐項確認",
      credential: "只有標示 Certificate available 的課程適用",
      hours: 6,
    },
    "c-w4-1": {
      title: "AWS：Build with the Amazon Bedrock API",
      url: "https://docs.aws.amazon.com/bedrock/latest/userguide/build.html",
      access: "官方文件免費；使用 AWS 帳號與資源可能產生費用",
      credential: "無課程證書",
      hours: 4,
    },
    "c-w4-2": {
      title: "Microsoft：Operationalize generative AI applications",
      url: "https://learn.microsoft.com/en-us/training/paths/operationalize-gen-ai-apps/",
      access: "Learn 教材免費；雲端實作資源可能收費",
      credential: "模組成就不等同付費認證考試",
      hours: 2,
    },
    "c-w4-3": {
      title: "Microsoft：Training for AI engineers",
      url: "https://learn.microsoft.com/en-us/training/career-paths/ai-engineer",
      access: "自學路徑免費；認證考試另付費",
      credential: "依完成的模組或另行報考認證而定",
      hours: 2,
    },
  };

  const totals = {
    beginner: { slots: 12, hours: 29.5 },
    developer: { slots: 12, hours: 30.5 },
    cloud: { slots: 10, hours: 26.5 },
  };

  let syncing = false;
  let syncQueued = false;
  let singleChoiceGuard = false;

  function setText(element, value) {
    if (element && element.textContent.trim() !== value) element.textContent = value;
  }

  function findExact(text) {
    return Array.from(document.querySelectorAll("h1,h2,h3,p,span,div")).find(
      (element) => element.textContent.trim() === text,
    );
  }

  function replaceExact(from, to) {
    const element = findExact(from);
    if (!element) return;
    if (element.children.length === 0) {
      setText(element, to);
      return;
    }
    const textNode = Array.from(element.childNodes).find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim() === from,
    );
    if (textNode) textNode.textContent = ` ${to}`;
  }

  function activeTrack() {
    const button = document.querySelector('button[data-active="true"]');
    if (!button) return "beginner";
    const label = button.textContent;
    if (label.includes("開發者")) return "developer";
    if (label.includes("雲端")) return "cloud";
    return "beginner";
  }

  function taskTitle(label) {
    return label && label.querySelector(".text-\\[13px\\].font-semibold.leading-tight");
  }

  function makeAuditMeta(task) {
    const element = document.createElement("div");
    element.className = "audit-meta mt-1 text-[10px] leading-5 text-zinc-500 dark:text-zinc-400";
    element.innerHTML = `<span>查核 ${CHECKED_ON}</span><span>免費範圍：${task.access}</span><span>證書條件：${task.credential}</span>`;
    return element;
  }

  function syncTask(id, task) {
    const input = document.getElementById(`chk-${id}`);
    if (!input) return;
    const label = input.closest("label");
    if (!label) return;

    setText(taskTitle(label), task.title);
    const link = label.querySelector("a");
    if (link) {
      if (link.href !== task.url) link.href = task.url;
      link.setAttribute("aria-label", `開啟官方資源：${task.title}`);
      link.title = `開啟官方資源：${task.title}`;
    }

    let audit = label.querySelector(".audit-meta");
    if (!audit) {
      audit = makeAuditMeta(task);
      const meta = label.querySelector(".mt-1.flex.items-center");
      if (meta) meta.insertAdjacentElement("afterend", audit);
    }

    input.setAttribute("aria-label", `${input.checked ? "取消完成" : "標示完成"}：${task.title}`);
    if (CLOUD_CHOICES.has(id)) {
      input.setAttribute("role", "radio");
      input.setAttribute("aria-checked", String(input.checked));
      input.dataset.singleChoice = "cloud-stack";
      const control = input.nextElementSibling;
      if (control) control.classList.add("single-choice-control");
    }
  }

  function syncPlatformClaims() {
    const heading = Array.from(document.querySelectorAll("h2")).find((node) =>
      node.textContent.includes("10 大官方"),
    );
    const section = heading && heading.closest("section");
    if (!section) return;
    const cards = section.querySelectorAll("a.group");
    cards.forEach((card, index) => {
      const header = card.firstElementChild;
      const claim = header && header.lastElementChild;
      if (claim && platformClaims[index]) setText(claim, platformClaims[index]);
      let audit = card.querySelector(".platform-audit");
      if (!audit) {
        audit = document.createElement("div");
        audit.className = "platform-audit mt-1 text-[10px] text-zinc-500 dark:text-zinc-400";
        audit.textContent = `平台資訊查核：${CHECKED_ON}`;
        card.appendChild(audit);
      }
    });
  }

  function syncAccessibility() {
    document.querySelectorAll("button[aria-selected]").forEach((button) => {
      button.setAttribute("aria-pressed", button.getAttribute("aria-selected"));
      button.removeAttribute("aria-selected");
    });

    const progressStatus = document.getElementById("progress-status");
    if (progressStatus) {
      progressStatus.setAttribute("role", "status");
      progressStatus.setAttribute("aria-live", "polite");
    }

    document.querySelectorAll('[data-single-choice="cloud-stack"]').forEach((input) => {
      const week = input.closest(".rounded-\\[20px\\]");
      if (week) {
        week.setAttribute("role", "radiogroup");
        week.setAttribute("aria-label", "第三週主技術棧，三選一");
      }
    });

    if (!document.getElementById("learning-live-region")) {
      const live = document.createElement("div");
      live.id = "learning-live-region";
      live.className = "sr-only";
      live.setAttribute("role", "status");
      live.setAttribute("aria-live", "polite");
      live.setAttribute("aria-atomic", "true");
      document.body.appendChild(live);
    }
  }

  function syncCopy() {
    replaceExact(
      "台北特別版 • 新北市 / 台灣時區 • JST+1",
      "台北特別版 • 台灣時間（UTC+8）• 比日本慢 1 小時",
    );
    replaceExact(
      "10 大官方驗證免費路徑 | 零付費牆 | 30天行動計畫 (新北/台灣時區適用)",
      "10 大官方 AI 學習來源｜免費與付費範圍逐項標示｜30 天行動計畫",
    );
    replaceExact("已驗證官方網域", `官方來源｜${CHECKED_ON} 查核`);
    replaceExact("免費證書與徽章", "證書條件逐項標示");
    replaceExact("2025 最新版 • 零付費牆", "2026 年 9 月查核");
    replaceExact("100%", "逐項");
    replaceExact("免費旁聽 / 免費層級", "標示免費範圍與費用");
    replaceExact("✅ 10 大官方免費 AI 學習路徑 (已驗證)", "10 大官方 AI 學習來源");
    replaceExact(
      "所有連結皆為官方已驗證網域，零轉售付費牆。",
      "收錄可免費開始、免費旁聽或提供免費單元的官方資源；部分證書、實驗環境或進階課程可能收費，請以官方頁面為準。",
    );
    replaceExact(
      "別付錢買轉售版 — 以上皆為官方。請收藏正確網址：anthropic.skilljar.com、grow.google/ai 等，避開仿冒付費牆。",
      "優先使用卡片中的官方直接連結；註冊或付款前，仍請確認課程名稱、免費範圍與證書條件。",
    );
    replaceExact("直播都在半夜？都有回放", "直播與回放依活動規則");
    replaceExact(
      "多數美國直播落在台北半夜，24 小時內同網域會上回放。非同步學一樣能拿證書。",
      "部分直播會提供回放；能否取得證書須依各活動與課程規則確認。",
    );
    replaceExact("零付費牆 • 2025 已驗證 • 台北時區友善", "免費／付費逐項標示 • 2026 年 9 月查核");
    replaceExact(
      "為新北學習者打造 • 無購物車、零付費牆 — 純學習追蹤。",
      "為台灣學習者整理 • 本站不代售課程；費用與資格以官方頁面為準。",
    );

    const cloudWeek = document.getElementById("chk-c-w3-1")?.closest(".rounded-\\[20px\\]");
    if (cloudWeek) {
      const title = cloudWeek.querySelector(".text-\\[13px\\].font-bold.tracking-tight");
      const time = cloudWeek.querySelector(".mt-1.inline-flex");
      setText(title, "第三週：選定主技術棧（三選一）");
      if (time) {
        const textNode = Array.from(time.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
        if (textNode && textNode.textContent.trim() !== "約 6 小時（三選一）") {
          textNode.textContent = " 約 6 小時（三選一）";
        }
      }
    }
  }

  function syncProgress() {
    const track = activeTrack();
    const total = totals[track];
    const visibleInputs = Array.from(document.querySelectorAll('input[id^="chk-"]'));
    if (!visibleInputs.length) return;

    const completed = visibleInputs.filter((input) => input.checked).length;
    const hours = visibleInputs.reduce((sum, input) => {
      if (!input.checked) return sum;
      return sum + (tasks[input.id.replace("chk-", "")]?.hours || 0);
    }, 0);
    const percent = Math.round((completed / total.slots) * 100);

    const summary = document.querySelector("main .text-right.hidden.sm\\:block .text-\\[13px\\].font-semibold");
    setText(summary, `已完成 ${completed}/${total.slots} 項 • ${hours.toFixed(1)}/${total.hours} 小時`);

    const barContainer = document.querySelector("main .w-\\[120px\\].h-2");
    const bar = barContainer && barContainer.firstElementChild;
    if (barContainer && bar) {
      barContainer.setAttribute("role", "progressbar");
      barContainer.setAttribute("aria-label", "學習進度");
      barContainer.setAttribute("aria-valuemin", "0");
      barContainer.setAttribute("aria-valuemax", "100");
      barContainer.setAttribute("aria-valuenow", String(percent));
      bar.style.width = `${percent}%`;
      setText(barContainer.nextElementSibling, `${percent}%`);
    }

    const status = document.getElementById("progress-status");
    if (status) {
      status.dataset.progress = String(percent);
      const statusText = percent === 100
        ? "太棒了 — 作品集可以上線了！"
        : `繼續加油 — 已完成 ${completed}/${total.slots} 項 • 已累積 ${hours.toFixed(1)} 小時`;
      if (!status.textContent.includes(statusText)) {
        const icon = status.firstElementChild;
        Array.from(status.childNodes)
          .filter((node) => node !== icon)
          .forEach((node) => node.remove());
        status.append(` ${statusText}`);
      }
    }

    const cloudWeek = document.getElementById("chk-c-w3-1")?.closest(".rounded-\\[20px\\]");
    if (cloudWeek) {
      const selected = Array.from(cloudWeek.querySelectorAll('input[id^="chk-c-w3-"]')).some((input) => input.checked);
      const badge = cloudWeek.querySelector(".flex.items-start.justify-between.gap-3 > .text-\\[11px\\].font-semibold");
      setText(badge, `${selected ? 1 : 0}/1`);
      if (badge) {
        badge.classList.toggle("bg-emerald-600", selected);
        badge.classList.toggle("bg-zinc-900", !selected);
      }
    }
  }

  function syncAll() {
    if (syncing) return;
    syncing = true;
    try {
      syncCopy();
      syncPlatformClaims();
      Object.entries(tasks).forEach(([id, task]) => syncTask(id, task));
      syncAccessibility();
      syncProgress();
    } finally {
      syncing = false;
    }
  }

  function queueSync() {
    if (syncQueued) return;
    syncQueued = true;
    requestAnimationFrame(() => {
      syncQueued = false;
      syncAll();
    });
  }

  function announce(message) {
    const live = document.getElementById("learning-live-region");
    if (!live) return;
    live.textContent = "";
    requestAnimationFrame(() => {
      live.textContent = message;
    });
  }

  document.addEventListener("change", (event) => {
    const input = event.target.closest?.('input[id^="chk-"]');
    if (!input) return;

    if (CLOUD_CHOICES.has(input.id.replace("chk-", "")) && input.checked && !singleChoiceGuard) {
      singleChoiceGuard = true;
      document.querySelectorAll('[data-single-choice="cloud-stack"]').forEach((other) => {
        if (other !== input && other.checked) other.click();
      });
      singleChoiceGuard = false;
    }

    setTimeout(() => {
      syncAll();
      const task = tasks[input.id.replace("chk-", "")];
      const total = totals[activeTrack()];
      const completed = document.querySelectorAll('input[id^="chk-"]:checked').length;
      announce(`${input.checked ? "已完成" : "已取消"}「${task?.title || "學習任務"}」，目前完成 ${completed}/${total.slots} 項。`);
    }, 0);
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("button");
    if (!button) return;
    if (button.hasAttribute("data-active")) {
      setTimeout(() => {
        syncAll();
        announce(`已切換至${button.textContent.trim()}路線。`);
      }, 0);
    } else if (button.textContent.trim() === "清除進度") {
      setTimeout(() => {
        syncAll();
        announce("已清除目前路線的進度。");
      }, 0);
    }
  });

  const observer = new MutationObserver(queueSync);
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncAll, { once: true });
  } else {
    syncAll();
  }
})();
