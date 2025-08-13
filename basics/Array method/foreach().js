//High order  Array method
/*
foreach() 
map()
filter() multi value 
find() single value
*/



//foreach()


// let fruits = ["Apple", "Mongo","Orange","banana"]

// fruits.forEach(print) // this callback Function 

// this accepted the three parameters 
// this para order not change but name 
// change because of variable
// currentElement ,index ,total array  this variable

// function print(currentElement, index, totalArray){
//     console.log(currentElement, index, totalArray);
    
// }

//map is provide the same call back function like the foreach 


// fruits.map(function(currentElement,index,totalArray){
//     console.log(currentElement,index,totalArray);
    
// })

// foreach() does'n return the any value using the function 

// let fruits = ["Apple", "Mongo","Orange","banana"]

// let newArr = fruits.forEach((cElement)=>{
//     return cElement
// })

// console.log(newArr);

//Map

// let fruits = ["Apple", "Mongo","Orange","banana"]

// let newArr = fruits.map((cElement)=>{
//     return {fruits : cElement}    // create a new array and return the value
// })
// console.log(newArr);


//Chaining method 

// let newArr = fruits.map(cElement => cElement.toUpperCase()).sort()

// console.log(newArr);

// let newArr = fruits.forEach(cElement => cElement.toUpperCase())

// console.log(newArr);

//filter multi value based on the condition 

// let employees = [
//  {empName : "Gowtham", salary : 30000 },
//  {empName : "king", salary : 45000 },
//  {empName : "Demon", salary : 50000 },
// ]
 
// let filterData = employees.filter(val => val.salary >40000  )

// console.log(filterData);

//find () is return single value 

// let filterDataByFind =  employees.find((val)=>{
//     return val.salary>10000
// })
// console.log(filterDataByFind);


// sort()  Some()  Every()

//Ascending Method
//Descending Method

// let arr = [10,5,100,30,34,5]

// let newArr = arr.sort((a,b)=>{return a-b})

  /*
  Ascending Order
   a-b => Positive a<b a>b => Swapping Ascending Order
   a-b => Negative  => No Swapping    
   b-a => Positive => Swapping
   b-a => Negative => No Swapping

 a-b => 10-5=> 5 => [5,10,100,30,34,5]
 a-b => 10-100=> 90 => [5,10,100,30,34,5]
 a-b => 100-30=> 70 => [5,10,100,30,34,5]
 */

//  console.log(newArr);

 /*
   Descending Order
   b-a => Positive b>a => Swapping
   b-a => Negative b<a => No Swapping

   */

// let arr = [10,20,40,30,2,3,true,"100"]

// let descent = arr.sort((a,b) => {return b-a})


// console.log(descent);

//Some() & Every()

// let arr1 =[1,2,3,4,5]

// let value = arr1.some((element,index,arr)=>{
//     return element%2==0})

//     console.log(value);

// let arr2 =[1,2,3,4,5]

// let value1 = arr1.every((element,index,arr)=>{
//     return element%2==0})

//     console.log(value,value1);
    
    

//reduce()

// let arr =[1,2,3,4,5]

// let totalVal =  0;

// for(i=0; i<arr.length;i++){
//    totalVal = totalVal+arr[i]

// }

//1st => totalVal = 0 + 1 = 1

// console.log(totalVal);

// let  totalVal1 = arr.reduce( (acc, cElement, index, array)=> {return acc + cElement}, 0 )

  
// console.log(totalVal1);



// let employees =[
//     {eName : "Gowtham", Salary :30000},
//     {eName : "sathya", Salary :30000},
//     {eName : "harish", Salary :30000},
//     {eName : "babu", Salary :30000},


// ]
// let calTotal = employees.reduce((acc,cElement)=>{return acc+ cElement.Salary},0)

// console.log(calTotal);




