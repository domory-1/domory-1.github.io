(function () {
  "use strict";

  const translations = {
    en: {
      "nav.about": "About",
      "nav.research": "Research",
      "nav.education": "Education",
      "nav.publications": "Publications",
      "nav.contact": "Contact",

      "hero.badge": "Undergraduate Researcher · Shanghai University",
      "hero.affiliation":
        "Sophomore Undergraduate in Computer Science and Technology<br />School of Computer Engineering and Science, <strong>Shanghai University</strong>",
      "hero.bio":
        "I am a second-year undergraduate student at the School of Computer Engineering and Science, Shanghai University, majoring in Computer Science and Technology, advised by <a href=\"https://openreview.net/profile?id=~Pengzhou_Cheng1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">Prof. Pengzhou Cheng</a> and <a href=\"https://openreview.net/profile?id=~Zhaojun_Guo1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">Zhaojun Guo</a>. My current research explores <strong>AI Agent Watermarking</strong>—investigating imperceptible, verifiable, and robust provenance mechanisms for autonomous LLM agents across multi-step reasoning and tool-use trajectories.",
      "hero.copyEmail": "Copy Email",
      "hero.copied": "Copied!",
      "hero.location": "Shanghai, China",
      "hero.focusShort": "Focus: AI Agent Watermarking",

      "card.institutionLabel": "Institution",
      "card.institutionVal": "Shanghai University",
      "card.schoolLabel": "School",
      "card.schoolVal": "Computer Engineering & Science",
      "card.majorLabel": "Major",
      "card.majorVal": "Computer Science & Technology",
      "card.standingLabel": "Standing",
      "card.standingVal": "Sophomore (2025 – 2029)",
      "card.advisorLabel": "Advisors",
      "card.advisorVal":
        "<a href=\"https://openreview.net/profile?id=~Pengzhou_Cheng1\" target=\"_blank\" rel=\"noopener noreferrer\">Pengzhou Cheng</a>, <a href=\"https://openreview.net/profile?id=~Zhaojun_Guo1\" target=\"_blank\" rel=\"noopener noreferrer\">Zhaojun Guo</a>",

      "research.title": "Research Interests",
      "research.subtitle":
        "Exploring verifiable provenance and watermarking techniques for autonomous AI agents.",
      "research.card1Title": "Agent Watermarking",
      "research.card1Body":
        "Designing imperceptible, statistically verifiable watermarks embedded into the decision-making, action selection, and multi-turn outputs of LLM-based autonomous agents without degrading task utility.",
      "research.card2Title": "Trajectory Attribution & Provenance",
      "research.card2Body":
        "Studying how agentic workflows—including planning steps, memory retrieval, and external tool invocations—can carry traceable signatures for reliable attribution and auditing.",
      "research.card3Title": "Robustness & Trustworthy AI",
      "research.card3Body":
        "Evaluating watermark resilience against paraphrasing, trajectory perturbation, and adaptive removal attacks to support accountable deployment of autonomous agents in real-world environments.",

      "education.title": "Education",
      "education.subtitle": "Academic background and current degree program.",
      "education.university": "Shanghai University",
      "education.school": "School of Computer Engineering and Science",
      "education.period": "2025 – 2029 · Sophomore",
      "education.degree": "B.Eng. in Computer Science and Technology",
      "education.detail":
        "Building a solid foundation in algorithms, systems, and machine learning while conducting undergraduate research on AI Agent Watermarking under the guidance of <a href=\"https://openreview.net/profile?id=~Pengzhou_Cheng1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">Prof. Pengzhou Cheng</a> (Shanghai University) and <a href=\"https://openreview.net/profile?id=~Zhaojun_Guo1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">Zhaojun Guo</a> (Fudan University).",
      "education.location": "Shanghai, China",
      "education.domain": "Domain: shu.edu.cn",

      "publications.title": "Publications & Ongoing Work",
      "publications.subtitle":
        "Selected manuscripts, preprints, and current research milestones.",
      "publications.statusBadge": "Research in Progress",
      "publications.ongoingTitle":
        "Watermarking Mechanisms for Autonomous AI Agents",
      "publications.ongoingBody":
        "Currently conducting literature review, problem formulation, and experimental exploration on watermarking techniques tailored for multi-step AI agents. Preprints, conference submissions, and open-source implementations will be listed here once publicly available.",
      "publications.emptyNote":
        "No published papers yet — actively working toward first research outputs.",

      "contact.title": "Contact",
      "contact.subtitle":
        "Welcome academic discussions, collaborations, and inquiries regarding AI Agent Watermarking.",
      "contact.emailLabel": "Institutional Email",
      "contact.affiliationLabel": "Affiliation",
      "contact.affiliationValue":
        "School of Computer Engineering and Science, Shanghai University",
      "contact.profilesLabel": "Academic Profiles",

      "footer.affiliation": "Shanghai University",
      "footer.updated": "Last updated: December 2026"
    },
    zh: {
      "nav.about": "关于我",
      "nav.research": "研究方向",
      "nav.education": "教育背景",
      "nav.publications": "论文与进展",
      "nav.contact": "联系方式",

      "hero.badge": "本科生研究者 · 上海大学",
      "hero.affiliation":
        "计算机科学与技术专业 大二本科生<br /><strong>上海大学</strong> 计算机工程与科学学院",
      "hero.bio":
        "我是上海大学计算机工程与科学学院计算机科学与技术专业的大二本科生，科研指导老师为<a href=\"https://openreview.net/profile?id=~Pengzhou_Cheng1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">程彭洲</a>（上海大学）与<a href=\"https://openreview.net/profile?id=~Zhaojun_Guo1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">郭钊均</a>（复旦大学）。目前主要聚焦于 <strong>AI Agent 水印（Agent Watermarking）</strong>方向的研究，关注面向大语言模型智能体多步推理与工具调用轨迹的隐蔽性、可验证性与鲁棒性溯源机制。",
      "hero.copyEmail": "复制邮箱",
      "hero.copied": "已复制",
      "hero.location": "中国 · 上海",
      "hero.focusShort": "研究方向：Agent 水印",

      "card.institutionLabel": "学校",
      "card.institutionVal": "上海大学",
      "card.schoolLabel": "学院",
      "card.schoolVal": "计算机工程与科学学院",
      "card.majorLabel": "专业",
      "card.majorVal": "计算机科学与技术",
      "card.standingLabel": "年级",
      "card.standingVal": "本科大二（2025 – 2029）",
      "card.advisorLabel": "导师",
      "card.advisorVal":
        "<a href=\"https://openreview.net/profile?id=~Pengzhou_Cheng1\" target=\"_blank\" rel=\"noopener noreferrer\">程彭洲</a>、<a href=\"https://openreview.net/profile?id=~Zhaojun_Guo1\" target=\"_blank\" rel=\"noopener noreferrer\">郭钊均</a>",

      "research.title": "研究方向",
      "research.subtitle": "探索面向自主 AI 智能体的可验证水印与溯源技术。",
      "research.card1Title": "Agent 水印机制",
      "research.card1Body":
        "研究如何在不影响大语言模型智能体任务表现的前提下，将其决策过程、动作选择与多轮交互输出嵌入隐蔽且具统计可验证性的水印。",
      "research.card2Title": "轨迹归因与溯源",
      "research.card2Body":
        "探索智能体在规划推理、记忆检索与外部工具调用等工作流中携带可追踪标识的方法，以支持可靠的来源认证与审计。",
      "research.card3Title": "鲁棒性与可信 AI",
      "research.card3Body":
        "评估智能体水印在文本改写、轨迹扰动及自适应去除攻击下的鲁棒性，助力自主智能体在真实场景中的可信与负责任部署。",

      "education.title": "教育背景",
      "education.subtitle": "当前就读院校与专业信息。",
      "education.university": "上海大学（Shanghai University）",
      "education.school": "计算机工程与科学学院",
      "education.period": "2025 – 2029 · 本科大二",
      "education.degree": "工学学士（在读）· 计算机科学与技术",
      "education.detail":
        "在夯实算法、计算机系统与机器学习基础课程的同时，在<a href=\"https://openreview.net/profile?id=~Pengzhou_Cheng1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">程彭洲</a>（上海大学）与<a href=\"https://openreview.net/profile?id=~Zhaojun_Guo1\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-link\">郭钊均</a>（复旦大学）指导下开展 AI Agent 水印方向的本科科研探索。",
      "education.location": "中国 · 上海",
      "education.domain": "机构域名：shu.edu.cn",

      "publications.title": "论文与科研进展",
      "publications.subtitle": "论文发表、预印本与当前研究阶段记录。",
      "publications.statusBadge": "科研探索中",
      "publications.ongoingTitle": "面向自主 AI 智能体的水印机制研究",
      "publications.ongoingBody":
        "目前正围绕多步决策 AI Agent 的水印嵌入与检测开展文献调研、问题建模与实验探索。后续相关预印本、会议投稿与开源代码将第一时间在此更新。",
      "publications.emptyNote": "目前尚无已发表成果，正在积极推进首批研究工作。",

      "contact.title": "联系方式",
      "contact.subtitle": "欢迎围绕 AI Agent 水印及相关可信人工智能方向展开学术交流与合作。",
      "contact.emailLabel": "学校邮箱",
      "contact.affiliationLabel": "所属机构",
      "contact.affiliationValue": "上海大学 计算机工程与科学学院",
      "contact.profilesLabel": "学术主页",

      "footer.affiliation": "上海大学",
      "footer.updated": "最后更新：2026年12月"
    }
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const copyBtn = document.getElementById("copy-email-btn");

  // 1. Theme Initialization & Toggle (defaults to scholarly Light Mode; respects user's saved choice)
  const savedTheme = localStorage.getItem("dx-theme");
  const initialTheme = savedTheme || "light";
  root.setAttribute("data-theme", initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("dx-theme", next);
    });
  }

  // 2. Language Initialization & Toggle (defaults to English for OpenReview)
  let currentLang = localStorage.getItem("dx-lang") || "en";

  function applyLanguage(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    root.setAttribute("data-lang", currentLang);
    root.setAttribute("lang", currentLang === "zh" ? "zh-CN" : "en");

    const dict = translations[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    if (langToggle) {
      const label = langToggle.querySelector(".lang-label");
      if (label) {
        label.textContent = currentLang === "en" ? "中文" : "EN";
      }
    }

    localStorage.setItem("dx-lang", currentLang);
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
    });
  }

  // 3. Copy Institutional Email
  if (copyBtn) {
    let resetTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "";
      const textSpan = copyBtn.querySelector("[data-i18n]");
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }

        copyBtn.classList.add("copied");
        if (textSpan) {
          textSpan.textContent = translations[currentLang]["hero.copied"];
        }
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.classList.remove("copied");
          if (textSpan) {
            textSpan.textContent = translations[currentLang]["hero.copyEmail"];
          }
        }, 2000);
      } catch (err) {
        window.location.href = "mailto:" + email;
      }
    });
  }

  // 4. Smooth Reveal on Scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 5. Active Navigation Link Tracking
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + id
              );
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
