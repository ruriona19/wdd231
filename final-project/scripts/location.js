import { lakeViews } from "../data/lake-views.mjs";

// Locate the page element where the scenic gallery cards will be rendered.
const gallery = document.querySelector("#lake-views-grid");

// Build one accessible figure for each view using the image and caption data.
const cards = lakeViews.map((view) => {
    const figure = document.createElement("figure");
    figure.className = "lake-view-card";

    const image = document.createElement("img");
    image.src = view.image;
    image.alt = view.alt;
    // Defer downloading gallery photos until they are close to the viewport.
    image.loading = "lazy";

    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = view.title;

    const description = document.createElement("span");
    description.textContent = view.caption;

    const highlight = document.createElement("span");
    highlight.className = "lake-view-highlight";
    highlight.textContent = `Highlight: ${view.highlight}`;

    caption.append(title, description, highlight);
    figure.append(image, caption);

    return figure;
});

// Replace the gallery contents with the cards generated from the data module.
gallery.replaceChildren(...cards);

// Keep references to the native dialog and its map iframe for the modal controls.
const mapDialog = document.querySelector("#map-dialog");
const mapFrame = document.querySelector("#map-frame");

// Load the map only after the visitor requests it, avoiding its network cost on page load.
document.querySelector("#map-preview").addEventListener("click", () => {
    mapFrame.src = mapFrame.dataset.src;
    mapDialog.showModal();
});

// Close the native dialog when its dedicated close button is activated.
document.querySelector("#close-map").addEventListener("click", () => {
    mapDialog.close();
});

// Also close the dialog when the user clicks the backdrop, but not when clicking its contents.
mapDialog.addEventListener("click", (event) => {
    if (event.target === mapDialog) {
        mapDialog.close();
    }
});