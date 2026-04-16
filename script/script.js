// ================================
// 1. Sélection des éléments DOM
// ================================
const inputNom = document.querySelector('.inputNom');
const btnAjouter = document.querySelector('.btnAjouter');
const messageAjout = document.querySelector('#messageAjout');
const compteur = document.querySelector('.compteur');
const listeParticipants = document.querySelector('.listeParticipants');

const inputRecherche = document.querySelector('.inputRecherche');
const btnRechercher = document.querySelector('.btnRechercher');
const resultatRecherche = document.querySelector('.resultatRecherche');

const recap = document.querySelector('.recap');

// ================================
// 2. Variables globales / état
// ================================
const participants = [];

// ================================
// 3. Fonctions
// ================================
function afficherParticipants() {
    
    // Vide la liste
    listeParticipants.innerHTML = "";
    
    // Cas tableau vide
    if (participants.length === 0) {
        const li = document.createElement('li');
        li.classList.add('liste-vide');
        li.textContent = "Aucun participant pour le moment.";
        listeParticipants.appendChild(li);
        
        recap.textContent = "Aucun participant pour le moment.";
        recap.classList.remove('rempli');
        compteur.textContent = "0";
        return;
    }
    
    // Boucle sur le tableau
    for (let i = 0; i < participants.length; i++) {
        
        const li = document.createElement('li');
        
        const spanNom = document.createElement('span');
        spanNom.classList.add('nom');
        spanNom.textContent = participants[i];
        
        const btnSupprimer = document.createElement('button');
        btnSupprimer.classList.add('btnSupprimer');
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.dataset.nom = participants[i];
        
        li.appendChild(spanNom);
        li.appendChild(btnSupprimer);
        listeParticipants.appendChild(li);
    }
    
    // Met à jour le compteur
    compteur.textContent = participants.length;
    
    // Construit le récapitulatif
    let texteRecap = "";
    for (let i = 0; i < participants.length; i++) {
        texteRecap = texteRecap + participants[i];
        if (i < participants.length - 1) {
            texteRecap = texteRecap + ", ";
        }
    }
    recap.textContent = texteRecap;
    recap.classList.add('rempli');
}

function ajouterParticipant() {
    const valeur = inputNom.value.trim();
    
    if (valeur === "") {
        messageAjout.classList.add('erreur');
        messageAjout.classList.remove('succes');
        messageAjout.textContent = "Écris un nom d'abord !";
        return;
    }
    
    // Vérifie les doublons
    if (participants.indexOf(valeur) !== -1) {
        messageAjout.classList.add('erreur');
        messageAjout.classList.remove('succes');
        messageAjout.textContent = valeur + " est déjà dans la liste !";
        return;
    }
    
    participants.push(valeur);
    inputNom.value = "";
    
    messageAjout.classList.remove('erreur');
    messageAjout.classList.add('succes');
    messageAjout.textContent = valeur + " ajouté(e) !";
    
    afficherParticipants();
}

function supprimerParticipant(nom) {
    const index = participants.indexOf(nom);
    
    // indexOf retourne la position dans le tableau
    // splice(index, 1) supprime 1 élément à cette position
    if (index !== -1) {
        participants.splice(index, 1);
    }
    
    afficherParticipants();
}


function rechercherParticipant() {
    const valeur = inputRecherche.value.trim();
    
    if (valeur === "") {
        resultatRecherche.classList.remove('erreur', 'succes');
        resultatRecherche.textContent = "";
        return;
    }
    
    if (participants.indexOf(valeur) !== -1) {
        resultatRecherche.classList.add('succes');
        resultatRecherche.classList.remove('erreur');
        resultatRecherche.textContent = "✅ " + valeur + " est présent(e) !";
    } else {
        resultatRecherche.classList.add('erreur');
        resultatRecherche.classList.remove('succes');
        resultatRecherche.textContent = "❌ " + valeur + " est absent(e).";
    }
}

// ================================
// 4. Événements
// ================================
afficherParticipants();

btnAjouter.addEventListener('click', ajouterParticipant);

inputNom.addEventListener('keydown', function(e) {
    if (e.key === "Enter") {
        ajouterParticipant();
    }
});


// Délégation d'événement sur la liste pour les boutons Supprimer
listeParticipants.addEventListener('click', function(e) {
    if (e.target.matches('.btnSupprimer')) {
        const nom = e.target.dataset.nom;
        supprimerParticipant(nom);
    }
});


btnRechercher.addEventListener('click', rechercherParticipant);

inputRecherche.addEventListener('keydown', function(e) {
    if (e.key === "Enter") {
        rechercherParticipant();
    }
});