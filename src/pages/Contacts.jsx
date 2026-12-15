import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Button from '../components/Button.jsx'
import { contact } from '../data/contact.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Contacts() {
  const { t, l } = useLang()
  usePageTitle(t('nav.contacts'))
  return (
    <>
      <PageHead eyebrow={t('contacts.eyebrow')} title={t('contacts.title')} lead={t('contacts.lead')} />

      <section className="section--tight">
        <div className="container contacts">
          <div className="contacts__info glass">
            <ul className="contacts__list">
              <li><MapPin size={20} /><div><small>{t('contacts.addressLabel')}</small>{l({ ru: contact.addressRu, en: contact.addressEn })}</div></li>
              <li><Phone size={20} /><div><small>{t('contacts.phoneLabel')}</small><a href={contact.phoneHref}>{contact.phone}</a></div></li>
              <li>
                <MessageCircle size={20} />
                <div>
                  <small>{t('contacts.whatsappLabel')}</small>
                  <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">{contact.phone}</a>
                  <p className="todo-note">{t('contacts.whatsappNote')}</p>
                </div>
              </li>
              <li><Mail size={20} /><div><small>{t('contacts.emailLabel')}</small><a href={`mailto:${contact.email}`}>{contact.email}</a></div></li>
              <li><Instagram size={20} /><div><small>{t('contacts.instaLabel')}</small><a href={contact.instagram} target="_blank" rel="noopener noreferrer">{contact.instagramHandle}</a></div></li>
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Button href={contact.whatsappHref} variant="primary" size="sm"><MessageCircle size={16} /> WhatsApp</Button>
              <Button href={contact.mapLink} variant="ghost" size="sm">{t('contacts.openMap')}</Button>
            </div>
          </div>

          <div className="contacts__form glass" id="apply">
            <h2>{t('contacts.formTitle')}</h2>
            <p className="lead" style={{ fontSize: '1rem' }}>{t('contacts.formLead')}</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="map glass">
            <iframe title={t('contacts.map')} src={contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  )
}
