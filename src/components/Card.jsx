import './Card.css'

// Универсальная стеклянная карточка: иконка, заголовок, текст и произвольное содержимое
export default function Card({ icon, title, children, className = '', as: Tag = 'article' }) {
  return (
    <Tag className={`card glass ${className}`}>
      {icon && (
        <span className="card__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {title && <h3>{title}</h3>}
      {children}
    </Tag>
  )
}
