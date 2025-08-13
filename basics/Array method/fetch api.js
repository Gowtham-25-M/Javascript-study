// fetch api is used get the data from the backend or sever

//API Application program interface is used to interact to machine to machine 

//HTTP request is used to sent the request to client to sever it check and give the data using the URL type 

//Rest API is Representational state transfer (rest) is used to interact with data 

//Simple object access protocol (soap api)

//javascript object notation  (json)

//without internet is not working 
//"https://fakestoreapi.com/users"

fetch("https://fakestoreapi.com/users") // ex url

.then( (response)=>{
    return response.json()
    
})

.then((data)=>{console.log(data);
})

.catch((error)=>{
    console.log(error.message);
    
}) 


async function fetchData(){

    try{
        let response = await fetch("https://fakestoreapi.com/users")  

        if(!response.ok){
            throw new error ("Data is not found")

        }
        else{
             let data = await response.json()
             console.log(data);
             
        }
    }

    catch(error){
    console.log(error.message);
    
    }
}
fetchData()
