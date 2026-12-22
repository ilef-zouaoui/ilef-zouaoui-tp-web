// Mode sombre et mode clair

const theme = document.getElementById("theme");

theme.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        theme.textContent = "Mode clair";
    } else {
        theme.textContent = "Mode sombre";
    }

});

// Bouton retour en haut

const topButton = document.getElementById("top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Validation du formulaire de contact

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const confirmation = document.getElementById("confirmation");

    if (nom === "" || email === "" || message === "") {

        confirmation.textContent =
            "Veuillez remplir tous les champs.";

        return;
    }

    confirmation.textContent =
        "Formulaire validé avec succès !";

    form.reset();

});