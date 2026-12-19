function rollDices() {
    let numberOfRolls = Number(prompt('Quanti tiri vuoi effettuare?'));

    let playerOneTotal = 0;
    let playerTwoTotal = 0;

    for (let i = 1; i <= numberOfRolls; i++) {
        let playerOneRoll = Math.floor(Math.random() * (6 + 1 - 1) + 1);

        playerOneTotal += playerOneRoll;

        let playerTwoRoll = Math.floor(Math.random() * (6 + 1 - 1) + 1);

        playerTwoTotal += playerTwoRoll;
    };

    if (playerOneTotal > playerTwoTotal) {
        console.log("Player 1 wins!");
    } else if (playerOneTotal < playerTwoTotal) {
        console.log("Player 2 wins!");
    } else {
        console.log("It's a tie!");
    };
};

rollDices();