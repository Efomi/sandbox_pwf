console.log("Script chargé");

// On récupère tous les boutons
const allButtons = document.querySelectorAll('.btn');

// Boucle simple d’affichage
let i = 0;
let currentButton;
while (i < allButtons.length) {
  currentButton = allButtons[i];
  console.log("Bouton trouvé :", currentButton.textContent);
  currentButton.textContent = i + '/' + allButtons/length;
  i = i + 1;
}


