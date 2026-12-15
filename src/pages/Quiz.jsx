import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import Button from '../components/Button.jsx'
import FishAccent from '../components/FishAccent.jsx'
import { quiz, quizResults } from '../data/quiz.js'
import { useLang } from '../i18n/index.jsx'
import { usePageTitle } from '../usePageTitle.js'

const MAX = quiz.length * 2

// Бонус: тест «Подходит ли тебе программирование?»
export default function Quiz() {
  const { t, l } = useLang()
  usePageTitle(t('nav.quiz'))
  const [step, setStep] = useState(-1) // -1 = старт, 0..n-1 = вопросы, n = результат
  const [answers, setAnswers] = useState([]) // выбранные индексы ответов

  const done = step === quiz.length
  const score = answers.reduce((sum, a, i) => sum + quiz[i].a[a].p, 0)
  const result = quizResults.find((r) => score >= r.min)

  const choose = (idx) => setAnswers((a) => { const n = a.slice(); n[step] = idx; return n })
  const restart = () => { setAnswers([]); setStep(-1) }

  return (
    <>
      <PageHead eyebrow={t('quiz.eyebrow')} title={t('quiz.title')} lead={t('quiz.lead')} />
      <section className="section--tight">
        <div className="container">
          <div className="quiz glass">
            {step === -1 && (
              <div className="quiz__center">
                <FishAccent size="md" />
                <Button variant="cta" onClick={() => setStep(0)}>{t('quiz.start')}</Button>
              </div>
            )}

            {step >= 0 && !done && (
              <div>
                <div className="quiz__progress" aria-hidden="true"><i style={{ width: `${(step / quiz.length) * 100}%` }} /></div>
                <p className="eyebrow">{t('quiz.progress', { n: step + 1, total: quiz.length })}</p>
                <h2>{l(quiz[step].q)}</h2>
                <div className="quiz__options" role="radiogroup" aria-label={l(quiz[step].q)}>
                  {quiz[step].a.map((opt, i) => (
                    <button key={i} type="button" role="radio" aria-checked={answers[step] === i}
                      className={`quiz__opt${answers[step] === i ? ' is-picked' : ''}`} onClick={() => choose(i)}>
                      {l(opt.t)}
                    </button>
                  ))}
                </div>
                <Button variant="primary" disabled={answers[step] === undefined} onClick={() => setStep(step + 1)}>
                  {step === quiz.length - 1 ? t('quiz.finish') : t('quiz.next')}
                </Button>
              </div>
            )}

            {done && (
              <div className="quiz__center" role="status">
                <span className="chip chip--mint">{t('quiz.score', { score, max: MAX })}</span>
                <h2 className="grad-text">{l(result.title)}</h2>
                <p className="lead">{l(result.text)}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Button to="/contacts#apply" variant="cta">{t('quiz.apply')}</Button>
                  <Button variant="ghost" onClick={restart}>{t('quiz.retry')}</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
