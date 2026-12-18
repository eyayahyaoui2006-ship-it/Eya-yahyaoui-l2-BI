// ===== Menu hamburger =====
var boutonMenu = document.getElementById("btn-menu");
var menu = document.getElementById("menu");

boutonMenu.addEventListener("click", function () {
  menu.classList.toggle("ouvert"); // ajoute ou enlève la classe "ouvert"
  var estOuvert = menu.classList.contains("ouvert");
  boutonMenu.setAttribute("aria-expanded", estOuvert);
  boutonMenu.textContent = estOuvert ? "✕" : "☰";
});

// Fermer le menu quand on clique sur un lien (utile sur mobile)
var liens = menu.querySelectorAll("a");
for (var i = 0; i < liens.length; i++) {
  liens[i].addEventListener("click", function () {
    menu.classList.remove("ouvert");
    boutonMenu.textContent = "☰";
    boutonMenu.setAttribute("aria-expanded", false);
  });
}

// ===== Formulaire de réservation =====
var formulaire = document.getElementById("form-reservation");
var champDate = document.getElementById("date");

// Date du jour au format AAAA-MM-JJ : on interdit les dates passées
var aujourdhui = new Date().toISOString().split("T")[0];
champDate.min = aujourdhui;

function afficherErreur(id, texte) {
  document.getElementById(id).textContent = texte;
}

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();

  var nom = document.getElementById("nom").value.trim();
  var date = champDate.value;
  var personnes = Number(document.getElementById("personnes").value);
  var valide = true;

  afficherErreur("erreur-nom", "");
  afficherErreur("erreur-date", "");
  afficherErreur("erreur-personnes", "");
  document.getElementById("succes").textContent = "";

  if (nom === "") {
    afficherErreur("erreur-nom", "Le nom est obligatoire.");
    valide = false;
  }
  if (date === "") {
    afficherErreur("erreur-date", "Choisissez une date.");
    valide = false;
  } else if (date < aujourdhui) {
    afficherErreur("erreur-date", "La date ne peut pas être dans le passé.");
    valide = false;
  }
  if (personnes < 1 || personnes > 20 || isNaN(personnes)) {
    afficherErreur("erreur-personnes", "Entrez un nombre de personnes entre 1 et 20.");
    valide = false;
  }

  if (valide === true) {
    document.getElementById("succes").textContent =
      "Merci " + nom + " ! Table pour " + personnes + " personne(s) réservée le " + date + " 🌸";
    formulaire.reset();
  }
});
