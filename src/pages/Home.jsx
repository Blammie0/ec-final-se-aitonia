import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Handshake, Languages, Phone, MessageCircle, Users } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Terminal from '../components/Terminal.jsx'
import Accordion from '../components/Accordion.jsx'
import PartnersGrid from '../components/PartnersGrid.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { faq } from '../data/faq.js'
import { roles } from '../data/technologies.js'
import { contact } from '../data/contact.js'
import './Home.css'

const whyIcons = [BookOpenCheck, Users, Handshake, Languages]

export default function Home() {
  const { t, l } = useLang()
  usePageTitle('')

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="eyebrow">{t('home.eyebrow')}</div>
            <h1>{t('home.title')}</h1>
            <p className="lead">{t('home.sub')}</p>
            <div className="hero__actions">
              <Button to="/contacts#apply" variant="cta">
                {t('home.apply')} <ArrowRight size={18} />
              </Button>
              <Button to="/curriculum" variant="ghost">{t('home.plan')}</Button>
            </div>
          </div>

          {/* «профиль» направления в духе анкет нулевых */}
          <aside className="profile glass" aria-label={t('about.factsTitle')}>
            <div className="profile__head">
              <span className="profile__frame" aria-hidden="true">
                <svg viewBox="0 0 64 40" fill="none">
                  <g fill="currentColor"><rect x="0" y="9" width="24" height="6" /><rect x="0" y="25" width="24" height="6" /></g>
                  <path d="M62 6H38v28h24" stroke="currentColor" strokeWidth="6" />
                </svg>
              </span>
              <ul className="profile__info">
                {[0, 1, 2, 3].map((i) => (
                  <li key={i}><span>{t(`about.facts.${i}.0`)}:</span> {t(`about.facts.${i}.1`)}</li>
                ))}
              </ul>
            </div>
            <p className="profile__online"><span className="chip chip--mint">● {t('home.deadline', { date: l(contact.deadline) })}</span></p>
            <Link to="/contacts#apply" className="more-link">{t('home.apply')} <ArrowRight size={14} /></Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('home.whyEyebrow')} title={t('home.whyTitle')} />
          <div className="grid grid--4">
            {whyIcons.map((Icon, i) => (
              <Card key={i} icon={<Icon size={20} />} title={t(`home.why.${i}.0`)}>
                <p>{t(`home.why.${i}.1`)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow={t('home.termEyebrow')} title={t('home.termTitle')} lead={t('home.termText')} />
            <Button to="/technologies" variant="ghost">{t('nav.technologies')} <ArrowRight size={16} /></Button>
          </div>
          <Terminal />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('home.careerEyebrow')} title={t('home.careerTitle')} lead={t('home.careerText')} />
          <div className="grid grid--3 roles">
            {roles.slice(0, 3).map((r) => (
              <Card key={r.id} title={r.name} icon={<TechIcon name={r.icon} size={20} />}>
                <p>{l(r.text)}</p>
              </Card>
            ))}
          </div>
          <p style={{ marginTop: 22 }}>
            <Link to="/career" className="more-link">{t('home.careerLink')} <ArrowRight size={16} /></Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('home.partnersEyebrow')} title={t('home.partnersTitle')} lead={t('home.partnersText')} />
          <PartnersGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('home.faqEyebrow')} title={t('home.faqTitle')} />
          <Accordion items={faq} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band glass">
            <h2>{t('home.ctaTitle')}</h2>
            <p className="lead">{t('home.ctaText')}</p>
            <div className="hero__actions">
              <Button to="/contacts#apply" variant="cta">{t('home.apply')}</Button>
              <Button href={contact.phoneHref} variant="ghost"><Phone size={16} /> {contact.phone}</Button>
              <Button href={contact.whatsappHref} variant="ghost"><MessageCircle size={16} /> WhatsApp</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
