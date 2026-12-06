/**
 * DevFest 2026 — Script interattivo e comandi di contatto
 *
 * Personalizza i tuoi contatti reali nell'oggetto CONTACT_CONFIG qui sotto:
 */
const CONTACT_CONFIG = {
  name: "Sara Fappani",
  role: "Web Developer • DevFest 2026",
  email: "sara.fappani@example.com",
  github: "https://github.com/sarafappani",
  linkedin: "https://www.linkedin.com/in/sarafappani"
};

const STORAGE_KEYS = {
  theme: "devfest2026_theme",
  checklist: "devfest2026_checklist"
};

/* ---------- Icone SVG inline ---------- */
const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`
};

/* ---------- Utilità ---------- */
let toastTimeoutId = null;

function showToast(message) {
  let toast = document.querySelector(".df-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "df-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

async function copyEmailToClipboard() {
  const { email } = CONTACT_CONFIG;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    showToast(`Email copiata: ${email}`);
  } catch {
    showToast(`Email: ${email}`);
  }
}

function buildMailtoUrl({ subject = "Contatto da DevFest 2026", body = "" } = {}) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${CONTACT_CONFIG.email}?${params.toString()}`;
}

/* ---------- 1. Toggle Tema Chiaro / Scuro ---------- */
function initThemeToggle() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const initialTheme = savedTheme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", initialTheme);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "df-theme-toggle";
  button.setAttribute("aria-label", "Cambia tema chiaro o scuro");
  button.title = "Cambia tema";

  const syncIcon = (theme) => {
    button.textContent = theme === "dark" ? "☀️" : "🌙";
  };
  syncIcon(initialTheme);

  button.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
    syncIcon(next);
  });

  document.body.appendChild(button);
}

/* ---------- 2. Barra Social & Contatti nel Footer ---------- */
function initFooterSocial(openWidgetCallback) {
  const footer = document.querySelector("body > footer");
  if (!footer) return;

  const bar = document.createElement("div");
  bar.className = "df-footer-social";
  bar.setAttribute("aria-label", "Contatti e profili social");

  bar.innerHTML = `
    <span class="df-social-label">Contatti:</span>
    <a class="df-btn" href="${CONTACT_CONFIG.github}" target="_blank" rel="noopener noreferrer">
      ${ICONS.github} <span>GitHub</span>
    </a>
    <a class="df-btn" href="${CONTACT_CONFIG.linkedin}" target="_blank" rel="noopener noreferrer">
      ${ICONS.linkedin} <span>LinkedIn</span>
    </a>
    <a class="df-btn" href="${buildMailtoUrl()}">
      ${ICONS.mail} <span>Email</span>
    </a>
    <button type="button" class="df-btn" data-action="copy-email">
      ${ICONS.copy} <span>Copia email</span>
    </button>
    <button type="button" class="df-btn df-btn--primary" data-action="open-chat">
      ${ICONS.chat} <span>Scrivimi ora</span>
    </button>
  `;

  bar.querySelector('[data-action="copy-email"]').addEventListener("click", copyEmailToClipboard);
  bar.querySelector('[data-action="open-chat"]').addEventListener("click", openWidgetCallback);

  footer.appendChild(bar);
}

