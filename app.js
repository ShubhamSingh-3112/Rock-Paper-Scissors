let usersc = 0;
let compsc = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")
const us = document.querySelector("#userscore");
const cs = document.querySelector("#compscore");
const resetbutton = document.querySelector("#reset");

resetbutton.addEventListener("click",()=>{
    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#081b31";
    us.innerText=0;
    cs.innerText=0;
    usersc=0;
    compsc=0;
}
)

const drawgame = () =>{
    msg.innerText = "The Game was a draw";
    msg.style.backgroundColor = "#081b31";
}

const showWinners = (userchoice,compchoice,userwin) =>{
    if(userwin){
        usersc++;
        msg.innerText = `You win ${userchoice} beats ${compchoice}`
        msg.style.backgroundColor = "green";
        us.innerText = usersc;
    }
    else{
        compsc++;
        msg.innerText = `You lose ${compchoice} beats ${userchoice}`
        msg.style.backgroundColor = "red";
        cs.innerText = compsc;
    }
}

const compChoice = () =>{
    const options = ["rock","paper","scissors"];
    const choose = Math.floor(Math.random()*3);
    return options[choose];
}

const playGame = (userchoice) =>{
    let compchoice = compChoice();
    if(compchoice === userchoice)
    {
        drawgame();
    }
    else
    {
        let userwin = true;
        if(userchoice === 'rock')
        {
            userwin = compchoice === "paper" ? false : true;
        }
        else if(userchoice === 'paper')
        {
            userwin = compchoice === "scissors" ? false : true;
        }
        else
        {
            userwin = compchoice === "rock" ? false : true;
        }
        showWinners(userchoice,compchoice,userwin);
    }
}



choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    })
}
)