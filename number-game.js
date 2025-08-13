/*
 * Number Guessing Game Implementation
 * Supports both player guessing and computer guessing modes
 */

document.addEventListener('DOMContentLoaded', function() {
    // Game elements
    const gameSelection = document.getElementById('game-selection');
    const game1 = document.getElementById('game1');
    const game2 = document.getElementById('game2');
    
    // Game 1 elements
    const playerInput = document.getElementById('player-input');
    const tryButton = document.getElementById('try-button');
    const message1 = document.getElementById('message1');
    const restartButton1 = document.getElementById('restart-button1');
    
    // Game 2 elements
    const message2 = document.getElementById('message2');
    const lowerButton = document.getElementById('lower-button');
    const greaterButton = document.getElementById('greater-button');
    const foundButton = document.getElementById('found-button');
    const restartButton2 = document.getElementById('restart-button2');

    // Game variables
    let computerNumber;
    let minimum = 1, maximum = 100;

    // Game mode selection handlers
    document.getElementById('start-game1').addEventListener('click', startPlayerGuessGame);
    document.getElementById('start-game2').addEventListener('click', startComputerGuessGame);

    // Player Guessing Mode (Game 1)
    function startPlayerGuessGame() {
        computerNumber = Math.floor(Math.random() * 100) + 1;
        show(game1);
        hide(gameSelection);
        hide(game2);
        hide(restartButton1);
        message1.textContent = '';
        playerInput.value = '';
        playerInput.focus();
    }

    tryButton.addEventListener('click', handlePlayerGuess);
    playerInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handlePlayerGuess();
        }
    });

    function handlePlayerGuess() {
        const guess = parseInt(playerInput.value);
        
        if (isNaN(guess) || guess < 1 || guess > 100) {
            message1.textContent = 'Please enter a valid number between 1 and 100';
            return;
        }

        if (guess === computerNumber) {
            message1.textContent = 'Congratulations! You found the number!';
            show(restartButton1);
        } else if (guess < computerNumber) {
            message1.textContent = 'The number is bigger';
        } else {
            message1.textContent = 'The number is smaller';
        }
        
        playerInput.value = '';
        playerInput.focus();
    }

    restartButton1.addEventListener('click', function() {
        hide(game1);
        show(gameSelection);
    });

    // Computer Guessing Mode (Game 2)
    function startComputerGuessGame() {
        minimum = 1;
        maximum = 100;
        show(game2);
        hide(gameSelection);
        hide(game1);
        hide(restartButton2);
        show(lowerButton);
        show(greaterButton);
        show(foundButton);
        makeGuess();
    }

    function makeGuess() {
        const guess = Math.floor((minimum + maximum) / 2);
        message2.textContent = `Is your number ${guess}?`;
    }

    lowerButton.addEventListener('click', function() {
        maximum = Math.floor((minimum + maximum) / 2) - 1;
        makeGuess();
    });

    greaterButton.addEventListener('click', function() {
        minimum = Math.floor((minimum + maximum) / 2) + 1;
        makeGuess();
    });

    foundButton.addEventListener('click', function() {
        message2.textContent = 'Great! I found your number!';
        show(restartButton2);
        hide(lowerButton);
        hide(greaterButton);
        hide(foundButton);
    });

    restartButton2.addEventListener('click', function() {
        hide(game2);
        show(gameSelection);
    });

    // Utility functions
    function show(element) {
        element.style.display = 'block';
    }

    function hide(element) {
        element.style.display = 'none';
    }
});
