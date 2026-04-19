function factorial(number){
    if(number==1)
        return 1;

    return number*factorial(number-1);   //factorial is a example for recursion ,because function calling itself
}

let result=factorial(3);

console.log(`Factorial of number 3 is = ${result}`);