// Les unités disponibles
const units = {
    length: {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001
    },

    mass: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        tonne: 1000
    },

    temperature: {
        "Celsius (°C)": "C",
        "Fahrenheit (°F)": "F",
        "Kelvin (K)": "K"
    }
};

// Récupération des éléments HTML
const category = document.getElementById("category");
const value = document.getElementById("value");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertButton = document.getElementById("convert");
const swapButton = document.getElementById("swap");
const result = document.getElementById("result");
const message = document.getElementById("message");

// Remplir les listes des unités
function updateUnits() {

    const selectedCategory = category.value;
    const unitNames = Object.keys(units[selectedCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    unitNames.forEach((unit, index) => {

        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);

    });

    if (unitNames.length > 1) {
        toUnit.selectedIndex = 1;
    }

    result.textContent = "0";
    message.textContent = "";
}

// Conversion de température
function convertTemperature(number, from, to) {

    let celsius;

    // Convertir vers Celsius
    if (from === "C") {
        celsius = number;
    } else if (from === "F") {
        celsius = (number - 32) * 5 / 9;
    } else {
        celsius = number - 273.15;
    }

    // Convertir depuis Celsius
    if (to === "C") {
        return celsius;
    } else if (to === "F") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// Fonction principale de conversion
function convert() {

    const number = value.value;
    const from = fromUnit.value;
    const to = toUnit.value;
    const selectedCategory = category.value;

    // Gestion des erreurs
    if (number.trim() === "" || !Number.isFinite(Number(number))) {

        result.textContent = "--";
        message.textContent = "Veuillez entrer une valeur valide.";
        return;
    }

    message.textContent = "";

    const inputValue = Number(number);
    let convertedValue;

    // Conversion selon la catégorie
    if (selectedCategory === "temperature") {

        const fromCode = units.temperature[from];
        const toCode = units.temperature[to];

        convertedValue = convertTemperature(
            inputValue,
            fromCode,
            toCode
        );

    } else {

        const fromFactor = units[selectedCategory][from];
        const toFactor = units[selectedCategory][to];

        convertedValue = inputValue * fromFactor / toFactor;

    }

    // Arrondir le résultat
    const roundedResult = Number(convertedValue.toFixed(4));

    // Afficher le résultat
    result.textContent = roundedResult + " " + to;

}

// Inverser les unités
function swapUnits() {

    const temporary = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporary;

    convert();
}

// Événements
category.addEventListener("change", updateUnits);

convertButton.addEventListener("click", convert);

swapButton.addEventListener("click", swapUnits);

value.addEventListener("input", convert);

fromUnit.addEventListener("change", convert);

toUnit.addEventListener("change", convert);

// Initialisation
updateUnits();