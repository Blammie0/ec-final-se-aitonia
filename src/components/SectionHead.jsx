// Заголовок секции: мелкая подпись-«eyebrow», заголовок и необязательный лид
export default function SectionHead({ eyebrow, title, lead, as: Tag = 'h2', align }) {
  return (
    <div className="section-head" style={align === 'center' ? { textAlign: 'center', margin: '0 auto 32px' } : undefined}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <Tag>{title}</Tag>
      {lead && <p className="lead" style={align === 'center' ? { margin: '0 auto' } : undefined}>{lead}</p>}
    </div>
  )
}
