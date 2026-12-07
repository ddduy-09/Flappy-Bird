import {
  BIRD_X, BIRD_WIDTH, BIRD_HEIGHT, BIRD_HITBOX_SHRINK,
  GRAVITY, FLAP_STRENGTH, MAX_FALL_SPEED, CANVAS_HEIGHT,
} from '../utils/Constants.js';

export class Bird {
  constructor() {
    this.x = BIRD_X;
    this.width = BIRD_WIDTH;
    this.height = BIRD_HEIGHT;
    this.reset();
  }

  reset() {
    this.y = CANVAS_HEIGHT / 2 - 40;
    this.velocity = 0;
    this.rotation = 0;
    this.idleTime = 0;
  }

  // Trạng thái chờ: chim nhấp nhô lên xuống
  idle() {
    this.idleTime += 0.1;
    this.y = CANVAS_HEIGHT / 2 - 40 + Math.sin(this.idleTime) * 6;
  }

  flap() {
    this.velocity = FLAP_STRENGTH;
  }

  update() {
    this.velocity = Math.min(this.velocity + GRAVITY, MAX_FALL_SPEED);
    this.y += this.velocity;
    // Chim chúi đầu xuống khi rơi, ngẩng lên khi bay
    this.rotation = Math.max(-0.5, Math.min(this.velocity * 0.07, 1.2));
  }

  // Hình chữ nhật va chạm (nhỏ hơn hình vẽ một chút)
  getBounds() {
    return {
      x: this.x + BIRD_HITBOX_SHRINK,
      y: this.y + BIRD_HITBOX_SHRINK,
      width: this.width - BIRD_HITBOX_SHRINK * 2,
      height: this.height - BIRD_HITBOX_SHRINK * 2,
    };
  }

  draw(ctx, image) {
    ctx.save();
    ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
    ctx.rotate(this.rotation);
    if (image) {
      ctx.drawImage(image, -this.width / 2, -this.height / 2, this.width, this.height);
    } else {
      // Phương án dự phòng khi không tải được ảnh
      ctx.fillStyle = '#f7d51d';
      ctx.beginPath();
      ctx.ellipse(0, 0, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
