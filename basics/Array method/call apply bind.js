

// let employee ={
//     eName : "Gowtham",
//     eSalary : 30000,
//     intro : function(a,b){
//         console.log(a + b + this.eName); // this refer current object
        
//     }
// }

// console.log(employee.eName);

// employee.intro(20,10)

//call is used access the different object

// let person = {
//     pFname :"Demon",
//     pLname : "king",

// }

// let person1 = {
//     pId : "uq123",
//     pFname :"Gowtham",
//     pLname : "Dkg",
//     intro : function (a,b){
//         console.log(this.pFname + " ", this.pLname,(a+b));
//        return(a+b) // bind 
//     }
// }
// person1.intro.call(person, 10,30 ) // call

// person1.intro.apply(person, [32,435]) // apply is used apply the other object 

// let newFun = person1.intro.bind(person1,500,500)  // without return value is not working

// console.log(newFun() );

// person.intro()