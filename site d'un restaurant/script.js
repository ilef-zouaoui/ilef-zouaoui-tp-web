// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
    });

});


// FILTRAGE DES PLATS

const filters = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dish");

filters.forEach(function (button) {

    button.addEventListener("click", function () {

        filters.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        dishes.forEach(function (dish) {

            if (
                category === "all" ||
                dish.dataset.category === category
            ) {
                dish.hidden = false;
            } else {
                dish.hidden = true;
            }

        });

    });

});


// RESERVATION

const form = document.getElementById("reservation-form");
const message = document.getElementById("message");
const dateInput = document.getElementById("date");

const today = new Date();

const minDate =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = minDate;

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();

    const telephone =
        document.getElementById("telephone").value.trim();

    const date = dateInput.value;

    const personnes =
        document.getElementById("personnes").value;

    const heure =
        document.getElementById("heure").value;

    if (nom === "" || telephone === "" ||
        date === "" || personnes === "" || heure === "") {

        message.style.color = "red";
        message.textContent = "Veuillez remplir tous les champs.";

        return;
    }

    if (!/^\+?[0-9\s-]{8,15}$/.test(telephone)) {

        message.style.color = "red";
        message.textContent = "Numéro de téléphone invalide.";

        return;
    }

    message.style.color = "green";

    message.textContent =
        "Merci " + nom +
        " ! Votre demande de réservation pour le " +
        date + " à " + heure +
        " pour " + personnes +
        " personne(s) a été enregistrée.";

    form.reset();

});


// RETOUR EN HAUT

const backTop = document.getElementById("back-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backTop.style.display = "block";
    } else {
        backTop.style.display = "none";
    }

});

backTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});