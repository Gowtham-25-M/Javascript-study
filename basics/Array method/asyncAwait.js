//Async await is use the try catch 

let newPromise = new Promise((FullFilled, failure)=>{      // we give the params name different
     let dataReceived = false;
     if(dataReceived){
       FullFilled("Data fetches Successfully")
     }
     else{
        failure("data not found ")
     }
})

async function executePromise(){
try{
    let message = await newPromise
    console.log( message );
      
}
catch(error){
  console.log(error);
  
}
finally{
    console.log("END");
    
}
}
executePromise();
    console.log("Last");
    




