// const tinderuser = new Object() //singleton

const tinderuser = {}
tinderuser.id = "1234a"
tinderuser.name="fairy"
tinderuser.loggedin = false

console.log(tinderuser)

const regularuser ={
  email : "user@gmail.com",
  fullname: {
    userfullname: {
      firstname: "user",
      lastname :"userlastname"
    }
  }
}

console.log(regularuser.fullname.userfullname);

const obj1 = {
  1:"a",
  2:"b"
}
const obj2 = {
  3:"a",
  4:"b"
}
// const obj3 = {
//   obj1,
//   obj2
// }
//const obj3 = Object.assign({},obj1,obj2)
const obj3 ={...obj1,...obj2}
console.log(obj3)


const users = [
  {

  },
  {

  },
  {
    id:1,
    email:"user.email"
  },
  {

  }
]

users[1].email
console.log(tinderuser)

console.log(Object.keys(tinderuser));
console.log(Object.values(tinderuser));

console.log(tinderuser.hasOwnProperty('loggedin'))

const course = {
  name:"js",
  price:"999",
  courseinstructor :"tanushri"
}

//course.courseinstructor

const {courseinstructor: instructor} =course
console.log(instructor); 
