import { dishes } from "../data/dishes.mjs";

const dishGrid = document.querySelector("#dish-grid");

const cards = dishes.map((dish) => {
    const card = document.createElement("article");
    card.className = "dish-card";

    const image = document.createElement("img");
    image.src = dish.image;
    image.alt = dish.alt;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "dish-card-content";

    const title = document.createElement("h3");
    title.textContent = dish.name;

    const description = document.createElement("p");
    description.textContent = dish.description;

    const price = document.createElement("p");
    price.className = "dish-price";

    const priceLabel = document.createElement("span");
    priceLabel.textContent = "Price";

    const priceValue = document.createElement("strong");
    priceValue.textContent = `Bs. ${dish.price}`;

    price.append(priceLabel, priceValue);
    content.append(title, description, price);
    card.append(image, content);

    return card;
});

dishGrid.replaceChildren(...cards);