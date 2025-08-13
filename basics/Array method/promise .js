//Promise is object or method

// Resole Reject Pending 

// resole() is management by the then() block
// reject() is management by the catch() block

//new is keyword

// let newPromise= new Promise((resolve,reject)=>{

//     let dataReceived = false;
   
//     if (dataReceived){
//          resolve("Data Received") //message
//     }
// else{
//     reject("Data not Received") // error
// }
// })

//  newPromise.then(console.log).catch(console.log)

// newPromise.then((message)=>{  // message is param
//    console.log("success:" + message);
   
   
// })

// .catch((error)=>{
//    console.log("failure:"  + error);
   
// })

// // finally is like else
// .finally(()=>{
//   console.log("end");
  
// })


function fetchProfile( successCallBack, errorCallBack ){
    let dataReceived = true;

    if (dataReceived){
      successCallBack("Data is received") //message 
    }
    else{
        errorCallBack("Data is not received") //error
    }



}
fetchProfile(
    (message)=>{
       console.log(message);
  
    },
    (error)=>{
       console.log(error);
    })
      

// what is call back hell the nexted function is called call back hell 


