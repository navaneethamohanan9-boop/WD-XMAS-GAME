class Obstacle {
  constructor(gameScreen) {
    this.gameScreen = gameScreen;
    this.left = Math.floor(Math.random() * 800 + 70);
    this.top = 0;
    this.width = 100;
    this.height = 100;
    this.element = document.createElement("img");

    const obstacleImgs = [{
        src: './images/obstacle-cupcake.gif',
        box: [22, 4, 70, 90]
      },
      {
        src: './images/obstacle-gift-box.gif',
        box: [22, 4, 70, 90]
      },
      {
        src: './images/obstacle-stocking.gif',
        box: [22, 4, 70, 90]
      },
            {
        src: './images/obstacle-candy-cane.gif',
        box: [22, 4, 70, 90]
      },
      {
        src: './images/obstacle-gingerbread.gif',
        box: [22, 4, 70, 90]
      },
      
    
    ]

    const pickedImage = obstacleImgs[Math.floor(Math.random() * obstacleImgs.length)]

    this.element.src = pickedImage.src
    this.box = pickedImage.box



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
  getHitBox() {
    const [left, top, right, bottom] = this.box
    return {
      left: this.left + this.width * (left / 96),
      right: this.left + this.width * (right / 96),
      top: this.top + this.height * (top / 96),
      bottom: this.top + this.height * (bottom / 96)
    }
  }
}