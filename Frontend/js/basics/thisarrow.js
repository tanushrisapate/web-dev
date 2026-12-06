const user = {
  username : "tanu",
  price:122,
  welcomeMessage: function(){
    console.log(`welcome to our website ${this.username}`);
    console.log(this);
  }

}
// user.welcomeMessage()
// user.username ="sam"
// user.welcomeMessage()
// console.log(this);

// function hehe(){
//   let username ="tanushri"
//   console.log(this.username);//this bss object me kaam krta hai function me nhi 
// }
// hehe()

const arrow = () => {
  let username ="tanushri"
  console.log(this);
}

// arrow()

// const addtwo = (num1,num2) => {
//   return num1+num2
// }
// console.log(addtwo(1,2))

// const addtwo = (num1,num2) => num1+num2

// const addtwo = (num1,num2) => (num1+num2) //return nhi likhna padega

const addtwo = (num1,num2) => ({username: "tanu",id:101})
console.log(addtwo(1,2))

