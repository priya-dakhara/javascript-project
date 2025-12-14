  let userScore = 0;
  let compScore = 0; 

  const choices = document.querySelectorAll(".choice");
  const msg = document.querySelector("#msg");

  const userScorePara = document.querySelector("#user-score");
  const compScorePara = document.querySelector("#comp-score");


  const gencompchoice = () => {
    const options = ["rock", "paper", "scirssors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];   
  };
  
  const drawgame = () => {
    console.log("game was draw.");
    msg.innerText = "Game was draw. play again.";
    msg.style.backgroundColor = "#081b31";
  };

  const showwinner = (userwin, userchoice, compchoice) =>{
      if(userwin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `you win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
      }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `you lose. ${compchoice} beats  your ${userchoice}`;
        msg.style.backgroundColor = "red";
      }
  };
  
  const playgame = (userchoice) =>{
    console.log("user choice = ", userchoice);
    //gamerate computer choice
    const compchoice = gencompchoice(); 
    console.log("computer choice = ", compchoice);

    if(userchoice === compchoice){
      //draw game
      drawgame();
    }else{
      let userwin = true;
      if(userchoice === "rock"){
        // scissors, paper
        userwin = compchoice === "paper" ? false : true;
      }else if(userchoice === "paper"){
        //rock, scissors
        userwin = compchoice === "scissors" ? false : true;
      }else{
        //rock, paper
        userwin = compchoice === "rock" ? false : true;
      }
      showwinner(userwin, userchoice, compchoice);
    }
  };
  
  choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        // console.log("choice was clicked", userchoice);
        playgame(userchoice);
    });
  });