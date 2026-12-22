
// Récupération des éléments HTML

const playerScoreElement = document.getElementById("playerScore");
const computerScoreElement = document.getElementById("computerScore");

const playerChoiceElement = document.getElementById("playerChoice");
const computerChoiceElement = document.getElementById("computerChoice");

const resultElement = document.getElementById("result");
const historyList = document.getElementById("historyList");

const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.getElementById("resetButton");

// Les choix du jeu

const choices = ["pierre", "feuille", "ciseaux"];

const emojis = {
    pierre: "✊",
    feuille: "✋",
    ciseaux: "✌️"
};

// Les scores

let playerScore = 0;
let computerScore = 0;
let round = 0;

const winningScore = 5;

// Fonction pour jouer

function playGame(playerChoice) {

    // Vérifier si la partie est terminée

    if (playerScore >= winningScore ||
        computerScore >= winningScore) {
        return;
    }

    // Choix aléatoire de l'ordinateur

    const randomIndex = Math.floor(Math.random() * choices.length);

    const computerChoice = choices[randomIndex];

    round++;

    // Afficher les choix

    playerChoiceElement.textContent = emojis[playerChoice];
    computerChoiceElement.textContent = emojis[computerChoice];

    let message = "";
    let winner = "";

    // Comparer les choix

    if (playerChoice === computerChoice) {

        message = "🤝 Égalité !";
        winner = "Égalité";

    } else if (
        (playerChoice === "pierre" && computerChoice === "ciseaux") ||
        (playerChoice === "feuille" && computerChoice === "pierre") ||
        (playerChoice === "ciseaux" && computerChoice === "feuille")
    ) {

        message = "🎉 Bravo ! Vous avez gagné !";
        playerScore++;
        winner = "Vous avez gagné";

    } else {

        message = "😢 Vous avez perdu !";
        computerScore++;
        winner = "Ordinateur a gagné";

    }

    // Mettre à jour les scores

    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;

    resultElement.textContent = message;

    // Ajouter à l'historique

    addHistory(playerChoice, computerChoice, winner);

    // Vérifier la fin de la partie

    if (playerScore === winningScore) {

        resultElement.textContent =
            "🏆 Félicitations ! Vous avez remporté la partie !";

        disableButtons();

    } else if (computerScore === winningScore) {

        resultElement.textContent =
            "🤖 L'ordinateur a gagné la partie !";

        disableButtons();

    }
}

// Fonction historique

function addHistory(player, computer, winner) {

    // Supprimer le message initial

    const emptyMessage = historyList.querySelector(".empty");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    // Créer une nouvelle ligne

    const item = document.createElement("li");

    item.textContent =
        "Manche " + round + " : " +
        emojis[player] + " Vous - " +
        emojis[computer] + " Ordinateur | " +
        winner;

    historyList.prepend(item);
}

// Désactiver les boutons

function disableButtons() {

    choiceButtons.forEach(function(button) {
        button.disabled = true;
    });

}

// Réinitialiser le jeu

function resetGame() {

    playerScore = 0;
    computerScore = 0;
    round = 0;

    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";

    playerChoiceElement.textContent = "❔";
    computerChoiceElement.textContent = "❔";

    resultElement.textContent =
        "Faites votre choix pour commencer !";

    historyList.innerHTML =
        '<li class="empty">Aucune manche jouée.</li>';

    // Réactiver les boutons

    choiceButtons.forEach(function(button) {
        button.disabled = false;
    });

}

// Ajouter les événements aux boutons

choiceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);

    });

});

// Événement du bouton reset

resetButton.addEventListener("click", resetGame);
