//primitive data types matalb apko copy milega 

// 7 types of primitive data types: string, number, boolean, null, undefined, symbol, bigint
const Id=Symbol('123')
const anotherId=Symbol('123')
console.log(Id===anotherId) //false show karega, because symbol is unique

const bigNumber=1234567890123456789012345678901234567890n


//reference(non-primitive) data types

// 1. object
// 2. array
// 3. function

const heroes=["spiderman","ironman","captain america"]// ye array hai, array bhi ek object hai
     let myObj={
    name:"Gaurav",
    age:19,
    isLoggedIn:false
}

const myFunction=function(){
            console.log("Hello world");
}


//+++++++++++++++++++++++++++++++++++++++++++

//stack(premitive), Heap(non-primitive)
let myYoutubename="Gaurav" // ye stack me store hoga, kyuki ye primitive data type hai

let anothername=myYoutubename 
anothername="GGvocals"
console.log(anothername) //GGvocals show karega
console.log(myYoutubename) //Gaurav show karega

let userOne={
    email:"user@google.com",
    upi:"upi@ybl",
}
let userTwo=userOne;// ye reference hai, dono same object ko point kar rahe hai
userTwo.email="gaurav@google.com"
console.log(userOne.email)
console.log(userTwo.email)//dono me value same hi aayegi 

//stack ke andar value(copy) store hoti hai, heap ke andar reference store hota hai
