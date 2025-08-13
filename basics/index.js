// setTimeout( ()=>{
        //  document.querySelector("h1").innerHTML= "i m change"
        // },4000 )

        //variable declaration
        
        // keyword variable name = value;

        // var username ="Frontend developer";
        // let email ="gowtham@25gmail.com";
        // const age = 23;

        // console.log(username)
        // console.log(email)
        // console.log(age)


        // let Lname ="javascript"
        // let lname ="dynamically type"

        // console.log(Lname,lname)

        // let $name="single page application"
        // let _name="multiple page applicatioin"

        // console.log($name,_name)


        //camel case
        //pascal case
        //under case

        // let newemployeeid =10 //normal case
        // let newEmployeeId =10 //camel case
        // let NewEmployeeId =10 //pascal case
        // let new_employee_id =10 //under case


// var is the global scope 
        // var age = 22 ;// declaration  initialization
        // var age;// declaration
        // var age = 45; //redeclaration 
        // age = 33 ;//reassign
        // console.log( age )

// let is private scope or block scope 

    // let nameage = 22 ;// declaration  initialization
    // newage;// declaration
    
    // let newage = 289// redeclaration  is not possible in the let variable

    // newage = 33;
    //  console.log(newage)


// const is unchange value like weekdays

   const employee = "abc";

   
// const is possible to redeclaration and reassign 


//printing statement 

//alert(employee)

//  document.write(age)
//  document.writeln(employee)

// confirm("Demon king")

// let userAge =prompt("Enter your age")
// console.log(userAge)


//primitive data type
  //number string boolean null undefined   
//non primitive data type 
 // object array 

// // array
//  let multivalue =["react js","angular js","javascript"]

// console.log( multivalue );
// console.log( multivalue [0] );

// console.log( multivalue .length)
// console.log( multivalue [ multivalue.length-1]);   

 //object 
//key value pair 
//  let vechicle = {
//         vechicleType : "four wheeler",
//         brand : 'hyndai',
//         price : 10000,
//         fueltype : "petrol"
//  }
//  console.log(vechicle)
//  console.log( vechicle.price)

//arithmetic

// console.log( 10+20 );

// console.log( 10 -15 );

// console.log( 20 * 8);

// console.log( 20 / 2); //quotiot ==> 10

// console.log( 20 % 2); // remainder ==> 0 

// console.log(  3 ** 4) //Exponential 

//increment(++) and decrement(--  ) 

// let num =15;
// num++//post increment --> num = num + 1 =15 + 1 = 16
// ++num//pre increment
// console.log(num)

//decrement 
//  let num1 =20;

//  num1--//pd
//  --num1 //pred

//  console.log(num1)


//Assignment operator 
//Addition
 
// let age1 =20;
// age1 += 20;
// console.log(age1);

// Relational operator 

// console.log( 20 < 20 );// less than 
// console.log( 21 <= 30); //Less than or equal 

// console.log( 80 > 50); // greater than 

// Logical operator 
// con1  cond2 result
// true  true  true 
// true  false false
// false  true false


// let vote = 18;
// console.log( vote >=18 && vote <= 30 );

// Logical OR (||)

/* Cond1 Cond 2 Result 
   True  True   true 
   true  false  true 
   false true   true 
   false false  false 

*/
 
// let password = "12345"
//  console.log(password == "12345" || password == "54321"

//  );
 
 //logical not (!)

console.log( 10 > 4);

//concatenation add the two are more string is called concatenation  

// let str = "hello "
// let str1 = "DKG"
// let output = str + str1;
// console.log(output);

// Template string or template literal 

// let Newstr = `javascript`

// string interpolation

// let newstr1 = `${Newstr} is a scripting language
// `
// console.log(newstr1);


// console.log();


//type conversion

// let str = "45"
// let dig = 100;

// console.log ( str + dig );
// console.log(typeof(str + dig));

// string  + anything string  === anything + string 

// Number 

// console.log(10 + true );
// //true = 1 false = 0

// console.log( 10 + undefined ) // not a number
// console.log(10 + [2]);

// //explicit 
//  console.log( 10 + Number( "10" )
//  );
 
 //control statement 
 // If statement
 /* syntax
    
   if(condition){
    statement 
   }
 */
 
// let userAge = 17;
//  if(userAge >= 18){
//         console.log("He is eligiable to vote")
        
        
//  }
 
 // ifelse statement 
 /*
  if(condition){
  }
  else{
      statement
  }
 */

// let userage1 = 2;
//    if(userage1 >=18){
//         console.log("He is eligible to vote");
// }
// else{
//         console.log("He is not eligible");
        
// }

// let userinput = false;
//  if(userinput){
//         console.log("Welcome to website");
        
