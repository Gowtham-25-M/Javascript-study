//deep copy and shallow copy is independent

// memory address different is called deep copy

//  let a = 10; // both a and b memory address are different
//  let b = a;

//  a = 20 // reassign the value 

//  console.log(a,b); //primitive data type 

//  let obj = {
//     name1 : "gowtham",
//     role  : "developer"
 //}
 

//  let obj2 = {...obj} // this spread operator 

//  obj2.name1 = "Demon king" //both are independent that is deep copy

//  console.log(obj,obj2);


//shallow copy

// let person ={
//    name : "Gowtham",
//    role : "Developer",
//    hobbies : {
//       cricket : "T20 Player",
//       anime : "Naruto"
//    }
// }


// let person2 = {...person }

// person.role = "mern stack"

// person.hobbies.cricket = "street cricket"

// console.log(person,person2);



// let person3 = JSON.stringify(person) // iit convert all into string

// let newObj = JSON.parse(person3)

// console.log(newObj);



 //array - shallow copy 

 let arr = [1,2,3,[4,5,6]]

 let newObj = JSON.parse(JSON.stringify(arr)) // deep copy

 let arr1 = [...arr ]

 arr[0] = "one"

 arr[3][0] = "four"

 newObj[3][0] = " five" // independent deep copy

 console.log(arr,arr1);

 console.log(newObj);
 
 
 

