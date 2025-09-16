let userscore=0;
let compscre=0;
let msg=document.querySelector("#msg");
let choices=document.querySelectorAll(".choice");
let comp=document.querySelector("#Comp-score");
let userS=document.querySelector("#user-score");
const genComputerCho=()=>{
    const option=["rock","paper","scissors"];
    const ranIdx=Math.floor(Math.random()*3);
    return option[ranIdx];
}
const drawGame=()=>{
     msg.innerText="game was draw! play again."
    msg.style.backgroundColor="#081b31";
}
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        msg.innerText=`You win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        userscore++;
        userS.innerText=userscore;
        
    }else{
        msg.innerText=`You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
        compscre++;
        comp.innerText=compscre;
    }
}

const playGame=(userChoice)=>{
    const compChoice=genComputerCho();

    if(userChoice===compChoice){
       drawGame();
    }else{
     let userWin=true;
     if(userChoice==="rock"){
        userWin=compChoice==="paper" ? false : true;
     }else if(userChoice==="paper"){
        userWin=compChoice==="scissors" ? false : true;
     }else{
        userWin=compChoice==="rock" ? false : true;
     }
     showWinner(userWin,userChoice,compChoice)
    }
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})