const Gameboard = (() => {
    let isActive = true;
    let currentTurn = "player1";
    let numOpenTiles = 9;
    let player1char = "X";
    let player2char = "O";

    let gameArray = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']]

    const hasPlayerWon = function (character) {
        // check every row for a win
        for (r = 0; r < gameArray.length; r++) {
            if (gameArray[r][0] == character
                && gameArray[r][1] == character
                && gameArray[r][2]) {
                
                    return true;
            }
        }

        // check every column
        for (c = 0; c < gameArray[0].length; c++) {
            if (gameArray[c][0] == character
                && gameArray[c][1] == character
                && gameArray[c][2]) {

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

    const addCharacter = (character, location) => {
        const x_coord = location[0];
        const y_coord = location[1];
        const spot = gameArray[x_coord][y_coord];

        if (spot === '') {
            gameArray[x_coord][y_coord] = character
            numOpenTiles--;

            // check for a win if numTiles >=3

            if (numOpenTiles <= 6) {
                let hasPlayer1Won = hasPlayerWon(player1char);
                let hasPlayer2Won = hasPlayerWon(player2char);

                if (hasPlayer1Won) {
                    return "Player 1 has won";
                } else if (hasPlayer2Won) {
                    return "Player 2 has won";
                }

                if (numOpenTiles == 0) {
                    // if nobody's won and there are 0 open tiles then it's a draw
                    return "Tie"
                }
            }

            console.log(gameArray);
        } else {
            console.log("Can't place here, spot already taken");
        }
    }

    const resetBoard = () => {
        gameArray = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']]

        numOpenTiles = 9;
    }

    const getState = function () {
        return isActive;
    }

    const getTurn = function () {
        return currentTurn;
    }

    return { addCharacter, resetBoard, getState, getTurn };
})();

function createPlayer(character) {
    const symbol = character;

    const playTurn = function (location) {
        Gameboard.addCharacter(character, location);
    }

    return { playTurn };
}

const player1 = createPlayer('X');
const player2 = createPlayer('O');

