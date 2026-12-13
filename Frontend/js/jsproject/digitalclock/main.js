const clock = document.getElementById('clock')
// const clock  = document .querySelector('clock')


// clock.innerHTML = date.toDateString() +' '+ date.toTimeString()

setInterval(function(){
  let date = new Date();
  // console.log(date.toLocaleTimeString());
  clock.innerHTML = date.toDateString()
},100)