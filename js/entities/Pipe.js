import { PIPE_WIDTH, PIPE_GAP, PIPE_SPEED, CANVAS_HEIGHT, GROUND_HEIGHT } from '../utils/Constants.js';

// Một cặp ống (ống trên + ống dưới) với khoảng hở ở giữa.
export class Pipe {
  // gapTop: toạ độ y của mép trên khoảng hở
  constructor(x, gapTop) {
    this.x = x;
    this.width = PIPE_WIDTH;
    this.gapTop = gapTop;
    this.gapBottom = gapTop + PIPE_GAP;
    this.passed = false; // đã được tính điểm chưa
  }

  update() {
    this.x -= PIPE_SPEED;
  }

  isOffScreen() {
    return this.x + this.width < 0;
  }

  // Trả về 2 hình chữ nhật va chạm: ống trên và ống dưới
  getBounds() {
    const groundTop = CANVAS_HEIGHT - GROUND_HEIGHT;
    return [
      { x: this.x, y: 0, width: this.width, height: this.gapTop },
      { x: this.x, y: this.gapBottom, width: this.width, height: groundTop - this.gapBottom },
    ];
  }

  draw(ctx, image) {
    const [top, bottom] = this.getBounds();

    if (!image) {
      ctx.fillStyle = '#4caf50';
      ctx.fillRect(top.x, top.y, top.width, top.height);
      ctx.fillRect(bottom.x, bottom.y, bottom.width, bottom.height);
      return;
    }

    // Ống dưới: phần đầu (nắp) của ảnh nằm ở mép trên
    ctx.drawImage(image, 0, 0, this.width, bottom.height,
                  bottom.x, bottom.y, this.width, bottom.height);

    // Ống trên: lật dọc ảnh để nắp nằm ở mép dưới
    ctx.save();
    ctx.translate(top.x, top.height);
    ctx.scale(1, -1);
    ctx.drawImage(image, 0, 0, this.width, top.height,
                  0, 0, this.width, top.height);
    ctx.restore();
  }
}
