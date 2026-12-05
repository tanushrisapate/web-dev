

function saymyname() {
  console.log("H");
  console.log("t");
}
// saymyname()
// function addtwonumber(number1,number2){ //parameters
//   add = number1+number2;
//   console.log(add);
// }

function addtwonumber(number1,number2){ //parameters
  // let result = number1+number2;
  // return result

  return number1+number2
}
const result = addtwonumber(12,null) //arguments
// console.log("result: ",result)
function loginusermessage(username = "sam"){
  // if(username === undefined){
  //   console.log("please enter a username");
  //   return
  // }
  if(!username){
    console.log("please enter a username");
    return
  }
  return `${username} just logged in`
}

console.log(loginusermessage())

function calaculateshoppingCartPrice(val1,val2,...num1){
  return num1
}
console.log(calaculateshoppingCartPrice(20,30,67,68,50));

const user = {
  name: "username",
  prices:199
}

function handleObject(anyobject){
  console.log(`Username is ${anyobject.name} and price is ${anyobject.price}`)
}
handleObject(user)

const mynewarr =[200,400,500]

function returnsecval(getArray){
  return getArray[1]
}
console.log(returnsecval(mynewarr))