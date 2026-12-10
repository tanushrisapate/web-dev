//Immediately Invoked Function Expressions (IIFE)
//fast connection generate krne ke liye ye use hota hai 
// global scopes se pollution hoit hai toh jo variable hai uss pollution ko hatane ke liye hame ye use krte hai 

(function hehe() {
  //named iife
  console.log(`DB CONNECTED`);
})(); //; ye code ko nhi pata kaha rukna hai issiliye ; imp

((name) => {
  console.log(`DB CONNECTED TWO ${name}`)
})("tanu");
//ye bina kisi call ke aapne aap execute hogaya  