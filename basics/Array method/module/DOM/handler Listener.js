// event lister addEventLister
// we can access the one event in the EventListener use multiple time
// we can't access the EventHandler multiple time

let button1 = document.getElementById("listener")

let button2 = document.getElementById("handler")

// button1.addEventListener("click",function () {
//     console.log("First Listener");
    
// })



// button2.onclick = function(){
   
//     console.log("firstHandler");

// }


// button2.onclick = function () {
//      console.log("Second");
     
// }

let image = document.querySelector("img")
let para = document.querySelector("p")

image.addEventListener("mouseover",function(){
     image.src ="download.jpg"
     para.innerText = "pink tree"

})


image.addEventListener("mouseout",function(){
     image.src ="image3.jpg"
     para.innerText = "water sea"
})



