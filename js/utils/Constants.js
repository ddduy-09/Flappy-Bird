// Toàn bộ hằng số của game đặt tại đây để dễ chỉnh độ khó.

export const CANVAS_WIDTH = 400;
export const CANVAS_HEIGHT = 600;

// Vật lý (tính theo mỗi bước cập nhật 1/60 giây)
export const GRAVITY = 0.45;          // gia tốc rơi
export const FLAP_STRENGTH = -7.5;    // vận tốc hướng lên khi vỗ cánh (âm = đi lên)
export const MAX_FALL_SPEED = 11;

// Chim
export const BIRD_X = 90;
export const BIRD_WIDTH = 34;
export const BIRD_HEIGHT = 24;
export const BIRD_HITBOX_SHRINK = 4;  // thu nhỏ vùng va chạm để game dễ chịu hơn

// Ống
export const PIPE_WIDTH = 60;
export const PIPE_GAP = 150;          // khoảng hở giữa ống trên và ống dưới
export const PIPE_SPEED = 2.5;
export const PIPE_SPAWN_INTERVAL = 95; // số bước cập nhật giữa 2 lần tạo ống
export const PIPE_MIN_TOP = 60;       // chiều cao tối thiểu của ống trên

// Nền đất
export const GROUND_HEIGHT = 80;

// Vòng lặp: cố định 60 bước/giây, độc lập với tần số quét màn hình
export const FIXED_STEP_MS = 1000 / 60;

// Trạng thái game
export const STATES = {
  READY: 'READY',
  PLAYING: 'PLAYING',
  GAME_OVER: 'GAME_OVER',
};

export const STORAGE_KEY_BEST_SCORE = 'flappy-bird-best-score';

// Đường dẫn tài nguyên
export const IMAGE_PATHS = {
  bird: 'assets/images/bird.png',
  pipe: 'assets/images/pipe.png',
  background: 'assets/images/background.png',
};
export const SOUND_PATHS = {
  flap: 'assets/sounds/flap.mp3',
  point: 'assets/sounds/point.mp3',
  hit: 'assets/sounds/hit.mp3',
};
