import { useMemo, useState } from 'react'
import './App.css'
import { IntroPage } from './components/IntroPage.jsx'
import { QuizPage } from './components/QuizPage.jsx'
import { ResultPage } from './components/ResultPage.jsx'
import { questions } from './data/questions.js'
import { calculateResults } from './utils/scoring.js'

function App() {
  const [page, setPage] = useState('intro')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})

  const result = useMemo(() => calculateResults(answers), [answers])

  const startQuiz = () => {
    setPage('quiz')
    setCurrentQuestion(0)
  }

  const retakeQuiz = () => {
    setAnswers({})
    setCurrentQuestion(0)
    setPage('intro')
  }

  return (
    <main className="app-shell">
      {page === 'intro' && <IntroPage onStart={startQuiz} />}

      {page === 'quiz' && (
        <QuizPage
          answers={answers}
          currentQuestion={currentQuestion}
          onAnswer={(questionId, answerIndex) =>
            setAnswers((previous) => ({ ...previous, [questionId]: answerIndex }))
          }
          onBack={() => setCurrentQuestion((index) => Math.max(index - 1, 0))}
          onNext={() => {
            if (currentQuestion === questions.length - 1) {
              setPage('result')
              return
            }
            setCurrentQuestion((index) => Math.min(index + 1, questions.length - 1))
          }}
          onIntro={() => setPage('intro')}
        />
      )}

      {page === 'result' && <ResultPage result={result} onRetake={retakeQuiz} />}
    </main>
  )
}

export default App
