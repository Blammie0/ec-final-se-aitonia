import { useState } from 'react'
import { courses } from '../data/curriculum.js'
import { useLang } from '../i18n/index.jsx'
import './Roadmap.css'

// Интерактивная дорожная карта: клик по курсу показывает, что изучают в этом году
export default function Roadmap() {
  const { t, l } = useLang()
  const [active, setActive] = useState(1) // useState: выбранный курс
  const course = courses.find((c) => c.id === active)

  return (
    <div className="roadmap">
      <div className="roadmap__track" role="tablist" aria-label={t('curriculum.roadmapTitle')}>
        {courses.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={active === c.id}
            aria-controls="roadmap-panel"
            className={`roadmap__node${active === c.id ? ' is-active' : ''}${c.id < active ? ' is-done' : ''}`}
            onClick={() => setActive(c.id)}
          >
            <span className="roadmap__dot">{c.id}</span>
            <span className="roadmap__label">{t('curriculum.stepLabel', { n: c.id })}</span>
          </button>
        ))}
      </div>

      <div className="roadmap__panel glass" id="roadmap-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
        <h3>{l(course.title)}</h3>
        <p className="lead">{l(course.goal)}</p>
        <ul className="roadmap__list">
          {course.subjects.map((s) => (
            <li key={s.id} className={s.placeholder ? 'is-placeholder' : ''}>
              <b>{l(s.name)}</b>
              <span>{l(s.text)}</span>
              {s.placeholder && <em className="chip chip--note">{t('curriculum.placeholder')}</em>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

