import { useState } from 'react'
import './FishAccent.css'

// Реальное фото золотой рыбки — единственный тёплый (оранжевый) акцент на сайте.
// Файл: public/brand/goldfish.webp (см. docs/BRANDBOOK.md, раздел 6).
// Если файла нет, компонент ничего не рисует, и вёрстка не ломается.
export default function FishAccent({ className = '', size = 'md', flip = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      className={`fish fish--${size} ${flip ? 'fish--flip' : ''} ${className}`}
      src={`${import.meta.env.BASE_URL}brand/goldfish.webp`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
