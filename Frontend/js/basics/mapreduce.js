// const coding = ["js","cpp","java","python"]

// const element = coding.forEach( (item) => {
//   // console.log(item);
//   return item
// })
// console.log(element)

const mynums = [1,2,3,4,5,6,7,8,9]

// const newnums = mynums.filter( (num) => {
//   return num>4
// })

// const newnums = []
// mynums.forEach( (num) => {
//   if(num>4){
//     newnums.push(num)
//   }
// } )
// console.log(newnums)

const books = [
  { title: 'Book1' ,genre: 'Action', publish:1981, edition:2004},
  { title: 'Book2' ,genre: 'Action2', publish:1976, edition:2001}
]

const userBooks = books.filter( (bk) => bk.genre === 'Action')
console.log(userBooks)
