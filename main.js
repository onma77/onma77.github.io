// Portfolio script: theme toggle, phone menu, scroll animations and footer year.

// 1. Theme. Use the saved choice if there is one, otherwise follow the device setting.
const root = document.documentElement;

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null; // some browsers block storage; we just won't remember the choice
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {
    /* ignore */
  }
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.setAttribute("data-theme", getSavedTheme() || (prefersDark ? "dark" : "light"));

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    saveTheme(next);
  });
});

// 2. Phone menu: open and close the nav links, and close after a link is tapped.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Scroll animations: fade each .reveal element in when it scrolls into view.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// 4. Highlight the nav link for the section currently on screen (home page only).
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll('.nav-links a[href^="#"]');

if (sections.length && links.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

// 5. Keep the footer year current.
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
