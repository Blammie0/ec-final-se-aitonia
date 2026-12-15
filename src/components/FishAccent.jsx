import { useState } from 'react'
import './FishAccent.css'

// Реальное фото золотой рыбки — единственный тёплый (оранжевый) акцент на сайте.
// Фото: Aman Mahapatra / Unsplash (Unsplash License). Файл: public/brand/goldfish.jpg.
// Кадр оформлен как «иллюминатор» со стеклянной рамкой в духе Y2K.
// Если файла нет, компонент ничего не рисует, и вёрстка не ломается.
export default function FishAccent({ className = '', size = 'md', shape = 'bubble', focus = '68% 28%' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <span className={`fish fish--${size} fish--${shape} ${className}`} aria-hidden="true">
      <img
        src={`${import.meta.env.BASE_URL}brand/goldfish.jpg`}
        alt=""
        loading="lazy"
        style={{ objectPosition: focus }}
        onError={() => setFailed(true)}
      />
    </span>
  )
}
