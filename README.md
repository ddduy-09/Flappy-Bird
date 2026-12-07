# Flappy Bird

Game Flappy Bird đơn giản viết bằng HTML5 Canvas và JavaScript thuần (ES Modules), không dùng thư viện ngoài.

## Chạy game

Trình duyệt chặn ES module khi mở bằng `file://`, nên cần chạy qua máy chủ cục bộ:

- **VS Code:** cài extension *Live Server* → chuột phải `index.html` → *Open with Live Server*.
- **Node.js:** chạy `npx serve` trong thư mục dự án, rồi mở địa chỉ hiển thị.

## Điều khiển

| Hành động | Phím / thao tác |
|---|---|
| Bắt đầu, vỗ cánh, chơi lại | `Space`, `↑`, click chuột hoặc chạm màn hình |

## Luật chơi

- Bay qua khoảng hở giữa các cặp ống, mỗi cặp được 1 điểm.
- Chạm ống, đất hoặc bay quá trần thì thua.
- Điểm cao nhất được lưu trong `localStorage` của trình duyệt.

## Cấu trúc thư mục

```
flappy-bird/
├── index.html
├── css/style.css
├── js/
│   ├── main.js                  # Điểm vào: tạo và khởi động GameManager
│   ├── core/GameManager.js      # Vòng lặp, trạng thái, điều phối các manager
│   ├── entities/
│   │   ├── Bird.js              # Chim: vật lý, xoay, vùng va chạm
│   │   ├── Pipe.js              # Một cặp ống trên + dưới
│   │   └── Ground.js            # Nền đất cuộn
│   ├── managers/
│   │   ├── PipeManager.js       # Tạo / cập nhật / xoá ống
│   │   ├── CollisionManager.js  # Va chạm hình chữ nhật (AABB)
│   │   ├── ScoreManager.js      # Điểm hiện tại và điểm cao nhất
│   │   ├── InputManager.js      # Gom phím, chuột, cảm ứng
│   │   ├── UIManager.js         # Vẽ điểm, màn hình bắt đầu / kết thúc
│   │   ├── AudioManager.js      # Phát MP3, dự phòng bằng Web Audio
│   │   └── StorageManager.js    # Đọc / ghi localStorage
│   └── utils/Constants.js       # Hằng số: vật lý, kích thước, đường dẫn
└── assets/
    ├── images/                  # bird.png, pipe.png, background.png
    └── sounds/                  # flap.mp3, point.mp3, hit.mp3
```

## Luồng hoạt động

1. `main.js` tạo `GameManager` và gọi `start()`.
2. `GameManager` tải ảnh, rồi chạy vòng lặp `requestAnimationFrame` với bước cập nhật cố định 60 lần/giây (tốc độ game không phụ thuộc tần số quét màn hình).
3. Mỗi bước: `update()` theo trạng thái hiện tại → `render()` vẽ nền, ống, đất, chim, giao diện.
4. Trạng thái: `READY` → `PLAYING` → `GAME_OVER` → (nhấn) → `READY`.

## Tuỳ chỉnh

**Độ khó:** sửa trong `js/utils/Constants.js`.

| Hằng số | Ý nghĩa |
|---|---|
| `GRAVITY` | Gia tốc rơi |
| `FLAP_STRENGTH` | Lực vỗ cánh (âm = đi lên) |
| `PIPE_GAP` | Độ rộng khoảng hở giữa 2 ống |
| `PIPE_SPEED` | Tốc độ ống di chuyển |
| `PIPE_SPAWN_INTERVAL` | Số bước giữa 2 lần tạo ống |

**Tài nguyên:** ghi đè file cùng tên trong `assets/`.
- `bird.png`: 34×24 px
- `pipe.png`: 60×400 px, phần nắp ống nằm ở đầu trên
- `background.png`: 400×600 px

Nếu thiếu ảnh, game tự vẽ hình dự phòng. Nếu thiếu âm thanh, game tự tạo tiếng bíp.
