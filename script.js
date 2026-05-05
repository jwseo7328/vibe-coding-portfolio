const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function setupNav() {
  const toggle = $(".nav__toggle");
  const menu = $("#navMenu");
  if (!toggle || !menu) return;

  const close = () => {
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
  };

  const open = () => {
    toggle.setAttribute("aria-expanded", "true");
    menu.classList.add("is-open");
  };

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    expanded ? close() : open();
  });

  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("is-open")) return;
    const target = e.target;
    if (target instanceof Node && (menu.contains(target) || toggle.contains(target))) return;
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    close();
  });

  $$(".nav__link", menu).forEach((a) => a.addEventListener("click", close));
}

async function copyEmail() {
  const btn = $("#copyEmail");
  if (!btn) return;

  const email = btn.getAttribute("data-email") || "";
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast("이메일을 복사했어요: " + email);
    } catch {
      showToast("복사 실패. 수동으로 복사해주세요: " + email);
    }
  });
}

function setupWorkToasts() {
  $$(".work").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.getAttribute("data-toast") || "Clicked"));
  });
}

function setYear() {
  const el = $("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

setupNav();
setupWorkToasts();
copyEmail();
setYear();

