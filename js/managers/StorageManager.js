import { STORAGE_KEY_BEST_SCORE } from '../utils/Constants.js';

// Lưu điểm cao nhất vào localStorage (bọc try/catch phòng khi trình duyệt chặn).
export class StorageManager {
  getBestScore() {
    try {
      return parseInt(localStorage.getItem(STORAGE_KEY_BEST_SCORE), 10) || 0;
    } catch {
      return 0;
    }
  }

  saveBestScore(score) {
    try {
      localStorage.setItem(STORAGE_KEY_BEST_SCORE, String(score));
    } catch {
      /* bỏ qua lỗi */
    }
  }
}
