//manipulate elements
// create a element & create innerHtml create innerText 

const { Children } = require("react");

function manipulate (){
    let newEvent = document.createElement("li")
    
    console.log(newEvent);

    // newEvent.innerHTML = "<a>Link</a>Item-4" // this is used to print in console
    // newEvent.innerText = "<a>Link</a> Item-5"
    // newEvent.textContent = "<a>Link</a>Item-6"

    
    let input = document.querySelector("input")
    
    // console.log(input.value);
    
    newEvent.innerText = input.value
    
    // console.log(newEvent);

    let orderList = document.querySelector("ol")

    //orderList.append("Text Node",newEvent) // this used add the element and text last
    //orderList.appendChild(newEvent)// use add Elementnode only
    //orderList.insertBefore(newEvent, orderList.children[2]) // insert the element before you want         
    //orderList.replaceChild(newEvent,orderList.children[1]) // is used replace element which place you want
    //orderList.removeChild(orderList.children[1])
     
    newEvent.style.color = "red"
    orderList.prepend( "Text Node ", newEvent ) // add the element in zeroth index
}



