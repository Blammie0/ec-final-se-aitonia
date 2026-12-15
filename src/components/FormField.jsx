// Поле формы с подписью и сообщением об ошибке (доступно для скринридеров)
export default function FormField({ id, label, error, as = 'input', ...rest }) {
  const Tag = as
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={id} aria-invalid={error ? 'true' : 'false'} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
      {error && (
        <p className="field__error" id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
