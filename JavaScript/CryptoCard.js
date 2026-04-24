console.log('what are you doing about');

// function maskify (cc){
// let tab = cc.split('');
// console.log(tab);
// let res = [];
// for (let i = 0; i < tab.length; i++) {
//     let verify = tab[i];
//     console.log(verify);
// // let lastIndex = tab.slice(7);
// // console.log(lastIndex);
// if (i < tab.length -4) {
//     verify= "#"
//     res.push(verify)
// }
// return res.toString()
// }
// }
function maskify(cc) {

let tab = cc.split('');
let res = [];

for (let i = 0; i < tab.length; i++) {

    if (i < tab.length - 4) {
        res.push("#");
    } else {
        res.push(tab[i]);
    }

}

return res.join('');

}
console.log(maskify("12345678910"));



