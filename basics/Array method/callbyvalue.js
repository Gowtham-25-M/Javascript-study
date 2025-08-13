// call by value
// What is stack and heep is memory management area

// Stack is used to store primitive values 
// Heap is used to store non - primitive values[array,object,function]



/* call by value 

Stack (before modification)

| Memory Address | Variable | Value |
|---------------------------- ------|
| 0x100          |   X      |  10   |
| 0x101          |   Y      | X = 10 |

Stack (After Modification)

| Memory Address | Variable | Value |
|---------------------------- ------|
| 0x100          |   X      |  20   |
| 0x101          |   Y      | X =10 |


 */

let x = 10;

let y = x;

console.log( x,y );

x= 20;

console.log(x ,y );
