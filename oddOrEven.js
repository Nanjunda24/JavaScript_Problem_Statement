//there are multipke way is there to find given number is even or odd

let a=9;

if(a%2==0){
    console.log("GIven number is even :"+a);
}
else {
    console.log("Given number is  odd:" +a);
}

//using function

function evenOrOdd(num){
    if(num%2==0){
        console.log("Given number is even")
    }
    else{
        console.log("Given number is odd")
    }
}

evenOrOdd(8);


//by using arrow function 
///when we using arrow function we need to print the calling function

checkNumber=(num)=>{
    if(num%2==0){
        return "Even";
    }
    else{
        return "odd";
    }
}
console.log("Given number is :" +checkNumber(8));