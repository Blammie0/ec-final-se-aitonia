import { UserRound } from 'lucide-react'
import { useLang } from '../i18n/index.jsx'

// Карточка преподавателя. Без фото рисуется силуэт.
export default function TeacherCard({ teacher }) {
  const { l } = useLang()
  return (
    <article className="teacher glass">
      <div className="teacher__photo">
        {teacher.photo ? <img src={teacher.photo} alt={l(teacher.name)} loading="lazy" /> : <UserRound size={64} strokeWidth={1.4} aria-hidden="true" />}
      </div>
      <h3>{l(teacher.name)}</h3>
      <span className="chip chip--aqua">{teacher.subject}</span>
      <p>{l(teacher.bio)}</p>
    </article>
  )
}
