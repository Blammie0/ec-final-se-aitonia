import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LangToggle from './LangToggle.jsx'
import { useLang } from '../i18n/index.jsx'

const links = [
  ['/', 'nav.home'],
  ['/about', 'nav.about'],
  ['/curriculum', 'nav.curriculum'],
  ['/technologies', 'nav.technologies'],
  ['/teachers', 'nav.teachers'],
  ['/career', 'nav.career'],
  ['/projects', 'nav.projects'],
  ['/news', 'nav.news'],
  ['/contacts', 'nav.contacts'],
]

// Шапка: баннер с логотипом и контролами, под ним ряд кнопок-пилюль (как на референсе)
export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false) // useState: мобильное меню
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="header__bar">
        <Logo />
        <div className="header__tools">
          <LangToggle />
          <ThemeToggle />
          <Button to="/contacts#apply" variant="cta" size="sm" className="header__cta">{t('nav.apply')}</Button>
          <button
            type="button"
            className="icon-btn burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={t('nav.menu')}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <nav className={`nav${open ? ' open' : ''}`} id="main-nav" aria-label="main">
        {links.map(([to, key]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={close} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            {t(key)}
          </NavLink>
        ))}
      </nav>
      <div className="hatch" aria-hidden="true" style={{ marginTop: 0 }} />
    </header>
  )
}
