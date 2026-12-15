window.onload = function () {
  const startButton = document.getElementById("start-button");
  const restartButton = document.getElementById("restart-button");

  const gameContainer = document.getElementById("game-container");
  const gameOver = document.getElementById("Game-over");

  gameContainer.style.display = "none";
  gameOver.style.display = "none";


  startButton.addEventListener("click", function () {
     gameContainer.style.display = "block";
     gameOver.style.display = "none";
    startGame();
  });


  function startGame() {
    console.log("start game");
    game = new Game()
    game.start()
  }


  function handleKeyDown(event) {

    if (event.key === 'ArrowLeft') {
      game.santa.directionX = -10
    }
    else if (event.key === 'ArrowRight') {
      game.santa.directionX = 10
    }
    else if (event.key === 'ArrowUp') {
      game.santa.directionY = -10
    }
    else if (event.key === 'ArrowDown') {
      game.santa.directionY = 10

    }
  }

  function handleKeyUp(event) {
    if (event.key === 'ArrowLeft') {
      game.santa.directionX = 0
    }
    else if (event.key === 'ArrowRight') {
      game.santa.directionX = 0
    }
    else if (event.key === 'ArrowUp') {
      game.santa.directionY = 0
    }
    else if (event.key === 'ArrowDown') {
      game.santa.directionY = 0

    }

  }
  window.addEventListener('keydown', (e) => handleKeyDown(e))
  window.addEventListener('keyup', (e) => handleKeyUp(e))
};
