import { useState } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import FormField from './FormField.jsx'
import Button from './Button.jsx'
import { contact } from '../data/contact.js'
import { useLang } from '../i18n/index.jsx'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const emptyForm = { name: '', phone: '', email: '', message: '' }

// Проверка полей: возвращает объект { поле: ключ ошибки }
export function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'required'
  else if (v.name.trim().length < 2) e.name = 'nameShort'

  const digits = v.phone.replace(/\D/g, '')
  const phoneOk = /^\+?[\d\s()-]+$/.test(v.phone.trim()) && digits.length >= 9 && digits.length <= 13
  if (v.phone.trim() && !phoneOk) e.phone = 'phone'
  if (v.email.trim() && !emailRe.test(v.email.trim())) e.email = 'email'
  if (!v.phone.trim() && !v.email.trim()) {
    e.phone = e.phone || 'contact'
    e.email = e.email || 'contact'
  }

  if (!v.message.trim()) e.message = 'required'
  else if (v.message.trim().length < 10) e.message = 'messageShort'
  return e
}

export default function ContactForm() {
  const { t } = useLang()
  const [values, setValues] = useState(emptyForm) // useState: значения полей
  const [errors, setErrors] = useState({}) // useState: ошибки
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)

  const update = (name, value) => {
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name] || Object.keys(errors).length) setErrors(validate(next))
  }
  const blur = (name) => {
    setTouched((x) => ({ ...x, [name]: true }))
    setErrors(validate(values))
  }

  const submit = (ev) => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, phone: true, email: true, message: true })
    if (Object.keys(found).length) {
      // фокус на первое поле с ошибкой
      const first = ['name', 'phone', 'email', 'message'].find((k) => found[k])
      document.getElementById(first)?.focus()
      return
    }
    // бэкенда нет: сохраняем вопрос в localStorage (можно заменить на Formspree/EmailJS)
    const saved = JSON.parse(localStorage.getItem('ec-questions') || '[]')
    saved.push({ ...values, at: new Date().toISOString() })
    localStorage.setItem('ec-questions', JSON.stringify(saved))
    setSent(true)
  }

  const reset = () => {
    setValues(emptyForm)
    setErrors({})
    setTouched({})
    setSent(false)
  }

  const err = (name) => (touched[name] && errors[name] ? t(`contacts.errors.${errors[name]}`) : '')

  if (sent) {
    return (
      <div className="form-sent" role="status">
        <CheckCircle2 size={44} />
        <h3>{t('contacts.sentTitle')}</h3>
        <p>{t('contacts.sentText')}</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button href={contact.whatsappHref} variant="primary"><MessageCircle size={18} /> WhatsApp</Button>
          <Button variant="ghost" onClick={reset}>{t('contacts.again')}</Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="form">
      <FormField id="name" label={t('contacts.fields.name')} value={values.name} placeholder={t('contacts.placeholders.name')} autoComplete="name"
        onChange={(e) => update('name', e.target.value)} onBlur={() => blur('name')} error={err('name')} />
      <div className="form__row">
        <FormField id="phone" type="tel" label={t('contacts.fields.phone')} value={values.phone} placeholder={t('contacts.placeholders.phone')} autoComplete="tel"
          onChange={(e) => update('phone', e.target.value)} onBlur={() => blur('phone')} error={err('phone')} />
        <FormField id="email" type="email" label={t('contacts.fields.email')} value={values.email} placeholder={t('contacts.placeholders.email')} autoComplete="email"
          onChange={(e) => update('email', e.target.value)} onBlur={() => blur('email')} error={err('email')} />
      </div>
      <FormField id="message" as="textarea" rows={5} label={t('contacts.fields.message')} value={values.message} placeholder={t('contacts.placeholders.message')}
        onChange={(e) => update('message', e.target.value)} onBlur={() => blur('message')} error={err('message')} />
      <button type="submit" className="btn btn--cta">{t('contacts.send')}</button>
    </form>
  )
}
