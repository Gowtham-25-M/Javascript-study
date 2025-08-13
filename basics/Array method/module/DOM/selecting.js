let heading = document.getElementsByTagName("h1")

console.log(heading);

let para1 = document.getElementsByClassName("Para1")

console.log(para1);

let para3 = document.getElementById("Para3")

console.log(para3);

let nameAttribute = document.getElementsByName("input")

console.log(nameAttribute);

//using the query select we can select all tag id class using this but the single element only

//let selectOne = document.querySelector("h1") 

//let selectOne = document.querySelector(".para1") using . we can select the class select

//let selectOne = document.querySelector("#para3") using  # we can select the id select


//Query selectAll using this we selected the multiple elements 

// console.log(selectOne);

// let multiElements = document.querySelectorAll("h1")

// let multiElements = document.querySelectorAll(".para1")

// let multiElements = document.querySelectorAll ("#para3")

// console.log(multiElements);

 
let newElement = document.createElement("h2")

newElement.innerText = "Manipulating Phase"

console.log(newElement);

document.body.append(newElement) // the append add element in the body is used to add the newElement




