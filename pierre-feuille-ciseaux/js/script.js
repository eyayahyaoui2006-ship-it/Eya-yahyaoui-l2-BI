// Le premier à 5 points gagne la partie
var POINTS_POUR_GAGNER = 5;

var boutons = document.querySelectorAll(".btn-choix");
var gesteJoueur = document.getElementById("geste-joueur");
var gesteOrdi = document.getElementById("geste-ordi");
var message = document.getElementById("message");
var affichageScoreJoueur = document.getElementById("score-joueur");
var affichageScoreOrdi = document.getElementById("score-ordi");
var historique = document.getElementById("historique");
var boutonReset = document.getElementById("btn-reset");

var scoreJoueur = 0;
var scoreOrdi = 0;
var numeroManche = 0;

// Les 3 choix possibles et leur dessin
var emojis = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };
var choixPossibles = ["pierre", "feuille", "ciseaux"];

// Choix au hasard : Math.random() donne un nombre entre 0 et 1
function choixOrdinateur() {
  var position = Math.floor(Math.random() * 3); // 0, 1 ou 2
  return choixPossibles[position];
}

// Renvoie "gagne", "perdu" ou "egalite" (du point de vue du joueur)
function trouverResultat(joueur, ordi) {
  if (joueur === ordi) {
    return "egalite";
  }
  if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    return "gagne";
  }
  return "perdu";
}

// Affiche un geste avec une petite animation
function afficherGeste(element, choix) {
  element.textContent = emojis[choix];
  element.classList.remove("anime");
  void element.offsetWidth; // astuce pour relancer l'animation
  element.classList.add("anime");
}

function ajouterALHistorique(joueur, ordi, issue) {
  numeroManche = numeroManche + 1;
  var mots = { gagne: "Gagné", perdu: "Perdu", egalite: "Égalité" };
  var ligne = document.createElement("li");
  ligne.textContent = "Manche " + numeroManche + " : " + joueur + " contre " + ordi + " → " + mots[issue];
  historique.insertBefore(ligne, historique.firstChild); // la plus récente en haut
}

function jouer(choixJoueur) {
  var choixOrdi = choixOrdinateur();
  var issue = trouverResultat(choixJoueur, choixOrdi);

  afficherGeste(gesteJoueur, choixJoueur);
  afficherGeste(gesteOrdi, choixOrdi);

  if (issue === "gagne") {
    scoreJoueur = scoreJoueur + 1;
    message.textContent = "Gagné !";
  } else if (issue === "perdu") {
    scoreOrdi = scoreOrdi + 1;
    message.textContent = "Perdu !";
  } else {
    message.textContent = "Égalité.";
  }

  affichageScoreJoueur.textContent = scoreJoueur;
  affichageScoreOrdi.textContent = scoreOrdi;
  ajouterALHistorique(choixJoueur, choixOrdi, issue);

  // Fin de partie : on bloque les boutons
  if (scoreJoueur === POINTS_POUR_GAGNER || scoreOrdi === POINTS_POUR_GAGNER) {
    if (scoreJoueur === POINTS_POUR_GAGNER) {
      message.textContent = "Bravo, vous gagnez la partie ! 🎉";
    } else {
      message.textContent = "L'ordinateur gagne la partie.";
    }
    for (var i = 0; i < boutons.length; i++) {
      boutons[i].disabled = true;
    }
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  numeroManche = 0;
  affichageScoreJoueur.textContent = "0";
  affichageScoreOrdi.textContent = "0";
  gesteJoueur.textContent = "❔";
  gesteOrdi.textContent = "❔";
  message.textContent = "Faites votre choix.";
  historique.innerHTML = "";
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].disabled = false;
  }
}

// Chaque bouton lance une manche avec son choix (pierre, feuille ou ciseaux)
for (var i = 0; i < boutons.length; i++) {
  boutons[i].addEventListener("click", function (evenement) {
    jouer(evenement.currentTarget.getAttribute("data-choix"));
  });
}
boutonReset.addEventListener("click", reinitialiser);
