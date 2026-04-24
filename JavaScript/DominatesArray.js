console.log("Hello the world");

function dominator (arr){
    let stock = [];
    for (let i = 0; i < arr.length; i++) {
        let verify = arr[i]
        console.log(verify%2);
    }
}
console.log(dominator([1, 2, 5 ,5, 5, 8, 5 ,5]));