
// Veylune interactions

// Replace with your WhatsApp business number.
// Use country code and digits only.
// Example format for India: 91XXXXXXXXXX

const WHATSAPP_NUMBER = "917608813710";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  const modal = document.querySelector("#orderModal");
  const closeModal = document.querySelector(".modal-close");

  const giftSelect = document.querySelector("#giftType");
  const orderForm = document.querySelector("#orderForm");
  const toast = document.querySelector(".toast");

  // MOBILE NAVIGATION

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  // OPEN ORDER MODAL

  document.querySelectorAll(".open-order").forEach(button => {
    button.addEventListener("click", () => {
      const selectedGift = button.dataset.gift || "Custom Gift";

      const optionExists = [...giftSelect.options].some(
        option => option.value === selectedGift
      );

      giftSelect.value = optionExists
        ? selectedGift
        : "Custom Gift";

      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    });
  });

  // CLOSE ORDER MODAL

  function closeOrderModal() {
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  closeModal.addEventListener("click", closeOrderModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeOrderModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.open) {
      closeOrderModal();
    }
  });

  // ORDER ENQUIRY THROUGH WHATSAPP

  orderForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!orderForm.reportValidity()) {
      return;
    }

    if (
      WHATSAPP_NUMBER.includes("X") ||
      WHATSAPP_NUMBER.length < 10
    ) {
      showToast(
        "Add your WhatsApp number in script.js to enable enquiries."
      );

      return;
    }

    const formData = new FormData(orderForm);

    const message = [
      "Hello Veylune! I'd like to enquire about a digital gift.",
      `Gift: ${formData.get("giftType")}`,
      `My name: ${formData.get("customerName")}`,
      `For: ${formData.get("recipientName")}`,
      `Idea: ${formData.get("occasion") || "I would like to discuss my idea."}`
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    closeOrderModal();
    orderForm.reset();
  });

  // TOAST MESSAGE

  function showToast(message) {
    toast.textContent = message;

    toast.classList.add("show");

    window.setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  // SCROLL REVEAL ANIMATION

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // FOOTER YEAR

  document.querySelector("#year").textContent =
    new Date().getFullYear();
});
