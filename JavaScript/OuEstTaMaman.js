/*************************************************************
 *
██╗  ██╗███████╗███╗   ██╗███████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗██████╗          ██████╗  █████╗
██║ ██╔╝██╔════╝████╗  ██║╚══███╔╝██╔═══██╗████╗ ████║██║████╗  ██║██╔══██╗        ██╔═████╗██╔══██╗
█████╔╝ █████╗  ██╔██╗ ██║  ███╔╝ ██║   ██║██╔████╔██║██║██╔██╗ ██║██║  ██║        ██║██╔██║╚█████╔╝
██╔═██╗ ██╔══╝  ██║╚██╗██║ ███╔╝  ██║   ██║██║╚██╔╝██║██║██║╚██╗██║██║  ██║        ████╔╝██║██╔══██╗
██║  ██╗███████╗██║ ╚████║███████╗╚██████╔╝██║ ╚═╝ ██║██║██║ ╚████║██████╔╝███████╗╚██████╔╝╚█████╔
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝ ╚═════╝  ╚════╝
 */

function findChildren(dancingBrigade) {
    if (!dancingBrigade || !/^[a-zA-Z]+$/.test(dancingBrigade)) {
        throw new Error("invalid champs");
    }

    let miniscules = "abcdefghijklmnopqrstuvwxyz";
    let majuscules = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let stocker = [];

    for (let i = 0; i < dancingBrigade.length; i++) {
        let verify = dancingBrigade[i];

        // vérifier si c'est une minuscule
        if (miniscules.includes(verify)) {
            verify = verify.toLowerCase();

            // vérifier si c'est une majuscule
        } else if (majuscules.includes(verify)) {
            verify = verify.toUpperCase();
        }

        stocker.push(verify);
    }

   stocker.sort((a, b) => {
    let diff = a.toLowerCase().localeCompare(b.toLowerCase());

    if (diff !== 0) {
        return diff; // ordre alphabétique normal
    }

    // même lettre → majuscule avant minuscule
    if (a === a.toUpperCase() && b === b.toLowerCase()) {
        return -1;
    }
    if (a === a.toLowerCase() && b === b.toUpperCase()) {
        return 1;
    }

    return 0;
});

    return stocker.join("");
}

console.log(findChildren("beeeEBb"));