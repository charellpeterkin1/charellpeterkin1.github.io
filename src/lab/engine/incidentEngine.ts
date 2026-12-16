
import type {
  ConfigurationItem,
  CIRelationship,
  Incident,
  IncidentState,
  Impact,
  Urgency,
  Priority,
  DashboardMetrics,
} from '../types'

import {
  analyzeImpact,
  applyImpact,
} from './impactAnalysis'

import {
  calculatePriority,
  calculateRisk,
} from './riskEngine'

export const incidentStateLabels: Record<
  IncidentState,
  string
> = {
  new: 'New',
  in_progress: 'In Progress',
  on_hold: 'On Hold',
  resolved: 'Resolved',
  closed: 'Closed',
}

export const priorityLabels: Record<
  Priority,
  string
> = {
  1: 'Critical',
  2: 'High',
  3: 'Moderate',
  4: 'Low',
  5: 'Planning',
}

const allowedTransitions: Record<
  IncidentState,
  IncidentState[]
> = {
  new: ['in_progress'],
  in_progress: ['on_hold', 'resolved'],
  on_hold: ['in_progress'],
  resolved: ['closed', 'in_progress'],
  closed: [],
}

/**
 * Generates the next available incident number.
 */
export function generateIncidentNumber(
  incidents: Incident[],
): string {
  const highestNumber = incidents.reduce(
    (highest, incident) => {
      const number = Number(
        incident.number.replace(/^INC/, ''),
      )

      return Number.isFinite(number)
        ? Math.max(highest, number)
        : highest
    },
    10000,
  )

  return `INC${String(
    highestNumber + 1,
  ).padStart(7, '0')}`
}

/**
 * Determines incident impact from the number
 * of affected business services.
 */
export function determineImpact(
  affectedServices: number,
  affectedCIs: number,
): Impact {
  if (affectedServices >= 2) return 1

  if (
    affectedServices === 1 ||
    affectedCIs >= 3
  ) {
    return 2
  }

  return 3
}

/**
 * Determines urgency based on CI criticality.
 */
export function determineUrgency(
  ci: ConfigurationItem,
): Urgency {
  if (ci.criticality === 'critical') return 1
  if (ci.criticality === 'high') return 2

  return 3
}

/**
 * Generates an incident from a simulated outage.
 */
export function createIncidentFromOutage(
  ciId: string,
  configurationItems: ConfigurationItem[],
  relationships: CIRelationship[],
  existingIncidents: Incident[],
): Incident {
  const ci = configurationItems.find(
    (item) => item.id === ciId,
  )

  if (!ci) {
    throw new Error(
      `Configuration item not found: ${ciId}`,
    )
  }

  const duplicate = existingIncidents.some(
    (incident) =>
      incident.configurationItemId === ciId &&
      isActiveIncident(incident),
  )

  if (duplicate) {
    throw new Error(
      `An active incident already exists for ${ci.name}.`,
    )
  }

  const analysis = analyzeImpact(
    ciId,
    configurationItems,
    relationships,
  )

  const impact = determineImpact(
    analysis.affectedServiceIds.length,
    analysis.totalAffected,
  )

  const urgency = determineUrgency(ci)

  const priority = calculatePriority(
    impact,
    urgency,
  )

  const risk = calculateRisk(
    ci,
    analysis,
    impact,
    urgency,
  )

  const timestamp = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    number: generateIncidentNumber(
      existingIncidents,
    ),
    shortDescription:
      `${ci.name} service interruption`,
    description:
      `Simulated infrastructure failure detected. ` +
      risk.explanation,
    configurationItemId: ci.id,
    affectedCIIds: analysis.affectedCIIds,
    impact,
    urgency,
    priority,
    state: 'new',
    riskScore: risk.score,
    assignmentGroup: ci.assignmentGroup,
    createdAt: timestamp,
    updatedAt: timestamp,
  }
}

