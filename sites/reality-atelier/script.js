const glow = document.querySelector(".ambient-glow");
const reveals = document.querySelectorAll(".reveal");
const page = document.body.dataset.page;
const navLinks = document.querySelectorAll(".site-nav a");
const filterButtons = document.querySelectorAll("[data-filter]");
const filterableCards = document.querySelectorAll(".cards-filterable [data-tags]");

if (glow) {
  window.addEventListener("pointermove", (event) => {
    glow.style.setProperty("--glow-x", `${event.clientX}px`);
    glow.style.setProperty("--glow-y", `${event.clientY}px`);
  });
}

navLinks.forEach((link) => {
  const href = link.getAttribute("href") || "";
  const isHome = page === "home" && href === "index.html";
  const isMatch = href.startsWith(`${page}.html`);
  if (isHome || isMatch) {
    link.classList.add("is-active");
  }
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    filterableCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(" ");
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("filter-hidden", !show);
    });
  });
});
