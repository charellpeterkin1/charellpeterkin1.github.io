
import { useMemo } from 'react'

import {
  ScanLine,
  Database,
  Server,
  Monitor,
  Building2,
  Cloud,
  Network,
  Router,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  ShieldAlert,
  MousePointer2,
} from 'lucide-react'

import type {
  ConfigurationItem,
  CIRelationship,
  CIType,
} from '../types'

import {
  analyzeImpact,
  getDirectDependencies,
  getDirectDependents,
} from '../engine/impactAnalysis'

interface CIInspectorProps {
  selectedCIId: string | null
  configurationItems: ConfigurationItem[]
  relationships: CIRelationship[]
  onSelectCI: (ciId: string) => void
  onSimulateOutage: (ciId: string) => void
  hasActiveIncident: boolean
}

const ciIcons = {
  business_service: Building2,
  application: Monitor,
  database: Database,
  server: Server,
  network: Network,
  api_gateway: Router,
  cloud_service: Cloud,
}

const ciTypeLabels: Record<CIType, string> = {
  business_service: 'Business Service',
  application: 'Application',
  database: 'Database',
  server: 'Server',
  network: 'Network',
  api_gateway: 'API Gateway',
  cloud_service: 'Cloud Infrastructure',
}

export default function CIInspector({
  selectedCIId,
  configurationItems,
  relationships,
  onSelectCI,
  onSimulateOutage,
  hasActiveIncident,
}: CIInspectorProps) {
  const selectedCI = configurationItems.find(
    (ci) => ci.id === selectedCIId,
  )

  const analysis = useMemo(() => {
    if (!selectedCIId) return null

    if (
      !configurationItems.some(
        (ci) => ci.id === selectedCIId,
      )
    ) {
      return null
    }

    return analyzeImpact(
      selectedCIId,
      configurationItems,
      relationships,
    )
  }, [
    selectedCIId,
    configurationItems,
    relationships,
  ])

  if (!selectedCI) {
    return (
      <aside className="pulse-inspector">
        <div className="pulse-inspector-header">
          <ScanLine size={20} />
          <div>
            <span className="pulse-panel-eyebrow">
              CMDB / RECORD INSPECTOR
            </span>
            <h3>Configuration Item</h3>
          </div>
        </div>

        <div className="pulse-inspector-empty">
          <MousePointer2 size={32} />
          <h4>Select a configuration item</h4>
          <p>
            Click a node on the infrastructure
            topology to inspect its attributes,
            dependencies, and operational impact.
          </p>
        </div>
      </aside>
    )
  }

  const Icon = ciIcons[selectedCI.type]

  const dependencies = getDirectDependencies(
    selectedCI.id,
    relationships,
  )

  const dependents = getDirectDependents(
    selectedCI.id,
    relationships,
  )

  const attributes = [
    {
      label: 'Criticality',
      value: selectedCI.criticality,
    },
    {
      label: 'Environment',
      value: selectedCI.environment,
    },
    {
      label: 'Owner',
      value: selectedCI.owner,
    },
    {
      label: 'Assignment Group',
      value: selectedCI.assignmentGroup,
    },
    {
      label: 'IP Address',
      value: selectedCI.ipAddress ?? 'Not assigned',
    },
    {
      label: 'Location',
      value: selectedCI.location ?? 'Not specified',
    },
  ]

  function renderRelationships(
    ids: string[],
    direction: 'dependency' | 'dependent',
  ) {
    if (ids.length === 0) {
      return (
        <p className="pulse-relationship-empty">
          No relationships found.
        </p>
      )
    }

    return ids.map((id) => {
      const ci = configurationItems.find(
        (item) => item.id === id,
      )

      if (!ci) return null

      return (
        <button
          key={id}
          type="button"
          className="pulse-relationship-link"
          onClick={() => onSelectCI(id)}
        >
          {direction === 'dependency' ? (
            <ArrowDownRight size={15} />
          ) : (
            <ArrowUpRight size={15} />
          )}

          <span>{ci.name}</span>

          <i
            className={
              `pulse-status-dot ` +
              `pulse-status-dot--${ci.status}`
            }
            aria-label={ci.status}
          />
        </button>
      )
    })
  }

  return (
    <aside
      className="pulse-inspector"
      aria-label="Configuration item inspector"
    >
      <div className="pulse-inspector-header">
        <ScanLine size={20} />

        <div>
          <span className="pulse-panel-eyebrow">
            CMDB / RECORD INSPECTOR
          </span>

          <h3>Configuration Item</h3>
        </div>
      </div>

      <div className="pulse-inspector-body">
        <div className="pulse-inspector-identity">
          <div className="pulse-inspector-icon">
            <Icon size={24} />
          </div>

          <div>
            <h4>{selectedCI.name}</h4>

            <span>
              {selectedCI.id.toUpperCase()}
              {' · '}
              {ciTypeLabels[selectedCI.type]}
            </span>
          </div>
        </div>

        <div
          className={
            `pulse-inspector-status ` +
            `pulse-inspector-status--${selectedCI.status}`
          }
        >
          <i
            className={
              `pulse-status-dot ` +
              `pulse-status-dot--${selectedCI.status}`
            }
          />

          {selectedCI.status.toUpperCase()}
        </div>

        <p className="pulse-inspector-description">
          {selectedCI.description}
        </p>

        <dl className="pulse-ci-attributes">
          {attributes.map((attribute) => (
            <div
              key={attribute.label}
              className="pulse-ci-attribute"
            >
              <dt>{attribute.label}</dt>

              <dd
                className={
                  attribute.label === 'Criticality'
                    ? `pulse-criticality--${selectedCI.criticality}`
                    : undefined
                }
              >
                {attribute.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="pulse-relationships">
          <h4>Dependency Relationships</h4>

          <span className="pulse-relationship-label">
            Depends on ({dependencies.length})
          </span>

          {renderRelationships(
            dependencies,
            'dependency',
          )}

          <span className="pulse-relationship-label">
            Dependent CIs ({dependents.length})
          </span>

          {renderRelationships(
            dependents,
            'dependent',
          )}
        </div>

        {analysis && (
          <div className="pulse-impact-preview">
            <div className="pulse-impact-heading">
              <ShieldAlert size={17} />

              <h4>Potential Outage Impact</h4>
            </div>

            <div className="pulse-impact-grid">
              <div>
                <strong>
                  {analysis.totalAffected}
                </strong>
                <span>Affected CIs</span>
              </div>

              <div>
                <strong>
                  {analysis.affectedServiceIds.length}
                </strong>
                <span>Business Services</span>
              </div>

              <div>
                <strong>
                  {analysis.criticalAffected}
                </strong>
                <span>Critical Dependents</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          className="pulse-outage-button"
          disabled={hasActiveIncident}
          onClick={() =>
            onSimulateOutage(selectedCI.id)
          }
        >
          <Zap size={17} />

          {hasActiveIncident
            ? 'Active Incident Exists'
            : 'Simulate Infrastructure Outage'}
        </button>

        <p className="pulse-inspector-disclaimer">
          Simulation only. No real infrastructure
          or external systems are affected.
        </p>
      </div>
    </aside>
  )
}
