(() => {
  "use strict";

  const I18N = {
    en: {
      pageTitle: "Enoque Caide | Orfiste — Systems, Cloud & Backend Engineering",
      skipLink: "Skip to main content",
      navTracks: "Focus",
      navStack: "Stack",
      navCases: "Case Studies",
      navContact: "Contact",
      themeSrLabel: "Toggle light or dark color scheme",
      heroLocation: "Brazil · Remote Worldwide · UTC-3",
      heroSubtitle: "Systems, Cloud Infrastructure & Backend Software Engineer",
      heroSummary:
        "I build, harden, and operate lean production platforms — from encrypted Linux workstations and Cloudflare-backed VPS deployments to modular multi-tenant backends with microsecond SQL profiling and verified disaster recovery.",
      ctaCases: "Read Case Studies",
      ctaContact: "Get in Touch",
      proof1Label: "Automated Tests",
      proof2Label: "API Refactor Latency",
      proof3Label: "Verified DR Restore",
      proof4Label: "Email Auth Policy",
      tracksTitle: "Core Focus Areas",
      tracksLead:
        "Three complementary engineering tracks focused on measurable reliability, security, and maintainability.",
      track1Title: "DevOps & Linux Infrastructure",
      track1Body:
        "Lean Linux VPS administration, Nginx reverse-proxy tuning, Cloudflare DNS/Origin CA Full (strict), private R2 object storage, PM2 multi-environment isolation, and reproducible backup/restore pipelines.",
      track2Title: "Operational Security & Hardening",
      track2Body:
        "Least-privilege access, default-deny host firewalls (ufw), full-disk LUKS2 encryption, Btrfs/Snapper rollback, role-split Ed25519 SSH keys, Tailscale private mesh, KVM/QEMU disposable labs, and SPF/DKIM/DMARC enforcement.",
      track3Title: "Backend & Full-Stack Systems",
      track3Body:
        "Domain-driven modular monoliths in TypeScript/Next.js and Python/Flask, strict multi-tenant PostgreSQL 16 modeling, microsecond SQL optimization, RFC 7233 HTTP 206 streaming, WebSockets, and Playwright E2E gates.",
      stackTitle: "Technical Stack",
      stack1Title: "Linux & Virtualization",
      stack2Title: "Cloud, Edge & Security",
      stack3Title: "Backend & Data",
      stack4Title: "Quality & Engineering Governance",
      casesTitle: "Technical Case Studies",
      casesLead:
        "Sanitized, production-grounded engineering write-ups covering problem framing, architecture diagrams, trade-offs, verified metrics, and lessons learned.",
      secProblem: "Problem",
      secArch: "Architecture & Decisions",
      secTradeoffs: "Trade-offs",
      secEvidence: "Sanitized Metrics & Evidence",
      secLessons: "Lessons Learned",
      contactTitle: "Contact & Profiles",
      contactLead:
        "Open to remote DevOps, Linux infrastructure, operational security, and backend/full-stack opportunities worldwide (English & Portuguese).",
      contactEmailLabel: "Email",
      contactOrgLabel: "GitHub (Organization)",
      contactLinkedinPending: "Profile link coming soon",
      footerMeta: "Zero-dependency static site · Remote worldwide (UTC-3)"
    },
    pt: {
      pageTitle: "Enoque Caide | Orfiste — Sistemas, Cloud & Engenharia Backend",
      skipLink: "Ir para o conteúdo principal",
      navTracks: "Frentes",
      navStack: "Stack",
      navCases: "Estudos de Caso",
      navContact: "Contato",
      themeSrLabel: "Alternar tema claro ou escuro",
      heroLocation: "Brasil · Remoto — Nacional e Internacional · UTC-3",
      heroSubtitle: "Engenharia de Sistemas, Infraestrutura Linux & Backend",
      heroSummary:
        "Projeto, endureço e opero plataformas enxutas em produção — de estações Linux criptografadas e VPS atrás da Cloudflare a backends multi-tenant modulares com profiling SQL em microssegundos e recuperação de desastre verificada.",
      ctaCases: "Ver Estudos de Caso",
      ctaContact: "Entrar em Contato",
      proof1Label: "Testes Automatizados",
      proof2Label: "Latência Pós-Refactor",
      proof3Label: "DR / Restore Real",
      proof4Label: "Autenticação E-mail",
      tracksTitle: "Frentes de Atuação",
      tracksLead:
        "Três frentes complementares orientadas a confiabilidade mensurável, segurança operacional e manutenibilidade.",
      track1Title: "DevOps & Infraestrutura Linux",
      track1Body:
        "Administração de VPS Linux enxutas, Nginx reverso, Cloudflare DNS/Origin CA Full (strict), object storage privado R2, isolamento production/staging via PM2 e pipelines verificados de backup/restore.",
      track2Title: "Segurança Operacional & Hardening",
      track2Body:
        "Privilégio mínimo, firewall padrão restritivo (ufw), criptografia integral LUKS2, rollback Btrfs/Snapper, chaves SSH Ed25519 por função, malha privada Tailscale, labs descartáveis KVM/QEMU e SPF/DKIM/DMARC.",
      track3Title: "Backend & Sistemas Full-Stack",
      track3Body:
        "Monólitos modulares em TypeScript/Next.js e Python/Flask, modelagem multi-tenant em PostgreSQL 16, otimização SQL em microssegundos, streaming HTTP 206, WebSockets e gates Playwright E2E.",
      stackTitle: "Stack Técnica",
      stack1Title: "Linux & Virtualização",
      stack2Title: "Cloud, Borda & Segurança",
      stack3Title: "Backend & Dados",
      stack4Title: "Qualidade & Governança de Engenharia",
      casesTitle: "Estudos de Caso Técnicos",
      casesLead:
        "Relatos técnicos sanitizados baseados em produção, cobrindo problema, diagramas de arquitetura, trade-offs, métricas verificadas e lições aprendidas.",
      secProblem: "Problema",
      secArch: "Arquitetura e Decisões",
      secTradeoffs: "Trade-offs",
      secEvidence: "Métricas e Evidências Sanitizadas",
      secLessons: "Lições Aprendidas",
      contactTitle: "Contato e Perfis",
      contactLead:
        "Disponível para oportunidades remotas em DevOps, infraestrutura Linux, segurança operacional e backend/full-stack no Brasil e exterior (inglês e português).",
      contactEmailLabel: "E-mail",
      contactOrgLabel: "GitHub (Organização)",
      contactLinkedinPending: "Link do perfil em breve",
      footerMeta: "Site estático zero dependências · Remoto global (UTC-3)"
    }
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function renderCases(lang) {
    const container = document.getElementById("cases-container");
    if (!container || !Array.isArray(window.ORFISTE_CASE_STUDIES)) return;
    const t = I18N[lang];
    const openIds = new Set(
      Array.from(container.querySelectorAll("details[open]")).map((d) => d.dataset.caseId)
    );
    const frag = document.createDocumentFragment();

    for (const item of window.ORFISTE_CASE_STUDIES) {
      const c = item[lang];
      const article = el("article", "case-card");
      const header = el("div", "case-header");
      header.appendChild(el("span", "case-index", c.tag));
      article.appendChild(header);
      article.appendChild(el("h3", "", c.title));
      article.appendChild(el("p", "case-stack", c.stack));
      article.appendChild(el("p", "case-summary", c.summary));

      const metrics = el("ul", "metrics-row");
      for (const m of c.metrics) {
        metrics.appendChild(el("li", "metric-chip", m));
      }
      article.appendChild(metrics);

      const details = el("details", "case-details");
      details.dataset.caseId = item.id;
      if (openIds.has(item.id)) details.open = true;
      details.appendChild(el("summary", "", c.expandLabel));

      const body = el("div", "case-body");

      const pBlock = el("div");
      pBlock.appendChild(el("h4", "", t.secProblem));
      pBlock.appendChild(el("p", "", c.problem));
      body.appendChild(pBlock);

      const aBlock = el("div");
      aBlock.appendChild(el("h4", "", t.secArch));
      aBlock.appendChild(el("p", "", c.architecture));
      const pre = el("pre", "diagram-wrap");
      pre.setAttribute("role", "region");
      pre.setAttribute("aria-label", c.diagramLabel);
      pre.setAttribute("tabindex", "0");
      pre.appendChild(el("code", "", c.diagram));
      aBlock.appendChild(pre);
      body.appendChild(aBlock);

      const tBlock = el("div");
      tBlock.appendChild(el("h4", "", t.secTradeoffs));
      const tList = el("ul");
      for (const line of c.tradeoffs) tList.appendChild(el("li", "", line));
      tBlock.appendChild(tList);
      body.appendChild(tBlock);

      const eBlock = el("div");
      eBlock.appendChild(el("h4", "", t.secEvidence));
      const eList = el("ul");
      for (const line of c.evidence) eList.appendChild(el("li", "", line));
      eBlock.appendChild(eList);
      body.appendChild(eBlock);

      const lBlock = el("div");
      lBlock.appendChild(el("h4", "", t.secLessons));
      lBlock.appendChild(el("p", "", c.lessons));
      body.appendChild(lBlock);

      details.appendChild(body);
      article.appendChild(details);
      frag.appendChild(article);
    }

    container.replaceChildren(frag);
  }

  function applyLanguage(lang, persist) {
    const safeLang = lang === "pt" ? "pt" : "en";
    const t = I18N[safeLang];
    document.documentElement.lang = safeLang === "pt" ? "pt-BR" : "en";
    document.title = t.pageTitle;

    for (const node of document.querySelectorAll("[data-i18n]")) {
      const key = node.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(t, key)) {
        node.textContent = t[key];
      }
    }

    for (const btn of document.querySelectorAll(".lang-btn")) {
      btn.setAttribute("aria-pressed", btn.dataset.lang === safeLang ? "true" : "false");
    }

    renderCases(safeLang);

    if (persist) {
      try {
        localStorage.setItem("orfiste-lang", safeLang);
      } catch (e) {
        /* ignore storage errors */
      }
    }
  }

  function initLanguage() {
    let initial = "en";
    try {
      const saved = localStorage.getItem("orfiste-lang");
      if (saved === "pt" || saved === "en") initial = saved;
    } catch (e) {
      /* ignore */
    }
    applyLanguage(initial, false);

    for (const btn of document.querySelectorAll(".lang-btn")) {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
    }
  }

  function getStoredTheme() {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function getSystemScheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setMetaScheme(value) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = value || "light dark";
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const current = getStoredTheme() || getSystemScheme();
      const target = current === "dark" ? "light" : "dark";
      const system = getSystemScheme();
      try {
        if (target === system) {
          localStorage.removeItem("color-scheme");
          setMetaScheme("light dark");
        } else {
          localStorage.setItem("color-scheme", target);
          setMetaScheme(target);
        }
      } catch (e) {
        setMetaScheme(target === system ? "light dark" : target);
      }
    });

    window.addEventListener("storage", (ev) => {
      if (ev.key === "color-scheme") {
        setMetaScheme(ev.newValue === "light" || ev.newValue === "dark" ? ev.newValue : "light dark");
      }
    });
  }

  initLanguage();
  initThemeToggle();
})();
