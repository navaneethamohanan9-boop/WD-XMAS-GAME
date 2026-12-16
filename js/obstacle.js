class Obstacle {
  constructor(gameScreen) {
    this.gameScreen = gameScreen;
    this.left = Math.floor(Math.random() * 800 + 70);
    this.top = 0;
    this.width = 100;
    this.height = 100;
    this.element = document.createElement("img");

    // this.element.src = "./images/obstacle-cupcake.gif";
    const obstacleImg = ["./images/obstacle-cupcake.gif", "./images/obstacle-gift-box.gif", "./images/obstacle-stocking.gif"]
    //this.element.src = obstacleImg


      for (let i = 0; i < obstacleImg.length; i++){
        let randomIndex = Math.floor(Math.random()*obstacleImg.length)
        this.element.src = obstacleImg[randomIndex]
      }
    


    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;

    this.gameScreen.appendChild(this.element);
  }

  updatePosition() {
    // Update the obstacle's position based on the properties left and top
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
  }

  move() {
    // Move the obstacle down by 3px
    this.top += 3;
    // Update the obstacle's position on the screen
    this.updatePosition();
  }
}