/* ---------- Mobile menu ---------- */
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "✕" : "☰";
}

if (toggle && menu) {
    toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    menu.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => setMenu(false))
    );
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 899) setMenu(false); });
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Header firmer on scroll ---------- */
const headerEl = document.querySelector("header");
function onScroll() {
    if (headerEl) headerEl.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Highlight the current section in the menu ---------- */
const links = document.querySelectorAll("#nav-menu a");
const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                links.forEach((a) =>
                    a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
                );
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
}

/* ---------- Spotlight follows the cursor on project cards ---------- */
document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
    });
});

/* ---------- Scroll progress bar ---------- */
const bar = document.createElement("div");
bar.className = "progress";
document.body.prepend(bar);
function progress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}
window.addEventListener("scroll", progress, { passive: true });
progress();

/* ---------- Reveal on scroll ---------- */
const items = document.querySelectorAll(
    ".section-label, section:not(.hero) h2, .about-content p, .skill-item, .project-card, .experience-item, .contact > *"
);
if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
e.target.classList.toggle("in", e.isIntersecting);
        });
    }, { threshold: 0.15 });
    items.forEach((el) => {
        el.classList.add("reveal");
        if (el.classList.contains("skill-item")) {
            el.style.transitionDelay = [...el.parentNode.children].indexOf(el) * 70 + "ms";
        }
        io.observe(el);
    });
}