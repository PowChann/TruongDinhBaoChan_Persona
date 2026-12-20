import {
  SPRITE_MAP,
  MODES,
  PINGS,
  MODULE_DETAILS,
  LOG_MESSAGES,
  DAY_SCENES,
  SUMMARY_TEXT
} from "./data.js";

function renderSprite() {
  const spriteEl = document.getElementById("sprite");
  if (!spriteEl) return;
  const fragment = document.createDocumentFragment();

  for (const row of SPRITE_MAP) {
    for (const ch of row) {
      const cell = document.createElement("div");
      cell.className = ch === "." ? "px" : `px ${ch}`;
      fragment.appendChild(cell);
    }
  }
  spriteEl.replaceChildren(fragment);
}

function setMeter(index, pct) {
  const bar = document.getElementById(`b${index}`);
  const val = document.getElementById(`v${index}`);
  if (bar) bar.style.width = `${pct}%`;
  if (val) val.textContent = `${pct}%`;
}

function bindGroup(selector, onSelect) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      onSelect(btn);
    });
  });
}

function initModeToggle() {
  const modeBtn = document.getElementById("modeBtn");
  const modeText = document.getElementById("modeText");
  const heroDesc = document.getElementById("heroDesc");
  let isStrict = true;

  modeBtn?.addEventListener("click", () => {
    isStrict = !isStrict;
    const cfg = isStrict ? MODES.strict : MODES.draft;
    modeBtn.classList.toggle("active", isStrict);
    modeBtn.textContent = cfg.button;
    if (modeText) modeText.textContent = cfg.label;
    if (heroDesc) heroDesc.textContent = cfg.heroDesc;
    setMeter(4, cfg.risk);
  });
}

function initPing() {
  const sayEl = document.getElementById("say");
  const pingBtn = document.getElementById("pingBtn");
  let index = 0;

  pingBtn?.addEventListener("click", () => {
    index = (index + 1) % PINGS.length;
    if (sayEl) sayEl.textContent = PINGS[index];
  });
}

function initModules() {
  const drawer = document.getElementById("modDrawer");
  const cards = [...document.querySelectorAll(".mod")];

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((item) => item.classList.remove("on"));
      card.classList.add("on");
      if (drawer) drawer.innerHTML = MODULE_DETAILS[card.dataset.k] || "";
    });
  });
}

function initCopyAndPrint() {
  const toast = document.getElementById("toast");
  const copyBtn = document.getElementById("copyBtn");
  const printBtn = document.getElementById("printBtn");

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SUMMARY_TEXT);
    } catch {
      // Bỏ qua nếu trình duyệt chặn clipboard ở ngữ cảnh không bảo mật
    }
    if (!toast) return;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 1600);
  });

  printBtn?.addEventListener("click", () => window.print());
}

function initNavHighlight() {
  const links = [...document.querySelectorAll("#nav a")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === id));
      }
    },
    { rootMargin: "-25% 0px -60% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

renderSprite();
initModeToggle();
initPing();
initModules();
bindGroup("#logBtns button", (btn) => {
  const consoleEl = document.getElementById("console");
  if (consoleEl) consoleEl.textContent = LOG_MESSAGES[btn.dataset.l] || "";
});
bindGroup("#dayBtns button", (btn) => {
  const dayOut = document.getElementById("dayOut");
  if (dayOut) dayOut.innerHTML = DAY_SCENES[btn.dataset.d] || "";
});
initCopyAndPrint();
initNavHighlight();