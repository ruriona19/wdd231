const params = new URLSearchParams(window.location.search);
const fields = [
    { label: "Name", value: "name" },
    { label: "Email", value: "email" },
    { label: "Phone", value: "phone" },
    { label: "Date", value: "date" },
    { label: "Arrival time", value: "time" },
    { label: "Number of guests", value: "guests" },
    { label: "Special requests", value: "requests" }
];

const details = document.querySelector("#reservation-details");

// Check each form field and display its submitted value.
for (let i = 0; i < fields.length; i++) {
    const field = fields[i];
    const term = document.createElement("dt");
    term.textContent = field.label;

    const description = document.createElement("dd");
    description.textContent = params.get(field.value);

    details.appendChild(term);
    details.appendChild(description);
}