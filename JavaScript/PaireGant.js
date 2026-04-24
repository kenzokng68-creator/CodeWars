/*************************************************************
 *
██╗  ██╗███████╗███╗   ██╗███████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗██████╗          ██████╗  █████╗
██║ ██╔╝██╔════╝████╗  ██║╚══███╔╝██╔═══██╗████╗ ████║██║████╗  ██║██╔══██╗        ██╔═████╗██╔══██╗
█████╔╝ █████╗  ██╔██╗ ██║  ███╔╝ ██║   ██║██╔████╔██║██║██╔██╗ ██║██║  ██║        ██║██╔██║╚█████╔╝
██╔═██╗ ██╔══╝  ██║╚██╗██║ ███╔╝  ██║   ██║██║╚██╔╝██║██║██║╚██╗██║██║  ██║        ████╔╝██║██╔══██╗
██║  ██╗███████╗██║ ╚████║███████╗╚██████╔╝██║ ╚═╝ ██║██║██║ ╚████║██████╔╝███████╗╚██████╔╝╚█████╔
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝ ╚═════╝  ╚════╝
 */

console.log("nanani nanana");
// function numberOfPairs(gloves){
//     let res;
//     let count =1;
//     for (let i = 0; i < gloves.length; i++) {
//         let verify = gloves[i]
//         console.log(verify);
//        if (verify.repeat(2)) {
//         res =  count +=1
//        }
//        return res
//     }
// }
// console.log(numberOfPairs(['red', 'red','red','red', 'blue', 'blue', 'green', 'green']));
/************************************
 * MADE BY GRIOT
 */
function numberOfPairs(gloves) {
  gloves.sort();
  
  let pairs = 0;

  for (let i = 0; i < gloves.length - 1; i++) {
    let verify = gloves[i]
    let verifyNext = gloves[i + 1]
    if (verify === verifyNext) {
      pairs++;
      i++; // on saute le gant déjà utilisé
    }
  }

  return pairs;
}

console.log(numberOfPairs(['red', 'red','red','red', 'blue', 'blue', 'green', 'green']));
