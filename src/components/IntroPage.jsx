export function IntroPage({ onStart }) {
  return (
    <section className="intro-page">
      <div className="intro-panel">
        <p className="eyebrow">Reformation history course tool</p>
        <h1>Reformation Compass</h1>
        <p className="subtitle">
          Which Protestant / Reformation theologian are you closest to?
        </p>
        <p className="author-line">By Enhao He</p>
        <p className="intro-copy">
          This quiz is not a modern personality test and does not claim that
          historical figures can be reduced to simple types. It is an educational
          comparison tool. Your answers are compared with simplified historical
          profiles based on major Protestant and Reformation-era debates, including
          Scripture, sacraments, church order, political authority, toleration,
          grace, and the meaning of the true church.
        </p>
        <div className="intro-actions">
          <button className="primary-button" type="button" onClick={onStart}>
            Start Quiz
          </button>
        </div>
      </div>
    </section>
  )
}
