import { Pipe } from '../entities/Pipe.js';
import {
  CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_HEIGHT,
  PIPE_GAP, PIPE_SPAWN_INTERVAL, PIPE_MIN_TOP,
} from '../utils/Constants.js';

// Tạo, cập nhật và xoá các cặp ống.
export class PipeManager {
  constructor() {
    this.pipes = [];
    this.frameCounter = 0;
  }

  reset() {
    this.pipes = [];
    this.frameCounter = 0;
  }

  spawn() {
    const groundTop = CANVAS_HEIGHT - GROUND_HEIGHT;
    const maxTop = groundTop - PIPE_GAP - PIPE_MIN_TOP;
    const gapTop = PIPE_MIN_TOP + Math.random() * (maxTop - PIPE_MIN_TOP);
    this.pipes.push(new Pipe(CANVAS_WIDTH, gapTop));
  }

  update() {
    if (this.frameCounter % PIPE_SPAWN_INTERVAL === 0) this.spawn();
    this.frameCounter++;

    for (const pipe of this.pipes) pipe.update();
    this.pipes = this.pipes.filter((pipe) => !pipe.isOffScreen());
  }

  draw(ctx, image) {
    for (const pipe of this.pipes) pipe.draw(ctx, image);
  }
}
