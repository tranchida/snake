import { GRID_SIZE } from './constants.js';

export class Snake {
    constructor(x, y) {
        this.body = [{ x, y }];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.shouldGrow = false;
    }

    update() {
        this.direction = this.nextDirection;
        const head = this.body[0];
        const newHead = {
            x: head.x + this.direction.x,
            y: head.y + this.direction.y
        };

        this.body.unshift(newHead);
        if (!this.shouldGrow) {
            this.body.pop();
        } else {
            this.shouldGrow = false;
        }
    }

    changeDirection(newDir) {
        // Prevent 180 degree turns
        if (newDir.x !== -this.direction.x || newDir.y !== -this.direction.y) {
            this.nextDirection = newDir;
        }
    }

    grow() {
        this.shouldGrow = true;
    }

    checkCollision(width, height, obstacles) {
        const head = this.body[0];
        
        // Wall collision
        if (head.x < 0 || head.x >= width / GRID_SIZE || head.y < 0 || head.y >= height / GRID_SIZE) {
            return true;
        }

        // Self collision
        for (let i = 1; i < this.body.length; i++) {
            if (head.x === this.body[i].x && head.y === this.body[i].y) return true;
        }

        // Obstacle collision
        for (const obs of obstacles) {
            if (head.x === obs.x && head.y === obs.y) return true;
        }

        return false;
    }
}
