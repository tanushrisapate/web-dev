const mynums = [1,2,3,4,5,6,7,8,9]

// const add = mynums.map( (num) => num+10)
//chaining

const newnums = mynums.map( (num) => num/2).map( (num) => num*2).filter( (num) => num>2)
console.log(newnums);