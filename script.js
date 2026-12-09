const filterButtons = [...document.querySelectorAll("[data-filter]")];
const menuItems = [...document.querySelectorAll(".menu-item")];
const menuSections = [...document.querySelectorAll("[data-category-section]")];
const searchInput = document.querySelector("#menu-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const languageSelect = document.querySelector("#language-select");

const spanish = {
  "page-title": "October Six Cafe Bistro — Menú",
  "page-description": "Un menú cálido de cafetería y bistró de barrio con café, brunch, panadería y algo dulce.",
  "skip-link": "Ir al menú",
  "brand-label": "Inicio de October Six Cafe Bistro",
  "logo-alt": "Logotipo del árbol y el número seis de October Six Cafe Bistro",
  "language-label": "Idioma",
  "header-reserve": "Adelante",
  "hero-eyebrow": "Tu rincón de barrio, servido con cariño",
  "hero-title-first": "Una pausa.",
  "hero-title-second": "Mucho para disfrutar.",
  "hero-intro": "Mañanas sin prisa, buen café y platos para compartir. Encuentra tu favorito de October Six.",
  "explore-menu": "Ver el menú",
  "save-seat": "Reserva tu mesa",
  "price-note": "Menú de muestra · Precios ilustrativos en colones costarricenses (CRC)",
  "featured-label": "Plato destacado: tostadas francesas especiales de Six",
  "featured-image-alt": "Ilustración de un plato de brunch caliente",
  "featured-tag": "Favorito de la casa",
  "featured-name": "Tostadas francesas especiales de Six",
  "featured-description": "Brioche, crema de canela, fruta de temporada y sirope de maple.",
  "hero-scribble-first": "hecho para",
  "hero-scribble-second": "días tranquilos",
  "menu-eyebrow": "Delicias para todo el día",
  "menu-title": "El menú",
  "menu-aside": "Hay una mesa para cada antojo.",
  "filter-label": "Filtrar el menú por categoría",
  "filter-all": "Todo",
  "filter-entradas": "Entradas y especialidades",
  "filter-coffee": "Café",
  "filter-brewing": "Métodos de preparación",
  "filter-cold-tea": "Bebidas frías y té",
  "filter-desserts": "Postres",
  "filter-bakery": "Panadería",
  "filter-savory": "Salados",
  "filter-wines": "Vinos y kombucha",
  "search-label": "Buscar en el menú",
  "search-placeholder": "Encuentra tu favorito…",
  "empty-title": "Todavía no encontramos nada.",
  "empty-description": "Prueba otra búsqueda o elige una categoría diferente.",
  "category-entradas-eyebrow": "Empieza con algo delicioso",
  "category-entradas": "Entradas y especialidades",
  "category-coffee-eyebrow": "Un buen día empieza aquí",
  "category-coffee": "Café",
  "category-brewing-eyebrow": "Tómate tu tiempo para disfrutarlo",
  "category-brewing": "Métodos de preparación",
  "category-cold-eyebrow": "Una pausa refrescante",
  "category-cold": "Bebidas frías y té",
  "category-desserts-eyebrow": "Siempre hay espacio para el postre",
  "category-desserts": "Postres",
  "category-bakery-eyebrow": "Recién salido del horno",
  "category-bakery": "Panadería",
  "category-savory-eyebrow": "Algo más sustancioso",
  "category-savory": "Platos salados",
  "category-wines-eyebrow": "Un brindis para disfrutar sin prisa",
  "category-wines": "Vinos y kombucha",
  "menu-disclaimer": "Los detalles y precios en CRC son ilustrativos; no son precios confirmados ni una conversión actualizada. Consulta con el café la disponibilidad, los precios vigentes y cualquier necesidad alimentaria.",
  "visit-eyebrow": "El café está listo y la mesa es tuya",
  "visit-title": "Haz espacio para un buen día.",
  "visit-button": "Planea tu visita",
  "footer-tagline": "Buen café. Buena compañía. Ven tal como eres.",
  "footer-whatsapp": "WhatsApp:",
  "close-form": "Cerrar el formulario de reservación",
  "reservation-eyebrow": "Nos encantará recibirte",
  "reservation-title": "Reserva tu mesa",
  "reservation-intro": "Comparte algunos datos para abrir una solicitud de reservación en WhatsApp. Revísala y envíala por WhatsApp; el café debe confirmar tu reservación.",
  "label-name": "Tu nombre",
  "label-email": "Correo electrónico",
  "label-phone": "Teléfono (opcional)",
  "label-date": "Fecha preferida",
  "label-time": "Hora preferida",
  "label-guests": "Cantidad de personas",
  "party-placeholder": "Elige el tamaño del grupo",
  "party-one": "1 persona",
  "party-two": "2 personas",
  "party-three": "3 personas",
  "party-four": "4 personas",
  "party-five": "5 personas",
  "party-six-plus": "6 personas o más",
  "label-note": "¿Algo más? (opcional)",
  "note-placeholder": "Una silla para bebé, una ocasión especial…",
  "form-note": "Al enviar, se abrirá un mensaje preparado en WhatsApp. Debes enviarlo desde WhatsApp; la reservación no estará confirmada hasta que el café responda.",
  "form-submit": "Continuar en WhatsApp",
  "confirmation-eyebrow": "Solicitud lista",
  "confirmation-thanks": "Gracias,",
  "confirmation-period": ".",
  "confirmation-description": "Tu mensaje está listo en WhatsApp. Revísalo y envíalo allí; la reservación no está hecha hasta que el café la confirme.",
  "whatsapp-link": "Abrir solicitud en WhatsApp",
  "close-button": "Cerrar",
};

const spanishDishes = [
  ["Tostada de aguacate", "Pan de masa madre con semillas, aguacate machacado, limón, chile en hojuelas y hierbas."],
  ["Tostadas francesas especiales de Six", "Brioche grueso, crema de canela, fruta de temporada y sirope de maple."],
  ["Tostada de hongos y trufa", "Hongos asados, ricota batida, tomillo y aceite de trufa."],
  ["Tazón de granola de la casa", "Avena tostada, yogur griego, miel, frutos rojos y semillas crujientes."],
  ["Chilaquiles rojos", "Tortillas crujientes, salsa de tomate y chile, crema, queso fresco y huevo."],
  ["Chilaquiles verdes", "Totopos con salsa verde de tomatillo, crema y queso."],
  ["Plato de frutas de temporada", "Fruta fresca del mercado, limón y un toque de miel local."],
  ["Espresso", "Una dosis corta e intensa con notas de chocolate oscuro y naranja."],
  ["Americano", "Espresso con agua caliente para una taza suave y fácil de disfrutar."],
  ["Cortado", "Partes iguales de espresso y leche sedosa al vapor."],
  ["Capuchino", "Doble espresso, leche al vapor y una suave capa de espuma."],
  ["Flat white", "Microespuma aterciopelada sobre dos dosis de espresso."],
  ["Café latte", "Espresso y leche al vapor, terminado con un toque de arte latte."],
  ["Moca", "Espresso, chocolate de la casa y leche al vapor, con un dulzor delicado."],
  ["Latte de miel y canela", "Espresso, canela aromática, miel local y la leche que prefieras."],
  ["Chai con espresso", "Chai especiado con una dosis doble de nuestro espresso de la casa."],
  ["Café filtrado V60", "Limpio, brillante y preparado con cuidado, una taza a la vez."],
  ["Chemex", "Una extracción pausada y equilibrada, con un delicado final parecido al té."],
  ["AeroPress", "De cuerpo redondo y dulce, preparado al momento."],
  ["Prensa francesa", "Café de cuerpo completo y un final reconfortante y duradero."],
  ["Kalita Wave", "Una extracción uniforme resalta una taza dulce y equilibrada."],
  ["Degustación de cafés de origen único", "Tres porciones pequeñas para descubrir el carácter de nuestros granos rotativos."],
  ["Café infusionado en frío", "Infusionado lentamente durante 16 horas: suave y sin prisa."],
  ["Latte frío", "Doble espresso, leche fría y mucho hielo."],
  ["Tónica de espresso y naranja", "Espresso vibrante, agua tónica con gas, naranja fresca y hielo."],
  ["Latte de matcha", "Té verde japonés, intenso y batido hasta quedar suave, con la leche que prefieras."],
  ["Latte de chai", "Té negro infusionado con especias cálidas y leche al vapor."],
  ["Té frío de jamaica", "Flor de jamaica ácida, un toque dulce y unas gotas de limón."],
  ["Té verde con menta", "Suaves hojas de té verde con menta fresca y refrescante."],
  ["Limonada fresca", "Limón recién exprimido, agua fría y un poquito de sol."],
  ["Cheesecake vasco", "Caramelizado por encima, suave por dentro y preparado aquí."],
  ["Volcán de chocolate", "Pastel tibio de chocolate con centro líquido y crema de vainilla."],
  ["Queque de zanahoria", "Queque especiado, nueces y una generosa capa de lustre de queso crema."],
  ["Queque de limón y aceite de oliva", "Miga suave y cítrica, terminada con una delicada capa de azúcar."],
  ["Vasito de tiramisú", "Bizcocho empapado en espresso, crema de mascarpone y cacao."],
  ["Crumble de frutas de temporada", "Fruta tibia del mercado bajo una cubierta crujiente de avena y mantequilla."],
  ["Affogato", "Una bola de gelato de vainilla bañada en espresso caliente."],
  ["Croissant de mantequilla", "Capas doradas y hojaldradas, horneadas frescas cada mañana."],
  ["Croissant de almendra", "Nuestro croissant de mantequilla relleno de crema y almendras tostadas."],
  ["Pain au chocolat", "Hojaldre crujiente con trozos de chocolate oscuro."],
  ["Muffin de arándanos", "Muffin suave por dentro, con frutos rojos y una cubierta crujiente de azúcar."],
  ["Queque de banano y nuez", "Banano maduro, nueces tostadas y un toque de canela."],
  ["Rollito de canela", "Espirales suaves y mantecosas cubiertas de azúcar aromatizada con canela."],
  ["Galleta con chispas de chocolate", "Suave en el centro, crujiente en los bordes y generosa en chocolate."],
  ["Sándwich de desayuno de Six", "Huevo, cheddar, hojas verdes y mermelada de tomate en un pan brioche tostado."],
  ["Bagel de salmón ahumado", "Queso crema, salmón ahumado, pepino, alcaparras y eneldo."],
  ["Panini de pollo a la parrilla", "Pollo con hierbas, provolone, chile dulce asado y pesto de albahaca."],
  ["Sándwich de vegetales asados", "Vegetales de temporada, hummus, espinaca tierna y pan de masa madre."],
  ["Ensalada de hojas del mercado", "Hojas verdes, pera, semillas tostadas y vinagreta cítrica."],
  ["Sopa de tomate y albahaca", "Sopa de tomate cocinada a fuego lento con albahaca y masa madre tostada."],
  ["Quiche del día", "Costra de mantequilla con un relleno de temporada y ensalada."],
  ["Sándwich tostado de tres quesos", "Cheddar, mozzarella y gouda derretidos en pan de masa madre dorado."],
  ["Vino tinto de la casa", "Una copa amable, frutal y elegida para disfrutar y compartir."],
  ["Vino blanco de la casa", "Una copa fresca y fácil de tomar, con brillantes notas cítricas."],
  ["Rosado por copa", "Seco, delicado y frío para una tarde tranquila."],
  ["Vino espumoso", "Una copa para celebrar, con burbujas finas y notas de frutas de huerto."],
  ["Kombucha clásica de jengibre", "Té fermentado en pequeños lotes con un toque vibrante de jengibre."],
  ["Kombucha de frutos rojos y jamaica", "Jamaica ácida, frutos rojos maduros y un burbujeo natural."],
  ["Kombucha de temporada", "Nuestra bebida rotativa, fermentada en pequeños lotes y servida fría."],
];

const messageCopy = {
  en: {
    greeting: "Hello October Six Cafe Bistro, I would like to request a reservation.",
    name: "Name",
    email: "Email",
    phone: "Phone",
    phoneMissing: "Not provided",
    date: "Preferred date",
    time: "Preferred time",
    guests: "Number of guests",
    note: "Note",
    noteMissing: "None",
    confirmationFallback: "friend",
  },
  es: {
    greeting: "Hola October Six Cafe Bistro, quisiera solicitar una reservación.",
    name: "Nombre",
    email: "Correo electrónico",
    phone: "Teléfono",
    phoneMissing: "No indicado",
    date: "Fecha preferida",
    time: "Hora preferida",
    guests: "Cantidad de personas",
    note: "Nota",
    noteMissing: "Ninguna",
    confirmationFallback: "amigo/a",
  },
};

const initialTextNodes = new Map(
  [...document.querySelectorAll("[data-i18n]")].map((element) => {
    const textNode = [...element.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    return [element, { key: element.dataset.i18n, textNode, original: textNode?.textContent }];
  }),
);
const localizedAttributes = [
  ["data-i18n-aria", "aria-label"],
  ["data-i18n-alt", "alt"],
  ["data-i18n-placeholder", "placeholder"],
  ["data-i18n-content", "content"],
].flatMap(([keyAttribute, attribute]) => [...document.querySelectorAll(`[${keyAttribute}]`)]
  .map((element) => ({
    element,
    attribute,
    key: element.getAttribute(keyAttribute),
    original: element.getAttribute(attribute),
  })));
const originalTitle = document.title;
const originalDescription = document.querySelector('meta[name="description"]')?.content;
const originalDishContent = menuItems.map((item) => {
  const heading = item.querySelector("h4");
  const nameNode = [...heading.childNodes].find(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
  );
  const tag = heading.querySelector(".item-tag");
  const image = item.querySelector(".menu-item__image");
  return {
    nameNode,
    name: nameNode.textContent.trim(),
    description: item.querySelector("p").textContent,
    image,
    imageAlt: image.alt,
    tag,
    tagText: tag?.textContent,
  };
});

let activeCategory = "all";
let currentLanguage = "es";

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase(currentLanguage);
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
  if (query || activeCategory !== "all") {
    const resultWord = currentLanguage === "es"
      ? (visibleCount === 1 ? "resultado encontrado" : "resultados encontrados")
      : (visibleCount === 1 ? "item found" : "items found");
    resultsCount.textContent = `${visibleCount} ${resultWord}`;
  } else {
    resultsCount.textContent = currentLanguage === "es"
      ? `${visibleCount} productos en el menú`
      : `${visibleCount} menu items`;
  }
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === "es" ? spanish["page-title"] : originalTitle;

  for (const [element, entry] of initialTextNodes) {
    const translatedText = language === "es" ? spanish[entry.key] : entry.original;
    if (entry.textNode && translatedText !== undefined) entry.textNode.textContent = translatedText;
  }

  for (const { element, attribute, key, original } of localizedAttributes) {
    const translatedValue = language === "es" ? spanish[key] : original;
    if (translatedValue !== undefined) element.setAttribute(attribute, translatedValue);
  }
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = language === "es" ? spanish["page-description"] : originalDescription;

  originalDishContent.forEach((dish, index) => {
    const spanishDish = spanishDishes[index];
    const name = language === "es" ? spanishDish[0] : dish.name;
    dish.nameNode.textContent = `${name}${dish.tag ? " " : ""}`;
    dish.image.alt = language === "es" ? `Foto de ${name}` : dish.imageAlt;
    menuItems[index].querySelector("p").textContent = language === "es"
      ? spanishDish[1]
      : dish.description;
    if (dish.tag) {
      dish.tag.textContent = language === "es" ? "Favorito de la casa" : dish.tagText;
    }
  });

  for (const prompt of document.querySelectorAll(".menu-item__photo-prompt")) {
    prompt.textContent = language === "es" ? "Agregar foto" : "Add photo";
  }

  const fallbackName = messageCopy[language].confirmationFallback;
  const confirmationName = document.querySelector("#confirmation-name");
  if (confirmationName.dataset.isGuestName !== "true") confirmationName.textContent = fallbackName;
  updateMenu();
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
languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
applyLanguage(languageSelect.value);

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
  confirmationName.dataset.isGuestName = "false";
  opener?.focus();
});

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().slice(0, 10);

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!reservationForm.reportValidity()) return;

  const fields = reservationForm.elements;
  const copy = messageCopy[currentLanguage];
  const name = fields.name.value.trim();
  const message = [
    copy.greeting,
    `${copy.name}: ${name}`,
    `${copy.email}: ${fields.email.value.trim()}`,
    `${copy.phone}: ${fields.phone.value.trim() || copy.phoneMissing}`,
    `${copy.date}: ${fields.date.value}`,
    `${copy.time}: ${fields.time.value}`,
    `${copy.guests}: ${fields.guests.selectedOptions[0].textContent}`,
    `${copy.note}: ${fields.note.value.trim() || copy.noteMissing}`,
  ].join("\n");
  const requestUrl = `${whatsappTarget}?text=${encodeURIComponent(message)}`;
  whatsappRequestLink.href = requestUrl;
  window.open(requestUrl, "_blank", "noopener,noreferrer");

  confirmationName.textContent = name || copy.confirmationFallback;
  confirmationName.dataset.isGuestName = name ? "true" : "false";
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
