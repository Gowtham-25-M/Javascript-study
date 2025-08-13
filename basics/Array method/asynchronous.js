// ASynchronous javascript
// Synchronous is order does not change


function f1(){
    console.log("First");
    
}

function f2(){
    console.log("Second");
    
}

function f3(){
    console.log("third");
    
}

f1();
setTimeout(f2,2000); // 2000 mins  is 2 second
f3(); 


// Event Loop --> 
///Micro task Queue - First Priority
 // promise


//Macro task  Queue -second Priority
// settimeout dele run
// set interval repeat run


//Promise 

// Resole Reject Pending 

 

