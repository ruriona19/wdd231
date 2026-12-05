import { lakeViews } from "../data/lake-views.mjs";

const gallery = document.querySelector("#lake-views-grid");

const cards = lakeViews.map((view) => {
    const figure = document.createElement("figure");
    figure.className = "lake-view-card";

    const image = document.createElement("img");
    image.src = view.image;
    image.alt = view.alt;
    image.loading = "lazy";

    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = view.title;

    const description = document.createElement("span");
    description.textContent = view.caption;

    caption.append(title, description);
    figure.append(image, caption);

    return figure;
});

gallery.replaceChildren(...cards);