console.log("hello  world");

function smallEnough(a, limit){
    let res = true
    for (let i = 0; i < a.length; i++) {
        let verify = a[i];
        if (verify >= limit) {
        res = false
        } else if (verify <= limit) {
            res = true;
        }
    }
    return res
}
console.log(smallEnough([1,7,6,4,8,7,8,9,4,0,2,0], 4) )

function checkExam (array1, array2){
    let count1 = 0;
    let count2 = 0;
    let count3 = 0;
    let ver1;
    let ver2;
    let ver3;
    let result;
    for (let i = 0; i < array1.length; i++) {
let verify = array1[i];
for (let j = 0; j < array2.length; j++) {
 let verify2 = array2[j]

 if (verify2 == verify) {
   ver1 = count1 += 4
 } else if (verify2 !==verify) {
   ver2 = count2  -= 1
 } else if (verify2 === "") {
    ver3 = count3
 }
 result = ver1 + ver2 + ver3
 console.log(result);
}
    }
    return result
}
console.log(checkExam(["a", "a", "b", "b"], ["a", "c", "b", "d"]));