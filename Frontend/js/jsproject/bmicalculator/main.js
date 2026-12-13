const form = document.querySelector('form')
// console.log(form)

form.addEventListener('submit' ,function(e) {
  e.preventDefault()

  const height = parseInt(document.querySelector('#height').value) //string ko interger for me krne ke liye parsint use kiya hai
  const weight = parseInt(document.querySelector('#weight').value)
  const results = document.querySelector('#results')
  
  if(height === '' || height<0 || isNaN(height)){
    results.innerHTML = `Please give a valid height ${height}`; 
  }
  else if(weight === '' || weight<0 || isNaN(weight)){
    results.innerHTML = `Please give a valid weight ${weight}`; 
  }
  else{
   const total = (weight / ((height*height)/10000)).toFixed(2);
   results.innerHTML = total // `<span>${total}</span>`
  }
})
