console.log("let's go people");
const number = function (busStops){
    let table0 = [];
    let table1 = [];
 
    let res;
    for (let i = 0; i < busStops.length; i++) {
        table0.push(busStops[i][0]);
     let primous = table0.reduce((a,b) => a+b, 0 )
     console.log(primous);
        console.log(table0);
        table1.push(busStops[i][1])
      let Famous =  table1.reduce((a,b) => a+b, 0 );
       console.log(Famous);
       res = primous - Famous;
    }
    return res
}
console.log(number([[10,0],[3,5],[5,8]]));