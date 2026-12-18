// ===== Éléments de la page =====
var boutonTheme = document.getElementById("btn-theme");
var boutonHaut = document.getElementById("btn-haut");
var barres = document.querySelectorAll(".barre-remplie");
var sectionCompetences = document.getElementById("competences");
var formulaire = document.getElementById("form-contact");

var competencesAnimees = false; // pour animer les barres une seule fois

// ===== Fonctionnalité 1 : mode sombre / clair =====
boutonTheme.addEventListener("click", function () {
  document.body.classList.toggle("sombre");
  if (document.body.classList.contains("sombre")) {
    boutonTheme.textContent = "☀️";
  } else {
    boutonTheme.textContent = "🌙";
  }
});

// ===== Fonctionnalité 2 : bouton "retour en haut" =====
boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Fonctionnalité 3 : compétences animées =====
function animerCompetences() {
  for (var i = 0; i < barres.length; i++) {
    var niveau = barres[i].getAttribute("data-niveau");
    barres[i].style.width = niveau + "%";
  }
  competencesAnimees = true;
}

// Cette fonction s'exécute quand on fait défiler la page
function surDefilement() {
  // Afficher le bouton "retour en haut" après 300px de défilement
  if (window.scrollY > 300) {
    boutonHaut.classList.add("visible");
  } else {
    boutonHaut.classList.remove("visible");
  }

  // Lancer l'animation quand la section "compétences" arrive à l'écran
  var haut = sectionCompetences.getBoundingClientRect().top;
  if (competencesAnimees === false && haut < window.innerHeight - 100) {
    animerCompetences();
  }
}
window.addEventListener("scroll", surDefilement);
surDefilement();

// ===== Validation du formulaire de contact =====
function afficherErreur(id, texte) {
  document.getElementById(id).textContent = texte;
}

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // on empêche l'envoi réel

  var nom = document.getElementById("nom").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();
  var valide = true;

  // On efface d'abord les anciens messages
  afficherErreur("erreur-nom", "");
  afficherErreur("erreur-email", "");
  afficherErreur("erreur-message", "");
  document.getElementById("succes").textContent = "";

  if (nom === "") {
    afficherErreur("erreur-nom", "Le nom est obligatoire.");
    valide = false;
  }
  // Un email valide doit contenir "@" et un "." après le "@"
  if (email.indexOf("@") === -1 || email.lastIndexOf(".") < email.indexOf("@")) {
    afficherErreur("erreur-email", "Entrez un email valide (ex : nom@mail.com).");
    valide = false;
  }
  if (message.length < 10) {
    afficherErreur("erreur-message", "Le message doit contenir au moins 10 caractères.");
    valide = false;
  }

  if (valide === true) {
    document.getElementById("succes").textContent = "Merci " + nom + ", votre message est bien validé ! 💌";
    formulaire.reset();
  }
});
