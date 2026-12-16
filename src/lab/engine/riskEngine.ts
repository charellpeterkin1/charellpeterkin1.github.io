
import type {
  ConfigurationItem,
  Criticality,
  ImpactAnalysis,
  Impact,
  Urgency,
  Priority,
  RiskAssessment,
} from '../types'

const criticalityWeights: Record<Criticality, number> = {
  critical: 25,
  high: 18,
  medium: 10,
  low: 5,
}

const impactWeights: Record<Impact, number> = {
  1: 15,
  2: 10,
  3: 5,
}

const urgencyWeights: Record<Urgency, number> = {
  1: 15,
  2: 10,
  3: 5,
}

/**
 * Determines incident priority using an
 * impact and urgency decision matrix.
 */
const priorityMatrix: Record<
  Impact,
  Record<Urgency, Priority>
> = {
  1: { 1: 1, 2: 2, 3: 3 },
  2: { 1: 2, 2: 3, 3: 4 },
  3: { 1: 3, 2: 4, 3: 5 },
}

export function calculatePriority(
  impact: Impact,
  urgency: Urgency,
): Priority {
  return priorityMatrix[impact][urgency]
}

/**
 * Converts a numerical risk score
 * into an operational risk category.
 */
export function getRiskLevel(
  score: number,
): Criticality {
  if (score >= 80) return 'critical'
  if (score >= 60) return 'high'
  if (score >= 35) return 'medium'

  return 'low'
}

/**
 * Calculates explainable operational risk
 * using a weighted scoring model.
 */
export function calculateRisk(
  configurationItem: ConfigurationItem,
  analysis: ImpactAnalysis,
  impact: Impact,
  urgency: Urgency,
): RiskAssessment {
  const criticalityScore =
    criticalityWeights[configurationItem.criticality]

  const serviceScore = Math.min(
    25,
    analysis.affectedServiceIds.length * 12.5,
  )

  const dependencyScore = Math.min(
    20,
    analysis.totalAffected * 4,
  )

  const impactScore = impactWeights[impact]

  const urgencyScore = urgencyWeights[urgency]

  const score = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        criticalityScore +
        serviceScore +
        dependencyScore +
        impactScore +
        urgencyScore,
      ),
    ),
  )

  const level = getRiskLevel(score)

  const factors = [
    `CI criticality: ${criticalityScore}/25`,
    `Business service impact: ${serviceScore}/25`,
    `Dependency impact: ${dependencyScore}/20`,
    `Incident impact: ${impactScore}/15`,
    `Incident urgency: ${urgencyScore}/15`,
  ]

  const explanation =
    `${configurationItem.name} is classified as a ` +
    `${configurationItem.criticality}-criticality ` +
    `configuration item. The disruption affects ` +
    `${analysis.totalAffected} dependent configuration ` +
    `item(s) and ${analysis.affectedServiceIds.length} ` +
    `business service(s). Combined with impact ${impact} ` +
    `and urgency ${urgency}, the calculated operational ` +
    `risk is ${level.toUpperCase()} (${score}/100).`

  return {
    score,
    level,
    factors,
    explanation,
  }
}
