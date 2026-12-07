import {
  CANVAS_WIDTH, CANVAS_HEIGHT, FIXED_STEP_MS, STATES, IMAGE_PATHS,
} from '../utils/Constants.js';
import { Bird } from '../entities/Bird.js';
import { Ground } from '../entities/Ground.js';
import { PipeManager } from '../managers/PipeManager.js';
import { CollisionManager } from '../managers/CollisionManager.js';
import { ScoreManager } from '../managers/ScoreManager.js';
import { InputManager } from '../managers/InputManager.js';
import { UIManager } from '../managers/UIManager.js';
import { AudioManager } from '../managers/AudioManager.js';
import { StorageManager } from '../managers/StorageManager.js';

// Điều phối toàn bộ game: vòng lặp, trạng thái, gọi các manager.
export class GameManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = CANVAS_WIDTH;
    this.canvas.height = CANVAS_HEIGHT;
    this.ctx = canvas.getContext('2d');

    this.images = {};
    this.state = STATES.READY;
    this.isNewRecord = false;
    this.gameOverTime = 0;

    // Entities
    this.bird = new Bird();
    this.ground = new Ground();

    // Managers
    this.pipeManager = new PipeManager();
    this.collisionManager = new CollisionManager();
    this.storageManager = new StorageManager();
    this.scoreManager = new ScoreManager(this.storageManager);
    this.audioManager = new AudioManager();
    this.uiManager = new UIManager();
    this.inputManager = new InputManager(canvas, () => this.handleAction());

    // Biến cho vòng lặp thời gian cố định
    this.lastTimestamp = 0;
    this.accumulator = 0;
  }

  async start() {
    await this.loadImages();
    requestAnimationFrame((t) => this.loop(t));
  }

  // Tải ảnh; ảnh lỗi -> null (entity tự vẽ hình dự phòng)
  loadImages() {
    const tasks = Object.entries(IMAGE_PATHS).map(([name, path]) => new Promise((resolve) => {
      const image = new Image();
      image.onload = () => { this.images[name] = image; resolve(); };
      image.onerror = () => { this.images[name] = null; resolve(); };
      image.src = path;
    }));
    return Promise.all(tasks);
  }

  // Một hành động duy nhất (Space / click / chạm), ý nghĩa tuỳ trạng thái
  handleAction() {
    if (this.state === STATES.READY) {
      this.state = STATES.PLAYING;
      this.flap();
    } else if (this.state === STATES.PLAYING) {
      this.flap();
    } else if (this.state === STATES.GAME_OVER) {
      // Chờ 500ms để tránh bấm nhầm khi vừa chết
      if (performance.now() - this.gameOverTime > 500) this.reset();
    }
  }

  flap() {
    this.bird.flap();
    this.audioManager.play('flap');
  }

  reset() {
    this.bird.reset();
    this.ground.reset();
    this.pipeManager.reset();
    this.scoreManager.reset();
    this.isNewRecord = false;
    this.state = STATES.READY;
  }

  gameOver() {
    this.state = STATES.GAME_OVER;
    this.gameOverTime = performance.now();
    this.isNewRecord = this.scoreManager.finalize();
    this.audioManager.play('hit');
  }

  loop(timestamp) {
    if (!this.lastTimestamp) this.lastTimestamp = timestamp;
    // Giới hạn 100ms để không "nhảy vọt" khi chuyển tab rồi quay lại
    this.accumulator += Math.min(timestamp - this.lastTimestamp, 100);
    this.lastTimestamp = timestamp;

    while (this.accumulator >= FIXED_STEP_MS) {
      this.update();
      this.accumulator -= FIXED_STEP_MS;
    }
    this.render();
    requestAnimationFrame((t) => this.loop(t));
  }

  update() {
    if (this.state === STATES.READY) {
      this.bird.idle();
      this.ground.update();
    } else if (this.state === STATES.PLAYING) {
      this.bird.update();
      this.ground.update();
      this.pipeManager.update();
      this.updateScore();

      if (this.collisionManager.check(this.bird, this.pipeManager.pipes, this.ground)) {
        this.gameOver();
      }
    } else if (this.state === STATES.GAME_OVER) {
      // Chim tiếp tục rơi xuống đất
      const groundTop = this.ground.y - this.bird.height;
      if (this.bird.y < groundTop) {
        this.bird.update();
        this.bird.y = Math.min(this.bird.y, groundTop);
      }
    }
  }

  // Cộng điểm khi chim bay qua hết một cặp ống
  updateScore() {
    for (const pipe of this.pipeManager.pipes) {
      if (!pipe.passed && pipe.x + pipe.width < this.bird.x) {
        pipe.passed = true;
        this.scoreManager.increment();
        this.audioManager.play('point');
      }
    }
  }

  render() {
    const ctx = this.ctx;
    if (this.images.background) {
      ctx.drawImage(this.images.background, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    } else {
      ctx.fillStyle = '#70c5ce';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    this.pipeManager.draw(ctx, this.images.pipe);
    this.ground.draw(ctx);
    this.bird.draw(ctx, this.images.bird);
    this.uiManager.draw(
      ctx, this.state, this.scoreManager.score,
      this.scoreManager.bestScore, this.isNewRecord,
    );
  }
}
