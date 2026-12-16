//primitive data types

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
