const Gameboard = (() => {
    let isActive = false;
    let currentTurn = "player1";
    let numOpenTiles = 9;
    let player1char = "";
    let player2char = "";

    let gameArray = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']]


    const hasPlayerWon = function (character) {
        // check every row for a win
        for (r = 0; r < gameArray.length; r++) {
            if (gameArray[r][0] == character
                && gameArray[r][1] == character
                && gameArray[r][2] == character) {

                return true;
            }
        }

        // check every column
        for (c = 0; c < gameArray[0].length; c++) {
            if (gameArray[c][0] == character
                && gameArray[c][1] == character
                && gameArray[c][2] == character) {

                return true;
            }
        }

        // check top left bottom right diagonal
        if (gameArray[0][0] == character &&
            gameArray[1][1] == character &&
            gameArray[2][2] == character
        ) {
            return true;
        }

        // check top right bottom left diagonal

        if (gameArray[0][2] == character &&
            gameArray[1][1] == character &&
            gameArray[2][0] == character
        ) {
            return true;
        }

        // if we've reached this point they haven't won
        return false;
    }

    const addCharacter = (character, x_coord, y_coord) => {
        const spot = gameArray[y_coord][x_coord];

        if (spot === '') {
            gameArray[y_coord][x_coord] = character
            numOpenTiles--;
            console.log(gameArray);

            // check for a win if numTiles >=3

            if (numOpenTiles <= 6) {
                let hasPlayer1Won = hasPlayerWon(player1char);
                let hasPlayer2Won = hasPlayerWon(player2char);

                if (hasPlayer1Won) {
                    isActive = false;
                    return "Player 1 has won";
                } else if (hasPlayer2Won) {
                    isActive = false;
                    return "Player 2 has won";
                }

                if (numOpenTiles == 0) {
                    isActive = false;
                    // if nobody's won and there are 0 open tiles then it's a draw
                    return "Tie"
                }
            }
        } else {
            console.log("Can't place here, spot already taken");
        }
    }

    const resetBoard = function() {
        gameArray = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']]

        numOpenTiles = 9;
        p1Char = '';
        p2Char = '';
        isActive = false;
    }

    const getState = function () {
        return isActive;
    }

    const getTurn = function () {
        return currentTurn;
    }

    const startGame = function(p1Char, p2Char) {
        resetBoard();
        player1char = p1Char;
        player2char = p2Char
        isActive = true;
    }

    return { addCharacter, resetBoard, getState, getTurn, startGame };
})();

const displayController = function () {
    const boardDisplay = document.querySelector(".board");
    const boardTiles = document.querySelectorAll(".board p");
   
    boardTiles.forEach((tile) => {
        tile.addEventListener("click", () => {
            let isActive = Gameboard.getState();

            if (isActive) {
                tile.textContent = "X";
            }
            
        })
    })

    function openGameCreationModal() {
        newGameModal.showModal();
    }

    function closeGameCreationModal() {
        event.preventDefault();
        newGameModal.close();
    }

    function onStartGameButtonPressed() {
        event.preventDefault();

        const formData = new FormData(newGameForm);
        const data = Object.fromEntries(formData);

        const p1Char = data.p1Char;
        const p2Char = data.p2Char;

        Gameboard.startGame(p1Char, p2Char);

        newGameModal.close();
        newGameForm.reset();
    }

    function onResetButtonPressed() {
        Gameboard.resetBoard();
        boardTiles.forEach((tile) => {
            tile.textContent = '';
        })
    }

    return { openGameCreationModal, closeGameCreationModal, onStartGameButtonPressed, onResetButtonPressed };
}();

function createPlayer(character) {
    const symbol = character;

    const playTurn = function (x_coord, y_coord) {
        return Gameboard.addCharacter(character, x_coord, y_coord);
    }

    return { playTurn };
}

const player1 = createPlayer('X');
const player2 = createPlayer('O');

const playGameButton = document.querySelector(".play-game");
const newGameModal = document.querySelector("#new-game-modal");
const newGameForm = newGameModal.querySelector("form");
const closeModalButton = document.querySelector(".close-modal")
const startGameButton = document.querySelector(".start-game-button");
const resetGameButton = document.querySelector(".reset-game-button");

playGameButton.addEventListener("click", displayController.openGameCreationModal);
closeModalButton.addEventListener("click", displayController.closeGameCreationModal);
startGameButton.addEventListener("click", displayController.onStartGameButtonPressed);
resetGameButton.addEventListener("click", displayController.onResetButtonPressed);

