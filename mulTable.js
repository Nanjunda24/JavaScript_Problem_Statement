//multiplaction table 
function table(){
for(let i=1;i<=10;i++){

    console.log(`3 * ${i} = ${3*i}`)
}
}


table();

console.log("-----------------------------------------------------------")

//another way uisng arrow function 

mulTable=(number)=>{
    for(let i=1;i<=10;i++){
        console.log(`${number} * ${i} =${number*i}`);
    }
}
console.log(mulTable(5));