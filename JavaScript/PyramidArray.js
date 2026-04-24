console.log("Never give up");
// console.log(1**12);
function pyramid (n){
    let tableau = [];
    for (let i = 1; i <= n ; i++) {
        let tab = [];
         for (let j = 0; j < i ; j++) {
        tab.push(1)
    }
 tableau.push(tab)

    }
    return tableau

}
console.log(pyramid(4));

// kata
// ----- Création du deck ordonné (lexicographique) -----

const ranks = ["A","2","3","4","5","6","7","8","9","T","J","Q","K"];
const suits = ["C","D","H","S"];

const orderedDeck = [];
for (let suit of suits) {
  for (let rank of ranks) {
    orderedDeck.push(rank + suit);
  }
}

// ----- Pré-calcul des factorielles jusqu'à 52 -----

const factorial = [1n];
for (let i = 1n; i <= 52n; i++) {
  factorial.push(factorial[Number(i - 1n)] * i);
}

// ----- Conversion message → nombre (base 27) -----

function messageToNumber(message) {
  let value = 0n;
  for (let char of message) {
    let digit = char === " " ? 0n : BigInt(char.charCodeAt(0) - 64);
    value = value * 27n + digit;
  }
  return value;
}

// ----- Conversion nombre → message -----

function numberToMessage(num) {
  if (num === 0n) return "";

  let chars = [];
  while (num > 0n) {
    let digit = num % 27n;
    num = num / 27n;

    if (digit === 0n) chars.push(" ");
    else chars.push(String.fromCharCode(Number(digit) + 64));
  }
  return chars.reverse().join("");
}

// ----- Nombre → permutation (encode) -----

function encode(message) {
  let num = messageToNumber(message);

  let available = [...orderedDeck];
  let result = [];

  for (let i = 51; i >= 0; i--) {
    let fact = factorial[i];
    let index = num / fact;
    num = num % fact;

    result.push(available.splice(Number(index), 1)[0]);
  }

  return result;
}

// ----- Permutation → nombre (decode) -----

function decode(deck) {
  let available = [...orderedDeck];
  let num = 0n;

  for (let i = 0; i < 52; i++) {
    let index = available.indexOf(deck[i]);
    num += BigInt(index) * factorial[51 - i];
    available.splice(index, 1);
  }

  return numberToMessage(num);
}