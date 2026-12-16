const name="Gaurav"
const repocount=1000

//console.log(name+repocount+" value");
console.log(`Hello, my name is ${name} and I have ${repocount} repositories.`);//is tarike se hum string ke andar variable ko use kar sakte hai, isko string interpolation kehte hai
//hum place holder ke andar variable ko use kar sakte hai, aur ye placeholder ${} ke andar likha jata hai

const gameName= new String("GTA")
// console.log(gameName[0]);
// console.log(gameName.__proto__);//ye object ke andar jo bhi properties hai wo show karega, aur ye string ke andar bhi properties hai, kyuki string bhi ek object hai
// console.log(gameName.length);//ye string ke length ko show karega
// console.log(gameName.toUpperCase())
// console.log(gameName.charAt(0))//ye string ke andar jo bhi character hai usko show karega, aur ye index ke according show karega
console.log(gameName.indexOf("T"))//ye string ke andar jo bhi character hai uska index show karega, aur ye index ke according show karega

const newString= gameName.substring(0,2)//ye string ke andar jo bhi character hai usko show karega, aur ye index ke according show karega, aur ye substring ke andar jo bhi character hai usko show karega
console.log(newString)

const anotherString= gameName.slice(-8,2)// isme hum negative index bhi use kar sakte hai, aur ye slice ke andar jo bhi character hai usko show karega, aur ye index ke according show karega
console.log(anotherString)
const newStringone= "    gaurav    "
console.log(newStringone)
console.log(newStringone.trim())//ye string ke andar jo bhi space hai usko remove karega, aur ye trim ke andar jo bhi space hai usko remove karega

const url="https://www.gaurav.com/gaurav%20gupta"
console.log(url.replace("%20","_"))//ye string ke andar jo bhi character hai usko replace karega, aur ye replace ke andar jo bhi character hai usko replace karega
console.log(url.includes("gaurav"))//ye string ke andar jo bhi character hai usko check karega, aur ye includes ke andar jo bhi character hai usko check karega aur output true ya false return karega