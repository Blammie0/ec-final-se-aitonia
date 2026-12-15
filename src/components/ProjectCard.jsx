import TechIcon from './TechIcon.jsx'
import { useLang } from '../i18n/index.jsx'

// Карточка проекта. Без картинки рисуем градиентную обложку с иконкой.
export default function ProjectCard({ project }) {
  const { t, l } = useLang()
  return (
    <article className="project glass">
      <div className="project__cover" data-cat={project.category}>
        {project.image ? <img src={project.image} alt={l(project.title)} loading="lazy" /> : <TechIcon name={project.icon} size={44} />}
        {project.sample && <span className="chip chip--note project__sample">{t('projects.sample')}</span>}
      </div>
      <div className="project__body">
        <span className="chip chip--aqua">{t(`projects.cats.${project.category}`)}</span>
        <h3>{l(project.title)}</h3>
        <p>{l(project.text)}</p>
        {project.tech.length > 0 && (
          <div className="project__tech">
            {project.tech.map((x) => (
              <span key={x} className="chip">{x}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

