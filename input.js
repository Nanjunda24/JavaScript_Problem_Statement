//import readline module to use input 

const readline=require('readline');

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

rl.question("What is your name -",function(firstname){
    rl.question("What is your last name -" ,function(lastname){
    console.log("Your last name is :" ,`${lastname}`)

    console.log(`your First name is ${firstname} and type=${ typeof firstname}`)
    rl.close();
    })
});
