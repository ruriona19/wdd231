// Find the menu button and its text label for screen readers.
const menuButton = document.querySelector(".menu-toggle");
const menuLabel = menuButton.querySelector(".visually-hidden");

// Run this code whenever the visitor clicks the menu button.
menuButton.addEventListener("click", function () {
    // The aria-expanded attribute stores whether the menu is currently open.
    const menuIsOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (menuIsOpen) {
        // Close the menu and tell screen readers it can be opened.
        menuButton.setAttribute("aria-expanded", "false");
        menuLabel.textContent = "Open navigation";
    } else {
        // Open the menu and tell screen readers it can be closed.
        menuButton.setAttribute("aria-expanded", "true");
        menuLabel.textContent = "Close navigation";
    }
});