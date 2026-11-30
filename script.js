 
// Check JavaScript connection

console.log("JavaScript is working");


// Get form elements

const form = document.getElementById("reservationForm");
const fullName = document.getElementById("fullName");
const date = document.getElementById("date");
const time = document.getElementById("time");
const guests = document.getElementById("guests");


// Get guest counter elements

const minusBtn = document.getElementById("minusBtn");
const plusBtn = document.getElementById("plusBtn");
const guestCount = document.getElementById("guestCount");


// Get summary elements

const summaryName = document.getElementById("summaryName");
const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryGuests = document.getElementById("summaryGuests");


// Get confirmation elements

const confirmationCard = document.getElementById("confirmationCard");

const confirmationMessage = document.getElementById("confirmationMessage");

const anotherReservation = document.getElementById("anotherReservation");


// Starting guest count

let count = 1;
const timeError = document.getElementById("timeError");

function localDate(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function setDateLimits() {
    const today = new Date();
    const last = new Date(today);
    last.setDate(last.getDate() + 365);
    date.min = localDate(today);
    date.max = localDate(last);
}

function clearError() {
    timeError.textContent = "";
    timeError.hidden = true;
    time.removeAttribute("aria-invalid");
}

function validateBooking() {
    clearError();
    setDateLimits();
    if (!date.value || !time.value) return false;
    let message = "";
    if (date.validity.rangeUnderflow || date.validity.rangeOverflow) {
        message = "Choose a date from today to 365 days ahead.";
    } else if (time.value < "09:00" || time.value > "21:00") {
        message = "Please select a time between 9:00 AM and 9:00 PM.";
    } else if (new Date(date.value + "T" + time.value) <= new Date()) {
        message = "The selected time has already passed. Choose a future time.";
    }
    if (message) {
        timeError.textContent = message;
        timeError.hidden = false;
        time.setAttribute("aria-invalid", "true");
        return false;
    }
    return true;
}

setDateLimits();


// Update guest counter and summary

function updateGuests() {

    guestCount.textContent = count;

    guests.value = count;

    minusBtn.disabled = count === 1;

    plusBtn.disabled = count === 6;

    if (count === 1) {
        summaryGuests.textContent = "1 guest";
    } else {
        summaryGuests.textContent = count + " guests";
    }

}


// Increase guest count

plusBtn.addEventListener("click", function () {

    if (count < 6) {
        count++;
    }

    updateGuests();

});


// Decrease guest count

minusBtn.addEventListener("click", function () {

    if (count > 1) {
        count--;
    }

    updateGuests();

});


// Connect guest dropdown

guests.addEventListener("change", function () {

    count = Number(guests.value);

    updateGuests();

});


// Update live summary

function updateSummary() {

    summaryName.textContent =
        fullName.value.trim() || "Not entered";

    summaryDate.textContent =
        date.value || "Not entered";

    summaryTime.textContent =
        time.value || "Not entered";

}


// Detect changes in form fields

fullName.addEventListener("input", updateSummary);

date.addEventListener("input", function () { updateSummary(); validateBooking(); });

time.addEventListener("input", function () { updateSummary(); validateBooking(); });


// Format the reservation date

function formatDate(value) {

    const selectedDate = new Date(value + "T00:00:00");

    return selectedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}


// Format the reservation time

function formatTime(value) {

    const [hours, minutes] = value.split(":");

    const selectedTime = new Date();

    selectedTime.setHours(Number(hours), Number(minutes), 0, 0);

    return selectedTime.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

}


// Handle form submission

form.addEventListener("submit", function (event) {

    event.preventDefault();
    if (!validateBooking()) {
        time.focus();
        return;
    }

    // Store submitted details

    const submittedName = fullName.value.trim();

    const submittedDate = formatDate(date.value);

    const submittedTime = formatTime(time.value);

    const submittedGuests = count;

    const guestText = submittedGuests === 1
        ? "1 guest"
        : submittedGuests + " guests";


    // Display confirmation message

    confirmationMessage.textContent =
        "Thanks, " + submittedName +
        "! Your reservation for " + guestText +
        " on " + submittedDate +
        " at " + submittedTime +
        " has been recorded in this demo.";


    // Show confirmation card

    confirmationCard.hidden = false;

    confirmationCard.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

});


// Make Another Reservation button

anotherReservation.addEventListener("click", function () {

    // Clear all form fields

    form.reset();
    setDateLimits();
    clearError();

    // Reset guest count

    count = 1;

    updateGuests();

    // Reset live summary

    updateSummary();

    // Clear and hide confirmation

    confirmationMessage.textContent = "";

    confirmationCard.hidden = true;

    // Return focus to the name field

    fullName.focus();

});


// Set initial values

updateGuests();

updateSummary();
