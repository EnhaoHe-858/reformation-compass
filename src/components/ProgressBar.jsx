export function ProgressBar({ value }) {
  const percentage = Math.max(0, Math.min(100, value))

  return (
    <div className="progress-track" aria-label="Quiz progress">
      <div className="progress-fill" style={{ width: `${percentage}%` }} />
    </div>
  )
}
