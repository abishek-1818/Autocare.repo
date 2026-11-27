// AUTOCARE demo website interactions
document.addEventListener("DOMContentLoaded", () => {
  // Automatically update the copyright year.
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation menu.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Accessories enquiry demo.
  document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.dataset.item;
      const status = document.getElementById("cart-status");
      if (status) status.textContent = `Enquiry selected: ${item}. Please use the Book Service page to send your request.`;
    });
  });

  // Booking form: validates fields and shows a demo confirmation.
  const form = document.getElementById("booking-form");
  if (form) {
    const dateInput = form.querySelector('input[name="date"]');
    if (dateInput) {
      const today = new Date();
      const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString().split("T")[0];
      dateInput.min = localDate;
    }

    form.addEventListener("submit", event => {
      event.preventDefault();
      const message = document.getElementById("form-message");
      if (!form.reportValidity()) return;
      const formData = new FormData(form);
      const customer = formData.get("name").trim();
      const service = formData.get("service");
      message.classList.remove("error");
      message.textContent = `Thank you, ${customer}! Your ${service} enquiry has been recorded in this demo. No real booking was sent.`;
      form.reset();
      if (dateInput) {
        const today = new Date();
        dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
          .toISOString().split("T")[0];
      }
    });
  }
});
