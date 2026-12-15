import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LangToggle from './LangToggle.jsx'
import { isSoundOn, setSoundOn } from '../sound.js'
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
  ['/quiz', 'nav.quiz'],
  ['/contacts', 'nav.contacts'],
]

// Шапка: логотип и контролы. Разделы спрятаны под кнопку «Меню»:
// по нажатию кнопки-пилюли выезжают из-под неё, а страница под ними затемняется.
export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false) // useState: меню открыто
  const [closing, setClosing] = useState(false) // useState: идёт анимация закрытия
  const [sound, setSound] = useState(isSoundOn) // useState: звук включён
  const timer = useRef(null)

  const close = () => {
    if (closing) return
    setClosing(true)
    timer.current = setTimeout(() => {
      setOpen(false)
      setClosing(false)
    }, 220)
  }

  // useEffect: закрытие по Escape, пока меню открыто
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })
  useEffect(() => () => clearTimeout(timer.current), [])

  const toggleSound = () => {
    const next = !sound
    setSoundOn(next)
    setSound(next)
  }

  return (
    <header className="header">
      <div className="header__bar">
        <Logo />
        <div className="header__tools">
          <LangToggle />
          <ThemeToggle />
          <Button to="/contacts#apply" variant="cta" size="sm" className="header__cta">{t('nav.apply')}</Button>

          <div className="menu">
            <button
              type="button"
              className="btn btn--primary btn--sm menu__toggle"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="main-nav"
            >
              {open && !closing ? <X size={16} /> : <Menu size={16} />}
              <span className="menu__label">{t('nav.menu')}</span>
            </button>

            {open && (
              <>
                <div className={`menu__scrim${closing ? ' is-closing' : ''}`} onClick={close} aria-hidden="true" />
                <nav className={`menu__list${closing ? ' is-closing' : ''}`} id="main-nav" aria-label="main">
                  {links.map(([to, key], i) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={to === '/'}
                      style={{ '--i': i }}
                      onClick={close}
                      className={({ isActive }) => `menu__item${isActive ? ' active' : ''}`}
                    >
                      {t(key)}
                    </NavLink>
                  ))}
                  <button
                    type="button"
                    className="menu__item menu__sound"
                    style={{ '--i': links.length }}
                    role="switch"
                    aria-checked={sound}
                    onClick={toggleSound}
                  >
                    {sound ? <Volume2 size={16} /> : <VolumeX size={16} />} {sound ? t('tools.soundOn') : t('tools.soundOff')}
                  </button>
                </nav>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="hatch" aria-hidden="true" style={{ marginTop: 0 }} />
    </header>
  )
}