/**
 * Returns whether an incident remains active.
 */
export function isActiveIncident(
  incident: Incident,
): boolean {
  return (
    incident.state !== 'resolved' &&
    incident.state !== 'closed'
  )
}

/**
 * Returns valid lifecycle transitions.
 */
export function getAllowedTransitions(
  state: IncidentState,
): IncidentState[] {
  return [...allowedTransitions[state]]
}

/**
 * Updates an incident while enforcing
 * valid lifecycle transitions.
 */
export function transitionIncident(
  incident: Incident,
  nextState: IncidentState,
  resolutionNotes?: string,
): Incident {
  if (
    !allowedTransitions[incident.state]
      .includes(nextState)
  ) {
    throw new Error(
      `Invalid transition from ` +
      `${incident.state} to ${nextState}.`,
    )
  }

  if (
    nextState === 'resolved' &&
    !resolutionNotes?.trim()
  ) {
    throw new Error(
      'Resolution notes are required.',
    )
  }

  const timestamp = new Date().toISOString()

  const updatedIncident: Incident = {
    ...incident,
    state: nextState,
    updatedAt: timestamp,
  }

  if (nextState === 'resolved') {
    updatedIncident.resolvedAt = timestamp
    updatedIncident.resolutionNotes =
      resolutionNotes?.trim()
  }

  if (
    incident.state === 'resolved' &&
    nextState === 'in_progress'
  ) {
    delete updatedIncident.resolvedAt
    delete updatedIncident.resolutionNotes
  }

  return updatedIncident
}

/**
 * Recalculates infrastructure health from
 * all active outage incidents.
 *
 * This prevents resolving one incident from
 * incorrectly restoring systems still
 * affected by another outage.
 */
export function calculateInfrastructureStatus(
  baselineCIs: ConfigurationItem[],
  relationships: CIRelationship[],
  incidents: Incident[],
): ConfigurationItem[] {
  let updatedCIs = baselineCIs.map(
    (ci) => ({ ...ci }),
  )

  for (const incident of incidents) {
    if (!isActiveIncident(incident)) {
      continue
    }

    const analysis = analyzeImpact(
      incident.configurationItemId,
      baselineCIs,
      relationships,
    )

    updatedCIs = applyImpact(
      updatedCIs,
      analysis,
    )
  }

  return updatedCIs
}

/**
 * Calculates dashboard metrics dynamically.
 */
export function calculateDashboardMetrics(
  configurationItems: ConfigurationItem[],
  incidents: Incident[],
): DashboardMetrics {
  const activeIncidents = incidents.filter(
    isActiveIncident,
  )

  const operationalCIs =
    configurationItems.filter(
      (ci) => ci.status === 'operational',
    ).length

  const degradedCIs =
    configurationItems.filter(
      (ci) => ci.status === 'degraded',
    ).length

  const offlineCIs =
    configurationItems.filter(
      (ci) => ci.status === 'offline',
    ).length

  const criticalIncidents =
    activeIncidents.filter(
      (incident) => incident.priority === 1,
    ).length

  const resolvedIncidents = incidents.filter(
    (incident) =>
      incident.state === 'resolved' ||
      incident.state === 'closed',
  ).length

  const serviceHealth =
    configurationItems.length > 0
      ? Math.round(
          (
            (operationalCIs +
              degradedCIs * 0.5) /
            configurationItems.length
          ) * 100,
        )
      : 0

  const averageRiskScore =
    activeIncidents.length > 0
      ? Math.round(
          activeIncidents.reduce(
            (total, incident) =>
              total + incident.riskScore,
            0,
          ) / activeIncidents.length,
        )
      : 0

  return {
    totalCIs: configurationItems.length,
    operationalCIs,
    degradedCIs,
    offlineCIs,
    activeIncidents: activeIncidents.length,
    criticalIncidents,
    resolvedIncidents,
    serviceHealth,
    averageRiskScore,
  }
}
