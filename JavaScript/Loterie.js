/*************************************************************
 *
██╗  ██╗███████╗███╗   ██╗███████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗██████╗          ██████╗  █████╗
██║ ██╔╝██╔════╝████╗  ██║╚══███╔╝██╔═══██╗████╗ ████║██║████╗  ██║██╔══██╗        ██╔═████╗██╔══██╗
█████╔╝ █████╗  ██╔██╗ ██║  ███╔╝ ██║   ██║██╔████╔██║██║██╔██╗ ██║██║  ██║        ██║██╔██║╚█████╔╝
██╔═██╗ ██╔══╝  ██║╚██╗██║ ███╔╝  ██║   ██║██║╚██╔╝██║██║██║╚██╗██║██║  ██║        ████╔╝██║██╔══██╗
██║  ██╗███████╗██║ ╚████║███████╗╚██████╔╝██║ ╚═╝ ██║██║██║ ╚████║██████╔╝███████╗╚██████╔╝╚█████╔
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═════╝ ╚══════╝ ╚═════╝  ╚════╝
 */

function bingo(ticket, win) {
  // Compteur de mini-gains
  let miniWins = 0;

  // Parcours de chaque sous-tableau du ticket
  for (let i = 0; i < ticket.length; i++) {

    // Récupération de la chaîne et du nombre associé
    let str = ticket[i][0];
    let num = ticket[i][1];

    // Parcours de chaque caractère de la chaîne
    for (let char of str) {

      // Conversion du caractère en code ASCII et comparaison avec le nombre
      if (char.charCodeAt(0) === num) {

        // Si correspondance → on ajoute un mini-gain
        miniWins++;

        // On sort de la boucle interne (un seul mini-gain max par sous-tableau)
        break;
      }
    }
  }

  // Vérification finale :
  // si le nombre de mini-gains est suffisant → Gagnant, sinon Perdant
  return miniWins >= win ? "Winner !" : "Loser !";
}