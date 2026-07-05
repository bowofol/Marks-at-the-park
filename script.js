const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const revealItems = document.querySelectorAll(".reveal");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const reservationForm = document.querySelector("[data-reservation-form]");
const dateInput = reservationForm?.querySelector('input[name="date"]');
const filterButtons = document.querySelectorAll("[data-menu-filter]");
const menuCards = document.querySelectorAll("[data-menu-category]");

if (dateInput) {
  dateInput.min = new Date().toISOString().split("T")[0];
}

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const updateParallax = () => {
  const offset = Math.min(window.scrollY * 0.08, 80);
  parallaxItems.forEach((item) => {
    item.style.transform = `scale(1.05) translateY(${offset}px)`;
  });
};

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  header.classList.remove("is-open");
  menuToggle.classList.remove("is-active");
  menuToggle.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("is-open");
};

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    document.body.classList.toggle("menu-open", !isOpen);
    header.classList.toggle("is-open", !isOpen);
    menuToggle.classList.toggle("is-active", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.classList.toggle("is-open", !isOpen);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
  observer.observe(item);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.menuFilter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    menuCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.menuCategory === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

if (reservationForm) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    const details = {
      name: formData.get("name"),
      date: formData.get("date"),
      time: formData.get("time"),
      guests: formData.get("guests")
    };

    const message = [
      "Hello Marks at the Park, I would like to reserve a table.",
      "",
      `Name: ${details.name}`,
      `Date: ${details.date}`,
      `Time: ${details.time}`,
      `Guests: ${details.guests}`
    ].join("\n");

    window.open(
      `https://wa.me/2349077771176?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}

updateHeader();
updateParallax();
window.addEventListener("scroll", () => {
  updateHeader();
  updateParallax();
}, { passive: true });
