console.log("Never give up réalise l'impossible");

/*************************************************************
 *
██╗  ██╗███████╗███╗   ██╗███████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗██████╗          ██████╗  █████╗
██║ ██╔╝██╔════╝████╗  ██║╚══███╔╝██╔═══██╗████╗ ████║██║████╗  ██║██╔══██╗        ██╔═████╗██╔══██╗
█████╔╝ █████╗  ██╔██╗ ██║  ███╔╝ ██║   ██║██╔████╔██║██║██╔██╗ ██║██║  ██║        ██║██╔██║╚█████╔╝
██╔═██╗ ██╔══╝  ██║╚██╗██║ ███╔╝  ██║   ██║██║╚██╔╝██║██║██║╚██╗██║██║  ██║        ████╔╝██║██╔══██╗
██║  ██╗███████╗██║ ╚████║███████╗╚██████╔╝██║ ╚═╝ ██║██║██║ ╚████║██████╔╝███████╗╚██████╔╝╚█████╔
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝ ╚═════╝  ╚════╝
 */

function add(num1, num2) {
    let res;
    let string = num1.toString();
    let tab1 = string.split('')
    console.log(tab1);

    let string2 = num2.toString();
    let tab2 = string2.split('')
    let MAX_LENGTH = Math.max(tab1.length, tab2.length);
    console.log(MAX_LENGTH);
    console.log(tab2);
    for (let i = 0; i < MAX_LENGTH.length; i++) {
        let digit1 = Number(arr1[arr1.length - 1 - i]) || 0;
        console.log(digit1);
    }
}
console.log(add(248, 208));

