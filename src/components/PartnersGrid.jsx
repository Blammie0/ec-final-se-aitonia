import { partners } from '../data/partners.js'
import { useLang } from '../i18n/index.jsx'
import './PartnersGrid.css'

// Плитки партнёров. Пока логотипов нет, показываем название-«вордмарк».
export default function PartnersGrid() {
  const { l } = useLang()
  return (
    <ul className="partners">
      {partners.map((p) => (
        <li key={p.id} className="partners__tile glass">
          {p.logo ? <img src={p.logo} alt={l(p.name)} /> : <span>{p.short || l(p.name)}</span>}
        </li>
      ))}
    </ul>
  )
}
