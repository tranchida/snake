import { GRID_SIZE } from './constants.js';

export class EntityManager {
    constructor(width, height) {
        this.width = width / GRID_SIZE;
        this.height = height / GRID_SIZE;
        this.food = null;
        this.obstacles = [];
    }

    generateFood(snakeBody) {
        let newFood;
        while (true) {
            const r = Math.random();
            let type = 'RED';
            if (r > 0.9) type = 'GOLD';
            else if (r > 0.8) type = 'STAR';

            newFood = {
                x: Math.floor(Math.random() * this.width),
                y: Math.floor(Math.random() * this.height),
                type: type
            };
            
            // Check if food is on snake or obstacles
            const onSnake = snakeBody.some(part => part.x === newFood.x && part.y === newFood.y);
            const onObstacle = this.obstacles.some(obs => obs.x === newFood.x && obs.y === newFood.y);
            
            if (!onSnake && !onObstacle) break;
        }
        this.food = newFood;
    }

    addObstacles(count, snakeBody) {
        for (let i = 0; i < count; i++) {
            let obs;
            while (true) {
                obs = {
                    x: Math.floor(Math.random() * this.width),
                    y: Math.floor(Math.random() * this.height)
                };
                const onSnake = snakeBody.some(part => part.x === obs.x && part.y === obs.y);
                const nearHead = Math.abs(obs.x - snakeBody[0].x) < 3 && Math.abs(obs.y - snakeBody[0].y) < 3;
                if (!onSnake && !nearHead) break;
            }
            this.obstacles.push(obs);
        }
    }

    reset() {
        this.obstacles = [];
        this.food = null;
    }
}
