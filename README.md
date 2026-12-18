<p align="center">
  <img src="images/Game-logo.png" alt="Christmas Run" width="500">
</p>

# Christmas Run

Christmas Run is a christmas themed 2D scroller in which you are controlling a jogging santa to level up on his cardio ❤️ VS the evil diabetes dopamine hits 🍭 that are getting in the way of his christmas run workout!

## Play the game

**[Play Christmas Run](https://sserialexperimentss.github.io/WD-XMAS-GAME/)**

## How to play

<img src="images/christmas-quest-arrow-keys.gif" alt="key controls" width="120">

- left click **PRESS TO START** to begin.
- use keyboard arrow keys to move.
- dodge all the sugared sweets on your way.
- every hit will take 1 life out of santa.
- each second longer you run the higher score you get!
- each time you collect a heart you gain +1up life!
- the longer you run the more obstacles will occur to make it more difficult. 
- once your lives are at 0 you may retry for a higher score!

## Features

- original pixel art and sound effects.
- raandomized obstacle generation and increasing difficulty.
- on display score and lives while playing.
- background music and 8bit chiptune sound effects.
- 3 screens: intro, gameplay and game over.

## Built with

- HTML5
- CSS
- JavaScript (ES5/ES6 + DOM)
- Git + GitHub
- GitHub Pages

## Run locally

Clone the repo:

```bash
git clone https://github.com/sserialexperimentss/WD-XMAS-GAME.git
cd WD-XMAS-GAME
```

open that folder in your VS Code and right click `index.html` and run it with Live Server extension. 
game will run in your browser and dont require any additional packages/imports of any kind.

## Project structure

```text
WD-XMAS-GAME/
├── index.html
├── js/
│   ├── game.js       # the main game loop, the score, the difficulty and end screen
│   ├── santa.js      # player movement and collision detection
│   ├── obstacle.js   # obstacles, random sprites and movement
│   ├── heart.js      # gain additional life feature
│   └── script.js     # start, restart and keyboard controls
├── styles/           # layout, styling and font
├── images/           # artwork
└── sound/            # music and sound effects
```

## Team credits

created by WebDev crew in the cozy breakout room #5 @ironhack:

- [Dennis](https://github.com/sserialexperimentss)
- [Navaneetha](https://github.com/navaneethamohanan9-boop)
- under guidance and supervision of [Yacine](https://github.com/Chojiu15)

[Original project planning board](https://github.com/user-attachments/assets/f9238b50-afcd-4162-96a5-b485e092f0c0)

game is using Pixelify Sans font, distributed under the [SIL Open Font License](styles/PixelifySans-OFL.txt).
and the amazing background music by [8-Bit Universe · George Michael](https://www.youtube.com/watch?v=SpbqydTHAKE)
