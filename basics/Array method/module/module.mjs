//module is used to import and export the data from one file to another file  
// use the mjs file name than only we use the module 

//export is have two type 
// name export is multiple data send by the single file use as keyword we can change the name
// default is can sent single set of data only we send 

import { loginData } from "./Login.mjs";
import  sigUpData from "./SigUpPage.mjs"; // we can change the name


function application(){
  console.log(loginData);
  console.log(sigUpData);  
}
application()