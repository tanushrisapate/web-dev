let a = 30 ;
const b = 4
if(true){
  let a = 10;
  const b = 20
  // var c = 60
  console.log(a)
  // function hello(){
  //   console.log("hello")
  // }
  // hello()

}
// hello()

// console.log(a);
// console.log(b); 
// console.log(c);

function one(){
  const username ="tanu"
  function two(){
    const username1 = "user"
    console.log(username)
  }
  // console.log(user)
  two()
}
// one()
// two()

addone(5) // issme bss function hai kahi bhi kabhi bhi call kr skte hai
function addone(num){
  return num+1
}

// addtwo(5) issme jo hai vo yek variable me function store hai toh ham isse pehele call ni kr skte 
let addtwo = function(num2){
  return num2+2
}
