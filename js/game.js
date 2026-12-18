


class Game {
    constructor(){
        this.startScreen = document.getElementById('game-intro')
        this.gameContainer = document.getElementById('game-container')
        this.gameScreen = document.getElementById('game-screen')
        this.gameEndScreen = document.getElementById('Game-over')
        this.scoreDisplay = document.getElementById('score')
        this.livesDisplay = document.getElementById('lives')
        this.finalScoreDisplay = document.getElementById('final-score')
        this.gameOverSound = new Audio("./sound/santa-ho-ho-ho.wav")
        this.santa = new Santa(
            this.gameScreen,
            200,
            450,
            100,
            150,
            './images/christmas-quest-santa-run.gif'
        )
        this.height = 1000
        this.width = 1000
        this.obstacles = []
        this.score = 0
        this.lives = 3
        this.gameIsOver = false
        this.gameIntervalId
        this.gameLoopFrequency = Math.round(1000/60)
        this.score = 0;
        this.scoreIntervalId = null;
        this.maxObstacles = 1;
        this.secondsPlayed =0
        this.spawnObstacles = 1
        this.hitSound = new Audio("./sound/hit-splat.wav");
    }


    start (){
        
        this.gameScreen.style.height = `${this.height}px`;
        this.gameScreen.style.width = `${this.width}px`;
        this.startScreen.style.display = 'none';
        this.gameScreen.style.display = `block`
        this.gameEndScreen.style.display = 'none'
        this.gameContainer.style.display = 'block'
        this.scoreDisplay.textContent = this.score
        this.livesDisplay.textContent = this.lives
        document.body.style.overflow = "hidden"

        this.gameIntervalId = setInterval(() => {
            this.gameLoop()
        }, this.gameLoopFrequency)
        //repeatedly executes the function for score
        this.scoreIntervalId=setInterval(()=>{
            this.secondsPlayed++
            this.score++;
            this.scoreDisplay.textContent=this.score;
            if (this.secondsPlayed % 5 ===0 && this.maxObstacles < 50){
              //  this.maxObstacles += 4

             this.maxObstacles=Math.min(this.maxObstacles + 4, 60)
              this.spawnObstacles +=2

            }
    },1000);





    }
    gameLoop () {
        this.update()
        if (this.gameIsOver){
            clearInterval(this.gameIntervalId);
        }
    }

    update(){
        this.santa.move();
        // Check for collision and if an obstacle is still on the screen
        for (let i = 0; i < this.obstacles.length; i++) {
            const obstacle = this.obstacles[i];
            obstacle.move();

            // If Santa collides with an obstacle
            if (this.santa.didCollide(obstacle)) {
                // Remove the obstacle element from the DOM
                obstacle.element.remove();
                // Remove obstacle object from the array
                this.obstacles.splice(i, 1);
                // Reduce player's lives by 1
                this.lives--;
                this.livesDisplay.textContent = this.lives;
                this.hitSound.play()
                if(this.lives<=0){
                    this.endGame();
                    return;
                }
                // Update the counter variable to account for the removed obstacle
                i--;
            } // If the obstacle is off the screen (at the bottom)
            else if (obstacle.top > this.height) {
                // Increase the score by 1
                this.score++;
                this.scoreDisplay.textContent = this.score;
                // Remove the obstacle from the DOM
                obstacle.element.remove();
                // Remove obstacle object from the array
                this.obstacles.splice(i, 1);
                // Update the counter variable to account for the removed obstacle
                i--;
            }
        }

        // If the lives are 0, end the game
        if (this.lives === 0) {
            this.endGame();
            return;
        }

        // Create a new obstacle based on a random probability
        // when there is no other obstacles on the screen


        // if (Math.random() > 0.98 && this.obstacles.length <21) {

        //     this.obstacles.push(new Obstacle(this.gameScreen));
        // }

        let randomNumber = Math.random() * 100
           if (randomNumber < this.spawnObstacles &&
            this.obstacles.length < this.maxObstacles) {
            this.obstacles.push(new Obstacle(this.gameScreen));
            }


    }

    endGame() {
        //stops the code from increasing after game over
        clearInterval(this.scoreIntervalId);
        this.santa.element.remove()
        this.obstacles.forEach(obstacle => {
            obstacle.element.remove()
        })
        this.obstacles = []
        this.gameIsOver = true
        this.gameScreen.style.display = 'none'
        this.gameContainer.style.display = 'none'
        this.finalScoreDisplay.textContent = this.score
        this.gameEndScreen.style.display = 'block'
        this.gameOverSound.play()
    }



}