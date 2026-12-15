import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLang } from '../i18n/index.jsx'
import './Accordion.css'

// FAQ-аккордеон: вопрос открывается по клику. Одновременно открыт один пункт.
export default function Accordion({ items }) {
  const { l } = useLang()
  const [openId, setOpenId] = useState(null) // useState: какой пункт открыт

  return (
    <div className="accordion">
      {items.map((item) => {
        const open = openId === item.id
        return (
          <div className={`accordion__item glass${open ? ' is-open' : ''}`} key={item.id}>
            <h3>
              <button
                type="button"
                className="accordion__btn"
                aria-expanded={open}
                aria-controls={`faq-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span>{l(item.q)}</span>
                <ChevronDown size={20} className="accordion__icon" />
              </button>
            </h3>
            <div className="accordion__panel" id={`faq-${item.id}`} role="region" hidden={!open}>
              <p>{l(item.a)}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
