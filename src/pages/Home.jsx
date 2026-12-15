import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Handshake, Languages, Phone, MessageCircle, Users } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Terminal from '../components/Terminal.jsx'
import Accordion from '../components/Accordion.jsx'
import PartnersGrid from '../components/PartnersGrid.jsx'
import FishAccent from '../components/FishAccent.jsx'
import TechIcon from '../components/TechIcon.jsx'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { faq } from '../data/faq.js'
import { roles } from '../data/technologies.js'
import { partners } from '../data/partners.js'
import { contact } from '../data/contact.js'
import './Home.css'

const whyIcons = [BookOpenCheck, Users, Handshake, Languages]

export default function Home() {
  const { t, l } = useLang()
  usePageTitle('')

  const stats = [
    [l({ ru: '2 г. 10 мес.', en: '2 y 10 m' }), t('home.stats.duration')],
    ['70%', t('home.stats.practice')],
    [roles.length, t('home.stats.roles')],
    [partners.length, t('home.stats.partners')],
  ]

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="eyebrow">{t('home.eyebrow')}</div>
            <h1>
              <span className="grad-text">{t('home.title')}</span>
            </h1>
            <p className="lead">{t('home.sub')}</p>
            <div className="hero__actions">
              <Button to="/contacts#apply" variant="cta">
                {t('home.apply')} <ArrowRight size={18} />
              </Button>
              <Button to="/curriculum" variant="ghost">{t('home.plan')}</Button>
            </div>
            <p className="hero__deadline">
              <span className="chip chip--mint">● {t('home.deadline', { date: l(contact.deadline) })}</span>
            </p>
          </div>
          <div className="hero__visual">
            <FishAccent size="lg" shape="bubble" className="hero__fish" />
            <span className="hero__orb hero__orb--1" />
            <span className="hero__orb hero__orb--2" />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container grid grid--4">
          {stats.map(([big, label]) => (
            <div className="stat glass" key={label}>
              <b className="grad-text">{big}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('home.whyEyebrow')} title={t('home.whyTitle')} />
          <div className="grid grid--4">
            {whyIcons.map((Icon, i) => (
              <Card key={i} icon={<Icon size={22} />} title={t(`home.why.${i}.0`)}>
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
            <Button to="/technologies" variant="ghost">{t('nav.technologies')} <ArrowRight size={18} /></Button>
          </div>
          <Terminal />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('home.careerEyebrow')} title={t('home.careerTitle')} lead={t('home.careerText')} />
          <div className="grid grid--3 roles">
            {roles.slice(0, 3).map((r) => (
              <Card key={r.id} title={r.name} icon={<TechIcon name={r.icon} />}>
                <p>{l(r.text)}</p>
              </Card>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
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
          <SectionHead eyebrow={t('home.faqEyebrow')} title={t('home.faqTitle')} align="center" />
          <Accordion items={faq} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band glass">
            <div>
              <h2>{t('home.ctaTitle')}</h2>
              <p className="lead">{t('home.ctaText')}</p>
              <div className="hero__actions">
                <Button to="/contacts#apply" variant="cta">{t('home.apply')}</Button>
                <Button href={contact.phoneHref} variant="ghost"><Phone size={18} /> {contact.phone}</Button>
                <Button href={contact.whatsappHref} variant="ghost"><MessageCircle size={18} /> WhatsApp</Button>
              </div>
            </div>
            <FishAccent size="md" shape="bubble" focus="20% 80%" />
          </div>
        </div>
      </section>
    </>
  )
}
