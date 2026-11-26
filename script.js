// Mengaktifkan navigasi hamburger pada layar kecil
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    navLinks.classList.remove("is-open");
  }
});

// Menyaring kartu menu sesuai kategori yang dipilih
const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    menuCards.forEach((card) => {
      card.hidden = selectedCategory !== "semua" && card.dataset.category !== selectedCategory;
    });
  });
});

// Memvalidasi kolom wajib dan memberi umpan balik tanpa mengirim ke server
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.textContent = "";

  const formFields = [...contactForm.querySelectorAll("input, textarea")];
  const hasBlankField = formFields.some((field) => field.value.trim() === "");

  if (hasBlankField) {
    formFeedback.textContent = "Mohon isi semua kolom sebelum mengirim pesan.";
    const firstBlankField = formFields.find((field) => field.value.trim() === "");
    firstBlankField.focus();
    return;
  }

  if (!contactForm.reportValidity()) {
    return;
  }

  formFeedback.textContent = "Terima kasih! Formulir berhasil divalidasi. Situs ini belum terhubung ke layanan pengiriman pesan.";
  contactForm.reset();
});

// Menampilkan tahun berjalan pada hak cipta
document.querySelector("#current-year").textContent = new Date().getFullYear();
