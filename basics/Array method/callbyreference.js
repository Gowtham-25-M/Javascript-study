/* call by reference
 
stack memory 

| Address | Variable | Value -> reference (pointer, address)
| 0x100   | obj1     | 0x001 | it take heap memory address |
| 0x123   | arr1     |[1,2,3,]|
| 0x323   | obj2     | obj1 = 0x001| 


Heap Memory 

| Address | Object ...........|
| 0x001   | {name : "Gowtham "}|
| 0x323   | [1,2,3,]           |

  
 
*/

let obj1 = {
  name : "Gowtham"

}

obj2 = obj1;

obj2.name = "Gowtham Dkg"
obj2.role = "Developer"

console.log(obj1,obj2);
