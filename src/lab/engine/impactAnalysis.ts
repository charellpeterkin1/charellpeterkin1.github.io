
import type {
  ConfigurationItem,
  CIRelationship,
  ImpactAnalysis,
} from '../types'

/**
 * Identifies configuration items that depend
 * directly or indirectly on a failed CI.
 *
 * Uses breadth-first search with cycle detection.
 */
export function analyzeImpact(
  rootCauseId: string,
  configurationItems: ConfigurationItem[],
  relationships: CIRelationship[],
): ImpactAnalysis {
  const ciMap = new Map(
    configurationItems.map((ci) => [ci.id, ci]),
  )

  if (!ciMap.has(rootCauseId)) {
    throw new Error(
      `Configuration item not found: ${rootCauseId}`,
    )
  }

  const dependencyMap = new Map<string, string[]>()

  for (const relationship of relationships) {
    if (
      !ciMap.has(relationship.source) ||
      !ciMap.has(relationship.target)
    ) {
      continue
    }

    const dependents =
      dependencyMap.get(relationship.target) ?? []

    dependents.push(relationship.source)

    dependencyMap.set(
      relationship.target,
      dependents,
    )
  }

  const visited = new Set<string>([rootCauseId])
  const queue: string[] = [rootCauseId]

  let cursor = 0

  while (cursor < queue.length) {
    const currentId = queue[cursor]
    cursor += 1

    const dependents =
      dependencyMap.get(currentId) ?? []

    for (const dependentId of dependents) {
      if (visited.has(dependentId)) {
        continue
      }

      visited.add(dependentId)
      queue.push(dependentId)
    }
  }

  const affectedCIIds = [...visited].filter(
    (id) => id !== rootCauseId,
  )

  const affectedServiceIds = [...visited].filter(
    (id) =>
      ciMap.get(id)?.type === 'business_service',
  )

  const criticalAffected = affectedCIIds.filter(
    (id) =>
      ciMap.get(id)?.criticality === 'critical',
  ).length

  return {
    rootCauseId,
    affectedCIIds,
    affectedServiceIds,
    totalAffected: affectedCIIds.length,
    criticalAffected,
  }
}

/**
 * Returns configuration items that the selected
 * CI directly depends on.
 */
export function getDirectDependencies(
  ciId: string,
  relationships: CIRelationship[],
): string[] {
  return [
    ...new Set(
      relationships
        .filter((relationship) =>
          relationship.source === ciId,
        )
        .map((relationship) => relationship.target),
    ),
  ]
}

/**
 * Returns configuration items that directly
 * depend on the selected CI.
 */
export function getDirectDependents(
  ciId: string,
  relationships: CIRelationship[],
): string[] {
  return [
    ...new Set(
      relationships
        .filter((relationship) =>
          relationship.target === ciId,
        )
        .map((relationship) => relationship.source),
    ),
  ]
}

/**
 * Applies an impact assessment to the simulated
 * CMDB without mutating the original records.
 */
export function applyImpact(
  configurationItems: ConfigurationItem[],
  analysis: ImpactAnalysis,
): ConfigurationItem[] {
  const affectedIds = new Set(
    analysis.affectedCIIds,
  )

  return configurationItems.map((ci) => {
    if (ci.id === analysis.rootCauseId) {
      return {
        ...ci,
        status: 'offline',
      }
    }

    if (
      affectedIds.has(ci.id) &&
      ci.status !== 'offline'
    ) {
      return {
        ...ci,
        status: 'degraded',
      }
    }

    return ci
  })
}
