// Gom mọi kiểu điều khiển (phím Space/ArrowUp, chuột, chạm) về một hành động duy nhất.
export class InputManager {
  constructor(canvas, onAction) {
    this.onAction = onAction;

    window.addEventListener('keydown', (event) => {
      if (event.code === 'Space' || event.code === 'ArrowUp') {
        event.preventDefault();
        if (!event.repeat) this.onAction();
      }
    });

    // pointerdown bao phủ cả chuột lẫn cảm ứng
    canvas.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      this.onAction();
    });
  }
}
