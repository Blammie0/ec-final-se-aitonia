// Звук «бульк» при нажатии на кнопки. Синтезируется через Web Audio, файлов не нужно.
let ctx = null

export function isSoundOn() {
  return localStorage.getItem('ec-sound') !== 'off'
}

export function setSoundOn(on) {
  localStorage.setItem('ec-sound', on ? 'on' : 'off')
}

// один пузырёк: тон быстро ползёт вверх и затухает
function bubble(c, start, base, peak, length) {
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(base, start)
  osc.frequency.exponentialRampToValueAtTime(base * 2.8, start + length * 0.55)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  osc.connect(gain).connect(c.destination)
  osc.start(start)
  osc.stop(start + length + 0.02)
}

export function playBloop() {
  if (!isSoundOn()) return
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    if (!ctx) ctx = new AC()
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime
    const base = 230 + Math.random() * 70 // чуть разный тон, чтобы не надоедало
    bubble(ctx, t, base, 0.3, 0.2)
    bubble(ctx, t + 0.075, base * 1.5, 0.14, 0.12)
  } catch {
    // звук не критичен: если браузер не дал аудио, молчим
  }
}
