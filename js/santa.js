class Santa {
    constructor(gameScreen, left, top, width, height, imageSource) {
        this.gameScreen = gameScreen
        this.left = left
        this.top = top
        this.width = width
        this.height = height
        this.directionX = 0
        this.directionY = 0
        this.element = document.createElement('img')

        this.element.src = imageSource
        this.element.style.position = 'absolute'
        this.element.style.width = `${this.width}px`
        this.element.style.height = `${this.height}px`
        this.element.style.top = `${this.top}px`
        this.element.style.left = `${this.left}px`
        this.gameScreen.appendChild(this.element)
    }

    move() {
        this.left += this.directionX;
        this.top += this.directionY;

        if (this.left < 80) {
            this.left = 80;

        }
        if (this.left > 800) {
            this.left = 800;
        }
        if (this.top < 10) {
            this.top = 10;
        }

        // handles right hand side
        if (this.left > this.gameScreen.offsetWidth - this.width - 10) {
            this.left = this.gameScreen.offsetWidth - this.width - 10;
        }

        // handles bottom side
        if (this.top > this.gameScreen.offsetHeight - this.height - 10) {
            this.top = this.gameScreen.offsetHeight - this.height - 10;
        }
        // console.log(this.element.getBoundingClientRect())
        this.updatePosition()
    }

    updatePosition() {
        this.element.style.left = `${this.left}px`
        this.element.style.top = `${this.top}px`
    }

    getHitBox() {
        return {
            left: this.left + this.width * (8 / 96),
            right: this.left + this.width * (80 / 96),
            top: this.top + this.height * (12 / 128),
            bottom: this.top + this.height * (116 / 128)
        }
    }

    didCollide(obstacle) {
        const santaBox = this.getHitBox()
        const obstacleBox = obstacle.getHitBox()
        if (
            santaBox.left < obstacleBox.right &&
            santaBox.right > obstacleBox.left &&
            santaBox.top < obstacleBox.bottom &&
            santaBox.bottom > obstacleBox.top
        ) {
            return true;
        } else {
            return false;
        }
    }
    }
