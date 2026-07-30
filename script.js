name = 'josh'
console.log(name)

// CREATE a FUNCTION getComputerChoice.
//    SET ComputerChoice TO Math.RANDOM
//    SET ComputerChoice TO nearest whole number
// CALL FUNCTION

// CREATE a FUNCTION getHumanChoice
//    SET humanChoice TO PROMPT METHOD
// CALL FUNCTION
// DECLARE variable SCORE
// CREATE new humanScore and computerScore
// INITIALIZE the variables to 0

// CREATE FUNCTION playRound with parameter               humanChoice and computerChoice
//

 function getComputerChoice(){
    const computerChoice = Math.floor(Math.random()*10)  
    console.log(computerChoice)
   }
    function getHumanChoice(){
        const humanChoice = prompt('enter your choice:')
        console.log(humanChoice)
    } 

    let HumanScore = 0
    let ComputerScore = 0

function playRound(humanChoice,computerChoice){
}

function playGame(){
let Score = 0    
playRound(getComputerChoice(),getHumanChoice())
playRound(getComputerChoice(),getHumanChoice())
playRound(getComputerChoice(),getHumanChoice())
playRound(getComputerChoice(),getHumanChoice())
playRound(getComputerChoice(),getHumanChoice())
}
playGame()