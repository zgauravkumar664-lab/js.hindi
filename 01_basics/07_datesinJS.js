//Dates

const myDate= new Date()
// console.log(myDate.toString());//ye date ko string me show karega
// console.log(myDate.toDateString())//ye date ko string me show karega without time
// console.log(myDate.toLocaleString())//ye date ko string me show karega with time in local format
// console.log(myDate.toISOString())//ye date ko string me show karega in ISO format
// console.log(typeof myDate)//date ek object hai

//let mycreatedDate= new Date(2020, 0, 1)//ye date ko create karega 1st jan 2020
//let mycreatedDate= new Date(2020, 0, 1, 5, 6, 7)//ye date ko create karega 1st jan 2020 with time 5:06:07
let mycreatedDate= new Date("2020-01-01")//ye date ko create karega 1st jan 2020 ye dusra tarika hai date create karne ka
// console.log(mycreatedDate.toDateString())
//console.log(mycreatedDate.toLocaleString())
let myTimestamp= Date.now()//ye current timestamp ko show karega
// console.log(myTimestamp)
// console.log(mycreatedDate.getTime())//ye date ko timestamp me convert karega
// console.log(Math.floor(Date.now()/1000))//ye current timestamp ko seconds me convert karega
let newDate=new Date()
console.log(newDate);
console.log(newDate.getFullYear());//ye current year ko show karega
console.log(newDate.getMonth()+1);//ye current month ko show karega
console.log(newDate.getDate());//ye current date ko show karega
console.log(newDate.getDay());
newDate.toLocaleString('default', {
    weekday:"Long"
 })//ye current day ko show karega

