import { CANVAS_WIDTH, CANVAS_HEIGHT, INITIAL_SPEED } from './constants.js';
import { GameState } from './state.js';
import { Snake } from './snake.js';
import { EntityManager } from './entities.js';
import { Renderer } from './renderer.js';

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        if (!this.canvas) {
            console.error('Canvas element not found!');
            return;
        }
        this.canvas.width = CANVAS_WIDTH;
        this.canvas.height = CANVAS_HEIGHT;
        
        this.state = new GameState();
        this.entities = new EntityManager(CANVAS_WIDTH, CANVAS_HEIGHT);
        this.renderer = new Renderer(this.canvas);
        this.snake = null;
        this.lastTime = 0;
        this.lastFrameTime = 0;
        this.speed = INITIAL_SPEED;

        this.setupInputs();
        this.updateHUD();
    }

    setupInputs() {
        window.addEventListener('keydown', (e) => {
            // Prevent scrolling with Space/Arrows
            if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
                e.preventDefault();
            }

            if (e.code === 'Space' || e.key === ' ') {
                if (!this.state.isRunning || this.state.isGameOver) {
                    console.log('Starting game...');
                    this.start();
                }
            }
            const dirs = {
                'ArrowUp': { x: 0, y: -1 }, 'KeyW': { x: 0, y: -1 },
                'ArrowDown': { x: 0, y: 1 }, 'KeyS': { x: 0, y: 1 },
                'ArrowLeft': { x: -1, y: 0 }, 'KeyA': { x: -1, y: 0 },
                'ArrowRight': { x: 1, y: 0 }, 'KeyD': { x: 1, y: 0 }
            };
            if (dirs[e.code] && this.snake) this.snake.changeDirection(dirs[e.code]);
        });
    }

    start() {
        this.state.reset();
        this.entities.reset();
        this.snake = new Snake(5, 10);
        this.entities.generateFood(this.snake.body);
        this.state.isRunning = true;
        this.state.isGameOver = false;
        this.speed = INITIAL_SPEED;
        
        document.getElementById('menu').classList.add('hidden');
        document.getElementById('game-over').classList.add('hidden');
        
        const now = performance.now();
        this.lastTime = now;
        this.lastFrameTime = now;
        requestAnimationFrame(this.loop.bind(this));
    }

    loop(time) {
        if (!this.state.isRunning || this.state.isGameOver) return;

        const frameDelta = time - this.lastFrameTime;
        this.lastFrameTime = time;
        this.state.updateTimers(frameDelta);

        const tickDelta = time - this.lastTime;
        const effectiveSpeed = this.state.isSlowed ? this.speed * 2 : this.speed;

        if (tickDelta >= effectiveSpeed) {
            this.update();
            this.lastTime = time;
        }

        this.draw();
        requestAnimationFrame(this.loop.bind(this));
    }

    update() {
        if (!this.snake) return;
        this.snake.update();

        if (this.snake.checkCollision(this.canvas.width, this.canvas.height, this.entities.obstacles)) {
            this.gameOver();
            return;
        }

        const head = this.snake.body[0];
        if (this.entities.food && head.x === this.entities.food.x && head.y === this.entities.food.y) {
            const foodType = this.entities.food.type;
            let points = 10;

            if (foodType === 'GOLD') {
                points = 50;
                this.state.isSlowed = true;
                this.state.bonusTimers.slow = 10000; // 10 seconds
            } else if (foodType === 'STAR') {
                points = 0; // The star only gives the double points bonus
                this.state.doublePoints = true;
                this.state.bonusTimers.doublePoints = 10000; // 10 seconds
            }

            this.state.addScore(points);
            this.snake.grow();
            this.entities.generateFood(this.snake.body);
            
            // Level up logic: exponential progression
            const nextLevelThreshold = 50 * Math.pow(2, this.state.level - 1);
            if (this.state.score >= nextLevelThreshold) {
                this.state.nextLevel();
                this.speed = Math.max(50, this.speed - 10);
                this.entities.addObstacles(2, this.snake.body);
            }
            this.updateHUD();
        }
    }

    draw() {
        this.renderer.clear();
        this.renderer.drawEntities(this.entities);
        if (this.snake) {
            this.renderer.drawSnake(this.snake);
        }
    }

    updateHUD() {
        const scoreEl = document.getElementById('score');
        const levelEl = document.getElementById('level');
        const highScoreEl = document.getElementById('high-score');
        
        if (scoreEl) scoreEl.innerText = this.state.score;
        if (levelEl) levelEl.innerText = this.state.level;
        if (highScoreEl) highScoreEl.innerText = this.state.highScore;
    }

    gameOver() {
        this.state.isGameOver = true;
        this.state.isRunning = false;
        const finalScoreEl = document.getElementById('final-score');
        if (finalScoreEl) finalScoreEl.innerText = this.state.score;
        const gameOverEl = document.getElementById('game-over');
        if (gameOverEl) gameOverEl.classList.remove('hidden');
    }
}

new Game();
