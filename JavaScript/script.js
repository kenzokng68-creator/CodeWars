// // Changez-le
// function changer(str) {
//     let table = str.split();
//     let dictionnaire = [];
//     let alphabet = 'abcdefghijklmnopqrstuwxyz'
//     for (const alpha in alphabet) {
//         let verified = alpha
//         let voyelle = "aeoiu"
//         if (verified === voyelle) {
//             return table.push(verified.toUpperCase)
//         }
//         let consonnes = "bcdfghjklmpqrstvwxyz"
//         for (const cons in consonnes) {
//             if (verified === cons) {
//                 return table.push(verified.toLowerCase)
//             }


//         }
//         return str.replace(/[a-z]/gi, (letter) => {
//             return dictionnaire[letter.toLowerCase()]
//         })
//     }
//     return table.toString()
// }
// console.log(changer("Alice"));
// let string = 'string'
// let correct = string.split()
// correct.splice(' ')
// console.log(correct);

// let min = "2459";
// // console.log(min[i]);
// let A = [ahgby]
// console.log(A.charCodeAt(0));
/******
 * Retour en arrierre dans une chaine de caractere

//  */
// // yanvitche codeur c'est comment famille ohhh yesous 🤣🤣😂
// function cleanString(s) {
//     // n crée une liste vide result qui va contenir les lettres valides au fur et à mesure.
//     let result = []; // notre "pile"
//     // si la pile n'est pas vide, on supprime le dernier caractère
//     if (s.length == 0) {
//         return ""
//     }
//     for (let c of s) {
//         if (c === '#') {

//             result.pop();

//         } else {
//             // sinon, on ajoute le caractère
//             result.push(c);
//         }
//     }

//     // transformer la pile en chaîne
//     return result.join('');
// }

// // Exemple :
// console.log(cleanString("abc#d##c")); // affiche "ac"

// kata niveau kyu 5 => incrementeur de chaîne
// function incrementString(strng) {
//     let result = [];
//     for (const c of strng) {
//         if (c === Number) {
//             result.includes(Number + 1)
//         } else if (result.includes("0")) {
//             return result.findIndex(-1) + 1
//         }
//     }
//     return result.join('')
// }
// console.log(incrementString('foobar000'));
// const incremmentString = (strng) => {
// let table = strng.split()
// for (const c of table) {
//     if (table) {
//       const transf = table.lastIndexOf(table);
//       transf.Number(c)
//       transf +1
//       table.push(transf)
//     }
//    let last = table.lastIndexOf(table)
//    if(last){
//     last.Number()+1
//    }
// }}


// const tab = "abe";
// const  vef = tab.split('');
// console.log(vef.lastIndexOf(vef));

/*****
 * Vérification de chance => kyu 5 kata
 */
// j'suis pas ton papa hein tu vas voir cca en remba hein yanvitche codeur 😂😁😁
// function luckCheck (ticket) {
//   // condition pour verifier les erreurs
//   if (!ticket || !/^\d+$/.test(ticket)) {
// //         throw new Error("Invalid input");
// //     }
//   //recuperons la longueur du tableau
//   let long = ticket.length; 
//   // trouvons le milieu du nombre
//   let mil = Math.floor(long/2)

//   let left = ticket.slice(0, mil)
//   // niveau du right ont verifie si elle est paire ou impaire 
//    let right = long % 2 === 0 
//         ? ticket.slice(mil)
//         : ticket.slice(mil + 1);
//         // calcule a gauche (left)  et a droite (right)
//   let sumLeft = left.split("").reduce((a, b) => a +Number(b), 0);
//   let sumRight = right.split("").reduce((a, b) => a +Number(b), 0);

// // si les truc sont ego ont renvoie true sinon ont renvoie  la consition
//   if (sumLeft === sumRight) {
// //     return true
// //   } else {
// //     return "retourne d'ou tu vient, ont va te mettre en remba"
// //   }