/* ---------- 3. Widget Flottante Contatto Rapido ---------- */
function initFloatingContactWidget() {
  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "df-widget-fab";
  fab.setAttribute("aria-expanded", "false");
  fab.setAttribute("aria-controls", "df-contact-panel");
  fab.innerHTML = `
    <span class="df-widget-dot" aria-hidden="true"></span>
    ${ICONS.chat}
    <span>Contattami</span>
  `;

  const panel = document.createElement("aside");
  panel.id = "df-contact-panel";
  panel.className = "df-widget-panel";
  panel.setAttribute("aria-label", "Contatto rapido");
  panel.innerHTML = `
    <div class="df-widget-header">
      <div>
        <h4>${CONTACT_CONFIG.name}</h4>
        <p>${CONTACT_CONFIG.role}</p>
      </div>
      <button type="button" class="df-widget-close" aria-label="Chiudi pannello contatti">✕</button>
    </div>
    <div class="df-widget-body">
      <div class="df-quick-actions">
        <a class="df-btn" href="${CONTACT_CONFIG.github}" target="_blank" rel="noopener noreferrer">${ICONS.github} GitHub</a>
        <a class="df-btn" href="${CONTACT_CONFIG.linkedin}" target="_blank" rel="noopener noreferrer">${ICONS.linkedin} LinkedIn</a>
        <button type="button" class="df-btn" data-action="widget-copy">${ICONS.copy} Copia email</button>
      </div>
      <form class="df-contact-form" novalidate>
        <input type="text" name="senderName" placeholder="Il tuo nome" required autocomplete="name">
        <input type="email" name="senderEmail" placeholder="La tua email" required autocomplete="email">
        <textarea name="message" placeholder="Scrivi un messaggio rapido per Sara..." required></textarea>
        <button type="submit" class="df-btn df-btn--primary">Invia messaggio</button>
      </form>
      <div class="df-chat-feedback" hidden></div>
    </div>
  `;

  const setOpen = (isOpen) => {
    panel.classList.toggle("is-open", isOpen);
    fab.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      panel.querySelector('input[name="senderName"]').focus();
    }
  };

  fab.addEventListener("click", () => {
    const willOpen = !panel.classList.contains("is-open");
    setOpen(willOpen);
  });

  panel.querySelector(".df-widget-close").addEventListener("click", () => setOpen(false));
  panel.querySelector('[data-action="widget-copy"]').addEventListener("click", copyEmailToClipboard);

  const form = panel.querySelector(".df-contact-form");
  const feedback = panel.querySelector(".df-chat-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const senderName = form.elements.senderName.value.trim();
    const senderEmail = form.elements.senderEmail.value.trim();
    const message = form.elements.message.value.trim();

    if (!senderName || !senderEmail || !message) {
      showToast("Compila tutti i campi prima di inviare.");
      return;
    }

    const mailtoUrl = buildMailtoUrl({
      subject: `Messaggio DevFest 2026 da ${senderName}`,
      body: `Da: ${senderName} (${senderEmail})\n\n${message}`
    });

    feedback.hidden = false;
    feedback.textContent = "";

    const title = document.createElement("strong");
    title.textContent = `Messaggio pronto per ${CONTACT_CONFIG.name}!`;
    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.textContent = "clicca qui per inviarlo";
    link.style.color = "var(--df-blue)";
    link.style.fontWeight = "600";

    feedback.append(
      title,
      document.createElement("br"),
      "Sto aprendo il tuo client email. Se non si apre automaticamente, ",
      link,
      "."
    );

    window.location.href = mailtoUrl;
    form.reset();
    showToast("Bozza messaggio pronta!");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("is-open")) {
      setOpen(false);
      fab.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      panel.classList.contains("is-open") &&
      !panel.contains(event.target) &&
      !fab.contains(event.target)
    ) {
      setOpen(false);
    }
  });

  document.body.append(panel, fab);
  return () => setOpen(true);
}

/* ---------- 4. Checklist Interattiva ---------- */
function initInteractiveChecklist() {
  const checklist = document.querySelector("body > ul:first-of-type");
  if (!checklist) return;

  const items = Array.from(checklist.querySelectorAll("li"));
  let savedStates = [];
  try {
    savedStates = JSON.parse(localStorage.getItem(STORAGE_KEYS.checklist) || "[]");
  } catch {
    savedStates = [];
  }

  const updateItemVisual = (li, isChecked) => {
    const baseText = li.textContent.replace(/\s*[—-]\s*[✓✗]\s*$/, "").trim();
    li.textContent = `${baseText} — ${isChecked ? "✓" : "✗"}`;
    li.setAttribute("data-checked", String(isChecked));
    li.setAttribute("aria-checked", String(isChecked));
  };

  items.forEach((li, index) => {
    const initiallyChecked =
      typeof savedStates[index] === "boolean"
        ? savedStates[index]
        : li.textContent.includes("✓");

    li.setAttribute("role", "checkbox");
    li.setAttribute("tabindex", "0");
    updateItemVisual(li, initiallyChecked);

    const toggle = () => {
      const nextState = li.getAttribute("data-checked") !== "true";
      updateItemVisual(li, nextState);
      const states = items.map((item) => item.getAttribute("data-checked") === "true");
      localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(states));
    };

    li.addEventListener("click", toggle);
    li.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
}

/* ---------- 5. Lightbox per le Immagini ---------- */
function initImageLightbox() {
  const images = document.querySelectorAll("body > img");
  if (!images.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "df-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Anteprima immagine");
  lightbox.innerHTML = `
    <figure class="df-lightbox-figure">
      <img src="" alt="">
      <figcaption></figcaption>
    </figure>
  `;

  const imgEl = lightbox.querySelector("img");
  const captionEl = lightbox.querySelector("figcaption");

  const closeLightbox = () => lightbox.classList.remove("is-open");

  images.forEach((img) => {
    img.addEventListener("click", () => {
      imgEl.src = img.src;
      imgEl.alt = img.alt;
      const label = img.alt ? img.alt.charAt(0).toUpperCase() + img.alt.slice(1) : "DevFest 2026";
      captionEl.textContent = label;
      lightbox.classList.add("is-open");
    });
  });

  lightbox.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  document.body.appendChild(lightbox);
}

/* ---------- Inizializzazione ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  const openWidget = initFloatingContactWidget();
  initFooterSocial(openWidget);
  initInteractiveChecklist();
  initImageLightbox();
});
