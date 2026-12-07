// Kiểm tra va chạm bằng hình chữ nhật (AABB: Axis-Aligned Bounding Box).
export class CollisionManager {
  static intersects(a, b) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  // Trả về true nếu chim chạm ống, đất hoặc bay quá trần
  check(bird, pipes, ground) {
    const birdBounds = bird.getBounds();

    if (CollisionManager.intersects(birdBounds, ground.getBounds())) return true;
    if (birdBounds.y < -20) return true;

    for (const pipe of pipes) {
      for (const rect of pipe.getBounds()) {
        if (CollisionManager.intersects(birdBounds, rect)) return true;
      }
    }
    return false;
  }
}
