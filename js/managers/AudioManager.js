import { SOUND_PATHS } from '../utils/Constants.js';

// Phát âm thanh từ file mp3. Nếu file thiếu/lỗi, tự tạo tiếng bíp bằng Web Audio API.
export class AudioManager {
  constructor() {
    this.sounds = {};
    this.failed = new Set();
    this.audioContext = null;

    for (const [name, path] of Object.entries(SOUND_PATHS)) {
      const audio = new Audio(path);
      audio.preload = 'auto';
      audio.addEventListener('error', () => this.failed.add(name));
      this.sounds[name] = audio;
    }
  }

  play(name) {
    const audio = this.sounds[name];
    if (audio && !this.failed.has(name)) {
      audio.currentTime = 0;
      audio.play().catch(() => this.beep(name));
    } else {
      this.beep(name);
    }
  }

  // Âm thanh dự phòng: [tần số Hz, thời lượng giây]
  beep(name) {
    const tones = { flap: [500, 0.08], point: [900, 0.12], hit: [150, 0.25] };
    const [frequency, duration] = tones[name] || [440, 0.1];
    try {
      this.audioContext = this.audioContext || new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = name === 'hit' ? 'sawtooth' : 'square';
      gain.gain.setValueAtTime(0.08, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
      oscillator.connect(gain).connect(this.audioContext.destination);
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch {
      /* bỏ qua nếu trình duyệt không hỗ trợ */
    }
  }
}
