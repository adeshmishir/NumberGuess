let randomNumber = parseInt(Math.random()*100+1);

 const submit=document.querySelector('#subt');
const userInput= document.querySelector('#guessField')
const guessSlot= document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult');
const loOrHi=document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')
const p = document.createElement('p');
let prevGuess = [];
let numGuess = 1;
let playGame = true;
if(playGame){
    submit.addEventListener('click',function(e){
        e.preventDefault();
        
        const guess = parseInt(userInput.value);
        console.log(guess);
        validateGuess(guess);
    });
}
function validateGuess(guess){
    if(isNaN(guess)){
        alert('please enter a valid number')
        userInput.value=''
    }
    else if(guess<1){
        alert('please enter a number more than 1')
          userInput.value=''
    }
    else if(guess>100){
        alert('please enter a number less than 100')
          userInput.value=''
    }
    else{
        if(numGuess===11){
            displayGuess(guess);
            displayMessage(`Game Over. Random number was ${randomNumber}`)
            endGame();
        }
        else{
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

function checkGuess(guess){
    if(guess===randomNumber){
        displayMessage(`You guessed it right `);
        endGame();
    }
    else if(guess<randomNumber){
        displayMessage(`Your number is Too low `);

    }
    else if(guess>randomNumber){
        displayMessage(`Your number is Too high `);
        
    }

}
function displayGuess(guess){
    userInput.value = ''
    numGuess++;
    guessSlot.innerHTML += `${guess}   `
    remaining.innerHTML = `${11-numGuess}`

}
function displayMessage(message){
loOrHi.innerHTML=`<h2>${message}</h2>`;
}
function endGame(){
 userInput.value='';
 userInput.setAttribute('disabled','');
//  p.classList.add('Button')
//  p.innerHTML= `<h2 id="newGame">New Game</h2>`;
//  startOver.appendChild(p);
 playGame=false;
 newGame();
}
function newGame(){
 const newGameButton = document.querySelector('#newGame')
 newGameButton.addEventListener('cilck',function(e){
    randomNumber = parseInt(Math.random()*100+1);
    prevGuess=  [];
    numGuess=1;
    guessSlot.innerHTML=''
     remaining.innerHTML = `${11-numGuess}`
     userInput.removeAttribute('disabled');
     startOver.removeChild(p);
    playGame=true;
 })
}