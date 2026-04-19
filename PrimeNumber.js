checkPrime=(number)=>{
    //prime number -not divisible by any other number.
    //1 and negative number . (- negative)
    let isPrime=true;

    if(number==1||number<1)
        return `number is not prime number `;

    else {
        //go from 2 up to number /2
        for(let i=2;i<=number/2;i++){
            if(number%i==0)
                isPrime=false;
        }
        if(isPrime)
            return `number is prime`;
        else 
        return `number is not prime`;
    }
}
console.log(checkPrime(67));