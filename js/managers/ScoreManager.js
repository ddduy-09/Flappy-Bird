// Quản lý điểm hiện tại và điểm cao nhất.
export class ScoreManager {
  constructor(storageManager) {
    this.storage = storageManager;
    this.score = 0;
    this.bestScore = this.storage.getBestScore();
  }

  reset() {
    this.score = 0;
  }

  increment() {
    this.score++;
  }

  // Gọi khi game kết thúc; trả về true nếu phá kỷ lục
  finalize() {
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      this.storage.saveBestScore(this.bestScore);
      return true;
    }
    return false;
  }
}