//  }
//  else{
//         console.log("Password incorreted");
        
 //}

// if else
 /*
  if(){
  }
  else if(con){
   statement
  }
   else{
   statement
   }
 */

// let hour = 82;
//    if( hour>=1 && hour <=6) {
//         console.log("Early Morning");
// }
// else if( hour >= 7 && hour <= 12){
//         console.log("Morning")
// }
// else if( hour >= 13 && hour <= 18){
//         console.log("after Noon")
// }else if( hour >= 19&& hour <= 24){
//         console.log("Good Night")
// }
// else{
//         console.log("It is not a vaild hour ");
        
// }

// let mark = 8;
//  if (mark >= 40 && mark <= 60){
//         console.log("E-Grade");
// }
// else if( mark >=70 && mark <=80 ){
//        console.log("C-Grade"); 
// }
// else if( mark >= 85 && mark <=95){
//         console.log("B-Grade");
        
// }
// else if( mark >=96 && mark <=100){
//         console.log("A-Grade");
// }
// else{
//         console.log("Fail");
        
// }

//switch statement

/*
switch(express is value){
 case value : statement
 break;
}
*/

// let traffic = "green";
//  switch(traffic){
//         case "red": console.log("stop");
//         break;
//         case "Yellow": console.log("ready");
//         break;
//         case "green" : console.log("Go");
//         break;
//         default : console.log(" pay fine");
//         break
        
        
        
//  }

// let day ="Sunday"
// switch(day){
//         case "Monday" : console.log("Weekday");
//         break;
//         case "Tuesday" : console.log("Weekday");
//         break;
//         case "Wednesday" : console.log("Weekday");
//         break;
//         case "friday" : console.log("Weekday");
//         break;
//         case "saturday" : console.log("Weekends");
//         break;
//         case "Sunday" : console.log("Weekends");
//         break;
//         default :console.log("wrong day");
        
// }
// //nested if 

// let age = 28;
// let height =150;
// let weight = 40;

// if(age >= 18){
   
   

//  if(height>= 150){

 
//  if (weight>=60){
//         console.log("Your selelct")
      
//  }
 
//  else{
//         console.log("weight is not match ");
        
//  }
//  }
//  else{
//         console.log("height is not match");
          
//  }
//  }
//  else{
//         console.log("Age is not match");
        
//  }

//ternary operator
/*

 condition ? *statement1* : * statement2*


*/

// let pass = false;
// pass ? console.log("Welcome to website")  : console.log("password incorrect");

//looping statement
/*
for loop
while loop
do while loop
for in loop 
for of loop
*/

//for loop
/*
 for(initialization; condition; counter ){
 }
*/


// for (let i = 1; i<=10; i++){ // i=  i+1= 1= 10
//        console.log(i);
       
// }

// for(let i = 1; i<=10; i++){
//        if (i%2 == 0) console.log(i); //even number
       // if( i%2 !== 0) console.log(i); // odd number
//}

//while loop
/*
  initialization
  while (condition){
  statement;
  counter;
  }
*/

// let val = 10;

// while(val>=1){
//        console.log( val );
//        val --;
// }

// let num = 1234;
// let sum = 0; // 4 + 3 + 2 + 1 = 10 

// while (num > 0) {
//     let last = num % 10; // 1234 % 10 == > 1230 // 4
//     num = parseInt(num / 10);  
//     sum = sum + last;
// }
  
// console.log( sum );

// 1234 => 4 => 123 => sum = 4 + 3
// 123 => 3 =>  12 => sum =  7

// do while 

// let num = 10;

// do{
//    console.log( num );
//    num ++;
   
// }
//  while(num<=20)

//break
  
// for ( let i=1; i<=20; i++){
//   if( i% 2 == 0 ){
//      if(i === 10){
//       break;
//     }

//     console.log( i );
//   }
    
// }
   
// continue
// for ( let i=1; i<=20; i++){
//   if( i% 2 == 0 ){
//      if(i === 10){
//       continue; // skip the one statement
//     }

//     console.log( i );
//   }
    
// }


//function 


//  let person= {
//    name: "john",
//    age : 20
//  }
// function print(uName= "default", uAge= 25){
    // console.log(" Gowtham ", person.name,person.age);
//     if ( uAge <= 40)
//     console.log(`HI ${uName}, your age is ${uAge}`);
    
// }
// print("GOWTHAM",21)
// print("demon",1)
// print("john", 55)
// print("david")
// print(undefined,33)

// default variable 

// let employeeId = "uqi231231";
// let newId = employeeId || "4212236022" // || this is logical or 

// console.log( newId );


//Return type

// function findRectArea(l, b){
//    return l*b
// }
// console.log(findRectArea(100,7));


