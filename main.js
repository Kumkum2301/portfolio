// Typing text in the hero (change the words inside strings)
new Typed(".text", {
  strings: ["Full Stack Developer", "UI/UX Enthusiast", "ML Learner"],
  typeSpeed: 45, backSpeed: 30, backDelay: 1600, loop: true
});

// Light (default) / dark theme (remembers the choice)
const btn = document.getElementById("theme-toggle");
const icon = btn.querySelector("i");
function setTheme(dark) {
  document.body.classList.toggle("dark-mode", dark);
  icon.className = dark ? "bx bx-sun" : "bx bx-moon";
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
}
try { setTheme(localStorage.getItem("theme") === "dark"); } catch (e) {}
btn.addEventListener("click", () => setTheme(!document.body.classList.contains("dark-mode")));

// Highlight the nav link of the section you are viewing
const links = document.querySelectorAll(".navbar a[href^='#']");
const secs = [...links].map(a => document.querySelector(a.getAttribute("href")));
window.addEventListener("scroll", () => {
  const y = window.scrollY + 140;
  secs.forEach((s, i) => { if (s && s.offsetTop <= y && s.offsetTop + s.offsetHeight > y) {
    links.forEach(l => l.classList.remove("active")); links[i].classList.add("active"); } });
});


// Skill bars and circles: fill and count up when they scroll into view
const count = (el, to, ms) => { let n = 0; const t = setInterval(() => { n++; el.textContent = n + "%"; if (n >= to) clearInterval(t); }, ms / to); };
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, pct = +el.dataset.pct;
  if (el.classList.contains("tbar")) el.querySelector(".track i").style.width = pct + "%";
  else el.querySelector(".g-fill").style.strokeDashoffset = 314.2 * (1 - pct / 100);
  count(el.querySelector("b"), pct, 1600);
  io.unobserve(el);
}), { threshold: .4 });
document.querySelectorAll(".tbar,.pring").forEach(el => io.observe(el));
