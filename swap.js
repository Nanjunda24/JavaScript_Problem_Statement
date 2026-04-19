let a,b;
a=10;
b=23;

//swap two numbers 

console.log(`Before swapping a=${a}  b=${b}` );

//here also there are multiple ways for swapping two number 

// let tem=a;  //one method 

// a=b;
// b=tem;

[a,b]=[b,a]; //another method 

console.log(`after swapping a =${a}  b=${b}`);


//wothout vusing third variable 

let x=10;
let y=7;

console.log("Before Swapping  x="+x  +"y=" +y );

[x,y]=[y,x];

console.log("After Swapping x="+x  +"y=" +y);



