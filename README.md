# October Six Cafe Bistro

A warm, responsive digital menu for a neighborhood cafe-bistro, with category filters, search, product photo previews, and WhatsApp reservation requests.

Use the language selector in the header to switch the complete menu and reservation flow between Spanish and English. Spanish is selected by default.

## Open the menu

- Open `index.html` directly in a modern browser, or
- Open this folder in Visual Studio Code and launch `index.html` with the Live Server extension.

The site uses local HTML, CSS, JavaScript, and image assets. No build step, package installation, or framework is required. The provided logo is loaded from `img/OctoberSixLogo.jpg`.

## Menu photos

Each menu item has a unique image path under `img/menu/`. To add or replace a photo, place a JPEG at the path shown in that item's `<img src>` in `index.html`. For example, the Avocado toast photo belongs at `img/menu/avocado-toast.jpg`. Keep the filename and path the same, or update that item's `src` when using a different filename or image format.

Until a product photo exists, the menu displays `img/menu/placeholder.svg` with a small “Add photo” prompt. The prompt disappears automatically when the product image loads. Product images are lazy-loaded.

## Prices and reservations

All sample menu prices are illustrative CRC (Costa Rican colón) values, not verified cafe prices or an exact/live currency conversion. Replace them with confirmed prices before publishing.

Submitting the reservation form opens WhatsApp at https://wa.me/50670166160 with the entered details prefilled. The guest must review and send the message in WhatsApp; opening the request does not automatically send it or confirm a reservation.

## Features

- Mobile-first layout with accessible navigation and menu sections.
- English/Spanish language selector for menu content, controls, and reservation messages.
- Eight menu categories with interactive category filters and search.
- Local image previews with a shared placeholder for missing product photos.
- Reservation form validation and a prefilled WhatsApp request.
- Reduced-motion support and keyboard-focus styling.
