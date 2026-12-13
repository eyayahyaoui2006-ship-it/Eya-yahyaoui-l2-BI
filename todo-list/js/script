// ===== 1. Récupérer les éléments de la page HTML =====
var formulaire = document.getElementById("form-tache");
var champ = document.getElementById("champ-tache");
var erreur = document.getElementById("erreur");
var liste = document.getElementById("liste");
var vide = document.getElementById("vide");
var compteur = document.getElementById("compteur");
var boutonsFiltre = document.querySelectorAll(".filtre");

// ===== 2. Les données =====
// "taches" est un tableau. Chaque tâche ressemble à : { texte: "Réviser", terminee: false }
var taches = [];
// "filtre" peut valer : "toutes", "actives" ou "terminees"
var filtre = "toutes";

// ===== 3. Sauvegarde (localStorage) =====
// localStorage garde seulement du texte, donc on transforme le tableau en texte avec JSON.stringify
function sauvegarder() {
  localStorage.setItem("mesTaches", JSON.stringify(taches));
}

// Au démarrage, on lit ce qui a été sauvegardé (JSON.parse refait un tableau)
function charger() {
  var texteSauvegarde = localStorage.getItem("mesTaches");
  if (texteSauvegarde !== null) {
    taches = JSON.parse(texteSauvegarde);
  }
}

// ===== 4. Afficher les tâches à l'écran =====
function afficher() {
  // On vide la liste, puis on la reconstruit
  liste.innerHTML = "";

  var nombreAffichees = 0;
  var nombreRestantes = 0;

  // On passe sur chaque tâche une par une
  for (var i = 0; i < taches.length; i++) {
    var tache = taches[i];

    // On compte les tâches non terminées (pour le compteur)
    if (tache.terminee === false) {
      nombreRestantes = nombreRestantes + 1;
    }

    // On saute la tâche si elle ne correspond pas au filtre choisi
    if (filtre === "actives" && tache.terminee === true) {
      continue;
    }
    if (filtre === "terminees" && tache.terminee === false) {
      continue;
    }

    nombreAffichees = nombreAffichees + 1;
    liste.appendChild(creerLigne(tache, i));
  }

  // Message "Aucune tâche" : caché s'il y a des tâches à montrer
  vide.hidden = nombreAffichees > 0;

  // Texte du compteur (avec ou sans "s")
  if (nombreRestantes > 1) {
    compteur.textContent = nombreRestantes + " tâches restantes";
  } else {
    compteur.textContent = nombreRestantes + " tâche restante";
  }
}

// ===== 5. Créer une ligne <li> pour une tâche =====
// "position" est le numéro de la tâche dans le tableau (0, 1, 2...)
function creerLigne(tache, position) {
  var ligne = document.createElement("li");
  ligne.className = "tache";
  if (tache.terminee === true) {
    ligne.className = "tache terminee"; // pour le style barré en CSS
  }

  // La case à cocher
  var caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.checked = tache.terminee;
  caseACocher.setAttribute("aria-label", "Terminer : " + tache.texte);
  caseACocher.addEventListener("change", function () {
    taches[position].terminee = caseACocher.checked;
    sauvegarder();
    afficher();
  });

  // Le texte (double-clic pour modifier)
  var texte = document.createElement("span");
  texte.className = "texte";
  texte.textContent = tache.texte;
  texte.addEventListener("dblclick", function () {
    var nouveauTexte = prompt("Modifier la tâche :", tache.texte);
    if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
      taches[position].texte = nouveauTexte.trim();
      sauvegarder();
      afficher();
    }
  });

  // Le bouton supprimer
  var boutonSupprimer = document.createElement("button");
  boutonSupprimer.className = "supprimer";
  boutonSupprimer.textContent = "✕";
  boutonSupprimer.setAttribute("aria-label", "Supprimer : " + tache.texte);
  boutonSupprimer.addEventListener("click", function () {
    taches.splice(position, 1); // enlève 1 tâche à cette position
    sauvegarder();
    afficher();
  });

  // On met les 3 éléments dans la ligne
  ligne.appendChild(caseACocher);
  ligne.appendChild(texte);
  ligne.appendChild(boutonSupprimer);
  return ligne;
}

// ===== 6. Ajouter une tâche =====
// Cet événement se déclenche avec le bouton "Ajouter" ET avec la touche Entrée
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // empêche la page de se recharger

  var texte = champ.value.trim(); // trim() enlève les espaces au début et à la fin

  if (texte === "") {
    erreur.textContent = "Écrivez une tâche avant d'ajouter.";
    return; // on arrête ici
  }

  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false }); // push() ajoute à la fin du tableau
  champ.value = ""; // on vide le champ
  sauvegarder();
  afficher();
});

// ===== 7. Les boutons de filtre =====
for (var i = 0; i < boutonsFiltre.length; i++) {
  boutonsFiltre[i].addEventListener("click", function (evenement) {
    var boutonClique = evenement.currentTarget;
    filtre = boutonClique.getAttribute("data-filtre");

    // On met la classe "actif" seulement sur le bouton cliqué
    for (var j = 0; j < boutonsFiltre.length; j++) {
      boutonsFiltre[j].classList.remove("actif");
    }
    boutonClique.classList.add("actif");

    afficher();
  });
}

// ===== 8. Démarrage =====
charger();
afficher();