// // }
// // console.log(luckCheck("683179 "));
// // TROUVER LA CHAINE UNIQUE
// // function findUniq (arr){
// //   //  if (!arr || !/^\d+$/.test(arr)) {
// //   //       throw new Error("error");
// //   // }
// //   for (const e of arr) {
// //     let verified = e;
// //     // let result = [];
// //     let verif = []
// //     if (verified == verified) {
// //        verif.push(verified)
// //     } else if (e !== arr) {
// //        verif.push(e)
// //     }
// //     return verif.join()
// //   }
 
// // }
// // console.log(findUniq([ 'Aa', 'aaa', 'aaaaa', 'BbBb', 'Aaaa', 'AaAaAa', 'a' ]));
// // // // TROUVER LA CHAINE UNIQUE
// // // function findUniq (arr){
// // // for (const e of arr) {
// // //   let verified = e
// // //   let ref = verified.toLowerCase()
// // //   let cont  = verified.sort();
// // //   console.log(cont);
// // // }
// // // // }
// // // // console.log(findUniq([ 'Aa', 'aaa', 'aaaaa', 'BbBb', 'Aaaa', 'AaAaAa', 'a' ]));

// // function findUniq(arr) {
// //   // Étape 1 et 2 : créer une "clé" pour chaque chaîne
// //   let keys = arr.map(str => {
// //     // enlever les espaces et mettre en minuscules
// //     let cleaned = str.replace(/\s/g, '').toLowerCase();
// //     // garder les lettres uniques, les trier et les transformer en string
// //     return [...new Set(cleaned)].sort().join('');
// //   });

// //   // Étape 3 : compter combien de fois chaque clé apparaît
// //   let counts = {};
// //   keys.forEach(k => counts[k] = (counts[k] || 0) + 1);

// //   // Étape 4 : trouver la clé unique
// //   let uniqueKey = Object.keys(counts).find(k => counts[k] === 1);

// //   // Étape 5 : retourner la chaîne correspondante dans le tableau original
// //   return arr[keys.indexOf(uniqueKey)];
// // }

// // // Exemple :
// // console.log(findUniq([ 'Aa', 'aaa', 'aaaaa', 'BbBb', 'Aaaa', 'AaAaAa', 'a' ]));
// // Résultat : 'BbBb'

// // console.log(findUniq([ 'abc', 'acb', 'bac', 'foo', 'bca', 'cab', 'cba' ]));
// // // Résultat : 'foo'

// // Statistiques bitcoin

// // function findShort(s) {
// //   return Math.min(...s.split(" ").map(word => word.length));
// // }
// // function findShort (s){
// //   s = ['ghj' , 'ghkl'];
// //   f
// // }
// // function findShort (s){
// // let tab = s.split('')
// // console.log(tab);
// // let min= tab[0].length
// // for (let i = 0; i < tab.length; i++) {
// //  let verif = tab[i].length
// //  min = Math.min(min, verif);
// // }
// // return min
// // }
// // console.log(findShort('dlkfl  dkfld ffdlfdl '));

// // kata La chaîne se termine par ?
// // function solution(str, ending) {
// //   return str.endsWith(ending);
// // }
// // let str = "javascript";
// // str.slice(-6); // "script"


// // function solution (str, ending){
// // return str.split("").slice(-ending) 
// // }

// // console.log(solution("abcde" ,'cde'));

// // 2eme kata 
// // function findUniq(arr) {
// //   const count = {};

// //   for (let num of arr) {
// //     count[num] = (count[num] || 0) + 1;
// //     if (count[num] === 1 && Object.keys(count).length > 1) {
// //       const other = Object.keys(count).find(k => k != num);
// //       if (count[other] > 1) return Number(num);
// //     }
// //   }

// //   return Number(Object.keys(count).find(k => count[k] === 1));
// // }

// // // don't give five 
// // function dontGiveMeFive (start, end){
  
// // let count = 0
// //     for (let i = start; i <= end; i++) {
// //     if (!i.toString().include('5')) {
// //       count++;
     
// //     }
// //     }
// //     return count
// // }
// // console.log(dontGiveMeFive([17, 17, 3, 17, 17, 17, 17]));

