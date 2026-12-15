// Ряд кнопок-капсул для фильтра по категории. Состояние хранит родитель.
export default function CategoryFilter({ options, value, onChange, label }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          className={`filter__btn${value === o.id ? ' is-active' : ''}`}
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
