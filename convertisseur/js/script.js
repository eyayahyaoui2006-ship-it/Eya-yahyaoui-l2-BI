// Pour longueur et masse : chaque unité vaut X fois l'unité de base (m ou kg)
var categories = {
  longueur: { "m": 1, "km": 1000, "cm": 0.01, "mm": 0.001, "mile": 1609.344 },
  masse: { "kg": 1, "g": 0.001, "tonne": 1000, "livre": 0.45359237 },
  temperature: { "°C": 0, "°F": 0, "K": 0 } // traitée à part (formules)
};

var selectCategorie = document.getElementById("categorie");
var champValeur = document.getElementById("valeur");
var selectDepart = document.getElementById("unite-depart");
var selectArrivee = document.getElementById("unite-arrivee");
var boutonInverser = document.getElementById("btn-inverser");
var erreur = document.getElementById("erreur");
var resultat = document.getElementById("resultat");

// Remplit les deux listes d'unités selon la catégorie choisie
function remplirUnites() {
  var unites = categories[selectCategorie.value];
  selectDepart.innerHTML = "";
  selectArrivee.innerHTML = "";

  for (var nom in unites) {
    selectDepart.appendChild(new Option(nom, nom));
    selectArrivee.appendChild(new Option(nom, nom));
  }
  // Par défaut, l'unité d'arrivée est la 2e de la liste
  selectArrivee.selectedIndex = 1;
}

// Convertit une température : on passe toujours par les degrés Celsius
function convertirTemperature(valeur, de, vers) {
  var celsius;
  if (de === "°C") { celsius = valeur; }
  else if (de === "°F") { celsius = (valeur - 32) * 5 / 9; }
  else { celsius = valeur - 273.15; } // Kelvin

  if (vers === "°C") { return celsius; }
  if (vers === "°F") { return celsius * 9 / 5 + 32; }
  return celsius + 273.15; // Kelvin
}

function convertir() {
  var texte = champValeur.value.trim().replace(",", "."); // accepte 12,5 et 12.5
  erreur.textContent = "";

  // Gestion des erreurs : valeur vide ou non numérique
  if (texte === "") {
    erreur.textContent = "Entrez une valeur à convertir.";
    resultat.textContent = "Le résultat s'affichera ici 🌸";
    return;
  }
  if (isNaN(Number(texte))) {
    erreur.textContent = "La valeur doit être un nombre.";
    resultat.textContent = "Le résultat s'affichera ici 🌸";
    return;
  }

  var valeur = Number(texte);
  var de = selectDepart.value;
  var vers = selectArrivee.value;
  var calcul;

  if (selectCategorie.value === "temperature") {
    calcul = convertirTemperature(valeur, de, vers);
  } else {
    var unites = categories[selectCategorie.value];
    calcul = valeur * unites[de] / unites[vers];
  }

  // Résultat arrondi à 4 décimales et lisible
  var arrondi = Math.round(calcul * 10000) / 10000;
  resultat.textContent = valeur + " " + de + " = " + arrondi.toLocaleString("fr-FR") + " " + vers;
}

// Le résultat se met à jour dès qu'on change quelque chose
selectCategorie.addEventListener("change", function () {
  remplirUnites();
  convertir();
});
champValeur.addEventListener("input", convertir);
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);

// Bouton pour inverser les deux unités
boutonInverser.addEventListener("click", function () {
  var temporaire = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = temporaire;
  convertir();
});

remplirUnites();
