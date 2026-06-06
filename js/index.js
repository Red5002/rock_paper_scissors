function getComputerChoice(){
    const range = [1,2,3]
    const randomIndex = Math.floor(Math.random() * 3)
    const finalValue = range[randomIndex]

    let computerChoice = ''
    if (finalValue === 1){
        computerChoice = 'rock'
    }else if( finalValue === 2){
        computerChoice = 'scissors'
    }else if( finalValue === 3){
        computerChoice = 'paper'
    }else{
        return undefined
    }

    return computerChoice
}

function getHumanChoice(question){
    let humanChoice = prompt(question).toLowerCase()
    return humanChoice
}

let humanScore = 0
let computerScore = 0

function playRound(humanChoice){
    const human = humanChoice.toLowerCase()
    const computer = getComputerChoice()
  if(human === 'rock' && computer === 'scissors'){
    humanScore += 1
    return 'player wins'
  }else if(human === 'paper' && computer === 'rock'){
    humanScore += 1
    return 'player wins'
  }else if(human === 'scissors' && computer === 'paper'){
    humanScore += 1
    return 'player wins'
  }else if(human === computer){
    return 'tie game'
  }else{
    computerScore += 1
    return 'computer wins'
  }
}

async function playGame(){
  let roundsPlayed = 0 
  const ROUNDS_PER_SET = 5

  while(true){
    while(roundsPlayed < ROUNDS_PER_SET){
      const playerInput = await getHumanChoice('rock,paper,scissors or q to quit')

      if(playerInput === 'q'){
        console.log('Thanks for playing.')
        return
      }

      console.log(playRound(playerInput))
      roundsPlayed++
    }
    const answer = await getHumanChoice('play another 5 round(y/n)')
    if(answer === 'y'){
      console.log('THanks for playing.')
      return
    }

    roundsPlayed = 0
  }
}

playGame()

export { getComputerChoice, getHumanChoice, playRound }
