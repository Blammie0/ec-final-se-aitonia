import { useState } from 'react'
import './FishAccent.css'

// Пасхалка: крошечная реальная золотая рыбка в углу экрана.
// Фото: Aman Mahapatra / Unsplash (Unsplash License). Файл: public/brand/goldfish.jpg.
// Если файла нет, компонент ничего не рисует.
export default function FishAccent() {
  const [failed, setFailed] = useState(false)
  const [bloop, setBloop] = useState(false) // useState: пузырёк-реплика по клику
  if (failed) return null
  return (
    <div className="egg">
      {bloop && <span className="egg__bubble" role="status">bloop!</span>}
      <button type="button" className="egg__btn" aria-label="bloop" onClick={() => setBloop((b) => !b)}>
        <img src={`${import.meta.env.BASE_URL}brand/goldfish.jpg`} alt="" loading="lazy" onError={() => setFailed(true)} />
      </button>
    </div>
  )
}
