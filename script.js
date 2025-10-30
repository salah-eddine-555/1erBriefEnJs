


// data des question avec son reponces sont stocker dans un tableaux

  const data = [
    {
      q: "Quelles sont les principales fonctions du CSS ?",
      options: [
        "Structurer le contenu (ex: balises, titres)",
        "Gérer le style : couleurs, layout, polices (CSS)",
        "Exécuter la logique (conditions, boucles)",
        "Gérer la base de données"
      ],
      correctIndex: 1
    },
    {
      q: "Quel sélecteur CSS cible un id unique 'header' ?",
      options: ["#header", ".header", "header", "*header"],
      correctIndex: 0
    },
    {
      q: "Quelle propriété change la couleur du texte ?",
      options: ["background-color", "font-size", "color", "display"],
      correctIndex: 2
    },
    {
      q: "Comment rendre un élément invisible mais garder son espace ?",
      options: ["display:none", "visibility:hidden", "opacity:0", "position:absolute"],
      correctIndex: 1
    },
    {
      q: "Quelle valeur de display place les éléments en ligne ?",
      options: ["block", "inline", "grid", "flex-direction"],
      correctIndex: 1
    }
];


// Le navigation entre la page principale et la page quiz 
const  sectionStart = document.querySelector('.content');
const sectionQuize = document.getElementById('quiz');


//declaration du tableaux qui stokcer les reponces user (initialie par chaque element par valeur null)
let reponcesUser = new Array(data.length).fill(null);






//Selection les elements html pour afficher la question puis les options
let Questions = document.getElementById('QuestionPoser');
let numberQuestion = document.getElementById("numberQuestion");



let optionsElements = [
    document.getElementById('rep1'),
    document.getElementById('rep2'),
    document.getElementById('rep3'),
    document.getElementById('rep4'),
]
let indiceInitial = 0;

optionsElements.forEach((element, i) => {
  element.addEventListener("click", () => {
    // enregistrer la réponse pour la question actuellement affichée
    reponcesUser[indiceInitial] = i;

    // pour le test
    // console.log(reponcesUser[indiceInitial]);


    // réinitialiser l'apparence de toutes les options
    optionsElements.forEach(option => {
      option.style.backgroundColor = "";
    });

    // mettre 
    element.style.backgroundColor = "#4EC282";
  });
});


//la selection des botom suivante est precedante 
const precBtn = document.getElementById('precedante');
const suivBtn = document.getElementById("suivante");






// fonction pour afficher les question est des propositions de reponces 

function afficheContent(indice) {
    //afficher la questions
    numberQuestion.textContent = indice+1;
    Questions.textContent = data[indice].q;


    //affiche les proposition de solutions dans les divs 
    data[indice].options.forEach(function(option, i){
        optionsElements[i].textContent = option;  

        // Pour renistialiser le style pour chaque propositions de chaque question
        optionsElements[i].style.backgroundColor = ""
    })

    // pour sauvgarde le choix a choisit pour les question precedante (le choix reste colore en vert)
    const choixUser = reponcesUser[indice];
    if (choixUser !== null){
      const element = optionsElements[choixUser];
      if(element){
        element.style.backgroundColor = "#4EC282";
      }
    }




    // dans le cas initial on va cache le button precedante
    if( indiceInitial == 0){
      precBtn.style.display = 'none';
    } else {
      precBtn.style.display = 'block'
    }

    // dans la fin des question le dernier question on va changer le button suivi par terminer

    if( indiceInitial == data.length -1){
      suivBtn.textContent = 'Terminer';
    } else {
      suivBtn.textContent = 'Suivi';
    }
 
}

// maintenant on applique les actions avec les bottons pre and suivante

precBtn.addEventListener("click", function(){
    if(indiceInitial > 0){
        indiceInitial --;
        afficheContent(indiceInitial);
    }
})


// events pour click sur un reponse 

suivBtn.addEventListener("click", function(){

    if(indiceInitial < data.length - 1){
        indiceInitial ++;
        afficheContent(indiceInitial);
    }else{
        // ici il faut de appeler la fonction qui affche les resultats lorsuque qttiend la fin des question
        // CalculeScore(indice);
        console.log(reponcesUser);
        console.log(data);
        CalculeScore(indiceInitial);
    }
})


function CalculeScore(indiceInitial){
 
  let score = 0;
  if(data[indiceInitial].correctIndex == reponcesUser[indiceInitial]){
    score++;
  }


  alert("le score de ce quiz est "+ score);

  
}








afficheContent(indiceInitial)

