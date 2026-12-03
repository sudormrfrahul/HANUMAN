const d = document,
  r = d.documentElement,
  $ = (s) => d.querySelector(s);
const tb = $("#theme"),
  dark = () =>
    r.dataset.theme
      ? r.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches;
const sync = () => {
  const k = dark();
  tb.textContent = k ? "☀" : "☾";
  tb.setAttribute(
    "aria-label",
    k ? "Switch to light theme" : "Switch to dark theme",
  );
};
tb.onclick = () => {
  r.dataset.theme = dark() ? "light" : "dark";
  sync();
};
sync();
let vs = 1.35;
d.querySelectorAll("[data-s]").forEach(
  (b) =>
    (b.onclick = () => {
      vs = Math.min(2, Math.max(1, vs + Number(b.dataset.s) * 0.15));
      r.style.setProperty("--vs", vs + "rem");
    }),
);
const nav = $(".nav"),
  topLink = $(".top");
let t = 0;
const on = () => {
  t = 0;
  const h = r.scrollHeight - innerHeight;
  nav.style.setProperty("--p", h > 0 ? scrollY / h : 0);
  topLink.classList.toggle("on", scrollY > 600);
};
addEventListener(
  "scroll",
  () => {
    t || (t = requestAnimationFrame(on));
  },
  { passive: true },
);
on();
