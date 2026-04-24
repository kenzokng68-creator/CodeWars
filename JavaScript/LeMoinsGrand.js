console.log("allez let's go my négo");
console.log("YANVITCHE CODEUR 😂😂😁");
function leastLarger(a, y) {


    let result;
    for (let i = 0; i < a.length; i++) {
        if (i === y) {
            console.log(a[i]);
            let rush = a.filter(j => j > a[i])
            console.log(rush);
            let dash = Math.max(...rush)
            console.log(dash);
            let stocker = a.indexOf(dash);
            console.log(stocker);
            result = stocker
        }
    }
    return result
}
console.log(leastLarger([4, 1, 3, 5, 6], 0));