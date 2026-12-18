class Heart {
    constructor(gameScreen) {
        this.gameScreen = gameScreen;
        this.left = Math.floor(Math.random() * 800 + 70);
        this.top = 0;
        this.width = 80;
        this.height = 80;

        this.element = document.createElement("img");
        this.element.src = "./images/heart.gif";

        this.box = [22, 4, 70, 90];

        this.element.style.position = "absolute";
        this.element.style.width = `${this.width}px`;
        this.element.style.height = `${this.height}px`;
        this.element.style.left = `${this.left}px`;
        this.element.style.top = `${this.top}px`;

        this.gameScreen.appendChild(this.element);
    }

    updatePosition() {
        this.element.style.left = `${this.left}px`;
        this.element.style.top = `${this.top}px`;
    }

    move() {
        // Move the heart down by 2px
        this.top += 2;
        this.updatePosition();
    }

    getHitBox() {
        const [left, top, right, bottom] = this.box;

        return {
            left: this.left + this.width * (left / 96),
            right: this.left + this.width * (right / 96),
            top: this.top + this.height * (top / 96),
            bottom: this.top + this.height * (bottom / 96)
        };
    }
}