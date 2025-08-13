var popup = document.querySelector(".popup")
var popupbox= document.querySelector(".popupbox")
var add = document.querySelector(".butt")

add.addEventListener("click",function(){
    popup.style.display="block"
    popupbox.style.display="block"
    
})

var container = document.querySelector(".container")
var book = document.getElementById("book")
var bookinput = document.getElementById("book input")
var bookauthor = document.getElementById("bookauthor")
var short = document.getElementById("short")


book.addEventListener("click",function(evnet){
    evnet.preventDefault()
    var div= document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${bookinput.value}</h2>
<h5>${bookauthor.value}</h5>
<p>${short.value}</p>
  <button onclick="deletebook(event)">delete</button>`
    container.append(div)
     popup.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event)
{
 event.target.parentElement.remove()
}
