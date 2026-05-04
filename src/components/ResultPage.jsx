import { dimensions } from '../data/dimensions.js'
import { ScoreBar } from './ScoreBar.jsx'

const genericCaution =
  'This result does not mean the historical figure would have agreed with all your answers. It only means your choices resemble some simplified tendencies associated with this figure.'

function formatPointMap(pointMap, figures) {
  const entries = Object.entries(pointMap)
    .filter(([, value]) => value > 0)
    .sort(([, a], [, b]) => b - a)

  if (entries.length === 0) return 'No figure points assigned'

  return entries
    .map(([figureId, value]) => `${figures[figureId]?.name ?? figureId} +${value}`)
    .join(', ')
}

function formatDimensions(pointMap) {
  const entries = Object.entries(pointMap)
    .filter(([, value]) => value > 0)
    .sort(([, a], [, b]) => b - a)

  if (entries.length === 0) return 'No dimension points assigned'

  return entries
    .map(([dimensionId, value]) => `${dimensions[dimensionId] ?? dimensionId} +${value}`)
    .join(', ')
}

export function ResultPage({ result, onRetake }) {
  const {
    topFigure,
    rankedFigures,
    rankedDimensions,
    tiedTopFigures,
    hasTopTie,
    influentialAnswers,
    answeredDetails,
  } = result
  const nearbyFigures = rankedFigures.slice(1, 5)

  if (!topFigure) {
    return (
      <section className="result-page">
        <div className="content-card">
          <h1>No result yet</h1>
          <p>Answer the quiz questions to calculate your Reformation Compass result.</p>
          <button className="primary-button" type="button" onClick={onRetake}>
            Retake
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="result-page">
      <div className="result-hero content-card">
        <div>
          <p className="eyebrow">{hasTopTie ? 'Closest match tie' : 'Closest match'}</p>
          <h1>{topFigure.name}</h1>
          <p className="subtitle">{topFigure.shortTitle}</p>
        </div>
        <div className="match-badge">
          <strong>{topFigure.percentage}%</strong>
          <span>match</span>
        </div>
        <dl className="profile-meta">
          <div>
            <dt>Family / tradition</dt>
            <dd>{topFigure.family}</dd>
          </div>
          <div>
            <dt>Era</dt>
            <dd>{topFigure.era}</dd>
          </div>
          <div>
            <dt>Historical context</dt>
            <dd>{topFigure.location}</dd>
          </div>
        </dl>
        {hasTopTie && (
          <div className="tie-notice">
            <strong>Tied result:</strong> {tiedTopFigures.map((figure) => figure.name).join(', ')}{' '}
            reached the same match percentage. The profile above is one of your tied
            closest matches; the bars below show the full tie.
          </div>
        )}
        <p className="result-summary">{topFigure.summary}</p>
      </div>

      <div className="result-grid">
        <section className="content-card">
          <h2>Top Matches</h2>
          <p className="section-note">
            Match percentages are confidence-adjusted: your raw score is compared with
            that figure's maximum possible score, then tempered when a figure has limited
            scoring coverage in the quiz.
          </p>
          <div className="bar-list">
            {rankedFigures.slice(0, 5).map((figure) => (
              <ScoreBar
                key={figure.id}
                label={figure.name}
                detail={figure.family}
                percentage={figure.percentage}
                value={figure.score}
                maxValue={figure.maxScore}
                absolutePercentage={figure.absolutePercentage}
                evidenceWeight={figure.evidenceWeight}
                badge={
                  hasTopTie && figure.percentage === topFigure.percentage
                    ? 'Tied highest'
                    : ''
                }
              />
            ))}
          </div>
        </section>

        <section className="content-card">
          <h2>Strongest Theological Dimensions</h2>
          <p className="section-note">
            Dimension bars use the same confidence-adjusted method, so narrow one-question
            dimensions can still appear without overpowering broader patterns.
          </p>
          <div className="bar-list">
            {rankedDimensions.slice(0, 8).map((dimension) => (
              <ScoreBar
                key={dimension.id}
                label={dimension.label}
                percentage={dimension.percentage}
                value={dimension.score}
                maxValue={dimension.maxScore}
                absolutePercentage={dimension.absolutePercentage}
                evidenceWeight={dimension.evidenceWeight}
              />
            ))}
          </div>
        </section>
      </div>

      <section className="content-card">
        <h2>Why You Got This Result</h2>
        <p className="section-note">
          These are the answers that most directly pushed the result toward{' '}
          {topFigure.name}, with ties settled by support for your nearby top matches and
          overall scoring weight.
        </p>
        <div className="answer-path">
          {influentialAnswers.slice(0, 6).map((item) => (
            <article className="path-item" key={item.questionId}>
              <div>
                <h3>{item.questionTitle}</h3>
                <p>{item.answerText}</p>
              </div>
              <div className="path-score">
                <strong>
                  {topFigure.name} +{item.topFigurePoints}
                </strong>
                <span>{formatPointMap(item.figureScores, result.figures)}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="result-grid">
        <section className="content-card">
          <h2>About This Figure</h2>
          <p>{topFigure.summary}</p>
          <ul className="theme-list">
            {topFigure.keyThemes.map((theme) => (
              <li key={theme}>{theme}</li>
            ))}
          </ul>
        </section>

        <section className="content-card caution-card">
          <h2>Historical Caution</h2>
          <p>{topFigure.caution}</p>
          <p>{genericCaution}</p>
        </section>
      </div>

      <section className="content-card">
        <h2>Nearby Figures</h2>
        <div className="nearby-grid">
          {nearbyFigures.map((figure) => (
            <article className="nearby-card" key={figure.id}>
              <strong>{figure.name}</strong>
              <span>{figure.percentage}% match</span>
              <p>{figure.family}</p>
            </article>
          ))}
        </div>
      </section>

      <details className="content-card scoring-details">
        <summary>Full Scoring Details</summary>
        <div className="details-list">
          {answeredDetails.map((item) => (
            <article className="detail-item" key={item.questionId}>
              <h3>{item.questionTitle}</h3>
              <p className="chosen-answer">{item.answerText}</p>
              <p>
                <strong>Figures:</strong> {formatPointMap(item.figureScores, result.figures)}
              </p>
              <p>
                <strong>Dimensions:</strong> {formatDimensions(item.dimensionScores)}
              </p>
            </article>
          ))}
        </div>
      </details>

      <div className="retake-row">
        <button className="primary-button" type="button" onClick={onRetake}>
          Retake
        </button>
      </div>
    </section>
  )
}
