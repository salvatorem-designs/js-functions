// Selfwork 1

// function rollDices() {
//     let numberOfRolls = Number(prompt('Quanti tiri vuoi effettuare?'));

//     let playerOneTotal = 0;
//     let playerTwoTotal = 0;

//     for (let i = 1; i <= numberOfRolls; i++) {
//         let playerOneRoll = Math.floor(Math.random() * (6 + 1 - 1) + 1);

//         playerOneTotal += playerOneRoll;

//         let playerTwoRoll = Math.floor(Math.random() * (6 + 1 - 1) + 1);

//         playerTwoTotal += playerTwoRoll;
//     };

//     if (playerOneTotal > playerTwoTotal) {
//         console.log("Player 1 wins!");
//     } else if (playerOneTotal < playerTwoTotal) {
//         console.log("Player 2 wins!");
//     } else {
//         console.log("It's a tie!");
//     };
// };

// rollDices();


// Selfwork 2

// function printNumbers(n) {

//     for (let i = 1; i <= n; i++) {
//         if (i % 15 === 0) {
//             console.log("FizzBuzz");
//         } else if (i % 3 === 0) {
//             console.log("Fizz");
//         } else if (i % 5 === 0) {
//             console.log("Buzz");
//         } else {
//             console.log(i);
//         };
//     };
// };

// printNumbers(20);


// Selfwork 3

function countNumberLenght(number) {
    if (number < 10) {
        return '1 cifra';
    } else if (number < 99) {
        return '2 cifre';
    } else if (number <= 999) {
        return '3 cifre';
    } else {
        return 'Numero troppo grande';
    }
};

let countResults = countNumberLenght(55);

console.log(countResults);


// Selfwork 3 (alternative)

// function countNumberLenght(number) {
//     if (number <= 999) {
//         return `Il numero ha ${String(number).length} cifre`;
//     } else {
//         return 'Numero troppo grande';
//     };
// };

// let countResults = countNumberLenght(1000);

// console.log(countResults);


// Selfwork 4

function isPalindrome(word) {
    const wordWithoutSpaces = word.replace(/ /g, '');

    const reversedWord = wordWithoutSpaces.split('').reverse().join('');

    if (wordWithoutSpaces == reversedWord) {
        console.log(true);
    } else {
        console.log(false);
    };
};

isPalindrome('i topi non avevano nipoti');

// Selfwork 4 (alternative)

// function isPalindrome(word) {
//     const wordWithoutSpaces = word.split(' ').join('');

//     const reversedWord = wordWithoutSpaces.split(' ').reverse();

//     if (wordWithoutSpaces == reversedWord) {
//         console.log(true);
//     } else {
//         console.log(false);
//     }
// };

// isPalindrome('i topi non avevano nipoti');