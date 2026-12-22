const marvel_heroes = ["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow"];
const dc_heroes = ["Batman", "Superman", "Wonder Woman", "Flash", "Aquaman"];

//marvel_heroes.push(dc_heroes)
//console.log(marvel_heroes)// ye array ke andar ek aur array add kar dega
const all_heroes= marvel_heroes.concat(dc_heroes)// ye dono array ko merge kar dega
//console.log(all_heroes) 

const allnew_heroes=[...marvel_heroes,...dc_heroes]//isko spread operator kehte hai ye dono array ko merge kar dega
//console.log(allnew_heroes);

const another_array=[1,2,3,[4,5,6],7,8,9,[10,[11,12]]]
const real_another_array=another_array.flat(Infinity)// ye array ke andar jitne bhi array hai unko ek hi array me convert kar dega
//console.log(real_another_array)

// console.log(Array.isArray("Gaurav"))// ye check karega ki ye array hai ya nahi
// console.log(Array.from("Gaurav"))// ye string ko array me convert kar dega
//console.log(Array.from({name:"Gaurav"}))//intresting ye hai ki yahan par empty array return hoga kyun ki yahan isko batana parega ki keys ka array banana hai ya values ka array banana hai

let score1=100;
let score2=200;
let score3=300;
console.log(Array.of(score1,score2,score3))// ye array of method hai ye array me values ko add kar dega