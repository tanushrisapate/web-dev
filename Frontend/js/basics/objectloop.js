const myObject = {
  js : 'javascript',
  py : 'python'
}

for(const key in myObject){
  console.log(`${key} shortcut is for ${myObject[key]}`);
}
const coding = ["js","cpp","java","js"]

// coding.forEach(function(val){
//   console.log(val)
// })

// coding.forEach((val) => {
//   console.log(val)
// })

// function printme(item){
//   console.log(item);
// }
// coding.forEach(printme)
 
// coding.forEach( (item,index,arr) => {
//   console.log(item,index,arr)
// })

const myCoding = [
  {
    languageName: "js1",
    hehe: "hehe1"
  },
  {
    languageName: "js2",
    hehe: "hehe2"
  },
  {
    languageName: "js3",
    hehe: "hehe4"
  }
]

myCoding.forEach((item) => {
  console.log(item.languageName);
})