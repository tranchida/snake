import { GRID_SIZE, COLORS } from './constants.js';

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    clear() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw subtle grid
        this.ctx.strokeStyle = '#111';
        for (let i = 0; i < this.canvas.width; i += GRID_SIZE) {
            this.ctx.beginPath(); this.ctx.moveTo(i, 0); this.ctx.lineTo(i, this.canvas.height); this.ctx.stroke();
        }
        for (let i = 0; i < this.canvas.height; i += GRID_SIZE) {
            this.ctx.beginPath(); this.ctx.moveTo(0, i); this.ctx.lineTo(this.canvas.width, i); this.ctx.stroke();
        }
    }

    drawSnake(snake) {
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = COLORS.SNAKE;
        this.ctx.fillStyle = COLORS.SNAKE;
        
        snake.body.forEach((part, index) => {
            const size = index === 0 ? GRID_SIZE : GRID_SIZE - 2;
            const offset = index === 0 ? 0 : 1;
            this.ctx.fillRect(part.x * GRID_SIZE + offset, part.y * GRID_SIZE + offset, size, size);
        });
        this.ctx.shadowBlur = 0;
    }

    drawEntities(entities) {
        if (entities.food) {
            this.ctx.shadowBlur = 15;
            if (entities.food.type === 'GOLD') {
                this.ctx.shadowColor = COLORS.FOOD_GOLD;
            } else if (entities.food.type === 'STAR') {
                this.ctx.shadowColor = COLORS.FOOD_STAR;
            } else {
                this.ctx.shadowColor = COLORS.FOOD_RED;
            }
            this.ctx.fillStyle = this.ctx.shadowColor;
            this.ctx.beginPath();
            this.ctx.arc(entities.food.x * GRID_SIZE + GRID_SIZE/2, entities.food.y * GRID_SIZE + GRID_SIZE/2, GRID_SIZE/2.5, 0, Math.PI * 2);
            this.ctx.fill();
        }

        this.ctx.shadowBlur = 0;
        this.ctx.fillStyle = COLORS.OBSTACLE;
        entities.obstacles.forEach(obs => {
            this.ctx.fillRect(obs.x * GRID_SIZE + 2, obs.y * GRID_SIZE + 2, GRID_SIZE - 4, GRID_SIZE - 4);
        });
    }
}
