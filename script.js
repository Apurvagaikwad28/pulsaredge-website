// Shared interactions across all Travel Agency pages.
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");

  const updateNavbar = () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 80);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      document.body.classList.toggle("menu-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const travelDate = document.querySelector("#travel-date");
  if (travelDate) travelDate.min = new Date().toISOString().split("T")[0];

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let valid = true;
      contactForm.querySelectorAll(".form-group").forEach((group) => group.classList.remove("error"));

      const name = contactForm.querySelector("#name");
      const email = contactForm.querySelector("#email");
      const destination = contactForm.querySelector("#destination");
      const message = contactForm.querySelector("#message");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.value.trim().length < 2) {
        name.closest(".form-group").classList.add("error");
        valid = false;
      }
      if (!emailPattern.test(email.value.trim())) {
        email.closest(".form-group").classList.add("error");
        valid = false;
      }
      if (!destination.value) {
        destination.closest(".form-group").classList.add("error");
        valid = false;
      }
      if (message.value.trim().length < 10) {
        message.closest(".form-group").classList.add("error");
        valid = false;
      }

      const success = contactForm.querySelector(".form-success");
      if (valid) {
        success.classList.add("show");
        contactForm.reset();
        setTimeout(() => success.classList.remove("show"), 5000);
      } else {
        success.classList.remove("show");
      }
    });
  }

  document.querySelectorAll(".contact-form input, .contact-form select, .contact-form textarea").forEach((field) => {
    field.addEventListener("input", () => field.closest(".form-group")?.classList.remove("error"));
  });
});
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");
    const bookingMessage = document.getElementById("bookingMessage");
    const travelDate = document.getElementById("travelDate");

    if (!bookingForm) return;

    // Prevent selection of past dates
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    travelDate.min = localToday;

    // Booking form submission
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const destination = document.getElementById("destination").value;
        const date = travelDate.value;
        const travellers = document.getElementById("travellers").value;
        const packageType = document.getElementById("packageType").value;

        if (!name || !email || !destination || !date || !travellers || !packageType) {
            bookingMessage.textContent = "Please fill in all details.";
            bookingMessage.style.color = "red";
            return;
        }

        const selectedDate = new Date(date + "T00:00:00");

        if (selectedDate < new Date(localToday + "T00:00:00")) {
            bookingMessage.textContent = "Please select a future travel date.";
            bookingMessage.style.color = "red";
            return;
        }

        bookingMessage.style.color = "green";
        bookingMessage.textContent =
            "Thank you, " + name +
            "! Your booking request for " + destination +
            " has been received. We will contact you soon.";

        bookingForm.reset();

        travelDate.min = localToday;
    });

});
// NEWSLETTER SUBSCRIPTION //

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        document.getElementById("newsletterMessage").textContent =
            "Thank you! Your subscription demo is successful.";

        newsletterForm.reset();

    });

}