export function ScoreBar({
  label,
  detail,
  percentage,
  value,
  maxValue,
  absolutePercentage,
  evidenceWeight,
  badge,
}) {
  return (
    <div className="score-row">
      <div className="score-row-top">
        <div>
          <span className="score-label">{label}</span>
          {detail && <span className="score-detail">{detail}</span>}
        </div>
        <div className="score-value">
          {badge && <span>{badge}</span>}
          <strong>{percentage}%</strong>
        </div>
      </div>
      <div className="score-track">
        <div className="score-fill" style={{ width: `${percentage}%` }} />
      </div>
      {value !== undefined && (
        <span className="raw-score">
          Raw score: {value}
          {maxValue !== undefined ? ` / ${maxValue}` : ''}
          {absolutePercentage !== undefined
            ? `, unadjusted ${absolutePercentage}%`
            : ''}
          {evidenceWeight !== undefined
            ? `, evidence weight ${Math.round(evidenceWeight * 100)}%`
            : ''}
        </span>
      )}
    </div>
  )
}
