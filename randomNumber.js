function getRandomNumber(){
    return Math.ceil(Math.random()*10);
}

//cllin multiple times 
for(let index=0; index<=10;index++){
    console.log(`Random number from 0-10 =${getRandomNumber()} ${index}`);
}

console.log("Random numner from 0-10="+getRandomNumber());