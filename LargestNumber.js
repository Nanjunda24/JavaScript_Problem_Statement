//largest number 

let a,b,c;
a=9;
b=87;
c=78;

if(a>=b&&a>=c){
console.log("a is greater ");
}
else if(b>=a&&b>=c){
    console.log("b is greater ");
}
else if(c>=b&&c>=c){
    console.log("C is greater ");
}
else{
    console.log("Wrong input");
}

//using function method 

function largest(num1,num2,num3){
    if(num1>=num2&&num1>=num3){
    console.log("num1 is greater ");
}
else if(num2>=num1&&num2>=num3){
    console.log("num2 is greater");
}
else{
    console.log("num3 is greater")
}
}

largest(12,3,24);

//using arrow function 

larger=(num1,num2,num3)=>{
    if(num1>=num2&&num1>=num3)
        return "num1 is greater"
    if(num2>=num1&&num2>=num3)
        return "Num2 is greater";
    else 
    return "num3 is gretaer";

}
console.log(larger(2,3,4));