const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");

if (bookingForm && bookingConfirmation) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const service = document.getElementById("serviceChoice").value;
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;

    bookingConfirmation.style.display = "block";
    bookingConfirmation.textContent =
      "Demo request received for " + name +
      ": " + service + " on " + date + " at " + time +
      ". Nothing was sent or stored.";

    bookingForm.reset();
  });
}

const contactForm = document.getElementById("contactForm");
const contactConfirmation = document.getElementById("contactConfirmation");

if (contactForm && contactConfirmation) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    contactConfirmation.style.display = "block";
    contactConfirmation.textContent =
      "Demo received, " + name +
      ". Nothing was sent or stored.";

    contactForm.reset();
  });
}