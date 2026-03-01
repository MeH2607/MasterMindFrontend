async function startGame() {
  const response = await fetch("http://localhost:8081/api/mastermind/start", {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Start failed: " + response.status);
  }

  return response.text(); // game state
}


async function sendGuess(guess) {
  const response = await fetch("http://localhost:8081/api/mastermind/guess", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guess }) // 👈 wrap in object
  });

  if (!response.ok) {
    throw new Error("Guess failed: " + response.status);
  }

  return response.text();
}

async function play(){
    try{
        const gameState = await startGame();
        console.log("Game started: ", gameState)

        const guessResult = await sendGuess(["BLUE", "BLUE", "BLUE", "BLUE"]);
        console.log("Guess result: ", guessResult);
    }
    catch(err){
        console.error("Error ", err)
    }
}

play();