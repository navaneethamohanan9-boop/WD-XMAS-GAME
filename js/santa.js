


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

    didCollide(obstacle) {
        const santaRect = this.element.getBoundingClientRect()
        const obstacleRect = obstacle.element.getBoundingClientRect()
        if (
            santaRect.left < obstacleRect.right &&
            santaRect.right > obstacleRect.left &&
            santaRect.top < obstacleRect.bottom &&
            santaRect.bottom > obstacleRect.top
        ) {
            return true;
        } else {
            return false;
        }
    }

}
