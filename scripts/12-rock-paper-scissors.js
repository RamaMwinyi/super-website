const score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
 };
   
 updateScoreElement(); 

let isAutoPlaying = false;
let intervalId;

function autoPlay(){
  if(!isAutoPlaying){
    intervalId = setInterval(() => {
      let playerMove = pickComputerMove()
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
  }
  else {
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
  
}; 


 document.querySelector('.js-rock-button')
  .addEventListener('click',()=>{
  playGame('Rock')
 })

 document.querySelector('.js-paper-button')
  .addEventListener('click',()=>{
  playGame('Paper')
 })

 document.querySelector('.js-scissors-button')
 .addEventListener('click',()=>{
 playGame('Scissors')
})

document.body.addEventListener('keydown',(event)=>{
  if(event.key=== 'ArrowLeft'){
    playGame('Rock');
  }
  else if(event.key === 'ArrowDown'){
    playGame('Paper')
  }
  else if(event.key === 'ArrowRight'){
    playGame('Scissors')
  }
  else{
    console.log(event.key)
  }
})

function resetScore(){
  score.wins = 0;
  score.losses= 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScoreElement(); 
}

document.querySelector('.js-reset-button')
  .addEventListener('click',()=>{
    resetScore();
  })

document.body.addEventListener('keydown',(event)=>{
    if(event.key === 'Delete'){
      resetScore();
    }
  })

document.body.addEventListener('keydown',(event)=>{
  if(event.key === 'Enter'){
    autoPlay();
  }
})

document.querySelector('.js-auto-play-button')
  .addEventListener('click',()=>{
    autoPlay();
  })
// when varible is created ouutside the code is called global variable

    function playGame(playerMove){
      const computerMove = pickComputerMove();

      
        
      let result = '';

      if (playerMove === 'Scissors'){
        if (computerMove === 'Rock') {
        result = 'You Lose';
        } else if (computerMove === 'Paper'){
        result ='You Win';
        } else if(computerMove === 'Scissors'){
        result = 'Tie';
        }

      }
      else if (playerMove === 'Rock'){
        if (computerMove === 'Rock') {
        result = 'Tie';
        } else if (computerMove === 'Paper'){
          result ='You Lose';
        } else if(computerMove === 'Scissors'){
          result = 'You Win';
        }
        
      }
      else if (playerMove === 'Paper'){
        if (computerMove === 'Rock') {
          result = 'You Win';
        } else if (computerMove === 'Paper'){
         result ='Tie';
        } else if(computerMove === 'Scissors'){
         result = 'You Lose';
        }
      }

      if(result === 'You Win'){
        score.wins ++;
      }
      else if(result === 'You Lose'){
        score.losses ++;
      }
      else if(result === 'Tie'){
        score.ties ++;
      }

      localStorage.setItem('score',JSON.stringify(score));//localStorage only supports strings    
      
      updateScoreElement();
      
        //console.log(computerMove);
        document.querySelector('.js-result')
          .innerHTML = result;

        document.querySelector('.js-moves')
          .innerHTML = ` You
    <img src="images/${playerMove}-emoji.png" class="move-icon" alt="">
    <img src="images/${computerMove}-emoji.png" class="move-icon" alt="">
    Computer`;
            
      
    }

     function updateScoreElement(){
      document.querySelector('.js-score')
        .innerHTML =` Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`
     } 

     function updateResultElement(){
      document.querySelector('.js-result')
        .innerHTML 
     }
    
       
    function pickComputerMove(){

       const randomNumber = Math.random();
       let computerMove = '';

        if(randomNumber >= 0 && randomNumber <= 1/3){
          computerMove = ('Rock');
        }
        else if (randomNumber >= 1/3 && randomNumber <= 2/3){
          computerMove = ('Paper');
        } 
        else if(randomNumber >= 2/3 && randomNumber <=1){
          computerMove = ('Scissors');
        }
      return computerMove;
    }