// function cubic(num){
//   return (num**3, "eighty", true,2333 ) // the  function return  return the last value only 
// }
// let newVal = cubic(4)
// console.log(newVal);


//Non return type 

// function name(){
//  console.log( "Non Return type" );

 
// }

// let noReturn = name()
// console.log(noReturn);


//var function scope 

// function outer(){
//     if(true){
//       var functionVar = "Im a variable "
//       console.log(functionVar);
//     }
// }
// outer()

// function block(){
//    if(true){
//     let blockVariable = "Im a block scope Variable"
//    console.log(blockVariable);// within the block ok the let work
   
//    }
  //  console.log(blockVariable);// outer the block the let in the not working
// }
// block()

// var globalScopeVar = "Im accessible throughout the global scope"
// let blockScope = "Im a let variable"
// const blockScope1 = "Im a const variable"

// console.log( window.globalScopeVar );
// console.log( window.blockScope );
// console.log( window.blockScope1 );


// var a = 10;
// let b = 20;
// const c = 30;

// function globalVar(){
//   var a = 101;
//   let b = 202;
//   const c= 303;

//   function innerFunction (){
//     var a = 100;
//     let b = 200;
//     const c = 300;
//     console.log(a+b+c);
    
//   }
//   innerFunction()
//   console.log(a+b+c);
  
// }
// globalVar()

// console.log(a+b+c);


//function type 
/*
named 
anonymous 
arrow
*/

// Name function 

// function add(uName){
//   console.log( "Named Function " + uName );
  
// }
// add("Im a function")

//Anonymous Function

// let anonFun = function(){
//    console.log( "Im a anonymous Function" );
   
// }
// anonFun();

//arrow function 

// let fatArrow = () => { // => this important in the arrow function
//   console.log("Im a arrow function ");
// }
// fatArrow();

//Higher Order Function

// function function1(){
//   console.log( "Im a Higher Order Function" );
  
// }
// function function2(){
//   console.log("Im a call back Function");
  
// }
// function1(function2())// call back function 


// variable hoisting
// var = undefined 
// let = refer Error
// const = refer Error


// var a =10;
//  console.log(a);

// let b =20;
//  console.log( b );

// const c = 30 ;
//   console.log( c );

//Function Declaration Hoisting

// sample();


// function sample(){
//   console.log("Im in ");
  
// }


//self invoke function is automatic executed 

// (function normal(){
//     console.log("Self invoke function ");
    
// })()

//closure this access the outer scope from in the inner scope

// function outerFunction(){
//   let outerVariable = "Im from the outer scope "
//   function innerFunction(){
//     console.log( outerVariable );
//   }
//    return innerFunction
// }

// let innerFun = outerFunction();
// innerFun();

//Generator Function is can hold the multiple value hold use the keyword yield

// function* generator(){

//   yield "First Val"
//   yield "Second Val"
//   yield "Third Val"
//   return "Final Val"

// }

// let num = generator()

// console.log( num.next().value );
// console.log(num. next());
// console.log( num.next() );
// console.log( num.next() );

// function* url(){
//    yield "https :/"
//    yield "www.bidMarket.com /"
//    yield "homePage"

// }
// let ori = url()
// console.log( ori.next().value)
// console.log( ori.next().value)
// console.log( ori.next().value)
// console.log( ori.next().value)


//Data structure in Javascript
//Array is used store multiple value in the single variable

//literal array

// let flavors = ["vanilla","butterscortch","lavendar","chocolate"]

// console.log(flavors);
// console.log(flavors[3]);

// console.log(flavors[flavors.length-2]);

//two type of we create a array 
/*
 literal array
 Constructor array
*/

//Constructor array

// let newArray = new Array();

// newArray[0] ="First"
// newArray[1] ="Second"
// newArray[2] ="Third"
// newArray[3] ="Four"

// console.log(newArray);

//Dense & sparse array

// let dense = [1,2,3,4,5,] //this contigous memory location

// let sparse =[10,20,,40,,60] // is used store the empty item 

// console.log(sparse);

//Object for we use {}
//Property ini variable type 

// let userProfile = {
//   userName : "Gowtham",
//   age : 21,
//   hairColor :"Black",
//   eyeColor : "White",
  

//   eat : function(){
//     console.log( "Im gonna eat ice cream");
//     return "Vanilla Ice Cream"
    
//   }

// }
// console.log(userProfile.hairColor);
// let fun = userProfile.eat();
// console.log(fun);

// Property in string type 

// let vehicle ={
//       "VehicleType" : "Four=Wheeler",
//       "Price" : 20000,
//        fuelType : "Petrol",
//        "Seater type" : ["Two", "Three","Four"]

// }
// console.log(vehicle.VehicleType);
// console.log(vehicle["Seater type"][2]);
// console.log(vehicle);

