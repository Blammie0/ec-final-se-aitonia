import { useEffect, useState } from 'react'
import './Terminal.css'

const script = [
  '$ git clone ec-software-engineering',
  '$ cd ec-software-engineering',
  '$ javac Hello.java && java Hello',
  '> Hello, Engineering College!',
  '$ npm create vite@latest my-first-app',
  '> ✔ Your project is ready. Time to build.',
]
const text = script.join('\n')

// Мини-терминал с анимацией печати кода. Бонус по ТЗ.
export default function Terminal() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduced ? text.length : 0) // useState: сколько символов напечатано

  // useEffect: таймер печати, после конца паузa и начало заново
  useEffect(() => {
    if (reduced) return undefined
    const id = setInterval(() => {
      setCount((c) => (c >= text.length + 40 ? 0 : c + 1))
    }, 45)
    return () => clearInterval(id)
  }, [reduced])

  const shown = text.slice(0, count).split('\n')

  return (
    <div className="terminal glass" role="img" aria-label="terminal">
      <div className="terminal__bar">
        <i /><i /><i />
        <span>ec — software-engineering</span>
      </div>
      <pre className="terminal__body" aria-hidden="true">
        {shown.map((line, i) => (
          <div key={i} className={line.startsWith('>') ? 'out' : 'cmd'}>
            {line}
            {i === shown.length - 1 && <span className="caret" />}
          </div>
        ))}
      </pre>
    </div>
  )
}
