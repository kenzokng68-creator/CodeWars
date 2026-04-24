/*************************************************************
 *
██╗  ██╗███████╗███╗   ██╗███████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗██████╗          ██████╗  █████╗
██║ ██╔╝██╔════╝████╗  ██║╚══███╔╝██╔═══██╗████╗ ████║██║████╗  ██║██╔══██╗        ██╔═████╗██╔══██╗
█████╔╝ █████╗  ██╔██╗ ██║  ███╔╝ ██║   ██║██╔████╔██║██║██╔██╗ ██║██║  ██║        ██║██╔██║╚█████╔╝
██╔═██╗ ██╔══╝  ██║╚██╗██║ ███╔╝  ██║   ██║██║╚██╔╝██║██║██║╚██╗██║██║  ██║        ████╔╝██║██╔══██╗
██║  ██╗███████╗██║ ╚████║███████╗╚██████╔╝██║ ╚═╝ ██║██║██║ ╚████║██████╔╝███████╗╚██████╔╝╚█████╔
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝ ╚═════╝  ╚════╝
 */
console.log("nouveau level de kata");

function arrayDiff(a,b){
    // creer un first tableau pour stocke l'element qui se repete
    let stock =[]
    // deuxieme tableau pour stocker les element qui ne se repete pas
    let stocke = [];
    // parcours le tableau avec la methode for
  for (let i = 0; i < a.length; i++) {
    // permet de trouver les elements a tel ou tels index
let  verify = a[i]
console.log(verify);
// condition pour verifier si le deuxieme params qui est un tableau contient les element du premier params tableau
if (b.includes(verify)) {
    stock.push(verify)
    console.log(stock);
    // condition inverse a la premiere condition mis en place 
} else if (!b.includes(verify)) {
     stocke.push(verify);
       console.log(stocke);
}
}
// une fois que ça trouve ont return uniquement celui de la deuxieme condition car la premier condition servait juste a isoler l'element qui se repetais pour ne plus l'avoir dans les jambes
return stocke
}
console.log(arrayDiff([1,2], [1]),);