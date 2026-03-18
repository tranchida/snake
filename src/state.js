export class GameState {
    constructor() {
        this.score = 0;
        this.level = 1;
        this.highScore = parseInt(localStorage.getItem('snakeHighScore')) || 0;
        this.isGameOver = false;
        this.isRunning = false;
        this.doublePoints = false;
        this.isSlowed = false;
        this.bonusTimers = {
            doublePoints: 0,
            slow: 0
        };
    }

    reset() {
        this.score = 0;
        this.level = 1;
        this.isGameOver = false;
        this.doublePoints = false;
        this.isSlowed = false;
        this.bonusTimers = {
            doublePoints: 0,
            slow: 0
        };
    }

    addScore(points) {
        const multipliedPoints = this.doublePoints ? points * 2 : points;
        this.score += multipliedPoints;
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('snakeHighScore', this.highScore);
        }
    }

    nextLevel() {
        this.level++;
    }

    updateTimers(deltaTime) {
        if (this.bonusTimers.doublePoints > 0) {
            this.bonusTimers.doublePoints -= deltaTime;
            if (this.bonusTimers.doublePoints <= 0) {
                this.doublePoints = false;
                this.bonusTimers.doublePoints = 0;
            }
        }
        if (this.bonusTimers.slow > 0) {
            this.bonusTimers.slow -= deltaTime;
            if (this.bonusTimers.slow <= 0) {
                this.isSlowed = false;
                this.bonusTimers.slow = 0;
            }
        }
    }
}
