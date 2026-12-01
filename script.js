// ===== DataGrok Solutions — interactions =====
document.addEventListener("DOMContentLoaded", () => {
  // Header background on scroll
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  // Count-up stats
  const counters = document.querySelectorAll("[data-count]");
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const start = performance.now();
      const step = now => {
        const p = Math.min((now - start) / 1200, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => countIO.observe(c));

  // Solution tabs
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");
  tabs.forEach(tab =>
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      panels.forEach(p => p.classList.toggle("active", p.dataset.panel === tab.dataset.tab));
    })
  );

  // Only one accordion open at a time within a panel
  document.querySelectorAll(".tab-panel").forEach(panel => {
    const items = panel.querySelectorAll("details");
    items.forEach(d =>
      d.addEventListener("toggle", () => {
        if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
      })
    );
  });

  // Maturity model
  const levelsData = [
    {
      quote: "“Our data lives in spreadsheets and nobody trusts the numbers.”",
      desc: "Data is siloed across systems and files. Reporting is manual, inconsistent and slow. AI is a conversation, not a capability."
    },
    {
      quote: "“We have reports, but every team calculates things differently.”",
      desc: "Some centralised reporting exists, but definitions vary and pipelines are fragile. The priority is a governed, single source of truth."
    },
    {
      quote: "“We finally have one platform and a version of the truth.”",
      desc: "A modern platform such as Microsoft Fabric unifies data with shared semantic models, governance and automated pipelines. You're ready to pilot AI."
    },
    {
      quote: "“AI is helping our people make better decisions every day.”",
      desc: "Copilot, data agents and predictive models are embedded in workflows, backed by trusted data and responsible-AI guardrails."
    },
    {
      quote: "“Data and AI are how we operate — not a project.”",
      desc: "AI-driven insight is part of strategy and operations, continuously improved through DataOps, measured outcomes and an empowered internal team."
    }
  ];
  const levelBtns = document.querySelectorAll(".level");
  const quote = document.getElementById("level-quote");
  const desc = document.getElementById("level-desc");
  const fill = document.querySelector(".level-fill");
  const setLevel = i => {
    levelBtns.forEach((b, j) => b.classList.toggle("active", j === i));
    quote.textContent = levelsData[i].quote;
    desc.textContent = levelsData[i].desc;
    fill.style.width = `${(i + 1) * 20}%`;
  };
  levelBtns.forEach((b, i) => b.addEventListener("click", () => setLevel(i)));
  setLevel(0);

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});
