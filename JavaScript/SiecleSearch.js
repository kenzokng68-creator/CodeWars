console.log('Best life');

function century(year) {
    let cont = year.toString();
    console.log(cont);
    let res = cont.split("");
    console.log(res);
    let calc = res[0] + res[1]; // base : deux premiers chiffres
    let lastTwo = Number(res[2] + res[3]); // les deux derniers chiffres de l'année

    let num;
    if (lastTwo === 0) {
        // année finissant par 00
        num = Number(calc);
    } else {
        // année avec un reste
        num = Number(calc) + 1;
    }

    console.log(num);
    return num;
}

console.log(century(1755)); // 18
console.log(century(1700)); // 17
console.log(century(1780)); // 18

// function century (gimme){
//     let res ;
//     let year = gimme /100;
//     console.log(year);
//     if (String(year).includes(".")) {
//       res =  parseInt(year) + 1
//     } else {
//         res = year;
//     }
//     return res
// }
// console.log(century(1100));