let a=0;

if(a>0){
    console.log("Given number is poositive :"+a);
}
else if(a==0){
    console.log("The given number is zero :"+a);
}
else if(a<0){
    console.log("Given number is Negative :"+a);
}
else {
    console.log("Error");
}

//another method 

function NegOrPos(num){
    if(num>0){
        console.log("Given number is positive:"+num)
    }
    else if(num<0){
        console.log("Given number is Negative:"+num)
    }
    else if(num===0){
        console.log("Given number is :"+num);
    }
    else {
        console.log("Wrong input")
    }
}

NegOrPos(9);

//usong arrow function 

chechkNumber = (number)=>{
    if(number===0)
        return 0;
    if(number>0)
        return "Positive";
    if(number<0)
        return "Negative";
    else
    return "Wrong input ";
}
console.log(`Gven number is :${chechkNumber(-1)}`);


