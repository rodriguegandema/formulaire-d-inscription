// Main Script – Javascript

// Création des variables du formulaire
const formulaire = 
document.getElementById('monFormulaire');

const userName = 
document.getElementById('nom');

const userSurname =
document.getElementById('prenom');

const userEmail =
document.getElementById('email');

// Variables pour le popUp
const popUp = 
document.getElementById('popUp');

const printUserName =
document.getElementById('champ1');
const printUserSurname =
document.getElementById('champ2');
const printUserEmail =
document.getElementById('champ3')

const fermerPopUp =
document.getElementById('fermerPopUp');

// Récupérer les saisies de l'utilisateur
formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  
  printUserName.textContent = 
  `Nom : ${userName.value}`;
  
  printUserSurname.textContent =
  `Prénom(s) : ${userSurname.value}`;
  
  printUserEmail.textContent =
  `Adresse Email : ${userEmail.value}`;
  
  popUp.showModal();
});

fermerPopUp.addEventListener('click', () => {
    popUp.close();
    formulaire.reset();
});