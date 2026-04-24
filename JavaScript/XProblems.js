/*************************************************************
 *
██╗  ██╗███████╗███╗   ██╗███████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗██████╗          ██████╗  █████╗
██║ ██╔╝██╔════╝████╗  ██║╚══███╔╝██╔═══██╗████╗ ████║██║████╗  ██║██╔══██╗        ██╔═████╗██╔══██╗
█████╔╝ █████╗  ██╔██╗ ██║  ███╔╝ ██║   ██║██╔████╔██║██║██╔██╗ ██║██║  ██║        ██║██╔██║╚█████╔╝
██╔═██╗ ██╔══╝  ██║╚██╗██║ ███╔╝  ██║   ██║██║╚██╔╝██║██║██║╚██╗██║██║  ██║        ████╔╝██║██╔══██╗
██║  ██╗███████╗██║ ╚████║███████╗╚██████╔╝██║ ╚═╝ ██║██║██║ ╚████║██████╔╝███████╗╚██████╔╝╚█████╔
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝ ╚═════╝  ╚════╝
 */

console.log("if you a good i'm good");

// function tripledouble(num1, num2) {
//     let res = 1
//     for (let i = 0; i < num1.length; i++) {
//           // condition pour verifier les erreurs
//           if (!num1 || !/^\d+$/.test(num1)) {
//                 throw new Error("Invalid input");
//             }
//           if (!num2 || !/^\d+$/.test(num2)) {
//                 throw new Error("Invalid input");
//             }
//         let verify = num1[i]
//         console.log(verify);

//         if (num2.includes(verify)*3) { // enlever les espaces et mettre en minuscules
// // //     let cleaned = str.replace(/\s/g, '').toLowerCase();
// // //     // garder les lettres uniques, les trier et les transformer en string
//      [...new Set(verify)].sort().join('');
// // //   });
//             res
//         } else {
//             res = 0
//         }

//     }
//     return res
// }
// console.log(tripledouble("451999277", '41177722899'));




function tripledouble(num1, num2) {
    //convertion en chaine de caractère car la méthode includes ne fonctionne que sur les chaines de caractère
  let newNum1 = num1.toString()
  let newNum2 = num2.toString()
 
  //boucle sur les chiffres de 0 à 9, car seul ces chiffres peuvent être répétés 3 fois ou 2 fois et non plus
  for (let i = 0; i <= 9; i++) {
    //repete les index 3 fois et 2 fois
    let repeatTriple = i.toString().repeat(3)
    let repeatDouble = i.toString().repeat(2)
   
//si la chaine de caractère contient un triplet et un double, alors on retourne 1
    if (newNum1.includes(repeatTriple) && newNum2.includes(repeatDouble)) {
        return 1
    }
  }
  //si on ne trouve pas de triplet et de double, alors on retourne 0
  return 0
}
 