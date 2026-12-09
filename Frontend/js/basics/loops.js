//for  
let array = [1,2,3,4,5,6,7]

for(let a = 0;a< array.length;a++){
  const element = array[a];
  console.log(element);
}


for (const element in array) {
  console.log(array[element])
}
//maps

const map = new Map()
map.set('IN',"India")
map.set('USA',"united states of America")
map.set(1,8)

console.log(map);
for(const [key,value] of map){
  console.log(key,'-',value);
}

const myObject = {
  game1:'NFS',
  game2: 'spiderman'
}
// for(const key of myObject){
//   console.log(key)
// }