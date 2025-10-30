
explication de fill()
let reponsesUtilisateur = new Array(data.length).fill(null);




optionsElements.forEach((optionElement, i) => {
  optionElement.addEventListener("click", function() {
    // Enregistrer la réponse choisie pour cette question
    reponsesUtilisateur[indiceInitial] = i;

    // Réinitialiser les couleurs de toutes les options
    optionsElements.forEach(opt => opt.style.backgroundColor = "");

    // Mettre en vert la réponse sélectionnée
    optionElement.style.backgroundColor = "lightgreen";
  });
});



// dans la fonction affiche indice pour les electionnement du projet 

// Vérifier si l’utilisateur avait déjà sélectionné une réponse
optionsElements.forEach((opt, i) => {
  if (reponsesUtilisateur[indice] === i) {
    opt.style.backgroundColor = "lightgreen";
  } else {
    opt.style.backgroundColor = "";
  }
});

/////////////////////////////////////////////////////////////////////////////////////////////////


let reponsesUtilisateur = new Array(data.length).fill(null);

optionsElements.forEach((optionElement, i) => {
  optionElement.addEventListener("click", function() {
    // Enregistrer la réponse choisie
    reponsesUtilisateur[indiceInitial] = i;

    // Réinitialiser les couleurs
    optionsElements.forEach(opt => opt.style.backgroundColor = "");

    // Mettre en vert la réponse choisie
    optionElement.style.backgroundColor = "lightgreen";
  });
});

function afficheContent(indice) {
  numberQuestion.textContent = indice + 1;
  Questions.textContent = data[indice].q;

  data[indice].options.forEach((option, i) => {
    optionsElements[i].textContent = option;
  });

  // Gérer les boutons
  precBtn.style.display = indice === 0 ? "none" : "block";
  suivBtn.textContent = indice === data.length - 1 ? "Terminer" : "Suivant";

  // Réafficher la couleur de la réponse sélectionnée (si déjà choisie)
  optionsElements.forEach((opt, i) => {
    if (reponsesUtilisateur[indice] === i) {
      opt.style.backgroundColor = "lightgreen";
    } else {
      opt.style.backgroundColor = "";
    }
  });
}