// // function findUniq (arr){
// //     let result = [];
// //     for (let i = 0; i < arr.length; i++) {
// //         let verified = arr[i];
// //         if (verified !== arr.lastIndexOf(verified)){
// //             result.push(verified)
// //         }
        
// //     }
// //     return result
// // }
// // console.log(findUniq([1, 1, 2, ]));

// // inverser ou faire pivoter
// console.log('la paix dans le monde ?');
// function revrot (str, sz){
//     let result = [];
//    for (let i = 0; i < str.length; i += sz){
//      let left = str.slice(0, sz);
//     let right = str.slice(sz);
//     if (left.length < sz || right.length < sz || sz<= 0 || str === "") {
//         console.log("je l'ignore");
//     }
//     let sommerLeft = Number(left)
//         sommerLeft++
//         let sommerRight = Number(right)
//             sommerRight++

//     if (sommerLeft%2 == 0) {
//         result.reverse().toString()
//         result.push(sommerLeft)
//         console.log(result);
        
//     } else {
//         console.log('naninanina ninaao');
//     }
    
//     if (sommerRight%2 == 0) {
//         result.reverse().toString()
//         result.push(sommerRight)
//          console.log(result);
        
//     } else {
//         console.log("nanana ninananaoh");
//     }
    
//    }
// return result.toString()
// }
// console.log(revrot("66443875", 8));



// function revrot(str, sz) {

//     if (sz <= 0 || str === "" || sz > str.length) {
//         return "";
//     }

//     let result = "";

//     for (let i = 0; i < str.length; i += sz) {

//         let chunk = str.slice(i, i + sz);

//         if (chunk.length < sz) break;

//         let sum = 0;
//         for (let digit of chunk) {
//             sum += Math.pow(Number(digit), 3);
//         }

//         if (sum % 2 === 0) {
//             result += chunk.split("").reverse().join("");
//         } else {
//             result += chunk.slice(1) + chunk[0];
//         }
//     }

//     return result;
// }

// console.log(revrot("66443875", 4));


function searchProfit (prof){
    let stocker = [];
    let res;
    for (let i = 0; i < prof.length; i++) {
       let max = Math.max(...prof)
       let verified = prof[i]
        if (verified > max) {
            max = verified
        }
        if (verified < max) {
           res= stocker.reduce((a, b) => a + (max -b),0 )
            stocker.push(verified);
            // console.log();
        }
    }
    return res +1
}
console.log(searchProfit([ 1, 2, 3, 4, 5, 6 ]));
console.log(searchProfit( [ 1, 6, 5, 10, 8, 7 ]  ));

// let t = [1, 4, 7, 9, 0, 2]
// let max = Math.max(...t)
// console.log(max);

function searchProfit(prices) {
    let profit = 0;       // Ici on accumule le profit total
    let maxFuture = 0;    // Maximum futur qu’on peut vendre

    // On parcourt le tableau à l'envers
    for (let i = prices.length - 1; i >= 0; i--) {
        if (prices[i] > maxFuture) {
            maxFuture = prices[i];  // Met à jour le maximum futur
        }
        // Ajoute la différence au profit si acheter ici vaut le coup
        profit += maxFuture - prices[i];
    }

    return profit;
}
// methode pour permettre d'avoir 1 n nombre de fois ,
/*************************
 * si tu a n= n nombre et tu dois  avoir gnre [[1] [1,1]] n fois 
 * let suite = [];
let courant = 0;

for (let i = 0; i < 12; i++) {
    courant = courant * 10 + 1; // On décale à gauche et on ajoute 1
    suite.push(courant);
}

console.log(suite);
ou alors
const resultat = Array.from({ length: 12 }, (_, i) => (Math.pow(10, i + 1) - 1) / 9);

final soluce 
function genererSuiteUn(n) {
    let suite = [];

    for (let i = 1; i <= n; i++) {
        let sousTableau = [];
        
        // Cette boucle remplit chaque étage avec le chiffre 1
        for (let j = 0; j < i; j++) {
            sousTableau.push(1);
        }
        
        suite.push(sousTableau);
    }

    return suite;
}

// Appel de la fonction
const resultat = genererSuiteUn(12);

console.log(resultat);

 */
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