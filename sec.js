const product=
{
    title:"ball pen",
    rating:4,
    offer:5,
    price:270,
};
console.log(product);


// this is a single line comment
//this code print instagram profile 
/* this is a single line comment
this code print instagram profile*/
const  profile=
{
   username:"yugank upadhyay",
   posts:24,
   isfollow:false,
   followers:220,
   following:80,
   
};
 console.log(profile);
  console.log(typeof profile["username"]);


  //arithmatic operator
  let a=5;
 let b=2;
console.log("a=",a,"&b=",b);
 console.log("a+b=",a+b);
 console.log("a-b=",a-b);
 console.log("a*b=",a*b);
 console.log("a/b=",a/b)
 console.log("a%b=",a%b)
 console.log("a**b=",a**b);
//  unary operator
 console.log("--a=",--a);
 console.log("++b=",++b);
 console.log("a--=",a--);
 console.log("b++=",b++);
 console.log("a=",a);
 console.log("b=",b);
//  assignment operator
// comparision operator
// logical operator

// conditional statements
// if statement
let age=25;
if (age>18)
{
    console.log("you can vote");
}
// if-else statement
let currentage=17;
if (currentage>18)
{
    console.log("you can vote");
}  
  else {
         console.log ("not eligible for vote");
    }
    // else if statement
    let runningage=18;
if (runningage<18)
{
    console.log("junior,cannot vote");
}  else if (runningage<=18)
{
    console.log ("senior can vote");
}
  else {
         console.log ("eligible for vote");
  }
  //ternary operator
  let percent =35;
 let result= percent>=33?"pass":"fail";
 console.log(result);

// mdn docs
const foo = 5;
switch (foo) {
  case 2:
    console.log(2);
    break; // it encounters this break so will not continue into 'default:'
  default:
    console.log("default");
  // fall-through
  case 1:
    console.log("1");
}
// practice problem
let name=prompt("hello!");
console.log(name);
let number=prompt("enter a number");
if(number%5===0){
console.log(number," is multiple of 5");}
else{
  console.log(number," is not multiple of 5");
}
// problem-2
// write a code which can give grades to students according to their marks.
/*90-100A
70-89B
60-69C
50-59D
0-49F*/
// loops
for(let i=1;i<=5;i++){
  console.log("i",i);
}
//  console.log(i);
// infinite loop 
// while loop
 let i=1;
 while(i<=5)
  {console.log("i=",i)
    i++;
}
// do while loop
let j=20;
do{
  console.log("yugank")
}while(j<=10);
//  for of loop
// for in
let str="yugankupadhyay";
let size=0;
for(let i of str){
  console.log("i=",i);
size++;}
console.log ("string size=",size);
// for in loop
let student=
{
    Fullname: "yugank upadhyay",
    age: 19,
    cgpa: 8,
    ispass: true
};
for(let key in student)
{
  console.log("key",key,"value=",student[key]);
}
// print all even and odd number from 0 to 100
let n=0;
while(n<=100){
 if(n%2===0)
 { 
  console.log("n=",n,"even");
}else {
  console.log("n",n,"odd");
}
 n++;
}
console.log("hello");
