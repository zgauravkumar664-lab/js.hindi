//array

const myArray=[0,1,2,3,4,5]
const myHeros=["spiderman","batman","superman"]

const myArray2=new Array(1,2,3,4,5)
//console.log(myArray[2]);

//Array methods
myArray.push(6)//adds an element to the end of the array
//console.log(myArray);
myArray.push(7)
//console.log(myArray);
myArray.pop()//removes the last element of the array
myArray.unshift(-1)//adds an element to the beginning of the array
//console.log(myArray);
myArray.shift()//removes the first element of the array
//console.log(myArray); 
// console.log(myArray.includes(9))//checks if the array includes a certain element ye true ya false return karta hai
// console.log(myArray.indexOf(3))//returns the index of the element in the array
// console.log(myArray.indexOf(9))//returns -1 if the element is not found in the array

const newArr= myArray.join ()
// console.log(myArray);
// console.log(newArr);
// console.log(typeof newArr);//ye string return karega kyuki join method array ko string me convert kar deta hai

// slice, splice
console.log("A",myArray);
const myn1=myArray.slice(1,3)//ye original array ko modify nahi karta hai aur jo elements remove kiye gaye hai unko return karta hai
console.log(myn1)
console.log("B",myArray);
const myn2=myArray.splice(1,3)//ye original array ko modify kar deta hai aur jo elements remove kiye gaye hai unko return karta hai
console.log(myn2)
console.log("C",myArray);