const root = document.documentElement;
const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const publicationToggle = document.querySelector("#show-all-publications");
const extraPublications = [...document.querySelectorAll("[data-extra-publication]")];
const copyButton = document.querySelector("#copy-email");

const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);

  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}" aria-hidden="true"></i>`;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isDark ? "#121211" : "#f1eee6");

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

function closeMenu() {
  siteNav.classList.remove("is-open");
  body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
  window.lucide?.createIcons();
}

menuToggle.addEventListener("click", () => {
  const willOpen = !siteNav.classList.contains("is-open");
  siteNav.classList.toggle("is-open", willOpen);
  body.classList.toggle("menu-open", willOpen);
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  menuToggle.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
  menuToggle.innerHTML = `<i data-lucide="${willOpen ? "x" : "menu"}" aria-hidden="true"></i>`;
  window.lucide?.createIcons();
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMenu();
});

publicationToggle.addEventListener("click", () => {
  const willExpand = publicationToggle.getAttribute("aria-expanded") !== "true";
  publicationToggle.setAttribute("aria-expanded", String(willExpand));
  publicationToggle.querySelector("span").textContent = willExpand ? "Show selected only" : "Show more publications";

  extraPublications.forEach((publication, index) => {
    publication.hidden = !willExpand;
    publication.classList.toggle("is-visible", willExpand);
    if (willExpand) publication.style.animationDelay = `${index * 55}ms`;
  });
});

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  const label = copyButton.querySelector("span");

  try {
    await navigator.clipboard.writeText(email);
    label.textContent = "Copied to clipboard";
    copyButton.innerHTML = '<i data-lucide="check" aria-hidden="true"></i><span>Copied to clipboard</span>';
    window.lucide?.createIcons();
  } catch {
    label.textContent = email;
  }

  window.setTimeout(() => {
    copyButton.innerHTML = '<i data-lucide="copy" aria-hidden="true"></i><span>Copy email</span>';
    window.lucide?.createIcons();
  }, 2200);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

document.querySelector("#current-year").textContent = new Date().getFullYear();

window.addEventListener("DOMContentLoaded", () => window.lucide?.createIcons());
