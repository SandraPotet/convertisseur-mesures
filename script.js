// Déclaration de l'objet contenant les unités par type de mesure
const unitesParType = {
    longueur: ["mètre (m)", "kilomètre (km)", "pouce (in)", "pied (ft)"],
    masse: ["gramme (g)", "kilogramme (kg)", "livre (lb)"],
    temperature: ["degré Celsius (°C)", "degré Fahrenheit (°F)", "kelvin (K)"]
};

// Facteurs de conversion pour les unités (sauf température)
const facteursConversion = {
    longueur: {
        "mètre (m)": 1,
        "kilomètre (km)": 0.001,
        "pouce (in)": 39.3701,
        "pied (ft)": 3.28084
    },
    masse: {
        "gramme (g)": 1,
        "kilogramme (kg)": 0.001,
        "livre (lb)": 0.00220462
    }
};

// Sélection des éléments du DOM
const typeMesure = document.getElementById("typeMesure");
const blocUnites = document.getElementById("blocUnites");
const uniteSource = document.getElementById("uniteSource");
const uniteCible = document.getElementById("uniteCible");
const valeurSource = document.getElementById("valeurSource");
const valeurCible = document.getElementById("valeurCible");
const convertirBtn = document.getElementById("convertirBtn");
const inverseUnitesBtn = document.getElementById("inverseUnitesBtn");


function changerOptionsUnites() {
    const type = typeMesure.value; // Récupère le type sélectionné (longueur, masse, etc.)

    if (type === "choisir") {
        blocUnites.style.display = "none";
        return;
    }
    else {
        // Afficher le bloc des unités
        blocUnites.style.display = "block";

        // Réinitialiser les unités source et cible
        uniteSource.innerHTML = "";
        uniteCible.innerHTML = "";

        // Ajouter les options d'unités selon le type sélectionné
        unitesParType[type].forEach(unite => {
            const option1 = document.createElement("option");
            option1.value = unite;
            option1.textContent = unite;
            uniteSource.appendChild(option1);

            const option2 = document.createElement("option");
            option2.value = unite;
            option2.textContent = unite;
            uniteCible.appendChild(option2);
        });
    }
}

function convertirTemperature(valeur, uniteSource, uniteCible) {

    // Convertir la valeur source en degré Celsius
    let valeurCelsius;
    if (uniteSource === "degré Celsius (°C)") {
        valeurCelsius = valeur;
    } else if (uniteSource === "degré Fahrenheit (°F)") {
        valeurCelsius = (valeur - 32) * (5 / 9);
    } else if (uniteSource === "kelvin (K)") {
        valeurCelsius = valeur - 273.15;
    }

    // Convertir la valeur en unité cible
    let valeurCible;
    if (uniteCible === "degré Celsius (°C)") {
        valeurCible = valeurCelsius;
    } else if (uniteCible === "degré Fahrenheit (°F)") {
        valeurCible = (valeurCelsius * (9 / 5)) + 32;
    } else if (uniteCible === "kelvin (K)") {
        valeurCible = valeurCelsius + 273.15;
    }

    return valeurCible;
}

// Fonction de conversion si température ou autres types
function convertir() {
    const valeur = parseFloat(valeurSource.value);
    const uniteSrc = uniteSource.value;
    const uniteCbl = uniteCible.value;
    let resultat;

    if (typeMesure.value === "temperature") {
        resultat = convertirTemperature(valeur, uniteSrc, uniteCbl);
    }
    else {
        resultat = valeur * (facteursConversion[typeMesure.value][uniteCbl] / facteursConversion[typeMesure.value][uniteSrc]);
    }
    valeurCible.value = resultat.toFixed(4);
}

// Fonction pour inverser les unités source et cible
function inverserUnites() {
    const temp = uniteSource.value;
    uniteSource.value = uniteCible.value;
    uniteCible.value = temp;
    convertir();
}


// Écouteur sur le type de mesure sélectionné, pour utiliser la fonction de mise à jour des unités
typeMesure.addEventListener("change", changerOptionsUnites);

// Écouteur sur le bouton de conversion
convertirBtn.addEventListener("click", convertir);

// Écouteur sur le bouton d'inversion des unités
inverseUnitesBtn.addEventListener("click", inverserUnites);


