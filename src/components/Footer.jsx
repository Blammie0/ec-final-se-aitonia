import { Link } from 'react-router-dom'
import { MapPin, Phone, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { contact } from '../data/contact.js'
import { useLang } from '../i18n/index.jsx'

export default function Footer() {
  const { t, l } = useLang()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__panel glass">
          <div className="footer__grid">
            <div>
              <Logo />
              <p style={{ marginTop: 14, color: 'var(--text-2)' }}>{t('footer.about')}</p>
            </div>
            <div>
              <h4>{t('footer.sections')}</h4>
              <ul>
                <li><Link to="/about">{t('nav.about')}</Link></li>
                <li><Link to="/curriculum">{t('nav.curriculum')}</Link></li>
                <li><Link to="/career">{t('nav.career')}</Link></li>
                <li><Link to="/quiz">{t('nav.quiz')}</Link></li>
              </ul>
            </div>
            <div>
              <h4>&nbsp;</h4>
              <ul>
                <li><Link to="/teachers">{t('nav.teachers')}</Link></li>
                <li><Link to="/projects">{t('nav.projects')}</Link></li>
                <li><Link to="/news">{t('nav.news')}</Link></li>
                <li><a href={contact.site} target="_blank" rel="noopener noreferrer">{t('footer.site')}</a></li>
              </ul>
            </div>
            <div>
              <h4>{t('footer.contacts')}</h4>
              <ul>
                <li><MapPin size={14} /> {l({ ru: contact.addressRu, en: contact.addressEn })}</li>
                <li><Phone size={14} /> <a href={contact.phoneHref}>{contact.phone}</a></li>
                <li><MessageCircle size={14} /> <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <br /><small className="todo-note">{t('footer.whatsapp')}</small></li>
              </ul>
            </div>
          </div>
          <div className="footer__bar">
            <small>{t('footer.rights')}</small>
            <div className="status-bars" aria-hidden="true"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </footer>
  )
}
