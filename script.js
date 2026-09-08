const RockBtn = document.querySelector('.rock-btn')
const PaperBtn = document.querySelector('.paper-btn')
const ScissorsBtn = document.querySelector('.scissors-btn')
const GamePage = document.querySelector('.game-page')
const Content = document.querySelector('#content')
const body = document.querySelector('body')



function Css(e, style) {
    for (property in style) {
        e.style[property] = style[property]
    }
}

let ReplayBtn = document.createElement('button')
ReplayBtn.id = 'replay-btn'
ReplayBtn.textContent = 'Replay'
Content.appendChild(ReplayBtn)
const Replay = document.querySelector('#replay-btn')

Replay.addEventListener('click', () => {
    location.reload()
})
let BackToHomeBtn = document.createElement('button')
BackToHomeBtn.textContent = "Back to home"
Content.appendChild(BackToHomeBtn)
Css(BackToHomeBtn,{
    backgroundColor: "gray",
    border: "none",
    borderRadius: "5px",
    padding: "10px",
    marginLeft: "10px",
    width: "200px",
    fontSize: "15px"

})

BackToHomeBtn.addEventListener('click', () => {
    window.location.assign('home/home.html')
})
function PlayGame() {
    let h1 = document.createElement('h1')
    let h2 = document.createElement('h2')
    let h3 = document.createElement('h3')
    let YourScore = 0
    let ComputerScore = 0
    let GameCount = 0
    h1.textContent = `Your score : ${YourScore}`
    h2.textContent = `Computer score : ${ComputerScore}`
    h3.textContent = `Game Count: ${GameCount}`

    Content.appendChild(h1)
    Content.appendChild(h2)
    Content.appendChild(h3)
    const options = ['rock', 'paper', 'scissors']

    function DeclearWinner() {
        if (GameCount === 5) {
            let rockBtn = document.querySelectorAll('.rock-btn')
            let paperBtn = document.querySelectorAll('.paper-btn')
            let scissorsBtn = document.querySelectorAll('.scissors-btn')
            let p = document.createElement('p')
            Content.appendChild(p)
             rockBtn.forEach((e)=>{
                e.disabled = 'True'
                e.style.cursor = "not-allowed"
            })
             paperBtn.forEach((e)=>{
                e.disabled = 'True'
                e.style.cursor = "not-allowed"
            })
             scissorsBtn.forEach((e)=>{
                e.disabled = 'True'
                e.style.cursor = "not-allowed"
            })
            
           
            if (YourScore > ComputerScore) {
                p.textContent += `you scored ${YourScore} and computer scored ${ComputerScore} you win🏆🏆🏆`
            } else if (YourScore === ComputerScore) {
                p.textContent += `you scored ${YourScore} and computer scored ${ComputerScore} tie Game 🥂🥂🥂`
            } else {
                p.textContent += `you scored ${YourScore} and computer scored ${ComputerScore} computer win🍾🍾🍾`
            }
            
        }

    }
    function Decidewinner() {
        RockBtn.addEventListener('click', () => {
            let ComputerChoice = options[Math.round(Math.random() * 2)]
            let HumanChoice = 'rock'
            let p = document.createElement('p')
            Content.appendChild(p)
            h3.textContent = `Game Count: ${GameCount += 1}`
           
            if (HumanChoice === 'rock' && ComputerChoice === 'paper') {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, you win👏👏👏`
                h1.textContent = `Your Score: ${YourScore += 5}`
            } else if (HumanChoice === 'rock' && ComputerChoice === 'scissors') {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, computer win 😔😔😔`
                h2.textContent = `Computer Score: ${ComputerScore += 5}`
            } else if (HumanChoice === ComputerChoice) {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, tie game 🤝🤝🤝`
            }
            else {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, computer win 😔😔😔`

            }

             if (GameCount === 5) {
                DeclearWinner()
            }

        })

        PaperBtn.addEventListener('click', () => {
            let ComputerChoice = options[Math.round(Math.random() * 2)]
            let HumanChoice = 'paper'
            let p = document.createElement('p')
            Content.appendChild(p)
            h3.textContent = `Game Count: ${GameCount += 1}`
            

            
            if (HumanChoice === 'paper' && ComputerChoice === 'scissors') {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, computer win 😔😔😔`
                h2.textContent = `Computer Score: ${ComputerScore += 5}`
            } else if (HumanChoice === 'paper' && ComputerChoice === 'rock') {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, you win 👏👏👏`
                h1.textContent = `Your Score: ${YourScore += 5}`
            } else if (HumanChoice === ComputerChoice) {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, tie game 🤝🤝🤝`
            }
            else {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, computer win 😔😔😔`

            }
             if (GameCount === 5) {
                DeclearWinner()
            }

        })

        ScissorsBtn.addEventListener('click', () => {
            let ComputerChoice = options[Math.round(Math.random() * 2)]
            let HumanChoice = 'scissors'
            let p = document.createElement('p')
            Content.appendChild(p)
            h3.textContent = `Game Count: ${GameCount += 1}`
            
            if (HumanChoice === 'scissors' && ComputerChoice === 'rock') {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, computer win 😔😔😔`
                h2.textContent = `Computer Score: ${ComputerScore += 5}`
            } else if (HumanChoice === 'scissors' && ComputerChoice === 'paper') {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, you win 👏👏👏`
                h1.textContent = `Your Score: ${YourScore += 5}`
            } else if (HumanChoice === ComputerChoice) {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, tie game 🤝🤝🤝`
            }
            else {
                p.textContent += `you choose ${HumanChoice} while computer choose ${ComputerChoice}, computer win 😔😔😔`

            }

        })
         if (GameCount === 5) {
                DeclearWinner()
            }

    }
    Decidewinner()


    Css(h1, {
        fontSize: '18px'

    })
    Css(h2, {
        fontSize: '18px'

    })
    Css(h3, {
        fontSize: '18px'

    })

}
PlayGame()





Css(GamePage, {
    display: 'flex',
    justifyContent: 'center',
    height: '100vh',
    fontFamily: 'cursive',
})
Css(RockBtn, {
    backgroundColor: "red",
    border: "none",
    borderRadius: "5px",
    padding: "10px",
    width: "100px",
    fontSize: "15px"
})
Css(PaperBtn, {
    backgroundColor: "blue",
    border: "none",
    borderRadius: "5px",
    padding: "10px",
    width: "100px",
    fontSize: "15px",
    color: "#ffff"
})
ScissorsBtn.setAttribute('style', "background-color : green; border:none;border-radius : 5px; padding : 10px; width:100px; font-size:15px; color:#ffff"
)
Css(Replay, {
    backgroundColor: "brown",
    border: "none",
    borderRadius: "5px",
    padding: "10px",
    marginLeft: "150px",
    width: "100px",
    fontSize: "15px",
    color: "white"

})

Css(Content,{
    marginTop: "100px"
})

