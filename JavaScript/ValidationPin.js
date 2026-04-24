console.log('Hello world');
console.log('YANVITCHE CODEUR GBONNIN 😂😂');
function ValidePIN (pin){
    let verif = false;
    for (let i = 0; i < pin.length; i++) {
      if (pin.length < 4 || pin.length >6 || pin.length == 5 || pin.includes('.') || !pin ||!/^\d+$/.test(pin)) {
        verif = false;
      }
      else if (pin.length == 4 || pin.length == 6) {
         verif = true
      }
    }
    return verif
}
