const score=400
//console.log(score)

const balance=new Number(100)
//console.log(balance)

//console.log(balance.toString())//ye number ko string me change karega
//console.log(balance.toString().length)//ye number ke length ko show karega
//console.log(balance.toFixed(2))//ye number ke decimal ke baad 2 digit show karega
const otherNumber= 123.456789
//console.log(otherNumber.toPrecision(4))//ye number ke total 4 digit show karega including decimal rounding off kar k
const hundreds  = 1000000
//console.log(hundreds.toLocaleString())//ye number ko comma ke sath show karega
//console.log(hundreds.toLocaleString('en-IN'))//ye number ko indian format me show karega

//******************* MATHS ***************
// console.log(Math)
// console.log(Math.abs(-5))//ye number ko positive me change karega
// console.log(Math.round(4.7))//ye number ko round karega
// console.log(Math.floor(4.2))//ye number ko floor karega
// console.log(Math.ceil(4.7))//ye number ko ceil karega
// console.log(Math.min(0,150,30,20,-8,-200))//ye number me se minimum value show karega
// console.log(Math.max(0,150,30,20,-8,-200))//ye number me se maximum value show karega
// console.log(Math.random())//ye random number show karega 0 to 1 ke beech me
// console.log((Math.random()*10)+1)//ye random number show karega 1 to 10 ke beech me
// console.log(Math.floor(Math.random()*100)+1)//ye random number show karega 1 to 100 ke beech me
// console.log(Math.floor(Math.random()*100))//ye random number show karega 0 to 100 ke beech me

const min=10
const max=20
console.log(Math.floor(Math.random()*(max-min+1))+min)//ye random number show karega min to max ke beech me
