// Меню 390–1099 px і нижня панель «Подзвонити | Telegram» (з'являється після першого екрана).
const root = document.documentElement;
const burger = document.querySelector<HTMLButtonElement>(".burger");
const menu = document.getElementById("menu");
const wide = window.matchMedia("(min-width: 1100px)");

function setOpen(open: boolean): void {
  if (!burger || !menu) return;
  menu.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  root.classList.toggle("menu-open", open);
}
if (burger && menu) {
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); burger.focus(); } });
  wide.addEventListener("change", () => setOpen(false));
}

const bar = document.querySelector<HTMLElement>(".mobile-bar");
const hero = document.getElementById("hero");
const contacts = document.getElementById("kontakty");
if (bar && hero && "IntersectionObserver" in window) {
  let pastHero = false;
  let onContacts = false;
  const update = () => bar.classList.toggle("is-shown", pastHero && !onContacts);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; update(); }).observe(hero);
  if (contacts) new IntersectionObserver(([e]) => { onContacts = e.isIntersecting; update(); }).observe(contacts);
} else if (bar) {
  bar.classList.add("is-shown");
}
