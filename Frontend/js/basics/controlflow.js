//if 

if(true){
}
if(2 == "2"){
  console.log("how")
}

//switch
const month =3;
switch (month){
  case 1:
    console.log("January")
    break;
  
  default:
    console.log("March")
    break;
}
const userEmail = "12a"
if(userEmail) {
  console.log("Got user email");
}
else{
  console.log("Dont have user email")
}

const emptyObj = {}
if(Object.keys(emptyObj).length === 0){
  console.log("Object is empty");
}

//nullish coalescing operator (??) : null undefined

let val1;
val1 = 5 ? console.log("yes"):console.log("no");
console.log(val1)
let val2;
// val2 = 5??10  // jab database se value aati toh vo 
val2 = null ?? 10 //null aayi hai toh saftey check krta hai 10 return krega
console.log(val2)