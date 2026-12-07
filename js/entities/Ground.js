import { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_HEIGHT, PIPE_SPEED } from '../utils/Constants.js';

export class Ground {
  constructor() {
    this.y = CANVAS_HEIGHT - GROUND_HEIGHT;
    this.height = GROUND_HEIGHT;
    this.offset = 0;
  }

  reset() {
    this.offset = 0;
  }

  update() {
    this.offset = (this.offset + PIPE_SPEED) % 24;
  }

  getBounds() {
    return { x: 0, y: this.y, width: CANVAS_WIDTH, height: this.height };
  }

  draw(ctx) {
    ctx.fillStyle = '#ded895';
    ctx.fillRect(0, this.y, CANVAS_WIDTH, this.height);
    ctx.fillStyle = '#73bf2e';
    ctx.fillRect(0, this.y, CANVAS_WIDTH, 14);

    // Sọc chéo di chuyển để tạo cảm giác đất trôi
    ctx.fillStyle = '#5da024';
    for (let x = -24 + (-this.offset); x < CANVAS_WIDTH + 24; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, this.y);
      ctx.lineTo(x + 12, this.y);
      ctx.lineTo(x + 24, this.y + 14);
      ctx.lineTo(x + 12, this.y + 14);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#543847';
    ctx.fillRect(0, this.y, CANVAS_WIDTH, 2);
  }
}