//Shorthand Assigned property
//dynamic property

//SAP

// let uName = "Gowtham"
// let age = 21
// let dynamicProp = "employeeId"
// let person ={
//   uName,
//   age,
//   ['dynamicProp'] : 324234
// }
// console.log(person.uName,person.age);

// console.log(person.dynamicProp);


//Iteration

//Array

// let array = [10,20,30,40]

// let length = array.length

// console.log(length);


// for ( i = 0; i<=length; i++ ){ 
//     console.log(array[i]);  
    
// }

//String

// let str = "Javascript"

// let length = str.length

// for( i=0; i<=length; i++){
//   console.log(str[i]);
  
// 

// for of loop 
/*
syntax
   for of 
   iterator is variable name 
   for(let iterator of object ){ // what is object is array or string anything you iterative
   } 
*/

// let arr = [10,100,1000,10000]

// for( let val of arr){
//  console.log(val);
 
// }

// let str = "Javascript"

// for(let chat of str){
//   console.log(chat);
  
// }

// function* genFunction(){
//    yield 1
//    yield 2
//    yield 3
// }

// let iterator = genFunction()

// for(let val of iterator){
//     console.log(val);
    
// }


//for in  loop

// let person1 ={
//    uName : "GOwtham",
//    hobbies: ["Cricket","Anime","Coding"],
//    familyDetails :{
//     totalMembers : 5,
//     siblings : ["a","b","c"]
//    },
//    walk(){
//     console.log("Im going to home");
    
    
//    }
// }


 
// for(let key in person1){
//   console.log(person1[key] );
  

// }
 
// let arr = [120,130,140,150]

// for(let key in arr){
//   console.log(arr[key]);
  
// }


// let str = "ECMA Script"

// for(let key in str){
//   console.log(str[key]);
  

// }
 
/*
Spread operator

[...]{...}


Rest operator

Function -(...)

*/

//spread operator ex in string

// let hobbies = [ "Cricket", "Anime","Movies" ]
// let hobbies1 =["Reading","studying"]

// let newArr = [...hobbies,...hobbies1]

// console.log(newArr);

//ex in object spread operator

// let emDetail ={
//   empId : "IQ123",
//   emName :"Gowtham",
//   empRole : "React Developer"

// }

// let team2 = {...emDetail,empSalary :10000, team2Design: "Full Stack Developer"}

// console.log( team2 );


//Rest operator

 
// function rest(...arr){
//    console.log(arr);
   
// }
// rest(1,2,3,4,5)

//Destructing 

// let arr = [10,20,30,40,50,60,70,80,90,100]

// let [a,b,c,...d] = arr // d is variable three . is rest operator

// console.log(a,b,c,d);

/*
Array Methods

TO add and remove the elements using

push()
pop()
shift() 
unshift()
splice()

*/

//  let arr = [10,20,30,40,50,]

// let popVal = arr.pop() // remove the last elements

// console.log(popVal,arr);

// arr.push(60,70,80,90,);

// console.log(arr);

// arr.shift();

// console.log(arr);

// arr.unshift(20);

// console.log(arr);



// console.log(arr);


//Concat method is merge the value  

// let arr = [1,2,3,4,5]
// let arr1 =[6,7,8,9,10]

// let newArr = arr.concat(arr1)
// let newArr1 = [].concat(11,12,13,14,15)

// console.log(newArr,newArr1);

//slice method

// let newArr = [1,2,3,4,5,6,7,8,9,10]

// let slice = newArr.slice(3,7) // 1 is start point remove and the 5 is end point that not remove the stop the slice methods

// console.log(slice);


// Flat method is remove the nexted array

// let arr = [1,2,3,[4,[5,6]]]

// let newArr = arr.flat(2) //declare the nexten arr count

// console.log( newArr );

//fill Method


// let arr = [1,2,3,4,5,6]

// let val = arr.fill(10, 0, 2);

// console.log(val);


// let arr = [5,3,2,1,6,9,8,7,10,15]
// sort in ASCCI order what is ASCCI value means [1,10,15,2,25]
// arr.sort()

// console.log(arr);

//join 

// let arr = [1,2,3,4,5]

// let val = arr.join("0")

// console.log(val);


// let arr = [10,20,30,40,50]

// arr.reverse()

// console.log(arr);

/*
Basic Array Methods
Index of()
LastIndex of ()
*/

// index of() is used to find the index value

// let arr = [10,20,30,40,50]

// let newArr = arr.indexOf(20,-5) // this search from the left to right

// console.log(newArr);


// lastIndex of() is search from the right to left


// let arr =[10,20,30,40,50,10,]

// let val = arr.lastIndexOf(30)

// console.log(val);




 




























