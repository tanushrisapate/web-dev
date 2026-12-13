
let val = parseInt(Math.random()*100+1);


const submit = document.querySelector('#subt');
const guessval = document.querySelector('#guessField');
const count = document.querySelector('.lastResult');
const guessslot = document.querySelector('.guesses');
const lowOrHi = document.querySelector('.lowOrHi');
const resultParas = document.querySelector('.resultParas');
const nGame = document.querySelector('#button');
const eGame = document.querySelector('#endGame');


const p = document.createElement('p')

let prevGuess =[]
let numGuess = 0

let playGame = true;

if(playGame){
  submit.addEventListener('click', function(e) {
     e.preventDefault()
     if(playGame){
      if(numGuess==10){
        endGame();
        return;
      }
      const guess = parseInt(guessval.value);
      console.log(guess);
      if(validateGuess(guess)){
        checkGuess(guess);
        displayGuess(guess);
        numGuess++;
        count.innerHTML = 10 - numGuess;
      }
     }
  });
}
function validateGuess(guess) {
  if(isNaN(guess)){
    alert('Please enter a valid number')
    return false;
  }
  if(guess<1 || guess>100){
     alert('Enter a number between 1 to 100');
     return false;
  }
  return true;
}

function checkGuess(guess) {
  if(guess===val){
    console.log('YAY!!! you got the number');
    lowOrHi.innerHTML = `YAY!!! you got the number ${guessval.value}`
    endGame();
  }
  else if(guess< val){
    console.log('The number is greater');
    lowOrHi.innerHTML = "The number is greater";
  }
  else{
    console.log('The number is lower')
    lowOrHi.innerHTML = "The number is smaller";
  }
  prevGuess.push(guess);
}

function displayGuess(guess) {
  guessslot.innerHTML = prevGuess.join(', ');
}

function newGame() {
  playGame = true;
  val = Math.floor(Math.random() * 100) + 1;
  prevGuess = [];
  numGuess = 0;
  guessval.value = "";
  guessslot.innerHTML = "";
  count.innerHTML = 10;
  lowOrHi.innerHTML = "";
}
function endGame() {
  playGame = false;
  guessval.disabled = true;
  submit.disabled = true;
}