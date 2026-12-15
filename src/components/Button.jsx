import { Link } from 'react-router-dom'

// Универсальная кнопка-капсула. Если передан `to` — это ссылка роутера,
// если `href` — обычная ссылка, иначе — <button>.
export default function Button({ to, href, variant = 'primary', size, className = '', children, ...rest }) {
  const cls = ['btn', `btn--${variant}`, size ? `btn--${size}` : '', className].filter(Boolean).join(' ')
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return <button type="button" className={cls} {...rest}>{children}</button>
}
