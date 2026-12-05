//singleton
//object.create
//object literals

const mySym = Symbol["key1"]

const user = {
  name : "Tanushri",
  age : 20,
  location: "bhandara",
  email :"tanushrisapate@gmail.com",
  [mySym] : "mykey",
  lastloggin : false,
}

console.log(user.name)
console.log(user["name"])
console.log(user[mySym])

user.email = "heelooo@gmail.com"
//Object.freeze(user)
user.age = 19
console.log(user);

user.greetings = function(){
  console.log("heelo user");
}
user.greetings1 = function(){
  console.log(`heelo user, ${this.name}`);
}
console.log(user.greetings());
console.log(user.greetings1());
