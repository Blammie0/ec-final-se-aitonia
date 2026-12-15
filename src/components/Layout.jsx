import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import FishAccent from './FishAccent.jsx'
import { useLang } from '../i18n/index.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const { t } = useLang()

  // при смене страницы прокручиваем вверх (или к якорю, если он есть)
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#content">{t('nav.skip')}</a>
      {/* весь сайт — один цельный корпус */}
      <div className="site">
        <Header />
        <main id="content">
          <Outlet />
        </main>
        <Footer />
      </div>
      <FishAccent />
    </>
  )
}
