const filterButtons = [...document.querySelectorAll("[data-filter]")];
const menuItems = [...document.querySelectorAll(".menu-item")];
const menuSections = [...document.querySelectorAll("[data-category-section]")];
const searchInput = document.querySelector("#menu-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");

let activeCategory = "all";

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

function updateMenu() {
  const query = normalizeText(searchInput.value.trim());
  let visibleCount = 0;

  for (const item of menuItems) {
    const categoryMatches = activeCategory === "all" || item.dataset.category === activeCategory;
    const textMatches = normalizeText(item.textContent).includes(query);
    const isVisible = categoryMatches && textMatches;
    item.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  for (const section of menuSections) {
    const hasVisibleItems = section.querySelector(".menu-item:not([hidden])") !== null;
    section.hidden = !hasVisibleItems;
  }

  emptyState.hidden = visibleCount !== 0;
  resultsCount.textContent = query || activeCategory !== "all"
    ? `${visibleCount} ${visibleCount === 1 ? "item" : "items"} found`
    : `${visibleCount} menu items`;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    for (const filterButton of filterButtons) {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    }
    updateMenu();
  });
}

searchInput.addEventListener("input", updateMenu);
updateMenu();

for (const image of document.querySelectorAll(".menu-item__image")) {
  const media = image.closest(".menu-item__media");

  image.addEventListener("load", () => {
    image.classList.add("is-loaded");
    if (image.dataset.usingPlaceholder !== "true") {
      media.classList.add("has-product-image");
    }
  });

  image.addEventListener("error", () => {
    if (image.dataset.usingPlaceholder === "true") return;
    image.dataset.usingPlaceholder = "true";
    image.src = image.dataset.placeholder;
  });

  if (image.complete && image.naturalWidth > 0) {
    image.dispatchEvent(new Event("load"));
  }
}

const reservationDialog = document.querySelector("#reservation-modal");
const reservationForm = document.querySelector("#reservation-form");
const reservationFormView = document.querySelector("#reservation-form-view");
const reservationConfirmation = document.querySelector("#reservation-confirmation");
const confirmationName = document.querySelector("#confirmation-name");
const whatsappRequestLink = document.querySelector("#whatsapp-request-link");
const dateInput = document.querySelector("#visit-date");
const whatsappTarget = "https://wa.me/50670166160";
let opener = null;

function openReservation(event) {
  event.preventDefault();
  opener = event.currentTarget;
  if (!reservationDialog.open) reservationDialog.showModal();
  reservationDialog.querySelector("#guest-name").focus();
}

for (const trigger of document.querySelectorAll("[data-open-reservation]")) {
  trigger.addEventListener("click", openReservation);
}

for (const closeButton of reservationDialog.querySelectorAll("[data-close-reservation]")) {
  closeButton.addEventListener("click", () => reservationDialog.close());
}

reservationDialog.addEventListener("click", (event) => {
  if (event.target === reservationDialog) reservationDialog.close();
});

reservationDialog.addEventListener("close", () => {
  reservationForm.reset();
  reservationFormView.hidden = false;
  reservationConfirmation.hidden = true;
  opener?.focus();
});

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().slice(0, 10);

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!reservationForm.reportValidity()) return;

  const fields = reservationForm.elements;
  const name = fields.name.value.trim();
  const message = [
    "Hello October Six Cafe Bistro, I would like to request a reservation.",
    `Name: ${name}`,
    `Email: ${fields.email.value.trim()}`,
    `Phone: ${fields.phone.value.trim() || "Not provided"}`,
    `Preferred date: ${fields.date.value}`,
    `Preferred time: ${fields.time.value}`,
    `Number of guests: ${fields.guests.value}`,
    `Note: ${fields.note.value.trim() || "None"}`,
  ].join("\n");
  const requestUrl = `${whatsappTarget}?text=${encodeURIComponent(message)}`;
  whatsappRequestLink.href = requestUrl;
  window.open(requestUrl, "_blank", "noopener,noreferrer");

  confirmationName.textContent = name || "friend";
  reservationFormView.hidden = true;
  reservationConfirmation.hidden = false;
  reservationConfirmation.focus();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});
