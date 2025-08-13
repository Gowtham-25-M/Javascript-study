//Parent Child Sibling

//parent

// let getParent = document.querySelector(".child1")

// console.log(getParent.parentElement);

// console.log(getParent.parentNode);


// child

// text node element give is parentnode or childnode 

// only give the collection of element is element node


function selectChild(){

    let getElementByClass = document.querySelector(".parent")
    
    console.log(getElementByClass.childElementCount);
    console.log(getElementByClass.childNodes);
    console.log(getElementByClass.children);
    console.log(getElementByClass.firstChild);
    console.log(getElementByClass.firstElementChild);
    console.log(getElementByClass.lastChild);
    console.log(getElementByClass.lastElementChild);   
}



//sibling

function selectSibling(){
 
    let child1 = document.querySelector(".child1")
    console.log(child1.nextSibling);
    console.log(child1.nextElementSibling);
    console.log(child1.previousSibling);
    console.log(child1.previousElementSibling);
    
    
    
    

}






