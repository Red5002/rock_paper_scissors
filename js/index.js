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

function getHumanChoice(){
    let humanChoice = prompt('Rock, Paper, Scissors? ').toLowerCase()
    return humanChoice
}

let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice){
    const human = humanChoice.toLowerCase()
    const computer = computerChoice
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

// playRound(getHumanChoice(), getComputerChoice())


export { getComputerChoice, getHumanChoice, playRound }
