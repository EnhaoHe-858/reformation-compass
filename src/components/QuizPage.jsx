import { ProgressBar } from './ProgressBar.jsx'
import { questions } from '../data/questions.js'

export function QuizPage({
  answers,
  currentQuestion,
  onAnswer,
  onBack,
  onNext,
  onIntro,
}) {
  const question = questions[currentQuestion]
  const selectedAnswer = answers[question.id]
  const isFinalQuestion = currentQuestion === questions.length - 1
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <section className="quiz-page">
      <div className="quiz-card">
        <div className="quiz-header">
          <button className="text-button" type="button" onClick={onIntro}>
            Intro
          </button>
          <div className="question-count">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>

        <ProgressBar value={progress} />

        <div className="question-copy">
          <h1>{question.title}</h1>
          <p>{question.prompt}</p>
        </div>

        <div className="answer-grid">
          {question.answers.map((answer, index) => (
            <button
              className={`answer-card ${selectedAnswer === index ? 'selected' : ''}`}
              key={answer.text}
              type="button"
              onClick={() => onAnswer(question.id, index)}
            >
              <span className="answer-marker">{String.fromCharCode(65 + index)}</span>
              <span>{answer.text}</span>
            </button>
          ))}
        </div>

        <div className="quiz-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={onBack}
            disabled={currentQuestion === 0}
          >
            Back
          </button>
          <button
            className="primary-button"
            type="button"
            onClick={onNext}
            disabled={selectedAnswer === undefined}
          >
            {isFinalQuestion ? 'See Result' : 'Next'}
          </button>
        </div>
      </div>
    </section>
  )
}
