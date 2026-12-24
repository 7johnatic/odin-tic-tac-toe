// html elements
const playGameButton = document.querySelector(".play-game-button");
const newGameModal = document.querySelector("#new-game-modal");
const newGameForm = newGameModal.querySelector("form");
const closeModalButton = document.querySelector(".close-modal")
const startGameButton = document.querySelector(".start-game-button");
const resetGameButton = document.querySelector(".reset-game-button");
const boardDisplay = document.querySelector(".board");
const boardTiles = document.querySelectorAll(".board p");
const status = document.querySelector(".status");

// objects for controlling the game and display
const Gameboard = (function() {
    let numOpenTiles = 9;
    let gameArray = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']]

    function hasPlayerWon(character) {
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
            if (gameArray[0][c] == character
                && gameArray[1][c] == character
                && gameArray[2][c] == character) {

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

    function addCharacter (character, x_coord, y_coord) {
        const spot = gameArray[y_coord][x_coord];

        if (spot === '') {
            gameArray[y_coord][x_coord] = character
            numOpenTiles--;
            return true;
        } else {
            return false;
        }
    }

    function resetBoard() {
        gameArray = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']]

        numOpenTiles = 9;
    }

    function getGameArray() {
        return gameArray;
    }

    function getNumOpenTiles() {
        return numOpenTiles;
    }

    return { hasPlayerWon, addCharacter, resetBoard, getGameArray, getNumOpenTiles };
})();

const displayController = (function() {
    function renderGameBoard() {
        const gameArray = Gameboard.getGameArray();
        const height = gameArray.length;
        const width = gameArray[0].length;

        for (r = 0; r < height; r++) {
            for (c = 0; c < width; c++) {
                tilesIndex = r * width + c;
                boardTiles[tilesIndex].textContent = gameArray[r][c];
            }
        }
    }

    function toggleHoverEffects(state) {
        if (state == "off") {
            boardTiles.forEach((tile) => {
                tile.classList.remove("hover-effect");
            })
        } else {
            boardTiles.forEach((tile) => {
                tile.classList.add("hover-effect");
            })
        }
    }

    return { renderGameBoard, toggleHoverEffects };
})();

const game = (function () {
    let isActive = false;
    let player1;
    let player2;
    let currentPlayer;

    const gameArray = Gameboard.getGameArray();
    const height = gameArray.length;
    const width = gameArray[0].length;

    function onTilePressed(tileIndex) {
        if (isActive == true) {
            const y_coord = Math.trunc(tileIndex / 3);
            const x_coord = tileIndex % 3;

            const result = currentPlayer.playTurn(x_coord, y_coord);

            if (result == true) {
                displayController.renderGameBoard();

                // check for a win for either player

                const numOpenTiles = Gameboard.getNumOpenTiles();

                if (numOpenTiles <= 6) {
                    let hasPlayer1Won = Gameboard.hasPlayerWon(player1.getCharacter());
                    let hasPlayer2Won = Gameboard.hasPlayerWon(player2.getCharacter());

                    if (hasPlayer1Won) {
                        isActive = false;
                        return 1;

                    } else if (hasPlayer2Won) {
                        isActive = false;
                        return 2;

                    } else if (numOpenTiles == 0) {
                        isActive = false;
                        return 0;

                    }
                }

                currentPlayer = currentPlayer == player1 ? player2 : player1;
                status.textContent = `Currently Playing: ${currentPlayer.getCharacter()}`;
            } else {
                // add red flash to indicate that you can't go there cause somethings already there
            }
            
        } else {
            // add red flash or something to indicate the game isn't active
        }
    }

    function startGame(p1, p2) {
        Gameboard.resetBoard();
        displayController.renderGameBoard();
        displayController.toggleHoverEffects("on");

        player1 = p1;
        player2 = p2;
        isActive = true;
        currentPlayer = player1;
        status.textContent = `Currently Playing: ${currentPlayer.getCharacter()}`;
    }

    function resetGame() {
        Gameboard.resetBoard();
        displayController.renderGameBoard();
        displayController.toggleHoverEffects("off");

        isActive = false;
        status.textContent = "Currently Playing: ...";
    }

    return { onTilePressed, startGame, resetGame };
})();


function createPlayer(character) {
    const symbol = character;

    function playTurn(x_coord, y_coord) {
        return Gameboard.addCharacter(character, x_coord, y_coord);
    }

    function getCharacter() {
        return character;
    }

    return { playTurn, getCharacter };
}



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

    const player1 = createPlayer(p1Char);
    const player2 = createPlayer(p2Char);

    game.startGame(player1, player2);

    newGameModal.close();
    newGameForm.reset();
}

function onResetButtonPressed() {
    game.resetGame();
}

playGameButton.addEventListener("click", openGameCreationModal);
closeModalButton.addEventListener("click", closeGameCreationModal);
resetGameButton.addEventListener("click", onResetButtonPressed);

boardTiles.forEach((tile, index) => {
    tile.addEventListener("click", () => {
        
        const result = game.onTilePressed(index);

        if (result) {
            displayController.toggleHoverEffects("off");
        }

        if (result == 1) {
            status.textContent = "Player1 has won! Press play game to play again";
        } else if (result == 2) {
            status.textContent = "Player2 has won! Press play game to play again";
        } else if (result == 0) {
            status.textContent = "There's a tie! Press play game to play again"
        }
    })
})

startGameButton.addEventListener("click", () => {
    onStartGameButtonPressed();
});


