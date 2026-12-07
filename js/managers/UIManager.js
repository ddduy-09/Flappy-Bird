import { CANVAS_WIDTH, CANVAS_HEIGHT, STATES } from '../utils/Constants.js';

// Vẽ giao diện (điểm, màn hình bắt đầu, màn hình kết thúc) lên canvas.
export class UIManager {
  draw(ctx, state, score, bestScore, isNewRecord) {
    if (state === STATES.READY) this.drawReady(ctx);
    else if (state === STATES.PLAYING) this.drawScore(ctx, score);
    else if (state === STATES.GAME_OVER) this.drawGameOver(ctx, score, bestScore, isNewRecord);
  }

  drawText(ctx, text, x, y, size, color = '#fff') {
    ctx.font = `bold ${size}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = Math.max(3, size / 8);
    ctx.strokeStyle = '#543847';
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  drawScore(ctx, score) {
    this.drawText(ctx, String(score), CANVAS_WIDTH / 2, 90, 52);
  }

  drawReady(ctx) {
    this.drawText(ctx, 'FLAPPY BIRD', CANVAS_WIDTH / 2, 170, 42, '#f7d51d');
    this.drawText(ctx, 'Nhấn Space / Click để bắt đầu', CANVAS_WIDTH / 2, 380, 18);
  }

  drawGameOver(ctx, score, bestScore, isNewRecord) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    this.drawText(ctx, 'GAME OVER', CANVAS_WIDTH / 2, 190, 42, '#ff6b4a');

    // Bảng điểm
    ctx.fillStyle = '#ded895';
    ctx.strokeStyle = '#543847';
    ctx.lineWidth = 4;
    ctx.fillRect(100, 230, 200, 120);
    ctx.strokeRect(100, 230, 200, 120);

    ctx.fillStyle = '#543847';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ĐIỂM', CANVAS_WIDTH / 2, 258);
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText(String(score), CANVAS_WIDTH / 2, 295);
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText(`CAO NHẤT: ${bestScore}${isNewRecord ? '  ★ MỚI' : ''}`, CANVAS_WIDTH / 2, 330);

    this.drawText(ctx, 'Nhấn Space / Click để chơi lại', CANVAS_WIDTH / 2, 400, 18);
  }
}
