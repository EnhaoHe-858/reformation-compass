import { figures } from '../data/figures.js'
import { questions } from '../data/questions.js'
import { dimensions } from '../data/dimensions.js'

function addScores(target, source = {}) {
  Object.entries(source).forEach(([id, value]) => {
    target[id] = (target[id] ?? 0) + value
  })
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)

  if (sorted.length === 0) return 0
  if (sorted.length % 2 === 1) return sorted[middle]

  return (sorted[middle - 1] + sorted[middle]) / 2
}

function evidenceWeight(maxScore, targetMaxScore) {
  if (maxScore <= 0 || targetMaxScore <= 0) return 0

  return Math.min(1, Math.sqrt(maxScore / targetMaxScore))
}

function buildRankedItems(scores, maximums, labels) {
  const targetMaxScore = median(Object.values(maximums).filter((value) => value > 0))

  return Object.entries(scores)
    .map(([id, score]) => {
      const maxScore = maximums[id] ?? 0
      const absolutePercentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0
      const confidence = evidenceWeight(maxScore, targetMaxScore)
      const percentage = Math.round(absolutePercentage * confidence)

      return {
        id,
        label: labels[id] ?? id,
        score,
        maxScore,
        absolutePercentage,
        evidenceWeight: confidence,
        percentage,
      }
    })
    .sort(
      (a, b) =>
        b.percentage - a.percentage ||
        b.absolutePercentage - a.absolutePercentage ||
        b.score - a.score ||
        a.label.localeCompare(b.label),
    )
}

function calculateFigureMaximums() {
  const maximums = Object.fromEntries(Object.keys(figures).map((id) => [id, 0]))

  questions.forEach((question) => {
    Object.keys(figures).forEach((figureId) => {
      const bestQuestionScore = Math.max(
        ...question.answers.map((answer) => answer.scores?.[figureId] ?? 0),
        0,
      )

      maximums[figureId] += bestQuestionScore
    })
  })

  return maximums
}

function calculateDimensionMaximums() {
  const maximums = Object.fromEntries(Object.keys(dimensions).map((id) => [id, 0]))

  questions.forEach((question) => {
    Object.keys(dimensions).forEach((dimensionId) => {
      const bestQuestionScore = Math.max(
        ...question.answers.map((answer) => answer.dimensions?.[dimensionId] ?? 0),
        0,
      )

      maximums[dimensionId] += bestQuestionScore
    })
  })

  return maximums
}

export function calculateResults(selectedAnswers) {
  const figureScores = Object.fromEntries(Object.keys(figures).map((id) => [id, 0]))
  const figureMaximums = calculateFigureMaximums()
  const dimensionScores = Object.fromEntries(Object.keys(dimensions).map((id) => [id, 0]))
  const dimensionMaximums = calculateDimensionMaximums()
  const answeredDetails = []

  questions.forEach((question) => {
    const answerIndex = selectedAnswers[question.id]
    const answer = question.answers[answerIndex]

    if (!answer) return

    addScores(figureScores, answer.scores)
    addScores(dimensionScores, answer.dimensions)

    answeredDetails.push({
      questionId: question.id,
      questionTitle: question.title,
      answerText: answer.text,
      figureScores: answer.scores ?? {},
      dimensionScores: answer.dimensions ?? {},
      totalFigurePoints: Object.values(answer.scores ?? {}).reduce(
        (sum, value) => sum + value,
        0,
      ),
      totalDimensionPoints: Object.values(answer.dimensions ?? {}).reduce(
        (sum, value) => sum + value,
        0,
      ),
      totalAssignedPoints:
        Object.values(answer.scores ?? {}).reduce((sum, value) => sum + value, 0) +
        Object.values(answer.dimensions ?? {}).reduce((sum, value) => sum + value, 0),
    })
  })

  const rankedFigures = buildRankedItems(
    figureScores,
    figureMaximums,
    Object.fromEntries(Object.values(figures).map((figure) => [figure.id, figure.name])),
  ).map((rankedFigure) => ({
    ...figures[rankedFigure.id],
    ...rankedFigure,
  }))

  const rankedDimensions = buildRankedItems(dimensionScores, dimensionMaximums, dimensions)
    .filter((dimension) => dimension.score > 0)

  const topFigure = rankedFigures[0]
  const topPercentage = topFigure?.percentage ?? 0
  const tiedTopFigures =
    topPercentage > 0
      ? rankedFigures.filter((figure) => figure.percentage === topPercentage)
      : []
  const topClusterIds = new Set(rankedFigures.slice(0, 5).map((figure) => figure.id))
  const influentialAnswers = answeredDetails
    .map((answer) => {
      const topFigurePoints = answer.figureScores[topFigure?.id] ?? 0
      const topClusterPoints = Object.entries(answer.figureScores).reduce(
        (sum, [figureId, value]) => sum + (topClusterIds.has(figureId) ? value : 0),
        0,
      )

      return {
        ...answer,
        topFigurePoints,
        topClusterPoints,
      }
    })
    .sort(
      (a, b) =>
        b.topFigurePoints - a.topFigurePoints ||
        b.topClusterPoints - a.topClusterPoints ||
        b.totalFigurePoints - a.totalFigurePoints ||
        b.totalDimensionPoints - a.totalDimensionPoints ||
        b.totalAssignedPoints - a.totalAssignedPoints,
    )

  return {
    figures,
    figureScores,
    figureMaximums,
    dimensionScores,
    dimensionMaximums,
    rankedFigures,
    rankedDimensions,
    topFigure,
    tiedTopFigures,
    hasTopTie: tiedTopFigures.length > 1,
    influentialAnswers,
    answeredDetails,
  }
}
