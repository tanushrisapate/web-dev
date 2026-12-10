const mynums = [1,2,3,4,5]

// const total = mynums.reduce(function (acc ,currval) {
//   console.log(`acc: ${acc} , currval: ${currval}`)
//   return acc+currval
// }, 0)

const total  = mynums.reduce( (acc,currval) => acc+ currval ,0)
console.log(total)

const shoppingcart = [
  {
    itemname: "js course",
    price: 1500
  },
  {
    itemname: "css",
    price: 999
  }
]

const pricetopay = shoppingcart.reduce ( (acc,item) => acc + item.price,0)
console.log(pricetopay)